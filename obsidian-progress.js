(() => {
  'use strict';
  if (location.origin !== 'https://andreaspoimen.github.io') return;

  const tokenKey = 'flight-deck-obsidian-token';
  const connection = /^#obsidian-sync=([a-f0-9]{64})$/i.exec(location.hash);
  if (connection) {
    history.replaceState(history.state, '', location.pathname + location.search);
    try { localStorage.setItem(tokenKey, connection[1]); } catch {}
  }

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }

  function connect({ moduleId, getChecked, showProgress, showStatus }) {
    let token;
    try { token = localStorage.getItem(tokenKey); } catch {}
    if (!token) return null;

    const pendingKey = 'flight-deck-obsidian-pending-' + moduleId;
    const seededKey = 'flight-deck-obsidian-seeded-' + moduleId + '-' + token.slice(0, 12);
    let memory = {};
    let syncing = false;
    let seeded = read(seededKey, false);

    function pending() {
      return { ...read(pendingKey, {}), ...memory };
    }

    function persist(changes) {
      try {
        localStorage.setItem(pendingKey, JSON.stringify(changes));
        memory = {};
      } catch {
        memory = changes;
      }
    }

    async function sync() {
      if (syncing) return;
      syncing = true;
      const sent = pending();
      try {
        const response = await fetch('http://127.0.0.1:18784/v1/progress', {
          method: 'POST',
          targetAddressSpace: 'loopback',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
          body: JSON.stringify({ module: moduleId, seed: seeded ? [] : getChecked(), changes: sent }),
          signal: AbortSignal.timeout(4500)
        });
        if (!response.ok) throw new Error('Obsidian progress unavailable');
        const { checked } = await response.json();
        if (!Array.isArray(checked)) throw new Error('Invalid progress');
        seeded = true;
        try { localStorage.setItem(seededKey, 'true'); } catch {}

        const remaining = pending();
        const completed = new Set(checked);
        for (const [id, entry] of Object.entries(remaining)) {
          if (sent[id]?.at === entry.at && sent[id].checked === entry.checked) {
            delete remaining[id];
          } else if (entry.checked) {
            completed.add(id);
          } else {
            completed.delete(id);
          }
        }
        persist(remaining);
        showProgress([...completed]);
        showStatus(Object.keys(remaining).length ? 'Saving to Obsidian…' : 'Saved through Obsidian');
      } catch {
        showStatus('Waiting for Obsidian sync');
      } finally {
        syncing = false;
      }
    }

    showStatus('Connecting to Obsidian…');
    void sync();
    window.addEventListener('focus', sync);
    window.setInterval(() => {
      if (!document.hidden) void sync();
    }, 8000);
    return {
      record(id, checked) {
        const changes = pending();
        changes[id] = { checked, at: Math.max(Date.now(), (changes[id]?.at || 0) + 1) };
        persist(changes);
        showStatus('Saving to Obsidian…');
        void sync();
      }
    };
  }

  window.flightDeckObsidian = { connect };
})();
