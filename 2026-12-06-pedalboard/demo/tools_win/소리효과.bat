@echo off
chcp 65001 > nul
rem 소리효과.bat — 녹음 파일(wav·mp3·flac·ogg)을 이 파일 위에 끌어다 놓으면, 같은 폴더의 소리효과.py로 효과를 겁니다
rem 결과: 원본 옆에 이름_효과.wav (이미 있으면 (2)… 새 이름, 원본은 그대로)
cd /d "%~dp0"
where py > nul 2>&1
if errorlevel 1 (
  echo 파이썬이 없습니다. 명령 프롬프트에서  winget install Python.Python.3.13  을 실행한 뒤 다시 해 보시기 바랍니다.
  pause
  exit /b
)
py -c "import pedalboard" > nul 2>&1
if errorlevel 1 (
  echo pedalboard가 없습니다. 명령 프롬프트에서  py -m pip install pedalboard  를 실행한 뒤 다시 해 보시기 바랍니다.
  pause
  exit /b
)
if "%~1"=="" (
  echo 녹음 파일을 이 파일 위에 끌어다 놓으시기 바랍니다.
  pause
  exit /b
)
echo 1 = 동굴      2 = 메아리     3 = 전화기     4 = 라디오
echo 5 = 다람쥐    6 = 굵은목소리 7 = 로봇       8 = 다듬기(팟캐스트)
echo 9 = 1.5배 빠르게 (목소리 높이 그대로)
set /p MODE=번호를 넣고 Enter: 
set FX=다듬기
set OPT=
if "%MODE%"=="1" set FX=동굴
if "%MODE%"=="2" set FX=메아리
if "%MODE%"=="3" set FX=전화기
if "%MODE%"=="4" set FX=라디오
if "%MODE%"=="5" set FX=다람쥐
if "%MODE%"=="6" set FX=굵은목소리
if "%MODE%"=="7" set FX=로봇
if "%MODE%"=="9" (
  set FX=원래대로
  set OPT=--속도 1.5
)
py "%~dp0소리효과.py" "%~1" %FX% %OPT%
explorer "%~dp1"
pause
