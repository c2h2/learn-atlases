/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/spectral-theorem.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/spectral-theorem: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const q2 = (A, x) => dotp(x, mul(A, x));
const sq = (T, n, w, c, p) => { let o = ''; for (let k = -n; k <= n; k++) { const a = mul(T, [k, -n]), b = mul(T, [k, n]), d = mul(T, [-n, k]), e = mul(T, [n, k]); o += line(p, ...a, ...b, c, w) + line(p, ...d, ...e, c, w); } return o; };
const oval = (T, r = 1) => { const q = []; for (let k = 0; k <= 96; k++) q.push(mul(T, [r * Math.cos(k / 96 * TAU), r * Math.sin(k / 96 * TAU)])); return q; };

function drawTitle(root, step, u) {
  // the grid along the two perpendicular eigenvectors stays a grid of right angles
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), Q = rot(32 * RAD), s = 0.5 - 0.5 * Math.cos(u * TAU * 1.5), D = [[lerp(1, 1.75, s), 0], [0, lerp(1, 0.6, s)]], N = matmul(Q, D);
  let o = sq(N, 18, 1.4, '#232a3d', p); const a = mul(Q, [1, 0]), b = mul(Q, [0, 1]);
  o += line(p, ...scl(a, -12), ...scl(a, 12), C.g, 2.5, 'opacity="0.6"') + line(p, ...scl(b, -12), ...scl(b, 12), C.o, 2.5, 'opacity="0.6"') + path(p, oval(N, 3.1), C.acc, 4) + arrow(p, 0, 0, ...mul(N, [3.1, 0]), C.g, 6) + arrow(p, 0, 0, ...mul(N, [0, 3.1]), C.o, 6);
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawObserve(root, step, u) {
  // A = (3 b; 1 3): for b = 1 the eigenvectors are perpendicular, for b = 3 they are not
  const b = step < 1 ? 1 : lerp(1, 4, u < 0.7 ? go(u, 0.34, 0.66) : 1), r = Math.sqrt(b), s = step < 1 ? go(u, 0.1, 0.4) : 1, p = plane(540, 520, [-5.2, 5.2], [-5.007, 5.007]), T = mix(I2, [[3, b], [1, 3]], s);
  let o = grid(p) + path(p, oval(I2), C.ink3, 2, DASH) + path(p, oval(T), C.acc, 2.5, 'opacity="0.8"');
  const e1 = unit([r, 1]), e2 = unit([-r, 1]); o += line(p, ...scl(e1, -8), ...scl(e1, 8), C.g, 2.5, 'opacity="0.7"') + line(p, ...scl(e2, -8), ...scl(e2, 8), C.o, 2.5, 'opacity="0.7"') + arrow(p, 0, 0, ...mul(T, e1), C.g, 5.5) + arrow(p, 0, 0, ...mul(T, e2), C.o, 5.5);
  const sym = b < 1.05, an = Math.acos(Math.abs(dotp(e1, e2))) / RAD, cl = sym ? C.g : C.r; if (sym) o += corner(p, [0, 0], e1, e2, 0.42, C.ink, 2.5);
  put(root, '.fig', svg(540, 520, o));
  const cell = (x, y, t, c) => text(x, y, t, c, 38, 'middle', 'font-weight="600"'), br = (x, d) => `<path d="M${x} 8 q${d * 22} 62 0 124" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
  put(root, '.mat', svg(300, 140, br(62, -1) + br(238, 1) + cell(100, 58, '3', C.ink) + cell(200, 58, sym ? '1' : b > 3.995 ? '4' : fx(b, 1), cl) + cell(100, 114, '1', cl) + cell(200, 114, '3', C.ink), null));
  put(root, '.rd-a', `<b style="color:${cl}">${an.toFixed(0)}°</b>`);
}

function drawThree(root, step, u) {
  // A = Q D Q^T, read from right to left, with Q the rotation by 45 degrees and D = diag(4, 2)
  const p = plane(560, 520, [-4.6, 4.6], [-4.271, 4.271]), t = step < 1 ? 0 : 3 * seg(u, 0.04, 0.76), a = ease(clamp(t / 0.8)), b = ease(clamp((t - 1) / 0.8)), c = ease(clamp((t - 2) / 0.8)), Qt = rot(-45 * RAD * a), D = [[lerp(1, 4, b), 0], [0, lerp(1, 2, b)]], Q = rot(45 * RAD * c), N = matmul(Q, matmul(D, Qt));
  let o = grid(p) + path(p, oval(N), C.acc, 4) + area(p, oval(N), C.acc, 'opacity="0.13"') + arrow(p, 0, 0, ...mul(N, scl([1, 1], Math.SQRT1_2)), C.g, 6) + arrow(p, 0, 0, ...mul(N, scl([-1, 1], Math.SQRT1_2)), C.o, 6);
  put(root, '.fig', svg(560, 520, o));
  const on = step < 1 ? -1 : t < 0.95 ? 0 : t < 1.95 ? 1 : 2; root.querySelectorAll('.facts > div').forEach((n, i) => n.classList.toggle('hl', i === on));
}

function drawSum(root, step, u) {
  // x is split along the two eigenvectors, and each part is multiplied by its eigenvalue
  const p = plane(500, 480, [-2.2, 4.6], [-1.4, 5.128]), a = unit([1, 1]), b = unit([-1, 1]), x = [0.35, 1.25], xa = scl(a, dotp(x, a)), xb = scl(b, dotp(x, b)), s = step < 1 ? 0 : go(u, 0.53, 0.8), A1 = scl(xa, lerp(1, 4, s)), B1 = scl(xb, lerp(1, 2, s)), y = add(A1, B1);
  let o = grid(p) + line(p, -9, -9, 9, 9, C.g, 2, 'opacity="0.5"') + line(p, -9, 9, 9, -9, C.o, 2, 'opacity="0.5"') + line(p, ...y, ...A1, C.ink3, 2, DASH) + line(p, ...y, ...B1, C.ink3, 2, DASH);
  o += arrow(p, 0, 0, ...A1, C.g, 6) + arrow(p, 0, 0, ...B1, C.o, 6) + arrow(p, 0, 0, ...y, s > 0 ? C.acc : '#ffffff', 5) + (s > 0.05 ? arrow(p, 0, 0, ...x, '#ffffff', 4, 0.8) : '');
  o += tip(p, y, s > 0.95 ? '/A/*x*' : s > 0.05 ? '' : '*x*', s > 0.05 ? C.acc : '#ffffff', 26) + corner(p, [0, 0], a, b, 0.26);
  if (s > 0.95) o += mth(p.X(A1[0]) + 44, p.Y(A1[1]) + 34, '4 /P/_{1}*x*', C.g, 24) + mth(p.X(B1[0]) - 46, p.Y(B1[1]) + 22, '2 /P/_{2}*x*', C.o, 24); else if (s < 0.05) o += mth(p.X(A1[0]) + 34, p.Y(A1[1]) + 22, '/P/_{1}*x*', C.g, 24) + mth(p.X(B1[0]) - 34, p.Y(B1[1]) + 4, '/P/_{2}*x*', C.o, 24);
  put(root, '.fig', svg(500, 480, o));
}

function drawEigenPlane(root, step, u) {
  // the eigenvector (1,1,1) stands on its eigenplane x + y + z = 0; any perpendicular pair in the plane will do
  const S = space(270, 292, 118, 24 * RAD, 22 * RAD), L = (a, b, c, w, ex = '') => line(PX, ...S(a), ...S(b), c, w, ex), A = (b, c, w) => arrow(PX, ...S([0, 0, 0]), ...S(b), c, w), r = 1.95, disc = []; let o = '';
  for (let k = 0; k <= 72; k++) disc.push(S([r * Math.cos(k * TAU / 72), r * Math.sin(k * TAU / 72), 0]));
  o += L([0, 0, -1.3], [0, 0, 0], C.g, 3, 'opacity="0.35"') + area(PX, disc, '#26305a', `fill-opacity="0.45" stroke="${C.acc}" stroke-opacity="0.6" stroke-width="1.5"`); for (let k = 0; k < 12; k++) o += L([0, 0, 0], [r * Math.cos(k * TAU / 12), r * Math.sin(k * TAU / 12), 0], '#3c4675', 1);
  const spin = (step < 1 ? -52 : -52 + 100 * go(u, 0.68, 0.95)) * RAD, g = step < 1 ? 60 : lerp(60, 90, go(u, 0.3, 0.5)), a = [1.5 * Math.cos(spin), 1.5 * Math.sin(spin), 0], b = [1.5 * Math.cos(spin + g * RAD), 1.5 * Math.sin(spin + g * RAD), 0];
  o += L([0, 0, 0], [0, 0, 2.2], C.g, 3, 'opacity="0.5"') + A([0, 0, 1.75], C.g, 6) + A(a, C.o, 5.5) + A(b, C.b, 5.5);
  if (g > 89.9) { const x = scl(a, 0.16), y = scl(b, 0.16); o += path(PX, [S(x), S(add(x, y)), S(y)], C.ink, 2.2); }
  const z = S([0, 0, 1.75]); o += mth(z[0] + 18, z[1] + 10, '(1, 1, 1)', C.g, 24, 'start') + mth(z[0] + 18, z[1] + 38, '/λ/ = 4', C.g, 22, 'start') + mth(S([-1.3, -1.3, 0])[0], S([-1.3, -1.3, 0])[1] + 34, '/λ/ = 1', C.acc, 24);
  put(root, '.fig', svg(540, 500, o));
}

const E = [[5, -2], [-2, 8]];
function drawAxes(root, step, u) {
  // 5x^2 - 4xy + 8y^2 = 36 in axes turned by phi; the cross term goes at tan(phi) = 1/2
  const p = plane(560, 520, [-3.9, 3.9], [-3.621, 3.621]), ph = Math.atan(0.5) * (step < 1 ? 0 : go(u, 0.14, 0.36)), a = [Math.cos(ph), Math.sin(ph)], b = [-a[1], a[0]], al = q2(E, a), ga = q2(E, b), be = 2 * dotp(a, mul(E, b)), done = step > 0 && ph > Math.atan(0.5) - 1e-4;
  let o = grid(p), q = []; for (let k = 0; k <= 160; k++) { const t = k / 160 * TAU, d = [Math.cos(t), Math.sin(t)]; q.push(scl(d, 6 / Math.sqrt(q2(E, d)))); }
  o += area(p, q, C.acc, 'opacity="0.13"') + path(p, q, C.acc, 4.5) + line(p, ...scl(a, -6), ...scl(a, 6), C.g, 3) + line(p, ...scl(b, -6), ...scl(b, 6), C.o, 3);
  o += mth(p.X(3.45 * a[0]) - 6 * a[1] * 5, p.Y(3.45 * a[1]) - 16, step < 1 ? '/x/_{1}' : '/y/_{1}', C.g, 25) + mth(p.X(3.2 * b[0]) + 26, p.Y(3.2 * b[1]) + 6, step < 1 ? '/x/_{2}' : '/y/_{2}', C.o, 25);
  if (done) { const v = scl(a, 3), w = scl(b, 2); o += arrow(p, 0, 0, ...v, C.g, 6) + arrow(p, 0, 0, ...w, C.o, 6) + mth(p.X(v[0] / 2) + 8, p.Y(v[1] / 2) + 32, '3', C.g, 28) + mth(p.X(w[0] / 2) - 20, p.Y(w[1] / 2) + 6, '2', C.o, 28); }
  put(root, '.fig', svg(560, 520, o));
  const z = Math.abs(be) < 0.005; put(root, '.rd-q', `<b style="font-size:27px"><span style="color:${C.g}">${fx(al)}</span> y₁² <span style="color:${z ? C.ink3 : C.r}">${be < -0.005 ? '−' : '+'} ${Math.abs(z ? 0 : be).toFixed(2)} y₁y₂</span> + <span style="color:${C.o}">${fx(ga)}</span> y₂²</b>`);
}

function drawSurface(root, step, u) {
  // z = x^2 + 2b xy + y^2 over a disc: eigenvalues 1 + b along (1,1) and 1 - b along (1,-1)
  const b = step < 1 ? 0 : u < 0.5 ? go(u, 0.16, 0.4) : lerp(1, 2, go(u, 0.6, 0.84)), az = lerp(-32, -8, step < 1 ? 0 : u) * RAD, S = space(280, 330, 132, az, 24 * RAD), nr = 12, na = 48, P = (i, j) => { const r = 1.4 * i / nr, t = j / na * TAU, x = r * Math.cos(t), y = r * Math.sin(t); return [x, y, 0.36 * (x * x + 2 * b * x * y + y * y)]; };
  const cells = []; let o = ''; for (let i = 0; i < nr; i++) for (let j = 0; j < na; j++) { const c = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], m0 = scl(c.reduce((s, q) => add(s, q)), 0.25), flat = S([m0[0], m0[1], 0]); cells.push([flat[1], m0[2], c]); }
  cells.sort((x, y) => x[0] - y[0]);
  cells.forEach(([, h, c]) => { const t = clamp(h / 1.5, -1, 1), k = Math.min(1, Math.abs(t) * (t < 0 ? 2 : 1)), to = t >= 0 ? [146, 135, 245] : [239, 106, 143]; o += area(PX, c.map(S), `rgb(${[44, 54, 98].map((v, i) => Math.round(lerp(v, to[i], k))).join(',')})`, `fill-opacity="0.92" stroke="#0f121a" stroke-opacity="0.5" stroke-width="1"`); });
  const e = S([0, 0, 0]); o += `<circle cx="${n2(e[0])}" cy="${n2(e[1])}" r="6" fill="#fff"/>`;
  put(root, '.fig', svg(560, 500, o));
  const l2v = 1 - b, z = Math.abs(l2v) < 0.004; say(root, '.rd-1', fx(1 + b)); put(root, '.rd-2', `<b style="color:${z ? C.y : l2v > 0 ? C.g : C.r}">${z ? '0' : fx(l2v)}</b>`); say(root, '.rd-b', fx(b));
  put(root, '.rd-k', z ? `<span style="color:${C.y}">a trough: positive semidefinite</span>` : l2v > 0 ? `<span style="color:${C.g}">a bowl: positive definite</span>` : `<span style="color:${C.r}">a saddle: indefinite</span>`);
}

function drawRayleigh(root, step, u) {
  // x goes round the unit circle; x^T A x = 3 + sin(2 theta) for A = (3 1; 1 3)
  const A = [[3, 1], [1, 3]], th = 360 * seg(u, 0.05, 0.95) * (step < 1 ? 1 : 1), x = [Math.cos(th * RAD), Math.sin(th * RAD)], v = q2(A, x), p = plane(330, 330, [-1.5, 1.5], [-1.5, 1.5]), q = plane(620, 330, [-14, 372], [1.6, 4.5]), hot = v > 3.985 ? C.g : v < 2.015 ? C.o : C.acc;
  let o = grid(p) + line(p, -3, -3, 3, 3, C.g, 2.5, 'opacity="0.6"') + line(p, -3, 3, 3, -3, C.o, 2.5, 'opacity="0.6"') + path(p, oval(I2), C.ink3, 2, DASH) + arrow(p, 0, 0, ...x, '#ffffff', 5.5) + tip(p, x, '*x*', '#ffffff', 24);
  let e = ''; [2, 3, 4].forEach(y => { e += line(q, 0, y, 360, y, y === 4 ? C.g : y === 2 ? C.o : C.grid, y === 3 ? 1 : 2, y === 3 ? '' : DASH) + text(6, q.Y(y) + 6, y, y === 4 ? C.g : y === 2 ? C.o : C.ink3, 18, 'start'); }); [45, 135, 225, 315].forEach(a => { e += line(q, a, 1.75, a, 4.3, C.grid, 1.3) + text(q.X(a), 322, a + '°', C.ink3, 16); });
  e += curve(q, a => q2(A, [Math.cos(a * RAD), Math.sin(a * RAD)]), 0, 360, C.acc, 2, 180, 'opacity="0.35"') + (th > 0.5 ? curve(q, a => q2(A, [Math.cos(a * RAD), Math.sin(a * RAD)]), 0, th, C.acc, 5, 180) : '') + dot(q, th, v, hot, 10);
  const f = root.querySelectorAll('.fig'); f[0].innerHTML = svg(330, 330, o); f[1].innerHTML = svg(620, 330, e);
}

const CLOUD = (() => { let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(TAU * r()), q = []; for (let i = 0; i < 90; i++) { const a = 1.55 * g(), b = 0.5 * g(); q.push([a * Math.cos(32 * RAD) - b * Math.sin(32 * RAD), a * Math.sin(32 * RAD) + b * Math.cos(32 * RAD)]); } const mx = q.reduce((t, z) => t + z[0], 0) / 90, my = q.reduce((t, z) => t + z[1], 0) / 90; return q.map(z => [z[0] - mx, z[1] - my]); })();
const COV = [0, 1].map(i => [0, 1].map(j => CLOUD.reduce((s, q) => s + q[i] * q[j], 0) / (CLOUD.length - 1)));
function drawPCA(root, step, u) {
  const p = plane(560, 480, [-4.2, 4.2], [-3.6, 3.6]), best = Math.atan2(2 * COV[0][1], COV[0][0] - COV[1][1]) / 2, a = best + (step < 1 ? (1 - go(u, 0.12, 0.8)) * -150 * RAD : 0), d = [Math.cos(a), Math.sin(a)]; let o = grid(p) + line(p, ...scl(d, -7), ...scl(d, 7), C.g, 3.5);
  CLOUD.forEach(q => { const f = scl(d, dotp(q, d)); o += line(p, ...q, ...f, C.o, 1.1, 'opacity="0.4"') + dot(p, ...q, C.b, 4.5, 'opacity="0.75"') + dot(p, ...f, C.g, 3.5, ''); });
  put(root, '.fig', svg(560, 480, o)); say(root, '.rd-v', q2(COV, d).toFixed(2)); say(root, '.rd-w', q2(COV, [Math.cos(best), Math.sin(best)]).toFixed(2));
}

const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(10, 'The spectral theorem', 'Symmetric matrices and their perpendicular eigenvectors'),
    steps: [{ anim: true, say: 'Welcome to this class on symmetric matrices and the spectral theorem. Symmetric matrices are the best behaved matrices of all. Their eigenvalues are always real, and they always have a full set of perpendicular eigenvectors.' }],
  },
  {
    id: 'observe', chapter: 'An observation', draw: drawObserve,
    html: head(1, 'An observation') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        <div class="mat" style="text-align:center"></div>
        <div data-s="0" data-u="1" data-gone>${M(R`A${pm('1', '1')} = \textcolor{${C.g}}{4}${pm('1', '1')}, \quad A${pm('1', '-1')} = \textcolor{${C.o}}{2}${pm('1', '-1')}`)}</div>
        <div data-s="1" data-gone>${card('Symmetric means', M(R`A${T} = A`), 'thm')}</div>
        <div class="readout"><div class="wide"><span>angle between the eigenvector lines</span><span class="rd-a" style="font-size:32px"></span></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Take the matrix with rows three, one, and one, three. It stretches the unit circle into an ellipse. Its eigenvalue four has the eigenvector one, one. Its eigenvalue two has the eigenvector one, minus one. And those two are perpendicular.' },
      { anim: true, say: 'That is no accident. This matrix is symmetric: it equals its own transpose. Watch what happens when only one of the two ones grows. The symmetry is lost, and at once the eigenvectors stop being perpendicular. By the time that entry is four, the angle between their lines is only fifty-three degrees.' },
    ],
  },
  {
    id: 'key', chapter: 'Why symmetry matters',
    html: head(1, 'Why symmetry matters') + `<div class="stack tight" style="gap:18px">
        <div>${M(R`(A${bf('x')})\cdot${bf('y')} = ${bf('x')}${T}A${T}${bf('y')} = ${bf('x')}${T}A${bf('y')} = ${bf('x')}\cdot(A${bf('y')})`)}</div>
        <div data-s="1">${card('Real eigenvalues', M(R`A${bf('z')} = \lambda${bf('z')}: \qquad \underbrace{\bar{${bf('z')}}${T}A${bf('z')}}_{\text{real}} = \lambda\,\underbrace{(|z_1|^2 + \dots + |z_n|^2)}_{>\,0} \quad\Longrightarrow\quad \lambda \text{ is real}`), 'thm')}</div>
        <div data-s="2">${card('Perpendicular eigenvectors', M(R`\lambda_1(${bf('v')}_1\cdot${bf('v')}_2) = (A${bf('v')}_1)\cdot${bf('v')}_2 = ${bf('v')}_1\cdot(A${bf('v')}_2) = \lambda_2(${bf('v')}_1\cdot${bf('v')}_2)`) + M(R`\lambda_1\neq\lambda_2 \quad\Longrightarrow\quad ${bf('v')}_1\cdot${bf('v')}_2 = 0`), 'thm')}</div></div>`,
    steps: [
      { say: 'Here is the key. A symmetric matrix can move from one side of a dot product to the other. A x dot y is the same as x dot A y. Two facts follow.' },
      { say: 'First, every eigenvalue is real. Suppose z is an eigenvector, perhaps a complex one. Then z bar transpose A z equals its own conjugate, because A is real and symmetric. So it is a real number. It is also lambda times a positive number. So lambda is real.' },
      { say: 'Second, eigenvectors with different eigenvalues are perpendicular. Move A across the dot product, and lambda one times v one dot v two equals lambda two times the same thing. The eigenvalues differ, so the dot product must be zero.' },
    ],
  },
  {
    id: 'theorem', chapter: 'The spectral theorem',
    html: head(2, 'The spectral theorem') + `<div class="stack tight">
        ${card('Spectral theorem', `<p class="center">A real matrix ${m('A')} is symmetric if and only if</p>` + M(R`A = QDQ${T}, \qquad Q \text{ orthogonal}, \; D \text{ diagonal}`, 30) + `<p class="center">that is, ${m(R`\mathbb R^n`)} has an orthonormal basis of eigenvectors of ${m('A')}</p>`, 'thm')}
        <div data-s="1">${M(R`Q_1${T}AQ_1 = \begin{pmatrix}\lambda_1 & 0 & \cdots & 0\\ 0 &&&\\ \vdots && B &\\ 0 &&& \end{pmatrix}, \qquad B \text{ symmetric, one size smaller}`)}</div>
        <div data-s="2" class="two">${card('Always enough eigenvectors', `<p>eigenspace dimension = multiplicity</p>`, 'ok')}${card('Never defective', `<p>repeated eigenvalues do no harm</p>`, 'ok')}</div></div>`,
    steps: [
      { say: 'Now the spectral theorem. A real matrix is symmetric exactly when it can be written as Q D Q transpose, with Q orthogonal and D diagonal. In other words, there is an orthonormal basis made of eigenvectors.' },
      { say: 'Why are there always enough of them? Take one unit eigenvector, and complete it to an orthonormal basis. In that basis, the first column of the matrix is lambda, and then zeros. By symmetry, so is the first row. What is left is a smaller symmetric matrix. Repeat, until nothing is left.' },
      { say: 'So a symmetric matrix is never defective. Even with repeated eigenvalues, every eigenspace is as large as it should be.' },
    ],
  },
  {
    id: 'factors', chapter: 'Rotate, stretch, rotate back', draw: drawThree,
    html: head(2, 'Rotate, stretch, rotate back') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`${pm('3&1', '1&3')} = Q\,${pm('4&0', '0&2')}\,Q${T}`)}${M(R`Q = \tfrac{1}{\sqrt2}${pm('1&-1', '1&1')}`)}
        <div class="facts"><div>${m(R`Q${T}`)} &nbsp;turns the eigenvectors onto the axes</div><div>${m('D')} &nbsp;stretches by <b style="color:${C.g}">4</b> and by <b style="color:${C.o}">2</b></div><div>${m('Q')} &nbsp;turns everything back</div></div></div></div>`,
    steps: [
      { say: 'What does Q D Q transpose mean as a picture? Put the unit eigenvectors into the columns of Q. Here Q is the rotation by forty-five degrees. Now read the product from right to left.' },
      { anim: true, say: 'First, Q transpose turns the eigenvectors onto the axes. Then D stretches along the axes, by four and by two. Finally Q turns everything back. So a symmetric matrix is a pure stretch, along perpendicular directions.' },
    ],
  },
  {
    id: 'decomposition', chapter: 'The spectral decomposition', draw: drawSum,
    html: head(2, 'The spectral decomposition') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow">
        ${M(R`A = \lambda_1${bf('q')}_1${bf('q')}_1${T} + \dots + \lambda_n${bf('q')}_n${bf('q')}_n${T}`)}
        <p class="center soft">each ${m(R`${bf('q')}_i${bf('q')}_i${T}`)} projects onto one eigenvector line</p>
        <div data-s="1">${M(R`${pm('3&1', '1&3')} = \textcolor{${C.g}}{4}\cdot\underbrace{\tfrac12${pm('1&1', '1&1')}}_{P_1} + \textcolor{${C.o}}{2}\cdot\underbrace{\tfrac12${pm('1&-1', '-1&1')}}_{P_2}`)}</div></div></div>`,
    steps: [
      { say: 'There is another way to write it. A is a sum of projections onto its eigenvector lines, each multiplied by its eigenvalue. This is the spectral decomposition. The set of eigenvalues is called the spectrum, and that is where the name comes from.' },
      { anim: true, say: 'So to apply this matrix to x, split x into its two perpendicular shadows. Multiply one by four, and the other by two. Then add them up.' },
    ],
  },
  {
    id: 'repeated', chapter: 'A repeated eigenvalue', draw: drawEigenPlane,
    html: head(3, 'A repeated eigenvalue') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${M(R`A = ${pm('2&1&1', '1&2&1', '1&1&2')}: \quad \lambda = \textcolor{${C.g}}{4},\ \textcolor{${C.acc}}{1},\ \textcolor{${C.acc}}{1}`)}
        ${M(R`E_1: \; x_1 + x_2 + x_3 = 0`)}
        <div data-s="1">${M(R`(1,-1,0),\ (1,0,-1) \;\longrightarrow\; (1,-1,0),\ (1,1,-2)`, 24)}
        ${card('In practice', '<p>Use Gram–Schmidt inside each repeated eigenspace, then scale to length 1.</p>', 'warn')}</div></div></div>`,
    steps: [
      { say: 'What if an eigenvalue is repeated? This matrix has the eigenvalue four, with eigenvector one, one, one. And it has the eigenvalue one, twice. Its eigenspace is the whole plane perpendicular to one, one, one.' },
      { anim: true, say: 'Elimination gives two vectors in that plane, but they are not perpendicular to each other. So apply Gram Schmidt inside the plane. The result is still made of eigenvectors. In fact any perpendicular pair in this plane will do, so here Q is not unique.' },
    ],
  },
  {
    id: 'forms', chapter: 'Quadratic forms',
    html: head(4, 'Quadratic forms') + `<div class="stack tight">
        ${card('Definition', M(R`Q(${bf('x')}) = ${bf('x')}${T}A${bf('x')} = \sum_{i,j}a_{ij}x_ix_j, \qquad A \text{ symmetric}`))}
        <div data-s="1">${M(R`5x_1^2 \;\textcolor{${C.y}}{-\,4}\,x_1x_2 + 8x_2^2 = \begin{pmatrix}x_1&x_2\end{pmatrix}\begin{pmatrix}5&\textcolor{${C.y}}{-2}\\ \textcolor{${C.y}}{-2}&8\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}`)}</div>
        <div data-s="2">${card('Principal axes theorem', M(R`${bf('x')} = Q${bf('y')}: \qquad ${bf('x')}${T}A${bf('x')} = \lambda_1y_1^2 + \lambda_2y_2^2 + \dots + \lambda_ny_n^2`), 'thm')}</div></div>`,
    steps: [
      { say: 'Symmetric matrices are often used to describe quadratic forms: expressions in which every term has degree two. Each one can be written as x transpose A x, with a symmetric matrix A.' },
      { say: 'The squares go on the diagonal, and each cross term is split into two equal halves. So minus four x one x two becomes minus two, and minus two.' },
      { say: 'Cross terms make a form hard to read. But change to the coordinates along the eigenvectors, and they all disappear. Only squares are left, and their coefficients are the eigenvalues. This is the principal axes theorem.' },
    ],
  },
  {
    id: 'ellipse', chapter: 'The axes of an ellipse', draw: drawAxes,
    html: head(4, 'The axes of an ellipse') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`5x_1^2 - 4x_1x_2 + 8x_2^2 = 36`)}${M(R`\lambda^2 - 13\lambda + 36 = (\lambda - \textcolor{${C.g}}{4})(\lambda - \textcolor{${C.o}}{9})`)}
        <div data-s="1"><div class="readout"><div class="wide"><span>the form in the turned axes</span><span class="rd-q" style="color:${C.ink}"></span></div></div>
        <div style="margin-top:14px">${M(R`\textcolor{${C.g}}{4}y_1^2 + \textcolor{${C.o}}{9}y_2^2 = 36 \iff \frac{y_1^2}{3^2} + \frac{y_2^2}{2^2} = 1`)}</div></div></div></div>`,
    steps: [
      { say: 'Here is an example. This equation describes a tilted ellipse. Its matrix has trace thirteen and determinant thirty-six, so its eigenvalues are four and nine.' },
      { anim: true, say: 'Now turn the axes, and watch the cross term. It shrinks, and when the axes point along the eigenvectors, it is gone. The equation is four y one squared, plus nine y two squared, equals thirty-six. The half axes are three and two. The longer one belongs to the smaller eigenvalue, because the form grows more slowly there.' },
    ],
  },
  {
    id: 'definite', chapter: 'Bowls, troughs and saddles', draw: drawSurface,
    html: head(5, 'Bowls, troughs and saddles') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`z = x^2 + 2b\,xy + y^2, \quad A = ${pm('1&b', 'b&1')}`)}
        <div class="readout"><div class="wide"><span>${m('b')}</span><b class="rd-b"></b></div><div><span>eigenvalue ${m('1 + b')}</span><b class="rd-1"></b></div><div><span>eigenvalue ${m('1 - b')}</span><span class="rd-2" style="font-size:32px"></span></div></div>
        <p class="note rd-k center" style="font-size:27px;font-weight:600"></p></div></div>`,
    steps: [
      { say: 'The signs of the eigenvalues decide the shape of a form. If they are all positive, the graph is a bowl, and the form is positive everywhere except at zero. Such a matrix is called positive definite.' },
      { anim: true, say: 'Now increase the cross term b. One eigenvalue falls, and when it reaches zero, the bowl becomes a trough, flat along one line. Increase b further, and the eigenvalue is negative. The graph is now a saddle: up in one direction, and down in the other. That form is indefinite.' },
    ],
  },
  {
    id: 'tests', chapter: 'Tests for positive definiteness',
    html: head(5, 'Tests for positive definiteness') + `<div class="stack tight" style="gap:18px">
        ${card('Theorem · equivalent for symmetric A', `<div class="two" style="gap:10px 40px"><p class="li"><b>1</b>${m(R`${bf('x')}${T}A${bf('x')} > 0`)} for every ${m(R`${bf('x')}\neq${bf('0')}`)}</p><p class="li"><b>2</b>all eigenvalues are positive</p><p class="li"><b>3</b>${m(R`A = R${T}R`)}, columns of ${m('R')} independent</p><p class="li"><b>4</b>all leading principal minors are positive</p></div>`, 'thm')}
        <div data-s="1">${M(R`${pm('2&-1&0', '-1&2&-1', '0&-1&2')}: \qquad \det(2) = \textcolor{${C.g}}{2}, \quad \begin{vmatrix}2&-1\\-1&2\end{vmatrix} = \textcolor{${C.g}}{3}, \quad \det A = \textcolor{${C.g}}{4}`)}</div>
        <div data-s="2">${card('Warning', `<p>Positive diagonal entries are not enough: ${m(R`\begin{pmatrix}1&3\\3&1\end{pmatrix}`)} has the eigenvalues ${m('4')} and ${m('-2')}.</p>`, 'warn')}</div></div>`,
    steps: [
      { say: 'How do you test for positive definite? All eigenvalues are positive. Or A is R transpose R, with independent columns, as in least squares. Or, without any eigenvalues: every determinant in the upper left corner is positive.' },
      { say: 'Try the last test on this matrix. The corner determinants are two, three and four. All of them are positive, so the matrix is positive definite.' },
      { say: 'But do not judge by the diagonal alone. This matrix has ones on its diagonal, and yet one of its eigenvalues is minus two.' },
    ],
  },
  {
    id: 'rayleigh', chapter: 'Largest and smallest values', draw: drawRayleigh,
    html: head(6, 'Largest and smallest values') + `<div class="stack tight"><div style="display:flex;gap:40px;justify-content:center"><div><div class="fig"></div><p class="center soft small" style="margin-top:8px">${m(bf('x'))} on the unit circle</p></div><div><div class="fig"></div><p class="center soft small" style="margin-top:8px">the value of ${m(R`3x^2 + 2xy + 3y^2`)}</p></div></div>
        ${card("Rayleigh's principle", M(R`\max_{\lVert${bf('x')}\rVert = 1}${bf('x')}${T}A${bf('x')} = \textcolor{${C.g}}{\lambda_{\max}}, \qquad \min_{\lVert${bf('x')}\rVert = 1}${bf('x')}${T}A${bf('x')} = \textcolor{${C.o}}{\lambda_{\min}}`), 'thm')}</div>`,
    steps: [
      { anim: true, say: 'Eigenvalues are also extreme values. Let x run round the unit circle, and plot the value of the form. It swings between two and four: exactly the smallest and the largest eigenvalue. And it reaches them exactly at the eigenvectors. This is Rayleigh\'s principle, and it holds in every dimension.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself',
    html: head(6, 'Try one yourself') + `<div class="stack tight">
        ${card('Question', `<p>Find the smallest value of ${m('2x^2 + 4xy + 5y^2')} on the unit circle.</p>`)}
        <div data-s="1">${M(R`A = ${pm('2&2', '2&5')}, \qquad \lambda^2 - 7\lambda + 6 = (\lambda - 1)(\lambda - 6)`)}</div>
        <div data-s="1">${M(R`\text{smallest value} = \textcolor{${C.g}}{1}, \qquad \text{at } \pm\tfrac{1}{\sqrt5}(2,-1)`)}</div></div>`,
    steps: [
      { say: 'Here is one for you. What is the smallest value of two x squared, plus four x y, plus five y squared, on the unit circle? Pause the video to try it.' },
      { say: 'Split the cross term into two and two. The trace is seven and the determinant is six, so the eigenvalues are one and six. The smallest value is one. It is reached at the eigenvector two, minus one, scaled to length one.' },
    ],
  },
  {
    id: 'pca', chapter: 'Principal components', draw: drawPCA,
    html: head(6, 'Principal components') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`C = \tfrac{1}{N - 1}\sum_k(${bf('x')}_k - \bar{${bf('x')}})(${bf('x')}_k - \bar{${bf('x')}})${T}`)}${M(R`\text{variance along a unit vector } ${bf('u')} = ${bf('u')}${T}C${bf('u')}`)}
        <div class="readout"><div><span style="color:${C.g}">variance along the line</span><b class="rd-v"></b></div><div><span>largest eigenvalue of ${m('C')}</span><b class="rd-w"></b></div></div>
        <div data-s="1">${card('The Hessian of a function', '<p>Positive definite: minimum. Negative definite: maximum. Indefinite: saddle.</p>')}</div></div></div>`,
    steps: [
      { anim: true, say: 'That principle is at work in data analysis. The covariance matrix of a data set is symmetric. In which direction does the data vary most? Turn a line through the cloud, and measure the spread along it. The best line is the eigenvector for the largest eigenvalue. This is the first principal component.' },
      { say: 'It is at work in calculus too. The second derivatives of a function form a symmetric matrix, the Hessian. At a critical point, positive definite means a minimum, negative definite a maximum, and indefinite a saddle.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(7, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`A${T} = A \iff A = QDQ${T}`)}<p>Real eigenvalues, and an orthonormal basis of eigenvectors.</p></div>
        <div data-s="1" class="card">${M(R`${bf('x')}${T}A${bf('x')} = \lambda_1y_1^2 + \dots + \lambda_ny_n^2`)}<p>Along the principal axes there are no cross terms. All ${m(R`\lambda_i > 0`)}: positive definite.</p></div>
        <div data-s="2" class="card">${M(R`\lambda_{\min} \le ${bf('x')}${T}A${bf('x')} \le \lambda_{\max} \quad\text{for } \lVert${bf('x')}\rVert = 1`)}<p>The extreme values are reached at the eigenvectors.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. A real matrix is symmetric exactly when it equals Q D Q transpose. Its eigenvalues are real, and its eigenvectors can be chosen orthonormal.' },
      { say: 'Along those principal axes, a quadratic form is just a sum of squares, and the signs of the eigenvalues tell you its shape.' },
      { say: 'And on the unit sphere, the form lies between the smallest and the largest eigenvalue. In the next class, we apply this theorem to A transpose A, and get a decomposition that works for every matrix. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/spectral-theorem'] = { scenes: SCENES, ...{"duration":460.233,"steps":[{"scene":0,"step":0,"start":0.0,"end":13.6333},{"scene":1,"step":0,"start":13.6333,"end":30.2667},{"scene":1,"step":1,"start":30.2667,"end":49.9333},{"scene":2,"step":0,"start":49.9333,"end":61.0},{"scene":2,"step":1,"start":61.0,"end":79.6667},{"scene":2,"step":2,"start":79.6667,"end":94.5333},{"scene":3,"step":0,"start":94.5333,"end":107.9},{"scene":3,"step":1,"start":107.9,"end":128.0333},{"scene":3,"step":2,"start":128.0333,"end":135.8667},{"scene":4,"step":0,"start":135.8667,"end":148.5333},{"scene":4,"step":1,"start":148.5333,"end":164.1667},{"scene":5,"step":0,"start":164.1667,"end":179.0333},{"scene":5,"step":1,"start":179.0333,"end":189.1667},{"scene":6,"step":0,"start":189.1667,"end":204.0},{"scene":6,"step":1,"start":204.0,"end":220.0},{"scene":7,"step":0,"start":220.0,"end":231.0667},{"scene":7,"step":1,"start":231.0667,"end":240.6},{"scene":7,"step":2,"start":240.6,"end":254.3333},{"scene":8,"step":0,"start":254.3333,"end":264.7333},{"scene":8,"step":1,"start":264.7333,"end":285.9},{"scene":9,"step":0,"start":285.9,"end":297.9333},{"scene":9,"step":1,"start":297.9333,"end":316.5333},{"scene":10,"step":0,"start":316.5333,"end":331.6333},{"scene":10,"step":1,"start":331.6333,"end":341.5},{"scene":10,"step":2,"start":341.5,"end":349.6667},{"scene":11,"step":0,"start":349.6667,"end":368.7333},{"scene":12,"step":0,"start":368.7333,"end":379.6333},{"scene":12,"step":1,"start":379.6333,"end":394.5667},{"scene":13,"step":0,"start":394.5667,"end":414.2667},{"scene":13,"step":1,"start":414.2667,"end":427.5},{"scene":14,"step":0,"start":427.5,"end":438.3667},{"scene":14,"step":1,"start":438.3667,"end":445.3667},{"scene":14,"step":2,"start":445.3667,"end":460.2333}],"cues":[[0.3,4.33,"Welcome to this class on symmetric matrices and the spectral theorem."],[4.33,8.04,"Symmetric matrices are the best behaved matrices of all."],[8.04,13.63,"Their eigenvalues are always real, and they always have a full set of perpendicular eigenvectors."],[13.93,17.83,"Take the matrix with rows three, one, and one, three."],[17.83,20.82,"It stretches the unit circle into an ellipse."],[20.82,24.36,"Its eigenvalue four has the eigenvector one, one."],[24.36,28.2,"Its eigenvalue two has the eigenvector one, minus one."],[28.2,30.27,"And those two are perpendicular."],[30.57,32.52,"That is no accident."],[32.52,36.49,"This matrix is symmetric: it equals its own transpose."],[36.49,40.12,"Watch what happens when only one of the two ones grows."],[40.12,44.73,"The symmetry is lost, and at once the eigenvectors stop being perpendicular."],[44.73,49.93,"By the time that entry is four, the angle between their lines is only fifty-three degrees."],[50.23,51.86,"Here is the key."],[51.86,56.06,"A symmetric matrix can move from one side of a dot product to the other."],[56.06,59.54,"A x dot y is the same as x dot A y."],[59.54,61.0,"Two facts follow."],[61.3,64.11,"First, every eigenvalue is real."],[64.11,67.81,"Suppose z is an eigenvector, perhaps a complex one."],[67.81,73.17,"Then z bar transpose A z equals its own conjugate, because A is real and symmetric."],[73.17,75.22,"So it is a real number."],[75.22,78.07,"It is also lambda times a positive number."],[78.07,79.67,"So lambda is real."],[79.97,84.05,"Second, eigenvectors with different eigenvalues are perpendicular."],[84.05,90.66,"Move A across the dot product, and lambda one times v one dot v two equals lambda two times the same thing."],[90.66,94.53,"The eigenvalues differ, so the dot product must be zero."],[94.83,96.89,"Now the spectral theorem."],[96.89,103.8,"A real matrix is symmetric exactly when it can be written as Q D Q transpose, with Q orthogonal and D diagonal."],[103.8,107.9,"In other words, there is an orthonormal basis made of eigenvectors."],[108.2,110.56,"Why are there always enough of them?"],[110.56,115.03,"Take one unit eigenvector, and complete it to an orthonormal basis."],[115.03,119.88,"In that basis, the first column of the matrix is lambda, and then zeros."],[119.88,122.74,"By symmetry, so is the first row."],[122.74,125.82,"What is left is a smaller symmetric matrix."],[125.82,128.03,"Repeat, until nothing is left."],[128.33,131.35,"So a symmetric matrix is never defective."],[131.35,135.87,"Even with repeated eigenvalues, every eigenspace is as large as it should be."],[136.17,139.41,"What does Q D Q transpose mean as a picture?"],[139.41,142.69,"Put the unit eigenvectors into the columns of Q."],[142.69,146.18,"Here Q is the rotation by forty-five degrees."],[146.18,148.53,"Now read the product from right to left."],[148.83,152.96,"First, Q transpose turns the eigenvectors onto the axes."],[152.96,156.83,"Then D stretches along the axes, by four and by two."],[156.83,159.54,"Finally Q turns everything back."],[159.54,164.17,"So a symmetric matrix is a pure stretch, along perpendicular directions."],[164.47,166.67,"There is another way to write it."],[166.67,172.31,"A is a sum of projections onto its eigenvector lines, each multiplied by its eigenvalue."],[172.31,174.79,"This is the spectral decomposition."],[174.79,179.03,"The set of eigenvalues is called the spectrum, and that is where the name comes from."],[179.33,184.38,"So to apply this matrix to x, split x into its two perpendicular shadows."],[184.38,187.75,"Multiply one by four, and the other by two."],[187.75,189.17,"Then add them up."],[189.47,192.03,"What if an eigenvalue is repeated?"],[192.03,196.96,"This matrix has the eigenvalue four, with eigenvector one, one, one."],[196.96,199.88,"And it has the eigenvalue one, twice."],[199.88,204.0,"Its eigenspace is the whole plane perpendicular to one, one, one."],[204.3,209.13,"Elimination gives two vectors in that plane, but they are not perpendicular to each other."],[209.13,212.07,"So apply Gram–Schmidt inside the plane."],[212.07,214.96,"The result is still made of eigenvectors."],[214.96,220.0,"In fact any perpendicular pair in this plane will do, so here Q is not unique."],[220.3,226.64,"Symmetric matrices are often used to describe quadratic forms: expressions in which every term has degree two."],[226.64,231.07,"Each one can be written as x transpose A x, with a symmetric matrix A."],[231.37,236.46,"The squares go on the diagonal, and each cross term is split into two equal halves."],[236.46,240.6,"So minus four x one x two becomes minus two, and minus two."],[240.9,243.63,"Cross terms make a form hard to read."],[243.63,247.91,"But change to the coordinates along the eigenvectors, and they all disappear."],[247.91,251.94,"Only squares are left, and their coefficients are the eigenvalues."],[251.94,254.33,"This is the principal axes theorem."],[254.63,256.47,"Here is an example."],[256.47,259.33,"This equation describes a tilted ellipse."],[259.33,264.73,"Its matrix has trace thirteen and determinant thirty-six, so its eigenvalues are four and nine."],[265.03,268.17,"Now turn the axes, and watch the cross term."],[268.17,272.55,"It shrinks, and when the axes point along the eigenvectors, it is gone."],[272.55,278.24,"The equation is four y one squared, plus nine y two squared, equals thirty-six."],[278.24,280.75,"The half axes are three and two."],[280.75,285.9,"The longer one belongs to the smaller eigenvalue, because the form grows more slowly there."],[286.2,289.72,"The signs of the eigenvalues decide the shape of a form."],[289.72,295.33,"If they are all positive, the graph is a bowl, and the form is positive everywhere except at zero."],[295.33,297.93,"Such a matrix is called positive definite."],[298.23,300.68,"Now increase the cross term b."],[300.68,306.88,"One eigenvalue falls, and when it reaches zero, the bowl becomes a trough, flat along one line."],[306.88,310.36,"Increase b further, and the eigenvalue is negative."],[310.36,314.57,"The graph is now a saddle: up in one direction, and down in the other."],[314.57,316.53,"That form is indefinite."],[316.83,319.55,"How do you test for positive definite?"],[319.55,321.91,"All eigenvalues are positive."],[321.91,326.87,"Or A is R transpose R, with independent columns, as in least squares."],[326.87,331.63,"Or, without any eigenvalues: every determinant in the upper left corner is positive."],[331.93,334.54,"Try the last test on this matrix."],[334.54,338.04,"The corner determinants are two, three and four."],[338.04,341.5,"All of them are positive, so the matrix is positive definite."],[341.8,344.6,"But do not judge by the diagonal alone."],[344.6,349.67,"This matrix has ones on its diagonal, and yet one of its eigenvalues is minus two."],[349.97,352.97,"Eigenvalues are also extreme values."],[352.97,357.13,"Let x run round the unit circle, and plot the value of the form."],[357.13,362.2,"It swings between two and four: exactly the smallest and the largest eigenvalue."],[362.2,365.18,"And it reaches them exactly at the eigenvectors."],[365.18,368.73,"This is Rayleigh's principle, and it holds in every dimension."],[369.03,370.83,"Here is one for you."],[370.83,377.79,"What is the smallest value of two x squared, plus four x y, plus five y squared, on the unit circle?"],[377.79,379.63,"Pause the video to try it."],[379.93,382.84,"Split the cross term into two and two."],[382.84,387.85,"The trace is seven and the determinant is six, so the eigenvalues are one and six."],[387.85,390.15,"The smallest value is one."],[390.15,394.57,"It is reached at the eigenvector two, minus one, scaled to length one."],[394.87,398.0,"That principle is at work in data analysis."],[398.0,401.45,"The covariance matrix of a data set is symmetric."],[401.45,404.57,"In which direction does the data vary most?"],[404.57,408.15,"Turn a line through the cloud, and measure the spread along it."],[408.15,411.96,"The best line is the eigenvector for the largest eigenvalue."],[411.96,414.27,"This is the first principal component."],[414.57,417.07,"It is at work in calculus too."],[417.07,421.45,"The second derivatives of a function form a symmetric matrix, the Hessian."],[421.45,427.5,"At a critical point, positive definite means a minimum, negative definite a maximum, and indefinite a saddle."],[427.8,429.37,"Let us sum up."],[429.37,434.24,"A real matrix is symmetric exactly when it equals Q D Q transpose."],[434.24,438.37,"Its eigenvalues are real, and its eigenvectors can be chosen orthonormal."],[438.67,445.37,"Along those principal axes, a quadratic form is just a sum of squares, and the signs of the eigenvalues tell you its shape."],[445.67,450.55,"And on the unit sphere, the form lies between the smallest and the largest eigenvalue."],[450.55,457.18,"In the next class, we apply this theorem to A transpose A, and get a decomposition that works for every matrix."],[457.18,458.95,"Thank you for watching."]]} };
})();
