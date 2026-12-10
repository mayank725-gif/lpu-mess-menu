@echo off
title LPU Mess App Installer
echo ====================================================
echo        LPU Boys Mess Menu - App Installer
echo ====================================================
echo.
echo Installing desktop app shortcut...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0create-shortcut.ps1"
echo.
echo Done! App installed and launched in standalone app window.
pause
