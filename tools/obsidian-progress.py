"""Sync only Flight Deck checkmarks with the local Obsidian vault."""

import hmac
import json
import os
import re
import sys
import tempfile
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PORT = 18784
ORIGIN = "https://andreaspoimen.github.io"
MODULES = {"EMS611U", "EMS612U"}
DEVICE = re.compile(r"[a-f0-9]{32}")
LESSON = re.compile(r"[A-Za-z0-9_.-]{1,120}")
MAX_BODY = 128 * 1024


def validate_entries(entries):
    if not isinstance(entries, dict) or len(entries) > 1500:
        raise ValueError("Invalid lesson changes")
    for lesson, event in entries.items():
        if not LESSON.fullmatch(lesson) or not isinstance(event, dict):
            raise ValueError("Invalid lesson change")
        if type(event.get("checked")) is not bool or type(event.get("at")) is not int:
            raise ValueError("Invalid lesson change")
        if not 0 <= event["at"] <= 9999999999999:
            raise ValueError("Invalid lesson timestamp")
    return entries


class VaultProgress:
    def __init__(self, vault, device):
        if not DEVICE.fullmatch(device):
            raise ValueError("Invalid device identifier")
        self.vault = Path(vault).resolve(strict=True)
        if not (self.vault / ".obsidian").is_dir():
            raise ValueError("Choose an Obsidian vault")
        self.folder = self.vault / "Flight Deck Progress"
        self.note = self.folder / f"{device}.md"
        self.lock = threading.Lock()

    def read(self, path):
        if path.is_symlink() or path.resolve().parent != self.folder:
            raise ValueError("Unexpected progress note location")
        if path.stat().st_size > 2 * MAX_BODY:
            raise ValueError("Progress note is too large")
        text = path.read_text(encoding="utf-8")
        fence = chr(96) * 3
        match = re.search(r"^" + fence + r"json\s*\n(.*?)\n" + fence + r"\s*$", text, re.M | re.S)
        if not match:
            raise ValueError("Invalid progress note format")
        state = json.loads(match[1])
        if not isinstance(state, dict) or state.keys() - MODULES:
            raise ValueError("Invalid saved progress")
        for entries in state.values():
            validate_entries(entries)
        return state

    def write(self, state):
        fence = chr(96) * 3
        data = json.dumps(state, indent=2, sort_keys=True)
        text = f"# Flight Deck progress\n\n{fence}json\n{data}\n{fence}\n"
        file = tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", newline="\n",
            suffix=".tmp", prefix=".flight-deck-", dir=self.folder, delete=False,
        )
        try:
            with file:
                file.write(text)
            os.replace(file.name, self.note)
        finally:
            Path(file.name).unlink(missing_ok=True)

    def sync(self, module, seed, changes):
        if module not in MODULES or not isinstance(seed, list) or len(seed) > 1500:
            raise ValueError("Invalid module or initial progress")
        if any(not isinstance(item, str) or not LESSON.fullmatch(item) for item in seed):
            raise ValueError("Invalid initial progress")
        changes = validate_entries(changes)
        latest_allowed = time.time_ns() // 1_000_000 + 300_000
        if any(event["at"] == 0 or event["at"] > latest_allowed for event in changes.values()):
            raise ValueError("Check the computer's clock")

        with self.lock:
            self.folder.mkdir(exist_ok=True)
            if self.folder.resolve() != self.folder:
                raise ValueError("Unexpected vault folder location")
            notes = {
                path: self.read(path)
                for path in sorted(self.folder.glob("*.md"))
                if DEVICE.fullmatch(path.stem)
            }
            local = notes.get(self.note, {})
            combined = {}
            for state in notes.values():
                for lesson, event in state.get(module, {}).items():
                    if lesson not in combined or event["at"] >= combined[lesson]["at"]:
                        combined[lesson] = event

            updates = {item: {"checked": True, "at": 0} for item in seed if item not in combined}
            updates.update(changes)
            saved = dict(local.get(module, {}))
            for lesson, event in updates.items():
                if lesson not in combined or event["at"] >= combined[lesson]["at"]:
                    saved[lesson] = event
                    combined[lesson] = event
            if saved != local.get(module, {}):
                validate_entries(saved)
                self.write({**local, module: saved})

            return sorted(lesson for lesson, event in combined.items() if event["checked"])


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def allowed(self):
        return (
            self.path == "/v1/progress"
            and self.headers.get("Host") == f"127.0.0.1:{PORT}"
            and self.headers.get("Origin") == ORIGIN
        )

    def send_json(self, status, response):
        body = json.dumps(response).encode("utf-8") if response is not None else b""
        self.send_response(status)
        if self.allowed():
            self.send_header("Access-Control-Allow-Origin", ORIGIN)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if status == 204:
            self.send_header("Access-Control-Allow-Methods", "POST")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
            self.send_header("Access-Control-Allow-Private-Network", "true")
        self.end_headers()
        if body:
            self.wfile.write(body)

    def do_OPTIONS(self):
        if self.allowed():
            self.send_json(204, None)
        else:
            self.send_json(403, {})

    def do_POST(self):
        auth = self.headers.get("Authorization", "").encode("latin-1")
        if not self.allowed() or not hmac.compare_digest(auth, ("Bearer " + self.server.token).encode()):
            self.send_json(403, {})
            return
        if self.headers.get_content_type() != "application/json":
            self.send_json(415, {})
            return
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= MAX_BODY:
                raise ValueError("Invalid request size")
            request = json.loads(self.rfile.read(size))
            if not isinstance(request, dict):
                raise ValueError("Invalid progress request")
        except (ValueError, UnicodeError):
            self.send_json(400, {})
            return
        try:
            checked = self.server.vault.sync(request.get("module"), request.get("seed"), request.get("changes"))
        except (OSError, TypeError, ValueError):
            self.send_json(409, {})
            return
        self.send_json(200, {"checked": checked})


def main():
    config = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))
    if not re.fullmatch(r"[a-f0-9]{64}", config["token"]):
        raise ValueError("Invalid connection token")
    with ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as server:
        server.token = config["token"]
        server.vault = VaultProgress(config["vault"], config["device"])
        server.serve_forever()


if __name__ == "__main__":
    main()
