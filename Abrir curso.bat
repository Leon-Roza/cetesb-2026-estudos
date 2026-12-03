@echo off
setlocal
cd /d "%~dp0"

python -c "import sys" >nul 2>nul
if errorlevel 1 (
  echo Python nao encontrado. Abrindo o curso como arquivo local...
  echo Para o player funcionar dentro da pagina, instale o Python ou use o link "YouTube" de cada video.
  start "" "index.html"
  exit /b
)

echo Iniciando o servidor local do curso em http://localhost:8765 ...
start "CETESB 2026 - servidor local" /min cmd /c "python -m http.server 8765"
timeout /t 2 /nobreak >nul
start "" "http://localhost:8765/"
exit /b
