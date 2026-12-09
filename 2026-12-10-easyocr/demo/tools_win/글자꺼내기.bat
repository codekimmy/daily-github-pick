@echo off
chcp 65001 >nul
setlocal
rem 사진·캡처 속 글자를 글(.txt)로 꺼내는 실행 파일 (daily-github-pick 2026-12-10, EasyOCR)
rem 쓰는 법: 사진·캡처 파일(여러 개 가능)이나 폴더를 이 .bat 파일 위에 끌어다 놓습니다
rem 같은 폴더에 글자꺼내기.py 가 있어야 합니다
set PYTHONUTF8=1
set PYTHONWARNINGS=ignore
if "%~1"=="" (
  echo 사진·캡처 파일이나 폴더를 이 .bat 파일 위에 마우스로 끌어다 놓으시기 바랍니다.
  echo 결과는 사진과 같은 폴더에 "사진이름.txt"로 생깁니다.
  pause
  exit /b
)
where py >nul 2>&1
if errorlevel 1 (
  echo 파이썬이 설치되어 있지 않습니다.
  echo 명령 창에  winget install Python.Python.3.13  을 넣어 설치하고, 명령 창을 새로 연 뒤
  echo py -m pip install easyocr  를 넣어 EasyOCR을 설치하시기 바랍니다.
  pause
  exit /b
)
if not exist "%~dp0글자꺼내기.py" (
  echo 이 .bat 파일과 같은 폴더에 글자꺼내기.py 가 없습니다. GitHub 저장소에서 함께 받아 두시기 바랍니다.
  pause
  exit /b
)
py "%~dp0글자꺼내기.py" %*
if errorlevel 2 ( pause & exit /b )
rem 한 장만 넣었으면 결과 글을 클립보드에도 복사 (Ctrl+V로 붙여 넣기)
if "%~2"=="" if exist "%~1\" goto :open
if "%~2"=="" (
  powershell -NoProfile -Command "$p = Get-Content -LiteralPath (Join-Path $env:TEMP '글자꺼내기_마지막.txt') -Encoding UTF8 -Raw; if ($p) { Get-Content -LiteralPath $p.Trim() -Encoding UTF8 -Raw | Set-Clipboard; Write-Host '글을 클립보드에도 복사했습니다. 메모장·카톡 창에서 Ctrl+V로 붙여 넣으면 됩니다.' }"
)
:open
if exist "%~1\" ( explorer "%~1" ) else ( explorer "%~dp1" )
pause
