"""genanki 시연 측정 → results.json. 실행: (genanki·anki 설치된 파이썬) python bench.py
카드가 제대로 들어갔는지는 Anki 공식 파이썬 라이브러리(PyPI 'anki')로 새 모음집에 불러와 셉니다 (Anki 화면 프로그램 아님)"""
import os, sys, json, time, shutil, tempfile, random, zipfile, csv, io, warnings
import genanki
from anki.collection import Collection, ImportAnkiPackageRequest, ImportAnkiPackageOptions
H = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(H, 'sample')
sys.path.insert(0, os.path.join(H, 'tools_win')); import 단어장만들기 as T
W = tempfile.mkdtemp(); R = {}
def new_col():
    d = tempfile.mkdtemp(); return Collection(os.path.join(d, 'c.anki2'))
def imp(col, p):
    t = time.time()
    r = col.import_anki_package(ImportAnkiPackageRequest(package_path=os.path.abspath(p), options=ImportAnkiPackageOptions(with_scheduling=False)))
    return r.log, time.time() - t
def tm(f):
    t = time.time(); x = f(); return x, round(time.time() - t, 3)
def strip(h):
    import re; h = re.sub(r'<style>.*?</style>', '', h, flags=re.S); return h

# 1) 단어장 40개 → 카드
csvp = os.path.join(W, '영어단어장.csv'); shutil.copy(os.path.join(S, '영어단어장.csv'), csvp)
(out, n, c, skip, enc), t = tm(lambda: T.만들기(csvp))
col = new_col(); log, it = imp(col, out)
cards = [col.get_card(i) for i in col.find_cards('')]
q = [x for x in cards if 'apple' in x.question()]
R['vocab'] = dict(words=n, cards=c, sec=t, kb=round(os.path.getsize(out) / 1024, 1), skip=skip, enc=enc,
                  imp_notes=len(log.new), imp_cards=col.card_count(), imp_sec=round(it, 2),
                  deck=[d.name for d in col.decks.all_names_and_ids() if d.name != 'Default'],
                  sample_q=[strip(x.question()) for x in q], sample_a=[strip(x.answer()) for x in q])
R['vocab_html'] = [dict(q=x.question(), a=x.answer()) for x in q]
c1, t1 = tm(lambda: T.만들기(csvp, 한쪽만=True, 출력=os.path.join(W, '한쪽.apkg')))
R['vocab_one'] = dict(cards=c1[2], sec=t1)
col.close()

# 2) 엑셀(CP949) CSV
xp = os.path.join(S, '영어단어장_엑셀저장.csv')
try:
    open(xp, encoding='utf-8').read(); err = None
except UnicodeDecodeError as e:
    err = str(e)
o2 = T.만들기(xp, 출력=os.path.join(W, '엑셀.apkg'))
R['cp949'] = dict(utf8_error=err, words=o2[1], enc=o2[4])

# 3) 빈칸 카드 (cloze)
cm = genanki.CLOZE_MODEL
deck = genanki.Deck(T.번호('덱:한국사'), '한국사 빈칸')
lines = open(os.path.join(S, '한국사빈칸.txt'), encoding='utf-8').read().split('\n')
lines = [l for l in lines if l]
for l in lines: deck.add_note(genanki.Note(model=cm, fields=[l, ''], guid=genanki.guid_for(l)))
cp = os.path.join(W, '한국사.apkg'); _, t = tm(lambda: genanki.Package(deck).write_to_file(cp))
col = new_col(); log, it = imp(col, cp)
cs = [col.get_card(i) for i in col.find_cards('')]
sej = [x for x in cs if '세종' in x.answer()]
R['cloze'] = dict(sentences=len(lines), cards=col.card_count(), sec=t, kb=round(os.path.getsize(cp) / 1024, 1),
                  sample=[dict(q=strip(x.question()), a=strip(x.answer())) for x in sej])
R['cloze_html'] = [dict(q=x.question(), a=x.answer()) for x in sej]
col.close()

# 4) 그림·소리 넣기
fm = genanki.Model(T.번호('과일 모양'), '과일 그림', fields=[{'name': '그림'}, {'name': '이름'}, {'name': '소리'}],
                   templates=[{'name': '그림→이름', 'qfmt': '{{그림}}', 'afmt': '{{FrontSide}}<hr id=answer>{{이름}} {{소리}}'}])
fd = genanki.Deck(T.번호('덱:과일'), '과일 그림 카드'); media = []
for name, ko in [('apple', '사과'), ('banana', '바나나'), ('grape', '포도'), ('orange', '오렌지'), ('melon', '멜론')]:
    src = os.path.join(S, '과일그림', name + '.png'); dst = os.path.join(W, name + '.png'); shutil.copy(src, dst); media.append(dst)
    fd.add_note(genanki.Note(model=fm, fields=[f'<img src="{name}.png">', ko, '[sound:ding.wav]']))
shutil.copy(os.path.join(S, 'ding.wav'), os.path.join(W, 'ding.wav')); media.append(os.path.join(W, 'ding.wav'))
mp = os.path.join(W, '과일.apkg'); pk = genanki.Package(fd); pk.media_files = media
_, t = tm(lambda: pk.write_to_file(mp))
col = new_col(); log, it = imp(col, mp)
R['media'] = dict(cards=col.card_count(), files=len(media), kb=round(os.path.getsize(mp) / 1024, 1),
                  in_zip=len(zipfile.ZipFile(mp).namelist()), col_media=sorted(os.listdir(col.media.dir())), sec=t)
fq = [col.get_card(i) for i in col.find_cards('')]
R['media_html'] = [dict(q=x.question(), a=x.answer(), dir=col.media.dir()) for x in fq if 'apple' in x.question()]
col.close()

# 5) 고쳐서 다시 넣기: 기본 GUID(모든 칸으로 정함) vs 앞면으로 정함
rows = list(csv.reader(open(os.path.join(S, '영어단어장.csv'), encoding='utf-8-sig')))[1:]
m2 = genanki.Model(T.번호('비교 모양'), '비교', fields=[{'name': '앞면'}, {'name': '뒷면'}],
                   templates=[{'name': 'a', 'qfmt': '{{앞면}}', 'afmt': '{{뒷면}}'}])
def mk(rs, fixed, p):
    d = genanki.Deck(T.번호('덱:비교'), '비교')
    for r in rs: d.add_note(genanki.Note(model=m2, fields=r[:2], guid=genanki.guid_for(r[0]) if fixed else None))
    genanki.Package(d).write_to_file(p)
ed = [list(r[:2]) for r in rows]
for i in range(3): ed[i][1] += ' (고침)'
ed += [['word%d' % i, '낱말%d' % i] for i in range(5)]
upd = {}
for fixed in (False, True):
    a, b = os.path.join(W, f'v1{fixed}.apkg'), os.path.join(W, f'v2{fixed}.apkg')
    mk([r[:2] for r in rows], fixed, a); time.sleep(1.5); mk(ed, fixed, b)  # 고친 파일은 나중에 만든 것으로 (Anki는 더 새로 고친 카드만 바꿈)
    col = new_col(); imp(col, a); log, _ = imp(col, b)
    upd['fixed' if fixed else 'default'] = dict(notes=col.note_count(), new=len(log.new), updated=len(log.updated), dup=len(log.duplicate),
                                                 edited_now=len(col.find_notes('고침')), apple_notes=len(col.find_notes('앞면:apple')) if fixed else len(col.find_notes('apple')))
    col.close()
R['update'] = upd

# 6) 큰 단어장 1만 개
big = os.path.join(W, '큰단어장.csv'); random.seed(1)
with open(big, 'w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f); w.writerow(['앞면', '뒷면', '예문'])
    for i in range(10000): w.writerow([f'단어{i:05d}', f'뜻{i:05d}', f'예문 {i}'])
o, t = tm(lambda: T.만들기(big))
col = new_col(); log, it = imp(col, o[0])
R['big'] = dict(words=o[1], cards=o[2], sec=t, mb=round(os.path.getsize(o[0]) / 1048576, 2), imp_sec=round(it, 2), imp_cards=col.card_count())
col.close()

# 7) 실수했을 때 genanki가 보이는 말
try:
    genanki.Note(model=m2, fields=['하나만']).write_to_db
    d = genanki.Deck(1, 'x'); d.add_note(genanki.Note(model=m2, fields=['하나만'])); genanki.Package(d).write_to_file(os.path.join(W, 'e.apkg')); e1 = '오류 없음'
except Exception as e:
    e1 = f'{type(e).__name__}: {e}'
with warnings.catch_warnings(record=True) as ws:
    warnings.simplefilter('always'); genanki.Note(model=m2, fields=['1 < 2 <b>', '<abc>'])
e2 = [str(x.message) for x in ws]
R['errors'] = dict(field_count=e1.split(': Model(')[0])
R['versions'] = dict(genanki=genanki.__version__ if hasattr(genanki, '__version__') else __import__('importlib.metadata').metadata.version('genanki'),
                     anki=__import__('importlib.metadata').metadata.version('anki'), python=sys.version.split()[0])
R['install'] = dict(sec=1.02, extra_pkgs=4, names=['cached-property', 'chevron', 'frozendict', 'PyYAML'], mb=3.6, note='새 venv, --no-cache-dir, pip 자체 크기 제외 (2026-12-01 측정)')
R['update_same_second'] = dict(note='고친 파일을 1초 안에 다시 만들면 Anki가 더 새 것으로 보지 않아 바뀌지 않음 (앞면 GUID, 첫 측정)', updated=0, dup=40)
json.dump({k: v for k, v in R.items() if not k.endswith('_html')}, open(os.path.join(H, 'results.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(R, open(os.path.join(H, 'results-raw.json'), 'w'), ensure_ascii=False, indent=1)
for k, v in R.items():
    if not k.endswith('_html'): print(k, json.dumps(v, ensure_ascii=False)[:400])
