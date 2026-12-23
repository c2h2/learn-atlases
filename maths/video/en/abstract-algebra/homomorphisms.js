/* Made by /videos/classes/build.py from kit.js and scenes/maths/abstract-algebra/homomorphisms.js: change those, not this file. */
(() => {
/* Drawing kit shared by the class videos on the lesson pages (scenes/<atlas>/<course>/<chapter>.js). GUIDE.md says how to use it.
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
  const t = String(s).replace(/\^\{\u2032\}/g, '\u2032').replace(/\*(\S+?)\*/g, '<tspan font-weight="700">$1</tspan>').replace(/\/([^/<>]+?)\//g, '<tspan font-family="KaTeX_Math" font-style="italic">$1</tspan>')
    .replace(/_\{(.*?)\}/g, `<tspan dy="${size * 0.22}" font-size="${size * 0.7}">$1</tspan><tspan dy="${-size * 0.22}">&#8203;</tspan>`)
    .replace(/\^\{(.*?)\}/g, `<tspan dy="${-size * 0.36}" font-size="${size * 0.7}">$1</tspan><tspan dy="${size * 0.36}">&#8203;</tspan>`)
    .replace(/\u2032/g, `<tspan dy="${-size * 0.36}" font-size="${size * 0.7}" font-family="KaTeX_Main" font-style="normal">\u2032</tspan><tspan dy="${size * 0.36}">&#8203;</tspan>`);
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

/** Cells of a matrix, a table or a tile puzzle, from the corner (x, y). `rows` holds the entries (mth markup, or null for
 *  an empty place); fill, ink, op, dx and dy are functions of (i, j): colour behind, colour of the entry, opacity, shift. */
function cells(x, y, rows, { w = 64, h = w, gap = 4, size = 26, rx = 7, fill = () => null, ink = () => C.ink, op = () => 1, dx = () => 0, dy = () => 0 } = {}) {
  return rows.map((r, i) => r.map((s, j) => {
    const a = op(i, j); if (s === null || a <= 0) return '';
    const X = x + j * (w + gap) + dx(i, j), Y = y + i * (h + gap) + dy(i, j), f = fill(i, j);
    return `<g opacity="${a.toFixed(3)}">${f ? `<rect x="${n2(X)}" y="${n2(Y)}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>` : ''}${mth(X + w / 2, Y + h / 2 + size * 0.34, minus(s), ink(i, j), size, 'middle', 'stroke="none"').replace('stroke="#131722" stroke-width="6" ', '')}</g>`;
  }).join('')).join('');
}
/** The round brackets of a matrix whose cells fill w x h from (x, y). */
function parens(x, y, w, h, col = C.ink, wd = 3) {
  const d = Math.min(16, h * 0.13), side = (X, k) => `<path d="M${n2(X)} ${n2(y)} q${n2(k * d)} ${n2(h / 2)} 0 ${n2(h)}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/>`;
  return side(x - 5, -1.6) + side(x + w + 5, 1.6);
}
/** A labelled disc of a graph, a lattice or a set, at pixels [x, y]. */
function node(q, s, { r = 26, fill = '#1d2336', ring = C.ink3, ink = C.ink, size = 24, op = 1, wd = 2 } = {}) {
  return op <= 0 ? '' : `<g opacity="${op}"><circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${r}" fill="${fill}" stroke="${ring}" stroke-width="${wd}"/>${mth(q[0], q[1] + size * 0.34, s, ink, size).replace('stroke="#131722" stroke-width="6" ', '')}</g>`;
}
/** The edge between two discs, from rim to rim; bend it by `bend` pixels, end it with an arrowhead if `head`. */
function link(a, b, col = C.ink3, wd = 3, { r = 26, bend = 0, head = false, op = 1, extra = '' } = {}) {
  if (op <= 0) return '';
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, c = [(a[0] + b[0]) / 2 + uy * bend * 2, (a[1] + b[1]) / 2 - ux * bend * 2];
  const da = unit(add(c, a, -1)), db = unit(add(c, b, -1)), hl = head ? wd * 3.6 : 0, s = add(a, da, r), tipAt = add(b, db, r + 2), e = add(tipAt, db, hl * 0.8), w = [-db[1] * hl * 0.45, db[0] * hl * 0.45], f = add(tipAt, db, hl);
  return `<g opacity="${op}"><path d="M${n2(s[0])} ${n2(s[1])} Q${n2(c[0])} ${n2(c[1])} ${n2(e[0])} ${n2(e[1])}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" ${extra}/>${head ? `<polygon points="${n2(tipAt[0])},${n2(tipAt[1])} ${n2(f[0] + w[0])},${n2(f[1] + w[1])} ${n2(f[0] - w[0])},${n2(f[1] - w[1])}" fill="${col}"/>` : ''}</g>`;
}
/** n points on a circle around c, the first one at angle a0 (up), the others anticlockwise in a y-up picture. */
const ring = (n, r = 1, c = [0, 0], a0 = Math.PI / 2) => Array.from({ length: n }, (_, k) => [c[0] + r * Math.cos(a0 + TAU * k / n), c[1] + r * Math.sin(a0 + TAU * k / n)]);

// ---- things that happen inside a step ----
const figs = (root, ...s) => root.querySelectorAll('.fig').forEach((f, i) => { if (s[i] !== undefined) f.innerHTML = s[i]; });
const late = (root, step, u) => root.querySelectorAll('[data-at]').forEach(n => { const [k, a] = n.dataset.at.split(':').map(Number); n.style.opacity = step > k ? 1 : step < k ? 0 : n2(go(u, a, a + 0.04)); });
const during = (u, a, b) => go(u, a, a + 0.03) * (1 - go(u, b - 0.03, b));   // 1 between a and b, 0 outside

// ---- the page around a figure ----
const head = (n, title) => `<div class="eyebrow"><b>${n}</b>${title}</div>`;
const esc = s => s.replace(/&(?!lt;)/g, '&amp;').replace(/</g, '&lt;');
const m = s => `<span class="m">${esc(s)}</span>`;                                              // inline formula
const M = (s, size = 0) => `<div class="M"${size ? ` style="font-size:${size}px"` : ''}>${esc(s)}</div>`;   // display formula
const col = (c, s) => R`\textcolor{${c}}{${s}}`;
const card = (tag, body, cls = '', at = '') => `<div class="card ${cls}" ${at}>${tag ? `<div class="tag">${tag}</div>` : ''}${body}</div>`;
const title = (n, h, sub, course = 'Linear Algebra', atlas = 'Maths Atlas') => `<div class="fig bg"></div><div class="shade"></div><div class="ttl"><div class="kicker">${atlas} · ${course} · Chapter ${n}</div><h1>${h}</h1><p>${sub}</p></div>`;
const T = R`^{\mathsf T}`, bf = s => R`\mathbf{${s}}`;
const pm = (...rows) => R`\begin{pmatrix}` + rows.join(R`\\`) + R`\end{pmatrix}`;

if (typeof module !== 'undefined') module.exports = { R, C, clamp, ease, lerp, seg, go, TAU, RAD, mul, mix, matmul, rot, I2, dotp, add, scl, len, unit, plane, PX, space, svg, line, DASH, grid, arrow, path, area, dot, curve, corner, text, mth, hat, tip, cells, parens, node, link, ring, figs, late, during, put, say, minus, fx, head, m, M, col, card, title, T, bf, pm };

/* Class video for maths/abstract-algebra/homomorphisms: the scenes, their narration and their drawings.
 * One colour stands for one coset, and for its image. The kernel (or the subgroup N) is green, the other cosets are
 * orange, blue and violet. Red marks what fails. data-at="k:a" fades an element in at the moment u = a of step k; the
 * ranges of go() are the places of the phrases in work/maths/abstract-algebra/homomorphisms/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const CC = [C.g, C.o, C.b, C.acc], DK = ['#15392f', '#44291c', '#1c3254', '#2c2959'], MID = ['#1d6e55', '#94532f', '#2f629f', '#5a50a8'], GREY = '#1d2336';   // the four colours of cosets: bright, dark, and between
const Zn = n => `<tspan font-family="KaTeX_AMS">Z</tspan>_{${n}}`;
const hour = (k, n, c, r) => [c[0] + r * Math.sin(TAU * k / n), c[1] - r * Math.cos(TAU * k / n)];   // place k on a clock with n hours
const disc = (q, s, k, o = {}) => node(q, s, { fill: k < 0 ? GREY : DK[k], ring: k < 0 ? C.ink3 : CC[k], ...o });
const fade = (s, a) => a <= 0 ? '' : a >= 1 ? s : `<g opacity="${n2(a)}">${s}</g>`;
const mid = (a, b, s) => a.map((x, i) => lerp(x, b[i], s));
const rim = (c, r, col, wd = 1.5) => `<circle cx="${n2(c[0])}" cy="${n2(c[1])}" r="${r}" fill="none" stroke="${col}" stroke-width="${wd}"/>`;
const box = (x, y, w, h, fill = '#161b29', ring = C.rule, extra = '') => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="16" fill="${fill}" stroke="${ring}" stroke-width="1.5" ${extra}/>`;
/** A straight arrow between two discs of radius r1 and r2, of which the part s is drawn. */
function shoot(a, b, col, s = 1, r1 = 26, r2 = 26, wd = 3.5) {
  if (s <= 0.02) return '';
  const d = unit(add(b, a, -1)), p = add(a, d, r1 + 3), q = add(b, d, -r2 - 5);
  return arrow(PX, ...p, ...mid(p, q, s), col, wd);
}
/** The way of a clock hand: an arc of radius r around c from place a to place b of n (clockwise), with an arrowhead. */
function sweep(c, r, a, b, n, col, wd = 4) {
  if (b - a < 0.03) return '';
  const q = [], N = 40, hl = 13 / r * n / TAU; for (let i = 0; i <= N; i++) q.push(hour(lerp(a, Math.max(a, b - hl * 0.7), i / N), n, c, r));
  return path(PX, q, col, wd) + area(PX, [hour(b, n, c, r), hour(b - hl, n, c, r + 7), hour(b - hl, n, c, r - 7)], col);
}

// ---- D4: [a, b] stands for r^a s^b ----
const dmul = (x, y) => [(((x[0] + (x[1] ? -y[0] : y[0])) % 4) + 4) % 4, (x[1] + y[1]) % 2], D4 = [0, 1].flatMap(b => [0, 1, 2, 3].map(a => [a, b]));
const dname = ([a, b]) => (a ? '/r/' + (a > 1 ? `^{${a}}` : '') : '') + (b ? '/s/' : '') || '/e/';
const cosetN = ([a, b]) => a % 2 + 2 * b, sorted = x => 2 * cosetN(x) + (x[0] > 1 ? 1 : 0);   // cosets of N = {e, r^2}: N, rN, sN, rsN

function drawTitle(root, step, u) {
  // the real line, wound into a coil over a circle; at the end we look from above, and every coset is one point
  const el = lerp(14, 90, go(u, 0.62, 0.93)) * RAD, az = u * 50 * RAD, S = space(640, 360, 330, az, el), q = [], at = t => [Math.cos(TAU * t), Math.sin(TAU * t), 0.36 * t]; let o = '';
  for (let i = 0; i <= 440; i++) q.push(S(at(-5.5 + i / 40)));
  o += path(PX, q, '#4a4488', 3.5);
  for (let k = -22; k <= 22; k++) { const t = k / 4, e = S(at(t)), c = ((k % 4) + 4) % 4; o += dot(PX, ...e, CC[c], 11); }
  put(root, '.fig', svg(1280, 720, o, null));
}

const K6 = [250, 208], K3 = [918, 208];
function drawDef(root, step, u) {
  const P = (x, l) => box(x, 8, 480, 394) + mth(x + 30, 46, l, C.ink2, 30, 'start'); let o = '';
  if (step < 1) {
    const a = [110, 118], b = [110, 300], ab = [370, 209], T = q => [q[0] + 668, q[1]], R1 = 36, nd = (q, s, k, op = 1) => op <= 0 ? '' : disc(q, s, k, { r: R1, size: 25, op });
    const inG = go(u, 0.3, 0.37), mu = go(u, 0.38, 0.45), f1 = go(u, 0.49, 0.58), f2 = go(u, 0.6, 0.69), mu2 = go(u, 0.72, 0.79), same = go(u, 0.83, 0.87);
    o += P(10, '/G/') + P(678, '/H/') + fade(arrow(PX, 508, 209, 662, 209, C.ink2, 5) + mth(584, 186, '/φ/', C.ink, 36), go(u, 0.08, 0.14));
    o += shoot(a, ab, C.ink3, mu, R1, R1) + shoot(b, ab, C.ink3, mu, R1, R1) + shoot(T(a), T(ab), C.ink3, mu2, R1, R1) + shoot(T(b), T(ab), C.ink3, mu2, R1, R1);
    o += nd(a, '/a/', 2, inG) + nd(b, '/b/', 1, inG) + nd(ab, '/ab/', 3, mu);
    if (f1 > 0) o += nd(mid(ab, T(ab), f1), f1 < 0.5 ? '/ab/' : '/φ/(/ab/)', 3);
    if (f2 > 0) o += nd(mid(a, T(a), f2), f2 < 0.5 ? '/a/' : '/φ/(/a/)', 2) + nd(mid(b, T(b), f2), f2 < 0.5 ? '/b/' : '/φ/(/b/)', 1);
    if (same > 0) { const e = T(ab); o += fade(rim(e, R1 + 9 + 5 * Math.sin(Math.PI * seg(u, 0.83, 1)), C.ink, 3) + mth(e[0], e[1] + 88, '/φ/(/a/) /φ/(/b/)', C.ink, 27), same); }
  } else {
    const p6 = k => hour(k, 6, K6, 118), p3 = k => hour(k, 3, K3, 100), all = seg(u, 0.12, 0.35), add6 = go(u, 0.4, 0.5), one = go(u, 0.56, 0.63), two = go(u, 0.76, 0.83), five = go(u, 0.79, 0.86), add3 = go(u, 0.89, 0.96);
    o += P(10, Zn(6)) + P(678, Zn(3)) + arrow(PX, 508, 209, 662, 209, C.ink2, 5) + mth(584, 186, '/φ/', C.ink, 36) + rim(K6, 118, C.rule, 3) + rim(K3, 100, C.rule, 3);
    const lit6 = k => (k === 2 || k === 5) && u > 0.37, lit3 = k => k === 1 && one >= 1 || k === 2 && two >= 1;
    o += sweep(K6, 162, 2, 2 + 5 * add6, 6, C.ink) + fade(mth(K6[0], K6[1] + 10, '2 + 5 = 1', C.ink, 30), go(u, 0.41, 0.45)) + sweep(K3, 142, 2, 2 + 2 * add3, 3, C.ink) + fade(mth(K3[0], K3[1] + 10, '2 + 2 = 1', C.ink, 28), go(u, 0.89, 0.93));
    for (let k = 0; k < 6; k++) o += disc(p6(k), String(k), k % 3, { wd: lit6(k) || (k === 1 && add6 >= 1) ? 5 : 2 });
    for (let k = 0; k < 3; k++) o += disc(p3(k), String(k), k, { wd: lit3(k) ? 5 : 2 });
    const fly = (k, s) => s > 0 && s < 1 ? disc(mid(p6(k), p3(k % 3), s), String(k), k % 3, { op: 1 - 0.3 * s }) : '';
    for (let k = 0; k < 6; k++) o += fly(k, ease(seg(all, k / 9, k / 9 + 0.44)));
    o += fly(1, one) + fly(2, two) + fly(5, five);
  }
  put(root, '.fig', svg(1168, 410, o, null));
}

function drawExamples(root, step, u) {
  if (step > 0) u = 1;
  const w = 264, h = 222, B = [[1.5, 0.5], [0, 1]], A = [[1, 0], [0.5, 2]], p = plane(w, h, [-0.62, 3.95], [-0.4, 3.44]), s1 = go(u, 0.17, 0.24), s2 = go(u, 0.27, 0.35);
  const N = s2 > 0 ? mix(B, matmul(A, B), s2) : mix(I2, B, s1), e1 = mul(N, [1, 0]), e2 = mul(N, [0, 1]), d = N[0][0] * N[1][1] - N[0][1] * N[1][0], sum = add(e1, e2);
  let a = grid(p) + area(p, [[0, 0], [1, 0], [1, 1], [0, 1]], 'none', `stroke="${C.ink3}" stroke-width="2" ${DASH}`) + area(p, [[0, 0], e1, sum, e2], C.acc, `fill-opacity="0.35" stroke="${C.acc}" stroke-width="3.5" stroke-linejoin="round"`) + text(p.X(sum[0] / 2), p.Y(sum[1] / 2) + 8, d.toFixed(d > 0.999 && d < 1.001 ? 0 : 1).replace('.0', ''), C.ink, 26, 'middle', 'font-weight="700"');
  // two swaps, one after the other: each crossing of two strands turns the sign round
  const X = [62, 120, 178], Y = [24, 104, 184], run = [[0, 1, 2], [1, 0, 0], [2, 2, 1]].map(r => r), prog = 2 * seg(u, 0.4, 0.56); let b = '';
  [[0, 1, 2], [1, 0, 0], [2, 2, 1]].forEach((r, i) => { const pt = t => { const k = Math.min(1, Math.floor(t)), f = ease(t - k); return [X[0] + 58 * lerp(r[k], r[k + 1], f), lerp(Y[k], Y[k + 1], t - k)]; }, q = [], n = 48; for (let j = 0; j <= n; j++) q.push(pt(2 * prog / 2 * j / n)); b += path(PX, q, CC[[2, 1, 3][i]], 5) + dot(PX, X[i], Y[0], CC[[2, 1, 3][i]], 8, ''); });
  b += fade(rim([91, 64], 15, C.ink, 2) + text(232, 71, '−1', C.ink, 25), go(prog, 0.5, 0.8)) + fade(rim([149, 144], 15, C.ink, 2) + text(232, 151, '−1', C.ink, 25), go(prog, 1.5, 1.8));
  // the slide rule: lengths are added above, numbers are multiplied below
  const x = k => 32 + 66 * k, g1 = go(u, 0.63, 0.69), g2 = go(u, 0.7, 0.77), len2 = (y, k0, k1, col, s) => s > 0.05 ? arrow(PX, x(k0), y, x(lerp(k0, k1, s)), y, col, 5) : ''; let c = box(14, 76, 236, 34, '#1b2131') + box(14, 114, 236, 34, '#1b2131');
  [0, 1, 2, 3].forEach(k => { c += line(PX, x(k), 100, x(k), 110, C.ink2, 2.5) + line(PX, x(k), 114, x(k), 124, C.ink2, 2.5) + mth(x(k), 97, String(k), C.ink, 21).replace('stroke-width="6"', '') + mth(x(k), 142, ['1', '/e/', '/e/^{2}', '/e/^{3}'][k], C.ink, 21).replace('stroke-width="6"', ''); });
  c += len2(58, 0, 1, C.o, g1) + len2(58, 1, 3, C.b, g2) + len2(166, 0, 1, C.o, g1) + len2(166, 1, 3, C.b, g2) + fade(mth(x(0.5), 45, '+1', C.o, 23) + mth(x(0.5), 194, '×/e/', C.o, 23), g1) + fade(mth(x(2), 45, '+2', C.b, 23) + mth(x(2), 196, '×/e/^{2}', C.b, 23), g2);
  // the clock
  const K = [132, 111], sw = go(u, 0.87, 0.97); let f = rim(K, 74, C.rule, 3) + rim(K, 74, C.ink3, 1.5); for (let k = 0; k < 12; k++) { const q = hour(k, 12, K, 74), z = hour(k, 12, K, 56); f += dot(PX, ...q, k === 9 ? C.o : k === 2 ? C.acc : C.ink3, k === 9 || k === 2 ? 9 : 5, '') + text(z[0], z[1] + 6, k, C.ink2, 17); }
  f += sweep(K, 93, 9, 9 + 5 * sw, 12, C.b) + mth(132, 118, '9 + 5', C.ink, 22);
  figs(root, svg(w, h, a), svg(w, h, b), svg(w, h, c), svg(w, h, f));
}

function drawKernel(root, step, u) {
  // Z6 on a clock; in step 1 its elements go into rows, one row for each coset, beside their image
  const c6 = [185, 238], c3 = [560, 238], y = [104, 238, 372], t0 = step < 1 ? 0 : step > 1 ? 1 : 0, row = [0.12, 0.17, 0.38].map(a => step < 1 ? 0 : step > 1 ? 1 : go(u, a, a + 0.06)), im = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.02, 0.13);
  const p6 = k => mid(hour(k, 6, c6, 122), [k < 3 ? 130 : 240, y[k % 3]], im), p3 = k => mid(hour(k, 3, c3, 92), [c3[0], y[k]], im), ker = step > 0 ? 1 : go(u, 0.14, 0.22); let o = '';
  o += mth(20, 40, Zn(6), C.ink2, 30, 'start') + mth(660, 40, Zn(3), C.ink2, 30, 'end') + fade(rim(c6, 122, C.rule, 3) + rim(c3, 92, C.rule, 3), 1 - im);
  for (let k = 0; k < 3; k++) o += fade(box(82, y[k] - 44, 206, 88, DK[k], CC[k], 'fill-opacity="0.45"'), row[k]);
  const old = 1 - go(u, 0, 0.05);   // what the step before leaves behind goes away softly
  if (step === 1 || step === 2 && old > 0) {   // the band of the kernel, shifted by one and by two
    const before = o; o = ''; const s1 = step > 1 ? 1 : go(u, 0.8, 0.87), s2 = step > 1 ? 1 : go(u, 0.9, 0.97); [[s1, 1], [s2, 2]].forEach(([s, k]) => { if (s > 0) o += fade(box(82, lerp(y[0], y[k], s) - 44, 206, 88, 'none', C.g, 'stroke-dasharray="8 7"').replace('stroke-width="1.5"', 'stroke-width="4"'), step > 1 ? 0 : 1 - go(u, 0.97, 1) * 0.999); });
    [[s1, 1, 66, 12], [s2, 2, 0, -12]].forEach(([s, k, cx, d]) => { if (s > 0.02) { const A = [80, y[0] + d], B = [80, y[k] - 4], q = [], f = t => [lerp(lerp(A[0], cx - 34, t), lerp(cx - 34, B[0], t), t), lerp(A[1], B[1], t)]; for (let i = 0; i <= 30; i++) q.push(f(s * i / 30)); const e = q[30], w = unit(add(e, q[28], -1)); o += path(PX, q.slice(0, 30), C.ink2, 3) + area(PX, [add(e, w, 3), add(add(e, w, -11), [-w[1], w[0]], 6), add(add(e, w, -11), [w[1], -w[0]], 6)], C.ink2) + fade(mth(116, y[k] - 58, '+' + k, C.ink, 25), s); } });
    o = before + fade(o, step > 1 ? old : 1);
  }
  if (step < 1 || step === 1 && old > 0) { const a = step ? 1 : go(u, 0.12, 0.2); o += fade(shoot(p6(0), p3(0), C.g, a) + link(p6(3), p3(0), C.g, 3.5, { bend: 62, head: true, op: a }), step ? old : 1); }
  if (step > 0) for (let k = 0; k < 3; k++) { const s = step > 1 ? 1 : k ? go(u, 0.23 + 0.21 * (k - 1), 0.31 + 0.21 * (k - 1)) : go(u, 0.06, 0.13); if (s > 0.02) o += arrow(PX, 298, y[k], lerp(300, c3[0] - 34, s), y[k], CC[k], 4); }
  if (step > 1) for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) { const z = (u * 5 + i / 4) % 1, on = go(u, 0.46, 0.52) * (1 - go(u, 0.95, 1)); o += dot(PX, lerp(300, c3[0] - 40, z), y[k], '#ffffff', 5, `opacity="${n2(0.9 * on * Math.sin(Math.PI * z))}"`); }
  for (let k = 0; k < 6; k++) { const on = ker > 0 && k % 3 === 0 || row[k % 3] > 0; o += disc(p6(k), String(k), on ? k % 3 : -1, { r: 28, wd: on ? 3.5 : 2, ink: on ? C.ink : C.ink2 }); }
  for (let k = 0; k < 3; k++) { const on = ker > 0 && k === 0 || row[k] > 0; o += disc(p3(k), String(k), on ? k : -1, { r: 28, wd: on ? 3.5 : 2, ink: on ? C.ink : C.ink2 }); }
  if (step < 1 && u > 0.44 || step === 1 && old > 0) o += fade(rim(p6(0), 36, C.g, 2.5) + rim(p6(3), 36, C.g, 2.5), step ? old : go(u, 0.55, 0.62));
  put(root, '.fig', svg(680, 460, o));
}

/** Two clocks with n and m hours: k steps of 1 on the left, k jumps of x on the right. */
function jumps({ n, m: mm, x, k, L, Q, r1, r2, label = null, col = i => -1, big = () => null, chord = C.ink2, op = 1, disc1 = 22 }) {
  const a = i => hour(i, n, L, r1), b = i => hour(i, mm, Q, r2), K = Math.floor(k + 1e-9), f = k - K; let o = rim(L, r1, C.rule, 3) + rim(Q, r2, C.rule, 3);
  if (op > 0) { let s = ''; for (let i = 0; i < Math.min(K + 1, 40); i++) { const e = i < K ? 1 : f; if (e > 0.05) s += arrow(PX, ...b(i * x), ...mid(b(i * x), b((i + 1) * x), e), chord, 2.6); } o += fade(s, op); }
  for (let i = 0; i < mm; i++) { const z = big(i); if (!z) o += dot(PX, ...b(i), C.ink3, 5, ''); }
  for (let i = 0; i < mm; i++) { const z = big(i); if (z) o += dot(PX, ...b(i), z, 11) ; }
  o += sweep(L, r1 + 34, 0, k, n, C.ink2, 3.5);
  for (let i = 0; i < n; i++) o += disc(a(i), String(i), col(i), { r: disc1, size: 21, wd: i === ((K % n) + n) % n && k > 0 ? 4 : 2 });
  return o;
}
function drawWorked(root, step, u) {
  const L = [232, 188], Q = [936, 188], r1 = 122, r2 = 132, out = (i, s, c = C.ink2, sz = 21) => { const q = hour(i, 30, Q, r2 + 34); return mth(q[0], q[1] + 7, s, c, sz); }; let k, x = 7, o = '', cap = '', op = 1;
  const M5 = [0, 5, 10, 15, 20, 25], lab = (i, s, c) => `<g>${out(i, s, c)}</g>`;
  if (step < 1) {
    k = go(u, 0.45, 0.54) + go(u, 0.84, 0.89) + go(u, 0.92, 0.97);
    o = jumps({ n: 12, m: 30, x, k, L, Q, r1, r2, big: i => i === 0 ? C.g : i === 7 && k >= 1 || i === 14 && k >= 2 || i === 21 && k >= 3 ? C.ink : null, col: i => i ? -1 : 0 });
    o += lab(0, '0') + fade(lab(7, '/x/', C.ink), go(u, 0.6, 0.66)) + fade(lab(14, '2/x/', C.ink), go(u, 0.87, 0.9)) + fade(lab(21, '3/x/', C.ink), go(u, 0.95, 0.98));
  } else if (step < 2) {
    k = u < 0.12 ? 3 * 1 : 3 + 9 * clamp(seg(u, 0.13, 0.31)); if (u > 0.31) k = 12; const bad = go(u, 0.4, 0.44), five = go(u, 0.72, 0.8); op = 1 - 0.88 * go(u, 0.58, 0.66);
    const seen = i => { for (let j = 0; j <= Math.floor(k + 1e-9); j++) if ((j * 7) % 30 === i) return true; return false; }, pick = go(u, 0.6, 0.66);
    o = jumps({ n: 12, m: 30, x, k, L, Q, r1, r2, op, col: i => i ? -1 : 0, big: i => i === 0 ? C.g : five > 0 && i % 5 === 0 ? C.acc : i === 24 && bad > 0 && pick < 0.5 ? C.r : i === 24 && bad > 0 ? '#7a3a4c' : seen(i) && pick < 0.5 ? C.ink : null });
    o += lab(0, '0') + fade(lab(7, '7', C.ink), 1 - pick) + fade(lab(14, '14', C.ink), 1 - pick) + fade(lab(21, '21', C.ink), 1 - pick) + fade(lab(24, '24', C.r), bad * (1 - 0.35 * pick)) + fade(M5.slice(1).map(i => lab(i, String(i), '#b9b2ff')).join(''), five);
    if (bad > 0 && pick < 1) o += fade(rim(hour(24, 30, Q, r2), 19, C.r, 3.5), bad * (1 - pick));
  } else {
    x = 10; k = 12 * clamp(seg(u, 0.14, 0.33)); const c = go(u, 0.38, 0.44), im = go(u, 0.4, 0.55), kr = go(u, 0.61, 0.66), d = [0, 3, 6, 9];
    o = jumps({ n: 12, m: 30, x, k, L, Q, r1, r2, chord: C.ink2, col: i => i === 0 || c > 0 ? i % 3 : -1, big: i => i % 10 ? null : CC[i / 10] });
    o += lab(0, '0', c > 0 ? C.g : C.ink2) + lab(10, '10', c > 0 ? C.o : C.ink2) + lab(20, '20', c > 0 ? C.b : C.ink2);
    d.forEach((i, j) => { const f = go(u, 0.68 + 0.04 * j, 0.71 + 0.04 * j); if (f > 0) o += fade(rim(hour(i, 12, L, r1), 28, C.g, 4), f); });
    [0, 10, 20].forEach((i, j) => { const f = go(u, 0.45 + 0.04 * j, 0.48 + 0.04 * j); if (f > 0) o += fade(rim(hour(i, 30, Q, r2), 16, CC[j], 3), f); });
  }
  // the count between the clocks
  const K = Math.floor(k + 1e-9), v = K * x; o += mth(40, 40, Zn(12), C.ink2, 30, 'start') + mth(1128, 40, Zn(30), C.ink2, 30, 'end') + arrow(PX, 440, 100, 728, 100, C.ink2, 4.5) + mth(584, 78, '/φ/', C.ink, 34);
  if (step < 1) { cap = K > 0 ? `/φ/(${K}) = ${K > 1 ? K : ''}/x/` : ''; o += fade(mth(584, 190, cap, C.ink, 34), go(u, 0.6, 0.66)); }
  else { const w = v % 30, bad = step < 2 && u > 0.41; o += mth(584, 168, `/k/ = ${K}`, C.ink, 32) + mth(584, 224, `/k/ × ${x} = ${v}`, C.ink, 32) + mth(584, 280, `/φ/(${K}) = ${w}`, bad ? C.r : step > 1 && K === 12 ? C.g : C.ink, 32) + (bad ? fade(mth(584, 340, 'but 12 = 0 in ' + Zn(12), C.r, 27), go(u, 0.49, 0.54)) : ''); }
  put(root, '.fig', svg(1168, 376, o));
}

function drawNormal(root, step, u) {
  // e -> g -> gn -> g n g^-1 : the walk leaves the band of the kernel and comes back to it; its image goes there and back
  const t = step > 0 ? 1 : 0, at = (a, b) => t ? 1 : go(u, a, b), y = [76, 208], e = [130, y[0]], g = [130, y[1]], gn = [462, y[1]], z = [462, y[0]], n = [296, y[0]], E = [940, y[0]], F = [940, y[1]], a1 = at(0.38, 0.45), a2 = at(0.5, 0.58), a3 = at(0.6, 0.69), r = 30; let o = '';
  o += box(8, 8, 660, 268) + box(800, 8, 360, 268) + mth(28, 40, '/G/', C.ink2, 28, 'start') + mth(1140, 40, '/H/', C.ink2, 28, 'end') + arrow(PX, 680, 142, 788, 142, C.ink2, 5) + mth(734, 120, '/φ/', C.ink, 34);
  o += box(64, y[0] - 44, 588, 88, DK[0], CC[0], 'fill-opacity="0.45"') + box(64, y[1] - 44, 588, 88, DK[1], CC[1], 'fill-opacity="0.45"') + mth(588, y[0] + 9, '/K/', C.g, 28) + fade(mth(588, y[1] + 9, '/gK/', C.o, 28), t ? 1 - go(u, 0.3, 0.34) : 1) + (t ? fade(mth(588, y[1] + 9, '/gK/ = /Kg/', C.o, 24), go(u, 0.34, 0.4)) : '');
  o += shoot(e, g, C.ink, a1, r, r) + shoot(g, gn, C.ink, a2, r, r) + shoot(gn, z, C.ink, a3, r, 42) + shoot(E, F, C.ink, a1, r, r).replace(/<g /, '<g transform="translate(-14 0)" ') + shoot(F, E, C.ink, a3, r, r).replace(/<g /, '<g transform="translate(14 0)" ');
  o += fade(mth(150, 151, '· /g/', C.ink, 25, 'start'), a1) + fade(mth(296, y[1] - 14, '· /n/', C.ink, 25), a2) + fade(mth(482, 151, '· /g/^{−1}', C.ink, 25, 'start'), a3);
  o += fade(mth(908, 151, '· /φ/(/g/)', C.ink, 25, 'end'), a1) + fade(mth(972, 151, '· /φ/(/g/)^{−1}', C.ink, 25, 'start'), a3);
  if (a2 > 0) o += fade(`<path d="M${F[0] + 27} ${F[1] - 14} C${F[0] + 92} ${F[1] - 44} ${F[0] + 92} ${F[1] + 44} ${F[0] + 34} ${F[1] + 17}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>` + area(PX, [[F[0] + 28, F[1] + 15], [F[0] + 42, F[1] + 12], [F[0] + 37, F[1] + 26]], C.ink) + mth(F[0] + 92, y[1] + 9, '· /e/', C.ink, 25, 'start'), a2);
  o += disc(e, '/e/', 0, { r }) + fade(disc(g, '/g/', 1, { r }), at(0.15, 0.2)) + fade(disc(n, '/n/', 0, { r }), at(0.24, 0.29)) + fade(disc(gn, '/gn/', 1, { r }), a2);
  if (a3 > 0) o += fade(box(z[0] - 46, z[1] - 28, 92, 56, DK[0], CC[0]).replace('stroke-width="1.5"', `stroke-width="${t || u > 0.84 ? 4 : 2}"`).replace('rx="16"', 'rx="28"') + mth(z[0], z[1] + 8, '/gng/^{−1}', C.ink, 24).replace('stroke-width="6"', ''), go(a3, 0.6, 1));
  o += disc(E, '/e/', 0, { r, wd: t || u > 0.72 ? 4 : 2 }) + fade(disc(F, '/φ/(/g/)', 1, { r: 32, size: 20 }), t || at(0.38, 0.44));
  put(root, '.fig', svg(1168, 284, o, null));
}

// S3 as six tiles: which coset each lies in, for A3 and for H = {e, (1 2)}, on the left and on the right
const S3T = [['/e/', '(1 2 3)', '(1 3 2)'], ['(1 2)', '(1 3)', '(2 3)']], SIDE = { A: [[[0, 0, 0], [1, 1, 1]], [[0, 0, 0], [1, 1, 1]]], H: [[[0, 1, 2], [0, 1, 2]], [[0, 2, 1], [0, 1, 2]]] };
function drawSides(root, step, u) {
  const w = 160, h = 66, gap = 14, X = [22, 626], Y = 62; let o = '';
  const mode = step === 0 ? go(u, 0.3, 0.4) : step === 1 ? go(u, 0.06, 0.16) : go(u, 0.1, 0.2);   // from the old colours to the new ones
  [0, 1].forEach(s => {
    o += text(X[s] + 262, 34, s ? 'right cosets' : 'left cosets', C.ink2, 23, 'end') + mth(X[s] + 274, 34, step === 1 ? (s ? '/Hg/' : '/gH/') : s ? '/A/_{3} /g/' : '/gA/_{3}', C.ink2, 25, 'start');
    S3T.forEach((r, i) => r.forEach((t, j) => {
      const x = X[s] + j * (w + gap), y = Y + i * (h + gap), A = SIDE.A[s][i][j], H = SIDE.H[s][i][j], tile = (c, op) => op <= 0 ? '' : box(x, y, w, h, c < 0 ? GREY : MID[c], c < 0 ? C.ink3 : CC[c], `opacity="${n2(op)}"`);
      o += step === 0 ? tile(-1, 1) + tile(A, i ? go(u, 0.64, 0.74) : mode) : step === 1 ? tile(A, 1) + tile(H, i * 3 + j === 0 || i * 3 + j === 3 ? mode : go(u, 0.16, 0.23)) : tile(H, 1) + tile(A, mode);
      if (step === 1 && i === 0 && j > 0) { const f = go(u, 0.24, 0.3); o += fade(box(x - 5, y - 5, w + 10, h + 10, 'none', C.y).replace('stroke-width="1.5"', 'stroke-width="4"').replace('rx="16"', 'rx="19"'), f); }
      if (step === 2 && i === 1 && j > 0) { const f = go(u, j === 2 ? 0.46 : 0.54, j === 2 ? 0.51 : 0.59); o += fade(box(x - 5, y - 5, w + 10, h + 10, 'none', '#ffffff').replace('stroke-width="1.5"', 'stroke-width="4"').replace('rx="16"', 'rx="19"'), f); }
      o += mth(x + w / 2, y + h / 2 + 9, t, C.ink, 27).replace('stroke-width="6"', '');
    }));
    if (step === 1) {   // conjugation carries (1 2) to (2 3)
      const f = go(u, 0.8, 0.92), a = [X[s] + w / 2, Y + 2 * h + gap + 6], b = [X[s] + 2 * (w + gap) + w / 2, a[1]], q = []; for (let k = 0; k <= 40; k++) { const z = f * k / 40; q.push([lerp(a[0], b[0], z), a[1] + 128 * z * (1 - z)]); }
      if (f > 0.03) { const e = q[40], d = unit(add(e, q[37], -1)); o += path(PX, q.slice(0, 40), C.r, 4) + area(PX, [add(e, d, 4), add(add(e, d, -11), [-d[1], d[0]], 7), add(add(e, d, -11), [d[1], -d[0]], 7)], C.r); }
      const cx = (a[0] + b[0]) / 2; o += fade(mth(cx, a[1] + 40, '/g/ = (1 3),   /n/ = (1 2)', C.ink, 25), during(u, 0.6, 0.8)) + fade(mth(cx, a[1] + 66, '/gng/^{−1} = (1 3) (1 2) (1 3)^{−1} = (2 3)', C.r, 25), go(u, 0.81, 0.87));
    }
  });
  put(root, '.fig', svg(1168, 296, o));
}

function drawTable(root, step, u) {
  // the table of D4; its rows and columns are sorted by cosets of N = {e, r^2}, then each block becomes one cell
  const col = step > 0 ? 1 : go(u, 0.84, 0.92), nn = step > 0 ? 1 : go(u, 0.5, 0.57), s1 = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.03, 0.15), s2 = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.16, 0.28), sp = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.33, 0.42), mg = step < 2 ? 0 : go(u, 0.21, 0.34);
  const w = 47, pitch = 50, x0 = 64, W = 496, at = (i, s) => { const j = sorted(D4[i]), p = lerp(i, j, s), b = lerp(i, j, s) - lerp(i, j, s) % 2; return x0 + p * pitch + sp * 7 * Math.floor(j / 2) - mg * 1.8 * (j % 2 ? 1 : -1); }; let o = '';
  const cell = (x, y, c, t, lit, sz, a, hd) => `<rect x="${n2(x)}" y="${n2(y)}" width="${w}" height="${w}" rx="${n2(7 * (1 - mg))}" fill="${hd ? '#0f121a' : '#232a3d'}"/>` + (lit > 0 ? `<rect x="${n2(x)}" y="${n2(y)}" width="${w}" height="${w}" rx="${n2(7 * (1 - mg))}" fill="${hd ? DK[c] : MID[c]}" opacity="${n2(lit)}"/>` : '') + (a > 0 ? mth(x + w / 2, y + w / 2 + 7, t, hd && lit > 0.5 ? CC[c] : C.ink, sz, 'middle', `opacity="${n2(a)}"`).replace('stroke-width="6"', '') : '');
  const lit = c => Math.max(col, c === 0 ? nn : 0);
  D4.forEach((a, i) => {
    const y = at(i, s2), c = cosetN(a); o += cell(8, y, c, dname(a), lit(c), 21, 1 - mg, true) + cell(at(i, s1), 8, c, dname(a), lit(c), 21, 1 - mg, true);
    D4.forEach((b, j) => { const p = dmul(a, b), k = cosetN(p); o += cell(at(j, s1), y, k, dname(p), lit(k), 20, 1 - mg); });
  });
  if (mg > 0) {
    const NM = ['/N/', '/rN/', '/sN/', '/rsN/'], c4 = c => x0 + 2 * c * pitch + 7 * c + pitch - 1.5, sq = go(u, 0.86, 0.91); let t = '';
    for (let i = 0; i < 4; i++) { t += mth(8 + w / 2, c4(i) + 8, NM[i], CC[i], 22) + mth(c4(i), 8 + w / 2 + 8, NM[i], CC[i], 22); for (let j = 0; j < 4; j++) { const k = (i ^ j); t += mth(c4(j), c4(i) + 11, NM[k], C.ink, 32).replace('stroke-width="6"', ''); if (i === j && sq > 0) t += fade(box(c4(j) - 50, c4(i) - 50, 100, 100, 'none', '#ffffff').replace('stroke-width="1.5"', 'stroke-width="4"').replace('rx="16"', 'rx="6"'), sq); } }
    o += fade(t, go(mg, 0.5, 1));
  }
  put(root, '.fig', svg(W, W, o));
}

function drawWhy(root, step, u) {
  // two factors, chosen in their cosets, and the coset in which the product lands
  const A = [150, 108], B = [150, 318], blob = (c, k, op = 1, rx = 134, ry = 72) => fade(`<ellipse cx="${c[0]}" cy="${c[1]}" rx="${rx}" ry="${ry}" fill="${DK[k]}" fill-opacity="0.6" stroke="${CC[k]}" stroke-width="2.5"/>`, op), nd = (q, s, k, op = 1, r = 31, size = 23) => op <= 0 ? '' : disc(q, s, k, { r, size, op }); let o = '';
  if (step < 1) {
    const D = [496, 213], a = [90, 108], a2 = [212, 108], b = [90, 318], b2 = [212, 318], p = [466, 146], q = [528, 272], f = go(u, 0.29, 0.36), m1 = go(u, 0.42, 0.48), m2 = go(u, 0.46, 0.52), g = go(u, 0.9, 0.96);
    o += blob(A, 1) + blob(B, 2) + blob(D, 3, go(u, 0.25, 0.31), 128, 128) + mth(150, 24, '/aN/', C.o, 28) + mth(150, 422, '/bN/', C.b, 28) + fade(mth(496, 372, '/abN/', C.acc, 28), go(u, 0.25, 0.31));
    const old = 1 - 0.75 * m1; o += fade(shoot(a, p, C.ink, f, 31, 33) + shoot(b, p, C.ink, f, 31, 33), old) + fade(shoot(a2, q, C.ink, g, 33, 40) + shoot(b2, q, C.ink, g, 33, 40), 1);
    o += nd(a, '/a/', 1) + nd(b, '/b/', 2) + nd(p, '/ab/', 3, f) + nd(a2, '/an/_{1}', 1, Math.max(m1 * 0.999, 0), 33, 21) + nd(b2, '/bn/_{2}', 2, m1, 33, 21) + nd(q, '/an/_{1}/bn/_{2}', 3, g, 42, 21);
  } else {
    const Y = [96, 330], a = [102, 82], a2 = [200, 134], b = [150, 318], p = [452, 96], q = [452, 330], o1 = go(u, 0.42, 0.5), f = go(u, 0.57, 0.65), g = go(u, 0.68, 0.76), bad = go(u, 0.8, 0.86);
    o += blob(A, 1, go(u, 0.4, 0.45)) + blob(B, 1, go(u, 0.4, 0.45)) + blob([496, Y[0]], 2, f, 128, 74) + blob([496, Y[1]], 0, go(u, 0.17, 0.23), 128, 74);
    o += fade(mth(150, 24, '/rH/', C.o, 28) + mth(150, 422, '/rH/', C.o, 28), go(u, 0.4, 0.45)) + fade(mth(496, 200, '/r/^{2}/H/', C.b, 28), f) + fade(mth(496, 252, '/H/', C.g, 28), go(u, 0.17, 0.23));
    o += shoot(a, p, C.ink, f, 31, 33) + shoot(b, p, C.ink, f, 31, 33) + shoot(a2, q, C.r, g, 31, 33) + shoot(b, q, C.r, g, 31, 33);
    o += nd(a, '/r/', 1, o1) + nd(a2, '/rs/', 1, o1) + nd(b, '/r/', 1, o1) + nd(p, '/r/^{2}', 2, f) + nd([540, 96], '/r/^{2}/s/', 2, f * 0.45) + nd(q, '/s/', 0, go(u, 0.3, 0.35)) + nd([540, 330], '/e/', 0, go(u, 0.24, 0.29));
    if (bad > 0) o += fade(rim(p, 40, C.r, 3.5) + rim(q, 40, C.r, 3.5), bad);
  }
  put(root, '.fig', svg(650, 432, o));
  if (step > 0) {   // the whole table in colours, sorted by the left cosets of H = {e, s}
    const ord = [0, 1, 2, 3].flatMap(a => [[a, 0], [a, 1]]), w = 20; let t = '';
    ord.forEach((a, i) => ord.forEach((b, j) => { t += `<rect x="${8 + j * 22 + 6 * (j >> 1)}" y="${8 + i * 22 + 6 * (i >> 1)}" width="${w}" height="${w}" rx="3" fill="${CC[dmul(a, b)[0]]}" fill-opacity="0.8"/>`; }));
    const f = 8 + 2 * 22 + 6 - 4; t += fade(`<rect x="${f}" y="${f}" width="50" height="50" rx="7" fill="none" stroke="#ffffff" stroke-width="3"/>`, go(u, 0.8, 0.86));
    put(root, '.tab', svg(208, 208, t));
  }
}

function drawIso(root, step, u) {
  // G in cosets of K, the quotient, and the image inside H: the example Z12 -> Z30, k -> 10k
  const t = step > 0, at = (a, b) => t ? 1 : go(u, a, b), y = [86, 178, 270], gx = i => 76 + 86 * i, qx = 584, Q = [968, 178], r2 = 116, fall = t ? 1 : seg(u, 0.29, 0.44), nx = at(0.43, 0.49), im = at(0.55, 0.7), P = k => hour(10 * k, 30, Q, r2); let o = '';
  o += box(8, 26, 396, 300) + box(484, 26, 200, 300) + box(764, 26, 396, 300) + mth(206, 16, '/G/ = ' + Zn(12), C.ink2, 25) + mth(962, 16, '/H/ = ' + Zn(30), C.ink2, 25) + fade(mth(584, 16, '/G/&#47;/K/', C.ink2, 25), nx) + rim(Q, r2, C.rule, 3);
  o += fade(arrow(PX, 412, 178, 476, 178, C.ink2, 5) + mth(444, 158, '/π/', C.ink, 28), at(0.3, 0.36)) + fade(arrow(PX, 692, 178, 756, 178, C.ink2, 5) + mth(724, 158, '/φ̄/', C.ink, 28), at(0.52, 0.58));
  for (let k = 0; k < 30; k++) if (k % 10) o += dot(PX, ...hour(k, 30, Q, r2), C.ink3, 4.5, '');
  for (let c = 0; c < 3; c++) {
    o += fade(box(28, y[c] - 40, 356, 80, DK[c], CC[c], 'fill-opacity="0.45"'), at(0.15, 0.22));
    for (let i = 0; i < 4; i++) { const p = [gx(i), y[c]], a = ease(clamp(fall * 2)), b = ease(clamp(fall * 2 - 1)); o += disc(p, String(c + 3 * i), t || u > 0.17 ? c : -1, { r: 25, size: 22, op: 1 - 0.75 * go(fall, 0, 0.1) * (1 - go(fall, 0.55, 0.8)) }); if (fall > 0 && fall < 0.5) o += disc([lerp(p[0], 205, a), y[c]], String(c + 3 * i), c, { r: 25, size: 22 }); }
    const cs = ['/K/', '1 + /K/', '2 + /K/'][c], big = p => box(p[0] - 62, p[1] - 30, 124, 60, DK[c], CC[c]).replace('rx="16"', 'rx="30"').replace('stroke-width="1.5"', 'stroke-width="3"') + mth(p[0], p[1] + 8, cs, C.ink, 25).replace('stroke-width="6"', '');
    if (fall >= 0.5 && fall < 1) o += big([lerp(205, qx, ease(fall * 2 - 1)), y[c]]);
    o += fade(big([qx, y[c]]), fall < 1 ? 0 : 1);
    const s = ease(clamp(im * 1.3 - 0.15 * c)); if (im > 0 && s < 1) o += fade(big(mid([qx, y[c]], P(c), s)), 1 - go(s, 0.7, 1));
    o += disc(P(c), String(10 * c), im > 0 && s >= 0.98 ? c : -1, { r: 24, size: 22, wd: s >= 0.98 && im > 0 ? 4 : 2 });
  }
  o += fade(mth(Q[0], Q[1] + 9, 'Im /φ/', C.ink, 27), at(0.6, 0.66));
  if (step === 1) for (let c = 0; c < 3; c++) { const f = during(u, 0.16 + 0.085 * c, 0.245 + 0.085 * c), g = Math.max(f, during(u, 0.67, 0.83)); o += fade(box(qx - 69, y[c] - 37, 138, 74, 'none', '#ffffff').replace('rx="16"', 'rx="37"').replace('stroke-width="1.5"', 'stroke-width="3.5"'), f) + fade(rim(P(c), 31, '#ffffff', 3.5), g); }
  put(root, '.fig', svg(1168, 334, o, null));
}

function drawCircle(root, step, u) {
  if (step < 1) {
    // the line is wound over the circle: x goes to the point at the angle 2 pi x; at the end the coil falls onto the circle
    const S = space(276, 392, 128, 0, 17 * RAD), w = go(u, 0.03, 0.2), at = t => [Math.cos(TAU * t * w), Math.sin(TAU * t * w), 0.6 + 0.58 * (t + 0.35)], fl = go(u, 0.88, 0.97), dn = p => [p[0], p[1], lerp(p[2], 0, fl)], q = [], c = [], x = 0.5 + 0.26 * Math.sin(ease(seg(u, 0.54, 0.7)) * TAU); let o = '';
    for (let i = 0; i <= 200; i++) q.push(at(-0.35 + i / 200 * 3.8)); for (let i = 0; i <= 80; i++) c.push(S([Math.cos(i / 80 * TAU), Math.sin(i / 80 * TAU), 0]));
    const cir = go(u, 0.12, 0.22); o += fade(path(PX, c, C.ink2, 4), cir) + path(PX, q.map(S), C.acc, 4, fl > 0 ? 'opacity="0.28"' : '') + (fl > 0 ? path(PX, q.map(dn).map(S), C.acc, 5) : '');
    const e = S(at(3.45)); o += mth(e[0] - 24, e[1] + 10, '<tspan font-family="KaTeX_AMS">R</tspan>', '#b9b2ff', 28);
    const zed = go(u, 0.31, 0.37), cs = go(u, 0.53, 0.58), foot = S([1, 0, 0]), pt = [Math.cos(TAU * x), Math.sin(TAU * x), 0], pf = S(pt);
    if (zed > 0) { o += fade(line(PX, ...foot, ...S(at(3)), C.g, 2, DASH), zed); for (let k = 0; k < 4; k++) { const p = S(at(k)); o += fade(dot(PX, ...p, C.g, 9) + mth(p[0] + 26, p[1] + 9, String(k), C.g, 24), zed); } o += fade(dot(PX, ...foot, C.g, 11) + mth(foot[0] + 26, foot[1] + 9, '1', C.g, 25), zed); }
    if (cs > 0) { o += fade(line(PX, ...pf, ...S(at(x + 2)), C.o, 2, DASH), cs); for (let k = 0; k < 3; k++) { const p = S(at(x + k)), f = go(u, 0.69 + 0.04 * k, 0.72 + 0.04 * k); o += fade(dot(PX, ...p, C.o, 9), cs) + fade(mth(p[0] - 18, p[1] + 9, k ? `/x/ + ${k}` : '/x/', C.o, 24, 'end'), f); } o += fade(dot(PX, ...pf, C.o, 11), cs); }
    put(root, '.fig', svg(560, 480, o)); return;
  }
  // diagonal matrices diag(x, y): the determinant is xy, and a coset is one hyperbola
  const p = plane(560, 480, [-3.733, 3.733], [-3.2, 3.2]), hyp = (d, col, wd, op = 1) => op <= 0 ? '' : [1, -1].map(s => curve(p, x => d / x, s > 0 ? 0.12 : -4, s > 0 ? 4 : -0.12, col, wd, 90, `opacity="${n2(op)}"`)).join('');
  const a = go(u, 0.42, 0.5), b = go(u, 0.76, 0.82), dd = u < 0.4 ? 1 : lerp(1, 3, go(u, 0.74, 0.82)); let o = grid(p, 1);
  o += [-5, -4, -3, -2, -1, -0.5, 0.5, 1, 2, 3, 4, 5].map(d => hyp(d, '#39415f', 1.8, go(u, 0.04, 0.12))).join('') + line(p, -5, 0, 5, 0, C.ink3, 2.5) + line(p, 0, -5, 0, 5, C.ink3, 2.5) + hyp(1, C.g, 5, a) + (b > 0 ? hyp(dd, C.o, 5) : '') + hyp(-2, C.b, 5, go(u, 0.84, 0.9));
  [-2.6, -1.9, -1.35, -1, -0.72, -0.5, -0.38, 0.38, 0.5, 0.72, 1, 1.35, 1.9, 2.6].forEach(x => { o += fade(dot(p, x, 1 / x, C.g, 6, ''), a); if (b > 0) o += dot(p, x * dd, 1 / x, C.o, 6, ''); });
  o += fade(mth(p.X(1.61), p.Y(1.08), 'det = 1', C.g, 24), a) + fade(mth(p.X(2.72), p.Y(1.72), 'det = 3', C.o, 24), b) + fade(mth(p.X(-2.3), p.Y(1.7), 'det = −2', C.b, 24), go(u, 0.84, 0.9)) + mth(544, p.Y(0) + 28, '/x/', C.ink2, 24, 'end') + mth(p.X(0) - 12, 26, '/y/', C.ink2, 24, 'end');
  put(root, '.fig', svg(560, 480, o));
}

function drawQ8(root, step, u) {
  const X = [120, 262, 404, 546], y = [104, 214], N = ['1', '/i/', '/j/', '/k/'], q = [800, 906, 1012, 1118].map((x, i) => [x - 12, 159]), at = (a, b) => go(u, a, b), col = at(0.55, 0.62), two = at(0.42, 0.48), mg = at(0.6, 0.7), nw = at(0.7, 0.78); let o = '';
  o += box(724, 10, 436, 290) + arrow(PX, 656, 159, 712, 159, C.ink2, 5) + fade(mth(748, 46, '/Q/_{8}&#47;{1, −1}', C.ink2, 28, 'start'), mg);
  if (mg > 0 && mg < 1) X.forEach((x, c) => { [0, 1].forEach(i => { o += disc(mid([x, y[i]], q[c], mg), (i ? '−' : '') + N[c], c, { r: 31 }); }); });
  o += box(24, 10, 620, 290) + mth(48, 46, '/Q/_{8}', C.ink2, 28, 'start');
  X.forEach((x, c) => { o += fade(box(x - 50, 58, 100, 206, DK[c], CC[c], 'fill-opacity="0.45"'), col); [0, 1].forEach(i => { const p = [x, y[i]]; o += disc(p, (i ? '−' : '') + N[c], col > 0 ? c : -1, { r: 31 }) + (c === 0 && i === 1 ? fade(rim(p, 38, C.y, 4), two) : ''); }); });
  o += fade(text(120, 290, 'order 2', C.y, 20, 'middle', 'font-weight="600"'), two) + fade([262, 404, 546].map(x => text(x, 290, 'order 4', C.ink3, 20)).join(''), two);
  q.forEach((p, c) => { o += fade(disc(p, ['1', '/i/', '/j/', '/k/'].map(s => '±' + s)[c], c, { r: 40, size: 26, wd: 3 }), go(mg, 0.8, 1)); if (c) o += fade(rim(p, 48, C.y, 4) + text(p[0], p[1] + 80, 'order 2', C.y, 20, 'middle', 'font-weight="600"'), nw); });
  put(root, '.fig', svg(1168, 310, o, null));
}

// the ten subgroups of D4: name, place, those directly below; the first five contain N = <r^2>
const LAT = [['/D/_{4}', 330, 36, [1, 2, 3]], ['⟨/r/^{2}, /s/⟩', 130, 124, [4, 5, 6]], ['⟨/r/⟩', 330, 124, [4]], ['⟨/r/^{2}, /rs/⟩', 530, 124, [4, 7, 8]], ['⟨/r/^{2}⟩', 330, 214, [9]], ['⟨/s/⟩', 60, 214, [9]], ['⟨/r/^{2}/s/⟩', 194, 214, [9]], ['⟨/rs/⟩', 466, 214, [9]], ['⟨/r/^{3}/s/⟩', 600, 214, [9]], ['{/e/}', 330, 302, []]];
const QUO = [['/D/_{4}&#47;/N/', 940, 58], ['⟨/r/^{2}, /s/⟩&#47;/N/', 794, 169], ['⟨/r/⟩&#47;/N/', 940, 169], ['⟨/r/^{2}, /rs/⟩&#47;/N/', 1086, 169], ['/N/&#47;/N/', 940, 280]];
function pill(x, y, s, c, w, op = 1, sz = 23) {
  return fade(box(x - w / 2, y - 23, w, 46, c < 0 ? GREY : DK[c], c < 0 ? C.ink3 : CC[c]).replace('rx="16"', 'rx="23"').replace('stroke-width="1.5"', 'stroke-width="2.5"') + mth(x, y + 8, s, C.ink, sz).replace('stroke-width="6"', ''), op);
}
function drawLattice(root, step, u) {
  const on = step > 0 ? 1 : go(u, 0.46, 0.52), five = step > 0 ? 1 : go(u, 0.65, 0.71), fly = step > 0 ? 1 : go(u, 0.76, 0.9), any = step > 0 ? 0 : 1 - go(u, 0.43, 0.47); let o = '';
  const P = LAT.map(q => [q[1], q[2]]), Q = QUO.map(q => [q[1], q[2]]), w = i => i === 1 || i === 3 ? 116 : 92, ql = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [3, 4]];
  if (any > 0) {   // any group first: G, K, N on the left, their quotients on the right
    const L = go(u, 0.2, 0.26), y = [58, 169, 280], v = x => line(PX, x, 82, x, 145, C.g, 3.5) + line(PX, x, 193, x, 256, C.g, 3.5);
    o += fade(fade(v(940) + ['/G/', '/K/', '/N/'].map((s, i) => pill(940, y[i], s + '&#47;/N/', 0, 110)).join(''), go(u, 0.03, 0.08)) + fade(v(330) + ['/G/', '/K/', '/N/'].map((s, i) => pill(330, y[i], s, 0, 92) + arrow(PX, 640, y[i], 420, y[i], C.ink2, 3.5) + arrow(PX, 630, y[i], 850, y[i], C.ink2, 3.5)).join(''), L), any);
  }
  LAT.forEach((q, i) => q[3].forEach(j => { const a = i < 5 && j < 5; o += fade(line(PX, ...P[i], ...P[j], a && five > 0.5 ? C.g : C.ink3, a && five > 0.5 ? 3.5 : 2), on * (a ? 1 : 1 - 0.6 * five)); }));
  o += fade(ql.map(([i, j]) => line(PX, ...Q[i], ...Q[j], C.g, 3.5)).join(''), go(fly, 0.85, 1));
  LAT.forEach((q, i) => { const dim = i < 5 ? 1 : 1 - 0.5 * five; o += on > 0 ? fade(box(P[i][0] - w(i) / 2, P[i][1] - 23, w(i), 46, C.bg, C.bg).replace('rx="16"', 'rx="23"'), on) + pill(...P[i], q[0], i < 5 && five > 0.5 ? 0 : -1, w(i), on * dim) : ''; });
  QUO.forEach((q, i) => { const s = ease(clamp(fly * 1.2 - 0.05 * i)); if (s > 0) o += pill(...mid(P[i], Q[i], s), s < 0.5 ? LAT[i][0] : q[0], 0, lerp(w(i), i === 1 || i === 3 ? 136 : 110, s), 1, 22); });
  if (step > 0) {   // K = <r>, and its image in the quotient by N
    const halo = (x, y, wd, op) => fade(box(x - wd / 2 - 6, y - 29, wd + 12, 58, 'none', C.y).replace('rx="16"', 'rx="29"').replace('stroke-width="1.5"', 'stroke-width="4"'), op), k1 = go(u, 0.02, 0.08), k2 = go(u, 0.48, 0.55);
    o += halo(...P[2], 92, k1) + fade(mth(396, 102, '/K/', C.y, 26), k1) + fade(mth(396, 240, '/N/', C.g, 26), k1) + halo(...Q[2], 110, k2) + fade(mth(948, 130, '/K/&#47;/N/', C.y, 20, 'start'), k2);
  }
  o += fade(text(330, 348, 'subgroups of D₄', C.ink2, 20), on) + fade(text(940, 348, 'subgroups of D₄/N', C.ink2, 20), go(fly, 0.85, 1));
  put(root, '.fig', svg(1168, 360, o));
}

function drawQuestion(root, step, u) {
  const L = [160, 220], Q = [494, 220], r1 = 104, r2 = 104, lab = (i, s, c) => { const q = hour(i, 12, Q, r2 + 27); return mth(q[0], q[1] + 7, s, c, 20); }, ph = step > 0, five = ph ? go(u, 0.33, 0.42) : 0, k = ph ? 8 * clamp(seg(u, 0.55, 0.68)) : 0, c = ph ? go(u, 0.69, 0.72) : 0, kr = ph ? go(u, 0.86, 0.92) : 0;
  let o = jumps({ n: 8, m: 12, x: 3, k, L, Q, r1, r2, disc1: 21, col: i => i === 0 ? 0 : c > 0 ? i % 4 : -1, big: i => i === 0 ? C.g : i % 3 === 0 && (five > 0) ? (c > 0 || k > 0 ? CC[i / 3] : '#b9b2ff') : null });
  o += mth(28, 44, Zn(8), C.ink2, 30, 'start') + mth(626, 44, Zn(12), C.ink2, 30, 'end') + arrow(PX, 296, 60, 356, 60, C.ink2, 4.5) + mth(326, 42, '/φ/', C.ink, 30) + lab(0, '0', C.ink2) + fade([3, 6, 9].map(i => lab(i, String(i), c > 0 ? CC[i / 3] : '#b9b2ff')).join(''), five) + fade([0, 4].map(i => rim(hour(i, 8, L, r1), 27, C.g, 4)).join(''), kr);
  for (let i = 1; i < 12; i++) o += fade(lab(i, String(i), C.ink3), ph ? 1 - go(u, 0.27, 0.33) : 1);
  put(root, '.fig', svg(650, 420, o));
}

const kc = (k, s) => col(CC[k], s), P3 = (a, b, c) => R`(${a}\;${b}\;${c})`, P2 = (a, b) => R`(${a}\;${b})`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(5, 'Homomorphisms and<br>quotient groups', 'What a map loses, and what remains', 'Abstract Algebra'),
    steps: [{ anim: true, say: 'Welcome to this class on homomorphisms and quotient groups. Some maps between groups lose information, but they still respect the operation. What is lost, and what remains? One theorem answers both questions.' }],
  },
  {
    id: 'def', chapter: 'Maps that respect products', draw: drawDef,
    html: head(1, 'Maps that respect products') + `<div class="stack tight" style="gap:16px"><div class="fig"></div>
        <div class="two" style="grid-template-columns:1.12fr 1fr">${card('Definition · homomorphism', M(R`\varphi(ab) = \varphi(a)\,\varphi(b) \quad\text{for all } a, b \in G`), 'thm')}
        <div data-u="1" data-gone style="align-self:center"><div data-at="0:0.5">${M(R`\text{multiply, then map:}\quad \varphi(ab)`, 24)}</div><div data-at="0:0.74">${M(R`\text{map, then multiply:}\quad \varphi(a)\,\varphi(b)`, 24)}</div></div><div data-s="1" data-gone style="align-self:center"><div data-at="1:0.56">${M(R`\varphi(2 + 5) = \varphi(1) = ${kc(1, '1')}`, 24)}</div><div data-at="1:0.9">${M(R`\varphi(2) + \varphi(5) = ${kc(2, '2')} + ${kc(2, '2')} = ${kc(1, '1')}`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A homomorphism is a map phi from a group G to a group H that respects the operation. Multiply two elements in G, and then apply phi. Or apply phi first, and then multiply in H. Both results must agree, for every pair.' },
      { anim: true, say: 'Here is an example: the remainder on division by three, from Z mod six to Z mod three. Add two and five on the left: the answer is one, and phi sends one to one. Now map first. Two and five both go to two, and two plus two is one again.' },
    ],
  },
  {
    id: 'examples', chapter: 'Examples you know', draw: drawExamples,
    html: head(1, 'Examples you know') + `<div class="stack tight" style="gap:26px"><div class="four" style="gap:24px">
        <div data-at="0:0.15"><div class="fig"></div><h3 style="margin-top:12px">Determinant</h3><span style="font-size:21px;white-space:nowrap">${m(R`\det(AB) = \det A\,\det B`)}</span></div><div data-at="0:0.38"><div class="fig"></div><h3 style="margin-top:12px">Sign</h3><span style="font-size:21px;white-space:nowrap">${m(R`\operatorname{sgn}(\sigma\tau) = \operatorname{sgn}\sigma\,\operatorname{sgn}\tau`)}</span></div>
        <div data-at="0:0.61"><div class="fig"></div><h3 style="margin-top:12px">Exponential</h3><span style="font-size:21px;white-space:nowrap">${m(R`e^{z + w} = e^z\,e^w`)}</span></div><div data-at="0:0.83"><div class="fig"></div><h3 style="margin-top:12px">Remainder</h3><span style="font-size:21px;white-space:nowrap">${m(R`\mathbb Z \to \mathbb Z_{12}, \; k \mapsto k \bmod 12`)}</span></div></div>
        <div data-s="1" class="two" style="grid-template-columns:1.6fr 1fr">${card('Every homomorphism', `<div style="display:flex;justify-content:space-around;align-items:center">${M(R`\varphi(e_G) = e_H \quad \varphi(a^{-1}) = \varphi(a)^{-1}`, 22)}<div data-at="1:0.36">${M(R`\operatorname{ord}\varphi(a) \mid \operatorname{ord}a`, 22)}<p class="center soft" style="font-size:18px">if finite</p></div></div>`, 'ok', 'style="height:100%"')}<div data-at="1:0.66">${card('Not a homomorphism', M(R`\mathbb Z \to \mathbb Z, \; k \mapsto k + 1`, 22) + M(R`0 \mapsto 1 \neq 0`, 22), 'bad')}</div></div></div>`,
    steps: [
      { anim: true, say: 'You already know several. The determinant of a product is the product of the determinants. The sign of a permutation does the same. The exponential function turns sums into products. The remainder modulo n respects addition.' },
      { anim: true, say: 'Every homomorphism sends the identity to the identity, and inverses to inverses. If an element has finite order, the order of its image divides that order. So adding one to every integer is not a homomorphism: zero does not go to zero.' },
    ],
  },
  {
    id: 'kernel', chapter: 'The kernel', draw: drawKernel,
    html: head(2, 'The kernel') + `<div class="cols"><div class="col" style="width:680px"><div class="fig"></div></div><div class="col grow">
        ${card('Definition · kernel', M(R`\ker\varphi = \{g \in G : \varphi(g) = e_H\}`, 24), 'thm', 'data-at="0:0.24"')}
        <div data-at="0:0.56">${M(R`K = \ker\varphi = ${kc(0, R`\{0, 3\}`)}`)}</div>
        <div data-s="1" data-u="2"><div data-at="1:0.8">${M(R`1 + K = ${kc(1, R`\{1, 4\}`)}`)}</div><div data-at="1:0.9">${M(R`2 + K = ${kc(2, R`\{2, 5\}`)}`)}</div></div>
        <div data-s="2" data-gone>${card('Theorem', M(R`\varphi(a) = \varphi(b) \iff aK = bK`) + `<div data-at="2:0.72">${M(R`\varphi \text{ injective} \iff K = \{e\}`)}</div>`, 'thm', 'data-at="2:0.18"')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Which elements does phi send to the identity? They form the kernel of phi. For our map, the kernel contains zero and three. It is always a subgroup of G, and it measures how much is lost.' },
      { anim: true, say: 'What about the others? One and four go to one. Two and five go to two. These sets are the cohsets of the kernel: shift zero and three by one, and then by two.' },
      { anim: true, say: 'This is always true. Two elements have the same image exactly when they are in the same coset of the kernel. So phi collapses each coset to one point. It is injective exactly when the kernel contains only the identity.' },
    ],
  },
  {
    id: 'worked', chapter: 'All maps from ℤ₁₂ to ℤ₃₀', draw: drawWorked,
    html: head(2, 'A worked example') + `<div class="stack tight" style="gap:18px"><div class="fig"></div><div class="steps3">
        <div data-at="0:0.79">${card('One number decides', M(R`\varphi(k) = kx \bmod 30`, 23) + M(R`x = \varphi(1)`, 23), '', 'style="height:100%"')}</div>
        <div data-s="1"><div data-at="1:0.6" style="height:100%">${card('Possible values', M(R`12x \equiv 0 \pmod{30} \iff 5 \mid x`, 22) + `<div data-at="1:0.78">${M(R`x \in \{0, 5, 10, 15, 20, 25\}`, 22)}</div>`, 'thm', 'style="height:100%"')}</div></div>
        <div data-s="2"><div data-at="2:0.02" style="height:100%">${card('One of the six', `<p class="center" style="font-size:22px">${m('x = 10')}<span data-at="2:0.38">${m(R`: \;\; \operatorname{Im}\varphi = \{0, 10, 20\}`)}</span></p><p class="center" style="font-size:22px;margin-top:6px" data-at="2:0.62">${m(R`\ker\varphi = ${kc(0, R`\{0, 3, 6, 9\}`)}`)}</p><p class="center" style="font-size:22px;margin-top:6px" data-at="2:0.86">${m(R`${kc(0, '4')}\cdot 3 = 12`)}</p>`, 'ok', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us find all homomorphisms from Z mod twelve to Z mod thirty. One generates the first group, so x, the image of one, decides everything. Phi of k is then k times x.' },
      { anim: true, say: 'Can x be seven? Take twelve steps. On the left, we are back at zero, but on the right at twenty-four. So this fails. Twelve x must be a multiple of thirty, so x must be a multiple of five. That leaves six homomorphisms.' },
      { anim: true, say: 'Take x equals ten. Now twelve steps lead back to zero on both sides. The image has three elements: zero, ten and twenty. The kernel has four: zero, three, six and nine. And four times three is twelve.' },
    ],
  },
  {
    id: 'normal', chapter: 'Normal subgroups', draw: drawNormal,
    html: head(3, 'Normal subgroups') + `<div class="stack tight" style="gap:8px"><div class="fig"></div>
        <div style="display:flex;justify-content:center;gap:12px;align-items:center"><div data-at="0:0.36">${M(R`\varphi(gng^{-1}) = \varphi(g)\,e\,\varphi(g)^{-1}`)}</div><div data-at="0:0.71">${M(R`= e`)}</div></div>
        <div style="height:196px"><div data-u="1" data-gone data-at="0:0.82">${card('For every kernel K', M(R`gng^{-1} \in K \;\text{ for all } g \in G, \; n \in K`, 25), 'thm')}</div><div data-s="1" data-gone class="two" style="grid-template-columns:1.25fr 1fr"><div>${card(R`Definition · N is normal in G`, M(R`gng^{-1} \in N \;\text{ for all } g \in G, \; n \in N`, 23) + `<div data-at="1:0.22">${M(R`\iff\quad gN = Ng \;\text{ for all } g \in G`, 23)}</div>`, 'thm', 'style="height:100%"')}</div>
        <div data-at="1:0.57" style="height:100%">${card('Always normal', `<p class="center">every subgroup of an abelian group</p><p class="center" data-at="1:0.8" style="margin-top:8px">every subgroup of index 2</p>`, 'ok', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A kernel has a special property. Take any g in G, and any n in the kernel. Phi of g n g inverse is phi of g, times the identity, times the inverse of phi of g. That is the identity. So g n g inverse is in the kernel again.' },
      { anim: true, say: 'A subgroup with this property is called normal. This means: for every g, the left coset g N and the right coset N g are the same set. In an abelian group, every subgroup is normal. In any group, so is every subgroup of index two.' },
    ],
  },
  {
    id: 'sides', chapter: 'Left and right cosets', draw: drawSides,
    html: head(3, 'Left and right cosets') + `<div class="stack tight" style="gap:22px"><div class="fig"></div><div style="height:206px">
        <div data-u="1" data-gone data-at="0:0.3">${card('Normal in S₃', M(R`A_3 = ${kc(0, R`\{e, \; ${P3(1, 2, 3)}, \; ${P3(1, 3, 2)}\}`)}`) + `<div data-at="0:0.64">${M(R`gA_3 = A_3\,g \quad\text{for all } g \in S_3`)}</div>`, 'ok')}</div>
        <div data-s="1" data-u="2" data-gone>${card('Not normal in S₃', M(R`H = ${kc(0, R`\{e, \; ${P2(1, 2)}\}`)}`) + `<div data-at="1:0.41">${M(R`${P2(1, 3)}H = \{${P2(1, 3)}, \; ${P3(1, 2, 3)}\} \;\neq\; H${P2(1, 3)} = \{${P2(1, 3)}, \; ${P3(1, 3, 2)}\}`)}</div>`, 'bad')}</div>
        <div data-s="2" data-gone>${card('Warning · equal cosets, different products', `<div data-at="2:0.46">${M(R`${P2(1, 2)}${P3(1, 2, 3)} = ${P2(2, 3)} \;\neq\; ${P2(1, 3)} = ${P3(1, 2, 3)}${P2(1, 2)}`)}</div><p class="center" data-at="2:0.76">Both products are in the coset ${m(R`${P2(1, 2)}A_3 = A_3${P2(1, 2)}`)}.</p>`, 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here are the six elements of S three, twice. The subgroup A three contains the identity and the two three-cycles. Its left cohsets and its right cohsets are the same sets, so A three is normal.' },
      { anim: true, say: 'Now take H, with the identity and the swap of one and two. Each three-cycle has one colour on the left, and another on the right. So left and right cohsets differ, and H is not normal. Let g be the swap of one and three, and let n be the swap in H. Then g n g inverse is the swap of two and three, which is not in H.' },
      { anim: true, say: 'Normal does not mean that g commutes with every n. Multiply the swap of one and two by a three-cycle, in both orders. The products are different, but both are in the same coset, and that is all we need.' },
    ],
  },
  {
    id: 'table', chapter: 'The quotient group', draw: drawTable,
    html: head(4, 'The quotient group') + `<div class="cols" style="gap:44px"><div class="col" style="width:496px"><div class="fig"></div></div><div class="col grow">
        <div style="display:flex;justify-content:center;gap:12px"><div data-at="0:0.5">${M(R`N = ${kc(0, R`\{e, r^2\}`)}`)}</div><div data-at="0:0.77">${M(R`\text{is normal in } D_4`)}</div></div>
        <div data-at="0:0.8">${M(R`${kc(0, 'N')}, \quad rN = ${kc(1, R`\{r, r^3\}`)}, \quad sN = ${kc(2, R`\{s, r^2s\}`)}, \quad rsN = ${kc(3, R`\{rs, r^3s\}`)}`, 22)}</div>
        <div data-s="1"><div data-at="1:0.56">${card('', `<p class="center">Each small square has one colour.</p>`, 'ok')}</div></div>
        <div data-s="2"><div data-at="2:0.4">${card('Quotient group G/N', `<p class="center">its elements are the cosets of ${m('N')}</p>` + M(R`(aN)(bN) = (ab)N, \qquad |G/N| = [G : N]`, 24) + `<div data-at="2:0.72">${M(R`D_4/\langle r^2\rangle \cong V_4, \qquad 8/2 = 4`, 24)}</div>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now comes the reward. This is the multiplication table of D four, the symmetries of a square. The subgroup N contains the identity and the half turn, r squared. It is normal, and it has four cohsets, each in its own colour.' },
      { anim: true, say: 'Sort the rows and columns, so that each coset stands together. Look at the small squares, two by two. Every one has a single colour. So the colour of a product depends only on the colours of its factors.' },
      { anim: true, say: 'So we can multiply the colours themselves. Each small square becomes one cell, and we get a new group, whose elements are the cohsets. This is the quotient group, G mod N. Here it is the Klein four-group: four elements, each its own inverse.' },
    ],
  },
  {
    id: 'why', chapter: 'Why N must be normal', draw: drawWhy,
    html: head(4, 'Why N must be normal') + `<div class="cols"><div class="col" style="width:650px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone data-at="0:0.25">${card('Rule', M(R`(${kc(1, 'aN')})(${kc(2, 'bN')}) = ${kc(3, '(ab)N')}`, 27), 'thm')}</div>
        <div data-u="1" data-gone data-at="0:0.55">${M(R`(a\,n_1)(b\,n_2)`)}</div>
        <div data-u="1" data-gone data-at="0:0.69">${M(R`= ab\,\underbrace{(b^{-1}n_1b)}_{\in N}\,n_2`)}</div>
        <div data-u="1" data-gone data-at="0:0.9">${M(R`\in\; ${kc(3, '(ab)N')}`)}</div>
        <div data-s="1" data-gone>${card('Not normal in D₄', M(R`H = ${kc(0, R`\{e, s\}`)}`) + `<div data-at="1:0.58">${M(R`r\cdot r = ${kc(2, 'r^2')}`, 24)}</div><div data-at="1:0.68">${M(R`rs\cdot r = r\,r^{-1}s = ${kc(0, 's')}`, 24)}</div>`, 'bad')}
        <div data-at="1:0.8" style="display:flex;gap:20px;align-items:center;margin-top:18px"><div class="tab"></div><p class="soft small">The table of ${m('D_4')}, sorted by the left cosets of ${m('H')}: some small squares have two colours.</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'We multiply two cohsets by multiplying representatives, one element from each: ay N times b N is ay b N. But a coset has many representatives. With others, two factors from N come in. Because N is normal, the first one can move past b and stay in N. So the answer is the same coset.' },
      { anim: true, say: 'Without normality, this breaks. In D four, take H with the identity and one reflection, s. The elements r and r s are in the same coset. But r times r is r squared, and r s times r is s. Those are in different cohsets, so the rule has no clear answer.' },
    ],
  },
  {
    id: 'iso', chapter: 'The first isomorphism theorem', draw: drawIso,
    html: head(5, 'The first isomorphism theorem') + `<div class="stack tight" style="gap:18px"><div class="fig"></div>
        <div class="two" style="grid-template-columns:1.25fr 1fr"><div data-at="0:0.74">${card('Theorem', M(R`K = \ker\varphi:\quad G/K \;\cong\; \operatorname{Im}\varphi, \qquad aK \mapsto \varphi(a)`, 24), 'thm', 'style="height:100%"')}</div><div data-s="2"><div data-at="2:0.36">${card('G finite', `<div style="display:flex;justify-content:center;align-items:center;gap:34px">${M(R`|G| = |\!\ker\varphi|\cdot|\!\operatorname{Im}\varphi|`, 24)}<div data-at="2:0.74">${M(R`12 = ${kc(0, '4')}\cdot 3`, 24)}</div></div>`, 'ok')}</div></div></div>
        <div data-s="1" class="facts" style="grid-template-columns:repeat(4,1fr);text-align:center;font-size:22px"><div data-at="1:0.46">well defined</div><div data-at="1:0.56">injective</div><div data-at="1:0.7">onto the image</div><div data-at="1:0.84">respects products</div></div></div>`,
    steps: [
      { anim: true, say: 'Now put everything together. G is divided into the cohsets of the kernel K. Collapse each coset to a point, and you get the quotient, G mod K. Its elements correspond exactly to the points of the image. This is the first isomorphism theorem: G mod K is isomorphic to the image of phi.' },
      { anim: true, say: 'Why is it true? Two cohsets are equal exactly when their images are equal. So the new map is well defined and injective. It reaches every point of the image, and it respects products, because phi does.' },
      { anim: true, say: 'For a finite group, this gives a counting rule. The order of G is the order of the kernel times the order of the image. Here, twelve is four times three.' },
    ],
  },
  {
    id: 'circle', chapter: 'Two quotients to remember', draw: drawCircle,
    html: head(5, 'Two quotients to remember') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone data-at="0:0.12">${M(R`\varphi\colon \mathbb R \to \mathbb C^\times, \quad \varphi(x) = e^{2\pi i x}`)}</div><div data-u="1" data-gone data-at="0:0.42">${M(R`\ker\varphi = ${kc(0, R`\mathbb Z`)}`)}</div>
        <div data-at="0:0.88">${card('Winding a line round a circle', M(R`\mathbb R/\mathbb Z \;\cong\; \{z \in \mathbb C : |z| = 1\}`), 'thm')}</div>
        <div data-s="1" data-gone>${card('All matrices with one determinant', M(R`\det\colon \mathrm{GL}_n(\mathbb R) \to \mathbb R^\times, \quad \ker = ${kc(0, R`\mathrm{SL}_n(\mathbb R)`)}`, 24) + `<div data-at="1:0.6">${M(R`\mathrm{GL}_n(\mathbb R)/\mathrm{SL}_n(\mathbb R) \;\cong\; \mathbb R^\times`, 26)}</div>`, 'thm', 'data-at="1:0.05"')}<p class="center soft small" style="margin-top:14px">In the picture: the matrices ${m(R`\begin{pmatrix}x&0\\0&y\end{pmatrix}`)}, ${m('xy \\neq 0')}</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Wind the real line round a circle: send x to e to the two pi i x. Exactly the integers go to one, so the kernel is Z. Above each point of the circle lies a whole coset: x, x plus one, x plus two, and so on. So R mod Z is isomorphic to the circle group.' },
      { anim: true, say: 'The determinant maps the invertible real n by n matrices onto the non-zero real numbers. Its kernel is S L n, the matrices of determinant one. So the quotient is isomorphic to the non-zero real numbers, and one coset contains all matrices with a given determinant.' },
    ],
  },
  {
    id: 'q8', chapter: 'A quotient is not a subgroup', draw: drawQ8,
    html: head(5, 'A quotient is not a subgroup') + `<div class="stack tight" style="gap:26px"><div class="fig"></div>
        <div class="two" style="grid-template-columns:1.2fr 1fr"><div data-at="0:0.32">${card('Quaternion group', M(R`Q_8 = \{\pm1, \pm i, \pm j, \pm k\}, \quad i^2 = j^2 = k^2 = ijk = -1`, 21), '', 'style="height:100%"')}</div><div data-at="0:0.66">${card('Quotient', M(R`(\pm i)^2 = -1 \in ${kc(0, R`\{1, -1\}`)}, \quad Q_8/\{1, -1\} \cong V_4`, 21), 'thm', 'style="height:100%"')}</div></div>
        <div data-at="0:0.8">${card('Common mistake', `<p class="center">${m('G/N')} is a new group. ${m('G')} need not contain a copy of it.</p>`, 'warn')}</div></div>`,
    steps: [
      { anim: true, say: 'Do not think of G mod N as a subgroup of G. Its elements are cohsets. In the quaternion group, only minus one has order two. But divide by the subgroup of one and minus one, and three elements have order two. So no subgroup of the quaternion group is a copy of this quotient.' },
    ],
  },
  {
    id: 'corr', chapter: 'Subgroups of a quotient', draw: drawLattice,
    html: head(6, 'Subgroups of a quotient') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div class="two"><div data-at="0:0.2" style="height:100%">${card('Correspondence', `<p class="center">subgroups ${m('K')} with ${m(R`N \subseteq K \subseteq G`)}</p>` + M(R`K \;\longleftrightarrow\; K/N`, 25) + `<p class="center soft small" data-at="0:0.65">here 5 of the 10 subgroups of ${m('D_4')}</p>`, 'thm', 'style="height:100%"')}</div><div data-s="1"><div data-at="1:0.04" style="height:100%">${card('Third isomorphism theorem', `<p class="center">${m(R`N \subseteq K`)}, both normal in ${m('G')}</p><div data-at="1:0.34">${M(R`(G/N)\big/(K/N) \;\cong\; G/K`, 25)}</div><p class="center soft small" data-at="1:0.62">here ${m(R`(8/2)\big/(4/2) = 2 = 8/4`)}</p>`, 'thm', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What are the subgroups of a quotient? They correspond exactly to the subgroups of G that contain N. Here are all ten subgroups of D four. Five of them contain N. Divide them by N, and you get the five subgroups of the Klein four-group.' },
      { anim: true, say: 'If K is a normal subgroup that contains N, you can divide in two stages: first by N, and then by K mod N. The result is G mod K. This is the third isomorphism theorem.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(6, 'Try one yourself') + `<div class="cols"><div class="col" style="width:650px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>How many homomorphisms are there from ${m(R`\mathbb Z_8`)} to ${m(R`\mathbb Z_{12}`)}?</p><p style="margin-top:8px" data-at="0:0.57">If ${m(R`\varphi(1) = 3`)}, what is ${m(R`\ker\varphi`)}?</p>`)}
        <div data-s="1"><div data-at="1:0.15">${M(R`8x \equiv 0 \pmod{12} \iff 3 \mid x`, 24)}</div><div data-at="1:0.34">${M(R`x \in \{0, 3, 6, 9\}: \quad \textcolor{${C.g}}{\textbf{4}} \text{ maps}`, 24)}</div></div>
        <div data-s="1"><div data-at="1:0.56">${M(R`x = 3: \quad |\!\operatorname{Im}\varphi| = 4`, 24)}</div><div data-at="1:0.72">${M(R`|\!\ker\varphi| = 8/4 = 2`, 24)}</div><div data-at="1:0.86">${M(R`\ker\varphi = ${kc(0, R`\{0, 4\}`)}`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. How many homomorphisms are there from Z mod eight to Z mod twelve? And if one goes to three, what is the kernel? Pause the video to try it.' },
      { anim: true, say: 'Let x be the image of one. Eight x must be a multiple of twelve, so x is zero, three, six or nine: four homomorphisms. If x is three, the image has four elements. Eight divided by four is two, so the kernel has two elements: zero and four.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(7, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`\varphi(ab) = \varphi(a)\,\varphi(b), \qquad \varphi(a) = \varphi(b) \iff aK = bK`)}<p>The kernel ${m('K')} is a normal subgroup, and each of its cosets goes to one point.</p></div>
        <div data-s="1" class="card">${M(R`(aN)(bN) = (ab)N, \qquad |G/N| = [G : N]`)}<p>The cosets of ${m('N')} form a group exactly when ${m('N')} is normal: ${m('gN = Ng')} for all ${m('g')}.</p></div>
        <div data-s="2" class="card">${M(R`G/\ker\varphi \;\cong\; \operatorname{Im}\varphi, \qquad |G| = |\!\ker\varphi|\cdot|\!\operatorname{Im}\varphi| \;\text{ if } G \text{ is finite}`)}<p>The first isomorphism theorem.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. A homomorphism respects the operation. Its kernel is a normal subgroup, and each coset of the kernel collapses to one point.' },
      { say: 'If N is normal, the cohsets form a group, G mod N. Only normal subgroups make this work.' },
      { say: 'The first isomorphism theorem joins them: G modulo the kernel is isomorphic to the image. In the next class, groups act on points, on shapes and on themselves. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
SCENES.spelt = { 'S three': 'S₃', 'A three': 'A₃', 'D four': 'D₄', 'S L n': 'SLₙ' };
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/abstract-algebra/homomorphisms'] = { scenes: SCENES, ...{"duration":501.967,"steps":[{"scene":0,"step":0,"start":0.0,"end":13.7333},{"scene":1,"step":0,"start":13.7333,"end":28.9667},{"scene":1,"step":1,"start":28.9667,"end":45.8333},{"scene":2,"step":0,"start":45.8333,"end":60.4667},{"scene":2,"step":1,"start":60.4667,"end":75.4},{"scene":3,"step":0,"start":75.4,"end":88.2333},{"scene":3,"step":1,"start":88.2333,"end":99.6},{"scene":3,"step":2,"start":99.6,"end":113.4667},{"scene":4,"step":0,"start":113.4667,"end":125.9333},{"scene":4,"step":1,"start":125.9333,"end":142.7},{"scene":4,"step":2,"start":142.7,"end":159.1},{"scene":5,"step":0,"start":159.1,"end":176.1},{"scene":5,"step":1,"start":176.1,"end":192.1},{"scene":6,"step":0,"start":192.1,"end":204.6667},{"scene":6,"step":1,"start":204.6667,"end":225.9},{"scene":6,"step":2,"start":225.9,"end":238.5},{"scene":7,"step":0,"start":238.5,"end":253.0333},{"scene":7,"step":1,"start":253.0333,"end":266.2},{"scene":7,"step":2,"start":266.2,"end":281.9},{"scene":8,"step":0,"start":281.9,"end":301.8},{"scene":8,"step":1,"start":301.8,"end":320.7333},{"scene":9,"step":0,"start":320.7333,"end":339.5},{"scene":9,"step":1,"start":339.5,"end":352.6},{"scene":9,"step":2,"start":352.6,"end":362.9333},{"scene":10,"step":0,"start":362.9333,"end":380.7},{"scene":10,"step":1,"start":380.7,"end":397.2667},{"scene":11,"step":0,"start":397.2667,"end":415.6333},{"scene":12,"step":0,"start":415.6333,"end":431.3333},{"scene":12,"step":1,"start":431.3333,"end":443.6},{"scene":13,"step":0,"start":443.6,"end":454.7333},{"scene":13,"step":1,"start":454.7333,"end":472.2333},{"scene":14,"step":0,"start":472.2333,"end":481.6667},{"scene":14,"step":1,"start":481.6667,"end":488.5667},{"scene":14,"step":2,"start":488.5667,"end":501.9667}],"cues":[[0.3,3.88,"Welcome to this class on homomorphisms and quotient groups."],[3.88,8.56,"Some maps between groups lose information, but they still respect the operation."],[8.56,11.12,"What is lost, and what remains?"],[11.12,13.73,"One theorem answers both questions."],[14.03,19.19,"A homomorphism is a map phi from a group G to a group H that respects the operation."],[19.19,22.73,"Multiply two elements in G, and then apply phi."],[22.73,26.26,"Or apply phi first, and then multiply in H."],[26.26,28.97,"Both results must agree, for every pair."],[29.27,34.82,"Here is an example: the remainder on division by three, from Z mod six to Z mod three."],[34.82,39.86,"Add two and five on the left: the answer is one, and phi sends one to one."],[39.86,41.7,"Now map first."],[41.7,45.83,"Two and five both go to two, and two plus two is one again."],[46.13,48.1,"You already know several."],[48.1,51.73,"The determinant of a product is the product of the determinants."],[51.73,54.54,"The sign of a permutation does the same."],[54.54,58.02,"The exponential function turns sums into products."],[58.02,60.47,"The remainder modulo n respects addition."],[60.77,65.83,"Every homomorphism sends the identity to the identity, and inverses to inverses."],[65.83,70.19,"If an element has finite order, the order of its image divides that order."],[70.19,75.4,"So adding one to every integer is not a homomorphism: zero does not go to zero."],[75.7,78.62,"Which elements does phi send to the identity?"],[78.62,80.91,"They form the kernel of phi."],[80.91,84.57,"For our map, the kernel contains zero and three."],[84.57,88.23,"It is always a subgroup of G, and it measures how much is lost."],[88.53,90.2,"What about the others?"],[90.2,92.36,"One and four go to one."],[92.36,94.62,"Two and five go to two."],[94.62,99.6,"These sets are the cosets of the kernel: shift zero and three by one, and then by two."],[99.9,101.69,"This is always true."],[101.69,106.24,"Two elements have the same image exactly when they are in the same coset of the kernel."],[106.24,109.48,"So phi collapses each coset to one point."],[109.48,113.47,"It is injective exactly when the kernel contains only the identity."],[113.77,118.15,"Let us find all homomorphisms from Z mod twelve to Z mod thirty."],[118.15,123.29,"One generates the first group, so x, the image of one, decides everything."],[123.29,125.93,"Phi of k is then k times x."],[126.23,127.92,"Can x be seven?"],[127.92,129.77,"Take twelve steps."],[129.77,133.93,"On the left, we are back at zero, but on the right at twenty-four."],[133.93,135.67,"So this fails."],[135.67,140.5,"Twelve x must be a multiple of thirty, so x must be a multiple of five."],[140.5,142.7,"That leaves six homomorphisms."],[143.0,144.99,"Take x equals ten."],[144.99,148.55,"Now twelve steps lead back to zero on both sides."],[148.55,152.49,"The image has three elements: zero, ten and twenty."],[152.49,156.61,"The kernel has four: zero, three, six and nine."],[156.61,159.1,"And four times three is twelve."],[159.4,161.72,"A kernel has a special property."],[161.72,164.98,"Take any g in G, and any n in the kernel."],[164.98,171.14,"Phi of g n g inverse is phi of g, times the identity, times the inverse of phi of g."],[171.14,173.06,"That is the identity."],[173.06,176.1,"So g n g inverse is in the kernel again."],[176.4,179.34,"A subgroup with this property is called normal."],[179.34,185.28,"This means: for every g, the left coset g N and the right coset N g are the same set."],[185.28,188.61,"In an abelian group, every subgroup is normal."],[188.61,192.1,"In any group, so is every subgroup of index two."],[192.4,195.57,"Here are the six elements of S₃, twice."],[195.57,199.95,"The subgroup A₃ contains the identity and the two three-cycles."],[199.95,204.67,"Its left cosets and its right cosets are the same sets, so A₃ is normal."],[204.97,208.92,"Now take H, with the identity and the swap of one and two."],[208.92,213.14,"Each three-cycle has one colour on the left, and another on the right."],[213.14,216.9,"So left and right cosets differ, and H is not normal."],[216.9,221.31,"Let g be the swap of one and three, and let n be the swap in H."],[221.31,225.9,"Then g n g inverse is the swap of two and three, which is not in H."],[226.2,229.37,"Normal does not mean that g commutes with every n."],[229.37,233.8,"Multiply the swap of one and two by a three-cycle, in both orders."],[233.8,238.5,"The products are different, but both are in the same coset, and that is all we need."],[238.8,240.73,"Now comes the reward."],[240.73,245.11,"This is the multiplication table of D₄, the symmetries of a square."],[245.11,249.53,"The subgroup N contains the identity and the half turn, r squared."],[249.53,253.03,"It is normal, and it has four cosets, each in its own colour."],[253.33,257.22,"Sort the rows and columns, so that each coset stands together."],[257.22,260.28,"Look at the small squares, two by two."],[260.28,262.65,"Every one has a single colour."],[262.65,266.2,"So the colour of a product depends only on the colours of its factors."],[266.5,269.39,"So we can multiply the colours themselves."],[269.39,274.66,"Each small square becomes one cell, and we get a new group, whose elements are the cosets."],[274.66,277.63,"This is the quotient group, G mod N."],[277.63,281.9,"Here it is the Klein four-group: four elements, each its own inverse."],[282.2,289.41,"We multiply two cosets by multiplying representatives, one element from each: a N times b N is a b N."],[289.41,292.27,"But a coset has many representatives."],[292.27,295.18,"With others, two factors from N come in."],[295.18,299.6,"Because N is normal, the first one can move past b and stay in N."],[299.6,301.8,"So the answer is the same coset."],[302.1,304.6,"Without normality, this breaks."],[304.6,308.96,"In D₄, take H with the identity and one reflection, s."],[308.96,312.41,"The elements r and r s are in the same coset."],[312.41,316.73,"But r times r is r squared, and r s times r is s."],[316.73,320.73,"Those are in different cosets, so the rule has no clear answer."],[321.03,323.13,"Now put everything together."],[323.13,326.6,"G is divided into the cosets of the kernel K."],[326.6,330.94,"Collapse each coset to a point, and you get the quotient, G mod K."],[330.94,334.47,"Its elements correspond exactly to the points of the image."],[334.47,339.5,"This is the first isomorphism theorem: G mod K is isomorphic to the image of phi."],[339.8,341.47,"Why is it true?"],[341.47,345.0,"Two cosets are equal exactly when their images are equal."],[345.0,348.23,"So the new map is well defined and injective."],[348.23,352.6,"It reaches every point of the image, and it respects products, because phi does."],[352.9,356.15,"For a finite group, this gives a counting rule."],[356.15,360.19,"The order of G is the order of the kernel times the order of the image."],[360.19,362.93,"Here, twelve is four times three."],[363.23,367.99,"Wind the real line round a circle: send x to e to the two pi i x."],[367.99,371.79,"Exactly the integers go to one, so the kernel is Z."],[371.79,377.67,"Above each point of the circle lies a whole coset: x, x plus one, x plus two, and so on."],[377.67,380.7,"So R mod Z is isomorphic to the circle group."],[381.0,386.6,"The determinant maps the invertible real n by n matrices onto the non-zero real numbers."],[386.6,390.48,"Its kernel is SLₙ, the matrices of determinant one."],[390.48,397.27,"So the quotient is isomorphic to the non-zero real numbers, and one coset contains all matrices with a given determinant."],[397.57,400.89,"Do not think of G mod N as a subgroup of G."],[400.89,403.03,"Its elements are cosets."],[403.03,406.77,"In the quaternion group, only minus one has order two."],[406.77,411.66,"But divide by the subgroup of one and minus one, and three elements have order two."],[411.66,415.63,"So no subgroup of the quaternion group is a copy of this quotient."],[415.93,418.4,"What are the subgroups of a quotient?"],[418.4,422.26,"They correspond exactly to the subgroups of G that contain N."],[422.26,425.19,"Here are all ten subgroups of D₄."],[425.19,427.39,"Five of them contain N."],[427.39,431.33,"Divide them by N, and you get the five subgroups of the Klein four-group."],[431.63,438.66,"If K is a normal subgroup that contains N, you can divide in two stages: first by N, and then by K mod N."],[438.66,441.02,"The result is G mod K."],[441.02,443.6,"This is the third isomorphism theorem."],[443.9,445.69,"Here is one for you."],[445.69,449.91,"How many homomorphisms are there from Z mod eight to Z mod twelve?"],[449.91,452.9,"And if one goes to three, what is the kernel?"],[452.9,454.73,"Pause the video to try it."],[455.03,457.27,"Let x be the image of one."],[457.27,464.12,"Eight x must be a multiple of twelve, so x is zero, three, six or nine: four homomorphisms."],[464.12,467.2,"If x is three, the image has four elements."],[467.2,472.23,"Eight divided by four is two, so the kernel has two elements: zero and four."],[472.53,474.1,"Let us sum up."],[474.1,476.91,"A homomorphism respects the operation."],[476.91,481.67,"Its kernel is a normal subgroup, and each coset of the kernel collapses to one point."],[481.97,486.0,"If N is normal, the cosets form a group, G mod N."],[486.0,488.57,"Only normal subgroups make this work."],[488.87,494.32,"The first isomorphism theorem joins them: G modulo the kernel is isomorphic to the image."],[494.32,498.93,"In the next class, groups act on points, on shapes and on themselves."],[498.93,500.71,"Thank you for watching."]]} };
})();
