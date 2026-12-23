/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/svd.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/svd: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js.
 * The figures use v2 = (-1,1)/sqrt2 and u2 = (-3,1)/sqrt10, the lesson the opposite sign for both: then U and V are rotations.
 * data-at="k:a" fades an element in at the moment u = a of step k, when the voice comes to it; every range of go() below
 * is the place of its phrase in work/svd/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const A = [[3, 0], [4, 5]], S1 = 3 * Math.sqrt(5), S2 = Math.sqrt(5), V1 = unit([1, 1]), V2 = unit([-1, 1]), U1 = unit([1, 3]), U2 = unit([-3, 1]);
const oval = (T, r = 1, n = 120) => { const q = []; for (let k = 0; k <= n; k++) q.push(mul(T, [r * Math.cos(k / n * TAU), r * Math.sin(k / n * TAU)])); return q; };


function drawTitle(root, step, u) {
  // rotate, stretch, rotate: the grid goes slowly through the three factors and back, and once more with the words
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), t = 3 * (0.5 - 0.5 * Math.cos(clamp(u / 0.72) * TAU)), w = u > 0.72, a = w ? go(u, 0.845, 0.895) : ease(clamp(t)), b = w ? go(u, 0.895, 0.94) : ease(clamp(t - 1)), c = w ? go(u, 0.945, 0.99) : ease(clamp(t - 2));
  const N = matmul(rot(24 * RAD * c), matmul([[lerp(1, 1.9, b), 0], [0, lerp(1, 0.55, b)]], rot(-45 * RAD * a))); let o = '';
  for (let k = -20; k <= 20; k++) o += line(p, ...mul(N, [k, -20]), ...mul(N, [k, 20]), '#232a3d', 1.4) + line(p, ...mul(N, [-20, k]), ...mul(N, [20, k]), '#232a3d', 1.4);
  o += path(p, oval(N, 3), C.acc, 4) + arrow(p, 0, 0, ...mul(N, scl(V1, 3)), C.g, 6) + arrow(p, 0, 0, ...mul(N, scl(V2, 3)), C.o, 6);
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawPair(root, step, u) {
  // left the unit circle, right its image under A; in step 1 a perpendicular pair turns until its images are perpendicular
  const p = plane(330, 330, [-1.5, 1.5], [-1.5, 1.5]), q = plane(410, 470, [-6.1, 6.1], [-6.99, 6.99]), T = step < 1 ? mix(I2, A, go(u, 0.13, 0.3)) : A;
  const th = step !== 1 ? 45 : u < 0.62 ? 78 * go(u, 0.2, 0.58) : lerp(78, 45, go(u, 0.64, 0.79)), a = [Math.cos(th * RAD), Math.sin(th * RAD)], b = [-a[1], a[0]], Aa = mul(A, a), Ab = mul(A, b);
  const an = Math.acos(clamp(dotp(Aa, Ab) / len(Aa) / len(Ab), -1, 1)) / RAD, right = Math.abs(an - 90) < 0.3, axes = (f, g) => (f > 0 ? arrow(q, 0, 0, ...scl(U1, S1), C.g, 5.5, f) : '') + (g > 0 ? arrow(q, 0, 0, ...scl(U2, S2), C.o, 5.5, g) : ''), op = f => `opacity="${n2(f)}"`;
  let l = grid(p) + path(p, oval(I2), C.acc, 3.5), r = grid(q) + path(q, oval(I2), C.ink3, 1.8, DASH) + area(q, oval(T), C.acc, 'opacity="0.12"') + path(q, oval(T), C.acc, 3.5);
  if (step < 1) { const f = go(u, 0.38, 0.44), g = go(u, 0.55, 0.61); r += axes(f, g) + mth(q.X(2.12) + 60, q.Y(6.36) + 18, '6.71', C.g, 25, 'middle', op(f)) + mth(q.X(-2.12) - 34, q.Y(0.71) - 12, '2.24', C.o, 25, 'middle', op(g)); put(root, '.rd-a', ''); }
  else {
    const f = step > 1 ? 1 : go(u, 0.03, 0.09); if (f < 1) r += axes(1 - f, 1 - f);
    l += corner(p, [0, 0], a, b, 0.17, C.ink2, 2, op(f)) + arrow(p, 0, 0, ...a, C.g, 5.5, f) + arrow(p, 0, 0, ...b, C.o, 5.5, f); r += (right ? corner(q, [0, 0], Aa, Ab, 0.62, C.ink, 2.5) : '') + arrow(q, 0, 0, ...Aa, C.g, 5.5, f) + arrow(q, 0, 0, ...Ab, C.o, 5.5, f);
    if (step > 1) { const v = op(go(u, 0.05, 0.1)), w = op(go(u, 0.27, 0.32)); l += tip(p, a, '*v*_{1}', C.g, 22).replace('<text', `<text ${v}`) + tip(p, b, '*v*_{2}', C.o, 22).replace('<text', `<text ${v}`); r += mth(q.X(Aa[0]) + 64, q.Y(Aa[1]) + 18, '/σ/_{1}*u*_{1}', C.g, 25, 'middle', w) + mth(q.X(Ab[0]) - 34, q.Y(Ab[1]) - 14, '/σ/_{2}*u*_{2}', C.o, 25, 'middle', w); }
    put(root, '.rd-a', `<b style="color:${right ? C.g : C.ink}">${an.toFixed(0)}°</b>`);
  }
  figs(root, svg(330, 330, l), svg(410, 470, r));
}

function drawShapes(root, step, u) {
  // the four matrices as blocks, for m = 5 and n = 3: column i of U, entry i of Sigma and row i of V^T belong together
  const s = 44, y0 = 48, cols = [C.g, C.o, C.b], at = a => i => step > 0 ? 1 : go(u, a + 0.035 * i, a + 0.035 * i + 0.05), onV = at(0.05), onU = at(0.19), on = at(0.33), more = step > 0 ? go(u, 0.76, 0.82) : 0; let o = '', x = 60;
  const cell = (cx, cy, f, op) => `<rect x="${n2(cx + 2)}" y="${n2(cy + 2)}" width="${s - 4}" height="${s - 4}" rx="5" fill="${f}" opacity="${n2(op)}"/>`;
  const block = (rows, cls, name, shape, f) => { for (let i = 0; i < rows; i++) for (let j = 0; j < cls; j++) o += f(i, j, x + j * s, y0 + (5 - rows) * s / 2 + i * s); o += mth(x + cls * s / 2, 32, name, C.ink, 30) + mth(x + cls * s / 2, y0 + 5 * s + 32, shape, C.ink3, 23); const fr = step < 1 ? 0 : rows === cls ? during(u, 0.21, 0.37) : during(u, 0.37, 0.54); if (fr > 0) o += `<rect x="${n2(x - 5)}" y="${n2(y0 + (5 - rows) * s / 2 - 5)}" width="${cls * s + 10}" height="${rows * s + 10}" rx="9" fill="none" stroke="#ffffff" stroke-width="3" opacity="${n2(fr)}"/>`; x += cls * s; };
  const sign = t => { o += mth(x + 34, y0 + 2.5 * s + 9, t, C.ink, 34); x += 68; }, base = '#2b3347';
  block(5, 3, '/A/', '/m/ × /n/', (i, j, a, b) => cell(a, b, '#4a5478', 1)); sign('=');
  block(5, 5, '/U/', '/m/ × /m/', (i, j, a, b) => cell(a, b, base, 1) + cell(a, b, j < 3 ? cols[j] : '#9aa1b5', j < 3 ? 0.75 * onU(j) : 0.75 * more)); x += 40;
  block(5, 3, 'Σ', '/m/ × /n/', (i, j, a, b) => cell(a, b, '#1b2131', 1) + (i === j ? cell(a, b, cols[i], on(i)) + text(a + s / 2, b + s / 2 + 7, 'σ' + '₁₂₃'[i], '#0f121a', 20, 'middle', `font-weight="700" opacity="${n2(on(i))}"`) : text(a + s / 2, b + s / 2 + 7, '0', C.ink3, 18))); x += 40;
  block(3, 3, '/V/^{T}', '/n/ × /n/', (i, j, a, b) => cell(a, b, base, 1) + cell(a, b, cols[i], 0.75 * onV(i)));
  put(root, '.fig', svg(x + 60, y0 + 5 * s + 50, o));
}

function drawThree(root, step, u) {
  // A = U Sigma V^T from right to left: V^T turns by -45 degrees, U by arctan 3 = 71.6 degrees
  const p = plane(560, 520, [-7.5, 7.5], [-6.964, 6.964]), a = go(u, 0.16, 0.33), b = go(u, 0.37, 0.47), c = go(u, 0.5, 0.61);
  const N = matmul(rot(Math.atan(3) * c), matmul([[lerp(1, S1, b), 0], [0, lerp(1, S2, b)]], rot(-45 * RAD * a))), x = mul(N, V1), y = mul(N, V2);
  let o = grid(p) + area(p, oval(N), C.acc, 'opacity="0.13"') + path(p, oval(N), C.acc, 4) + arrow(p, 0, 0, ...x, C.g, 6) + arrow(p, 0, 0, ...y, C.o, 6);
  if (b <= 0) o += tip(p, x, '*v*_{1}', C.g, 24) + tip(p, y, '*v*_{2}', C.o, 24); else if (c >= 1) o += mth(p.X(x[0]) + 68, p.Y(x[1]) + 18, '/σ/_{1}*u*_{1}', C.g, 26) + mth(p.X(y[0]) - 32, p.Y(y[1]) - 14, '/σ/_{2}*u*_{2}', C.o, 26);
  put(root, '.fig', svg(560, 520, o));
  const on = u < 0.13 || u > 0.63 ? -1 : u < 0.35 ? 0 : u < 0.48 ? 1 : 2; root.querySelectorAll('.facts > div').forEach((n, i) => n.classList.toggle('hl', i === on));
}

function drawFour(root, step, u) {
  // the four fundamental subspaces, with the singular vectors that span them
  const at = (k, a) => step > k ? 1 : step < k ? 0 : go(u, a, a + 0.06), f = at(0, 0.5), h1 = at(0, 0.72), g = at(1, 0.03), g1 = at(1, 0.37), box = (x, y, w, h, c, op) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${c}" fill-opacity="${n2(0.13 * op)}" stroke="${c}" stroke-opacity="${n2(0.25 + 0.65 * op)}" stroke-width="2"/>`;
  let o = text(210, 30, 'inputs', C.ink3, 21) + text(958, 30, 'outputs', C.ink3, 21) + box(60, 48, 300, 190, C.g, f) + box(808, 48, 300, 190, C.g, h1) + box(60, 262, 300, 130, C.y, g) + box(808, 262, 300, 130, C.r, g1);
  const lab = (x, y, a, b, c, op) => text(x, y, a, c, 23, 'middle', `font-weight="700" opacity="${n2(op)}"`) + mth(x, y + 48, b, C.ink, 29, 'middle', `opacity="${n2(op)}"`);
  o += lab(210, 122, 'row space', '*v*_{1}, … , *v*_{/r/}', C.g, f) + lab(958, 122, 'column space', '*u*_{1}, … , *u*_{/r/}', C.g, h1) + lab(210, 310, 'null space', '*v*_{/r/+1}, … , *v*_{/n/}', C.y, g) + lab(958, 310, 'null space of Aᵀ', '*u*_{/r/+1}, … , *u*_{/m/}', C.r, g1);
  o += arrow(PX, 380, 143, 790, 143, C.g, 5, h1) + mth(584, 118, '/A/*v*_{/i/} = /σ/_{/i/}*u*_{/i/}', C.g, 30, 'middle', `opacity="${n2(h1)}"`) + arrow(PX, 380, 327, 560, 327, C.y, 5, g) + dot(PX, 582, 327, C.y, 9, `opacity="${n2(g)}"`) + mth(614, 336, '*0*', C.y, 30, 'middle', `opacity="${n2(g)}"`);
  const run = (x0, x1, y, s, f) => { for (let k = 0; k < 3; k++) { const z = (s + k / 3) % 1; o += dot(PX, lerp(x0, x1, z), y, '#ffffff', 5, `opacity="${n2(0.9 * f * Math.sin(Math.PI * z))}"`); } };
  if (step < 1) run(386, 776, 143, 6 * u, go(u, 0.76, 0.8) * (1 - go(u, 0.95, 1))); else run(386, 548, 327, 5 * u, go(u, 0.08, 0.12) * (1 - go(u, 0.95, 1)));
  put(root, '.fig', svg(1168, 410, o, null));
}

function drawNorm(root, step, u) {
  // x goes round the unit circle; the length of Ax is sqrt(25 + 20 sin 2t)
  const th = step > 0 ? 315 : u < 0.605 ? 360 * lerp(seg(u, 0.38, 0.6), go(u, 0.38, 0.6), 0.5) : u < 0.86 ? lerp(360, 225, go(u, 0.61, 0.69)) : lerp(225, 315, go(u, 0.87, 0.94)), top = step > 0 || u > 0.605 ? 360 : th, x = [Math.cos(th * RAD), Math.sin(th * RAD)], y = mul(A, x), L = a => Math.sqrt(25 + 20 * Math.sin(2 * a * RAD)), p = plane(330, 330, [-8.6, 8.6], [-8.6, 8.6]), q = plane(640, 330, [-26, 372], [0.9, 7.7]);
  let o = grid(p) + path(p, oval(A), C.acc, 2.2, 'opacity="0.6"') + path(p, oval(I2), C.ink3, 2, DASH), e = '';
  [[S1, C.g, '/σ/_{1}', 0.64], [S2, C.o, '/σ/_{2}', 0.88]].forEach(([v, c, s, a]) => { const f = step > 0 ? 1 : go(u, a, a + 0.05); if (f > 0) e += line(q, 0, v, 362, v, c, 2, DASH + ` opacity="${n2(f)}"`) + mth(20, q.Y(v) + 8, s, c, 24, 'middle', `opacity="${n2(f)}"`); }); [45, 135, 225, 315].forEach(a => { e += line(q, a, 1.45, a, 7.3, C.grid, 1.3) + text(q.X(a), 322, a + '°', C.ink3, 16); });
  e += curve(q, L, 0, 360, C.acc, 2, 180, 'opacity="0.35"') + (top > 0.5 ? curve(q, L, 0, top, C.acc, 5, 180) : '');
  const old = step < 1 ? 1 : step > 1 ? 0 : 1 - go(u, 0.02, 0.08);
  if (old > 0) { o += arrow(p, 0, 0, ...y, C.acc, 5, old) + arrow(p, 0, 0, ...x, '#ffffff', 5, old) + tip(p, y, '/A/*x*', C.acc, 20, 23).replace('<text', `<text opacity="${n2(old)}"`); e += dot(q, th, len(y), Math.abs(len(y) - S1) < 0.04 ? C.g : Math.abs(len(y) - S2) < 0.06 ? C.o : C.acc, 10, `opacity="${n2(old)}" stroke="${C.bg}" stroke-width="3"`); }
  if (step > 0) { [[[0, 1], 5, 90, 0.2], [unit([-1, 2]), 3, Math.atan2(2, -1) / RAD, 0.14]].forEach(([d, l, a, w]) => { const f = step > 1 ? 1 : go(u, w, w + 0.05), z = `opacity="${n2(f)}"`; o += arrow(p, 0, 0, ...scl(d, l), C.y, 5, f) + arrow(p, 0, 0, ...d, '#ffffff', 4, f); [a, a + 180].forEach(t => { e += dot(q, t, l, C.y, 9, z + ` stroke="${C.bg}" stroke-width="3"`); }); e += l > 4 ? mth(q.X(a) + 16, q.Y(l) - 6, '/λ/ = 5', C.y, 24, 'start', z) : mth(q.X(a) - 18, q.Y(l) + 10, '/λ/ = 3', C.y, 24, 'end', z); }); }
  figs(root, svg(330, 330, o), svg(640, 330, e));
}

function drawRankOne(root, step, u) {
  // A1 + t (A - A1): the ellipse falls onto its long axis as t goes to 0
  const t = step < 1 ? 1 : step > 1 ? 0 : 1 - go(u, 0.2, 0.42), err = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.66, 0.72), p = plane(480, 500, [-6.72, 6.72], [-7, 7]), A1 = [[1.5, 1.5], [4.5, 4.5]], N = mix(A1, A, t), e = scl(U1, S1), f = scl(U2, S2 * t); let o = grid(p) + line(p, ...scl(U1, -9), ...scl(U1, 9), C.g, 2, 'opacity="0.4"');
  if (t < 0.98) o += path(p, oval(A), C.ink3, 2, DASH); o += area(p, oval(N), C.acc, 'opacity="0.14"') + path(p, oval(N), C.acc, 4); for (let k = 0; k < 32; k++) { const w = [Math.cos(k * TAU / 32), Math.sin(k * TAU / 32)]; if (t < 0.98) o += line(p, ...mul(A, w), ...mul(N, w), C.o, 1.3, 'opacity="0.6"'); o += dot(p, ...mul(N, w), C.acc, 5, ''); }
  o += arrow(p, 0, 0, ...e, C.g, 6) + arrow(p, 0, 0, ...f, C.o, 6) + mth(p.X(e[0]) + 68, p.Y(e[1]) + 20, '/σ/_{1}*u*_{1}', C.g, 26) + (err > 0 ? arrow(p, 0, 0, ...scl(U2, S2), C.o, 5.5, err) + mth(p.X(-2.12) - 30, p.Y(0.71) - 12, '√5', C.o, 26, 'middle', `opacity="${n2(err)}"`) : '') + (t > 0.98 ? mth(p.X(f[0]) - 36, p.Y(f[1]) - 12, '/σ/_{2}*u*_{2}', C.o, 26) : '');
  put(root, '.fig', svg(480, 500, o));
}

// ---- a picture of 120 x 160 grey values, and its singular value decomposition ----
const PIC = { m: 120, n: 160 };
function scenery(x, y) {
  // brightness at (x, y), 0 <= x <= 4/3 to the right, 0 <= y <= 1 downwards: sun, hills, sea, a lighthouse and a boat
  const d = Math.hypot(x - 0.93, y - 0.23), tri = (a, b, c) => { const s = (p, q) => (x - p[0]) * (q[1] - p[1]) - (y - p[1]) * (q[0] - p[0]); const k = [s(a, b), s(b, c), s(c, a)]; return k.every(z => z <= 0) || k.every(z => z >= 0); };
  let v = 0.42 + 0.3 * y + 0.22 * Math.exp(-d * d / 0.05); if (d < 0.095) v = 1;
  if (y > 0.56 - 0.2 * Math.max(0, 1 - Math.abs(x - 0.52) / 0.3) - 0.03 * Math.sin(9 * x)) v = 0.4; if (y > 0.57 - 0.13 * Math.max(0, 1 - Math.abs(x - 1.16) / 0.3)) v = Math.min(v, 0.32);
  if (y > 0.6) { v = 0.3 + 0.18 * (y - 0.6) + 0.05 * Math.sin(95 * y + 5 * Math.sin(7 * x)); const w = 0.05 + 0.28 * (y - 0.6); if (Math.abs(x - 0.93) < w && Math.sin(120 * y + 9 * x) > -0.1) v = 0.82; }
  if (y > 0.74 - 0.2 * x - 0.03 * Math.sin(14 * x) && x < 0.46 + 0.25 * (y - 0.7)) v = 0.14;
  const hw = lerp(0.036, 0.062, clamp((y - 0.27) / 0.4)); if (y > 0.27 && y < 0.7 && Math.abs(x - 0.23) < hw) v = Math.floor((y - 0.27) / 0.0717) % 2 ? 0.25 : 0.95;
  if (y > 0.235 && y < 0.27 && Math.abs(x - 0.23) < 0.055) v = 0.1; if (y > 0.17 && y <= 0.235 && Math.abs(x - 0.23) < 0.032) v = 1; if (tri([0.18, 0.17], [0.28, 0.17], [0.23, 0.11])) v = 0.12;
  if (tri([0.79, 0.735], [0.79, 0.43], [0.95, 0.735])) v = 0.97; if (tri([0.77, 0.735], [0.77, 0.5], [0.67, 0.735])) v = 0.78; if (y > 0.75 && y < 0.81 && x > 0.66 + (y - 0.75) * 0.9 && x < 0.98 - (y - 0.75) * 1.2) v = 0.08;
  return v;
}
/** Eigenvectors (rows) and eigenvalues of a symmetric n x n matrix V: Householder's tridiagonal form, then QL steps (EISPACK tred2, tql2). */
function symEig(V, n) {
  const d = new Float64Array(n), e = new Float64Array(n); for (let j = 0; j < n; j++) d[j] = V[n - 1][j];
  for (let i = n - 1; i > 0; i--) {
    let scale = 0, h = 0; for (let k = 0; k < i; k++) scale += Math.abs(d[k]);
    if (scale === 0) { e[i] = d[i - 1]; for (let j = 0; j < i; j++) { d[j] = V[i - 1][j]; V[i][j] = V[j][i] = 0; } }
    else {
      for (let k = 0; k < i; k++) { d[k] /= scale; h += d[k] * d[k]; } let f = d[i - 1], g = f > 0 ? -Math.sqrt(h) : Math.sqrt(h); e[i] = scale * g; h -= f * g; d[i - 1] = f - g; for (let j = 0; j < i; j++) e[j] = 0;
      for (let j = 0; j < i; j++) { f = d[j]; V[j][i] = f; g = e[j] + V[j][j] * f; for (let k = j + 1; k < i; k++) { g += V[k][j] * d[k]; e[k] += V[k][j] * f; } e[j] = g; }
      f = 0; for (let j = 0; j < i; j++) { e[j] /= h; f += e[j] * d[j]; } const hh = f / (h + h); for (let j = 0; j < i; j++) e[j] -= hh * d[j];
      for (let j = 0; j < i; j++) { f = d[j]; g = e[j]; for (let k = j; k < i; k++) V[k][j] -= f * e[k] + g * d[k]; d[j] = V[i - 1][j]; V[i][j] = 0; }
    }
    d[i] = h;
  }
  for (let i = 0; i < n - 1; i++) { V[n - 1][i] = V[i][i]; V[i][i] = 1; const h = d[i + 1]; if (h !== 0) { for (let k = 0; k <= i; k++) d[k] = V[k][i + 1] / h; for (let j = 0; j <= i; j++) { let g = 0; for (let k = 0; k <= i; k++) g += V[k][i + 1] * V[k][j]; for (let k = 0; k <= i; k++) V[k][j] -= g * d[k]; } } for (let k = 0; k <= i; k++) V[k][i + 1] = 0; }
  for (let j = 0; j < n; j++) { d[j] = V[n - 1][j]; V[n - 1][j] = 0; } V[n - 1][n - 1] = 1; e[0] = 0;
  const W = Array.from({ length: n }, (_, j) => Float64Array.from({ length: n }, (_, k) => V[k][j])); for (let i = 1; i < n; i++) e[i - 1] = e[i]; e[n - 1] = 0;
  let f = 0, tst = 0; for (let l = 0; l < n; l++) {
    tst = Math.max(tst, Math.abs(d[l]) + Math.abs(e[l])); let mm = l; while (mm < n - 1 && Math.abs(e[mm]) > 2.2e-16 * tst) mm++;
    if (mm > l) for (let it = 0; it < 60; it++) {
      let g = d[l], p = (d[l + 1] - g) / (2 * e[l]), r = Math.hypot(p, 1); if (p < 0) r = -r; d[l] = e[l] / (p + r); d[l + 1] = e[l] * (p + r); const dl1 = d[l + 1]; let h = g - d[l]; for (let i = l + 2; i < n; i++) d[i] -= h; f += h;
      p = d[mm]; let c = 1, c2 = 1, c3 = 1, s = 0, s2 = 0; const el1 = e[l + 1];
      for (let i = mm - 1; i >= l; i--) { c3 = c2; c2 = c; s2 = s; g = c * e[i]; h = c * p; r = Math.hypot(p, e[i]); e[i + 1] = s * r; s = e[i] / r; c = p / r; p = c * d[i] - s * g; d[i + 1] = h + s * (c * g + s * d[i]); const x = W[i], y = W[i + 1]; for (let k = 0; k < n; k++) { h = y[k]; y[k] = s * x[k] + c * h; x[k] = c * x[k] - s * h; } }
      p = -s * s2 * c3 * el1 * e[l] / dl1; e[l] = s * p; d[l] = c * p; if (Math.abs(e[l]) <= 2.2e-16 * tst) break;
    }
    d[l] += f; e[l] = 0;
  }
  return { d, W };
}
/** The picture and its decomposition, worked out when its scene is first drawn (some tens of milliseconds). */
function picture() {
  if (PIC.s) return PIC;
  const { m: mm, n } = PIC, a = []; for (let i = 0; i < mm; i++) { const r = new Float64Array(n); for (let j = 0; j < n; j++) r[j] = (scenery((j + 0.25) / mm, (i + 0.25) / mm) + scenery((j + 0.75) / mm, (i + 0.25) / mm) + scenery((j + 0.25) / mm, (i + 0.75) / mm) + scenery((j + 0.75) / mm, (i + 0.75) / mm)) / 4; a.push(r); }
  const G = a.map(() => new Float64Array(mm)); for (let i = 0; i < mm; i++) for (let j = 0; j <= i; j++) { let t = 0; for (let k = 0; k < n; k++) t += a[i][k] * a[j][k]; G[i][j] = G[j][i] = t; }
  // the u_i are the eigenvectors of A A^T, and A^T u_i = sigma_i v_i: one set from the other, as the lesson says
  const { d, W } = symEig(G, mm), at = [...d.keys()].sort((x, y) => d[y] - d[x]); PIC.a = a; PIC.u = at.map(i => W[i]);
  PIC.v = PIC.u.map(w => { const v = new Float64Array(n); for (let i = 0; i < mm; i++) for (let k = 0; k < n; k++) v[k] += w[i] * a[i][k]; return v; }); PIC.s = PIC.v.map(v => Math.sqrt(v.reduce((t, x) => t + x * x, 0)));   // v[i] still carries its factor sigma_i
  return PIC;
}
const tail = k => Math.sqrt(picture().s.slice(k).reduce((a, b) => a + b * b, 0)), partial = k => { const P = picture(), o = Array.from({ length: P.m }, () => new Float64Array(P.n)); for (let t = 0; t < k; t++) for (let i = 0; i < P.m; i++) { const c = P.u[t][i], v = P.v[t], r = o[i]; for (let j = 0; j < P.n; j++) r[j] += c * v[j]; } return o; };
function paint(cv, a) { const c = cv.getContext('2d'), d = c.createImageData(PIC.n, PIC.m); for (let i = 0; i < PIC.m; i++) for (let j = 0; j < PIC.n; j++) { const k = 4 * (i * PIC.n + j), v = 255 * clamp(a[i][j]); d.data[k] = v; d.data[k + 1] = v; d.data[k + 2] = v; d.data[k + 3] = 255; } c.putImageData(d, 0, 0); }
const KS = [[1, 2, 3, 4, 5], [5, 7, 10, 14, 20]], KT = [[0.6, 0.64, 0.68, 0.74], [0.02, 0.06, 0.1, 0.15]];
function drawPicture(root, step, u) {
  const k = step < 1 ? 0 : KS[step - 1][KT[step - 1].filter(t => u >= t).length], cv = root.querySelectorAll('canvas');
  if (cv[1].shown === k) return; cv[1].shown = k;   // only a new number of terms makes a new picture
  const P = picture(), nr = k * (P.m + P.n + 1), N = 60, w = 1168, h = 128, top = Math.log10(P.s[0]), low = Math.log10(P.s[N - 1]) - 0.15; let o = '';
  paint(cv[0], P.a); paint(cv[1], partial(k));
  for (let i = 0; i < N; i++) { const z = (Math.log10(P.s[i]) - low) / (top - low) * 92; o += `<rect x="${n2(24 + i * 18.7)}" y="${n2(h - 10 - z)}" width="13" height="${n2(z)}" rx="2" fill="${i < k ? C.acc : '#39415a'}"/>`; }
  put(root, '.bars1', svg(w, h, o + text(w - 24, 28, 'the first 60 singular values, on a logarithmic scale', C.ink2, 19, 'end')));
  say(root, '.rd-k', k); say(root, '.rd-n', String(nr).replace(/(\d)(?=(\d{3})+$)/g, '$1 ')); say(root, '.rd-p', (100 * nr / (P.m * P.n)).toFixed(nr / P.m / P.n < 0.1 ? 1 : 0) + '%'); say(root, '.rd-e', (100 * tail(k) / tail(0)).toFixed(1) + '%');
}

const FIVE = [[-2, -1], [-1, -1], [0, 0], [1, 1], [2, 1]];
function drawPCA(root, step, u) {
  const p = plane(560, 480, [-2.8, 2.8], [-2.4, 2.4]), one = (a, b) => step > 0 ? 1 : go(u, a, b), best = Math.atan((Math.sqrt(5) - 1) / 2), ls = step < 1 ? 0 : go(u, 0.12, 0.26), t = step < 1 ? 0 : go(u, 0.33, 0.42), pts = one(0.16, 0.2), ln = one(0.42, 0.46), rs = one(0.54, 0.59);
  const a = step < 1 ? lerp(best - 118 * RAD, best, go(u, 0.63, 0.76)) : lerp(best, Math.atan(0.6), ls), d = [Math.cos(a), Math.sin(a)], sl = d[1] / d[0], c = ls > 0.5 ? C.y : C.g; let o = grid(p), per = 0, ver = 0;
  o += line(p, ...scl(d, -5), ...scl(d, 5), c, 4, `opacity="${n2(ln)}"`); FIVE.forEach(q => { const f = scl(d, dotp(q, d)), v = [q[0], sl * q[0]], e = [lerp(f[0], v[0], t), lerp(f[1], v[1], t)]; per += dotp(add(q, f, -1), add(q, f, -1)); ver += (q[1] - v[1]) ** 2; o += line(p, ...q, ...e, C.o, 5, `opacity="${n2(rs)}"`); }); FIVE.forEach(q => { o += dot(p, ...q, C.b, 10, `opacity="${n2(pts)}" stroke="${C.bg}" stroke-width="3"`); });
  const vert = t > 0, min = !vert && Math.abs(a - best) < 1e-3; put(root, '.fig', svg(560, 480, o)); put(root, '.rd-s', `<b style="color:${vert ? C.y : min ? C.g : C.ink}">${(vert ? ver : per).toFixed(2)}</b>`); put(root, '.rd-l', `<b style="color:${c}">${fx(sl, 3)}</b>`); say(root, '.rd-w', vert ? 'sum of the squared vertical distances' : 'sum of the squared perpendicular distances');
}

function drawShortest(root, step, u) {
  if (step < 1) {   // Sigma (4 x 3, rank 2) and Sigma^+ (3 x 4)
    const s = 52, on = i => go(u, 0.4 + 0.06 * i, 0.45 + 0.06 * i), cell = (x, y, f, t, c, z = 20) => `<rect x="${n2(x + 2)}" y="${n2(y + 2)}" width="${s - 4}" height="${s - 4}" rx="6" fill="${f}"/>` + text(x + s / 2, y + s / 2 + 7, t, c, z, 'middle', 'font-weight="600"'), col2 = [C.g, C.o]; let o = '';
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const d = i === j && i < 2; o += cell(44 + j * s, 146 + i * s, d ? col2[i] : '#1b2131', d ? 'σ' + '₁₂'[i] : '0', d ? '#0f121a' : C.ink3); }
    o += mth(44 + 1.5 * s, 128, 'Σ', C.ink, 32) + `<g opacity="${n2(go(u, 0.28, 0.34))}">`; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const d = i === j && i < 2; o += cell(292 + j * s, 172 + i * s, '#1b2131', '0', C.ink3) + (d ? `<g opacity="${n2(on(i))}">` + cell(292 + j * s, 172 + i * s, col2[i], '1/σ' + '₁₂'[i], '#0f121a', 18) + '</g>' : ''); }
    o += arrow(PX, 216, 250, 276, 250, C.ink2, 4) + mth(292 + 2 * s, 128, 'Σ^{+}', C.ink, 32) + '</g>'; put(root, '.fig', svg(540, 505, o)); put(root, '.rd-l', ''); return;
  }
  // the plane x1 + x2 + x3 = 3 and its point nearest to 0
  const S = space(96, 360, 112, lerp(-70, -82, u) * RAD, 18 * RAD), L = (a, b, c, w, ex = '') => line(PX, ...S(a), ...S(b), c, w, ex), O = [0, 0, 0], q = [1, 1, 1]; let o = '';
  [[3.3, 0, 0], [0, 3.3, 0], [0, 0, 3.25]].forEach((e, i) => { const z = S(scl(e, 1.05)); o += L(O, e, '#5d6680', 2) + mth(z[0] + (i > 1 ? 24 : 6), z[1] + (i > 1 ? 24 : 8), `/x/_{${i + 1}}`, C.ink3, 22); });
  const pl = go(u, 0.33, 0.39), gr = go(u, 0.6, 0.64), lb = go(u, 0.7, 0.75), rt = go(u, 0.86, 0.91);
  o += area(PX, [[3, 0, 0], [0, 3, 0], [0, 0, 3]].map(S), '#2c3768', `opacity="${n2(pl)}" fill-opacity="0.5" stroke="${C.acc}" stroke-opacity="0.7" stroke-width="2"`);
  const e1 = unit([1, -1, 0]), e2 = unit([1, 1, -2]), s = 1 - go(u, 0.5, 0.62), r = 0.95 * s, f = 210 * RAD + 330 * RAD * seg(u, 0.36, 0.62), x = add(add(q, e1, r * Math.cos(f)), e2, r * Math.sin(f)), done = s < 1e-6, z = S(x), n = scl(unit(q), -0.2), w = scl(e2, -0.2), k = S(q);
  o += arrow(PX, ...S(O), ...z, C.o, 4.5, pl * (1 - gr)) + arrow(PX, ...S(O), ...k, C.g, 5.5, gr) + path(PX, [S(add(q, w)), S(add(add(q, w), n)), S(add(q, n))], C.ink, 2.2, `opacity="${n2(rt)}"`) + mth(k[0] + 16, k[1] - 14, '(1, 1, 1)', C.g, 25, 'start', `opacity="${n2(lb)}"`);
  put(root, '.fig', svg(540, 505, o)); put(root, '.rd-l', `<b style="color:${done ? C.g : C.o}">${len(x).toFixed(2)}</b>`);
}

const K = [[2, 1.9], [1, 1]], KV = (() => { const a = Math.atan2(2 * (K[0][0] * K[0][1] + K[1][0] * K[1][1]), K[0][0] ** 2 + K[1][0] ** 2 - K[0][1] ** 2 - K[1][1] ** 2) / 2, v1 = [Math.cos(a), Math.sin(a)], v2 = [-v1[1], v1[0]], w1 = mul(K, v1), w2 = mul(K, v2); return { v1, v2, s1: len(w1), s2: len(w2), u1: unit(w1), u2: unit(w2) }; })();
function drawCond(root, step, u) {
  // left the vectors x, right b = Kx. In step 1 b has an error of 1 per cent in every direction in turn
  const p = plane(340, 400, [-1.7, 1.7], [-2, 2]), q = plane(420, 400, [-3.5, 3.5], [-3.333, 3.333]), { v1, v2, s1, s2, u1, u2 } = KV; let l = grid(p), r = grid(q);
  if (step < 1) { say(root, '.rd-x', ''); const T = mix(I2, K, go(u, 0.37, 0.54)); l += path(p, oval(I2), C.acc, 3.5) + arrow(p, 0, 0, ...v1, C.g, 5) + arrow(p, 0, 0, ...v2, C.o, 5) + tip(p, v1, '*v*_{1}', C.g, 22) + tip(p, v2, '*v*_{2}', C.o, 22); r += path(q, oval(I2), C.ink3, 2, DASH) + path(q, oval(T), C.acc, 3.5) + arrow(q, 0, 0, ...scl(u1, s1), C.g, 5, go(u, 0.56, 0.6)) + mth(q.X(u1[0] * s1) - 6, q.Y(u1[1] * s1) - 18, '/σ/_{1}*u*_{1}', C.g, 25, 'middle', `opacity="${n2(go(u, 0.56, 0.6))}"`); }
  else {
    const h = step > 1 ? 1 : go(u, 0.3, 0.36), e = 0.01 * s1 * h, f = step > 1 ? Math.PI / 2 : 5 * Math.PI / 2 * lerp(seg(u, 0.38, 0.76), go(u, 0.38, 0.76), 0.6), db = add(scl(u1, e * Math.cos(f)), u2, e * Math.sin(f)), dx = add(scl(v1, e * Math.cos(f) / s1), v2, e * Math.sin(f) / s2), b = scl(u1, s1), x = add(v1, dx), B = add(b, db), ring = []; for (let k = 0; k <= 96; k++) { const t = k / 96 * TAU; ring.push(add(add(v1, v1, e * Math.cos(t) / s1), v2, e * Math.sin(t) / s2)); }
    r += arrow(q, 0, 0, ...b, '#ffffff', 5) + `<circle cx="${n2(q.X(b[0]))}" cy="${n2(q.Y(b[1]))}" r="${n2(q.X(e) - q.X(0))}" fill="none" stroke="${C.r}" stroke-width="1.4" opacity="${n2(h)}"/>` + dot(q, ...B, C.r, 3.5, `opacity="${n2(h)}"`) + mth(q.X(b[0]) - 8, q.Y(b[1]) - 18, '*b*', '#ffffff', 26);
    l += path(p, ring, C.r, 2.5, `opacity="${n2(h)}"`) + arrow(p, 0, 0, ...v1, '#ffffff', 5) + arrow(p, 0, 0, ...x, C.r, 4.5, h) + mth(p.X(v1[0]) + 20, p.Y(v1[1]) - 10, '*x*', '#ffffff', 26) + (len(dx) > 0.6 ? tip(p, x, '*x* + /δ/*x*', C.r, x[1] > x[0] ? 24 : 40, 23) : ''); say(root, '.rd-x', (100 * len(dx)).toFixed(0) + '%');
  }
  figs(root, svg(340, 400, l), svg(420, 400, r));
}

function drawQuestion(root, step, u) {
  const p = plane(480, 440, [-2.7, 2.7], [-2.475, 2.475]), s = step < 1 ? 0 : go(u, 0.4, 0.5), t = step < 1 ? 0 : go(u, 0.53, 0.65), N = matmul(rot(90 * RAD * t), [[1, 0], [0, 1 + s]]), a = mul(N, [0, 1]), b = mul(N, [1, 0]); let o = grid(p) + (s > 0 ? path(p, oval(I2), C.ink3, 2, DASH) : '') + area(p, oval(N), C.acc, 'opacity="0.13"') + path(p, oval(N), C.acc, 4) + arrow(p, 0, 0, ...a, C.g, 6) + arrow(p, 0, 0, ...b, C.o, 6);
  if (t > 0.99) o += mth(p.X(-1.5), p.Y(0) + 34, '2', C.g, 28) + mth(p.X(0) + 20, p.Y(0.5) + 8, '1', C.o, 28); put(root, '.fig', svg(480, 440, o));
}

const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(11, 'The singular value<br>decomposition', 'Every matrix is rotate, stretch, rotate'),
    steps: [{ anim: true, say: 'Welcome to this class on the singular value decomposition. Many matrices cannot be diagonalised, and rectangular ones have no eigenvalues at all. But this works for every real matrix: rotate, stretch, and rotate again.' }],
  },
  {
    id: 'ellipse', chapter: 'From a circle to an ellipse', draw: drawPair,
    html: head(1, 'From a circle to an ellipse') + `<div class="cols"><div class="col"><div class="fig"></div>${cap('the unit circle')}</div><div class="col"><div class="fig"></div>${cap(`its image under ${m('A')}`)}</div><div class="col grow">
        ${M(R`A = ${pm('3&0', '4&5')}`)}
        <div data-s="1" class="readout"><div class="wide"><span>angle between the two images</span><span class="rd-a" style="font-size:32px"></span></div></div>
        <div data-s="2"><div data-at="2:0.26" class="card thm">${M(R`A${bf('v')}_1 = \textcolor{${C.g}}{\sigma_1}${bf('u')}_1`)}${M(R`A${bf('v')}_2 = \textcolor{${C.o}}{\sigma_2}${bf('u')}_2`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Take this matrix, and apply it to the unit circle. The image is an ellipse. Its long half axis is about six point seven one, and its short one is about two point two four. Every real two by two matrix does this, although the ellipse may be flat.' },
      { anim: true, say: 'Now take two perpendicular unit vectors, and turn them together. Their images, on the right, are usually not perpendicular. But in one position they are, and there they lie exactly on the axes of the ellipse.' },
      { anim: true, say: 'Call these two inputs v one and v two. Their images are sigma one times u one, and sigma two times u two, where the u vectors are again perpendicular unit vectors. The two stretching factors are the singular values.' },
    ],
  },
  {
    id: 'ata', chapter: 'Singular values',
    html: head(1, 'Singular values') + `<div class="stack tight">
        <div><p class="center soft">How do we find ${m(R`${bf('v')}_1, ${bf('v')}_2`)} and ${m(R`\sigma_1, \sigma_2`)}?</p><p class="center" data-at="0:0.21" style="margin-top:12px">${m(R`A${T}A`)} <span data-at="0:0.37">is symmetric.</span></p>
        <div data-at="0:0.46">${M(R`${bf('x')}${T}(A${T}A)${bf('x')} = (A${bf('x')})\cdot(A${bf('x')}) = \lVert A${bf('x')}\rVert^2 \ge 0`)}</div><p class="center" data-at="0:0.81">So its eigenvalues are never negative.</p></div>
        <div data-s="1">${card('Definition · singular values', M(R`\sigma_i = \sqrt{\lambda_i}, \qquad \lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n \ge 0 \;\text{ the eigenvalues of } A${T}A`), 'thm')}</div>
        <div data-s="2"><div class="two"><div data-at="2:0.36">${card('Lengths', M(R`\lVert A${bf('v')}_i\rVert^2 = ${bf('v')}_i${T}A${T}A${bf('v')}_i = \lambda_i = \sigma_i^2`, 23), 'ok')}</div><div data-at="2:0.62">${card('Right angles', M(R`(A${bf('v')}_i)\cdot(A${bf('v')}_j) = \lambda_j\,${bf('v')}_i\cdot${bf('v')}_j = 0`, 23), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'How do we find these vectors? Look at A transpose A. It is symmetric, and x transpose, A transpose A, x is the squared length of A x. So its eigenvalues are never negative.' },
      { say: 'The singular values of A are the square roots of these eigenvalues, with the largest first.' },
      { anim: true, say: 'The spectral theorem gives us orthonormal eigenvectors v of A transpose A. The length of each A v is exactly its singular value. And the images of two of them are perpendicular, because their dot product is lambda times zero.' },
    ],
  },
  {
    id: 'theorem', chapter: 'The decomposition', draw: drawShapes,
    html: head(2, 'The decomposition') + `<div class="stack tight" style="gap:26px">
        <div data-at="0:0.29">${card('Theorem · every real matrix A', `<div style="display:flex;justify-content:center;gap:30px"><div data-at="0:0.31">${M('AV = U\\Sigma', 30)}</div><div data-at="0:0.48">${M(R`\Longrightarrow\quad A = U\Sigma V${T}, \qquad U, V \text{ orthogonal}`, 30)}</div></div><p class="center soft small" data-at="1:0.75">${m(R`${bf('u')}_i = A${bf('v')}_i/\sigma_i`)} where ${m(R`\sigma_i \neq 0`)}, completed to an orthonormal basis</p>`, 'thm')}</div>
        <div style="display:flex;justify-content:center"><div class="fig"></div></div></div>`,
    steps: [
      { anim: true, say: 'Put the v vectors into the columns of V, and the u vectors into the columns of U. Then A V equals U Sigma. Multiply by V transpose, and A equals U Sigma V transpose. This is the singular value decomposition, and every real matrix has one.' },
      { anim: true, say: 'Look at the shapes, here for a tall matrix. U and V are square and orthogonal. Sigma has the same shape as A, with the singular values on its diagonal, and zeros everywhere else. If there are not enough u vectors, complete them to an orthonormal basis.' },
    ],
  },
  {
    id: 'factors', chapter: 'Rotate, stretch, rotate', draw: drawThree,
    html: head(2, 'Rotate, stretch, rotate') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${M(R`A = U\,\Sigma\,V${T}`, 34)}
        <div class="facts"><div class="">${m(R`V${T}`)} &nbsp;turns ${m(R`${bf('v')}_1, ${bf('v')}_2`)} onto the axes</div><div class="">${m(R`\Sigma`)} &nbsp;stretches by <b style="color:${C.g}">6.71</b> and by <b style="color:${C.o}">2.24</b></div><div class="">${m('U')} &nbsp;turns the axes to ${m(R`${bf('u')}_1, ${bf('u')}_2`)}</div></div>
        <p class="center soft small">In general, a rotation here may also contain a reflection.</p></div></div>`,
    steps: [
      { anim: true, say: 'Read the product from right to left. First, V transpose turns v one and v two onto the axes. Then Sigma stretches along the axes. Finally, U turns the axes into place. In the spectral theorem, the last rotation undoes the first. Here the two are different, and that is why it works for every matrix.' },
    ],
  },
  {
    id: 'example', chapter: 'A worked example',
    html: head(2, 'A worked example') + `<div class="stack tight" style="gap:16px">
        <div style="display:flex;justify-content:center;align-items:center;gap:26px">${M(R`A${T}A = ${pm('25&20', '20&25')}, \quad \lambda = 45,\ 5`)}<div data-at="0:0.38">${M(R`\Longrightarrow\quad \sigma_1 = \textcolor{${C.g}}{3\sqrt5}, \quad \sigma_2 = \textcolor{${C.o}}{\sqrt5}`)}</div></div>
        <div data-at="0:0.58">${M(R`${bf('v')}_1 = \tfrac{1}{\sqrt2}(1, 1), \quad ${bf('u')}_1 = \tfrac{1}{\sigma_1}A${bf('v')}_1 = \tfrac{1}{\sqrt{10}}(1, 3) \qquad\quad ${bf('v')}_2 = \tfrac{1}{\sqrt2}(-1, 1), \quad ${bf('u')}_2 = \tfrac{1}{\sigma_2}A${bf('v')}_2 = \tfrac{1}{\sqrt{10}}(-3, 1)`, 23)}</div>
        <div data-s="1">${card('Check', `<div class="two"><div data-at="1:0.19">${M(R`\sigma_1\sigma_2 = 15 = |\det A|`)}</div><div data-at="1:0.6">${M(R`\sigma_1^2 + \sigma_2^2 = 50 = 3^2 + 0^2 + 4^2 + 5^2`)}</div></div>`, 'ok')}</div>
        <div data-s="2">${card('Warning · do not choose U and V independently', `<p class="center">${m(R`-${bf('u')}_2`)} is also a unit eigenvector of ${m(R`AA${T}`)}, but it gives ${m(R`${pm('0&3', '5&4')}`)} instead of ${m('A')}.</p>`, 'warn')}</div></div>`,
    steps: [
      { anim: true, say: 'Let us work it out for our matrix. A transpose A has the eigenvalues forty-five and five. So the singular values are three root five, and root five. The unit eigenvectors are v one and v two. Apply A to each one, divide by its sigma, and you have u one and u two.' },
      { anim: true, say: 'Two quick checks. The product of the singular values is fifteen, the absolute value of the determinant. And the sum of their squares is fifty, the sum of the squares of all the entries.' },
      { say: 'But be careful. Do not compute the u vectors separately, as eigenvectors of A A transpose. Their signs may not match, and then the product is a different matrix. Always get u from A v.' },
    ],
  },
  {
    id: 'subspaces', chapter: 'Four subspaces at once', draw: drawFour,
    html: head(2, 'Four subspaces at once') + `<div class="stack tight" style="gap:14px"><div class="fig"></div>
        <div data-at="0:0.25">${card('', M(R`r = \operatorname{rank}A = \text{number of non-zero singular values}`), 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'The decomposition also shows us the four subspaces. The rank r is the number of singular values that are not zero. The first r of the v vectors span the row space. A carries them to multiples of the first u vectors, and those span the column space.' },
      { anim: true, say: 'All the other v vectors are sent to zero. They span the null space. And the other u vectors are never reached. They span the null space of A transpose. So we get an orthonormal basis for all four.' },
    ],
  },
  {
    id: 'norms', chapter: 'How large is a matrix?', draw: drawNorm,
    html: head(3, 'How large is a matrix?') + `<div class="stack tight" style="gap:18px"><div style="display:flex;gap:40px;justify-content:center"><div><div class="fig"></div>${cap(`${m(R`A${bf('x')}`)} for ${m(bf('x'))} on the unit circle`)}</div><div><div class="fig"></div>${cap(`the length ${m(R`\lVert A${bf('x')}\rVert`)}`)}</div></div>
        <div class="two"><div data-at="0:0.17">${card('Operator norm', M(R`\lVert A\rVert = \max_{\lVert${bf('x')}\rVert = 1}\lVert A${bf('x')}\rVert = \textcolor{${C.g}}{\sigma_1}`), 'thm', 'style="height:100%"')}</div><div data-u="1" data-gone><div data-at="0:0.87" style="height:100%">${card('Smallest stretching', M(R`\min_{\lVert${bf('x')}\rVert = 1}\lVert A${bf('x')}\rVert = \textcolor{${C.o}}{\sigma_2}`), 'thm', 'style="height:100%"')}</div></div><div data-s="1" data-u="2" data-gone>${card('Square matrix · its eigenvalues lie between', M(R`\textcolor{${C.o}}{\sigma_n} \le |\textcolor{${C.y}}{\lambda}| \le \textcolor{${C.g}}{\sigma_1}`), '', 'style="height:100%"')}</div><div data-s="2" data-gone>${card('Frobenius norm', M(R`\lVert A\rVert_F = \sqrt{\textstyle\sum a_{ij}^2} = \sqrt{\sigma_1^2 + \dots + \sigma_r^2}`), 'thm', 'style="height:100%"')}</div></div></div>`,
    steps: [
      { anim: true, say: 'How large is a matrix? One answer is the largest factor by which it stretches a vector. Let x go round the unit circle, and plot the length of A x. The highest point is sigma one. This is the operator norm. And the lowest point is sigma two.' },
      { anim: true, say: 'The eigenvalues of this matrix are three and five. They are on the same curve, between the two singular values. Eigenvalues tell you what happens when a matrix is applied again and again. Singular values describe a single step.' },
      { say: 'The Frobenius norm uses all the entries: add their squares, and take the root. It is also the root of the sum of the squared singular values.' },
    ],
  },
  {
    id: 'rankone', chapter: 'A sum of rank-one matrices', draw: drawRankOne,
    html: head(3, 'A sum of rank-one matrices') + `<div class="cols"><div class="col" style="width:480px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        ${M(R`A = \sigma_1${bf('u')}_1${bf('v')}_1${T} + \sigma_2${bf('u')}_2${bf('v')}_2${T} + \dots + \sigma_r${bf('u')}_r${bf('v')}_r${T}`)}
        <div data-at="0:0.79">${M(R`${pm('3&0', '4&5')} = \underbrace{${pm('1.5&1.5', '4.5&4.5')}}_{\textcolor{${C.g}}{\sigma_1 = 3\sqrt5}} + \underbrace{${pm('1.5&-1.5', '-0.5&0.5')}}_{\textcolor{${C.o}}{\sigma_2 = \sqrt5}}`)}</div>
        <div data-s="2">${card('Eckart–Young theorem', `<p class="center">${m('A_k')}: the first ${m('k')} terms, ${m('k < r')}. If ${m(R`\operatorname{rank}B \le k`)}, then</p>` + M(R`\lVert A - B\rVert \;\ge\; \lVert A - A_k\rVert = \sigma_{k+1}`), 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Multiply out U Sigma V transpose, and A becomes a sum. Each term is a matrix of rank one, and the terms come in order of importance. For our matrix, there are two of them.' },
      { anim: true, say: 'Now drop the second term. The ellipse falls onto its long axis, and what is left has rank one. The error is exactly the singular value that we dropped: root five.' },
      { say: 'And no matrix of rank one comes closer. This is the Eckart Young theorem. Keep the first k terms, and you have the best approximation of rank k. The error is the next singular value.' },
    ],
  },
  {
    id: 'picture', chapter: 'Compressing a picture', draw: drawPicture,
    html: head(3, 'Compressing a picture') + `<div class="stack tight" style="gap:14px"><div style="display:flex;gap:28px"><div class="fig"><canvas width="160" height="120" style="width:400px;height:300px;border-radius:12px;image-rendering:pixelated"></canvas>${cap(`${m(R`A`)}: 120 × 160 = 19 200 numbers`)}</div><div class="fig" data-s="1"><canvas width="160" height="120" style="width:400px;height:300px;border-radius:12px;image-rendering:pixelated"></canvas>${cap(`${m('A_k')}: the first ${m('k')} terms`)}</div>
        <div data-s="1" class="readout" style="flex:1;grid-template-columns:1fr;gap:10px;align-content:start"><div><span>terms ${m('k')}</span><b class="rd-k"></b></div><div><span>stored: ${m('k(120 + 160 + 1)')}</span><b class="rd-n"></b> &nbsp;<span class="rd-p" style="display:inline;color:${C.g};font-size:23px"></span></div><div><span>error, compared with ${m(R`\lVert A\rVert_F`)}</span><b class="rd-e"></b></div></div></div>
        <div class="bars1"></div></div>`,
    steps: [
      { say: 'Here is what that is good for. A grey picture is a matrix, with one number for each pixel. This one has nineteen thousand two hundred numbers. Its singular values fall quickly.' },
      { anim: true, say: 'Now build the sum, term by term. One term gives only light and dark bands. With two, three, four and five terms, the large shapes begin to appear.' },
      { anim: true, say: 'With twenty terms, you can see the lighthouse, the boat and the sun. We store twenty-nine per cent of the numbers, and the error is about four per cent.' },
    ],
  },
  {
    id: 'pca', chapter: 'The best line through data', draw: drawPCA,
    html: head(3, 'The best line through data') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.3">${M(R`X${T}X = ${pm('10&6', '6&4')}, \quad \sigma_1^2 \approx 13.71, \quad \sigma_2^2 \approx 0.29`, 21)}</div><p class="center soft small" data-at="0:0.17">five points with mean ${m('(0, 0)')}, the rows of ${m('X')}</p>
        <div class="readout" data-at="0:0.54"><div class="wide"><span class="rd-w"></span><span class="rd-s" style="font-size:32px"></span></div><div class="wide"><span>slope of the line</span><span class="rd-l" style="font-size:32px"></span></div></div>
        <div data-s="1" class="two" style="gap:14px"><div data-at="1:0.47">${card('Principal component', `<p>slope <b style="color:${C.g}">0.618</b></p>`, 'ok')}</div><div data-at="1:0.22">${card('Regression', `<p>slope <b style="color:${C.y}">0.600</b></p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'The same idea finds the main direction of data. Here are five points, with their average at zero. Put them into the rows of a matrix X. Which line through zero has the smallest sum of squared perpendicular distances? Turn it, and watch the sum. The best direction is the first right singular vector. Its slope is about zero point six one eight.' },
      { anim: true, say: 'The least squares line, for y in terms of x, has the slope zero point six. It measures vertical distances. The singular vector treats both coordinates alike. This is principal component analysis, and here one direction carries ninety-eight per cent of the variation.' },
    ],
  },
  {
    id: 'pseudoinverse', chapter: 'The pseudoinverse', draw: drawShortest,
    html: head(4, 'The pseudoinverse') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${M(R`A = U\Sigma V${T} \;\longrightarrow\; A^+ = V\Sigma^+U${T}`)}
        <p class="center soft" data-at="0:0.38">In ${m(R`\Sigma^+`)}, every ${m(R`\sigma_i \neq 0`)} becomes ${m(R`1/\sigma_i`)}.</p>
        <div data-at="0:0.68">${card('Theorem', `<p>${m(R`A^+${bf('b')}`)} is the shortest least-squares solution of ${m(R`A${bf('x')} = ${bf('b')}`)}.</p>`, 'thm')}</div>
        <div data-s="1">${M(R`x_1 + x_2 + x_3 = 3: \quad A^+ = \tfrac13${pm('1', '1', '1')}`)}</div><div data-s="1"><div class="readout" data-at="1:0.36"><div class="wide"><span>length of the solution</span><span class="rd-l" style="font-size:32px"></span></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'What if a matrix has no inverse? Then we undo what can be undone. Swap U and V, and replace every non-zero sigma by one over sigma. This is the pseudoinverse, A plus. Multiply it by b, and you get a least squares solution. If there are many, it gives you the shortest.' },
      { anim: true, say: 'Here is an example: one equation, which says that three unknowns add up to three. The solutions fill a whole plane. The pseudoinverse picks the one nearest to zero. All three of its coordinates are one, and its arrow is perpendicular to the plane.' },
    ],
  },
  {
    id: 'condition', chapter: 'The condition number', draw: drawCond,
    html: head(4, 'The condition number') + `<div class="cols" style="gap:30px"><div class="col"><div class="fig"></div>${cap(m(bf('x')))}</div><div class="col"><div class="fig"></div>${cap(m(R`${bf('b')} = A${bf('x')}`))}</div><div class="col grow" style="gap:12px">
        ${M(R`A = ${pm('2&1.9', '1&1')}`)}
        <div data-at="0:0.66">${M(R`\kappa(A) = \frac{\sigma_1}{\sigma_n} = \frac{3.10}{0.0323} \approx 96`, 24)}</div>
        <div data-s="1">${card('', M(R`\frac{\lVert\delta${bf('x')}\rVert}{\lVert${bf('x')}\rVert} \le \kappa(A)\,\frac{\lVert\delta${bf('b')}\rVert}{\lVert${bf('b')}\rVert}`, 24) + `<p class="center soft small">${m('A')} invertible, ${m(R`${bf('b')} \neq ${bf('0')}`)}</p>`, 'warn')}</div>
        <div data-s="1"><div class="readout" data-at="1:0.3"><div><span>error in ${m(bf('b'))}</span><b>1%</b></div><div><span>error in ${m(bf('x'))}</span><b class="rd-x" style="color:${C.r}"></b></div></div></div>
        <div data-s="2">${M(R`\kappa(A${T}A) = \kappa(A)^2 \approx 9200`, 24)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Singular values also warn us of danger. This matrix has an inverse, but only just. It squashes the circle so much that the image looks like a line. For an invertible matrix, the largest singular value divided by the smallest is the condition number: here, about ninety-six.' },
      { anim: true, say: 'It tells you how much a relative error can grow. Let b have an error of one per cent, in any direction. You can hardly see it. But in the worst direction, the solution x moves by ninety-six per cent.' },
      { say: 'For A transpose A, the condition number is squared, here to about nine thousand two hundred. That is why the normal equations can lose so many digits.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:480px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>What are the singular values of ${m(R`A = ${pm('0&-2', '1&0')}`)}?</p>`)}
        <div data-s="1"><div style="display:flex;justify-content:center;align-items:center;gap:18px">${M(R`A${T}A = ${pm('1&0', '0&4')}`)}<div data-at="1:0.25">${M(R`\Longrightarrow\; \sigma_1 = \textcolor{${C.g}}{2}, \quad \sigma_2 = \textcolor{${C.o}}{1}`)}</div></div></div>
        <div data-at="1:0.67">${M(R`\text{eigenvalues of } A: \quad \lambda^2 + 2 = 0, \quad \lambda = \pm i\sqrt2`)}</div></div></div>`,
    steps: [
      { say: 'Here is one for you. What are the singular values of this matrix? Pause the video to try it.' },
      { anim: true, say: 'A transpose A is diagonal, and its entries are one and four. So the singular values are two and one. The matrix stretches one axis by two, and then turns everything by ninety degrees. Its eigenvalues are not real. But singular values always are, and they are never negative.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`A = U\Sigma V${T}, \qquad A${bf('v')}_i = \sigma_i${bf('u')}_i, \qquad \sigma_i = \sqrt{\lambda_i(A${T}A)}`)}<p>Every real matrix is a rotation, a stretch and another rotation (perhaps with reflections).</p></div>
        <div data-s="1" class="card">${M(R`A_k = \sigma_1${bf('u')}_1${bf('v')}_1${T} + \dots + \sigma_k${bf('u')}_k${bf('v')}_k${T}, \qquad \lVert A - A_k\rVert = \sigma_{k+1}`)}<p>The best approximation of rank ${m('k')}, for ${m('k < r')}.</p></div>
        <div data-s="2" class="card">${M(R`\lVert A\rVert = \sigma_1, \qquad \kappa(A) = \sigma_1/\sigma_n, \qquad A^+ = V\Sigma^+U${T}`)}<p>Size, sensitivity to errors, and the shortest least-squares solution.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. Every real matrix equals U Sigma V transpose: a rotation, a stretch, and another rotation. The singular values are the square roots of the eigenvalues of A transpose A.' },
      { say: 'Keep only the k largest, and you have the best approximation of rank k.' },
      { say: 'They also give the rank, the size of a matrix, its sensitivity to errors, and the pseudoinverse. In the next class, the last of this course, we return to square matrices that cannot be diagonalised, and find their simplest form: the Jordan form. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/svd'] = { scenes: SCENES, ...{"duration":497.2,"steps":[{"scene":0,"step":0,"start":0.0,"end":14.1},{"scene":1,"step":0,"start":14.1,"end":29.7667},{"scene":1,"step":1,"start":29.7667,"end":41.9333},{"scene":1,"step":2,"start":41.9333,"end":56.0667},{"scene":2,"step":0,"start":56.0667,"end":69.2667},{"scene":2,"step":1,"start":69.2667,"end":74.4333},{"scene":2,"step":2,"start":74.4333,"end":88.4333},{"scene":3,"step":0,"start":88.4333,"end":105.1},{"scene":3,"step":1,"start":105.1,"end":121.5667},{"scene":4,"step":0,"start":121.5667,"end":142.2333},{"scene":5,"step":0,"start":142.2333,"end":161.2667},{"scene":5,"step":1,"start":161.2667,"end":172.2},{"scene":5,"step":2,"start":172.2,"end":185.6},{"scene":6,"step":0,"start":185.6,"end":201.3},{"scene":6,"step":1,"start":201.3,"end":215.5333},{"scene":7,"step":0,"start":215.5333,"end":232.8333},{"scene":7,"step":1,"start":232.8333,"end":247.5},{"scene":7,"step":2,"start":247.5,"end":256.1667},{"scene":8,"step":0,"start":256.1667,"end":267.7333},{"scene":8,"step":1,"start":267.7333,"end":278.5667},{"scene":8,"step":2,"start":278.5667,"end":291.1333},{"scene":9,"step":0,"start":291.1333,"end":303.2333},{"scene":9,"step":1,"start":303.2333,"end":314.2},{"scene":9,"step":2,"start":314.2,"end":323.3},{"scene":10,"step":0,"start":323.3,"end":346.0},{"scene":10,"step":1,"start":346.0,"end":362.8},{"scene":11,"step":0,"start":362.8,"end":381.6},{"scene":11,"step":1,"start":381.6,"end":397.3333},{"scene":12,"step":0,"start":397.3333,"end":414.7},{"scene":12,"step":1,"start":414.7,"end":427.4667},{"scene":12,"step":2,"start":427.4667,"end":437.1333},{"scene":13,"step":0,"start":437.1333,"end":444.1},{"scene":13,"step":1,"start":444.1,"end":462.8333},{"scene":14,"step":0,"start":462.8333,"end":475.3333},{"scene":14,"step":1,"start":475.3333,"end":479.7333},{"scene":14,"step":2,"start":479.7333,"end":497.2}],"cues":[[0.3,3.94,"Welcome to this class on the singular value decomposition."],[3.94,9.37,"Many matrices cannot be diagonalised, and rectangular ones have no eigenvalues at all."],[9.37,14.1,"But this works for every real matrix: rotate, stretch, and rotate again."],[14.4,17.66,"Take this matrix, and apply it to the unit circle."],[17.66,19.64,"The image is an ellipse."],[19.64,25.63,"Its long half axis is about six point seven one, and its short one is about two point two four."],[25.63,29.77,"Every real two by two matrix does this, although the ellipse may be flat."],[30.07,34.12,"Now take two perpendicular unit vectors, and turn them together."],[34.12,37.8,"Their images, on the right, are usually not perpendicular."],[37.8,41.93,"But in one position they are, and there they lie exactly on the axes of the ellipse."],[42.23,45.3,"Call these two inputs v one and v two."],[45.3,52.87,"Their images are sigma one times u one, and sigma two times u two, where the u vectors are again perpendicular unit vectors."],[52.87,56.07,"The two stretching factors are the singular values."],[56.37,58.74,"How do we find these vectors?"],[58.74,60.96,"Look at A transpose A."],[60.96,66.78,"It is symmetric, and x transpose, A transpose A, x is the squared length of A x."],[66.78,69.27,"So its eigenvalues are never negative."],[69.57,74.43,"The singular values of A are the square roots of these eigenvalues, with the largest first."],[74.73,79.5,"The spectral theorem gives us orthonormal eigenvectors v of A transpose A."],[79.5,83.14,"The length of each A v is exactly its singular value."],[83.14,88.43,"And the images of two of them are perpendicular, because their dot product is lambda times zero."],[88.73,93.68,"Put the v vectors into the columns of V, and the u vectors into the columns of U."],[93.68,96.12,"Then A V equals U Sigma."],[96.12,100.93,"Multiply by V transpose, and A equals U Sigma V transpose."],[100.93,105.1,"This is the singular value decomposition, and every real matrix has one."],[105.4,108.48,"Look at the shapes, here for a tall matrix."],[108.48,111.18,"U and V are square and orthogonal."],[111.18,117.1,"Sigma has the same shape as A, with the singular values on its diagonal, and zeros everywhere else."],[117.1,121.57,"If there are not enough u vectors, complete them to an orthonormal basis."],[121.87,124.34,"Read the product from right to left."],[124.34,128.82,"First, V transpose turns v one and v two onto the axes."],[128.82,131.45,"Then Sigma stretches along the axes."],[131.45,134.56,"Finally, U turns the axes into place."],[134.56,138.4,"In the spectral theorem, the last rotation undoes the first."],[138.4,142.23,"Here the two are different, and that is why it works for every matrix."],[142.53,145.2,"Let us work it out for our matrix."],[145.2,149.27,"A transpose A has the eigenvalues forty-five and five."],[149.27,153.33,"So the singular values are three root five, and root five."],[153.33,156.77,"The unit eigenvectors are v one and v two."],[156.77,161.27,"Apply A to each one, divide by its sigma, and you have u one and u two."],[161.57,163.22,"Two quick checks."],[163.22,168.03,"The product of the singular values is fifteen, the absolute value of the determinant."],[168.03,172.2,"And the sum of their squares is fifty, the sum of the squares of all the entries."],[172.5,174.02,"But be careful."],[174.02,179.01,"Do not compute the u vectors separately, as eigenvectors of A A transpose."],[179.01,183.22,"Their signs may not match, and then the product is a different matrix."],[183.22,185.6,"Always get u from A v."],[185.9,189.53,"The decomposition also shows us the four subspaces."],[189.53,193.37,"The rank r is the number of singular values that are not zero."],[193.37,196.8,"The first r of the v vectors span the row space."],[196.8,201.3,"A carries them to multiples of the first u vectors, and those span the column space."],[201.6,204.47,"All the other v vectors are sent to zero."],[204.47,206.62,"They span the null space."],[206.62,209.33,"And the other u vectors are never reached."],[209.33,212.36,"They span the null space of A transpose."],[212.36,215.53,"So we get an orthonormal basis for all four."],[215.83,218.08,"How large is a matrix?"],[218.08,221.91,"One answer is the largest factor by which it stretches a vector."],[221.91,226.07,"Let x go round the unit circle, and plot the length of A x."],[226.07,228.53,"The highest point is sigma one."],[228.53,230.65,"This is the operator norm."],[230.65,232.83,"And the lowest point is sigma two."],[233.13,236.61,"The eigenvalues of this matrix are three and five."],[236.61,240.37,"They are on the same curve, between the two singular values."],[240.37,244.8,"Eigenvalues tell you what happens when a matrix is applied again and again."],[244.8,247.5,"Singular values describe a single step."],[247.8,252.61,"The Frobenius norm uses all the entries: add their squares, and take the root."],[252.61,256.17,"It is also the root of the sum of the squared singular values."],[256.47,260.57,"Multiply out U Sigma V transpose, and A becomes a sum."],[260.57,265.28,"Each term is a matrix of rank one, and the terms come in order of importance."],[265.28,267.73,"For our matrix, there are two of them."],[268.03,270.23,"Now drop the second term."],[270.23,274.58,"The ellipse falls onto its long axis, and what is left has rank one."],[274.58,278.57,"The error is exactly the singular value that we dropped: root five."],[278.87,281.86,"And no matrix of rank one comes closer."],[281.86,284.15,"This is the Eckart–Young theorem."],[284.15,288.67,"Keep the first k terms, and you have the best approximation of rank k."],[288.67,291.13,"The error is the next singular value."],[291.43,293.73,"Here is what that is good for."],[293.73,297.61,"A grey picture is a matrix, with one number for each pixel."],[297.61,300.94,"This one has nineteen thousand two hundred numbers."],[300.94,303.23,"Its singular values fall quickly."],[303.53,306.34,"Now build the sum, term by term."],[306.34,309.46,"One term gives only light and dark bands."],[309.46,314.2,"With two, three, four and five terms, the large shapes begin to appear."],[314.5,318.79,"With twenty terms, you can see the lighthouse, the boat and the sun."],[318.79,323.3,"We store twenty-nine per cent of the numbers, and the error is about four per cent."],[323.6,326.83,"The same idea finds the main direction of data."],[326.83,329.94,"Here are five points, with their average at zero."],[329.94,332.7,"Put them into the rows of a matrix X."],[332.7,337.56,"Which line through zero has the smallest sum of squared perpendicular distances?"],[337.56,339.81,"Turn it, and watch the sum."],[339.81,343.2,"The best direction is the first right singular vector."],[343.2,346.0,"Its slope is about zero point six one eight."],[346.3,351.35,"The least squares line, for y in terms of x, has the slope zero point six."],[351.35,353.84,"It measures vertical distances."],[353.84,357.16,"The singular vector treats both coordinates alike."],[357.16,362.8,"This is principal component analysis, and here one direction carries ninety-eight per cent of the variation."],[363.1,365.68,"What if a matrix has no inverse?"],[365.68,368.05,"Then we undo what can be undone."],[368.05,372.61,"Swap U and V, and replace every non-zero sigma by one over sigma."],[372.61,375.34,"This is the pseudoinverse, A plus."],[375.34,379.07,"Multiply it by b, and you get a least squares solution."],[379.07,381.6,"If there are many, it gives you the shortest."],[381.9,386.71,"Here is an example: one equation, which says that three unknowns add up to three."],[386.71,389.22,"The solutions fill a whole plane."],[389.22,392.64,"The pseudoinverse picks the one nearest to zero."],[392.64,397.33,"All three of its coordinates are one, and its arrow is perpendicular to the plane."],[397.63,400.68,"Singular values also warn us of danger."],[400.68,403.85,"This matrix has an inverse, but only just."],[403.85,407.73,"It squashes the circle so much that the image looks like a line."],[407.73,414.7,"For an invertible matrix, the largest singular value divided by the smallest is the condition number: here, about ninety-six."],[415.0,418.01,"It tells you how much a relative error can grow."],[418.01,421.42,"Let b have an error of one per cent, in any direction."],[421.42,423.33,"You can hardly see it."],[423.33,427.47,"But in the worst direction, the solution x moves by ninety-six per cent."],[427.77,433.39,"For A transpose A, the condition number is squared, here to about nine thousand two hundred."],[433.39,437.13,"That is why the normal equations can lose so many digits."],[437.43,439.23,"Here is one for you."],[439.23,442.24,"What are the singular values of this matrix?"],[442.24,444.1,"Pause the video to try it."],[444.4,448.56,"A transpose A is diagonal, and its entries are one and four."],[448.56,451.47,"So the singular values are two and one."],[451.47,456.67,"The matrix stretches one axis by two, and then turns everything by ninety degrees."],[456.67,459.09,"Its eigenvalues are not real."],[459.09,462.83,"But singular values always are, and they are never negative."],[463.13,464.7,"Let us sum up."],[464.7,471.04,"Every real matrix equals U Sigma V transpose: a rotation, a stretch, and another rotation."],[471.04,475.33,"The singular values are the square roots of the eigenvalues of A transpose A."],[475.63,479.73,"Keep only the k largest, and you have the best approximation of rank k."],[480.03,485.72,"They also give the rank, the size of a matrix, its sensitivity to errors, and the pseudoinverse."],[485.72,494.15,"In the next class, the last of this course, we return to square matrices that cannot be diagonalised, and find their simplest form: the Jordan form."],[494.15,495.93,"Thank you for watching."]]} };
})();
