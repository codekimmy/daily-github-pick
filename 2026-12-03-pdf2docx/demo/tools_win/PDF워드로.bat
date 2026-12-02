@echo off
chcp 65001 > nul
set PYTHONUTF8=1
rem PDF워드로.bat — PDF 파일을 이 실행 파일 위에 마우스로 끌어다 놓으면,
rem 같은 폴더의 PDF워드로.py(pdf2docx 사용)가 PDF 옆에 워드 문서(이름_워드.docx)를 만듭니다. 원본 PDF는 바뀌지 않습니다.
rem 여러 개를 한꺼번에, 또는 PDF가 든 폴더를 끌어다 놓아도 됩니다. 암호 걸린 PDF는 창에서 암호를 물어봅니다.
rem 먼저 파이썬 설치와 py -m pip install pdf2docx 가 끝나 있어야 하고, 이 .bat과 PDF워드로.py가 같은 폴더에 있어야 합니다.
rem (Windows 실행 확인 전 — 안의 파이썬 명령은 리눅스에서 같은 파일로 확인)

if "%~1"=="" (
  echo PDF 파일을 이 실행 파일 위에 마우스로 끌어다 놓으시기 바랍니다.
  pause
  exit /b
)
if not exist "%~dp0PDF워드로.py" (
  echo 같은 폴더에 PDF워드로.py 가 없습니다. GitHub 저장소에서 두 파일을 함께 받아 같은 폴더에 두시기 바랍니다.
  pause
  exit /b
)
py -c "import pdf2docx" > nul 2> nul
if errorlevel 1 (
  echo pdf2docx를 찾을 수 없습니다. 파이썬을 설치한 뒤 명령 프롬프트에서 py -m pip install pdf2docx 를 먼저 실행하시기 바랍니다.
  pause
  exit /b
)

py "%~dp0PDF워드로.py" %*
if errorlevel 1 echo 일부 파일을 바꾸지 못했습니다. 위의 문구를 GitHub 저장소 README의 '자주 나는 오류' 표에서 찾아보시기 바랍니다.
echo.
echo 결과 워드 문서를 열어 표·띄어쓰기·쪽 수가 원본과 같은지 꼭 확인하시기 바랍니다.
pause
