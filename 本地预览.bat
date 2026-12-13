@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"

set "NODE=node"
where node >nul 2>nul
if not errorlevel 1 goto havenode
set "NODE=C:\Users\steroal\.workbuddy\binaries\node\current\node.exe"
if exist "%NODE%" goto havenode
set "NODE=C:\Users\steroal\.workbuddy\binaries\node\versions\22.22.2-6\node.exe"
:havenode

echo.
echo  Local preview -^> http://localhost:4321/
echo    Azur Promilia : http://localhost:4321/promilia/
echo    Goods graph   : http://localhost:4321/promilia/materials/goods/
echo.
echo  Keep this window open. Press Ctrl+C to stop.
echo.

start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 4; Start-Process 'http://localhost:4321/'"

"%NODE%" node_modules\astro\astro.js dev --port 4321
pause
