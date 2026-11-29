@echo off
chcp 65001 > nul
set PYTHONUTF8=1
rem 얼굴가림.bat — 사진·영상 파일(jpg·png·mp4 등)을 이 실행 파일 위에 마우스로 끌어다 놓으면,
rem deface가 얼굴을 찾아 가린 결과를 원본 옆에 "이름_얼굴가림.확장자"로 저장합니다. 원본 파일은 바뀌지 않습니다.
rem 1 = 흐림(기본) / 2 = 모자이크 / 3 = 검은 상자. 영상은 원래 소리도 함께 남깁니다(-k).
rem 여러 파일을 한꺼번에 끌어다 놓아도 됩니다. 사진 속 위치 정보(GPS 등)는 결과에서 지워집니다.
rem 먼저 파이썬 설치와 py -m pip install deface 가 끝나 있어야 합니다. (Windows 실행 확인 전 — 같은 옵션은 리눅스에서 확인)

if "%~1"=="" (
  echo 사진·영상 파일을 이 실행 파일 위에 마우스로 끌어다 놓으시기 바랍니다.
  pause
  exit /b
)
py -m deface.deface --version > nul 2> nul
if errorlevel 1 (
  echo deface를 찾을 수 없습니다. 파이썬을 설치한 뒤 명령 프롬프트에서 py -m pip install deface 를 먼저 실행하시기 바랍니다.
  pause
  exit /b
)

echo 1 = 흐림 (기본)
echo 2 = 모자이크
echo 3 = 검은 상자
set /p KIND=번호를 입력하고 Enter를 누르시기 바랍니다:
set "MODE=--replacewith blur"
if "%KIND%"=="2" set "MODE=--replacewith mosaic"
if "%KIND%"=="3" set "MODE=--replacewith solid --boxes"

:next
if "%~1"=="" goto done
set "OUT=%~dpn1_얼굴가림%~x1"
if exist "%OUT%" (
  set /p YN="%~n1_얼굴가림%~x1 가 이미 있습니다. 덮어쓰겠습니까? (Y/N): "
)
if exist "%OUT%" if /i not "%YN%"=="Y" (
  echo 건너뜁니다: %~nx1
  shift
  goto next
)
echo.
echo 처리 중입니다: %~nx1  (영상은 1분짜리에 몇 분 걸릴 수 있습니다)
py -m deface.deface %MODE% -k -o "%OUT%" "%~f1"
if not exist "%OUT%" (
  echo 결과 파일을 만들지 못했습니다. 위의 영어 문구를 GitHub 저장소 README의 '자주 나는 오류' 표에서 찾아보시기 바랍니다.
)
set "LAST=%OUT%"
shift
goto next

:done
echo.
echo 끝났습니다. 결과를 눈으로 확인한 뒤 올리시기 바랍니다. 놓친 얼굴이 있을 수 있습니다.
if defined LAST if exist "%LAST%" explorer /select,"%LAST%"
pause
