# 터미널 시연 (tools/record_terminal.sh 로 녹화). 소리는 모두 시연용 가상 자료 (demo/mksample.py)
# 날짜 폴더에서 실행: bash demo/demo.sh — matchering 2.0.6 + pyloudnorm(측정용)이 설치된 파이썬 필요
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1" 2>&1 | grep -v -iE "warn|^\s*$"; sleep 1.8; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/mgdemo; mkdir -p /tmp/mgdemo && cp "$H"/sample/가상내노래.wav "$H"/sample/가상참고곡_신나는.wav "$H"/sample/가상참고곡_잔잔한.wav "$H"/tools_win/참고곡맞추기.py "$H"/measure.py /tmp/mgdemo/ && cd /tmp/mgdemo && mv 가상내노래.wav 내노래.wav && mv 가상참고곡_신나는.wav 신나는곡.wav && mv 가상참고곡_잔잔한.wav 잔잔한곡.wav
cat > 재기.py <<'P'
import sys; from measure import measure
for f in sys.argv[1:]:
    m = measure(f); print(f"{f:<18} 크기 {m['lufs']:>6} LUFS · 최고점 {m['peak']:>5} dB · 좌우 넓이 {m['width']:>5}%")
P
echo "# 0) 설치 (Windows: py -m pip install matchering) — 명령어가 없어 예제 파일 참고곡맞추기.py 로 씀"; p 'pip show matchering 2>/dev/null | head -2'
echo; echo "# 1) 가상 내 노래 40초를 '신나는 참고곡'에 맞추기"; p 'python3 참고곡맞추기.py 내노래.wav 신나는곡.wav'
echo; echo "# 2) 같은 노래를 '잔잔한 참고곡'에 맞추기 (같은 이름이 있어 (2))"; p 'python3 참고곡맞추기.py 내노래.wav 잔잔한곡.wav'
echo; echo "# 3) 재 보기 (시연용 측정 코드)"; p 'python3 재기.py 내노래.wav 신나는곡.wav 내노래_맞춤.wav 잔잔한곡.wav "내노래_맞춤(2).wav"'
echo; echo "# 4) 같은 파일을 두 번 넣으면"; p 'python3 참고곡맞추기.py 내노래.wav 내노래.wav'
cd / && rm -rf /tmp/mgdemo
echo; echo "※ 정보 제공용 · 2026-12-08 클라우드 시연 결과(운영자 직접 검증 아님) · 원본은 보관하고 결과를 귀로 확인"; sleep 3
