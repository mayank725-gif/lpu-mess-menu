$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$indexPath = Join-Path $scriptDir "index.html"
$iconPath = Join-Path $scriptDir "icon-192.png"
$desktop = [Environment]::GetFolderPath("Desktop")

$wshShell = New-Object -ComObject WScript.Shell
$shortcutPath = Join-Path $desktop "LPU Mess Menu.lnk"
$shortcut = $wshShell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = "msedge.exe"
$shortcut.Arguments = "--app=""file:///$($indexPath -replace '\\', '/')"""
$shortcut.IconLocation = $iconPath
$shortcut.Description = "LPU Boys Hostel Mess Menu App"
$shortcut.Save()

Write-Host "[SUCCESS] Desktop App Shortcut created at: $shortcutPath" -ForegroundColor Green
Start-Process "msedge.exe" -ArgumentList "--app=""file:///$($indexPath -replace '\\', '/')"""
