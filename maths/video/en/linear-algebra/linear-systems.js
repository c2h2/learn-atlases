/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/linear-systems.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/linear-systems: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js; data-at="k:a" fades an element in
 * at u = a of step k. Every range of go() below is the place of its phrase in work/.../phrases.txt.
 * Colours: rows 1, 2 and 3 of a system (an equation, its line or plane, its row of the matrix) are blue, orange and violet;
 * solutions and pivots are green, free variables yellow, a contradiction red; the two columns have colours of their own.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const ROW = [C.b, C.o, C.acc], DARK = ['#1c3050', '#432a1e', '#2d2a58'], COL1 = '#5ad0e6', COL2 = '#dd9df0';
const opa = f => `opacity="${n2(f)}"`;
/** The line ax + by = c, across the whole figure. */
function lin(p, [a, b, c], col, wd = 5, extra = '') { const k = a * a + b * b, q = [a * c / k, b * c / k], d = scl([-b, a], 30 / Math.sqrt(k)); return line(p, ...add(q, d, -1), ...add(q, d), col, wd, extra); }
const meet = (l, k) => { const d = l[0] * k[1] - l[1] * k[0]; return Math.abs(d) < 1e-9 ? null : [(l[2] * k[1] - l[1] * k[2]) / d, (l[0] * k[2] - l[2] * k[0]) / d]; };
/** ax + by = c as markup for mth(); whole numbers when the line is at rest. */
function eqn([a, b, c], d = 1) {
  const whole = z => Math.abs(z - Math.round(z)) < 1e-6, f = z => whole(z) ? String(Math.round(Math.abs(z))) : Math.abs(z).toFixed(d), one = z => f(z) === '1' ? '' : f(z), za = f(a) === '0', zb = f(b) === '0';
  return (za ? '' : (a < 0 ? '−' : '') + one(a) + '/x/') + (zb ? '' : (za ? (b < 0 ? '−' : '') : b < 0 ? ' − ' : ' + ') + one(b) + '/y/') + ' = ' + (c < 0 && f(c) !== '0' ? '−' : '') + f(c);
}
const num = x => { for (const q of [1, 2, 3, 4]) if (Math.abs(x * q - Math.round(x * q)) < 1e-9) return q === 1 ? String(Math.round(x) + 0) : Math.round(x * q) + '/' + q; return x.toFixed(2); };
const apply = (A, [k, i, j, c]) => A.map((r, n) => k === 'swap' ? (n === i ? A[j] : n === j ? A[i] : r) : n !== i ? r : k === 'mul' ? scl(r, c) : add(r, A[j], c));

/** A matrix whose rows are cells, with row operations [kind, i, j, c, a, b] that run one after another, each between u = a and
 *  u = b. An 'add' carries c times row j, as a strip, to row i and adds it there; 'mul' and 'swap' are what they say.
 *  `pivot` and `cell` give the strength of the green mark and the visibility of cell (i, j), `head` the names above the columns. */
function tableau(x, y, M, ops, u, { w = 74, h = 58, gx = 6, gy = 44, bar = M[0].length - 1, pivot = () => 0, back = () => 1, frame = 1, head = [], headInk = () => C.ink2, headOp = () => 1, size = 27, zero = C.ink3, red = () => false } = {}) {
  let A = M, run = null; const D = [0, 1, 2]; for (const o of ops) { if (u >= o[5]) { A = apply(A, o); if (o[0] === 'swap') [D[o[1]], D[o[2]]] = [D[o[2]], D[o[1]]]; } else { if (u > o[4]) run = o; break; } }
  const X = j => x + j * (w + gx) + (j >= bar ? 20 : 0), Y = i => y + i * (h + gy), n = A[0].length, m1 = A.length, s = run ? seg(u, run[4], run[5]) : 0, B = run ? apply(A, run) : A, k = run && run[0] === 'mul' ? go(s, 0.35, 0.65) : go(s, 0.7, 0.88), R1 = X(n - 1) + w; let o = '';
  const sw = run && run[0] === 'swap' ? ease(s) : 0, dy = i => sw ? (i === run[1] ? sw * (Y(run[2]) - Y(run[1])) : i === run[2] ? sw * (Y(run[1]) - Y(run[2])) : 0) : 0, dx = i => sw ? 26 * Math.sin(Math.PI * sw) * (i === run[1] ? 1 : i === run[2] ? -1 : 0) : 0;
  const lab = (cx, cy, t, c, f, z = size) => mth(cx, cy + z * 0.34, minus(t), c, z, 'middle', opa(f)).replace('stroke="#131722" stroke-width="6" ', '');
  if (frame > 0) o += `<g ${opa(frame)}>` + [[x - 12, 1], [R1 + 12, -1]].map(([e, d]) => `<path d="M${n2(e + 10 * d)} ${n2(y - 12)} H${n2(e)} V${n2(Y(m1 - 1) + h + 12)} H${n2(e + 10 * d)}" fill="none" stroke="${C.ink2}" stroke-width="2.5"/>`).join('') + (bar < n ? line(PX, X(bar) - 13, y - 6, X(bar) - 13, Y(m1 - 1) + h + 6, C.ink3, 2.5) : '') + '</g>';
  head.forEach((t, j) => { o += mth(X(j) + w / 2, y - 24, t, headInk(j), 25, 'middle', opa(headOp(j))); });
  for (let i = 0; i < m1; i++) for (let j = 0; j < n; j++) {
    const cx = X(j) + dx(i), cy = Y(i) + dy(i), f = pivot(i, j), a = num(A[i][j]), b = num(B[i][j]), same = sw || a === b, ink = t => red(i, j) ? C.r : t === '0' ? zero : C.ink;
    o += `<rect x="${n2(cx)}" y="${n2(cy)}" width="${w}" height="${h}" rx="8" fill="${DARK[D[i]]}" ${opa(back(i, j))}/>` + (f > 0 ? `<rect x="${n2(cx)}" y="${n2(cy)}" width="${w}" height="${h}" rx="8" fill="${C.g}" ${opa(f)}/>` : '');
    const put1 = (t, z) => z <= 0 ? '' : lab(cx + w / 2, cy + h / 2, t, f > 0.5 ? '#0f121a' : ink(t), z);
    o += same ? put1(a, 1) : put1(a, clamp(1 - 2 * k)) + put1(b, clamp(2 * k - 1));
  }
  if (run && run[0] !== 'swap') {
    const [kind, i, j, c] = run, on = go(s, 0, 0.1) * (1 - go(s, 0.94, 1)), nm = r => `/R/_{${r + 1}}`, abs = num(Math.abs(c));
    o += mth(R1 + 28, Y(i) + h / 2 + 8, kind === 'mul' ? `${nm(i)} ÷ ${num(1 / c)}` : `${nm(i)} ${c < 0 ? '−' : '+'} ${abs === '1' ? '' : abs}${nm(j)}`, C.ink, 25, 'start', opa(on));
    if (kind === 'add') {
      const sh = 33, from = Y(j) + (h - sh) / 2, stop = i > j ? Y(i) - (gy + sh) / 2 : Y(i) + h + (gy - sh) / 2, into = Y(i) + (h - sh) / 2, yy = s < 0.6 ? lerp(from, stop, go(s, 0.06, 0.36)) : lerp(stop, into, go(s, 0.68, 0.86)), f = go(s, 0, 0.08) * (1 - go(s, 0.76, 0.88));
      if (f > 0) for (let q = 0; q < n; q++) o += `<g ${opa(f)}><rect x="${n2(X(q))}" y="${n2(yy)}" width="${w}" height="${sh}" rx="7" fill="${ROW[D[j]]}"/>` + lab(X(q) + w / 2, yy + sh / 2, num(c * A[j][q]), '#0f121a', 1, 23) + '</g>';
    }
  }
  return o;
}

function drawTitle(root, step, u) {
  // three lines turn about their common point, as they do under row operations
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), q = [5.3, 2.6]; let o = '';
  for (let k = -8; k <= 8; k++) o += line(p, k, -5, k, 5, '#1e2436', 1.4) + (Math.abs(k) < 5 ? line(p, -9, k, 9, k, '#1e2436', 1.4) : '');
  [[C.b, 28, 66], [C.o, 150, 42], [C.acc, 86, -30]].forEach(([c, a, w]) => { const t = (a + w * u) * RAD, d = [Math.cos(t), Math.sin(t)]; o += line(p, ...add(q, d, -30), ...add(q, d, 30), c, 5); });
  put(root, '.fig', svg(1280, 720, o + dot(p, ...q, C.g, 14, `stroke="#0f121a" stroke-width="4"`), null));
}

const PTS = [[1, 2], [2, 3], [3, 6]], quad = x => 3 - 2 * x + x * x;
function paraPlane(w, h, xr, yr, z = 16) { const p = plane(w, h, xr, yr); let o = ''; for (let x = Math.ceil(xr[0]); x <= xr[1]; x++) o += line(p, x, yr[0], x, yr[1], x ? C.grid : '#4a5268', x ? 1 : 1.6) + (x ? text(p.X(x), p.Y(0) + 22, x, C.ink3, z) : ''); for (let y = 0; y <= yr[1]; y += 2) o += line(p, xr[0], y, xr[1], y, y ? C.grid : '#4a5268', y ? 1 : 1.6) + (y ? text(p.X(0) - 9, p.Y(y) + 6, y, C.ink3, z, 'end') : ''); return [p, o]; }
function drawParabola(root, step, u) {
  // trial parabolas: first only through point 1, then through points 1 and 2; the third point is missed
  let [p, o] = paraPlane(520, 480, [-0.6, 4.4], [-1, 8.4], 18); const t = step > 0 ? 1 : u, pt = go(t, 0.38, 0.44), mm = t < 0.7 ? 1.9 * Math.cos(9 * t) * (1 - go(t, 0.58, 0.68)) : 0, k = 0.4 * Math.sin(8 * t) * (1 - go(t, 0.7, 0.85)) - 2 * go(t, 0.46, 0.7);
  const f = x => quad(x) + k * (x - 1) * (x - 2) + mm * (x - 1), on = go(t, 0.12, 0.2); if (on > 0) o += curve(p, f, -0.6, 4.4, C.ink2, 3, 120, DASH + ' ' + opa(on));
  PTS.forEach((q, i) => { o += dot(p, ...q, ROW[i], 11, `${opa(pt)} stroke="${C.bg}" stroke-width="3"`) + mth(p.X(q[0]) + [16, 0, -16][i], p.Y(q[1]) + [32, -22, -12][i], `(${q[0]}, ${q[1]})`, ROW[i], 23, ['start', 'middle', 'end'][i], opa(pt)); });
  put(root, '.fig', svg(520, 480, o));
}

const L1 = [2, -1, 1], L2 = [1, 1, 5];
function drawLines(root, step, u) {
  // step 1: the orange line turns about (1, 4) until it is parallel to the blue one, then moves onto it
  const p = plane(540, 500, [-1.6, 6.4], [-1.4, 6.007]); let k = L2, o = grid(p), f1 = 1, f2 = 1, fp = 1, state = 0;
  if (step < 1) { f1 = go(u, 0.35, 0.4); f2 = go(u, 0.46, 0.51); fp = go(u, 0.76, 0.81); }
  else { const t = go(u, 0.03, 0.24), s = go(u, 0.62, 0.76); k = [1 + t, 1 - 2 * t, 5 - 7 * t + 3 * s]; state = s === 1 ? 2 : t === 1 ? 1 : 0; }
  const q = meet(L1, k); if (f1 > 0) o += lin(p, L1, C.b, state === 2 ? 11 : 5, opa(f1)); if (f2 > 0) o += lin(p, k, C.o, 5, opa(f2));
  if (q && fp > 0 && Math.abs(q[0]) < 9) o += dot(p, ...q, C.g, 12, `${opa(fp)} stroke="${C.bg}" stroke-width="4"`) + (step < 1 ? mth(p.X(q[0]) + 24, p.Y(q[1]) + 8, '(2, 3)', C.g, 28, 'start', opa(fp)) : '');
  figs(root, svg(540, 500, o), svg(560, 124, mth(280, 46, eqn(L1), C.b, 38, 'middle', opa(f1)) + mth(280, 104, eqn(k), C.o, 38, 'middle', opa(f2)), null));
  put(root, '.rd-n', step < 1 && fp < 1 ? '' : `<b style="color:${state === 1 ? C.r : C.g}">${['exactly one', 'none', 'infinitely many'][state]}</b>`);
}

// ---- planes in space, cut to a box and drawn from the back to the front ----
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
function halves(q, n, d) {   // the parts of a convex polygon with n.v >= d and with n.v <= d
  const a = [], b = []; q.forEach((v, i) => { const w = q[(i + 1) % q.length], s = dotp(n, v) - d, t = dotp(n, w) - d; if (s > -1e-7) a.push(v); if (s < 1e-7) b.push(v); if ((s > 1e-7 && t < -1e-7) || (s < -1e-7 && t > 1e-7)) { const z = add(v, add(w, v, -1), s / (s - t)); a.push(z); b.push(z); } }); return [a, b];
}
const BOX = [1.35, 1.35, 1.05];
function planes(S, eye, P) {
  // P: { n, d, col, op }. Every plane is cut by all the others, so its pieces can be put in order
  const on = P.map((_, i) => i).filter(i => P[i].op > 0), pieces = []; let o = '';
  on.forEach(i => {
    const { n, d } = P[i], e = unit(cross(n, Math.abs(n[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1])), f = cross(n, e), z = scl(n, d); let q = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, b]) => add(add(z, e, 9 * a), f, 9 * b));
    BOX.forEach((h, k) => { const w = [0, 0, 0]; w[k] = 1; q = halves(halves(q, w, h)[1], w, -h)[0]; });
    let parts = [q]; on.filter(k => k !== i).forEach(k => { parts = parts.flatMap(r => halves(r, P[k].n, P[k].d)).filter(r => r.length > 2); }); parts.forEach(r => pieces.push({ i, r, c: scl(r.reduce((a, b) => add(a, b)), 1 / r.length) }));
  });
  const order = (L, ks) => { if (!ks.length || L.length < 2) return L; const [k, ...rest] = ks, v = Math.sign(dotp(P[k].n, eye)), side = t => t.i === k ? 0 : v * Math.sign(dotp(P[k].n, t.c) - P[k].d); return [...order(L.filter(t => side(t) < 0), rest), ...L.filter(t => side(t) === 0), ...order(L.filter(t => side(t) > 0), rest)]; };
  const B = BOX, cr = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; cr.forEach(([a, b], i) => { const [c, d] = cr[(i + 1) % 4], P3 = (x, y, z) => S([x * B[0], y * B[1], z * B[2]]); [-1, 1].forEach(z => { o += line(PX, ...P3(a, b, z), ...P3(c, d, z), '#2f3750', 1.3); }); o += line(PX, ...P3(a, b, -1), ...P3(a, b, 1), '#2f3750', 1.3); });
  order(pieces, on).forEach(({ i, r }) => {
    o += area(PX, r.map(S), P[i].col, `fill-opacity="${n2(0.5 * P[i].op)}" stroke="${P[i].col}" stroke-opacity="${n2(0.35 * P[i].op)}" stroke-width="1.2"`);
    on.filter(k => k !== i).forEach(k => { const e = r.filter(v => Math.abs(dotp(P[k].n, v) - P[k].d) < 1e-5); if (e.length < 2) return; const all = on.length === 3 && e.slice(0, 2).every(v => on.every(q => Math.abs(dotp(P[q].n, v) - P[q].d) < 1e-5)); o += line(PX, ...S(e[0]), ...S(e[1]), all ? C.g : '#ffffff', all ? 7 : 3, opa(Math.min(P[i].op, P[k].op))); });
  });
  return o;
}
function drawPlanes(root, step, u) {
  // the blue and the orange plane meet in a vertical line; the violet one cuts it, then contains it, then stands beside it
  const az = step < 1 ? lerp(-16, -5, u) : lerp(-5, 9, u), el = 30, a = az * RAD, e = el * RAD, S = space(270, 262, 138, a, e), eye = [-Math.sin(a) * Math.cos(e), -Math.cos(a) * Math.cos(e), Math.sin(e)], wall = t => [Math.cos(t * RAD), Math.sin(t * RAD), 0];
  const f1 = step < 1 ? go(u, 0.14, 0.24) : 1, f2 = step < 1 ? go(u, 0.38, 0.46) : 1, f3 = step < 1 ? go(u, 0.62, 0.68) : 1, down = step < 1 ? go(u, 0.62, 0.82) : 1, turn = step < 1 ? 0 : go(u, 0.05, 0.24), move = step < 1 ? 0 : go(u, 0.44, 0.56);
  const tilt = lerp(76, 0, turn) * RAD, n3 = [Math.cos(tilt) * wall(145)[0], Math.cos(tilt) * wall(145)[1], Math.sin(tilt)], P = [{ n: wall(25), d: 0, col: C.b, op: f1 }, { n: wall(85), d: 0, col: C.o, op: f2 }, { n: n3, d: lerp(1.1, 0, down) - 0.55 * move, col: C.acc, op: f3 }];
  let o = planes(S, eye, P); const gone = go(move, 0, 0.3);
  if (step < 1 || turn < 0.97) { const z = P[2].d / n3[2], f = step < 1 ? go(u, 0.84, 0.9) : 1; if (f > 0) { const q = S([0, 0, clamp(z, -1, 1)]); o += dot(PX, ...q, C.g, 12, `${opa(f)} stroke="${C.bg}" stroke-width="4"`); } }
  put(root, '.fig', svg(540, 520, o));
  const st = step < 1 ? (u > 0.84 ? 0 : -1) : turn < 1 ? 0 : gone > 0 ? 2 : 1; put(root, '.rd-n', st < 0 ? '' : `<b style="color:${st > 1 ? C.r : C.g}">${['one point', 'a whole line', 'none'][st]}</b>`);
}

function drawColumns(root, step, u) {
  // x (2, 1) + y (-1, 1): two steps along the first column and three along the second lead to b = (1, 5)
  const p = plane(540, 500, [-2.2, 5.2], [-0.85, 6.002]), a = [2, 1], b = [-1, 1], B = [1, 5]; let o = grid(p), x = 2, y = 3, tx = go(u, 0.81, 0.88), ty = go(u, 0.89, 0.97), fb = go(u, 0.5, 0.55), f1 = go(u, 0.25, 0.3), f2 = go(u, 0.36, 0.41);
  if (step > 0) { tx = ty = fb = f1 = f2 = 1; const w = TAU * go(u, 0.36, 0.72); x = 2 - 0.6 * (1 - Math.cos(w)); y = 3 - 0.7 * (1 - Math.cos(w)) - 0.8 * Math.sin(w); }
  o += `<circle cx="${n2(p.X(1))}" cy="${n2(p.Y(5))}" r="17" fill="none" stroke="#ffffff" stroke-width="3" ${opa(fb)}/>` + mth(p.X(1) + 28, p.Y(5) - 10, '*b* = (1, 5)', '#ffffff', 26, 'start', opa(fb));
  if (step < 1 && tx <= 0) o += arrow(p, 0, 0, ...a, COL1, 6, f1) + arrow(p, 0, 0, ...b, COL2, 6, f2) + mth(p.X(2) + 30, p.Y(1) + 34, '(2, 1)', COL1, 24, 'middle', opa(f1)) + mth(p.X(-1) - 14, p.Y(1) - 16, '(−1, 1)', COL2, 24, 'middle', opa(f2));
  else {
    const X = x * (step < 1 ? Math.max(tx, 0.5) : 1), Y = y * ty, m = scl(a, X), e = add(m, b, Y);
    o += line(p, 0, 0, ...m, COL1, 3) + (Y > 0 ? line(p, ...m, ...e, COL2, 3) : ''); for (let k = 0; k < X - 1e-6; k++) o += arrow(p, ...scl(a, k), ...scl(a, Math.min(k + 1, X)), COL1, 6); for (let k = 0; k < Y - 1e-6; k++) o += arrow(p, ...add(m, b, k), ...add(m, b, Math.min(k + 1, Y)), COL2, 6);
    if (ty >= 1) o += dot(p, ...e, C.g, 11); if (step < 1) o += arrow(p, 0, 0, ...b, COL2, 6, 0.9 * (1 - go(ty, 0, 0.2)));
    if (step < 1 || (Math.abs(x - 2) < 0.01 && Math.abs(y - 3) < 0.01)) o += mth(p.X(2.75), p.Y(1) + 26, '2 times', COL1, 24, 'middle', opa(tx)) + mth(p.X(2.5) + 22, p.Y(3.5) - 10, '3 times', COL2, 24, 'start', opa(ty));
  }
  put(root, '.fig', svg(540, 500, o));
  if (step > 0) { const c = [2 * x - y, x + y], ok = Math.abs(c[0] - 1) < 0.02 && Math.abs(c[1] - 5) < 0.02; put(root, '.rd-x', `<b><span style="color:${COL1};display:inline;font-size:inherit">${fx(x, 1)}</span>, <span style="color:${COL2};display:inline;font-size:inherit">${fx(y, 1)}</span></b>`); put(root, '.rd-b', `<b style="color:${ok ? C.g : C.ink}">(${fx(c[0], 1)}, ${fx(c[1], 1)})</b>`); }
}

const SMALL = [[2, -1, 1], [1, 1, 5]];
function drawRowOps(root, step, u) {
  // 2x - y = 1 and x + y = 5: R1 + R2, then R1 / 3 and R2 - R1, then a swap; the common point stays
  const p = plane(470, 470, [-1.4, 5.6], [-1.2, 5.8]), ops = [[['add', 0, 1, 1, 0.5, 0.84]], [['mul', 0, 0, 1 / 3, 0.3, 0.5], ['add', 1, 0, -1, 0.56, 0.8]], [['swap', 0, 1, 0, 0.05, 0.2], ['swap', 0, 1, 0, 0.5, 0.66]]], M = [SMALL, [[3, 0, 6], [1, 1, 5]], [[1, 0, 2], [0, 1, 3]]][step];
  let k = L1, l = L2; if (step < 1) k = add(L1, L2, go(u, 0.75, 0.89)); else { k = [1, 0, 2]; l = step > 1 ? [0, 1, 3] : add(L2, k, -go(u, 0.72, 0.83)); }
  const o = grid(p) + lin(p, k, C.b, 5) + lin(p, l, C.o, 5) + dot(p, 2, 3, C.g, 12, `stroke="${C.bg}" stroke-width="4"`) + mth(p.X(2) + 20, p.Y(3) - 18, '(2, 3)', C.g, 26, 'start');
  figs(root, svg(470, 470, o), svg(560, 226, tableau(130, 58, M, ops[step], u, { head: ['/x/', '/y/'], gy: 42, h: 54, w: 72 }), null));
}

function drawMistake(root, step, u) {
  const p = plane(500, 480, [-2.6, 6.4], [-1.6, 7.04]), t = go(u, 0.56, 0.74); let o = grid(p);
  o += lin(p, add(L1, L2, -t), C.b, lerp(5, 11, go(t, 0.9, 1))) + lin(p, add(L2, L1, -t), C.o, 5) + dot(p, 2, 3, C.g, 12, `stroke="${C.bg}" stroke-width="4"`);
  put(root, '.fig', svg(500, 480, o));
}

const PARA = [[1, 1, 1, 2], [1, 2, 4, 3], [1, 3, 9, 6]], PARA1 = [[1, 1, 1, 2], [0, 1, 3, 1], [0, 2, 8, 4]], PARA2 = [[1, 1, 1, 2], [0, 1, 3, 1], [0, 0, 2, 2]];
/** The first part s of the staircase through the corners W. */
function stairs(W, s, extra = '') { const L = W.slice(1).map((q, i) => Math.hypot(q[0] - W[i][0], q[1] - W[i][1])), q = [W[0]]; let r = s * L.reduce((a, b) => a + b); L.forEach((l, i) => { if (r > 0) q.push(add(W[i], add(W[i + 1], W[i], -1), Math.min(1, r / l))); r -= l; }); return path(PX, q, '#ffffff', 3.5, extra); }
function drawElimination(root, step, u) {
  const M = [PARA, PARA, PARA1, PARA2, PARA2][step], ops = [[], [['add', 1, 0, -1, 0.4, 0.61], ['add', 2, 0, -1, 0.61, 0.82]], [['add', 2, 1, -2, 0.36, 0.59]], [], [['mul', 2, 0, 1 / 2, 0.18, 0.32], ['add', 1, 2, -3, 0.33, 0.43], ['add', 0, 2, -1, 0.43, 0.53], ['add', 0, 1, -1, 0.54, 0.69]]][step];
  const f = (k, a) => step > k ? 1 : step < k ? 0 : go(u, a, a + 0.04), piv = [f(1, 0.2), f(2, 0.24), f(2, 0.76)], x = 60, y = 78, w = 78, h = 62, gy = 46, X = j => x + j * 84 + (j > 2 ? 20 : 0), Y = i => y + i * (h + gy); let o = '';
  const tab = step > 0 ? 1 : go(u, 0.42, 0.48), names = step > 0 ? 0 : 1 - go(u, 0.3, 0.4), hd = step > 0 ? 1 : go(u, 0.61, 0.66), br = step > 0 ? 1 : go(u, 0.74, 0.8), st = step === 2 ? go(u, 0.58, 0.72) : step === 3 ? 1 : step === 4 ? 1 - go(u, 0.02, 0.08) : 0;
  o += tableau(x, y, M, ops, u, { w, h, gy, back: () => tab, frame: br, head: ['/a/', '/b/', '/c/'], headOp: () => hd, pivot: (i, j) => i === j ? piv[i] : 0 });
  if (names > 0) for (let i = 0; i < 3; i++) ['/a/ +', '/b/ +', '/c/ ='].forEach((s, j) => { o += mth(X(j) + w / 2 + 16, Y(i) + h / 2 + 9, s, ROW[i], 27, 'start', opa(names)); });
  if (st > 0) o += stairs([[x - 4, Y(1) - gy / 2], [X(1) - 3, Y(1) - gy / 2], [X(1) - 3, Y(2) - gy / 2], [X(2) - 3, Y(2) - gy / 2], [X(2) - 3, Y(2) + h]], step === 2 ? st : 1, opa(step === 4 ? st : 1));
  if (step === 3) [[2, 0.14, 0.34], [1, 0.34, 0.58], [0, 0.58, 0.81]].forEach(([i, a, b]) => { const q = during(u, a, b); if (q > 0) o += `<rect x="${x - 5}" y="${Y(i) - 5}" width="${X(3) + w - x + 10}" height="${h + 10}" rx="11" fill="none" stroke="#ffffff" stroke-width="3" ${opa(q)}/>`; });
  put(root, '.fig', svg(560, 440, o));
  const c = step > 3 ? 1 : step < 3 ? 0 : go(u, 0.82, 0.95); if (step > 2) { const [p, g] = paraPlane(360, 236, [-0.7, 4.3], [-1.3, 8.2]); put(root, '.plot', svg(360, 236, g + (c > 0 ? curve(p, quad, -0.7, lerp(-0.7, 4.3, c), C.g, 4.5) : '') + PTS.map((q, i) => dot(p, ...q, ROW[i], 9)).join(''))); }
}

const STAIR = [[1, '*', '*', '*', '*'], [0, 1, '*', '*', '*'], [0, 0, 0, 1, '*'], [0, 0, 0, 0, 0]];
function drawEchelon(root, step, u) {
  // left a typical echelon form, right a typical reduced one, with the pivots in the same places
  const s = 56, g = 6, one = (x, red, f, st) => {
    const at = (i, j) => [x + j * (s + g), 34 + i * (s + g)], P = [[0, 0], [1, 1], [2, 3]]; let o = `<g ${opa(f)}>`;
    STAIR.forEach((r, i) => r.forEach((e, j) => { const [X, Y] = at(i, j), pv = P.some(q => q[0] === i && q[1] === j), up = red && !pv && P.some(q => q[1] === j), t = pv ? (red ? '1' : '■') : up ? '0' : e === 0 ? '0' : '∗'; o += `<rect x="${X}" y="${Y}" width="${s}" height="${s}" rx="8" fill="${pv ? C.g : t === '0' ? '#1a2032' : '#2b3347'}"/>` + (t === '■' ? `<rect x="${X + 19}" y="${Y + 19}" width="18" height="18" rx="2" fill="#0f121a"/>` : mth(X + s / 2, Y + s / 2 + (t === '∗' ? 11 : 10), t, pv ? '#0f121a' : t === '0' ? C.ink3 : C.ink2, 28).replace('stroke="#131722" stroke-width="6" ', '')); }));
    const e = g / 2, c = (i, j) => [x + j * (s + g) - e, 34 + i * (s + g) - e], W = [c(1, 0), c(1, 1), c(2, 1), c(2, 3), c(3, 3), c(3, 5)]; if (st > 0) o += stairs(W, st);
    const v = red ? go(u, 0.6, 0.66) : 0; if (v > 0) P.forEach(([, j]) => { o += `<rect x="${x + j * (s + g) - 2}" y="30" width="${s + 4}" height="${4 * (s + g) + 2}" rx="11" fill="none" stroke="${C.g}" stroke-width="3" ${opa(v)}/>`; });
    return o + '</g>';
  };
  figs(root, svg(400, 304, one(47, false, 1, go(u, 0.2, 0.42))), svg(400, 304, one(47, true, 1, go(u, 0.2, 0.42))));
}

const FREE = [[1, 2, 1, 0, 5], [2, 4, 3, -1, 12], [-1, -2, 2, -3, 1]], FREE1 = [[1, 2, 1, 0, 5], [0, 0, 1, -1, 2], [0, 0, 3, -3, 6]], FREE2 = [[1, 2, 0, 1, 3], [0, 0, 1, -1, 2], [0, 0, 0, 0, 0]];
function drawFree(root, step, u) {
  const M = [FREE, FREE1, FREE2][step], ops = [[['add', 1, 0, -2, 0.2, 0.32], ['add', 2, 0, 1, 0.32, 0.43]], [['add', 2, 1, -3, 0.03, 0.17], ['add', 0, 1, -1, 0.17, 0.3]], []][step], x = 42, y = 78, w = 66, h = 60, gy = 44, X = j => x + j * 72 + (j > 3 ? 20 : 0), Y = i => y + i * (h + gy);
  const p1 = step > 0 ? 1 : go(u, 0.15, 0.2), p2 = step > 0 ? 1 : go(u, 0.92, 0.97), look = step < 1 ? go(u, 0.45, 0.5) * (1 - go(u, 0.86, 0.91)) : 0, zero = step === 1 ? during(u, 0.31, 0.56) : 0, nm = step > 1 ? 1 : step < 1 ? 0 : go(u, 0.57, 0.62), fr = step > 1 ? 1 : step < 1 ? 0 : go(u, 0.74, 0.8);
  let o = tableau(x, y, M, ops, u, { w, h, gy, head: [1, 2, 3, 4].map(k => `/x/_{${k}}`), headInk: j => j % 2 ? (fr > 0.5 ? C.y : C.ink2) : nm > 0.5 ? C.g : C.ink2, pivot: (i, j) => i === 0 && j === 0 ? p1 : i === 1 && j === 2 ? p2 : 0 });
  const box = (X0, Y0, W, H, c, f) => f > 0 ? `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" rx="11" fill="none" stroke="${c}" stroke-width="3" ${opa(f)}/>` : '';
  o += box(X(1) - 4, Y(1) - 4, w + 8, 2 * h + gy + 8, C.y, look) + box(x - 5, Y(2) - 5, X(4) + w - x + 10, h + 10, '#ffffff', zero) + [1, 3].map(j => box(X(j) - 4, Y(0) - 4, w + 8, 3 * h + 2 * gy + 8, C.y, fr)).join('');
  put(root, '.fig', svg(560, 430, o));
  if (step > 1) {
    // the two free variables move, and x1 and x3 follow
    const s = 2 * Math.sin(TAU * go(u, 0.06, 0.6)) + go(u, 0.84, 0.95), t = -1.5 * Math.sin(TAU * go(u, 0.16, 0.66)) - go(u, 0.84, 0.95), knob = (y0, name, v) => line(PX, 80, y0, 330, y0, '#39415a', 6) + [-3, 0, 3].map(k => line(PX, 205 + k * 41, y0 - 8, 205 + k * 41, y0 + 8, '#39415a', 2)).join('') + mth(48, y0 + 8, name, C.y, 27) + dot(PX, 205 + v * 41, y0, C.y, 12, '') + mth(352, y0 + 9, fx(v, 1), C.y, 26, 'start');
    put(root, '.knobs', svg(430, 100, knob(28, '/x/_{2}', s) + knob(74, '/x/_{4}', t), null)); const v = [3 - 2 * s - t, s, 2 + t, t]; put(root, '.rd-v', '( ' + v.map((z, i) => `<span style="display:inline-block;width:62px;text-align:center;font-size:27px;color:${i % 2 ? C.y : C.g}">${fx(z, 1)}</span>`).join('') + ' )');
  }
}

const CASES = [[[1, 2, -1, 1], [0, 1, 3, 2], [0, 0, 0, 1]], [[1, 1, 1, 2], [0, 1, 3, 1], [0, 0, 2, 2]], [[1, 2, -1, 1], [0, 1, 3, 2], [0, 0, 0, 0]]];
function drawCases(root, step, u) {
  const f = (k, a) => step > k ? 1 : step < k ? 0 : go(u, a, a + 0.05);
  figs(root, ...CASES.map((M, c) => {
    const w = 58, h = 50, x = 44, y = 30, gx = 6, gy = 8, X = j => x + j * 64 + (j > 2 ? 20 : 0), Y = i => y + i * 58, bad = f(0, 0.44), on = c < 1 ? 1 : f(1, c < 2 ? 0.24 : 0.5);
    let o = tableau(x, y, M, [], 0, { w, h, gx, gy, pivot: (i, j) => i === j && M[i][j] && c !== 0 ? on : i === j && c === 0 && i < 2 ? on : 0, red: (i, j) => c === 0 && i === 2 && j === 3 && bad > 0.5 });
    const box = (X0, Y0, W, H, k, q) => q > 0 ? `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" rx="10" fill="none" stroke="${k}" stroke-width="3.5" ${opa(q)}/>` : '';
    if (c === 0) o += box(X(0) - 4, Y(2) - 4, X(3) + w - X(0) + 8, h + 8, C.r, bad); if (c === 2) o += box(X(2) - 4, Y(0) - 4, w + 8, 3 * h + 2 * gy + 8, C.y, f(1, 0.56));
    return svg(362, 226, o);
  }));
}

function drawStructure(root, step, u) {
  // x1 + x2 + 4 x3 = 0 and = 8: the second plane is the first one, moved by p = (1, 1, 1.5)
  const S = space(228, 368, 71, (step < 1 ? lerp(-46, -38, u) : lerp(-38, -26, u)) * RAD, 24 * RAD), at = (a, b) => [a, b, (-a - b) / 4], A = (a, b, c, wd, f) => arrow(PX, ...S(a), ...S(b), c, wd, f), p0 = [1, 1, 1.5], lab = (v, t, c, dx, dy, f = 1) => { const q = S(v); return mth(q[0] + dx, q[1] + dy, t, c, 27, 'middle', opa(f)); }, r = 2.1;
  const sheet = (c, mv, f, op) => { const L = (a, b, d, e) => line(PX, ...S(add(at(a, b), mv)), ...S(add(at(d, e), mv)), c, 1, 'opacity="0.35"'); let o = `<g ${opa(f)}>` + area(PX, [[-r, -r], [r, -r], [r, r], [-r, r]].map(([a, b]) => S(add(at(a, b), mv))), c, `fill-opacity="${op}" stroke="${c}" stroke-opacity="0.8" stroke-width="2"`); for (let k = -2; k <= 2; k++) o += L(k, -r, k, r) + L(-r, k, r, k); return o + '</g>'; };
  const f0 = step > 0 ? 1 : go(u, 0.8, 0.9), g = step < 1 ? 0 : go(u, 0.13, 0.19), mv = step < 1 ? 0 : go(u, 0.68, 0.84), fh = step < 1 ? 0 : go(u, 0.22, 0.28), fs = step < 1 ? 0 : go(u, 0.35, 0.41), t = step < 1 ? 0 : lerp(0.9, 2.5 * Math.PI, go(u, 0.3, 0.98)), up = go(u, 0.8, 0.95), h = at(1.4 * Math.cos(t), 1.4 * Math.sin(t)); let o = '', ax = '';
  [[3.6, 0, 0], [0, 3.3, 0]].forEach((e, i) => { const q = S(scl(e, i ? 0.79 : 1.08)); o += line(PX, ...S(scl(e, i ? -0.95 : -0.87)), ...S(e), '#4a5268', 1.6); ax += mth(q[0] + (i ? 22 : 0), q[1] + (i ? 28 : 8), `/x/_{${i + 1}}`, C.ink3, 22); });
  o += sheet(C.y, [0, 0, 0], f0, 0.16) + line(PX, ...S([0, 0, -1]), ...S([0, 0, 4.2]), '#4a5268', 1.6) + mth(S([0, 0, 4.4])[0] + 22, S([0, 0, 4.4])[1] + 14, '/x/_{3}', C.ink3, 22) + ax + dot(PX, ...S([0, 0, 0]), '#ffffff', 7) + lab([0, 0, 0], '*0*', '#ffffff', -22, 26);
  if (fh > 0) o += A([0, 0, 0], h, C.y, 5, fh);
  if (mv > 0) o += sheet(C.g, scl(p0, mv), go(mv, 0, 0.2), 0.2);
  if (g > 0) o += A([0, 0, 0], p0, C.g, 5.5, g) + lab(scl(p0, 0.55), '*p*', C.g, -22, 0, g);
  if (fh > 0) { const q = S(h), z = S([0, 0, 0]), l = Math.hypot(q[0] - z[0], q[1] - z[1]) || 1; o += lab(h, '*h*', C.y, lerp((q[0] - z[0]) / l * 20, 4, up), lerp((q[1] - z[1]) / l * 20 + 9, 36, up), fh); if (fs > 0) { const e = add(p0, h), k = q[0] - z[0]; o += A(p0, e, C.y, 4, fs) + dot(PX, ...S(e), C.g, 10, `${opa(fs)} stroke="${C.bg}" stroke-width="3"`) + lab(e, '*p* + *h*', C.g, k >= 0 ? lerp(44, 14, up) : -46, lerp(-14, -30, up), fs); } }
  put(root, '.fig', svg(540, 500, o));
}

// ---- molecules: carbon blue, hydrogen orange, oxygen violet, like the three equations they stand for ----
const ATOM = { C: [C.b, 15], H: [C.o, 9], O: [C.acc, 14] }, MOL = [
  [['H', -47, 0], ['H', 47, 0], ['H', -25, -23], ['H', -25, 23], ['H', 0, -25], ['H', 0, 25], ['H', 25, -23], ['H', 25, 23], ['C', -25, 0], ['C', 0, 0], ['C', 25, 0]], [['O', -13, 0], ['O', 13, 0]], [['O', -25, 0], ['O', 25, 0], ['C', 0, 0]], [['H', -17, 10], ['H', 17, 10], ['O', 0, -3]]];
const HOW = [1, 5, 3, 4], SPOT = [[[0, 0]], [[-38, -46], [38, -46], [0, 0], [-38, 46], [38, 46]], [[0, -48], [0, 0], [0, 48]], [[-32, -30], [32, -30], [-32, 34], [32, 34]]];
function drawPropane(root, step, u) {
  const cx = [150, 430, 720, 1004], names = ['propane', 'oxygen', 'carbon dioxide', 'water'], t = step < 1 ? [0.16, 0.22, 0.29, 0.33] : [0.5, 0.6, 0.7, 0.79]; let o = '';
  MOL.forEach((M, i) => {
    const mol = (x, y, f) => f <= 0 ? '' : `<g ${opa(f)}>` + M.map(([a, dx, dy]) => `<circle cx="${n2(x + dx)}" cy="${n2(y + dy)}" r="${ATOM[a][1]}" fill="${ATOM[a][0]}" stroke="${C.bg}" stroke-width="2"/>`).join('') + '</g>', f0 = step < 1 ? go(u, t[i], t[i] + 0.05) : 1, k = step < 1 ? 0 : go(u, t[i], t[i] + 0.06);
    if (k <= 0) o += mol(cx[i], 104, f0); else SPOT[i].forEach(([dx, dy], q) => { o += mol(cx[i] + dx * k, 104 + dy * k, q === 0 || k > 0.02 ? 1 : 0); });
    o += text(cx[i], 212, names[i], C.ink2, 21, 'middle', opa(f0)) + (k > 0.5 ? mth(cx[i], 32, String(HOW[i]), C.g, 34) : mth(cx[i], 32, `/x/_{${i + 1}}`, i === 3 && step > 0 && u > 0.05 ? C.y : C.ink, 30, 'middle', opa(f0)));
  });
  const f = step < 1 ? go(u, 0.28, 0.33) : 1; o += mth(290, 116, '+', C.ink2, 36, 'middle', opa(f)) + arrow(PX, 536, 104, 610, 104, C.ink2, 4, f) + mth(872, 116, '+', C.ink2, 36, 'middle', opa(f));
  put(root, '.fig', svg(1168, 228, o));
}

function drawQuestion(root, step, u) {
  // x + h y = 4 turns about (4, 0) as h grows; 3x + 6y = 8 stays
  const p = plane(500, 460, [-1.2, 7.2], [-3.4, 4.328]), h = step < 1 ? 0.5 : u < 0.8 ? lerp(0.5, 2, go(u, 0.42, 0.54)) : lerp(2, 4, go(u, 0.84, 0.96)), l = [1, h, 4], q = meet(l, [3, 6, 8]), par = Math.abs(h - 2) < 1e-6;
  put(root, '.fig', svg(500, 460, grid(p) + lin(p, l, C.b, 5) + lin(p, [3, 6, 8], C.o, 5) + (q ? dot(p, ...q, C.g, 11, `stroke="${C.bg}" stroke-width="4"`) : '') + mth(486, 40, `/h/ = ${fx(h, par || h === 4 ? 0 : 1)}`, par ? C.r : C.b, 30, 'end')));
}

const eqr = (c, l, r) => col(c, l) + '&' + col(c, '{}= ' + r), sys = (...r) => R`\begin{aligned}` + r.join(R`\\`) + R`\end{aligned}`, aug = (c, ...r) => R`\left[\begin{array}{${c}}` + r.join(R`\\`) + R`\end{array}\right]`;
const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(1, 'Systems of<br>linear equations', 'Where lines and planes meet'),
    steps: [{ anim: true, say: 'Welcome to linear algebra. This first class is about systems of linear equations: several conditions that must all hold at once. Is there a solution? Is it the only one? And how do we find it? One method answers all three questions.' }],
  },
  {
    id: 'parabola', chapter: 'Three points, three equations', draw: drawParabola,
    html: head(1, 'Three points, three equations') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.14">${M(R`y = a + bx + cx^2`, 28)}</div>
        <div><div data-at="0:0.54">${M(R`\textcolor{${C.b}}{(1,2):\qquad a + \phantom{1}b + \phantom{1}c = 2}`)}</div><div data-at="0:0.6">${M(R`\textcolor{${C.o}}{(2,3):\qquad a + 2b + 4c = 3}`)}</div><div data-at="0:0.66">${M(R`\textcolor{${C.acc}}{(3,6):\qquad a + 3b + 9c = 6}`)}</div></div>
        <div data-s="1" class="two" style="gap:16px"><div>${card('Linear', M(R`3x_1 - 2x_2 = -7`, 23) + '<p class="center soft small">numbers times unknowns, added</p>', 'ok', 'style="height:100%"')}</div><div data-at="1:0.72">${card('Not linear', M(R`x_1x_2 = 1`, 23) + M(R`\sqrt{x_1} + x_2 = 3`, 23), 'bad', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is a problem. Find a parabola, y equals ay plus b x plus c x squared, that passes through these three points. Put each point into the formula, and it gives one equation. So we have three equations for three unknown numbers: ay, b and c.' },
      { anim: true, say: 'These equations are linear. Each unknown is only multiplied by a known number, and the results are added. The x squared does no harm, because here x is a known number. But a product of two unknowns, or the root of an unknown, is not linear.' },
    ],
  },
  {
    id: 'lines', chapter: 'Lines that meet', draw: drawLines,
    html: head(1, 'Lines that meet') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:26px">
        <div class="fig" style="align-self:center"></div>
        <div class="readout" data-at="0:0.76"><div class="wide"><span>number of solutions</span><span class="rd-n" style="font-size:32px;min-height:45px"></span></div></div>
        <div data-s="1"><div data-at="1:0.42">${card('Two words', `<p><b style="color:${C.r}">Inconsistent</b>: the system has no solution.</p><p><b style="color:${C.g}">Consistent</b>: it has at least one.</p>`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us start with two unknowns. Each equation describes a line. Here is the blue one, and here is the orange one. A solution must lie on both lines. They meet in one point, where x is two and y is three.' },
      { anim: true, say: 'Now turn the orange line until it is parallel to the blue one. The lines never meet, so there is no solution. We say that the system is inconsistent. Then move the orange line onto the blue one. They share every point, so there are infinitely many solutions.' },
    ],
  },
  {
    id: 'planes', chapter: 'Planes in space', draw: drawPlanes,
    html: head(1, 'Planes in space') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:26px">
        ${M(sys(eqr(C.b, R`a_{11}x_1 + a_{12}x_2 + a_{13}x_3`, 'b_1'), eqr(C.o, R`a_{21}x_1 + a_{22}x_2 + a_{23}x_3`, 'b_2'), eqr(C.acc, R`a_{31}x_1 + a_{32}x_2 + a_{33}x_3`, 'b_3')))}
        <p class="center soft small">In each equation, at least one coefficient is not zero.</p>
        <div class="readout" data-at="0:0.62"><div class="wide"><span>common points of the three planes</span><span class="rd-n" style="font-size:32px;min-height:45px"></span></div></div></div></div>`,
    steps: [
      { anim: true, say: 'With three unknowns, each equation describes a plane in space. Two planes that are not parallel meet in a line. And if the third plane cuts across that line, all three planes meet in a single point.' },
      { anim: true, say: 'But the third plane can also contain the whole line. Then there are infinitely many solutions. Now move it to the side. Every two planes still meet in a line, but no point lies in all three. This system has no solution.' },
    ],
  },
  {
    id: 'columns', chapter: 'Reading by columns', draw: drawColumns,
    html: head(1, 'Reading by columns') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:24px">
        <div data-u="1">${M(sys('2x - y &= 1', 'x + y &= 5'))}</div>
        <div data-at="0:0.24">${M(R`x\,\textcolor{${COL1}}{${pm('2', '1')}} + y\,\textcolor{${COL2}}{${pm('-1', '1')}} = ${pm('1', '5')}`)}</div>
        <div data-s="1"><div data-at="1:0.18">${card('Matrix times vector', M(R`\underbrace{${pm(`\\textcolor{${COL1}}{2}&\\textcolor{${COL2}}{-1}`, `\\textcolor{${COL1}}{1}&\\textcolor{${COL2}}{1}`)}}_{A}\underbrace{${pm('x', 'y')}}_{${bf('x')}} = x\,\textcolor{${COL1}}{${pm('2', '1')}} + y\,\textcolor{${COL2}}{${pm('-1', '1')}}`), 'thm')}</div></div>
        <div data-s="1" class="readout"><div><span>${m('x')} and ${m('y')}</span><span class="rd-x" style="font-size:32px"></span></div><div><span>${m(R`A${bf('x')}`)}</span><span class="rd-b" style="font-size:32px"></span></div></div></div></div>`,
    steps: [
      { anim: true, say: 'There is a second way to read the same system: by columns. x times the first column, plus y times the second column, must give the right-hand side, b. So how far do we go along each arrow, to reach the white circle? Two times the first, and three times the second.' },
      { anim: true, say: 'We call this sum A times x. Here A is the matrix of the coefficients. The product multiplies each column by its unknown, and adds the results. So every linear system becomes one short equation: A x equals b.' },
    ],
  },
  {
    id: 'rowops', chapter: 'Row operations', draw: drawRowOps,
    html: head(2, 'Row operations') + `<div class="cols"><div class="col" style="width:470px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div class="fig" style="align-self:center"></div>
        <div class="facts" style="gap:10px"><div data-at="0:0.28" data-hl="0">${m(R`R_i \to R_i + cR_j`)} &nbsp;<span class="soft small">add a multiple of <b>another</b> row</span></div><div data-s="1" data-hl="1">${m(R`R_i \to cR_i`)} &nbsp;<span class="soft small">scale a row, ${m(R`c \neq 0`)}</span></div><div data-s="2" data-hl="2">${m(R`R_i \leftrightarrow R_j`)} &nbsp;<span class="soft small">swap two rows</span></div></div>
        <div data-s="2"><div data-at="2:0.73">${card('Theorem', '<p>Row operations do not change the set of solutions.</p>', 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What may we do to a system without changing its solutions? First: add a multiple of one equation to another one. Here we add the orange equation to the blue one. The blue line turns, but it still passes through the green point.' },
      { anim: true, say: 'Second: multiply an equation by a number that is not zero. Divide the blue one by three, and the line does not move at all. Now subtract the blue equation from the orange one. And there is the answer: x is two, and y is three.' },
      { anim: true, say: 'Third: swap two equations. These three steps are the elementary row operations. Each one can be undone by a step of the same kind. So no solution is lost, and no new solution appears.' },
    ],
  },
  {
    id: 'mistake', chapter: 'A common mistake', draw: drawMistake,
    html: head(2, 'A common mistake') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow">
        ${card('Two operations at once', M(R`\textcolor{${C.b}}{R_1 \to R_1 - R_2} \quad\text{and}\quad \textcolor{${C.o}}{R_2 \to R_2 - R_1}`), 'bad')}
        <div data-at="0:0.5">${M(aug('cc|c', '2&-1&1', '1&1&5') + R`\;\longrightarrow\;` + aug('cc|c', '1&-2&-4', '-1&2&4'))}</div>
        <div data-at="0:0.8">${card('Rule', `<p>Always use the <b>current</b> rows. Several replacements in one go are safe only if they all use the same, unchanged row.</p>`, 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'But do one step at a time. Here somebody subtracts the orange equation from the blue one, and at the same moment the old blue one from the orange one. Both lines turn, and they end on top of each other. One equation is lost, and a whole line of false solutions has appeared.' },
    ],
  },
  {
    id: 'elimination', chapter: 'Gaussian elimination', draw: drawElimination,
    html: head(2, 'Gaussian elimination') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-u="3">${M(sys(eqr(C.b, R`a + b + c`, '2'), eqr(C.o, R`a + 2b + 4c`, '3'), eqr(C.acc, R`a + 3b + 9c`, '6')))}</div>
        <div data-u="1"><div data-at="0:0.86">${card('Augmented matrix', M(R`[\,A \mid ${bf('b')}\,]`), 'thm')}</div></div>
        <div data-s="1" data-u="3" data-gone><div data-at="1:0.2">${card('Pivot', '<p>the first non-zero entry of a row, used to clear the entries below it</p>', 'ok')}</div></div>
        <div data-s="2" data-u="3" data-gone><div data-at="2:0.74">${card('Echelon form', '<p>a staircase of pivots, with zeros below it</p>', 'thm')}</div></div>
        <div data-s="3" data-gone><div data-u="4"><div data-at="3:0.16">${M(R`\textcolor{${C.acc}}{2c = 2} \;\Rightarrow\; c = 1`, 24)}</div><div data-at="3:0.36">${M(R`\textcolor{${C.o}}{b + 3c = 1} \;\Rightarrow\; b = -2`, 24)}</div><div data-at="3:0.6">${M(R`\textcolor{${C.b}}{a + b + c = 2} \;\Rightarrow\; a = 3`, 24)}</div></div>
          <div data-s="4" data-gone><div data-at="4:0.76">${M(R`a = 3, \quad b = -2, \quad c = 1`)}</div></div></div>
        <div data-s="3" data-gone style="align-self:center"><div class="plot"></div><div data-at="3:0.84">${M(R`\textcolor{${C.g}}{y = 3 - 2x + x^2}`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Back to the parabola. We need only the numbers, not the names of the unknowns. So we write a table: one row for each equation, one column for each unknown, and the right-hand sides behind a bar. This is the augmented matrix.' },
      { anim: true, say: 'Now clear the first column. The one at the top is our first pivot. Subtract the first row from the second. Then subtract it from the third. Below the pivot, there are only zeros now.' },
      { anim: true, say: 'Go down one row, and one column to the right. Here is the next pivot. Subtract two times the second row from the third. Now the numbers form a staircase. This is an echelon form. Its pivots are one, one and two.' },
      { anim: true, say: 'Solve it from the bottom up. Two c equals two, so c is one. b plus three c equals one, so b is minus two. ay plus b plus c equals two, so ay is three. And here is our parabola, through all three points.' },
      { anim: true, say: 'Or let the matrix do this work too. Divide the last row by two. Use the last pivot to clear the two entries above it. Then use the second pivot in the same way. Now there are only ones and zeros on the left, and the solution stands on the right.' },
    ],
  },
  {
    id: 'echelon', chapter: 'Two standard forms', draw: drawEchelon,
    html: head(2, 'Two standard forms') + `<div class="stack tight" style="gap:22px"><div class="two" style="gap:40px"><div><div class="fig" style="display:flex;justify-content:center"></div></div><div><div class="fig" style="display:flex;justify-content:center"></div></div></div>
        <div class="two" style="gap:40px"><div data-at="0:0.17">${card('Row echelon form', '<p>Each pivot is to the right of the pivot above it. Zero rows are at the bottom.</p>', 'thm')}</div><div data-at="0:0.5">${card('Reduced row echelon form', '<p>Also: each pivot is 1, and everything else in its column is 0.</p>', 'thm', 'style="height:100%"')}</div></div>
        <p class="center soft small" data-at="0:0.03">■ a non-zero number &nbsp;&nbsp; ∗ any number</p></div>`,
    steps: [
      { anim: true, say: 'Here are the two forms side by side. In an echelon form, each pivot stands further to the right than the one above it, and zero rows are at the bottom. In the reduced form, each pivot is one, and everything else in its column is zero. A matrix can have many echelon forms, but it has only one reduced form.' },
    ],
  },
  {
    id: 'free', chapter: 'Free variables', draw: drawFree,
    html: head(3, 'Free variables') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:20px">
        <div data-u="2">${M(sys(eqr(C.b, R`x_1 + 2x_2 + x_3 \phantom{{}-3x_4}`, '5'), eqr(C.o, R`2x_1 + 4x_2 + 3x_3 - \phantom{3}x_4`, '12'), eqr(C.acc, R`-x_1 - 2x_2 + 2x_3 - 3x_4`, '1')), 24)}</div>
        <div data-s="1" data-u="2"><div class="two"><div data-at="1:0.57">${card('Basic variables', M(R`\textcolor{${C.g}}{x_1, \; x_3}`) + '<p class="center soft small">columns with a pivot</p>', 'ok')}</div><div data-at="1:0.74">${card('Free variables', M(R`\textcolor{${C.y}}{x_2, \; x_4}`) + '<p class="center soft small">columns without a pivot</p>', 'warn')}</div></div></div>
        <div data-s="2" data-gone>${M(sys(R`x_1 &= 3 - 2\textcolor{${C.y}}{x_2} - \textcolor{${C.y}}{x_4}`, R`x_3 &= 2 + \textcolor{${C.y}}{x_4}`))}</div>
        <div data-s="2" data-gone><div class="knobs" style="display:flex;justify-content:center"></div></div>
        <div data-s="2" data-gone class="readout"><div class="wide"><span>a solution ${m(R`(x_1, x_2, x_3, x_4)`)}</span><span class="rd-v" style="font-size:30px"></span></div></div>
        <div data-s="2" data-gone><div data-at="2:0.62">${card('Common mistake', '<p>Setting the free variables to 0 gives only one solution.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here are three equations with four unknowns. As before, use the first pivot to clear the first column. Now look at the second column. Below the first row there are only zeros, so there is no pivot here. We move on: the next pivot is in the third column.' },
      { anim: true, say: 'Clear the rest of the third column. The last row is now zero. It says that zero equals zero, and that is always true. Columns one and three have a pivot. The other two unknowns, x two and x four, are called free variables.' },
      { anim: true, say: 'The free variables can take any value. Choose them, and the two equations give you x one and x three. So there are infinitely many solutions. Do not just set the free variables to zero. That gives you one solution, but not all of them.' },
    ],
  },
  {
    id: 'cases', chapter: 'None, one or infinitely many', draw: drawCases,
    html: head(3, 'None, one or infinitely many') + `<div class="stack tight" style="gap:26px"><div class="steps3" style="gap:41px"><div><div class="fig"></div><p class="center" style="margin-top:12px" data-at="0:0.84"><b style="color:${C.r}">no solution</b><br><span class="soft small">a pivot in the last column</span></p></div><div data-u="1" style="grid-column:2 / 4;display:flex;flex-direction:column;justify-content:center;gap:20px"><div style="display:flex;justify-content:center;align-items:center;gap:30px"><div>${M(sys(eqr(C.b, 'x + 2y - z', '1'), eqr(C.o, '2x + 5y + z', '4'), eqr(C.acc, '3x + 7y', '6')))}</div><p class="soft small" style="width:270px">The left side of the last equation is the sum of the first two, but 1 + 4 is not 6.</p></div><div data-at="0:0.68">${M(R`\textcolor{${C.r}}{0x + 0y + 0z = 1}`, 28)}</div></div><div data-s="1" data-gone><div data-at="1:0.2"><div class="fig"></div><p class="center" style="margin-top:12px"><b style="color:${C.g}">exactly one</b><br><span class="soft small">a pivot for every unknown</span></p></div></div><div data-s="1" data-gone><div data-at="1:0.46"><div class="fig"></div><p class="center" style="margin-top:12px"><b style="color:${C.y}">infinitely many</b><br><span class="soft small">at least one free variable</span></p></div></div></div>
        <div data-s="1"><div data-at="1:0.78">${card('Theorem', '<p class="center">Every linear system has no solution, exactly one solution, or infinitely many solutions.</p>', 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'So how many solutions does a system have? Look at an echelon form of its augmented matrix. The last row here has zeros on the left, and one on the right. It says that zero equals one. That is impossible, so there is no solution.' },
      { anim: true, say: 'Without such a row, there is a solution. If every unknown has a pivot in its column, there is exactly one. If some unknown has no pivot, it is a free variable, and there are infinitely many. So a linear system never has exactly two solutions.' },
    ],
  },
  {
    id: 'structure', chapter: 'The shape of the solutions', draw: drawStructure,
    html: head(3, 'The shape of the solutions') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:20px">
        ${card('Homogeneous system', M(R`A${bf('x')} = ${bf('0')}`) + `<p class="center soft">${m(R`${bf('x')} = ${bf('0')}`)} is always a solution</p>`)}
        <div data-at="0:0.47">${card('', '<p class="center">Homogeneous, and more unknowns than equations: infinitely many solutions</p>', 'thm')}</div>
        <div data-s="1"><div data-at="1:0.44">${card('Theorem', M(R`\text{if } A${bf('p')} = ${bf('b')}: \quad \{\,\textcolor{${C.g}}{${bf('p')}} + \textcolor{${C.y}}{${bf('h')}} \;:\; A\textcolor{${C.y}}{${bf('h')}} = ${bf('0')}\,\}`) + `<p class="center soft">are all the solutions of ${m(R`A${bf('x')} = ${bf('b')}`)}</p>`, 'thm')}</div></div>
        <p class="center soft small" data-at="0:0.82">In the picture: ${m(R`x_1 + x_2 + 4x_3 = 0`)}<span data-s="1"><span data-at="1:0.86"> and ${m(R`x_1 + x_2 + 4x_3 = 8`)}</span></span></p></div></div>`,
    steps: [
      { anim: true, say: 'If all the right-hand sides are zero, the system is called homogeneous. Then zero is always a solution. And if there are more unknowns than equations, some unknown has no pivot. So there are infinitely many solutions. Here they fill a plane through zero.' },
      { anim: true, say: 'Now take any linear system with a solution p. Add any solution h of the homogeneous system, and you still have a solution. And every solution has this form: p plus h. So all the solutions together are the homogeneous ones, moved by p. Here, they fill a parallel plane.' },
    ],
  },
  {
    id: 'propane', chapter: 'Balancing a reaction', draw: drawPropane,
    html: head(4, 'Balancing a reaction') + `<div class="stack tight" style="gap:14px"><div class="fig"></div>
        <div class="two"><div data-at="0:0.66">${M(sys(R`\textcolor{${C.b}}{\text{carbon:}}\quad 3x_1 &= x_3`, R`\textcolor{${C.o}}{\text{hydrogen:}}\quad 8x_1 &= 2x_4`, R`\textcolor{${C.acc}}{\text{oxygen:}}\quad 2x_2 &= 2x_3 + x_4`))}</div>
        <div data-s="1">${M(R`x_1 = \tfrac14\textcolor{${C.y}}{x_4}, \quad x_2 = \tfrac54\textcolor{${C.y}}{x_4}, \quad x_3 = \tfrac34\textcolor{${C.y}}{x_4}`)}<div data-at="1:0.2">${M(R`\textcolor{${C.y}}{x_4 = 4}: \quad x_1 = 1, \;\; x_2 = 5, \;\; x_3 = 3`)}</div></div></div>
        <div data-s="1"><div data-at="1:0.88">${card('', M(R`\text{Check:}\qquad \textcolor{${C.b}}{3 = 3} \qquad\quad \textcolor{${C.o}}{8 = 2\cdot 4} \qquad\quad \textcolor{${C.acc}}{2\cdot 5 = 2\cdot 3 + 4}`), 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here is an example from chemistry. Propane burns with oxygen, and gives carbon dioxide and water. How many molecules of each do we need? No atoms are lost or made. So carbon, hydrogen and oxygen give one equation each. Three equations, four unknowns.' },
      { anim: true, say: 'Elimination leaves x four free. We choose four, the smallest positive value that makes all of them whole numbers. So one molecule of propane needs five molecules of oxygen, and gives three of carbon dioxide and four of water. All the atoms balance.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:12px">
        ${card('Question', `<p>For which value of ${m('h')} does this system have no solution?</p>${M(sys(eqr(C.b, R`x + hy`, '4'), eqr(C.o, R`3x + 6y`, '8')), 24)}`)}
        <div data-s="1">${M(aug('cc|c', '1&h&4', '3&6&8') + R`\xrightarrow{R_2 - 3R_1}` + aug('cc|c', '1&h&4', '0&6-3h&-4'), 24)}</div>
        <div data-s="1"><div data-at="1:0.54">${M(R`h = 2: \quad \textcolor{${C.r}}{0 = -4}`)}</div></div><div data-s="1"><div data-at="1:0.85">${M(R`h \neq 2: \quad \textcolor{${C.g}}{\text{exactly one solution}}`)}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. For which value of h does this system have no solution? Pause the video to try it.' },
      { anim: true, say: 'Subtract three times the first row from the second. We get zero, six minus three h, and on the right minus four. If h is two, the row says that zero equals minus four. Then the lines are parallel, and there is no solution. For every other h, there is exactly one.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`A${bf('x')} = ${bf('b')} \quad\longleftrightarrow\quad [\,A \mid ${bf('b')}\,] \;\longrightarrow\; \text{echelon form}`)}<p>Row operations change the equations, but not the solutions.</p></div>
        <div data-s="1" class="card"><div class="steps3">${[['r', 'no solution', 'a pivot in the last column'], ['g', 'exactly one', 'otherwise, no free variable'], ['y', 'infinitely many', 'otherwise, a free variable']].map(([c, a, b]) => `<div class="center"><b style="color:${C[c]};font-size:28px">${a}</b><p>${b}</p></div>`).join('')}</div></div>
        <div data-s="2" class="card">${M(R`${bf('x')} = ${bf('p')} + ${bf('h')}, \qquad A${bf('p')} = ${bf('b')}, \quad A${bf('h')} = ${bf('0')}`)}<p>One solution, plus all the solutions of the homogeneous system.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. With two or three unknowns, a linear system asks where lines or planes meet. Row operations change the equations, but never the solutions. They lead us to an echelon form.' },
      { say: 'Its pivots tell us how many solutions there are. A pivot in the last column means no solution. Otherwise there is exactly one, or, with a free variable, infinitely many.' },
      { say: 'And all the solutions together are one solution, plus the solutions of the homogeneous system. In the next class, we learn to multiply matrices, and each row operation becomes a matrix. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/linear-systems'] = { scenes: SCENES, ...{"duration":505.9,"steps":[{"scene":0,"step":0,"start":0.0,"end":16.7},{"scene":1,"step":0,"start":16.7,"end":33.1333},{"scene":1,"step":1,"start":33.1333,"end":48.3333},{"scene":2,"step":0,"start":48.3333,"end":63.3},{"scene":2,"step":1,"start":63.3,"end":79.9667},{"scene":3,"step":0,"start":79.9667,"end":91.9333},{"scene":3,"step":1,"start":91.9333,"end":107.0667},{"scene":4,"step":0,"start":107.0667,"end":124.0},{"scene":4,"step":1,"start":124.0,"end":138.6},{"scene":5,"step":0,"start":138.6,"end":152.9333},{"scene":5,"step":1,"start":152.9333,"end":167.7333},{"scene":5,"step":2,"start":167.7333,"end":181.1333},{"scene":6,"step":0,"start":181.1333,"end":197.6333},{"scene":7,"step":0,"start":197.6333,"end":212.0333},{"scene":7,"step":1,"start":212.0333,"end":225.2},{"scene":7,"step":2,"start":225.2,"end":241.1333},{"scene":7,"step":3,"start":241.1333,"end":257.8333},{"scene":7,"step":4,"start":257.8333,"end":274.2333},{"scene":8,"step":0,"start":274.2333,"end":292.7333},{"scene":9,"step":0,"start":292.7333,"end":309.3333},{"scene":9,"step":1,"start":309.3333,"end":325.4333},{"scene":9,"step":2,"start":325.4333,"end":341.4},{"scene":10,"step":0,"start":341.4,"end":357.0667},{"scene":10,"step":1,"start":357.0667,"end":372.5},{"scene":11,"step":0,"start":372.5,"end":389.2667},{"scene":11,"step":1,"start":389.2667,"end":407.6333},{"scene":12,"step":0,"start":407.6333,"end":426.1},{"scene":12,"step":1,"start":426.1,"end":442.1333},{"scene":13,"step":0,"start":442.1333,"end":449.6333},{"scene":13,"step":1,"start":449.6333,"end":468.1333},{"scene":14,"step":0,"start":468.1333,"end":480.9},{"scene":14,"step":1,"start":480.9,"end":491.7333},{"scene":14,"step":2,"start":491.7333,"end":505.9}],"cues":[[0.3,2.45,"Welcome to linear algebra."],[2.45,8.34,"This first class is about systems of linear equations: several conditions that must all hold at once."],[8.34,10.09,"Is there a solution?"],[10.09,11.87,"Is it the only one?"],[11.87,13.84,"And how do we find it?"],[13.84,16.7,"One method answers all three questions."],[17.0,18.66,"Here is a problem."],[18.66,25.05,"Find a parabola, y equals a plus b x plus c x squared, that passes through these three points."],[25.05,28.64,"Put each point into the formula, and it gives one equation."],[28.64,33.13,"So we have three equations for three unknown numbers: a, b and c."],[33.43,35.48,"These equations are linear."],[35.48,39.96,"Each unknown is only multiplied by a known number, and the results are added."],[39.96,43.95,"The x squared does no harm, because here x is a known number."],[43.95,48.33,"But a product of two unknowns, or the root of an unknown, is not linear."],[48.63,51.08,"Let us start with two unknowns."],[51.08,53.57,"Each equation describes a line."],[53.57,56.9,"Here is the blue one, and here is the orange one."],[56.9,59.72,"A solution must lie on both lines."],[59.72,63.3,"They meet in one point, where x is two and y is three."],[63.6,67.23,"Now turn the orange line until it is parallel to the blue one."],[67.23,70.45,"The lines never meet, so there is no solution."],[70.45,73.15,"We say that the system is inconsistent."],[73.15,76.11,"Then move the orange line onto the blue one."],[76.11,79.97,"They share every point, so there are infinitely many solutions."],[80.27,84.24,"With three unknowns, each equation describes a plane in space."],[84.24,87.34,"Two planes that are not parallel meet in a line."],[87.34,91.93,"And if the third plane cuts across that line, all three planes meet in a single point."],[92.23,95.5,"But the third plane can also contain the whole line."],[95.5,98.31,"Then there are infinitely many solutions."],[98.31,100.44,"Now move it to the side."],[100.44,104.89,"Every two planes still meet in a line, but no point lies in all three."],[104.89,107.07,"This system has no solution."],[107.37,111.13,"There is a second way to read the same system: by columns."],[111.13,116.87,"x times the first column, plus y times the second column, must give the right-hand side, b."],[116.87,120.97,"So how far do we go along each arrow, to reach the white circle?"],[120.97,124.0,"Two times the first, and three times the second."],[124.3,126.75,"We call this sum A times x."],[126.75,129.76,"Here A is the matrix of the coefficients."],[129.76,134.01,"The product multiplies each column by its unknown, and adds the results."],[134.01,138.6,"So every linear system becomes one short equation: A x equals b."],[138.9,142.54,"What may we do to a system without changing its solutions?"],[142.54,146.15,"First: add a multiple of one equation to another one."],[146.15,149.17,"Here we add the orange equation to the blue one."],[149.17,152.93,"The blue line turns, but it still passes through the green point."],[153.23,157.18,"Second: multiply an equation by a number that is not zero."],[157.18,161.17,"Divide the blue one by three, and the line does not move at all."],[161.17,164.55,"Now subtract the blue equation from the orange one."],[164.55,167.73,"And there is the answer: x is two, and y is three."],[168.03,170.6,"Third: swap two equations."],[170.6,174.01,"These three steps are the elementary row operations."],[174.01,177.44,"Each one can be undone by a step of the same kind."],[177.44,181.13,"So no solution is lost, and no new solution appears."],[181.43,183.75,"But do one step at a time."],[183.75,190.23,"Here somebody subtracts the orange equation from the blue one, and at the same moment the old blue one from the orange one."],[190.23,193.51,"Both lines turn, and they end on top of each other."],[193.51,197.63,"One equation is lost, and a whole line of false solutions has appeared."],[197.93,199.68,"Back to the parabola."],[199.68,203.2,"We need only the numbers, not the names of the unknowns."],[203.2,209.96,"So we write a table: one row for each equation, one column for each unknown, and the right-hand sides behind a bar."],[209.96,212.03,"This is the augmented matrix."],[212.33,214.5,"Now clear the first column."],[214.5,217.26,"The one at the top is our first pivot."],[217.26,220.03,"Subtract the first row from the second."],[220.03,222.41,"Then subtract it from the third."],[222.41,225.2,"Below the pivot, there are only zeros now."],[225.5,228.68,"Go down one row, and one column to the right."],[228.68,230.7,"Here is the next pivot."],[230.7,234.01,"Subtract two times the second row from the third."],[234.01,236.52,"Now the numbers form a staircase."],[236.52,238.58,"This is an echelon form."],[238.58,241.13,"Its pivots are one, one and two."],[241.43,243.47,"Solve it from the bottom up."],[243.47,246.77,"Two c equals two, so c is one."],[246.77,250.77,"b plus three c equals one, so b is minus two."],[250.77,254.62,"a plus b plus c equals two, so a is three."],[254.62,257.83,"And here is our parabola, through all three points."],[258.13,260.88,"Or let the matrix do this work too."],[260.88,263.23,"Divide the last row by two."],[263.23,266.48,"Use the last pivot to clear the two entries above it."],[266.48,269.32,"Then use the second pivot in the same way."],[269.32,274.23,"Now there are only ones and zeros on the left, and the solution stands on the right."],[274.53,277.26,"Here are the two forms side by side."],[277.26,283.28,"In an echelon form, each pivot stands further to the right than the one above it, and zero rows are at the bottom."],[283.28,288.23,"In the reduced form, each pivot is one, and everything else in its column is zero."],[288.23,292.73,"A matrix can have many echelon forms, but it has only one reduced form."],[293.03,295.96,"Here are three equations with four unknowns."],[295.96,299.65,"As before, use the first pivot to clear the first column."],[299.65,301.9,"Now look at the second column."],[301.9,306.33,"Below the first row there are only zeros, so there is no pivot here."],[306.33,309.33,"We move on: the next pivot is in the third column."],[309.63,311.94,"Clear the rest of the third column."],[311.94,314.36,"The last row is now zero."],[314.36,318.34,"It says that zero equals zero, and that is always true."],[318.34,320.92,"Columns one and three have a pivot."],[320.92,325.43,"The other two unknowns, x two and x four, are called free variables."],[325.73,328.54,"The free variables can take any value."],[328.54,332.42,"Choose them, and the two equations give you x one and x three."],[332.42,335.22,"So there are infinitely many solutions."],[335.22,338.5,"Do not just set the free variables to zero."],[338.5,341.4,"That gives you one solution, but not all of them."],[341.7,344.7,"So how many solutions does a system have?"],[344.7,347.94,"Look at an echelon form of its augmented matrix."],[347.94,351.94,"The last row here has zeros on the left, and one on the right."],[351.94,354.44,"It says that zero equals one."],[354.44,357.07,"That is impossible, so there is no solution."],[357.37,360.2,"Without such a row, there is a solution."],[360.2,364.17,"If every unknown has a pivot in its column, there is exactly one."],[364.17,369.02,"If some unknown has no pivot, it is a free variable, and there are infinitely many."],[369.02,372.5,"So a linear system never has exactly two solutions."],[372.8,377.3,"If all the right-hand sides are zero, the system is called homogeneous."],[377.3,379.9,"Then zero is always a solution."],[379.9,384.3,"And if there are more unknowns than equations, some unknown has no pivot."],[384.3,387.1,"So there are infinitely many solutions."],[387.1,389.27,"Here they fill a plane through zero."],[389.57,392.67,"Now take any linear system with a solution p."],[392.67,397.06,"Add any solution h of the homogeneous system, and you still have a solution."],[397.06,400.48,"And every solution has this form: p plus h."],[400.48,405.06,"So all the solutions together are the homogeneous ones, moved by p."],[405.06,407.63,"Here, they fill a parallel plane."],[407.93,410.45,"Here is an example from chemistry."],[410.45,414.66,"Propane burns with oxygen, and gives carbon dioxide and water."],[414.66,417.47,"How many molecules of each do we need?"],[417.47,419.82,"No atoms are lost or made."],[419.82,423.73,"So carbon, hydrogen and oxygen give one equation each."],[423.73,426.1,"Three equations, four unknowns."],[426.4,429.09,"Elimination leaves x four free."],[429.09,433.73,"We choose four, the smallest positive value that makes all of them whole numbers."],[433.73,440.27,"So one molecule of propane needs five molecules of oxygen, and gives three of carbon dioxide and four of water."],[440.27,442.13,"All the atoms balance."],[442.43,444.23,"Here is one for you."],[444.23,447.77,"For which value of h does this system have no solution?"],[447.77,449.63,"Pause the video to try it."],[449.93,453.27,"Subtract three times the first row from the second."],[453.27,457.81,"We get zero, six minus three h, and on the right minus four."],[457.81,461.92,"If h is two, the row says that zero equals minus four."],[461.92,465.21,"Then the lines are parallel, and there is no solution."],[465.21,468.13,"For every other h, there is exactly one."],[468.43,470.0,"Let us sum up."],[470.0,474.79,"With two or three unknowns, a linear system asks where lines or planes meet."],[474.79,478.89,"Row operations change the equations, but never the solutions."],[478.89,480.9,"They lead us to an echelon form."],[481.2,484.23,"Its pivots tell us how many solutions there are."],[484.23,487.22,"A pivot in the last column means no solution."],[487.22,491.73,"Otherwise there is exactly one, or, with a free variable, infinitely many."],[492.03,497.3,"And all the solutions together are one solution, plus the solutions of the homogeneous system."],[497.3,502.87,"In the next class, we learn to multiply matrices, and each row operation becomes a matrix."],[502.87,504.64,"Thank you for watching."]]} };
})();
