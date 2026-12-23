/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/least-squares.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/least-squares: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const DATA = [[0, 1], [1, 3], [2, 4], [3, 4]];
const sse = (c, k, D = DATA) => D.reduce((s, q) => s + (q[1] - c - k * q[0]) ** 2, 0);
function fitLine(D) { const n = D.length, xb = D.reduce((s, q) => s + q[0], 0) / n, yb = D.reduce((s, q) => s + q[1], 0) / n, k = D.reduce((s, q) => s + (q[0] - xb) * (q[1] - yb), 0) / D.reduce((s, q) => s + (q[0] - xb) ** 2, 0); return [yb - k * xb, k, xb, yb]; }
function scatter(p, c, k, D, squares = 0, op = 1) {
  let o = line(p, -9, c - 9 * k, 19, c + 19 * k, C.g, 4, `opacity="${op}"`);
  D.forEach(([x, y]) => {
    const f = c + k * x, r = Math.abs(p.Y(y) - p.Y(f)), top = Math.min(p.Y(y), p.Y(f)), side = f > y ? 1 : -1;   // the square lies on the side away from the line
    if (squares > 0 && r > 0.5) o += `<rect x="${n2(side > 0 ? p.X(x) : p.X(x) - r)}" y="${n2(top)}" width="${n2(r)}" height="${n2(r)}" fill="${C.o}" fill-opacity="${0.28 * squares}" stroke="${C.o}" stroke-opacity="${0.7 * squares}" stroke-width="1.5"/>`;
    o += line(p, x, y, x, f, C.o, 4, `opacity="${op}"`);
  });
  return o + D.map(q => dot(p, q[0], q[1], C.b, 9)).join('');
}

function drawTitle(root, step, u) {
  const p = plane(1280, 720, [-1, 15], [-1.2, 7.8]), pts = []; let o = '';
  for (let k = -1; k <= 15; k++) o += line(p, k, -2, k, 9, '#1e2436', 1.4) + (k < 9 ? line(p, -2, k, 16, k, '#1e2436', 1.4) : '');
  for (let i = 0; i < 18; i++) pts.push([0.1 + i * 0.82, 1 + 0.36 * (0.1 + i * 0.82) + 1.25 * Math.sin(i * 2.4 + 1) * (0.55 + 0.45 * Math.sin(i * 1.7))]);
  const [c, k, xb, yb] = fitLine(pts), w = Math.cos(u * TAU * 1.5) * 0.32 * (1 - go(u, 0.55, 0.9)), kk = k + w, cc = yb - kk * xb;
  o += line(p, -2, cc - 2 * kk, 17, cc + 17 * kk, C.g, 5) + pts.map(q => line(p, q[0], q[1], q[0], cc + kk * q[0], C.o, 3) + dot(p, q[0], q[1], C.b, 9, '')).join('');
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawFit(root, step, u) {
  // trial lines swing about, then settle on y = 1.5 + x
  const p = plane(560, 500, [-0.9, 4.7], [-0.4, 4.6 + 0.0]); let c = 1.5, k = 1, o = grid(p);
  if (step < 1) o += DATA.map(q => dot(p, q[0], q[1], C.b, 9) + mth(p.X(q[0]) + (q[0] === 3 ? 16 : 14), p.Y(q[1]) + 30, `(${q[0]}, ${q[1]})`, C.ink2, 20, 'start')).join('');
  else {
    const key = [[0, 0.4, 1.6], [0.16, 0.4, 1.6], [0.32, 3.2, 0.1], [0.52, 3.2, 0.1], [0.6, 2, 0.6], [0.66, 2, 0.6], [0.8, 1.5, 1], [1, 1.5, 1]];
    const i = Math.max(0, key.findIndex((q, j) => u <= (key[j + 1] || [2])[0])), a = key[i], b = key[i + 1] || a, s = ease(seg(u, a[0], b[0] === a[0] ? 1 : b[0]));
    c = lerp(a[1], b[1], s); k = lerp(a[2], b[2], s); o += scatter(p, c, k, DATA, 1);
  }
  put(root, '.fig', svg(560, 500, o));
  const S = sse(c, k); say(root, '.rd-l', `y = ${fx(c)} ${k < 0 ? '−' : '+'} ${Math.abs(k).toFixed(2)} x`); put(root, '.rd-s', `<b style="color:${S < 1.0005 ? C.g : C.ink}">${S.toFixed(2)}</b>`);
}

function plate(S, a, b, c, d) {
  let o = area(PX, [[a, c, 0], [b, c, 0], [b, d, 0], [a, d, 0]].map(S), '#26305a', `fill-opacity="0.42" stroke="${C.acc}" stroke-opacity="0.5" stroke-width="1.5"`);
  for (let k = Math.ceil(a); k < b; k++) o += line(PX, ...S([k, c, 0]), ...S([k, d, 0]), '#3c4675', 1);
  for (let k = Math.ceil(c); k < d; k++) o += line(PX, ...S([a, k, 0]), ...S([b, k, 0]), '#3c4675', 1);
  return o;
}
function drawColumnSpace(root, step, u) {
  // A x wanders over the plane Col(A); b is above it, and the residual is shortest when it is perpendicular
  const S = space(150, 368, 62, -30 * RAD, 24 * RAD), f = [3.3, 1.5, 0], z = 3.2, b = [f[0], f[1], z], L = (a, q, c, w, ex = '') => line(PX, ...S(a), ...S(q), c, w, ex), A = (q, c, w) => arrow(PX, ...S([0, 0, 0]), ...S(q), c, w), t = (q, s, c, dx, dy, sz = 26) => { const e = S(q); return mth(e[0] + dx, e[1] + dy, s, c, sz); };
  let o = plate(S, -1.2, 5.2, -1.6, 3.8) + t([-0.6, -1.2, 0], 'Col /A/', C.acc, 30, 6, 24);
  const s = step < 1 ? seg(u, 0.12, 1) : step === 1 ? go(u, 0.3, 0.55) : 1, a = 5.4 * (step < 1 ? s : 1) - 1.2, r = step < 1 ? 1.75 * go(u, 0.05, 0.25) : 1.75 * (1 - s), q = [f[0] + r * Math.cos(a) * 0.95, f[1] + r * Math.sin(a), 0], done = step > 1 || (step === 1 && s > 0.995);
  const d = Math.hypot(r * Math.cos(a) * 0.95, r * Math.sin(a), z);
  o += A(b, C.acc, 5.5) + t(b, '*b*', C.acc, 8, -14) + A(q, C.g, 5) + L(q, b, C.o, 4.5);
  if (done) { const n = scl(unit(f), -0.36); o += path(PX, [S(add(f, n)), S(add(add(f, n), [0, 0, 0.36])), S(add(f, [0, 0, 0.36]))], C.ink2, 2); }
  const e = S(q); o += mth(e[0] + 22, e[1] + 28, '/A/*x*', C.g, 26, 'middle') + (done ? `<path d="M${n2(e[0] + 25)} ${n2(e[1] + 12)} l6 -6 l6 6" fill="none" stroke="${C.g}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>` : '') + t([(q[0] + b[0]) / 2, (q[1] + b[1]) / 2, z / 2], '*r*', C.o, 20, 8);
  put(root, '.fig', svg(560, 480, o));
  put(root, '.rd-r', `<b style="color:${done ? C.g : C.ink}">${d.toFixed(2)}</b>`);
}

function drawExample(root, step) {
  const p = plane(400, 360, [-0.7, 3.9], [0.2, 5]); let o = grid(p);
  o += step < 1 ? DATA.map(q => dot(p, q[0], q[1], C.b, 9)).join('') : scatter(p, 1.5, 1, DATA, 0);
  if (step > 1) DATA.forEach((q, i) => { o += mth(p.X(q[0]) + (i % 3 ? -12 : 12), (p.Y(q[1]) + p.Y(1.5 + q[0])) / 2 + 7, ['−½', '½', '½', '−½'][i], C.o, 21, i % 3 ? 'end' : 'start'); });
  put(root, '.fig', svg(400, 360, o));
}

function drawBowl(root, step, u) {
  // f(c, m) = |b - A x|^2 over the (c, m) plane, drawn by its level curves; A^T A = (4 6; 6 14), minimum 1 at (1.5, 1)
  const S = space(285, 418, 98, lerp(-60, -42, u) * RAD, 24 * RAD), H = v => v * 0.13, tr = 9, dt = Math.sqrt(25 + 36), l1 = tr + dt, l2 = tr - dt, v1 = unit([6, l1 - 4]), v2 = [-v1[1], v1[0]];
  const at = (h, a) => { const r = Math.sqrt(h), q = add(scl(v1, r / Math.sqrt(l1) * Math.cos(a)), v2, r / Math.sqrt(l2) * Math.sin(a)); return [q[0], q[1], H(h)]; };
  let o = '';
  for (let k = -2; k <= 2; k++) o += line(PX, ...S([k, -2, -0.35]), ...S([k, 2, -0.35]), C.grid, 1.3) + line(PX, ...S([-2, k, -0.35]), ...S([2, k, -0.35]), C.grid, 1.3);
  const lev = []; for (let i = 1; i <= 11; i++) lev.push(20 * (i / 11) ** 2);
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, q = []; for (let j = 0; j <= 20; j++) q.push(S(at(20 * (j / 20) ** 2, a))); o += path(PX, q, '#4d4594', 1.4, 'opacity="0.55"'); }
  lev.forEach((h, i) => { const q = []; for (let j = 0; j <= 80; j++) q.push(S(at(h, j / 80 * TAU))); o += path(PX, q, i === 10 ? '#b9b2ff' : C.acc, i === 10 ? 3 : 2, `opacity="${n2(0.45 + 0.05 * i)}"`); });
  // a point slides down the bowl to its lowest place
  const T = go(u, 0.1, 0.62), pt = t => { const a = 0.8 * (1 - t) ** 3, b = 2.6 * (1 - t); const h = l1 * a * a + l2 * b * b, q = add(scl(v1, a), v2, b); return [q[0], q[1], H(h)]; };
  const tr1 = []; for (let j = 0; j <= 60; j++) tr1.push(S(pt(T * j / 60))); o += path(PX, tr1, C.y, 3.5);
  const e = S(pt(T)); o += `<circle cx="${n2(e[0])}" cy="${n2(e[1])}" r="9" fill="${C.y}" stroke="${C.bg}" stroke-width="3"/>`;
  if (T > 0.999) { const g = S([0, 0, 0]), f = S([0, 0, -0.35]); o += line(PX, ...g, ...f, C.g, 2.5, DASH) + `<circle cx="${n2(f[0])}" cy="${n2(f[1])}" r="6" fill="${C.g}"/>` + mth(f[0] + 14, f[1] + 30, '/c/ = 1.5, /m/ = 1', C.g, 22, 'start'); }
  put(root, '.fig', svg(560, 500, o));
}

function drawTwoProjections(root, step, u) {
  // points move along the lines on which P carries them: at right angles for a symmetric P, on a slant otherwise
  const Ps = [[[0.5, 0.5], [0.5, 0.5]], [[1, 1], [0, 0]]], full = step < 1 ? 0 : go(u, 0.05, 0.3) - go(u, 0.42, 0.5) + go(u, 0.56, 0.85);
  Ps.forEach((P, i) => {
    const p = plane(330, 300, [-2.2, 2.2], [-2, 2]), pts = [[-1.5, 0.6], [-0.6, 1.7], [0.4, 1.4], [1.6, 0.2], [0.9, -0.9], [-0.4, -1.5], [-1.4, -0.4], [0.3, 0.6]]; let o = grid(p);
    o += i ? line(p, -5, 0, 5, 0, C.acc, 4) : line(p, -5, -5, 5, 5, C.acc, 4);
    pts.forEach(q => { const f = mul(P, q), z = add(scl(q, 1 - full), f, full); o += line(p, ...q, ...f, C.o, 1.8, DASH + ' opacity="0.7"') + dot(p, ...q, C.ink3, 4, '') + dot(p, ...z, i ? C.r : C.g, 7); });
    root.querySelectorAll('.fig')[i].innerHTML = svg(330, 300, o);
  });
}

function drawPlane3(root, step, u) {
  // Col(A) is the plane z = x + y, b = (1, 1, 0) and its projection (1/3, 1/3, 2/3), in their true positions
  const S = space(232, 318, 182, (step < 1 ? lerp(-34, -20, u) : -20) * RAD, 16 * RAD), at = (a, b) => [a, b, a + b], L = (a, b, c, w, ex = '') => line(PX, ...S(a), ...S(b), c, w, ex), A = (b, c, w) => arrow(PX, ...S([0, 0, 0]), ...S(b), c, w);
  let o = ''; [[1.15, 0, 0], [0, 1.15, 0], [0, 0, 1.3]].forEach((e, i) => { const q = S(scl(e, 1.09)); o += L([0, 0, 0], e, '#5d6680', 2) + mth(q[0], q[1] + 7, '/' + 'xyz'[i] + '/', C.ink3, 21); });
  const a0 = -0.38, a1 = 0.7; o += area(PX, [at(a0, a0), at(a1, a0), at(a1, a1), at(a0, a1)].map(S), '#26305a', `fill-opacity="0.5" stroke="${C.acc}" stroke-opacity="0.6" stroke-width="1.5"`);
  for (let k = 1; k < 6; k++) { const t = lerp(a0, a1, k / 6); o += L(at(t, a0), at(t, a1), '#3c4675', 1) + L(at(a0, t), at(a1, t), '#3c4675', 1); }
  const b = [1, 1, 0], f = [1 / 3, 1 / 3, 2 / 3], n = scl(unit(add(b, f, -1)), 0.09), w = scl(unit(f), -0.09);
  o += L(b, f, C.o, 4.5) + path(PX, [S(add(f, n)), S(add(add(f, n), w)), S(add(f, w))], C.ink2, 2) + A(f, C.g, 5.5) + A(b, C.acc, 5.5);
  const e = S(b), g = S(f), h = S(scl(add(b, f), 0.5)); o += mth(e[0] + 22, e[1] + 8, '*b*', C.acc) + hat(g[0] - 4, g[1] - 16, 'b', C.g, 27) + mth(h[0] + 20, h[1] + 2, '*r*', C.o);
  put(root, '.fig', svg(540, 500, o));
}

function drawOutlier(root, step, u) {
  const p = plane(560, 490, [-0.8, 5.257], [-0.4, 4.9]), y = step < 1 ? 4 : lerp(4, 0.2, u < 0.6 ? go(u, 0.2, 0.55) : 1), D = [[0, 1], [1, 3], [2, 4], [3, y]], [c, k, xb, yb] = fitLine(D); let o = grid(p);
  if (step > 0) o += line(p, -2, 1.5 - 2, 8, 9.5, C.ink3, 2.5, DASH);
  o += scatter(p, c, k, D, step > 0 ? 1 : 0) + `<circle cx="${n2(p.X(xb))}" cy="${n2(p.Y(yb))}" r="9" fill="${C.y}" stroke="${C.bg}" stroke-width="3"/>` + mth(p.X(xb) + 14, p.Y(yb) + 28, '( x̄, ȳ )', C.y, 23, 'start');
  if (step > 0) o += dot(p, 3, y, C.r, 11);
  put(root, '.fig', svg(560, 490, o)); say(root, '.rd-k', fx(k)); say(root, '.rd-c', `(${fx(xb, 1)}, ${fx(yb)})`);
}

function drawParabola(root, step, u) {
  // the orthogonal pieces 4, 1.3 (2x - 5) and x^2 - 5x + 5 are added one after another
  const p = plane(560, 490, [0.2, 4.8], [-0.9, 11]), D = [[1, 1], [2, 2], [3, 4], [4, 9]], a = step < 1 ? 1 : go(u, 0.55, 0.68), b = step < 1 ? 1 : go(u, 0.72, 0.84), f = x => 4 + 1.3 * a * (2 * x - 5) + b * (x * x - 5 * x + 5); let o = '';
  for (let x = 1; x <= 4; x++) o += line(p, x, -1, x, 11, C.grid, 1) + text(p.X(x), p.Y(0) + 22, x, C.ink3, 16); for (let y = 0; y <= 10; y += 2) o += line(p, 0, y, 5, y, y ? C.grid : '#4a5268', y ? 1 : 1.6) + (y ? text(12, p.Y(y) - 5, y, C.ink3, 15, 'start') : '');
  o += curve(p, f, 0, 5, C.g, 4.5) + D.map(q => line(p, q[0], q[1], q[0], f(q[0]), C.o, 4) + dot(p, ...q, C.b, 9)).join('');
  put(root, '.fig', svg(560, 490, o));
  const e = D.reduce((s, q) => s + (q[1] - f(q[0])) ** 2, 0); put(root, '.rd-e', `<b style="color:${b === 1 ? C.g : C.ink}">${e.toFixed(2)}</b>`);
  root.querySelectorAll('.term').forEach((n, i) => { n.style.opacity = step < 1 ? 1 : [1, a, b][i]; });
}

function drawGrowth(root, step, u) {
  const K = 1.5 * Math.LN2, L = Math.log(24) / 3 - K, D = [[0, 1], [1, 3], [2, 8]], p = plane(270, 400, [-0.35, 2.4], [-0.8, 9.6]), q = plane(270, 400, [-0.35, 2.4], [-0.2, 2.4]), s = step < 1 ? go(u, 0.55, 0.85) : 1; let o = '', e = '';
  [0, 1, 2].forEach(x => { [[p, 0], [q, 1]].forEach(([r, i]) => { const z = line(r, x, -9, x, 20, C.grid, 1) + text(r.X(x), 392, x, C.ink3, 16); if (i) e += z; else o += z; }); });
  o += line(p, -1, 0, 3, 0, '#4a5268', 1.6) + (s > 0 ? curve(p, x => Math.exp(L + K * x), -0.35, lerp(-0.35, 2.4, s), C.g, 4.5) : '') + D.map(d => dot(p, ...d, C.b, 9)).join('') + mth(16, 34, '/y/', C.ink2, 26, 'start');
  e += line(q, -1, 0, 3, 0, '#4a5268', 1.6) + (s > 0 ? curve(q, x => L + K * x, -0.35, lerp(-0.35, 2.4, s), C.g, 4.5) : '') + D.map(d => dot(q, d[0], Math.log(d[1]), C.b, 9)).join('') + mth(16, 34, 'ln /y/', C.ink2, 26, 'start');
  root.querySelectorAll('.fig').forEach((n, i) => { n.innerHTML = svg(270, 400, i ? e : o); });
}

const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(9, 'Least squares', 'The best answer when there is no exact one'),
    steps: [{ anim: true, say: 'Welcome to this class on least squares. Real measurements never fit a formula exactly, so real equations often have no solution. Least squares finds the best answer anyway, and it turns out to be a projection.' }],
  },
  {
    id: 'data', chapter: 'Four points, one line', draw: drawFit,
    html: head(1, 'Four points, one line') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`y = c + mx`)}
        ${M(R`\underbrace{${pm('1&0', '1&1', '1&2', '1&3')}}_{A}\underbrace{${pm('c', 'm')}}_{${bf('x')}} = \underbrace{${pm('1', '3', '4', '4')}}_{${bf('b')}}\qquad \textcolor{${C.r}}{\text{no solution}}`)}
        <div data-s="1" class="readout"><div class="wide"><span>trial line</span><em class="rd-l" style="font-size:28px"></em></div><div class="wide"><span style="color:${C.o}">sum of the squared errors</span><em class="rd-s"></em></div></div></div></div>`,
    steps: [
      { say: 'An experiment gives four points, and theory says they should lie on a straight line, y equals c plus m x. Each point gives one equation. That is four equations for two unknowns, and no line passes through all four points.' },
      { anim: true, say: 'But some lines are clearly better than others. At each point, measure the vertical error, and draw a square on it. Then add up the areas. Some lines do badly. Some do better. The least squares line makes the total as small as possible. Here it is one point five plus x, and the total is exactly one.' },
    ],
  },
  {
    id: 'geometry', chapter: 'A closest-point problem', draw: drawColumnSpace,
    html: head(2, 'A closest-point problem') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${card('Least-squares solution', M(R`\lVert${bf('b')} - A\hat{${bf('x')}}\rVert \le \lVert${bf('b')} - A${bf('x')}\rVert`) + `<p class="center">for all ${m(bf('x'))}</p>`)}
        <p class="note">Residual: ${m(R`${bf('r')} = ${bf('b')} - A${bf('x')}`)}</p>
        <div class="readout"><div class="wide"><span style="color:${C.o}">length of the residual</span><em class="rd-r"></em></div></div>
        <div data-s="1">${M(R`A\hat{${bf('x')}} = \text{projection of } ${bf('b')} \text{ onto } \operatorname{Col}(A)`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now the picture behind it. As x varies, A x moves around the column space of A. The vector b lies outside that space, so A x never reaches it. The difference, b minus A x, is called the residual, and we want it as short as possible.' },
      { anim: true, say: 'That is the closest point problem from the last class. The answer is the orthogonal projection of b onto the column space, and the shortest residual is perpendicular to it.' },
    ],
  },
  {
    id: 'normal', chapter: 'The normal equations',
    html: head(2, 'The normal equations') + `<div class="stack" style="gap:22px">
        <div>${M(R`${bf('b')} - A\hat{${bf('x')}} \perp \text{every column of } A \quad\iff\quad A${T}(${bf('b')} - A\hat{${bf('x')}}) = ${bf('0')}`)}</div>
        <div data-s="1" class="card thm"><div class="tag">Theorem · the normal equations</div>${M(R`A${T}A\,\hat{${bf('x')}} = A${T}${bf('b')}`, 34)}<p class="center">always consistent; the solutions are exactly the least-squares solutions of ${m(R`A${bf('x')} = ${bf('b')}`)}</p></div>
        <div data-s="2" class="two">${card('Independent columns', M(R`\hat{${bf('x')}} = (A${T}A)^{-1}A${T}${bf('b')}`) + '<p class="center">one solution</p>', 'ok')}${card('Dependent columns', M(R`\operatorname{Nul}(A${T}A) = \operatorname{Nul}(A) \neq \{${bf('0')}\}`) + `<p class="center">many solutions, one ${m(R`A\hat{${bf('x')}}`)}</p>`, 'warn')}</div></div>`,
    steps: [
      { say: 'Perpendicular to the column space means perpendicular to every column of A. In matrix form: A transpose, times the residual, is zero.' },
      { say: 'Rearrange, and we get the normal equations: A transpose A, times x hat, equals A transpose b. Normal here just means perpendicular. We started with a system that has no solution. Multiplying by A transpose turned it into a square system that always has one.' },
      { say: 'When is the solution unique? A transpose A has the same null space as A. So if the columns of A are independent, it is invertible, and there is exactly one solution. If not, there are many, but they all give the same closest point.' },
    ],
  },
  {
    id: 'example', chapter: 'The best line, worked out', draw: drawExample,
    html: head(3, 'The best line, worked out') + `<div class="cols"><div class="col" style="width:400px"><div class="fig"></div></div><div class="col grow" style="gap:12px">
        ${M(R`A${T}A = ${pm('1&1&1&1', '0&1&2&3')}${pm('1&0', '1&1', '1&2', '1&3')} = ${pm('4&6', '6&14')}, \quad A${T}${bf('b')} = ${pm('12', '23')}`, 23)}
        <div data-s="1">${M(R`\begin{aligned}4c + 6m &= 12\\ 6c + 14m &= 23\end{aligned} \quad\Longrightarrow\quad c = \tfrac32, \;\; m = 1`)}</div>
        <div data-s="2">${M(R`${bf('r')} = (-\tfrac12, \tfrac12, \tfrac12, -\tfrac12), \qquad \lVert${bf('r')}\rVert^2 = 1`)}
        ${card('Check', M(R`${bf('r')}\cdot(1,1,1,1) = 0, \qquad ${bf('r')}\cdot(0,1,2,3) = 0`), 'ok')}</div></div></div>`,
    steps: [
      { say: 'Let us do it for the four points. A transpose A has the entries four, six, six and fourteen: the number of points, the sum of the x values, and the sum of their squares. A transpose b is twelve, twenty-three.' },
      { say: 'So we solve four c plus six m equals twelve, and six c plus fourteen m equals twenty-three. The solution is c equals three halves, and m equals one.' },
      { say: 'The residuals are plus or minus one half, and their squares add up to one. Now check: the residual is perpendicular to both columns of A, exactly as the theory promises.' },
    ],
  },
  {
    id: 'calculus', chapter: 'The same answer from calculus', draw: drawBowl,
    html: head(3, 'The same answer from calculus') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`f(${bf('x')}) = \lVert${bf('b')} - A${bf('x')}\rVert^2`)}
        ${M(R`\nabla f = 2A${T}A${bf('x')} - 2A${T}${bf('b')} = ${bf('0')}`)}
        ${M(R`\Longrightarrow\quad A${T}A${bf('x')} = A${T}${bf('b')}`)}
        <p class="note soft">For the four points: a bowl over the ${m('(c, m)')} plane, lowest at ${m(R`(\tfrac32, 1)`)}.</p></div></div>`,
    steps: [
      { anim: true, say: 'Calculus gives the same answer. The sum of squares is a function of c and m, and its graph is a bowl. At the lowest point the gradient is zero. Work out the gradient, set it to zero, and there are the normal equations again.' },
    ],
  },
  {
    id: 'matrices', chapter: 'Projection matrices', draw: drawTwoProjections,
    html: head(4, 'Projection matrices') + `<div class="stack tight" style="gap:16px">
        <div>${M(R`\hat{${bf('b')}} = A\hat{${bf('x')}} = P${bf('b')}, \qquad P = A(A${T}A)^{-1}A${T}`)}</div>
        <div data-s="1" class="two" style="grid-template-columns:330px 1fr 330px;gap:36px;align-items:center"><div><div class="fig"></div><p class="center" style="margin-top:8px;color:${C.g}">${m(R`\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}`)} &nbsp;at right angles</p></div>
          <div>${card('Theorem', M(R`P^2 = P`) + M(R`P${T} = P`) + `<p class="center small">exactly the orthogonal projections</p>`, 'thm')}</div>
          <div><div class="fig"></div><p class="center" style="margin-top:8px;color:${C.r}">${m(R`\begin{pmatrix}1&1\\0&0\end{pmatrix}`)} &nbsp;on a slant</p></div></div></div>`,
    steps: [
      { say: 'If the columns of A are independent, the projection itself becomes a matrix. P equals A, times the inverse of A transpose A, times A transpose. It sends every b to the closest point of the column space.' },
      { anim: true, say: 'How do you recognise such a matrix? P squared equals P, because projecting twice changes nothing. And P is symmetric. Without the symmetry, points still land on a line, but they arrive on a slant, and not at the closest point.' },
    ],
  },
  {
    id: 'space', chapter: 'An example in space', draw: drawPlane3,
    html: head(4, 'An example in space') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        ${M(R`\begin{aligned}x_1 &= 1\\ x_2 &= 1\\ x_1 + x_2 &= 0\end{aligned} \qquad A = ${pm('1&0', '0&1', '1&1')}, \quad ${bf('b')} = ${pm('1', '1', '0')}`)}
        ${M(R`${pm('2&1', '1&2')}\hat{${bf('x')}} = ${pm('1', '1')} \;\Longrightarrow\; \hat{${bf('x')}} = (\tfrac13, \tfrac13)`)}
        <div data-s="1">${M(R`P = \tfrac13${pm('2&-1&1', '-1&2&1', '1&1&2')}, \qquad P${bf('b')} = (\tfrac13, \tfrac13, \tfrac23)`)}
        <p class="center soft">trace of ${m('P')} = 2 = dimension of the plane</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one in space. Three equations: x one is one, x two is one, and their sum is zero. That is impossible. The normal equations give one third for both. Do not just drop an equation and solve the rest. That would ignore part of the data.' },
      { say: 'And this is the projection matrix onto that plane. It is symmetric, and its trace is two, the dimension of the plane. That works for every projection. Multiply it by b, and out comes the closest point: one third, one third, two thirds.' },
    ],
  },
  {
    id: 'lines', chapter: 'Straight lines and outliers', draw: drawOutlier,
    html: head(5, 'Straight lines and outliers') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`m = \frac{\sum(x_i - \bar x)(y_i - \bar y)}{\sum(x_i - \bar x)^2}`)}${M(R`c = \bar y - m\,\bar x`)}
        <div class="readout"><div><span style="color:${C.y}">centroid</span><b class="rd-c" style="font-size:27px"></b></div><div><span style="color:${C.g}">slope</span><b class="rd-k"></b></div></div>
        <div data-s="1">${card('Warning', '<p>Squares make large errors very expensive: one outlier can drag the whole line.</p>', 'warn')}</div></div></div>`,
    steps: [
      { say: 'For a straight line, the normal equations have a neat solution. The line always passes through the centroid, the point of the averages. And its slope is one sum divided by another. Here, five over five.' },
      { anim: true, say: 'But squaring has a price. Large errors become very expensive. Pull one point far away, and the whole line follows it. So before you trust a fitted line, look at the data.' },
    ],
  },
  {
    id: 'parabola', chapter: 'Fitting a parabola', draw: drawParabola,
    html: head(5, 'Fitting a parabola') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`y = \beta_0 + \beta_1x + \beta_2x^2, \qquad X = ${pm('1&1&1', '1&2&4', '1&3&9', '1&4&16')}`, 23)}
        <div data-u="1">${M(R`y = 2.5 - 2.4x + x^2`)}</div>
        <div data-s="1" data-gone><div class="facts"><div class="term">${m(R`\tfrac{16}{4} = 4`)}, &nbsp;times ${m('1')}</div><div class="term">${m(R`\tfrac{26}{20} = 1.3`)}, &nbsp;times ${m('2x - 5')}</div><div class="term">${m(R`\tfrac44 = 1`)}, &nbsp;times ${m('x^2 - 5x + 5')}</div></div></div>
        <div class="readout"><div class="wide"><span style="color:${C.o}">sum of the squared errors</span><em class="rd-e"></em></div></div></div></div>`,
    steps: [
      { say: 'The method is not only for lines. It fits any model that is linear in its unknown coefficients. For a parabola, add a column of x squared to the matrix. For these four points, the best parabola is x squared, minus two point four x, plus two point five.' },
      { anim: true, say: 'And with the orthogonal columns from Gram Schmidt, there is nothing to solve. Each coefficient is one division. Start with the constant, four. Add one point three times the linear piece. Then add the quadratic piece. The earlier coefficients never change.' },
    ],
  },
  {
    id: 'growth', chapter: 'Fitting exponential growth', draw: drawGrowth,
    html: head(5, 'Fitting exponential growth') + `<div class="cols"><div class="col" style="width:564px"><div style="display:flex;gap:24px"><div class="fig"></div><div class="fig"></div></div></div><div class="col grow">
        ${M(R`y = Ce^{kt}`)}${M(R`\ln y = \ln C + kt`)}
        ${M(R`(0,1),\ (1,3),\ (2,8): \quad y\approx 1.02\,e^{1.04t}`, 24)}
        <p data-s="1" class="note soft">This minimises the squared errors of ${m(R`\ln y`)}, not of ${m('y')}.</p></div></div>`,
    steps: [
      { anim: true, say: 'What about exponential growth? That model is not linear in its constants, but its logarithm is. So take logarithms, fit a straight line, and translate back. Here a culture of bacteria was counted three times, and its growth rate k comes out at about one point zero four per hour.' },
      { say: 'Just remember what was minimised: the errors of the logarithm. That gives small counts more weight, which is often what you want.' },
    ],
  },
  {
    id: 'precision', chapter: 'When the computer loses the answer',
    html: head(6, 'When the computer loses the answer') + `<div class="stack tight">
        <div>${M(R`A = ${pm('1&1', R`\delta&0`, R`0&\delta`)}, \quad \delta = 10^{-8}, \qquad A${T}A = ${pm(R`1 + \delta^2&1`, R`1&1 + \delta^2`)}, \quad \delta^2 = 10^{-16}`)}</div>
        <div data-s="1" class="card bad"><div class="tag">In 16-digit arithmetic</div>${M(R`1 + 10^{-16} \;\text{ is rounded to }\; 1, \qquad\text{so}\quad A${T}A \;\text{ becomes }\; ${pm('1&1', '1&1')}: \;\text{ singular}`)}</div>
        <div data-s="2" class="card thm"><div class="tag">The cure: QR</div>${M(R`A = QR: \quad R${T}Q${T}QR\,\hat{${bf('x')}} = R${T}Q${T}${bf('b')} \quad\Longrightarrow\quad ${col(C.g, R`R\,\hat{${bf('x')}} = Q${T}${bf('b')}`)}`)}</div></div>`,
    steps: [
      { say: 'On a computer, the normal equations have a weakness. Take this matrix, with delta equal to ten to the minus eight. Its columns are independent. But A transpose A contains one plus delta squared.' },
      { say: 'Ordinary computer arithmetic keeps about sixteen digits, so one plus ten to the minus sixteen is rounded to exactly one. The matrix becomes singular. The information is gone before we even start to solve.' },
      { say: 'The cure is the Q R factorisation. Put A equals Q R into the normal equations. Q transpose Q is the identity, R transpose cancels, and what remains is R x hat equals Q transpose b. That is a triangular system, solved by back substitution, and we never form A transpose A.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself',
    html: head(6, 'Try one yourself') + `<div class="stack tight">
        ${card('Question', `<p>Find the slope of the least-squares line for ${m('(1,2),\\ (2,3),\\ (3,5)')}.</p>`)}
        <div data-s="1">${M(R`\bar x = 2, \quad \bar y = \tfrac{10}{3}`)}</div>
        <div data-s="1">${M(R`\sum(x_i - \bar x)^2 = 1 + 0 + 1 = 2, \qquad \sum(x_i - \bar x)(y_i - \bar y) = \tfrac43 + 0 + \tfrac53 = 3`)}</div>
        <div data-s="1">${M(R`m = ${col(C.g, R`\tfrac32`)}, \qquad y = \tfrac13 + \tfrac32x`)}</div></div>`,
    steps: [
      { say: 'Here is one for you. Find the slope of the least squares line for three points: one, two; then two, three; then three, five. Pause the video to try it.' },
      { say: 'The average x is two, and the average y is ten thirds. The sum of the products is three, and the sum of the squares is two. So the slope is three halves, and the line is one third plus three halves x.' },
    ],
  },
  {
    id: 'statistics', chapter: 'Where it is used',
    html: head(7, 'Where it is used') + `<div class="stack">
        <div class="two">${card('1805 and 1809', '<p>Published by Legendre, for the orbits of comets, and then by Gauss, who claimed to have used it since 1795.</p>')}${card('Gauss–Markov theorem', '<p>Independent errors, mean 0, equal variance: least squares is the best linear unbiased estimate.</p>', 'thm')}</div>
        <div class="chips"><span>linear regression</span><span>analysis of variance</span><span>signal processing</span><span>econometrics</span><span>astronomy</span><span>machine learning</span></div></div>`,
    steps: [
      { say: 'Least squares began in astronomy. Legendre published it in eighteen oh five, and Gauss, four years later, claimed to have used it long before. In statistics it is called linear regression. If the errors are independent, with mean zero and equal variance, no other linear unbiased estimate is better.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(8, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`A\hat{${bf('x')}} = \text{projection of } ${bf('b')} \text{ onto } \operatorname{Col}(A)`)}<p>The residual is perpendicular to the column space.</p></div>
        <div data-s="1" class="card">${M(R`A${T}A\,\hat{${bf('x')}} = A${T}${bf('b')}, \qquad P = A(A${T}A)^{-1}A${T}`)}<p>Always solvable; one solution, and this ${m('P')}, if the columns of ${m('A')} are independent.</p></div>
        <div data-s="2" class="card">${M(R`R\,\hat{${bf('x')}} = Q${T}${bf('b')}`)}<p>Lines, parabolas, and growth curves after taking logarithms: any model linear in its coefficients. On a computer, use ${m('QR')}.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. When A x equals b has no solution, project b onto the column space. The residual is then as short as possible, and perpendicular to every column.' },
      { say: 'In equations, that is A transpose A x hat equals A transpose b. It always has a solution, and only one if the columns are independent.' },
      { say: 'The method fits every model that is linear in its coefficients, and on a computer the Q R factorisation does it safely. The next class looks at symmetric matrices, such as A transpose A. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/least-squares'] = { scenes: SCENES, ...{"duration":433.167,"steps":[{"scene":0,"step":0,"start":0.0,"end":13.0},{"scene":1,"step":0,"start":13.0,"end":26.9},{"scene":1,"step":1,"start":26.9,"end":47.4},{"scene":2,"step":0,"start":47.4,"end":63.5333},{"scene":2,"step":1,"start":63.5333,"end":73.5667},{"scene":3,"step":0,"start":73.5667,"end":82.5333},{"scene":3,"step":1,"start":82.5333,"end":99.7333},{"scene":3,"step":2,"start":99.7333,"end":114.8333},{"scene":4,"step":0,"start":114.8333,"end":128.7333},{"scene":4,"step":1,"start":128.7333,"end":138.7667},{"scene":4,"step":2,"start":138.7667,"end":149.4667},{"scene":5,"step":0,"start":149.4667,"end":164.0667},{"scene":6,"step":0,"start":164.0667,"end":177.4},{"scene":6,"step":1,"start":177.4,"end":192.6667},{"scene":7,"step":0,"start":192.6667,"end":210.1333},{"scene":7,"step":1,"start":210.1333,"end":225.9333},{"scene":8,"step":0,"start":225.9333,"end":239.3667},{"scene":8,"step":1,"start":239.3667,"end":251.5333},{"scene":9,"step":0,"start":251.5333,"end":268.3667},{"scene":9,"step":1,"start":268.3667,"end":285.9667},{"scene":10,"step":0,"start":285.9667,"end":303.5},{"scene":10,"step":1,"start":303.5,"end":311.1333},{"scene":11,"step":0,"start":311.1333,"end":324.2},{"scene":11,"step":1,"start":324.2,"end":337.2333},{"scene":11,"step":2,"start":337.2333,"end":357.1},{"scene":12,"step":0,"start":357.1,"end":368.1333},{"scene":12,"step":1,"start":368.1333,"end":381.1333},{"scene":13,"step":0,"start":381.1333,"end":398.9667},{"scene":14,"step":0,"start":398.9667,"end":409.7333},{"scene":14,"step":1,"start":409.7333,"end":418.6667},{"scene":14,"step":2,"start":418.6667,"end":433.1667}],"cues":[[0.3,3.04,"Welcome to this class on least squares."],[3.04,8.42,"Real measurements never fit a formula exactly, so real equations often have no solution."],[8.42,13.0,"Least squares finds the best answer anyway, and it turns out to be a projection."],[13.3,19.57,"An experiment gives four points, and theory says they should lie on a straight line, y equals c plus m x."],[19.57,21.97,"Each point gives one equation."],[21.97,26.9,"That is four equations for two unknowns, and no line passes through all four points."],[27.2,30.03,"But some lines are clearly better than others."],[30.03,34.09,"At each point, measure the vertical error, and draw a square on it."],[34.09,36.01,"Then add up the areas."],[36.01,38.05,"Some lines do badly."],[38.05,39.63,"Some do better."],[39.63,43.33,"The least squares line makes the total as small as possible."],[43.33,47.4,"Here it is one point five plus x, and the total is exactly one."],[47.7,49.8,"Now the picture behind it."],[49.8,53.89,"As x varies, A x moves around the column space of A."],[53.89,58.63,"The vector b lies outside that space, so A x never reaches it."],[58.63,63.53,"The difference, b minus A x, is called the residual, and we want it as short as possible."],[63.83,67.24,"That is the closest point problem from the last class."],[67.24,73.57,"The answer is the orthogonal projection of b onto the column space, and the shortest residual is perpendicular to it."],[73.87,78.24,"Perpendicular to the column space means perpendicular to every column of A."],[78.24,82.53,"In matrix form: A transpose, times the residual, is zero."],[82.83,89.49,"Rearrange, and we get the normal equations: A transpose A, times x hat, equals A transpose b."],[89.49,92.25,"Normal here just means perpendicular."],[92.25,95.23,"We started with a system that has no solution."],[95.23,99.73,"Multiplying by A transpose turned it into a square system that always has one."],[100.03,102.18,"When is the solution unique?"],[102.18,105.52,"A transpose A has the same null space as A."],[105.52,110.83,"So if the columns of A are independent, it is invertible, and there is exactly one solution."],[110.83,114.83,"If not, there are many, but they all give the same closest point."],[115.13,117.52,"Let us do it for the four points."],[117.52,125.85,"A transpose A has the entries four, six, six and fourteen: the number of points, the sum of the x values, and the sum of their squares."],[125.85,128.73,"A transpose b is twelve, twenty-three."],[129.03,135.04,"So we solve four c plus six m equals twelve, and six c plus fourteen m equals twenty-three."],[135.04,138.77,"The solution is c equals three halves, and m equals one."],[139.07,143.64,"The residuals are plus or minus one half, and their squares add up to one."],[143.64,149.47,"Now check: the residual is perpendicular to both columns of A, exactly as the theory promises."],[149.77,152.13,"Calculus gives the same answer."],[152.13,156.44,"The sum of squares is a function of c and m, and its graph is a bowl."],[156.44,159.27,"At the lowest point the gradient is zero."],[159.27,164.07,"Work out the gradient, set it to zero, and there are the normal equations again."],[164.37,168.89,"If the columns of A are independent, the projection itself becomes a matrix."],[168.89,174.08,"P equals A, times the inverse of A transpose A, times A transpose."],[174.08,177.4,"It sends every b to the closest point of the column space."],[177.7,180.45,"How do you recognise such a matrix?"],[180.45,184.68,"P squared equals P, because projecting twice changes nothing."],[184.68,186.68,"And P is symmetric."],[186.68,192.67,"Without the symmetry, points still land on a line, but they arrive on a slant, and not at the closest point."],[192.97,195.0,"Here is one in space."],[195.0,199.98,"Three equations: x one is one, x two is one, and their sum is zero."],[199.98,201.76,"That is impossible."],[201.76,204.95,"The normal equations give one third for both."],[204.95,208.1,"Do not just drop an equation and solve the rest."],[208.1,210.13,"That would ignore part of the data."],[210.43,213.65,"And this is the projection matrix onto that plane."],[213.65,217.79,"It is symmetric, and its trace is two, the dimension of the plane."],[217.79,220.2,"That works for every projection."],[220.2,225.93,"Multiply it by b, and out comes the closest point: one third, one third, two thirds."],[226.23,229.95,"For a straight line, the normal equations have a neat solution."],[229.95,234.31,"The line always passes through the centroid, the point of the averages."],[234.31,237.38,"And its slope is one sum divided by another."],[237.38,239.37,"Here, five over five."],[239.67,241.84,"But squaring has a price."],[241.84,244.52,"Large errors become very expensive."],[244.52,248.13,"Pull one point far away, and the whole line follows it."],[248.13,251.53,"So before you trust a fitted line, look at the data."],[251.83,254.42,"The method is not only for lines."],[254.42,258.33,"It fits any model that is linear in its unknown coefficients."],[258.33,262.04,"For a parabola, add a column of x squared to the matrix."],[262.04,268.37,"For these four points, the best parabola is x squared, minus two point four x, plus two point five."],[268.67,272.87,"And with the orthogonal columns from Gram–Schmidt, there is nothing to solve."],[272.87,275.38,"Each coefficient is one division."],[275.38,277.83,"Start with the constant, four."],[277.83,280.94,"Add one point three times the linear piece."],[280.94,283.3,"Then add the quadratic piece."],[283.3,285.97,"The earlier coefficients never change."],[286.27,288.54,"What about exponential growth?"],[288.54,292.66,"That model is not linear in its constants, but its logarithm is."],[292.66,296.88,"So take logarithms, fit a straight line, and translate back."],[296.88,303.5,"Here a culture of bacteria was counted three times, and its growth rate k comes out at about one point zero four per hour."],[303.8,307.38,"Just remember what was minimised: the errors of the logarithm."],[307.38,311.13,"That gives small counts more weight, which is often what you want."],[311.43,314.83,"On a computer, the normal equations have a weakness."],[314.83,318.68,"Take this matrix, with delta equal to ten to the minus eight."],[318.68,320.92,"Its columns are independent."],[320.92,324.2,"But A transpose A contains one plus delta squared."],[324.5,331.78,"Ordinary computer arithmetic keeps about sixteen digits, so one plus ten to the minus sixteen is rounded to exactly one."],[331.78,334.13,"The matrix becomes singular."],[334.13,337.23,"The information is gone before we even start to solve."],[337.53,340.4,"The cure is the QR factorisation."],[340.4,344.01,"Put A equals QR into the normal equations."],[344.01,351.35,"Q transpose Q is the identity, R transpose cancels, and what remains is R x hat equals Q transpose b."],[351.35,357.1,"That is a triangular system, solved by back substitution, and we never form A transpose A."],[357.4,359.19,"Here is one for you."],[359.19,366.28,"Find the slope of the least squares line for three points: one, two; then two, three; then three, five."],[366.28,368.13,"Pause the video to try it."],[368.43,372.34,"The average x is two, and the average y is ten thirds."],[372.34,376.28,"The sum of the products is three, and the sum of the squares is two."],[376.28,381.13,"So the slope is three halves, and the line is one third plus three halves x."],[381.43,383.93,"Least squares began in astronomy."],[383.93,390.0,"Legendre published it in eighteen oh five, and Gauss, four years later, claimed to have used it long before."],[390.0,392.9,"In statistics it is called linear regression."],[392.9,398.97,"If the errors are independent, with mean zero and equal variance, no other linear unbiased estimate is better."],[399.27,400.84,"Let us sum up."],[400.84,405.58,"When A x equals b has no solution, project b onto the column space."],[405.58,409.73,"The residual is then as short as possible, and perpendicular to every column."],[410.03,414.87,"In equations, that is A transpose A x hat equals A transpose b."],[414.87,418.67,"It always has a solution, and only one if the columns are independent."],[418.97,425.54,"The method fits every model that is linear in its coefficients, and on a computer the QR factorisation does it safely."],[425.54,430.12,"The next class looks at symmetric matrices, such as A transpose A."],[430.12,431.89,"Thank you for watching."]]} };
})();
