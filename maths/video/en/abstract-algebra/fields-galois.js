/* Made by /videos/classes/build.py from kit.js and scenes/maths/abstract-algebra/fields-galois.js: change those, not this file. */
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

/* Class video for maths/abstract-algebra/fields-galois: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-at, draw, anim) are described in GUIDE.md.
 * Green is the first root put in (alpha), orange and blue the next ones, violet omega or a product, white the rationals.
 * Every range of go() is the place of its phrase in work/maths/abstract-algebra/fields-galois/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const WH = '#ffffff', G2 = '#93e6c6', VI = C.acc, A0 = Math.cbrt(2), H3 = Math.sqrt(3) / 2;
const ROOT = [[A0, 0], [-A0 / 2, A0 * H3], [-A0 / 2, -A0 * H3]], RC = [C.g, C.o, C.b], RN = ['/α/', '/αω/', '/αω/^{2}'], OM = [-0.5, H3];
const QQ = '<tspan font-family="KaTeX_AMS">Q</tspan>', QN = s => `${QQ}(${s})`;
const gr = (o, b) => o <= 0.004 ? '' : `<g opacity="${n2(clamp(o))}">${b}</g>`;
/** 0 before the moment a of step k, 1 after it. */
const at = (step, u, k, a, d = 0.05) => step > k ? 1 : step < k ? 0 : go(u, a, a + d);
const bare = (x, y, s, c, size = 26, anchor = 'middle') => mth(x, y, s, c, size, anchor).replace(`stroke="${C.bg}" stroke-width="6" `, '');
/** The box of a field or a group around the pixel q; `on` lights it. */
const pill = (q, w, s, c, { o = 1, on = 0, h = 46, size = 25 } = {}) => gr(o, `<rect x="${n2(q[0] - w / 2)}" y="${n2(q[1] - h / 2)}" width="${w}" height="${h}" rx="${h / 2}" fill="#1d2336" stroke="${c}" stroke-width="${n2(2 + 1.8 * on)}"/><rect x="${n2(q[0] - w / 2)}" y="${n2(q[1] - h / 2)}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}" fill-opacity="${n2(0.32 * on)}"/>` + bare(q[0], q[1] + size * 0.33, s, C.ink, size));
const edge = (a, b, c = C.ink3, wd = 2.5, h = 23, o = 1) => { const k = (b[1] > a[1] ? h : -h), t = k / (b[1] - a[1]), s = -k / (b[1] - a[1]); return gr(o, line(PX, lerp(a[0], b[0], t), a[1] + k, lerp(b[0], a[0], -s), b[1] - k, c, wd)); };   // between two boxes, one above the other
const turn = (q, a) => mul(rot(a), q);
/** A bent arrow from a to b in pixels, shortened by r at both ends. */
const bend = (a, b, c, k, o = 1, wd = 3, r = 17) => link(a, b, c, wd, { r, bend: k, head: true, op: o });

function drawTitle(root, step, u) {
  // five roots change places: a five-cycle, a swap, and so on
  const at5 = i => [640 + 545 * Math.cos(-Math.PI / 2 + TAU * i / 5), 372 + 300 * Math.sin(-Math.PI / 2 + TAU * i / 5)], cols = [C.g, C.o, C.b, VI, C.ink2]; let o = '', pos = [0, 1, 2, 3, 4];
  for (let i = 0; i < 5; i++) for (let j = 0; j < i; j++) o += line(PX, ...at5(i), ...at5(j), '#2b3350', 2);
  const T = 6 * u, n = Math.min(5, Math.floor(T)), s = ease(clamp((T - n) / 0.8)), SW = [null, [0, 1], null, [2, 4], null, [3, 1]];
  const next = k => SW[k] ? pos.map(x => x === SW[k][0] ? SW[k][1] : x === SW[k][1] ? SW[k][0] : x) : pos.map(x => x + 1);
  for (let k = 0; k < n; k++) pos = next(k).map(x => x % 5);
  const to = next(n);
  pos.forEach((a, k) => { const b = to[k]; let q = at5(lerp(a, b, s)); if (SW[n] && a !== b) { const p = at5(a), r = at5(b), w = Math.sin(Math.PI * s) * 0.13; q = [lerp(p[0], r[0], s) - (r[1] - p[1]) * w, lerp(p[1], r[1], s) + (r[0] - p[0]) * w]; } o += dot(PX, ...q, cols[k], 19, `stroke="${C.bg}" stroke-width="4"`); });
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawPlane(root, step, u) {
  // a + b sqrt 2 as the point (a, b): halves stand for all rational numbers
  const p = plane(600, 500, [-4.2, 4.2], [-3.5, 3.5]), up = step ? 1 : go(u, 0.3, 0.42), out = step ? 1 : go(u, 0.56, 0.72), v = at(step, u, 0, 0.17), t = (x, y, s, c, dx, dy, sz = 23, an = 'middle') => mth(p.X(x) + dx, p.Y(y) + dy, s, c, sz, an).replace('stroke-width="6"', 'stroke-width="15"') + bare(p.X(x) + dx, p.Y(y) + dy, s, c, sz, an);
  let o = gr(v, line(p, 0, -4, 0, 4, '#4a5268', 1.6)) + line(p, -5, 0, 5, 0, '#4a5268', 1.6);
  for (let j = -6; j <= 6; j++) if (j) for (let i = -8; i <= 8; i++) o += up > 0.01 && (i === 0 || out > 0.01) ? dot(p, i / 2 * out, j / 2 * up, '#59627c', 3, '') : '';
  for (let i = -8; i <= 8; i++) o += dot(p, i / 2, 0, WH, i % 2 ? 3.4 : 4.6, '');
  for (let i = -3; i <= 3; i++) if (i) o += t(i, 0, minus(i), C.ink2, i < 0 ? -5 : 0, 28, 20);
  o += t(4, 0, QQ, WH, -4, 34, 27) + gr(v, dot(p, 0, 1, C.g, 7) + t(0, 1, '√2', C.g, -30, 8, 24)) + gr(up * v, t(0, 2, '2√2', C.g, -34, 8, 22) + t(0, -1, '−√2', C.g, -34, 8, 22));
  // the general element, first and last
  const gen = (a, b, k) => gr(k, line(p, a, 0, a, b, C.ink3, 2, DASH) + line(p, 0, b, a, b, C.ink3, 2, DASH) + dot(p, a, b, VI, 9));
  if (step < 2) { const k = step ? 1 - go(u, 0, 0.05) : go(u, 0.6, 0.65); o += gen(2.5, 1.5, k) + gr(k, t(2.5, 1.5, '/a/ + /b/√2', VI, 6, -16, 26)) + gr(k * (step ? 1 : go(u, 0.76, 0.81)), t(2.5, 0, '/a/', WH, 0, 30, 24) + t(0, 1.5, '/b/√2', C.g, -36, 8, 23)); }
  if (step > 0) {
    const f = step > 1 ? 1 - go(u, 0.02, 0.08) : 1, z = [1, 1], sq = go(u, 0.29, 0.43), iv = go(u, 0.55, 0.69), one = step > 1 ? 1 : go(u, 0.06, 0.12), A = step > 1 ? 1 : sq, B = step > 1 ? 1 : iv, arc = (q, s, c, h) => { const pts = []; for (let i = 0; i <= 30; i++) { const w = s * i / 30; pts.push([lerp(z[0], q[0], w), lerp(z[1], q[1], w) + h * Math.sin(Math.PI * w)]); } return path(p, pts, c, 3) + dot(p, ...pts[30], c, 9); };
    o += gr(f * (A > 0.01 ? 1 : 0), arc([3, 2], A, C.o, 0.35)) + gr(f * (B > 0.01 ? 1 : 0), arc([-1, 1], B, C.b, 0.55)) + gr(f * one, dot(p, ...z, VI, 9) + t(1, 1, '1 + √2', VI, 8, 34, 24)) + gr(f * (step > 1 ? 1 : go(u, 0.42, 0.46)), t(3, 2, '3 + 2√2', C.o, 0, -18, 24) + text(p.X(2.1), p.Y(1.62) + 26, 'square', C.o, 19)) + gr(f * (step > 1 ? 1 : go(u, 0.68, 0.72)), t(-1, 1, '−1 + √2', C.b, -40, -18, 24) + text(p.X(0) + 34, p.Y(1.75), 'inverse', C.b, 19));
  }
  if (step > 1) {
    const k = go(u, 0.38, 0.44), w = go(u, 0.6, 0.7), a = lerp(1, 2.5, w), b = lerp(1, 1.5, w), mv = go(u, 0.55, 0.6);
    o += arrow(p, 0, 0, 1, 0, WH, 6, k) + arrow(p, 0, 0, 0, 1, C.g, 6, k) + gr(k, t(1, 0, '1', WH, 0, 28, 24) + t(0, 1, '√2', C.g, -30, 8, 24)) + gen(a, b, mv) + gr(go(u, 0.7, 0.75), t(2.5, 1.5, '/a/ · 1 + /b/ · √2', VI, 0, -18, 26));
  }
  put(root, '.fig', svg(600, 500, o)); late(root, step, u);
}

function drawCubic(root, step, u) {
  // multiplication by alpha carries 1 to alpha, to alpha squared, and to 2
  const S = space(300, 262, 142, (step < 1 ? lerp(-146, -132, u) : lerp(-132, -140, u)) * RAD, 24 * RAD), L = (a, b, c, w, ex = '') => line(PX, ...S(a), ...S(b), c, w, ex), on = [0, 1, 2].map(i => step ? 1 : go(u, [0.3, 0.36, 0.42][i], [0.3, 0.36, 0.42][i] + 0.05)), cs = [WH, C.g, G2];
  let o = ''; for (let i = -1; i <= 4; i++) for (let j = -1; j <= 3; j++) { if (i < 4) o += L([i / 2, j / 2, 0], [(i + 1) / 2, j / 2, 0], C.grid, 1.2); if (j < 3) o += L([i / 2, j / 2, 0], [i / 2, (j + 1) / 2, 0], C.grid, 1.2); }
  [[2.45, 0, 0], [0, 1.75, 0], [0, 0, 1.5]].forEach((e, i) => { o += L([0, 0, 0], e, cs[i], 2.4, 'opacity="0.6"'); });
  const E = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [2, 0, 0]], SG = [[0.5, 0.61], [0.63, 0.74], [0.8, 0.92]], mv = (k, w) => add(scl(E[k], Math.cos(w * Math.PI / 2)), E[k + 1], Math.sin(w * Math.PI / 2)), dim = step ? lerp(1, 0.3, go(u, 0, 0.08)) : 1;
  let at0 = E[0], s3 = 0; SG.forEach(([a, b], k) => { const s = step ? 1 : go(u, a, b); if (s <= 0) return; const pts = []; for (let i = 0; i <= 30; i++) pts.push(S(mv(k, s * i / 30))); o += path(PX, pts, C.ink2, 2.5, `opacity="${n2(dim)}" ${DASH}`); at0 = mv(k, s); if (k === 2) s3 = s; const c = S(scl(mv(k, 0.5), k === 2 ? 1.2 : 1.32)); o += gr(dim * go(s, 0.7, 1), mth(c[0], c[1] + 6, '· /α/', C.ink2, 23)); });
  E.slice(0, 3).forEach((e, i) => { const q = S(e), d = [[-4, 34], [8, 36], [38, 4]][i]; o += gr(on[i], `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="7" fill="${cs[i]}"/>` + mth(q[0] + d[0], q[1] + d[1], ['1', '/α/', '/α/^{2}'][i], cs[i], 28)); });
  if (s3 > 0.95) { const q = S(E[3]); o += gr(go(s3, 0.95, 1), `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="7" fill="${WH}"/>` + mth(q[0] + 2, q[1] + 38, '/α/^{3} = 2', WH, 28)); }
  if (step < 1) { const k = go(u, 0.44, 0.49); if (k > 0) o += arrow(PX, ...S([0, 0, 0]), ...S(at0), VI, 6, k); }
  else {
    o += arrow(PX, ...S([0, 0, 0]), ...S(at0), VI, 6, 1 - go(u, 0, 0.06));
    // three rational coordinates
    const k = go(u, 0.76, 0.81), w = go(u, 0.8, 0.94), a = lerp(0.4, 1.5, w), b = lerp(0.4, 1.2, w), c = lerp(0.4, 0.9, w), P = (x, y, z) => [x * a, y * b, z * c]; let x = '';
    [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(([i, j]) => { x += L(P(0, i, j), P(1, i, j), VI, 2, DASH) + L(P(i, 0, j), P(i, 1, j), VI, 2, DASH) + L(P(i, j, 0), P(i, j, 1), VI, 2, DASH); });
    const q = S([a, b, c]); o += gr(k, x + `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="9" fill="${VI}" stroke="${C.bg}" stroke-width="3"/>`) + gr(go(u, 0.93, 0.97), mth(q[0] - 138, q[1] - 78, '/a/ + /bα/ + /cα/^{2}', VI, 27));
  }
  put(root, '.fig', svg(560, 470, o)); late(root, step, u);
}

function drawTower(root, step, u) {
  const X = 128, F = [[X, 415], [X, 240], [X, 65]], w = [90, 120, 170], cs = [WH, C.g, C.o], nm = [QQ, QN('√2'), QN('√2, √3')], a = (k, d) => at(step, u, 0, k, d); let o = '';
  const s1 = a(0.16, 0.08), s2 = a(0.25, 0.08), dg = a(0.4, 0.06), h = step ? during(u, 0.56, 0.98) : 0, y1 = lerp(415, 240, s1), y2 = lerp(y1, 65, s2);
  if (s1 > 0.3) o += gr(s1, edge([X, 415], [X, y1], C.g, 3 + 2 * h)); if (s2 > 0.3) o += gr(s2, edge([X, 240], [X, y2], C.o, 3));
  o += pill([X, y2], w[2], nm[2], cs[2], { o: s2 }) + pill([X, y1], w[1], nm[1], cs[1], { o: s1, on: h }) + pill(F[0], w[0], nm[0], cs[0], { o: a(0.03) });
  o += gr(dg, mth(X - 24, 336, '2', C.g, 30) + mth(X - 24, 161, '2', C.o, 30));
  // the whole tower
  const whole = a(0.92); o += gr(whole, `<path d="M232 65 q26 0 26 30 V385 q0 30 -26 30" fill="none" stroke="${VI}" stroke-width="3"/>` + mth(276, 250, '4', VI, 32, 'start'));
  if (step) { const k = go(u, 0.02, 0.08); [['/F/', 415], ['/K/', 240], ['/L/', 65]].forEach(([s, y]) => { o += gr(k, mth(22, y + 10, s, C.ink2, 28)); }); }
  // the products of the two bases
  const x0 = 352, y0 = 150, cw = 118, ch = 92, hd = a(0.55, 0.05), B = ['1', '√3'], A = ['1', '√2'], P = [['1', '√3'], ['√2', '√6']], PC = [[WH, C.o], [C.g, VI]];
  o += gr(hd, B.map((s, j) => mth(x0 + 60 + cw * (j + 0.5), y0 - 18, s, j ? C.o : WH, 30)).join('') + A.map((s, i) => mth(x0 + 26, y0 + ch * (i + 0.5) + 10, s, i ? C.g : WH, 30)).join('') + line(PX, x0 + 54, y0 - 48, x0 + 54, y0 + 2 * ch + 4, C.ink3, 2) + line(PX, x0, y0 - 2, x0 + 60 + 2 * cw, y0 - 2, C.ink3, 2) + text(x0 + 60 + cw, y0 - 70, 'basis of the upper step', C.o, 19) + text(x0, y0 + 2 * ch + 36, 'basis of the lower step', C.g, 19, 'start'));
  P.forEach((r, i) => r.forEach((s, j) => { const t = a(0.69 + 0.045 * (2 * i + j), 0.05); if (t <= 0) return; const cx = x0 + 60 + cw * (j + 0.5), cy = y0 + ch * (i + 0.5) + 2; o += gr(t, `<rect x="${n2(cx - cw / 2 + 6)}" y="${n2(cy - ch / 2 + 6)}" width="${cw - 12}" height="${ch - 12}" rx="10" fill="${PC[i][j]}" fill-opacity="0.13" stroke="${PC[i][j]}" stroke-opacity="0.7" stroke-width="2"/>` + bare(cx, cy + 11, s, C.ink, 32)); if (t < 1) o += gr(1 - t, bare(lerp(x0 + 26, cx, t), cy + 10, A[i], C.g, 30) + bare(cx, lerp(y0 - 18, cy + 10, t), B[j], C.o, 30)); }));
  put(root, '.fig', svg(660, 480, o)); late(root, step, u);
}

function arcTo(p, c, r, a0, a1, s, col) {
  // a compass at c draws from the angle a0 to a1; its leg is shown while it moves
  if (s <= 0) return ''; const pts = []; for (let i = 0; i <= 50; i++) { const a = lerp(a0, a1, s * i / 50) * RAD; pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
  return path(p, pts, col, 3) + (s < 1 ? line(p, ...c, ...pts[50], C.ink2, 2) + dot(p, ...pts[50], C.ink2, 4, '') : '');
}
function cube(S, e, c, fill, wd) {
  const v = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(q => [q[0] * e / 2, q[1] * e / 2]), lo = v.map(q => S([...q, 0])), hi = v.map(q => S([...q, e])); let o = '';
  o += area(PX, lo, c, `fill-opacity="${fill}"`) + area(PX, hi, c, `fill-opacity="${fill * 1.6}"`); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; o += area(PX, [lo[i], lo[j], hi[j], hi[i]], c, `fill-opacity="${fill}" stroke="${c}" stroke-width="${wd}" stroke-linejoin="round"`); }
  return o;
}
function drawCompass(root, step, u) {
  const k0 = step ? 1 - go(u, 0, 0.05) : 1, a = (x, d) => at(step, u, 0, x, d); let o = '';
  if (k0 > 0) {
    const p = plane(640, 480, [-1.75, 2.15], [-0.95, 1.975]), t = (x, y, s, c, dx, dy, sz = 26) => mth(p.X(x) + dx, p.Y(y) + dy, s, c, sz), R2 = Math.SQRT2, R4 = Math.sqrt(R2), h = (R2 - 1) / 2; let g = '';
    g += gr(a(0.2), line(p, -3, 0, 3, 0, '#5d6680', 2)) + gr(a(0.25), line(p, 1, -2, 1, 3, '#5d6680', 2, DASH)) + arcTo(p, [1, 0], 1, 180, 90, a(0.28, 0.1), VI) + gr(a(0.38), dot(p, 1, 1, VI, 7));
    g += arcTo(p, [0, 0], R2, 45, 0, a(0.42, 0.17), C.g) + gr(a(0.59), dot(p, R2, 0, C.g, 9) + t(R2, 0, '√2', C.g, 18, 34, 28));
    g += gr(a(0.61), line(p, 0, -2, 0, 3, '#5d6680', 2, DASH)) + arcTo(p, [h, 0], 1 + h, 0, 180, a(0.63, 0.14), C.o) + gr(a(0.76), dot(p, -1, 0, WH, 6) + t(-1, 0, '−1', C.ink2, -4, 34, 24) + line(p, 0, 0, 0, R4, C.o, 5) + dot(p, 0, R4, C.o, 9) + t(0, R4, '^{4}√2', C.o, -36, -12, 28));
    if (a(0.59) > 0) g += gr(a(0.59), line(p, 0, 0, R2, 0, C.g, 5));
    g += gr(a(0.08), dot(p, 0, 0, WH, 8) + dot(p, 1, 0, WH, 8) + t(0, 0, '0', WH, -14, 34) + t(1, 0, '1', WH, -14, 34)); o += gr(k0, g);
  }
  if (step) {
    const k1 = go(u, 0.03, 0.09), s = go(u, 0.17, 0.34), V = lerp(1, 2, s), e = Math.cbrt(V), S = space(230, 372, 178, lerp(24, 48, u) * RAD, 20 * RAD), an = go(u, 0.79, 0.84), c = [418, 430], ray = (d, r) => [c[0] + r * Math.cos(d * RAD), c[1] - r * Math.sin(d * RAD)];
    let g = cube(S, 1, C.ink2, 0.07, 1.8) + (s > 0 ? cube(S, e, C.g, 0.09, 3) : ''); const tx = 440;
    g += text(tx, 62, 'volume', C.ink2, 21, 'start') + mth(tx, 100, fx(V), WH, 34, 'start') + text(tx, 152, 'edge', C.ink2, 21, 'start') + mth(tx, 190, s < 1 ? fx(e, 3) : '1.260 ≈ /α/', s > 0 ? C.g : WH, 34, 'start');
    g += gr(an, line(PX, ...c, ...ray(0, 190), WH, 4) + line(PX, ...c, ...ray(60, 190), WH, 4) + line(PX, ...c, ...ray(20, 190), C.r, 3, DASH) + line(PX, ...c, ...ray(40, 190), C.r, 3, DASH) + path(PX, Array.from({ length: 21 }, (_, i) => ray(i, 118)), C.r, 2.5) + mth(...ray(8.5, 150), '20°', C.r, 23)); o += gr(k1, g);
  }
  put(root, '.fig', svg(640, 480, o)); late(root, step, u);
}

const PZ = plane(560, 500, [-1.9, 1.9], [-1.6964, 1.6964]);
/** The complex plane with the circles of omega and of the roots; `rat` rational points are marked. */
function zplane(fade = 1) {
  const c = (r, col, ex) => `<circle cx="${n2(PZ.X(0))}" cy="${n2(PZ.Y(0))}" r="${n2(PZ.X(r) - PZ.X(0))}" fill="none" stroke="${col}" stroke-width="1.6" ${ex}/>`;
  return line(PZ, -3, 0, 3, 0, '#4a5268', 1.6) + line(PZ, 0, -3, 0, 3, '#4a5268', 1.6) + c(1, '#4d4594', DASH) + gr(fade, c(A0, '#39425c', DASH));
}
const zt = (z, s, c, dx, dy, sz = 27) => mth(PZ.X(z[0]) + dx, PZ.Y(z[1]) + dy, s, c, sz);
const RL = [[24, -18], [-34, -14], [-38, 30]];   // where the names of the roots stand
const hollow = (z, c, r = 13) => `<circle cx="${n2(PZ.X(z[0]))}" cy="${n2(PZ.Y(z[1]))}" r="${r}" fill="none" stroke="${c}" stroke-width="2.5"/>`;
function drawSplitting(root, step, u) {
  const a = (x, d) => at(step, u, 0, x, d), b = (x, d) => at(step, u, 1, x, d), s1 = a(0.68, 0.13), s2 = a(0.87, 0.1), w = a(0.4, 0.05), wt = a(0.45, 0.14), lost = step ? go(u, 0.12, 0.17) * (1 - go(u, 0.62, 0.68)) : 0, all = step ? go(u, 0.62, 0.68) : 0; let o = zplane();
  if (step) o += gr(go(u, 0.03, 0.08) * (1 - 0.55 * all), line(PZ, -3, 0, 3, 0, C.g, 9, 'opacity="0.45"') + zt([-1.35, 0], QN('/α/'), C.g, 0, -16, 26));
  o += gr(all, area(PZ, ROOT, VI, 'opacity="0.16"') + path(PZ, [...ROOT, ROOT[0]], VI, 2.5));
  // omega turns by 120 degrees
  o += gr(w, arrow(PZ, 0, 0, ...turn([1, 0], 120 * RAD * wt), VI, step ? 4 + 2.5 * during(u, 0.2, 0.55) : 4)) + (wt > 0.02 ? gr(w, path(PZ, Array.from({ length: 31 }, (_, i) => scl(turn([1, 0], 120 * RAD * wt * i / 30), 0.27)), VI, 2.5)) : '') + gr(a(0.57), zt([0.27, 0.12], '120°', VI, 27, 0, 21) + zt(OM, '/ω/', VI, 50, 36, 29) + dot(PZ, ...OM, VI, 7));
  o += gr(a(0.2), dot(PZ, 1, 0, WH, 5) + gr(1 - all, zt([1, 0], '1', WH, -4, 30, 24)));
  ROOT.forEach((z, i) => { const f = [a(0.2), s1 >= 1 ? 1 : 0, s2 >= 1 ? 1 : 0][i], g = i ? 1 - lost : 1; o += gr(a(0.2 + 0.04 * i), hollow(z, RC[i]) + (f && g > 0.01 ? gr(g, dot(PZ, ...z, RC[i], 13)) : '')) + gr(i ? (i > 1 ? a(0.96, 0.03) : a(0.79, 0.04)) : a(0.2), zt(z, RN[i], RC[i], ...RL[i])); });
  [[s1, 0], [s2, 1]].forEach(([s, i]) => { if (s > 0 && s < 1) { const z = turn(ROOT[i], 120 * RAD * s); o += path(PZ, Array.from({ length: 31 }, (_, k) => turn(ROOT[i], 120 * RAD * s * k / 30)), RC[i + 1], 4) + arrow(PZ, 0, 0, ...z, RC[i + 1], 4) + dot(PZ, ...z, RC[i + 1], 13); } });
  put(root, '.fig', svg(560, 500, o)); late(root, step, u);
}

const RAT = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5];
function drawSymmetry(root, step, u) {
  let o = zplane(), tok = ROOT.map(z => [...z]), om = [...OM]; const f0 = step ? 1 : go(u, 0.25, 0.33), fix = step ? 1 : 0;
  const s = step === 2 ? go(u, 0.55, 0.76) - go(u, 0.84, 0.97) : 0, cyc = step === 3 ? go(u, 0.24, 0.4) : 0;
  if (step === 2) { const f = z => { const c = Math.cos(Math.PI * s); return [z[0] + 0.13 * Math.sin(Math.PI * s) * Math.sign(z[1]), z[1] * c]; }; tok = [ROOT[0], f(ROOT[1]), f(ROOT[2])]; om = [OM[0] + 0.1 * Math.sin(Math.PI * s), OM[1] * Math.cos(Math.PI * s)]; }
  const mir = step === 2 ? go(u, 0.28, 0.33) : step > 2 ? 1 - go(u, 0, 0.08) : 0; o += gr(mir, line(PZ, -3, 0, 3, 0, WH, 4, 'opacity="0.55"') + line(PZ, ...ROOT[1], ...ROOT[2], C.ink3, 2, DASH));
  if (cyc) tok = ROOT.map(z => turn(z, 120 * RAD * cyc));
  ROOT.forEach((z, i) => { o += gr(f0, hollow(z, RC[i], 15) + zt(z, RN[i], RC[i], ...RL[i])); });
  if (step === 1 || step === 2) { const kp = step > 1 ? 1 - go(u, 0, 0.06) : 1, q = z => [PZ.X(z[0]), PZ.Y(z[1])], z0 = q(ROOT[0]); [[1, 0.56], [2, 0.64]].forEach(([i, t]) => { o += bend(z0, q(ROOT[i]), RC[i], i > 1 ? 12 : -12, kp * (step > 1 ? 1 : go(u, t, t + 0.06)), 4, 21); }); o += gr(kp * (step > 1 ? 1 : go(u, 0.48, 0.54)), `<path d="M${n2(z0[0] + 4)} ${n2(z0[1] + 21)} C${n2(z0[0] + 8)} ${n2(z0[1] + 54)} ${n2(z0[0] + 56)} ${n2(z0[1] + 48)} ${n2(z0[0] + 27)} ${n2(z0[1] + 18)}" fill="none" stroke="${C.g}" stroke-width="4" stroke-linecap="round"/>` + area(PX, [[20, 11], [35, 16], [25, 26]].map(q => add(z0, q)), C.g)); }
  // omega, and its conjugate in the reflection
  if (step > 1) o += gr(step > 2 ? mir : go(u, 0.5, 0.55), hollow([OM[0], -OM[1]], VI, 9) + zt([OM[0], -OM[1]], '/ω/^{2}', VI, 38, 0, 25));
  o += gr(f0, dot(PZ, ...om, VI, 8) + zt(OM, '/ω/', VI, 34, 16, 28)); if (step === 3) { const k = go(u, 0.46, 0.51); o += gr(k, hollow(OM, WH, 14 - 1.5 * go(u, 0.51, 0.56))); }
  // the rational numbers stay where they are
  RAT.forEach((x, i) => { const t = step ? 1 : x === 0 ? go(u, 0.7, 0.74) : x === 1 ? go(u, 0.75, 0.79) : go(u, 0.85 + 0.015 * i, 0.89 + 0.015 * i); o += dot(PZ, x, 0, WH, 5) + gr(t * [1, 1 - go(u, 0, 0.08), 0, go(u, 0.02, 0.08)][step], hollow([x, 0], WH, 10)); });
  o += zt([0, 0], '0', WH, -16, 32, 24) + gr(step === 1 ? 1 - go(u, 0.5, 0.56) : step === 2 ? go(u, 0, 0.05) : 1, zt([1, 0], '1', WH, -2, 34, 24));
  tok.forEach((z, i) => { o += gr(f0, dot(PZ, ...z, RC[i], 12)); });
  if (step === 3) { const w = 120 * RAD * go(u, 0.68, 0.86), k = go(u, 0.61, 0.66); if (k > 0) o += gr(k, path(PZ, Array.from({ length: 31 }, (_, i) => turn([1, 0], w * i / 30)), C.r, 3.5) + line(PZ, 0, 0, ...turn([1, 0], w), C.r, 3) + `<circle cx="${n2(PZ.X(Math.cos(w)))}" cy="${n2(PZ.Y(Math.sin(w)))}" r="9" fill="${C.r}" stroke="${C.bg}" stroke-width="3"/>`) + gr(go(u, 0.89, 0.94), path(PX, [[PZ.X(0.5) - 15, PZ.Y(H3) - 15], [PZ.X(0.5) + 15, PZ.Y(H3) + 15]], C.r, 6) + path(PX, [[PZ.X(0.5) + 15, PZ.Y(H3) - 15], [PZ.X(0.5) - 15, PZ.Y(H3) + 15]], C.r, 6)); }
  put(root, '.fig', svg(560, 500, o)); late(root, step, u);
}

/** The six permutations of the roots: name, colour, where the roots 1, 2, 3 go. */
const S3 = [['/e/', WH, [0, 1, 2]], ['(1 2 3)', VI, [1, 2, 0]], ['(1 3 2)', VI, [2, 0, 1]], ['(2 3)', C.g, [0, 2, 1]], ['(1 3)', C.o, [2, 1, 0]], ['(1 2)', C.b, [1, 0, 2]]];
/** A triangle of roots around c; its tokens are on the way (s) to where the permutation puts them. */
function tri(c, r, perm, s, { arrows = 1, names = true, tk = 13 } = {}) {
  const q = [0, 120, 240].map(d => [c[0] + r * Math.cos(d * RAD), c[1] - r * Math.sin(d * RAD)]), out = perm[0] === 1 && perm[1] === 2 ? -11 : 11; let o = area(PX, q, '#1d2336', `stroke="#39425c" stroke-width="2"`);
  q.forEach((z, i) => { const j = perm[i], two = perm[j] === i, b = q[j]; if (j !== i) o += bend(z, b, RC[i], two ? 13 : out, arrows, 3, 19); if (names) { const d = 0.36 * r + 6; o += text(z[0] + (z[0] - c[0]) / r * d, z[1] + (z[1] - c[1]) / r * d + 7, i + 1, C.ink2, 20); } });
  q.forEach((z, i) => { const b = q[perm[i]], w = Math.sin(Math.PI * s) * 0.2; o += dot(PX, lerp(z[0], b[0], s) + (b[1] - z[1]) * w, lerp(z[1], b[1], s) - (b[0] - z[0]) * w, RC[i], tk); });
  return o;
}
function drawGroup(root, step, u) {
  let o = ''; S3.forEach(([n, c, perm], i) => {
    const x = 98 + 194.4 * i, f = step ? 1 : go(u, 0.04 + 0.03 * i, 0.1 + 0.03 * i), t = 0.38 + 0.062 * i, s = step ? 1 : go(u, t, t + 0.06), h = step ? 1 : go(u, 0.79 + 0.022 * i, 0.83 + 0.022 * i);
    o += gr(f, `<rect x="${n2(x - 88)}" y="8" width="176" height="244" rx="14" fill="${c}" fill-opacity="${n2(0.07 * h)}" stroke="${c}" stroke-opacity="${n2(0.15 + 0.6 * h)}" stroke-width="2"/>` + tri([x - 6, 108], 50, perm, s, { arrows: s }) + gr(s, bare(x, 232, n, c, 27)));
  });
  put(root, '.fig', svg(1168, 260, o, null)); late(root, step, u);
}

const LF = { K: [300, 42], a: [75, 190], b: [205, 190], c: [335, 190], w: [490, 270], Q: [300, 400] }, LG = Object.fromEntries(Object.entries(LF).map(([k, q]) => [k, [q[0] + 610, q[1]]]));
const LC = { K: C.ink2, a: C.g, b: C.o, c: C.b, w: VI, Q: C.ink2 }, FN = { K: '/K/', a: QN('/α/'), b: QN('/αω/'), c: QN('/αω/^{2}'), w: QN('/ω/'), Q: QQ }, GN = { K: '{/e/}', a: '⟨(2 3)⟩', b: '⟨(1 3)⟩', c: '⟨(1 2)⟩', w: '/A/_{3}', Q: '/S/_{3}' }, KEYS = ['K', 'a', 'b', 'c', 'w', 'Q'], LE = [['K', 'a', 2], ['K', 'b', 2], ['K', 'c', 2], ['K', 'w', 3], ['a', 'Q', 3], ['b', 'Q', 3], ['c', 'Q', 3], ['w', 'Q', 2]];
function drawLattices(root, step, u) {
  const wd = k => k === 'K' || k === 'Q' ? 84 : 116, all = step ? (step > 1 ? 1 : go(u, 0.06, 0.16)) : 0, on = Object.fromEntries(KEYS.map(k => [k, 0])); let o = '';
  if (step < 1) { on.a = during(u, 0.5, 0.78); on.w = go(u, 0.79, 0.84); }
  if (step === 1) { on.w = 1 - go(u, 0, 0.05); on.K = during(u, 0.65, 0.82); on.Q = go(u, 0.83, 0.88); }
  if (step === 2) { on.Q = 1 - go(u, 0, 0.05); KEYS.forEach((k, i) => { on[k] = Math.max(on[k], during(u, 0.24 + 0.05 * i, 0.31 + 0.05 * i)); }); ['K', 'a', 'Q'].forEach((k, i) => { on[k] = Math.max(on[k], during(u, 0.58 + 0.05 * i, 0.8)); }); }
  if (step === 3) { on.w = go(u, 0.05, 0.1); ['a', 'b', 'c'].forEach(k => { on[k] = go(u, 0.48, 0.53); }); }
  const show = (k, side) => step ? (k === 'a' || k === 'w' ? 1 : all) : k === 'a' ? go(u, side ? 0.5 : 0.7, side ? 0.55 : 0.75) : k === 'w' ? go(u, side ? 0.79 : 0.92, side ? 0.84 : 0.97) : 0;
  [[LF, FN], [LG, GN]].forEach(([P, N], side) => {
    LE.forEach(([a, b, d]) => { o += edge(P[a], P[b], '#465070', 2.5, 23, all); const m = scl(add(P[a], P[b]), 0.5); o += gr(step > 1 ? at(step, u, 2, 0.83) : 0, `<circle cx="${n2(m[0])}" cy="${n2(m[1])}" r="15" fill="${C.bg}"/>` + bare(m[0], m[1] + 8, String(d), C.ink2, 23)); });
    KEYS.forEach(k => { o += pill(P[k], wd(k), N[k], LC[k], { o: show(k, side), on: on[k] * (step ? 1 : go(show(k, side), 0.5, 1)) }); });
    o += gr(step ? all : 0, text(P.a[0] - 58, 46, side ? 'subgroups of S₃' : 'fields', C.ink2, 21, 'start'));
  });
  // step 0: the roots change places, and what stays fixed is marked
  if (step < 1) { const h = go(u, 0.05, 0.1) * (1 - go(u, 0.47, 0.51)), f = go(u, 0.31, 0.36) * (1 - go(u, 0.47, 0.51)); o += pill(LG.a, 116, '/H/', C.ink2, { o: h }) + pill(LF.a, 116, '/K/^{/H/}', C.ink2, { o: f }) + gr(f, arrow(PX, 612, 190, 150, 190, C.ink3, 3)); }
  const k = step < 1 ? go(u, 0.05, 0.12) : step === 1 ? 1 - go(u, 0, 0.05) : 0;
  if (k > 0) {
    const c = [650, 316], r = 90, sw = step ? 0 : go(u, 0.52, 0.6) - go(u, 0.74, 0.79), cy = step ? 1 : go(u, 0.83, 0.92), z = i => [0, 120, 240].map(d => [c[0] + r * Math.cos(d * RAD), c[1] - r * Math.sin(d * RAD)])[i]; let g = '';
    if (cy > 0) { g += `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="#39425c" stroke-width="2" ${DASH}/>`; } else g += tri(c, r, [0, 2, 1], sw, { arrows: sw > 0 ? 1 : 0, names: false }).replace(/<circle.*$/s, '');
    [0, 1, 2].forEach(i => { let q = z(i); if (cy > 0) { const a = (120 * i + 120 * cy) * RAD; q = [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)]; } else if (i && sw > 0) { const b = z(3 - i); q = [q[0] + (i > 1 ? 1 : -1) * 16 * Math.sin(Math.PI * sw), lerp(q[1], b[1], sw)]; } g += dot(PX, ...q, RC[i], cy > 0 ? 11 : 14); });
    g += [[0, 40], [120, 25], [240, 25]].map(([d, e], i) => text(c[0] + (r + e) * Math.cos(d * RAD), c[1] - (r + e) * Math.sin(d * RAD) + 7, i + 1, C.ink2, 20)).join('');
    const fa = step ? 0 : during(u, 0.55, 0.75), fw = step ? 1 : go(u, 0.8, 0.85), w = [c[0] - 0.79 * r * 0.5, c[1] - 0.79 * r * H3];
    g += gr(fa, `<circle cx="${c[0] + r}" cy="${c[1]}" r="21" fill="none" stroke="${WH}" stroke-width="3"/>`) + gr(fw, dot(PX, ...w, VI, 7, '') + `<circle cx="${n2(w[0])}" cy="${n2(w[1])}" r="12" fill="none" stroke="${WH}" stroke-width="2.5"/>` + bare(w[0] + 28, w[1] + 18, '/ω/', VI, 27)); o += gr(k, g);
  }
  // step 2: the order is reversed
  if (step === 2) { const a = during(u, 0.55, 0.83); o += gr(a, arrow(PX, 574, 350, 574, 96, C.ink2, 4) + text(574, 80, 'larger', C.ink2, 20) + arrow(PX, 606, 96, 606, 350, C.ink2, 4) + text(608, 376, 'larger', C.ink2, 20)); }
  if (step === 3) {
    const a = go(u, 0.12, 0.18), b = go(u, 0.6, 0.66); o += gr(a, text(LG.w[0], 320, 'normal', VI, 21) + text(LF.w[0] + 14, 320, 'Galois over ℚ', VI, 21));
    [LF, LG].forEach((P, side) => { const q = ['a', 'b', 'c'].map(k => [P[k][0], P[k][1] + 25]), t = side ? go(u, 0.5, 0.56) : b; o += gr(t, `<path d="M${q[0][0] + 6} ${q[0][1]} Q${(q[0][0] + q[1][0]) / 2} ${q[0][1] + 44} ${q[1][0] - 6} ${q[1][1]} M${q[1][0] + 6} ${q[1][1]} Q${(q[1][0] + q[2][0]) / 2} ${q[1][1] + 44} ${q[2][0] - 6} ${q[2][1]}" fill="none" stroke="${WH}" stroke-width="3" stroke-linecap="round"/>`); if (u > 0.68) { const w = (u - 0.68) / 0.32 * 2, z = w % 1, i = Math.floor(w) % 2; o += gr(Math.sin(Math.PI * z), dot(PX, lerp(q[i][0] + 6, q[i + 1][0] - 6, z), q[i][1] + 88 * z * (1 - z), WH, 7)); } });
  }
  put(root, '.fig', svg(1168, 436, o)); late(root, step, u);
}

function drawQuestion(root, step, u) {
  const p = plane(660, 250, [-2.9, 2.9], [-1.1, 1.0983]), rt = [-Math.sqrt(5), -Math.SQRT2, Math.SQRT2, Math.sqrt(5)], cs = [C.o, C.g, C.g, C.o], nm = ['−√5', '−√2', '√2', '√5'], a = (x, d) => step ? go(u, x, x + (d || 0.05)) : 0, X = x => p.X(x) + 10, Y = 130; let o = line(PX, 20, Y, 660, Y, '#4a5268', 2) + dot(PX, X(0), Y, C.ink3, 5, '') + bare(X(0), Y + 32, '0', C.ink3, 23);
  const s2 = a(0.24, 0.1), s5 = a(0.38, 0.1), arc = (x, h, s, c) => { const f = go(s, 0, 0.2), pts = Array.from({ length: 41 }, (_, i) => { const t = lerp(-0.94, 0.94, i / 40); return [X(x * t), Y - h * Math.sqrt(1 - t * t) - (h > 0 ? 12 : -12)]; }); return gr(f, path(PX, pts, c, 3)); };
  o += arc(Math.SQRT2, 62, s2, C.g) + arc(Math.sqrt(5), -78, s5, C.o);
  rt.forEach((x, i) => { const five = i % 3 === 0; o += `<circle cx="${n2(X(x))}" cy="${Y}" r="14" fill="${C.bg}" stroke="${cs[i]}" stroke-width="2.5"/>` + bare(X(x), five ? Y - 28 : Y + 42, nm[i], cs[i], 26); });
  rt.forEach((x, i) => { const five = i % 3 === 0, s = five ? s5 : s2, t = x * Math.cos(Math.PI * s), y = Y - (five ? -1 : 1) * (x > 0 ? 1 : 0.55) * (five ? 90 : 74) * Math.sin(Math.PI * s); o += dot(PX, X(t), y, x > 0 ? cs[i] : (five ? '#f7b89a' : G2), 10, ''); });
  // the fields
  const T = [930, 36], B = [930, 260], M3 = [[780, 148, QN('√2'), C.g, 0.83], [930, 148, QN('√5'), C.o, 0.9], [1080, 148, QN('√10'), VI, 0.94]];
  M3.forEach(([x, y, s, c, t]) => { const k = a(t); o += edge(T, [x, y], '#465070', 2.5, 23, k) + edge([x, y], B, '#465070', 2.5, 23, k) + pill([x, y], 124, s, c, { o: k, on: k * (1 - go(u, 0.97, 1)) * 0.8 }); });
  o += gr(1 - a(0.78), mth(930, 162, '?', C.ink3, 44)) + pill(T, 84, '/K/', C.ink2) + pill(B, 84, QQ, C.ink2);
  put(root, '.fig', svg(1168, 296, o)); late(root, step, u);
}

function drawRadicals(root, step, u) {
  const F = [[140, 420], [140, 240], [140, 60]], G = F.map(q => [430, q[1]]), nm = [QQ, QN('/ω/'), '/K/'], gn = ['/S/_{3}', '/A/_{3}', '{/e/}'], cs = [C.ink2, VI, C.ink2], a = (x, d) => at(step, u, 0, x, d), b = (x, d) => at(step, u, 1, x, d), s = [a(0.05), a(0.42, 0.07), a(0.5, 0.07)], hit = step ? 0 : during(u, 0.85, 1.2); let o = '';
  const y1 = lerp(420, 240, s[1]), y2 = lerp(240, 60, s[2]);
  if (s[1] > 0.3) o += edge([140, 420], [140, y1], VI, 3); if (s[2] > 0.3) o += edge([140, 240], [140, y2], C.g, 3);
  o += pill([140, y2], 92, nm[2], cs[2], { o: s[2] }) + pill([140, y1], 116, nm[1], cs[1], { o: s[1] }) + pill(F[0], 92, nm[0], cs[0], { o: s[0] });
  o += gr(s[1], mth(158, 340, '+ √−3', VI, 30 + 4 * hit, 'start')) + gr(s[2], mth(158, 160, '+ ^{3}√2', C.g, 30 + 4 * hit, 'start'));
  const rt = a(0.75, 0.06) * (step ? 1 - go(u, 0, 0.05) : 1); if (rt > 0) o += gr(rt, RC.map((c, i) => dot(PX, 216 + 34 * i, 60, c, 11)).join('') + text(316, 67, 'all the roots', C.ink2, 21, 'start'));
  ['√/a/', '^{3}√/a/', '^{/n/}√/a/'].forEach((t, i) => { o += gr(a([0.24, 0.29, 0.34][i]) * (step ? 1 - go(u, 0, 0.05) : 1), mth(420, 190 + 90 * i, t, C.ink2, 40)); });
  if (step) {
    const k = i => go(u, 0.05 + 0.04 * i, 0.13 + 0.04 * i); [0, 1, 2].forEach(i => { const t = k(i); o += pill([lerp(140, 430, t), F[i][1]], 92, gn[i], cs[i], { o: t }); });
    o += edge(G[1], G[0], '#465070', 3, 23, k(2)) + edge(G[2], G[1], '#465070', 3, 23, k(2)); const nl = b(0.21), qt = b(0.31);
    [[330, 0], [150, 1]].forEach(([y, i]) => { o += gr(nl, text(446, y - 6, 'normal', C.ink2, 21, 'start')) + gr(qt, mth(446, y + 26, i ? '/A/_{3} &#47; {/e/} ≅ <tspan font-family="KaTeX_AMS">Z</tspan>_{3}' : '/S/_{3} &#47; /A/_{3} ≅ <tspan font-family="KaTeX_AMS">Z</tspan>_{2}', C.ink, 24, 'start')); });
  }
  put(root, '.fig', svg(620, 480, o)); late(root, step, u);
}

function drawChains(root, step, u) {
  // every quotient is a block, and the height is the logarithm of its order: the blocks multiply to the order of the group
  const ZZ = '<tspan font-family="KaTeX_AMS">Z</tspan>', k = 76, y0 = 432, w = 128, a = (x, d) => at(step, u, 0, x, d), b = (x, d) => at(step, u, 1, x, d); let o = '';
  const col3 = (x, name, bl, cuts, on, cut) => { let y = y0; const H = bl.reduce((s, q) => s + Math.log(q[1]), 0) * k; let g = `<rect x="${x - w / 2}" y="${n2(y0 - H)}" width="${w}" height="${n2(H)}" rx="8" fill="#1d2336" stroke="${C.ink3}" stroke-width="2"/>` + bare(x, y0 - H - 14, name, C.ink, 30) + bare(x, y0 + 34, '{/e/}', C.ink3, 23);
    bl.forEach(([s, n, c], i) => { const h = Math.log(n) * k, t = cut(i); y -= h; g += gr(t, `<rect x="${x - w / 2 + 3}" y="${n2(y + 3)}" width="${w - 6}" height="${n2(h - 6)}" rx="6" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="2"/>` + bare(x, y + h / 2 + 9, s, C.ink, 27)) + (cuts[i] ? gr(t, bare(x + w / 2 + 8, y + 9, cuts[i], C.ink2, 25, 'start')) : ''); }); o += gr(on, g); };
  col3(100, '/S/_{3}', [[`${ZZ}_{3}`, 3, C.g], [`${ZZ}_{2}`, 2, C.g]], ['/A/_{3}'], a(0.03), i => a(0.27 + 0.04 * i));
  col3(325, '/S/_{4}', [['/V/_{4}', 4, C.g], [`${ZZ}_{3}`, 3, C.g], [`${ZZ}_{2}`, 2, C.g]], ['/V/', '/A/_{4}'], a(0.13), i => a(0.34 + 0.04 * i));
  const x5 = 590, hA = Math.log(60) * k, red = b(0.18);
  if (step) { col3(x5, '/S/_{5}', [['', 60, C.r], [`${ZZ}_{2}`, 2, C.g]], ['/A/_{5}'], b(0.03), i => red); o += gr(red, bare(x5, y0 - hA / 2 - 4, '/A/_{5}', C.ink, 30) + text(x5, y0 - hA / 2 + 28, '60 elements', C.ink2, 19)); const s = seg(u, 0.44, 0.78); if (s > 0 && s < 1) { const y = y0 - hA * (0.5 + 0.42 * Math.sin(s * TAU * 1.5)), sh = Math.min(1, 8 * s, 8 * (1 - s)); o += gr(sh, line(PX, x5 - 92, y, x5 + 92, y, WH, 3, DASH)); } }
  put(root, '.fig', svg(740, 490, o)); late(root, step, u);
}

const ROOT5 = '1.401641879265';
const FR = [-1.67093526, 0.50550123, 1.40164188], FZ = [-0.11810392, 1.58745916];
function drawQuintic(root, step, u) {
  const p = plane(560, 390, [-2.5, 2.5], [-13, 13]), q = plane(560, 390, [-2.7, 2.7], [-1.8804, 1.8804]), f = x => x ** 5 - 6 * x + 3, a = (x, d) => at(step, u, 0, x, d); let l = '', r = '';
  const old = step < 1 ? 1 : step === 1 ? 1 - go(u, 0.18, 0.24) : 0, pen = step < 1 ? 0 : step === 1 ? go(u, 0.22, 0.28) : 1;
  if (old > 0) { let g = ''; for (let x = -2; x <= 2; x++) g += line(p, x, -14, x, 14, C.grid, 1.2) + (x ? text(p.X(x), p.Y(0) + (x === 1 ? -12 : 26), minus(x), C.ink3, 18) : ''); g += line(p, -3, 0, 3, 0, '#4a5268', 1.8) + line(p, 0, -14, 0, 14, '#4a5268', 1.8) + curve(p, f, -2.2, lerp(-2.2, 2.2, a(0.1, 0.18)), WH, 4) + FR.map((x, i) => gr(a(0.32 + 0.05 * i), dot(p, x, 0, VI, 11))).join(''); l += gr(old, g); }
  // the five roots, and the reflection that swaps two of them
  r += line(q, -4, 0, 4, 0, '#4a5268', 1.8) + line(q, 0, -4, 0, 4, '#4a5268', 1.8) + gr(a(0.74), line(q, -4, 0, 4, 0, WH, 4, 'opacity="0.5"')) + FR.map((x, i) => gr(a(0.34 + 0.05 * i), dot(q, x, 0, VI, 12))).join('');
  const s = a(0.79, 0.13), pr = a(0.57), z = [q.X(FZ[0]), q.Y(FZ[1])], zb = [z[0], q.Y(-FZ[1])]; r += gr(pr, [z, zb].map(w => `<circle cx="${n2(w[0])}" cy="${n2(w[1])}" r="15" fill="none" stroke="${C.ink3}" stroke-width="2.5"/>`).join('')) + gr(a(0.76), link(z, zb, C.ink2, 3, { r: 22, bend: 26, head: true }) + link(zb, z, C.ink2, 3, { r: 22, bend: 26, head: true }));
  [[z, zb, C.o], [zb, z, C.b]].forEach(([w, v, c], i) => { r += gr(pr, dot(PX, w[0] + (i ? -1 : 1) * 26 * Math.sin(Math.PI * s), lerp(w[1], v[1], s), c, 12)); });
  if (pen > 0) {
    // the swap is carried round by the five-cycle: one pair of neighbours after the other
    const c = [280, 180], R = 128, P = i => [c[0] + R * Math.cos((126 - 72 * i) * RAD), c[1] - R * Math.sin((126 - 72 * i) * RAD)], cl = [C.o, C.b, VI, VI, VI], w = step > 1 ? 4 : 4 * seg(u, 0.56, 0.78), n = Math.min(3, Math.floor(w)), sh = step > 1 ? 4 : n + ease(clamp((w - n) / 0.8)); let g = '';
    const done = step > 1 ? 1 : go(u, 0.8, 0.85); g += `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#39425c" stroke-width="2" ${DASH}/>`;
    if (done > 0) for (let i = 0; i < 5; i++) g += gr(done, line(PX, ...P(i), ...P(i + 2), '#6a62b8', 2.5));
    for (let i = 0; i <= 4; i++) g += gr(step > 1 ? 1 : i === 0 ? go(u, 0.3, 0.35) : go(sh, i - 0.3, i), line(PX, ...P(i), ...P(i + 1), WH, 6));
    g += gr(step > 1 ? 1 : go(u, 0.36, 0.42), Array.from({ length: 5 }, (_, i) => { const m0 = (126 - 72 * i - 24) * RAD, m1 = m0 - 24 * RAD, rr = R + 32, pt = m => [c[0] + rr * Math.cos(m), c[1] - rr * Math.sin(m)]; return link(pt(m0), pt(m1), C.ink2, 3, { r: 0, bend: 5, head: true }); }).join(''));
    // step 2: more of the permutations, swap after swap, there and back
    const SW = [0, 2, 1, 3, 3, 1, 2, 0], swap = (c, k) => c.map(x => x === k ? k + 1 : x === k + 1 ? k : x), v = step === 2 ? 8 * clamp((u - 0.04) / 0.92) : 0, j = Math.min(7, Math.floor(v)), t = ease(clamp((v - j) / 0.85));
    let now = [4, 0, 1, 2, 3]; for (let k = 0; k < j; k++) now = swap(now, SW[k]); const next = swap(now, SW[j]);
    for (let i = 0; i < 5; i++) { let z = P(i + sh); if (step === 2) { const A = P(now[i]), B = P(next[i]), h = 0.22 * Math.sin(Math.PI * t); z = [lerp(A[0], B[0], t) - (B[1] - A[1]) * h, lerp(A[1], B[1], t) + (B[0] - A[0]) * h]; } g += dot(PX, ...z, cl[i], 15); }
    l += gr(pen, g + text(280, 376, done > 0.5 ? 'all 120 permutations of the roots' : 'a power of the five-cycle puts the two swapped roots side by side', C.ink2, 18));
  }
  if (old > 0) l += gr(old, mth(24, 40, '/y/ = /f/(/x/)', C.ink2, 25, 'start')); r += text(24, 38, 'the complex plane', C.ink2, 19, 'start');
  figs(root, svg(560, 390, l), svg(560, 390, r)); say(root, '.rd-d', step < 3 ? '' : ROOT5.slice(0, 2 + Math.round(12 * seg(u, 0.12, 0.32)))); late(root, step, u);
}

function drawCourse(root, step, u) {
  // the card of chapter one and the roots of x^3 - 2 go through the same symmetries
  const c = [330, 118], d = [838, 118], r = 84, V = 0.866, mv = (a, b) => go(u, a, b); let o = '';
  const one = (q, t1, t2, card) => { const a = 120 * RAD * t1, f = Math.cos(Math.PI * t2); return [0, 120, 240].map(z => { const x = r * Math.cos(z * RAD + a), y = r * Math.sin(z * RAD + a); return card ? [q[0] + x, q[1] - y * f] : [q[0] + x, q[1] - y * f]; }); };
  const k1 = go(u, 0.02, 0.07), k2 = go(u, 0.3, 0.35), t = [mv(0.17, 0.22), mv(0.23, 0.29)], s = [mv(0.36, 0.42), mv(0.44, 0.51)], A = one(c, t[0], t[1], true), B = one(d, s[0], s[1], false);
  o += gr(k1, area(PX, A, '#2a3358', `stroke="${WH}" stroke-width="3" stroke-linejoin="round"`) + A.map((q, i) => dot(PX, ...q, RC[i], 14)).join('') + text(c[0] - 130, 124, 'a triangle', C.ink2, 22, 'end'));
  o += gr(k2, line(PX, d[0] - 130, d[1], d[0] + 130, d[1], '#4a5268', 1.8) + line(PX, d[0], 8, d[0], 228, '#4a5268', 1.8) + `<circle cx="${d[0]}" cy="${d[1]}" r="${r}" fill="none" stroke="#39425c" stroke-width="2" ${DASH}/>` + B.map((q, i) => dot(PX, ...q, RC[i], 14)).join('') + mth(d[0] + 160, 126, '/x/^{3} = 2', C.ink2, 26, 'start'));
  o += gr(go(u, 0.44, 0.49), mth(584, 112, '/S/_{3}', WH, 40) + text(584, 146, 'six symmetries', C.ink2, 20));
  put(root, '.fig', svg(1168, 236, o, null)); root.querySelectorAll('.chips span').forEach((n, i) => { n.style.opacity = n2(0.15 + 0.85 * go(u, 0.5 + 0.018 * i, 0.55 + 0.018 * i)); }); root.querySelector('.idea').style.opacity = n2(go(u, 0.6, 0.66));
}

const QF = s => R`\mathbb{Q}(${s})`, QB = R`\mathbb{Q}`;
const fig = w => `<div class="col" style="width:${w}px"><div class="fig"></div></div>`;
/** Blocks that take turns in one place, so that nothing moves when they change: pairs of attributes and content. */
const turns = (...x) => `<div style="display:grid;align-items:center">${x.map(([at, h]) => `<div ${at} style="grid-area:1/1">${h}</div>`).join('')}</div>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(9, 'Field extensions<br>and Galois theory', 'Why equations of degree five have no general formula', 'Abstract Algebra'),
    steps: [{ anim: true, say: 'Welcome to the last class of this course. Equations of degree two, three and four have formulas for their roots. For degree five, nobody could find one, and the reason turned out to be a group. We start with a smaller equation: x cubed equals two.' }],
  },
  {
    id: 'plane', chapter: 'Growing a field', draw: drawPlane,
    html: head(1, 'Growing a field') + `<div class="cols">${fig(600)}<div class="col grow">
        <div data-at="0:0.62">${M(R`${QF(R`\sqrt2`)} = \{\,a + b\sqrt2 : a, b \in ${QB}\,\}`)}</div>
        ${turns(['data-s="1" data-u="2"', `${M(R`(1 + \sqrt2)^2 = 3 + 2\sqrt2`)}<div data-at="1:0.52" style="margin-top:22px">${M(R`\frac{1}{1 + \sqrt2} = -1 + \sqrt2`)}</div>`],
          ['data-s="2"', `<div data-at="2:0.53">${card('Definition · degree', M(R`[K : F] = \dim_F K`) + `<p class="center small soft">the dimension of ${m('K')} as a vector space over its subfield ${m('F')}</p>`, 'thm')}</div>` + `<div data-at="2:0.86" style="margin-top:18px">${M(R`[${QF(R`\sqrt2`)} : ${QB}] = 2`)}</div>`])}</div></div>`,
    steps: [
      { anim: true, say: 'Start with the rational numbers, and put in root two. We want to add, subtract, multiply and divide. So we need every number ay plus b root two, with ay and b rational. And that is enough.' },
      { anim: true, say: 'Take one plus root two. Its square is three plus two root two, and its inverse is minus one plus root two. Both have the same form again.' },
      { anim: true, say: 'The new field is a vector space over the rationals, a plane, with the basis one and root two. Its dimension is called the degree of the extension. Here it is two.' },
    ],
  },
  {
    id: 'cubic', chapter: 'The cube root of two', draw: drawCubic,
    html: head(1, 'The cube root of two') + `<div class="cols">${fig(560)}<div class="col grow">
        ${M(R`\textcolor{${C.g}}{\alpha} = \sqrt[3]{2}, \qquad \alpha^3 = 2`)}
        <div data-at="0:0.22">${M(R`${QF(R`\alpha`)} = \{\,a + b\alpha + c\alpha^2 : a, b, c \in ${QB}\,\}`, 24)}</div>
        <div data-s="1" data-at="1:0.08">${card('Theorem', M(R`[F(\alpha) : F] = \deg m_\alpha`) + `<p class="center small soft">${m(R`\alpha`)} algebraic over ${m('F')}; ${m(R`m_\alpha`)} monic in ${m('F[x]')}, of least degree with ${m(R`m_\alpha(\alpha) = 0`)}</p>`, 'thm')}</div>
        <div data-s="1" data-at="1:0.5">${M(R`m_\alpha = x^3 - 2 \;\text{ over } ${QB}, \qquad [${QF(R`\alpha`)} : ${QB}] = 3`, 24)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now put in alpha, the real cube root of two. We need one, alpha, and alpha squared. Each time we multiply by alpha, we go to the next axis. But alpha cubed is two, and we are back on the first one.' },
      { anim: true, say: 'To find a degree, look for the minimal polynomial: the monic polynomial of least degree, with rational coefficients, that has alpha as a root. Here it is x cubed minus two, which is irreducible by Eisenstein\'s criterion. Its degree, three, is the degree of the field.' },
    ],
  },
  {
    id: 'tower', chapter: 'The tower law', draw: drawTower,
    html: head(2, 'The tower law') + `<div class="cols">${fig(660)}<div class="col grow">
        <div data-at="0:0.28">${M(R`\sqrt3 \notin ${QF(R`\sqrt2`)}`)}</div>
        <div data-at="0:0.9">${M(R`[${QF(R`\sqrt2, \sqrt3`)} : ${QB}] = 2 \cdot 2 = 4`)}</div>
        <div data-s="1">${card('Theorem · tower law', M(R`[L : F] = [L : K]\,[K : F]`) + `<p class="center small soft">for finite extensions ${m(R`F \subseteq K \subseteq L`)}</p>`, 'thm')}</div>
        <div data-s="1" data-at="1:0.56">${card('Consequence', `<p>${m('[K : F]')} divides ${m('[L : F]')}.</p>`, 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Fields can be stacked. First put in root two, then root three, which is not there yet. Each step has degree two. Now multiply the two bases. The four products are a basis of the top field, so its degree is two times two, four.' },
      { anim: true, say: 'This is the tower law: in a tower of finite extensions, the degrees multiply. So the degree of every field in between divides the degree of the top field.' },
    ],
  },
  {
    id: 'compass', chapter: 'Ruler and compass', draw: drawCompass,
    html: head(2, 'Ruler and compass') + `<div class="cols">${fig(640)}<div class="col grow" style="gap:12px">
        <div data-at="0:0.24">${card('The equation for a new point', `<p>from two lines: degree 1</p><p>from a circle: degree 1 or 2</p>`)}</div>
        <div data-at="0:0.58">${M(R`${QB} \;\overset{2}{\subset}\; ${QF(R`\sqrt2`)} \;\overset{2}{\subset}\; ${QF(R`\sqrt[4]2`)}`)}</div>
        <div data-at="0:0.8">${card('Theorem', `<p>If the number ${m('z')} is constructible, then ${m(R`[${QF('z')} : ${QB}]`)} is a power of ${m('2')}.</p>`, 'thm')}</div>
        <div data-s="1" data-at="1:0.45">${M(R`[${QF(R`\sqrt[3]2`)} : ${QB}] = \textcolor{${C.r}}{3} \;\text{ does not divide }\; 2^k`, 24)}</div>
        <div data-s="1" data-at="1:0.93">${card('Warning', '<p class="small">The converse is false, already for degree 4.</p>', 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Take ruler and compass, and the points zero and one. New points are where lines and circles meet, so each step solves equations of degree one or two. Here is root two, and from it, the fourth root of two. The degree of the whole tower is always a power of two.' },
      { anim: true, say: 'The Greeks wanted to double a cube. If the volume goes from one to two, the new edge is alpha. Its degree is three, and three does not divide any power of two. So the construction is impossible. For the same reason, you cannot trisect an angle of sixty degrees.' },
    ],
  },
  {
    id: 'splitting', chapter: 'The splitting field', draw: drawSplitting,
    html: head(3, 'The splitting field') + `<div class="cols">${fig(560)}<div class="col grow">
        ${M(R`x^3 - 2 = 0: \quad \textcolor{${C.g}}{\alpha},\ \; \textcolor{${C.o}}{\alpha\omega},\ \; \textcolor{${C.b}}{\alpha\omega^2}`)}
        <div data-at="0:0.35">${M(R`\textcolor{${C.acc}}{\omega} = e^{2\pi i/3}, \qquad \omega^3 = 1`)}</div>
        <div data-s="1" data-at="1:0.3">${M(R`\omega^2 + \omega + 1 = 0, \qquad \omega \notin ${QF(R`\alpha`)}`)}</div>
        <div data-s="1" data-at="1:0.62">${card('The splitting field', M(R`K = ${QF(R`\alpha, \omega`)}`) + M(R`[K : ${QB}] = 3 \cdot 2 = 6`), 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Back to x cubed equals two. In the complex plane it has three roots. Let omega be the cube root of one at one hundred and twenty degrees. Multiply alpha by omega, and you get the second root. Once more, and you have the third.' },
      { anim: true, say: 'Q of alpha is real, so two roots are missing. Put in omega. It is not real, and it satisfies a quadratic equation, so this step has degree two. The result, K, is the splitting field: the smallest field with all the roots. Its degree is three times two, six.' },
    ],
  },
  {
    id: 'symmetry', chapter: 'Symmetries of a field', draw: drawSymmetry,
    html: head(3, 'Symmetries of a field') + `<div class="cols">${fig(560)}<div class="col grow">
        ${card('Automorphism of K', `<div data-at="0:0.32">${M(R`\sigma\colon K \to K \;\text{ bijective}`)}</div><div data-at="0:0.54">${M(R`\sigma(x + y) = \sigma(x) + \sigma(y)`, 24)}${M(R`\sigma(xy) = \sigma(x)\,\sigma(y)`, 24)}</div>`, 'thm')}
        ${turns(['data-s="1" data-u="3" data-at="1:0.3"', M(R`\sigma(\alpha)^3 = \sigma(\alpha^3) = \sigma(2) = 2`)], ['data-s="3"', M(R`\sigma: \quad \alpha \mapsto \alpha\omega, \quad \omega \mapsto \omega`)])}
        ${turns(['data-s="2" data-u="3"', M(R`\tau: \quad \alpha \mapsto \alpha, \quad \omega \mapsto \omega^2`)], ['data-s="3" data-at="3:0.62"', card('Common mistake', '<p>This is not a rotation of the plane: the number 1 must stay.</p>', 'bad')])}</div></div>`,
    steps: [
      { anim: true, say: 'Now comes the idea of Galwah. A symmetry of K is a one to one map of K onto itself that respects sums and products. It fixes zero and one, and so every rational number.' },
      { anim: true, say: 'And the roots? The cube of alpha is two, and two stays fixed. So the cube of its image is also two. A root can only go to a root.' },
      { anim: true, say: 'Here is one symmetry, complex conjugation. It reflects the plane in the real axis. Alpha stays, and the other two roots change places. Do it twice, and everything is back.' },
      { anim: true, say: 'Here is another. It carries each root to the next, and it fixes omega. But it is not a rotation of the plane: that would move the number one.' },
    ],
  },
  {
    id: 'galois', chapter: 'The Galois group', draw: drawGroup,
    html: head(3, 'The Galois group') + `<div class="stack tight" style="justify-content:flex-start;padding-top:8px"><div class="fig"></div>
        <div data-u="1" data-gone data-at="0:0.08">${M(R`\text{the roots:}\quad 1 = \textcolor{${C.g}}{\alpha}, \quad 2 = \textcolor{${C.o}}{\alpha\omega}, \quad 3 = \textcolor{${C.b}}{\alpha\omega^2}`)}</div>
        <div data-u="1" data-gone data-at="0:0.86">${M(R`\operatorname{Gal}(K/${QB}) \cong S_3`, 34)}</div>
        <div data-s="1" data-gone>${M(R`|\operatorname{Aut}(K/F)| \le [K : F], \qquad \text{equal: } K/F \text{ is \textbf{Galois}}`)}</div>
        <div data-s="1" data-gone class="two"><div data-at="1:0.51">${card('Galois', M(R`K = ${QF(R`\alpha, \omega`)}: \quad \text{degree } 6, \; 6 \text{ symmetries}`, 24) + '<p class="center small soft">Finite over ℚ: Galois exactly if it is a splitting field.</p>', 'ok')}</div><div data-at="1:0.69">${card('Not Galois', M(R`${QF(R`\alpha`)}: \quad \text{degree } 3, \; 1 \text{ symmetry}`, 24) + '<p class="center small soft">The other two roots are missing.</p>', 'bad')}</div></div></div>`,
    steps: [
      { anim: true, say: 'The symmetries form a group, the Galwah group of K over Q. Each one is decided by where the three roots go, so there are at most six. All six occur: the group is S three.' },
      { anim: true, say: 'A finite extension never has more symmetries than its degree. If the two numbers are equal, we call it a Galwah extension. K has degree six and six symmetries. But Q of alpha has degree three and only one symmetry: the other two roots are missing.' },
    ],
  },
  {
    id: 'lattices', chapter: 'The fundamental theorem', draw: drawLattices,
    html: head(4, 'The fundamental theorem') + `<div class="stack" style="gap:24px"><div class="fig"></div>
        <div style="display:grid;height:56px"><div data-u="1" data-at="0:0.14" style="grid-area:1/1">${M(R`K^H = \{\, x \in K : \sigma(x) = x \;\text{ for all }\; \sigma \in H \,\}`)}</div>
        <div data-s="2" style="grid-area:1/1"><div class="center" style="padding-top:10px"><span data-at="2:0.1">${m(R`G = \operatorname{Gal}(K/${QB}): \qquad E \longleftrightarrow H = \operatorname{Gal}(K/E)`)}</span><span data-at="2:0.83">${m(R`, \qquad [E : ${QB}] = [G : H], \qquad [K : E] = |H|`)}</span></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Take a subgroup H, and collect the numbers in K that it fixes. They form a field, the fixed field of H. The swap of roots two and three fixes alpha, and its field is Q of alpha. The three-cycles fix omega, and give the field Q of omega.' },
      { anim: true, say: 'Now do it for every subgroup. On the left are the fields, on the right the subgroups, with the largest at the bottom. The trivial group fixes all of K, and the whole group fixes only Q.' },
      { anim: true, say: 'This is the fundamental theorem. For a finite Galwah extension, subgroups and fields in between match one to one, and the order is reversed: a larger group has a smaller field. The degree of the field is the index of the group.' },
      { anim: true, say: 'The group A three is normal, and so its field is Galwah over Q. The three small groups are not normal: the symmetries of K carry their fields to one another.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="stack tight">
        ${card('Question', `<p>${m('(x^2 - 2)(x^2 - 5)')}: how many symmetries does its splitting field ${m('K')} have? Which fields lie strictly between ${m(QB)} and ${m('K')}?</p>`)}
        <div class="fig"></div>
        <div data-s="1" data-at="1:0.53">${M(R`[K : ${QB}] = 4 = |G|, \qquad G \cong V_4, \qquad \sqrt{10} = \sqrt2 \cdot \sqrt5`)}</div></div>`,
    steps: [
      { say: 'Your turn. Take x squared minus two, times x squared minus five. How many symmetries does its splitting field have? Which fields lie strictly between Q and that field? Pause the video to try it.' },
      { anim: true, say: 'There are four roots, but not twenty-four symmetries. Root two can only go to plus or minus root two, and root five to plus or minus root five. That gives four, and all four occur. Three subgroups have order two. Their fields are Q of root two, of root five, and of root ten.' },
    ],
  },
  {
    id: 'radicals', chapter: 'Solvable by radicals', draw: drawRadicals,
    html: head(5, 'Solvable by radicals') + `<div class="cols">${fig(620)}<div class="col grow" style="gap:10px">
        <div data-at="0:0.13">${M(R`x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`)}</div>
        <div data-at="0:0.58">${card('Solvable by radicals', `<p>All roots lie in a tower of fields, where each step puts in one radical: ${m(R`K_{i+1} = K_i(a)`)} with ${m(R`a^n \in K_i`)}.</p>`)}</div>
        <div data-s="1" data-at="1:0.1">${card('Solvable group', `<p>A chain from ${m(R`\{e\}`)} to ${m('G')}, each group normal in the next, all quotients abelian.</p>`)}</div>
        <div data-s="1" data-at="1:0.62">${card('Theorem · Galois', `<p>${m(R`f \in ${QB}[x]`)} is solvable by radicals if and only if its Galois group is solvable.</p>`, 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now to the formulas. They use the four operations and radicals: square roots, cube roots, and so on. Each radical adds a step to a tower of fields. A polynomial is solvable by radicals if such a tower contains all its roots. For x cubed minus two, two radicals are enough.' },
      { anim: true, say: 'The tower of fields becomes a chain of groups. Each one is normal in the next, and each quotient is abelian. A finite group with such a chain is called solvable. Galwah proved: a polynomial over Q is solvable by radicals exactly when its Galwah group is solvable.' },
    ],
  },
  {
    id: 'chains', chapter: 'Where the chain stops', draw: drawChains,
    html: head(5, 'Where the chain stops') + `<div class="cols">${fig(740)}<div class="col grow">
        <div data-at="0:0.5">${card('Degree up to 4', `<p>The Galois group is a subgroup of ${m('S_4')}, so it is solvable.</p>`, 'ok')}</div>
        <div data-s="1" data-at="1:0.44">${card('A₅', `<p>60 elements, not abelian, and simple: no normal subgroup in between.</p>`, 'bad')}</div>
        <div data-s="1" data-at="1:0.83">${M(R`S_5 \;\text{ is not solvable}`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'S three is solvable, and so is S four. All these quotients are abelian. Subgroups of solvable groups are solvable. That is why every equation up to degree four can be solved by radicals.' },
      { anim: true, say: 'S five is different. It contains A five, with sixty elements. This group is simple, so it has no normal subgroup in between, and it is not abelian. So S five is not solvable.' },
    ],
  },
  {
    id: 'quintic', chapter: 'A quintic without a formula', draw: drawQuintic,
    html: head(5, 'A quintic without a formula') + `<div class="stack tight" style="gap:18px;justify-content:flex-start"><div style="display:flex;gap:48px"><div class="fig"></div><div class="fig"></div></div>
        <div data-u="1" data-gone data-at="0:0.05">${M(R`f = x^5 - 6x + 3`)}</div>
        <div data-s="1" data-u="2" data-gone class="center" style="padding-top:12px">${[[0.05, R`f \text{ irreducible}`], [0.24, R`\;\Rightarrow\; 5 \text{ divides } |G|`], [0.42, R`\;\Rightarrow\; \text{a 5-cycle}`], [0.8, R`\qquad \text{5-cycle and swap} \;\Rightarrow\; G = S_5`]].map(([t, x]) => `<span data-at="1:${t}" style="margin:0 4px">${m(x)}</span>`).join('')}</div>
        <div data-s="2" data-gone class="two"><div>${card('Theorem', `<p>${m('x^5 - 6x + 3')} is not solvable by radicals over ${m(QB)}. So there is no general formula in radicals for degree 5.</p>`, 'thm', 'style="height:100%"')}</div><div data-s="3">${card('What it does not say', `<p>The roots exist: <span class="rd-d" style="font-variant-numeric:tabular-nums"></span> …</p><p data-at="3:0.36">And ${m('x^5 - 2')} is solvable by radicals.</p>`, 'warn', 'style="height:100%"')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Take x to the fifth, minus six x, plus three. The graph crosses the axis three times, so three roots are real. The other two are complex conjugates. So conjugation swaps two roots, and fixes the other three.' },
      { anim: true, say: 'The polynomial is irreducible, again by Eisenstein. So five divides the order of the group, and by Koshy\'s theorem there is a five-cycle. Carry the swap round with the cycle, and you get the swap of every pair of neighbours. These make all permutations, so the group is S five.' },
      { anim: true, say: 'The roots of this polynomial cannot be written with rational numbers, the four operations and radicals. So no formula of that kind solves every equation of degree five.' },
      { anim: true, say: 'But the roots exist, and a computer finds them easily. Some quintics, such as x to the fifth minus two, are solvable by radicals. What does not exist is a general formula.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(6, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`[L : F] = [L : K]\,[K : F], \qquad [F(\alpha) : F] = \deg m_\alpha`)}<p>With ruler and compass, only degrees that are powers of 2: the cube cannot be doubled.</p></div>
        <div data-s="1" class="card">${M(R`E \longleftrightarrow \operatorname{Gal}(K/E), \qquad [E : F] = [G : \operatorname{Gal}(K/E)]`)}<p>${m('K/F')} finite and Galois: fields in between and subgroups, in reverse order.</p></div>
        <div data-s="2" class="card">${M(R`f \text{ solvable by radicals} \iff \operatorname{Gal}(f) \text{ solvable}`)}<p>${m('x^5 - 6x + 3')} has the group ${m('S_5')}, and that is not solvable.</p></div></div>`,
    steps: [
      { say: 'An extension has a degree, and in a tower the degrees multiply. That is why a cube cannot be doubled with ruler and compass.' },
      { say: 'The symmetries of a Galwah extension form a group, and its subgroups match the fields in between, in reverse order.' },
      { say: 'A polynomial is solvable by radicals exactly when its group is solvable. Arbel proved in eighteen twenty-four that degree five has no general formula. Galwah, who died at twenty, found the reason.' },
    ],
  },
  {
    id: 'course', chapter: 'The end of the course', draw: drawCourse,
    html: head(6, 'The end of the course') + `<div class="stack" style="gap:14px"><div class="fig"></div><div class="chips" style="padding:6px 40px"><span>Groups</span><span>Subgroups</span><span>Permutations</span><span>Lagrange’s theorem</span><span>Homomorphisms</span><span>Group actions</span><span>Rings</span><span>Polynomials</span><span style="border-color:${C.g}">Fields and Galois theory</span></div>
        <div class="idea">${card('', '<p class="center">Nine chapters, one idea: to understand a structure, study the maps that preserve it.</p>', 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'That is the end of the course. It began with a triangle and its six symmetries. It ends with three roots at the corners of a triangle, and six symmetries. In between, one idea did the work: to understand a structure, study the maps that preserve it. Try the exercises below, and thank you for watching.' },
    ],
  },
];
SCENES.spelt = { 'S three': 'S₃', 'S four': 'S₄', 'S five': 'S₅', 'A three': 'A₃', 'A five': 'A₅' };
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/abstract-algebra/fields-galois'] = { scenes: SCENES, ...{"duration":490.467,"steps":[{"scene":0,"step":0,"start":0.0,"end":16.0333},{"scene":1,"step":0,"start":16.0333,"end":29.1},{"scene":1,"step":1,"start":29.1,"end":38.6333},{"scene":1,"step":2,"start":38.6333,"end":49.2},{"scene":2,"step":0,"start":49.2,"end":63.5},{"scene":2,"step":1,"start":63.5,"end":80.1},{"scene":3,"step":0,"start":80.1,"end":96.3667},{"scene":3,"step":1,"start":96.3667,"end":105.9},{"scene":4,"step":0,"start":105.9,"end":122.3333},{"scene":4,"step":1,"start":122.3333,"end":139.8},{"scene":5,"step":0,"start":139.8,"end":155.4333},{"scene":5,"step":1,"start":155.4333,"end":174.0667},{"scene":6,"step":0,"start":174.0667,"end":185.6333},{"scene":6,"step":1,"start":185.6333,"end":195.4667},{"scene":6,"step":2,"start":195.4667,"end":207.9},{"scene":6,"step":3,"start":207.9,"end":217.0},{"scene":7,"step":0,"start":217.0,"end":228.6667},{"scene":7,"step":1,"start":228.6667,"end":244.4333},{"scene":8,"step":0,"start":244.4333,"end":260.3667},{"scene":8,"step":1,"start":260.3667,"end":271.8333},{"scene":8,"step":2,"start":271.8333,"end":285.5667},{"scene":8,"step":3,"start":285.5667,"end":295.3333},{"scene":9,"step":0,"start":295.3333,"end":310.0333},{"scene":9,"step":1,"start":310.0333,"end":328.7333},{"scene":10,"step":0,"start":328.7333,"end":347.6333},{"scene":10,"step":1,"start":347.6333,"end":364.6},{"scene":11,"step":0,"start":364.6,"end":377.4},{"scene":11,"step":1,"start":377.4,"end":390.3667},{"scene":12,"step":0,"start":390.3667,"end":404.8333},{"scene":12,"step":1,"start":404.8333,"end":421.9333},{"scene":12,"step":2,"start":421.9333,"end":431.8333},{"scene":12,"step":3,"start":431.8333,"end":443.3333},{"scene":13,"step":0,"start":443.3333,"end":450.9},{"scene":13,"step":1,"start":450.9,"end":457.0667},{"scene":13,"step":2,"start":457.0667,"end":469.9333},{"scene":14,"step":0,"start":469.9333,"end":490.4667}],"cues":[[0.3,2.96,"Welcome to the last class of this course."],[2.96,7.51,"Equations of degree two, three and four have formulas for their roots."],[7.51,12.48,"For degree five, nobody could find one, and the reason turned out to be a group."],[12.48,16.03,"We start with a smaller equation: x cubed equals two."],[16.33,19.7,"Start with the rational numbers, and put in root two."],[19.7,23.39,"We want to add, subtract, multiply and divide."],[23.39,27.78,"So we need every number a plus b root two, with a and b rational."],[27.78,29.1,"And that is enough."],[29.4,31.44,"Take one plus root two."],[31.44,36.72,"Its square is three plus two root two, and its inverse is minus one plus root two."],[36.72,38.63,"Both have the same form again."],[38.93,44.45,"The new field is a vector space over the rationals, a plane, with the basis one and root two."],[44.45,47.68,"Its dimension is called the degree of the extension."],[47.68,49.2,"Here it is two."],[49.5,52.93,"Now put in alpha, the real cube root of two."],[52.93,56.16,"We need one, alpha, and alpha squared."],[56.16,60.1,"Each time we multiply by alpha, we go to the next axis."],[60.1,63.5,"But alpha cubed is two, and we are back on the first one."],[63.8,71.61,"To find a degree, look for the minimal polynomial: the monic polynomial of least degree, with rational coefficients, that has alpha as a root."],[71.61,76.8,"Here it is x cubed minus two, which is irreducible by Eisenstein's criterion."],[76.8,80.1,"Its degree, three, is the degree of the field."],[80.4,82.27,"Fields can be stacked."],[82.27,86.54,"First put in root two, then root three, which is not there yet."],[86.54,88.75,"Each step has degree two."],[88.75,91.27,"Now multiply the two bases."],[91.27,96.37,"The four products are a basis of the top field, so its degree is two times two, four."],[96.67,101.55,"This is the tower law: in a tower of finite extensions, the degrees multiply."],[101.55,105.9,"So the degree of every field in between divides the degree of the top field."],[106.2,109.53,"Take ruler and compass, and the points zero and one."],[109.53,115.43,"New points are where lines and circles meet, so each step solves equations of degree one or two."],[115.43,119.17,"Here is root two, and from it, the fourth root of two."],[119.17,122.33,"The degree of the whole tower is always a power of two."],[122.63,125.11,"The Greeks wanted to double a cube."],[125.11,129.12,"If the volume goes from one to two, the new edge is alpha."],[129.12,133.27,"Its degree is three, and three does not divide any power of two."],[133.27,135.73,"So the construction is impossible."],[135.73,139.8,"For the same reason, you cannot trisect an angle of sixty degrees."],[140.1,142.59,"Back to x cubed equals two."],[142.59,145.41,"In the complex plane it has three roots."],[145.41,149.59,"Let omega be the cube root of one at one hundred and twenty degrees."],[149.59,153.15,"Multiply alpha by omega, and you get the second root."],[153.15,155.43,"Once more, and you have the third."],[155.73,159.04,"Q of alpha is real, so two roots are missing."],[159.04,160.64,"Put in omega."],[160.64,165.91,"It is not real, and it satisfies a quadratic equation, so this step has degree two."],[165.91,170.94,"The result, K, is the splitting field: the smallest field with all the roots."],[170.94,174.07,"Its degree is three times two, six."],[174.37,176.88,"Now comes the idea of Galois."],[176.88,182.21,"A symmetry of K is a one to one map of K onto itself that respects sums and products."],[182.21,185.63,"It fixes zero and one, and so every rational number."],[185.93,187.35,"And the roots?"],[187.35,190.75,"The cube of alpha is two, and two stays fixed."],[190.75,193.53,"So the cube of its image is also two."],[193.53,195.47,"A root can only go to a root."],[195.77,198.97,"Here is one symmetry, complex conjugation."],[198.97,201.78,"It reflects the plane in the real axis."],[201.78,205.39,"Alpha stays, and the other two roots change places."],[205.39,207.9,"Do it twice, and everything is back."],[208.2,209.71,"Here is another."],[209.71,213.12,"It carries each root to the next, and it fixes omega."],[213.12,217.0,"But it is not a rotation of the plane: that would move the number one."],[217.3,221.28,"The symmetries form a group, the Galois group of K over Q."],[221.28,225.91,"Each one is decided by where the three roots go, so there are at most six."],[225.91,228.67,"All six occur: the group is S₃."],[228.97,232.76,"A finite extension never has more symmetries than its degree."],[232.76,236.47,"If the two numbers are equal, we call it a Galois extension."],[236.47,239.46,"K has degree six and six symmetries."],[239.46,244.43,"But Q of alpha has degree three and only one symmetry: the other two roots are missing."],[244.73,248.68,"Take a subgroup H, and collect the numbers in K that it fixes."],[248.68,251.78,"They form a field, the fixed field of H."],[251.78,256.68,"The swap of roots two and three fixes alpha, and its field is Q of alpha."],[256.68,260.37,"The three-cycles fix omega, and give the field Q of omega."],[260.67,262.9,"Now do it for every subgroup."],[262.9,267.52,"On the left are the fields, on the right the subgroups, with the largest at the bottom."],[267.52,271.83,"The trivial group fixes all of K, and the whole group fixes only Q."],[272.13,274.39,"This is the fundamental theorem."],[274.39,282.91,"For a finite Galois extension, subgroups and fields in between match one to one, and the order is reversed: a larger group has a smaller field."],[282.91,285.57,"The degree of the field is the index of the group."],[285.87,290.17,"The group A₃ is normal, and so its field is Galois over Q."],[290.17,295.33,"The three small groups are not normal: the symmetries of K carry their fields to one another."],[295.63,296.97,"Your turn."],[296.97,301.33,"Take x squared minus two, times x squared minus five."],[301.33,304.65,"How many symmetries does its splitting field have?"],[304.65,308.18,"Which fields lie strictly between Q and that field?"],[308.18,310.03,"Pause the video to try it."],[310.33,313.74,"There are four roots, but not twenty-four symmetries."],[313.74,319.46,"Root two can only go to plus or minus root two, and root five to plus or minus root five."],[319.46,322.21,"That gives four, and all four occur."],[322.21,324.57,"Three subgroups have order two."],[324.57,328.73,"Their fields are Q of root two, of root five, and of root ten."],[329.03,330.91,"Now to the formulas."],[330.91,336.27,"They use the four operations and radicals: square roots, cube roots, and so on."],[336.27,339.52,"Each radical adds a step to a tower of fields."],[339.52,344.38,"A polynomial is solvable by radicals if such a tower contains all its roots."],[344.38,347.63,"For x cubed minus two, two radicals are enough."],[347.93,350.91,"The tower of fields becomes a chain of groups."],[350.91,354.8,"Each one is normal in the next, and each quotient is abelian."],[354.8,358.21,"A finite group with such a chain is called solvable."],[358.21,364.6,"Galois proved: a polynomial over Q is solvable by radicals exactly when its Galois group is solvable."],[364.9,368.02,"S₃ is solvable, and so is S₄."],[368.02,370.36,"All these quotients are abelian."],[370.36,373.37,"Subgroups of solvable groups are solvable."],[373.37,377.4,"That is why every equation up to degree four can be solved by radicals."],[377.7,379.64,"S₅ is different."],[379.64,382.74,"It contains A₅, with sixty elements."],[382.74,387.96,"This group is simple, so it has no normal subgroup in between, and it is not abelian."],[387.96,390.37,"So S₅ is not solvable."],[390.67,394.34,"Take x to the fifth, minus six x, plus three."],[394.34,398.57,"The graph crosses the axis three times, so three roots are real."],[398.57,401.23,"The other two are complex conjugates."],[401.23,404.83,"So conjugation swaps two roots, and fixes the other three."],[405.13,408.78,"The polynomial is irreducible, again by Eisenstein."],[408.78,413.72,"So five divides the order of the group, and by Cauchy's theorem there is a five-cycle."],[413.72,418.26,"Carry the swap round with the cycle, and you get the swap of every pair of neighbours."],[418.26,421.93,"These make all permutations, so the group is S₅."],[422.23,427.87,"The roots of this polynomial cannot be written with rational numbers, the four operations and radicals."],[427.87,431.83,"So no formula of that kind solves every equation of degree five."],[432.13,435.48,"But the roots exist, and a computer finds them easily."],[435.48,440.53,"Some quintics, such as x to the fifth minus two, are solvable by radicals."],[440.53,443.33,"What does not exist is a general formula."],[443.63,447.56,"An extension has a degree, and in a tower the degrees multiply."],[447.56,450.9,"That is why a cube cannot be doubled with ruler and compass."],[451.2,457.07,"The symmetries of a Galois extension form a group, and its subgroups match the fields in between, in reverse order."],[457.37,461.92,"A polynomial is solvable by radicals exactly when its group is solvable."],[461.92,466.62,"Abel proved in eighteen twenty-four that degree five has no general formula."],[466.62,469.93,"Galois, who died at twenty, found the reason."],[470.23,472.32,"That is the end of the course."],[472.32,475.6,"It began with a triangle and its six symmetries."],[475.6,480.04,"It ends with three roots at the corners of a triangle, and six symmetries."],[480.04,485.86,"In between, one idea did the work: to understand a structure, study the maps that preserve it."],[485.86,489.19,"Try the exercises below, and thank you for watching."]]} };
})();
