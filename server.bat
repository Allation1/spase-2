@echo off
taskkill /f /im node.exe >nul 2>&1
cd /d C:\Users\Andrii\Documents\a
node server.js
pause