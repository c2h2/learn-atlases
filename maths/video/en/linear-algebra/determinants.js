/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/determinants.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/determinants: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js.
 * Colours: green and orange are the first and the second column (or row), blue a positive area, red a negative one.
 * data-at="k:a" fades an element in at the moment u = a of step k; every range of go() below is the place of its phrase in
 * work/.../determinants/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const op = f => `opacity="${n2(f)}"`, MESH = '#46507c', O2 = [0, 0], O3 = [0, 0, 0], W = '#ffffff', HOT = '#3a3568', CELL = '#1b2131';
/** The grid of the plane after the map N. */
function mesh(p, N, { col = MESH, n = 8, w = 1.4, f = 1 } = {}) {
  let s = ''; for (let k = -n; k <= n; k++) s += line(p, ...mul(N, [k, -n]), ...mul(N, [k, n]), col, w) + line(p, ...mul(N, [-n, k]), ...mul(N, [n, k]), col, w);
  return f < 1 ? `<g ${op(f)}>${s}</g>` : s;
}
/** An arrow from a to b that grows with f. */
const grow = (p, a, b, c, w, f) => f > 0 ? arrow(p, ...a, ...[lerp(a[0], b[0], f), lerp(a[1], b[1], f)], c, w) : '';
/** A label without its dark halo, for places where no line passes. */
const plain = s => s.replace(/stroke="#131722" stroke-width="6" /g, '');
/** The colour between two hex colours. */
const tint = (a, b, f) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), clamp(f))).toString(16).padStart(2, '0')).join('');
const det2 = (a, b) => a[0] * b[1] - a[1] * b[0], mid = (a, b, s) => add(scl(a, 1 - s), b, s), cols2 = N => [[N[0][0], N[1][0]], [N[0][1], N[1][1]]];
/** The parallelogram of a and b: blue if the turn from a to b is anticlockwise, red if not. */
const para = (p, a, b, f = 1, o = O2) => { const c = det2(a, b) >= 0 ? C.b : C.r; return f > 0 ? area(p, [o, add(o, a), add(add(o, a), b), add(o, b)], c, `fill-opacity="0.3" stroke="${c}" stroke-width="2" stroke-opacity="0.8" ${op(f)}`) : ''; };
/** The turn from a to b, as an arc with a head. */
function turn(p, a, b, r, c, f = 1, wd = 3.5) {
  if (f <= 0) return ''; const t0 = Math.atan2(a[1], a[0]); let d = Math.atan2(b[1], b[0]) - t0; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU;
  const q = []; for (let i = 0; i <= 24; i++) q.push([r * Math.cos(t0 + d * 0.92 * i / 24), r * Math.sin(t0 + d * 0.92 * i / 24)]);
  const e = q[24], n = unit([-Math.sin(t0 + d * 0.92), Math.cos(t0 + d * 0.92)]), k = Math.sign(d), h = 14 / Math.abs(p.X(1) - p.X(0)), tp = add(e, n, k * h * 0.9), s = unit(e);
  return `<g ${op(f)}>` + path(p, q, c, wd) + area(p, [tp, add(add(e, n, -k * h * 0.4), s, h * 0.6), add(add(e, n, -k * h * 0.4), s, -h * 0.6)], c) + '</g>';
}
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** A slanted box with the edges E at the corner o, seen as in space(…, az, el): hidden edges dashed, visible faces shaded. */
function box(P, E, az, el, { o = O3, fill = C.b, fo = 0.2, ink = '#8fbdf5', wd = 2.2 } = {}) {
  const d = [-Math.sin(az) * Math.cos(el), -Math.cos(az) * Math.cos(el), Math.sin(el)], pt = v => P(v).map(n2).join(','), sum = (...v) => v.reduce((s, x) => add(s, x), o); let back = '', front = '';
  [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(([i, j, k]) => {
    let n = cross(E[i], E[j]); if (dotp(n, E[k]) > 0) n = scl(n, -1); const seen = dotp(n, d) > 0;
    [[O3, seen], [E[k], !seen]].forEach(([s, on]) => { const q = [sum(s), sum(s, E[i]), sum(s, E[i], E[j]), sum(s, E[j])].map(pt).join(' ');
      if (on) front += `<polygon points="${q}" fill="${fill}" fill-opacity="${fo}" stroke="${ink}" stroke-width="${wd}" stroke-linejoin="round"/>`; else back += `<polygon points="${q}" fill="none" stroke="${ink}" stroke-opacity="0.45" stroke-width="${wd * 0.7}" stroke-dasharray="6 6"/>`; });
  });
  return back + front;
}
const bars = (x, y, w, h, c = C.ink, f = 1) => line(PX, x - 9, y, x - 9, y + h, c, 3, op(f)) + line(PX, x + w + 9, y, x + w + 9, y + h, c, 3, op(f));
const dec = x => Math.abs(x - Math.round(x)) < 0.005 ? minus(String(Math.round(x) || 0)) : fx(x, 1);

function drawTitle(root, step, u) {
  // the square is stretched, pressed flat, and opened again with the other side up
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), A = [[1.35, 0.35], [0.3, 1.2]], F = [[0.85, 0.85], [0.7, 0.7]], B = [[0.35, 1.35], [1.2, 0.3]], keys = [[0, I2], [0.14, I2], [0.3, A], [0.42, A], [0.56, F], [0.62, F], [0.8, B], [1, B]];
  let i = 0; while (i < keys.length - 2 && u > keys[i + 1][0]) i++; const N = mix(keys[i][1], keys[i + 1][1], go(u, keys[i][0], keys[i + 1][0])), [a, b] = cols2(N).map(v => scl(v, 2.6));
  put(root, '.fig', svg(1280, 720, mesh(p, N, { col: '#2a3350', n: 16 }) + para(p, a, b, 0.9) + arrow(p, 0, 0, ...a, C.g, 7) + arrow(p, 0, 0, ...b, C.o, 7), null));
}

const A5 = [[2, 1], [1, 3]], CA = [2, 1], CB = [1, 3];
function drawArea(root, step, u) {
  const p = plane(560, 480, [-2.35, 4.183], [-1, 4.6]), s0 = step < 1, t = s0 ? go(u, 0.4, 0.62) : 1, s = step < 2 ? 0 : step > 2 ? 1 : 0.5 * go(u, 0.05, 0.42) + 0.5 * go(u, 0.68, 0.84);
  const N = s0 ? mix(I2, A5, t) : mix(A5, [[1, 2], [3, 1]], s), [a, b] = cols2(N), D = det2(a, b), T1 = mix(I2, A5, t), blob = []; for (let i = 0; i < 48; i++) blob.push([-0.85 + 0.36 * Math.cos(TAU * i / 48), 0.62 + 0.36 * Math.sin(TAU * i / 48)]);
  const g = step > 1 ? 1 - (step === 2 ? go(u, 0.02, 0.1) : 1) : 1, hot = s0 ? go(u, 0.83, 0.88) : 1; let o = grid(p) + (g > 0 ? mesh(p, T1, { f: g, n: 9 }) : '');
  if (g > 0) o += `<g ${op(g)}>` + area(p, [[0, 0], [1, 0], [1, 1], [0, 1]], 'none', `stroke="${C.ink3}" stroke-width="2" stroke-dasharray="6 6" ${op(t)}`) + area(p, blob.map(v => mul(T1, v)), C.acc, `fill-opacity="0.45" stroke="${C.acc}" stroke-width="2.5"`) + (hot > 0 ? mth(p.X(-1.45), p.Y(2.35), '× 5', '#b7afff', 27, 'middle', op(hot)) : '') + '</g>';
  o += para(p, a, b) + arrow(p, 0, 0, ...a, C.g, 6 + 5 * (1 - Math.min(1, Math.abs(s - 0.5) / 0.08))) + arrow(p, 0, 0, ...b, C.o, 6);
  const l1 = s0 ? during(u, 0.17, 0.42) : 0, l5 = s0 ? go(u, 0.66, 0.72) : step < 2 ? 1 : step === 2 ? 1 - go(u, 0.03, 0.08) : 0, lm = step === 2 ? go(u, 0.88, 0.93) : step > 2 ? 1 : 0;
  o += plain(mth(p.X(0.5), p.Y(0.5) + 11, '1', W, 32, 'middle', op(l1)) + mth(p.X(1.75), p.Y(2.2) + 8, '5', W, 40, 'middle', op(l5)) + mth(p.X(1.85), p.Y(2.55) + 8, '−5', W, 40, 'middle', op(lm)));
  if (step > 2) o += turn(p, a, b, 0.85, C.r, go(u, 0.42, 0.48));
  const mini = (v, w, col, f) => { const q = plane(262, 126, [-1.35, 3.35], [-0.3, 1.96]); return svg(262, 126, para(q, v, w) + arrow(q, 0, 0, ...v, C.g, 5) + arrow(q, 0, 0, ...w, C.o, 5) + turn(q, v, w, 0.72, col, f)); };
  const V = [1.7, 0.2], U = [0.7, 1.4]; const w = 74, m0 = step > 2 ? 0 : step === 2 ? 1 - go(u, 0.03, 0.08) : 1, mx = plain(mth(64, 61, '/A/ =', C.ink, 28, 'middle', op(m0))) + parens(124, 6, 2 * w + 4, 88) + cells(124, 6, [0, 1].map(i => (s0 ? [CA, CB] : [a, b]).map(v => dec(v[i]))), { w, h: 42, size: 28, fill: () => CELL, ink: (i, j) => j ? C.o : C.g });
  figs(root, svg(560, 480, o), svg(310, 100, mx, null), mini(V, U, C.b, step > 2 ? 1 : 0), mini(U, V, C.r, step > 2 ? 1 : 0)); say(root, '.rd-d', fx(D, 1).replace(/\.0$/, ''));
}

const YV = [3, 0.4], Y1 = [1.3, 1.3], Y2 = [-0.9, 1.5];
function drawWhy(root, step, u) {
  const p = plane(560, 470, [-0.75, 4.85], [-0.75, 3.95]), S = add(Y1, Y2), VS = add(YV, S), V1 = add(YV, Y1), X = add(YV, S, det2(Y1, YV) / det2(S, YV)); let o = grid(p);
  const k0 = step < 1 ? 1 : step === 1 ? 1 - go(u, 0.01, 0.07) : 0;
  if (k0 > 0) {
    // two parallelograms on the side v; the triangle at the right moves by -v, and one parallelogram is left
    const s0 = step < 1, f1 = s0 ? go(u, 0.37, 0.42) : 1, f2 = s0 ? go(u, 0.44, 0.49) : 1, mv = s0 ? go(u, 0.83, 0.95) : 1, d = scl(YV, -mv), sh = (q, c) => area(p, q, c, 'fill-opacity="0.42"'), arr = s0 ? 1 - go(u, 0.83, 0.88) : 0;
    o += `<g ${op(k0)}><g ${op(f1)}>` + sh([O2, YV, X, Y1], C.b) + sh([YV, V1, X].map(q => add(q, d)), C.b) + `</g><g ${op(f2)}>` + sh([Y1, X, VS, S], C.acc) + sh([X, V1, VS].map(q => add(q, d)), C.acc) + '</g>';
    o += path(p, [YV, V1, VS].map(q => add(q, d)), W, 2, DASH + ' ' + op(s0 ? go(u, 0.78, 0.82) : 1)) + (s0 ? line(p, ...YV, ...VS, W, 2, DASH + ' ' + op(go(u, 0.78, 0.82))) : line(p, ...YV, ...VS, W, 2, DASH));
    o += line(p, ...S, ...VS, C.ink3, 2, op(f2)) + arrow(p, 0, 0, ...YV, C.g, 6) + grow(p, O2, Y1, C.o, 5.5, f1 * (arr > 0 ? 1 : 0)).replace('opacity="1"', op(arr)) + grow(p, Y1, S, C.y, 5.5, f2 * (arr > 0 ? 1 : 0)).replace('opacity="1"', op(arr));
    const e = s0 ? go(u, 0.92, 0.97) : 1; o += grow(p, O2, S, C.o, 5.5, e > 0 ? 1 : 0).replace('opacity="1"', op(e)) + mth(p.X(1.6), p.Y(0) + 36, '*v*', C.g, 27) + mth(p.X(0.65) - 22, p.Y(0.65) - 8, '*w*', C.o, 26, 'middle', op(f1 * arr)) + mth(p.X(0.85) - 26, p.Y(2.05) + 12, '*w*^{′}', C.y, 26, 'middle', op(f2 * arr)) + mth(p.X(0.4) + 4, p.Y(2.8) - 18, '*w* + *w*^{′}', C.o, 25, 'middle', op(e)) + '</g>';
  }
  if (step === 1) {
    const f = during(u, 0.05, 0.4), s = go(u, 0.14, 0.32), v = [2.6, 0.9], w = mid([0.7, 2.3], v, s);
    if (f > 0) o += `<g ${op(f)}>` + para(p, v, w) + arrow(p, 0, 0, ...v, C.g, 9) + arrow(p, 0, 0, ...w, C.o, 5) + mth(p.X(v[0]) + 10, p.Y(v[1]) + 36, '*v*', C.g, 27) + mth(p.X(w[0]) - 14, p.Y(w[1]) - 16, '*w*', C.o, 27) + '</g>';
  }
  const q = step === 1 ? go(u, 0.41, 0.46) : step > 1 ? 1 - go(u, 0.1, 0.16) : 0;
  const sw = step === 1 ? go(u, 0.74, 0.92) : 1, q1 = mid([1, 0], [0, 1], sw), q2 = mid([0, 1], [1, 0], sw);
  if (q > 0) o += `<g ${op(q)}>` + para(p, q1, q2) + arrow(p, 0, 0, ...q1, C.g, 6) + arrow(p, 0, 0, ...q2, C.o, 6) + `<g ${op(1 - go(sw, 0, 0.2))}>` + mth(p.X(1) + 28, p.Y(0) - 12, '*e*_{1}', C.g, 27) + mth(p.X(0) + 30, p.Y(1) - 18, '*e*_{2}', C.o, 27) + plain(mth(p.X(0.5), p.Y(0.5) + 10, '1', W, 28)) + '</g>' + plain(mth(p.X(0.5), p.Y(0.5) + 10, '−1', W, 28, 'middle', op(go(sw, 0.85, 1)))) + '</g>';
  if (step > 1) {
    const a = 3, c = 1, b = 0.8, d = 2.3, f = go(u, 0.16, 0.22), g = go(u, 0.24, 0.34), h = go(u, 0.3, 0.4);
    o += `<g ${op(f)}>` + para(p, [a, c], [b, d], 0.8) + '</g>' + grow(p, O2, [a, 0], C.g, 3.5, g).replace('opacity="1"', 'opacity="0.75"') + grow(p, [a, 0], [a, c], C.g, 3.5, h).replace('opacity="1"', 'opacity="0.75"') + grow(p, O2, [0, d], C.o, 3.5, h).replace('opacity="1"', 'opacity="0.75"') + grow(p, [0, d], [b, d], C.o, 3.5, g).replace('opacity="1"', 'opacity="0.75"') + `<g ${op(f)}>` + arrow(p, 0, 0, a, c, C.g, 6) + arrow(p, 0, 0, b, d, C.o, 6) + '</g>';
    o += mth(p.X(1.5), p.Y(0) + 32, '/a/', C.g, 26, 'middle', op(g)) + mth(p.X(a) + 20, p.Y(0.5) + 8, '/c/', C.g, 26, 'middle', op(h)) + mth(p.X(0.4), p.Y(d) - 12, '/b/', C.o, 26, 'middle', op(g)) + mth(p.X(0) - 22, p.Y(1.15) + 8, '/d/', C.o, 26, 'middle', op(h)) + mth(p.X(a) + 22, p.Y(c) - 10, '*v*', C.g, 27, 'middle', op(f)) + mth(p.X(b) + 10, p.Y(d) - 20, '*w*', C.o, 27, 'middle', op(f));
  }
  put(root, '.fig', svg(560, 470, o)); const L = root.querySelector('.props'); if (L) L.style.opacity = step < 2 ? 1 : n2(1 - go(u, 0.03, 0.1));
}

const LET = [['/a/', '/b/', '/c/'], ['/d/', '/e/', '/f/'], ['/g/', '/h/', '/i/']], PERM = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0], [0, 2, 1], [1, 0, 2]], NAMES = 'abcdefghi';
function drawDefinition(root, step, u) {
  let o = ''; const k = step < 1 ? 1 : 1 - go(u, 0.02, 0.08);
  if (k > 0) {
    // one matrix that shows the three properties in turn
    const s0 = step < 1, w = 72, g = 5, tw = 3 * w + 2 * g, x = 584 - tw / 2, y = 20, eq = s0 ? go(u, 0.5, 0.54) : 1, id = s0 ? go(u, 0.68, 0.72) : 1, hl = s0 ? go(u, 0.37, 0.41) : 1, one = s0 ? go(u, 0.85, 0.89) : 1, on = s0 ? go(u, 0.05, 0.1) : 1;
    const put3 = (rows, f, fill) => f > 0 ? cells(x, y, rows, { w, gap: g, size: 31, fill, op: () => f }) : '';
    o += `<g ${op(k * on)}>` + mth(x - 58, y + tw / 2 + 11, 'det', C.ink, 34) + parens(x, y, tw, tw) + put3(LET, 1 - eq, i => i === 1 && hl > 0.5 ? HOT : CELL) + put3([LET[0], LET[0], LET[2]], Math.min(eq, 1 - id), i => i < 2 ? '#4a2a3c' : CELL) + put3([['1', '0', '0'], ['0', '1', '0'], ['0', '0', '1']], id, (i, j) => i === j ? '#1d3a33' : CELL);
    o += mth(x + tw + 40, y + tw / 2 + 11, 'linear in this row', C.ink2, 26, 'start', op(hl * (1 - eq))).replace('KaTeX_Main, serif', 'Archivo, sans-serif') + mth(x + tw + 40, y + tw / 2 + 11, '= 0', C.r, 36, 'start', op(Math.min(eq, 1 - id))) + mth(x + tw + 40, y + tw / 2 + 11, '= 1', C.g, 36, 'start', op(id)) + text(196, y + tw / 2 - 6, 'exactly one function', '#b7afff', 25, 'middle', op(one)) + text(196, y + tw / 2 + 28, 'has these properties', '#b7afff', 25, 'middle', op(one)) + '</g>';
  }
  if (step > 0) PERM.forEach((q, n) => {
    // one entry from each row, each in another column
    const w = 50, g = 4, tw = 3 * w + 2 * g, x = 20 + n * 194, y = 24, c = n < 3 ? C.b : C.r, f = go(u, 0.06 + 0.004 * n, 0.1 + 0.004 * n), pick = i => u > 0.11 + 0.022 * n + 0.009 * i, s = go(u, 0.27 + 0.008 * n, 0.3 + 0.008 * n), t0 = n < 3 ? 0.44 : 0.58, t = go(u, t0, t0 + 0.03), swaps = n ? (n < 3 ? 2 : 1) : 0;
    o += cells(x, y, LET, { w, gap: g, size: 24, fill: (i, j) => q[i] === j && pick(i) ? (n < 3 ? '#24538f' : '#7a3049') : CELL, ink: (i, j) => q[i] === j && pick(i) ? W : C.ink3, op: () => f });
    o += mth(x + tw / 2 - 8, y + tw + 54, q.map((j, i) => `/${NAMES[3 * i + j]}/`).join('&#8202;'), t > 0.5 ? c : C.ink, 31, 'middle', op(s)) + mth(x + tw / 2 - 48, y + tw + 54, n < 3 ? '+' : '−', c, 31, 'middle', op(t)) + text(x + tw / 2, y + tw + 88, `${swaps} ${swaps === 1 ? 'swap' : 'swaps'}`, C.ink3, 20, 'middle', op(t));
  });
  put(root, '.fig', svg(1168, 284, o));
}

function drawRowops(root, step, u) {
  const p = plane(560, 444, [-0.6, 6.6], [-0.7, 5.008]), s0 = step < 1, R1 = [3, 1], R2 = [0, 2], c = s0 ? go(u, 0.54, 0.68) - go(u, 0.72, 0.83) : 0, k = s0 ? 1 : 1 + 0.5 * go(u, 0.1, 0.2) - 0.5 * go(u, 0.31, 0.39), s = s0 ? 0 : go(u, 0.47, 0.68);
  const r2 = scl(add(R2, R1, c), k), a = mid(R1, r2, s), b = mid(r2, R1, s), on = s0 ? go(u, 0.36, 0.42) : 1, n = unit([-1, 3]), h = dotp(R2, n), H = s0 ? go(u, 0.84, 0.89) : 1 - go(u, 0.02, 0.07), ln = s0 ? go(u, 0.54, 0.6) : 1 - go(u, 0.02, 0.07);
  const f0 = scl(unit(R1), 2.2), ft = add(f0, n, h); let o = grid(p) + `<g ${op(on)}>` + para(p, a, b) + '</g>' + line(p, ...add(R2, R1, -0.6), ...add(R2, R1, 2.4), C.ink2, 2, DASH + ' ' + op(ln)) + line(p, ...f0, ...ft, W, 3, op(H)) + corner(p, f0, R1, n, 0.2, W, 2, op(H)) + mth(p.X((f0[0] + ft[0]) / 2) + 14, p.Y((f0[1] + ft[1]) / 2) + 14, 'height', W, 22, 'start', op(H)).replace('KaTeX_Main, serif', 'Archivo, sans-serif');
  const lab = (v, t, col, up) => mth(p.X(v[0]) + (up ? -10 : 18), p.Y(v[1]) + (up ? -18 : 26), t, col, 26, up ? 'end' : 'middle', op(on));
  o += grow(p, O2, a, C.g, 6, on) + grow(p, O2, b, C.o, 6, on) + (s < 0.3 || s > 0.7 ? lab(a, '/r/_{1}', C.g, s > 0.5) + lab(b, c > 0.02 ? '/r/_{2} + /c/&#8202;/r/_{1}' : k > 1.02 ? '/c/&#8202;/r/_{2}' : '/r/_{2}', C.o, s < 0.5) : '');
  const w = 96, y = 14, D = det2(a, b), i = plain(mth(108, 82, 'det', C.ink, 32) + mth(396, 82, '=', C.ink, 32)) + parens(154, y, 2 * w + 4, 104) + cells(154, y, [a, b].map(v => v.map(dec)), { w, h: 50, size: 28, fill: () => CELL, ink: q => q ? C.o : C.g }) + plain(mth(424, 84, dec(D), D >= 0 ? C.b : C.r, 40, 'start'));
  figs(root, svg(560, 444, o), svg(568, 132, `<g ${op(s0 ? go(u, 0.05, 0.1) : 1)}>${i}</g>`));
}

const E0 = [[1, 2, 0, 1], [2, 4, 1, 3], [-1, 0, 2, 1], [3, 5, 1, 0]], E1 = [[1, 2, 0, 1], [0, 0, 1, 1], [0, 2, 2, 2], [0, -1, 1, -3]], E2 = [E1[0], E1[2], E1[1], E1[3]], E3 = [E2[0], E2[1], E2[2], [0, 0, 2, -2]], E4 = [E3[0], E3[1], E3[2], [0, 0, 0, -4]];
function drawElimination(root, step, u) {
  // the matrix; a multiple of the pivot row slides down and is added; two rows change places; the diagonal
  const w = 82, h = 76, g = 5, x0 = 158, y0 = 44, Y = i => y0 + i * (h + g), tw = 4 * w + 3 * g, th = 4 * h + 3 * g, S = r => r.map(String); let o = '';
  const gen = step < 1 ? 1 - go(u, 0.8, 0.85) : 0, on = step < 1 ? go(u, 0.85, 0.91) : 1, dg = step < 1 ? go(u, 0.22, 0.28) : 0, last = step > 2 ? go(u, 0.29, 0.35) : 0, neg = step === 2 ? go(u, 0.82, 0.88) : step > 2 ? 1 : 0;
  o += mth(84, y0 + th / 2 + 11, 'det /U/ =', C.ink, 27, 'middle', op(gen)) + mth(84, y0 + th / 2 + 11, 'det /A/ =', C.ink, 27, 'middle', op(on * (1 - neg))) + mth(76, y0 + th / 2 + 11, 'det /A/ = ' + `<tspan fill="${C.r}" font-weight="700">−</tspan>`, C.ink, 27, 'middle', op(on * neg)) + bars(x0, y0, tw, th);
  if (gen > 0) o += cells(x0, y0, [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => i === j ? `/u/_{${i + 1}${i + 1}}` : j > i ? '∗' : '0')), { w, h, gap: g, size: 28, fill: (i, j) => i === j && dg > 0.5 ? '#4a3d17' : CELL, ink: (i, j) => i === j ? C.y : C.ink3, op: () => gen });
  if (on > 0) {
    const jobs = step === 1 ? [[1, 0, E0, E1, 0.42, 0.6, '/R/_{2} − 2/R/_{1}'], [2, 0, E0, E1, 0.62, 0.72, '/R/_{3} + /R/_{1}'], [3, 0, E0, E1, 0.72, 0.82, '/R/_{4} − 3/R/_{1}']] : step === 3 ? [[3, 1, E2, E3, 0.04, 0.14, '/R/_{4} + ½/R/_{2}'], [3, 2, E3, E4, 0.16, 0.26, '/R/_{4} − 2/R/_{3}']] : [];
    const base = step < 2 ? E0 : step === 2 ? E1 : step === 3 ? E2 : E4, sw = step === 2 ? go(u, 0.52, 0.76) : 0, piv = step === 1 ? 0 : step === 3 && u < 0.28 ? (u < 0.15 ? 1 : 2) : -1, pf = step === 1 ? go(u, 0.05, 0.1) * (1 - go(u, 0.92, 0.98)) : piv === 1 ? during(u, 0.01, 0.15) : piv === 2 ? during(u, 0.15, 0.28) : 0, bad = step === 2 ? during(u, 0.1, 0.51) : 0;
    for (let i = 0; i < 4; i++) {
      let row = base[i], next = null, f = 0; jobs.forEach(q => { if (q[0] === i) { if (u >= q[5]) row = q[3][i]; else if (u > q[4]) { row = q[2][i]; next = q[3][i]; f = seg(u, q[4], q[5]); } } });
      const mv = i === 1 ? sw : i === 2 ? -sw : 0, dy = () => mv * (h + g), dx = () => 8 * Math.sin(Math.PI * Math.abs(mv)) * Math.sign(mv);
      const col = (j, r) => i === j ? tint(C.ink, C.y, last) : r[j] === 0 && j === 0 ? C.ink3 : tint(C.ink, C.ink3, last);
      const fill = (_, j) => last > 0 && i === j ? tint(CELL, '#4a3d17', last) : i === 1 && j === 1 && bad > 0 ? tint(CELL, '#6b2c42', bad) : piv === i ? tint(CELL, j === i ? '#4a3d17' : '#2b2750', pf) : CELL;
      o += cells(x0, Y(i), [S(row)], { w, h, gap: g, size: 30, fill, ink: (_, j) => col(j, row), op: () => on, dx, dy });
      if (next) { const c = go(f, 0.55, 0.8); o += cells(x0, Y(i), [S(next)], { w, h, gap: g, size: 30, fill: () => CELL, ink: (_, j) => next[j] === 0 && j === 0 ? C.ink3 : C.ink, op: () => c }); }
    }
    jobs.forEach(([i, k, , , a, b, t], n) => { const f = seg(u, a, b); if (f > 0 && f < 1) { const z = during(f, 0.02, 0.85); o += `<rect x="${x0 - 4}" y="${n2(lerp(Y(k), Y(i), go(f, 0.05, 0.6)) - 4)}" width="${tw + 8}" height="${h + 8}" rx="11" fill="${C.acc}" fill-opacity="0.18" stroke="${C.acc}" stroke-width="3" ${op(z)}/>`; } const keep = step === 1 ? go(u, a, a + 0.03) : go(u, a, a + 0.03) * (1 - (n < 1 ? go(u, 0.14, 0.16) : go(u, 0.3, 0.34))); o += mth(x0 + tw + 28, Y(i) + h / 2 + 9, t, '#b7afff', 26, 'start', op(keep)); });
    if (step === 2) { const old = 1 - go(u, 0.02, 0.06); if (old > 0) [['/R/_{2} − 2/R/_{1}', 1], ['/R/_{3} + /R/_{1}', 2], ['/R/_{4} − 3/R/_{1}', 3]].forEach(([t, i]) => { o += mth(x0 + tw + 28, Y(i) + h / 2 + 9, t, '#b7afff', 26, 'start', op(old)); }); o += mth(x0 + tw + 28, Y(1) + h + g / 2 + 9, 'swap /R/_{2}, /R/_{3}', C.r, 26, 'start', op(go(u, 0.49, 0.54))); }
    if (step === 3) o += mth(x0 + tw + 28, Y(1) + h + g / 2 + 9, 'swap /R/_{2}, /R/_{3}', C.r, 26, 'start', op(1 - go(u, 0.01, 0.04)));
  }
  put(root, '.fig', svg(690, 410, o));
}

const SING = [[2, 4], [1, 2]];
function drawInvertible(root, step, u) {
  const p = plane(500, 310, [-3.6, 5], [-1, 4.332]), q = plane(500, 310, [-2.7, 6.9], [-2.2, 3.752]), t = step < 1 ? 0 : go(u, 0.16, 0.27) - go(u, 0.3, 0.41) + go(u, 0.88, 0.97), s = step < 1 ? 0 : go(u, 0.44, 0.62), N = mix(I2, A5, t), L = mix(I2, SING, s), sq = (r, M0) => { const [a, b] = cols2(M0); return para(r, a, b) + arrow(r, 0, 0, ...b, C.o, 6) + arrow(r, 0, 0, ...a, C.g, s > 0.9 && r === q ? 4 : 6); };
  const pts = [[1, 0], [-1, 1], [3, -1]], z = step < 1 ? 0 : go(u, 0.42, 0.47);
  figs(root, svg(500, 310, grid(p) + mesh(p, N, { n: 12 }) + sq(p, N)), svg(500, 310, grid(q) + mesh(q, L, { n: 12 }) + sq(q, L) + (z > 0 ? pts.map(v => dot(q, ...mul(L, v), C.y, 9, op(z))).join('') + (s > 0.98 ? `<circle cx="${n2(q.X(2))}" cy="${n2(q.Y(1))}" r="${n2(9 + 16 * seg(u, 0.64, 0.8))}" fill="none" stroke="${C.y}" stroke-width="3" ${op(1 - 0.5 * seg(u, 0.64, 0.8))}/>` : '') : '')));
}

const PB = [[1, -1], [1, 1]], PA = [[2, 1], [1, 2]];
function drawProduct(root, step, u) {
  const p = plane(320, 330, [-1.5, 3.5], [-0.6, 4.556]), s0 = step < 1, tb = s0 ? go(u, 0.21, 0.32) : 1, ta = s0 ? go(u, 0.38, 0.49) : 1, fb = s0 ? go(u, 0.19, 0.22) : 1, fa = s0 ? go(u, 0.35, 0.38) : 1;
  const one = (N, f, l, z) => { const [a, b] = cols2(N), c = scl(add(a, b), 0.5); return svg(320, 330, grid(p) + (f > 0 ? `<g ${op(f)}>` + mesh(p, N, { n: 9 }) + para(p, a, b) + arrow(p, 0, 0, ...b, C.o, 5.5) + arrow(p, 0, 0, ...a, C.g, 5.5) + '</g>' : '') + plain(mth(p.X(c[0]), p.Y(c[1]) + 12, l, W, 34, 'middle', op(z)))); };
  figs(root, one(I2, 1, '1', s0 ? go(u, 0.05, 0.1) : 1), one(mix(I2, PB, tb), fb, '2', s0 ? go(u, 0.32, 0.36) : 1), one(mix(PB, matmul(PA, PB), ta), fa, '6', s0 ? go(u, 0.54, 0.58) : 1));
}

const ME = [[2, 1, 0], [-1, 2, 0], [1, 0, 1]];
function drawMistakes(root, step, u) {
  const at = (a, b) => step > 0 ? 1 : go(u, a, b), sq = (x, y, s, f, t, z, n = 1) => { let g = `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${C.b}" fill-opacity="0.3" stroke="${C.b}" stroke-width="2.5"/>`; if (n > 1) [[0, 0.34], [0.66, 1]].forEach(([a, b]) => { g += line(PX, x + s / 2, y + a * s, x + s / 2, y + b * s, C.b, 1.8, DASH) + line(PX, x + a * s, y + s / 2, x + b * s, y + s / 2, C.b, 1.8, DASH); }); return `<g ${op(f)}>${g}${plain(mth(x + s / 2, y + s / 2 + 13, t, W, 36, 'middle', op(z)))}</g>`; };
  const f1 = at(0.53, 0.57), f2 = at(0.6, 0.64), f3 = at(0.68, 0.73), v = at(0.73, 0.77), v4 = at(0.92, 0.96);
  const l = sq(38, 120, 92, f1, '1', v) + mth(155, 178, '+', C.ink, 36, 'middle', op(f2)) + sq(180, 120, 92, f2, '1', v) + arrow(PX, 294, 166, 338, 166, C.ink3, 4, f3) + sq(356, 74, 184, f3, '4', v4, 2) + mth(84, 252, '/I/', C.ink2, 27, 'middle', op(f1)) + mth(226, 252, '/I/', C.ink2, 27, 'middle', op(f2)) + mth(448, 296, '/I/ + /I/ = 2/I/', C.ink2, 27, 'middle', op(f3));
  // the rows of A are the edges of a box; each of them doubles
  const on = step < 1 ? 0 : go(u, 0.18, 0.24), z = [[0.43, 0.49], [0.52, 0.58], [0.61, 0.67]].map(([a, b]) => step < 1 ? 0 : go(u, a, b)), az = 28 * RAD, el = 24 * RAD, P = space(222, 286, 46, az, el), E = ME.map((e, i) => scl(e, 1 + z[i])), n = z.filter(x => x > 0.95).length; let r = '';
  if (on > 0) {
    r += `<g ${op(on)}>`; if (z[0] > 0) r += box(P, E, az, el, { fo: 0.13 }); r += box(P, ME, az, el, { fo: z[0] > 0 ? 0.32 : 0.24 });
    [C.g, C.o, '#b7afff'].forEach((c, i) => { const a = P(O3), b = P(E[i]); r += arrow(PX, ...a, ...b, c, 5); }); r += '</g>';
    r += plain([['5', 0.22], ['10', 0.49], ['20', 0.58], ['40', 0.67]].map(([t, a], i) => mth(490, 60, t, W, 42, 'middle', op(i === n ? go(u, a, a + 0.03) : 0))).join('')) + text(490, 88, 'volume', C.ink3, 19, 'middle', op(on)) + ['× 2', '× 2', '× 2'].map((t, i) => mth(490, 138 + 38 * i, t, [C.g, C.o, '#b7afff'][i], 26, 'middle', op(z[i]))).join('');
  }
  figs(root, svg(568, 330, l), svg(568, 330, r ? `<rect width="568" height="330" fill="${C.bg}" ${op(on)}/>` + r : '', null));
}

const C3 = [[2, 0, 1], [1, 3, -1], [0, 5, 4]];
function drawCofactor(root, step, u) {
  // each entry of the first row flies to its term; then its row and its column are deleted, and the other cells follow
  const s0 = step < 1, at = (a, b) => s0 ? go(u, a, b) : 1, w = 80, g = 6, x0 = 50, y0 = 62, tw = 3 * w + 2 * g, X = j => x0 + j * (w + g), Y = i => y0 + i * (w + g), act = !s0 ? -1 : u > 0.42 && u < 0.525 ? 0 : u >= 0.525 && u < 0.635 ? 1 : u >= 0.635 && u < 0.75 ? 2 : -1, tx = k => 398 + 262 * k, mw = 58, mg = 4, row = at(0.1, 0.15), sg = at(0.8, 0.85), dim = step > 0 ? go(u, 0.12, 0.18) : 0; let o = '';
  o += bars(x0, y0, tw, tw) + cells(x0, y0, C3.map(r => r.map(String)), { w, gap: g, size: 32, fill: (i, j) => i === 0 && row > 0.5 ? (act === j ? C.acc : HOT) : act >= 0 && i > 0 && j !== act ? '#24406b' : CELL, op: (i, j) => act >= 0 && ((i === 0) !== (j === act)) ? 0.35 : 1 });
  if (act >= 0) o += line(PX, x0 - 4, Y(0) + w / 2, x0 + tw + 4, Y(0) + w / 2, C.r, 4, op(0.7)) + line(PX, X(act) + w / 2, y0 - 4, X(act) + w / 2, y0 + tw + 4, C.r, 4, op(0.7));
  if (sg > 0) for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) o += plain(mth(X(j) + 13, Y(i) + 23, (i + j) % 2 ? '−' : '+', (i + j) % 2 ? C.r : C.b, 25, 'middle', op(sg)));
  [2, 1, 0].forEach(k => {   // the first term last, so that the cells of the others pass behind it
    const f = at(0.26 + 0.035 * k, 0.33 + 0.035 * k), a = 0.44 + 0.105 * k, h = at(a, a + 0.055), z = k === 1 ? 1 - 0.65 * dim : 1, ty = y0 + 40, th = 2 * mw + mg; if (f <= 0) return; let t = '';
    const sx = lerp(X(k), tx(k) - 4, f), sy = lerp(Y(0), ty + th / 2 - mw / 2, f), sw = lerp(w, mw, f); t += cells(sx, sy, [[String(C3[0][k])]], { w: sw, size: lerp(32, 30, f), fill: () => HOT });
    const mx = tx(k) + mw + 24; if (h > 0) { [1, 2].forEach((i, ii) => [0, 1, 2].filter(j => j !== k).forEach((j, jj) => { t += cells(lerp(X(j), mx + jj * (mw + mg), h), lerp(Y(i), ty + ii * (mw + mg), h), [[String(C3[i][j])]], { w: lerp(w, mw, h), size: lerp(32, 28, h), fill: () => '#24406b', op: () => Math.min(1, h * 3) }); })); t += bars(mx, ty, th, th, C.ink, go(h, 0.7, 1)); }
    t += mth(tx(k) - 29, ty + th / 2 + 12, k === 1 ? '−' : '+', k === 1 ? C.r : C.b, 34, 'middle', op(sg)); o += `<g ${op(z)}>${t}</g>`;
    if (step > 0) { const [s, b] = [['2 · (12 + 5) = 34', 0.34], ['0', 0.18], ['1 · (5 − 0) = 5', 0.5]][k]; o += mth(tx(k) + 88, ty + th + 56, s, k === 1 ? C.ink2 : W, 29, 'middle', op(go(u, b, b + 0.05))); }
  });
  put(root, '.fig', svg(1168, 372, o));
}

const BV = [5, 5];
function drawCramer(root, step, u) {
  const p = plane(430, 500, [-0.8, 6.77], [-0.5, 8.302]), s0 = step < 1, s1 = step === 1, at = (a, b) => s0 ? go(u, a, b) : 1, ar = at(0.29, 0.35), fb = at(0.2, 0.27), big = at(0.59, 0.65), t = s0 ? 0 : s1 ? go(u, 0.24, 0.52) : 1, b = add(BV, CB, -t), D0 = scl(CA, 2); let o = grid(p);
  o += line(p, -4, -2, 8, 4, C.g, 2, DASH + ' ' + op(s0 ? 0 : s1 ? go(u, 0.14, 0.2) : 1)) + line(p, ...add(BV, CB, -2), ...add(BV, CB, 2), C.o, 2, DASH + ' ' + op(s0 ? 0 : s1 ? go(u, 0.14, 0.2) : 1));
  o += `<g ${op(1 - 0.75 * big)}>` + para(p, CA, CB, ar) + '</g>' + para(p, b, CB, big) + grow(p, O2, b, C.y, 6, fb) + arrow(p, 0, 0, ...CA, C.g, 6) + arrow(p, 0, 0, ...CB, C.o, 6);
  o += mth(p.X(1.55), p.Y(0.7) + 32, '*a*_{1}', C.g, 27) + mth(p.X(0.5) - 24, p.Y(1.75), '*a*_{2}', C.o, 27) + mth(p.X(b[0]) + 24, p.Y(b[1]) + (t > 0.5 ? 28 : 4), t > 0.97 ? '' : '*b*', C.y, 28, 'middle', op(go(fb, 0.8, 1) * (1 - seg(t, 0.8, 1))));
  o += plain(mth(p.X(1.5), p.Y(2) + 10, '5', W, 34, 'middle', op(ar * (1 - big))) + mth(p.X((b[0] + CB[0]) / 2), p.Y((b[1] + CB[1]) / 2) + 12, '10', W, 38, 'middle', op(big)));
  const e = s0 ? 0 : s1 ? go(u, 0.76, 0.82) : 1; o += mth(p.X(4) + 48, p.Y(2) + 32, '/x/_{1}&#8202;*a*_{1}', C.y, 27, 'middle', op(e));
  put(root, '.fig', svg(430, 500, o));
}

const VE = [[1, 0, 1], [2, 1, 0], [0, 3, 1]], IE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], VC = [C.g, C.o, '#b7afff'];
/** The back of a right hand with the thumb at the left; k = -1 gives the left hand. */
function hand(x, y, k, c, f) {
  const fin = [[-30, 62, 0], [-10, 76, 0], [10, 72, 0], [30, 54, 0]].map(([a, l]) => `<rect x="${a - 9}" y="${-l - 14}" width="18" height="${l + 24}" rx="9" fill="${c}"/><rect x="${a - 5}" y="${-l - 8}" width="10" height="12" rx="4" fill="#ffffff" opacity="0.55"/>`).join('');
  return `<g transform="translate(${x} ${y}) scale(${k} 1)" ${op(f)}>${fin}<rect x="-40" y="-14" width="80" height="66" rx="20" fill="${c}"/><g transform="rotate(-48 -34 26)"><rect x="-45" y="-34" width="21" height="66" rx="10" fill="${c}"/><rect x="-40" y="-29" width="11" height="13" rx="4" fill="#ffffff" opacity="0.55"/></g></g>`;
}
function drawVolume(root, step, u) {
  const s0 = step < 1, az = (s0 ? lerp(18, 34, ease(u)) : lerp(34, 24, ease(u))) * RAD, el = 22 * RAD, t = s0 ? go(u, 0.32, 0.6) : 1, E = IE.map((e, i) => mid(e, VE[i], t)), P = space(205, 372, 80, az, el), z = (a, b, c, w) => { const A = P(a), B = P(b); return line(PX, ...A, ...B, c, w); };
  let o = ''; for (let k = -1; k <= 4; k++) o += z([k, -1, 0], [k, 5, 0], '#20273a', 1.2) + z([-1, k, 0], [4, k, 0], '#20273a', 1.2); o += z([-1, 5, 0], [4, 5, 0], '#20273a', 1.2);
  if (t > 0) o += `<g ${op(0.5 * t)}>` + box(P, IE, az, el, { fill: C.ink3, fo: 0.08, ink: C.ink3, wd: 1.6 }) + '</g>'; o += box(P, E, az, el, { fo: 0.24 });
  E.forEach((e, i) => { o += arrow(PX, ...P(O3), ...P(e), VC[i], 6); }); const f1 = s0 ? go(u, 0.1, 0.15) * (1 - go(u, 0.33, 0.37)) : 0, f7 = s0 ? go(u, 0.86, 0.91) : 1;
  o += text(452, 60, 'volume', C.ink3, 20, 'middle', op(Math.max(f1, f7))) + plain(mth(452, 108, '1', W, 44, 'middle', op(f1)) + mth(452, 108, '7', W, 44, 'middle', op(f7)));
  const h = s0 ? 0 : go(u, 0.55, 0.6), g = s0 ? 0 : go(u, 0.64, 0.74); let m0 = `<rect width="568" height="196" fill="${C.bg}" ${op(h)}/>` + line(PX, 284, 16, 284, 178, '#8fbdf5', 3, op(h)) + hand(142, 100, 1, '#3a6fb5', h) + hand(lerp(142, 426, g), 100, lerp(1, -1, g), g > 0.5 ? '#b04a6c' : '#3a6fb5', g > 0 ? 1 : 0);
  m0 += text(142, 184, 'right hand', C.ink2, 19, 'middle', op(h)) + text(426, 184, 'left hand', C.ink2, 19, 'middle', op(s0 ? 0 : go(u, 0.84, 0.88)));
  figs(root, svg(560, 480, o), svg(568, 196, m0, null));
}

function drawPolar(root, step, u) {
  // a cell of the (r, theta) grid and its image; both move away from the centre
  const p = plane(400, 330, [-0.35, 3.35], [-0.42, 3.55]), q = plane(620, 330, [-3.3, 3.3], [-0.3, 3.213]), dr = 0.5, dt = Math.PI / 8, F = (r, t) => [r * Math.cos(t), r * Math.sin(t)], r0 = 0.5 + 2 * go(u, 0.62, 0.78), t0 = 2 * dt, map = go(u, 0.16, 0.26), on = go(u, 0.13, 0.17); let a = '', b = '';
  for (let k = 0; k <= 6; k++) { a += line(p, k * dr, 0, k * dr, Math.PI, MESH, 1.5); const s = []; for (let i = 0; i <= 48; i++) s.push(F(k * dr, Math.PI * i / 48)); if (k) b += path(q, s, MESH, 1.5, op(go(u, 0.16 + 0.012 * k, 0.21 + 0.012 * k))); }
  for (let k = 0; k <= 8; k++) { a += line(p, 0, k * dt, 3, k * dt, MESH, 1.5); b += line(q, 0, 0, ...F(3 * map, k * dt), MESH, 1.5); }
  const cell = (r, s) => { const z = []; for (let i = 0; i <= 12; i++) z.push(F(r, s + dt * i / 12)); for (let i = 12; i >= 0; i--) z.push(F(r + dr, s + dt * i / 12)); return z; }, rect = (r, s) => [[r, s], [r + dr, s], [r + dr, s + dt], [r, s + dt]];
  const gh = go(u, 0.62, 0.66); [0.5, 1.5].forEach(r => { if (r0 > r + 0.02) { const f = 0.35 * go(r0, r, r + 0.3) * gh; a += area(p, rect(r, t0), C.y, op(f)); b += area(q, cell(r, t0), C.y, op(f)); } });
  a += area(p, rect(r0, t0), C.y, `stroke="${C.y}" stroke-width="2" ${op(0.85 * on)}`); b += area(q, cell(r0, t0), C.y, `stroke="${C.y}" stroke-width="2" ${op(0.85 * go(u, 0.22, 0.28))}`);
  const rl = go(u, 0.42, 0.48), e = F(r0 + dr / 2, t0 + dt / 2); b += line(q, 0, 0, ...e, W, 2.5, op(rl)) + dot(q, ...e, W, 6, op(rl)) + mth(q.X(e[0] / 2) + 18, q.Y(e[1] / 2) + 14, '/r/', W, 27, 'middle', op(rl));
  a += arrow(p, 0, 0, 3.3, 0, C.ink3, 2.5) + arrow(p, 0, 0, 0, 3.5, C.ink3, 2.5) + mth(p.X(3.12), p.Y(0) + 28, '/r/', C.ink2, 25) + mth(p.X(0) - 20, p.Y(3.3) + 8, '/θ/', C.ink2, 25);
  figs(root, svg(400, 330, a), svg(620, 330, b));
}

const Q0 = [0, 3], Q1 = [4, 1], Q2 = [2, -2];
function drawQuestion(root, step, u) {
  const p = plane(470, 490, [-1.05, 6.95], [-4.5, 3.84]), at = (a, b) => step < 1 ? 0 : go(u, a, b), a = add(Q1, Q0, -1), b = add(Q2, Q0, -1), f = at(0.08, 0.14), g = at(0.22, 0.28), z = at(0.72, 0.78), tn = at(0.6, 0.65), v = { ...p, X: x => p.X(x + Q0[0]), Y: y => p.Y(y + Q0[1]) }; let o = grid(p);
  if (z > 0) o += area(p, [Q0, Q1, add(Q1, b), Q2], C.r, `fill-opacity="0.14" stroke="${C.r}" stroke-width="2" stroke-dasharray="7 7" ${op(z)}`);
  o += area(p, [Q0, Q1, Q2], step < 1 ? C.b : C.r, `fill-opacity="${n2(step < 1 ? 0.3 : 0.35)}" stroke="${C.ink2}" stroke-width="2.5"`).replace(C.r, step < 1 ? C.b : tn > 0.5 ? C.r : C.b) + turn(v, a, b, 1.15, C.r, tn) + grow(p, Q0, Q1, C.g, 6, f) + grow(p, Q0, Q2, C.o, 6, g) + [Q0, Q1, Q2].map(c => dot(p, ...c, W, 8)).join('');
  o += mth(p.X(0) + 14, p.Y(3) - 14, '(0, 3)', C.ink, 24, 'start') + mth(p.X(4) + 14, p.Y(1) - 10, '(4, 1)', C.ink, 24, 'start') + mth(p.X(2) - 14, p.Y(-2) + 28, '(2, −2)', C.ink, 24, 'end') + plain(mth(p.X(2.05), p.Y(0.6) + 8, '8', W, 38, 'middle', op(at(0.9, 0.95))) + mth(p.X(4), p.Y(-1.5) + 8, '8', C.ink3, 32, 'middle', op(at(0.8, 0.85))));
  put(root, '.fig', svg(470, 490, o));
}

const G = s => col(C.g, s), OO = s => col(C.o, s), VI = s => col('#b7afff', s), BL = s => col(C.b, s), RE = s => col(C.r, s), YE = s => col(C.y, s), ee = i => bf('e') + '_' + i, vv = bf('v'), ww = bf('w'), aa = i => bf('a') + '_' + i;
const vm = (...rows) => R`\begin{vmatrix}` + rows.join(R`\\`) + R`\end{vmatrix}`, mid0 = (s, at = '', st = '') => `<p class="center" ${at ? `data-at="${at}"` : ''} style="${st}">${m(s)}</p>`;
const nocap = s => s.replace('class="tag"', 'class="tag" style="text-transform:none;letter-spacing:0;font-size:21px"'), FULL = 'style="height:100%"';
const step2 = (l, f, at) => `<div class="center" style="align-self:center;width:80px" data-at="${at}">${m(l)}<div style="font-size:38px;line-height:.7;color:${C.ink3}">⟶</div><div style="color:${C.b};margin-top:10px">${m(R`\times ${f}`)}</div></div>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(6, 'Determinants', 'One number for area, orientation and invertibility'),
    steps: [{ anim: true, say: 'Welcome to this class on determinants. Take a two by two matrix. By how much does it multiply areas? Does it turn the plane over? And can you undo it? One number answers all three questions.' }],
  },
  {
    id: 'area', chapter: 'Signed area', draw: drawArea,
    html: head(1, 'Signed area') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:13px">
        <div style="display:flex;align-items:center;justify-content:space-between"><div class="readout" style="grid-template-columns:210px"><div><span>signed area</span><em class="rd-d"></em></div></div><div class="fig" data-at="0:0.3"></div></div>
        <div data-s="1">${card('Determinant, two by two', `<div data-at="1:0.24">${mid0(R`\det${pm(`${G('a')}&${OO('b')}`, `${G('c')}&${OO('d')}`)} = ad - bc`)}</div><div data-at="1:0.55" style="margin-top:12px">${mid0(R`\det A = 2\cdot 3 - 1 \cdot 1 = ${BL('5')}`)}</div>`, 'thm')}</div>
        <div data-s="2">${mid0(R`\det${pm(`${G(1)}&${OO(2)}`, `${G(3)}&${OO(1)}`)} = 1\cdot 1 - 2\cdot 3 = ${RE('-5')}`, '2:0.86')}</div>
        <div data-s="3"><div style="display:flex;justify-content:space-between"><div class="center" data-at="3:0.5"><div class="fig"></div><p class="small" style="margin-top:4px;color:${C.b}">anticlockwise: +</p></div><div class="center" data-at="3:0.8"><div class="fig"></div><p class="small" style="margin-top:4px;color:${C.r}">clockwise: −</p></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Start with the unit square. Its area is one. Now apply the matrix with the columns two, one, and one, three. The square becomes a parallelogram, and its area is five. Every other shape grows by the same factor.' },
      { anim: true, say: 'This factor is the determinant. For a two by two matrix, it is ay d minus b c. Here, that is two times three, minus one times one. That is five.' },
      { anim: true, say: 'Now swap the two columns, slowly. The area shrinks. When both arrows lie on one line, the parallelogram is flat, and the determinant is zero. Then it opens again, but turned over. Now the determinant is minus five.' },
      { anim: true, say: 'So the size of the determinant is the area of the parallelogram, and the sign is its orientation. The sign is plus if the turn from the green arrow to the orange one is anticlockwise, and minus if it is clockwise.' },
    ],
  },
  {
    id: 'why', chapter: 'Three properties', draw: drawWhy,
    html: head(1, `Three properties of the signed area ${m('D')}`) + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="display:grid">
        <div class="props" style="grid-area:1/1"><div style="display:grid;gap:16px"><div data-at="0:0.37">${card('1 · linear in each side', mid0(R`D(${G(vv)},\, ${OO(ww)} + ${YE(ww + "'")}) = D(${G(vv)}, ${OO(ww)}) + D(${G(vv)}, ${YE(ww + "'")})`))}</div>
        <div data-s="1"><div data-at="1:0.06">${card('2 · equal sides', mid0(R`D(${vv}, ${vv}) = 0`))}</div></div>
        <div data-s="1"><div data-at="1:0.4">${card('3 · unit square', mid0(`D(${G(ee(1))}, ${OO(ee(2))}) = 1`))}</div></div>
        <div data-s="1"><div data-at="1:0.67">${card('So: swap the sides, change the sign', mid0(R`0 = D(${vv}+${ww},\, ${vv}+${ww})`) + mid0(R`\phantom{0} = D(${vv}, ${ww}) + D(${ww}, ${vv})`, '', 'margin-top:8px'), 'thm')}</div></div></div></div>
        <div data-s="2" style="grid-area:1/1"><div style="display:grid;gap:14px"><div data-at="2:0.17">${mid0(R`D(${G(vv)}, ${OO(ww)}) = D(${G(`a${ee(1)} + c${ee(2)}`)},\; ${OO(`b${ee(1)} + d${ee(2)}`)})`)}</div>
        ${[['ab', 1, 1, '0', 0], ['ad', 1, 2, '+ad', 1], ['cb', 2, 1, '-bc', 1], ['cd', 2, 2, '0', 0]].map(([k, i, j, v, on], n) => `<div data-at="2:${(0.32 + 0.03 * n).toFixed(2)}">${card('', `<div style="display:grid;grid-template-columns:1.3fr 1fr">${mid0(R`${k}\;D(${ee(i)}, ${ee(j)})`)}${mid0(on ? (n === 1 ? BL(v) : RE(v)) : col(C.ink3, v), `2:${on ? (n === 1 ? 0.8 : 0.9) : (0.5 + 0.02 * n).toFixed(2)}`)}</div>`, '', 'style="padding:16px 20px"')}</div>`).join('')}
        <div data-at="2:0.94">${mid0(R`D(${G(vv)}, ${OO(ww)}) = ad - bc`)}</div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'But why ay d minus b c? Signed area has three simple properties. First, it is linear in each side, while the other side stays fixed. Here, two parallelograms share the green side. Move one triangle, and they become a single parallelogram.' },
      { anim: true, say: 'Second, if both sides are equal, the area is zero. Third, the unit square has area one. And from the first two it follows that swapping the sides changes the sign.' },
      { anim: true, say: 'That is all we need. Write both columns with e one and e two, and multiply out. The terms with two equal vectors are zero. Two terms remain: ay d with a plus, and b c with a minus.' },
    ],
  },
  {
    id: 'definition', chapter: 'Every size', draw: drawDefinition,
    html: head(2, 'The determinant for every size') + `<div class="stack tight" style="gap:20px"><div class="steps3"><div data-at="0:0.36">${card('1 · linear in each row', `<p class="center">the other rows stay fixed</p>`, '', FULL)}</div><div data-at="0:0.51">${card('2 · two equal rows', mid0(R`\det A = 0`), '', FULL)}</div><div data-at="0:0.69">${card('3 · identity matrix', mid0(R`\det I = 1`), '', FULL)}</div></div>
        <div class="fig"></div>
        <div class="two" style="grid-template-columns:1.35fr 1fr"><div data-at="1:0.65">${card('', mid0(R`\det A = ${BL('aei + bfg + cdh')} \;${RE('-\\, ceg - afh - bdi')}`), 'thm', FULL)}</div><div data-at="1:0.76">${card('', `<p class="center">${m(R`3! = 6`)}<span data-at="1:0.89">, &nbsp; ${m(R`10! = 3\,628\,800`)}</span></p>`, '', FULL)}</div></div></div>`,
    steps: [
      { anim: true, say: 'The same idea works for every size, now with the rows of a square matrix. The determinant is linear in each row. It is zero when two rows are equal. And it is one for the identity matrix. Only one function has these three properties.' },
      { anim: true, say: 'They lead to a formula. Choose one entry from each row, always in a different column. Multiply them, and give the product a sign. It is plus if an even number of column swaps brings the choices to the diagonal, and minus if the number is odd. Then add up all the choices. For size three, there are six products. For size ten, there are more than three million.' },
    ],
  },
  {
    id: 'rowops', chapter: 'Row operations', draw: drawRowops,
    html: head(3, 'Row operations') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:14px"><div class="fig"></div>
        ${mid0(R`\det A${T} = \det A`, '0:0.22')}
        <div data-at="0:0.84">${card('Add a multiple of one row to another', '<p class="center">the determinant stays the same</p>', 'thm')}</div>
        <div class="two" style="gap:14px"><div data-s="1"><div data-at="1:0.05">${card('Multiply a row by c', mid0(R`\det \;\to\; c \cdot \det`)).replace('row by c', `row by ${m('c')}`)}</div></div><div data-s="1"><div data-at="1:0.42">${card('Swap two rows', mid0(R`\det \;\to\; -\det`))}</div></div></div>
        <p class="center soft small" data-at="1:0.76">the same three rules hold for columns</p></div></div>`,
    steps: [
      { anim: true, say: 'So we need a faster way: row operations. The transpose has the same determinant, so we can also draw the rows as arrows. Now add a multiple of the first row to the second. The corner slides parallel to the base. Base and height stay the same, and so does the determinant.' },
      { anim: true, say: 'Multiply a row by c, and the determinant is multiplied by c. Swap two rows, and the determinant changes its sign. All this is true for columns as well.' },
    ],
  },
  {
    id: 'elimination', chapter: 'A worked example', draw: drawElimination,
    html: head(3, 'A worked example') + `<div class="cols"><div class="col" style="width:690px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-at="0:0.24">${card('Triangular matrix', mid0(R`\det U = ${YE('u_{11}\\,u_{22}\\,u_{33}\\,u_{44}')}`), 'thm')}</div>
        <div data-at="1:0.79">${card('Add a multiple of a row', '<p class="center">no change</p>')}</div>
        <div data-at="2:0.82">${card('One swap', mid0(R`\times\,${RE('(-1)')}`))}</div>
        <div data-s="3"><div data-at="3:0.48">${card('Result', `${mid0(YE(R`1\cdot 2\cdot 1\cdot(-4)`) + ' = -8')}<div data-at="3:0.73" style="margin-top:10px">${mid0(R`\det A = ${RE('-')}(-8) = 8`)}</div>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Triangular matrices are easy. The determinant is the product of the diagonal entries. So reduce the matrix to a triangle, and keep a record. Here is an example of size four.' },
      { anim: true, say: 'Use the first row to clear the column below the first pivot. For example, subtract two times row one from row two. This does not change the determinant.' },
      { anim: true, say: 'Now there is a zero in the next pivot position. So swap rows two and three, and write down a minus sign.' },
      { anim: true, say: 'Clear the second column, and then the third. Now we have a triangle. The product of the diagonal is minus eight. With the minus sign in front, the determinant is eight.' },
    ],
  },
  {
    id: 'invertible', chapter: 'Can you undo it?', draw: drawInvertible,
    html: head(4, 'Can you undo it?') + `<div class="stack tight" style="gap:16px"><div style="display:flex;justify-content:center;gap:60px">
        <div><div class="fig"></div><p class="center" style="margin-top:10px" data-at="0:0.06">${m(R`A = ${pm('2&1', '1&3')} \to R = ${pm(YE(1) + '&0', '0&' + YE(1))}`)}<span data-at="1:0.16"> &nbsp; ${m(R`\det A = ${BL('5')}`)}</span></p></div><div><div class="fig"></div><p class="center" style="margin-top:10px" data-at="0:0.36">${m(R`A = ${pm('2&4', '1&2')} \to R = ${pm(YE(1) + '&2', '0&0')}`)}<span data-at="1:0.43"> &nbsp; ${m(R`\det A = 0`)}</span></p></div></div>
        <div class="two"><div data-at="0:0.05">${card(R`Row reduction, from ${m('A')} to ${m('R')}`, mid0(R`\det A = k\,\det R, \qquad k \neq 0`), '', FULL).replace('class="tag"', 'class="tag" style="text-transform:none;letter-spacing:0;font-size:21px"')}</div><div data-at="0:0.64">${nocap(card(`Theorem · ${m('A')} square`, mid0(R`A \text{ is invertible} \iff \det A \neq 0`), 'thm', FULL))}</div></div></div>`,
    steps: [
      { anim: true, say: 'Each row operation multiplies the determinant by a number that is not zero. So the determinant is zero exactly when a pivot is missing. In other words, a square matrix is invertible exactly when its determinant is not zero.' },
      { anim: true, say: 'The picture agrees. On the left, the determinant is five, and the grid can go back. On the right, it is zero. The whole plane falls onto a line, and different points land in the same place. Nobody can undo that.' },
    ],
  },
  {
    id: 'product', chapter: 'The product rule', draw: drawProduct,
    html: head(4, 'The product rule') + `<div class="stack tight" style="gap:22px"><div style="display:flex;justify-content:center;gap:12px"><div class="fig"></div>${step2('B', 2, '0:0.19')}<div class="fig"></div>${step2('A', 3, '0:0.37')}<div class="fig"></div></div>
        <div class="steps3"><div data-at="0:0.68">${card('Product rule', mid0(R`\det(AB) = \det A\,\det B`), 'thm', FULL)}</div><div data-s="1">${nocap(card(`${m('A')} invertible`, mid0(R`\det(A^{-1}) = \dfrac{1}{\det A}`), '', FULL))}</div><div data-s="1"><div data-at="1:0.38" style="height:100%">${card('Similar matrices', mid0(R`\det(P^{-1}AP) = \det A`), '', FULL)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now apply two matrices, one after the other. First, B multiplies every area by two. Then A multiplies every area by three. Together, the factor is six. So the determinant of A B is the product of the two determinants. The signs multiply as well.' },
      { anim: true, say: 'If A is invertible, its inverse has the determinant one over the determinant of A. And similar matrices have equal determinants, because the factors of P and P inverse cancel. So the determinant belongs to the map, not to the basis.' },
    ],
  },
  {
    id: 'mistakes', chapter: 'Two common mistakes', draw: drawMistakes,
    html: head(4, 'Two common mistakes') + `<div class="stack tight"><div class="two" style="gap:32px;align-items:start"><div style="display:grid;gap:18px"><div class="fig"></div><div data-at="0:0.14">${card('Sums', mid0(R`\det(A + B) \neq \det A + \det B \;\text{ in general}`, '0:0.28'), 'warn')}</div></div>
        <div style="display:grid;gap:18px"><div class="fig"></div><div data-s="1">${nocap(card(`Multiples · ${m('A')} of size ${m(R`n \times n`)}`, `<div data-at="1:0.45">${mid0(R`\det(cA) = c^{\,n}\det A`)}</div><div data-at="1:0.85" style="margin-top:10px">${mid0(R`\det(2A) = 2^3 \cdot 5 = 40`)}</div>`, 'warn'))}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Two common mistakes. First, sums. The determinant of A plus B is usually not the sum of the determinants. Add two identity matrices of size two. Each one has the determinant one. But the determinant of the sum is four.' },
      { anim: true, say: 'Second, multiples. Suppose A has size three, and its determinant is five. Two A doubles all three rows, and each time the determinant doubles. So it is not ten. It is eight times five: forty.' },
    ],
  },
  {
    id: 'cofactor', chapter: 'Expanding along a row', draw: drawCofactor,
    html: head(5, 'Expanding along a row') + `<div class="stack tight" style="gap:20px"><div class="fig"></div>
        <div class="two"><div data-at="0:0.62">${nocap(card(`${m('A_{1k}')}: row ${m('1')} and column ${m('k')} deleted`, mid0(R`\det A = \sum_{k} (-1)^{1+k}\, a_{1k} \det A_{1k}`), 'thm', FULL))}</div><div data-s="1"><div data-at="1:0.62" style="height:100%">${card('Here', mid0(R`\det A = 34 + 5 = 39`), 'ok', FULL)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'By hand, you can also expand along a row. Take each entry of that row. Delete its row and its column, and multiply the entry by the small determinant that is left. The signs follow a chessboard, with a plus in the first corner.' },
      { anim: true, say: 'Here the middle entry is zero, so its term is zero. The others give two times seventeen, plus one times five. That is thirty-nine. So choose a row or a column with many zeros.' },
    ],
  },
  {
    id: 'cramer', chapter: 'Cramer’s rule', draw: drawCramer,
    html: head(5, 'Cramer’s rule') + `<div class="cols"><div class="col" style="width:430px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        ${mid0(R`A${bf('x')} = x_1\,${G(aa(1))} + x_2\,${OO(aa(2))} = ${YE(bf('b'))}`, '0:0.16')}
        <div data-at="0:0.45">${card('', mid0(R`x_1 = \dfrac{\det(\,${YE(bf('b'))}\;\;${OO(aa(2))}\,)}{\det(\,${G(aa(1))}\;\;${OO(aa(2))}\,)}`))}</div>
        ${mid0(R`x_1 = ${vm(`${YE(5)}&${OO(1)}`, `${YE(5)}&${OO(3)}`)} \Big/ ${vm(`${G(2)}&${OO(1)}`, `${G(1)}&${OO(3)}`)} = \dfrac{10}{5} = 2`, '0:0.79')}
        <div data-s="1"><div data-at="1:0.76">${card('The reason', mid0(R`\det(${YE(bf('b'))}\;\;${OO(aa(2))}) = \det(x_1${G(aa(1))}\;\;${OO(aa(2))}) = x_1\det(${G(aa(1))}\;\;${OO(aa(2))})`))}</div></div>
        <div data-s="2" class="two" style="gap:14px">${nocap(card(`Cramer’s rule · ${m(R`\det A \neq 0`)}`, mid0(R`x_i = \dfrac{\det A_i(${bf('b')})}{\det A}`) + `<p class="center small soft" style="margin-top:12px">${m(R`A_i(${bf('b')})`)}: ${m(bf('b'))} replaces column ${m('i')}</p>`, 'thm', FULL))}<div data-at="2:0.42" style="height:100%">${nocap(card(`Operations for ${m('n = 20')}`, `<p>cofactors: ${m(R`> 2\times 10^{18}`)}</p><p data-at="2:0.82" style="margin-top:8px">elimination: ${m(R`\approx 5000`)}</p>`, 'warn', FULL))}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Determinants also solve a square system, A x equals b. If the determinant of A is not zero, then x one is a quotient of two determinants. On the top, the vector b replaces the first column. In this example, that is ten over five, so x one is two.' },
      { anim: true, say: 'Here is the reason. Slide b parallel to the orange side, down to the line of the green arrow. The area does not change. And now the side is x one times the first column.' },
      { anim: true, say: 'This is Cramer\'s rule. It is good for theory, but not for large systems. With twenty unknowns, cofactor expansion takes more than two billion billion steps. Elimination takes a few thousand.' },
    ],
  },
  {
    id: 'volume', chapter: 'Volume', draw: drawVolume,
    html: head(6, 'Volume') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <p class="center" data-at="0:0.4">${m(R`\det${pm(`${G(1)}&${OO(2)}&${VI(0)}`, `${G(0)}&${OO(1)}&${VI(3)}`, `${G(1)}&${OO(0)}&${VI(1)}`)}`)}<span data-at="0:0.72"> ${m(`= ${BL('7')}`)}</span></p>
        <div data-s="1"><div data-at="1:0.2">${nocap(card(`Every region ${m('S')}, every dimension`, mid0(R`\operatorname{vol}(A S) = \lvert\det A\rvert \cdot \operatorname{vol}(S)`), 'thm'))}</div></div>
        <div data-s="1"><div data-at="1:0.53">${mid0(R`\det A < 0: \text{ orientation reversed}`)}</div></div><div class="fig"></div></div></div>`,
    steps: [
      { anim: true, say: 'In space, the determinant measures volume. The unit cube becomes a slanted box, and its edges are the three columns. Here the determinant is seven, so the volume of the box is seven.' },
      { anim: true, say: 'It is the same in every dimension. A matrix multiplies all volumes by the absolute value of its determinant. If the sign is negative, space is also turned over, as in a mirror. A right hand becomes a left hand.' },
    ],
  },
  {
    id: 'polar', chapter: 'Polar coordinates', draw: drawPolar,
    html: head(6, 'Polar coordinates') + `<div class="stack tight" style="gap:20px"><div style="display:flex;justify-content:center;gap:60px"><div><div class="fig"></div><p class="center soft small" style="margin-top:8px">equal rectangles</p></div><div><div class="fig"></div><p class="center soft small" style="margin-top:8px">${m(R`x = r\cos\theta, \quad y = r\sin\theta`)}</p></div></div>
        <div class="two"><div data-at="0:0.44">${card('The matrix near a point', mid0(R`\det${pm(R`\cos\theta & -r\sin\theta`, R`\sin\theta & r\cos\theta`)} = r`), '', FULL)}</div><div data-at="0:0.8">${card('Area in polar coordinates', mid0(R`dx\,dy = r\,dr\,d\theta`, '', 'padding-top:14px'), 'thm', FULL)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here is a famous use. Polar coordinates turn small rectangles into small curved pieces. Near each point, this map is almost linear, and the determinant of its matrix is r. So the pieces grow with the distance from the centre. That is why an area integral in polar coordinates contains the factor r.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(7, 'Try one yourself') + `<div class="cols"><div class="col" style="width:470px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>What is the area of the triangle with the corners ${m('(0, 3)')}, ${m('(4, 1)')} and ${m('(2, -2)')}?</p>`)}
        <div data-s="1"><div data-at="1:0.12">${M(R`${G('(4, -2)')} \qquad ${OO('(2, -5)')}`)}</div></div>
        <div data-s="1"><div data-at="1:0.38">${M(R`\det${pm(`${G(4)}&${OO(2)}`, `${G(-2)}&${OO(-5)}`)} = -20 + 4 = ${RE('-16')}`)}</div></div>
        <div data-s="1"><div data-at="1:0.76">${card('', M(R`\text{area} = \tfrac12 \cdot \lvert -16\rvert = 8`), 'ok')}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. Find the area of the triangle with these three corners: zero, three; then four, one; then two, minus two. Pause the video to try it.' },
      { anim: true, say: 'Take the two sides that start at the first corner: four, minus two, and two, minus five. Their determinant is minus twenty plus four, so minus sixteen. The turn is clockwise. The triangle is half of the parallelogram. So its area is eight.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(8, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`\lvert\det A\rvert = \text{factor for area or volume}, \qquad \det A \neq 0 \iff A \text{ invertible}`, 23)}<p>For a real square matrix ${m('A')}. The sign of ${m(R`\det A`)} tells you the orientation.</p></div>
        <div data-s="1" class="card">${M(R`\det A = (-1)^{s} \cdot (\text{product of the pivots}), \qquad \det(AB) = \det A\,\det B`, 23)}<p>${m('s')} swaps of rows; adding a multiple of a row to another changes nothing.</p></div>
        <div data-s="2" class="card">${M(R`\det(A - \lambda I) = 0`)}<p>Next: eigenvalues and eigenvectors.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. The size of the determinant is the factor by which a matrix multiplies area or volume, and the sign is the orientation. The determinant is zero exactly when the matrix is not invertible.' },
      { say: 'To compute it, use row operations, and multiply the pivots. Every swap changes the sign. And the determinant of a product is the product of the determinants.' },
      { say: 'In the next class, we look for vectors that a matrix only stretches. The determinant finds the stretching factors. We only have to solve this equation: the determinant of A minus lambda I equals zero. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/determinants'] = { scenes: SCENES, ...{"duration":496.2,"steps":[{"scene":0,"step":0,"start":0.0,"end":14.9333},{"scene":1,"step":0,"start":14.9333,"end":30.3667},{"scene":1,"step":1,"start":30.3667,"end":42.2333},{"scene":1,"step":2,"start":42.2333,"end":58.2},{"scene":1,"step":3,"start":58.2,"end":70.4333},{"scene":2,"step":0,"start":70.4333,"end":87.6667},{"scene":2,"step":1,"start":87.6667,"end":98.6},{"scene":2,"step":2,"start":98.6,"end":111.9667},{"scene":3,"step":0,"start":111.9667,"end":128.3},{"scene":3,"step":1,"start":128.3,"end":151.5333},{"scene":4,"step":0,"start":151.5333,"end":169.0333},{"scene":4,"step":1,"start":169.0333,"end":179.9},{"scene":5,"step":0,"start":179.9,"end":192.1667},{"scene":5,"step":1,"start":192.1667,"end":202.1333},{"scene":5,"step":2,"start":202.1333,"end":209.1333},{"scene":5,"step":3,"start":209.1333,"end":220.5333},{"scene":6,"step":0,"start":220.5333,"end":234.2333},{"scene":6,"step":1,"start":234.2333,"end":249.5333},{"scene":7,"step":0,"start":249.5333,"end":268.0},{"scene":7,"step":1,"start":268.0,"end":282.2667},{"scene":8,"step":0,"start":282.2667,"end":298.4},{"scene":8,"step":1,"start":298.4,"end":313.6333},{"scene":9,"step":0,"start":313.6333,"end":328.0333},{"scene":9,"step":1,"start":328.0333,"end":341.0333},{"scene":10,"step":0,"start":341.0333,"end":358.7333},{"scene":10,"step":1,"start":358.7333,"end":370.4},{"scene":10,"step":2,"start":370.4,"end":383.6667},{"scene":11,"step":0,"start":383.6667,"end":395.0333},{"scene":11,"step":1,"start":395.0333,"end":409.3333},{"scene":12,"step":0,"start":409.3333,"end":428.8667},{"scene":13,"step":0,"start":428.8667,"end":440.2333},{"scene":13,"step":1,"start":440.2333,"end":457.8333},{"scene":14,"step":0,"start":457.8333,"end":470.1667},{"scene":14,"step":1,"start":470.1667,"end":480.3667},{"scene":14,"step":2,"start":480.3667,"end":496.2}],"cues":[[0.3,2.9,"Welcome to this class on determinants."],[2.9,5.34,"Take a two by two matrix."],[5.34,8.31,"By how much does it multiply areas?"],[8.31,10.38,"Does it turn the plane over?"],[10.38,12.11,"And can you undo it?"],[12.11,14.93,"One number answers all three questions."],[15.23,17.38,"Start with the unit square."],[17.38,19.26,"Its area is one."],[19.26,23.72,"Now apply the matrix with the columns two, one, and one, three."],[23.72,27.77,"The square becomes a parallelogram, and its area is five."],[27.77,30.37,"Every other shape grows by the same factor."],[30.67,32.95,"This factor is the determinant."],[32.95,36.91,"For a two by two matrix, it is a d minus b c."],[36.91,40.85,"Here, that is two times three, minus one times one."],[40.85,42.23,"That is five."],[42.53,45.3,"Now swap the two columns, slowly."],[45.3,47.11,"The area shrinks."],[47.11,52.81,"When both arrows lie on one line, the parallelogram is flat, and the determinant is zero."],[52.81,55.62,"Then it opens again, but turned over."],[55.62,58.2,"Now the determinant is minus five."],[58.5,64.02,"So the size of the determinant is the area of the parallelogram, and the sign is its orientation."],[64.02,70.43,"The sign is plus if the turn from the green arrow to the orange one is anticlockwise, and minus if it is clockwise."],[70.73,73.32,"But why a d minus b c?"],[73.32,76.38,"Signed area has three simple properties."],[76.38,80.83,"First, it is linear in each side, while the other side stays fixed."],[80.83,84.27,"Here, two parallelograms share the green side."],[84.27,87.67,"Move one triangle, and they become a single parallelogram."],[87.97,91.8,"Second, if both sides are equal, the area is zero."],[91.8,94.76,"Third, the unit square has area one."],[94.76,98.6,"And from the first two it follows that swapping the sides changes the sign."],[98.9,100.74,"That is all we need."],[100.74,104.73,"Write both columns with e one and e two, and multiply out."],[104.73,107.76,"The terms with two equal vectors are zero."],[107.76,111.97,"Two terms remain: a d with a plus, and b c with a minus."],[112.27,116.96,"The same idea works for every size, now with the rows of a square matrix."],[116.96,119.74,"The determinant is linear in each row."],[119.74,122.55,"It is zero when two rows are equal."],[122.55,125.45,"And it is one for the identity matrix."],[125.45,128.3,"Only one function has these three properties."],[128.6,130.57,"They lead to a formula."],[130.57,134.38,"Choose one entry from each row, always in a different column."],[134.38,137.37,"Multiply them, and give the product a sign."],[137.37,143.28,"It is plus if an even number of column swaps brings the choices to the diagonal, and minus if the number is odd."],[143.28,145.41,"Then add up all the choices."],[145.41,148.48,"For size three, there are six products."],[148.48,151.53,"For size ten, there are more than three million."],[151.83,155.02,"So we need a faster way: row operations."],[155.02,159.9,"The transpose has the same determinant, so we can also draw the rows as arrows."],[159.9,163.06,"Now add a multiple of the first row to the second."],[163.06,165.81,"The corner slides parallel to the base."],[165.81,169.03,"Base and height stay the same, and so does the determinant."],[169.33,173.67,"Multiply a row by c, and the determinant is multiplied by c."],[173.67,177.41,"Swap two rows, and the determinant changes its sign."],[177.41,179.9,"All this is true for columns as well."],[180.2,182.62,"Triangular matrices are easy."],[182.62,186.06,"The determinant is the product of the diagonal entries."],[186.06,189.88,"So reduce the matrix to a triangle, and keep a record."],[189.88,192.17,"Here is an example of size four."],[192.47,196.0,"Use the first row to clear the column below the first pivot."],[196.0,199.99,"For example, subtract two times row one from row two."],[199.99,202.13,"This does not change the determinant."],[202.43,205.52,"Now there is a zero in the next pivot position."],[205.52,209.13,"So swap rows two and three, and write down a minus sign."],[209.43,212.22,"Clear the second column, and then the third."],[212.22,214.34,"Now we have a triangle."],[214.34,217.21,"The product of the diagonal is minus eight."],[217.21,220.53,"With the minus sign in front, the determinant is eight."],[220.83,225.29,"Each row operation multiplies the determinant by a number that is not zero."],[225.29,229.06,"So the determinant is zero exactly when a pivot is missing."],[229.06,234.23,"In other words, a square matrix is invertible exactly when its determinant is not zero."],[234.53,236.3,"The picture agrees."],[236.3,240.5,"On the left, the determinant is five, and the grid can go back."],[240.5,242.89,"On the right, it is zero."],[242.89,247.58,"The whole plane falls onto a line, and different points land in the same place."],[247.58,249.53,"Nobody can undo that."],[249.83,253.12,"Now apply two matrices, one after the other."],[253.12,256.42,"First, B multiplies every area by two."],[256.42,259.39,"Then A multiplies every area by three."],[259.39,261.92,"Together, the factor is six."],[261.92,266.01,"So the determinant of A B is the product of the two determinants."],[266.01,268.0,"The signs multiply as well."],[268.3,273.2,"If A is invertible, its inverse has the determinant one over the determinant of A."],[273.2,278.7,"And similar matrices have equal determinants, because the factors of P and P inverse cancel."],[278.7,282.27,"So the determinant belongs to the map, not to the basis."],[282.57,284.43,"Two common mistakes."],[284.43,286.3,"First, sums."],[286.3,290.53,"The determinant of A plus B is usually not the sum of the determinants."],[290.53,293.68,"Add two identity matrices of size two."],[293.68,296.12,"Each one has the determinant one."],[296.12,298.4,"But the determinant of the sum is four."],[298.7,300.69,"Second, multiples."],[300.69,304.51,"Suppose A has size three, and its determinant is five."],[304.51,309.15,"Two A doubles all three rows, and each time the determinant doubles."],[309.15,311.01,"So it is not ten."],[311.01,313.63,"It is eight times five: forty."],[313.93,317.27,"By hand, you can also expand along a row."],[317.27,319.45,"Take each entry of that row."],[319.45,324.56,"Delete its row and its column, and multiply the entry by the small determinant that is left."],[324.56,328.03,"The signs follow a chessboard, with a plus in the first corner."],[328.33,332.03,"Here the middle entry is zero, so its term is zero."],[332.03,336.08,"The others give two times seventeen, plus one times five."],[336.08,337.91,"That is thirty-nine."],[337.91,341.03,"So choose a row or a column with many zeros."],[341.33,345.59,"Determinants also solve a square system, A x equals b."],[345.59,351.07,"If the determinant of A is not zero, then x one is a quotient of two determinants."],[351.07,354.6,"On the top, the vector b replaces the first column."],[354.6,358.73,"In this example, that is ten over five, so x one is two."],[359.03,360.78,"Here is the reason."],[360.78,365.17,"Slide b parallel to the orange side, down to the line of the green arrow."],[365.17,367.36,"The area does not change."],[367.36,370.4,"And now the side is x one times the first column."],[370.7,372.57,"This is Cramer's rule."],[372.57,375.96,"It is good for theory, but not for large systems."],[375.96,381.16,"With twenty unknowns, cofactor expansion takes more than two billion billion steps."],[381.16,383.67,"Elimination takes a few thousand."],[383.97,386.94,"In space, the determinant measures volume."],[386.94,391.46,"The unit cube becomes a slanted box, and its edges are the three columns."],[391.46,395.03,"Here the determinant is seven, so the volume of the box is seven."],[395.33,397.77,"It is the same in every dimension."],[397.77,402.42,"A matrix multiplies all volumes by the absolute value of its determinant."],[402.42,406.79,"If the sign is negative, space is also turned over, as in a mirror."],[406.79,409.33,"A right hand becomes a left hand."],[409.63,411.67,"Here is a famous use."],[411.67,416.31,"Polar coordinates turn small rectangles into small curved pieces."],[416.31,421.41,"Near each point, this map is almost linear, and the determinant of its matrix is r."],[421.41,424.53,"So the pieces grow with the distance from the centre."],[424.53,428.87,"That is why an area integral in polar coordinates contains the factor r."],[429.17,430.96,"Here is one for you."],[430.96,438.37,"Find the area of the triangle with these three corners: zero, three; then four, one; then two, minus two."],[438.37,440.23,"Pause the video to try it."],[440.53,446.59,"Take the two sides that start at the first corner: four, minus two, and two, minus five."],[446.59,450.85,"Their determinant is minus twenty plus four, so minus sixteen."],[450.85,452.96,"The turn is clockwise."],[452.96,455.95,"The triangle is half of the parallelogram."],[455.95,457.83,"So its area is eight."],[458.13,459.7,"Let us sum up."],[459.7,466.33,"The size of the determinant is the factor by which a matrix multiplies area or volume, and the sign is the orientation."],[466.33,470.17,"The determinant is zero exactly when the matrix is not invertible."],[470.47,474.52,"To compute it, use row operations, and multiply the pivots."],[474.52,476.95,"Every swap changes the sign."],[476.95,480.37,"And the determinant of a product is the product of the determinants."],[480.67,484.83,"In the next class, we look for vectors that a matrix only stretches."],[484.83,487.87,"The determinant finds the stretching factors."],[487.87,493.17,"We only have to solve this equation: the determinant of A minus lambda I equals zero."],[493.17,494.95,"Thank you for watching."]]} };
})();
