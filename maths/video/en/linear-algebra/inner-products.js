/* Made by /videos/maths-linear-algebra/build.py from kit.js and scenes/inner-products.js: change those, not this file. */
(() => {
/* Drawing kit shared by the class videos of maths/linear-algebra (scenes/<chapter>.js).
 *
 * Figures are SVG strings, drawn again for every frame that moves. `plane` maps data coordinates to pixels of a
 * flat figure, `space` does it for a figure in three dimensions (z up, seen from azimuth az and elevation el).
 * build.py puts this file and the scenes of a chapter into one script for the browser, and preview.html loads both; in
 * node (build.py reads the narration there) the scenes load it themselves.
 */
const R = String.raw;
const C = { ink: '#edeff5', ink2: '#b7bcca', ink3: '#7d8496', rule: '#2a3040', grid: '#222838', acc: '#8a7ff0', g: '#2ac48d', o: '#f0834d', b: '#4b97f0', y: '#e3b341', r: '#ef6a8f', bg: '#131722' };

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, s) => a + (b - a) * s;
const seg = (u, a, b) => clamp((u - a) / (b - a));
const go = (u, a, b) => ease(seg(u, a, b));          // 0 before a, 1 after b, smooth between
const TAU = 2 * Math.PI, RAD = Math.PI / 180;

const mul = (M, v) => [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]];
const mix = (M, N, s) => [[lerp(M[0][0], N[0][0], s), lerp(M[0][1], N[0][1], s)], [lerp(M[1][0], N[1][0], s), lerp(M[1][1], N[1][1], s)]];
const matmul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
const rot = a => [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]];
const I2 = [[1, 0], [0, 1]];
const dotp = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const add = (a, b, k = 1) => a.map((x, i) => x + k * b[i]);
const scl = (a, k) => a.map(x => x * k);
const len = a => Math.sqrt(dotp(a, a));
const unit = a => scl(a, 1 / len(a));

function plane(w, h, xr, yr) {
  const sx = w / (xr[1] - xr[0]), sy = h / (yr[1] - yr[0]);
  return { w, h, xr, yr, X: x => (x - xr[0]) * sx, Y: y => h - (y - yr[0]) * sy };
}
const PX = { X: x => x, Y: y => y };                 // pixels as they are
function space(cx, cy, s, az, el) {
  const ca = Math.cos(az), sa = Math.sin(az), ce = Math.cos(el), se = Math.sin(el);
  return v => [cx + s * (v[0] * ca - v[1] * sa), cy - s * (v[2] * ce + (v[0] * sa + v[1] * ca) * se)];
}
let clipN = 0;
/** An SVG picture with rounded corners; everything outside its frame is cut off. */
function svg(w, h, body, bg = C.bg) {
  const id = 'k' + (clipN = (clipN + 1) % 1e6);
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${id}"><rect width="${w}" height="${h}" rx="14"/></clipPath></defs><g clip-path="url(#${id})">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}${body}</g></svg>`;
}
const n2 = x => x.toFixed(2);
function line(p, x0, y0, x1, y1, col, wd = 1, extra = '') {
  return `<line x1="${n2(p.X(x0))}" y1="${n2(p.Y(y0))}" x2="${n2(p.X(x1))}" y2="${n2(p.Y(y1))}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" ${extra}/>`;
}
const DASH = 'stroke-dasharray="7 7"';
function grid(p, step = 1, col = C.grid, axes = true) {
  let s = '';
  for (let x = Math.ceil(p.xr[0] / step) * step; x <= p.xr[1] + 1e-9; x += step) s += line(p, x, p.yr[0], x, p.yr[1], col, 1);
  for (let y = Math.ceil(p.yr[0] / step) * step; y <= p.yr[1] + 1e-9; y += step) s += line(p, p.xr[0], y, p.xr[1], y, col, 1);
  return axes ? s + line(p, p.xr[0], 0, p.xr[1], 0, '#4a5268', 1.6) + line(p, 0, p.yr[0], 0, p.yr[1], '#4a5268', 1.6) : s;
}
function arrow(p, x0, y0, x1, y1, col, wd = 4, op = 1) {
  const ax = p.X(x0), ay = p.Y(y0), bx = p.X(x1), by = p.Y(y1), L = Math.hypot(bx - ax, by - ay);
  if (L < 0.5 || op <= 0) return '';
  const ux = (bx - ax) / L, uy = (by - ay) / L, hl = Math.min(wd * 4.2, L * 0.6), hw = hl * 0.42, mx = bx - ux * hl, my = by - uy * hl;
  return `<g opacity="${op}"><line x1="${n2(ax)}" y1="${n2(ay)}" x2="${n2(bx - ux * hl * 0.8)}" y2="${n2(by - uy * hl * 0.8)}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/>`
    + `<polygon points="${n2(bx)},${n2(by)} ${n2(mx - uy * hw)},${n2(my + ux * hw)} ${n2(mx + uy * hw)},${n2(my - ux * hw)}" fill="${col}"/></g>`;
}
function path(p, pts, col, wd = 3, extra = '') {
  return `<polyline points="${pts.map(q => n2(p.X(q[0])) + ',' + n2(p.Y(q[1]))).join(' ')}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
}
function area(p, pts, fill, extra = '') { return `<polygon points="${pts.map(q => n2(p.X(q[0])) + ',' + n2(p.Y(q[1]))).join(' ')}" fill="${fill}" ${extra}/>`; }
function dot(p, x, y, col, r = 7, extra = `stroke="${C.bg}" stroke-width="3"`) { return `<circle cx="${n2(p.X(x))}" cy="${n2(p.Y(y))}" r="${r}" fill="${col}" ${extra}/>`; }
function curve(p, f, a, b, col, wd = 4, n = 160, extra = '') { const q = []; for (let i = 0; i <= n; i++) { const x = lerp(a, b, i / n); q.push([x, f(x)]); } return path(p, q, col, wd, extra); }
/** The right-angle mark at `at` between the directions d1 and d2 (data units), `s` long. */
function corner(p, at, d1, d2, s, col = C.ink2, wd = 2, extra = '') {
  const a = scl(unit(d1), s), b = scl(unit(d2), s);
  return path(p, [add(at, a), add(add(at, a), b), add(at, b)], col, wd, extra);
}
function text(x, y, s, col = C.ink, size = 20, anchor = 'middle', extra = '') {
  return `<text x="${n2(x)}" y="${n2(y)}" fill="${col}" font-size="${size}" text-anchor="${anchor}" font-family="Archivo, sans-serif" ${extra}>${s}</text>`;
}
/** Maths in a figure, in KaTeX's own fonts: *v* is a bold vector, /x/ an italic letter, _{1} and ^{2} go below and above. */
function mth(x, y, s, col = C.ink, size = 26, anchor = 'middle', extra = '') {
  const t = s.replace(/\*(\S+?)\*/g, '<tspan font-weight="700">$1</tspan>').replace(/\/([^/<>]+?)\//g, '<tspan font-family="KaTeX_Math" font-style="italic">$1</tspan>')
    .replace(/_\{(.*?)\}/g, `<tspan dy="${size * 0.22}" font-size="${size * 0.7}">$1</tspan><tspan dy="${-size * 0.22}">&#8203;</tspan>`)
    .replace(/\^\{(.*?)\}/g, `<tspan dy="${-size * 0.36}" font-size="${size * 0.7}">$1</tspan><tspan dy="${size * 0.36}">&#8203;</tspan>`);
  return `<text x="${n2(x)}" y="${n2(y)}" fill="${col}" font-size="${size}" text-anchor="${anchor}" font-family="KaTeX_Main, serif" paint-order="stroke" stroke="${C.bg}" stroke-width="6" stroke-linejoin="round" ${extra}>${t}</text>`;
}
/** A one-letter vector with a hat. */
function hat(x, y, s, col = C.ink, size = 26, extra = '') {
  const h = y - size * (/[bdfhklt]/.test(s) ? 0.8 : 0.58);
  return mth(x, y, `*${s}*`, col, size, 'middle', extra) + `<path d="M${n2(x - size * 0.2)} ${n2(h)} L${n2(x)} ${n2(h - size * 0.18)} L${n2(x + size * 0.2)} ${n2(h)}" fill="none" stroke="${col}" stroke-width="${size * 0.08}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
}
/** The label of an arrow from 0 to v: beyond its tip, `off` pixels away. */
function tip(p, v, s, col, off = 24, size = 26, from = [0, 0]) {
  const dx = p.X(v[0]) - p.X(from[0]), dy = p.Y(v[1]) - p.Y(from[1]), L = Math.hypot(dx, dy) || 1;
  return mth(p.X(v[0]) + dx / L * off, p.Y(v[1]) + dy / L * off + size * 0.3, s, col, size);
}
const put = (root, sel, html) => { const e = root.querySelector(sel); if (e) e.innerHTML = html; };
const say = (root, sel, t) => { const e = root.querySelector(sel); if (e) e.textContent = t; };
const minus = s => String(s).replace(/-/g, '−');
const fx = (x, d = 2) => minus((Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d));

// ---- the page around a figure ----
const head = (n, title) => `<div class="eyebrow"><b>${n}</b>${title}</div>`;
const esc = s => s.replace(/&(?!lt;)/g, '&amp;').replace(/</g, '&lt;');
const m = s => `<span class="m">${esc(s)}</span>`;                                              // inline formula
const M = (s, size = 0) => `<div class="M"${size ? ` style="font-size:${size}px"` : ''}>${esc(s)}</div>`;   // display formula
const col = (c, s) => R`\textcolor{${c}}{${s}}`;
const card = (tag, body, cls = '', at = '') => `<div class="card ${cls}" ${at}>${tag ? `<div class="tag">${tag}</div>` : ''}${body}</div>`;
const title = (n, h, sub) => `<div class="fig bg"></div><div class="shade"></div><div class="ttl"><div class="kicker">Maths Atlas · Linear Algebra · Chapter ${n}</div><h1>${h}</h1><p>${sub}</p></div>`;
const T = R`^{\mathsf T}`, bf = s => R`\mathbf{${s}}`;
const pm = (...rows) => R`\begin{pmatrix}` + rows.join(R`\\`) + R`\end{pmatrix}`;

if (typeof module !== 'undefined') module.exports = { R, C, clamp, ease, lerp, seg, go, TAU, RAD, mul, mix, matmul, rot, I2, dotp, add, scl, len, unit, plane, PX, space, svg, line, DASH, grid, arrow, path, area, dot, curve, corner, text, mth, hat, tip, put, say, minus, fx, head, m, M, col, card, title, T, bf, pm };

/* Class video for maths/linear-algebra/inner-products: the scenes, their narration and their drawings.
 *
 * A scene is one screen. Its `steps` are the narration, one piece of speech each; an element with data-s="k"
 * appears at step k, one with data-u="k" leaves at step k, and one with data-hl="k" is highlighted during
 * step k only. `draw(root, step, u)` redraws the scene's figure for step `step` at fraction u (0..1) of that
 * step; a step marked anim: true is redrawn on every frame, the others once.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../kit.js'));

function drawTitle(root, step, u) {
  // a vector swings over a line, and its shadow runs along the line
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), o0 = [-7, -3.4], d = unit([1, 0.09]), n = [-d[1], d[0]];
  let o = '';
  for (let k = -20; k <= 20; k++) { const a = scl(n, k), b = scl(d, k); o += line(p, a[0] - 20 * d[0], a[1] - 20 * d[1], a[0] + 20 * d[0], a[1] + 20 * d[1], '#1e2436', 1.4) + line(p, b[0] - 20 * n[0], b[1] - 20 * n[1], b[0] + 20 * n[0], b[1] + 20 * n[1], '#1e2436', 1.4); }
  const a = lerp(76, 18, 0.5 - 0.5 * Math.cos(u * TAU)) * RAD, v = add(o0, add(scl(d, 9.5 * Math.cos(a)), n, 9.5 * Math.sin(a) * 0.82)), f = add(o0, d, dotp(add(v, o0, -1), d));
  o += line(p, ...add(o0, d, -3), ...add(o0, d, 20), '#4a5268', 2.5) + line(p, ...v, ...f, C.o, 3, DASH) + corner(p, f, scl(d, -1), n, 0.32, C.ink2, 2.5) + arrow(p, ...o0, ...f, C.g, 7) + arrow(p, ...o0, ...v, C.acc, 6);
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawDot(root, step, u) {
  const p = plane(600, 500, [-4.2, 4.2], [-2.6, 4.4]), un = unit([3, 0.6]), U = scl(un, 3.3), nn = [-un[1], un[0]];
  const th = step < 1 ? 42 : u < 0.45 ? lerp(42, 90, go(u, 0.12, 0.42)) : lerp(90, 148, go(u, 0.58, 0.9)), V = add(scl(un, 3 * Math.cos(th * RAD)), nn, 3 * Math.sin(th * RAD));
  const uv = dotp(U, V), c = Math.abs(th - 90) < 0.6 ? C.y : uv > 0 ? C.g : C.r, foot = scl(un, 3 * Math.cos(th * RAD));
  let o = grid(p) + line(p, ...scl(un, -6), ...scl(un, 6), '#4a5268', 2);
  if (step > 0) o += line(p, 0, 0, ...foot, c, 9, 'opacity="0.75"') + line(p, ...V, ...foot, C.ink3, 2, DASH);
  const arc = []; for (let k = 0; k <= 40; k++) { const a = th * RAD * k / 40; arc.push(add(scl(un, 0.8 * Math.cos(a)), nn, 0.8 * Math.sin(a))); }
  o += Math.abs(th - 90) < 0.6 ? corner(p, [0, 0], un, nn, 0.45, C.y, 3) : path(p, arc, c, 3);
  const mid = add(scl(un, 1.25 * Math.cos(th * RAD / 2)), nn, 1.25 * Math.sin(th * RAD / 2));
  o += arrow(p, 0, 0, ...U, C.b, 5) + arrow(p, 0, 0, ...V, C.acc, 5) + tip(p, U, '*u*', C.b) + tip(p, V, '*v*', C.acc) + mth(p.X(mid[0]), p.Y(mid[1]) + 8, '/θ/', c, 24);
  put(root, '.fig', svg(600, 500, o));
  say(root, '.rd-t', Math.round(th) + '°'); put(root, '.rd-d', `<b style="color:${c}">${Math.abs(uv) < 0.06 ? '0' : fx(uv, 1)}</b>`);
  say(root, '.rd-k', c === C.y ? 'perpendicular: the dot product is zero' : uv > 0 ? 'less than 90°: positive' : 'more than 90°: negative');
}

function drawFunctions(root, step, u) {
  const p = plane(620, 470, [-1.35, 1.35], [-1.35, 1.6]), a = step < 1 ? 0 : -go(u, 0.12, 0.62);
  let o = grid(p, 0.5);
  o += area(p, [[0, 0], [1, 0], [1, 1]], C.g, 'opacity="0.32"');
  if (a < -0.001) o += area(p, [[0, 0], [a, 0], [a, a]], C.r, 'opacity="0.36"');
  o += line(p, a, 1, 1, 1, C.b, 5) + line(p, a, a, 1, 1, C.acc, 5);
  [a, 1].forEach(x => { o += line(p, x, -1.35, x, 1.6, C.ink3, 1.6, DASH); });
  o += mth(p.X(0.42), p.Y(1) - 14, '1', C.b, 28) + mth(p.X(0.62), p.Y(0.62) - 18, '/x/', C.acc, 28) + text(p.X(0.7), p.Y(0.2), '+', C.g, 30, 'middle', 'font-weight="700"');
  if (a < -0.6) o += text(p.X(-0.7), p.Y(-0.3) + 6, '−', C.r, 34, 'middle', 'font-weight="700"');
  o += text(p.X(1) + 8, p.Y(0) + 24, '1', C.ink2, 18, 'start') + text(p.X(a) - 8, p.Y(0) + 24, fx(a, a === 0 || a === -1 ? 0 : 1), C.ink2, 18, 'end');
  put(root, '.fig', svg(620, 470, o));
  const ip = (1 - a * a) / 2, th = Math.acos(ip / Math.sqrt((1 - a) * (1 - a * a * a) / 3)) / RAD;
  say(root, '.rd-i', fx(ip)); say(root, '.rd-t', Math.round(th) + '°');
}

function drawSplit(root, step, u) {
  // u = c v + w, then u turns with its length kept, and the two sides of Cauchy-Schwarz are drawn as bars
  const p = plane(560, 400, [-3.4, 4.6], [-1.3, 4.414]), d = unit([4, 1]), n = [-d[1], d[0]], V = scl(d, 1.35), L = 3.6;
  const a0 = 52, th = step < 1 ? a0 : step === 1 ? lerp(a0, 0, go(u, 0.5, 0.76)) + lerp(0, 38, go(u, 0.93, 1)) : 38;
  const Uv = add(scl(d, L * Math.cos(th * RAD)), n, L * Math.sin(th * RAD)), f = scl(d, L * Math.cos(th * RAD)), s = step < 1 ? go(u, 0.2, 0.5) : 1;
  let o = grid(p) + line(p, ...scl(d, -6), ...scl(d, 6), '#4a5268', 2);
  if (s > 0) o += line(p, ...Uv, ...add(Uv, add(f, Uv, -1), s), C.o, 4) + (s === 1 && th > 6 ? corner(p, f, scl(d, -1), n, 0.26) : '') + arrow(p, 0, 0, ...scl(f, s), C.g, 9, 0.85);
  o += arrow(p, 0, 0, ...V, C.b, 4.5) + arrow(p, 0, 0, ...Uv, C.acc, 5) + tip(p, Uv, '*u*', C.acc) + mth(p.X(V[0] * 0.8) + 6, p.Y(V[1] * 0.8) + 34, '*v*', C.b, 26);
  if (s === 1) { o += mth(p.X(f[0]) + 8, p.Y(f[1]) + 34, '/c/*v*', C.g, 26); if (th > 14) o += mth(p.X((Uv[0] + f[0]) / 2) + 24, p.Y((Uv[1] + f[1]) / 2) + 8, '*w*', C.o, 26); }
  put(root, '.fig', svg(560, 400, o));
  const el = root.querySelector('.bars2'), full = L * 1.35, now = full * Math.cos(th * RAD), k = 440 / full;
  el.innerHTML = step < 1 ? '' : `<svg viewBox="0 0 560 92" width="560" height="92">` + mth(78, 30, '|⟨*u*, *v*⟩|', C.g, 22, 'end') + `<rect x="96" y="10" width="${n2(now * k)}" height="26" rx="5" fill="${C.g}"/>` + mth(78, 76, '‖*u*‖‖*v*‖', C.acc, 22, 'end') + `<rect x="96" y="56" width="440" height="26" rx="5" fill="${C.acc}"/></svg>`;
}

function drawBox(root, step, u) {
  // v = (2/3) u1 + u2 + (4/3) u3, drawn in the frame of the three orthogonal vectors
  const S = space(190, 400, 92, (step < 2 ? -22 : lerp(-22, -42, ease(u))) * RAD, 22 * RAD), q = [Math.sqrt(3), Math.sqrt(2), Math.sqrt(6)], c = [2 / 3, 1, 4 / 3], cols = [C.b, C.y, C.g];
  const A = (a, b, cc, w, op = 1) => arrow(PX, ...S(a), ...S(b), cc, w, op), Ln = (a, b, cc, w, ex = '') => line(PX, ...S(a), ...S(b), cc, w, ex);
  let o = '';
  for (let k = -2; k <= 3; k++) o += Ln([k, -1.6, 0], [k, 2.6, 0], C.grid, 1.4) + Ln([-2, k - 0.4, 0], [3, k - 0.4, 0], C.grid, 1.4);
  [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((e, i) => { o += A([0, 0, 0], scl(e, q[i]), cols[i], 5) + (i < 2 ? '' : ''); });
  const lab = (v, s, cc, dx, dy) => { const z = S(v); return mth(z[0] + dx, z[1] + dy, s, cc, 25); };
  o += lab([q[0], 0, 0], '*u*_{1}', cols[0], 12, 32) + lab([0, q[1], 0], '*u*_{2}', cols[1], 26, -4) + lab([0, 0, q[2]], '*u*_{3}', cols[2], -30, 6);
  const mk = (a, b, d) => { const e = 0.24, x = add(a, b, e), y = add(a, d, e), z = add(x, d, e); return path(PX, [S(x), S(z), S(y)], C.ink2, 1.8); };
  o += mk([0, 0, 0], [1, 0, 0], [0, 1, 0]) + mk([0, 0, 0], [1, 0, 0], [0, 0, 1]) + mk([0, 0, 0], [0, 1, 0], [0, 0, 1]);
  if (step > 1) {
    const a = [c[0] * q[0], 0, 0], b = [a[0], c[1] * q[1], 0], e = [b[0], b[1], c[2] * q[2]], s1 = go(u, 0.22, 0.34), s2 = go(u, 0.36, 0.48), s3 = go(u, 0.5, 0.64);
    o += Ln([0, 0, 0], scl(a, s1), cols[0], 8, 'opacity="0.8"') + (s2 > 0 ? Ln(a, add(a, add(b, a, -1), s2), cols[1], 8, 'opacity="0.8"') : '') + (s3 > 0 ? Ln(b, add(b, add(e, b, -1), s3), cols[2], 8, 'opacity="0.8"') : '');
    const s4 = go(u, 0.04, 0.16); if (s4 > 0) o += A([0, 0, 0], scl(e, s4), C.acc, 5.5) + (s4 === 1 ? lab(e, '*v*', C.acc, 24, 0) : '');
  }
  put(root, '.fig', svg(540, 540, o));
}

function drawRigid(root, step, u) {
  // a house, turned and reflected; the faint copy is where it was
  const house = [[0.3, 0.2], [1.7, 0.2], [1.7, 1.2], [1.0, 1.9], [0.3, 1.2]], door = [[1.15, 0.2], [1.15, 0.8], [1.5, 0.8], [1.5, 0.2]];
  const s1 = step < 1 ? 0 : go(u, 0.05, 0.28) - go(u, 0.4, 0.5) + go(u, 0.56, 0.82), a = 125 * RAD, f = 2 * 62 * RAD, F = [[Math.cos(f), Math.sin(f)], [Math.sin(f), -Math.cos(f)]];
  [rot(a * s1), mix(I2, F, s1)].forEach((Q, i) => {
    const p = plane(400, 330, [-2.42, 2.42], [-1.9, 2.1]); let o = grid(p, 1);
    if (i) o += line(p, ...scl([Math.cos(f / 2), Math.sin(f / 2)], -4), ...scl([Math.cos(f / 2), Math.sin(f / 2)], 4), C.o, 2.5, DASH);
    o += area(p, house, 'none', `stroke="${C.ink3}" stroke-width="2" ${DASH}`);
    o += area(p, house.map(v => mul(Q, v)), C.acc, 'fill-opacity="0.35" stroke="#b9b2ff" stroke-width="3" stroke-linejoin="round"') + area(p, door.map(v => mul(Q, v)), C.acc, 'fill-opacity="0.9"');
    o += arrow(p, 0, 0, ...mul(Q, [1, 0]), C.b, 5) + arrow(p, 0, 0, ...mul(Q, [0, 1]), C.g, 5);
    root.querySelectorAll('.fig')[i].innerHTML = svg(400, 330, o);
  });
}

function floor(S, a, b, c, d, col1 = '#26305a') {
  let o = area(PX, [[a, c, 0], [b, c, 0], [b, d, 0], [a, d, 0]].map(S), col1, `fill-opacity="0.42" stroke="${C.acc}" stroke-opacity="0.5" stroke-width="1.5"`);
  for (let k = Math.ceil(a); k < b; k++) o += line(PX, ...S([k, c, 0]), ...S([k, d, 0]), '#3c4675', 1);
  for (let k = Math.ceil(c); k < d; k++) o += line(PX, ...S([a, k, 0]), ...S([b, k, 0]), '#3c4675', 1);
  return o;
}

function drawFour(root, step, u) {
  const S = space(270, 270, 92, lerp(8, 46, u) * RAD, 24 * RAD), A = (b, c, w) => arrow(PX, 0, 0, 0, 0, c, w) + arrow(PX, ...S([0, 0, 0]), ...S(b), c, w);
  const r1 = [1.8, -0.2, 0], r2 = [-0.4, 1.7, 0], x = [0, 0, 2]; let o = line(PX, ...S([0, 0, -2.6]), ...S([0, 0, 0]), C.o, 3, 'opacity="0.45"') + floor(S, -2.4, 2.4, -2.4, 2.4);
  o += line(PX, ...S([0, 0, 0]), ...S([0, 0, 2.7]), C.o, 3, 'opacity="0.7"') + A(r1, C.b, 4.5) + A(r2, C.b, 4.5) + A(x, C.o, 5.5);
  const mk = d => { const a = scl(unit(d), 0.3); return path(PX, [S(a), S(add(a, [0, 0, 0.3])), S([0, 0, 0.3])], C.ink2, 2); };
  o += mk(r1) + mk(r2); const t = (v, s, c, dx, dy) => { const z = S(v); return mth(z[0] + dx, z[1] + dy, s, c, 24); };
  o += t(x, '*x*', C.o, 22, 4) + t(r1, 'row 1', C.b, 14, 28) + t(r2, 'row 2', C.b, 14, -14) + text(20, 34, 'row space', C.acc, 20, 'start', 'font-weight="600"') + text(20, 62, 'null space', C.o, 20, 'start', 'font-weight="600"');
  put(root, '.fig', svg(540, 540, o));
}

function drawProjection(root, step, u) {
  // W = span((1,1,0), (1,-1,1)), v = (2,3,4), in the orthonormal frame (u1, u2, normal): W is drawn level
  const S = space(172, 358, 58, (step === 1 ? lerp(-24, -40, ease(u)) : step < 1 ? -24 : -40) * RAD, 24 * RAD), q = [Math.SQRT2, Math.sqrt(3)], f = [2.5 * q[0], q[1], 0], z = 3 * Math.sqrt(6) / 2, v = [f[0], f[1], z];
  const L = (a, b, c, w, ex = '') => line(PX, ...S(a), ...S(b), c, w, ex), A = (a, b, c, w) => arrow(PX, ...S(a), ...S(b), c, w), t = (p, s, c, dx, dy, sz = 26) => { const e = S(p); return mth(e[0] + dx, e[1] + dy, s, c, sz); };
  let o = floor(S, -1.2, 5.3, -1.6, 3.8); const sw = S([-0.75, -1.2, 0]); o += mth(sw[0], sw[1] + 6, '/W/', C.acc, 28);
  const s = step < 1 ? go(u, 0.3, 0.6) : 1;
  if (s > 0) o += L(v, [f[0], f[1], z * (1 - s)], C.o, 4) ;
  if (s === 1) { const d = scl(unit(f), -0.38); o += path(PX, [S(add(f, d)), S(add(add(f, d), [0, 0, 0.38])), S(add(f, [0, 0, 0.38]))], C.ink2, 2) + A([0, 0, 0], f, C.g, 5.5) + hat(S(f)[0] + 26, S(f)[1] + 26, 'v', C.g, 28) + t([f[0], f[1], z / 2], '*z*', C.o, 20, 8); }
  if (step === 1) {
    const g = go(u, 0.12, 0.24), a = lerp(0.6, 5.6, seg(u, 0.12, 0.92)), rr = 1.9 * g, w = [clamp(f[0] + rr * Math.cos(a) * 1.0, -1, 5.2), clamp(f[1] + rr * Math.sin(a), -1.4, 4), 0], dw = Math.hypot(w[0] - f[0], w[1] - f[1], z);
    if (g > 0) o += L(f, w, C.ink2, 2.5, DASH) + L(v, w, C.r, 3.5) + `<circle cx="${n2(S(w)[0])}" cy="${n2(S(w)[1])}" r="7" fill="${C.r}"/>` + t(w, '*w*', C.r, -4, 32);
    say(root, '.rd-w', dw.toFixed(2)); say(root, '.rd-v', z.toFixed(2));
  }
  if (step >= 2) { o += A([0, 0, 0], [q[0], 0, 0], C.b, 5) + A([0, 0, 0], [0, q[1], 0], C.b, 5) + L([f[0], 0, 0], f, C.ink3, 2, DASH) + L([0, f[1], 0], f, C.ink3, 2, DASH) + t([q[0], 0, 0], '*u*_{1}', C.b, 2, 32, 24) + t([0, q[1], 0], '*u*_{2}', C.b, 26, 26, 24); }
  o += A([0, 0, 0], v, C.acc, 5.5) + t(v, '*v*', C.acc, 6, -14);
  put(root, '.fig', svg(560, 480, o));
}

function drawGS(root, step, u) {
  // x1 = (3,1), x2 = (1,2): the projection of x2 on x1 is half of x1, and x2 - x1/2 = (-1/2, 3/2)
  const p = plane(560, 480, [-1.7, 3.9], [-1.2, 3.6]), x1 = [3, 1], x2 = [1, 2], pr = [1.5, 0.5], v2 = [-0.5, 1.5]; if (step > 0) u = 1;
  const a = go(u, 0.2, 0.34), b = go(u, 0.42, 0.56), c = go(u, 0.74, 0.92), k1 = lerp(1, 1 / Math.sqrt(10), c), k2 = lerp(1, 1 / Math.sqrt(2.5), c);
  let o = grid(p) + line(p, -6, -2, 6, 2, '#4a5268', 2);
  if (c > 0) o += `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${p.X(1) - p.X(0)}" fill="none" stroke="${C.ink3}" stroke-width="1.6" ${DASH} opacity="${c}"/>`;
  if (a > 0) o += arrow(p, 0, 0, ...scl(pr, a), C.g, 9, 0.8 * (1 - c)) + line(p, ...x2, ...add(x2, add(pr, x2, -1), a), C.o, 3, DASH + ` opacity="${1 - c}"`);
  o += arrow(p, 0, 0, ...scl(x1, k1), C.b, 5) + arrow(p, 0, 0, ...x2, C.acc, 5, 1 - 0.75 * b);
  if (a === 1) { const at = scl(pr, 1 - b); o += arrow(p, ...at, ...add(at, scl(v2, k2)), C.o, 5.5); if (b === 1) o += corner(p, [0, 0], x1, v2, 0.2); }
  const nm = c > 0.6; o += tip(p, scl(x1, k1), nm ? '*q*_{1}' : '*x*_{1}', C.b, 26) + (b < 1 ? tip(p, x2, '*x*_{2}', C.acc, 24) : '') + (b === 1 ? tip(p, scl(v2, k2), nm ? '*q*_{2}' : '*v*_{2}', C.o, 26) : '');
  put(root, '.fig', svg(560, 480, o));
}

function drawShadow(root, step, u) {
  // a cloud of points falls onto the plane, straight down
  const S = space(270, 330, 84, 28 * RAD, 24 * RAD), s = step < 1 ? go(u, 0.4, 0.85) : 1; let o = floor(S, -2.5, 2.5, -2.5, 2.5), top = '';
  for (let i = 0; i < 26; i++) {
    const a = i * 2.39996, r = 2.2 * Math.sqrt((i + 0.5) / 26), q = [r * Math.cos(a), r * Math.sin(a), 0.7 + 1.9 * ((i * 0.618034) % 1)], z = q[2] * (1 - s), A = S(q), B = S([q[0], q[1], 0]), Z = S([q[0], q[1], z]);
    o += line(PX, ...A, ...B, C.o, 1.4, `opacity="0.4" ${DASH}`) + `<circle cx="${n2(A[0])}" cy="${n2(A[1])}" r="5" fill="${C.acc}" opacity="0.35"/>`; top += `<circle cx="${n2(Z[0])}" cy="${n2(Z[1])}" r="6.5" fill="${s === 1 ? C.g : C.acc}"/>`;
  }
  o += arrow(PX, ...S([0, 0, 0]), ...S([1.4, 0, 0]), C.b, 5) + arrow(PX, ...S([0, 0, 0]), ...S([0, 1.4, 0]), C.b, 5) + top; const q = S([1.4, 0, 0]), w = S([0, 1.4, 0]);
  o += mth(q[0] + 6, q[1] + 30, '*q*_{1}', C.b, 25) + mth(w[0] - 8, w[1] - 16, '*q*_{2}', C.b, 25);
  put(root, '.fig', svg(540, 480, o));
}

function drawQuestion(root, step, u) {
  const p = plane(540, 480, [-0.9, 4.5], [-0.8, 4]), a = step < 1 ? 0 : go(u, 0.18, 0.36), b = step < 1 ? 0 : go(u, 0.5, 0.66);
  let o = grid(p) + line(p, -2, -2, 6, 6, C.b, 3) + mth(p.X(3.0), p.Y(2.45), 'direction (1, 1)', C.b, 22, 'start');
  if (a > 0) o += arrow(p, 0, 0, 2.5 * a, 2.5 * a, C.g, 8, 0.85);
  if (b > 0) o += line(p, 2, 3, 2 + 0.5 * b, 3 - 0.5 * b, C.o, 5) + (b === 1 ? corner(p, [2.5, 2.5], [-1, -1], [-1, 1], 0.2) + mth(p.X(2.42), p.Y(2.95), '0.71', C.o, 23, 'start') : '');
  if (a === 1) o += hat(p.X(2.5) + 24, p.Y(2.5) + 24, 'v', C.g, 27);
  o += dot(p, 2, 3, C.acc, 9) + mth(p.X(2) - 14, p.Y(3) - 14, '(2, 3)', C.acc, 25, 'end');
  put(root, '.fig', svg(540, 480, o));
}

const SH = Math.sinh(1), best = x => SH + 3 * x / Math.E + 15 / 4 * (Math.E - 7 / Math.E) * (x * x - 1 / 3), taylor = x => 1 + x + x * x / 2;
function drawLegendre(root, step, u) {
  let o = '', W = 620;
  if (step < 1) {
    const p = plane(W, 480, [-1.25, 1.25], [-1.2, 1.3]); o = grid(p, 0.5);
    o += curve(p, () => 1, -1, 1, C.b, 5) + curve(p, x => x, -1, 1, C.y, 5) + curve(p, x => x * x - 1 / 3, -1, 1, C.g, 5);
    o += mth(p.X(-0.55), p.Y(1) - 14, '1', C.b, 27) + mth(p.X(0.62), p.Y(0.62) - 20, '/x/', C.y, 27) + mth(p.X(0.42), p.Y(-0.5), '/x/^{2} − ⅓', C.g, 27);
    put(root, '.fig', svg(W, 480, o)); return;
  }
  const s = go(u, 0.02, 0.2), s2 = go(u, 0.3, 0.48), s3 = go(u, 0.5, 0.66), p = plane(W, 290, [-1.25, 1.25], [0, 3.1]), q = plane(W, 180, [-1.25, 1.25], [-0.16, 0.26]);
  o = grid(p, 0.5) + curve(p, Math.exp, -1, lerp(-1, 1, s), C.b, 6);
  if (s2 > 0) o += curve(p, taylor, -1, lerp(-1, 1, s2), C.o, 3.5); if (s3 > 0) o += curve(p, best, -1, lerp(-1, 1, s3), C.g, 3.5);
  o += mth(p.X(-0.55), p.Y(1.05), '/e^{x}/'.replace('^{x}/', '/^{/x/}'), C.b, 28);
  let e = text(12, 24, 'error', C.ink2, 18, 'start') + line(q, 0, -1, 0, 1, '#4a5268', 1.6); for (let k = -1; k <= 2; k++) e += line(q, -2, k / 10, 2, k / 10, k ? C.grid : '#4a5268', k ? 1 : 1.6) + (k ? text(W - 8, q.Y(k / 10) - 5, fx(k / 10, 1), C.ink3, 14, 'end') : '');
  if (s2 > 0) e += curve(q, x => Math.exp(x) - taylor(x), -1, lerp(-1, 1, s2), C.o, 4) + (s2 === 1 ? text(q.X(0.93), q.Y(0.2), 'Taylor', C.o, 20, 'end', 'font-weight="600"') : '');
  if (s3 > 0) e += curve(q, x => Math.exp(x) - best(x), -1, lerp(-1, 1, s3), C.g, 4) + (s3 === 1 ? text(q.X(0.05), q.Y(0.07), 'projection', C.g, 20, 'middle', 'font-weight="600"') : '');
  put(root, '.fig', svg(W, 290, o) + '<div style="height:10px"></div>' + svg(W, 180, e));
}

function drawFourier(root, step, u) {
  // partial sums of the Fourier series of the square wave: (4/pi) sum of sin(kx)/k over odd k
  const p = plane(640, 400, [-Math.PI * 1.02, Math.PI * 1.02], [-1.6, 1.6]), t = 11 * seg(u, 0.06, 0.94), K = Math.min(11, Math.floor(t)), fr = K >= 11 ? 0 : go(t - K, 0, 0.6);
  let o = ''; for (let k = -3; k <= 3; k++) o += line(p, k, -1.6, k, 1.6, C.grid, 1); o += line(p, -4, 0, 4, 0, '#4a5268', 1.6) + line(p, 0, -2, 0, 2, '#4a5268', 1.6);
  o += path(p, [[-Math.PI, -1], [0, -1], [0, 1], [Math.PI, 1]], C.ink2, 3, 'opacity="0.75"');
  const f = x => { let s = 0; for (let j = 0; j <= K; j++) { const k = 2 * j + 1; s += (j < K ? 1 : fr) * 4 / Math.PI * Math.sin(k * x) / k; } return s; };
  o += curve(p, f, -Math.PI, Math.PI, C.acc, 4, 500);
  put(root, '.fig', svg(640, 400, o));
  const n = K + (fr > 0.5 ? 1 : 0); say(root, '.rd-n', n);
  let err = 1; for (let j = 0; j < n; j++) { const k = 2 * j + 1; err -= 8 / (Math.PI * Math.PI * k * k); } say(root, '.rd-e', Math.sqrt(err).toFixed(2));
}

const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(8, 'Inner products and<br>orthogonality', 'Lengths, angles and closest points'),
    steps: [{ anim: true, say: 'Welcome to this class on inner products and orthogonality. So far, linear algebra has had no lengths and no angles. One small tool gives us both, and with it we can find closest points, best approximations, and the best kind of basis.' }],
  },
  {
    id: 'dot', chapter: 'The dot product', draw: drawDot,
    html: head(1, 'The dot product') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow">
        ${M(R`${bf('u')}\cdot${bf('v')} = u_1v_1 + \dots + u_nv_n`)}
        ${M(R`\lVert${bf('u')}\rVert = \sqrt{${bf('u')}\cdot${bf('u')}}`)}
        <div data-s="1">${M(R`${bf('u')}\cdot${bf('v')} = \lVert${bf('u')}\rVert\,\lVert${bf('v')}\rVert\cos\theta`)}</div>
        <div data-s="1" class="readout"><div><span>angle</span><b class="rd-t"></b></div><div><span>dot product</span><em class="rd-d"></em></div></div>
        <p data-s="1" class="note rd-k soft"></p></div></div>`,
    steps: [
      { say: 'Start with the dot product. Multiply matching entries, and add. The dot product of a vector with itself is its length squared.' },
      { anim: true, say: 'It also knows about angles. Watch v turn away from u. The dot product shrinks, and at ninety degrees it is exactly zero. Beyond that, it is negative. So perpendicular means: dot product zero.' },
    ],
  },
  {
    id: 'definition', chapter: 'Inner products',
    html: head(1, 'Inner products') + `<div class="stack tight">
        ${card('Definition', `<p>An <b>inner product</b> gives every pair of vectors a number ${m(R`\langle u, v\rangle`)} that is</p><div class="steps3" style="margin-top:12px;grid-template-columns:1fr 1.7fr 1.1fr">
          <div class="center">${M(R`\langle u, v\rangle = \langle v, u\rangle`, 22)}<p class="soft small">symmetric</p></div><div class="center">${M(R`\langle au + bv, w\rangle = a\langle u, w\rangle + b\langle v, w\rangle`, 22)}<p class="soft small">linear</p></div><div class="center">${M(R`\langle v, v\rangle > 0 \text{ for } v\neq 0`, 22)}<p class="soft small">positive</p></div></div>`)}
        <div data-s="1">${M(R`\lVert v\rVert = \sqrt{\langle v, v\rangle}, \qquad \text{distance}(u, v) = \lVert u - v\rVert, \qquad u\perp v \iff \langle u, v\rangle = 0`)}</div>
        <div data-s="2" class="two">${card('Weights', M(R`\langle ${bf('u')}, ${bf('v')}\rangle = w_1u_1v_1 + \dots + w_nu_nv_n, \quad w_i > 0`, 22))}${card('Functions', M(R`\langle f, g\rangle = \int_a^b f(x)\,g(x)\,dx`, 22))}</div></div>`,
    steps: [
      { say: 'An inner product is anything that keeps three properties of the dot product. It is symmetric, it is linear, and the inner product of a non-zero vector with itself is positive.' },
      { say: 'From these we define length, as the square root of the inner product of v with itself. Then distance, and then perpendicular, or orthogonal: inner product zero.' },
      { say: 'So the vectors need not be arrows. Weights can make reliable measurements count more. And for functions, the inner product is the integral of f times g. Functions now have lengths and angles.' },
    ],
  },
  {
    id: 'functions', chapter: 'The angle between two functions', draw: drawFunctions,
    html: head(1, 'The angle between two functions') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1">${M(R`\langle 1, x\rangle = \int_0^1 x\,dx = \tfrac12`)}${M(R`\cos\theta = \frac{1/2}{1\cdot 1/\sqrt3} = \frac{\sqrt3}{2}`)}</div>
        <div data-s="1" data-gone>${M(R`\langle 1, x\rangle = \int_{-1}^1 x\,dx = 0`)}</div>
        <div class="readout"><div><span>inner product</span><b class="rd-i"></b></div><div><span>angle</span><b class="rd-t"></b></div></div>
        <p data-s="1" class="note soft">The angle depends on the inner product.</p></div></div>`,
    steps: [
      { say: 'Take the functions one and x, between zero and one. Their inner product is the area under x, one half. Divide by the two lengths, which are one, and one over root three. The cosine is root three over two. The angle is thirty degrees.' },
      { anim: true, say: 'Now widen the interval, to run from minus one to one. The negative area cancels the positive area, and the inner product falls to zero. On this interval, the two functions are orthogonal.' },
    ],
  },
  {
    id: 'cauchy', chapter: 'The Cauchy–Schwarz inequality', draw: drawSplit,
    html: head(1, 'The Cauchy–Schwarz inequality') + `<div class="cols"><div class="col" style="width:560px"><div class="fig" style="height:400px"></div><div class="bars2" style="height:92px;margin-top:14px"></div></div><div class="col grow">
        ${M(R`u = c\,v + w, \quad w\perp v`)}${M(R`c = \frac{\langle u, v\rangle}{\langle v, v\rangle}`)}
        <div data-s="1">${card('Cauchy–Schwarz inequality', M(R`|\langle u, v\rangle| \;\le\; \lVert u\rVert\,\lVert v\rVert`), 'thm')}</div>
        <div data-s="2">${M(R`\cos\theta = \frac{\langle u, v\rangle}{\lVert u\rVert\,\lVert v\rVert} \in [-1, 1]`)}${M(R`\lVert u + v\rVert \le \lVert u\rVert + \lVert v\rVert`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'The most useful construction is this. Drop a perpendicular from u to the line through v. That splits u into a multiple of v, plus a part w that is perpendicular to v. The coefficient c is one inner product divided by another.' },
      { anim: true, say: 'By Pythagoras, the shadow c v is never longer than u. Written out, that is the Cauchy Schwarz inequality: the size of the inner product is at most the product of the lengths. They are equal only when the vectors lie on one line.' },
      { say: 'So this quotient always lies between minus one and one, and it makes sense to call it a cosine. The triangle inequality follows as well.' },
    ],
  },
  {
    id: 'bases', chapter: 'Orthogonal bases', draw: drawBox,
    html: head(2, 'Orthogonal bases') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${card('Coordinates in an orthogonal basis', M(R`v = \sum_i \frac{\langle v, u_i\rangle}{\langle u_i, u_i\rangle}\,u_i`), 'thm')}
        <p class="note">Orthonormal: also ${m(R`\lVert u_i\rVert = 1`)}, so ${m(R`v = \sum\langle v, u_i\rangle u_i`)}</p>
        <div data-s="1">${M(R`\langle v, u_j\rangle = c_1\!\cdot 0 + \dots + c_j\langle u_j, u_j\rangle + \dots + 0`, 23)}</div>
        <div data-s="2">${M(R`\textcolor{${C.b}}{(1,1,1)}, \quad \textcolor{${C.y}}{(1,-1,0)}, \quad \textcolor{${C.g}}{(1,1,-2)}`)}
        ${M(R`(3,1,-2) = \textcolor{${C.b}}{\tfrac23}${bf('u')}_1 + \textcolor{${C.y}}{\tfrac22}${bf('u')}_2 + \textcolor{${C.g}}{\tfrac86}${bf('u')}_3`)}</div></div></div>`,
    steps: [
      { say: 'Vectors are orthogonal if every two of them are perpendicular, and orthonormal if they also have length one. A basis like that makes coordinates free. Each coordinate is one inner product. There is no system of equations to solve.' },
      { say: 'Why? Write v as a combination of the basis vectors, and take the inner product with one of them. Every other term is zero, so only one coefficient is left. The same argument shows that non-zero orthogonal vectors are always independent.' },
      { anim: true, say: 'For example, these three vectors are an orthogonal basis of space. The dot products of v with them are two, two and eight. The squared lengths are three, two and six. Divide, and the coordinates are two thirds, one, and four thirds.' },
    ],
  },
  {
    id: 'orthogonal-matrices', chapter: 'Orthogonal matrices', draw: drawRigid,
    html: head(2, 'Orthogonal matrices') + `<div class="stack tight"><div class="two" style="grid-template-columns:400px 400px;justify-content:center;gap:60px"><div><div class="fig"></div><p class="center soft" style="margin-top:10px">rotation, ${m(R`\det Q = 1`)}</p></div><div><div class="fig"></div><p class="center soft" style="margin-top:10px">reflection, ${m(R`\det Q = -1`)}</p></div></div>
        <div>${M(R`Q${T}Q = I \quad\Longrightarrow\quad Q^{-1} = Q${T}`)}</div>
        <div data-s="1">${M(R`(Q${bf('x')})\cdot(Q${bf('y')}) = ${bf('x')}\cdot${bf('y')}, \qquad \lVert Q${bf('x')}\rVert = \lVert${bf('x')}\rVert`)}</div></div>`,
    steps: [
      { say: 'Put an orthonormal basis into the columns of a square matrix Q. Then Q transpose times Q is the identity, so the inverse is simply the transpose. Q is called an orthogonal matrix.' },
      { anim: true, say: 'Such a matrix keeps every dot product, so it keeps all lengths and all angles. In the plane it is a rotation or a reflection, and its determinant is one or minus one.' },
    ],
  },
  {
    id: 'subspaces', chapter: 'Orthogonal complements', draw: drawFour,
    html: head(3, 'Orthogonal complements') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${M(R`A${bf('x')} = \begin{pmatrix}\text{row}_1\cdot${bf('x')}\\ \vdots\\ \text{row}_m\cdot${bf('x')}\end{pmatrix} = ${bf('0')}`)}
        ${card('Theorem', M(R`\operatorname{Row}(A)^\perp = \operatorname{Nul}(A)`) + M(R`\operatorname{Col}(A)^\perp = \operatorname{Nul}(A${T})`), 'thm')}
        <p class="note soft">${m(R`W^\perp`)}: all vectors perpendicular to ${m('W')}</p></div></div>`,
    steps: [
      { anim: true, say: 'Orthogonality also explains the four subspaces of a matrix. A times x is zero exactly when x is perpendicular to every row. So the null space is everything perpendicular to the row space: its orthogonal complement. In the same way, the null space of A transpose is the complement of the column space.' },
    ],
  },
  {
    id: 'projection', chapter: 'Projection and the closest point', draw: drawProjection,
    html: head(3, 'Projection and the closest point') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`v = \hat v + z, \quad \hat v\in W, \;\; z\perp W`)}
        <div data-s="1" data-u="2">${card('Best approximation', M(R`\lVert v - \hat v\rVert < \lVert v - w\rVert`) + `<p class="center">for every other ${m('w')} in ${m('W')}</p>`, 'thm')}
          <div class="readout" style="margin-top:18px"><div><span style="color:${C.o}">distance to ${m(R`\hat v`)}</span><b class="rd-v"></b></div><div><span style="color:${C.r}">distance to ${m('w')}</span><b class="rd-w"></b></div></div></div>
        <div data-s="2" data-gone>${M(R`\hat v = \frac{\langle v, u_1\rangle}{\langle u_1, u_1\rangle}u_1 + \frac{\langle v, u_2\rangle}{\langle u_2, u_2\rangle}u_2`)}
          ${M(R`v = (2,3,4): \quad \hat v = \tfrac52(1,1,0) + \tfrac33(1,-1,1)`)}${M(R`\hat v = (\tfrac72, \tfrac32, 1), \quad \lVert z\rVert = \tfrac{3\sqrt6}{2}\approx 3.67`)}</div>
        <div data-s="3">${card('Warning', '<p>The formula needs an <b>orthogonal</b> basis of the subspace.</p>', 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now the heart of the chapter. Take a subspace W, and a vector v outside it. Then v splits, in exactly one way, into a part in W and a part perpendicular to W. The part in W is the orthogonal projection of v.' },
      { anim: true, say: 'And the projection is the closest point of W. Go to any other point w, and the distance is the long side of a right-angled triangle. So it is always bigger.' },
      { say: 'With an orthogonal basis of W, projecting is easy: add up the projections onto the basis vectors. In this example the coefficients are five halves and one, and the distance from v to the plane is about three point six seven.' },
      { say: 'One warning. This formula only works for an orthogonal basis. If your basis is not orthogonal, you have to make it so.' },
    ],
  },
  {
    id: 'gram-schmidt', chapter: 'The Gram–Schmidt process', draw: drawGS,
    html: head(4, 'The Gram–Schmidt process') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`v_1 = x_1`)}${M(R`v_2 = x_2 - \frac{\langle x_2, v_1\rangle}{\langle v_1, v_1\rangle}v_1`)}
        <div data-s="1">${M(R`v_j = x_j - \sum_{i<j}\frac{\langle x_j, v_i\rangle}{\langle v_i, v_i\rangle}v_i`)}${card('', M(R`\operatorname{span}(v_1,\dots,v_j) = \operatorname{span}(x_1,\dots,x_j)`, 23), 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'That is the Gram Schmidt process. Keep the first vector. From the second, take away its projection onto the first. What is left is perpendicular to the first. Then, if you like, scale both to length one.' },
      { say: 'With more vectors, carry on the same way. From each new vector, take away its projections onto all the earlier ones. At every stage, the new vectors span the same space as the old ones.' },
    ],
  },
  {
    id: 'qr', chapter: 'The QR factorisation',
    html: head(4, 'The QR factorisation') + `<div class="stack tight" style="gap:16px">
        <div>${M(R`A = \begin{pmatrix}1&1&1\\1&2&4\\1&3&9\\1&4&16\end{pmatrix} \;\longrightarrow\; ${bf('v')}_1 = \begin{pmatrix}1\\1\\1\\1\end{pmatrix}, \quad 2${bf('v')}_2 = \begin{pmatrix}-3\\-1\\1\\3\end{pmatrix}, \quad ${bf('v')}_3 = \begin{pmatrix}1\\4\\9\\16\end{pmatrix} - \tfrac{30}{4}\begin{pmatrix}1\\1\\1\\1\end{pmatrix} - \tfrac{50}{20}\begin{pmatrix}-3\\-1\\1\\3\end{pmatrix} = \begin{pmatrix}1\\-1\\-1\\1\end{pmatrix}`, 20)}</div>
        <div data-s="1">${M(R`A = QR = \begin{pmatrix}\frac12&-\frac{3}{2\sqrt5}&\frac12\\[3pt] \frac12&-\frac{1}{2\sqrt5}&-\frac12\\[3pt] \frac12&\frac{1}{2\sqrt5}&-\frac12\\[3pt] \frac12&\frac{3}{2\sqrt5}&\frac12\end{pmatrix}\begin{pmatrix}2&5&15\\0&\sqrt5&5\sqrt5\\0&0&2\end{pmatrix}`, 22)}</div>
        <div data-s="1" class="card thm"><p class="center">${m('Q')}: orthonormal columns &nbsp;·&nbsp; ${m('R')}: upper triangular &nbsp;·&nbsp; ${m(R`R = Q${T}A`)}</p></div></div>`,
    steps: [
      { say: 'Try it on three columns: the values of one, x, and x squared, at the points one to four. The first column stays. The second becomes minus three, minus one, one, three, after doubling to clear the fractions. The third loses two projections, and becomes one, minus one, minus one, one.' },
      { say: 'Scale these to length one, and put them into a matrix Q. Each column of A is a combination of the first few columns of Q. So A equals Q times R, where R is upper triangular. This is the Q R factorisation.' },
    ],
  },
  {
    id: 'matrix', chapter: 'The projection matrix', draw: drawShadow,
    html: head(4, 'The projection matrix') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${M(R`Q = \begin{pmatrix}${bf('q')}_1&\cdots&${bf('q')}_k\end{pmatrix}`)}
        ${card('Projection onto the span of the columns', M(R`\hat{${bf('v')}} = \sum_i ({${bf('q')}_i}${T}${bf('v')})\,${bf('q')}_i = QQ${T}${bf('v')}`), 'thm')}
        <div data-s="1">${M(R`P = QQ${T}: \qquad P^2 = P`)}<div class="two" style="margin-top:12px">${card('Always', M(R`Q${T}Q = I`), 'ok')}${card('Only if square', M(R`QQ${T} = I`), 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Orthonormal columns also give the projection as a matrix. Each coefficient is q transpose v, and each is multiplied by its q. Together, that is Q times Q transpose, times v. Every point of space drops straight down onto the subspace.' },
      { say: 'Projecting twice changes nothing, so P squared equals P. And take care with the order. Q transpose Q is always the identity. Q Q transpose is the identity only when Q is square.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>How far is the point ${m('(2,3)')} from the line through ${m('(0,0)')} in the direction ${m('(1,1)')}?</p>`)}
        <div data-s="1">${M(R`\hat{${bf('v')}} = \frac{2 + 3}{1 + 1}(1,1) = (\tfrac52, \tfrac52)`)}${M(R`${bf('v')} - \hat{${bf('v')}} = (-\tfrac12, \tfrac12)`)}${M(R`\text{distance} = \sqrt{\tfrac14 + \tfrac14} = \frac{\sqrt2}{2}\approx 0.71`)}</div></div></div>`,
    steps: [
      { say: 'Here is one for you. How far is the point two, three from the line through zero in the direction one, one? Pause the video if you would like to try it first.' },
      { anim: true, say: 'The dot product is five, and the squared length is two. So the projection is five halves times one, one. Subtract it from the point. What is left is minus one half, one half. Its length is root two over two, about zero point seven one.' },
    ],
  },
  {
    id: 'legendre', chapter: 'Best approximation of a function', draw: drawLegendre,
    html: head(5, 'Best approximation of a function') + `<div class="cols"><div class="col" style="width:620px"><div class="fig" style="height:480px"></div></div><div class="col grow">
        <div>${M(R`1,\; x,\; x^2 \;\longrightarrow\; 1,\; x,\; x^2 - \tfrac13`)}<p class="center soft small">orthogonal on ${m('[-1, 1]')}: Legendre polynomials</p></div>
        <div data-s="1">${M(R`e^x \approx 0.996 + 1.104x + 0.537x^2`)}
        <div class="facts" style="margin-top:14px"><div><span style="color:${C.g}">projection</span>: root-mean-square error 0.027</div><div><span style="color:${C.o}">Taylor</span>: about 2.5 times as large</div></div></div></div></div>`,
    steps: [
      { say: 'The same geometry works for functions. Apply Gram Schmidt to one, x and x squared, between minus one and one. The result is one, x, and x squared minus a third. Up to scale, these are the Legendre polynomials.' },
      { anim: true, say: 'Now project e to the x onto their span. That gives the closest quadratic. The Taylor polynomial is excellent near zero, but it drifts away at the ends. The projection spreads its error more evenly, and its overall error is about two and a half times smaller.' },
    ],
  },
  {
    id: 'fourier', chapter: 'Fourier series', draw: drawFourier,
    html: head(5, 'Fourier series') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow">
        ${M(R`1,\ \cos x,\ \sin x,\ \cos 2x,\ \sin 2x, \dots`)}<p class="center soft small">orthogonal on ${m(R`[-\pi, \pi]`)}</p>
        ${M(R`f \approx \tfrac4\pi\bigl(\sin x + \tfrac13\sin 3x + \cdots\bigr)`)}
        <div class="readout"><div><span>sine waves</span><b class="rd-n"></b></div><div><span>r.m.s. error</span><b class="rd-e"></b></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Sines and cosines are orthogonal too. So a partial sum of a Fourier series is a projection, and it is the best approximation with those waves. Here more and more waves build a square signal. Keep the large coefficients and drop the small ones: that is the idea behind J peg images and M P 3 sound.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(6, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`\lVert v\rVert = \sqrt{\langle v, v\rangle}, \qquad |\langle u, v\rangle| \le \lVert u\rVert\,\lVert v\rVert`)}<p>An inner product gives lengths, distances and angles, for arrows and for functions.</p></div>
        <div data-s="1" class="card">${M(R`v = \hat v + z, \qquad \hat v = \sum\frac{\langle v, u_i\rangle}{\langle u_i, u_i\rangle}u_i`)}<p>The projection onto ${m('W')} is the point of ${m('W')} closest to ${m('v')}.</p></div>
        <div data-s="2" class="card">${M(R`\text{Gram–Schmidt}: \quad A = QR, \qquad Q${T}Q = I`)}<p>Any basis can be made orthonormal.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. An inner product gives lengths, distances and angles, and the Cauchy Schwarz inequality keeps them consistent.' },
      { say: 'Every vector splits into its projection onto a subspace, and a perpendicular part. The projection is the closest point, and with an orthogonal basis it needs only inner products.' },
      { say: 'And Gram Schmidt turns any basis into an orthogonal one. In matrix form, that is Q R. The next class uses all of this to solve equations that have no solution. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/inner-products'] = { scenes: SCENES, ...{"duration":467.967,"steps":[{"scene":0,"step":0,"start":0.0,"end":15.2},{"scene":1,"step":0,"start":15.2,"end":23.6667},{"scene":1,"step":1,"start":23.6667,"end":38.4333},{"scene":2,"step":0,"start":38.4333,"end":47.8667},{"scene":2,"step":1,"start":47.8667,"end":57.2},{"scene":2,"step":2,"start":57.2,"end":69.1},{"scene":3,"step":0,"start":69.1,"end":85.9667},{"scene":3,"step":1,"start":85.9667,"end":98.0},{"scene":4,"step":0,"start":98.0,"end":112.8667},{"scene":4,"step":1,"start":112.8667,"end":125.4667},{"scene":4,"step":2,"start":125.4667,"end":134.1667},{"scene":5,"step":0,"start":134.1667,"end":148.6333},{"scene":5,"step":1,"start":148.6333,"end":163.5},{"scene":5,"step":2,"start":163.5,"end":179.3667},{"scene":6,"step":0,"start":179.3667,"end":191.7},{"scene":6,"step":1,"start":191.7,"end":201.8},{"scene":7,"step":0,"start":201.8,"end":220.9333},{"scene":8,"step":0,"start":220.9333,"end":236.0333},{"scene":8,"step":1,"start":236.0333,"end":246.2667},{"scene":8,"step":2,"start":246.2667,"end":259.1},{"scene":8,"step":3,"start":259.1,"end":267.9},{"scene":9,"step":0,"start":267.9,"end":281.9333},{"scene":9,"step":1,"start":281.9333,"end":294.1333},{"scene":10,"step":0,"start":294.1333,"end":313.8},{"scene":10,"step":1,"start":313.8,"end":328.7333},{"scene":11,"step":0,"start":328.7333,"end":344.1333},{"scene":11,"step":1,"start":344.1333,"end":357.8},{"scene":12,"step":0,"start":357.8,"end":368.0333},{"scene":12,"step":1,"start":368.0333,"end":385.2},{"scene":13,"step":0,"start":385.2,"end":400.1667},{"scene":13,"step":1,"start":400.1667,"end":416.4667},{"scene":14,"step":0,"start":416.4667,"end":435.3667},{"scene":15,"step":0,"start":435.3667,"end":443.2},{"scene":15,"step":1,"start":443.2,"end":453.7333},{"scene":15,"step":2,"start":453.7333,"end":467.9667}],"cues":[[0.3,3.95,"Welcome to this class on inner products and orthogonality."],[3.95,8.13,"So far, linear algebra has had no lengths and no angles."],[8.13,15.2,"One small tool gives us both, and with it we can find closest points, best approximations, and the best kind of basis."],[15.5,17.61,"Start with the dot product."],[17.61,20.34,"Multiply matching entries, and add."],[20.34,23.67,"The dot product of a vector with itself is its length squared."],[23.97,26.26,"It also knows about angles."],[26.26,28.62,"Watch v turn away from u."],[28.62,32.83,"The dot product shrinks, and at ninety degrees it is exactly zero."],[32.83,35.16,"Beyond that, it is negative."],[35.16,38.43,"So perpendicular means: dot product zero."],[38.73,42.76,"An inner product is anything that keeps three properties of the dot product."],[42.76,47.87,"It is symmetric, it is linear, and the inner product of a non-zero vector with itself is positive."],[48.17,52.86,"From these we define length, as the square root of the inner product of v with itself."],[52.86,57.2,"Then distance, and then perpendicular, or orthogonal: inner product zero."],[57.5,60.11,"So the vectors need not be arrows."],[60.11,63.18,"Weights can make reliable measurements count more."],[63.18,69.1,"And for functions, the inner product is the integral of f times g. Functions now have lengths and angles."],[69.4,73.03,"Take the functions one and x, between zero and one."],[73.03,76.68,"Their inner product is the area under x, one half."],[76.68,81.04,"Divide by the two lengths, which are one, and one over root three."],[81.04,83.84,"The cosine is root three over two."],[83.84,85.97,"The angle is thirty degrees."],[86.27,90.02,"Now widen the interval, to run from minus one to one."],[90.02,94.85,"The negative area cancels the positive area, and the inner product falls to zero."],[94.85,98.0,"On this interval, the two functions are orthogonal."],[98.3,100.9,"The most useful construction is this."],[100.9,104.25,"Drop a perpendicular from u to the line through v."],[104.25,109.38,"That splits u into a multiple of v, plus a part w that is perpendicular to v."],[109.38,112.87,"The coefficient c is one inner product divided by another."],[113.17,122.44,"By Pythagoras, the shadow c v is never longer than u. Written out, that is the Cauchy–Schwarz inequality: the size of the inner product is at most the product of the lengths."],[122.44,125.47,"They are equal only when the vectors lie on one line."],[125.77,131.31,"So this quotient always lies between minus one and one, and it makes sense to call it a cosine."],[131.31,134.17,"The triangle inequality follows as well."],[134.47,140.24,"Vectors are orthogonal if every two of them are perpendicular, and orthonormal if they also have length one."],[140.24,143.22,"A basis like that makes coordinates free."],[143.22,146.01,"Each coordinate is one inner product."],[146.01,148.63,"There is no system of equations to solve."],[148.93,150.2,"Why?"],[150.2,155.08,"Write v as a combination of the basis vectors, and take the inner product with one of them."],[155.08,159.21,"Every other term is zero, so only one coefficient is left."],[159.21,163.5,"The same argument shows that non-zero orthogonal vectors are always independent."],[163.8,167.96,"For example, these three vectors are an orthogonal basis of space."],[167.96,171.61,"The dot products of v with them are two, two and eight."],[171.61,174.94,"The squared lengths are three, two and six."],[174.94,179.37,"Divide, and the coordinates are two thirds, one, and four thirds."],[179.67,183.83,"Put an orthonormal basis into the columns of a square matrix Q."],[183.83,189.32,"Then Q transpose times Q is the identity, so the inverse is simply the transpose."],[189.32,191.7,"Q is called an orthogonal matrix."],[192.0,196.86,"Such a matrix keeps every dot product, so it keeps all lengths and all angles."],[196.86,201.8,"In the plane it is a rotation or a reflection, and its determinant is one or minus one."],[202.1,206.41,"Orthogonality also explains the four subspaces of a matrix."],[206.41,210.88,"A times x is zero exactly when x is perpendicular to every row."],[210.88,216.13,"So the null space is everything perpendicular to the row space: its orthogonal complement."],[216.13,220.93,"In the same way, the null space of A transpose is the complement of the column space."],[221.23,223.32,"Now the heart of the chapter."],[223.32,227.04,"Take a subspace W, and a vector v outside it."],[227.04,233.0,"Then v splits, in exactly one way, into a part in W and a part perpendicular to W."],[233.0,236.03,"The part in W is the orthogonal projection of v."],[236.33,239.38,"And the projection is the closest point of W."],[239.38,244.63,"Go to any other point w, and the distance is the long side of a right-angled triangle."],[244.63,246.27,"So it is always bigger."],[246.57,252.65,"With an orthogonal basis of W, projecting is easy: add up the projections onto the basis vectors."],[252.65,259.1,"In this example the coefficients are five halves and one, and the distance from v to the plane is about three point six seven."],[259.4,260.88,"One warning."],[260.88,264.32,"This formula only works for an orthogonal basis."],[264.32,267.9,"If your basis is not orthogonal, you have to make it so."],[268.2,270.53,"That is the Gram–Schmidt process."],[270.53,272.44,"Keep the first vector."],[272.44,276.18,"From the second, take away its projection onto the first."],[276.18,279.14,"What is left is perpendicular to the first."],[279.14,281.93,"Then, if you like, scale both to length one."],[282.23,285.22,"With more vectors, carry on the same way."],[285.22,289.85,"From each new vector, take away its projections onto all the earlier ones."],[289.85,294.13,"At every stage, the new vectors span the same space as the old ones."],[294.43,300.43,"Try it on three columns: the values of one, x, and x squared, at the points one to four."],[300.43,302.6,"The first column stays."],[302.6,308.67,"The second becomes minus three, minus one, one, three, after doubling to clear the fractions."],[308.67,313.8,"The third loses two projections, and becomes one, minus one, minus one, one."],[314.1,317.83,"Scale these to length one, and put them into a matrix Q."],[317.83,321.87,"Each column of A is a combination of the first few columns of Q."],[321.87,326.23,"So A equals Q times R, where R is upper triangular."],[326.23,328.73,"This is the QR factorisation."],[329.03,332.74,"Orthonormal columns also give the projection as a matrix."],[332.74,340.76,"Each coefficient is q transpose v, and each is multiplied by its q. Together, that is Q times Q transpose, times v."],[340.76,344.13,"Every point of space drops straight down onto the subspace."],[344.43,348.48,"Projecting twice changes nothing, so P squared equals P."],[348.48,350.51,"And take care with the order."],[350.51,353.74,"Q transpose Q is always the identity."],[353.74,357.8,"Q Q transpose is the identity only when Q is square."],[358.1,359.89,"Here is one for you."],[359.89,365.27,"How far is the point two, three from the line through zero in the direction one, one?"],[365.27,368.03,"Pause the video if you would like to try it first."],[368.33,371.98,"The dot product is five, and the squared length is two."],[371.98,375.62,"So the projection is five halves times one, one."],[375.62,377.73,"Subtract it from the point."],[377.73,381.2,"What is left is minus one half, one half."],[381.2,385.2,"Its length is root two over two, about zero point seven one."],[385.5,388.24,"The same geometry works for functions."],[388.24,393.18,"Apply Gram–Schmidt to one, x and x squared, between minus one and one."],[393.18,397.2,"The result is one, x, and x squared minus a third."],[397.2,400.17,"Up to scale, these are the Legendre polynomials."],[400.47,403.37,"Now project e to the x onto their span."],[403.37,405.84,"That gives the closest quadratic."],[405.84,410.63,"The Taylor polynomial is excellent near zero, but it drifts away at the ends."],[410.63,416.47,"The projection spreads its error more evenly, and its overall error is about two and a half times smaller."],[416.77,419.63,"Sines and cosines are orthogonal too."],[419.63,425.43,"So a partial sum of a Fourier series is a projection, and it is the best approximation with those waves."],[425.43,428.5,"Here more and more waves build a square signal."],[428.5,435.37,"Keep the large coefficients and drop the small ones: that is the idea behind JPEG images and MP3 sound."],[435.67,437.24,"Let us sum up."],[437.24,443.2,"An inner product gives lengths, distances and angles, and the Cauchy–Schwarz inequality keeps them consistent."],[443.5,448.82,"Every vector splits into its projection onto a subspace, and a perpendicular part."],[448.82,453.73,"The projection is the closest point, and with an orthogonal basis it needs only inner products."],[454.03,457.69,"And Gram–Schmidt turns any basis into an orthogonal one."],[457.69,460.63,"In matrix form, that is QR."],[460.63,464.94,"The next class uses all of this to solve equations that have no solution."],[464.94,466.71,"Thank you for watching."]]} };
})();
