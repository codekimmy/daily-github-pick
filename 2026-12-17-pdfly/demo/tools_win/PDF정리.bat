@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
rem ==================================================================
rem  PDF정리.bat — PDF·사진 파일(또는 폴더)을 이 파일 위에 끌어다 놓고 번호를 고르면
rem  원본과 같은 폴더에 결과 PDF를 새로 만듭니다 (원본은 그대로, 같은 이름이 있으면 (2)를 붙임)
rem    1 = PDF 합치기       : 끌어다 놓은 PDF를 화면에 보이는 순서대로 하나로 (폴더를 놓으면 그 안 PDF를 이름 순서로)
rem    2 = 쪽 빼기          : 첫 번째 PDF에서 입력한 쪽(1쪽부터 세는 번호)을 뺀 사본
rem    3 = 사진을 PDF로     : JPG·PNG 사진을 한 장에 한 쪽씩 PDF 하나로
rem    4 = 비밀번호 풀기    : 비밀번호를 아는 PDF의 잠금 풀린 사본 (합치기 전에)
rem  필요한 프로그램: 파이썬 3.11 이상 + pdfly (명령 프롬프트에서 py -m pip install pdfly)
rem  안 명령은 2026-12-17 리눅스 클라우드에서 같은 옵션으로 확인, 이 .bat 자체는 Windows 실행 확인 전
rem  파일 이름에 느낌표(!)가 있으면 제대로 처리되지 않을 수 있으니 이름을 바꾼 뒤 쓰시기 바랍니다
rem ==================================================================

py --version >nul 2>nul
if errorlevel 1 (
  echo [안내] 파이썬을 찾지 못했습니다.
  echo  1. https://www.python.org/downloads/ 에서 파이썬을 설치합니다
  echo  2. 설치 첫 화면에서 "Add python.exe to PATH"를 체크합니다
  echo  3. 이 파일에 PDF를 다시 끌어다 놓습니다
  pause
  exit /b 1
)
py -m pdfly --version >nul 2>nul
if errorlevel 1 (
  echo [안내] pdfly가 설치되어 있지 않습니다.
  echo  명령 프롬프트를 열고 다음 한 줄을 넣은 뒤, 이 파일에 PDF를 다시 끌어다 놓으시기 바랍니다
  echo    py -m pip install pdfly
  pause
  exit /b 1
)
if "%~1"=="" (
  echo [안내] PDF·사진 파일이나 폴더를 이 .bat 파일 위에 마우스로 끌어다 놓으시기 바랍니다.
  pause
  exit /b 1
)

echo.
echo  1. PDF 합치기        2. 쪽 빼기
echo  3. 사진을 PDF로      4. 비밀번호 풀기
echo.
set /p NUM=번호를 넣고 Enter: 
if "%NUM%"=="1" (set "WANT=.pdf") else if "%NUM%"=="2" (set "WANT=.pdf") else if "%NUM%"=="4" (set "WANT=.pdf") else if "%NUM%"=="3" (set "WANT=.jpg .jpeg .png") else (
  echo [안내] 1~4 가운데 하나를 넣으시기 바랍니다.
  pause
  exit /b 1
)

rem ----- 끌어다 놓은 파일·폴더를 차례로 모음 (폴더는 안의 파일을 이름 순서로) -----
set /a N=0
set "ARGS="
set "DIR="
echo.
echo 이 순서로 처리합니다:
:collect
if "%~1"=="" goto collected
if exist "%~1\" (
  for /f "delims=" %%f in ('dir /b /a-d /on "%~1\*.*"') do call :add "%~1\%%f"
) else (
  call :add "%~f1"
)
shift
goto collect
:collected
if %N%==0 (
  echo [안내] 처리할 파일이 없습니다. 1·2·4번은 PDF, 3번은 JPG·PNG 사진을 놓으시기 바랍니다.
  pause
  exit /b 1
)
echo.

if "%NUM%"=="1" goto merge
if "%NUM%"=="2" goto remove
if "%NUM%"=="3" goto photos
if "%NUM%"=="4" goto unlock

:merge
if %N% LSS 2 (
  echo [안내] 합치려면 PDF가 두 개 이상 있어야 합니다.
  pause
  exit /b 1
)
choice /c YN /m "위 순서로 합칩니까? 순서를 바꾸려면 N을 누르고, 파일 이름 앞에 01_ 02_ 처럼 번호를 붙인 뒤 폴더째 놓으시기 바랍니다"
if errorlevel 2 exit /b 0
call :uniq "%DIR%합친파일" ".pdf"
py -m pdfly cat !ARGS! -o "!OUT!"
goto finish

:remove
echo 뺄 쪽 번호를 넣으시기 바랍니다. 1쪽부터 셉니다.
echo   예: 2       → 2쪽만 뺌
echo   예: 2,7-8   → 2쪽, 7쪽, 8쪽을 뺌
set "PG="
set /p PG=뺄 쪽: 
set "PG=!PG: =!"
if "!PG!"=="" exit /b 1
echo !PG!| findstr /r /x /c:"[0123456789,-]*" >nul
if errorlevel 1 (
  echo [안내] 숫자와 쉼표^(,^), 줄표^(-^)만 넣으시기 바랍니다.
  pause
  exit /b 1
)
set "RANGES="
for %%r in (!PG!) do call :conv %%r
call :uniq "%DIR%!FIRSTNAME!_쪽뺌" ".pdf"
py -m pdfly rm -o "!OUT!" "!FIRST!" !RANGES!
goto finish

:photos
call :uniq "%DIR%사진모음" ".pdf"
py -m pdfly x2pdf !ARGS! -o "!OUT!"
echo [참고] 사진 크기 그대로 쪽이 만들어지므로, 인쇄할 때는 "용지에 맞춤"을 고르시기 바랍니다.
goto finish

:unlock
set "PW="
set /p PW=비밀번호: 
call :uniq "%DIR%!FIRSTNAME!_비밀번호풀림" ".pdf"
py -m pdfly decrypt -p "!PW!" "!FIRST!" "!OUT!"
goto finish

:finish
if errorlevel 1 (
  echo.
  echo [실패] 비밀번호가 걸린 PDF이거나, PDF가 아닌 파일^(HWP 등^)이 섞였을 수 있습니다.
  echo        비밀번호가 걸린 PDF는 4번으로 먼저 잠금을 푼 뒤 합치시기 바랍니다.
  pause
  exit /b 1
)
echo.
echo 끝났습니다: !OUT!
explorer "%DIR%"
pause
exit /b 0

rem ----- 파일 하나를 목록에 더함 (고른 일에 맞는 확장자만) -----
:add
set "X=%~x1"
set "OK="
for %%e in (%WANT%) do if /i "!X!"=="%%e" set "OK=1"
if not defined OK exit /b 0
set /a N+=1
set ARGS=!ARGS! "%~f1"
if !N!==1 (
  set "DIR=%~dp1"
  set "FIRST=%~f1"
  set "FIRSTNAME=%~n1"
)
echo   !N!. %~nx1
exit /b 0

rem ----- 사람이 세는 쪽 번호(1부터) → pdfly 번호(0부터): 2 → 1, 7-8 → 6:8 -----
:conv
for /f "tokens=1,2 delims=-" %%a in ("%~1") do (
  set /a S=%%a-1
  if "%%b"=="" (set "RANGES=!RANGES! !S!") else (set "RANGES=!RANGES! !S!:%%b")
)
exit /b 0

rem ----- 같은 이름이 있으면 (2) (3) … 을 붙여 OUT 에 넣음 (pdfly는 묻지 않고 덮어쓰므로) -----
:uniq
set "OUT=%~1%~2"
set /a K=1
:uniq_next
if not exist "!OUT!" exit /b 0
set /a K+=1
set "OUT=%~1(!K!)%~2"
goto uniq_next
