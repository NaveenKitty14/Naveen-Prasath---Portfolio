@echo off
title Portfolio + NP Admin Launcher
echo Starting Public Portfolio on http://localhost:5173 ...
start "Public Portfolio (5173)" cmd /k "cd /d "%~dp0" && npm.cmd run dev"
echo Starting Standalone NP Admin on http://localhost:5174 ...
start "NP Admin Studio (5174)" cmd /k "cd /d "%~dp0admin-app" && npm.cmd run dev"
echo.
echo Both apps are launching!
echo   Portfolio : http://localhost:5173/
echo   NP Admin  : http://localhost:5174/  (PIN: 1425)
echo.
pause
