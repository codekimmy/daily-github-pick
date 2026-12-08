// h3-ncnn-vulkan 사양 체크 편 (2026-12-02) 모션 장면 — tools/motion 키트 (GUIDE 5-4·8장)
// 직접 실행하지 않음. 숫자는 data.js 의 SPEC(공식 README 값)만 씀. 제작자 영상·그림은 쓰지 않고 사양 카드·막대·체크리스트만 그림
// 시간: 모두 S.cue(i) 기준. 롱폼 14개 장 + 숏폼 5장면 모두 직접 만듦, 엔딩 뺀 모든 장·장면에 냥봇
// 비유 하나: 그래픽카드 메모리(VRAM) = 책상, 저장 공간 = 책장 — 약 128GB 백과사전을 다 펴지 않고 지금 읽을 쪽만 꺼내 옴(가중치 스트리밍)
// 2026-11-28-spec-MiniMax-H3-Image 의 도우미(gpuCard·rowCard·fadeIn·dropIn 등)를 고쳐 씀
const { C, P, eOut, eIO, eBack, lerp, popIn, out, shake, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 그래픽카드가 필요해 직접 실행하지 않음 · 2026-12-02 공식 GitHub README 기준 정리 (메모리 숫자는 README의 추정 사용 계획값)',
  '모델 라이선스(MiniMax H3 Community License) 제외 지역에 대한민국 포함 · 법률 판단은 전문가 확인'];
const SCENES = {};
const capsOf = (S, arr) => arr.map((L, i) => caption(S.cue(i) - .1, i < arr.length - 1 ? S.cue(i + 1) - .25 : null, L));
const NB = () => M.buddy(1636, 548, .62);
const fadeIn = (t, a, d = .5) => Math.min(1, popIn(t, a, d) * 2);
const dropIn = (e, t, a, dy = -500, r = 0) => { const k = popIn(t, a, .55); tf(e, 0, (1 - k) * dy, 1, (1 - k) * r, k > 0 ? 1 : 0); return k; };
const slideIn = (e, t, a, dx = -300) => { const k = popIn(t, a, .5); tf(e, (1 - k) * dx, 0, 1, 0, k > 0 ? Math.min(1, k * 2) : 0); return k; };
const popE = (e, t, a) => { const k = popIn(t, a, .45); tf(e, 0, (1 - k) * 30, k, 0, k > 0 ? 1 : 0); return k; };
const chip = (s, x, y, css = {}) => el('div', 'chip', Object.assign({ left: x + 'px', top: y + 'px' }, css), null, s);
const fmtN = v => Math.round(v).toLocaleString('en-US');

// 그래픽카드 카드 (어두운 카드 + 팬)
function gpuCard(x, y, w, h, label = 'Vulkan 그래픽카드', sub = 'NVIDIA · AMD 등 · 드라이버 필요', fs = 44) {
  const b = box(x, y, w, h, 'card dark', { padding: '30px 34px' });
  const fan = el('div', null, { position: 'absolute', right: '34px', top: '34px', width: (h - 68) + 'px', height: (h - 68) + 'px', borderRadius: '50%', border: '6px solid #555', background: 'repeating-conic-gradient(#333 0 20deg, #222 20deg 40deg)' }, b);
  el('div', 'mono', { fontSize: fs + 'px', fontWeight: '800', color: C.yellow }, b, M.esc(label));
  el('div', null, { fontSize: (fs * .52) + 'px', fontWeight: '700', color: '#ccc', marginTop: '10px' }, b, M.esc(sub));
  return { b, fan, spin(t) { fan.style.transform = `rotate(${t * 220}deg)`; } };
}
// 표 줄 카드 (왼쪽 이름 · 오른쪽 값)
function rowCard(x, y, w, h, name, value, o = {}) {
  const b = box(x, y, w, h, 'card', { display: 'flex', alignItems: 'center', gap: '24px', padding: '0 28px', background: o.bg || '#fff' });
  el('div', null, { fontSize: (o.fs || 32) - 4 + 'px', fontWeight: '800', color: '#666', minWidth: (o.nw || 220) + 'px' }, b, M.esc(name));
  const v = el('div', null, { fontSize: (o.fs || 32) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b, value);
  return { b, v };
}
// VRAM 사용 계획값 사다리 — 줄마다 막대가 자라며 MiB → GiB 표시 (README requirements 표의 대표 줄)
function ladder(x, y, w, rows, o = {}) {
  const rh = o.rh || 92, max = o.max || 28672, lw = o.lw || 380, fs = o.fs || 30;
  const b = box(x, y, w, rows.length * rh + 90, 'card', { padding: '22px 28px' });
  el('div', null, { fontSize: (fs - 2) + 'px', fontWeight: '900' }, b, M.esc(o.title || 'VRAM 사용 계획값 (README 표 · 추정값)'));
  const R = rows.map((r, i) => {
    const top = 74 + i * rh;
    el('div', null, { position: 'absolute', left: '28px', top: top + 'px', width: lw + 'px', fontSize: (fs - 4) + 'px', fontWeight: '800', lineHeight: (rh - 22) + 'px', whiteSpace: 'nowrap' }, b, M.esc(r[0]));
    const tr = el('div', null, { position: 'absolute', left: (40 + lw) + 'px', right: '28px', top: top + 'px', height: (rh - 22) + 'px', background: '#eee', border: '4px solid #141414', borderRadius: '12px', overflow: 'hidden' }, b);
    const f = el('div', null, { position: 'absolute', left: 0, top: 0, bottom: 0, width: 0, background: i === 0 ? C.green : i < 3 ? C.yellow : C.orange, borderRight: '3px solid #141414' }, tr);
    const v = el('div', null, { position: 'absolute', left: '14px', top: 0, bottom: 0, fontSize: (fs - 2) + 'px', fontWeight: '900', lineHeight: (rh - 30) + 'px', whiteSpace: 'nowrap' }, tr, '');
    return { f, v, mib: r[1], gib: r[2] };
  });
  return { b, R, render(t, ats) { R.forEach((r, i) => { const k = eOut(P(t, ats[i], ats[i] + 1.0)); r.f.style.width = (k * r.mib / max * 100) + '%'; r.v.textContent = k > 0 ? `${fmtN(k * r.mib)}MiB${k >= 1 ? ' ≈ ' + r.gib + 'GiB' : ''}` : ''; const pc = k * r.mib / max * 100; r.v.style.left = pc > 40 ? '14px' : `calc(${pc}% + 16px)`; }); } };
}
// 저장 공간 쌓은 막대 (GB)
function diskBar(x, y, w, title, parts, max = 230, h = 220) {
  const b = box(x, y, w, h, 'card', { padding: '22px 28px' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, b, M.esc(title));
  const val = el('div', null, { position: 'absolute', right: '28px', top: '14px', fontSize: '44px', fontWeight: '900', color: C.orange }, b, '');
  const tr = el('div', null, { position: 'absolute', left: '28px', right: '28px', top: '84px', height: '64px', border: '4px solid #141414', borderRadius: '12px', background: '#eee', overflow: 'hidden' }, b);
  const segs = parts.map(p => el('div', null, { position: 'absolute', top: 0, bottom: 0, width: 0, background: p[1], borderRight: '3px solid #141414', fontSize: '22px', fontWeight: '900', lineHeight: '56px', paddingLeft: '10px', whiteSpace: 'nowrap', overflow: 'hidden' }, tr, p[2] || ''));
  return { b, val, render(t, ats, label) { let acc = 0; parts.forEach((p, i) => { const k = eOut(P(t, ats[i], ats[i] + 1.1)); segs[i].style.left = (acc / max * 100) + '%'; segs[i].style.width = (p[0] * k / max * 100) + '%'; acc += p[0] * k; }); val.textContent = acc > .5 ? label(acc) : ''; } };
}
// 책장(저장 공간) — 책등이 꽂혀 있고, 한 권씩 책상(VRAM)으로 꺼내 왔다 돌려놓음
function shelfDesk(x, y, W, H, o = {}) {
  const sw = Math.round(W * .44), dw = W - sw - 40;
  const shelf = box(x, y, sw, H, 'card', { background: C.lilac, padding: '22px 26px' });
  el('div', null, { fontSize: (o.fs || 30) + 'px', fontWeight: '900' }, shelf, '책장 = 저장 공간');
  el('div', null, { fontSize: (o.fs || 30) - 6 + 'px', fontWeight: '800', color: '#555' }, shelf, `모델 파일 약 ${SPEC.diskT2VA}GB`);
  const N = 12, bw = (sw - 52) / N;
  const books = []; for (let i = 0; i < N; i++) books.push(el('div', null, { position: 'absolute', left: (26 + i * bw) + 'px', bottom: '26px', width: (bw - 8) + 'px', height: (H * .5) + 'px', background: [C.orange, C.yellow, C.blue, C.peach][i % 4], border: '4px solid #141414', borderRadius: '6px' }, shelf));
  const desk = box(x + sw + 40, y, dw, H, 'card', { background: '#FFF8E1', padding: '22px 26px' });
  el('div', null, { fontSize: (o.fs || 30) + 'px', fontWeight: '900' }, desk, '책상 = 그래픽카드 메모리');
  const area = el('div', null, { position: 'absolute', left: '26px', right: '26px', top: (H * .3) + 'px', bottom: '26px', border: '5px dashed #bbb', borderRadius: '16px' }, desk);
  const page = el('div', null, { position: 'absolute', left: '0', top: '0', width: (bw * 2.2) + 'px', height: (H * .42) + 'px', background: '#fff', border: '4px solid #141414', borderRadius: '8px', zIndex: '5', opacity: 0, boxShadow: '6px 6px 0 #141414' }, null);
  el('div', null, { fontSize: '22px', fontWeight: '900', textAlign: 'center', marginTop: '20px' }, page, '지금<br>읽을 쪽');
  // 책 i 위치 → 책상 가운데로 왕복 (period 초마다 다음 책)
  const from = i => [x + 26 + i * bw, y + H * .5 - 26], to = [x + sw + 40 + dw / 2 - bw * 1.1, y + H * .45];
  return { shelf, desk, area, books, render(t, a0, period = 2.4, full = false) {
    if (full) { area.style.borderColor = C.red; area.style.background = 'rgba(229,72,45,.12)'; } else { area.style.borderColor = '#bbb'; area.style.background = 'transparent'; }
    if (t < a0) { page.style.opacity = 0; books.forEach(b => b.style.opacity = 1); return; }
    const n = Math.floor((t - a0) / period), ph = ((t - a0) % period) / period, i = (n * 5) % N;
    const k = ph < .35 ? eIO(ph / .35) : ph < .7 ? 1 : 1 - eIO((ph - .7) / .3);
    const f = from(i); page.style.left = lerp(f[0], to[0], k) + 'px'; page.style.top = lerp(f[1], to[1], k) + 'px'; page.style.opacity = 1;
    books.forEach((b, j) => b.style.opacity = j === i ? .25 : 1);
  } };
}

// ======================= 롱폼 =======================
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['영상+소리', 'AI를'], ['VRAM', '*1.4GiB*부터?']]), caption(c1 - .1, c2 - .3, [['대신', '모델', '파일'], ['*약 128GB*']]), caption(c2 - .1, null, [['라이선스', '제외', '지역에'], ['*대한민국*']])];
  const gpu = gpuCard(110, 340, 700, 250, 'VRAM 1,408MiB', '640×352 · 2.33초 · 추정값', 50);
  const film = box(110, 630, 700, 280, 'card', { padding: '0', overflow: 'hidden', background: C.ink });
  const frames = []; for (let i = 0; i < 7; i++) frames.push(el('div', null, { position: 'absolute', left: (20 + i * 98) + 'px', top: '40px', width: '84px', height: '130px', borderRadius: '8px', background: ['#FFB36B', '#FF7A59', '#8E7CFF', '#4FC3F7'][i % 4], opacity: 0 }, film));
  const wave = []; for (let i = 0; i < 34; i++) wave.push(el('div', null, { position: 'absolute', left: (24 + i * 19.5) + 'px', bottom: '28px', width: '12px', height: '10px', borderRadius: '4px', background: C.green }, film));
  const disk = diskBar(870, 340, 720, '모델 파일 (글 → 영상 기본)', [[SPEC.diskT2VA, C.orange, '']], 140);
  const lic = box(870, 600, 720, 310, 'card', { padding: '28px 34px' });
  el('div', null, { fontSize: '28px', fontWeight: '800', color: '#666' }, lic, '모델 라이선스 제외 지역');
  const ex = SPEC.excluded.map((n, i) => el('div', 'chip', { position: 'absolute', left: (34 + (i % 2) * 330) + 'px', top: (90 + Math.floor(i / 2) * 90) + 'px', fontSize: '32px', background: n === '대한민국' ? C.red : '#fff', color: n === '대한민국' ? '#fff' : C.ink }, lic, '✗ ' + n));
  const nb = NB();
  return t => {
    caps.forEach(c => c.render(t));
    dropIn(gpu.b, t, c0 - .1, -400); gpu.spin(t);
    dropIn(film, t, c0 + 1.2, 400); frames.forEach((f, i) => f.style.opacity = t > c0 + 1.8 + i * .25 ? 1 : 0);
    wave.forEach((w, i) => { const on = t > c0 + 2.4; w.style.height = on ? (12 + 50 * Math.abs(Math.sin(t * 5 + i * .7))) + 'px' : '10px'; });
    dropIn(disk.b, t, c1 - .1, -500); disk.render(t, [c1 + .3], v => '약 ' + Math.round(v) + 'GB');
    dropIn(lic, t, c2 - .1, 500); ex.forEach((e, i) => { const a = popIn(t, c2 + .3 + i * .25, .4); tf(e, 0, 0, a, 0, a > 0 ? 1 : 0); });
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 2.0, a: 'look' }, { at: c1 + .8, a: 'oops' }, { at: c2 + 1.4, a: 'oops' }]);
  };
};
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = chip('사양 체크 · 2026.12.02', 110, 200, { background: C.ink, color: '#fff', fontSize: '30px' });
  const word = el('div', null, { position: 'absolute', left: '100px', top: '270px', fontSize: '140px', fontWeight: '900', letterSpacing: '-5px', lineHeight: '1' }, null, '');
  const letters = [...'h3-ncnn-vulkan'].map(ch => el('span', null, { display: 'inline-block', whiteSpace: 'pre' }, word, ch));
  const q = el('div', null, { position: 'absolute', left: '110px', top: '450px', fontSize: '72px', fontWeight: '900', color: C.orange }, null, '내 PC로 돌아갈까?');
  const note = chip('직접 실행하지 않음 · 공식 자료 기준', 110, 570, { fontSize: '30px' });
  const io = [['글', 'file'], ['첫 장면 그림', 'image']].map((u, i) => { const c = box(110 + i * 360, 660, 330, 220, 'card', { padding: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }); el('div', null, {}, c, iconTile(u[1], 90)); el('div', null, { fontSize: '40px', fontWeight: '900' }, c, u[0]); return c; });
  const arrow = el('div', null, { position: 'absolute', left: '850px', top: '720px', fontSize: '90px', fontWeight: '900', color: C.orange }, null, '→');
  const outc = box(980, 640, 600, 260, 'card', { padding: '30px', background: C.mint });
  el('div', null, { fontSize: '44px', fontWeight: '900' }, outc, '영상 + 스테레오 소리'); el('div', 'mono', { fontSize: '30px', fontWeight: '800', marginTop: '16px', color: '#444' }, outc, '.webm · .mkv');
  const nb = NB();
  return t => {
    tf(tag, 0, 0, popIn(t, c0), 0, t > c0 ? 1 : 0);
    letters.forEach((l, i) => { const a = popIn(t, c0 + .3 + i * .05, .5); l.style.transform = `translateY(${(1 - a) * -260}px)`; l.style.opacity = a > 0 ? 1 : 0; });
    const qa = popIn(t, c1 - .1, .5); tf(q, 0, (1 - qa) * 40, qa, -2, qa > 0 ? 1 : 0); const na = popIn(t, c1 + .8, .45); tf(note, 0, 0, na, 0, na > 0 ? 1 : 0);
    io.forEach((c, i) => dropIn(c, t, c2 + i * .8, 400)); const aa = fadeIn(t, c2 + 1.8); tf(arrow, (1 - aa) * -40, 0, 1, 0, aa); dropIn(outc, t, c2 + 2.2, -400);
    nb.render(t, [{ at: c0 + .8, a: 'enter' }, { at: c0 + 1.4, a: 'wave' }, { at: c1 + .6, a: 'look' }, { at: c2 + 3.2, a: 'point', dir: 'left' }]);
  };
};
SCENES.why = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['왜', '*화제*입니까?']], [['11월 19일', '공개'], ['별', '*' + fmtN(SPEC.stars) + '*']], [['MiniMax-H3를'], ['*ncnn*으로 옮김']], [['CUDA·파이썬', '없이'], ['*실행 파일 하나*']], [['Vulkan', '되는'], ['*그래픽카드*면']]]);
  const gh = box(110, 340, 700, 270, 'card', { padding: '30px' });
  el('div', 'mono', { fontSize: '28px', fontWeight: '800', whiteSpace: 'nowrap' }, gh, 'github.com/nihui/h3-ncnn-vulkan');
  const st = el('div', null, { fontSize: '80px', fontWeight: '900', color: C.orange, marginTop: '16px' }, gh, '★ 0');
  el('div', null, { fontSize: '28px', fontWeight: '700', color: '#666' }, gh, `포크 ${SPEC.forks} · 공개 ${SPEC.created} · ${SPEC.checked} 확인`);
  const flow = box(870, 340, 720, 270, 'card', { padding: '30px', background: '#FFF8E1' });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#666' }, flow, '영상 AI 모델');
  el('div', null, { fontSize: '46px', fontWeight: '900', marginTop: '8px' }, flow, 'MiniMax-H3 → ncnn 버전');
  el('div', null, { fontSize: '26px', fontWeight: '800', color: '#666', marginTop: '14px' }, flow, 'ncnn = Tencent의 공개 AI 실행 도구');
  const no = ['CUDA', 'PyTorch', '파이썬', 'FFmpeg'].map((s, i) => chip('✗ ' + s, 110 + i * 250, 650, { fontSize: '34px', background: '#FDE2DC' }));
  const exe = chip('→ 실행 파일 하나 (Windows · 리눅스 · 맥)', 110, 740, { fontSize: '34px', background: C.ink, color: '#fff' });
  const vk = rowCard(110, 830, 1480, 90, '필요한 것', 'Vulkan 그래픽카드 + 드라이버 (벤치마크: RX 9060 XT · RTX 3060)', { fs: 30, nw: 160 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(gh, t, c[1] - .1, -400); count(st, t, c[1] + .3, SPEC.stars, 1.4, v => '★ ' + fmtN(v));
    dropIn(flow, t, c[2] - .1, -500);
    no.forEach((e, i) => popE(e, t, c[3] + .1 + i * .3)); popE(exe, t, c[3] + 1.6);
    slideIn(vk.b, t, c[4] - .05, 400);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.2, a: 'point', dir: 'left' }, { at: c[3] + 1.0, a: 'nod' }, { at: c[4] + .8, a: 'look' }]);
  };
};
SCENES.what = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['①', '글', '→'], ['*영상 + 소리*']], [['②', '첫·끝', '장면'], ['그 사이를 *영상*으로']], [['③', '참고', '그림·소리'], ['→ *영상*']], [['1초', '*24장*'], ['한 번에 *22~345장*']], [['결과', '파일'], ['*WebM · MKV*']]]);
  const M3 = [['① 글 → 영상+소리', 'T2VA', 'file'], ['② 첫·끝 장면 → 영상', 'FL2VA', 'image'], ['③ 참고 → 영상', 'Ref2VA', 'link']];
  const cards = M3.map((m, i) => { const b = box(110 + i * 500, 340, 470, 260, 'card', { padding: '26px 28px' }); el('div', null, {}, b, iconTile(m[2], 80)); el('div', null, { fontSize: '34px', fontWeight: '900', marginTop: '16px' }, b, M.esc(m[0])); el('div', 'mono', { fontSize: '26px', color: '#666', marginTop: '6px' }, b, m[1]); return b; });
  const strip = box(110, 640, 1000, 160, 'card', { padding: '0', overflow: 'hidden', background: C.ink });
  const fr = []; for (let i = 0; i < 24; i++) fr.push(el('div', null, { position: 'absolute', left: (14 + i * 41) + 'px', top: '30px', width: '34px', height: '100px', borderRadius: '6px', background: ['#FFB36B', '#FF7A59', '#8E7CFF', '#4FC3F7'][i % 4], opacity: 0 }, strip));
  const fl = el('div', null, { position: 'absolute', left: '110px', top: '815px', fontSize: '30px', fontWeight: '900' }, null, `1초 = ${SPEC.fps}장 · 한 번에 ${SPEC.frameRange[0]}~${SPEC.frameRange[1]}장 · 가로세로 ${SPEC.side[0]}~${SPEC.side[1]}(32의 배수)`);
  const files = box(1150, 640, 440, 220, 'card', { padding: '26px', background: C.mint });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, files, '결과 파일');
  el('div', 'mono', { fontSize: '30px', fontWeight: '800', marginTop: '14px', lineHeight: '1.6' }, files, '.webm (손실 압축)<br>.mkv (무손실)');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    cards.forEach((b, i) => dropIn(b, t, c[i] - .1, -400, i % 2 ? 3 : -3));
    dropIn(strip, t, c[3] - .1, 400); fr.forEach((f, i) => f.style.opacity = t > c[3] + .3 + i * .08 ? 1 : 0); fl.style.opacity = fadeIn(t, c[3] + 1.6);
    dropIn(files, t, c[4] - .1, 400);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .8, a: 'look' }, { at: c[3] + 1.0, a: 'point', dir: 'left' }, { at: c[4] + .6, a: 'nod' }]);
  };
};
SCENES.spec = S => {
  const c = [0, 1, 2, 3, 4, 5, 6].map(S.cue);
  const caps = capsOf(S, [[['필요', '사양'], ['*공식 자료*로']], [['Vulkan', '그래픽카드'], ['+ *드라이버*']], [['README', '표'], ['*사용 계획값* (추정)']], [['가장', '작은', '줄'], ['VRAM *약 1.4GiB*']], [['832×480', '5초'], ['*약 3.5GiB*']], [['풀HD', '10초'], ['*약 25.9GiB*']], [['운영체제·드라이버', '몫은'], ['*따로*']]]);
  const gpu = gpuCard(110, 340, 520, 200, 'Vulkan GPU', '+ 드라이버 필요', 44);
  const note = box(110, 570, 520, 340, 'card', { padding: '24px 28px', background: '#FDE2DC' });
  el('div', null, { fontSize: '28px', fontWeight: '900', lineHeight: '1.5' }, note, '읽는 법 (README)');
  el('div', null, { fontSize: '24px', fontWeight: '800', lineHeight: '1.55', marginTop: '8px' }, note, '· 디스크에서 꺼내 쓰는 방식 기준 추정<br>· 128MiB 단위로 올림<br>· 운영체제·드라이버 몫은 따로<br>· RAM은 계획값보다 더 쓸 수 있음<br>· 공식 "최소 VRAM" 표기는 없음');
  const L = ladder(670, 340, 920, [SPEC.ladder[0], SPEC.ladder[1], SPEC.ladder[2], SPEC.ladder[3], SPEC.ladder[4]], { rh: 100, lw: 300, fs: 28 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(gpu.b, t, c[1] - .1, -400); gpu.spin(t);
    dropIn(L.b, t, c[2] - .1, 400);
    L.render(t, [c[3] + .2, c[4] + .2, c[4] + 1.4, c[5] + .2, c[5] + 1.0]);
    dropIn(note, t, c[6] - .1, 400); note.style.transform += ` translateX(${shake(t, c[6] + .6, .35, 6)}px)`;
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .6, a: 'look' }, { at: c[3] + 1.0, a: 'happy' }, { at: c[5] + 1.2, a: 'oops' }, { at: c[6] + .6, a: 'pen' }]);
  };
};
SCENES.desk = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['그래픽카드', '메모리', '='], ['*책상*']], [['모델', '파일', '='], ['*두꺼운 백과사전*']], [['다', '못', '펴니'], ['*읽을 쪽만* 꺼내 옴']], [['README:'], ['*가중치 스트리밍*']], [['오가느라', '*느림*'], ['책상이 넓으면 덜 오감']]]);
  const sd = shelfDesk(110, 380, 1480, 470);
  const hd = hand('→ 책상이 넓을수록 빨라짐 (README)', 860, 880, 38, -3);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(sd.desk, t, c[0] - .1, -400); dropIn(sd.shelf, t, c[1] - .1, -400);
    sd.render(t, c[2] + .3, t > c[4] ? 1.4 : 2.4, t > c[2] - .1 && t < c[2] + .6);
    hd.render(t, c[4] + .6, .8);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .8, a: 'oops' }, { at: c[2] + .8, a: 'point', dir: 'left' }, { at: c[4] + .5, a: 'look' }]);
  };
};
SCENES.disk = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['저장', '공간이'], ['*가장 큰 걸림돌*']], [['글', '→', '영상', '기본'], ['*약 128GB*']], [['첫·끝', '장면', '+2.9GB'], ['참고 기능 *+70GB*']], [['모델', '폴더', '전체'], ['*약 206GB*']], [['+', '임시', '공간'], ['*수십 GiB*']]]);
  const D = diskBar(110, 340, 1480, '모델 파일 (README Download)', [[SPEC.diskT2VA, C.orange, '글 → 영상 기본 약 128'], [SPEC.addFL2VA, C.yellow, ''], [SPEC.addRef2VA, C.lilac, '참고 기능 +약 70']], 230, 230);
  const rows = [['글 → 영상+소리 (T2VA)', `약 ${SPEC.diskT2VA}GB`], ['+ 첫·끝 장면 (FL2VA)', `+약 ${SPEC.addFL2VA}GB`], ['+ 참고 영상 (Ref2VA)', `+약 ${SPEC.addRef2VA}GB`], ['모델 폴더 전체', `약 ${SPEC.diskAll}GB`]].map((r, i) => rowCard(110 + (i % 2) * 750, 610 + Math.floor(i / 2) * 110, 730, 90, r[0], M.esc(r[1]), { fs: 32, nw: 330 }));
  const tmp = chip('+ 꺼내 쓰는 임시 폴더: 수십 GiB 여유 (H3_WEIGHT_TMPDIR · README)', 110, 845, { fontSize: '30px', background: C.ink, color: '#fff' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(D.b, t, c[0] - .1, -400);
    D.render(t, [c[1] + .2, c[2] + .2, c[2] + .9], v => t > c[3] ? `전체 약 ${SPEC.diskAll}GB` : '약 ' + Math.round(v) + 'GB');
    slideIn(rows[0].b, t, c[1] + .4, -300); slideIn(rows[1].b, t, c[2] + .3, 300); slideIn(rows[2].b, t, c[2] + 1.0, -300); slideIn(rows[3].b, t, c[3] + .2, 300);
    popE(tmp, t, c[4] + .1);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.2, a: 'oops' }, { at: c[3] + .8, a: 'oops' }, { at: c[4] + .8, a: 'look' }]);
  };
};
SCENES.speed = S => {
  const c = [0, 1, 2, 3, 4, 5].map(S.cue);
  const caps = capsOf(S, [[['속도는'], ['*공식 벤치마크*만']], [['RX 9060 XT'], ['한 단계 *51.15초*']], [['RTX 3060'], ['한 단계 *101.46초*']], [['기본', '*50단계*'], ['전체 시간 *측정값 없음*']], [['가벼운', '설정'], ['*rough 모드* · 추가 파일']], [['먼저'], ['*--estimate-memory*']]]);
  const B = SPEC.bench, MAX = 400;
  const cd = box(110, 340, 1000, 400, 'card', { padding: '24px 28px' });
  el('div', null, { fontSize: '28px', fontWeight: '900' }, cd, `README 벤치마크 · ${B.shape} · RAM 계획값 ${B.ramBudget}GiB`);
  el('div', null, { fontSize: '22px', fontWeight: '800', color: '#666' }, cd, '두 번째 단계 1번에 걸린 초 (작을수록 빠름)');
  const BR = [['RX 9060 XT · h3-ncnn-vulkan', B.rx, C.green], ['RX 9060 XT · stable-diffusion.cpp', B.sdRx, '#bbb'], ['RTX 3060 · h3-ncnn-vulkan', B.rtx, C.green], ['RTX 3060 · stable-diffusion.cpp', B.sdRtx, '#bbb']].map((r, i) => {
    el('div', null, { position: 'absolute', left: '28px', top: (110 + i * 70) + 'px', fontSize: '22px', fontWeight: '800', width: '400px', whiteSpace: 'nowrap' }, cd, M.esc(r[0]));
    const tr = el('div', null, { position: 'absolute', left: '440px', right: '28px', top: (104 + i * 70) + 'px', height: '50px' }, cd);
    const f = el('div', null, { position: 'absolute', left: 0, top: 0, bottom: 0, width: 0, background: r[2], border: '4px solid #141414', borderRadius: '10px' }, tr);
    const v = el('div', null, { position: 'absolute', top: '4px', fontSize: '28px', fontWeight: '900', whiteSpace: 'nowrap' }, tr, '');
    return { f, v, s: r[1] };
  });
  const steps = box(1150, 340, 440, 400, 'card', { padding: '24px 26px' });
  el('div', null, { fontSize: '28px', fontWeight: '900' }, steps, `기본 단계 ${SPEC.steps}번`);
  const dots = []; for (let i = 0; i < 50; i++) dots.push(el('div', null, { position: 'absolute', left: (26 + (i % 10) * 38) + 'px', top: (80 + Math.floor(i / 10) * 48) + 'px', width: '28px', height: '28px', borderRadius: '50%', border: '3px solid #141414', background: '#fff' }, steps));
  el('div', null, { position: 'absolute', left: '26px', bottom: '22px', fontSize: '22px', fontWeight: '800', color: C.red }, steps, '전체 걸린 시간: 공개된 측정값 없음');
  const lite = rowCard(110, 770, 1480, 80, '가벼운 설정', 'rough 모드 0~3 (FL2VA 한 단계 25.50 → 19.43초) · 2·4단계용 pi-H3 추가 파일 — 움직임·소리가 달라질 수 있음', { fs: 25, nw: 150 });
  const est = el('div', 'mono', { position: 'absolute', left: '110px', top: '875px', fontSize: '28px', background: C.termBg, color: '#EDEDED', padding: '10px 20px', borderRadius: '12px' }, null, 'h3-ncnn-vulkan --estimate-memory … → 필요한 RAM·VRAM 먼저 계산');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(cd, t, c[0] - .1, -400);
    const at = [c[1] + .1, c[1] + 1.2, c[2] + .1, c[2] + 1.2];
    BR.forEach((r, i) => { const k = eOut(P(t, at[i], at[i] + 1.0)); r.f.style.width = (k * r.s / MAX * 100) + '%'; r.v.textContent = k > 0 ? (k * r.s).toFixed(2) + '초' : ''; const pc = k * r.s / MAX * 100; r.v.style.left = pc > 70 ? '14px' : `calc(${pc}% + 12px)`; });
    dropIn(steps, t, c[3] - .1, 400); dots.forEach((d, i) => d.style.background = t > c[3] + .4 + i * .05 ? C.yellow : '#fff');
    slideIn(lite.b, t, c[4] - .05, 400); est.style.opacity = fadeIn(t, c[5] + .1);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 1.0, a: 'oops' }, { at: c[3] + 1.6, a: 'look' }, { at: c[5] + .6, a: 'nod' }]);
  };
};
SCENES.license = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['한국에서', '써도'], ['*됩니까?*']], [['프로그램', '코드'], ['*Apache-2.0*']], [['모델', '파일은'], ['*MiniMax H3 라이선스*']], [['제외', '지역에'], ['*대한민국*']], [['한국은'], ['*따로 허가* 전까지 안 됨']]]);
  const code = box(110, 340, 700, 200, 'card', { padding: '28px', background: C.mint }); el('div', null, { fontSize: '28px', fontWeight: '800', color: '#666' }, code, '프로그램 코드 (GitHub)'); el('div', null, { fontSize: '50px', fontWeight: '900', marginTop: '8px' }, code, '✓ Apache-2.0');
  const wt = box(110, 570, 700, 250, 'card', { padding: '28px' }); el('div', null, { fontSize: '28px', fontWeight: '800', color: '#666' }, wt, '모델 파일(가중치) — README 안내'); el('div', null, { fontSize: '42px', fontWeight: '900', lineHeight: '1.25', marginTop: '6px' }, wt, 'MiniMax H3<br>Community License');
  const ex = box(870, 340, 720, 360, 'card', { padding: '28px' }); el('div', null, { fontSize: '30px', fontWeight: '900' }, ex, '제외 지역 (Excluded Territories)');
  const chips = SPEC.excluded.map((n, i) => el('div', 'chip', { position: 'absolute', left: (28 + (i % 2) * 340) + 'px', top: (100 + Math.floor(i / 2) * 110) + 'px', fontSize: '36px', padding: '16px 28px', background: n === '대한민국' ? C.red : '#fff', color: n === '대한민국' ? '#fff' : C.ink }, ex, '✗ ' + n));
  const rest = el('div', null, { position: 'absolute', left: '870px', top: '815px', width: '720px', fontSize: '25px', fontWeight: '800', lineHeight: '1.6' }, null, '· 제외 지역 내용: 2026-11-25 같은 라이선스 원문에서 확인<br>· 이번에는 원문 페이지를 열지 못함 → 받기 전 원문 확인<br>· 법률 판단은 전문가 확인');
  const r = chips[2].getBoundingClientRect(); const ring = pen(ellipsePath(r.left + r.width / 2, r.top + r.height / 2, r.width / 2 + 26, r.height / 2 + 18), 7);
  const st = stamp('한국 제외', 1400, 690, 50, -10);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(code, t, c[1] - .1, -400); dropIn(wt, t, c[2] - .1, 400);
    dropIn(ex, t, c[3] - .1, -500); chips.forEach((e, i) => { const a = popIn(t, c[3] + .5 + i * .3, .4); tf(e, 0, 0, a, 0, a > 0 ? 1 : 0); });
    ring.set(eOut(P(t, c[3] + 2.0, c[3] + 2.6))); st.render(t, c[4] + .3); rest.style.opacity = fadeIn(t, c[4] + 1.0);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .8, a: 'happy' }, { at: c[3] + 2.0, a: 'oops' }, { at: c[4] + .3 - .35, a: 'stamp' }]);
  };
};
SCENES.try = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['설치', '없이', '써 보는', '곳'], ['README에 *안내 없음*']], [['실행', '파일은'], ['*GitHub Releases*']], [['모델', '파일은'], ['*Hugging Face · ModelScope*']], [['받기', '전에'], ['*직접 확인*']]]);
  const none = box(110, 340, 1480, 130, 'card', { padding: '0 34px', display: 'flex', alignItems: 'center', background: '#FDE2DC' });
  el('div', null, { fontSize: '40px', fontWeight: '900' }, none, '설치 없이 써 보는 곳 (웹 데모·Space·Colab): <span style="color:#E5482D">README에 안내 없음</span>');
  const osC = ['Windows x86-64', 'Linux x86-64 (glibc 2.28+)', 'macOS (Apple silicon·Intel)'].map((s, i) => { const b = box(110 + i * 500, 510, 470, 150, 'card', { padding: '24px 28px' }); el('div', null, { fontSize: '24px', fontWeight: '800', color: '#666' }, b, 'GitHub Releases ZIP'); el('div', null, { fontSize: '28px', fontWeight: '900', marginTop: '8px', whiteSpace: 'nowrap' }, b, M.esc(s)); return b; });
  const mdl = rowCard(110, 700, 1480, 90, '모델 파일', 'huggingface.co/nihui-szyl/h3-ncnn · modelscope.cn/models/nihuisyzl/h3-ncnn (h3 폴더)', { fs: 28, nw: 150 });
  const warn = chip('⚠ 릴리스 파일·모델 페이지는 이 글에서 열어 보지 않음 → 받기 전 공식 GitHub 저장소에서 확인', 110, 830, { fontSize: '29px', background: C.ink, color: '#fff' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(none, t, c[0] - .1, -400); none.style.transform += ` translateX(${shake(t, c[0] + .8, .35, 6)}px)`;
    osC.forEach((b, i) => dropIn(b, t, c[1] + .1 + i * .4, 400, i % 2 ? 3 : -3));
    slideIn(mdl.b, t, c[2] - .05, 400); popE(warn, t, c[3] + .1);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.0, a: 'oops' }, { at: c[1] + 1.2, a: 'point', dir: 'left' }, { at: c[3] + .6, a: 'look' }]);
  };
};
SCENES.check = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['내', '사양', '*확인법*']], [['작업', '관리자', '→', '성능'], ['*전용 GPU 메모리*']], [['메모리', '=', 'RAM'], ['*내 PC* = 저장 공간']], [['README', '표와'], ['*비교*']]]);
  const tm = box(110, 340, 900, 540, 'card', { padding: '0', overflow: 'hidden' });
  el('div', null, { background: '#dfe6ee', fontSize: '26px', fontWeight: '800', padding: '12px 22px' }, tm, '작업 관리자 (Ctrl + Shift + Esc) → 성능 (그림 예시)');
  const side = ['CPU', '메모리', '디스크', 'GPU 0'].map((s, i) => el('div', null, { position: 'absolute', left: '20px', top: (80 + i * 100) + 'px', width: '220px', height: '80px', borderRadius: '10px', fontSize: '30px', fontWeight: '800', display: 'flex', alignItems: 'center', paddingLeft: '20px' }, tm, s));
  const pane = el('div', null, { position: 'absolute', left: '280px', top: '80px', right: '20px', bottom: '20px', fontSize: '32px', fontWeight: '800', lineHeight: '1.8' }, tm, '');
  const cmp = box(1050, 340, 540, 540, 'card', { padding: '26px 30px' });
  el('div', null, { fontSize: '30px', fontWeight: '900', marginBottom: '10px' }, cmp, '공식 README 값');
  const R = [['VRAM 사용 계획값 (추정)', `약 ${SPEC.minVramG}GiB(작은 영상) ~ 약 25.9GiB(풀HD 10초)`], ['그래픽카드', 'Vulkan 지원 + 드라이버'], ['저장 공간', `약 ${SPEC.diskT2VA}GB + 임시 공간 수십 GiB`]].map(r => { const d = el('div', null, { padding: '14px 0', borderBottom: '3px dashed #ddd' }, cmp); el('div', null, { fontSize: '23px', color: '#666', fontWeight: '800' }, d, r[0]); el('div', null, { fontSize: '27px', fontWeight: '900' }, d, r[1]); return d; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(tm, t, c[0] - .1, -400);
    const sel = t < c[2] ? 3 : 1; side.forEach((s, i) => { s.style.background = t > c[1] && i === sel ? C.yellow : 'transparent'; });
    pane.innerHTML = t < c[1] ? '' : t < c[2] ? '전용 GPU 메모리<br><span style="color:#FF5A1F;font-size:56px">? GB</span>' : '메모리(RAM)<br><span style="color:#FF5A1F;font-size:56px">? GB</span><br>내 PC → 남은 저장 공간';
    dropIn(cmp, t, c[3] - .1, 400); R.forEach((d, i) => { d.style.opacity = fadeIn(t, c[3] + .4 + i * .8); });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .6, a: 'point', dir: 'left' }, { at: c[3] + 2.0, a: 'look' }]);
  };
};
SCENES.fit = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['맞는', '곳'], ['저장 공간 넉넉 · *기다릴 수 있음*']], [['빨리', '보려는', '사람'], ['*맞지 않음*']], [['한국에서는'], ['*소식·사양만*', '참고']]]);
  const ok = box(110, 340, 720, 560, 'card', { padding: '30px', background: C.mint });
  el('div', null, { fontSize: '40px', fontWeight: '900', color: C.green }, ok, '✓ 맞는 곳');
  el('div', null, { fontSize: '30px', fontWeight: '800', lineHeight: '1.7', marginTop: '16px' }, ok, `· 라이선스 제외 지역 밖<br>· Vulkan 그래픽카드 + 드라이버<br>· 저장 공간 약 ${SPEC.diskT2VA}GB 이상 + 임시 공간<br>· 한 단계 수십 초를 기다릴 수 있음`);
  const ng = box(870, 340, 720, 560, 'card', { padding: '30px', background: '#FDE2DC' });
  el('div', null, { fontSize: '40px', fontWeight: '900', color: C.red }, ng, '✗ 아직 아닌 경우');
  el('div', null, { fontSize: '30px', fontWeight: '800', lineHeight: '1.7', marginTop: '16px' }, ng, '· 빨리 결과를 보려는 사람<br>· 저장 공간이 적은 PC<br>· 한국에서 바로 쓰려는 사람 (제외 지역)');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(ok, t, c[0] - .1, -400); dropIn(ng, t, c[1] - .1, 400);
    const k = eOut(P(t, c[2] + .2, c[2] + .7)); ng.style.boxShadow = `9px 9px 0 #141414, 0 0 0 ${k * 8}px ${C.yellow}`;
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .6, a: 'oops' }, { at: c[2] + .6, a: 'look' }]);
  };
};
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['글·그림', '→'], ['*소리 붙은 영상*']], [['VRAM', '*1.4GiB*부터'], ['대신 *128GB* · 한 단계 51초']], [['제외', '지역에'], ['*대한민국*']]]);
  const L = ['글·그림 → 소리 붙은 영상 (Vulkan 그래픽카드 · 실행 파일 하나)', `VRAM 사용 계획값 약 ${SPEC.minVramG}GiB부터 · 파일 약 ${SPEC.diskT2VA}GB · 한 단계 ${SPEC.bench.rx}초`, '모델 라이선스 제외 지역: EU · 영국 · 대한민국 · 미국'];
  const cd = box(110, 340, 1480, 540, 'card', { padding: '40px 50px' });
  const rows = L.map((s, i) => { const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '30px', height: '150px', borderBottom: i < 2 ? '3px dashed #ddd' : 'none' }, cd);
    const b = el('div', null, { minWidth: '76px', height: '76px', border: '5px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '58px', fontWeight: '900', color: i === 2 ? C.red : C.green }, r, '');
    el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, r, M.esc(s)); return { r, b, i }; });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(cd, t, c[0] + .2, 400);
    rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, c[i + 1] - .1); const on = t > c[i + 1] + .5; k.b.textContent = on ? (i === 2 ? '!' : '✓') : ''; k.b.style.transform = `scale(${on ? popIn(t, c[i + 1] + .5, .4) : 1})`; });
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.0, a: 'oops' }]);
  };
};
SCENES.end = S => ending(S, { name: 'h3-ncnn-vulkan · 사양 체크', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 (세로 1080×1920 / 가로 1920×1080) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 340 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['영상', 'AI를'], ['그래픽카드'], ['*1.4GiB*로?']], { size: S.V ? 80 : 70 });
  const gpu = gpuCard(L.x, S.V ? 760 : 380, S.V ? L.w : 900, S.V ? 300 : 260, 'VRAM 1,408MiB', 'README 사용 계획값 · 640×352 · 2.33초', S.V ? 56 : 50);
  const q = el('div', null, { position: 'absolute', left: (S.V ? 780 : 1150) + 'px', top: (S.V ? 1120 : 420) + 'px', fontSize: '220px', fontWeight: '900', color: C.orange, textShadow: '6px 6px 0 #141414' }, null, '?');
  const nb = NBX(S);
  return t => {
    cap.render(t); dropIn(gpu.b, t, c0 + .2, 400); gpu.spin(t);
    const a = popIn(t, c0 + 3.0, .5); tf(q, 0, 0, a, (1 - a) * 30, a > 0 ? 1 : 0);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 1.5, a: 'look' }, { at: c0 + 3.1, a: 'point', dir: 'left' }]);
  };
};
SCENES.s_spec = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['작은', '영상', '*1.4GiB*'], ['풀HD 10초 *25.9GiB*']]), caption(c1 - .1, null, [['비결:', '모델을'], ['*그때그때 꺼내 옴*']])];
  const W = S.V ? L.w : 1480;
  const lad = ladder(L.x, L.y, W, [SPEC.ladder[0], SPEC.ladder[2], SPEC.ladder[4]], { rh: S.V ? 110 : 92, lw: S.V ? 330 : 360, fs: S.V ? 30 : 28 });
  const sd = shelfDesk(L.x, S.V ? 1020 : 720, W, S.V ? 400 : 260, { fs: S.V ? 30 : 26 });
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t)); dropIn(lad.b, t, c0 - .05, -400); lad.render(t, [c0 + .4, c0 + 1.4, c0 + 2.4]);
    const k = dropIn(sd.desk, t, c1 - .1, 300); dropIn(sd.shelf, t, c1 - .1, 300); sd.render(t, c1 + .6, 1.6);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 3.0, a: 'oops' }, { at: c1 + 1.0, a: 'point', dir: 'left' }]);
  };
};
SCENES.s_disk = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['대신', '모델', '파일'], ['*약 128GB*']]), caption(c1 - .1, null, [['한', '단계', '*51초*'], ['기본 *50단계*']])];
  const W = S.V ? L.w : 1000;
  const D = diskBar(L.x, L.y, W, '모델 파일 (README)', [[SPEC.diskT2VA, C.orange, '기본 128'], [SPEC.diskAll - SPEC.diskT2VA, C.lilac, '']], 220, 230);
  const st = box(L.x, S.V ? 800 : 600, W, S.V ? 420 : 340, 'card', { padding: '26px 30px' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, st, `한 단계 ${SPEC.bench.rx}초 (RX 9060 XT · ${SPEC.bench.shape})`);
  const dots = []; for (let i = 0; i < 50; i++) dots.push(el('div', null, { position: 'absolute', left: (30 + (i % 10) * (S.V ? 88 : 92)) + 'px', top: (90 + Math.floor(i / 10) * (S.V ? 60 : 46)) + 'px', width: '34px', height: '34px', borderRadius: '50%', border: '3px solid #141414', background: '#fff' }, st));
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t)); dropIn(D.b, t, c0 - .05, -400);
    D.render(t, [c0 + .4, c0 + 2.2], v => v > SPEC.diskT2VA + 1 ? `전체 약 ${SPEC.diskAll}GB` : '약 ' + Math.round(v) + 'GB');
    dropIn(st, t, c1 - .1, 300); dots.forEach((d, i) => d.style.background = t > c1 + .4 + i * .05 ? C.yellow : '#fff');
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.3, a: 'oops' }, { at: c1 + 1.0, a: 'look' }]);
  };
};
SCENES.s_license = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['라이선스', '제외', '지역'], ['*대한민국*']]), caption(c1 - .1, null, [['따로', '허가', '전까지'], ['*사용 권한 없음*']])];
  const W = S.V ? L.w : 1000;
  const ex = box(L.x, L.y, W, S.V ? 560 : 460, 'card', { padding: '30px' });
  el('div', null, { fontSize: '34px', fontWeight: '900' }, ex, 'MiniMax H3 라이선스 제외 지역');
  const chips = SPEC.excluded.map((n, i) => el('div', 'chip', { position: 'absolute', left: (30 + (i % 2) * (W / 2)) + 'px', top: (110 + Math.floor(i / 2) * (S.V ? 200 : 150)) + 'px', fontSize: S.V ? '44px' : '38px', padding: '18px 30px', background: n === '대한민국' ? C.red : '#fff', color: n === '대한민국' ? '#fff' : C.ink }, ex, '✗ ' + n));
  const r = chips[2].getBoundingClientRect(); const ring = pen(ellipsePath(r.left + r.width / 2, r.top + r.height / 2, r.width / 2 + 28, r.height / 2 + 20), 7);
  const st = stamp('허가 필요', S.V ? 600 : 1200, S.V ? 1130 : 420, 60, -10);
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t)); dropIn(ex, t, c0 - .05, -400); chips.forEach((e, i) => { const a = popIn(t, c0 + .5 + i * .3, .4); tf(e, 0, 0, a, 0, a > 0 ? 1 : 0); });
    ring.set(eOut(P(t, c0 + 2.0, c0 + 2.6))); st.render(t, c1 + .5);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.0, a: 'oops' }, { at: c1 + .5 - .35, a: 'stamp' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['내', '사양은'], ['*작업 관리자*']]);
  const W = S.V ? L.w : 1000;
  const tm = box(L.x, L.y, W, S.V ? 600 : 500, 'card', { padding: '0', overflow: 'hidden' });
  el('div', null, { background: '#dfe6ee', fontSize: '28px', fontWeight: '800', padding: '14px 24px' }, tm, 'Ctrl + Shift + Esc → 성능 → GPU');
  const line = el('div', null, { padding: '40px 30px', fontSize: '44px', fontWeight: '900', lineHeight: '1.6' }, tm, `전용 GPU 메모리 <span style="color:#FF5A1F">? GB</span><br><span style="font-size:32px;color:#666">비교: README 사용 계획값 약 ${SPEC.minVramG}~25.9GiB<br>저장 공간 약 ${SPEC.diskT2VA}GB + 임시 공간</span>`);
  const nb = NBX(S);
  return t => { cap.render(t); dropIn(tm, t, c0, 300); line.style.opacity = fadeIn(t, c0 + .6); nb.render(t, [{ at: c0 + .2, a: 'enter' }, { at: c0 + .8, a: 'point', dir: 'left' }, { at: c0 + 2.6, a: 'happy' }]); };
};
