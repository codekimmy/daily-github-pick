@echo off
chcp 65001 > nul
set PYTHONUTF8=1
rem 파형영상.bat — 노래·녹음 파일(mp3·wav·m4a 등)을 이 실행 파일 위에 마우스로 끌어다 놓으면,
rem seewav가 소리에 맞춰 막대가 움직이는 영상을 만들어 원본 옆에 "이름_파형.mp4"로 저장합니다. 원본 파일은 바뀌지 않습니다.
rem 1 = 유튜브용 가로 1920x1080 / 2 = 쇼츠용 세로 1080x1920 / 3 = 작은 기본 크기 480x300
rem 먼저 파이썬·ffmpeg 설치와 py -m pip install seewav 가 끝나 있어야 합니다. (Windows 실행 확인 전 — 같은 옵션은 리눅스에서 확인)

if "%~1"=="" (
  echo 노래·녹음 파일을 이 실행 파일 위에 마우스로 끌어다 놓으시기 바랍니다.
  pause
  exit /b
)
where ffmpeg > nul 2> nul
if errorlevel 1 (
  echo ffmpeg를 찾을 수 없습니다. 명령 프롬프트에서 winget install Gyan.FFmpeg 로 설치한 뒤
  echo 명령 프롬프트 창을 모두 닫고 다시 실행하시기 바랍니다.
  pause
  exit /b
)
py -m seewav -h > nul 2> nul
if errorlevel 1 (
  echo seewav를 찾을 수 없습니다. 파이썬을 설치한 뒤 명령 프롬프트에서 py -m pip install seewav 를 먼저 실행하시기 바랍니다.
  pause
  exit /b
)

set "OUT=%~dpn1_파형.mp4"
echo 1 = 유튜브용 가로 (1920x1080)
echo 2 = 쇼츠용 세로 (1080x1920)
echo 3 = 작은 기본 크기 (480x300)
set /p KIND=번호를 입력하고 Enter를 누르시기 바랍니다:
set "SIZE=-W 1920 -H 1080 -r 30"
if "%KIND%"=="2" set "SIZE=-W 1080 -H 1920 -r 30"
if "%KIND%"=="3" set "SIZE="

if exist "%OUT%" (
  set /p YN="%~n1_파형.mp4 가 이미 있습니다. 덮어쓰겠습니까? (Y/N): "
)
if exist "%OUT%" if /i not "%YN%"=="Y" (
  echo 취소했습니다.
  pause
  exit /b
)

echo.
echo 만드는 중입니다. 3분 노래는 몇 분 걸릴 수 있습니다...
py -m seewav %SIZE% "%~f1" "%OUT%"
if errorlevel 1 (
  echo.
  echo 영상을 만들지 못했습니다. 위의 마지막 줄 영어 문구를 GitHub 저장소 README의 '자주 나는 오류' 표에서 찾아보시기 바랍니다.
  pause
  exit /b
)
echo.
echo 끝났습니다: %OUT%
explorer /select,"%OUT%"
pause
