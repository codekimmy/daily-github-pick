# 터미널 시연 (tools/record_terminal.sh 로 녹화)
# 날짜 폴더에서 실행: PATH=/tmp/sv/bin:$PATH bash demo/demo.sh — samila 1.6 이 설치된 파이썬이 PATH 맨 앞에 있어야 함
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1" 2>&1 | grep -v -iE "^\s*$|warn\(" ; sleep 1.8; }
H=$(cd "$(dirname "$0")" && pwd); D=/tmp/samdemo; mkdir -p $D && cp "$H"/tools_win/수학그림.py $D/ && cd $D && find $D -name '수학그림_*' -delete
export MPLBACKEND=Agg
echo "# 0) 설치 (Windows: py -m pip install samila)"; p 'pip show samila 2>/dev/null | head -2'
echo; echo "# 1) 명령어: 씨앗 번호 두 개(공식·그림)를 같게 두 번 → 파일 내용 비교"; p 'samila --function-seed 1004 --seed 1004 --save-image a.png --no-display; samila --function-seed 1004 --seed 1004 --save-image b.png --no-display; md5sum a.png b.png'
echo; echo "# 2) 명령어 --load-config 는 오류 (시연 결과)"; p 'echo "{}" > c.json; samila --load-config c.json --save-image c.png --no-display; ls c.png'
echo; echo "# 3) 예제 파일: 씨앗 1018 → 원 모양 밤하늘 그림, 같은 번호 다시"; p 'python3 수학그림.py 1018'
p 'python3 수학그림.py 1018 --색 노을 --크기 휴대폰'
cd / && rm -rf $D
echo; echo "※ 정보 제공용 · 2026-12-05 클라우드 시연 결과(운영자 직접 검증 아님) · 무작위 공식은 빈 그림이 자주 나옴"; sleep 3
