@echo off
chcp 65001 > nul
rem 조용한곳빨리감기.bat — 영상·녹음 파일(또는 폴더)을 이 파일 위에 끌어다 놓으면, 같은 폴더의 조용한곳빨리감기.py로 조용한 구간만 빨리 감습니다
rem 결과: 원본 옆에 이름_빨리감기.mp4 (이미 있으면 (2)… 새 이름, 원본은 그대로)
cd /d "%~dp0"
where py > /dev/null 2>&1
if errorlevel 1 (
  echo 파이썬이 없습니다. 명령 프롬프트에서  winget install Python.Python.3.13  을 실행한 뒤 다시 해 보시기 바랍니다.
  pause
  exit /b
)
if "%~1"=="" (
  echo 영상이나 녹음 파일을 이 파일 위에 끌어다 놓으시기 바랍니다.
  pause
  exit /b
)
echo 1 = 기본 (말은 그대로, 조용한 곳 6배)
echo 2 = 몰아보기 (말 1.25배, 조용한 곳 8배)
echo 3 = 잡음이 깔린 녹음 (선풍기·에어컨 소리)
set /p MODE=번호를 넣고 Enter: 
set OPT=
if "%MODE%"=="2" set OPT=--몰아보기
if "%MODE%"=="3" set OPT=--잡음
py "%~dp0조용한곳빨리감기.py" %* %OPT%
explorer "%~dp1"
pause
