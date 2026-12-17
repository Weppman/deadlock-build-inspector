@echo off
rem Installs the packages the item finder needs into your own Python. Run it once.
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 (
  echo Python was not found. Install it from https://www.python.org/downloads/ and try again.
  pause
  exit /b 1
)
py -3 -m pip install -r requirements.txt
if errorlevel 1 (
  echo.
  echo That did not work. The lines above say why.
) else (
  echo.
  echo Done. Continue with the next step in README.md.
)
pause
