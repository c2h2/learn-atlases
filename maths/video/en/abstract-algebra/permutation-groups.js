/* Made by /videos/classes/build.py from kit.js and scenes/maths/abstract-algebra/permutation-groups.js: change those, not this file. */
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

/* Class video for maths/abstract-algebra/permutation-groups: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in GUIDE.md. Products are read from right to left, as in the
 * lesson: in a picture with strands the right-hand factor is on top and acts first. The four symbols keep their colours.
 * Every range of go() is the place of its phrase in work/maths/abstract-algebra/permutation-groups/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const SG = [2, 4, 1, 3], TA = [3, 2, 4, 1], ST = TA.map(i => SG[i - 1]), TS = SG.map(i => TA[i - 1]);   // sigma, tau, sigma tau = (2 4), tau sigma = (1 2)
const SYM = [C.acc, C.g, C.o, C.b], sub = (x, y, t, c = C.ink2, z = 20, ex = '') => text(x, y, t, c, z, 'middle', ex), op = f => `opacity="${n2(f)}"`;
const cy = s => R`(${s.split('').join(R`\ `)})`;   // '1243' as a cycle in a formula
const two = p => R`\begin{pmatrix}${p.map((_, i) => i + 1).join('&')}\\ ${p.join('&')}\end{pmatrix}`;

// ---- strands ----
/** One strand: its place at time t, from place a over place b (halfway) to place c; without b it falls straight from a to c. */
const fall = (a, c) => t => lerp(a, c, ease(t));
const over = (a, b, c) => t => (t < 0.5 ? lerp(a, b, ease(2 * t)) : lerp(b, c, ease(2 * t - 1)));
/** Strands fs[i] in the picture X (place to pixel), from y0 down to y1; strand i is drawn up to upto(i). Also the crossings, [x, y, i, j]. */
function web(fs, X, y0, y1, { wd = 6, upto = () => 1, alpha = () => 1, cols = SYM, N = 80 } = {}) {
  const xs = fs.map(f => Array.from({ length: N + 1 }, (_, k) => f(k / N))), at = []; let s = '';
  fs.forEach((f, i) => { const e = upto(i), a = alpha(i); if (e <= 0 || a <= 0) return; const q = []; for (let k = 0; k <= N && k / N < e; k++) q.push([X(xs[i][k]), lerp(y0, y1, k / N)]); q.push([X(f(e)), lerp(y0, y1, e)]); s += path(PX, q, cols[i], wd, op(a)); if (e < 1) s += dot(PX, ...q[q.length - 1], cols[i], 9, ''); });
  for (let i = 0; i < fs.length; i++) for (let j = i + 1; j < fs.length; j++) for (let k = 1; k < N; k++) { const a = xs[i][k] - xs[j][k], b = xs[i][k + 1] - xs[j][k + 1]; if (a * b < 0 || (a === 0 && b !== 0 && (xs[i][k - 1] - xs[j][k - 1]) * b < 0)) { const z = a / (a - b); at.push([X(lerp(xs[i][k], xs[i][k + 1], z)), lerp(y0, y1, (k + z) / N), i, j]); } }
  return { s, at: at.sort((p, q) => p[1] - q[1]) };
}
const cross = (q, f = 1) => f <= 0 ? '' : `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${n2(lerp(26, 13, f))}" fill="none" stroke="#ffffff" stroke-width="3" ${op(f)}/>`;
const nodes = (X, y, f = () => 1, cols = null, r = 23) => [1, 2, 3, 4].map((k, i) => node([X(k), y], String(k), { r, op: f(i), ring: cols ? cols[i] : C.ink3, size: 25 })).join('');

// ---- cycles as wheels ----
const spot = (c, r, k, n, a0 = -90) => [c[0] + r * Math.cos((a0 + 360 * k / n) * RAD), c[1] + r * Math.sin((a0 + 360 * k / n) * RAD)];   // clockwise from the top
/** A cycle as a wheel: tokens with the names of its symbols, moved on by j places. White rims when all are home. */
function wheel(c, r, names, j, color, { tr = 24, label = true, a0 = -90 } = {}) {
  const n = names.length, home = Math.abs(j / n - Math.round(j / n)) < 1e-6; let s = `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="${color}" stroke-width="3" opacity="0.45"/>`;
  for (let k = 0; k < n; k++) { const q = spot(c, r, k + 0.5, n, a0), t = (a0 + 360 * (k + 0.5) / n + 90) * RAD; s += `<path d="M-7 -8 L6 0 L-7 8" transform="translate(${n2(q[0])} ${n2(q[1])}) rotate(${n2(t / RAD)})" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`; }
  names.forEach((_, k) => { const q = spot(c, r, k, n, a0); s += `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${tr + 6}" fill="${C.bg}" stroke="${home ? '#ffffff' : '#3a4258'}" stroke-width="${home ? 3 : 2}"/>`; if (label) { const l = spot(c, r + tr + 21, k, n, a0); s += text(l[0], l[1] + 7, names[k], C.ink3, 19); } });
  names.forEach((x, k) => { const q = spot(c, r, k + j, n, a0); s += `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${tr}" fill="${color}"/>` + text(q[0], q[1] + 8, x, '#0f121a', 23, 'middle', 'font-weight="700"'); });
  return s;
}

// ---- the tray with fifteen tiles ----
const ROUND = 'UULDLDRR', SOLVED = Array.from({ length: 16 }, (_, i) => i + 1);
/** The states of the tray on the way of the empty square (tile 16): the tile of each square, the empty square, the tile that moved last. */
const WAY = (() => { const s = [{ p: SOLVED, e: 15, a: 0 }]; for (const d of ROUND) { const { p, e } = s[s.length - 1], f = e + { U: -4, D: 4, L: -1, R: 1 }[d], q = p.slice(); q[e] = p[f]; q[f] = 16; s.push({ p: q, e: f, a: p[f] }); } return s; })();
/** The tray at [x, y] with squares of size s, after k moves (a fraction: the tile is on its way). swap: how far 14 and 15 have changed places. */
function tray(x, y, s, k, { board = 0, swap = 0, hot = [], sixteen = 0, alpha = 1, swapped = false } = {}) {
  const i = Math.min(WAY.length - 1, Math.floor(k + 1e-9)), f = k - i, A = WAY[i], B = WAY[i + 1] || A, at = e => [x + (e % 4) * s + s / 2, y + (e >> 2) * s + s / 2], nm = t => (swapped && (t === 14 || t === 15) ? 29 - t : t), size = s * 0.36; let o = '';
  const sq = (c, g, col, sw = '') => `<rect x="${n2(c[0] - g / 2)}" y="${n2(c[1] - g / 2)}" width="${n2(g)}" height="${n2(g)}" rx="${n2(s * 0.1)}" fill="${col}" ${sw}/>`;
  o += `<rect x="${x - 8}" y="${y - 8}" width="${4 * s + 16}" height="${4 * s + 16}" rx="14" fill="#0c0f16" stroke="#3a4258" stroke-width="2"/>`;
  if (board > 0) for (let e = 0; e < 16; e++) { const c = at(e); o += `<rect x="${n2(c[0] - s / 2)}" y="${n2(c[1] - s / 2)}" width="${s}" height="${s}" fill="${((e >> 2) + e) % 2 ? '#1c2233' : '#66708f'}" ${op(board)}/>`; }
  for (let t = 1; t < 16; t++) {
    const a = A.p.indexOf(t), b = B.p.indexOf(t); let c = at(a); if (a !== b && f > 0) { const d = at(b); c = [lerp(c[0], d[0], ease(f)), lerp(c[1], d[1], ease(f))]; }
    if (swap > 0 && (t === 14 || t === 15)) { const d = at(A.p.indexOf(29 - t)), z = t === 14 ? -Math.sin(Math.PI * swap) * s * 0.92 : 0; c = [lerp(c[0], d[0], swap), c[1] + z]; }
    const h = hot.includes(nm(t)); o += sq(c, s * 0.86, h ? C.o : '#2f3a66', `stroke="${h ? '#ffd2bd' : '#5563a0'}" stroke-width="1.5"`) + text(c[0], c[1] + size * 0.36, nm(t), h ? '#0f121a' : C.ink, size, 'middle', 'font-weight="700"');
  }
  if (sixteen > 0) { const a = at(A.e), b = at(B.e), c = [lerp(a[0], b[0], ease(f)), lerp(a[1], b[1], ease(f))]; o += sq(c, s * 0.8, 'none', `stroke="${C.y}" stroke-width="2.5" stroke-dasharray="7 6" ${op(sixteen)}`) + text(c[0], c[1] + size * 0.36, 16, C.y, size, 'middle', `font-weight="700" ${op(sixteen)}`); }
  return `<g ${op(alpha)}>${o}</g>`;
}

function drawTitle(root, step, u) {
  // strands drift across the stage; left the tray with 14 and 15 swapped, where the empty square wanders about, right the tray in order
  let o = ''; const ROWS = 9, PERM = [[1, 0, 3, 2, 5, 4, 7, 6, 8], [0, 2, 1, 4, 3, 6, 5, 8, 7], [2, 1, 0, 3, 5, 4, 8, 7, 6], [0, 1, 4, 3, 2, 7, 6, 5, 8]], w = 210, sh = u * 260;
  for (let r = 0; r < ROWS; r++) { const q = []; let y = r; for (let c = -2; c < 9; c++) { const P = PERM[((c % 4) + 4) % 4], z = P[y]; for (let k = 0; k < 14; k++) q.push([(c + k / 14) * w + sh - 60, 40 + 80 * lerp(y, z, ease(k / 14))]); y = z; } o += path(PX, q, [C.acc, '#46527c', C.g, '#46527c', C.o, '#46527c', C.b, '#46527c', C.acc][r], 4, 'opacity="0.42"'); }
  const k = u < 0.5 ? 0 : 8 * seg(u, 0.52, 0.98), m = Math.floor(k) + go(k - Math.floor(k), 0.1, 0.9), hot = u > 0.36 ? [14, 15] : [];
  put(root, '.fig', svg(1280, 720, o + tray(26, 246, 57, Math.min(8, m), { swapped: true, hot }) + tray(1026, 246, 57, 0, { hot }), null));
}

function drawPerm(root, step, u) {
  // step 0: the strands of sigma, one by one; step 1: the images that are still free, a fan for each symbol
  const X = k => 95 + 130 * (k - 1), y0 = 62, y1 = 388, T = [0.48, 0.56, 0.64, 0.72], F = [0.2, 0.38, 0.45, 0.5]; let o = '', q = '';
  const f = i => step < 1 ? go(u, T[i], T[i] + 0.07) : u < 0.06 ? 1 - go(u, 0, 0.06) : go(u, F[i] + (i ? 0.03 : 0.1), F[i] + (i ? 0.07 : 0.15)), fade = step > 0 && u < 0.07;
  if (step > 0) [0, 1, 2, 3].forEach(i => { const a = go(u, F[i], F[i] + 0.03) * (1 - go(u, F[i] + (i ? 0.05 : 0.13), F[i] + (i ? 0.08 : 0.17))); if (a > 0) [1, 2, 3, 4].filter(k => !SG.slice(0, i).includes(k)).forEach(k => { const g = web([fall(i + 1, k)], X, y0, y1, { wd: 4, cols: [SYM[i]] }); o += `<g ${op(0.55 * a)}>${g.s}</g>` + `<circle cx="${X(k)}" cy="${y1}" r="33" fill="none" stroke="${SYM[i]}" stroke-width="3" ${op(a)}/>`; }); });
  o += web(SG.map((k, i) => fall(i + 1, k)), X, y0, y1, { upto: i => (fade ? 1 : f(i)), alpha: i => (fade ? f(i) : 1) }).s + nodes(X, y0, undefined, SYM) + nodes(X, y1);
  const seen = i => step > 0 ? f(i) : go(u, T[i] + 0.05, T[i] + 0.09); q = parens(52, 22, 288, 128) + cells(52, 24, [[1, 2, 3, 4], [2, 4, 1, 3]].map(r => r.map(String)), { w: 69, h: 60, gap: 4, size: 32, ink: (i, j) => SYM[j], op: (i, j) => (i ? seen(j) : 1) }) + mth(20, 98, '', C.ink, 30);
  figs(root, svg(580, 450, o), svg(392, 172, q, null));
}

function drawProduct(root, step, u) {
  // on the left tau above sigma, on the right sigma above tau; the strands are followed one after another
  const X = k => 78 + 104 * (k - 1), ys = [36, 178, 320], T = [0.51, 0.64, 0.77, 0.89], W = [0.12, 0.11, 0.11, 0.1], pic = (A, B, names, f, a) => {
    const D = A.map(i => B[i - 1]), g = web(A.map((b, i) => over(i + 1, b, D[i])), X, ys[0], ys[2], { upto: f, wd: 6 }), h = web(A.map((b, i) => over(i + 1, b, D[i])), X, ys[0], ys[2], { cols: Array(4).fill('#3a4366'), wd: 4 });
    return svg(480, 356, `<g ${op(a)}>` + h.s + g.s + nodes(X, ys[0], undefined, SYM) + nodes(X, ys[1]) + nodes(X, ys[2]) + mth(438, 116, `/${names[0]}/`, C.ink, 32) + mth(438, 258, `/${names[1]}/`, C.ink, 32) + '</g>'); };
  figs(root, pic(TA, SG, 'τσ', i => step > 0 ? 1 : go(u, T[i], T[i] + W[i]), 1), pic(SG, TA, 'στ', i => step < 1 ? 0 : go(u, 0.05 + 0.05 * i, 0.12 + 0.05 * i), 1));
}

const NINE = [5, 7, 9, 1, 4, 2, 3, 8, 6], WA = [1, 5, 4], WB = [2, 7, 3, 9, 6];
function drawCycles(root, step, u) {
  // the nine symbols on a circle, and at the end of step 1 pulled apart into their cycles; in step 2 sparks run along the arrows
  const s = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.82, 0.94), P = Array.from({ length: 9 }, (_, i) => spot([320, 240], 192, i, 9)), Q = []; let o = '';
  WA.forEach((x, k) => { Q[x - 1] = spot([150, 150], 92, k, 3); }); WB.forEach((x, k) => { Q[x - 1] = spot([442, 258], 138, k, 5); }); Q[7] = [150, 400];
  const at = i => [lerp(P[i][0], Q[i][0], s), lerp(P[i][1], Q[i][1], s)], ia = x => WA.indexOf(x), ib = x => WB.indexOf(x), T0 = [0.44, 0.52, 0.6], T1 = [0.2, 0.27, 0.32, 0.36, 0.41];
  const on = x => ia(x) >= 0 ? (step > 0 ? 1 : go(u, T0[ia(x)], T0[ia(x)] + 0.05)) : ib(x) >= 0 ? (step > 1 ? 1 : step < 1 ? 0 : go(u, T1[ib(x)], T1[ib(x)] + 0.04)) : 0, lit = x => ia(x) >= 0 ? (step > 0 ? 1 : go(u, ia(x) ? T0[ia(x) - 1] + 0.04 : 0.36, ia(x) ? T0[ia(x) - 1] + 0.08 : 0.4)) : ib(x) >= 0 ? (step > 1 ? 1 : step < 1 ? 0 : go(u, ib(x) ? T1[ib(x) - 1] + 0.03 : 0.14, ib(x) ? T1[ib(x) - 1] + 0.06 : 0.18)) : 0;
  const gone = step > 0 ? 1 : go(u, 0.2, 0.3), mixed = (i, c, a) => link(at(i), at(NINE[i] - 1), c, 4, { r: 29, bend: lerp(0, ia(i + 1) >= 0 ? 24 : 16, s), head: true, op: a });
  NINE.forEach((y, i) => { if (y === i + 1) return; o += mixed(i, '#4a5478', 0.8 * gone * (1 - on(i + 1))) + mixed(i, ia(i + 1) >= 0 ? C.acc : C.g, on(i + 1)); });
  const run = (W, c, a, b) => { if (step > 1 && u > a && u < b) W.forEach(x => { const i = x - 1, j = NINE[i] - 1, z = ((u - a) / (b - a) * 2) % 1, p = at(i), q = at(j), bend = ia(x) >= 0 ? 24 : 16, L = Math.hypot(q[0] - p[0], q[1] - p[1]), m = [(p[0] + q[0]) / 2 + (q[1] - p[1]) / L * bend, (p[1] + q[1]) / 2 - (q[0] - p[0]) / L * bend], e = [0, 1].map(d => (1 - z) ** 2 * p[d] + 2 * z * (1 - z) * (2 * m[d] - (p[d] + q[d]) / 2) + z * z * q[d]); o += dot(PX, ...e, '#ffffff', 7, ''); }); };
  run(WA, C.acc, 0.4, 0.5); run(WB, C.g, 0.5, 0.6); run(WB, C.g, 0.62, 0.72); run(WA, C.acc, 0.72, 0.82);
  const e8 = step > 1 ? 1 : step < 1 ? 0 : go(u, 0.64, 0.68);
  NINE.forEach((_, i) => { const x = i + 1, l = lit(x), c = ia(x) >= 0 ? C.acc : C.g; o += node(at(i), String(x), { r: 27, size: 27, ring: C.ink3 }) + (l > 0 ? `<g ${op(l)}><circle cx="${n2(at(i)[0])}" cy="${n2(at(i)[1])}" r="27" fill="${c}"/>${text(at(i)[0], at(i)[1] + 9, x, '#0f121a', 26, 'middle', 'font-weight="700"')}</g>` : '') + (x === 8 && e8 > 0 ? `<circle cx="${n2(at(i)[0])}" cy="${n2(at(i)[1])}" r="34" fill="none" stroke="${C.y}" stroke-width="3" ${op(e8)}/>` : ''); });
  root.querySelector('.more').style.opacity = step < 1 || (step === 1 && u < 0.48) ? 1 : 0;
  put(root, '.fig', svg(620, 480, o)); const f = root.querySelectorAll('.fc'), h = step < 2 ? -1 : during(u, 0.4, 0.5) + during(u, 0.72, 0.82) > 0.5 ? 0 : during(u, 0.5, 0.72) > 0.5 ? 1 : -1; f.forEach((n, i) => { n.style.textDecoration = 'none'; n.style.opacity = h < 0 || h === i % 2 ? 1 : 0.4; });
}

/** Two wheels that turn together, and below them the steps up to L: marks where the first and where the second is home. */
function turning(W, j, L, { alpha = 1, track = 1 } = {}) {
  const [A, B] = W, ra = A.length < 4 ? 88 : 98, rb = B.length > 4 ? 116 : 98, x = k => 46 + (548 / L) * k, k = Math.floor(j + 1e-6), f = j - k, z = k + ease(f); let o = wheel([165, 168], ra, A, z, C.acc) + wheel([452, 168], rb, B, z, C.g) + `<g ${op(track)}>`;
  o += line(PX, x(0), 400, x(L), 400, '#3a4258', 2) + line(PX, x(0), 440, x(L), 440, '#3a4258', 2);
  for (let i = 0; i <= L; i++) { const seen = z >= i - 1e-6, both = i % A.length === 0 && i % B.length === 0; if (i % A.length === 0) o += dot(PX, x(i), 400, seen ? C.acc : '#39415a', 9, ''); if (i % B.length === 0) o += dot(PX, x(i), 440, seen ? C.g : '#39415a', 9, ''); o += text(x(i), 478, i, seen ? C.ink : C.ink3, 18); if (both && i > 0 && seen) o += `<rect x="${n2(x(i) - 17)}" y="382" width="34" height="76" rx="12" fill="none" stroke="#ffffff" stroke-width="3"/>`; }
  return `<g ${op(alpha)} transform="translate(0 ${n2(70 * (1 - track))})">` + o + line(PX, x(z), 384, x(z), 456, C.y, 3) + '</g></g>';
}
function drawOrder(root, step, u) {
  // the two wheels of the last scene; in step 1 first (1 2)(3 4), then a product of two cycles that share the symbol 2
  if (step < 1) { const j = u < 0.22 ? 0 : 15 * seg(u, 0.24, 0.93); put(root, '.fig', svg(640, 500, turning([WA, WB], j, 15))); say(root, '.rd-j', Math.floor(j + 1e-6)); return; }
  const a = 1 - go(u, 0.38, 0.43), b = go(u, 0.42, 0.46), c = go(u, 0.64, 0.69), j = 2 * seg(u, 0.47, 0.58), z = Math.floor(j + 1e-6) + ease(j - Math.floor(j + 1e-6)), d = go(u, 0.83, 0.88); let o = a > 0 ? turning([WA, WB], 15, 15, { alpha: a }) : '';
  if (b > 0) o += `<g ${op(b)}>` + mth(118, 128, '(1 2)(3 4)', C.ink, 30) + wheel([310, 118], 58, [1, 2], z, C.acc, { a0: 180, label: false }) + wheel([510, 118], 58, [3, 4], z, C.g, { a0: 180, label: false }) + text(118, 166, 'order 2', C.ink2, 21) + '</g>';
  if (c > 0) o += `<g ${op(c)}>` + line(PX, 40, 236, 600, 236, C.rule, 2) + mth(118, 358, '(1 2)(2 3)', C.ink, 30) + '</g>' + (d > 0 ? `<g ${op(d)}>` + mth(118, 402, '= (1 2 3)', C.o, 30) + text(118, 440, 'order 3', C.ink2, 21) + wheel([410, 372], 78, [1, 2, 3], 3 * go(u, 0.88, 0.98), C.o, { label: false }) + '</g>' : '');
  if (c > 0 && d < 1) o += `<g ${op(c * (1 - d))}>` + [[0, 1], [1, 2]].map(([p, q]) => link([290 + 120 * p, 372], [290 + 120 * q, 372], C.o, 4, { r: 28, bend: 18, head: true }) + link([290 + 120 * q, 372], [290 + 120 * p, 372], C.o, 4, { r: 28, bend: 18, head: true })).join('') + [1, 2, 3].map((x, i) => node([290 + 120 * i, 372], String(x), { r: 26, ring: C.o })).join('') + '</g>';
  put(root, '.fig', svg(640, 500, o)); say(root, '.rd-j', 15);
}

const FAR = [4, 2, 3, 1];
function drawSign(root, step, u) {
  // the crossings of sigma, counted; in step 1 the lower ends move until the strands show the transposition (1 4)
  const X = k => 95 + 130 * (k - 1), y0 = 62, y1 = 388, s = step < 1 ? 0 : go(u, 0.06, 0.3), T = step < 1 ? [0.41, 0.44, 0.47] : null, w = web(SG.map((k, i) => fall(i + 1, lerp(k, FAR[i], s))), X, y0, y1);
  const vis = (q, k) => step < 1 ? go(u, T[k], T[k] + 0.03) : s < 1 ? 1 - go(u, 0, 0.05) : q[2] === 0 && q[3] === 3 ? go(u, 0.33, 0.37) : go(u, 0.48, 0.54), n = step > 0 ? w.at.filter((q, k) => vis(q, k) > 0.5).length : T.filter(t => u > t + 0.02).length, all = step < 1 || u < 0.05 ? 3 : 5;
  const hint = step < 1 ? during(u, 0.06, 0.4) : 0, first = w.at[0];
  put(root, '.fig', svg(580, 450, w.s + nodes(X, y0, undefined, SYM) + nodes(X, y1) + (hint > 0 && first ? `<circle cx="${n2(first[0])}" cy="${n2(first[1])}" r="24" fill="none" stroke="${C.y}" stroke-width="4" ${op(hint)}/>` : '') + w.at.map((q, k) => cross(q, vis(q, k))).join('')));
  const done = step < 1 ? u > 0.9 : u > 0.84 || u < 0.025; say(root, '.rd-n', (step < 1 ? u < 0.431 : u > 0.025 && u < 0.352) ? '–' : n); put(root, '.rd-s', done ? `<b>−1</b>, odd` : '–');
  root.querySelectorAll('.pm').forEach((e, i) => { e.style.opacity = step > 0 ? 1 : go(u, i ? 0.74 : 0.54, i ? 0.78 : 0.58); });
}

function drawMultiply(root, step, u) {
  // tau above sigma, then both layers are pulled into one; strand 2 bends a little at first and strand 3 in the end, or three strands would meet in one point
  const X = k => 90 + 118 * (k - 1), s = step > 0 ? 1 : go(u, 0.5, 0.82), fs = TA.map((b, i) => { const h = over(i + 1, b, ST[i]), f = t => h(t) - (i === 1 && t < 0.5 ? 0.5 * Math.sin(TAU * t) ** 2 : 0), g = t => lerp(i + 1, ST[i], ease(t)) + (i === 2 ? 0.42 * Math.sin(Math.PI * t) : 0); return t => lerp(f(t), g(t), s); }), w = web(fs, X, 44, 456), a = step > 0 ? 1 : u < 0.5 ? 0 : 1, mid = 1 - go(s, 0, 0.12);
  const up = w.at.filter(q => q[1] < 250), dn = w.at.filter(q => q[1] >= 250), vis = q => step > 0 || u > 0.46 ? 1 : q[1] < 250 ? go(u, 0.29, 0.33) : go(u, 0.35, 0.39), grow = step > 0 ? 1 : go(u, 0.13, 0.25);
  put(root, '.fig', svg(560, 500, w.s + nodes(X, 44, undefined, SYM) + (mid > 0 ? `<g ${op(mid)}>` + nodes(X, 250) + '</g>' : '') + nodes(X, 456) + w.at.map(q => cross(q, vis(q))).join('') + (mid > 0 ? mth(516, 158, '/τ/', C.ink, 32, 'middle', op(mid)) + mth(516, 364, '/σ/', C.ink, 32, 'middle', op(mid)) : mth(516, 262, '/στ/', C.ink, 32, 'middle', op(1)))));
  const n = step > 0 || u > 0.42 ? w.at.length : u > 0.37 ? up.length + dn.length : u > 0.31 ? up.length : 0; say(root, '.rd-n', step < 1 && u < 0.3 ? '–' : n); say(root, '.rd-p', step < 1 && u < 0.43 ? '–' : n % 2 ? 'odd' : 'even');
}

function drawSwaps(root, step, u) {
  // four places on a wheel in the order 1, 2, 4, 3; place 1 changes its token with 2, then with 4, then with 3
  const c = [250, 236], r = 138, PL = [1, 2, 4, 3], at = x => spot(c, r, PL.indexOf(x), 4), T = [[0.41, 0.49], [0.51, 0.58], [0.6, 0.67]], pos = { 1: at(1), 2: at(2), 3: at(3), 4: at(4) }, here = { 1: 1, 2: 2, 3: 3, 4: 4 }; let o = `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="#3a4258" stroke-width="2.5"/>`, act = -1;
  [2, 4, 3].forEach((p, k) => { const s = step > 0 ? 1 : go(u, ...T[k]), a = here[1], b = here[p]; if (s <= 0) return; const A = at(1), B = at(p), n = unit([B[1] - A[1], A[0] - B[0]]), z = 30 * Math.sin(Math.PI * s); if (s < 1) act = k; pos[a] = [lerp(A[0], B[0], s) + n[0] * z, lerp(A[1], B[1], s) + n[1] * z]; pos[b] = [lerp(B[0], A[0], s) - n[0] * z, lerp(B[1], A[1], s) - n[1] * z]; if (s >= 1) { here[1] = b; here[p] = a; pos[a] = at(p); pos[b] = at(1); } });
  const arrows = step > 0 ? 1 : go(u, 0.68, 0.74); PL.forEach((x, k) => { const q = spot(c, r, k + 0.5, 4), l = spot(c, r + 58, k, 4); o += `<path d="M-9 -10 L8 0 L-9 10" transform="translate(${n2(q[0])} ${n2(q[1])}) rotate(${n2(90 * k + 45)})" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" ${op(arrows)}/>` + `<circle cx="${n2(at(x)[0])}" cy="${n2(at(x)[1])}" r="37" fill="${C.bg}" stroke="${act >= 0 && (x === 1 || x === [2, 4, 3][act]) ? '#ffffff' : '#3a4258'}" stroke-width="3"/>` + text(l[0], l[1] + 7, x, C.ink3, 20); });
  [1, 2, 3, 4].forEach(x => { o += dot(PX, ...pos[x], SYM[x - 1], 29, '') + text(pos[x][0], pos[x][1] + 9, x, '#0f121a', 27, 'middle', 'font-weight="700"'); });
  put(root, '.fig', svg(500, 474, o)); root.querySelectorAll('.fac').forEach((n, i) => { const k = 2 - i, on = step > 0 || u > T[k][0] - 0.02; n.style.opacity = on ? 1 : 0.25; n.style.background = act === k ? '#3a3568' : 'none'; });
}

// ---- the 24 elements of S4, the even ones in the first row ----
const S4 = (() => { const out = [], rec = (p, rest) => rest.length ? rest.forEach((x, i) => rec([...p, x], rest.filter((_, j) => j !== i))) : out.push(p); rec([], [1, 2, 3, 4]); return out; })();
const cyclesOf = p => { const seen = {}, r = []; p.forEach((_, i) => { let x = i + 1; if (seen[x]) return; const c = []; while (!seen[x]) { seen[x] = 1; c.push(x); x = p[x - 1]; } if (c.length > 1) r.push(c); }); return r; };
const KIND = p => { const l = cyclesOf(p).map(c => c.length).sort().join(''); return { '': 0, 22: 1, 3: 2, 2: 3, 4: 4 }[l]; };
const ORDER = S4.map(p => ({ p, k: KIND(p), name: cyclesOf(p).map(c => '(' + c.join(' ') + ')').join('') || 'e' })).sort((a, b) => a.k - b.k || (a.name < b.name ? -1 : 1));
const PAIR = ORDER.slice(0, 12).map(e => { const q = e.p.map(x => (x === 1 ? 2 : x === 2 ? 1 : x)).join(''); return ORDER.findIndex(z => z.p.join('') === q) - 12; });   // (1 2) times e
const BOX = [[1, -1], [-1, -1], [-1, 1], [1, 1]];   // places 1, 2, 3, 4: anticlockwise, from the top right
function drawAlt(root, step, u) {
  const w = 97.3, y = [44, 316], T = [0.32, 0.43, 0.58, 0.73, 0.87], cols = [C.ink2, C.b, C.g, C.o, C.acc], pairs = step < 1 ? 0 : seg(u, 0.6, 0.84); let o = '';
  if (pairs > 0) PAIR.forEach((j, i) => { const f = go(pairs, i / 13, i / 13 + 0.12); if (f > 0) { const x0 = w * (i + 0.5), x1 = w * (j + 0.5), a = y[0] + 132, b = y[1] - 7, q = []; for (let k = 0; k <= 20 * f; k++) q.push([lerp(x0, x1, ease(k / 20)), lerp(a, b, k / 20)]); o += path(PX, q, '#9aa3bd', 2.5, 'opacity="0.8"'); } });
  ORDER.forEach((e, i) => { const row = i < 12 ? 0 : 1, cx = w * (i % 12 + 0.5), cy0 = y[row] + 46, b = step > 0 ? 1 : go(u, 0.03 + 0.008 * i, 0.07 + 0.008 * i), a = step > 0 ? 1 : go(u, T[e.k] + 0.006 * (i % 8), T[e.k] + 0.03 + 0.006 * (i % 8)), at = x => [cx + 23 * BOX[x - 1][0], cy0 + 23 * BOX[x - 1][1]], c = cols[e.k], line2 = 0.3 + 0.7 * a; if (b <= 0) return;
    let g = `<rect x="${n2(cx - 44)}" y="${y[row]}" width="88" height="126" rx="12" fill="#1a2032" stroke="#2f3750" stroke-width="1.5"/>`;
    cyclesOf(e.p).forEach(z => { if (z.length === 2) g += line(PX, ...at(z[0]), ...at(z[1]), c, 4); else z.forEach((x, k) => { g += link(at(x), at(z[(k + 1) % z.length]), c, 2.6, { r: 6, head: true, bend: z.length === 4 && Math.abs(x - z[(k + 1) % 4]) === 2 ? 3 : 0 }); }); });
    o += `<g ${op(b * line2)}>` + g + [1, 2, 3, 4].map(x => dot(PX, ...at(x), e.p[x - 1] === x ? C.ink3 : C.ink, 5.5, '')).join('') + mth(cx, y[row] + 111, e.name, C.ink, 18).replace('stroke="#131722" stroke-width="6" ', '') + '</g>'; });
  const fr = step < 1 ? 0 : go(u, 0.03, 0.08), fb = step < 1 ? 0 : go(u, 0.11, 0.15); const lab = (x, t, k, yy, c) => { const a = step > 0 ? 1 : go(u, T[k], T[k] + 0.03); return sub(x, yy, t, c, 19, op(a)); };
  o += lab(w * 0.5, 'identity', 0, 30, C.ink2) + lab(w * 2.5, '3 double transpositions', 1, 30, C.b) + lab(w * 8, '8 cycles of length 3', 2, 30, C.g) + lab(w * 3, '6 transpositions', 3, 470, C.o) + lab(w * 9, '6 cycles of length 4', 4, 470, C.acc);
  put(root, '.fig', svg(1168, 484, o + `<rect x="1.5" y="${y[0] - 5}" width="1165" height="136" rx="15" fill="none" stroke="#ffffff" stroke-width="2.5" ${op(fr)}/>` + `<rect x="1.5" y="${y[1] - 5}" width="1165" height="136" rx="15" fill="none" stroke="${C.ink3}" stroke-width="2.5" stroke-dasharray="8 7" ${op(fb)}/>`, null));
}

function drawFifteen(root, step, u) {
  // eight moves, after which the empty square is home again; then the tray in order, where 14 and 15 change places
  const M0 = [0.5, 0.68], M1 = [0.22, 0.29, 0.36, 0.43, 0.5, 0.57], T = step < 1 ? M0 : M1, D = step < 1 ? 0.1 : 0.06; let k = step < 1 ? 0 : 2; if (step < 2) T.forEach(t => { k += go(u, t, t + D); }); else k = 8;
  const b = step < 1 ? 0 : step < 2 ? go(u, 0.03, 0.1) : 1 - go(u, 0.02, 0.08), fade = step < 2 ? 0 : go(u, 0.02, 0.09), sw = step < 2 ? 0 : go(u, 0.14, 0.32); let o = '';
  if (fade < 1) o += tray(22, 22, 112, k, { board: b, sixteen: step > 0 ? 1 : go(u, 0.24, 0.32), alpha: 1 - fade }); if (fade > 0) o += tray(22, 22, 112, 0, { swap: sw, hot: u > 0.12 ? [14, 15] : [], sixteen: 1, alpha: fade });
  put(root, '.fig', svg(492, 492, o)); const n = Math.floor(k + 0.5), w = WAY[n]; say(root, '.rd-k', n); root.querySelectorAll('.mv').forEach((e, i) => { const j = 7 - i; e.style.opacity = n > j ? 1 : 0; });
  put(root, '.rd-c', step < 1 ? '' : `<svg width="34" height="34" viewBox="0 0 34 34" style="display:inline-block;vertical-align:-6px"><rect x="2" y="2" width="30" height="30" rx="6" fill="${((w.e >> 2) + w.e) % 2 ? '#1c2233' : '#66708f'}" stroke="${C.y}" stroke-width="2.5"/></svg> ${((w.e >> 2) + w.e) % 2 ? 'dark' : 'light'}`);
}

// ---- the square: M is the map of the plane (y up) that has been applied to the card ----
const rotM = a => rot(a * RAD), reflM = (a, k) => { const c = Math.cos(a * RAD), s = Math.sin(a * RAD); return [[c * c + k * s * s, (1 - k) * c * s], [(1 - k) * c * s, s * s + k * c * c]]; };   // k from 1 (nothing done) to -1 (reflected in the line at angle a)
const PLACE = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
function sqr(cx, cy, h, M, { tr = 19, places = 1, names = 1, axis = null, axisOp = 1, outline = true, ring = () => 0, ringCol = '#ffffff', arc = true } = {}) {
  const P = q => { const v = mul(M, q); return [cx + h * v[0], cy - h * v[1]]; }, back = M[0][0] * M[1][1] - M[0][1] * M[1][0] < 0, F = k => [cx + h * PLACE[k][0], cy - h * PLACE[k][1]]; let o = '';
  if (outline) o += area(PX, [0, 1, 2, 3].map(F), 'none', `stroke="${C.ink3}" stroke-width="2" stroke-dasharray="6 6" stroke-linejoin="round"`);
  o += area(PX, PLACE.map(P), back ? '#4b3a26' : '#26305a', `fill-opacity="0.85" stroke="${back ? '#a58a5a' : '#7683c9'}" stroke-width="3" stroke-linejoin="round"`);
  if (arc) { const q = []; for (let k = 0; k <= 26; k++) { const a = (20 + 10.5 * k) * RAD; q.push(P([0.42 * Math.cos(a), 0.42 * Math.sin(a)])); } const e = q[26], d = unit(add(q[26], q[24], -1).map((x, i) => x + 1e-6 * i)), z = h * 0.13; o += path(PX, q.slice(0, 26), back ? '#a58a5a' : '#7683c9', h > 60 ? 3 : 2) + area(PX, [add(e, d, z * 0.7), add(add(e, d, -z * 0.7), [-d[1], d[0]], z * 0.75), add(add(e, d, -z * 0.7), [d[1], -d[0]], z * 0.75)], back ? '#a58a5a' : '#7683c9'); }
  if (axis !== null) { const v = [Math.cos(axis * RAD), Math.sin(axis * RAD)], L = h * (axis % 90 ? 1.7 : 1.45); o += line(PX, cx - L * v[0], cy + L * v[1], cx + L * v[0], cy - L * v[1], C.y, h > 60 ? 3 : 2.2, `stroke-dasharray="${h > 60 ? '10 8' : '5 5'}" ${op(axisOp)}`); }
  [0, 1, 2, 3].forEach(k => { const f = F(k), z = 1.43; if (places) o += text(cx + h * z * PLACE[k][0], cy - h * z * PLACE[k][1] + 7, k + 1, C.ink3, 21, 'middle', op(places)); const g = ring(k); if (g > 0) o += `<circle cx="${n2(f[0])}" cy="${n2(f[1])}" r="${tr + 9}" fill="none" stroke="${ringCol}" stroke-width="4" ${op(g)}/>`; });
  [0, 1, 2, 3].forEach(k => { const q = P(PLACE[k]); o += dot(PX, ...q, '#8790aa', tr, '') + (names > 0 ? `<g ${op(names)}>` + dot(PX, ...q, SYM[k], tr, '') + (tr > 12 ? text(q[0], q[1] + 7.5, k + 1, '#0f121a', 22, 'middle', 'font-weight="700"') : '') + '</g>' : ''); });
  return o;
}
const D4 = [['e', 'e', rotM(0), null], ['/r/', '(1 2 3 4)', rotM(90), null], ['/r/^{2}', '(1 3)(2 4)', rotM(180), null], ['/r/^{3}', '(1 4 3 2)', rotM(270), null], ['/s/', '(2 4)', reflM(45, -1), 45], ['/rs/', '(1 2)(3 4)', reflM(90, -1), 90], ['/r/^{2}/s/', '(1 3)', reflM(135, -1), 135], ['/r/^{3}/s/', '(1 4)(2 3)', reflM(0, -1), 0]];
function drawSquare(root, step, u) {
  const c = [236, 240], h = 104; let o = '';
  if (step < 1) { const nm = go(u, 0.47, 0.53), a = u < 0.47 ? 90 * (0.5 * go(u, 0.18, 0.28) + 0.5 * go(u, 0.33, 0.42)) : 90 * go(u, 0.72, 0.85); o = sqr(...c, h, rotM(a), { names: nm, places: nm, arc: u > 0.4 }); }
  else if (step === 1) { const b = 1 - go(u, 0, 0.1); o = sqr(...c, h, u < 0.42 ? rotM(90 * b) : reflM(45, 1 - 2 * go(u, 0.44, 0.62)), { axis: 45, axisOp: go(u, 0.24, 0.34) }); }
  else { const b = go(u, 0, 0.07), t = 180 * go(u, 0.27, 0.36), f = go(u, 0.5, 0.58), M = u < 0.08 ? reflM(45, -1 + 2 * b) : matmul(reflM(45, 1 - 2 * f), rotM(t)), a1 = during(u, 0.2, 0.39), a2 = go(u, 0.39, 0.43) * (1 - go(u, 0.62, 0.66)); o = sqr(...c, h, M, { ring: k => Math.max(a1, k === 1 || k === 3 ? a2 : 0), ringCol: u < 0.39 ? C.acc : C.g, axis: 45, axisOp: u < 0.1 ? 1 - b : during(u, 0.46, 0.64) }); }
  let g = ''; if (step > 1) D4.forEach(([n, p, M, ax], i) => { const k = i % 4, a = go(u, i < 4 ? 0.72 + 0.012 * k : 0.79 + 0.012 * k, i < 4 ? 0.75 + 0.012 * k : 0.82 + 0.012 * k), x = 84 + 162 * k, y = 74 + 212 * (i >> 2), e = go(u, 0.05, 0.1), one = go(u, 0.24 + 0.02 * k, 0.28 + 0.02 * k), two2 = go(u, i < 4 ? 0.45 : 0.51, i < 4 ? 0.49 : 0.55), P = q => { const v = mul(M, q); return [x + 36 * v[0], y - 36 * v[1]]; };
    // a column for each place of corner 1, and in it the two choices for corner 2
    if (a < 1) g += area(PX, PLACE.map(q => [x + 36 * q[0], y - 36 * q[1]]), 'none', `stroke="${C.ink3}" stroke-width="2" stroke-dasharray="6 6" ${op(e * (1 - a))}`) + line(PX, ...P(PLACE[0]), ...P(PLACE[1]), C.ink2, 3, op(two2)) + dot(PX, ...P(PLACE[0]), SYM[0], 9, op(one)) + dot(PX, ...P(PLACE[1]), SYM[1], 9, op(two2));
    if (a > 0) g += `<g ${op(a)}>` + sqr(x, y, 36, M, { tr: 9, places: 0, outline: false, axis: ax, arc: false }) + mth(x, y + 82, n, C.ink, 26) + (i ? mth(x, y + 112, p, C.ink2, 20) : '') + '</g>'; });
  figs(root, svg(472, 480, o), step > 1 ? svg(660, 420, g) : '');
}

function drawRelation(root, step, u) {
  // step 0: s, then r, then s on the left card, the inverse of r on the right one; step 1: s r and r s, which are different reflections
  const c = [190, 214], h = 86, w = 380, H = 372, word = (L, on, y = 34) => L.map((t, i) => mth(190 + (i - (L.length - 1) / 2) * 34, y, `/${t}/`, on === i ? '#ffffff' : on === -1 ? C.ink : C.ink3, on === i ? 36 : 30)).join('');
  if (step < 1) { const a = go(u, 0.23, 0.31), b = go(u, 0.33, 0.41), d = go(u, 0.43, 0.51), M = matmul(reflM(45, 1 - 2 * d), matmul(rotM(90 * b), reflM(45, 1 - 2 * a))), on = u < 0.22 || u > 0.53 ? -1 : u < 0.32 ? 2 : u < 0.42 ? 1 : 0, bk = go(u, 0.7, 0.8), lb = go(u, 0.85, 0.89);
    figs(root, svg(w, H, word(['s', 'r', 's'], on) + sqr(...c, h, M, { axis: 45, axisOp: Math.max(during(u, 0.2, 0.32), during(u, 0.42, 0.53)) })), svg(w, H, sub(190, 34, 'the start', C.ink3, 21, op(1 - go(u, 0.66, 0.7))) + mth(190, 34, '/r/^{−1}', C.ink, 30, 'middle', op(lb)) + sqr(...c, h, rotM(-90 * bk)))); return; }
  const f = go(u, 0, 0.04), n = go(u, 0.04, 0.08), a = go(u, 0.05, 0.1), b = go(u, 0.11, 0.17), e = go(u, 0.27, 0.31), a2 = go(u, 0.31, 0.36), b2 = go(u, 0.37, 0.43), ax = go(u, 0.17, 0.21), bx = go(u, 0.43, 0.47);
  const A = f < 1 ? sqr(...c, h, rotM(-90)) : sqr(...c, h, matmul(reflM(45, 1 - 2 * b), rotM(90 * a)), b < 1 ? { axis: 45, axisOp: during(u, 0.1, 0.17) } : { axis: 0, axisOp: ax }), B = e <= 0 ? sqr(...c, h, rotM(-90)) : sqr(...c, h, matmul(rotM(90 * b2), reflM(45, 1 - 2 * a2)), b2 < 1 ? { axis: 45, axisOp: during(u, 0.3, 0.37) } : { axis: 90, axisOp: bx });
  figs(root, svg(w, H, `<g ${op(f < 1 ? 1 - f : n)}>${f < 1 ? word(['s', 'r', 's'], -1) : mth(190, 34, b < 1 ? '/sr/' : '/sr/ = /r/^{−1}/s/', C.ink, 30)}${A}</g>`), svg(w, H, `<g ${op(e > 0 ? e : 1 - f * 0.999)}>${e > 0 ? mth(190, 34, '/rs/', C.r, 32) : mth(190, 34, '/r/^{−1}', C.ink, 30)}${B}</g>`));
}

function drawCayley(root, step, u) {
  // left a group of six elements, moved on by x -> g x with g of order 3; then the units modulo 8, multiplied by 3, 5 and 7
  const at = (i, x0) => [x0 + [0, 116, 116, 0][i], [98, 98, 214, 214][i]], U = [1, 3, 5, 7]; let o = '';
  const a = step > 0 ? 1 : go(u, 0.28, 0.33), mv = step > 0 ? 1 : go(u, 0.5, 0.58), T1 = [[92, 176], [30, 0]], tri = [spot([88, 156], 48, 0, 3), spot([88, 156], 48, 1, 3), spot([88, 156], 48, 2, 3), spot([204, 156], 48, 0, 3), spot([204, 156], 48, 1, 3), spot([204, 156], 48, 2, 3)], SC = [C.acc, C.g, C.o, C.b, '#d98be0', '#a8b0c8'];
  o += `<g transform="translate(${n2(step > 0 ? 0 : 438 * (1 - go(u, 0.56, 0.63)))} 0)" ${op(step > 0 ? 1 : go(u, 0.17, 0.22))}><rect x="16" y="62" width="260" height="188" rx="60" fill="#161b29" stroke="#3a4258" stroke-width="2"/>` + mth(146, 284, '/x/ ↦ /gx/', C.ink, 26, 'middle', op(a)) + [0, 1, 2, 3, 4, 5].map(i => link(tri[i], tri[i < 3 ? (i + 1) % 3 : 3 + (i - 2) % 3], C.ink2, 3, { r: 16, head: true, op: a })).join('') + [0, 1, 2, 3, 4, 5].map(i => { const j = i < 3 ? (i + 1) % 3 : 3 + (i - 2) % 3; return dot(PX, lerp(tri[i][0], tri[j][0], mv), lerp(tri[i][1], tri[j][1], mv), SC[i], 13, ''); }).join('') + '</g>';
  [[3, [1, 0, 3, 2], C.o, step > 0 ? 1 : go(u, 0.62, 0.66), step > 0 ? 1 : go(u, 0.88, 0.95), '(1 3)(5 7)'], [5, [2, 3, 0, 1], C.g, step < 1 ? 0 : go(u, 0.02, 0.06), step < 1 ? 0 : go(u, 0.06, 0.13), '(1 5)(3 7)'], [7, [3, 2, 1, 0], C.b, step < 1 ? 0 : go(u, 0.08, 0.12), step < 1 ? 0 : go(u, 0.12, 0.19), '(1 7)(3 5)']].forEach(([g, p, c, f, s, name], k) => { if (f <= 0) return; const x0 = 390 + 296 * k, ar = k ? f : step > 0 ? 1 : go(u, 0.82, 0.87); let z = '';
    [0, 1, 2, 3].forEach(i => { if (i < p[i]) z += link(at(i, x0), at(p[i], x0), c, 4, { r: 27, head: true, bend: 9, op: ar }) + link(at(p[i], x0), at(i, x0), c, 4, { r: 27, head: true, bend: 9, op: ar }); }); U.forEach((v, i) => { z += node(at(i, x0), String(v), { r: 25, ring: c, size: 26 }); });
    o += `<g ${op(f)}>` + z + mth(x0 + 58, 40, `× ${g}`, c, 28) + mth(x0 + 58, 284, name, C.ink, 25, 'middle', op(ar)) + '</g>'; if (s > 0 && s < 1) U.forEach((v, i) => { const q = at(i, x0), r = at(p[i], x0), n = unit([r[1] - q[1], q[0] - r[0]]), b = 9 * 2 * Math.sin(Math.PI * s) * 0.55; o += dot(PX, lerp(q[0], r[0], s) + n[0] * b, lerp(q[1], r[1], s) + n[1] * b, '#ffffff', 7, ''); }); });
  put(root, '.fig', svg(1168, 304, o));
}

function drawQuestion(root, step, u) { const j = step < 1 ? 0 : 12 * seg(u, 0.05, 0.5); put(root, '.fig', svg(640, 500, turning([[1, 4, 2], [3, 5, 6, 7]], j, 12, { track: step < 1 ? 0 : go(u, 0.01, 0.06) }))); say(root, '.rd-j', Math.floor(j + 1e-6)); }

const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(3, 'Permutation and<br>dihedral groups', 'Cycles, signs, and a puzzle without a solution', 'Abstract Algebra'),
    steps: [{ anim: true, say: 'Welcome to this class on permutation groups. Fifteen tiles slide in a tray. Two of them are swapped, and the others are in order. Can you slide them all into order? In eighteen eighty, there were prizes for a solution. Today we prove that there is none.' }],
  },
  {
    id: 'perm', chapter: 'Rearranging a set', draw: drawPerm,
    html: head(1, 'Rearranging a set') + `<div class="cols"><div class="col" style="width:580px"><div class="fig"></div></div><div class="col grow">
        ${card('Permutation of a set', `<p>a bijection from the set to itself</p>`, '')}
        <div style="display:flex;align-items:center;justify-content:center">${m(R`\sigma =`)}<div class="fig"></div></div>
        <div data-s="1"><div data-at="1:0.68">${card('Symmetric group', `<p>${m('S_n')}: all permutations of ${m(R`\{1, 2, \dots, n\}`)}, with composition</p>` + M(R`|S_n| = n! \qquad |S_4| = 4\cdot3\cdot2\cdot1 = 24`), 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A permutation is a bijection from a set to itself. Every symbol has one image, and no two symbols share an image. Here, one goes to two, two goes to four, three goes to one, and four goes to three. In two-line notation, each symbol stands above its image.' },
      { anim: true, say: 'How many permutations of four symbols are there? The first symbol has four possible images. Then three are left, then two, then one. That makes twenty-four. The permutations of n symbols form a group, the symmetric group S n, with n factorial elements.' },
    ],
  },
  {
    id: 'product', chapter: 'Products, from right to left', draw: drawProduct,
    html: head(1, 'Products, from right to left') + `<div class="stack tight" style="gap:16px"><div data-at="0:0.12">${M(R`(\sigma\tau)(i) = \sigma(\tau(i)): \qquad \text{first } \tau, \text{ then } \sigma`)}</div>
        <div style="display:flex;justify-content:center;gap:90px"><div><div class="fig"></div><div data-at="0:0.96" style="margin-top:12px">${M(R`\sigma\tau = ${two(ST)}`)}</div></div><div data-s="1"><div class="fig"></div><div data-at="1:0.25" style="margin-top:12px">${M(R`\tau\sigma = ${two(TS)}`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'The operation is composition. Sigma tau means: first tau, then sigma. We read from right to left, as for functions. Follow the strands. One goes to three, and back to one. Two stays, and then goes to four. Three goes to four, and back to three. Four goes to one, and then to two.' },
      { anim: true, say: 'Now change the order: first sigma, then tau. The result is different. So S four is not abelian, and neither is any S n with n at least three. Some books read products from left to right.' },
    ],
  },
  {
    id: 'cycles', chapter: 'Follow the arrows', draw: drawCycles,
    html: head(1, 'Follow the arrows') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow">
        ${M(R`\sigma = ${two(NINE)}`, 21)}
        <div style="text-align:center;font-size:29px"><span data-at="0:0.82">${m(R`\sigma = `)} <span class="fc">${m(col(C.acc, cy('154')))}</span><span class="more" style="position:absolute;margin-left:6px">${m('\\cdots')}</span></span><span data-s="1"><span data-at="1:0.48" class="">${m('')}<span class="fc">${m(col(C.g, cy('27396')))}</span></span></span></div>
        <div data-s="2">${card('Theorem · disjoint cycles', `<p>Every ${m(R`\sigma \in S_n`)} is a product of disjoint cycles.</p><p data-at="2:0.62">Unique, apart from the order of the cycles and from fixed points.</p>`, 'thm')}</div>
        <div data-s="2"><div data-at="2:0.4">${M(R`${col(C.acc, cy('154'))}${col(C.g, cy('27396'))} = ${col(C.g, cy('27396'))}${col(C.acc, cy('154'))}`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Two-line notation hides what a permutation does. So follow the arrows. Start with one. It goes to five, five goes to four, and four goes back to one. The loop is closed. We write it as a cycle: one, five, four.' },
      { anim: true, say: 'Take the smallest symbol that is left: two. It goes to seven, then to three, nine, six, and back to two. That is a cycle of length five. Only eight remains, and it does not move. Now pull the loops apart, and you see the whole permutation.' },
      { anim: true, say: 'Every permutation in S n is a product of disjoint cycles, cycles with no symbol in common. Such cycles commute: you can turn either one first. And the cycles are unique, apart from their order, and from fixed points, which we usually leave out.' },
    ],
  },
  {
    id: 'order', chapter: 'The order', draw: drawOrder,
    html: head(1, 'The order of a permutation') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow">
        ${M(R`\sigma = ${col(C.acc, cy('154'))}${col(C.g, cy('27396'))}`)}
        <div data-u="1" class="readout"><div class="wide"><span>how often ${m(R`\sigma`)} was applied</span><b class="rd-j"></b></div></div>
        <div data-s="0"><div data-at="0:0.9">${M(R`\operatorname{ord}(\sigma) = \operatorname{lcm}(3, 5) = 15`)}</div></div>
        <div data-s="1">${card('Theorem', `<p>The order is the least common multiple of the lengths of the <b>disjoint</b> cycles.</p>`, 'thm')}</div>
        <div data-s="1"><div data-at="1:0.27">${card('Not the product', `<p>${m(R`(1\ 2)(3\ 4)`)}: &nbsp;${m(R`\operatorname{lcm}(2, 2) = 2`)}</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What is the order of this permutation? Apply it again and again, and count. The first cycle is home after every three steps, and the second after every five. Both are home together, for the first time, after fifteen steps.' },
      { anim: true, say: 'So the order is the least common multiple of the lengths of the disjoint cycles. Be careful: it is not the product of the lengths. One two, three four has order two, not four. If two cycles share a symbol, multiply them out first. This product is a single cycle of length three.' },
    ],
  },
  {
    id: 'sign', chapter: 'Even or odd?', draw: drawSign,
    html: head(2, 'Even or odd?') + `<div class="cols"><div class="col" style="width:580px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.27">${card('Inversion', `<p>a pair ${m('i < j')} with ${m(R`\sigma(i) > \sigma(j)`)}: the strands cross</p>`)}</div>
        <div data-at="0:0.53">${card('Sign', `<div class="pm">${M(R`\operatorname{sgn}(\sigma) = +1 \quad \text{even number of inversions}`, 23)}</div><div class="pm">${M(R`\operatorname{sgn}(\sigma) = -1 \quad \text{odd number of inversions}`, 23)}</div>`, 'thm')}</div>
        <div class="readout"><div><span>crossings</span><b class="rd-n"></b></div><div><span>sign</span><em class="rd-s"></em></div></div>
        <div data-s="1"><div data-at="1:0.83">${M(R`\operatorname{sgn}(\text{transposition}) = -1`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'When two strands cross, the permutation reverses the order of two numbers. This is called an inversion. Here we count one, two, three. If the number of inversions is even, the sign is plus one. If it is odd, the sign is minus one. So this permutation is odd.' },
      { anim: true, say: 'Now a transposition. It swaps two symbols, here one and four. Their strands cross each other once. Each strand between them is crossed twice. So the total is always odd: here, five. Every transposition has the sign minus one.' },
    ],
  },
  {
    id: 'multiply', chapter: 'Signs multiply', draw: drawMultiply,
    html: head(2, 'Signs multiply') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div class="readout"><div><span>crossings</span><b class="rd-n"></b></div><div><span>their number is</span><em class="rd-p"></em></div></div>
        <div data-s="1">${card('Theorem', M(R`\operatorname{sgn}(\sigma\tau) = \operatorname{sgn}(\sigma)\operatorname{sgn}(\tau)`) + `<p class="center soft small">${m(R`-1 = (-1)(+1)`)} here</p>`, 'thm')}</div>
        <div data-s="1"><div data-at="1:0.25"><p class="center">A product of ${m('k')} transpositions has the sign ${m('(-1)^k')}.</p></div></div>
        <div data-s="1"><div data-at="1:0.58">${card('', `<p class="center">Whether ${m('k')} is even or odd depends only on the permutation.</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What is the sign of a product? Draw tau above sigma. Together, they have four plus three crossings: seven. Now pull the strands straight. Two strands that crossed twice come apart, and two crossings vanish together. So the number changes, but it stays odd.' },
      { say: 'The sign of a product is the product of the signs. So a product of k transpositions has the sign minus one to the power k. And no permutation is a product of an even number, and also of an odd number, of transpositions.' },
    ],
  },
  {
    id: 'swaps', chapter: 'The sign of a cycle', draw: drawSwaps,
    html: head(2, 'The sign of a cycle') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.2" style="display:flex;justify-content:center;align-items:center;font-size:30px">${m(R`${cy('1243')} =`)}&nbsp;${['13', '14', '12'].map(x => `<span class="fac" style="border-radius:10px;padding:4px 5px">${m(cy(x))}</span>`).join('')}</div>
        <p class="center soft small" data-at="0:0.32" >the right-hand swap comes first</p>
        <div data-s="1">${card('A cycle of length k', M(R`k - 1 \text{ transpositions}, \qquad \operatorname{sgn} = (-1)^{k-1}`), 'thm')}</div>
        <div data-s="1"><div data-at="1:0.25">${card('Be careful with the names', `<p>odd length: <b>even</b> permutation</p><p>even length: <b>odd</b> permutation</p>`, 'warn')}</div></div>
        <div data-s="1"><div data-at="1:0.58">${M(R`\operatorname{sgn}\bigl(${cy('154')}${cy('27396')}\bigr) = (+1)(+1) = +1`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Every cycle is a product of transpositions. Take one, two, four, three, and read from the right. Swap the places one and two, then one and four, then one and three. Now every token has moved one place along the cycle. For length four, we needed three swaps.' },
      { anim: true, say: 'A cycle of length k needs k minus one transpositions. So the names are confusing here: a cycle of odd length is even, and a cycle of even length is odd. Our permutation of nine symbols has cycles of lengths three and five. Both are even, so the whole permutation is even.' },
    ],
  },
  {
    id: 'alternating', chapter: 'The alternating group', draw: drawAlt,
    html: head(2, 'The alternating group') + `<div class="stack tight" style="gap:12px"><div class="fig"></div><div style="display:flex;justify-content:center;gap:60px;height:48px"><div data-s="1"><div data-at="1:0.27">${m(R`A_4 = \{\sigma \in S_4 : \operatorname{sgn}(\sigma) = 1\}, \quad |A_4| = 12`)}</div></div><div data-s="1"><div data-at="1:0.85">${m(R`|A_n| = \tfrac{n!}{2} \;\text{ for } n \ge 2`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here are all twenty-four elements of S four, sorted by their cycles. The identity. Three double transpositions. Eight cycles of length three. Six transpositions. And six cycles of length four.' },
      { anim: true, say: 'The first row is even, and the second row is odd. The even ones form a subgroup, the alternating group A four, with twelve elements. Why exactly half? Multiply by the transposition one two. This pairs every even permutation with an odd one, in every S n with n at least two.' },
    ],
  },
  {
    id: 'fifteen', chapter: 'The fifteen puzzle', draw: drawFifteen,
    html: head(2, 'The fifteen puzzle') + `<div class="cols"><div class="col" style="width:492px"><div class="fig"></div></div><div class="col grow">
        <div data-u="2" data-gone><div data-at="0:0.84">${card('Each move is a transposition', `<div style="display:flex;justify-content:center;font-size:21px;padding:4px 0">${WAY.slice(1).reverse().map(w => `<span class="mv">${m(R`(${w.a}\ 16)`)}</span>`).join('')}</div>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" class="readout"><div><span>moves</span><b class="rd-k"></b></div><div><span>colour of the empty square</span><em class="rd-c"></em></div></div>
        <div data-s="1"><div data-at="1:0.48">${card('', `<p>If the empty square ends where it started:</p><p>an <b>even</b> number of moves, an <b>even</b> permutation.</p>`, 'ok')}</div></div>
        <div data-s="2">${card('The puzzle asks for', `<p>${m(R`(14\ 15)`)}: one transposition, an <b>odd</b> permutation.</p><p data-at="2:0.48">It cannot be reached.</p>`, 'bad')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now we can solve the puzzle. Call the empty square tile sixteen. A move slides a tile into the empty square, so it swaps sixteen with a neighbour. Each move is a transposition.' },
      { anim: true, say: 'Colour the tray like a chessboard. With every move, the empty square changes its colour. So if it ends where it started, the number of moves is even. The tiles are then rearranged by an even permutation.' },
      { anim: true, say: 'But swapping fourteen and fifteen is a single transposition, and that is odd. So no sequence of moves can do it. That is why nobody won the prize.' },
    ],
  },
  {
    id: 'square', chapter: 'Symmetries of a square', draw: drawSquare,
    html: head(3, 'Symmetries of a square') + `<div class="cols" style="gap:36px"><div class="col" style="width:472px"><div class="fig"></div></div><div class="col grow">
        <div data-u="2">${card('Symmetry of a regular polygon', `<p>a map of the plane that preserves distances and carries the polygon onto itself</p>`)}</div>
        <div data-u="2"><div style="display:flex;justify-content:center;gap:50px"><div data-at="0:0.64">${M(R`r: \text{ rotation by } 90^\circ`)}</div><div data-at="0:0.86">${M(R`r = ${cy('1234')}`)}</div></div></div>
        <div data-s="1" data-u="2"><div style="display:flex;justify-content:center;gap:30px"><div data-at="1:0.08">${M(R`s: \text{ reflection in the line through } 1 \text{ and } 3`)}</div><div data-at="1:0.64">${M(R`s = ${cy('24')}`)}</div></div></div>
        <div data-s="2" data-gone class="fig"></div>
        <div data-s="2" data-gone><div data-at="2:0.62">${M(R`D_n = \{e, r, \dots, r^{n-1},\; s, rs, \dots, r^{n-1}s\}, \quad |D_n| = 2n`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now to geometry. A symmetry of a regular polygon is a map of the plane that preserves distances and carries the polygon onto itself. Number the corners of a square anticlockwise. Let r be the anticlockwise rotation by ninety degrees. It moves every corner one place on, so it is a cycle of length four.' },
      { anim: true, say: 'Let s be the reflection in the line through the centre and corner one. One and three stay, and two and four change places. So s is a transposition.' },
      { anim: true, say: 'How many symmetries does a regular polygon with n corners have? Corner one can go to any of n places. Then corner two must be next to it, so it has only two choices. The dihedral group D n has two n elements: n rotations and n reflections. For the square, that is eight.' },
    ],
  },
  {
    id: 'relation', chapter: 'Rotations and reflections', draw: drawRelation,
    html: head(3, 'Rotations and reflections') + `<div class="stack tight" style="gap:20px"><div style="display:flex;gap:30px;align-items:center"><div class="fig"></div><div class="fig"></div>
        <div class="col grow" style="flex:1">${M(R`r^n = e, \quad s^2 = e`)}<div data-at="0:0.86">${card('', M(R`srs = r^{-1}`), 'thm')}</div><div data-s="1">${card('', M(R`sr = r^{-1}s`) + `<div data-at="1:0.3" class="center" style="color:${C.r}">${m(R`sr \neq rs`)} for ${m(R`n \ge 3`)}</div>`, 'thm')}</div></div></div>
        <div data-s="1"><div data-at="1:0.47">${card('Example in the group of the square: move every s to the right', M(R`(rs)(r^2s) = r\,(s\,r^2)\,s = r\,(r^{-2}s)\,s = r^{-1}s^2 = r^{-1} = r^3`, 25))}</div></div></div>`,
    steps: [
      { anim: true, say: 'How do rotations and reflections work together? First reflect. Then rotate. Then reflect again. Compare this with the start: the square has only turned, but in the other direction. So s r s is the inverse of r.' },
      { anim: true, say: 'It follows that s r equals r inverse s. A common mistake is to write r s instead, but that is a different reflection. To simplify a product, move every s to the right. When it passes a power of r, the exponent changes its sign. Here the answer is r cubed.' },
    ],
  },
  {
    id: 'cayley', chapter: 'Cayley’s theorem', draw: drawCayley,
    html: head(4, 'Cayley’s theorem') + `<div class="stack tight" style="gap:18px"><div style="display:flex;justify-content:center;gap:50px;height:50px;align-items:center"><div data-at="0:0.36">${m(R`\lambda_g(x) = gx`)}</div><div data-at="0:0.5">a bijection: ${m(R`\lambda_{g^{-1}}`)} undoes it</div><div data-at="0:0.62">${m(R`U(8) = \{1, 3, 5, 7\}`)}, multiplied mod 8</div></div>
        <div class="fig"></div>
        <div data-s="1" class="two"><div data-at="1:0.33">${card('Products go to products', M(R`\lambda_{gh} = \lambda_g\lambda_h`), '', 'style="height:100%"')}</div><div data-at="1:0.55">${card('Cayley’s theorem', `<p>Every group of order ${m('n')} is isomorphic to a subgroup of ${m('S_n')}.</p>`, 'thm', 'style="height:100%"')}</div></div></div>`,
    steps: [
      { anim: true, say: 'So the dihedral group is a group of permutations. In fact, every group is. Take an element g, and multiply every element of the group by g, from the left. This only rearranges the group. Here is U eight: one, three, five, seven, modulo eight. Multiplying by three swaps one and three, and five and seven.' },
      { anim: true, say: 'Five and seven give two more permutations, and one gives the identity. So we have found a copy of U eight inside S four. In the same way, every group with n elements is isomorphic to a subgroup of S n. This is Cayley’s theorem.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>What are the order and the sign of</p>${M(R`\sigma = ${col(C.acc, cy('142'))}${col(C.g, cy('3567'))} \in S_7\,?`)}`)}
        <div data-s="1"><div data-at="1:0.37">${M(R`\operatorname{ord}(\sigma) = \operatorname{lcm}(3, 4) = 12`)}</div></div>
        <div data-s="1"><div data-at="1:0.55">${M(R`\operatorname{sgn}(\sigma) = (+1)(-1) = -1`)}</div></div>
        <div data-s="1"><div data-at="1:0.8"><p class="center">an <b>odd</b> permutation of order <b>12</b></p></div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. This permutation in S seven has two cycles: one, four, two, and three, five, six, seven. What is its order, and what is its sign? Pause the video to try it.' },
      { anim: true, say: 'The cycles are disjoint, and their lengths are three and four. So the order is twelve. The first cycle is even, and the second is odd. So the permutation is odd.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`\sigma = \gamma_1\gamma_2\cdots\gamma_t, \qquad \operatorname{ord}(\sigma) = \operatorname{lcm}(k_1, \dots, k_t)`)}<p>Disjoint cycles of lengths ${m(R`k_1, \dots, k_t`)}. In a product, the right-hand factor acts first.</p></div>
        <div data-s="1" class="card">${M(R`\operatorname{sgn}(\sigma\tau) = \operatorname{sgn}(\sigma)\operatorname{sgn}(\tau), \qquad |A_n| = \tfrac{n!}{2} \;\; (n \ge 2)`)}<p>A transposition is odd. A cycle of length ${m('k')} has the sign ${m('(-1)^{k-1}')}.</p></div>
        <div data-s="2" class="card">${M(R`|D_n| = 2n, \qquad r^n = s^2 = e, \qquad sr = r^{-1}s`)}<p>Rotations and reflections of a regular polygon. Cayley: every group is isomorphic to a group of permutations.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. Every permutation in S n is a product of disjoint cycles, and its order is the least common multiple of their lengths.' },
      { say: 'The sign is plus one for even permutations, and minus one for odd ones, and signs multiply. The even permutations form the alternating group.' },
      { say: 'The dihedral group D n has n rotations and n reflections, and s r equals r inverse s. By Cayley’s theorem, every group is a group of permutations. In the next class, we cut a group into pieces of equal size, and prove Lagronge’s theorem. Thank you for watching.' },
    ],
  },
];
SCENES.spelt = { 'S n': 'Sₙ', 'A n': 'Aₙ', 'D n': 'Dₙ', 'S four': 'S₄', 'S seven': 'S₇', 'A four': 'A₄', 'U eight': 'U(8)' };
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/abstract-algebra/permutation-groups'] = { scenes: SCENES, ...{"duration":518.033,"steps":[{"scene":0,"step":0,"start":0.0,"end":16.8667},{"scene":1,"step":0,"start":16.8667,"end":33.4667},{"scene":1,"step":1,"start":33.4667,"end":50.8667},{"scene":2,"step":0,"start":50.8667,"end":72.5667},{"scene":2,"step":1,"start":72.5667,"end":85.8667},{"scene":3,"step":0,"start":85.8667,"end":102.6333},{"scene":3,"step":1,"start":102.6333,"end":119.3},{"scene":3,"step":2,"start":119.3,"end":134.5333},{"scene":4,"step":0,"start":134.5333,"end":148.9667},{"scene":4,"step":1,"start":148.9667,"end":167.3},{"scene":5,"step":0,"start":167.3,"end":185.8667},{"scene":5,"step":1,"start":185.8667,"end":203.1333},{"scene":6,"step":0,"start":203.1333,"end":220.6333},{"scene":6,"step":1,"start":220.6333,"end":234.1667},{"scene":7,"step":0,"start":234.1667,"end":252.7},{"scene":7,"step":1,"start":252.7,"end":270.0667},{"scene":8,"step":0,"start":270.0667,"end":285.2333},{"scene":8,"step":1,"start":285.2333,"end":304.0},{"scene":9,"step":0,"start":304.0,"end":316.0333},{"scene":9,"step":1,"start":316.0333,"end":328.9667},{"scene":9,"step":2,"start":328.9667,"end":339.3333},{"scene":10,"step":0,"start":339.3333,"end":358.4667},{"scene":10,"step":1,"start":358.4667,"end":368.3667},{"scene":10,"step":2,"start":368.3667,"end":386.9667},{"scene":11,"step":0,"start":386.9667,"end":402.7333},{"scene":11,"step":1,"start":402.7333,"end":420.5},{"scene":12,"step":0,"start":420.5,"end":442.4667},{"scene":12,"step":1,"start":442.4667,"end":457.4667},{"scene":13,"step":0,"start":457.4667,"end":471.0333},{"scene":13,"step":1,"start":471.0333,"end":482.3667},{"scene":14,"step":0,"start":482.3667,"end":490.4667},{"scene":14,"step":1,"start":490.4667,"end":499.4},{"scene":14,"step":2,"start":499.4,"end":518.0333}],"cues":[[0.3,3.34,"Welcome to this class on permutation groups."],[3.34,5.99,"Fifteen tiles slide in a tray."],[5.99,8.94,"Two of them are swapped, and the others are in order."],[8.94,11.27,"Can you slide them all into order?"],[11.27,14.54,"In eighteen eighty, there were prizes for a solution."],[14.54,16.87,"Today we prove that there is none."],[17.17,20.59,"A permutation is a bijection from a set to itself."],[20.59,24.6,"Every symbol has one image, and no two symbols share an image."],[24.6,30.21,"Here, one goes to two, two goes to four, three goes to one, and four goes to three."],[30.21,33.47,"In two-line notation, each symbol stands above its image."],[33.77,36.9,"How many permutations of four symbols are there?"],[36.9,39.83,"The first symbol has four possible images."],[39.83,43.12,"Then three are left, then two, then one."],[43.12,45.04,"That makes twenty-four."],[45.04,50.87,"The permutations of n symbols form a group, the symmetric group Sₙ, with n factorial elements."],[51.17,53.37,"The operation is composition."],[53.37,56.77,"Sigma tau means: first tau, then sigma."],[56.77,60.07,"We read from right to left, as for functions."],[60.07,61.92,"Follow the strands."],[61.92,64.61,"One goes to three, and back to one."],[64.61,67.33,"Two stays, and then goes to four."],[67.33,70.25,"Three goes to four, and back to three."],[70.25,72.57,"Four goes to one, and then to two."],[72.87,76.19,"Now change the order: first sigma, then tau."],[76.19,78.15,"The result is different."],[78.15,83.06,"So S₄ is not abelian, and neither is any Sₙ with n at least three."],[83.06,85.87,"Some books read products from left to right."],[86.17,89.49,"Two-line notation hides what a permutation does."],[89.49,91.43,"So follow the arrows."],[91.43,93.11,"Start with one."],[93.11,97.44,"It goes to five, five goes to four, and four goes back to one."],[97.44,99.35,"The loop is closed."],[99.35,102.63,"We write it as a cycle: one, five, four."],[102.93,106.01,"Take the smallest symbol that is left: two."],[106.01,110.44,"It goes to seven, then to three, nine, six, and back to two."],[110.44,112.98,"That is a cycle of length five."],[112.98,115.94,"Only eight remains, and it does not move."],[115.94,119.3,"Now pull the loops apart, and you see the whole permutation."],[119.6,125.23,"Every permutation in Sₙ is a product of disjoint cycles, cycles with no symbol in common."],[125.23,128.91,"Such cycles commute: you can turn either one first."],[128.91,134.53,"And the cycles are unique, apart from their order, and from fixed points, which we usually leave out."],[134.83,137.41,"What is the order of this permutation?"],[137.41,140.1,"Apply it again and again, and count."],[140.1,145.06,"The first cycle is home after every three steps, and the second after every five."],[145.06,148.97,"Both are home together, for the first time, after fifteen steps."],[149.27,153.66,"So the order is the least common multiple of the lengths of the disjoint cycles."],[153.66,156.88,"Be careful: it is not the product of the lengths."],[156.88,160.49,"One two, three four has order two, not four."],[160.49,164.27,"If two cycles share a symbol, multiply them out first."],[164.27,167.3,"This product is a single cycle of length three."],[167.6,172.18,"When two strands cross, the permutation reverses the order of two numbers."],[172.18,174.25,"This is called an inversion."],[174.25,177.1,"Here we count one, two, three."],[177.1,180.86,"If the number of inversions is even, the sign is plus one."],[180.86,183.89,"If it is odd, the sign is minus one."],[183.89,185.87,"So this permutation is odd."],[186.17,188.13,"Now a transposition."],[188.13,191.33,"It swaps two symbols, here one and four."],[191.33,193.79,"Their strands cross each other once."],[193.79,196.66,"Each strand between them is crossed twice."],[196.66,200.17,"So the total is always odd: here, five."],[200.17,203.13,"Every transposition has the sign minus one."],[203.43,205.61,"What is the sign of a product?"],[205.61,207.66,"Draw tau above sigma."],[207.66,211.31,"Together, they have four plus three crossings: seven."],[211.31,213.65,"Now pull the strands straight."],[213.65,218.09,"Two strands that crossed twice come apart, and two crossings vanish together."],[218.09,220.63,"So the number changes, but it stays odd."],[220.93,224.01,"The sign of a product is the product of the signs."],[224.01,228.65,"So a product of k transpositions has the sign minus one to the power k."],[228.65,234.17,"And no permutation is a product of an even number, and also of an odd number, of transpositions."],[234.47,237.54,"Every cycle is a product of transpositions."],[237.54,241.56,"Take one, two, four, three, and read from the right."],[241.56,246.52,"Swap the places one and two, then one and four, then one and three."],[246.52,249.88,"Now every token has moved one place along the cycle."],[249.88,252.7,"For length four, we needed three swaps."],[253.0,256.88,"A cycle of length k needs k minus one transpositions."],[256.88,262.54,"So the names are confusing here: a cycle of odd length is even, and a cycle of even length is odd."],[262.54,266.93,"Our permutation of nine symbols has cycles of lengths three and five."],[266.93,270.07,"Both are even, so the whole permutation is even."],[270.37,274.79,"Here are all twenty-four elements of S₄, sorted by their cycles."],[274.79,276.36,"The identity."],[276.36,278.72,"Three double transpositions."],[278.72,281.04,"Eight cycles of length three."],[281.04,283.12,"Six transpositions."],[283.12,285.23,"And six cycles of length four."],[285.53,288.81,"The first row is even, and the second row is odd."],[288.81,293.91,"The even ones form a subgroup, the alternating group A₄, with twelve elements."],[293.91,295.99,"Why exactly half?"],[295.99,298.98,"Multiply by the transposition one two."],[298.98,304.0,"This pairs every even permutation with an odd one, in every Sₙ with n at least two."],[304.3,306.45,"Now we can solve the puzzle."],[306.45,309.19,"Call the empty square tile sixteen."],[309.19,314.02,"A move slides a tile into the empty square, so it swaps sixteen with a neighbour."],[314.02,316.03,"Each move is a transposition."],[316.33,318.62,"Colour the tray like a chessboard."],[318.62,322.12,"With every move, the empty square changes its colour."],[322.12,325.84,"So if it ends where it started, the number of moves is even."],[325.84,328.97,"The tiles are then rearranged by an even permutation."],[329.27,333.99,"But swapping fourteen and fifteen is a single transposition, and that is odd."],[333.99,336.74,"So no sequence of moves can do it."],[336.74,339.33,"That is why nobody won the prize."],[339.63,341.34,"Now to geometry."],[341.34,347.69,"A symmetry of a regular polygon is a map of the plane that preserves distances and carries the polygon onto itself."],[347.69,350.75,"Number the corners of a square anticlockwise."],[350.75,354.54,"Let r be the anticlockwise rotation by ninety degrees."],[354.54,358.47,"It moves every corner one place on, so it is a cycle of length four."],[358.77,362.59,"Let s be the reflection in the line through the centre and corner one."],[362.59,366.39,"One and three stay, and two and four change places."],[366.39,368.37,"So s is a transposition."],[368.67,372.61,"How many symmetries does a regular polygon with n corners have?"],[372.61,375.54,"Corner one can go to any of n places."],[375.54,379.64,"Then corner two must be next to it, so it has only two choices."],[379.64,384.65,"The dihedral group Dₙ has two n elements: n rotations and n reflections."],[384.65,386.97,"For the square, that is eight."],[387.27,390.41,"How do rotations and reflections work together?"],[390.41,392.12,"First reflect."],[392.12,393.6,"Then rotate."],[393.6,395.41,"Then reflect again."],[395.41,400.13,"Compare this with the start: the square has only turned, but in the other direction."],[400.13,402.73,"So s r s is the inverse of r."],[403.03,406.23,"It follows that s r equals r inverse s."],[406.23,410.82,"A common mistake is to write r s instead, but that is a different reflection."],[410.82,414.18,"To simplify a product, move every s to the right."],[414.18,418.2,"When it passes a power of r, the exponent changes its sign."],[418.2,420.5,"Here the answer is r cubed."],[420.8,424.2,"So the dihedral group is a group of permutations."],[424.2,426.54,"In fact, every group is."],[426.54,431.39,"Take an element g, and multiply every element of the group by g, from the left."],[431.39,433.82,"This only rearranges the group."],[433.82,438.53,"Here is U(8): one, three, five, seven, modulo eight."],[438.53,442.47,"Multiplying by three swaps one and three, and five and seven."],[442.77,447.29,"Five and seven give two more permutations, and one gives the identity."],[447.29,450.74,"So we have found a copy of U(8) inside S₄."],[450.74,455.66,"In the same way, every group with n elements is isomorphic to a subgroup of Sₙ."],[455.66,457.47,"This is Cayley’s theorem."],[457.77,459.56,"Here is one for you."],[459.56,466.32,"This permutation in S₇ has two cycles: one, four, two, and three, five, six, seven."],[466.32,469.17,"What is its order, and what is its sign?"],[469.17,471.03,"Pause the video to try it."],[471.33,474.95,"The cycles are disjoint, and their lengths are three and four."],[474.95,477.02,"So the order is twelve."],[477.02,480.22,"The first cycle is even, and the second is odd."],[480.22,482.37,"So the permutation is odd."],[482.67,484.24,"Let us sum up."],[484.24,490.47,"Every permutation in Sₙ is a product of disjoint cycles, and its order is the least common multiple of their lengths."],[490.77,496.53,"The sign is plus one for even permutations, and minus one for odd ones, and signs multiply."],[496.53,499.4,"The even permutations form the alternating group."],[499.7,505.63,"The dihedral group Dₙ has n rotations and n reflections, and s r equals r inverse s."],[505.63,509.51,"By Cayley’s theorem, every group is a group of permutations."],[509.51,515.0,"In the next class, we cut a group into pieces of equal size, and prove Lagrange’s theorem."],[515.0,516.77,"Thank you for watching."]]} };
})();
