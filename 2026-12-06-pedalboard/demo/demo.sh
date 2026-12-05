# 터미널 시연 (tools/record_terminal.sh 로 녹화). 소리는 모두 시연용 가상 자료 (demo/mksample.py)
# 날짜 폴더에서 실행: bash demo/demo.sh — pedalboard 0.9.26 이 설치된 파이썬 필요
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1" 2>&1 | grep -v -iE "warn|^\s*$"; sleep 1.8; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/pbdemo; mkdir -p /tmp/pbdemo && cp "$H"/sample/가상브이로그목소리.wav "$H"/sample/가상목소리.mp3 "$H"/sample/가상목소리.m4a "$H"/tools_win/소리효과.py /tmp/pbdemo/ && cd /tmp/pbdemo && mv 가상브이로그목소리.wav 목소리.wav
echo "# 0) 설치 (Windows: py -m pip install pedalboard) — 명령어가 없어 예제 파일 소리효과.py 로 씀"; p 'pip show pedalboard 2>/dev/null | head -2'
echo; echo "# 1) 가상 목소리 21.8초에 효과 4가지"; p 'python3 소리효과.py 목소리.wav 동굴 전화기 다람쥐 다듬기'
echo; echo "# 2) 목소리 높이는 그대로 1.5배 빠르게"; p 'python3 소리효과.py 목소리.wav 원래대로 --속도 1.5'
echo; echo "# 3) mp3는 바로 읽고 mp3로 저장 · m4a는 이 컴퓨터(리눅스)에서 못 읽음"; p 'python3 소리효과.py 가상목소리.mp3 메아리 --mp3'
p 'python3 소리효과.py 가상목소리.m4a 동굴 | tail -2'
cd / && rm -rf /tmp/pbdemo
echo; echo "※ 정보 제공용 · 2026-12-06 클라우드 시연 결과(운영자 직접 검증 아님) · 원본 녹음은 보관하고 결과를 귀로 확인"; sleep 3
