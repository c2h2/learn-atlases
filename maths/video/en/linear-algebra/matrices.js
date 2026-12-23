/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/matrices.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/matrices: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js; data-at="k:a" fades an element in
 * at u = a of step k. Every range of go() below is the place of its phrase in work/.../phrases.txt.
 * Colours: the image of e1 and every first column are green, the image of e2 and every second column orange; a row at work
 * (a row of the left factor, the row that a row operation carries) is blue, a result violet, what does not work red.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const opa = f => `opacity="${n2(f)}"`, BACK = '#222a3f', RR = [[0, -1], [1, 0]], SS = [[1, 1], [0, 1]], shear = t => [[1, t], [0, 1]], turn = t => rot(90 * RAD * t);
const num = x => { for (const q of [1, 2, 3, 4]) if (Math.abs(x * q - Math.round(x * q)) < 1e-9) return q === 1 ? String(Math.round(x) + 0) : Math.round(x * q) + '/' + q; return x.toFixed(2); };
const plain = s => s.replace('stroke="#131722" stroke-width="6" ', '');
/** The grid of the plane after the matrix N, over the faint grid at rest. */
function netz(p, N, col = '#33406b', f = 1) { let o = ''; for (let k = -14; k <= 14; k++) o += line(p, ...mul(N, [k, -14]), ...mul(N, [k, 14]), col, k ? 1.4 : 2.4) + line(p, ...mul(N, [-14, k]), ...mul(N, [14, k]), col, k ? 1.4 : 2.4); return `<g ${opa(f)}>${o}</g>`; }
const base = (p, N, wd = 6) => arrow(p, 0, 0, N[0][0], N[1][0], C.g, wd) + arrow(p, 0, 0, N[0][1], N[1][1], C.o, wd);
const at2 = v => `(${v.map(x => minus(num(x))).join(', ')})`;
/** One cell with its entry. */
function cell(x, y, w, h, t, { fill = BACK, ink = C.ink, op = 1, size = 27, f = 1 } = {}) { return op <= 0 ? '' : `<g ${opa(op)}>` + (fill ? `<rect x="${n2(x)}" y="${n2(y)}" width="${w}" height="${h}" rx="8" fill="${fill}"/>` : '') + (t === '' ? '' : plain(mth(x + w / 2, y + h / 2 + size * 0.34, minus(t), ink, size, 'middle', opa(f)))) + '</g>'; }
const box = (x, y, w, h, c, f, wd = 3) => f > 0 ? `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="11" fill="none" stroke="${c}" stroke-width="${wd}" ${opa(f)}/>` : '';
const applyOp = (A, [k, i, j, c]) => A.map((r, n) => k === 'swap' ? (n === i ? A[j] : n === j ? A[i] : r) : n !== i ? r : k === 'mul' ? scl(r, c) : add(r, A[j], c));

/** A matrix of cells with row operations [kind, i, j, c, a, b, label] that run between u = a and u = b: an 'add' carries c times
 *  row j, as a blue strip, to row i and adds it there. `ring` gives the strength of the white frame of cell (i, j). */
function tableau(x, y, M, ops, u, { w = 66, h = 54, gx = 6, gy = 42, bar = M[0].length, round = false, ring = () => 0, size = 26, ink = () => null } = {}) {
  let A = M, run = null; for (const o of ops) { if (u >= o[5]) A = applyOp(A, o); else { if (u > o[4]) run = o; break; } }
  const n = A[0].length, m1 = A.length, X = j => x + j * (w + gx) + (j >= bar ? 20 : 0), Y = i => y + i * (h + gy), R1 = X(n - 1) + w, s = run ? seg(u, run[4], run[5]) : 0, B = run ? applyOp(A, run) : A, k = run && run[0] === 'mul' ? go(s, 0.35, 0.65) : go(s, 0.7, 0.88), H = Y(m1 - 1) + h - y; let o = '';
  o += round ? parens(x - 6, y - 8, R1 - x + 12, H + 16, C.ink2, 2.5) : [[x - 12, 1], [R1 + 12, -1]].map(([e, d]) => `<path d="M${n2(e + 10 * d)} ${n2(y - 12)} H${n2(e)} V${n2(y + H + 12)} H${n2(e + 10 * d)}" fill="none" stroke="${C.ink2}" stroke-width="2.5"/>`).join('');
  if (bar < n) o += line(PX, X(bar) - 13, y - 6, X(bar) - 13, y + H + 6, C.ink3, 2.5);
  for (let i = 0; i < m1; i++) for (let j = 0; j < n; j++) { const a = num(A[i][j]), b = num(B[i][j]), q = t => ink(i, j, t) || (t === '0' ? C.ink3 : C.ink); o += cell(X(j), Y(i), w, h, '') + (a === b ? cell(X(j), Y(i), w, h, a, { fill: null, ink: q(a), size }) : cell(X(j), Y(i), w, h, a, { fill: null, ink: q(a), size, op: clamp(1 - 2 * k) }) + cell(X(j), Y(i), w, h, b, { fill: null, ink: q(b), size, op: clamp(2 * k - 1) })) + box(X(j) + 1, Y(i) + 1, w - 2, h - 2, '#ffffff', ring(i, j), 2.5); }
  if (run) {
    const [kind, i, j, c,,, name] = run, on = go(s, 0, 0.1) * (1 - go(s, 0.94, 1)), nm = r => `/R/_{${r + 1}}`, abs = num(Math.abs(c));
    o += mth(R1 + 28, Y(i) + h / 2 + 8, name || (kind === 'mul' ? `${nm(i)} ÷ ${c < 0 ? `(${minus(num(1 / c))})` : num(1 / c)}` : `${nm(i)} ${c < 0 ? '−' : '+'} ${abs === '1' ? '' : abs}${nm(j)}`), C.ink, 25, 'start', opa(on));
    if (kind === 'add') { const sh = 32, from = Y(j) + (h - sh) / 2, stop = i > j ? Y(i) - (gy + sh) / 2 : Y(i) + h + (gy - sh) / 2, into = Y(i) + (h - sh) / 2, yy = s < 0.6 ? lerp(from, stop, go(s, 0.06, 0.36)) : lerp(stop, into, go(s, 0.68, 0.86)), f = go(s, 0, 0.08) * (1 - go(s, 0.76, 0.88)); for (let q = 0; q < n; q++) o += cell(X(q), yy, w, sh, num(c * A[j][q]), { fill: C.b, ink: '#0f121a', size: 22, op: f }); }
  }
  return o;
}

function drawTitle(root, step, u) {
  // the grid turns, then shears, and comes back the same way
  const p = plane(1280, 720, [-8, 8], [-1.9, 7.1]), t = 2 * (0.5 - 0.5 * Math.cos(u * TAU)), N = matmul(shear(0.9 * ease(clamp(t - 1))), rot(60 * RAD * ease(clamp(t))));
  put(root, '.fig', svg(1280, 720, netz(p, N, '#28325a') + arrow(p, 0, 0, ...mul(N, [4.2, 0]), C.g, 7) + arrow(p, 0, 0, ...mul(N, [0, 4.2]), C.o, 7), null));
}

function drawMachine(root, step, u) {
  // step 0: R turns the plane by 90 degrees; step 1: back again, then the shear S
  const p = plane(560, 500, [-3.36, 3.36], [-2.6, 3.4]), a = step < 1 ? go(u, 0.42, 0.58) : 1 - go(u, 0.01, 0.1), s = step < 1 ? 0 : go(u, 0.34, 0.56), N = matmul(shear(s), turn(a)), x = mul(N, [2, 1]), fx1 = step < 1 ? go(u, 0.03, 0.08) : 1, fb = step < 1 ? go(u, 0.26, 0.32) : 1, l1 = step < 1 ? go(u, 0.76, 0.8) : go(u, 0.12, 0.16), l2 = step < 1 ? go(u, 0.88, 0.92) : go(u, 0.12, 0.16), e1 = [N[0][0], N[1][0]], e2 = [N[0][1], N[1][1]];
  const lab = (v, dx, dy, c, f, anc = 'middle') => mth(p.X(v[0]) + dx, p.Y(v[1]) + dy, at2(v), c, 25, anc, opa(f)), rest = step < 1 ? a === 1 : a === 0 && (s === 0 || s === 1);
  let o = grid(p, 1, C.grid, false) + netz(p, N, '#33406b', fb) + `<g ${opa(fb)}>` + base(p, N) + '</g>' + arrow(p, 0, 0, ...x, '#ffffff', 5, fx1);
  if (a === 0 || a === 1) { const nm = step < 1 ? (a === 1 ? '/R/*x*' : '*x*') : s === 1 ? '/S/*x*' : s === 0 ? '*x*' : ''; o += s === 1 ? mth(p.X(x[0]) - 14, p.Y(x[1]) - 20, nm, '#ffffff', 27) : tip(p, x, nm, '#ffffff', 24, 27).replace('<text', `<text ${opa(fx1)}`); }
  if (rest) o += step < 1 ? lab(e1, 42, 4, C.g, l1) + lab(e2, -10, 38, C.o, l2) : lab(e1, 10, 36, C.g, l1) + lab(e2, s === 1 ? 14 : -40, -14, C.o, l2);
  put(root, '.fig', svg(560, 500, o));
}

function drawFlow(root, step, u) {
  // step 0: x goes through B, then through A; step 1: the plane at rest, after R, and after S
  let o = '', g = ''; const old = step < 1 ? 1 : 1 - go(u, 0, 0.05), now = step < 1 ? 0 : go(u, 0.03, 0.09);
  if (old > 0) {
    const f = a => step > 0 ? 1 : go(u, a, a + 0.05), Y = 176, mach = (cx, t, k) => `<g ${opa(k)}><rect x="${cx - 62}" y="${Y - 56}" width="124" height="112" rx="16" fill="#1d2542" stroke="${C.b}" stroke-width="2.5"/>${plain(mth(cx, Y + 15, `/${t}/`, C.ink, 44))}</g>`, z = step < 1 ? seg(u, 0.74, 0.98) : 0, zx = lerp(186, 960, z), ball = (cx, t, c, k, sp) => mth(cx, Y + 11, t, c, 34, 'middle', opa(k)) + mth(cx, Y + 132, sp, C.ink3, 25, 'middle', opa(k)), all = f(0.52);
    if (z > 0 && z < 1) o += dot(PX, zx, Y, '#ffffff', 9, opa(clamp(Math.min(12 * z, 12 * (1 - z), (Math.abs(zx - 584) - 52) / 12))));
    o += box(268, Y - 96, 632, 192, C.acc, all, 3.5) + mth(584, Y - 114, 'one machine: /AB/', C.acc, 30, 'middle', opa(all));
    o += ball(140, '*x*', '#ffffff', f(0.04), 'in ℝ^{/p/}') + arrow(PX, 178, Y, 318, Y, C.ink3, 4, f(0.2)) + mach(390, 'B', f(0.2)) + arrow(PX, 460, Y, 530, Y, C.ink3, 4, f(0.27)) + ball(584, '/B/*x*', '#ffffff', f(0.29), 'in ℝ^{/n/}') + arrow(PX, 638, Y, 708, Y, C.ink3, 4, f(0.38)) + mach(778, 'A', f(0.38)) + arrow(PX, 850, Y, 972, Y, C.ink3, 4, f(0.43)) + ball(1040, '/A/(/B/*x*)', '#ffffff', f(0.45), 'in ℝ^{/m/}');
  }
  if (now > 0) {
    const a = go(u, 0.24, 0.36), b = go(u, 0.56, 0.68), P = plane(320, 300, [-2.24, 2.24], [-1.9, 2.3]), N = [I2, turn(a), matmul(shear(b), RR)], f = [1, go(u, 0.17, 0.22), go(u, 0.49, 0.54)], done = [true, a === 1, b === 1];
    N.forEach((M, i) => {
      const x = 30 + i * 394, L = (v, dx, dy, c, w) => mth(P.X(v[0]) + dx, P.Y(v[1]) + dy, at2(v), c, 24, 'middle', opa(w)), e1 = [M[0][0], M[1][0]], e2 = [M[0][1], M[1][1]], l = done[i] ? 1 : 0; let q = netz(P, M) + base(P, M);
      if (l) q += i < 1 ? L(e1, 12, 34, C.g, 1) + L(e2, -36, -10, C.o, 1) : i < 2 ? L(e1, 42, -4, C.g, 1) + L(e2, -4, 34, C.o, 1) : L(e1, 36, -8, C.g, 1) + L(e2, -4, 34, C.o, 1);
      g += `<g ${opa(f[i])} transform="translate(${x} 20)"><clipPath id="fl${i}"><rect width="320" height="300" rx="12"/></clipPath><rect width="320" height="300" rx="12" fill="#10141f"/><g clip-path="url(#fl${i})">${q}</g></g>` + (i ? arrow(PX, x - 66, 170, x - 10, 170, C.b, 5, f[i]) + mth(x - 38, 146, i > 1 ? '/S/' : '/R/', C.b, 32, 'middle', opa(f[i])) : '');
    });
  }
  put(root, '.fig', svg(1168, 340, (old > 0 ? `<g ${opa(old)}>${o}</g>` : '') + (now > 0 ? `<g ${opa(now)}>${g}</g>` : '')));
}

const PA = [[1, 2, 0], [-1, 1, 3]], PB = [[2, 1], [0, -1], [1, 4]], AB = matmul(PA, PB), BA = matmul(PB, PA), COLC = [C.g, C.o, '#b7bcca'];
function drawRowCol(root, step, u) {
  // step 0: the shapes; step 1: the column of B lies down under the row of A; step 2: the product B A
  const w = 84, h = 60, gp = 6, gy = 46, W = n => n * (w + gp) - gp, tint = { b: '#1c3358', g: '#14463a', o: '#4a2c1d' }; let o = '', q = '';
  const mat = (M, x, y, dy, { fill = () => BACK, op = () => 1, ink = () => C.ink } = {}) => { const H = (M.length - 1) * dy + h; return parens(x - 6, y - 8, W(M[0].length) + 12, H + 16, C.ink2, 2.5) + M.map((r, i) => r.map((v, j) => cell(x + j * (w + gp), y + i * dy, w, h, '', { fill: fill(i, j) }) + cell(x + j * (w + gp), y + i * dy, w, h, num(v), { fill: null, op: op(i, j), ink: ink(i, j) })).join('')).join(''); };
  const old = step < 2 ? 1 : 1 - go(u, 0, 0.06), xa = 180, xb = 520, xc = 810, ya = 66, dya = h + gy, yb = 66 - 17;
  if (old > 0) {
    // the four entries: [i, j, from, to]
    const E = [[0, 0, 0.27, 0.76], [0, 1, 0.77, 0.85], [1, 0, 0.85, 0.92], [1, 1, 0.92, 0.985]], cur = step === 1 ? E.find(e => u >= e[2] && u < e[3]) : null, done = (i, j) => step > 1 ? 1 : step < 1 ? 0 : go(u, ...(e => [lerp(e[2], e[3], 0.86), e[3]])(E.find(e => e[0] === i && e[1] === j)));
    const sh = step < 1 ? go(u, 0.2, 0.26) : 1, shb = step < 1 ? go(u, 0.34, 0.4) : 1, eq = step < 1 ? go(u, 0.44, 0.5) : 0, res = step < 1 ? go(u, 0.6, 0.66) : 1;
    o += mat(PA, xa, ya, dya, { fill: i => cur && cur[0] === i ? tint.b : BACK }) + mat(PB, xb, yb, h + gp, { fill: (i, j) => cur && cur[1] === j ? (j ? tint.o : tint.g) : BACK, ink: (i, j) => COLC[j] }) + `<g ${opa(res)}>` + mth(752, 160, '=', C.ink, 36) + mat(AB, xc, ya, dya, { op: done, ink: () => '#b9b2ff' }) + '</g>';
    o += mth(xa + W(3) / 2, 34, '/A/', C.ink, 30) + mth(xb + W(2) / 2, 24, '/B/', C.ink, 30) + mth(xc + W(2) / 2, 34, '/AB/', C.ink, 30, 'middle', opa(res));
    const s1 = step < 1 ? 1 : 1 - go(u, 0, 0.08), y = 292; if (s1 > 0) { const n = (x, a, b, ca, cb, f) => mth(x - 26, y, a, ca, 34, 'middle', opa(f)) + mth(x, y, '×', C.ink3, 28, 'middle', opa(f)) + mth(x + 26, y, b, cb, 34, 'middle', opa(f)); o += `<g ${opa(s1)}>` + n(xa + W(3) / 2, '2', '3', C.b, '#ffffff', sh) + n(xb + W(2) / 2, '3', '2', '#ffffff', C.o, shb) + n(xc + W(2) / 2, '2', '2', C.b, C.o, res) + `<path d="M${xa + W(3) / 2 + 26} ${y + 14} v22 H${xb + W(2) / 2 - 26} v-22" fill="none" stroke="#ffffff" stroke-width="2.5" ${opa(eq)}/>` + mth((xa + W(3) / 2 + xb + W(2) / 2) / 2, y + 68, 'these must be equal', '#ffffff', 25, 'middle', opa(eq)) + '</g>'; }
    if (step === 1) {
      E.forEach(e => {
        const [i, j, a, b] = e; if (u < a || u >= b) return; const s = seg(u, a, b), slow = i + j === 0, f = go(s, 0, 0.06) * (1 - go(s, 0.94, 1)), t = go(s, slow ? 0.04 : 0.02, slow ? 0.24 : 0.45), c = COLC[j], sz = 36;
        for (let k = 0; k < 3; k++) { const X = lerp(xb + j * (w + gp), xa + k * (w + gp), t), Y = lerp(yb + k * (h + gp) + 12, ya + i * dya + h + 5, t); o += cell(X, Y, w, sz, num(PB[k][j]), { fill: c, ink: '#0f121a', size: 24, op: f }); }
        const at = slow ? [0.36, 0.5, 0.64] : [0.4, 0.45, 0.5], sp = (v, cc) => `<tspan fill="${cc}">${minus(num(v))}</tspan>`, br = v => v < 0 ? ['(', ')'] : ['', '']; const x = 360;
        for (let k = 0; k < 3; k++) { const v = PB[k][j], [l, r] = br(v); const q = opa(go(s, at[k], at[k] + 0.06) * f); o += (k ? mth(x + k * 168 - 84, 330, '+', C.ink2, 30, 'middle', q) : '') + mth(x + k * 168, 330, `${sp(PA[i][k], '#7fb4f7')} · ${l}${sp(v, c)}${r}`, C.ink2, 32, 'middle', q); }
        o += mth(x + 436, 330, `= &#160;<tspan fill="#b9b2ff" font-weight="700">${minus(num(AB[i][j]))}</tspan>`, C.ink2, 34, 'middle', opa(go(s, slow ? 0.78 : 0.62, slow ? 0.84 : 0.7) * f));
      });
    }
  }
  if (step > 1) {
    const now = go(u, 0.04, 0.12), k = clamp(Math.floor(seg(u, 0.36, 0.72) * 9), 0, 8), live = u >= 0.36 && u < 0.72, x1 = 150, x2 = 396, x3 = 770, y1 = 62, ci = Math.floor(k / 3), cj = k % 3;
    q = mat(PB, x1, y1, h + gp, { fill: i => live && i === ci ? tint.b : BACK }) + mat(PA, x2, y1 + 33, h + gp, { fill: (i, j) => live && j === cj ? '#3a4263' : BACK }) + mth(714, 168, '=', C.ink, 36) + mat(BA, x3, y1, h + gp, { op: (i, j) => u >= 0.72 ? 1 : live && 3 * i + j <= k ? 1 : 0, ink: () => '#b9b2ff' }) + mth(x1 + W(2) / 2, 32, '/B/', C.ink, 30) + mth(x2 + W(3) / 2, 32, '/A/', C.ink, 30) + mth(x3 + W(3) / 2, 32, '/BA/', C.ink, 30) + mth(x1 + W(2) / 2, 318, '3 × 2', C.ink2, 28) + mth(x2 + W(3) / 2, 318, '2 × 3', C.ink2, 28) + mth(x3 + W(3) / 2, 318, '3 × 3', '#b9b2ff', 28);
    q = `<g ${opa(now)}>${q}</g>`;
  }
  put(root, '.fig', svg(1168, 380, (old > 0 ? `<g ${opa(old)}>${o}</g>` : '') + q));
}

const EFF = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.6], [0.4, 1.6], [0.4, 1.2], [1, 1.2], [1, 0.8], [0.4, 0.8], [0.4, 0]], CC = [[1, 2], [2, 4]], DD = [[2, -2], [-1, 1]];
function drawSurprise(root, step, u) {
  // step 0: S R and R S move the letter F; step 1: D presses the plane onto a line, and C sends that line to 0
  const p = plane(540, 324, [-3.65, 3.65], [-0.98, 3.4]), f0 = step < 1 ? 1 : 1 - go(u, 0, 0.05), f1 = step < 1 ? 0 : go(u, 0.04, 0.1), L = ['', ''];
  if (f0 > 0) {
    const v = step < 1 ? u : 1, N = [matmul(shear(go(v, 0.43, 0.5)), turn(go(v, 0.33, 0.41))), matmul(turn(go(v, 0.59, 0.67)), shear(go(v, 0.5, 0.57)))];
    N.forEach((M, i) => { L[i] += `<g ${opa(f0)}>` + netz(p, M) + area(p, EFF.map(q => mul(M, q)), C.acc, `fill-opacity="0.8" stroke="#b9b2ff" stroke-width="2"`) + base(p, M, 5) + '</g>'; });
  }
  if (f1 > 0) {
    const a = go(u, 0.12, 0.3), b = go(u, 0.42, 0.54), pts = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) pts.push([i * 0.5, j * 0.5]);
    const pl = plane(540, 324, [-6.6, 6.6], [-3.96, 3.96]), ln = line(pl, -12, 6, 12, -6, C.b, 3, opa(a)), full = line(pl, -12, 6, 12, -6, C.b, 3), cloud = (M, k) => pts.map(q => dot(pl, ...scl(mul(M, q), k), '#cfd6ea', 5.5, '')).join('');
    L[0] += `<g ${opa(f1)}>` + grid(pl) + ln + cloud(mix(I2, DD, a), 1) + '</g>'; L[1] += `<g ${opa(f1)}>` + grid(pl) + `<g ${opa(go(u, 0.36, 0.41))}>` + full + cloud(DD, 1 - b) + (b === 1 ? mth(pl.X(0) + 22, pl.Y(0) - 14, '*0*', '#ffffff', 28) : '') + '</g></g>';
  }
  figs(root, ...L.map(s => svg(540, 324, s)));
}

function drawMistake(root, step, u) {
  // a square with the sides A + B: four products, and the two in the corners are different
  const x = 120, y = 110, a = 172, b = 132, g = 8, X = [x, x + a + g], S = [a, b], Y = [y, y + a + g], T = [['/A/^{2}', '/AB/'], ['/BA/', '/B/^{2}']], on = [[0.57, 0.605], [0.645, 0.69]], hot = step ? 1 : go(u, 0.77, 0.82); let o = '';
  ['/A/', '/B/'].forEach((t, i) => { o += mth(X[i] + S[i] / 2, y - 26, t, C.ink, 32) + mth(x - 40, Y[i] + S[i] / 2 + 10, t, C.ink, 32); }); o += mth(x + a + g / 2, y - 26, '+', C.ink2, 30) + mth(x - 40, y + a + g / 2 + 10, '+', C.ink2, 30);
  T.forEach((r, i) => r.forEach((t, j) => { const f = step ? 1 : go(u, on[i][j], on[i][j] + 0.05), c = i === j ? BACK : i < j ? '#3a3580' : '#1f4a86'; o += `<rect x="${X[j]}" y="${Y[i]}" width="${S[j]}" height="${S[i]}" rx="10" fill="${BACK}" ${opa(0.45)}/><g ${opa(f)}><rect x="${X[j]}" y="${Y[i]}" width="${S[j]}" height="${S[i]}" rx="10" fill="${c}"/>${plain(mth(X[j] + S[j] / 2, Y[i] + S[i] / 2 + 13, t, C.ink, 38))}</g>` + (i !== j ? box(X[j], Y[i], S[j], S[i], '#ffffff', hot, 3.5) : ''); }));
  put(root, '.fig', svg(500, 460, o));
}

function drawTranspose(root, step, u) {
  const c2 = ['#1c3358', '#332f66'], cs = [C.b, C.acc]; let o = '';
  if (step < 1 || u < 0.05) {
    // the rows of A go over into the columns of A^T
    const w = 74, h = 58, g = 6, x0 = 38, y0 = 142, x1 = 380, y1 = 110, v = step < 1 ? u : 1, f = step < 1 ? 1 : 1 - go(u, 0, 0.05), t = i => i ? go(v, 0.45, 0.57) : go(v, 0.3, 0.42), nm = go(v, 0.6, 0.66);
    o += parens(x0 - 6, y0 - 8, 3 * (w + g) + 6, 2 * (h + g) + 10, C.ink2, 2.5) + parens(x1 - 6, y1 - 8, 2 * (w + g) + 6, 3 * (h + g) + 10, C.ink2, 2.5) + mth(x0 + 117, 80, '/A/', C.ink, 32) + mth(x1 + 77, 80, '/A/^{T}', C.ink, 32) + mth(x0 + 117, 356, '2 × 3', C.ink2, 28, 'middle', opa(nm)) + mth(x1 + 77, 356, '3 × 2', C.ink2, 28, 'middle', opa(nm));
    PA.forEach((r, i) => r.forEach((e, j) => { const X = x0 + j * (w + g), Y = y0 + i * (h + g), X2 = x1 + i * (w + g), Y2 = y1 + j * (h + g), k = t(i); o += cell(X, Y, w, h, num(e), { fill: c2[i] }) + (k > 0 ? cell(lerp(X, X2, k), lerp(Y, Y2, k) - 40 * Math.sin(Math.PI * k), w, h, num(e), { fill: c2[i] }) : ''); }));
    o = `<g ${opa(f)}>${o}</g>`;
  }
  if (step > 0) {
    // blocks for A (2 x 3) and B (3 x 4): turned over they do not fit, but they do after they change places
    const f = go(u, 0.04, 0.1), k = go(u, 0.22, 0.32), s = go(u, 0.56, 0.68), P = 46, my = 214, ca = [lerp(170, 408, s), my + 100 * Math.sin(Math.PI * s)], cb = [lerp(390, 176, s), my - 100 * Math.sin(Math.PI * s)]; let z = '';
    const block = (m1, n, c, col, name, op) => { let q = ''; for (let i = 0; i < m1; i++) for (let j = 0; j < n; j++) { const a = [(j - (n - 1) / 2) * P, (i - (m1 - 1) / 2) * P], b = [(i - (m1 - 1) / 2) * P, (j - (n - 1) / 2) * P]; q += `<rect x="${n2(c[0] + lerp(a[0], b[0], k) - 20)}" y="${n2(c[1] + lerp(a[1], b[1], k) - 20)}" width="40" height="40" rx="6" fill="${col}"/>`; } const H = lerp(m1, n, k) * P / 2; return q + mth(c[0], c[1] - H - 14, name + (k > 0.5 ? '^{T}' : ''), C.ink, 30) + (k === 0 || k === 1 ? mth(c[0], c[1] + H + 32, k ? `${n} × ${m1}` : `${m1} × ${n}`, C.ink2, 27) : ''); };
    z += block(2, 3, ca, C.b, '/A/') + block(3, 4, cb, C.acc, '/B/'); const bad = go(u, 0.38, 0.43) * (1 - go(u, 0.54, 0.57)), ok = go(u, 0.69, 0.74);
    z += text(280, 408, '2 is not 4: this does not fit', C.r, 25, 'middle', opa(bad)) + text(290, 408, '3 and 3: this fits', '#ffffff', 25, 'middle', opa(ok)); o += `<g ${opa(f)}>${z}</g>`;
  }
  put(root, '.fig', svg(580, 430, o));
}

const IA = [[2, 1], [1, 1]];
function drawInverse(root, step, u) {
  // step 0: A and back again; step 1: turn, shear, and back in the opposite order
  const p = plane(560, 500, [-3.36, 3.36], [-2.6, 3.4]); let N, on = '';
  if (step < 1) { const t = go(u, 0.14, 0.26) - go(u, 0.32, 0.46); N = mix(I2, IA, t); on = u < 0.14 ? '' : u < 0.31 ? '/A/' : u < 0.5 ? '/A/^{−1}' : ''; }
  else { const a = go(u, 0.17, 0.25) - go(u, 0.56, 0.65), s = go(u, 0.27, 0.36) - go(u, 0.44, 0.54); N = matmul(shear(s), turn(a)); on = u < 0.15 ? '' : u < 0.26 ? '/B/: turn' : u < 0.42 ? '/A/: shear' : u < 0.55 ? '/A/^{−1}: undo the shear' : u < 0.68 ? '/B/^{−1}: undo the turn' : ''; }
  put(root, '.fig', svg(560, 500, grid(p, 1, C.grid, false) + netz(p, N) + area(p, EFF.map(q => mul(N, q)), C.acc, 'fill-opacity="0.45"') + base(p, N) + (on ? `<rect x="14" y="14" width="${!step ? 86 : on.includes('undo') ? 300 : 146}" height="50" rx="10" fill="#0f121a" fill-opacity="0.85"/>` + mth(28, 48, on, C.ink, 28, 'start') : '')));
}

function drawFormula(root, step, u) {
  // step 0: the entries of (1 2; 3 4) move into the inverse; step 1: D presses the plane onto a line
  const f0 = step < 1 ? 1 : 1 - go(u, 0, 0.05); let o = '';
  if (f0 > 0) {
    const v = step < 1 ? u : 1, w = 104, h = 84, g = 10, x = 160, y = 130, X = j => x + j * (w + g), Y = i => y + i * (h + g), t = go(v, 0.25, 0.38), s = go(v, 0.42, 0.48), d = go(v, 0.58, 0.66), arc = 46 * Math.sin(Math.PI * t), T = (cx, cy, a, b, k, fill) => cell(cx, cy, w, h, '', { fill }) + cell(cx, cy, w, h, a, { fill: null, op: 1 - k, size: 36 }) + cell(cx, cy, w, h, b, { fill: null, op: k, size: 36 });
    o += parens(x - 8, y - 10, 2 * w + g + 16, 2 * h + g + 20, C.ink, 3);
    o += T(X(1), Y(0), '2', '-2', s, BACK) + T(X(0), Y(1), '3', '-3', s, BACK) + T(lerp(X(0), X(1), t) + arc, lerp(Y(0), Y(1), t) - arc, '1', '1', 0, '#3a3580') + T(lerp(X(1), X(0), t) - arc, lerp(Y(1), Y(0), t) + arc, '4', '4', 0, '#3a3580');
    if (d > 0) o += mth(88, y + 72, '1', C.ink, 34, 'middle', opa(d)) + line(PX, 58, y + 89, 118, y + 89, C.ink, 2.5, opa(d)) + mth(88, y + 124, '−2', C.y, 34, 'middle', opa(d));
    o += mth(270, 72, t > 0 ? '' : '/A/', C.ink, 34) + mth(270, 72, '/A/^{−1}', C.ink, 34, 'middle', opa(d)) + mth(270, 380, '1 · 4 − 2 · 3 = −2', C.y, 30, 'middle', opa(d));
    o = `<g ${opa(f0)}>${o}</g>`;
  }
  if (step > 0) {
    const a = go(u, 0.36, 0.52), pl = plane(540, 440, [-4.4, 4.4], [-3.585, 3.585]), M = mix(I2, DD, a), pts = [], fd = go(u, 0.62, 0.68); for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) pts.push([i * 0.5, j * 0.5]);
    const same = [[1.5, 0.5], [0.5, -0.5], [1, 0]]; let z = grid(pl) + line(pl, -12, 6, 12, -6, C.b, 3, opa(go(u, 0.2, 0.3))) + pts.map(q => dot(pl, ...mul(M, q), '#8d96b3', 5, '')).join('');
    z += `<g ${opa(go(u, 0.12, 0.18))}>` + arrow(pl, 0, 0, 2, -1, C.g, 6) + arrow(pl, 0, 0, -2, 1, C.o, 6) + mth(pl.X(2) + 50, pl.Y(-1) - 28, '(2, −1)', C.g, 25) + mth(pl.X(-2) - 26, pl.Y(1) + 38, '(−2, 1)', C.o, 25) + '</g>';
    z += same.map(q => dot(pl, ...mul(M, q), '#ffffff', 8, opa(1))).join('') + (fd > 0 ? `<circle cx="${n2(pl.X(2))}" cy="${n2(pl.Y(-1))}" r="17" fill="none" stroke="#ffffff" stroke-width="3" ${opa(fd)}/>` : ''); o += `<g ${opa(go(u, 0.04, 0.1))}>${z}</g>`;
  }
  put(root, '.fig', svg(540, 440, o));
}

const EA = [[1, 2], [3, 4]], EOPS = [['add', 1, 0, -3], ['mul', 1, 0, -1 / 2], ['add', 0, 1, -2]];
function drawElementary(root, step, u) {
  // the same row operations on I and on A = (1 2; 3 4)
  const opt = { w: 84, h: 60, gy: 46, round: true, size: 29 }, xl = 206, xr = 730, y = 76; let l, r, nl, nr, k = 0;
  if (step < 1) { l = tableau(xl, y, I2, [[...EOPS[0], 0.26, 0.46]], u, opt); r = tableau(xr, y, EA, [[...EOPS[0], 0.8, 0.97]], u, opt); nl = u < 0.46 ? '/I/' : '/E/_{1}'; nr = u < 0.7 ? '/A/' : '/E/_{1}/A/'; }
  else {
    const o1 = EOPS.slice(1).map((e, i) => [...e, ...[[0.1, 0.23], [0.26, 0.42]][i]]), t0 = applyOp(I2, EOPS[0]), t1 = applyOp(EA, EOPS[0]); l = tableau(xl, y, t0, o1, u, opt); r = tableau(xr, y, t1, o1, u, opt); k = u < 0.23 ? 1 : u < 0.42 ? 2 : 3;
    nl = ['', '/E/_{1}', '/E/_{2}/E/_{1}', '/E/_{3}/E/_{2}/E/_{1}'][k]; nr = nl + '/A/' + (k > 2 ? ' = /I/' : '');
  }
  const inv = step > 0 ? go(u, 0.72, 0.8) : 0, fr = step < 1 ? go(u, 0.54, 0.6) : 1; if (inv > 0) nl = '/E/_{3}/E/_{2}/E/_{1} = /A/^{−1}';
  put(root, '.fig', svg(1168, 264, mth(xl + 87, 40, nl, C.ink, 31) + l + `<g ${opa(fr)}>` + mth(xr + 87, 40, nr, C.ink, 31) + r + '</g>' + box(xl - 34, y - 20, 174 + 68, 206, C.acc, inv, 3.5)));
}

const GA = [[1, 1, 1, 1, 0, 0], [1, 2, 2, 0, 1, 0], [1, 2, 3, 0, 0, 1]], GOPS = [['add', 1, 0, -1], ['add', 2, 0, -1], ['add', 2, 1, -1], ['add', 1, 2, -1], ['add', 0, 2, -1], ['add', 0, 1, -1]];
function drawGauss(root, step, u) {
  const M = step < 1 ? GA : GOPS.slice(0, 3).reduce(applyOp, GA), ops = GOPS.slice(3 * step, 3 * step + 3).map((o, i) => [...o, ...(step < 1 ? [[0.52, 0.66], [0.66, 0.79], [0.83, 0.98]] : [[0.18, 0.29], [0.29, 0.39], [0.39, 0.5]])[i]]);
  const x = 40, y = 82, w = 68, h = 60, gy = 44, X = j => x + j * 74 + (j > 2 ? 20 : 0), fr = step > 0 ? go(u, 0.62, 0.68) : 0, fl = step > 0 ? go(u, 0.52, 0.58) : 0, right = step < 1 ? go(u, 0.3, 0.36) : 1;
  let o = tableau(x, y, M, ops, u, { w, h, gy, bar: 3 }); if (right < 1) o += `<rect x="${X(3) - 24}" y="${y - 16}" width="${3 * 74 + 40}" height="${3 * h + 2 * gy + 34}" fill="#131722" ${opa(1 - right)}/>`;
  o += mth(X(1) + w / 2, 44, fl > 0.5 ? '/I/' : step < 1 ? '/A/' : '', C.ink, 31) + mth(X(4) + w / 2, 44, fr > 0.5 ? '/A/^{−1}' : step < 1 ? '/I/' : '', fr > 0.5 ? '#b9b2ff' : C.ink, 31, 'middle', opa(right)) + box(X(3) - 6, y - 6, 3 * 74 + 6, 3 * h + 2 * gy + 12, C.acc, fr, 3.5) + box(X(0) - 6, y - 6, 3 * 74 + 6, 3 * h + 2 * gy + 12, '#ffffff', fl, 2);
  put(root, '.fig', svg(640, 400, o));
}

function drawTheorem(root, step, u) {
  // five statements in a ring; the light goes round once, and then all are lit
  const T = [['/A/ is invertible', 584, 60], ['/A/ has a pivot in every column', 930, 190], ['/A/*x* = *0* only for *x* = *0*', 826, 372], ['/A/*x* = *b* has a solution for every *b*', 342, 372], ['/A/ is a product of elementary matrices', 252, 190]], on = [0.27, 0.36, 0.48, 0.61, 0.72], W = [250, 380, 370, 430, 464], h = 74; let o = '', e = '';
  T.forEach(([, x, y], i) => { const [, X, Y] = T[(i + 1) % 5], f = go(u, 0.76 + 0.015 * i, 0.82 + 0.015 * i), d = unit([X - x, Y - y]), c = i === 2 ? [599, 372] : add([x, y], [X, Y]).map(z => z / 2), L = Math.hypot(X - x, Y - y), k = [0.22, 0.32, 0.13, 0.32, 0.22][i] * L / 2; e += arrow(PX, ...c, ...add(c, d, k), C.acc, 4, f) + arrow(PX, ...c, ...add(c, d, -k), C.acc, 4, f); });
  T.forEach(([t, x, y], i) => { const f = go(u, on[i], on[i] + 0.05), all = go(u, 0.8, 0.86); o += `<g><rect ${opa(lerp(0.3, 1, f))} x="${x - W[i] / 2}" y="${y - h / 2}" width="${W[i]}" height="${h}" rx="14" fill="${all > 0.5 ? '#2a2759' : '#1a2034'}" stroke="${f > 0.5 ? C.acc : '#3a435c'}" stroke-width="2.5"/>${plain(mth(x, y + 9, t, C.ink, 26, 'middle', opa(f)))}</g>`; });
  put(root, '.fig', svg(1168, 440, e + o));
}

const LA = [[2, 1, 1], [4, -6, 0], [-2, 7, 2]], LOPS = [['add', 1, 0, -2], ['add', 2, 0, 1], ['add', 2, 1, 1]], LL = [[1, 0, 0], [2, 1, 0], [-1, -1, 1]];
function drawLU(root, step, u) {
  // the multipliers of the elimination drop into L
  const T = [[0.2, 0.33], [0.33, 0.44], [0.44, 0.57]], names = ['/R/_{2} − 2/R/_{1}', '/R/_{3} − (−1)/R/_{1}', '/R/_{3} − (−1)/R/_{2}'], M = step < 1 ? LA : LOPS.reduce(applyOp, LA), ops = step < 1 ? LOPS.map((o, i) => [...o, ...T[i], names[i]]) : [], w = 74, h = 52, gy = 40, y = 66, xu = 640, xl = 250, X = (x, j) => x + j * (w + 6), Y = i => y + i * (h + gy);
  let o = tableau(xu, y, M, ops, u, { w, h, gy, round: true }); const fl = step < 1 ? go(u, 0.76, 0.82) : 1, fu = step < 1 ? go(u, 0.62, 0.68) : 1, where = [[1, 0], [2, 0], [2, 1]], H = 3 * h + 2 * gy;
  o += parens(xl - 6, y - 8, 3 * (w + 6) + 6, H + 16, C.ink2, 2.5); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const q = where.findIndex(z => z[0] === i && z[1] === j), f = q >= 0 ? (step < 1 ? go(u, T[q][1] - 0.012, T[q][1]) : 1) : fl; o += cell(X(xl, j), Y(i), w, h, '') + cell(X(xl, j), Y(i), w, h, num(LL[i][j]), { fill: null, ink: q >= 0 ? '#b9b2ff' : i === j ? C.ink : C.ink3, op: f, size: 26 }); }
  if (step < 1) where.forEach(([i, j], q) => { const [a, b] = T[q], s = seg(u, a, b), t = go(s, 0.45, 0.97); if (s > 0.4 && s < 1) o += cell(lerp(525, X(xl, j), t), lerp(Y(i), Y(i), t) - 34 * Math.sin(Math.PI * t), w, h, num(LL[i][j]), { fill: '#4d4594', ink: '#ffffff', op: go(s, 0.4, 0.5), size: 27 }); });
  o += mth(xl + 117, 34, '/L/', C.ink, 31) + mth(xu + 117, 34, '/A/', C.ink, 31, 'middle', opa(clamp(1 - 2 * fu))) + mth(xu + 117, 34, '/U/', C.ink, 31, 'middle', opa(clamp(2 * fu - 1)));
  if (step > 0) [[xl, 0, 0.25, 0.3], [xl, 1, 0.3, 0.35], [xl, 2, 0.35, 0.41], [xu, 2, 0.43, 0.48], [xu, 1, 0.48, 0.53], [xu, 0, 0.53, 0.59]].forEach(([x, i, a, b]) => { o += box(x - 5, Y(i) - 5, 3 * (w + 6) + 4, h + 10, '#ffffff', during(u, a, b)); });
  put(root, '.fig', svg(1168, 330, o));
}

const NET = [[0, 1, 1, 0], [1, 0, 1, 0], [1, 1, 0, 1], [0, 0, 1, 0]], NET3 = matmul(matmul(NET, NET), NET), WALKS = [[0, 1, 0, 2], [0, 2, 0, 2], [0, 2, 1, 2], [0, 2, 3, 2]];
function drawWalks(root, step, u) {
  const V = [[90, 90], [90, 320], [290, 205], [470, 205]], a0 = 0.76, dt = 0.056, k = Math.floor((u - a0) / dt), hot = go(u, 0.63, 0.68); let o = '';
  [[0, 1], [1, 2], [2, 0], [2, 3]].forEach(([a, b]) => { o += link(V[a], V[b], '#5d6680', 5, { r: 30 }); });
  const ij = during(u, 0.18, 0.43); if (ij > 0) o += link(V[0], V[2], C.b, 8, { r: 30, head: true, op: ij });
  if (k >= 0 && k < 4) { const W = WALKS[k], s = seg(u, a0 + k * dt, a0 + (k + 0.9) * dt) * 3, i = Math.min(2, Math.floor(s)), t = ease(s - i); for (let j = 0; j < i; j++) o += link(V[W[j]], V[W[j + 1]], C.b, 8, { r: 30, op: 0.75 }); o += link(V[W[i]], V[W[i + 1]], C.b, 8, { r: 30, op: t }); const q = add(V[W[i]], add(V[W[i + 1]], V[W[i]], -1), t); V.forEach((v, j) => { o += node(v, String(j + 1), { r: 30, ring: j === 0 || j === 2 ? '#ffffff' : C.ink3 }); }); o += dot(PX, ...q, '#ffffff', 12, `stroke="${C.b}" stroke-width="5"`); }
  else V.forEach((v, j) => { o += node(v, String(j + 1), { r: 30, ring: (j === 0 || j === 2) && u > 0.64 ? '#ffffff' : C.ink3 }); });
  const cel = (x, M, f, mark, c) => { const s = 48, g = 5; let q = parens(x - 4, 62, 4 * (s + g) + 3, 4 * (s + g) + 3, C.ink2, 2.5); M.forEach((r, i) => r.forEach((v, j) => { const h1 = mark && i === 0 && j === 2 ? mark : 0; q += cell(x + j * (s + g), 66 + i * (s + g), s, s, num(v), { fill: h1 > 0.5 ? c : BACK, ink: h1 > 0.5 ? '#0f121a' : v ? C.ink : C.ink3, size: 24 }); })); return `<g ${opa(f)}>${q}</g>`; };
  const f3 = go(u, 0.46, 0.52), n = clamp(k + (u - a0 - k * dt > 0.8 * dt ? 1 : 0), 0, 4), names = ['1 → 2 → 1 → 3', '1 → 3 → 1 → 3', '1 → 3 → 2 → 3', '1 → 3 → 4 → 3'];
  let r = mth(136, 36, '/A/', C.ink, 30) + cel(32, NET, 1, ij, C.b) + mth(434, 36, '/A/^{3}', C.ink, 30, 'middle', opa(f3)) + cel(330, NET3, f3, hot, C.acc);
  names.forEach((t, i) => { r += mth(i % 2 ? 434 : 136, 330 + 44 * Math.floor(i / 2), t, C.ink2, 25, 'middle', opa(u > a0 && i < n ? 1 : 0)); });
  figs(root, svg(540, 410, o), svg(580, 410, r));
}

function drawQuestion(root, step, u) {
  // the columns (1, 2) and (k, 6) of the matrix
  const p = plane(480, 480, [-2.6, 7.5], [-0.9, 9.2]), k = step < 1 ? 1 : u < 0.8 ? lerp(1, 3, go(u, 0.26, 0.46)) : lerp(3, 1, go(u, 0.82, 0.96)), a = [1, 2], b = [k, 6], par = Math.abs(k - 3) < 1e-6; let o = grid(p);
  o += line(p, -4, -8, 6, 12, C.b, 2, DASH + ' ' + opa(step < 1 ? 0 : go(u, 0.5, 0.56))) + area(p, [[0, 0], a, add(a, b), b], C.acc, 'fill-opacity="0.2"') + arrow(p, 0, 0, ...b, C.o, 6) + arrow(p, 0, 0, ...a, C.g, 6) + mth(p.X(1) + 20, p.Y(2) + 26, '(1, 2)', C.g, 25, 'start') + mth(lerp(p.X(0) - 10, p.X(3) - 16, (k - 1) / 2), p.Y(6) - 6, step < 1 ? '(/k/, 6)' : `(${fx(k, par || k === 1 ? 0 : 1)}, 6)`, C.o, 25, 'end');
  put(root, '.fig', svg(480, 480, o));
}

const RRR = R`\mathbb{R}`, two2 = (a, b, c, d) => pm(`${col(C.g, a)}&${col(C.o, b)}`, `${col(C.g, c)}&${col(C.o, d)}`), VI = '#b9b2ff';
const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(2, 'Matrix algebra', 'Combining machines, and undoing them'),
    steps: [{ anim: true, say: 'Welcome to this class on matrix algebra. So far, a matrix was a table of numbers. Now it becomes a machine that moves vectors. We will join two machines into one, and we will see when a machine can be undone.' }],
  },
  {
    id: 'machine', chapter: 'What a matrix does', draw: drawMachine,
    html: head(1, 'What a matrix does') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:26px">
        ${card('A matrix as a machine', M(R`${bf('x')} \;\longmapsto\; A${bf('x')}`) + `<p class="center soft small">An ${m(R`m \times n`)} matrix takes ${m(R`${RRR}^n`)} to ${m(R`${RRR}^m`)}.</p>`, 'thm')}
        <div data-at="0:0.42">${M(R`R = ${two2('0', '-1', '1', '0')} \quad\text{turns } 90^\circ \text{ anticlockwise}`)}</div>
        <div data-s="1">${M(R`S = ${two2('1', '1', '0', '1')} \quad\text{is a shear}`)}</div>
        <p class="center soft" data-at="0:0.62">The columns are the images of ${m(R`\textcolor{${C.g}}{${bf('e')}_1 = (1, 0)}`)} and ${m(R`\textcolor{${C.o}}{${bf('e')}_2 = (0, 1)}`)}.</p></div></div>`,
    steps: [
      { anim: true, say: 'Put a vector x into a matrix, and out comes the vector A x. So this matrix moves the points of the plane. This one, R, turns the plane by ninety degrees. And its columns tell you everything. The first column is where the green arrow goes. The second column is where the orange arrow goes.' },
      { anim: true, say: 'Here is another matrix, S. The green arrow stays where it is, but the orange arrow moves to one, one. The whole grid follows. Points above the horizontal axis slide to the right, and the higher they are, the further they go. This is called a shear.' },
    ],
  },
  {
    id: 'product', chapter: 'First B, then A', draw: drawFlow,
    html: head(2, 'First B, then A') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div data-u="1"><div data-at="0:0.52">${card('The product', M(R`(AB)${bf('x')} = A(B${bf('x')}) \qquad \text{the matrix next to } ${bf('x')} \text{ acts first}`), 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.76">${M(R`SR = \begin{pmatrix} \textcolor{${C.g}}{S(R${bf('e')}_1)} & \textcolor{${C.o}}{S(R${bf('e')}_2)} \end{pmatrix} = ${two2('1', '-1', '1', '0')}`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now use two machines, one after the other. First B takes x to B x. Then A takes that to A times B x. Together they are one machine again, and its matrix is called the product, A B. Be careful with the order: the matrix next to x acts first.' },
      { anim: true, say: 'Let us try it with R and S. First R: the green arrow turns up, and the orange arrow turns to the left. Then S: the green arrow moves to one, one, and the orange arrow stays. These two arrows are the columns of the product, S R.' },
    ],
  },
  {
    id: 'rowcol', chapter: 'Row times column', draw: drawRowCol,
    html: head(2, 'Row times column') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div data-u="1"><div data-at="0:0.6">${M(R`(m \times \textcolor{#ffffff}{n})\;(\textcolor{#ffffff}{n} \times p) \;=\; (m \times p)`)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.05"><div data-u="2">${card('One entry of the product', M(R`(AB)_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{in}b_{nj}`), 'thm')}</div></div></div>
        <div data-s="2" data-gone><div data-at="2:0.72">${M(R`AB = ${pm('2&-1', '1&10')}, \qquad BA = ${pm('1&5&3', '1&-1&-3', '-3&6&12')}`, 24)}</div></div></div>`,
    steps: [
      { anim: true, say: 'How do we compute a product? Look at the shapes first. A has three columns, and B has three rows. These two numbers must be equal. The product has as many rows as A, and as many columns as B. So here it is a two by two matrix.' },
      { anim: true, say: 'Each entry is a row of A times a column of B. Take the first row and the first column, and multiply in pairs. One times two, plus two times zero, plus zero times one. That is two. The other three entries work in the same way.' },
      { anim: true, say: 'Now change the order. B times A is also defined here, but it is a three by three matrix. So A B and B A need not even have the same size.' },
    ],
  },
  {
    id: 'surprise', chapter: 'Two surprises', draw: drawSurprise,
    html: head(2, 'Two surprises') + `<div class="stack tight" style="gap:16px"><div style="display:flex;gap:48px;justify-content:center"><div><div class="fig"></div>
          <div data-u="1" style="margin-top:12px"><p class="center">first turn, then shear</p>${M(R`SR = ${pm('1&-1', '1&0')}`, 24)}</div><div data-s="1" data-gone style="margin-top:12px"><p class="center">after ${m('D')}: a line</p>${M(R`D = ${two2('2', '-2', '-1', '1')}`, 24)}</div></div>
          <div><div class="fig"></div><div data-u="1" style="margin-top:12px"><p class="center">first shear, then turn</p>${M(R`RS = ${pm('0&-1', '1&1')}`, 24)}</div><div data-s="1" data-gone style="margin-top:12px"><div data-at="1:0.4"><p class="center">after ${m('C')} as well: only zero</p>${M(R`C = ${pm('1&2', '2&4')}`, 24)}</div></div></div></div>
        <div data-u="1"><div data-at="0:0.84">${M(R`SR \neq RS \qquad\quad \text{in general } \textcolor{${C.r}}{AB \neq BA}`)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.56">${M(R`CD = O, \text{ but } C \neq O \text{ and } D \neq O`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'And for square matrices? Take R and S again, and watch the letter F. On the left, we turn first, and then we shear. On the right, we shear first, and then we turn. The two results are different. So in general, A B is not B A. You must not change the order.' },
      { anim: true, say: 'Here is another surprise. This matrix D presses the whole plane onto one line. And the matrix C sends exactly this line to zero. So the product C D is the zero matrix, although neither C nor D is zero. That cannot happen with numbers.' },
    ],
  },
  {
    id: 'mistake', chapter: 'A common mistake', draw: drawMistake,
    html: head(2, 'A common mistake') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:24px">
        <div data-at="0:0.14">${card('True for numbers, in general not for matrices', M(R`(A + B)^2 = A^2 + \textcolor{${C.r}}{2AB} + B^2`), 'bad')}</div>
        <div data-at="0:0.72">${card('Right', M(R`(A + B)^2 = A^2 + AB + BA + B^2`), 'ok')}</div>
        <div data-s="1"><div data-at="1:0.28">${M(R`(R + S)^2 = ${pm('1&0', '2&1')}`)}</div><div data-at="1:0.5">${M(R`R^2 + \textcolor{${C.r}}{2RS} + S^2 = ${pm('0&0', '2&2')}`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'This leads to a common mistake. For numbers, ay plus b, squared, is ay squared, plus two ay b, plus b squared. For matrices, multiply out carefully. You get A squared, A B, B A, and B squared. And A B and B A are usually different, so you may not write two A B.' },
      { say: 'Check it with our turn and our shear. R plus S, squared, is this matrix. The formula for numbers gives a different one, so it is wrong here. It is true only when A B equals B A.' },
    ],
  },
  {
    id: 'transpose', chapter: 'The transpose', draw: drawTranspose,
    html: head(2, 'The transpose') + `<div class="cols"><div class="col" style="width:580px"><div class="fig"></div></div><div class="col grow" style="gap:24px">
        ${card('Transpose', M(R`(A${T})_{ij} = a_{ji}`) + '<p class="center soft">rows become columns</p>', 'thm')}
        <div data-at="0:0.76">${card('Symmetric matrix', M(R`A${T} = A`))}</div>
        <div data-s="1"><div data-at="1:0.78">${card('Theorem', M(R`(AB)${T} = B${T}A${T}`), 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'The transpose of a matrix turns its rows into columns. The first row becomes the first column, and the second row becomes the second column. So a two by three matrix becomes three by two. A square matrix that equals its own transpose is called symmetric.' },
      { anim: true, say: 'And the transpose of a product? Look at the shapes of A and B. Turn both of them over. In this order, they usually do not fit. Change their places, and they do. That is the rule: transpose both factors, and reverse the order.' },
    ],
  },
  {
    id: 'inverse', chapter: 'Undoing a matrix', draw: drawInverse,
    html: head(3, 'Undoing a matrix') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:22px">
        <div data-u="1">${M(R`A = ${two2('2', '1', '1', '1')}`)}<div data-at="0:0.32">${M(R`A^{-1} = ${pm('1&-1', '-1&2')}`)}</div></div>
        <div data-s="1" data-gone>${M(R`B = R = ${two2('0', '-1', '1', '0')}, \quad A = S = ${two2('1', '1', '0', '1')}`, 24)}<div data-at="1:0.36">${M(R`A^{-1} = ${pm('1&-1', '0&1')}, \quad B^{-1} = ${pm('0&1', '-1&0')}`, 24)}</div></div>
        <div data-at="0:0.52">${card('Inverse of a square matrix A', M(R`A^{-1}A = I \quad\text{and}\quad AA^{-1} = I`), 'thm')}</div>
        <div data-s="1"><div data-at="1:0.68">${card('Reverse the order', M(R`(AB)^{-1} = B^{-1}A^{-1}`) + `<p class="center soft small">for invertible ${m('A')} and ${m('B')} of the same size</p>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Can we undo a matrix? Here A moves the grid. And a second matrix moves everything back. It is called the inverse of A. A inverse times A is the identity, and so is A times A inverse. Only square matrices can have such an inverse, and not all of them do.' },
      { anim: true, say: 'How do we undo a product? Here B turns, and then A shears. To go back, we must undo the shear first, and then the turn. So the inverse of A B is B inverse times A inverse. The order is reversed again.' },
    ],
  },
  {
    id: 'formula', chapter: 'Two by two', draw: drawFormula,
    html: head(3, 'Two by two') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:24px">
        <div data-at="0:0.24">${M(R`${pm('a&b', 'c&d')}^{-1} = \frac{1}{\textcolor{${C.y}}{ad - bc}}${pm('d&-b', '-c&a')}`)}</div>
        <div data-at="0:0.72">${card('', M(R`\text{invertible} \iff \textcolor{${C.y}}{ad - bc} \neq 0`), 'thm')}</div>
        <div data-s="1"><div data-at="1:0.05">${M(R`D = ${two2('2', '-2', '-1', '1')}, \quad \textcolor{${C.y}}{2\cdot 1 - (-2)(-1) = 0}`, 24)}</div></div>
        <div data-s="1"><div data-at="1:0.76">${card('Singular', '<p>Different points land in the same place. No matrix can separate them again.</p>', 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'For a two by two matrix, there is a formula. Swap the two entries on the main diagonal. Change the signs of the other two. Then divide by ay d minus b c. This number must not be zero. If it is zero, there is no inverse.' },
      { anim: true, say: 'Why not? Here is our matrix D again. Its two columns lie on one line, so it presses the whole plane onto that line. These three white points land in the same place, and no matrix can separate them again. A square matrix without an inverse is called singular.' },
    ],
  },
  {
    id: 'elementary', chapter: 'Row operations as matrices', draw: drawElementary,
    html: head(3, 'Row operations as matrices') + `<div class="stack tight" style="gap:16px"><div class="fig"></div>
        <div style="display:flex;gap:56px;justify-content:center"><div data-at="0:0.46">${M(R`E_1 = ${pm('1&0', '-3&1')}`)}</div><div data-s="1" data-gone><div data-at="1:0.05">${M(R`E_2 = ${pm('1&0', R`0&-\tfrac12`)}`)}</div></div><div data-s="1" data-gone><div data-at="1:0.25">${M(R`E_3 = ${pm('1&-2', '0&1')}`)}</div></div></div>
        <div data-u="1"><div data-at="0:0.62">${card('Theorem', `<p class="center">Multiplying ${m('A')} on the left by ${m('E')} does to ${m('A')} the row operation that made ${m('E')} from ${m('I')}.</p>`, 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.8">${card('', M(R`E_3E_2E_1A = I \quad\Longrightarrow\quad A^{-1} = E_3E_2E_1 = \begin{pmatrix}-2&1\\[3pt]\tfrac32&-\tfrac12\end{pmatrix}`), 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Back to elimination. Take the identity matrix, and do one row operation on it: subtract three times the first row from the second. The result is called an elementary matrix, E one. Now multiply A by E one, from the left. The same row operation happens to A.' },
      { anim: true, say: 'Two more operations turn A into the identity. So E three, E two, E one, together, undo A. Their product is on the left: the same three operations, done to the identity. And this is the inverse of A.' },
    ],
  },
  {
    id: 'gauss', chapter: 'Computing an inverse', draw: drawGauss,
    html: head(3, 'Computing an inverse') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow" style="gap:24px">
        ${card('Method', M(R`[\,A \mid I\,] \;\longrightarrow\; [\,I \mid A^{-1}\,]`) + '<p class="center soft small">by row operations</p>', 'thm')}
        <div data-s="1"><div data-at="1:0.66">${M(R`A^{-1} = \textcolor{${VI}}{${pm('2&-1&0', '-1&2&-1', '0&-1&1')}}`)}</div></div>
        <div data-s="1"><div data-at="1:0.8">${card('', `<p>Fewer than ${m('n')} pivots on the left: ${m('A')} has no inverse.</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'This gives us a method for square matrices of every size. Write the identity next to A, and row reduce both of them together. Start with the first column, and clear the entries below the pivot. Then clear the second column in the same way.' },
      { anim: true, say: 'Here every pivot is already one. So clear the entries above the pivots, from the right to the left. When the left half has become the identity, the right half is the inverse of A. And if there are not enough pivots on the left, then A has no inverse.' },
    ],
  },
  {
    id: 'theorem', chapter: 'One theorem, many tests', draw: drawTheorem,
    html: head(3, 'One theorem, many tests') + `<div class="stack tight" style="gap:20px"><div class="fig"></div>
        <div data-at="0:0.8">${card('The invertible matrix theorem', `<p class="center">For a square matrix ${m('A')}, these statements are all true or all false.</p>`, 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'For a square matrix, many questions have the same answer. Is A invertible? Does it have a pivot in every column? Does A x equals zero have only the solution zero? Can we solve A x equals b for every b? Is A a product of elementary matrices? If one answer is yes, all of them are yes.' },
    ],
  },
  {
    id: 'lu', chapter: 'The LU factorisation', draw: drawLU,
    html: head(4, 'The LU factorisation') + `<div class="stack tight" style="gap:16px"><div class="fig"></div>
        <div data-u="1"><div data-at="0:0.82">${card('Theorem', M(R`A = LU \qquad \text{if no rows were swapped}`), 'thm')}</div></div>
        <div data-s="1" data-gone><p class="center soft">Example: ${m(R`${bf('b')} = (5, -2, 9)`)}</p></div>
        <div data-s="1" data-gone class="two"><div data-at="1:0.36">${card('1. downwards', M(R`L${bf('y')} = ${bf('b')}: \quad ${bf('y')} = (5, -12, 2)`, 24))}</div><div data-at="1:0.53">${card('2. upwards', M(R`U${bf('x')} = ${bf('y')}: \quad ${bf('x')} = (1, 1, 2)`, 24))}</div></div></div>`,
    steps: [
      { anim: true, say: 'We can also store an elimination. Clear the entries below the pivots, and each time write down the multiplier: two, then minus one, then minus one again. What remains is upper triangular. We call it U. The multipliers form L, with ones on its diagonal. And A equals L U, if we never swap rows.' },
      { anim: true, say: 'Now we can solve A x equals b in two easy steps. First L y equals b, from the top down. Then U x equals y, from the bottom up. For a new right-hand side, there is no new elimination. This is also cheaper than using the inverse, and usually more accurate.' },
    ],
  },
  {
    id: 'walks', chapter: 'Counting walks', draw: drawWalks,
    html: head(4, 'Counting walks') + `<div class="stack tight" style="gap:22px"><div style="display:flex;gap:48px"><div class="fig"></div><div class="fig"></div></div>
        <div data-at="0:0.46">${card('Powers of the adjacency matrix', `<p class="center">The entry of ${m('A^k')} in row ${m('i')}, column ${m('j')} is the number of walks with ${m('k')} steps from ${m('i')} to ${m('j')}.</p>`, 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'Here is a use for powers of a matrix. This network becomes a matrix: a one in row one, column three means that there is a link from one to three. Then the entries of A cubed count the walks with three steps. From one to three, the entry is four. Here are the four walks. You see that a walk may use the same link twice.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:480px"><div class="fig"></div></div><div class="col grow" style="gap:22px">
        ${card('Question', `<p>For which value of ${m('k')} is this matrix singular?</p>${M(R`A = ${two2('1', 'k', '2', '6')}`)}`)}
        <div data-s="1">${M(R`ad - bc = 1\cdot 6 - k\cdot 2 = 6 - 2k`)}</div>
        <div data-s="1"><div data-at="1:0.3">${M(R`6 - 2k = 0 \;\iff\; k = 3`)}</div></div>
        <div data-s="1"><div data-at="1:0.76">${M(R`k \neq 3: \quad A^{-1} = \frac{1}{6 - 2k}${pm('6&-k', '-2&1')}`)}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. For which value of k does this matrix have no inverse? Pause the video to try it.' },
      { anim: true, say: 'Ay d minus b c is six minus two k. This is zero when k is three. Then both columns lie on the same line, and the matrix is singular. For every other value of k, the formula gives you the inverse.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`(AB)${bf('x')} = A(B${bf('x')}), \qquad \text{in general } AB \neq BA`)}<p>First ${m('B')}, then ${m('A')}. Each entry is a row times a column.</p></div>
        <div data-s="1" class="card">${M(R`(AB)${T} = B${T}A${T}, \qquad (AB)^{-1} = B^{-1}A^{-1}`)}<p>A square matrix is invertible exactly when every column has a pivot.</p></div>
        <div data-s="2" class="card">${M(R`EA, \qquad [\,A \mid I\,] \to [\,I \mid A^{-1}\,], \qquad A = LU`)}<p>Row operations are multiplications by elementary matrices.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. A matrix is a machine, and its columns show where the basic arrows go. The product A B means: first B, then A. And the order matters.' },
      { say: 'The transpose and the inverse of a product reverse that order. A square matrix is invertible exactly when every column has a pivot.' },
      { say: 'Row operations are matrices too. They lead us to the inverse, and to the factors L and U. The next class is about vector spaces, the places where all our vectors live. Thank you for watching.' },
    ],
  },
];
SCENES.spelt = { 'L U': 'LU' };
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/matrices'] = { scenes: SCENES, ...{"duration":498.067,"steps":[{"scene":0,"step":0,"start":0.0,"end":14.3},{"scene":1,"step":0,"start":14.3,"end":33.6667},{"scene":1,"step":1,"start":33.6667,"end":50.4667},{"scene":2,"step":0,"start":50.4667,"end":67.9333},{"scene":2,"step":1,"start":67.9333,"end":83.9},{"scene":3,"step":0,"start":83.9,"end":101.0},{"scene":3,"step":1,"start":101.0,"end":117.2667},{"scene":3,"step":2,"start":117.2667,"end":127.7667},{"scene":4,"step":0,"start":127.7667,"end":147.5},{"scene":4,"step":1,"start":147.5,"end":164.6},{"scene":5,"step":0,"start":164.6,"end":184.8},{"scene":5,"step":1,"start":184.8,"end":198.0667},{"scene":6,"step":0,"start":198.0667,"end":214.2},{"scene":6,"step":1,"start":214.2,"end":230.8},{"scene":7,"step":0,"start":230.8,"end":248.9667},{"scene":7,"step":1,"start":248.9667,"end":264.3},{"scene":8,"step":0,"start":264.3,"end":281.5333},{"scene":8,"step":1,"start":281.5333,"end":299.0667},{"scene":9,"step":0,"start":299.0667,"end":316.9667},{"scene":9,"step":1,"start":316.9667,"end":331.5667},{"scene":10,"step":0,"start":331.5667,"end":346.0},{"scene":10,"step":1,"start":346.0,"end":361.1},{"scene":11,"step":0,"start":361.1,"end":381.9},{"scene":12,"step":0,"start":381.9,"end":403.0},{"scene":12,"step":1,"start":403.0,"end":421.5},{"scene":13,"step":0,"start":421.5,"end":442.6667},{"scene":14,"step":0,"start":442.6667,"end":450.3},{"scene":14,"step":1,"start":450.3,"end":464.6333},{"scene":15,"step":0,"start":464.6333,"end":475.9333},{"scene":15,"step":1,"start":475.9333,"end":483.5667},{"scene":15,"step":2,"start":483.5667,"end":498.0667}],"cues":[[0.3,3.21,"Welcome to this class on matrix algebra."],[3.21,6.49,"So far, a matrix was a table of numbers."],[6.49,9.49,"Now it becomes a machine that moves vectors."],[9.49,14.3,"We will join two machines into one, and we will see when a machine can be undone."],[14.6,18.72,"Put a vector x into a matrix, and out comes the vector A x."],[18.72,21.79,"So this matrix moves the points of the plane."],[21.79,25.46,"This one, R, turns the plane by ninety degrees."],[25.46,27.79,"And its columns tell you everything."],[27.79,30.94,"The first column is where the green arrow goes."],[30.94,33.67,"The second column is where the orange arrow goes."],[33.97,36.58,"Here is another matrix, S."],[36.58,41.4,"The green arrow stays where it is, but the orange arrow moves to one, one."],[41.4,43.42,"The whole grid follows."],[43.42,48.77,"Points above the horizontal axis slide to the right, and the higher they are, the further they go."],[48.77,50.47,"This is called a shear."],[50.77,53.88,"Now use two machines, one after the other."],[53.88,56.47,"First B takes x to B x."],[56.47,59.39,"Then A takes that to A times B x."],[59.39,64.25,"Together they are one machine again, and its matrix is called the product, A B."],[64.25,67.93,"Be careful with the order: the matrix next to x acts first."],[68.23,70.67,"Let us try it with R and S."],[70.67,75.29,"First R: the green arrow turns up, and the orange arrow turns to the left."],[75.29,80.28,"Then S: the green arrow moves to one, one, and the orange arrow stays."],[80.28,83.9,"These two arrows are the columns of the product, S R."],[84.2,86.34,"How do we compute a product?"],[86.34,88.46,"Look at the shapes first."],[88.46,91.81,"A has three columns, and B has three rows."],[91.81,94.21,"These two numbers must be equal."],[94.21,98.36,"The product has as many rows as A, and as many columns as B."],[98.36,101.0,"So here it is a two by two matrix."],[101.3,104.52,"Each entry is a row of A times a column of B."],[104.52,108.54,"Take the first row and the first column, and multiply in pairs."],[108.54,113.15,"One times two, plus two times zero, plus zero times one."],[113.15,114.65,"That is two."],[114.65,117.27,"The other three entries work in the same way."],[117.57,119.35,"Now change the order."],[119.35,123.93,"B times A is also defined here, but it is a three by three matrix."],[123.93,127.77,"So A B and B A need not even have the same size."],[128.07,130.19,"And for square matrices?"],[130.19,133.34,"Take R and S again, and watch the letter F."],[133.34,136.7,"On the left, we turn first, and then we shear."],[136.7,140.08,"On the right, we shear first, and then we turn."],[140.08,142.29,"The two results are different."],[142.29,145.69,"So in general, A B is not B A."],[145.69,147.5,"You must not change the order."],[147.8,149.92,"Here is another surprise."],[149.92,153.63,"This matrix D presses the whole plane onto one line."],[153.63,157.22,"And the matrix C sends exactly this line to zero."],[157.22,162.49,"So the product C D is the zero matrix, although neither C nor D is zero."],[162.49,164.6,"That cannot happen with numbers."],[164.9,167.18,"This leads to a common mistake."],[167.18,172.96,"For numbers, a plus b, squared, is a squared, plus two a b, plus b squared."],[172.96,175.79,"For matrices, multiply out carefully."],[175.79,180.02,"You get A squared, A B, B A, and B squared."],[180.02,184.8,"And A B and B A are usually different, so you may not write two A B."],[185.1,187.67,"Check it with our turn and our shear."],[187.67,190.93,"R plus S, squared, is this matrix."],[190.93,194.93,"The formula for numbers gives a different one, so it is wrong here."],[194.93,198.07,"It is true only when A B equals B A."],[198.37,202.13,"The transpose of a matrix turns its rows into columns."],[202.13,206.78,"The first row becomes the first column, and the second row becomes the second column."],[206.78,210.36,"So a two by three matrix becomes three by two."],[210.36,214.2,"A square matrix that equals its own transpose is called symmetric."],[214.5,216.74,"And the transpose of a product?"],[216.74,219.24,"Look at the shapes of A and B."],[219.24,221.19,"Turn both of them over."],[221.19,224.18,"In this order, they usually do not fit."],[224.18,226.75,"Change their places, and they do."],[226.75,230.8,"That is the rule: transpose both factors, and reverse the order."],[231.1,233.16,"Can we undo a matrix?"],[233.16,235.17,"Here A moves the grid."],[235.17,238.15,"And a second matrix moves everything back."],[238.15,240.45,"It is called the inverse of A."],[240.45,245.09,"A inverse times A is the identity, and so is A times A inverse."],[245.09,248.97,"Only square matrices can have such an inverse, and not all of them do."],[249.27,251.41,"How do we undo a product?"],[251.41,254.34,"Here B turns, and then A shears."],[254.34,258.29,"To go back, we must undo the shear first, and then the turn."],[258.29,262.16,"So the inverse of A B is B inverse times A inverse."],[262.16,264.3,"The order is reversed again."],[264.6,267.91,"For a two by two matrix, there is a formula."],[267.91,270.95,"Swap the two entries on the main diagonal."],[270.95,273.39,"Change the signs of the other two."],[273.39,276.54,"Then divide by a d minus b c."],[276.54,278.88,"This number must not be zero."],[278.88,281.53,"If it is zero, there is no inverse."],[281.83,283.19,"Why not?"],[283.19,285.73,"Here is our matrix D again."],[285.73,290.61,"Its two columns lie on one line, so it presses the whole plane onto that line."],[290.61,295.69,"These three white points land in the same place, and no matrix can separate them again."],[295.69,299.07,"A square matrix without an inverse is called singular."],[299.37,301.17,"Back to elimination."],[301.17,307.7,"Take the identity matrix, and do one row operation on it: subtract three times the first row from the second."],[307.7,311.22,"The result is called an elementary matrix, E one."],[311.22,314.57,"Now multiply A by E one, from the left."],[314.57,316.97,"The same row operation happens to A."],[317.27,320.44,"Two more operations turn A into the identity."],[320.44,324.86,"So E three, E two, E one, together, undo A."],[324.86,329.46,"Their product is on the left: the same three operations, done to the identity."],[329.46,331.57,"And this is the inverse of A."],[331.87,335.55,"This gives us a method for square matrices of every size."],[335.55,339.71,"Write the identity next to A, and row reduce both of them together."],[339.71,343.51,"Start with the first column, and clear the entries below the pivot."],[343.51,346.0,"Then clear the second column in the same way."],[346.3,348.65,"Here every pivot is already one."],[348.65,352.38,"So clear the entries above the pivots, from the right to the left."],[352.38,356.99,"When the left half has become the identity, the right half is the inverse of A."],[356.99,361.1,"And if there are not enough pivots on the left, then A has no inverse."],[361.4,365.01,"For a square matrix, many questions have the same answer."],[365.01,366.69,"Is A invertible?"],[366.69,368.98,"Does it have a pivot in every column?"],[368.98,372.67,"Does A x equals zero have only the solution zero?"],[372.67,375.84,"Can we solve A x equals b for every b?"],[375.84,378.72,"Is A a product of elementary matrices?"],[378.72,381.9,"If one answer is yes, all of them are yes."],[382.2,384.73,"We can also store an elimination."],[384.73,391.8,"Clear the entries below the pivots, and each time write down the multiplier: two, then minus one, then minus one again."],[391.8,394.47,"What remains is upper triangular."],[394.47,396.11,"We call it U."],[396.11,399.69,"The multipliers form L, with ones on its diagonal."],[399.69,403.0,"And A equals LU, if we never swap rows."],[403.3,407.24,"Now we can solve A x equals b in two easy steps."],[407.24,410.62,"First L y equals b, from the top down."],[410.62,413.67,"Then U x equals y, from the bottom up."],[413.67,417.41,"For a new right-hand side, there is no new elimination."],[417.41,421.5,"This is also cheaper than using the inverse, and usually more accurate."],[421.8,424.66,"Here is a use for powers of a matrix."],[424.66,430.88,"This network becomes a matrix: a one in row one, column three means that there is a link from one to three."],[430.88,434.6,"Then the entries of A cubed count the walks with three steps."],[434.6,437.53,"From one to three, the entry is four."],[437.53,439.52,"Here are the four walks."],[439.52,442.67,"You see that a walk may use the same link twice."],[442.97,444.76,"Here is one for you."],[444.76,448.45,"For which value of k does this matrix have no inverse?"],[448.45,450.3,"Pause the video to try it."],[450.6,454.13,"a d minus b c is six minus two k."],[454.13,456.7,"This is zero when k is three."],[456.7,460.87,"Then both columns lie on the same line, and the matrix is singular."],[460.87,464.63,"For every other value of k, the formula gives you the inverse."],[464.93,466.5,"Let us sum up."],[466.5,470.78,"A matrix is a machine, and its columns show where the basic arrows go."],[470.78,474.48,"The product A B means: first B, then A."],[474.48,475.93,"And the order matters."],[476.23,479.81,"The transpose and the inverse of a product reverse that order."],[479.81,483.57,"A square matrix is invertible exactly when every column has a pivot."],[483.87,486.58,"Row operations are matrices too."],[486.58,490.16,"They lead us to the inverse, and to the factors L and U."],[490.16,495.02,"The next class is about vector spaces, the places where all our vectors live."],[495.02,496.79,"Thank you for watching."]]} };
})();
