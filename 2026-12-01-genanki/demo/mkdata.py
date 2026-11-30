"""results.json + 시연용 단어장 → render/data.js (RES, WORDS, CLOZE) 와 render/img/ 과일 그림 (bench.py 다음에 실행)
CARD: Anki 공식 파이썬 라이브러리가 그린 카드 앞·뒤 HTML (bench.py 의 results-raw.json) — 영상 속 카드 글자는 이 값 그대로"""
import json, os, re, csv, shutil
H = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(H, 'sample'); IMG = os.path.join(H, 'render', 'img'); os.makedirs(IMG, exist_ok=True)
R = json.load(open(os.path.join(H, 'results.json'), encoding='utf-8'))
raw = json.load(open(os.path.join(H, 'results-raw.json'), encoding='utf-8'))
txt = lambda h: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', re.sub(r'<style>.*?</style>', '', h, flags=re.S))).strip()
txt0 = lambda h: re.sub(r'<[^>]+>', '', re.sub(r'<style>.*?</style>', '', h, flags=re.S)).strip()
CARD = {'vocab': [dict(q=txt(c['q']), a=txt(c['a'])) for c in raw['vocab_html']],
        'cloze': [dict(q=txt0(c['q']), a=txt0(c['a'])) for c in raw['cloze_html']]}
WORDS = [r for r in csv.reader(open(os.path.join(S, '영어단어장.csv'), encoding='utf-8-sig'))][1:]
CLOZE = [l for l in open(os.path.join(S, '한국사빈칸.txt'), encoding='utf-8').read().split('\n') if l]
for f in os.listdir(os.path.join(S, '과일그림')): shutil.copy(os.path.join(S, '과일그림', f), os.path.join(IMG, f))
with open(os.path.join(H, 'render', 'data.js'), 'w', encoding='utf-8') as f:
    f.write('const RES = ' + json.dumps(R, ensure_ascii=False) + ';\n')
    f.write('const CARD = ' + json.dumps(CARD, ensure_ascii=False) + ';\n')
    f.write('const WORDS = ' + json.dumps(WORDS, ensure_ascii=False) + ';\n')
    f.write('const CLOZE = ' + json.dumps(CLOZE, ensure_ascii=False) + ';\n')
print(CARD)
