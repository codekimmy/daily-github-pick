@echo off
chcp 65001 > nul
set PYTHONUTF8=1
rem 사진비율바꾸기.bat — 사진 파일(JPG·PNG)을 이 실행 파일 위에 마우스로 끌어다 놓으면,
rem 같은 폴더의 사진비율바꾸기.py(seam-carving 사용)가 사진 속 중요한 것은 그대로 두고 비율만 바꾼 사진을 원본 옆에 만듭니다.
rem 결과 이름: 원본이름_솔기_가로x세로.jpg (원본 사진은 바뀌지 않습니다). 여러 장을 한꺼번에 끌어다 놓아도 됩니다.
rem 먼저 파이썬 설치와 py -m pip install seam-carving pillow 가 끝나 있어야 하고, 이 .bat과 사진비율바꾸기.py가 같은 폴더에 있어야 합니다.
rem (Windows 실행 확인 전 — 안의 파이썬 명령은 리눅스에서 같은 옵션으로 확인)

if "%~1"=="" (
  echo 사진 파일을 이 실행 파일 위에 마우스로 끌어다 놓으시기 바랍니다.
  pause
  exit /b
)
if not exist "%~dp0사진비율바꾸기.py" (
  echo 같은 폴더에 사진비율바꾸기.py 가 없습니다. GitHub 저장소에서 두 파일을 함께 받아 같은 폴더에 두시기 바랍니다.
  pause
  exit /b
)
py -c "import seam_carving, PIL" > nul 2> nul
if errorlevel 1 (
  echo seam-carving을 찾을 수 없습니다. 파이썬을 설치한 뒤 명령 프롬프트에서 py -m pip install seam-carving pillow 를 먼저 실행하시기 바랍니다.
  pause
  exit /b
)

echo 1 = 정사각형 (1:1)
echo 2 = 인스타그램 세로 (4:5)
echo 3 = 가로 영상 화면 (16:9)
echo 4 = 세로 쇼츠 화면 (9:16)
set /p KIND=번호를 입력하고 Enter를 누르시기 바랍니다:
set "RATIO=1:1"
if "%KIND%"=="2" set "RATIO=4:5"
if "%KIND%"=="3" set "RATIO=16:9"
if "%KIND%"=="4" set "RATIO=9:16"
echo 큰 사진은 오래 걸립니다 (시연: 가로 1920 → 1280픽셀에 29.2초).

:next
if "%~1"=="" goto done
echo.
echo 바꾸는 중입니다: %~nx1
py "%~dp0사진비율바꾸기.py" "%~f1" --비율 %RATIO%
if errorlevel 1 echo 사진을 바꾸지 못했습니다. 위의 문구를 GitHub 저장소 README의 '자주 나는 오류' 표에서 찾아보시기 바랍니다.
set "LASTDIR=%~dp1"
shift
goto next

:done
echo.
echo 끝났습니다. 원본 사진 옆에 "_솔기_" 가 붙은 새 사진이 생겼습니다. 사진 속 사람·물건이 찌그러지지 않았는지 꼭 확인하시기 바랍니다.
if defined LASTDIR explorer "%LASTDIR%"
pause
