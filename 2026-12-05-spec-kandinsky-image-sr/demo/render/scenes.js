// Kandinsky-ImageSR-2.0 사양 체크 편 (2026-12-05) 모션 장면 — tools/motion 키트 (GUIDE 5-4·8장)
// 직접 실행하지 않음. 숫자는 data.js 의 SPEC(공식 자료 값)만 씀. 제작자 영상·그림은 쓰지 않고, 사진도 도형으로 직접 그린 가짜 풍경만 씀
// 시간: 모두 S.cue(i) 기준. 롱폼 16개 장 + 숏폼 5장면 모두 직접 만듦, 엔딩 뺀 모든 장·장면에 냥봇
// 비유 하나: 1024픽셀 조각(타일)으로 나눠 그린 뒤 겹친 곳을 부드럽게 섞어 붙이는 '모자이크 복원'
// 2026-12-02-spec-h3-ncnn-vulkan 의 도우미(gpuCard·rowCard·fadeIn·dropIn 등)를 고쳐 씀
const { C, P, eOut, eIO, eBack, lerp, popIn, out, shake, el, box, tf, caption, stamp, hand, pen, ellipsePath, arrowPath, count, term, pill, pillRender, stars, iconTile, ending } = M;
const DISCLAIMER = ['정보 제공용 · 그래픽카드가 필요해 직접 실행하지 않음 · 2026-12-05 공식 모델 카드·GitHub README 기준 정리',
  '메모리·속도는 H100 80GB에서 잰 공식 값 · 집 그래픽카드 값은 공개되지 않음 · 라이선스는 원문 확인'];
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
function gpuCard(x, y, w, h, label, sub, fs = 44) {
  const b = box(x, y, w, h, 'card dark', { padding: '30px 34px' });
  const fan = el('div', null, { position: 'absolute', right: '34px', top: '34px', width: (h - 68) + 'px', height: (h - 68) + 'px', borderRadius: '50%', border: '6px solid #555', background: 'repeating-conic-gradient(#333 0 20deg, #222 20deg 40deg)' }, b);
  el('div', 'mono', { fontSize: fs + 'px', fontWeight: '800', color: C.yellow, whiteSpace: 'nowrap' }, b, M.esc(label));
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
// 직접 그린 가짜 풍경 사진 (하늘·해·산·집) — blur(k) 로 흐림 정도를 바꿈. 제작자 그림 아님
function photo(parent, w, h) {
  const p = el('div', null, { position: 'absolute', left: 0, top: 0, width: w + 'px', height: h + 'px', overflow: 'hidden', background: 'linear-gradient(#8EC5FF, #FFE0B2)' }, parent);
  const inner = el('div', null, { position: 'absolute', inset: 0 }, p);
  el('div', null, { position: 'absolute', left: (w * .68) + 'px', top: (h * .12) + 'px', width: (h * .22) + 'px', height: (h * .22) + 'px', borderRadius: '50%', background: '#FFB300' }, inner);
  el('div', null, { position: 'absolute', left: (-w * .1) + 'px', top: (h * .45) + 'px', width: 0, height: 0, borderLeft: (w * .4) + 'px solid transparent', borderRight: (w * .4) + 'px solid transparent', borderBottom: (h * .55) + 'px solid #5C6BC0' }, inner);
  el('div', null, { position: 'absolute', left: (w * .35) + 'px', top: (h * .38) + 'px', width: 0, height: 0, borderLeft: (w * .38) + 'px solid transparent', borderRight: (w * .38) + 'px solid transparent', borderBottom: (h * .62) + 'px solid #3949AB' }, inner);
  el('div', null, { position: 'absolute', left: 0, right: 0, top: (h * .78) + 'px', bottom: 0, background: '#66BB6A' }, inner);
  const house = el('div', null, { position: 'absolute', left: (w * .14) + 'px', top: (h * .62) + 'px', width: (w * .2) + 'px', height: (h * .2) + 'px', background: '#fff', border: '3px solid #141414' }, inner);
  el('div', null, { position: 'absolute', left: '20%', top: '25%', width: '25%', height: '35%', background: '#4FC3F7', border: '2px solid #141414' }, house);
  el('div', null, { position: 'absolute', left: '60%', top: '40%', width: '22%', height: '60%', background: C.orange, border: '2px solid #141414' }, house);
  const sign = el('div', 'mono', { position: 'absolute', left: (w * .56) + 'px', top: (h * .82) + 'px', fontSize: Math.round(h * .07) + 'px', fontWeight: '900', background: '#fff', border: '2px solid #141414', padding: '0 6px', whiteSpace: 'nowrap' }, inner, 'OPEN 9AM');
  return { p, inner, blur(k) { inner.style.filter = k > .05 ? `blur(${k}px)` : 'none'; } };
}
// 사진 카드: 흐림 → 선명 (k 0~1)
function photoCard(x, y, w, h, label) {
  const b = box(x, y, w, h + 56, 'card', { padding: '0', overflow: 'hidden' });
  const ph = photo(b, w - 8, h); ph.p.style.top = '52px';
  const lb = el('div', null, { position: 'absolute', left: '16px', top: '8px', fontSize: '28px', fontWeight: '900', whiteSpace: 'nowrap' }, b, M.esc(label));
  return { b, ph, lb };
}
// 가로 막대 표 — rows [[이름, 값, 설명]], max, unit
function bars(x, y, w, title, rows, o = {}) {
  const rh = o.rh || 86, lw = o.lw || 330, fs = o.fs || 30, max = o.max || 12;
  const b = box(x, y, w, rows.length * rh + 92, 'card', { padding: '22px 28px' });
  el('div', null, { fontSize: (fs - 2) + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, b, M.esc(title));
  const R = rows.map((r, i) => {
    const top = 76 + i * rh;
    el('div', null, { position: 'absolute', left: '28px', top: top + 'px', width: lw + 'px', fontSize: (fs - 4) + 'px', fontWeight: '800', lineHeight: (rh - 22) + 'px', whiteSpace: 'nowrap' }, b, M.esc(r[0]));
    const tr = el('div', null, { position: 'absolute', left: (40 + lw) + 'px', right: '28px', top: top + 'px', height: (rh - 22) + 'px', background: '#eee', border: '4px solid #141414', borderRadius: '12px', overflow: 'hidden' }, b);
    const f = el('div', null, { position: 'absolute', left: 0, top: 0, bottom: 0, width: 0, background: (o.colors || [C.orange, C.yellow, C.green, C.green])[i % 4], borderRight: '3px solid #141414' }, tr);
    const v = el('div', null, { position: 'absolute', left: '14px', top: 0, bottom: 0, fontSize: (fs - 2) + 'px', fontWeight: '900', lineHeight: (rh - 30) + 'px', whiteSpace: 'nowrap' }, tr, '');
    return { f, v, val: r[1], note: r[2] || '' };
  });
  const unit = o.unit || 'GiB', dg = o.dg == null ? 2 : o.dg;
  return { b, R, render(t, ats) { R.forEach((r, i) => { const k = eOut(P(t, ats[i], ats[i] + 1.0)); const pc = k * r.val / max * 100; r.f.style.width = pc + '%'; r.v.textContent = k > 0 ? `${(k * r.val).toFixed(dg)}${unit}${k >= 1 && r.note ? ' · ' + r.note : ''}` : ''; r.v.style.left = pc > 45 ? '14px' : `calc(${pc}% + 16px)`; }); } };
}
// 창의성 다이얼 0~8
function dial(x, y, s) {
  const b = box(x, y, s, s, 'card', { padding: '0', borderRadius: '50%' });
  for (let i = 0; i <= 8; i++) { const a = (-135 + i * 270 / 8) * Math.PI / 180, r = s * .38; el('div', null, { position: 'absolute', left: (s / 2 + Math.sin(a) * r - 16) + 'px', top: (s / 2 - Math.cos(a) * r - 20) + 'px', width: '32px', textAlign: 'center', fontSize: '30px', fontWeight: '900', color: i === 4 ? C.orange : C.ink }, b, String(i)); }
  const nd = el('div', null, { position: 'absolute', left: (s / 2 - 6) + 'px', top: (s * .2) + 'px', width: '12px', height: (s * .3) + 'px', background: C.ink, borderRadius: '6px', transformOrigin: `6px ${s * .3}px` }, b);
  el('div', null, { position: 'absolute', left: (s / 2 - 22) + 'px', top: (s / 2 - 22) + 'px', width: '44px', height: '44px', borderRadius: '50%', background: C.orange, border: '4px solid #141414' }, b);
  return { b, set(v) { nd.style.transform = `rotate(${-135 + v * 270 / 8}deg)`; } };
}
// 체크 줄 목록
function checkList(x, y, w, items, o = {}) {
  const rh = o.rh || 120, fs = o.fs || 34;
  const cd = box(x, y, w, items.length * rh + 60, 'card', { padding: '30px 40px' });
  const rows = items.map((s, i) => { const r = el('div', null, { display: 'flex', alignItems: 'center', gap: '26px', height: rh + 'px', borderBottom: i < items.length - 1 ? '3px dashed #ddd' : 'none' }, cd);
    const bx = el('div', null, { minWidth: '68px', height: '68px', border: '5px solid #141414', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '52px', fontWeight: '900', color: C.green }, r, '');
    el('div', null, { fontSize: fs + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, r, M.esc(s)); return { r, bx }; });
  return { cd, rows, render(t, ats, marks) { rows.forEach((k, i) => { k.r.style.opacity = fadeIn(t, ats[i] - .1); const on = t > ats[i] + .5; k.bx.textContent = on ? (marks ? marks[i] : '✓') : ''; k.bx.style.color = (marks && marks[i] === '!') ? C.red : C.green; k.bx.style.transform = `scale(${on ? popIn(t, ats[i] + .5, .4) : 1})`; }); } };
}
// 작업 관리자 모양 카드
function taskMgr(x, y, w, h, fs = 40) {
  const tm = box(x, y, w, h, 'card', { padding: '0', overflow: 'hidden' });
  el('div', null, { background: '#dfe6ee', fontSize: '28px', fontWeight: '800', padding: '14px 24px' }, tm, '작업 관리자 → 성능 → GPU');
  const g = el('div', null, { position: 'absolute', left: '30px', right: '30px', top: '80px', height: (h * .34) + 'px', border: '3px solid #4FC3F7', background: 'linear-gradient(#E1F5FE,#fff)' }, tm);
  const line = el('div', null, { position: 'absolute', left: '30px', top: (90 + h * .34) + 'px', fontSize: fs + 'px', fontWeight: '900', whiteSpace: 'nowrap' }, tm, '전용 GPU 메모리 <span style="color:#FF5A1F">? GB</span>');
  return { tm, g, line };
}

// ======================= 롱폼 =======================
SCENES.preview = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const caps = [caption(c0 - .1, c1 - .3, [['흐린', '사진을'], ['*4배*로', '키우는', 'AI']]), caption(c1 - .1, c2 - .3, [['×4', '측정', '최고'], ['VRAM', '*9.35GiB*']]), caption(c2 - .1, null, [['가벼운', '버전은'], ['*약 6GiB*']])];
  const small = photoCard(110, 360, 300, 200, '1024 픽셀');
  const arrow = el('div', null, { position: 'absolute', left: '440px', top: '420px', fontSize: '90px', fontWeight: '900', color: C.orange }, null, '→');
  const big = photoCard(560, 330, 560, 420, '4096 픽셀 (×4)');
  const gpu = gpuCard(1150, 330, 440, 190, '9.35GiB', 'H100 · ×4 컴파일', 44);
  const lite = gpuCard(1150, 560, 440, 190, '약 6GiB', 'GGUF Q8_0 · W4A8', 44);
  const nb = NB();
  return t => {
    caps.forEach(c => c.render(t));
    dropIn(small.b, t, c0 - .1, -400); small.ph.blur(5);
    const a = fadeIn(t, c0 + .9); tf(arrow, (1 - a) * -40, 0, 1, 0, a);
    const k = popIn(t, c0 + 1.2, .6); tf(big.b, 0, 0, .3 + .7 * k, 0, k > 0 ? 1 : 0); big.ph.blur(lerp(14, 0, eOut(P(t, c0 + 2.0, c0 + 4.0))));
    dropIn(gpu.b, t, c1 - .1, -400); gpu.spin(t); dropIn(lite.b, t, c2 - .1, 400); lite.spin(t);
    nb.render(t, [{ at: c0 + .5, a: 'enter' }, { at: c0 + 3.0, a: 'happy' }, { at: c1 + .8, a: 'look' }, { at: c2 + .8, a: 'nod' }]);
  };
};
SCENES.title = S => {
  const c0 = S.cue(0), c1 = S.cue(1), c2 = S.cue(2);
  const tag = chip('사양 체크 · 2026.12.05', 110, 200, { background: C.ink, color: '#fff', fontSize: '30px' });
  const word = el('div', null, { position: 'absolute', left: '100px', top: '270px', fontSize: '112px', fontWeight: '900', letterSpacing: '-4px', lineHeight: '1', whiteSpace: 'nowrap' }, null, '');
  const letters = [...'Kandinsky-ImageSR-2.0'].map(ch => el('span', null, { display: 'inline-block', whiteSpace: 'pre' }, word, ch));
  const q = el('div', null, { position: 'absolute', left: '110px', top: '420px', fontSize: '72px', fontWeight: '900', color: C.orange }, null, '내 PC로 돌아갈까?');
  const note = chip('직접 실행하지 않음 · 공식 자료 기준', 110, 540, { fontSize: '30px' });
  const sizes = [['×1', 160, '선명하게'], ['×2', 220, '2048'], ['×4', 300, '4096']];
  let xx = 110; const sq = sizes.map((s, i) => { const b = box(xx, 920 - s[1], s[1], s[1], 'card', { padding: '14px', background: [C.peach, C.yellow, C.mint][i] }); xx += s[1] + 40;
    el('div', null, { fontSize: '52px', fontWeight: '900' }, b, s[0]); el('div', null, { fontSize: '26px', fontWeight: '800', color: '#444' }, b, s[2]); return b; });
  const nb = NB();
  return t => {
    tf(tag, 0, 0, popIn(t, c0), 0, t > c0 ? 1 : 0);
    letters.forEach((l, i) => { const a = popIn(t, c0 + .3 + i * .04, .5); l.style.transform = `translateY(${(1 - a) * -260}px)`; l.style.opacity = a > 0 ? 1 : 0; });
    const qa = popIn(t, c1 - .1, .5); tf(q, 0, (1 - qa) * 40, qa, -2, qa > 0 ? 1 : 0); const na = popIn(t, c1 + .8, .45); tf(note, 0, 0, na, 0, na > 0 ? 1 : 0);
    sq.forEach((b, i) => popE(b, t, c2 + .3 + i * .7));
    nb.render(t, [{ at: c0 + .8, a: 'enter' }, { at: c0 + 1.4, a: 'wave' }, { at: c1 + .6, a: 'look' }, { at: c2 + 2.4, a: 'point', dir: 'left' }]);
  };
};
SCENES.why = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['왜', '*화제*입니까?']], [['좋아요', '*' + SPEC.likes + '*'], ['지난달 내려받기 ' + fmtN(SPEC.dl)]], [['kandinskylab', '공개'], ['*Kandinsky 5* 계열']], [['모델', '크기'], ['*4B* (40억 개 숫자)']], [['GitHub', '별은'], ['아직 *1개*']]]);
  const hf = box(110, 340, 720, 300, 'card', { padding: '30px', background: '#FFF8E1' });
  el('div', 'mono', { fontSize: '26px', fontWeight: '800', whiteSpace: 'nowrap' }, hf, 'huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0');
  const lk = el('div', null, { fontSize: '76px', fontWeight: '900', color: C.orange, marginTop: '14px' }, hf, '♥ 0');
  const dl = el('div', null, { fontSize: '30px', fontWeight: '800', color: '#555' }, hf, '');
  const who = box(870, 340, 720, 300, 'card', { padding: '30px' });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#666' }, who, '만든 곳');
  el('div', null, { fontSize: '50px', fontWeight: '900', marginTop: '8px' }, who, 'kandinskylab');
  el('div', null, { fontSize: '28px', fontWeight: '800', color: '#666', marginTop: '14px' }, who, 'Diffusers 안의 Kandinsky 5 변환기를 씀');
  const pr = box(110, 680, 720, 230, 'card dark', { padding: '30px' });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#ccc' }, pr, '모델 크기');
  const pv = el('div', 'mono', { fontSize: '84px', fontWeight: '900', color: C.yellow }, pr, '4B');
  const dots = []; for (let i = 0; i < 40; i++) dots.push(el('div', null, { position: 'absolute', left: (330 + (i % 10) * 36) + 'px', top: (50 + Math.floor(i / 10) * 36) + 'px', width: '24px', height: '24px', borderRadius: '50%', background: C.yellow, opacity: 0 }, pr));
  const gh = box(870, 680, 720, 230, 'card', { padding: '30px' });
  el('div', 'mono', { fontSize: '26px', fontWeight: '800', whiteSpace: 'nowrap' }, gh, 'github.com/kandinskylab/kandinsky-image-sr');
  el('div', null, { fontSize: '64px', fontWeight: '900', marginTop: '14px' }, gh, `★ ${SPEC.stars} · 커밋 6`);
  el('div', null, { fontSize: '24px', fontWeight: '800', color: '#666' }, gh, `${SPEC.checked} GitHub 페이지 확인`);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    dropIn(hf, t, c[1] - .1, -400); const v = eOut(P(t, c[1] + .2, c[1] + 1.6)); lk.textContent = '♥ ' + Math.round(v * SPEC.likes); dl.textContent = v > 0 ? `지난달 내려받기 ${fmtN(v * SPEC.dl)}회 (모델 카드)` : '';
    dropIn(who, t, c[2] - .1, -400); dropIn(pr, t, c[3] - .1, 400); dots.forEach((d, i) => d.style.opacity = t > c[3] + .4 + i * .04 ? 1 : 0);
    dropIn(gh, t, c[4] - .1, 400);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'happy' }, { at: c[2] + .8, a: 'look' }, { at: c[3] + 1.0, a: 'nod' }, { at: c[4] + .8, a: 'oops' }]);
  };
};
SCENES.what = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['①', '×1:', '크기', '그대로'], ['*더 선명하게*']], [['②', '×2', '·', '×4'], ['1024 → *4096*픽셀']], [['③', '창의성'], ['*0~8* (기본 4)']], [['글씨·세밀한', '부분은'], ['*낮은 단계*']]
    , [['동영상은', '따로'], ['*Kandinsky 6.0 VSR*']]]);
  const a = photoCard(110, 340, 460, 300, '×1 같은 크기');
  const b2 = photoCard(110, 340, 460, 300, '×2 · ×4 키우기');
  const sz = [1024, 2048, 4096].map((n, i) => box(620 + i * 30, 340 + i * 30, 260 + i * 100, 170 + i * 70, 'card', { padding: '8px 14px', background: ['#fff', C.yellow, C.mint][i], zIndex: 3 - i }));
  sz.forEach((s, i) => el('div', 'mono', { position: 'absolute', right: '14px', bottom: '8px', fontSize: '30px', fontWeight: '900' }, s, `${[1024, 2048, 4096][i]}×${[1024, 2048, 4096][i]}`));
  const d = dial(1180, 340, 300);
  const lv = el('div', null, { position: 'absolute', left: '1180px', top: '660px', width: '300px', textAlign: 'center', fontSize: '34px', fontWeight: '900' }, null, '');
  const tip = rowCard(110, 760, 1000, 90, 'README 안내', '글씨·세밀한 부분 → 낮은 단계', { fs: 32, nw: 190 });
  const vsr = rowCard(110, 860, 1000, 70, '동영상용', 'Kandinsky 6.0 Video Super-Resolution (따로 공개)', { fs: 28, nw: 190 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t));
    const ka = dropIn(a.b, t, c[0] - .1, -400); a.ph.blur(lerp(8, 0, eOut(P(t, c[0] + .8, c[0] + 2.6)))); a.b.style.opacity = t < c[1] ? (ka > 0 ? 1 : 0) : 0;
    b2.b.style.opacity = t >= c[1] ? 1 : 0; b2.ph.blur(0);
    sz.forEach((s, i) => { const k = popIn(t, c[1] + .2 + i * .8, .5); tf(s, 0, 0, .4 + .6 * k, 0, k > 0 ? 1 : 0); });
    dropIn(d.b, t, c[2] - .1, -400); const v = t < c[2] + .5 ? 4 : t < c[3] ? 4 + 4 * Math.sin((t - c[2] - .5) * 1.3) : lerp(4, 1, eOut(P(t, c[3] + .2, c[3] + 1.2)));
    d.set(v); lv.textContent = t > c[2] ? `창의성 ${Math.round(v)}` : '';
    slideIn(tip.b, t, c[3] - .1); slideIn(vsr.b, t, c[4] - .1);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 2.4, a: 'happy' }, { at: c[1] + 1.4, a: 'look' }, { at: c[2] + .8, a: 'point', dir: 'left' }, { at: c[3] + .8, a: 'nod' }, { at: c[4] + .8, a: 'look' }]);
  };
};
SCENES.tile = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['큰', '사진은'], ['*한 번에* 안 그림']], [['*1024픽셀*', '조각으로'], ['나눠 그림']], [['겹친', '곳은'], ['*부드럽게 섞어* 이음매 숨김']], [['*모자이크*를'], ['한 조각씩 복원']], [['결과가', '커져도'], ['한 번에 *조각 단위*']]]);
  const W = 960, H = 560, X = 110, Y = 345, N = 4;
  const fr = box(X, Y, W + 8, H + 8, 'card', { padding: '0', overflow: 'hidden' });
  const blurP = photo(fr, W, H); blurP.blur(12);
  const tiles = []; for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) {
    const tw = W / N, th = H / N, cl = el('div', null, { position: 'absolute', left: (q * tw) + 'px', top: (r * th) + 'px', width: tw + 'px', height: th + 'px', overflow: 'hidden', opacity: 0 }, fr);
    const p = photo(cl, W, H); p.p.style.left = (-q * tw) + 'px'; p.p.style.top = (-r * th) + 'px';
    const ol = el('div', null, { position: 'absolute', inset: 0, border: '4px dashed ' + C.orange, boxSizing: 'border-box' }, cl);
    tiles.push({ cl, ol });
  }
  const seam = el('div', null, { position: 'absolute', left: (X + W / 2 - 30) + 'px', top: Y + 'px', width: '60px', height: H + 'px', background: 'linear-gradient(90deg, rgba(255,179,0,0), rgba(255,179,0,.55), rgba(255,179,0,0))', opacity: 0 }, null);
  const side = box(1110, 345, 470, 560, 'card', { padding: '28px', background: C.lilac });
  el('div', null, { fontSize: '32px', fontWeight: '900' }, side, '조각(타일) 방식');
  const sl = ['출력 1024픽셀 조각', '조각끼리 겹치게 배치', '겹친 곳은 부드럽게 섞기 (Hanning 창)', '작은 사진은 늘렸다가 잘라 맞춤'].map((s, i) => el('div', null, { fontSize: '27px', fontWeight: '800', marginTop: '22px', opacity: 0 }, side, '· ' + s));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(fr, t, c[0] - .1, -400);
    tiles.forEach((k, i) => { const at = c[1] + .3 + i * .35; k.cl.style.opacity = t > at ? 1 : 0; k.ol.style.opacity = t > c[3] + 1.5 ? 0 : t > at ? 1 : 0; });
    seam.style.opacity = t > c[2] && t < c[3] ? .5 + .5 * Math.sin((t - c[2]) * 4) : 0;
    dropIn(side, t, c[1] + .2, 400); sl.forEach((e, i) => e.style.opacity = fadeIn(t, [c[1] + .5, c[2], c[2] + .8, c[4]][i]));
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.4, a: 'look' }, { at: c[2] + .8, a: 'point', dir: 'left' }, { at: c[3] + 1.6, a: 'happy' }, { at: c[4] + .8, a: 'nod' }]);
  };
};
SCENES.spec = S => {
  const c = [0, 1, 2, 3, 4, 5].map(S.cue);
  const caps = capsOf(S, [[['필요', '사양', '—', '*공식', '자료*']], [['\'최소 VRAM\'', '공식', '표기'], ['*없음*']], [['H100', '측정', '×4'], ['BF16 기본 *11.22GiB*']], [['컴파일', '설정'], ['*9.35GiB*']], [['가벼운', '버전'], ['*5.92~5.96GiB*']], [['80GB', '서버', '그래픽카드', '값'], ['집 그래픽카드 *측정 없음*']]]);
  const no = box(110, 340, 1480, 110, 'card', { padding: '0 30px', display: 'flex', alignItems: 'center', gap: '30px' });
  el('div', null, { fontSize: '34px', fontWeight: '900' }, no, '최소 VRAM');
  const nv = el('div', null, { fontSize: '40px', fontWeight: '900', color: C.red }, no, '공식 표기 없음');
  const B = bars(110, 480, 1480, '×4 측정 최고 VRAM (H100 80GB · 1024×1024 입력 · PyTorch 최고 할당)', SPEC.vram.map(r => [r[0], r[1], r[2]]), { max: 12.5, rh: 84, lw: 300 });
  const st = stamp('측정 없음', 1200, 820, 54, -8);
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(no, t, c[1] - .1, -300); nv.style.opacity = fadeIn(t, c[1] + .5);
    dropIn(B.b, t, c[2] - .1, 400); B.render(t, [c[2] + .5, c[3] + .3, c[4] + .3, c[4] + .9]);
    st.render(t, c[5] + 2.0);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + .8, a: 'oops' }, { at: c[2] + 1.2, a: 'look' }, { at: c[3] + .8, a: 'nod' }, { at: c[4] + 1.2, a: 'happy' }, { at: c[5] + 2.0 - .35, a: 'stamp' }]);
  };
};
SCENES.gpu = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['어떤', '*그래픽카드*?']], [['CUDA용', 'PyTorch'], ['→ *NVIDIA* 기준']], [['ComfyUI', '노드:'], ['*bfloat16* 되는 CUDA']], [['맥은', '*mps*', '한', '줄'], ['CPU는 *--device cpu*']], [['운영체제', '공식', '표기'], ['*없음*']]]);
  const g = gpuCard(110, 340, 760, 250, 'NVIDIA (CUDA)', 'PyTorch CUDA 빌드 설치', 52);
  const cf = rowCard(110, 620, 760, 100, 'ComfyUI 노드', 'bfloat16 되는 CUDA 그래픽카드', { fs: 32, nw: 200 });
  const cm = box(920, 340, 670, 380, 'card dark', { padding: '26px 30px' });
  const lines = ['# Apple 기기 (모델 카드 예제 주석)', '.to("mps")', '', '# CPU (README)', 'run_inference.py --device cpu', '', '# 속도: 공개된 측정값 없음'].map(s => el('div', 'mono', { fontSize: '28px', fontWeight: '800', color: s.startsWith('#') ? '#9ccc65' : C.yellow, height: '44px', whiteSpace: 'nowrap', opacity: 0 }, cm, M.esc(s)));
  const os = box(110, 760, 1480, 150, 'card', { padding: '26px 30px', display: 'flex', alignItems: 'center', gap: '40px' });
  el('div', null, { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, os, '운영체제');
  ['Windows ?', 'Linux ?', 'macOS ?'].forEach(s => el('div', 'chip', { position: 'relative', fontSize: '32px' }, os, s));
  el('div', null, { fontSize: '26px', fontWeight: '800', color: '#666' }, os, '공식 표기 없음 (FlashAttention 추가 설치만<br>"Linux + CUDA" 안내)');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(g.b, t, c[1] - .1, -400); g.spin(t); slideIn(cf.b, t, c[2] - .1);
    dropIn(cm, t, c[3] - .1, -400); lines.forEach((e, i) => e.style.opacity = t > c[3] + .3 + i * .35 ? 1 : 0);
    dropIn(os, t, c[4] - .1, 400);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'look' }, { at: c[2] + 1.0, a: 'nod' }, { at: c[3] + 1.2, a: 'point', dir: 'left' }, { at: c[4] + .8, a: 'oops' }]);
  };
};
SCENES.disk = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['저장', '공간은'], ['*크지 않은* 편']], [['원래', '파일', '변환기'], ['*7.39GiB*']], [['W4A8', '가벼운', '버전'], ['*2.13GiB*']], [['VAE', '포함', '전체', '크기'], ['*공개된 값 없음*']]]);
  const B = bars(110, 340, 1480, '모델 파일 크기 (변환기 transformer 부분만)', [['BF16 원래 파일', SPEC.disk.bf16, '모델 카드'], ['W4A8 ConvRot', SPEC.disk.w4a8, '2.28GB · W4A8 카드']], { max: 9, rh: 100, lw: 320, colors: [C.orange, C.green] });
  const rest = box(110, 640, 1480, 260, 'card', { padding: '30px', background: '#FFF8E1' });
  el('div', null, { fontSize: '34px', fontWeight: '900' }, rest, '+ 그림을 풀어내는 부분(VAE) · 설정 파일');
  const q = el('div', null, { fontSize: '60px', fontWeight: '900', color: C.red, marginTop: '20px' }, rest, '전체 크기: 공개된 값 없음');
  el('div', null, { fontSize: '26px', fontWeight: '800', color: '#666', marginTop: '10px' }, rest, '처음 실행할 때 모델을 자동으로 내려받음 (모델 카드)');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(B.b, t, c[1] - .1, -400); B.render(t, [c[1] + .3, c[2] + .3]);
    dropIn(rest, t, c[3] - .1, 400); q.style.opacity = fadeIn(t, c[3] + .6);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.2, a: 'look' }, { at: c[2] + 1.0, a: 'happy' }, { at: c[3] + .9, a: 'oops' }]);
  };
};
SCENES.speed = S => {
  const c = [0, 1, 2, 3, 4, 5].map(S.cue);
  const caps = capsOf(S, [[['속도는', '*공식', '측정표*']], [['H100', '·', '×1'], ['*0.327초*']], [['×2', '*2.86초*'], ['×4 *7.96초*']], [['최적화', '켜면'], ['×4 *4.04초*']], [['2048', '→', '8192'], ['H100 1장 *19.56초*']], [['집', '그래픽카드', '속도'], ['*공개된 측정값 없음*']]]);
  const T = SPEC.time;
  const B = bars(110, 340, 1480, '걸린 시간 (H100 80GB · 1024×1024 입력 · 세 번 중간값 · PNG 저장 제외)', [['×1 → 1024² 기본', T[0][2], ''], ['×2 → 2048² 기본', T[1][2], ''], ['×4 → 4096² 기본', T[2][2], ''], ['×4 → 4096² 컴파일', T[2][3], 'FlashAttention-3']], { max: 9, rh: 80, lw: 360, unit: '초', dg: 2, colors: [C.green, C.yellow, C.orange, C.blue] });
  const big = rowCard(110, 760, 1480, 80, '2048² → 8192²', `H100 1장 ${SPEC.big.one}초 · 2장 ${SPEC.big.two}초`, { fs: 34, nw: 260 });
  const home = rowCard(110, 850, 1480, 70, '집 그래픽카드', '공개된 측정값 없음', { fs: 34, nw: 260, bg: '#FDE2DC' });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(B.b, t, c[0] + .2, -400); B.render(t, [c[1] + .3, c[2] + .3, c[2] + 1.6, c[3] + .3]);
    slideIn(big.b, t, c[4] - .1); slideIn(home.b, t, c[5] - .1);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'look' }, { at: c[2] + 2.0, a: 'nod' }, { at: c[3] + 1.0, a: 'happy' }, { at: c[4] + 1.0, a: 'look' }, { at: c[5] + .8, a: 'oops' }]);
  };
};
SCENES.light = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['메모리가', '작으면'], ['*가벼운 버전*']], [['GGUF', 'Q8_0', '·', 'INT8'], ['*W4A8* ConvRot']], [['숫자를', '줄여', '담아'], ['*메모리·파일* 줄임']], [['W4A8', '×4'], ['*8.13 → 10.52초*']], [['*ComfyUI*', '노드로도'], ['설치 가능']]]);
  const cards = [['GGUF Q8_0', '8비트', '×4 5.92GiB'], ['INT8 ConvRot', '8비트', 'ComfyUI 0.1.1+'], ['W4A8 ConvRot', '4비트 가중치', '×4 5.96GiB · 2.13GiB']].map((r, i) => {
    const b = box(110 + i * 500, 340, 470, 230, 'card', { padding: '26px', background: [C.mint, C.yellow, C.peach][i] });
    el('div', 'mono', { fontSize: '34px', fontWeight: '900', whiteSpace: 'nowrap' }, b, r[0]); el('div', null, { fontSize: '30px', fontWeight: '800', marginTop: '14px' }, b, r[1]); el('div', null, { fontSize: '28px', fontWeight: '800', color: '#444', marginTop: '10px' }, b, r[2]); return b; });
  const sq = box(110, 600, 700, 160, 'card', { padding: '24px 30px' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, sq, '숫자 하나를 담는 칸');
  const cells = [16, 8, 4].map((n, i) => el('div', null, { position: 'absolute', left: '30px', top: (70 + i * 0) + 'px', height: '60px', width: (n * 36) + 'px', background: [C.orange, C.yellow, C.green][i], border: '4px solid #141414', borderRadius: '10px', fontSize: '28px', fontWeight: '900', lineHeight: '52px', paddingLeft: '12px', opacity: 0 }, sq, n + '비트'));
  const B = bars(850, 600, 740, '×4 시간 (H100 · 기본 실행)', [['BF16', 8.13, ''], ['W4A8', 10.52, '']], { max: 12, rh: 70, lw: 120, unit: '초', colors: [C.orange, C.green], fs: 28 });
  const cf = rowCard(110, 800, 700, 110, 'ComfyUI', 'Manager → Kandinsky ImageSR 2.0', { fs: 26, nw: 130 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); cards.forEach((b, i) => dropIn(b, t, c[1] - .1 + i * .5, -400));
    dropIn(sq, t, c[2] - .1, 400); cells.forEach((e, i) => e.style.opacity = t > c[2] + .4 + i * 1.0 ? 1 : 0);
    dropIn(B.b, t, c[3] - .1, 400); B.render(t, [c[3] + .4, c[3] + 1.2]); slideIn(cf.b, t, c[4] - .1);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.4, a: 'look' }, { at: c[2] + 1.6, a: 'nod' }, { at: c[3] + 1.6, a: 'oops' }, { at: c[4] + .8, a: 'point', dir: 'left' }]);
  };
};
SCENES.license = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['*라이선스*도', '확인']], [['변환기·실행', '코드'], ['*MIT*']], [['함께', '든', 'VAE'], ['*Apache-2.0*']], [['둘', '다'], ['*상업적 사용 허용* 공개 라이선스']]]);
  const a = box(110, 340, 720, 300, 'card', { padding: '30px', background: C.mint });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#555' }, a, '모델 본체(변환기) · 실행 코드'); el('div', null, { fontSize: '96px', fontWeight: '900' }, a, 'MIT');
  el('div', null, { fontSize: '24px', fontWeight: '800', color: '#555' }, a, '모델 카드 · GitHub README License');
  const b = box(870, 340, 720, 300, 'card', { padding: '30px', background: C.lilac });
  el('div', null, { fontSize: '30px', fontWeight: '800', color: '#555' }, b, '함께 든 VAE (그림 풀어내는 부분)'); el('div', null, { fontSize: '80px', fontWeight: '900' }, b, 'Apache-2.0');
  el('div', null, { fontSize: '24px', fontWeight: '800', color: '#555' }, b, 'black-forest-labs/FLUX.1-schnell 에서 가져옴');
  const chk = checkList(110, 670, 1480, ['상업적 사용 허용 (두 라이선스 공통)', '저작권·라이선스 표시는 남겨야 함 · 실제 사업 판단은 원문 확인'], { rh: 90, fs: 32 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(a, t, c[1] - .1, -400); dropIn(b, t, c[2] - .1, -400); dropIn(chk.cd, t, c[3] - .1, 400); chk.render(t, [c[3] + .2, c[3] + 1.4], ['✓', '!']);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'happy' }, { at: c[2] + 1.0, a: 'look' }, { at: c[3] + 1.0, a: 'nod' }]);
  };
};
SCENES.try = S => {
  const c = [0, 1, 2, 3, 4].map(S.cue);
  const caps = capsOf(S, [[['*설치', '없이*'], ['써 보는 곳']], [['공식', 'Hugging', 'Face'], ['*Space 데모*']], [['사진', '올리기', '→'], ['*배율·창의성* 고르기']], [['공용', 'GPU라'], ['*대기·한도* 있을 수 있음']], [['개인', '사진은'], ['*한 번 더* 생각']]]);
  const br = box(110, 340, 1000, 570, 'card', { padding: '0', overflow: 'hidden' });
  el('div', 'mono', { background: '#dfe6ee', fontSize: '24px', fontWeight: '800', padding: '14px 24px', whiteSpace: 'nowrap' }, br, 'huggingface.co/spaces/kandinskylab/Kandinsky-ImageSR-2.0-Demo');
  const up = el('div', null, { position: 'absolute', left: '30px', top: '80px', width: '440px', height: '300px', border: '5px dashed #bbb', borderRadius: '16px', overflow: 'hidden' }, br);
  const ph = photo(up, 440, 300); ph.p.style.opacity = 0;
  const upl = el('div', null, { position: 'absolute', left: '30px', top: '200px', width: '440px', textAlign: 'center', fontSize: '30px', fontWeight: '800', color: '#888' }, br, '사진 올리기');
  const opts = ['×1', '×2', '×4'].map((s, i) => el('div', 'chip', { position: 'absolute', left: (520 + i * 140) + 'px', top: '100px', fontSize: '36px' }, br, s));
  const cr = el('div', null, { position: 'absolute', left: '520px', top: '200px', fontSize: '30px', fontWeight: '900' }, br, '창의성');
  const slT = el('div', null, { position: 'absolute', left: '520px', top: '260px', width: '420px', height: '14px', background: '#ddd', borderRadius: '7px' }, br);
  const knob = el('div', null, { position: 'absolute', top: '-13px', left: '0', width: '40px', height: '40px', borderRadius: '50%', background: C.orange, border: '4px solid #141414' }, slT);
  const run = el('div', 'chip', { position: 'absolute', left: '520px', top: '320px', fontSize: '34px', background: C.ink, color: '#fff' }, br, '실행');
  const q = el('div', null, { position: 'absolute', left: '30px', top: '420px', right: '30px', fontSize: '30px', fontWeight: '900', color: C.red }, br, '공용 GPU (ZeroGPU 표시) · 대기·사용 한도가 있을 수 있음');
  const priv = el('div', null, { position: 'absolute', left: '30px', top: '480px', right: '30px', fontSize: '30px', fontWeight: '900' }, br, '개인 사진·얼굴 사진은 올리기 전에 한 번 더');
  const side = box(1150, 340, 440, 570, 'card', { padding: '28px', background: '#FFF8E1' });
  el('div', null, { fontSize: '30px', fontWeight: '900' }, side, '다른 길 (설치 필요)');
  ['GitHub 노트북 예제', 'ComfyUI 노드', 'pip 설치 + 파이썬'].forEach(s => el('div', null, { fontSize: '28px', fontWeight: '800', marginTop: '24px' }, side, '· ' + s));
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(br, t, c[1] - .1, -400);
    const ka = t > c[2] + .3; ph.p.style.opacity = ka ? 1 : 0; upl.style.opacity = ka ? 0 : 1;
    opts.forEach((e, i) => { const on = t > c[2] + 1.0 && i === 2; e.style.background = on ? C.yellow : '#fff'; });
    knob.style.left = lerp(0, 190, eOut(P(t, c[2] + 1.6, c[2] + 2.6))) + 'px'; ph.blur(t > c[2] + 3.0 ? 0 : 6);
    run.style.background = t > c[2] + 2.8 && t < c[2] + 3.2 ? C.orange : C.ink;
    q.style.opacity = fadeIn(t, c[3] - .1); priv.style.opacity = fadeIn(t, c[4] - .1); dropIn(side, t, c[0] + .3, 400);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'point', dir: 'left' }, { at: c[2] + 3.0, a: 'happy' }, { at: c[3] + 1.0, a: 'oops' }, { at: c[4] + .8, a: 'nod' }]);
  };
};
SCENES.check = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['내', '사양', '*확인법*']], [['작업', '관리자', '→', '성능'], ['*전용 GPU 메모리*']], [['NVIDIA라면'], ['cmd에 *nvidia-smi*']], [['비교:', '×4', '*9.35~11.22GiB*'], ['가벼운 버전 *약 6GiB*']]]);
  const tm = taskMgr(110, 340, 860, 420, 40);
  const k = box(110, 790, 860, 120, 'card', { padding: '26px 30px' }); el('div', 'mono', { fontSize: '40px', fontWeight: '900', whiteSpace: 'nowrap' }, k, 'Ctrl + Shift + Esc');
  const tr = box(1010, 340, 580, 300, 'card dark', { padding: '26px 30px' });
  el('div', 'mono', { fontSize: '30px', color: '#9ccc65', fontWeight: '800' }, tr, 'C:\\> nvidia-smi');
  const smi = el('div', 'mono', { fontSize: '30px', color: C.yellow, fontWeight: '800', marginTop: '30px', whiteSpace: 'nowrap' }, tr, '');
  const cmp = box(1010, 670, 580, 240, 'card', { padding: '24px 30px', background: C.mint });
  el('div', null, { fontSize: '28px', fontWeight: '900', lineHeight: '1.6' }, cmp, `×4 측정 최고 ${SPEC.vram[1][1]}~${SPEC.vram[0][1]}GiB<br>가벼운 버전 약 ${SPEC.vram[3][1]}~${SPEC.vram[2][1]}GiB<br><span style="font-size:22px;color:#555">H100에서 잰 값 · 공식 최소 표기 없음</span>`);
  const nb = NB();
  return t => {
    caps.forEach(q => q.render(t)); dropIn(tm.tm, t, c[1] - .1, -400); dropIn(k, t, c[1] + .3, 400);
    tm.g.style.clipPath = `inset(0 ${100 - 100 * eOut(P(t, c[1] + .6, c[1] + 2.6))}% 0 0)`;
    dropIn(tr, t, c[2] - .1, -400); smi.textContent = t > c[2] + .8 ? '…MiB / ?????MiB  ← 뒤 숫자' : '';
    dropIn(cmp, t, c[3] - .1, 400);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.2, a: 'point', dir: 'left' }, { at: c[2] + 1.0, a: 'look' }, { at: c[3] + 1.0, a: 'nod' }]);
  };
};
SCENES.fit = S => {
  const c = [0, 1, 2].map(S.cue);
  const caps = capsOf(S, [[['맞는', '사람:'], ['*NVIDIA* + 메모리 여유']], [['메모리가', '작으면'], ['*가벼운 버전* · Space 먼저']], [['아닌', '경우:'], ['*원본 그대로*여야 하는 사진']]]);
  const ok = box(110, 340, 720, 300, 'card', { padding: '30px', background: C.mint });
  el('div', null, { fontSize: '40px', fontWeight: '900' }, ok, '✓ 맞는 사람'); el('div', null, { fontSize: '30px', fontWeight: '800', marginTop: '16px', lineHeight: '1.5' }, ok, 'NVIDIA 그래픽카드<br>메모리 여유 (측정 9~11GiB대)');
  const mid = box(870, 340, 720, 300, 'card', { padding: '30px', background: C.yellow });
  el('div', null, { fontSize: '40px', fontWeight: '900' }, mid, '△ 메모리가 작으면'); el('div', null, { fontSize: '30px', fontWeight: '800', marginTop: '16px', lineHeight: '1.5' }, mid, '가벼운 버전 (약 6GiB 측정)<br>먼저 Space 데모');
  const no = box(110, 670, 1480, 240, 'card', { padding: '30px', background: '#FDE2DC' });
  el('div', null, { fontSize: '40px', fontWeight: '900' }, no, '✗ 아닌 경우'); el('div', null, { fontSize: '30px', fontWeight: '800', marginTop: '16px', lineHeight: '1.5' }, no, '원본과 똑같아야 하는 기록용 사진 (증명·자료 사진 등)<br>AI가 원래 없던 부분을 그려 넣을 수 있음');
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(ok, t, c[0] - .1, -400); dropIn(mid, t, c[1] - .1, -400); dropIn(no, t, c[2] - .1, 400);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[0] + 1.2, a: 'happy' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'oops' }]);
  };
};
SCENES.summary = S => {
  const c = [0, 1, 2, 3].map(S.cue);
  const caps = capsOf(S, [[['오늘', '내용', '*정리*']], [['사진', '×1·×2·×4'], ['*창의성 0~8*']], [['최소', '표기', '없음'], ['×4 *9.35GiB* · 가벼운 *약 6GiB*']], [['*MIT*', '·'], ['설치 없이 *Space 데모*']]]);
  const L = checkList(110, 340, 1480, ['사진 ×1 선명하게 · ×2 · ×4 키우기 · 창의성 0~8', `최소 VRAM 표기 없음 · ×4 측정 ${SPEC.vram[1][1]}GiB · 가벼운 버전 약 ${SPEC.vram[3][1]}GiB`, 'MIT (VAE는 Apache-2.0) · 설치 없이 Hugging Face Space 데모'], { rh: 150, fs: 34 });
  const nb = NB();
  return t => {
    caps.forEach(k => k.render(t)); dropIn(L.cd, t, c[0] + .2, 400); L.render(t, [c[1], c[2], c[3]], ['✓', '!', '✓']);
    nb.render(t, [{ at: c[0] + .4, a: 'enter' }, { at: c[1] + 1.0, a: 'nod' }, { at: c[2] + 1.0, a: 'look' }, { at: c[3] + 1.0, a: 'happy' }]);
  };
};
SCENES.end = S => ending(S, { name: 'Kandinsky-ImageSR-2.0 · 사양 체크', lines: [['다음에 또 멋진'], ['*오픈소스*', '소개하겠습니다!']], disclaimer: DISCLAIMER });

// ======================= 숏폼 (세로 1080×1920 / 가로 1920×1080) =======================
const NBX = S => S.V ? M.buddy(770, 168, .62) : M.buddy(1636, 548, .62);
const LY = S => S.V ? { x: 70, w: 940, y: 520 } : { x: 110, w: 1480, y: 340 };
SCENES.s_hook = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['흐린', '사진'], ['*4배* AI,'], ['내 PC로?']], { size: S.V ? 80 : 70 });
  const W = S.V ? L.w : 900, H = S.V ? 600 : 520;
  const pc = photoCard(L.x, S.V ? 760 : 360, W, H, '흐림 → 선명 (직접 그린 예시 그림)');
  const q = el('div', null, { position: 'absolute', left: (S.V ? 800 : 1150) + 'px', top: (S.V ? 1420 : 420) + 'px', fontSize: '200px', fontWeight: '900', color: C.orange, textShadow: '6px 6px 0 #141414' }, null, '?');
  const nb = NBX(S);
  return t => {
    cap.render(t); dropIn(pc.b, t, c0 + .2, 400); pc.ph.blur(lerp(14, 0, eOut(P(t, c0 + 1.0, c0 + 3.0))));
    const a = popIn(t, c0 + 3.2, .5); tf(q, 0, 0, a, (1 - a) * 30, a > 0 ? 1 : 0);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.6, a: 'happy' }, { at: c0 + 3.3, a: 'point', dir: 'left' }]);
  };
};
SCENES.s_what = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['×1', '·', '×2', '·', '×4'], ['창의성 *0~8*']]), caption(c1 - .1, null, [['*1024픽셀*', '조각으로'], ['나눠 그려 붙임']])];
  const W = S.V ? L.w : 1000;
  const sizes = [['×1', .3], ['×2', .45], ['×4', .62]]; let xx = L.x;
  const sq = sizes.map((s, i) => { const w = W * s[1] * (S.V ? .66 : .55); const b = box(xx, L.y + (S.V ? 380 : 300) - w * (S.V ? .7 : .5), w, w * (S.V ? .7 : .5), 'card', { padding: '12px', background: [C.peach, C.yellow, C.mint][i] }); xx += w + 20; el('div', null, { fontSize: '48px', fontWeight: '900' }, b, s[0]); return b; });
  const H = S.V ? 520 : 360, TW = S.V ? W : 640, TX = S.V ? L.x : L.x + 820, TY = S.V ? L.y + 450 : L.y;
  const fr = box(TX, TY, TW, H, 'card', { padding: '0', overflow: 'hidden' });
  const bp = photo(fr, TW - 8, H - 8); bp.blur(12);
  const tiles = []; for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { const tw = (TW - 8) / 3, th = (H - 8) / 3; const cl = el('div', null, { position: 'absolute', left: (q * tw) + 'px', top: (r * th) + 'px', width: tw + 'px', height: th + 'px', overflow: 'hidden', opacity: 0, outline: '3px dashed ' + C.orange }, fr); const p = photo(cl, TW - 8, H - 8); p.p.style.left = (-q * tw) + 'px'; p.p.style.top = (-r * th) + 'px'; tiles.push(cl); }
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t)); sq.forEach((b, i) => popE(b, t, c0 + .2 + i * .6));
    dropIn(fr, t, c1 - .1, 400); tiles.forEach((cl, i) => cl.style.opacity = t > c1 + .4 + i * .3 ? 1 : 0);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 1.8, a: 'look' }, { at: c1 + 1.4, a: 'happy' }]);
  };
};
SCENES.s_spec = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['최소', '표기', '없음'], ['×4 측정 *9.35GiB*']]), caption(c1 - .1, null, [['가벼운', '버전'], ['*약 5.9GiB*']])];
  const W = S.V ? L.w : 1300;
  const B = bars(L.x, L.y, W, '×4 측정 최고 VRAM (H100 80GB)', SPEC.vram.map(r => [r[0], r[1], '']), { max: 12.5, rh: S.V ? 110 : 84, lw: S.V ? 290 : 300, fs: S.V ? 32 : 30 });
  const st = stamp('최소 표기 없음', S.V ? 520 : 1150, S.V ? 1220 : 880, 52, -8);
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t)); dropIn(B.b, t, c0 - .05, -400); B.render(t, [c0 + .3, c0 + 1.1, c1 + .3, c1 + .9]); st.render(t, c0 + 2.2);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.2, a: 'oops' }, { at: c1 + 1.2, a: 'happy' }]);
  };
};
SCENES.s_speed = S => {
  const c0 = S.cue(0), c1 = S.cue(1), L = LY(S);
  const caps = [caption(c0 - .1, c1 - .25, [['H100', '×4'], ['*7.96초* · 최적화 *4.04초*']]), caption(c1 - .1, null, [['*MIT*', '·', '설치', '없이'], ['*Space 데모*']])];
  const W = S.V ? L.w : 1000;
  const B = bars(L.x, L.y, W, '×4 걸린 시간 (H100 · 1024 입력)', [['기본', SPEC.time[2][2], ''], ['컴파일', SPEC.time[2][3], '']], { max: 9, rh: S.V ? 110 : 90, lw: 160, unit: '초', colors: [C.orange, C.blue], fs: S.V ? 32 : 30 });
  const lic = box(L.x, S.V ? 900 : 640, W, S.V ? 300 : 260, 'card', { padding: '28px', background: C.mint });
  el('div', null, { fontSize: '60px', fontWeight: '900' }, lic, 'MIT 라이선스');
  el('div', 'mono', { fontSize: S.V ? '26px' : '28px', fontWeight: '800', marginTop: '20px' }, lic, 'Hugging Face Space:<br>kandinskylab/Kandinsky-ImageSR-2.0-Demo');
  const home = chip('집 그래픽카드 속도: 공개된 측정값 없음', L.x, S.V ? 1240 : 920, { fontSize: '32px', background: '#FDE2DC' });
  const nb = NBX(S);
  return t => {
    caps.forEach(c => c.render(t)); dropIn(B.b, t, c0 - .05, -400); B.render(t, [c0 + .3, c0 + 1.5]); dropIn(lic, t, c1 - .1, 400); popE(home, t, c0 + 2.6);
    nb.render(t, [{ at: c0 + .3, a: 'enter' }, { at: c0 + 2.0, a: 'look' }, { at: c1 + 1.0, a: 'happy' }]);
  };
};
SCENES.s_end = S => {
  const c0 = S.cue(0), L = LY(S);
  const cap = caption(c0 - .1, null, [['내', '사양은'], ['*작업 관리자*']]);
  const W = S.V ? L.w : 1000;
  const tm = taskMgr(L.x, L.y, W, S.V ? 560 : 460, S.V ? 44 : 40);
  const cmp = el('div', null, { position: 'absolute', left: L.x + 'px', top: (L.y + (S.V ? 600 : 480)) + 'px', width: W + 'px', fontSize: '32px', fontWeight: '900', lineHeight: '1.5' }, null, `비교: ×4 측정 ${SPEC.vram[1][1]}~${SPEC.vram[0][1]}GiB<br>가벼운 버전 약 ${SPEC.vram[3][1]}GiB (H100 측정)`);
  const nb = NBX(S);
  return t => { cap.render(t); dropIn(tm.tm, t, c0, 300); tm.g.style.clipPath = `inset(0 ${100 - 100 * eOut(P(t, c0 + .5, c0 + 2.0))}% 0 0)`; cmp.style.opacity = fadeIn(t, c0 + .9); nb.render(t, [{ at: c0 + .2, a: 'enter' }, { at: c0 + .8, a: 'point', dir: 'left' }, { at: c0 + 2.6, a: 'happy' }]); };
};
