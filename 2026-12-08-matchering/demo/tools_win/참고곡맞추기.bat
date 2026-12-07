@echo off
chcp 65001 > nul
rem 참고곡맞추기.bat — 내 노래(녹음) 파일을 이 파일 위에 끌어다 놓으면, 참고곡을 물어본 뒤 같은 폴더의 참고곡맞추기.py로 맞춥니다
rem 결과: 내 노래 옆에 이름_맞춤.wav (이미 있으면 (2)… 새 이름, 원본은 그대로)
cd /d "%~dp0"
where py > nul 2>&1
if errorlevel 1 (
  echo 파이썬이 없습니다. 명령 프롬프트에서  winget install Python.Python.3.13  을 실행한 뒤 다시 해 보시기 바랍니다.
  pause
  exit /b
)
py -c "import matchering" > nul 2>&1
if errorlevel 1 (
  echo matchering이 없습니다. 명령 프롬프트에서  py -m pip install matchering  을 실행한 뒤 다시 해 보시기 바랍니다.
  pause
  exit /b
)
if "%~1"=="" (
  echo 내 노래 파일을 이 파일 위에 끌어다 놓으시기 바랍니다.
  pause
  exit /b
)
echo 내 노래: %~nx1
echo 참고곡 파일을 마우스로 이 창에 끌어다 놓은 뒤 Enter 키를 누르시기 바랍니다.
set /p REF=참고곡: 
set REF=%REF:"=%
echo 1 = wav로 저장 (기본)   2 = mp3로 저장   3 = wav + 30초 미리듣기 2개
set /p MODE=번호를 넣고 Enter: 
set OPT=
if "%MODE%"=="2" set OPT=--mp3
if "%MODE%"=="3" set OPT=--미리듣기
py "%~dp0참고곡맞추기.py" "%~1" "%REF%" %OPT%
explorer "%~dp1"
pause
