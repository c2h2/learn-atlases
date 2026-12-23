/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/basis-dimension.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/basis-dimension: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js, data-at in svd.js: every
 * range of go() below is the place of its phrase in work/maths/linear-algebra/basis-dimension/phrases.txt.
 * Colours: the first vector of a basis is green, the second orange, the third blue, the vector itself purple; for a
 * matrix, pivots and the column space are green, free variables and the null space yellow (as in svd.js).
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const op = f => `opacity="${n2(f)}"`, BB = s => R`\mathbb{${s}}`, B1 = [1, 1], B2 = [1, -1];
const plain = s => s.replace(/stroke="#131722" stroke-width="6"/g, '');   // letters on a coloured ground, without their dark rim
/** The part o + s a + t b of a plane in space, s from r[0] to r[1] and t from r[2] to r[3], with a line at every `d`. */
function sheet3(S, o, a, b, r, { f = 1, d = 0.5, c = C.b, fill = '#1f3358', grid = '#34507f', a0 = 0.5 } = {}) {
  const at = (s, t) => S(add(add(o, a, s), b, t)); let z = area(PX, [at(r[0], r[2]), at(r[1], r[2]), at(r[1], r[3]), at(r[0], r[3])], fill, `fill-opacity="${a0}" stroke="${c}" stroke-opacity="0.65" stroke-width="1.6"`);
  for (let s = Math.ceil(r[0] / d + 1e-6) * d; s < r[1] - 1e-6; s += d) z += line(PX, ...at(s, r[2]), ...at(s, r[3]), grid, 1);
  for (let t = Math.ceil(r[2] / d + 1e-6) * d; t < r[3] - 1e-6; t += d) z += line(PX, ...at(r[0], t), ...at(r[1], t), grid, 1);
  return f >= 1 ? z : `<g ${op(f)}>${z}</g>`;
}
const vec3 = (S, a, b, c, w = 5, f = 1) => arrow(PX, ...S(a), ...S(b), c, w, f), seg3 = (S, a, b, c, w = 2, ex = '') => line(PX, ...S(a), ...S(b), c, w, ex);
const lab3 = (S, v, s, c, dx, dy, f = 1, size = 26) => { const q = S(v); return f > 0 ? mth(q[0] + dx, q[1] + dy, s, c, size, 'middle', op(f)) : ''; };
const zero = (q, f = 1, c = '#ffffff') => dot(PX, q[0], q[1], c, 7, `${op(f)} stroke="${C.bg}" stroke-width="2.5"`);
/** The lines of the grid of the basis (a, b). */
const lattice = (p, a, b, col, f = 1, w = 1.4, n = 9) => { if (f <= 0) return ''; let o = ''; for (let k = -n; k <= n; k++) o += line(p, ...add(scl(a, -n), b, k), ...add(scl(a, n), b, k), col, w) + line(p, ...add(scl(b, -n), a, k), ...add(scl(b, n), a, k), col, w); return `<g ${op(f)}>${o}</g>`; };

function drawTitle(root, step, u) {
  // the grid of a changing basis; the vector in the middle of it does not move
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), s = 0.5 - 0.5 * Math.cos(TAU * u), a = [1.6 * Math.cos(0.62 * s), 1.6 * Math.sin(0.62 * s)], q = Math.PI / 2 + 0.45 * s, b = [1.6 * Math.cos(q), 1.6 * Math.sin(q)], v = [5.6, 2.9]; let o = '';
  for (let k = -12; k <= 12; k++) o += line(p, ...add(scl(a, -12), b, k), ...add(scl(a, 12), b, k), '#232c42', 1.5) + line(p, ...add(scl(b, -12), a, k), ...add(scl(b, 12), a, k), '#232c42', 1.5);
  const D = a[0] * b[1] - a[1] * b[0], x = (v[0] * b[1] - v[1] * b[0]) / D, m = scl(a, x);
  put(root, '.fig', svg(1280, 720, o + line(p, 0, 0, ...m, C.g, 2.5, DASH + ' opacity="0.8"') + line(p, ...m, ...v, C.o, 2.5, DASH + ' opacity="0.8"') + arrow(p, 0, 0, ...v, C.acc, 6) + arrow(p, 0, 0, ...a, C.g, 7) + arrow(p, 0, 0, ...b, C.o, 7), null));
}

function drawBasis(root, step, u) {
  // one vector fills a line, two fill the plane, a third one adds nothing
  const P = () => plane(360, 270, [-2.8, 2.8], [-2.1, 2.1]), a = [1.3, 0.4], b = [-0.35, 1.2], f = (k, x) => step > k ? 1 : step < k ? 0 : go(u, x, x + 0.05), p = P();
  let o1 = grid(p, 1, C.grid), o2 = `<rect width="360" height="270" fill="${C.bg}"/>`, o3 = o2; const swing = step < 1 ? 0 : 1.75 * Math.sin(TAU * 1.25 * seg(u, 0.18, 0.46));
  o1 += line(p, ...scl(a, -4), ...scl(a, 4), C.b, 5) + arrow(p, 0, 0, ...a, C.g, 6) + dot(p, ...scl(a, swing), '#ffffff', 8) + zero([p.X(0), p.Y(0)]);
  const g = step > 0 ? 1 : go(u, 0.72, 0.86); o2 += lattice(p, a, b, '#2f5080', g, 1.6) + arrow(p, 0, 0, ...a, C.g, 6) + arrow(p, 0, 0, ...b, C.o, 6) + mth(p.X(a[0]) + 24, p.Y(a[1]) + 10, '*v*_{1}', C.g, 25) + mth(p.X(b[0]) - 24, p.Y(b[1]) - 2, '*v*_{2}', C.o, 25) + zero([p.X(0), p.Y(0)]);
  const c = add(a, b), t = f(1, 0.56); o3 += lattice(p, a, b, '#2f5080', 1, 1.6) + line(p, ...a, ...c, C.o, 2.5, DASH + op(t)) + line(p, ...b, ...c, C.g, 2.5, DASH + op(t)) + arrow(p, 0, 0, ...a, C.g, 6) + arrow(p, 0, 0, ...b, C.o, 6) + arrow(p, 0, 0, ...c, C.acc, 6) + mth(p.X(a[0]) + 24, p.Y(a[1]) + 10, '*v*_{1}', C.g, 25) + mth(p.X(b[0]) - 24, p.Y(b[1]) - 2, '*v*_{2}', C.o, 25) + mth(p.X(c[0]) + 24, p.Y(c[1]) - 2, '*v*_{3}', C.acc, 25) + zero([p.X(0), p.Y(0)]);
  figs(root, svg(360, 270, o1), svg(360, 270, o2), svg(360, 270, o3));
  root.querySelectorAll('.pan').forEach((n, i) => { n.style.opacity = i === 1 ? 1 : n2(f(1, i ? 0.45 : 0.14)); }); root.querySelector('.two-ok').style.opacity = n2(f(1, 0.8));
}

const LIST = [[1, 0, 1], [2, 0, 2], [0, 1, 1], [1, 1, 2], [0, 0, 1]], OUT = { 1: '= 2*v*_{1}', 3: '= *v*_{1} + *v*_{3}' };
function drawShrink(root, step, u) {
  // each vector is tested against the ones before it; two of the five leave the list, and the others close up
  const t = [0.32, 0.41, 0.5, 0.58, 0.66], cl = go(u, 0.79, 0.9); let o = '', keep = 0;
  LIST.forEach((v, i) => {
    const gone = OUT[i] ? go(u, t[i] + 0.03, t[i] + 0.09) : 0, x0 = 120 + i * 200, x1 = 320 + keep * 200, x = OUT[i] ? x0 : lerp(x0, x1, cl), y = 60 + 95 * gone + (OUT[i] ? 0 : 45 * cl), test = during(u, t[i] - 0.02, t[i] + 0.06), c = OUT[i] ? C.r : C.g, on = go(u, t[i], t[i] + 0.04); if (!OUT[i]) keep++;
    const f = OUT[i] ? (1 - 0.45 * gone) * (1 - go(u, 0.74, 0.79)) : 1; if (f <= 0) return;
    o += `<g ${op(f)}><rect x="${n2(x)}" y="${n2(y)}" width="128" height="176" rx="14" fill="${on > 0.5 ? (OUT[i] ? '#2a1a22' : '#14291f') : '#1a2030'}" stroke="${on > 0.5 ? c : C.ink3}" stroke-width="${n2(2 + 2.5 * test)}"/>`;
    o += plain(parens(x + 48, y + 18, 32, 140, C.ink2, 2.4) + v.map((z, k) => mth(x + 64, y + 50 + k * 46, String(z), C.ink, 27)).join('')) + mth(x + 64, y - 16, `*v*_{${i + 1}}`, on > 0.5 ? c : C.ink2, 27) + '</g>';
    if (OUT[i]) o += mth(x + 64, 372, OUT[i], C.r, 25, 'middle', op(gone * (1 - go(u, 0.74, 0.79))));
  });
  put(root, '.fig', svg(1168, 390, o));
}

const V = [3, 1], WV = [0, -2];
function drawCoords(root, step, u) {
  // v = 3 e1 + e2 on the square grid, 2 b1 + b2 on the other; then w = -b1 + b2 is added in coordinates
  const p = plane(540, 500, [-1.6, 4.8], [-2.96, 2.96]), at = (x, y) => step < 1 ? 0 : step > 1 ? 1 : go(u, x, y), off = 1 - at(0.02, 0.09), a = step < 1 ? [1, 0] : B1, b = step < 1 ? [0, 1] : B2; let o = `<rect width="540" height="500" fill="${C.bg}"/>`;
  o += lattice(p, [1, 0], [0, 1], '#2b3653', 1 - 0.6 * at(0.02, 0.09) - 0.4 * at(0.38, 0.44)) + lattice(p, B1, B2, '#33507c', at(0.4, 0.5));
  const c1 = step < 1 ? 3 * go(u, 0.82, 0.9) : step > 1 ? 2 : 2 * go(u, 0.67, 0.74), c2 = step < 1 ? go(u, 0.91, 0.97) : step > 1 ? 1 : go(u, 0.75, 0.82), old = step === 1 ? off : 0;
  const way = (a, b, x, y, f) => (x > 0.02 ? arrow(p, 0, 0, ...scl(a, x), C.g, 9, 0.5 * f) : '') + (y > 0.02 ? arrow(p, ...scl(a, x), ...add(scl(a, x), b, y), C.o, 9, 0.5 * f) : '');
  if (old > 0) o += way([1, 0], [0, 1], 3, 1, old) + arrow(p, 0, 0, 1, 0, C.g, 5.5, old) + arrow(p, 0, 0, 0, 1, C.o, 5.5, old) + mth(p.X(0.5), p.Y(0) + 30, '*e*_{1}', C.g, 25, 'middle', op(old)) + mth(p.X(0) - 22, p.Y(0.5) + 6, '*e*_{2}', C.o, 25, 'middle', op(old)); const f1 = step > 1 ? 1 - go(u, 0.03, 0.08) : 1; o += way(a, b, c1, c2, f1);
  const e = step < 1 ? 'e' : 'b', f3 = step < 1 ? 1 : at(0.17, 0.22), f4 = step < 1 ? 1 : at(0.27, 0.32); o += arrow(p, 0, 0, ...a, C.g, 5.5, f3) + arrow(p, 0, 0, ...b, C.o, 5.5, f4) + mth(p.X(a[0] * 0.5) + (step < 1 ? 0 : -20), p.Y(a[1] * 0.5) + (step < 1 ? 30 : -8), `*${e}*_{1}`, C.g, 25, 'middle', op(f3)) + mth(p.X(b[0] * 0.5) - 22, p.Y(b[1] * 0.5) + (step < 1 ? 6 : 24), `*${e}*_{2}`, C.o, 25, 'middle', op(f4));
  o += arrow(p, 0, 0, ...V, C.acc, 6) + mth(p.X(3) + 18, p.Y(1) - 12, '*v*', C.acc, 28);
  if (step > 1) { const h = go(u, 0.24, 0.29), k = go(u, 0.31, 0.41), z = scl(V, k); o += arrow(p, ...z, ...add(z, WV), '#ffffff', 5, h) + mth(p.X(z[0]) + 26, p.Y(z[1] - 1.2) + 8, '*w*', '#ffffff', 27, 'middle', op(h)) + arrow(p, 0, 0, 3, -1, C.b, 6, go(u, 0.41, 0.46)) + mth(p.X(3) - 6, p.Y(-1) + 36, '*v* + *w*', C.b, 27, 'middle', op(go(u, 0.41, 0.46))); }
  o += zero([p.X(0), p.Y(0)]); put(root, '.fig', svg(540, 500, o));
}

function drawPoly(root, step, u) {
  // 3 + 2x + x^2, built from 1, x, x^2 and then from 1, 1 + x, (1 + x)^2: the same curve
  const p = plane(560, 490, [-4.2, 2.6], [-1.9, 8.6]), q = x => 3 + 2 * x + x * x, a = step < 1 ? go(u, 0.76, 0.8) : go(u, 0.33, 0.38), b = step < 1 ? go(u, 0.84, 0.9) : go(u, 0.42, 0.47), c = step < 1 ? go(u, 0.92, 0.98) : go(u, 0.57, 0.69); let o = grid(p), F, G, H;
  if (step < 1) { F = x => 3 * 1; G = x => 3 + 2 * x * b; H = x => 3 + 2 * x + c * x * x; } else { F = x => 2; G = x => 2; H = x => 2 + c * (1 + x) ** 2; }
  o += curve(p, q, -4.2, 2.6, C.acc, 3, 90, step < 1 ? op(go(u, 0.18, 0.24) * 0.45) + ' ' + DASH : op(0.45) + ' ' + DASH);
  o += line(p, -5, F(0), 3, F(0), C.g, 4.5, op(a * (step < 1 && b > 0 ? 0.55 : 1)));
  if (step < 1 && b > 0) { o += curve(p, G, -4.2, 2.6, C.o, 4.5, 2, op(c > 0 ? 0.55 : 1)); if (c <= 0) for (let x = -4; x <= 2; x++) o += line(p, x, 3, x, G(x), C.o, 2.5, DASH); }
  if (c > 0) { o += curve(p, H, -4.2, 2.6, C.b, 5, 90, op(1 - go(c, 0.92, 1))) + curve(p, H, -4.2, 2.6, C.acc, 5.5, 90, op(go(c, 0.92, 1))); if (c < 1) for (let x = -4; x <= 2; x++) o += line(p, x, step < 1 ? 3 + 2 * x : 2, x, H(x), C.b, 2.5, DASH); }
  o += mth(p.X(-2.42), p.Y(5.3), '/p/', C.acc, 28, 'middle', op(step < 1 ? go(u, 0.18, 0.24) : 1));
  [[-3, 0], [-2, 0], [-1, 0], [1, 0], [2, 0]].forEach(([x]) => { o += text(p.X(x) - 7, p.Y(0) + 23, minus(x), C.ink3, 18, 'end'); }); [2, 4, 6].forEach(y => { o += text(p.X(0) + 10, p.Y(y) - 6, y, C.ink3, 18, 'start'); });
  put(root, '.fig', svg(560, 490, o)); ['.t0', '.t1'].forEach((q, k) => root.querySelectorAll(q).forEach((n, i) => { n.style.opacity = k < step ? 1 : k > step ? 0 : n2([a, b, c][i]); }));
}

function drawExchange(root, step, u) {
  // three independent vectors enter a list of four that spans V, and each of them pushes one w out
  const X = i => 330 + i * 150, yl = 210, yt = 62, U = ['*u*_{1}', '*u*_{2}', '*u*_{3}'], W = ['*w*_{1}', '*w*_{2}', '*w*_{3}', '*w*_{4}'], tin = [[0, 0.45, 0.55], [1, 0.04, 0.12], [1, 0.43, 0.5]], tout = [[0, 0.88, 0.97, 1], [1, 0.16, 0.24, 3], [1, 0.53, 0.61, 0]]; let o = '';
  const T = ([k, a, b]) => step > k ? 1 : step < k ? 0 : go(u, a, b), inn = tin.map(T), out = tout.map(T), fin = step > 1 ? go(u, 0.05, 0.09) : 0, old = step > 1 ? 1 - go(u, 0.01, 0.05) : 1, sh = step < 1 ? [go(u, 0.22, 0.27), go(u, 0.33, 0.38)] : [1, 1];
  const card = (x, y, s, c, f, d = '#1a2030') => f <= 0 ? '' : `<g ${op(f)}><rect x="${n2(x - 48)}" y="${n2(y - 36)}" width="96" height="72" rx="14" fill="${d}" stroke="${c}" stroke-width="3"/>${plain(mth(x, y + 9, s, c, 31))}</g>`;
  if (old > 0) {
    let z = ''; const wPos = W.map((_, j) => { const before = tout.findIndex(q => q[3] === j), l = inn.reduce((a, b) => a + b, 0), left = W.slice(0, j).reduce((a, _, i) => { const k = tout.findIndex(q => q[3] === i); return a + (k < 0 ? 1 : 1 - out[k]); }, 0); return before >= 0 && out[before] > 0 ? [X([2, 4, 3][before]), out[before]] : [X(l + left), 0]; });
    const n = 4 + inn.reduce((a, b) => a + b, 0) - out.reduce((a, b) => a + b, 0); z += `<rect x="${X(0) - 74}" y="${yl - 58}" width="${n2(n * 150 - 2)}" height="116" rx="20" fill="#1f3358" fill-opacity="0.45" stroke="${C.b}" stroke-width="2.5" ${op(sh[1])}/>` + text(X(0) - 100, yl + 7, 'spans V', C.b, 24, 'end', op(sh[1])) + text(X(0) - 100, yt + 7, 'independent', C.g, 24, 'end', op(sh[0] * (1 - inn[2]))) + text(1026, yl + 7, 'dependent', C.r, 24, 'start', op(tin.reduce((a, [k, , b], i) => Math.max(a, step === k ? during(u, b + 0.02, tout[i][1] + 0.02) : 0), 0)));
    W.forEach((s, j) => { const [x, q] = wPos[j]; z += card(x, yl + 120 * q, s, q > 0 ? C.ink3 : C.o, sh[1] * (1 - 0.55 * q)); });
    U.forEach((s, j) => { const q = inn[j], x = lerp(X(j), X(j), q); z += card(x, lerp(yt, yl, q), s, C.g, sh[0], '#14291f'); });
    o += `<g ${op(old)}>${z}</g>`;
  }
  if (fin > 0) { let z = text(X(0) - 100, 97, 'one basis', C.g, 24, 'end') + text(X(0) - 100, 257, 'another basis', C.o, 24, 'end'); for (let j = 0; j < 3; j++) z += line(PX, X(j) + 75, 130, X(j) + 75, 210, C.ink3, 3, DASH + op(go(u, 0.42 + 0.06 * j, 0.47 + 0.06 * j))) + card(X(j) + 75, 90, `*v*_{${j + 1}}`, C.g, 1, '#14291f') + card(X(j) + 75, 250, `*w*_{${j + 1}}`, C.o, 1); o += `<g transform="translate(130 22)" ${op(fin)}>${z}</g>`; }
  put(root, '.fig', svg(1168, 380, o)); root.querySelector('.fig').style.transform = `translateY(${n2(step > 1 ? 0 : step < 1 ? 70 : 70 * (1 - go(u, 0.64, 0.78)))}px)`;
}

function drawDims(root, step, u) {
  // one tile for each vector of a basis; below, a finite list of powers of x and the next power outside it
  const at = (a, b = a + 0.04) => step > 0 ? 1 : go(u, a, b), tile = (x, y, w, h, s, c, f, z = 25) => `<rect x="${n2(x + 3)}" y="${n2(y + 3)}" width="${w - 6}" height="${h - 6}" rx="9" fill="${c}" fill-opacity="${n2(0.06 + 0.22 * f)}" stroke="${c}" stroke-opacity="${n2(0.3 + 0.7 * f)}" stroke-width="2"/>` + plain(mth(x + w / 2, y + h / 2 + z * 0.34, s, C.ink, z, 'middle', op(0.35 + 0.65 * f)));
  let a = '', b = '', c = ''; ['/x/_{1}', '/x/_{2}', '⋮', '/x/_{/n/}'].forEach((s, i) => { a += tile(110, 14 + i * 50, 140, 50, s, C.g, at(0.23 + 0.03 * i)); });
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) b += tile(48 + j * 88, 40 + i * 76, 88, 76, `/a/_{${i + 1}${j + 1}}`, C.o, at(0.44 + 0.025 * (i * 3 + j)));
  ['1', '/x/', '/x/^{2}', '/x/^{3}'].forEach((s, i) => { c += tile(20 + i * 80, 76, 80, 76, s, C.acc, at(0.72 + 0.045 * i), 28); });
  figs(root, svg(360, 228, a), svg(360, 228, b), svg(360, 228, c));
  if (step < 1) return put(root, '.inf', svg(1168, 150, '')); let d = ''; const w = 96, x0 = 60, L = ['1', '/x/', '/x/^{2}', '/x/^{3}', '…', '/x/^{/d/−1}', '/x/^{/d/}'], g = go(u, 0.39, 0.46);
  L.forEach((s, i) => { const f = go(u, 0.21 + 0.025 * i, 0.24 + 0.025 * i); if (f > 0) d += `<g ${op(f)}>` + tile(x0 + i * w, 44, w, 72, s, C.acc, 1, 28) + '</g>'; });
  d += `<rect x="${x0 - 10}" y="32" width="${7 * w + 20}" height="96" rx="18" fill="none" stroke="${C.b}" stroke-width="2.5" ${op(g)}/>` + text(x0 + 3.5 * w, 18, 'a finite list, highest degree d', C.b, 21, 'middle', op(g)); const h = go(u, 0.61, 0.67), hx = lerp(x0 + 6.4 * w, x0 + 8 * w, h); if (h > 0) d += `<g ${op(h)}>` + tile(hx, 44, w + 20, 72, '/x/^{/d/+1}', C.r, 1, 28) + '</g>' + text(x0 + 9.4 * w, 88, 'not in the span', C.r, 21, 'start', op(go(u, 0.74, 0.78)));
  put(root, '.inf', svg(1168, 150, `<g transform="translate(0 10)">${d}</g>`));
}

function drawFacts(root, step, u) {
  // the number k of vectors on an axis: up to n they can be independent, from n on they can span; both only at n
  const X = k => 330 + k * 118, n = 3, f = a => go(u, a, a + 0.05), y1 = 96, y2 = 178, cy = 272; let o = '';
  const bar = (k0, k1, y, c, s, g, no) => { for (let k = 0; k <= 6; k++) { const yes = k >= k0 && k <= k1; o += `<rect x="${X(k) - 53}" y="${y - 32}" width="106" height="64" rx="10" fill="${yes ? c : '#1a2030'}" fill-opacity="${yes ? n2(0.04 + 0.28 * g) : 1}" stroke="${yes ? c : '#2f3647'}" stroke-opacity="${yes ? n2(0.35 + 0.65 * g) : 1}" stroke-width="2" ${op(yes ? 1 : 0.35 + 0.65 * g)}/>` + (yes ? '' : text(X(k), y + 7, no, C.r, 21, 'middle', op(g))); } o += text(X(0) - 72, y + 7, s, c, 23, 'end'); };
  bar(0, n, y1, C.g, 'can be independent', f(0.29), 'never'); bar(n, 6, y2, C.b, 'can span the space', f(0.42), 'never');
  o += text(X(0) - 72, cy, 'number of vectors', C.ink2, 23, 'end'); for (let k = 0; k <= 6; k++) o += mth(X(k), cy + 3, k === n ? '/n/' : k < n ? (k === n - 1 ? '/n/ − 1' : '…') : k === n + 1 ? '/n/ + 1' : '…', k === n ? C.y : C.ink2, k === n ? 32 : 25);
  const g = f(0.56); o += `<rect x="${X(n) - 60}" y="${y1 - 44}" width="120" height="${cy - y1 + 72}" rx="18" fill="none" stroke="${C.y}" stroke-width="4" ${op(g)}/>` + text(X(n), 34, 'a basis, if one test is passed', C.y, 24, 'middle', op(f(0.66)));
  put(root, '.fig', svg(1168, 316, o));
}

function drawSubspaces(root, step, u) {
  // the subspaces of R^3 by dimension: the point zero, a line, a plane, everything
  const S = space(135, 150, 78, lerp(-38, -10, u) * RAD, 22 * RAD), O = [0, 0, 0], ax = () => [[1.35, 0, 0], [0, 1.35, 0], [0, 0, 1.35]].map(e => seg3(S, scl(e, -1), e, '#465069', 1.6)).join(''), d = unit([1, 0.4, 0.75]), out = [], f = a => go(u, a, a + 0.05);
  out.push(ax() + dot(PX, ...S(O), C.b, 11, op(f(0.26)))); out.push(ax() + seg3(S, scl(d, -1.75), scl(d, 1.75), C.b, 5, op(f(0.45))) + zero(S(O))); out.push(ax() + sheet3(S, O, unit([1, 0.3, 0.35]), unit([-0.3, 1, 0.2]), [-1.25, 1.25, -1.25, 1.25], { f: f(0.65) }) + zero(S(O)));
  let c = ''; const Q = [-1, 1]; Q.forEach(x => Q.forEach(y => { c += seg3(S, [x, y, -1], [x, y, 1], C.b, 2.5) + seg3(S, [x, -1, y], [x, 1, y], C.b, 2.5) + seg3(S, [-1, x, y], [1, x, y], C.b, 2.5); })); for (let i = 0; i < 27; i++) c += dot(PX, ...S([i % 3 - 1, Math.floor(i / 3) % 3 - 1, Math.floor(i / 9) - 1].map(z => z * 0.66)), C.b, 3.5, 'opacity="0.8"'); out.push(ax() + `<g ${op(f(0.84))}>${c}</g>` + zero(S(O)));
  figs(root, ...out.map(o => svg(270, 290, o)));
}

function drawPlanes(root, step, u) {
  // a second plane opens like a book along the common line
  const S = space(250, 262, 108, lerp(-46, -30, u) * RAD, 24 * RAD), O = [0, 0, 0], d = unit([1, 0.45, 0]), e = [-d[1], d[0], 0], t = 58 * RAD * go(u, 0.05, 0.2) + 24 * RAD * Math.sin(TAU * go(u, 0.5, 0.72)), n = add(scl(e, Math.cos(t)), [0, 0, Math.sin(t)]), f = go(u, 0.03, 0.08), l = go(u, 0.38, 0.44), orange = { c: C.o, fill: '#4a2c1c', grid: '#7a4a30', f, a0: 0.55 }; let o = '';
  o += sheet3(S, O, d, n, [-1.75, 1.75, -1.4, 0], orange) + sheet3(S, O, d, e, [-1.75, 1.75, -1.4, 1.4], { f: go(u, 0, 0.05) }) + sheet3(S, O, d, n, [-1.75, 1.75, 0, 1.4], orange);
  o += seg3(S, scl(d, -1.95), scl(d, 1.95), C.g, 6, op(l)) + zero(S(O)) + lab3(S, add(scl(d, 1.75), e, 1.4), '/U/', C.b, 24, 2, 1, 30) + lab3(S, add(scl(d, -1.45), n, 1.18), '/W/', C.o, 0, 0, go(u, 0.1, 0.15), 30) + lab3(S, scl(d, 1.95), '/U/ ∩ /W/', C.g, 54, 9, l, 26);
  put(root, '.fig', svg(560, 500, o));
}

/** A matrix with room under each row. An operation {from, to, k, a, b} takes a copy of row `from`, k times as large, under row
 *  `to` while u goes from a to b, and the two are added. `mark(i, j)` is the strength of the frame of an entry. */
function reduce(X, Y, rows, ops, u, { w = 66, pitch = 76, size = 29, ink = () => C.ink, mark = () => 0 } = {}) {
  let M0 = rows, o = '', live = null; const cell = (i, j, s, c, f, z = size, dy = 0) => plain(mth(X + j * w + w / 2, Y + i * pitch + 32 + dy, minus(s), c, z, 'middle', op(f)));
  const add1 = (Q, q) => Q.map((r, i) => i === q.to ? r.map((v, j) => v + q.k * Q[q.from][j]) : r);
  ops.forEach(q => { if (u >= q.b) M0 = add1(M0, q); else if (u > q.a) live = q; });
  M0.forEach((r, i) => r.forEach((v, j) => { const m1 = mark(i, j); if (m1 > 0) o += `<rect x="${n2(X + j * w + 8)}" y="${n2(Y + i * pitch - 2)}" width="${w - 16}" height="46" rx="9" fill="#1d5a45" stroke="${C.g}" stroke-width="2" ${op(m1)}/>`; }));
  const s = live ? seg(u, live.a, live.b) : 0, N = live ? add1(M0, live) : M0, fold = go(s, 0.72, 0.9);
  M0.forEach((r, i) => r.forEach((v, j) => { o += live && i === live.to ? cell(i, j, v, ink(i, j), 1 - fold) + cell(i, j, N[i][j], ink(i, j), fold) : cell(i, j, v, ink(i, j), 1); }));
  if (live) { const t = go(s, 0.08, 0.5), y = lerp(live.from, live.to, t), f = go(s, 0, 0.08) * (1 - fold), n = t > 0.02 ? live.k : 1; M0[live.from].forEach((v, j) => { o += cell(y, j, n * v, C.acc, f, 23, 30 * go(s, 0, 0.2) - 28 * fold); }); }
  return o;
}
const A34 = [[1, 2, 0, 1], [2, 4, 1, 3], [3, 6, 1, 4]], R34 = [[1, 2, 0, 1], [0, 0, 1, 1], [0, 0, 0, 0]];
const frame = (x, y, w, h, c, f, dash = '') => f <= 0 ? '' : `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="12" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="3" ${dash} ${op(f)}/>`;
function drawRank(root, step, u) {
  // left A, right the elimination; pivot columns are green, free columns yellow, and at the end every column is counted
  const at = (k, a, b = a + 0.05) => step > k ? 1 : step < k ? 0 : go(u, a, b), ops = [{ from: 0, to: 1, k: -2, a: 0.4, b: 0.51 }, { from: 0, to: 2, k: -3, a: 0.51, b: 0.62 }, { from: 1, to: 2, k: -1, a: 0.66, b: 0.78 }], w = 74, xa = 90, xr = 660, y = 54, pv = [at(0, 0.83), 0, at(0, 0.9), 0], pc = at(1, 0.2), fr = at(2, 0.05), H = 190; let o = '';
  o += mth(44, y + 102, '/A/', C.ink, 34) + mth(xr + 4 * w + 48, y + 102, '/R/', C.ink, 34, 'middle', op(at(0, 0.79)));
  [0, 2].forEach(j => { o += frame(xa + j * w + 5, y - 10, w - 10, H + 12, C.g, pc) + frame(xr + j * w + 5, y - 10, w - 10, H + 12, C.g, 0.55 * at(1, 0.08)); }); [1, 3].forEach(j => { o += frame(xr + j * w + 5, y - 10, w - 10, H + 12, C.y, fr, DASH) + mth(xr + (j + 0.5) * w, 27, `/x/_{${j + 1}}`, C.y, 25, 'middle', op(at(2, 0.08))); });
  o += reduce(xa, y, A34, [], 0, { w, pitch: 63 }) + parens(xa, y - 6, 4 * w, 186) + arrow(PX, xa + 4 * w + 60, y + 86, xr - 60, y + 86, C.ink3, 4, at(0, 0.32));
  const sh = at(0, 0.33); if (sh > 0) o += `<g ${op(sh)}>` + reduce(xr, y, step < 1 ? A34 : R34, step < 1 ? ops : [], step < 1 ? u : 0, { w, pitch: 63, mark: (i, j) => (i === 0 && j === 0) || (i === 1 && j === 2) ? pv[j] : 0 }) + parens(xr, y - 6, 4 * w, 186) + '</g>';
  if (step > 2) [0, 1, 2, 3].forEach(j => { const p = j % 2 === 0, k = go(u, p ? 0.22 + 0.05 * j : 0.4 + 0.05 * j, p ? 0.28 + 0.05 * j : 0.46 + 0.05 * j); o += text(xr + (j + 0.5) * w, y + 217, p ? 'rank' : 'nullity', p ? C.g : C.y, 21, 'middle', `font-weight="700" ${op(k)}`); });
  put(root, '.fig', svg(1168, 284, o)); root.querySelector('.fig').style.transform = `translateY(${n2(step > 1 ? 0 : 120 * (1 - at(1, 0.03, 0.17)))}px)`;
}

function drawCollapse(root, step, u) {
  // step 0: the grid of the plane falls onto Col(A), and the yellow line onto zero. step 1: R2 - 2 R1 moves the column space
  const p = plane(500, 500, [-5, 5], [-5, 5]), A = [[1, 2], [2, 4]], s = step < 1 ? go(u, 0.19, 0.33) - go(u, 0.56, 0.63) + go(u, 0.7, 0.79) : 1, N = mix(I2, A, s), k = step < 1 ? 0 : go(u, 0.33, 0.48), Z = [[1, 0], [-2 * k, 1]]; let o = grid(p);
  const L = 1 - (step < 1 ? 0 : go(u, 0.02, 0.08)); if (s < 1) for (let i = -5; i <= 5; i++) o += line(p, ...mul(N, [i, -5]), ...mul(N, [i, 5]), '#3a4a73', 1.5) + line(p, ...mul(N, [-5, i]), ...mul(N, [5, i]), '#3a4a73', 1.5);
  const col = step < 1 ? go(u, 0.29, 0.34) : 1, nu = step < 1 ? go(u, 0.57, 0.61) : 1 - go(u, 0.02, 0.08), d = mul(Z, [1, 2]); if (step > 0) o += line(p, -5, -10, 5, 10, C.g, 5, op(1 - 0.65 * go(u, 0.33, 0.39)));
  if (col > 0) o += line(p, ...scl(d, -6), ...scl(d, 6), step > 0 && k > 0 ? C.r : C.g, 6, op(step > 0 && k === 0 ? 0 : col));
  if (L > 0) for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { if (i + 2 * j !== 0) o += dot(p, ...mul(N, [i, j]), C.b, 5, op(0.85 * L)); }
  if (nu > 0) { o += line(p, -8, 4, 8, -4, C.y, 3.5, DASH + op(0.85 * nu)); if (step < 1 && s < 1) o += line(p, ...mul(N, [-8, 4]), ...mul(N, [8, -4]), C.y, 5.5, op(nu)); [[-4, 2], [-2, 1], [2, -1], [4, -2]].forEach(q => { o += dot(p, ...mul(N, q), C.y, 8, op(nu)); }); }
  const a = mul(Z, [1, 2]); const f1 = go(u, 0, 0.05); if (step > 0) o += arrow(p, 0, 0, 1, 2, C.g, 6, f1 - 0.4 * k) + (k > 0 ? arrow(p, 0, 0, ...a, C.r, 6) : '') + mth(p.X(1) - 16, p.Y(2) + 2, '(1, 2)', C.g, 25, 'end', op(f1)) + (k > 0.98 ? mth(p.X(1) + 6, p.Y(0) + 38, '(1, 0)', C.r, 25, 'middle') + mth(p.X(4) - 6, p.Y(0) - 18, 'Col /R/', C.r, 26) : '');
  if (col > 0) o += mth(p.X(2.1) - 16, p.Y(4.2) + 4, 'Col /A/', C.g, 26, 'end', op(col)); o += mth(p.X(-3.5), p.Y(1.75) + 38, 'Nul /A/', C.y, 26, 'middle', op(nu));
  o += dot(p, 0, 0, step < 1 && s > 0.98 && nu > 0 ? C.y : '#ffffff', 9); put(root, '.fig', svg(500, 500, o));
}

function drawFour(root, step, u) {
  // left R with its two pivots, each in a row and a column of its own; right one block for each dimension
  const at = (k, a, b = a + 0.05) => step > k ? 1 : step < k ? 0 : go(u, a, b), w = 74, x = 70, y = 66; let o = mth(x + 2 * w, 34, '/R/', C.ink, 32);
  const rows = at(0, 0.25), cols = at(0, 0.58), old = step > 1 ? 1 - go(u, 0.02, 0.08) : 1; [0, 1].forEach(i => { o += frame(x + 2, y + i * 70 - 8, 4 * w - 4, 58, C.g, rows); }); [0, 2].forEach(j => { o += frame(x + j * w + 6, y - 14, w - 12, 216, C.b, cols * 0.8, DASH); });
  o += reduce(x, y, R34, [], 0, { w, pitch: 70, mark: (i, j) => (i === 0 && j === 0) || (i === 1 && j === 2) ? 1 : 0 }) + parens(x, y - 6, 4 * w, 204); o = `<g ${op(old)}>${o}</g>`;
  if (step > 1) { let q = mth(x + 2 * w, 34, '/R/ = /I/', C.ink, 32); q += reduce(x + w / 2, y, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [], 0, { w, pitch: 70, mark: (i, j) => i === j ? 1 : 0 }) + parens(x + w / 2, y - 6, 3 * w, 204); o += `<g ${op(go(u, 0.08, 0.14))}>${q}</g>`; }
  let e = ''; const bl = (bx, by, c, f) => f <= 0 ? '' : `<rect x="${n2(bx)}" y="${n2(by)}" width="86" height="56" rx="10" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="2.5" ${op(f)}/>`, t = (tx, ty, s, c, f, a = 'middle', z = 22) => text(tx, ty, s, c, z, a, `font-weight="600" ${op(f)}`);
  const b1 = 176, b2 = 420, y0 = 62, sq = step > 1 ? go(u, 0.02, 0.1) : 0, g0 = at(0, 0.32), n0 = at(1, 0.03), l0 = at(1, 0.12);
  e += mth(b1 + 43, 36, step > 1 ? '/n/ = 3' : '/n/ = 4', C.ink2, 25, 'middle', op(at(1, 0.32))) + mth(b2 + 43, 36, '/m/ = 3', C.ink2, 25, 'middle', op(at(1, 0.32)));
  [0, 1].forEach(i => { e += bl(b1, y0 + i * 64, C.g, i ? at(0, 0.38) : g0) + bl(b2, y0 + i * 64, C.g, at(0, 0.66 + 0.05 * i)); }); [2, 3].forEach(i => { e += bl(b1, y0 + i * 64 + 8 * (1 - sq), C.y, n0 * (1 - sq)); }); e += bl(b2, y0 + 2 * 64 + 8 * (1 - sq), C.r, l0 * (1 - sq)); if (sq > 0) e += bl(b1, y0 + 128, C.g, sq) + bl(b2, y0 + 128, C.g, sq);
  const my = y0 + 60 + 32 * sq; e += t(b1 - 20, my, 'row space', C.g, g0, 'end') + t(b2 + 106, my, 'column space', C.g, at(0, 0.66), 'start') + t(b1 - 20, y0 + 196, 'null space', C.y, n0 * (1 - sq), 'end') + t(b2 + 106, y0 + 170, 'null space', C.r, l0 * (1 - sq), 'start') + t(b2 + 106, y0 + 198, 'of Aᵀ', C.r, l0 * (1 - sq), 'start');
  figs(root, svg(440, 340, o), svg(692, 340, e)); root.querySelector('.th1').style.opacity = n2(step > 1 ? 1 - go(u, 0.02, 0.08) : 1);
}

function drawQuestion(root, step, u) {
  // the entries on and above the diagonal are free; the others are their mirror images
  const w = 104, x = 74, y = 54, L = [['/a/', '/b/', '/c/'], ['/b/', '/d/', '/e/'], ['/c/', '/e/', '/f/']], num = [[1, 4, 5], [0, 2, 6], [0, 0, 3]], at = a => step < 1 ? 0 : go(u, a, a + 0.05); let o = '';
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const low = i > j, f = low ? 0 : i === j ? at(0.43 + 0.025 * i) : at(0.5 + 0.03 * (i + j - 1)), c = i === j ? C.g : C.o; o += `<rect x="${x + j * w + 4}" y="${y + i * w + 4}" width="${w - 8}" height="${w - 8}" rx="12" fill="${low || !f ? '#1a2030' : c}" fill-opacity="${low || !f ? 1 : n2(0.28 * f)}" stroke="${low || !f ? '#3a4258' : c}" stroke-width="2.5"/>` + plain(mth(x + (j + 0.5) * w, y + (i + 0.5) * w + 11, L[i][j], low ? C.ink3 : C.ink, 34)) + (num[i][j] ? text(x + (j + 1) * w - 18, y + i * w + 30, num[i][j], c, 20, 'middle', `font-weight="700" ${op(f)}`) : ''); }
  if (step > 0) { const s = seg(u, 0.06, 0.36); [[0, 1], [0, 2], [1, 2]].forEach(([i, j], k) => { const q = go(s, 0.12 * k, 0.5 + 0.12 * k), a = [x + (j + 0.5) * w, y + (i + 0.5) * w], b = [x + (i + 0.5) * w, y + (j + 0.5) * w], f = go(q, 0, 0.1) * (1 - go(q, 0.9, 1)); if (f > 0) o += plain(mth(lerp(a[0], b[0], q), lerp(a[1], b[1], q) + 11, L[i][j], C.o, 36, 'middle', op(f))); }); o += line(PX, x - 14, y - 14, x + 3 * w + 14, y + 3 * w + 14, C.ink3, 2, DASH + op(0.7 * go(u, 0.03, 0.07) * (1 - go(u, 0.36, 0.42)))); }
  put(root, '.fig', svg(460, 420, o + parens(x, y, 3 * w, 3 * w)));
}

const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`;
const col3 = (...x) => pm(...x);
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(4, 'Bases and dimension', 'How many vectors does a space need?'),
    steps: [
      { anim: true, say: 'Welcome to this class on bases and dimension. A plane through zero can be spanned by two vectors, by three, or by ten, but never by one. So the number two belongs to the plane itself. Why is that true, and what does it tell us about matrices?' },
    ],
  },
  {
    id: 'basis', chapter: 'What is a basis?', draw: drawBasis,
    html: head(1, 'What is a basis?') + `<div class="stack tight" style="gap:26px">
        ${card('Definition · a basis of V is a list of vectors in V that', `<div style="display:flex;justify-content:center;gap:90px;margin-top:6px"><p data-at="0:0.42">is <b>linearly independent</b></p><p data-at="0:0.55">and <b>spans</b> ${m('V')}</p></div>`, 'thm')}
        <div class="steps3" style="gap:44px"><div class="pan"><div class="fig"></div><p class="center" style="margin-top:12px">one vector: <span style="color:${C.r}">does not span</span></p></div><div class="pan"><div class="fig"></div><p class="center two-ok" style="margin-top:12px">two vectors: <span style="color:${C.g}">a basis</span></p></div><div class="pan"><div class="fig"></div><p class="center" style="margin-top:12px">three vectors: <span style="color:${C.r}">dependent</span></p></div></div></div>`,
    steps: [
      { anim: true, say: 'A basis of a vector space is a list of vectors with two properties. It is linearly independent, and it spans the space. So its vectors reach everything, and none of them is unnecessary.' },
      { anim: true, say: 'Look at the plane. One vector is not enough, because its multiples fill only a line. Three vectors are too many: one of them lies in the span of the others. But two vectors that do not lie on one line through zero form a basis.' },
    ],
  },
  {
    id: 'shrink', chapter: 'How to find a basis', draw: drawShrink,
    html: head(1, 'From a spanning list to a basis') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div data-at="0:0.84">${card('Theorem', `<p class="center">If a finite list spans ${m('V')}, some of its vectors form a basis of ${m('V')}.</p>`, 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'How do you find a basis? Take a finite list that spans the space, and test the vectors one by one. If a vector lies in the span of the vectors before it, remove it. The span stays the same. What remains is independent, so it is a basis.' },
    ],
  },
  {
    id: 'coordinates', chapter: 'Coordinates', draw: drawCoords,
    html: head(1, 'Coordinates') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${card('Coordinates relative to a basis', `<p>For a basis ${m(R`\mathcal{B} = (v_1, \dots, v_n)`)}, in exactly one way:</p><div style="display:flex;justify-content:center;align-items:center;gap:26px"><div>${M(R`v = a_1v_1 + \dots + a_nv_n`, 23)}</div><div data-at="0:0.5">${M(R`[v]_{\mathcal{B}} = (a_1, \dots, a_n)`, 23)}</div></div>`, 'thm')}
        <div data-at="0:0.88">${M(R`${col(C.acc, bf('v'))} = 3${col(C.g, bf('e') + '_1')} + 1${col(C.o, bf('e') + '_2')}: \quad ${pm('3', '1')}`)}</div>
        <div style="display:flex;justify-content:center;align-items:center;gap:24px"><div data-at="1:0.68">${M(R`${col(C.acc, bf('v'))} = 2${col(C.g, bf('b') + '_1')} + 1${col(C.o, bf('b') + '_2')}:`)}</div><div data-at="1:0.86">${M(R`[${bf('v')}]_{\mathcal{B}} = ${pm('2', '1')}`)}</div></div>
        <div data-at="2:0.38">${M(R`[${bf('v')} + ${bf('w')}]_{\mathcal{B}} = ${pm('2', '1')} + ${pm('-1', '1')} = ${pm('1', '2')}`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'With a basis, every vector can be written in exactly one way as a combination of the basis vectors. The coefficients are called its coordinates. In the standard basis, e one and e two, this vector v has the coordinates three and one.' },
      { anim: true, say: 'Now choose another basis: b one is one, one, and b two is one, minus one. The grid changes, but the vector v stays where it is. It is two b one plus b two. So its new coordinates are two and one.' },
      { anim: true, say: 'Coordinates respect sums and multiples. To add v and w, just add their coordinates. So a basis turns every question about the space into a question about columns of numbers. And such questions we can answer by elimination.' },
    ],
  },
  {
    id: 'polynomial', chapter: 'Coordinates of a polynomial', draw: drawPoly,
    html: head(1, 'Coordinates of a polynomial') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`${col(C.acc, 'p(x)')} = 3 + 2x + x^2`)}
        <div data-at="0:0.4">${card('Basis &nbsp;<span style="text-transform:none">1, x, x²</span>', `<div style="display:flex;justify-content:center;align-items:center;gap:12px"><div class="t0">${M(R`3 \cdot ${col(C.g, '1')}`)}</div><div class="t0">${M(R`+\; 2 \cdot ${col(C.o, 'x')}`)}</div><div class="t0">${M(R`+\; 1 \cdot ${col(C.b, 'x^2')}`)}</div></div><p class="center" data-at="0:0.56">coordinates ${m('(3, 2, 1)')}</p>`)}</div>
        <div data-s="1"><div data-at="1:0.05">${card('Basis &nbsp;<span style="text-transform:none">1, 1 + x, (1 + x)²</span>', `<div style="display:flex;justify-content:center;align-items:center;gap:12px"><div class="t1">${M(R`2 \cdot ${col(C.g, '1')}`)}</div><div class="t1">${M(R`+\; 0 \cdot ${col(C.o, '(1 + x)')}`)}</div><div class="t1">${M(R`+\; 1 \cdot ${col(C.b, '(1 + x)^2')}`)}</div></div><p class="center" data-at="1:0.82">coordinates ${m('(2, 0, 1)')}</p>`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'This works for polynomials too. Here is three plus two x plus x squared. In the basis one, x, x squared, its coordinates are three, two, one. Start with the constant three, then add two x, and then add x squared.' },
      { anim: true, say: 'Now take a different basis: one, one plus x, and the square of one plus x. Start with two. Of the second vector we need nothing. Add the square of one plus x, and the same curve appears. So the coordinates are now two, zero, one.' },
    ],
  },
  {
    id: 'exchange', chapter: 'The exchange lemma', draw: drawExchange,
    html: head(2, 'Why all bases have the same length') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div style="display:flex;gap:24px"><div style="flex:1" data-s="1"><div data-at="1:0.82">${card('Exchange lemma', `<p class="center">${m('m')} independent vectors, ${m('n')} vectors that span ${m('V')}</p>${M(R`m \le n`)}`, 'thm')}</div></div>
        <div style="flex:1" data-s="2"><div data-at="2:0.62">${card('Theorem and definition', `<p class="center">All bases of ${m('V')} have the same length.</p><div data-at="2:0.86">${M(R`\dim V = \text{this length}`)}</div>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Can two bases of one space have different lengths? Take independent vectors, in green, and vectors that span the space, in orange. Put the first green vector into the orange list. Now this list is dependent, so one vector is unnecessary. And because the green vectors are independent, we can always choose an orange one to remove.' },
      { anim: true, say: 'Put in the next green vector, and remove another orange one. The list still spans the space. Go on until all the green vectors are in. Each of them has replaced an orange one. So there are never more independent vectors than spanning vectors.' },
      { anim: true, say: 'Now take two bases. Each of them is independent, and each of them spans the space. So neither can be longer than the other. All bases of a space with a finite basis have the same length. This number is called the dimension.' },
    ],
  },
  {
    id: 'dimensions', chapter: 'Counting dimensions', draw: drawDims,
    html: head(2, 'Counting dimensions') + `<div class="stack tight" style="gap:18px"><div class="steps3" style="gap:44px"><div><div class="fig"></div><div data-at="0:0.34">${M(R`\dim ${BB('F')}^n = n`)}</div></div><div><div class="fig"></div><div data-at="0:0.56">${M(R`\dim M_{2\times3} = 6`)}</div></div><div><div class="fig"></div><div data-at="0:0.88">${M(R`\dim \mathcal{P}_3 = 4`)}</div></div></div>
        <div data-s="1"><div class="inf"></div>${`<p class="center" style="margin-top:10px" data-at="1:0.82">The space of all polynomials is <b>infinite-dimensional</b>.</p>`}</div></div>`,
    steps: [
      { anim: true, say: 'To find a dimension, count the vectors of one basis. Columns with n entries form a space of dimension n. For matrices with two rows and three columns it is six, one for each entry. Be careful with polynomials: for degree at most three, the dimension is four, because the constants count too.' },
      { anim: true, say: 'Some spaces have no finite basis. Take all polynomials. In a finite list, there is a highest degree, say d. Then x to the power d plus one is not in the span. Such a space is called infinite-dimensional.' },
    ],
  },
  {
    id: 'facts', chapter: 'One test is enough', draw: drawFacts,
    html: head(2, 'One test is enough') + `<div class="stack tight" style="gap:26px"><div class="fig"></div>
        <div data-at="0:0.74">${card('Theorem · <span style="text-transform:none">n</span> vectors in a space V of dimension <span style="text-transform:none">n</span>', `<p class="center">independent &nbsp;${m(R`\iff`)}&nbsp; they span ${m('V')} &nbsp;${m(R`\iff`)}&nbsp; they form a basis of ${m('V')}</p>`, 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'The dimension saves a lot of work. In a space of dimension n, more than n vectors are always dependent, and fewer than n vectors never span the space. And if you have exactly n vectors, one test is enough: if they are independent, they span the space, and if they span it, they are independent.' },
    ],
  },
  {
    id: 'subspaces', chapter: 'The subspaces of space', draw: drawSubspaces,
    html: head(2, 'All subspaces of three-dimensional space') + `<div class="four">${[['dimension 0', 'only the zero vector', 0.26], ['dimension 1', 'lines through zero', 0.45], ['dimension 2', 'planes through zero', 0.65], ['dimension 3', 'the whole space', 0.84]].map(([a, b, t]) => `<div><div class="fig" style="margin-bottom:16px"></div><div data-at="0:${t}"><h3>${a}</h3><p>${b}</p></div></div>`).join('')}</div>`,
    steps: [
      { anim: true, say: 'Dimension also gives order to the subspaces of R three. Dimension zero: only the zero vector. Dimension one: the lines through zero. Dimension two: the planes through zero. And dimension three: the whole space.' },
    ],
  },
  {
    id: 'planes', chapter: 'How subspaces meet', draw: drawPlanes,
    html: head(2, 'How subspaces meet') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.28"><p class="center">${m(R`U + W`)}: all sums ${m('u + w')} with ${m(R`u \in U,\ w \in W`)}</p></div>
        <div data-at="0:0.16">${card('Theorem · U and W of finite dimension', M(R`\dim(U + W) = \dim U + \dim W - \dim(U \cap W)`, 21), 'thm')}</div>
        <div data-at="0:0.7">${M(R`U + W = ${BB('R')}^3`)}</div><div data-at="0:0.82">${M(R`\dim(U \cap W) = 2 + 2 - 3 = 1`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'How do two subspaces meet? Add their dimensions, and subtract the dimension of the sum U plus W. What is left is the dimension of the intersection. Take two different planes through zero in R three. Their sum is the whole space. So two plus two minus three is one: they meet in a line.' },
    ],
  },
  {
    id: 'rank', chapter: 'Rank and nullity', draw: drawRank,
    html: head(3, 'Rank and nullity') + `<div class="stack tight" style="gap:20px"><div class="fig"></div>
        <div class="two"><div data-at="1:0.22">${card('Column space · basis: the pivot columns of A', `<div style="display:flex;justify-content:center;align-items:center;gap:36px">${M(R`${pm('1', '2', '3')}, \; ${pm('0', '1', '1')}`, 21)}<div data-at="1:0.68">${M(R`\operatorname{rank}A = \dim\operatorname{Col}(A) = \textcolor{${C.g}}{2}`, 21)}</div></div>`, 'ok', 'style="height:100%"')}</div>
        <div data-at="2:0.5">${card('Null space · basis: the special solutions', M(R`(-2, 1, 0, 0), \; (-1, 0, -1, 1)`, 21) + `<div data-at="2:0.88">${M(R`\text{nullity} = \dim\operatorname{Nul}(A) = \textcolor{${C.y}}{2}`, 21)}</div>`, 'warn', 'style="height:100%"')}</div></div>
        <div data-s="3"><div style="display:flex;justify-content:center;gap:60px"><div data-at="3:0.57">${M(R`\operatorname{rank}A + \dim\operatorname{Nul}(A) = n`)}</div><div data-at="3:0.85">${M(R`\textcolor{${C.g}}{2} + \textcolor{${C.y}}{2} = 4`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now apply this to a matrix with three rows and four columns. Eliminate: subtract two times and three times row one, and then subtract row two from row three. We find pivots in columns one and three.' },
      { anim: true, say: 'The pivots show us a basis of the column space: columns one and three of A itself. The other columns are combinations of these two. The dimension of the column space is called the rank of A. Here it is two.' },
      { anim: true, say: 'The other two columns belong to free variables. Set one free variable equal to one, and the other to zero, and solve A x equals zero. This gives two special solutions. They are a basis of the null space, and its dimension is called the nullity.' },
      { anim: true, say: 'So every column counts exactly once. A pivot column adds one to the rank, and a free column adds one to the nullity. Therefore rank plus nullity is always n, the number of columns. Here, two plus two is four.' },
    ],
  },
  {
    id: 'collapse', chapter: 'The law in a picture', draw: drawCollapse,
    html: head(3, 'The law in a picture') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow">
        ${M(R`A = ${pm('1&2', '2&4')}`)}
        <div data-at="0:0.47" class="readout"><div><span style="color:${C.g}">rank</span><b>1</b></div><div data-at="0:0.78"><span style="color:${C.y}">nullity</span><b>1</b></div></div>
        <div data-s="1"><div data-at="1:0.3">${M(R`R = ${pm('1&2', '0&0')}`)}</div></div>
        <div data-s="1"><div data-at="1:0.66">${card('Common mistake', `<p>Row operations can change the column space. Take the pivot columns from ${m('A')}, not from ${m('R')}.</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the same law in a picture. This matrix sends the whole plane onto a line. This line is the column space, and its dimension is one. The yellow line is the null space: all its vectors go to zero. And one plus one is two, the dimension of the plane.' },
      { anim: true, say: 'Now a common mistake. Row operations can change the column space. After elimination, the pivot column is one, zero, and it spans a different line. So elimination tells you which columns to take. But you must take them from the original matrix.' },
    ],
  },
  {
    id: 'four', chapter: 'Four subspaces', draw: drawFour,
    html: head(3, 'Four subspaces') + `<div class="stack tight" style="gap:22px"><div style="display:flex;gap:36px"><div class="fig"></div><div class="fig"></div></div>
        <div style="display:grid"><div class="th1" style="grid-area:1/1"><div data-at="0:0.8">${card('Theorem · every <span style="text-transform:none">m × n</span> matrix A of rank <span style="text-transform:none">r</span>', `<div style="display:flex;justify-content:center;align-items:baseline;gap:40px"><div>${M(R`\dim\operatorname{Row}(A) = \dim\operatorname{Col}(A) = \textcolor{${C.g}}{r}`, 23)}</div><div data-at="1:0.56">${M(R`\dim\operatorname{Nul}(A) = \textcolor{${C.y}}{n - r}, \quad \dim\operatorname{Nul}(A${T}) = \textcolor{${C.r}}{m - r}`, 23)}</div></div>`, 'thm')}</div></div>
        <div data-s="2" style="grid-area:1/1"><div data-at="2:0.1">${card('Theorem · a square <span style="text-transform:none">n × n</span> matrix A', `<p class="center" style="margin:24px 0 22px">rank ${m('n')} <span data-at="2:0.24">&nbsp;${m(R`\iff`)}&nbsp; nullity 0</span> <span data-at="2:0.46">&nbsp;${m(R`\iff`)}&nbsp; the columns form a basis of ${m(R`${BB('F')}^n`)}</span> <span data-at="2:0.62">&nbsp;${m(R`\iff`)}&nbsp; ${m('A')} is invertible</span></p>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'The rows have a span too: the row space. The non-zero rows after elimination are a basis for it, and each of them contains one pivot. So row space and column space have the same dimension, the number of pivots. This is true for every matrix.' },
      { anim: true, say: 'Together with the null space of A transpose, we have four subspaces. If A has m rows, n columns and rank r, their dimensions are r and r, n minus r, and m minus r. In our example: two, two, two, and one.' },
      { anim: true, say: 'For a square matrix with n columns, rank n means that the nullity is zero. Then the columns are independent, so they form a basis. And the matrix is invertible. For a square matrix, all these statements say the same thing.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(3, 'Try one yourself') + `<div class="cols" style="gap:60px"><div class="col" style="width:460px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>What is the dimension of the space of all symmetric ${m(R`3 \times 3`)} matrices?</p>`)}
        <div data-s="1" class="readout"><div data-at="1:0.45"><span style="color:${C.g}">on the diagonal</span><b>3</b></div><div data-at="1:0.54"><span style="color:${C.o}">above the diagonal</span><b>3</b></div></div>
        <div data-at="1:0.84">${card('Answer', M(R`\dim = 3 + 3 = 6`), 'ok')}</div></div></div>`,
    steps: [
      { say: 'Here is one for you. What is the dimension of the space of all symmetric matrices with three rows and three columns? Pause the video to try it.' },
      { anim: true, say: 'In a symmetric matrix, each entry below the diagonal equals its mirror image above it. So you can choose three entries on the diagonal, and three above it. That is six free numbers, and one basis matrix for each. The dimension is six, not nine.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(4, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`v = a_1v_1 + \dots + a_nv_n \quad\text{in exactly one way}`)}<p>A basis is independent and spans the space. It gives every vector its coordinates.</p></div>
        <div data-s="1" class="card">${M(R`\dim V = \text{the length of every basis of } V`)}<p>In dimension ${m('n')}, ${m('n')} vectors form a basis if they are independent, or if they span the space.</p></div>
        <div data-s="2" class="card">${M(R`\operatorname{rank}A + \dim\operatorname{Nul}(A) = n`)}<p>Pivot columns count for the rank, free columns for the nullity.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. A basis is an independent list that spans the space. It gives every vector unique coordinates.' },
      { say: 'All bases of a finite-dimensional space have the same length, the dimension. In dimension n, any n independent vectors form a basis, and so do any n vectors that span the space.' },
      { say: 'And for a matrix with n columns, rank plus nullity is n. The next class looks at linear transformations: maps between vector spaces that respect sums and multiples. There we will meet this law again. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/basis-dimension'] = { scenes: SCENES, ...{"duration":465.233,"steps":[{"scene":0,"step":0,"start":0.0,"end":15.9},{"scene":1,"step":0,"start":15.9,"end":27.1667},{"scene":1,"step":1,"start":27.1667,"end":41.7333},{"scene":2,"step":0,"start":41.7333,"end":58.1333},{"scene":3,"step":0,"start":58.1333,"end":72.1},{"scene":3,"step":1,"start":72.1,"end":86.8667},{"scene":3,"step":2,"start":86.8667,"end":101.5667},{"scene":4,"step":0,"start":101.5667,"end":117.2333},{"scene":4,"step":1,"start":117.2333,"end":134.1667},{"scene":5,"step":0,"start":134.1667,"end":154.4333},{"scene":5,"step":1,"start":154.4333,"end":169.7667},{"scene":5,"step":2,"start":169.7667,"end":184.2667},{"scene":6,"step":0,"start":184.2667,"end":202.3},{"scene":6,"step":1,"start":202.3,"end":218.0},{"scene":7,"step":0,"start":218.0,"end":235.0},{"scene":8,"step":0,"start":235.0,"end":251.2},{"scene":9,"step":0,"start":251.2,"end":270.8333},{"scene":10,"step":0,"start":270.8333,"end":284.0},{"scene":10,"step":1,"start":284.0,"end":297.0333},{"scene":10,"step":2,"start":297.0333,"end":313.0},{"scene":10,"step":3,"start":313.0,"end":326.9333},{"scene":11,"step":0,"start":326.9333,"end":344.0333},{"scene":11,"step":1,"start":344.0333,"end":360.5},{"scene":12,"step":0,"start":360.5,"end":375.7333},{"scene":12,"step":1,"start":375.7333,"end":390.9},{"scene":12,"step":2,"start":390.9,"end":405.3667},{"scene":13,"step":0,"start":405.3667,"end":414.5667},{"scene":13,"step":1,"start":414.5667,"end":430.4667},{"scene":14,"step":0,"start":430.4667,"end":438.5667},{"scene":14,"step":1,"start":438.5667,"end":449.2333},{"scene":14,"step":2,"start":449.2333,"end":465.2333}],"cues":[[0.3,3.31,"Welcome to this class on bases and dimension."],[3.31,9.28,"A plane through zero can be spanned by two vectors, by three, or by ten, but never by one."],[9.28,12.3,"So the number two belongs to the plane itself."],[12.3,15.9,"Why is that true, and what does it tell us about matrices?"],[16.2,20.26,"A basis of a vector space is a list of vectors with two properties."],[20.26,23.71,"It is linearly independent, and it spans the space."],[23.71,27.17,"So its vectors reach everything, and none of them is unnecessary."],[27.47,29.14,"Look at the plane."],[29.14,33.31,"One vector is not enough, because its multiples fill only a line."],[33.31,37.33,"Three vectors are too many: one of them lies in the span of the others."],[37.33,41.73,"But two vectors that do not lie on one line through zero form a basis."],[42.03,44.25,"How do you find a basis?"],[44.25,48.88,"Take a finite list that spans the space, and test the vectors one by one."],[48.88,52.75,"If a vector lies in the span of the vectors before it, remove it."],[52.75,54.91,"The span stays the same."],[54.91,58.13,"What remains is independent, so it is a basis."],[58.43,64.03,"With a basis, every vector can be written in exactly one way as a combination of the basis vectors."],[64.03,66.86,"The coefficients are called its coordinates."],[66.86,72.1,"In the standard basis, e one and e two, this vector v has the coordinates three and one."],[72.4,78.05,"Now choose another basis: b one is one, one, and b two is one, minus one."],[78.05,81.7,"The grid changes, but the vector v stays where it is."],[81.7,84.3,"It is two b one plus b two."],[84.3,86.87,"So its new coordinates are two and one."],[87.17,90.14,"Coordinates respect sums and multiples."],[90.14,93.48,"To add v and w, just add their coordinates."],[93.48,98.47,"So a basis turns every question about the space into a question about columns of numbers."],[98.47,101.57,"And such questions we can answer by elimination."],[101.87,104.36,"This works for polynomials too."],[104.36,107.58,"Here is three plus two x plus x squared."],[107.58,112.95,"In the basis one, x, x squared, its coordinates are three, two, one."],[112.95,117.23,"Start with the constant three, then add two x, and then add x squared."],[117.53,122.74,"Now take a different basis: one, one plus x, and the square of one plus x."],[122.74,124.42,"Start with two."],[124.42,126.98,"Of the second vector we need nothing."],[126.98,130.74,"Add the square of one plus x, and the same curve appears."],[130.74,134.17,"So the coordinates are now two, zero, one."],[134.47,137.72,"Can two bases of one space have different lengths?"],[137.72,142.77,"Take independent vectors, in green, and vectors that span the space, in orange."],[142.77,145.84,"Put the first green vector into the orange list."],[145.84,149.72,"Now this list is dependent, so one vector is unnecessary."],[149.72,154.43,"And because the green vectors are independent, we can always choose an orange one to remove."],[154.73,158.32,"Put in the next green vector, and remove another orange one."],[158.32,160.89,"The list still spans the space."],[160.89,163.68,"Go on until all the green vectors are in."],[163.68,166.23,"Each of them has replaced an orange one."],[166.23,169.77,"So there are never more independent vectors than spanning vectors."],[170.07,172.07,"Now take two bases."],[172.07,175.6,"Each of them is independent, and each of them spans the space."],[175.6,178.16,"So neither can be longer than the other."],[178.16,181.98,"All bases of a space with a finite basis have the same length."],[181.98,184.27,"This number is called the dimension."],[184.57,188.12,"To find a dimension, count the vectors of one basis."],[188.12,191.45,"Columns with n entries form a space of dimension n."],[191.45,196.07,"For matrices with two rows and three columns it is six, one for each entry."],[196.07,202.3,"Be careful with polynomials: for degree at most three, the dimension is four, because the constants count too."],[202.6,205.54,"Some spaces have no finite basis."],[205.54,207.64,"Take all polynomials."],[207.64,211.63,"In a finite list, there is a highest degree, say d."],[211.63,215.09,"Then x to the power d plus one is not in the span."],[215.09,218.0,"Such a space is called infinite-dimensional."],[218.3,220.88,"The dimension saves a lot of work."],[220.88,227.22,"In a space of dimension n, more than n vectors are always dependent, and fewer than n vectors never span the space."],[227.22,235.0,"And if you have exactly n vectors, one test is enough: if they are independent, they span the space, and if they span it, they are independent."],[235.3,238.98,"Dimension also gives order to the subspaces of R three."],[238.98,242.17,"Dimension zero: only the zero vector."],[242.17,245.32,"Dimension one: the lines through zero."],[245.32,248.44,"Dimension two: the planes through zero."],[248.44,251.2,"And dimension three: the whole space."],[251.5,253.88,"How do two subspaces meet?"],[253.88,258.23,"Add their dimensions, and subtract the dimension of the sum U plus W."],[258.23,261.24,"What is left is the dimension of the intersection."],[261.24,264.72,"Take two different planes through zero in R three."],[264.72,266.91,"Their sum is the whole space."],[266.91,270.83,"So two plus two minus three is one: they meet in a line."],[271.13,275.16,"Now apply this to a matrix with three rows and four columns."],[275.16,281.33,"Eliminate: subtract two times and three times row one, and then subtract row two from row three."],[281.33,284.0,"We find pivots in columns one and three."],[284.3,289.28,"The pivots show us a basis of the column space: columns one and three of A itself."],[289.28,292.31,"The other columns are combinations of these two."],[292.31,295.76,"The dimension of the column space is called the rank of A."],[295.76,297.03,"Here it is two."],[297.33,300.52,"The other two columns belong to free variables."],[300.52,306.47,"Set one free variable equal to one, and the other to zero, and solve A x equals zero."],[306.47,309.09,"This gives two special solutions."],[309.09,313.0,"They are a basis of the null space, and its dimension is called the nullity."],[313.3,316.12,"So every column counts exactly once."],[316.12,320.5,"A pivot column adds one to the rank, and a free column adds one to the nullity."],[320.5,324.51,"Therefore rank plus nullity is always n, the number of columns."],[324.51,326.93,"Here, two plus two is four."],[327.23,329.77,"Here is the same law in a picture."],[329.77,333.03,"This matrix sends the whole plane onto a line."],[333.03,336.69,"This line is the column space, and its dimension is one."],[336.69,340.85,"The yellow line is the null space: all its vectors go to zero."],[340.85,344.03,"And one plus one is two, the dimension of the plane."],[344.33,346.21,"Now a common mistake."],[346.21,349.3,"Row operations can change the column space."],[349.3,354.56,"After elimination, the pivot column is one, zero, and it spans a different line."],[354.56,357.64,"So elimination tells you which columns to take."],[357.64,360.5,"But you must take them from the original matrix."],[360.8,363.89,"The rows have a span too: the row space."],[363.89,369.17,"The non-zero rows after elimination are a basis for it, and each of them contains one pivot."],[369.17,373.62,"So row space and column space have the same dimension, the number of pivots."],[373.62,375.73,"This is true for every matrix."],[376.03,380.35,"Together with the null space of A transpose, we have four subspaces."],[380.35,387.58,"If A has m rows, n columns and rank r, their dimensions are r and r, n minus r, and m minus r."],[387.58,390.9,"In our example: two, two, two, and one."],[391.2,395.85,"For a square matrix with n columns, rank n means that the nullity is zero."],[395.85,399.43,"Then the columns are independent, so they form a basis."],[399.43,401.71,"And the matrix is invertible."],[401.71,405.37,"For a square matrix, all these statements say the same thing."],[405.67,407.46,"Here is one for you."],[407.46,412.72,"What is the dimension of the space of all symmetric matrices with three rows and three columns?"],[412.72,414.57,"Pause the video to try it."],[414.87,419.96,"In a symmetric matrix, each entry below the diagonal equals its mirror image above it."],[419.96,423.91,"So you can choose three entries on the diagonal, and three above it."],[423.91,427.77,"That is six free numbers, and one basis matrix for each."],[427.77,430.47,"The dimension is six, not nine."],[430.77,432.34,"Let us sum up."],[432.34,435.91,"A basis is an independent list that spans the space."],[435.91,438.57,"It gives every vector unique coordinates."],[438.87,443.46,"All bases of a finite-dimensional space have the same length, the dimension."],[443.46,449.23,"In dimension n, any n independent vectors form a basis, and so do any n vectors that span the space."],[449.53,453.49,"And for a matrix with n columns, rank plus nullity is n."],[453.49,459.82,"The next class looks at linear transformations: maps between vector spaces that respect sums and multiples."],[459.82,462.18,"There we will meet this law again."],[462.18,463.95,"Thank you for watching."]]} };
})();
