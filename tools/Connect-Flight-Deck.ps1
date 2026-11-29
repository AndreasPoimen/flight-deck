param(
    [string]$VaultPath,
    [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
$stateDirectory = Join-Path $env:LOCALAPPDATA 'FlightDeckProgress'
$configPath = Join-Path $stateDirectory 'connection.json'
$installedBridge = Join-Path $stateDirectory 'obsidian-progress.py'
$site = 'https://andreaspoimen.github.io'

New-Item -ItemType Directory -Path $stateDirectory -Force | Out-Null
if (Test-Path -LiteralPath $configPath) {
    $config = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
} else {
    $random = [Security.Cryptography.RandomNumberGenerator]::Create()
    try {
        $bytes = New-Object byte[] 32
        $random.GetBytes($bytes)
    } finally {
        $random.Dispose()
    }
    $config = [pscustomobject]@{
        device = [Guid]::NewGuid().ToString('N')
        token = ([BitConverter]::ToString($bytes) -replace '-', '').ToLowerInvariant()
        vault = $null
    }
}

if (-not $VaultPath) { $VaultPath = $config.vault }
if (-not $VaultPath) { $VaultPath = Join-Path $env:USERPROFILE 'Documents\GitHub\Obsidian\Life (PC)' }
$vault = (Resolve-Path -LiteralPath $VaultPath).Path
if (-not (Test-Path -LiteralPath (Join-Path $vault '.obsidian') -PathType Container)) {
    throw 'Choose the folder containing the Obsidian vault with -VaultPath.'
}
if ($config.vault -and $config.vault -ne $vault) {
    throw 'This PC is already linked to another vault. Close the bridge and move its connection.json aside before changing vaults.'
}

$python = Join-Path $env:LOCALAPPDATA 'Python\pythoncore-3.14-64\pythonw.exe'
if (-not (Test-Path -LiteralPath $python -PathType Leaf)) {
    $python = (Get-Command pythonw.exe -CommandType Application -ErrorAction Stop).Source
}
$config.vault = $vault
[IO.File]::WriteAllText($configPath, ($config | ConvertTo-Json), [Text.UTF8Encoding]::new($false))
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'obsidian-progress.py') -Destination $installedBridge -Force
$launchArguments = '"{0}" "{1}"' -f $installedBridge, $configPath

function Test-FlightDeckBridge {
    $probeRequest = @{
        Uri = 'http://127.0.0.1:18784/v1/progress'
        Method = 'Post'
        Headers = @{ Origin = $site; Authorization = "Bearer $($config.token)" }
        ContentType = 'application/json'
        Body = '{"module":"EMS611U","seed":[],"changes":{}}'
        TimeoutSec = 2
    }
    try {
        $probe = Invoke-RestMethod @probeRequest
        return $null -ne $probe.PSObject.Properties['checked']
    } catch {
        return $false
    }
}

if (-not (Test-FlightDeckBridge)) {
    $process = Start-Process -FilePath $python -ArgumentList $launchArguments -WorkingDirectory $stateDirectory -WindowStyle Hidden -PassThru
    $ready = $false
    for ($attempt = 0; $attempt -lt 8 -and -not $process.HasExited; $attempt++) {
        if (Test-FlightDeckBridge) {
            $ready = $true
            break
        }
        Start-Sleep -Milliseconds 250
    }
    if (-not $ready) { throw 'Flight Deck could not connect to its local Obsidian bridge on port 18784.' }
}

$startup = [Environment]::GetFolderPath('Startup')
$shell = New-Object -ComObject WScript.Shell
$link = $shell.CreateShortcut((Join-Path $startup 'Flight Deck Obsidian Sync.lnk'))
$link.TargetPath = $python
$link.Arguments = $launchArguments
$link.WorkingDirectory = $stateDirectory
$link.WindowStyle = 7
$link.Save()

if (-not $NoBrowser) {
    Start-Process "$site/flight-deck/#obsidian-sync=$($config.token)"
}
Write-Output "Flight Deck progress is ready to save into $vault."
