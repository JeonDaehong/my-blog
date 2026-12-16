// 경력기술서 구성도 공용 그리기 도구. 각 arch-*.html이 불러 쓴다.
// PNG 생성: Edge headless --force-device-scale-factor=2 --screenshot (창 크기 = svg 크기)
const NS = 'http://www.w3.org/2000/svg';
const S = document.getElementById('s');
const C = { accent: '#2f7a5b', tint: '#eaf3ee', bg: '#f6f8f7', gray: '#9aa0a6', ink: '#1f2328', sub: '#6b7280', line: '#555' };

(function defs() {
  const d = document.createElementNS(NS, 'defs');
  d.innerHTML =
    '<marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#555"/></marker>' +
    '<marker id="g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#2f7a5b"/></marker>' +
    '<marker id="as" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M10,0 L0,5 L10,10 z" fill="#555"/></marker>';
  S.appendChild(d);
})();

function el(t, a, txt) { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; S.appendChild(e); return e; }
function text(x, y, t, o = {}) { const e = el('text', { x, y, 'text-anchor': o.anchor || 'middle', 'dominant-baseline': 'middle', 'font-size': o.size || 28, 'font-weight': o.w || 400, fill: o.fill || C.ink }, t); if (o.maxw) e.setAttribute('data-maxw', o.maxw); return e; }
// 상자 폭을 넘는 글자는 폰트 로드 후 크기를 줄여 맞춘다 (잘림 방지)
function fitAll() { document.querySelectorAll('text[data-maxw]').forEach(e => { const m = +e.getAttribute('data-maxw'); let fs = +e.getAttribute('font-size'); while (e.getComputedTextLength() > m && fs > 12) { fs -= 1; e.setAttribute('font-size', fs); } }); }
window.addEventListener('load', () => document.fonts.ready.then(fitAll));
function box(x, y, w, h, o = {}) { el('rect', { x, y, width: w, height: h, rx: o.rx ?? 14, fill: o.fill || C.tint, stroke: o.stroke || C.accent, 'stroke-width': o.sw || 4, 'stroke-dasharray': o.dash || '' }); }
// 제목 + 부제가 있는 상자
function node(x, y, w, h, t1, t2, o = {}) {
  box(x, y, w, h, o);
  const cx = x + w / 2, cy = y + h / 2;
  const maxw = w - 28;
  if (t2) { text(cx, cy - 17, t1, { size: o.size || 32, w: 700, maxw }); text(cx, cy + 22, t2, { size: o.sub || 24, fill: o.subFill || '#374151', maxw }); }
  else text(cx, cy + 2, t1, { size: o.size || 32, w: 700, maxw });
}
// 흰 바탕 회색 상자 (외부 시스템)
function ext(x, y, w, h, t1, t2) { node(x, y, w, h, t1, t2, { fill: '#fff', stroke: C.sub, sw: 3, rx: 10, size: 27, sub: 22, subFill: C.sub }); }
// 점선 영역
function region(x, y, w, h, title, green) {
  box(x, y, w, h, { fill: green ? C.bg : '#fbfbfc', stroke: green ? C.accent : C.gray, dash: '18 12', sw: 3, rx: 18 });
  text(x + 26, y + 40, title, { size: 30, w: 700, fill: green ? C.accent : C.sub, anchor: 'start' });
}
function cyl(cx, cy, w, h, fill, stroke, t1, t2) {
  const rx = w / 2, ry = 16, top = cy - h / 2, bot = cy + h / 2;
  el('path', { d: `M${cx - rx},${top} L${cx - rx},${bot} A${rx},${ry} 0 0 0 ${cx + rx},${bot} L${cx + rx},${top}`, fill, stroke, 'stroke-width': 4 });
  el('ellipse', { cx, cy: top, rx, ry, fill, stroke, 'stroke-width': 4 });
  if (t2) { text(cx, cy - 2, t1, { size: 28, w: 700, maxw: w - 24 }); text(cx, cy + 34, t2, { size: 22, fill: '#374151', maxw: w - 24 }); }
  else text(cx, cy + 8, t1, { size: 28, w: 700, maxw: w - 24 });
}
const CY = { orig: ['#eceef2', '#6b7280'], backup: ['#faf1c8', '#c9a400'], meta: ['#f6e3d3', '#b5651d'], db: ['#e8eef8', '#4b6cb7'] };
// o: {c: 'g'(초록) | undefined, dash, both(양방향), noarrow, sw}
function line(pts, o = {}) {
  const green = o.c === 'g';
  el('polyline', {
    points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: green ? C.accent : C.line,
    'stroke-width': o.sw || (o.dash ? 3 : 4), 'stroke-dasharray': o.dash ? '12 9' : '',
    'marker-end': o.noarrow ? '' : (green ? 'url(#g)' : 'url(#a)'),
    'marker-start': o.both ? 'url(#as)' : ''
  });
}
// 선 위 라벨 (흰 바탕)
function label(x, y, t, o = {}) {
  const w = (o.w || t.length * 15 + 24);
  el('rect', { x: x - w / 2, y: y - 18, width: w, height: 36, fill: o.bg || '#fff' });
  text(x, y, t, { size: o.size || 22, fill: o.fill || C.accent });
}

// ── 로고 ──────────────────────────────────────────────
const LOGO = n => 'logos/' + n;
function img(name, x, y, w, h) { el('image', { href: LOGO(name), x, y, width: w, height: h, preserveAspectRatio: 'xMidYMid meet' }); }
// 왼쪽에 로고, 오른쪽에 글자가 있는 상자
function lnode(x, y, w, h, logo, t1, t2, o = {}) {
  box(x, y, w, h, o);
  const s = o.icon || Math.min(h - 34, 64), lx = x + 18;
  if (logo) img(logo, lx, y + (h - s) / 2, s, s);
  const tx = logo ? lx + s + 14 : x + w / 2, anchor = logo ? 'start' : 'middle', cy = y + h / 2;
  const maxw = logo ? x + w - tx - 14 : w - 28;
  if (t2) { text(tx, cy - 15, t1, { size: o.size || 27, w: 700, anchor, maxw }); text(tx, cy + 19, t2, { size: o.sub || 21, fill: o.subFill || C.sub, anchor, maxw }); }
  else text(tx, cy + 2, t1, { size: o.size || 27, w: 700, anchor, maxw });
}
function lext(x, y, w, h, logo, t1, t2, o = {}) { lnode(x, y, w, h, logo, t1, t2, Object.assign({ fill: '#fff', stroke: C.sub, sw: 3, rx: 10 }, o)); }
// 로고 타일 + 아래 이름
function tile(x, y, s, logo, name) { img(logo, x, y, s, s); text(x + s / 2, y + s + 30, name, { size: 28 }); }
// 제목 앞에 로고가 붙은 점선 영역. lw/lh는 로고 크기
function regionL(x, y, w, h, title, green, logo, lw, lh) {
  box(x, y, w, h, { fill: green ? C.bg : '#fbfbfc', stroke: green ? C.accent : C.gray, dash: '18 12', sw: 3, rx: 18 });
  img(logo, x + 24, y + 40 - lh / 2, lw, lh);
  text(x + 24 + lw + 12, y + 40, title, { size: 30, w: 700, fill: green ? C.accent : C.sub, anchor: 'start' });
}
// 원통 오른쪽 위에 붙는 작은 로고
function badge(logo, cx, cy, s = 52) { el('circle', { cx, cy, r: s / 2 + 6, fill: '#fff', stroke: '#d1d5db', 'stroke-width': 2 }); img(logo, cx - s / 2, cy - s / 2, s, s); }

// ── 패널형 (2026-12 개편): 단계별 패널 + 큰 로고 + 짧은 이름 ─────────────
(function defs2() {
  const d = document.createElementNS(NS, 'defs');
  d.innerHTML =
    '<marker id="G" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#2f7a5b"/></marker>' +
    '<marker id="K" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#6b7280"/></marker>' +
    '<marker id="Ks" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto"><path d="M10,0 L0,5 L10,10 z" fill="#6b7280"/></marker>';
  S.appendChild(d);
})();
// 패널: 위쪽 가운데 제목. o.green(초록 테두리), o.dash
function panel(x, y, w, h, title, o = {}) {
  el('rect', { x, y, width: w, height: h, rx: 24, fill: o.fill || (o.green ? '#f3f8f5' : '#f7f8fa'), stroke: o.green ? C.accent : '#cbd2d9', 'stroke-width': o.green ? 4 : 3, 'stroke-dasharray': o.dash ? '16 10' : '' });
  if (title) text(x + w / 2, y + 48, title, { size: o.size || 36, w: 800, fill: o.green ? C.accent : '#374151', maxw: w - 30 });
}
// 큰 로고 + 아래 이름(+보조). cx 가운데, y 로고 위쪽
function item(cx, y, logo, name, sub, o = {}) {
  const s = o.s || 96;
  if (logo) img(logo, cx - (o.lw || s) / 2, y, o.lw || s, s);
  const ny = y + s + 36;
  if (name) text(cx, ny, name, { size: o.size || 32, w: 700, maxw: o.maxw || 300 });
  if (sub) text(cx, ny + 38, sub, { size: o.sub || 26, fill: C.sub, maxw: o.maxw || 300 });
}
// 글자 상자 (흰 바탕). o.green 초록 강조
function chip(x, y, w, h, t1, t2, o = {}) {
  el('rect', { x, y, width: w, height: h, rx: 16, fill: o.fill || (o.green ? C.tint : '#fff'), stroke: o.green ? C.accent : '#9ca3af', 'stroke-width': 3 });
  const cx = x + w / 2, cy = y + h / 2;
  if (t2) { text(cx, cy - 19, t1, { size: o.size || 32, w: 700, maxw: w - 24 }); text(cx, cy + 22, t2, { size: o.sub || 26, fill: '#4b5563', maxw: w - 24 }); }
  else text(cx, cy + 1, t1, { size: o.size || 32, w: 700, maxw: w - 24 });
}
// 굵은 화살표. o.g 초록, o.dash 점선, o.both 양방향
function arrow(pts, o = {}) {
  el('polyline', { points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: o.g ? C.accent : '#6b7280', 'stroke-width': o.sw || 7, 'stroke-dasharray': o.dash ? '16 11' : '', 'stroke-linejoin': 'round',
    'marker-end': o.noarrow ? '' : (o.g ? 'url(#G)' : 'url(#K)'), 'marker-start': o.both ? 'url(#Ks)' : '' });
}
// 화살표 위 글자 (흰 바탕)
function tag(x, y, t, o = {}) {
  const w = o.w || t.length * 17 + 30;
  el('rect', { x: x - w / 2, y: y - 22, width: w, height: 44, rx: 8, fill: o.bg || '#fff' });
  text(x, y + 1, t, { size: o.size || 27, w: 600, fill: o.fill || C.accent });
}
// 큰 글자 원통 (패널형용)
function drum(cx, cy, w, h, fill, stroke, t1, t2) {
  const rx = w / 2, ry = 18, top = cy - h / 2, bot = cy + h / 2;
  el('path', { d: `M${cx - rx},${top} L${cx - rx},${bot} A${rx},${ry} 0 0 0 ${cx + rx},${bot} L${cx + rx},${top}`, fill, stroke, 'stroke-width': 4 });
  el('ellipse', { cx, cy: top, rx, ry, fill, stroke, 'stroke-width': 4 });
  if (t2) { text(cx, cy + 2, t1, { size: 32, w: 800, maxw: w - 20 }); text(cx, cy + 40, t2, { size: 26, fill: '#374151', maxw: w - 16 }); }
  else text(cx, cy + 14, t1, { size: 32, w: 800, maxw: w - 20 });
}
