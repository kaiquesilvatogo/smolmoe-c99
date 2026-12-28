@echo off
setlocal
set "base=%~dp0"
set "gui=%base%smolmoe-gui.exe"
if not exist "%gui%" (
    set "gui=%~dp0..\build\smolmoe-gui.exe"
    set "base=%~dp0..\"
)
set "modelo=%base%models\qwen2.5-0.5b-instruct-abliterated-v3\model.smoe"
if not exist "%gui%" (
    echo Janela ausente. Compile o projeto com make gui.
    pause
    exit /b 1
)
if not exist "%modelo%" (
    echo Modelo ausente em "%modelo%". Consulte docs\MODELS.md.
    pause
    exit /b 1
)
start "" "%gui%" "%modelo%" --threads 1 --context 2048
