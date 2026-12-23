/* Class video for physics/relativity/spacetime: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in ../../maths/linear-algebra/inner-products.js.
 * In every diagram x runs to the right and ct upwards in equal units, so light is at 45 degrees; the frame S' moves with
 * the speed beta c along x. Points of S' are carried into the picture by the inverse Lorentz transformation, inv().
 * Blue is the frame S, violet the frame S', yellow is light, green the hyperbolas (what both frames share), orange a
 * thing that is looked at, red what cannot be or comes too early. Ranges of go() are the places of the phrases in
 * work/physics/relativity/spacetime/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const gam = b => 1 / Math.sqrt(1 - b * b);
/** Coordinates [x', ct'] in S' of the event [x, ct], and back. */
const boost = (b, v) => { const g = gam(b); return [g * (v[0] - b * v[1]), g * (v[1] - b * v[0])]; };
const inv = (b, v) => boost(-b, v);
/** Value at u of a movement through the points [u, value], smooth between them. */
const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const G = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
const SB = C.b, SP = C.acc, WH = '#ffffff';
/** A plane with `k` pixels for one unit in both directions, whose origin is at the pixel (ox, oy). */
const field = (w, h, k, ox, oy) => plane(w, h, [-ox / k, (w - ox) / k], [-(h - oy) / k, oy / k]);
/** Grid and axes of S. */
const frameS = (p, step = 1, sx = '/x/', sy = '/ct/') => grid(p, step, C.grid, false) + line(p, p.xr[0], 0, p.xr[1], 0, SB, 2.2, 'opacity="0.75"') + line(p, 0, p.yr[0], 0, p.yr[1], SB, 2.2, 'opacity="0.75"') + mth(p.w - 14, p.Y(0) + 28, sx, SB, 25, 'end') + mth(p.X(0) - 14, 30, sy, SB, 25, 'end');
/** The point where the ray from the origin along d comes within m pixels of the frame. */
const rim = (p, d, m) => { const x0 = p.X(0), y0 = p.Y(0), t = Math.min(d[0] > 1e-9 ? (p.w - m - x0) / d[0] : 1e9, d[1] > 1e-9 ? (y0 - m) / d[1] : 1e9); return [x0 + t * d[0], y0 - t * d[1]]; };
const FAR = 40;
const tAxis = (p, b, c = SP, wd = 3.5, op = 1) => line(p, -FAR * b, -FAR, FAR * b, FAR, c, wd, `opacity="${n2(op)}"`);   // x' = 0
const xAxis = (p, b, c = SP, wd = 3.5, op = 1) => line(p, -FAR, -FAR * b, FAR, FAR * b, c, wd, `opacity="${n2(op)}"`);   // ct' = 0
const tName = (p, b, op = 1, right = false) => { const q = rim(p, [b, 1], 34); return G(op, mth(right ? q[0] + 28 : Math.max(q[0] - 28, p.X(0) + 14), q[1] + 12, '/ct/′', SP, 26)); };
const xName = (p, b, op = 1, m = 34) => { const q = rim(p, [1, b], m); return G(op, mth(q[0] + 6, q[1] + 40, '/x/′', SP, 26)); };
const gridP = (p, b, step = 1, n = 16, op = 0.4) => { let o = ''; for (let k = -n; k <= n; k += step) o += line(p, ...inv(b, [k, -FAR]), ...inv(b, [k, FAR]), SP, 1) + line(p, ...inv(b, [-FAR, k]), ...inv(b, [FAR, k]), SP, 1); return G(op, o); };
const light = (p, op = 1, wd = 3, both = true) => G(op, line(p, -FAR, -FAR, FAR, FAR, C.y, wd) + (both ? line(p, FAR, -FAR, -FAR, FAR, C.y, wd) : ''));
/** (ct)^2 - x^2 = a^2 (upper branch), or x^2 - (ct)^2 = a^2 (right branch) if side. */
const hyp = (p, a, c = C.g, wd = 3, extra = '', side = false) => { const f = Math.asinh(1.05 * Math.max(...p.xr.map(Math.abs), ...p.yr.map(Math.abs)) / a), q = []; for (let k = -44; k <= 44; k++) { const s = a * Math.sinh(f * k / 44), t = a * Math.cosh(f * k / 44); q.push(side ? [t, s] : [s, t]); } return path(p, q, c, wd, extra); };
const flash = (p, v, s, c = WH) => s <= 0 || s >= 1 ? '' : `<circle cx="${n2(p.X(v[0]))}" cy="${n2(p.Y(v[1]))}" r="${n2(8 + 34 * s)}" fill="none" stroke="${c}" stroke-width="3" opacity="${n2(1 - s)}"/>`;
const name = (p, v, s, dx, dy, c = WH, size = 25, a = 'middle') => mth(p.X(v[0]) + dx, p.Y(v[1]) + dy, s, c, size, a);
/** A formula inside the heading of a card, which is set in capitals otherwise. */
const mt = s => `<span style="text-transform:none">${m(s)}</span>`;
/** An arrow from a to b that stops `px` pixels before b. */
const dart = (p, a, b, c, w, px) => { const L = Math.hypot(p.X(b[0]) - p.X(a[0]), p.Y(b[1]) - p.Y(a[1])), t = L > px + 16 ? 1 - px / L : 0; return t ? arrow(p, ...a, lerp(a[0], b[0], t), lerp(a[1], b[1], t), c, w) : ''; };
/** 1 at the start of a step, soon 0: what the step before has left behind. */
const left = u => 1 - go(u, 0, 0.07);
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;

function drawTitle(root, step, u) {
  // the grid of a moving frame closes towards the light line and opens again
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), b = 0.66 * Math.sin(u * TAU * 1.25 + 0.3); let o = '';
  for (let k = -24; k <= 24; k++) o += line(p, ...inv(b, [k, -60]), ...inv(b, [k, 60]), k ? '#39406e' : SP, k ? 1.5 : 5) + line(p, ...inv(b, [-60, k]), ...inv(b, [60, k]), k ? '#39406e' : SP, k ? 1.5 : 5);
  put(root, '.fig', svg(1280, 720, o + light(p, 1, 4), null));
}

function drawWorld(root, step, u) {
  // the diagram above, and below it the track itself: the same x scale, at the moment of the dashed line
  const W = 560, k = 60, p = field(W, 420, k, 72, 390), y = 466, REST = 5; let o = frameS(p), tr = line(PX, 12, y, W - 12, y, '#4a5268', 2.5);
  for (let i = -1; i <= 8; i++) tr += line(PX, p.X(i), y - 6, p.X(i), y + 6, '#4a5268', 2);
  const T0 = step < 1 ? 6 * seg(u, 0.56, 0.9) : 6, T1 = step < 1 ? 0 : 6 * seg(u, 0.03, 0.22), T2 = step < 1 ? 0 : 6 * seg(u, 0.5, 0.68), now = step < 1 ? T0 : u < 0.4 ? T1 : T2;
  const ax = step < 1 ? go(u, 0.02, 0.12) : 1, ev = step < 1 ? go(u, 0.29, 0.35) * (1 - go(u, 0.5, 0.56)) : 0; o = G(ax, o);
  o += G(ev, line(p, 3, 0, 3, 4, C.ink3, 2, DASH) + line(p, 0, 4, 3, 4, C.ink3, 2, DASH) + dot(p, 3, 4, WH, 10) + text(p.X(3) + 18, p.Y(4) - 10, 'event', WH, 22, 'start'));
  if (step > 0 || T0 > 0) o += line(p, REST, 0, REST, T0, C.o, 5) + dot(p, REST, T0, C.o, 9) + G(step > 0 ? 1 : go(u, 0.66, 0.72), text(p.X(REST) + 14, p.Y(0.7) + 6, 'at rest', C.o, 21, 'start'));
  if (step > 0) {
    const s1 = go(u, 0.28, 0.36), s2 = go(u, 0.68, 0.74), fan = go(u, 0.84, 0.97), v = lerp(0.5, 0.97, fan);
    if (T2 > 0) o += line(p, 0, 0, T2, T2, C.y, 5) + (T2 < 6 ? dot(p, T2, T2, C.y, 9) : '') + G(s2, mth(p.X(6.15), p.Y(5.25), 'light', C.y, 24, 'start') + path(p, Array.from({ length: 13 }, (_, i) => [1.1 * Math.cos(i * 45 / 12 * RAD), 1.1 * Math.sin(i * 45 / 12 * RAD)]), C.y, 2.5) + mth(p.X(1.62), p.Y(0.42) + 6, '45°', C.y, 22));
    if (fan > 0) o += G(go(u, 0.84, 0.87), line(p, 0, 0, 7 * v, 7, C.g, 3, DASH));
    o += line(p, 0, 0, T1 / 2, T1, C.g, 5) + dot(p, T1 / 2, T1, C.g, 9) + G(s1, line(p, 1, 2, 1, 4, C.ink2, 2, DASH) + line(p, 1, 4, 2, 4, C.ink2, 2, DASH) + mth(p.X(1) - 10, p.Y(3) + 8, '2', C.ink, 22, 'end') + mth(p.X(1.5), p.Y(4) - 10, '1', C.ink, 22) + mth(p.X(2.6) + 14, p.Y(5) + 10, '/v/ = 0.5 /c/', C.g, 22, 'start'));
  }
  const mv = step < 1 ? (u > 0.56 && u < 0.9) : (u > 0.03 && u < 0.22) || (u > 0.5 && u < 0.68);
  if (mv) o += line(p, -2, now, 9, now, C.ink3, 1.6, DASH);
  if (step > 0 || u > 0.5) { tr += dot(PX, p.X(REST), y, C.o, 11); if (step > 0) tr += (T2 > 0 ? dot(PX, p.X(T2), y, C.y, 9) : '') + dot(PX, p.X(T1 / 2), y, C.g, 11); }
  put(root, '.fig', svg(W, 510, o + `<rect x="0" y="420" width="${W}" height="90" fill="#0f121a" opacity="0.55"/>` + G(step < 1 ? go(u, 0.5, 0.56) : 1, tr + text(W - 14, 498, 'the track, seen now', C.ink3, 18, 'end')))); late(root, step, u);
}

function drawCone(root, step, u) {
  const k = 50, p = field(520, 500, k, 260, 250), at = (a, b) => step > 0 ? 1 : go(u, a, b), li = at(0.12, 0.2), fu = at(0.28, 0.35), pa = at(0.69, 0.75), ou = at(0.85, 0.91), S = 9; let o = '';
  o += G(fu, area(p, [[0, 0], [S, S], [-S, S]], C.g, 'opacity="0.16"')) + G(pa, area(p, [[0, 0], [S, -S], [-S, -S]], C.b, 'opacity="0.18"')) + frameS(p);
  const L = 7 * (step > 0 ? 1 : seg(u, 0.1, 0.26)); o += line(p, 0, 0, L, L, C.y, 4) + line(p, 0, 0, -L, L, C.y, 4) + G(pa, line(p, 0, 0, 7, -7, C.y, 4) + line(p, 0, 0, -7, -7, C.y, 4));
  if (step < 1) [[0.55, 0], [-0.3, 0.25], [0.15, 0.5], [-0.75, 0.75]].forEach(([v, d]) => { const s = seg(u, 0.42 + 0.1 * d, 0.6 + 0.1 * d); if (s > 0 && s < 1) o += line(p, 0, 0, v * 5 * s, 5 * s, C.g, 2.5, 'opacity="0.6"') + dot(p, v * 5 * s, 5 * s, C.g, 7); });
  o += G(fu, text(p.X(0) + 14, p.Y(3.6), 'future', C.g, 25, 'start', 'font-weight="700"')) + G(pa, text(p.X(0) + 14, p.Y(-3.6) + 8, 'past', C.b, 25, 'start', 'font-weight="700"')) + G(ou, text(p.X(3.4), p.Y(0) - 34, 'outside', C.ink2, 23) + text(p.X(-3.4), p.Y(0) - 34, 'outside', C.ink2, 23)) + dot(p, 0, 0, WH, 9) + name(p, [0, 0], '/O/', -44, -10);
  let q = '';
  if (step > 0) {   // two directions of space: circles of radius ct, stacked
    const A = space(280, 252, 47, (lerp(24, 44, u)) * RAD, 17 * RAD), R = 3.6 * go(u, 0.06, 0.42), ell = t => path(PX, Array.from({ length: 61 }, (_, i) => A([t * Math.cos(i * TAU / 60), t * Math.sin(i * TAU / 60), t])), C.y, 2, 'opacity="0.55"');
    const disc = (t, c) => area(PX, Array.from({ length: 60 }, (_, i) => A([t * Math.cos(i * TAU / 60), t * Math.sin(i * TAU / 60), t])), c, 'opacity="0.16"');
    [[[5, 0, 0], '/x/'], [[0, 5, 0], '/y/'], [[0, 0, 5.1], '/ct/']].forEach(([e, s], i) => { const a = A(e), b = A(scl(e, -0.86)), l = Math.hypot(a[0] - 280, a[1] - 252), f = i > 1 ? 0 : 20 / l; q += line(PX, ...b, ...a, SB, 2, 'opacity="0.7"') + mth(a[0] + f * (a[0] - 280) - (i > 1 ? 24 : 0), a[1] + f * (a[1] - 252) + 8, s, SB, 24); });
    for (let i = 0; i < 20; i++) { const a = i * TAU / 20, c = [Math.cos(a), Math.sin(a)]; q += line(PX, ...A([0, 0, 0]), ...A([R * c[0], R * c[1], R]), C.y, 1.2, 'opacity="0.35"') + line(PX, ...A([0, 0, 0]), ...A([3.6 * c[0], 3.6 * c[1], -3.6]), C.y, 1.2, `opacity="${n2(0.3 * go(u, 0.36, 0.46))}"`); }
    for (let t = 1; t <= R; t++) q += ell(t); q += disc(R, C.g) + path(PX, Array.from({ length: 61 }, (_, i) => A([R * Math.cos(i * TAU / 60), R * Math.sin(i * TAU / 60), R])), C.y, 4) + G(go(u, 0.36, 0.46), [1, 2, 3, 3.6].map(t => ell(-t)).join('') + disc(-3.6, C.b));
    q += dot(PX, ...A([0, 0, 0]), WH, 8);
  }
  figs(root, svg(520, 500, o), q ? svg(560, 500, q) : ''); late(root, step, u);
}

const B6 = 0.6;
/** The slope of the ct' axis, one up and beta to the right. */
const rise = p => line(p, 1.8, 3, 1.8, 5, C.ink2, 2, DASH) + line(p, 1.8, 5, 3, 5, C.ink2, 2, DASH) + mth(p.X(1.8) - 10, p.Y(4) + 8, '1', C.ink, 22, 'end') + mth(p.X(2.4), p.Y(5) - 10, '/β/', C.ink, 24);
/** Galileo: x' = x - vt, t' = t. The time axis tilts, the x axis stays, and light covers only 0.4 ct in x'. */
function galileo(p, u) {
  const g = go(u, 0.3, 0.4), T = 5 * seg(u, 0.5, 0.72), n = go(u, 0.6, 0.68); let h = '', o = '';
  for (let k = -16; k <= 16; k++) h += line(p, k - B6 * FAR, -FAR, k + B6 * FAR, FAR, SP, 1) + line(p, -FAR, k, FAR, k, SP, 1);
  o += G(0.35 * g, h) + G(g, xAxis(p, 0) + mth(p.w - 14, p.Y(0) - 14, '/x/′', SP, 26, 'end'));
  if (T > 0) o += line(p, 0, 0, T, T, C.y, 5) + line(p, B6 * T, T, T, T, C.r, 6) + dot(p, T, T, C.y, 9) + dot(p, B6 * T, T, SP, 9) + G(n, mth(p.X(0.8 * T + 0.25), p.Y(T) - 14, '0.4 /ct/', C.r, 24));
  return o;
}
/** Radar: light sent at ct' = -a is back at ct' = +a, so its reflection happens at ct' = 0. */
function radar(p, b, u) {
  let o = ''; [[2.5, 0.37, 0.61], [1.5, 0.7, 0.84]].forEach(([a, t0, t1], i) => {
    const A = inv(b, [0, -a]), Z = inv(b, [0, a]), E = inv(b, [a, 0]), s = seg(u, t0, t1); if (s <= 0) return; const q = s < 0.5 ? add(A, add(E, A, -1), 2 * s) : add(E, add(Z, E, -1), 2 * s - 1);
    o += line(p, ...A, ...(s < 0.5 ? q : E), C.y, 4) + (s >= 0.5 ? line(p, ...E, ...q, C.y, 4) : '') + dot(p, ...A, SP, 8) + (s >= 0.5 ? dot(p, ...E, WH, 10) + flash(p, E, seg(s, 0.5, 0.85)) : '') + (s >= 1 ? dot(p, ...Z, SP, 8) : dot(p, ...q, C.y, 8));
    if (i === 0) o += name(p, A, '−/a/', 32, 4, SP, 24) + G(go(s, 0.92, 1), name(p, Z, '+/a/', -30, 4, SP, 24)) + G(go(s, 0.55, 0.65), name(p, E, '0', 22, 16, WH, 24));
  });
  return o;
}
function drawAxes(root, step, u) {   // steps: the ct' axis; Galileo; the x' axis by radar; the scissors
  const p = field(560, 520, 50, 160, 350), b = step < 3 ? B6 : Math.tanh(keys(u, [[0.36, Math.atanh(B6)], [0.5, Math.atanh(0.93)], [0.64, Math.atanh(0.93)], [0.8, Math.atanh(0.2)], [0.95, Math.atanh(B6)]])), l = step < 2 ? 0 : step > 2 ? 1 : go(u, 0, 0.1);
  let o = frameS(p) + G(lerp(0.45, 0.85, l), line(p, -FAR, -FAR, FAR, FAR, C.y, lerp(2, 3, l)) + G(step < 3 ? 1 : left(u), line(p, FAR, -FAR, -FAR, FAR, C.y, lerp(2, 3, l))));
  if (step < 1) { const T = 6.6 * seg(u, 0.15, 0.55), a = go(u, 0.64, 0.72); o += (T > 0 ? line(p, 0, 0, b * T, T, SP, 5) : '') + G(a, tAxis(p, b) + tName(p, b)) + G(1 - a, dot(p, b * T, T, SP, 10)) + G(go(u, 0.86, 0.92), rise(p)); }
  else o += tAxis(p, b) + tName(p, b);
  if (step === 1) o += G(left(u), line(p, 0, 0, b * 6.6, 6.6, SP, 5) + rise(p)) + galileo(p, u);
  if (step === 2) o += G(left(u), galileo(p, 1)) + G(go(u, 0.88, 0.94), xAxis(p, b) + xName(p, b)) + radar(p, b, u);
  if (step === 3) {   // the two equal angles with the light line
    const r = 2.3, a0 = Math.atan(b), a1 = Math.PI / 2 - a0, arc = (x, y) => path(p, Array.from({ length: 17 }, (_, i) => { const t = lerp(x, y, i / 16); return [r * Math.cos(t), r * Math.sin(t)]; }), C.ink, 2.5);
    o += gridP(p, b, 1, 14, 0.3 * go(u, 0.3, 0.38)) + xAxis(p, b) + xName(p, b) + G(left(u), radar(p, B6, 1)) + G(go(u, 0.2, 0.28), arc(a0, Math.PI / 4) + arc(Math.PI / 4, a1));
  }
  put(root, '.fig', svg(560, 520, o + dot(p, 0, 0, WH, 8))); say(root, '.r-b', fx(b)); say(root, '.r-g', gam(b).toFixed(2)); late(root, step, u);
}

const EV = [4, 5];
function drawScale(root, step, u) {
  const p = field(560, 520, 66, 100, 452), b = step > 0 ? B6 : Math.tanh(keys(u, [[0.68, Math.atanh(B6)], [0.77, Math.atanh(0.8)], [0.88, Math.atanh(0.1)], [0.98, Math.atanh(B6)]])), h1 = step > 0 ? 1 : go(u, 0.6, 0.67), h2 = step > 0 ? 1 : go(u, 0.85, 0.91), m1 = step > 0 ? 1 : go(u, 0.14, 0.2); let o = frameS(p);
  const old = step < 1 ? 1 : step > 1 ? 0.25 : 1, near = step === 1 ? 1 - 0.75 * go(u, 0.02, 0.1) : 1;
  o += light(p, 0.5, 2, false) + G(old * near, [1, 2, 3].map(a => G(h1, hyp(p, a, C.g, a > 1 ? 1.6 : 3.5, a > 1 ? 'opacity="0.6"' : '')) + G(h2, hyp(p, a, C.g, a > 1 ? 1.6 : 3.5, a > 1 ? 'opacity="0.6"' : '', true))).join(''));
  o += tAxis(p, b) + xAxis(p, b) + tName(p, b) + xName(p, b);
  const A = inv(b, [0, 1]), E = inv(b, [1, 0]);
  if (step > 0) o += gridP(p, b, 1, 12, 0.35 * (step > 1 ? left(u) : go(u, 0.44, 0.52)));
  [1, 2, 3].forEach(k => { o += G(m1 * (k > 1 ? h1 : 1), dot(p, ...inv(b, [0, k]), SP, k > 1 ? 6 : 9)) + G(h2, dot(p, ...inv(b, [k, 0]), SP, k > 1 ? 6 : 9)); });
  if (step < 2) { const f = step > 0 ? left(u) : 1; o += G(f * m1, name(p, A, '1', -16, -10, '#b9b2ff', 24)) + G(f * h2, name(p, E, '1', 18, 26, '#b9b2ff', 24)) + G(f * h1, dot(p, 0, 1, SB, 7) + mth(p.X(0) - 12, p.Y(1) + 30, '1', SB, 23, 'end')) + G(f * h2, dot(p, 1, 0, SB, 7) + mth(p.X(1) - 16, p.Y(0) + 28, '1', SB, 23)); }
  if (step > 0 && (step < 2 || u < 0.07)) {
    const w = step > 1 ? 1 : u, P1 = inv(b, [1.25, 0]), P2 = inv(b, [0, 3.25]);
    o += G(step > 1 ? left(u) : 1, G(go(w, 0.24, 0.3), line(p, ...EV, 4, 0, SB, 3, DASH) + mth(p.X(4), p.Y(0) + 28, '4', SB, 25)) + G(go(w, 0.34, 0.4), line(p, ...EV, 0, 5, SB, 3, DASH) + mth(p.X(0) - 12, p.Y(5) + 8, '5', SB, 25, 'end'))
      + G(go(w, 0.6, 0.66), line(p, ...EV, ...P1, SP, 3.5, DASH) + dot(p, ...P1, WH, 7) + name(p, P1, '1.25', 20, 28, '#b9b2ff', 24, 'start')) + G(go(w, 0.74, 0.8), line(p, ...EV, ...P2, SP, 3.5, DASH) + dot(p, ...P2, WH, 7) + name(p, P2, '3.25', -12, -8, '#b9b2ff', 24, 'end'))
      + G(go(w, 0.02, 0.06), dot(p, ...EV, WH, 11)) + flash(p, EV, seg(w, 0.03, 0.16)));
  }
  if (step === 2) {   // wrong: a turned right angle; then the two units on paper
    const f = go(u, 0.14, 0.22) * (1 - go(u, 0.38, 0.44)), a = Math.atan(0.6), c = Math.cos(a), s = Math.sin(a), n = go(u, 0.46, 0.54), hy = go(u, 0.8, 0.88);
    o += G(f, line(p, 0, 0, 9 * c, 9 * s, C.r, 4) + line(p, 0, 0, -9 * s, 9 * c, C.r, 4) + corner(p, [0, 0], [c, s], [-s, c], 0.5, C.r, 3) + text(p.X(5.2 * c) + 16, p.Y(5.2 * s) + 26, 'wrong', C.r, 24, 'start', 'font-weight="700"'));
    o += G(n, line(p, 0, 0, 0, 1, SB, 9) + line(p, 0, 0, ...inv(b, [0, 1]), WH, 9)) + G(hy, hyp(p, 1, C.g, 4) + dot(p, 0, 1, C.g, 10) + dot(p, ...A, C.g, 10));
  }
  put(root, '.fig', svg(560, 520, o + dot(p, 0, 0, WH, 8))); say(root, '.r-b', fx(b)); late(root, step, u);
}

const EA = [1, 2], EB = [5, 2];   // simultaneous in S, 4 m apart; at beta = 0.6 the times ct' are 1.75 and -1.25
function drawSim(root, step, u) {
  const p = field(560, 520, 62, 90, 370), b = B6; let o = frameS(p); const t0 = step < 1 ? lerp(-1.6, 2, seg(u, 0.25, 0.6)) : 2, t1 = step < 1 ? -9 : lerp(-3.2, 1.75, seg(u, 0.2, 0.54)), hA = step < 1 ? seg(u, 0.6, 0.74) : seg(u, 0.54, 0.66), hB = step < 1 ? hA : seg(u, 0.334, 0.45);
  if (step > 0) o += G(go(u, 0.02, 0.14), tAxis(p, b, SP, 2.5, 0.6) + xAxis(p, b, SP, 2.5, 0.6) + tName(p, b) + xName(p, b) + gridP(p, b, 1, 12, 0.18));
  if (step < 1 ? u > 0.24 : u < 0.12) o += G(step < 1 ? go(u, 0.24, 0.28) : 1 - go(u, 0.02, 0.1), line(p, -9, t0, 12, t0, SB, 5));
  if (step > 0 && u > 0.18) o += G(go(u, 0.18, 0.22) * (1 - go(u, 0.62, 0.7)), line(p, ...inv(b, [-20, t1]), ...inv(b, [20, t1]), SP, 5));
  if (step > 0) { const c = go(u, 0.33, 0.39), d = go(u, 0.5, 0.56); o += G(c, line(p, ...inv(b, [boost(b, EB)[0] - 1.6, -1.25]), ...inv(b, [boost(b, EB)[0] + 1.6, -1.25]), SP, 2.5, DASH) + name(p, EB, '/ct/′ = −1.25', 58, 42, '#b9b2ff', 23)) + G(d, line(p, ...inv(b, [boost(b, EA)[0] - 1.6, 1.75]), ...inv(b, [boost(b, EA)[0] + 1.6, 1.75]), SP, 2.5, DASH) + mth(p.X(3) + 14, p.Y(3.2) + 16, '/ct/′ = 1.75', '#b9b2ff', 23, 'start')); }
  [[EA, hA, 'A'], [EB, hB, 'B']].forEach(([v, h, s]) => { o += dot(p, ...v, h > 0 ? WH : C.bg, 11, `stroke="${h > 0 ? WH : C.ink3}" stroke-width="3"`) + flash(p, v, h) + name(p, v, `/${s}/`, s === 'A' ? -24 : 26, -16, h > 0 ? WH : C.ink3, 26) + G(step > 0 ? left(u) : 0, dot(p, ...v, WH, 12.5)); });
  o += G(step < 1 ? go(u, 0.7, 0.78) : left(u), mth(p.X(3), p.Y(2) + 32, '4 m', SB, 24));
  put(root, '.fig', svg(560, 520, o)); say(root, '.r-t', step < 1 ? (u < 0.24 ? '–' : fx(t0) + ' m') : (u < 0.2 ? '–' : fx(t1) + ' m')); root.querySelector('.r-t').style.color = step < 1 ? SB : SP; late(root, step, u);
}

function drawDilation(root, step, u) {
  // seconds and light seconds: the event ct' = 4 on the clock of S' is (3, 5) in S; her line through it meets x = 0 at 3.2
  const p = field(560, 520, 78, 92, 484), b = B6, s = step < 1 ? 4 * seg(u, 0.14, 0.42) : 4, E = inv(b, [0, s]), h = step < 1 ? go(u, 0.46, 0.6) : 1, r = step < 1 ? 0 : go(u, 0.26, 0.44); let o = frameS(p) + light(p, 0.4, 2, false) + tAxis(p, b, SP, 2, 0.5) + tName(p, b);
  for (let k = 1; k <= 5; k++) o += dot(p, 0, k, SB, 6) + mth(p.X(0) - 14, p.Y(k) + 7, `${k}`, SB, 21, 'end');
  o += line(p, 0, 0, ...E, SP, 5.5); for (let k = 1; k <= Math.min(4, s + 1e-9); k++) { const q = inv(b, [0, k]); o += dot(p, ...q, SP, 7) + name(p, q, `${k}`, 20, 14, '#b9b2ff', 22); }
  o += G(step > 0 ? 1 : go(u, 0.44, 0.48), line(p, ...E, lerp(3, 0, h), 5, SB, 4)) + (h >= 1 ? dot(p, 0, 5, WH, 10) : '');
  if (step > 0) { const q = [lerp(3, 0, r), lerp(5, 3.2, r)]; o += G(go(u, 0.2, 0.26), line(p, 3, 5, ...q, SP, 4) + line(p, 3, 5, 6, 6.8, SP, 2, DASH + ' opacity="0.6"')) + (r >= 1 ? dot(p, 0, 3.2, WH, 10) : '') + G(go(u, 0.44, 0.5), mth(p.X(0) + 16, p.Y(3.2) + 34, '3.2', '#b9b2ff', 26, 'start')); }
  o += dot(p, ...E, WH, step > 0 || s >= 4 ? 11 : 9); put(root, '.fig', svg(560, 520, o + dot(p, 0, 0, WH, 8))); late(root, step, u);
}

const L0 = 5;
function drawRod(root, step, u) {
  // a rod of proper length 5 at rest in S': the ends x' = 0 and x' = 5 are x = 0.6 ct and x = 4 + 0.6 ct
  const p = field(600, 520, 66, 70, 420), b = B6, L = L0 / gam(b), E = inv(b, [L0, 0]), t = step < 1 ? 0 : keys(u, [[0.28, 0], [0.54, 5.2], [0.78, 1.7]]), T = step < 1 ? lerp(-1.6, 7, go(u, 0.12, 0.44)) : 7, a = step < 1 ? go(u, 0.73, 0.81) : 1, h = step < 1 ? go(u, 0.86, 0.93) : 1; let o = frameS(p);
  o += area(p, [[-1.6 * b, -1.6], [L - 1.6 * b, -1.6], [L + T * b, T], [T * b, T]], C.o, 'opacity="0.16"') + line(p, -1.6 * b, -1.6, T * b, T, C.o, 4) + line(p, L - 1.6 * b, -1.6, L + T * b, T, C.o, 4);
  o += G(step < 1 ? go(u, 0.68, 0.74) : 1, xAxis(p, b, SP, 2, 0.6) + xName(p, b)) + G(h, hyp(p, L0, C.g, 3, '', true) + dot(p, L0, 0, C.g, 8) + mth(p.X(L0) + 12, p.Y(0) + 28, '5', C.g, 24, 'start'));
  o += (a > 0 ? line(p, 0, 0, a * E[0], a * E[1], SP, 8) : '') + G(go(a, 0.8, 1), mth(p.X(E[0] * 0.5) - 8, p.Y(E[1] * 0.5) - 18, '5 m', '#b9b2ff', 28)) + (a >= 1 ? dot(p, ...E, WH, 9) : '');
  if (step > 0) { const c = go(u, 0.12, 0.22); o += line(p, b * t, t, b * t + L * c, t, SB, 8) + (t > 0.02 ? line(p, -3, t, 9, t, SB, 1.5, DASH) : '') + G(go(u, 0.2, 0.25), mth(p.X(b * t) - 14, p.Y(t) - 12, '4 m', '#8fc0ff', 28, 'end')) + (c >= 1 ? dot(p, b * t + L, t, WH, 9) + dot(p, b * t, t, WH, 9) : ''); }
  put(root, '.fig', svg(600, 520, o + G(step < 1 ? 1 : left(u), dot(p, 0, 0, WH, 8)))); late(root, step, u);
}

const TV = 0.8, TURN = [4, 5];   // years and light years
const trav = s => s <= 3 ? [4 / 3 * s, 5 / 3 * s] : [4 - 4 / 3 * (s - 3), 5 + 5 / 3 * (s - 3)];   // the traveller at her own time s
function drawTwins(root, step, u) {
  const p = field(470, 520, 42, 104, 484), s = step < 1 ? 3 * seg(u, 0.22, 0.38) + 3 * seg(u, 0.39, 0.49) : 6, T = step < 1 ? Math.max(10 * seg(u, 0.08, 0.19), 0) : 10, E = trav(s); let o = frameS(p) + light(p, 0.35, 2, false);
  if (step > 0) {
    const n = (a, b) => go(u, a, b), g = n(0.74, 0.8); o += G(g, area(p, [[0, 1.8], TURN, [0, 8.2]], C.r, 'opacity="0.13"'));
    [1, 2, 3].forEach((k, i) => { const q = trav(k), f = n([0.17, 0.23, 0.33][i], [0.22, 0.28, 0.42][i]); if (f > 0) o += line(p, ...q, lerp(q[0], 0, f), lerp(q[1], 0.6 * k, f), SP, k === 3 ? 4 : 2, k === 3 ? '' : 'opacity="0.7"'); });
    [0, 1, 2].forEach((j, i) => { const q = trav(3 + j), f = n([0.54, 0.63, 0.68][i], [0.62, 0.68, 0.73][i]); if (f > 0) o += line(p, ...q, lerp(q[0], 0, f), lerp(q[1], 8.2 + 0.6 * j, f), C.g, j ? 2 : 4, j ? 'opacity="0.7"' : ''); });
    o += G(n(0.42, 0.48), mth(p.X(0) - 14, p.Y(1.8) + 8, '1.8', '#b9b2ff', 24, 'end')) + G(n(0.62, 0.68), mth(p.X(0) - 14, p.Y(8.2) + 8, '8.2', C.g, 24, 'end'));
  }
  o += line(p, 0, 0, 0, T, SB, 5.5); for (let k = 1; k <= T + 1e-9; k++) o += dot(p, 0, k, SB, 6.5);
  o += path(p, s <= 3 ? [[0, 0], E] : [[0, 0], TURN, E], C.o, 5.5); for (let k = 1; k <= s + 1e-9; k++) o += dot(p, ...trav(k), C.o, 7.5);
  const w = step < 1 ? go(u, 0.68, 0.74) : left(u); o += G(w, mth(p.X(2) + 16, p.Y(2.5) + 26, '3 years', C.o, 24, 'start') + mth(p.X(2) + 16, p.Y(7.5) - 10, '3 years', C.o, 24, 'start')) + G(step < 1 ? go(u, 0.16, 0.22) : 1, mth(p.X(0) - 14, p.Y(5) + 8, '5', SB, 24, 'end') + mth(p.X(0) - 14, p.Y(10) + 8, '10', SB, 24, 'end'));
  put(root, '.fig', svg(470, 520, o + dot(p, 0, 0, WH, 8) + (T >= 10 ? dot(p, 0, 10, WH, 8) : '') + (step > 0 || s > 0 ? dot(p, ...E, s < 6 ? WH : WH, 9) : ''))); late(root, step, u);
}

const QS = [9, 6], RT = [8, 9];
function drawCause(root, step, u) {
  const p = field(560, 520, 46, 70, 455), b = step < 1 ? keys(u, [[0.03, 0], [0.2, 0.35], [0.32, 0.35], [0.48, 2 / 3], [0.66, 2 / 3], [0.79, 0.88]]) : keys(u, [[0.02, 0.88], [0.2, 0.98], [0.42, 0.98], [0.6, 0.6], [0.78, 0.9], [0.96, 0.6]]); let o = '';
  o += area(p, [[0, 0], [12, 12], [-12, 12]], C.g, 'opacity="0.12"') + frameS(p, 1) + light(p, 0.9, 3) + xAxis(p, b, SP, 5) + xName(p, b, 1, 40);
  const q = boost(b, QS), r = boost(b, RT), st = v => Math.abs(v) < 0.03 ? 0 : v > 0 ? 1 : -1, c = [C.r, '#b9b2ff', WH][st(q[1]) + 1], sR = step < 1 ? 0 : go(u, 0.26, 0.32);
  o += dot(p, 0, 0, WH, 9) + name(p, [0, 0], '/O/', -44, -10) + G(step < 1 ? go(u, 0.3, 0.36) : 1 - 0.6 * sR, dot(p, ...QS, c, 11) + name(p, QS, '/Q/', -22, -14, c, 27)) + G(sR, dot(p, ...RT, C.g, 11) + name(p, RT, '/R/', -28, -2, C.g, 27));
  put(root, '.fig', svg(560, 520, o)); say(root, '.r-b', Math.abs(b - 2 / 3) < 1e-6 ? '2/3' : fx(b)); say(root, '.r-q', step < 1 && u < 0.3 ? '–' : fx(q[1]) + ' m'); root.querySelector('.r-q').style.color = c; say(root, '.r-w', ['before', 'at the same time as', 'after'][st(q[1]) + 1]); say(root, '.r-r', fx(r[1]) + ' m'); late(root, step, u);
}

const TB = 0.8, TQ = [3, 1], BACK = [0, 1 - 3 * 7 / 11];   // three times c in S; the answer is three times c in S' and reaches x = 0 at -10/11
function drawTachyon(root, step, u) {
  const p = field(560, 520, 98, 110, 300), s = step < 1 ? seg(u, 0.46, 0.68) : 1, ax = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.06, 0.28), r = step < 2 ? 0 : seg(u, 0.08, 0.46), hit = step < 2 ? 0 : go(u, 0.54, 0.6); let o = area(p, [[0, 0], [8, 8], [-8, 8]], C.g, 'opacity="0.1"') + frameS(p) + light(p, 0.85, 3);
  o += G(ax, (step > 0 ? tAxis(p, TB, SP, 2.5, 0.7) : '') + xAxis(p, TB, SP, 4) + tName(p, TB) + xName(p, TB, 1, 60));
  if (step > 0) { const f = step > 1 ? 1 : go(u, 0.42, 0.56), F = add(TQ, inv(TB, [0, 1]), 7 / 3 * f); o += G(f * (step > 1 ? 1 - 0.7 * go(u, 0.04, 0.12) : 1), line(p, ...TQ, ...F, C.r, 3, DASH)); }
  o += dart(p, [0, 0], [3 * s, s], C.o, 5.5, 14 * s) + dot(p, 0, 0, WH, 10) + name(p, [0, 0], '/O/', -48, -12);
  if (r > 0) { const e = [lerp(3, 0, r), lerp(1, BACK[1], r)]; o += dart(p, TQ, e, C.r, 5.5, 14 * r) + (r >= 1 ? dot(p, ...BACK, C.r, 11) + flash(p, BACK, seg(u, 0.46, 0.56), C.r) : ''); }
  o += G(step < 1 ? go(u, 0.66, 0.7) : 1, dot(p, ...TQ, WH, 10) + name(p, TQ, '/Q/', 24, 24)) + G(step < 1 ? go(u, 0.7, 0.76) : 1, mth(p.X(1.5) - 4, p.Y(0.5) - 16, '3/c/', C.o, 26));
  o += G(hit, name(p, BACK, '−0.91', 16, 34, C.r, 24, 'start'));
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

function drawQuestion(root, step, u) {
  const p = field(500, 480, 42, 90, 430), Q = [6, 9], b = step < 1 ? 0 : 2 / 3 * go(u, 0.68, 0.8); let o = area(p, [[0, 0], [12, 12], [-12, 12]], C.g, `opacity="${n2(0.12 * (step < 1 ? 0 : go(u, 0.34, 0.44)))}"`) + frameS(p) + G(step < 1 ? 0 : go(u, 0.06, 0.14), light(p, 0.9, 3));
  if (step > 0) o += G(go(u, 0.63, 0.68), tAxis(p, b, SP, 5) + tName(p, b, go(u, 0.78, 0.83), true) + xAxis(p, b, SP, 2.5, 0.6));
  o += line(p, 6, 0, 6, 9, C.ink3, 2, DASH) + line(p, 0, 9, 6, 9, C.ink3, 2, DASH) + mth(p.X(6), p.Y(0) + 28, '6 m', C.ink2, 22) + mth(p.X(0) - 12, p.Y(9) + 8, '9 m', C.ink2, 22, 'end').replace('<text', `<text opacity="${step < 1 ? 0 : n2(go(u, 0.1, 0.18))}"`);
  put(root, '.fig', svg(500, 480, o + dot(p, 0, 0, WH, 10) + name(p, [0, 0], '/P/', -44, -10) + dot(p, ...Q, WH, 10) + name(p, Q, '/Q/', -22, -12))); late(root, step, u);
}

function drawSum(root, step, u) {
  const p = field(440, 500, 48, 150, 350), b = step === 0 ? Math.tanh(keys(u, [[0.5, Math.atanh(B6)], [0.64, Math.atanh(0.88)], [0.8, Math.atanh(0.15)], [0.96, Math.atanh(B6)]])) : B6, c = step < 2 ? 0 : 1; let o = '';
  if (step > 0) o += G(step > 1 ? 1 : go(u, 0.7, 0.8), area(p, [[0, 0], [12, 12], [-12, 12]], C.g, 'opacity="0.13"') + area(p, [[0, 0], [12, -12], [-12, -12]], C.b, 'opacity="0.15"'));
  o += frameS(p) + gridP(p, b, 1, 14, 0.28) + [1, 2].map(a => hyp(p, a, C.g, 2.5) + hyp(p, a, C.g, 2.5, '', true)).join('') + light(p, 0.95, 3.5) + tAxis(p, b) + xAxis(p, b) + tName(p, b) + xName(p, b);
  [1, 2].forEach(k => { o += dot(p, ...inv(b, [0, k]), SP, 7) + dot(p, ...inv(b, [k, 0]), SP, 7); });
  put(root, '.fig', svg(440, 500, o + dot(p, 0, 0, WH, 9))); late(root, step, u);
}

const sc = s => col(SB, s), pc = s => col('#a097f7', s);
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(6, 'Spacetime diagrams', 'One picture for two observers', 'Special Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'Welcome to the last class on special relativity. We have the formulas. Now we draw them, in a picture that goes back to Hermann Minkoffski. It shows what two observers measure, why they disagree, and which events can influence each other.' }],
  },
  {
    id: 'world', chapter: 'Events and worldlines', draw: drawWorld,
    html: head(1, 'Events and worldlines') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.37">${card('Event', '<p>One place, at one time: one point of the diagram.</p>')}</div>
        <div data-at="0:0.9">${card('Worldline', '<p>All the events in the history of one object.</p>', 'thm')}</div>
        <div data-s="1"><div data-at="1:0.2">${M(R`\text{slope} = \frac{c\,\Delta t}{\Delta x} = \frac{c}{v}`)}</div></div>
        <div data-s="1"><div data-at="1:0.66">${card('Light', M(R`x = \pm ct \qquad (45^\circ)`), 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Draw position x to the right, and time upwards, multiplied by c. A point in this plane is an event: one place, at one time. Now follow an object at rest. Its x stays the same while time goes on, so its history is a vertical line. We call it a worldline.' },
      { anim: true, say: 'A moving object has a tilted worldline. The slope is c divided by v, so at half the speed of light the slope is two. Light covers the same distance in x as in c t. It runs at forty-five degrees. Faster means flatter, and light is the limit.' },
    ],
  },
  {
    id: 'cone', chapter: 'The light cone', draw: drawCone,
    html: head(1, 'The light cone') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" class="facts"><div data-at="0:0.31"><b style="color:${C.g}">Future:</b> ${m(R`(ct)^2 - x^2 > 0,\ t > 0`)}<br><span class="soft small">O can send a signal there</span></div><div data-at="0:0.71"><b style="color:${C.b}">Past:</b> ${m(R`(ct)^2 - x^2 > 0,\ t < 0`)}<br><span class="soft small">can send a signal to O</span></div><div data-at="0:0.87"><b>Outside:</b> ${m(R`(ct)^2 - x^2 < 0`)}<br><span class="soft small">no signal at the speed of light or slower</span></div></div>
        <div data-s="1" data-gone class="fig"></div></div></div>`,
    steps: [
      { anim: true, say: 'Take one event, O. Light from O runs along these two lines. Between them lies the future of O. A signal from O can reach every event here, at the speed of light or slower. Below is the past, which can send signals to O. Outside, no such signal connects an event with O.' },
      { anim: true, say: 'With two directions of space, the flash is a growing circle, and the lines become a cone. This is the light cone. The squared interval from O is zero on it, so it is the same set of events in every inertial frame.' },
    ],
  },
  {
    id: 'axes', chapter: 'The axes of a second frame', draw: drawAxes,
    html: head(2, 'The axes of a second frame') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div class="readout">${box(`speed of ${m("S'")}: ${m(R`\beta`)}`, 'r-b', C.ink)}${box(m(R`\gamma`), 'r-g')}</div>
        <div data-at="0:0.66">${card(`The ${mt("ct'")} axis`, `<p>${m("x' = 0")}: the worldline of the origin of ${m("S'")}<br>slope ${m(R`1/\beta`)}</p>`, 'thm')}</div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.24">${card('Galileo', M(R`x' = x - vt, \quad t' = t`) + `<p class="center" data-at="1:0.62">light: ${m(R`x' = 0.4\,ct`)}, not ${m(R`x' = ct'`)}</p>`, 'bad')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.12">${card(`The ${mt("x'")} axis`, `<p>${m("t' = 0")}: at the same time as ${m('O')}, for ${m("S'")}<br><span data-at="2:0.92">slope ${m(R`\beta`)}</span></p>`, 'thm')}</div></div>
        <div data-s="3"><p class="center" data-at="3:0.24">Both axes make the same angle with the light line.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Now a second observer. The frame S prime moves at zero point six c. Its origin has a worldline too, and along it x prime is zero. So this line is the c t prime axis. Its slope is one over beta.' },
      { anim: true, say: 'With Galileo, this would be the only change. All frames would share one time, so the x axis would stay horizontal. But then light would move at only zero point four c in S prime. The second postulate does not allow that.' },
      { anim: true, say: 'So where is the x prime axis? On it, t prime is zero. The observer finds these events with light. She sends a flash before zero, and the echo comes back equally long after zero. In her frame light is equally fast both ways, so the reflection happened exactly at zero. These events lie on a line with slope beta.' },
      { anim: true, say: 'So both axes lean towards the light line, by the same angle. Increase the speed, and they close like scissors. The light line stays in the middle, because light has the same speed in both frames.' },
    ],
  },
  {
    id: 'scale', chapter: 'The scales on the axes', draw: drawScale,
    html: head(2, 'The scales on the axes') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.3">${card('The same number in both frames', M(R`${sc(R`(ct)^2 - x^2`)} = ${pc(R`(ct')^2 - x'^2`)}`), 'thm')}</div>
        <div data-u="1"><div data-at="0:0.4">${M(R`x' = 0,\ ct' = 1:\quad (ct)^2 - x^2 = 1`)}</div><div data-at="0:0.88">${M(R`ct' = 0,\ x' = 1:\quad x^2 - (ct)^2 = 1`)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.24">${M(R`${sc(R`x = 4,\quad ct = 5`)}`)}</div><div data-at="1:0.62">${M(R`${pc(R`x' = \tfrac54(4 - 0.6 \times 5) = 1.25`)}`, 25)}</div><div data-at="1:0.76">${M(R`${pc(R`ct' = \tfrac54(5 - 0.6 \times 4) = 3.25`)}`, 25)}</div><div data-at="1:0.87">${M(R`5^2 - 4^2 = 3.25^2 - 1.25^2 = ${col(C.g, '9')}`, 25)}</div></div>
        <div data-s="2" data-gone>${card('Common mistakes', `<p data-at="2:0.14">New axes at a right angle, like a turned page.</p><p data-at="2:0.4" style="margin-top:8px">Lengths in different directions compared with a ruler.</p>`, 'bad')}</div>
        <div data-s="2" data-gone><p class="center" data-at="2:0.84" style="color:${C.g}">Both thick bars are one unit long.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Now the scale. On the c t prime axis, the mark one has a squared interval of one from O. In S that means: c t squared minus x squared is one. So the mark lies on this hyperbola, whatever the speed. A second hyperbola does the same for x prime.' },
      { anim: true, say: 'Now we can read one event in both frames. In S, x is four, and c t is five. In S prime, go parallel to the tilted axes: x prime is one and a quarter, and c t prime is three and a quarter. In both frames the squared interval is nine.' },
      { anim: true, say: 'Here is a common mistake: to draw the new axes at a right angle, like a turned page. Another one is to compare lengths with a ruler. On paper, the unit of S prime looks longer. Only the hyperbola shows that both are one unit.' },
    ],
  },
  {
    id: 'sim', chapter: 'Lines of simultaneity', draw: drawSim,
    html: head(3, 'Lines of simultaneity') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div class="readout"><div class="wide"><span>the moving line: <span data-u="1" data-gone style="display:inline">${m('ct')} in ${m('S')}</span><span data-s="1" data-gone>${m("ct'")} in ${m("S'")}</span></span><b class="r-t" style="font-size:32px"></b></div></div>
        <div data-at="0:0.7">${card(`In ${mt('S')}`, `<p>${m('A')} and ${m('B')} at the same time, ${m(R`\Delta x = 4\,\text{m}`)} apart</p>`)}</div>
        <div data-s="1"><div data-at="1:0.34">${card(`In ${mt("S'")}`, `<p>${m('B')} first, then ${m('A')}</p>` + `<div data-at="1:0.52">${M(R`c\Delta t' = -\gamma\beta\,\Delta x = -\tfrac54 \times \tfrac35 \times 4 = -3\,\text{m}`, 22)}</div>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What does at the same time mean? For S, it is a horizontal line that moves upwards. These two events, four metres apart, happen at the same time in S.' },
      { anim: true, say: 'For S prime, the line is parallel to the x prime axis. So it meets the event on the right first, and the other one later. The difference is three metres of c t prime. Both observers are right. Simultaneous has a meaning only in a given frame.' },
    ],
  },
  {
    id: 'dilation', chapter: 'Slow clocks', draw: drawDilation,
    html: head(3, 'Slow clocks') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <p class="center soft">${m(R`\beta = 0.6,\quad \gamma = \tfrac54`)}; seconds and light seconds</p>
        <div data-at="0:0.6">${card(`In ${mt('S')}: along the horizontal line`, `<p>Our clock shows ${m(sc('5'))}, the clock of ${m("S'")} shows ${m(pc('4'))}.</p>` + M(R`\Delta t = \gamma\,\Delta\tau`))}</div>
        <div data-s="1"><div data-at="1:0.44">${card(`In ${mt("S'")}: along her own line`, `<p>Her clock shows ${m(pc('4'))}, our clock shows ${m(sc('3.2'))}.</p>` + M(R`4 = \tfrac54 \times 3.2`), 'thm')}</div></div>
        <div data-s="1"><p class="center" data-at="1:0.8">Two lines, two different pairs of events.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Next, time dilation. The clock of S prime runs from O until it shows four seconds. We go straight across to our own axis, and read five seconds. So in S, the moving clock is slow, by the factor gamma, five quarters.' },
      { anim: true, say: 'But for S prime, our clock is moving. From the same event, she follows her own line of simultaneity. It meets our clock at three point two seconds. So in her frame, our clock is slow, by the same factor. There is no contradiction, because the two of them compare different pairs of events.' },
    ],
  },
  {
    id: 'rod', chapter: 'Short rods', draw: drawRod,
    html: head(3, 'Short rods') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.5">${card('Length', '<p>The distance between the ends, both marked at the same time.</p>')}</div>
        <div data-at="0:0.8">${card(`In ${mt("S'")}: at rest`, M(R`L_0 = ${pc(R`5\,\text{m}`)}`), 'thm')}</div>
        <div data-s="1"><div data-at="1:0.36">${card(`In ${mt('S')}: moving at ${mt(R`0.6\,c`)}`, M(R`L = \frac{L_0}{\gamma} = \frac{5}{5/4} = ${sc(R`4\,\text{m}`)}`))}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now a rod that is at rest in S prime, five metres long. Its two ends draw two parallel worldlines. To measure a length, mark both ends at the same time. In S prime, that is along the x prime axis, and the hyperbola confirms five metres.' },
      { anim: true, say: 'In S, at the same time means a horizontal cut. It is always four metres long: five divided by gamma. Nothing has squeezed the rod. The two frames cut the same strip in different directions.' },
    ],
  },
  {
    id: 'twins', chapter: 'The twins', draw: drawTwins,
    html: head(3, 'The twins') + `<div class="cols"><div class="col" style="width:470px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <p class="center soft">years and light years; ${m(R`v = 0.8\,c`)}</p>
        <div data-at="0:0.52">${card('Each half of the journey', M(R`c\Delta\tau = \sqrt{5^2 - 4^2} = 3 \text{ light years}`))}</div>
        <div data-at="0:0.76"><div class="readout"><div><span style="color:${SB}">at home</span><b>10 years</b></div><div><span style="color:${C.o}">traveller</span><b>6 years</b></div></div></div>
        <div data-s="1"><div data-at="1:0.76">${card('Not symmetric', '<p>The traveller has one inertial frame on the way out, and another one on the way back.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'The twins. One stays at home for ten years. The other flies away at zero point eight c, turns after five years of home time, and comes back. For each half, five squared minus four squared is nine. That is three years, so six years in total. On paper the bent line is longer, but its proper time is shorter.' },
      { anim: true, say: 'Why can we not exchange the two? Draw the traveller\u2019s lines of simultaneity. Just before the turn, her line meets home in year one point eight. Just after it, the line meets home in year eight point two. She changes from one inertial frame to another. The twin at home does not.' },
    ],
  },
  {
    id: 'cause', chapter: 'Before, after, or neither', draw: drawCause,
    html: head(4, 'Before, after, or neither') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div class="readout">${box(`speed of ${m("S'")}: ${m(R`\beta`)}`, 'r-b', C.ink)}<div><span>${m(R`ct'`)} of ${m('Q')}</span><b class="r-q" style="font-size:30px"></b></div></div>
        <div data-at="0:0.3">${card('Outside the light cone · spacelike', `<p>In ${m("S'")}, ${m('Q')} happens <b class="r-w"></b> ${m('O')}.</p>`, 'warn')}</div>
        <div data-s="1"><div data-at="1:0.3">${card('Inside the future cone · timelike', `<p>In ${m("S'")}, ${m("ct'")} of ${m('R')} is <b class="r-r" style="color:${C.g}"></b>, always after ${m('O')}.</p>`, 'ok')}</div></div>
        <div data-s="1"><p class="center" data-at="1:0.6">Cause before effect, in every inertial frame.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Now tilt the x prime axis, faster and faster. With the right speed and direction, it can reach each event outside the light cone. At two thirds of c, this event, Q, is simultaneous with O. Above that speed, Q happens before O in S prime. So for a spacelike pair, the order depends on the frame.' },
      { anim: true, say: 'But the axis never passes the light line, because beta stays below one. So an event inside the future cone, such as R, comes after O in every inertial frame. A cause must come before its effect for every observer. So the effects of O lie inside its light cone, or on it.' },
    ],
  },
  {
    id: 'tachyon', chapter: 'Why no signal outruns light', draw: drawTachyon,
    html: head(4, 'Why no signal outruns light') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.66">${card(`In ${mt('S')}`, M(R`Q:\quad x = 3, \quad ct = 1`))}</div>
        <div data-s="1"><div data-at="1:0.6">${card(`In ${mt("S'")}, ${mt(R`\beta = 0.8`)}`, M(R`ct' = \tfrac53(1 - 0.8 \times 3) = ${col(C.r, R`-\tfrac73`)}`) + '<p class="center">received before it is sent</p>', 'thm')}</div></div>
        <div data-s="2"><div data-at="2:0.56">${card('The answer comes before the question', M(R`x = 0, \qquad ct = ${col(C.r, R`-\tfrac{10}{11}`)} \approx -0.91`), 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What if a signal were faster than light? Say, three times as fast in our frame. We send it from O, and it arrives at Q, three light seconds away, after one second. That is outside the light cone.' },
      { anim: true, say: 'For an observer at zero point eight c, Q lies below the x prime axis. So in her frame, the signal arrives before it is sent.' },
      { anim: true, say: 'Now she sends an answer from Q, three times as fast as light in her frame. The laws are the same there, so this must be allowed too. It reaches us almost one second before we asked the question. An effect would come before its own cause. To avoid that, no signal may be faster than light.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Question', `<p>${m('Q')} is ${m(R`6\,\text{m}`)} to the right of ${m('P')} and ${m(R`30\,\text{ns}`)} later. Is there an inertial frame where they happen at the same time? At the same place?</p>`)}
        <div data-s="1"><div data-at="1:0.12">${M(R`c\Delta t = 9\,\text{m}, \qquad 9^2 - 6^2 = 45 > 0`)}</div></div>
        <div data-s="1"><div data-at="1:0.48">${card('Same time', `<p>No: this needs ${m(R`\beta = \tfrac96 > 1`)}.</p>`, 'bad')}</div></div>
        <div data-s="1"><div data-at="1:0.8">${card('Same place', `<p>Yes, at ${m(R`\beta = \tfrac69 = \tfrac23`)}.</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. Event Q happens six metres to the right of P, and thirty nanoseconds later. Is there an inertial frame where the two happen at the same time? And one where they happen at the same place? Pause the video to try it.' },
      { anim: true, say: 'In thirty nanoseconds light travels nine metres. Eighty-one minus thirty-six is forty-five: positive, so the pair is timelike. No inertial frame makes it simultaneous. But at two thirds of c, the c t prime axis goes through Q. There, both happen at the same place.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(5, 'Summary') + `<div class="cols"><div class="col" style="width:440px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card">${M(R`(ct)^2 - x^2 = (ct')^2 - x'^2`)}<p>The light lines are fixed, the axes close in on them, the hyperbolas give the scale.</p></div>
        <div data-s="1" class="card">${M(R`\Delta t = \gamma\,\Delta\tau, \qquad L = L_0/\gamma`)}<p>Ask which line of simultaneity is used. The light cone decides what can influence what.</p></div>
        <div data-s="2" class="card"><p style="color:${C.ink}">Two postulates, one spacetime.</p><p data-at="2:0.58">General relativity: spacetime is curved, and the light cone is still the limit of cause and effect.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. The light lines are the same in every inertial frame. The axes of a moving frame close in on them, and the hyperbolas give the scale.' },
      { anim: true, say: 'Slow clocks, short rods and the twins are all read from one picture, if you ask which line of simultaneity is used. And the light cone decides what can influence what.' },
      { anim: true, say: 'With this, the course is complete. Two postulates replaced the rules of Galileo for time, length and velocity. They gave us the energy of a body at rest, and one spacetime that all observers share. In general relativity this spacetime is curved, but the light cone is still the limit of cause and effect. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;
