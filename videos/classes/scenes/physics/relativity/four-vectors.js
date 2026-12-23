/* Class video for physics/relativity/four-vectors: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in ../../maths/linear-algebra/inner-products.js.
 * Sign convention of the lesson: (Delta s)^2 = (c Delta t)^2 - (Delta x)^2 - ..., positive means timelike.
 * Every plane has the time part upwards and the space part to the right, in equal units, and every movement between
 * frames is computed with the Lorentz transformation. Blue is the time part (energy), orange the space part (momentum),
 * green the number that all inertial frames share, yellow is light. Ranges of go() are the places of the phrases in
 * work/physics/relativity/four-vectors/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const gam = b => 1 / Math.sqrt(1 - b * b);
/** Coordinates v = [space, time] of an event (or of any four-vector) in a frame that moves with speed b (in units of c) along x. */
const boost = (b, v) => { const g = gam(b); return [g * (v[0] - b * v[1]), g * (v[1] - b * v[0])]; };
/** Value at u of a movement through the points [u, value], smooth between them. */
const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const G = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
/** The hyperbola of all v with time^2 - space^2 = a^2 (upper branch), or space^2 - time^2 = a^2 (right branch) if side. */
const hyp = (p, a, c, wd = 3, extra = '', side = false) => { const f = Math.asinh(1.05 * Math.max(...p.xr.map(Math.abs), ...p.yr.map(Math.abs)) / a), q = []; for (let k = -44; k <= 44; k++) { const s = a * Math.sinh(f * k / 44), t = a * Math.cosh(f * k / 44); q.push(side ? [t, s] : [s, t]); } return path(p, q, c, wd, extra); };
const axes = (p, sx, sy, step, dx = 0, below = false) => grid(p, step) + mth(p.w - 14, p.Y(0) + (below ? 30 : -12), sx, C.o, 24, 'end') + mth(p.X(0) + 14 + dx, 28, sy, C.b, 24, 'start');
/** The two parts of a vector, as dashed lines from its tip to the axes. */
const parts = (p, v, op = 1) => G(op, line(p, 0, v[1], ...v, C.o, 3, DASH) + line(p, v[0], 0, ...v, C.b, 3, DASH));
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`;

function drawTitle(root, step, u) {
  // an arrow slides along its hyperbola, up and down again, among fainter hyperbolas
  const p = plane(1280, 720, [-8, 8], [-1.4, 7.6]), f = 1.45 * Math.sin(u * TAU * 1.25 + 0.4), v = a => [a * Math.sinh(f), a * Math.cosh(f)]; let o = '';
  for (let k = -8; k <= 8; k++) o += line(p, k, -2, k, 8, '#1e2436', 1.4) + (k > -2 ? line(p, -8, k, 8, k, '#1e2436', 1.4) : '');
  o += [1, 2, 4, 5].map(a => hyp(p, a, '#3a3f6b', 2)).join('') + hyp(p, 3, C.g, 4.5) + line(p, 0, v(3)[1], ...v(3), C.o, 3, DASH) + line(p, v(3)[0], 0, ...v(3), C.b, 3, DASH);
  for (let k = 1; k < 8; k++) { const g = f - 0.09 * k * Math.cos(u * TAU * 1.25 + 0.4); o += dot(p, 3 * Math.sinh(g), 3 * Math.cosh(g), C.g, 7 - 0.7 * k, `opacity="${n2(0.5 - 0.06 * k)}"`); }
  put(root, '.fig', svg(1280, 720, o + arrow(p, 0, 0, ...v(3), C.acc, 7), null));
}

const FLASH = [3, 6], EV2 = [5, 3];   // [Delta x, c Delta t] in metres: the two examples of the lesson
function drawSame(root, step, u) {
  // left: a turning arrow keeps x^2 + y^2 = 25; right: the same two events in other frames keep (c Delta t)^2 - (Delta x)^2 = 27
  const p = plane(360, 360, [-6.6, 6.6], [-6.6, 6.6]), a = (step < 1 ? keys(u, [[0.08, 0], [0.97, 360]]) : 0) * RAD + Math.atan2(4, 3), v = [5 * Math.cos(a), 5 * Math.sin(a)], ci = []; for (let k = 0; k <= 90; k++) ci.push([5 * Math.cos(k * TAU / 90), 5 * Math.sin(k * TAU / 90)]);
  const c1 = step < 1 ? go(u, 0.86, 0.92) : 1;
  const l = grid(p) + mth(346, p.Y(0) - 12, '/x/', C.o, 24, 'end') + mth(p.X(0) + 12, 26, '/y/', C.b, 24, 'start') + G(c1, path(p, ci, C.g, 3)) + parts(p, v) + arrow(p, 0, 0, ...v, C.acc, 5.5);
  say(root, '.r-x', fx(v[0])); say(root, '.r-y', fx(v[1])); say(root, '.r-l', '25.00');
  const q = plane(360, 360, [-7.5, 7.5], [-2, 13]), f = step === 1 ? keys(u, [[0.44, 0], [0.58, Math.atanh(0.8)], [0.62, Math.atanh(0.8)], [0.8, -Math.atanh(0.5)], [0.97, 0]]) : 0, b = Math.tanh(f), w = boost(b, FLASH), c2 = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.87, 0.92);
  const r = axes(q, 'Δ/x/', '/c/Δ/t/', 1) + G(c2, hyp(q, Math.sqrt(27), C.g, 3)) + parts(q, w) + arrow(q, 0, 0, ...w, C.acc, 5.5) + text(180, 346, `frame velocity  ${fx(b)} c`, C.ink2, 19);
  say(root, '.s-t', fx(w[1])); say(root, '.s-x', fx(w[0])); say(root, '.s-l', fx(w[1] ** 2 - w[0] ** 2));
  figs(root, svg(360, 360, l), svg(360, 360, r));
}

function drawArea(root, step, u) {
  // (c Delta t)^2 - (Delta x)^2 as the area of a rectangle with the sides c Delta t + Delta x and c Delta t - Delta x
  const p = plane(540, 500, [-1.75, 10.9], [-1.5, 10.21]), f = step < 1 ? 0 : step > 1 ? Math.atanh(0.5) : keys(u, [[0.48, 0], [0.7, Math.atanh(0.8)], [0.76, Math.atanh(0.8)], [0.95, Math.atanh(0.1)]]);
  const g = step > 1 ? lerp(Math.atanh(0.1), Math.atanh(0.5), go(u, 0.08, 0.32)) : f, b = Math.tanh(g), [x, t] = boost(b, FLASH), W = t + x, H = t - x; let o = '';
  for (let k = 0; k <= 10; k++) o += line(p, k, 0, k, 10.3, C.grid, 1) + line(p, 0, k, 11, k, C.grid, 1);
  o += line(p, 0, 0, 11, 0, '#4a5268', 1.6) + line(p, 0, 0, 0, 10.3, '#4a5268', 1.6);
  const bar = (x0, y0, x1, y1, c, op = 1, e = '') => G(op, line(p, x0, y0, x1, y1, c, 13, e + ' style="stroke-linecap:butt"'));
  if (step < 1) {
    const a0 = go(u, 0.12, 0.2), a1 = go(u, 0.5, 0.55), a2 = go(u, 0.57, 0.63), b1 = go(u, 0.74, 0.79), b2 = go(u, 0.8, 0.87), y = -0.16, z = -0.16;
    o += G(a0, bar(2.5, 8.6, 8.5, 8.6, C.b) + bar(2.5, 6.9, 5.5, 6.9, C.o) + mth(p.X(5.5), p.Y(8.6) - 18, '/c/Δ/t/ = 6', C.b, 25) + mth(p.X(4), p.Y(6.9) - 18, 'Δ/x/ = 3', C.o, 25));
    o += bar(z, 0, z, 6 * a1, C.b) + (a2 > 0 ? bar(z, 6, z, 6 - 3 * a2, '#131722') + bar(z, 6, z, 6 - 3 * a2, C.o, 0.4) : '') + (a2 >= 1 ? mth(p.X(-0.5), p.Y(1.5) + 8, '3', C.ink, 25, 'end') : '');
    o += bar(0, y, 6 * b1, y, C.b) + bar(6, y, 6 + 3 * b2, y, C.o, b2 > 0 ? 1 : 0) + (b2 >= 1 ? mth(p.X(4.5), p.Y(-0.85) + 10, '9', C.ink, 25) : '');
  } else {
    const in_ = step > 1 ? 1 : go(u, 0.02, 0.1), n = step > 1 ? 1 : go(u, 0.22, 0.28), sq = step > 1 ? go(u, 0.44, 0.5) : 0;
    if (step < 2 && u < 0.08) o += G(1 - go(u, 0, 0.06), bar(2.5, 8.6, 8.5, 8.6, C.b) + bar(2.5, 6.9, 5.5, 6.9, C.o));
    o += G(0.8, `<rect x="${n2(p.X(0))}" y="${n2(p.Y(3))}" width="${n2(p.X(9) - p.X(0))}" height="${n2(p.Y(0) - p.Y(3))}" fill="none" stroke="${C.ink3}" stroke-width="1.6" ${DASH}/>`);
    o += G(in_, area(p, [[0, 0], [W, 0], [W, H], [0, H]], C.g, `fill-opacity="0.22" stroke="${C.g}" stroke-width="3.5"`) + line(p, 0, 0, W, 0, C.ink, 5) + line(p, 0, 0, 0, H, C.ink, 5));
    o += G(n, mth(p.X(W / 2), p.Y(H / 2) + 11, '27.00', C.g, 34)) + mth(p.X(W / 2), p.Y(-0.85) + 10, W.toFixed(2), C.ink, 25) + mth(p.X(-0.22), p.Y(H / 2) + 8, H.toFixed(2), C.ink, 25, 'end') + (sq > 0 ? G(sq, mth(p.X(W) + 14, p.Y(H) - 12, 'Δ/x/′ = 0', C.o, 26, 'start')) : '');
  }
  put(root, '.fig', svg(540, 500, o)); say(root, '.r-b', fx(b)); say(root, '.r-t', fx(t)); say(root, '.r-x', fx(x)); late(root, step, u);
}

function drawRace(root, step, u) {
  // light runs along three tracks; each picture stops at the moment of the second event
  const lanes = [[3, 6, C.b, 'timelike', '36 − 9 = +27', [[0, 0.17, 0.52]], 0.55, 0.7], [4, 4, C.y, 'lightlike', '16 − 16 = 0', [[1, 0.04, 0.16]], 0.2, 0.3], [5, 3, C.o, 'spacelike', '9 − 25 = −16', [[1, 0.37, 0.47]], 0.52, 0.62]];
  const s = 104, x0 = 78; let o = '';
  lanes.forEach(([dx, dt, c, name, sum, [[k, a, b]], ta, tb], i) => {
    const y = 74 + i * 146, on = step > k ? 1 : step < k ? 0 : go(u, a - 0.04, a), T = step > k ? dt : step < k ? 0 : dt * seg(u, a, b), done = T >= dt, X = q => x0 + q * s;
    const fl = (q, t, col) => t <= 0 ? '' : `<circle cx="${n2(X(q))}" cy="${y}" r="${n2(11 + 34 * clamp(t / 1.4))}" fill="none" stroke="${col}" stroke-width="3" opacity="${n2(0.8 * (1 - clamp(t / 1.4)))}"/>`;
    let g = line(PX, X(0), y, X(6.45), y, '#4a5268', 3); for (let m0 = 0; m0 <= 6; m0++) g += line(PX, X(m0), y - 6, X(m0), y + 6, '#4a5268', 2);
    g += `<rect x="${X(0)}" y="${y - 3}" width="${n2(T * s)}" height="6" fill="${C.y}" opacity="0.55"/>`;
    g += mth(X(0), y + 40, 'event 1', C.ink2, 20) + mth(X(dx), y + 40, 'event 2', done ? c : C.ink3, 20);
    g += `<circle cx="${X(dx)}" cy="${y}" r="13" fill="${done ? '#ffffff' : C.bg}" stroke="${done ? '#ffffff' : C.ink3}" stroke-width="3"/>` + dot(PX, X(0), y, '#ffffff', 13, '');
    g += fl(0, T, '#ffffff') + (done ? fl(dx, step > k ? 9 : 1.4 * seg(u, b, b + 0.09), '#ffffff') : '');
    if (i === 0) { const ck = step > 0 ? 1 : go(u, 0.8, 0.84), run = step > 0 ? 1 : go(u, 0.84, 0.97); g += G(ck, `<circle cx="${n2(X(3 * run))}" cy="${y - 34}" r="16" fill="#1d2336" stroke="${C.acc}" stroke-width="3"/>` + line(PX, X(3 * run), y - 34, X(3 * run) + 10 * Math.sin(run * TAU * 0.8), y - 34 - 10 * Math.cos(run * TAU * 0.8), C.acc, 3) + text(X(3 * run) + 26, y - 28, 'a clock at 0.5 c', C.acc, 19, 'start')); }
    g += dot(PX, X(T), y, C.y, 9, `stroke="${C.bg}" stroke-width="3"`) + (T > 0 ? mth(X(T) + (i === 2 ? -4 : 0), y - (i === 1 && done ? 26 : 22), 'light', C.y, 20) : '');
    const ra = step > k ? 1 : step < k ? 0 : go(u, ta, ta + 0.05), rb = step > k ? 1 : step < k ? 0 : go(u, tb, tb + 0.05);
    g += G(ra, mth(800, y - 6, `(Δ/s/)^{2} = ${sum}`, C.ink, 27, 'start')) + G(rb, text(800, y + 34, name, c, 27, 'start', 'font-weight="700"'));
    o += G(Math.max(0.28, on), g);
  });
  put(root, '.fig', svg(1168, 440, o)); late(root, step, u);
}

function drawOrder(root, step, u) {
  // the pair (3, 6) stays on the upper hyperbola; the pair (5, 3) can go below c Delta t = 0
  const p = plane(560, 500, [-7.4, 7.4], [-4.1, 9.114]), f1 = step < 1 ? keys(u, [[0.71, 0], [0.84, Math.atanh(0.5)]]) : step > 1 ? Math.atanh(0.5) : keys(u, [[0.04, Math.atanh(0.5)], [0.28, 1.5], [0.6, -0.45], [0.82, Math.atanh(0.5)]]), v = boost(Math.tanh(f1), FLASH);
  const f2 = step < 2 ? 0 : keys(u, [[0.45, 0], [0.57, Math.atanh(0.6)], [0.8, Math.atanh(0.6)], [0.91, Math.atanh(0.8)]]), w = boost(Math.tanh(f2), EV2), s2 = step < 2 ? 0 : go(u, 0.13, 0.19);
  let o = area(p, [[-8, 0], [8, 0], [8, -5], [-8, -5]], C.r, `fill-opacity="${step < 1 ? 0 : n2(0.09 * (step > 1 ? 1 : go(u, 0.05, 0.12)))}"`) + axes(p, 'Δ/x/′', '/c/Δ/t/′', 1);
  if (step > 0) o += text(16, p.Y(0) + 32, 'event 2 is earlier', C.r, 19, 'start');
  o += hyp(p, Math.sqrt(27), C.g, 3, `opacity="${step < 1 ? n2(go(u, 0.58, 0.64)) : 1}"`) + parts(p, v, step > 1 ? 1 - s2 : 1) + arrow(p, 0, 0, ...v, C.acc, 5.5, step > 1 ? 1 - 0.6 * s2 : 1);
  if (step > 1) o += G(s2, hyp(p, 4, C.o, 3, '', true) + parts(p, w) + arrow(p, 0, 0, ...w, '#ffffff', 5.5));
  put(root, '.fig', svg(560, 500, o));
  const q = step > 1 ? w : v, b = Math.tanh(step > 1 ? f2 : f1); say(root, '.r-b', fx(b)); say(root, '.r-t', fx(q[1]) + ' m'); say(root, '.r-x', fx(q[0]) + ' m');
  root.querySelector('.r-t').style.color = q[1] < -0.005 ? C.r : C.b; late(root, step, u);
}

// a clock that moves out and back with v = 0.9 c sin(2 pi t / 10): x(t), and its proper time by Simpson's rule
const VM = 0.9, PER = 10, vel = t => VM * Math.sin(TAU * t / PER), wl = t => VM * PER / TAU * (1 - Math.cos(TAU * t / PER));
const TAUS = (() => { const n = 400, h = PER / n, q = [0], r = t => Math.sqrt(1 - vel(t) ** 2); for (let i = 0; i < n; i++) q.push(q[i] + h / 6 * (r(i * h) + 4 * r((i + 0.5) * h) + r((i + 1) * h))); return q; })();
const tauAt = t => { const k = clamp(t / PER) * 400, i = Math.min(399, Math.floor(k)); return lerp(TAUS[i], TAUS[i + 1], k - i); };
const tAt = s => { let a = 0, b = PER; for (let i = 0; i < 30; i++) { const c = (a + b) / 2; if (tauAt(c) < s) a = c; else b = c; } return a; };
const TICK = Array.from({ length: 7 }, (_, k) => tAt(k + 1));
function dial(x, y, r, s, c, name) {
  let o = `<circle cx="${x}" cy="${y}" r="${r}" fill="#1a2032" stroke="${c}" stroke-width="4"/>`;
  for (let k = 0; k < 10; k++) { const a = k * TAU / 10; o += line(PX, x + (r - 12) * Math.sin(a), y - (r - 12) * Math.cos(a), x + (r - 5) * Math.sin(a), y - (r - 5) * Math.cos(a), C.ink3, 2.5); }
  const a = s * TAU / 10; return o + arrow(PX, x, y, x + (r - 18) * Math.sin(a), y - (r - 18) * Math.cos(a), c, 5) + dot(PX, x, y, c, 6, '') + text(x, y + r + 28, name, C.ink2, 19) + mth(x + r + 18, y + 11, s.toFixed(2) + ' s', c, 30, 'start');
}
function drawClock(root, step, u) {
  // two clocks leave one event and meet again at another one; beads mark every second of their own time
  const p = plane(290, 500, [-1.5, 4.996], [-0.6, 10.6]), T = step < 1 ? 6.2 * seg(u, 0.05, 1) : u < 0.24 ? lerp(6.2, 10, seg(u, 0, 0.24)) : 10, q = []; for (let k = 0; k <= 80; k++) q.push([wl(T * k / 80), T * k / 80]);
  const s = tauAt(T); let o = grid(p) + mth(276, p.Y(0) - 12, '/x/', C.o, 24, 'end') + mth(p.X(0) - 18, 34, '/ct/', C.b, 24, 'end');
  o += line(p, 0, 0, 0, T, C.ink, 5) + path(p, q, C.acc, 5); for (let k = 1; k <= T + 1e-9; k++) o += dot(p, 0, k, C.ink, 7); TICK.forEach(z => { if (z <= T) o += dot(p, wl(z), z, C.acc, 7); });
  o += dot(p, 0, 0, C.g, 9) + dot(p, 0, T, C.ink, 9) + dot(p, wl(T), T, C.acc, 9) + (T >= 10 ? dot(p, 0, 10, C.g, 11) : '');
  let d = dial(88, 116, 68, T, C.ink, 'clock at rest') + dial(88, 344, 68, s, C.acc, 'moving clock');
  d += text(174, 164, 'proper time', C.ink3, 18, 'start') + text(174, 392, 'proper time τ', C.ink3, 18, 'start');
  figs(root, svg(290, 500, o), svg(300, 500, d)); say(root, '.r-v', T >= 10 ? '0.00 c' : fx(Math.abs(vel(T))) + ' c'); say(root, '.r-g', gam(T >= 10 ? 0 : vel(T)).toFixed(2)); late(root, step, u);
}

function drawU(root, step, u) {
  // step 0: two four-vectors go through the same boosts; then U = (gamma c, gamma v) for growing speed, in units of c
  const p = plane(500, 500, [-1.45, 3.75], [-0.8, 4.4]); let o = axes(p, step < 1 ? 'space part' : '/U/^{1}', step < 1 ? 'time part' : '/U/^{0}', 1, 0, true);
  if (step < 1) {
    const b = Math.tanh(keys(u, [[0.14, 0], [0.32, -0.75], [0.54, 0.55], [0.68, 0]])), x = boost(b, [0.7, 1.4]), a = boost(b, [0.35, 2.8]), h = go(u, 0.7, 0.77);
    o += G(h, hyp(p, Math.sqrt(1.4 ** 2 - 0.7 ** 2), C.g, 3) + hyp(p, Math.sqrt(2.8 ** 2 - 0.35 ** 2), C.g, 3)) + arrow(p, 0, 0, ...a, C.acc, 5.5) + arrow(p, 0, 0, ...x, C.ink, 5.5) + tip(p, a, '/A/', C.acc, 22) + mth(p.X(x[0]) + 34, p.Y(x[1]) + 30, 'Δ/x/', C.ink, 24);
    put(root, '.fig', svg(500, 500, o)); return;
  }
  const f = step < 2 ? keys(u, [[0, 0], [0.68, 0], [0.8, Math.atanh(0.6)]]) : keys(u, [[0.02, Math.atanh(0.6)], [0.24, Math.atanh(0.95)], [0.42, Math.atanh(0.95)], [0.56, Math.atanh(-0.75)], [0.68, Math.atanh(0.6)]]), b = Math.tanh(f), k = step > 1 ? 1 : keys(u, [[0.04, 0.3], [0.26, 1]]), v = [k * Math.sinh(f), k * Math.cosh(f)], h = step < 2 ? 0 : go(u, 0.44, 0.52);
  o += G(h, hyp(p, 1, C.g, 3.5)) + parts(p, v) + arrow(p, 0, 0, ...v, C.acc, 6) + G(step > 1 ? 1 : go(u, 0.22, 0.28), mth(p.X(v[0]) + lerp(-26, 26, go(f, -0.4, 0)), p.Y(v[1]) + 34, '/U/', C.acc, 28));
  put(root, '.fig', svg(500, 500, o)); say(root, '.r-b', fx(b) + ' c'); say(root, '.r-t', fx(v[1]) + ' c'); say(root, '.r-x', fx(v[0]) + ' c'); put(root, '.r-u', '1.00 c²'); late(root, step, u);
}

function drawRapidity(root, step, u) {
  // equal steps of ln 2 on the scale of the rapidity, and the speeds beta = tanh(phi) below them
  const x0 = 74, L = 1000, P = f => x0 + f / 3 * L, B = b => x0 + b * L, ya = 118, yb = 300, L2 = Math.LN2, n = step < 1 ? go(u, 0.68, 0.82) : 1 + go(u, 0.28, 0.38) + go(u, 0.83, 0.89) + go(u, 0.9, 0.96); let o = '';
  o += line(PX, x0, ya, x0 + L + 26, ya, '#4a5268', 3) + line(PX, x0, yb, x0 + L, yb, '#4a5268', 3); for (let k = 0; k <= 30; k++) o += line(PX, P(k / 10), ya, P(k / 10), ya + (k % 5 ? 6 : 12), '#4a5268', 2); for (let k = 0; k <= 10; k++) o += line(PX, B(k / 10), yb - 12, B(k / 10), yb, '#4a5268', 2);
  o += mth(x0 - 30, ya + 8, '/ϕ/', C.acc, 30) + mth(x0 - 30, yb + 8, '/β/', C.g, 30) + line(PX, B(1), yb - 34, B(1), yb + 30, C.y, 3.5) + mth(B(1) + 14, yb + 12, '1 : light', C.y, 22, 'start') + [[P(0), ya + 36, '0'], [P(3), ya + 36, '3'], [B(0), yb + 36, '0']].map(q => mth(q[0], q[1], q[2], C.ink3, 21)).join('');
  for (let k = 0; k < 4; k++) {
    const s = clamp(n - k); if (s <= 0) continue; const f0 = k * L2, f = (k + s) * L2, col1 = C.acc;
    const hop = (a, b, y, h, c) => { const q = []; for (let i = 0; i <= 24; i++) q.push([lerp(a, b, i / 24), y - 4 * h * (i / 24) * (1 - i / 24)]); return path(PX, q, c, 4); };
    o += hop(P(f0), P(f), ya, 46, col1) + hop(B(Math.tanh(f0)), B(Math.tanh(f)), yb, 40 * Math.min(1, (Math.tanh(f0 + L2) - Math.tanh(f0)) * 4), C.g) + line(PX, P(f), ya + 52, B(Math.tanh(f)), yb - 14, C.ink3, 1.6, DASH) + dot(PX, P(f), ya, C.acc, 8) + dot(PX, B(Math.tanh(f)), yb, C.g, 8);
    if (s >= 1) o += mth(P(f), ya + 42, k ? `${k + 1} ln 2` : 'ln 2', C.acc, 23) + (k < 3 ? mth(B(Math.tanh(f)) + (k === 2 ? -14 : 0), yb + 38, ['0.600', '0.882', '0.969'][k], C.g, 23) : '');
  }
  put(root, '.fig', svg(1168, 360, o)); late(root, step, u);
}

const EP = (p, v, c, wd = 5.5, from = [0, 0], op = 1) => arrow(p, ...from, from[0] + v[0], from[1] + v[1], c, wd, op);   // an arrow [pc, E]
function drawShell(root, step, u) {
  // E upwards, pc to the right, in MeV; rest energy 300
  const p = plane(500, 500, [-240, 700], [-90, 850]), f = step < 1 ? 0.35 : step > 1 ? keys(u, [[0.02, Math.atanh(0.8)], [0.2, 0]]) : keys(u, [[0.56, 0.35], [0.74, Math.atanh(0.8)]]), k = step < 1 ? keys(u, [[0.04, 110], [0.2, 300]]) : 300, v = [k * Math.sinh(f), k * Math.cosh(f)];
  let o = axes(p, '/pc/', '/E/', 100), n = step < 1 ? 0 : step > 1 ? 1 - go(u, 0, 0.06) : go(u, 0.8, 0.86), ph = step < 2 ? 0 : go(u, 0.48, 0.56), r = step < 2 ? 0 : go(u, 0.24, 0.32);
  if (step > 0) o += G(step > 1 ? 1 : go(u, 0.16, 0.26), hyp(p, 300, C.g, 3.5));
  o += G(ph, line(p, 0, 0, 900, 900, C.y, 2, DASH) + arrow(p, 0, 0, 480, 480, C.y, 5.5) + mth(p.X(480) + 20, p.Y(480) + 26, 'photon', C.y, 22, 'start'));
  o += parts(p, v) + arrow(p, 0, 0, ...v, C.acc, 6) + G(step < 1 ? 1 : 1 - r, mth(p.X(v[0]) + 14, p.Y(v[1]) + 26, '/p/', C.acc, 27, 'start')) + G(n, mth(p.X(-14), p.Y(500) + 8, '500', C.b, 24, 'end') + mth(p.X(400), p.Y(0) + 30, '400', C.o, 24)) + G(r, mth(p.X(-14), p.Y(300) + 32, '300', C.g, 26, 'end'));
  put(root, '.fig', svg(500, 500, o)); late(root, step, u);
}

/** Particles on a track, seen from one frame: before and after the event at the time 0. Each one is [speed, colour, radius, sign]. */
function track(w, h, tm, before, after, label = '') {
  const y = h / 2 + 4, x0 = w / 2, s = w * 0.42, list = tm < 0 ? before : after, boom = tm < 0 ? 0 : clamp(1 - tm / 0.25); let o = line(PX, 24, y, w - 24, y, '#39415a', 2);
  if (boom > 0) o += `<circle cx="${x0}" cy="${y}" r="${n2(24 + 40 * (1 - boom))}" fill="none" stroke="#ffffff" stroke-width="3" opacity="${n2(boom)}"/>`;
  list.forEach(([v, c, r]) => { const x = x0 + s * v * tm; o += dot(PX, x, y, c, r, `stroke="${C.bg}" stroke-width="3"`) + (Math.abs(v) > 0.02 ? arrow(PX, x + Math.sign(v) * (r + 5), y, x + Math.sign(v) * (r + 5) + v * 62, y, c, 3.5) : ''); });
  return svg(w, h, o + text(w - 18, h - 14, label, C.ink3, 18, 'end'));
}
const PAR = '#ffffff', D1 = C.acc, D2 = '#6fd3e8';   // the parent, and its two daughters
function drawDecay(root, step, u) {
  // parent (0, M), daughters (+-p, M/2) with p^2 = (M/2)^2 - 400^2, head to tail
  const p = plane(500, 500, [-560, 560], [-60, 1060]), Mm = step < 2 ? 1000 : lerp(1000, 800, go(u, 0.04, 0.33)), pc = Math.sqrt(Math.max(0, (Mm / 2) ** 2 - 160000)), low = step < 2 ? 0 : go(u, 0.66, 0.74), M1 = Mm - 100 * low;
  let o = axes(p, '/pc/', '/E/', 100, 8); const s1 = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.44, 0.54), s2 = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.7, 0.82);
  if (step < 1) {   // a sum in general: three arrows, head to tail, and their total; then the same sum in other frames
    const b = Math.tanh(keys(u, [[0.58, 0], [0.7, -0.4], [0.86, 0.3], [0.97, 0]])), a = [[140, 330], [-210, 380], [110, 200]].map(v => boost(b, v)), k = [go(u, 0.3, 0.37), go(u, 0.37, 0.43), go(u, 0.43, 0.49)]; let q = [0, 0]; a.forEach((v, i) => { o += EP(p, scl(v, k[i]), [D1, D2, '#e59ad0'][i], 5, q); q = add(q, v); }); o += arrow(p, 0, 0, ...q, PAR, 5.5, go(u, 0.49, 0.55));
    figs(root, svg(500, 500, o)); late(root, step, u); return;
  }
  o += G(s1, hyp(p, 400, C.ink3, 2.2)) + (low < 1 ? arrow(p, 0, 0, 0, Mm, PAR, 7, 1 - low) : '') + (low > 0 ? arrow(p, 0, 0, 0, M1, C.r, 7, low) : '');
  const e = lerp(0, 1, s2), P = pc, off = pc < 12 ? 9 : 0, op = 1 - low;   // at the threshold both arrows are vertical: draw them side by side
  o += arrow(p, off, 0, lerp(0, P, e) + off, Mm / 2, D1, 5.5, s1 * op) + arrow(p, lerp(0, P, e) - off, Mm / 2, -off, Mm, D2, 5.5, s1 * op) + G(s2 * op * go(pc, 40, 100), mth(p.X(P * 0.55) + 34, p.Y(Mm / 4) + 16, '/p/_{1}', D1, 27) + mth(p.X(P * 0.55) + 34, p.Y(Mm * 0.75) + 2, '/p/_{2}', D2, 27) + line(p, P, 0, P, Mm / 2, C.b, 2.5, DASH));
  o += mth(p.X(-20), p.Y(M1) + 8, n2(M1).slice(0, -3), low > 0.5 ? C.r : PAR, 25, 'end') + (low > 0 ? '' : '') + G(step > 1 ? 1 - go(u, 0, 0.05) : s2, mth(p.X(300), p.Y(0) + 26, '300', C.o, 23)) + G(low, mth(p.X(22), p.Y(400) + 32, '400', C.ink2, 22, 'start') + mth(p.X(56), p.Y(800) + 8, '800 needed', C.ink2, 22, 'start') + line(p, -40, 800, 40, 800, C.ink2, 3));
  const tm = step < 2 ? (u - 0.26) * 1.0 : 0.74, v = 2 * pc / Mm;
  figs(root, svg(500, 500, o), step < 2 ? track(628, 96, tm, [[0, PAR, 17]], [[0.6, D1, 12], [-0.6, D2, 12]], 'rest frame of the parent') : track(628, 96, low > 0.5 ? -1 : tm, low > 0.5 ? [[0, C.r, 14]] : [[0, PAR, 17]], [[v, D1, 12], [-v, D2, 12]], low > 0.5 ? 'no decay' : 'the same moment after each decay')); late(root, step, u);
}

function drawLab(root, step, u) {
  // the parent's frame moves at +0.6 c in the lab: (E, pc) of every arrow by the inverse transformation
  const p = plane(500, 500, [-400, 1180], [-130, 1450]), B = step < 1 ? 0.6 * go(u, 0.1, 0.48) : 0.6, a = boost(-B, [300, 500]), b = boost(-B, [-300, 500]), t = add(a, b), n = step < 1 ? go(u, 0.58, 0.64) : 1, n1 = step < 1 ? go(u, 0.88, 0.93) : 1, h = step < 1 ? 0 : go(u, 0.29, 0.35), back = step < 1 ? 0 : go(u, 0.33, 0.44);
  let o = axes(p, '/pc/', '/E/', 100, 8) + hyp(p, 400, C.ink3, 2.2) + G(h, hyp(p, 1000, C.g, 3.5)) + arrow(p, 0, 0, ...t, PAR, 6.5) + arrow(p, 0, 0, ...a, D1, 5.5) + arrow(p, ...a, ...t, D2, 5.5);
  const g = Math.atanh(0.6) * (1 - back), m0 = [1000 * Math.sinh(g), 1000 * Math.cosh(g)];
  o += G(n * (step < 1 ? 1 : 1 - go(u, 0, 0.06)), line(p, ...a, a[0], 0, C.b, 2.5, DASH) + line(p, ...a, 0, a[1], C.o, 2.5, DASH) + mth(p.X(-20), p.Y(a[1]) + 8, '850', C.b, 23, 'end') + mth(p.X(750), p.Y(0) + 26, '750', C.o, 23)) + G(n1, mth(p.X(a[0]) + 16, p.Y((a[1] + t[1]) / 2) + 8, '400', D2, 23, 'start'));
  o += (step > 0 ? G(go(u, 0.04, 0.1), mth(p.X(570), p.Y(1310), '(750, 1250)', PAR, 21)) : '') + G(h, dot(p, ...m0, C.g, 10)) + G(step < 1 ? 0 : go(u, 0.44, 0.49), mth(p.X(-20), p.Y(1000) + 32, '1000', C.g, 25, 'end'));
  const tm = step < 1 ? lerp(-0.75, 0.75, seg(u, 0.4, 1)) : 0.75; figs(root, svg(500, 500, o), track(628, 96, tm, [[0.6, PAR, 17]], [[15 / 17, D1, 12], [0, D2, 12]], `laboratory frame, parent at ${fx(B)} c`)); late(root, step, u);
}

const mass = (E1, m1, m2) => Math.sqrt(m1 * m1 + m2 * m2 + 2 * m2 * E1);
function drawCollision(root, step, u) {
  // projectile of rest energy 600 and energy E1 hits a particle at rest with rest energy 700
  const p = plane(480, 500, [-560, 1321.6], [-80, 1880]), E1 = step < 2 ? 1000 : keys(u, [[0.02, 1000], [0.13, 600], [0.42, 600], [0.6, 1000]]), P1 = Math.sqrt(Math.max(0, E1 * E1 - 360000)), a = [P1, E1], t = [P1, E1 + 700], Mc = mass(E1, 600, 700);
  const s1 = step < 1 ? go(u, 0.17, 0.25) : 1, s2 = step < 1 ? go(u, 0.42, 0.5) : 1, s3 = step < 1 ? go(u, 0.54, 0.61) : 1, h = step < 1 ? go(u, 0.77, 0.81) : 1, bk = step < 1 ? go(u, 0.8, 0.9) : 1, g = Math.atanh(P1 / (E1 + 700)) * (1 - bk), m0 = [Mc * Math.sinh(g), Mc * Math.cosh(g)], on = step < 1 ? go(u, 0.9, 0.95) : 1;
  let o = axes(p, '/pc/', '/E/', 200, 8) + G(h, hyp(p, Mc, C.g, 3.5)) + arrow(p, 0, 0, ...a, D1, 5.5, s1) + arrow(p, ...a, ...t, D2, 5.5, s2) + arrow(p, 0, 0, ...t, PAR, 6, s3) + G(h, dot(p, ...m0, C.g, 10)) + G(on, mth(p.X(-30), p.Y(Mc) + 32, Mc.toFixed(0), C.g, 26, 'end'));
  if (step < 2) o += G(s1 * (step > 0 ? 1 - go(u, 0, 0.06) : 1), mth(p.X(a[0]) + 14, p.Y(a[1]) + 24, '(800, 1000)', D1, 21, 'start')) + G(s2 * (step > 0 ? 1 - go(u, 0, 0.06) : 1), mth(p.X(a[0]) + 14, p.Y(1330), '700', D2, 22, 'start')) + G(s3, mth(p.X(t[0]) + 14, p.Y(t[1]) + 22, '(800, 1700)', PAR, 21, 'start'));
  if (step === 1) { const q = go(u, 0.24, 0.33), r = go(u, 0.38, 0.47); o += G(q, hyp(p, 600, C.ink3, 2) + line(p, -400, 0, -400, 600 * q, D1, 12, 'style="stroke-linecap:butt"') + mth(p.X(-360), p.Y(300) + 8, '600', D1, 22, 'start')) + G(r, line(p, -400, 600, -400, 600 + 700 * r, D2, 12, 'style="stroke-linecap:butt"') + mth(p.X(-360), p.Y(1000) + 8, '700', D2, 22, 'start') + mth(p.X(-400), p.Y(1300) - 14, '1300', C.r, 24)); }
  if (step === 2) { const n = go(u, 0.3, 0.38); o += G(n, line(p, -260, 1500, 330, 1500, C.ink, 2.5, DASH)); }
  figs(root, svg(480, 500, o), step < 1 ? track(648, 110, lerp(-1.02, 0.95, seg(u, 0.14, 0.9)), [[0.8, D1, 15], [0, D2, 17]], [[8 / 17, PAR, 21]], 'laboratory frame') : ''); say(root, '.r-k', (E1 - 600).toFixed(0)); say(root, '.r-m', Mc.toFixed(0)); say(root, '.r-f', (Mc - 1300).toFixed(0)); root.querySelector('.r-m').style.color = Mc > 1499.5 ? C.g : C.ink; late(root, step, u);
}

function drawQuestion(root, step, u) {
  const p = plane(480, 440, [-780, 1660], [-120, 2116.7]), a = [1200, 1500], t = [1200, 2000], h = step < 1 ? 0 : go(u, 0.36, 0.42), g = Math.atanh(0.6) * (1 - go(step < 1 ? 0 : u, 0.4, 0.5)), s = step < 1 ? 0 : go(u, 0.02, 0.1), n = step < 1 ? 0 : go(u, 0.48, 0.53);
  let o = axes(p, '/pc/', '/E/', 200, 8) + G(h, hyp(p, 1600, C.g, 3.5)) + arrow(p, 0, 0, ...a, D1, 5.5) + arrow(p, ...a, ...t, D2, 5.5) + arrow(p, 0, 0, ...t, PAR, 6, s) + G(h, dot(p, 1600 * Math.sinh(g), 1600 * Math.cosh(g), C.g, 10)) + G(n, mth(p.X(-36), p.Y(1600) + 32, '1600', C.g, 26, 'end')) + mth(p.X(660), p.Y(700) + 20, '/p/_{1}', D1, 26) + mth(p.X(1270), p.Y(1750) + 10, '/p/_{2}', D2, 26, 'start');
  put(root, '.fig', svg(480, 440, o)); late(root, step, u);
}

const DS2 = R`(\Delta s)^2`, tcol = s => col(C.b, s), xcol = s => col(C.o, s);
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(5, 'Four-vectors', 'The number that every observer agrees on', 'Special Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'Welcome to this class on four-vectors. Two observers in relative motion disagree about times and distances. What do they agree on? One number is the same for both. The same idea ties energy, momentum and mass together.' }],
  },
  {
    id: 'same', chapter: 'What stays the same?', draw: drawSame,
    html: head(1, 'What stays the same?') + `<div class="stack tight" style="gap:16px"><div class="two" style="gap:36px">
        <div style="display:flex;gap:20px"><div class="fig"></div><div class="readout" style="flex:1;grid-template-columns:1fr;align-content:center">${box(m('x'), 'r-x', C.o)}${box(m('y'), 'r-y', C.b)}${box(m('x^2 + y^2'), 'r-l', C.g)}</div></div>
        <div data-s="1"><div style="display:flex;gap:20px"><div class="fig"></div><div class="readout" style="flex:1;grid-template-columns:1fr;align-content:center">${box(m(R`\Delta x`), 's-x', C.o)}${box(m(R`c\Delta t`), 's-t', C.b)}${box(m(R`(c\Delta t)^2 - (\Delta x)^2`), 's-l', C.g)}</div></div></div></div>
        <div data-s="2" class="card thm"><div style="display:flex;align-items:center;justify-content:space-between;gap:20px"><div class="tag" style="margin:0">Squared interval</div>${M(R`${col(C.g, DS2)} = ${tcol(R`(c\Delta t)^2`)} - ${xcol(R`(\Delta x)^2 - (\Delta y)^2 - (\Delta z)^2`)}`, 25)}<p class="small soft">here: time has the plus sign</p></div></div></div>`,
    steps: [
      { anim: true, say: 'First, turn an arrow in the plane. Its two components change. But x squared plus y squared does not. It is the squared length, so the tip stays on a circle.' },
      { anim: true, say: 'Now take two events, say two flashes. Plot c delta t upwards, and delta x to the right. Another inertial frame finds other numbers. But c delta t squared, minus delta x squared, stays the same. So the tip stays on a hyperbola.' },
      { say: 'This is the squared interval between the two events. In three dimensions, delta y squared and delta z squared are subtracted too. Here time has the plus sign. Some books use the opposite signs, so check first.' },
    ],
  },
  {
    id: 'area', chapter: 'Why it stays the same', draw: drawArea,
    html: head(1, 'Why it stays the same') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        ${M(R`\begin{aligned}${tcol(R`c\Delta t'`)} &= \gamma\,(c\Delta t - \beta\,\Delta x)\\ ${xcol(R`\Delta x'`)} &= \gamma\,(\Delta x - \beta\,c\Delta t)\end{aligned}`)}
        <div><div data-at="0:0.54">${M(R`c\Delta t' - \Delta x' = \gamma(1 + \beta)\,(c\Delta t - \Delta x)`, 24)}</div><div data-at="0:0.78">${M(R`c\Delta t' + \Delta x' = \gamma(1 - \beta)\,(c\Delta t + \Delta x)`, 24)}</div></div>
        <div data-s="1" data-at="1:0.76">${M(R`\gamma^2(1 + \beta)(1 - \beta) = \gamma^2(1 - \beta^2) = 1`, 24)}</div>
        <div data-s="1" class="readout" style="grid-template-columns:repeat(3,1fr)">${box(m(R`\beta`), 'r-b')}${box(m(R`c\Delta t'`), 'r-t', C.b)}${box(m(R`\Delta x'`), 'r-x', C.o)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Why? Take the Lorentz transformation, to a frame with speed beta times c along x. Subtract the second line from the first. Then c delta t minus delta x just gets a factor. Add the two lines, and c delta t plus delta x gets another one.' },
      { anim: true, say: 'So draw a rectangle with these two sides. Its area is c delta t squared, minus delta x squared. When the speed of the frame changes, one side grows and the other shrinks. But the two factors multiply to one, so the area never changes.' },
      { anim: true, say: 'For our two flashes, there is one frame where the rectangle is a square. There, delta x is zero. Both flashes happen at the same place, and the interval is pure time.' },
    ],
  },
  {
    id: 'race', chapter: 'Three kinds of separation', draw: drawRace,
    html: head(1, 'Three kinds of separation') + `<div class="stack tight" style="gap:18px"><div class="fig"></div><p data-s="1" data-at="1:0.85" class="center soft">The sign of ${m(DS2)}, and so the name, is the same in every inertial frame.</p></div>`,
    steps: [
      { anim: true, say: 'What does the sign mean? Let light race to the second event. Here the light gets there first. The squared interval is positive, and we call it timelike. A clock slower than light can be present at both events.' },
      { anim: true, say: 'Here the light arrives exactly on time. The squared interval is zero: lightlike. Here the light is too late. The squared interval is negative: spacelike. No clock can be present at both events. All inertial frames agree on this.' },
    ],
  },
  {
    id: 'order', chapter: 'Which event came first?', draw: drawOrder,
    html: head(1, 'Which event came first?') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        <div data-u="2"><div data-at="0:0.2">${M(R`c\Delta t = 6.00\,\text{m}, \qquad \Delta x = 3.00\,\text{m}`, 24)}</div><div data-at="0:0.52">${M(R`${DS2} = 36.0 - 9.00 = ${col(C.g, R`27.0\,\text{m}^2`)}`, 24)}</div><div data-at="0:0.9">${M(R`\Delta\tau = \sqrt{27.0\,\text{m}^2}\,/\,c = 17.3\,\text{ns}`, 24)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.17">${M(R`c\Delta t = 3.00\,\text{m}, \qquad \Delta x = 5.00\,\text{m}`, 24)}</div><div data-at="2:0.38">${M(R`${DS2} = 9.00 - 25.0 = ${col(C.o, R`-16.0\,\text{m}^2`)}`, 24)}</div></div>
        <div class="readout" style="grid-template-columns:repeat(3,1fr)">${box(`frame ${m(R`\beta`)}`, 'r-b')}${box(m(R`c\Delta t'`), 'r-t', C.b, false, 26)}${box(m(R`\Delta x'`), 'r-x', C.o, false, 26)}</div>
        <div data-s="1"><div data-at="1:0.6">${card('Timelike', '<p>The same order in every inertial frame.</p>', 'ok')}</div></div>
        <div data-s="2"><div data-at="2:0.86">${card('Spacelike', '<p>The order depends on the frame.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now with numbers. The second flash comes twenty nanoseconds after the first, three metres away. In that time, light travels six metres. Thirty-six minus nine is twenty-seven: timelike. In the frame where both flashes happen at one place, a clock there measures only seventeen point three nanoseconds.' },
      { anim: true, say: 'Other frames move the point along the hyperbola, but never below zero. So all inertial frames agree which flash came first.' },
      { anim: true, say: 'A spacelike pair is different. Let c delta t be three metres, and delta x five metres. In a frame at zero point six c, the two events happen at the same time, four metres apart. At zero point eight c, their order is reversed.' },
    ],
  },
  {
    id: 'clock', chapter: 'Proper time along a path', draw: drawClock,
    html: head(2, 'Proper time along a path') + `<div class="cols" style="gap:28px"><div class="col"><div class="fig"></div></div><div class="col"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-at="0:0.46">${M(R`d\tau = \frac{dt}{\gamma}, \qquad \gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`)}</div>
        <div class="readout" data-at="0:0.5">${box('speed of the moving clock', 'r-v')}${box(m(R`\gamma`), 'r-g')}</div>
        <div data-s="1"><div data-at="1:0.54">${card('Between the same two events', '<p>The clock that moves at constant velocity records the most time.</p>', 'thm')}</div></div>
        <div data-s="1"><div data-at="1:0.78">${card('Warning', `<p>${m(R`\Delta\tau = \sqrt{(\Delta s)^2}/c`)} holds only for constant velocity.</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Next, follow one moving clock. It shows its own time, the proper time tau. While our time grows by d t, the clock advances by d t divided by gamma. And gamma depends on its speed at that moment.' },
      { anim: true, say: 'The two clocks start together, and they meet again. The clock at rest has recorded ten seconds, the other one only seven and a half. So proper time belongs to a path, not just to two events. The squared interval gives it only for constant velocity.' },
    ],
  },
  {
    id: 'velocity', chapter: 'The four-velocity', draw: drawU,
    html: head(2, 'The four-velocity') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-u="1">${card('Four-vector', `<p>Four numbers ${m(R`A^\mu = (A^0, A^1, A^2, A^3)`)} that change from frame to frame like ${m(R`(c\Delta t, \Delta x, \Delta y, \Delta z)`)}.</p>`, 'thm')}</div>
        <div data-u="1"><div data-at="0:0.66">${card('Invariant', M(R`A\cdot A = (A^0)^2 - (A^1)^2 - (A^2)^2 - (A^3)^2`, 23), 'ok')}</div></div>
        <div data-s="1" data-gone><div style="display:flex;justify-content:center;gap:0 12px;align-items:center"><div data-at="1:0.06">${M(R`U^\mu = \frac{dx^\mu}{d\tau}`)}</div><div data-at="1:0.4">${M(R`= (${tcol(R`\gamma c`)},\ ${xcol(R`\gamma\mathbf{v}`)})`)}</div></div></div>
        <div data-s="1" data-gone><div class="readout" data-at="1:0.66">${box('velocity', 'r-b', C.ink, true)}${box(m(R`U^0 = \gamma c`), 'r-t', C.b)}${box(m(R`U^1 = \gamma v`), 'r-x', C.o)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.26">${card('Theorem', M(R`U\cdot U = \gamma^2c^2 - \gamma^2v^2 = ${col(C.g, 'c^2')}`), 'thm')}</div></div>
        <div data-s="2" data-gone><p class="center soft" data-at="2:0.66">For light, ${m(R`d\tau = 0`)}: no four-velocity.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'We can now define a four-vector: four numbers that change from frame to frame in the same way as c delta t, delta x, delta y and delta z. So its square, with the same signs, is the same in every inertial frame.' },
      { anim: true, say: 'Divide the steps along a path by the proper time, and you get the four-velocity, U. Its time part is gamma c, and its space part is gamma v. At zero point six c, they are five quarters and three quarters of c.' },
      { anim: true, say: 'As the speed grows, both parts grow. But the square of U is always c squared, so the tip never leaves this hyperbola. Light has no four-velocity, because no proper time passes along its path.' },
    ],
  },
  {
    id: 'rapidity', chapter: 'Speeds that add', draw: drawRapidity,
    html: head(2, 'Speeds that add') + `<div class="stack tight" style="gap:18px"><div class="fig"></div>
        <div class="two"><div data-at="0:0.24">${card('Rapidity', M(R`\beta = \tanh\phi, \quad \gamma = \cosh\phi, \quad \gamma\beta = \sinh\phi`, 24), 'thm', 'style="height:100%"')}</div><div data-s="1"><div data-at="1:0.46" style="height:100%">${card('Two boosts at 0.600 c', M(R`\beta = \frac{0.600 + 0.600}{1 + 0.600 \times 0.600} = \frac{15}{17} \approx 0.882`, 24), 'ok', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'For a circle we use the angle. For the hyperbola there is the rapidity, phi, and beta is its hyperbolic tangent. At a speed of zero point six c, it is the natural log of two.' },
      { anim: true, say: 'Rapidities add, if the boosts are along one line. Two boosts at zero point six c give fifteen seventeenths of c, about zero point eight eight. This is the velocity addition from the last class. However many we add, beta stays below one.' },
    ],
  },
  {
    id: 'shell', chapter: 'Energy, momentum and mass', draw: drawShell,
    html: head(3, 'Energy, momentum and mass') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        ${M(R`p^\mu = m\,U^\mu = \left(${tcol(R`\frac{E}{c}`)},\ ${xcol(R`\mathbf{p}`)}\right)`)}
        <div data-u="1"><div data-at="0:0.34">${M(R`E = \gamma mc^2, \qquad \mathbf{p} = \gamma m\mathbf{v}`)}</div></div>
        <div data-u="1"><div data-at="0:0.82">${card('Warning', `<p>${m('m')} is the rest mass, the same in every frame. Do not call ${m(R`\gamma m`)} the mass.</p>`, 'warn')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.12">${card('Theorem · the mass shell', M(R`E^2 - p^2c^2 = ${col(C.g, R`(mc^2)^2`)}`, 32), 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.5">${M(R`mc^2 = 300\,\text{MeV}, \quad v = 0.800\,c, \quad \gamma = \tfrac53`, 24)}</div><div data-at="1:0.93">${M(R`500^2 - 400^2 = 300^2`, 26)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.48">${card('Photon', M(R`m = 0, \qquad E = pc`), 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Multiply the four-velocity by the mass, and you get the four-momentum. Its time part is the energy divided by c, and its space part is the momentum. So energy and momentum are two parts of one object. And m is the rest mass, the same in every frame.' },
      { anim: true, say: 'Square it. E squared minus p squared c squared is m c squared, all squared. This is the mass shell. Take a rest energy of three hundred mega electron volts, and a speed of zero point eight c. Then the energy is five hundred, and p c is four hundred.' },
      { anim: true, say: 'Follow the hyperbola down to zero momentum, and you read off the rest energy: three hundred. A photon has no mass, so E equals p c. It has energy and momentum, but no rest frame.' },
    ],
  },
  {
    id: 'decay', chapter: 'A particle decays', draw: drawDecay,
    html: head(4, 'A particle decays') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-u="1">${card('Conservation law · isolated system', M(R`\sum p^\mu_{\text{before}} = \sum p^\mu_{\text{after}}`), 'thm')}</div>
        <div data-u="1"><p class="center" data-at="0:0.56">True in one inertial frame, true in all of them:<br>the Lorentz transformation is linear.</p></div>
        <div data-s="1" data-gone class="fig"></div>
        <div data-s="1" data-u="2" data-gone>${M(R`Mc^2 = 1000\,\text{MeV} \;\longrightarrow\; 2 \text{ particles},\ mc^2 = 400\,\text{MeV}`, 22)}<div data-at="1:0.48">${M(R`E = \tfrac12 Mc^2 = ${tcol('500')}\,\text{MeV}`)}</div><div data-at="1:0.7">${M(R`pc = \sqrt{500^2 - 400^2} = ${xcol('300')}\,\text{MeV}`)}</div></div>
        <div data-s="2" data-gone>${M(R`pc = \tfrac12\sqrt{(Mc^2)^2 - 4(mc^2)^2}`)}<div data-at="2:0.5">${card('Threshold', M(R`M \ge 2m`), 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'In an isolated process, the total four-momentum is conserved. Draw it with arrows, added head to tail. If the sum is conserved in one inertial frame, it is conserved in all of them, because the Lorentz transformation is linear.' },
      { anim: true, say: 'A particle at rest, with rest energy one thousand, decays into two equal particles of rest energy four hundred. Each one gets half of the energy, five hundred. The mass shell then gives p c: three hundred. The two momenta are opposite.' },
      { anim: true, say: 'Now make the parent lighter. The new particles come out slower. At eight hundred, they are created at rest. This is the threshold. A parent with seven hundred cannot decay like this, because each new particle needs at least four hundred.' },
    ],
  },
  {
    id: 'lab', chapter: 'The same decay from the lab', draw: drawLab,
    html: head(4, 'The same decay from the lab') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div class="fig"></div>
        <div data-at="0:0.58"><p class="center small" style="color:${D1}">the particle that flies forward</p>${M(R`E = \gamma(E' + \beta\,p'c) = 1.25\,(500 + 0.6 \times 300) = ${tcol('850')}`, 22)}${M(R`pc = \gamma(p'c + \beta E') = 1.25\,(300 + 0.6 \times 500) = ${xcol('750')}`, 22)}</div>
        <div data-s="1" data-at="1:0.44">${M(R`\sqrt{1250^2 - 750^2} = ${col(C.g, '1000')}\,\text{MeV}`, 28)}</div>
        <div data-s="1"><div data-at="1:0.64">${card('Invariant mass of a system', M(R`(Mc^2)^2 = E_{\text{tot}}^2 - p_{\text{tot}}^2c^2`), 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now watch it from a laboratory where the parent moves at zero point six c. Each arrow changes, but its tip stays on its own hyperbola. One particle now has energy eight hundred and fifty, and p c seven hundred and fifty. The other, by chance, is at rest.' },
      { anim: true, say: 'The totals are twelve hundred and fifty, and seven hundred and fifty. Follow the hyperbola down: one thousand again, the rest energy of the parent. For any system, this M is the invariant mass, and all inertial frames find the same value.' },
    ],
  },
  {
    id: 'collision', chapter: 'Collisions and new particles', draw: drawCollision,
    html: head(4, 'Collisions and new particles') + `<div class="cols"><div class="col" style="width:480px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-u="1" class="fig"></div>
        <div data-u="2"><div data-at="0:0.62">${M(R`E_{\text{tot}} = 1700\,\text{MeV}, \qquad p_{\text{tot}}c = 800\,\text{MeV}`)}</div><div data-at="0:0.9">${M(R`Mc^2 = \sqrt{1700^2 - 800^2} = ${col(C.g, '1500')}\,\text{MeV}`)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.05">${card('A common mistake', M(R`600 + 700 = ${col(C.r, '1300')}\,\text{MeV}`), 'bad')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.6">${card('Two particles', M(R`M \ge m_1 + m_2 \qquad (m_1, m_2 > 0)`) + '<p class="center">equal only if they are at rest relative to each other</p>', 'thm')}</div></div>
        <div data-s="2" data-gone class="readout">${box('kinetic energy of the beam particle, MeV', 'r-k', C.ink, true)}${box(`${m('Mc^2')}, MeV`, 'r-m')}${box('available for new mass, MeV', 'r-f')}</div>
        <div data-s="2" data-gone><div data-at="2:0.78">${card('Threshold', '<p>Lab energy cannot all become mass: the products must carry the total momentum.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A collision works the same way. A particle with energy one thousand, and p c eight hundred, hits a particle at rest with rest energy seven hundred. Add the arrows. The total energy is seventeen hundred. Follow the hyperbola down: M c squared is fifteen hundred.' },
      { anim: true, say: 'A common mistake is to add the masses. The first particle has rest energy six hundred, so that would give only thirteen hundred. The invariant mass of the pair is larger than the sum, unless the two are at rest relative to each other.' },
      { anim: true, say: 'M decides what a collision can create. Suppose we want products with a total rest energy of fifteen hundred. Then the beam particle needs a kinetic energy of at least four hundred. But only two hundred becomes new mass. The rest stays as motion, because the products must carry the momentum.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:480px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Question', `<p>A particle with ${m(R`E = 1500\,\text{MeV}`)} and ${m(R`pc = 1200\,\text{MeV}`)} hits a particle at rest with rest energy ${m(R`500\,\text{MeV}`)}. Find ${m('Mc^2')}.</p>`)}
        <div data-s="1">${M(R`E_{\text{tot}} = 2000\,\text{MeV}, \qquad p_{\text{tot}}c = 1200\,\text{MeV}`)}</div>
        <div data-s="1"><div data-at="1:0.42">${M(R`Mc^2 = \sqrt{2000^2 - 1200^2} = ${col(C.g, '1600')}\,\text{MeV}`)}</div></div>
        <div data-s="1"><p class="center soft" data-at="1:0.58">sum of the rest energies: ${m(R`900 + 500 = 1400\,\text{MeV}`)}</p></div></div></div>`,
    steps: [
      { say: 'Here is one for you. A particle with energy fifteen hundred, and p c twelve hundred, hits a particle at rest with rest energy five hundred. What is M c squared? Pause the video to try it.' },
      { anim: true, say: 'The total energy is two thousand, and the total p c is twelve hundred. That gives sixteen hundred. The rest energies are nine hundred and five hundred. Their sum is smaller, as it must be.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`${DS2} = (c\Delta t)^2 - (\Delta x)^2 - (\Delta y)^2 - (\Delta z)^2`)}<p>The same in every inertial frame. Positive: timelike, zero: lightlike, negative: spacelike.</p></div>
        <div data-s="1" class="card">${M(R`U^\mu = (\gamma c,\ \gamma\mathbf{v}), \quad U\cdot U = c^2 \qquad\qquad p^\mu = (E/c,\ \mathbf{p}), \quad E^2 - p^2c^2 = (mc^2)^2`, 25)}<p>For a particle with mass; a photon has ${m('E = pc')} and no four-velocity.</p></div>
        <div data-s="2" class="card">${M(R`(Mc^2)^2 = E_{\text{tot}}^2 - p_{\text{tot}}^2c^2, \qquad M \ge m_1 + m_2`)}<p>The total four-momentum of an isolated system is conserved, and all inertial frames find the same ${m('M')}.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. Time and distance depend on the frame. The squared interval does not. Its sign tells you whether a clock, only light, or nothing can be present at both events.' },
      { say: 'Four-vectors change like the coordinates of events, and their squares are invariant. For the four-velocity the square is c squared. For the four-momentum it gives the mass.' },
      { say: 'In decays and collisions, add the four-momenta. The invariant mass tells you what can be made. The next class draws all this, and shows which events can cause which. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;
