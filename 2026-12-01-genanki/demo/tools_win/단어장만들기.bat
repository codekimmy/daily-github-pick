@echo off
chcp 65001 > nul
set PYTHONUTF8=1
rem 단어장만들기.bat — 단어장 CSV 파일(앞면,뒷면[,예문])을 이 실행 파일 위에 마우스로 끌어다 놓으면,
rem 같은 폴더의 단어장만들기.py(genanki 사용)가 원본 옆에 "이름.apkg"(Anki 카드 파일)를 만듭니다. 원본 CSV는 바뀌지 않습니다.
rem 1 = 두 방향 카드(앞→뒤, 뒤→앞) / 2 = 앞→뒤 카드만. 여러 파일을 한꺼번에 끌어다 놓아도 됩니다.
rem 엑셀에서 'CSV(쉼표로 분리)'로 저장한 파일(CP949)도 읽습니다.
rem 먼저 파이썬 설치와 py -m pip install genanki 가 끝나 있어야 하고, 이 .bat과 단어장만들기.py가 같은 폴더에 있어야 합니다.
rem (Windows 실행 확인 전 — 안의 파이썬 명령은 리눅스에서 같은 옵션으로 확인)

if "%~1"=="" (
  echo 단어장 CSV 파일을 이 실행 파일 위에 마우스로 끌어다 놓으시기 바랍니다.
  pause
  exit /b
)
if not exist "%~dp0단어장만들기.py" (
  echo 같은 폴더에 단어장만들기.py 가 없습니다. GitHub 저장소에서 두 파일을 함께 받아 같은 폴더에 두시기 바랍니다.
  pause
  exit /b
)
py -c "import genanki" > nul 2> nul
if errorlevel 1 (
  echo genanki를 찾을 수 없습니다. 파이썬을 설치한 뒤 명령 프롬프트에서 py -m pip install genanki 를 먼저 실행하시기 바랍니다.
  pause
  exit /b
)

echo 1 = 두 방향 카드 (앞→뒤, 뒤→앞)
echo 2 = 앞→뒤 카드만
set /p KIND=번호를 입력하고 Enter를 누르시기 바랍니다:
set "OPT="
if "%KIND%"=="2" set "OPT=--한쪽만"

:next
if "%~1"=="" goto done
set "OUT=%~dpn1.apkg"
set "YN=Y"
if exist "%OUT%" set /p YN="%~n1.apkg 가 이미 있습니다. 덮어쓰겠습니까? (Y/N): "
if /i not "%YN%"=="Y" (
  echo 건너뜁니다: %~nx1
  shift
  goto next
)
echo.
echo 만드는 중입니다: %~nx1
py "%~dp0단어장만들기.py" "%~f1" %OPT%
if not exist "%OUT%" (
  echo 카드 파일을 만들지 못했습니다. 위의 영어 문구를 GitHub 저장소 README의 '자주 나는 오류' 표에서 찾아보시기 바랍니다.
)
set "LAST=%OUT%"
shift
goto next

:done
echo.
echo 끝났습니다. Anki를 켜고 .apkg 파일을 두 번 누르거나 Anki의 파일 → 가져오기로 불러온 뒤, 카드 내용을 확인하시기 바랍니다.
if defined LAST if exist "%LAST%" explorer /select,"%LAST%"
pause
