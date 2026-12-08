@echo off
chcp 65001 > nul
rem 수학그림.bat — 이 파일을 마우스로 두 번 누르면 시드 번호·색·크기를 묻고, 같은 폴더의 수학그림.py로 samila 그림(PNG)을 만듭니다
rem 결과: 이 .bat 파일이 있는 폴더에 수학그림_번호_색_모양_크기.png (+ 같은 이름의 .json 설정 파일). 같은 이름이 있으면 (2)를 붙임 (덮어쓰지 않음)
cd /d "%~dp0"
where py > nul 2>&1
if errorlevel 1 (
  echo 파이썬이 없습니다. 명령 프롬프트에서  winget install Python.Python.3.13  을 실행한 뒤 다시 해 보시기 바랍니다.
  pause
  exit /b
)
py -c "import samila" > nul 2>&1
if errorlevel 1 (
  echo samila가 설치되어 있지 않습니다. 명령 프롬프트에서  py -m pip install samila  를 실행한 뒤 다시 해 보시기 바랍니다.
  pause
  exit /b
)
set /p SEED=시드 번호를 넣고 Enter (여러 개는 띄어쓰기, 예: 1018 77 2026): 
echo 색: 1 = 밤하늘  2 = 금빛  3 = 노을  4 = 연필
set /p C=번호를 넣고 Enter (그냥 Enter = 밤하늘): 
set COL=밤하늘
if "%C%"=="2" set COL=금빛
if "%C%"=="3" set COL=노을
if "%C%"=="4" set COL=연필
echo 크기: 1 = 정사각 2000×2000  2 = 바탕화면 1920×1080  3 = 휴대폰 1080×1920
set /p Z=번호를 넣고 Enter (그냥 Enter = 정사각): 
set SIZE=정사각
if "%Z%"=="2" set SIZE=바탕화면
if "%Z%"=="3" set SIZE=휴대폰
py "%~dp0수학그림.py" %SEED% --색 %COL% --크기 %SIZE%
explorer "%~dp0"
pause
