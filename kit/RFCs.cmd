@echo off
setlocal
set "pasta=%~dp0"
if exist "%pasta%smolmoe-gui.exe" (
    start "" "%pasta%smolmoe-gui.exe" --manual --manuais "%pasta%manuais\rfc.smman"
) else (
    start "" "%pasta%..\build\smolmoe-gui.exe" --manual --manuais "%pasta%..\manuais\rfc.smman"
)
