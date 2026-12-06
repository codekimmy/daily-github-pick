# 터미널 시연 (tools/record_terminal.sh 로 녹화). 문서는 모두 시연용 가상·합성 자료 (demo/sample/)
# 날짜 폴더에서 실행: bash demo/demo.sh — kordoc 4.25.51 이 설치돼 있어야 함 (PATH 또는 /tmp/kordoc-install)
export PATH="/tmp/kordoc-install/node_modules/.bin:$PATH"
p(){ printf '\033[1;32m$\033[0m %s\n' "$1"; sleep .8; eval "$1" 2>&1 | sed -e 's#/tmp/kddemo/##g' | grep -v -E "^\s*$"; sleep 1.8; }
H=$(cd "$(dirname "$0")" && pwd); rm -rf /tmp/kddemo; mkdir -p /tmp/kddemo && cp "$H"/sample/* /tmp/kddemo/ && cd /tmp/kddemo
echo "# 0) 설치 (Windows: npm install -g kordoc)"; p 'kordoc --version'
echo; echo "# 1) 한/글 문서(HWP) → 글(Markdown), 한컴오피스 없이"; p 'kordoc 결재표.hwp -o 결재표.md --silent && grep -c "<table>" 결재표.md'
echo; echo "# 2) 메모장 글 → 공문서 HWPX (번호·끝. 자동)"; p 'kordoc generate 안내문.md -o 안내문.hwpx'
p 'kordoc 안내문.hwpx --silent | sed -n "3,9p"'
echo; echo "# 3) 전화번호·이메일 가린 사본"; p 'kordoc redact 안내문.hwpx -o 안내문_가림.hwpx 2>&1 | head -4'
echo; echo "# 4) 두 문서 비교 (신구대조)"; p 'kordoc generate 안내문_수정.md -o 수정.hwpx --silent; kordoc compare 안내문.hwpx 수정.hwpx | head -3'
cd / && rm -rf /tmp/kddemo
echo; echo "※ 정보 제공용 · 2026-12-07 클라우드 시연 결과(운영자 직접 검증 아님) · 원본은 보관하고 결과를 직접 확인"; sleep 3
