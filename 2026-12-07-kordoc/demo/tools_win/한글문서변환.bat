@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
rem ==================================================================
rem  한글문서변환.bat — 한글(HWP·HWPX)·PDF·워드 파일을 이 파일 위에 끌어다 놓으면
rem  번호를 골라 원본과 같은 폴더에 결과를 만듭니다 (원본은 그대로, 같은 이름이 있으면 (2)를 붙임)
rem    1 = 글로 읽기 (.md, 메모장으로 열림)      : HWP·HWPX·PDF·DOCX·XLSX
rem    2 = HWPX로 바꾸기 (서식 그대로)           : HWP만
rem    3 = 쪽 그림(PNG) 미리보기                 : HWP·HWPX만
rem    4 = 개인정보 가린 사본 (전화·이메일 등)   : HWP·HWPX (그 밖의 파일은 가린 .md)
rem  필요한 프로그램: Node.js + kordoc (npm install -g kordoc)
rem  안 명령은 2026-12-07 리눅스 클라우드에서 같은 옵션으로 확인, 이 .bat 자체는 Windows 실행 확인 전
rem ==================================================================

where kordoc >nul 2>nul
if errorlevel 1 (
  echo [안내] kordoc 명령을 찾지 못했습니다.
  echo  1. https://nodejs.org 에서 Node.js LTS 버전을 설치합니다
  echo  2. 명령 프롬프트를 새로 열고 npm install -g kordoc 을 입력합니다
  echo  3. 이 파일에 문서를 다시 끌어다 놓습니다
  pause
  exit /b 1
)
if "%~1"=="" (
  echo [안내] 한글·PDF 문서 파일을 이 .bat 파일 위에 마우스로 끌어다 놓으시기 바랍니다.
  pause
  exit /b 1
)

echo.
echo  1. 글로 읽기 (.md)          2. HWPX로 바꾸기 (HWP만)
echo  3. 쪽 그림(PNG) 미리보기    4. 개인정보 가린 사본
echo.
set /p NUM=번호를 넣고 Enter: 

:loop
if "%~1"=="" goto done
set "SRC=%~1"
set "DIR=%~dp1"
set "NAME=%~n1"
set "EXT=%~x1"
echo 처리 중: %~nx1
if "%NUM%"=="1" (
  call :uniq "%DIR%%NAME%" ".md"
  call kordoc "%SRC%" -o "!OUT!" --silent
)
if "%NUM%"=="2" (
  if /i not "%EXT%"==".hwp" ( echo  [건너뜀] HWP 파일만 HWPX로 바꿉니다 ) else (
    call :uniq "%DIR%%NAME%_변환" ".hwpx"
    call kordoc to-hwpx "%SRC%" -o "!OUT!"
  )
)
if "%NUM%"=="3" (
  call :uniq "%DIR%%NAME%_쪽그림" ""
  call kordoc render "%SRC%" --format png -d "!OUT!"
)
if "%NUM%"=="4" (
  set "OEXT=.md"
  if /i "%EXT%"==".hwp" set "OEXT=.hwp"
  if /i "%EXT%"==".hwpx" set "OEXT=.hwpx"
  call :uniq "%DIR%%NAME%_가림" "!OEXT!"
  call kordoc redact "%SRC%" -o "!OUT!"
)
if errorlevel 1 echo  [실패] %~nx1 — 지원하지 않는 파일이거나 암호가 걸린 문서일 수 있습니다
shift
goto loop

:done
echo.
echo 끝났습니다. 원본 문서가 있던 폴더를 엽니다.
explorer "%DIR%"
pause
exit /b 0

rem ----- 같은 이름이 있으면 (2) (3) … 을 붙여 OUT 에 넣음 (덮어쓰지 않기) -----
:uniq
set "OUT=%~1%~2"
set /a N=1
:uniq_next
if not exist "!OUT!" exit /b 0
set /a N+=1
set "OUT=%~1(!N!)%~2"
goto uniq_next
