# Installs the newest installer in dist/ on this PC, checks it without OBS, and removes it again.
# GitHub runs this on a fresh Windows PC. It needs an administrator.
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot
$plugin = "$env:ProgramData\obs-studio\plugins\build-inspector"
$python = "$plugin\data\python\python.exe"
$app = "$plugin\data\app"

function Check($title, $passed) {
    if (-not $passed) { throw "FAIL $title" }
    Write-Host "ok   $title"
}

$setup = Get-ChildItem "$root\dist\*.exe" | Sort-Object LastWriteTime | Select-Object -Last 1
Check 'the installer works' ((Start-Process $setup.FullName '/S' -Wait -PassThru).ExitCode -eq 0)

& $python -c "import ctypes, sys; dll = ctypes.WinDLL(sys.argv[1]); dll.obs_module_load; dll.obs_module_set_pointer; sys.exit(dll.obs_module_ver() != 28 << 24)" "$plugin\bin\64bit\build-inspector.dll"
Check 'Windows can load the plugin' ($LASTEXITCODE -eq 0)

Copy-Item "$root\test_live.py" $app
Copy-Item "$root\test_data" $app -Recurse
$lines = & $python "$app\test_live.py"
$lines | Write-Host
Check 'it recognises items' ($LASTEXITCODE -eq 0 -and $lines.Count -ge 9 -and -not ($lines -match 'FAIL'))

# Start it the way the plugin does, with this script in the place of OBS.
$stop = "$env:TEMP\build-inspector-test\runtime\live-test.stop"
$reader = Start-Process $python "`"$app\run_in_background.py`" $PID `"$stop`"" -WorkingDirectory $app -PassThru -WindowStyle Hidden
$state = $null
for ($i = 0; $i -lt 60 -and -not $state; $i++) {
    Start-Sleep 1
    try { $state = Invoke-RestMethod http://127.0.0.1:8322/state -TimeoutSec 2 } catch { }
    if ($state -and -not $state.message) { $state = $null }
}
Check 'the item reader answers the sidebar' ($state.message -like '*WebSocket*')
Check 'it knows the server' $state.can_connect
New-Item $stop -Force | Out-Null
Check 'it stops when OBS asks' $reader.WaitForExit(20000)

Start-Process "$plugin\uninstall.exe" '/S' -Wait
for ($i = 0; $i -lt 30 -and (Test-Path $plugin); $i++) { Start-Sleep 1 }  # it continues in a second process
Write-Host 'Done.'
