/* Made by /videos/classes/build.py from kit.js and scenes/maths/abstract-algebra/polynomials.js: change those, not this file. */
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

/* Class video for maths/abstract-algebra/polynomials: the scenes, their narration and their drawings. GUIDE.md describes the format.
 * Colours: f blue, g cyan, remainders (values, roots) orange, irreducible factors green, the modulus p and alpha purple.
 * Every range of go() below is the place of its phrase in work/maths/abstract-algebra/polynomials/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const CY = '#35c3cf', PK = '#d98ae0', WH = '#ffffff', DK = '#0f121a', LAV = '#b9b2ff', TILE = '#20283d';
const BB = s => `<tspan font-family="KaTeX_AMS">${s}</tspan>`;                     // blackboard letters for mth
const bare = (x, y, s, c, size = 26, anchor = 'middle') => mth(x, y, String(s), c, size, anchor).replace('stroke="#131722" stroke-width="6" ', '');   // mth without the dark edge, for coloured grounds
const fade = (f, o) => f <= 0 ? '' : f >= 1 ? o : `<g opacity="${n2(f)}">${o}</g>`;
/** pics[k](u) is the picture of step k; the picture before it fades out first. */
const cross = (pics, step, u) => step < 1 ? pics[0](u) : fade(1 - go(u, 0, 0.04), pics[step - 1](1)) + fade(go(u, 0.03, 0.08), pics[step](u));
const box = (x, y, w, h, c, fill = 0.1, wd = 2, rx = 12, extra = '') => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${rx}" fill="${c}" fill-opacity="${n2(fill)}" stroke="${c}" stroke-width="${wd}" ${extra}/>`;
const frame = (x, y, w, h, c, wd = 3.5) => `<rect x="${n2(x - 4)}" y="${n2(y - 4)}" width="${n2(w + 8)}" height="${n2(h + 8)}" rx="11" fill="none" stroke="${c}" stroke-width="${wd}"/>`;
/** One cell with an entry. */
const cell = (x, y, w, h, s, ink = C.ink, size = 28, fill = TILE) => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="8" fill="${fill}"/>` + bare(x + w / 2, y + h / 2 + size * 0.34, minus(s), ink, size);
/** An entry that turns from a into b. */
const turn = (x, y, w, h, a, b, t, ink, ink2, size = 28, fill = TILE) => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="8" fill="${fill}"/>` + fade(1 - clamp(2 * t), bare(x + w / 2, y + h / 2 + size * 0.34, minus(a), ink, size)) + fade(clamp(2 * t - 1), bare(x + w / 2, y + h / 2 + size * 0.34, minus(b), ink2, size));
const pw = k => k === 0 ? '1' : k === 1 ? '/x/' : `/x/^{${k}}`;                    // a power of x for mth
const mod = (a, n) => ((a % n) + n) % n;

function drawTitle(root, step, u) {
  // a cubic moves up and down: two of its real roots meet, disappear and come back
  const p = plane(1280, 720, [-4.6, 4.6], [-6.2, 6.2]), t = -1 + 3.4 * Math.sin(u * TAU * 1.5) * (1 - go(u, 0.8, 1)), f = x => x * x * x - 3 * x + t; let o = '';
  for (let k = -4; k <= 4; k++) o += line(p, k, -7, k, 7, '#1c2233', 1.3); for (let k = -6; k <= 6; k++) o += line(p, -5, k, 5, k, '#1c2233', 1.3);
  o += line(p, -5, 0, 5, 0, '#39425c', 2.5) + [-2.4, -1.2, 1.2, 2.4].map(d => curve(p, x => f(x) + d, -2.7, 2.7, '#2b3a63', 2, 120)).join('') + curve(p, f, -2.7, 2.7, C.b, 5.5);
  for (let k = 0; k < 540; k++) { const a = -2.7 + k / 100, b = a + 0.01, A = f(a), B = f(b); if (A * B <= 0 && A !== B) o += dot(p, a - A * 0.01 / (B - A), 0, C.o, 12); }
  put(root, '.fig', svg(1280, 720, o, null));
}

// ---- 1 arithmetic ----
function polyCoef(u) {
  const w = 92, q = 104, x0 = 56, v = [3, 0, 2, -1, 5], z = [null, 1, 0, -3, -1], pwr = go(u, 0.34, 0.4), dg = go(u, 0.55, 0.61), mo = go(u, 0.76, 0.81), lc = go(u, 0.87, 0.92); let o = '';
  v.forEach((a, i) => { o += fade(pwr, mth(x0 + i * q + w / 2, 62, pw(4 - i), C.ink2, 30)) + fade(go(u, 0.05 + 0.03 * i, 0.09 + 0.03 * i), cell(x0 + i * q, 82, w, 74, a, a ? '#8fc0fb' : C.ink3, 34)); if (z[i] !== null) o += fade(mo, cell(x0 + i * q, 290, w, 74, z[i], z[i] ? '#8fc0fb' : C.ink3, 34)); });
  o += fade(dg, frame(x0, 82, w, 74, WH) + text(x0 - 4, 200, 'highest power: degree 4', C.ink, 23, 'start'));
  return o + fade(lc, frame(x0 + q, 290, w, 74, C.g) + text(x0 + q - 4, 408, 'leading coefficient 1: monic', C.g, 23, 'start'));
}
/** The table of products of two polynomials; its lower row is pushed one place to the right, then the columns are added. */
function product(rows, top, left, T, S, w = 116) {
  const h = 54, q = w + 10, K = [WH, LAV, PK, '#a3b1d3'], x0 = 132, y0 = 60, xr = 44, yr = 212, n = top.length, z = T(1); let o = '', slide = '';
  top.forEach((s, j) => { o += bare(x0 + j * q + w / 2, y0 - 16, s, '#8fc0fb', 30); }); left.forEach((s, i) => { o += bare(x0 - 44, y0 + i * (h + 10) + 38, s, CY, 30); });
  o += line(PX, x0 - 84, y0 - 4, x0 + n * q - 6, y0 - 4, '#4a5268', 2) + line(PX, x0 - 10, y0 - 48, x0 - 10, y0 + 2 * (h + 10), '#4a5268', 2);
  rows.forEach((r, i) => r.forEach((s, j) => { const f = T(0, i * n + j); o += fade(f, cell(x0 + j * q, y0 + i * (h + 10), w, h, s, K[i + j], 28)); if (z > 0) slide += fade(Math.min(1, z * 4), cell(lerp(x0 + j * q, xr + (i + j) * q, z), lerp(y0 + i * (h + 10), yr + i * (h + 10), z), w, h, s, K[i + j], 28)); }));
  return slide + o + S((k, s, f, ink = K[k]) => fade(f, cell(xr + k * q, yr + 2 * (h + 10) + 18, w, h + 6, s, ink, 30, '#2a3350')), xr, yr, q, w, h);
}
const polyMul = u => product([['6/x/^{3}', '3/x/^{2}', '9/x/'], ['8/x/^{2}', '4/x/', '12']], ['2/x/^{2}', '/x/', '3'], ['3/x/', '4'], (k, i) => k ? go(u, 0.36, 0.46) : go(u, 0.08 + 0.035 * i, 0.12 + 0.035 * i),
  (put2, x, y, q, w, h) => { const ys = y + 2 * (h + 10) + 18, a = go(u, 0.5, 0.56), l = go(u, 0.64, 0.69), d = go(u, 0.88, 0.93); return fade(a, line(PX, x, ys - 12, x + 4 * q - 10, ys - 12, C.ink3, 2)) + put2(0, '6/x/^{3}', a) + put2(1, '11/x/^{2}', a) + put2(2, '13/x/', a) + put2(3, '12', a) + fade(l, frame(x, y, w, h, WH) + frame(x, ys, w, h + 6, WH)) + fade(d, text(x, ys + 98, 'degree 2 + 1 = 3', C.ink, 23, 'start')); });
const polyMod4 = u => product([['4/x/^{2}', '2/x/'], ['2/x/', '1']], ['2/x/', '1'], ['2/x/', '1'], (k, i) => k ? go(u, 0.35, 0.42) : go(u, 0.12 + 0.03 * i, 0.16 + 0.03 * i),
  (put2, x, y, q, w, h) => { const ys = y + 2 * (h + 10) + 18, a = go(u, 0.42, 0.47), t = go(u, 0.57, 0.63), d = go(u, 0.68, 0.73); return fade(a, line(PX, x, ys - 12, x + 3 * q - 10, ys - 12, C.ink3, 2)) + put2(0, '4/x/^{2}', a * (1 - t)) + put2(1, '4/x/', a * (1 - t)) + put2(0, '0', t, C.r) + put2(1, '0', t, C.r) + put2(2, '1', a, WH) + fade(d, frame(x + 2 * q, ys, w, h + 6, WH) + mth(x + 3 * q + 6, ys + 40, '= 1  in ' + BB('Z') + '_{4}[/x/]', C.ink, 28, 'start')) + fade(t, mth(x + 1 * q - 5, ys + 98, '4 = 0', C.r, 28)); });
function drawPoly(root, step, u) { put(root, '.fig', svg(620, 480, cross([polyCoef, polyMul, polyMod4], step, u))); }

function drawDivision(root, step, u) {
  // the long division of x^4 + 3x^3 - 2x + 5 by x^2 + x + 1; in the last step every entry is reduced modulo 5
  const w = 80, h = 46, q = 88, x0 = 190, X = c => x0 + c * q, Y = [16, 104, 162, 218, 276, 332, 390, 446], on = (a, d = 0.04) => step < 1 ? 0 : step > 1 ? 1 : go(u, a, a + d), five = step > 1 ? go(u, 0.76, 0.84) : 0; let o = '';
  const E = (c, y, v, ink, f = 1, zero = false) => { const r = mod(v, 5); return fade(f, five > 0 && r !== v ? turn(X(c), y, w, h, v, r, five, ink, C.y, 27) : cell(X(c), y, w, h, v, zero ? C.ink3 : ink, 27)); };
  const f0 = step > 0 ? 1 : go(u, 0.31, 0.37), g0 = step > 0 ? 1 : go(u, 0.39, 0.45);
  for (let c = 0; c < 5; c++) o += fade(f0, mth(X(c) + w / 2, 94, pw(4 - c), C.ink3, 23)); o += fade(f0, [1, 3, 0, -2, 5].map((v, c) => E(c, Y[1], v, '#8fc0fb')).join('') + mth(x0 - 22, Y[1] + 33, '/f/', C.b, 30, 'end'));
  // the three multiples of g: [place of the row, shift, factor, moment, label]
  const R = [[2, 2, 1, 0.22, '/x/^{2} · /g/'], [4, 1, 2, 0.57, '2/x/ · /g/'], [6, 0, -3, 0.72, '(−3) · /g/']], rest = [[3, 1, [2, -1, -2, 5], 0.45], [5, 2, [-3, -4, 5], 0.63], [7, 3, [-1, 8], 0.78]];
  if (step < 1) o += fade(g0, [1, 1, 1].map((v, i) => E(2 + i, Y[2], v, CY)).join('') + mth(x0 - 22, Y[2] + 33, '/g/', CY, 30, 'end'));
  else R.forEach(([r, sh, k, a, lab], i) => { const gone = i ? 0 : 1, s = on(a + 0.03, 0.05), f = i ? on(a, 0.03) : 1; if (f <= 0) return; const t = on(a + 0.03, 0.04);
    o += fade(f, [0, 1, 2].map(j => { const c = 2 + j - sh * s, x = x0 + c * q; return five > 0 && mod(k, 5) !== k ? turn(x, Y[r], w, h, k, mod(k, 5), five, CY, C.y, 27) : k === 1 ? cell(x, Y[r], w, h, 1, CY, 27) : turn(x, Y[r], w, h, 1, k, t, CY, CY, 27); }).join('')) + fade(gone * (1 - on(a, 0.03)), mth(x0 - 22, Y[r] + 33, '/g/', CY, 30, 'end')) + fade(on(a, 0.04) * (1 - (i > 1 ? five : 0)), mth(x0 - 22, Y[r] + 33, '− ' + lab, CY, 26, 'end')) + (i > 1 ? fade(five, mth(x0 - 22, Y[r] + 33, '− 2 · /g/', CY, 26, 'end')) : ''); });
  rest.forEach(([r, c0, v, a], i) => { const f = on(a, 0.05); o += fade(f, line(PX, X(c0 - 1), Y[r] - 6, X(4) + w, Y[r] - 6, C.ink3, 2) + E(c0 - 1, Y[r], 0, C.ink3, 1, true) + v.map((z, j) => E(c0 + j, Y[r], z, i > 1 ? C.o : C.ink)).join('')); });
  [[2, 1, 0.17], [3, 2, 0.55], [4, -3, 0.7]].forEach(([c, v, a]) => { o += E(c, Y[0], v, WH, on(a)); }); o += fade(on(0.16), mth(x0 + 2 * q - 22, Y[0] + 33, 'quotient  /q/', C.ink2, 26, 'end')) + fade(on(0.84), mth(x0 - 22, Y[7] + 33, '/r/', C.o, 30, 'end'));
  if (step > 1) o += fade(go(u, 0.05, 0.1), frame(X(2), Y[0], 3 * q - 8, h, WH)) + fade(go(u, 0.34, 0.39), frame(X(3), Y[7], 2 * q - 8, h, C.o));
  put(root, '.fig', svg(650, 500, o));
}

const cub = x => (x - 1) * (x + 1) * (x - 2);
function rootsValue(u) {
  const p = plane(580, 490, [-1.9, 2.9], [-3.4, 3.4]), c = u < 0.72 ? lerp(-0.62, 0.35, go(u, 0.04, 0.5)) : lerp(0.35, 1, go(u, 0.76, 0.9)), v = cub(c), seg0 = go(u, 0.34, 0.4), z = Math.abs(c - 1) < 1e-6; let o = grid(p) + curve(p, cub, -1.9, 2.9, C.b, 4.5);
  o += fade(seg0, line(p, c, 0, c, v, C.o, 6)) + dot(p, c, 0, WH, 8) + fade(seg0, dot(p, c, v, C.o, z ? 11 : 8)) + mth(p.X(c), p.Y(0) + 34, '/c/', WH, 28) + mth(p.X(2.2), p.Y(2.6), '/f/', C.b, 30);
  return o + fade(seg0 * (1 - go(u, 0.84, 0.88)), mth(p.X(c) - 14, p.Y(v / 2) + 8, '/f/(/c/)', C.o, 26, 'end'));
}
function rootsFactors(u) {
  // dividing by one linear factor after the other: cubic, parabola, line, constant
  const p = plane(580, 490, [-1.9, 2.9], [-3.4, 3.4]), a = go(u, 0.12, 0.24), b = go(u, 0.42, 0.54), c = go(u, 0.76, 0.86), F = [cub, x => (x + 1) * (x - 2), x => x - 2, () => 1], f = x => { const s = a + b + c, i = Math.min(2, Math.floor(s)); return lerp(F[i](x), F[i + 1](x), s - i); }; let o = grid(p) + fade(0.35, curve(p, cub, -1.9, 2.9, C.b, 3)) + curve(p, f, -1.9, 2.9, CY, 4.5);
  [[1, a, 1], [-1, go(u, 0.38, 0.42), b], [2, go(u, 0.72, 0.76), c]].forEach(([r, g, d], i) => { o += dot(p, r, 0, C.o, 11, `opacity="${n2(i ? g : 1)}" stroke="${C.bg}" stroke-width="3"`) + fade(i ? g : 1, mth(p.X(r) + (r < 0 ? 28 : r > 1 ? 14 : 0), p.Y(0) + 38, minus(r), C.o, 26)); });
  const left = (f, s) => fade(f, text(562, 424, 'left over', CY, 22, 'end') + mth(562, 460, s, CY, 30, 'end')); o += left(a * (1 - go(b, 0, 0.4)), '/x/^{2} − /x/ − 2') + left(go(b, 0.6, 1) * (1 - go(c, 0, 0.4)), '/x/ − 2') + left(go(c, 0.6, 1), '1');
  return o;
}
function rootsEight(u) {
  const w = 58, q = 65, x0 = 34, on = [1, 3, 5, 7], t = [0.52, 0.57, 0.62, 0.67], a = go(u, 0.28, 0.33); let o = '';
  o += mth(x0, 70, '/x/  in ' + BB('Z') + '_{8}', C.ink2, 27, 'start') + fade(a, mth(x0, 324, '/x/^{2} − 1', C.ink2, 27, 'start'));
  for (let k = 0; k < 8; k++) { const i = on.indexOf(k), f = i < 0 ? 0 : go(u, t[i], t[i] + 0.04), X = x0 + k * q; o += cell(X, 88, w, 60, k, C.ink, 27) + fade(f, cell(X, 88, w, 60, k, DK, 27, C.o)) + fade(a, cell(X, 232, w, 60, (k * k - 1 + 8) % 8, C.ink3, 27) + link([X + w / 2, 152], [X + w / 2, 230], C.ink3, 2.5, { r: 2, head: true })) + fade(f, cell(X, 232, w, 60, 0, DK, 27, C.o)); }
  return o + fade(go(u, 0.76, 0.81), box(34, 356, 510, 104, C.r, 0.08, 2, 14) + mth(289, 398, '/x/ = 3:   (3 − 1)(3 + 1) = 2 · 4 = 8 = 0', C.ink, 27) + text(289, 436, 'neither factor is zero', C.r, 22));
}
function drawRoots(root, step, u) { put(root, '.fig', svg(580, 490, cross([rootsValue, rootsFactors, rootsEight], step, u))); const c = step > 0 ? 1 : u < 0.72 ? lerp(-0.62, 0.35, go(u, 0.04, 0.5)) : lerp(0.35, 1, go(u, 0.76, 0.9)); say(root, '.rd-c', fx(c)); put(root, '.rd-r', `<b style="color:${C.o}">${fx(cub(c))}</b>`); }

const gee = x => (x - 1) * (x - 2) * (x + 2), dee = x => (x - 1) * (x - 2);
function euclidPlot(u) {
  const p = plane(560, 490, [-2.5, 3.1], [-3.2, 7]), a = go(u, 0.04, 0.1), d = go(u, 0.64, 0.74), r = go(u, 0.84, 0.89); let o = grid(p) + fade(a, curve(p, cub, -2.5, 3.1, C.b, 4.5) + curve(p, gee, -2.5, 3.1, CY, 4.5));
  o += fade(a, mth(p.X(-0.85), p.Y(-2.4), '/f/', C.b, 30) + mth(p.X(-1.75), p.Y(4.4), '/g/', CY, 30)); if (d > 0) o += curve(p, dee, lerp(1.5, -2.5, d), lerp(1.5, 3.1, d), LAV, 5) + fade(go(u, 0.74, 0.78), mth(p.X(-1.5), p.Y(6.1), '/d/', LAV, 30));
  return o + fade(r, [1, 2].map(k => dot(p, k, 0, C.o, 11) + mth(p.X(k), p.Y(0) + 38, String(k), C.o, 26)).join(''));
}
function euclidIdeal(u) {
  // the ideal (f, g), ordered by degree: its lowest non-zero elements have degree 2, and the others are multiples of d
  const Y = [420, 340, 240, 120], f = go(u, 0.05, 0.1), c = go(u, 0.2, 0.26), d = go(u, 0.36, 0.42), m1 = go(u, 0.56, 0.62), pill = (x, y, s, k, w = 116) => box(x - w / 2, y - 30, w, 60, k, 0.2, 2.5, 30) + bare(x, y + 10, s, C.ink, 28); let o = '';
  ['degree 0', 'degree 1', 'degree 2', 'degree 3'].forEach((s, i) => { o += fade(f, line(PX, 130, Y[i], 540, Y[i], '#222838', 2) + text(20, Y[i] + 7, s, C.ink2, 21, 'start')); });
  o += fade(f, pill(240, Y[3], '/f/', C.b) + pill(450, Y[3], '/g/', CY)) + fade(c, mth(345, 58, '/u//f/ + /v//g/', C.ink2, 26)) + fade(d, pill(345, Y[2], '/d/ = /g/ − /f/', LAV, 176) + text(345, Y[1] - 8, 'nothing here', C.ink3, 21) + text(345, Y[0] - 8, 'nothing here', C.ink3, 21));
  return o + fade(m1, link([300, Y[2] - 30], [246, Y[3] + 30], LAV, 4, { r: 4, head: true }) + link([390, Y[2] - 30], [444, Y[3] + 30], LAV, 4, { r: 4, head: true }) + mth(258, 192, '· (/x/ + 1)', LAV, 24, 'end') + mth(434, 192, '· (/x/ + 2)', LAV, 24, 'start'));
}
function drawEuclid(root, step, u) { put(root, '.fig', svg(560, 490, cross([euclidPlot, euclidIdeal], step, u))); }

// ---- 2 irreducible polynomials ----
function irrPrimes(u) {
  const c = go(u, 0.03, 0.08), a = go(u, 0.2, 0.26), b = go(u, 0.3, 0.36), ar = y => arrow(PX, 204, y + 29, 250, y + 29, C.ink3, 3.5);
  let o = fade(c, text(30, 48, 'integers', C.ink2, 22, 'start') + tile(30, 66, 160, '15', '#7f8fbd') + ar(66) + tile(268, 66, 130, '3') + tile(408, 66, 130, '5') + tile(30, 142, 160, '7') + text(268, 179, 'prime', C.g, 23, 'start'));
  o += fade(a, text(30, 276, 'polynomials over F', C.ink2, 22, 'start') + tile(30, 294, 160, '/x/^{2} − 1', '#7f8fbd')) + fade(b, ar(294) + tile(268, 294, 130, '/x/ − 1') + tile(408, 294, 130, '/x/ + 1'));
  return o + fade(a, tile(30, 370, 160, '/x/ − 1') + text(268, 407, 'irreducible', C.g, 23, 'start'));
}
const irrBoth = u => fade(1 - go(u, 0.47, 0.51), irrPrimes(u)) + fade(go(u, 0.5, 0.55), irrPlot(u));
function irrPlot(u) {
  const p = plane(560, 490, [-2.3, 2.3], [-2.7, 2.3]), q = go(u, 0.62, 0.67), r = go(u, 0.82, 0.88), s2 = Math.SQRT2, f = x => x * x - 2; let o = '';
  for (let x = -2; x <= 2; x++) o += line(p, x, -3, x, 3, C.grid, 1); for (let y = -2; y <= 2; y++) if (y) o += line(p, -3, y, 3, y, C.grid, 1);
  const g = go(u, 0.5, 0.55); o += fade(g, curve(p, f, -2.2, 2.2, C.b, 4.5) + mth(p.X(1.55), p.Y(1.7), '/x/^{2} − 2', C.b, 28, 'end'));
  o += r < 1 ? path(p, [[-3, 0], [3, 0]], C.ink2, 4, 'stroke-dasharray="0.1 9"') : ''; o += fade(r, line(p, -3, 0, 3, 0, C.ink2, 4)) + [-2, -1, 0, 1, 2].map(k => mth(p.X(k), p.Y(0) + 32, minus(k), C.ink3, 21)).join('');
  [-s2, s2].forEach((x, i) => { o += fade(q * (1 - r), `<circle cx="${n2(p.X(x))}" cy="${n2(p.Y(0))}" r="11" fill="${C.bg}" stroke="${C.r}" stroke-width="3.5"/>`) + fade(r, dot(p, x, 0, C.o, 11) + mth(p.X(x) + (i ? -14 : 14), p.Y(0) - 20, (i ? '' : '−') + '√2', C.o, 27, i ? 'end' : 'start')); });
  return o + fade(q * (1 - r), mth(p.X(0), p.Y(0) - 26, 'no root in ' + BB('Q'), C.r, 26)) + fade(r, mth(p.X(0), p.Y(-2.45), 'two roots in ' + BB('R'), C.o, 26));
}
const bar = (x, y, d, c, s, U = 62) => box(x, y, d * U - 6, 52, c, 0.24, 2.5, 10) + bare(x + (d * U - 6) / 2, y + 36, s, C.ink, 27);
function splits(u, four) {
  // the degrees of the factors
  const t = four ? 1 : go(u, 0.33, 0.39), l = four ? 1 : go(u, 0.5, 0.56), a = four ? go(u, 0.05, 0.12) : 0, b = four ? go(u, 0.22, 0.3) : 0, U = 58, ar = y => arrow(PX, 262, y + 26, 306, y + 26, C.ink3, 3.5); let o = '';
  const row = (y, n, parts, f, g) => fade(f, bar(20, y, n, C.b, n, U)) + fade(g, ar(y)) + fade(g, (() => { let x = 322, s = ''; parts.forEach(d => { s += bar(x, y, d, d === 1 && l > 0.5 ? C.o : '#7f8fbd', d, U); x += d * U + 2; }); return s; })());
  o += text(20, 34, 'degree', C.ink2, 21, 'start') + fade(t, text(322, 34, 'degrees of the factors', C.ink2, 21, 'start')) + row(56, 2, [1, 1], 1, t) + row(136, 3, [1, 2], 1, t) + fade(l * (1 - a), text(322, 232, 'degree 1: a root', C.o, 23, 'start'));
  return o + fade(a, bar(20, 256, 4, C.b, 4, U) + ar(256)) + fade(a, bar(322, 256, 1, C.o, 1, U) + bar(322 + U + 2, 256, 3, '#7f8fbd', 3, U)) + fade(b, bar(322, 336, 2, C.y, 2, U) + bar(322 + 2 * U + 2, 336, 2, C.y, 2, U) + text(322, 426, 'no factor of degree 1', C.y, 23, 'start') + arrow(PX, 262, 300, 306, 350, C.ink3, 3.5));
}
function drawIrred(root, step, u) { put(root, '.fig', svg(570, 490, step > 1 ? splits(u, true) : cross([irrBoth, v => splits(v, false)], step, u))); }

const tile = (x, y, w, s, c = C.g, h = 58) => box(x, y, w, h, c, 0.22, 2.5, 11) + bare(x + w / 2, y + h / 2 + 10, s, C.ink, 27);
function uniqueTiles(u) {
  const a = go(u, 0.08, 0.14), b = go(u, 0.66, 0.72), sw = go(u, 0.42, 0.54), hop2 = 34 * Math.sin(Math.PI * sw), X = i => [212, 342, 472][i], W0 = 118; let o = '';
  o += fade(a, mth(20, 126, '2/x/^{4} − 2  =', C.b, 30, 'start') + mth(186, 126, '2 ·', C.ink, 30)) + ['/x/ − 1', '/x/ + 1', '/x/^{2} + 1'].map((s, i) => { const f = go(u, 0.18 + 0.05 * i, 0.23 + 0.05 * i), x = i === 0 ? lerp(X(0), X(1), sw) : i === 1 ? lerp(X(1), X(0), sw) : X(2); return fade(f, tile(x, 87 + (i === 0 ? hop2 : i === 1 ? -hop2 : 0), W0, s)); }).join('');
  o += fade(b, mth(20, 336, '60  =', C.b, 30, 'start') + [2, 2, 3, 5].map((s, i) => tile(212 + 98 * i, 297, 88, s)).join(''));
  return o + fade(go(u, 0.3, 0.35), text(212, 212, 'monic and irreducible over ℚ', C.g, 22, 'start')) + fade(b, text(212, 400, 'prime numbers', C.g, 22, 'start'));
}
function fiveFields(u) {
  const Y = i => 20 + 92 * i, nm = [BB('Q'), BB('R'), BB('C'), BB('F') + '_{3}', BB('F') + '_{5}'], at = [0.17, 0.24, 0.42, 0.62, 0.77], U = 116; let o = '';
  nm.forEach((s, i) => { const f = go(u, 0.04 + 0.015 * i, 0.08 + 0.015 * i), k = go(u, at[i], at[i] + 0.05), sp = i === 2 || i === 4, t = sp ? go(u, i === 2 ? 0.45 : 0.86, i === 2 ? 0.52 : 0.92) : 0, y = Y(i); o += fade(f, mth(44, y + 40, s, C.ink, 34) + tile(96, y, U - 8, '/x/ − 1') + tile(96 + U, y, U - 8, '/x/ + 1'));
    o += fade(f * (1 - (sp ? go(t, 0, 0.4) : 0)), tile(96 + 2 * U, y, 2 * U - 8, '/x/^{2} + 1', k > 0.5 && !sp ? C.g : '#7f8fbd')); if (t > 0) o += fade(go(t, 0.2, 0.7), tile(96 + 2 * U - 0, y, U - 8, i === 2 ? '/x/ − /i/' : '/x/ − 2') + tile(96 + 3 * U, y, U - 8, i === 2 ? '/x/ + /i/' : '/x/ + 2'));
    o += fade(k, sp ? '' : text(96 + 4 * U + 12, y + 37, 'irreducible', C.g, 21, 'start')) + fade(t, text(96 + 4 * U + 12, y + 37, 'splits', C.o, 21, 'start')); });
  return o;
}
function drawFields(root, step, u) { put(root, '.fig', svg(700, 480, cross([uniqueTiles, fiveFields], step, u))); }

// ---- 3 irreducible over Q ----
function ratPlan(u) {
  // the three tests of this part
  return [['1', 'rational roots', 'degree 2 or 3'], ['2', 'Eisenstein’s criterion', 'any degree'], ['3', 'reduction modulo a prime', 'any degree']].map(([k, s, d], i) => { const f = go(u, 0.05 + 0.05 * i, 0.09 + 0.05 * i), h = i ? 0 : go(u, 0.27, 0.32), y = 60 + 124 * i; return fade(f * (i ? 1 - 0.55 * go(u, 0.27, 0.32) : 1), box(30, y, 500, 96, h > 0.5 ? C.g : '#66708f', h > 0.5 ? 0.2 : 0.1, 2.5, 14) + bare(74, y + 60, k, C.ink2, 34) + text(112, y + 43, s, C.ink, 25, 'start') + text(112, y + 74, d, C.ink2, 21, 'start')); }).join('');
}
const ratBoth = u => fade(1 - go(u, 0.39, 0.43), ratPlan(u)) + ratTheorem(u);
function ratTheorem(u) {
  const w = 104, x0 = 50, q = 128, a = go(u, 0.44, 0.5), b = go(u, 0.6, 0.66), r1 = go(u, 0.76, 0.81), s1 = go(u, 0.88, 0.93), X = i => x0 + i * q; let o = fade(a, [2, 5, -3].map((v, i) => mth(X(i) + w / 2, 60, pw(2 - i), C.ink2, 28) + cell(X(i), 78, w, 70, v, '#8fc0fb', 34)).join(''));
  o += fade(b, mth(X(1) + w / 2, 366, 'root', C.ink2, 24) + mth(X(1) + w / 2, 402, '1', C.o, 40) + line(PX, X(1) + w / 2 - 22, 414, X(1) + w / 2 + 22, 414, C.ink, 3) + mth(X(1) + w / 2, 452, '2', LAV, 40));
  o += fade(r1, link([X(1) + w / 2 + 14, 392], [X(2) + w / 2, 152], C.o, 4, { r: 18, bend: -34, head: true }) + mth(X(2) + w / 2 + 26, 286, '1 divides −3', C.o, 25, 'start'));
  return o + fade(s1, link([X(1) + w / 2 - 14, 440], [X(0) + w / 2, 152], LAV, 4, { r: 18, bend: 46, head: true }) + mth(X(0) + w / 2 + 34, 236, '2 divides 2', LAV, 25, 'start'));
}
const RT = [2 * Math.cos(140 * RAD), 2 * Math.cos(260 * RAD), 2 * Math.cos(20 * RAD)];
function ratCubic(u) {
  const p = plane(560, 490, [-2.4, 2.4], [-4.1, 3.9]), f = x => x * x * x - 3 * x - 1, g = go(u, 0.05, 0.18), c = go(u, 0.27, 0.32), v = go(u, 0.41, 0.46), r = go(u, 0.79, 0.84); let o = grid(p) + (g > 0 ? curve(p, f, -2.4, lerp(-2.4, 2.4, g), C.b, 4.5) : '');
  [[1, -3], [-1, 1]].forEach(([x, y]) => { o += fade(v, line(p, x, 0, x, y, C.y, 3, DASH) + dot(p, x, y, C.y, 9) + mth(p.X(x) + 16, p.Y(y) + (y > 0 ? -14 : 30), `/f/(${minus(x)}) = ${minus(y)}`, C.y, 24)) + fade(c, dot(p, x, 0, WH, 8) + mth(p.X(x) + (x > 0 ? 22 : -22), p.Y(0) - 12, minus(x), WH, 24)); });
  return o + fade(r, RT.map((x, i) => dot(p, x, 0, C.o, 10) + mth(p.X(x) + [-14, 14, 14][i], p.Y(0) + [-14, -14, 34][i], minus(x.toFixed(2)), C.o, 23, i ? 'start' : 'end')).join(''));
}
function drawRational(root, step, u) { put(root, '.fig', svg(560, 490, cross([ratBoth, ratCubic], step, u))); }

function gaussMove(u) {
  // the factor 2 of the second bracket moves into the first one
  const a = go(u, 0.27, 0.33), b = go(u, 0.42, 0.48), m1 = go(u, 0.8, 0.92), c = go(u, 0.92, 0.96); let o = fade(a, mth(310, 84, '2/x/^{2} + 5/x/ + 2', C.b, 38));
  o += fade(b, mth(64, 226, '=', C.ink2, 34) + tile(100, 184, 180, '/x/ + ½', C.ink3, 66) + mth(300, 226, '·', C.ink, 34) + tile(320, 184, 200, '2/x/ + 4', C.ink3, 66) + text(544, 224, 'over ℚ', C.ink2, 22, 'start'));
  if (m1 > 0) { const e = [lerp(420, 190, m1), 316 - 34 * Math.sin(Math.PI * m1)]; o += node(e, '· 2', { r: 27, fill: C.y, ring: C.y, ink: DK, size: 25 }) + fade(go(m1, 0, 0.3), path(PX, [[420, 260], [420, 290]], C.y, 3, DASH)); }
  return o + fade(c, mth(64, 424, '=', C.ink2, 34) + tile(100, 382, 180, '2/x/ + 1', C.g, 66) + mth(300, 424, '·', C.ink, 34) + tile(320, 382, 200, '/x/ + 2', C.g, 66) + text(544, 422, 'over ℤ', C.g, 22, 'start'));
}
const EC = [1, 0, 0, 0, -6, 3], EX = i => 26 + 100 * i, EW = 90;
function eisCells(u, k = 0) {
  // the coefficients of x^5 - 6x + 3 under the three tests with p = 3
  const a = go(u, 0.12, 0.2), t1 = go(u, 0.38, 0.43), t2 = go(u, 0.55, 0.6), t3 = go(u, 0.7, 0.75), d = go(u, 0.86, 0.91), T = (x, y, s, c) => text(x, y, s, c, 21, 'middle'); let o = '';
  EC.forEach((v, i) => { const c = i ? C.acc : C.g, f = i ? t2 : t1; o += fade(a, mth(EX(i) + EW / 2, 62, pw(5 - i), C.ink2, 28) + cell(EX(i), 82, EW, 72, v, C.ink, 34)) + fade(f, `<rect x="${EX(i)}" y="82" width="${EW}" height="72" rx="8" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="3"/>`); });
  o += fade(t1, T(EX(0) + EW / 2 + 6, 206, 'not a multiple', C.g) + T(EX(0) + EW / 2 + 6, 232, 'of 3', C.g) + line(PX, EX(0), 172, EX(0) + EW, 172, C.g, 3)) + fade(t2, line(PX, EX(1), 172, EX(5) + EW, 172, C.acc, 3) + T((EX(1) + EX(5) + EW) / 2 - 40, 204, 'multiples of 3', LAV));
  return o + fade(t3, link([EX(5) + EW / 2, 254], [EX(5) + EW / 2, 178], C.g, 4, { r: 2, head: true }) + T(EX(5) + EW / 2 - 8, 286, 'not a multiple', C.g) + T(EX(5) + EW / 2 - 8, 312, 'of 9', C.g)) + fade(d, tile(60, 350, 500, '/x/^{5} − 6/x/ + 3  is irreducible over ' + BB('Q'), C.g, 70));
}
function eisWhy(u) {
  const m3 = go(u, 0.14, 0.22), s = go(u, 0.32, 0.38), z = go(u, 0.6, 0.65), n9 = go(u, 0.78, 0.83), no = go(u, 0.89, 0.94); let o = '';
  EC.forEach((v, i) => { o += mth(EX(i) + EW / 2, 62, pw(5 - i), C.ink2, 28) + (i > 3 ? turn(EX(i), 82, EW, 72, v, 0, m3, C.ink, C.ink3, 34) : i ? turn(EX(i), 82, EW, 72, 0, 0, m3, C.ink, C.ink3, 34) : cell(EX(i), 82, EW, 72, v, C.ink, 34)); }); o += fade(m3, text(310, 186, 'modulo 3', LAV, 22));
  o += fade(s, tile(40, 208, 250, '/g/ = /b//x/^{/k/} + … + /b/_{0}', CY, 62) + tile(330, 208, 250, '/h/ = /c//x/^{/l/} + … + /c/_{0}', PK, 62) + mth(310, 248, '·', C.ink, 34) + mth(165, 306, '/g/ ≡ /b//x/^{/k/}', CY, 27) + mth(455, 306, '/h/ ≡ /c//x/^{/l/}', PK, 27));
  o += fade(z, mth(165, 356, '3 divides /b/_{0}', LAV, 27) + mth(455, 356, '3 divides /c/_{0}', LAV, 27)) + fade(n9, arrow(PX, 200, 374, 264, 410, C.ink3, 3.5) + arrow(PX, 420, 374, 356, 410, C.ink3, 3.5) + mth(310, 440, '9 divides /b/_{0}/c/_{0} = 3', C.ink, 30));
  return o + fade(no, line(PX, 470, 416, 500, 446, C.r, 6) + line(PX, 500, 416, 470, 446, C.r, 6));
}
function drawEisenstein(root, step, u) { put(root, '.fig', svg(640, 480, cross([gaussMove, eisCells, eisWhy], step, u))); }

const MX = i => 60 + 104 * i, MW = 94;
function modReduce(u) {
  const a = go(u, 0.05, 0.1), l = go(u, 0.24, 0.29), m2 = go(u, 0.78, 0.86), v = [1, 10, 0, 7, 1]; let o = fade(a, v.map((z, i) => mth(MX(i) + MW / 2, 62, pw(4 - i), C.ink2, 28) + cell(MX(i), 82, MW, 72, z, '#8fc0fb', 34)).join('')) + fade(l, frame(MX(0), 82, MW, 72, C.g) + text(MX(0) + 2, 196, 'not a multiple of p', C.g, 22, 'start'));
  v.forEach((z, i) => { const y = lerp(82, 290, m2); if (m2 > 0) o += fade(Math.min(1, 4 * m2), turn(MX(i), y, MW, 72, z, z % 2, m2, '#8fc0fb', z % 2 ? WH : C.ink3, 34, '#2a3350')); });
  return o + fade(go(u, 0.76, 0.8), text(320, 254, 'modulo 2', LAV, 23)) + fade(go(u, 0.9, 0.95), mth(320, 416, '/x/^{4} + /x/ + 1   over ' + BB('F') + '_{2}', C.ink, 32));
}
function modCheck(u) {
  const r = go(u, 0.03, 0.08), q = go(u, 0.16, 0.22), ir = go(u, 0.24, 0.29), s = go(u, 0.35, 0.41), d = go(u, 0.47, 0.52), Q = [['/x/^{2}', '/x/ · /x/'], ['/x/^{2} + 1', '(/x/ + 1)^{2}'], ['/x/^{2} + /x/', '/x/(/x/ + 1)'], ['/x/^{2} + /x/ + 1', 'irreducible']]; let o = mth(30, 44, 'modulo 2:  /x/^{4} + /x/ + 1', C.ink, 29, 'start') + fade(r, mth(360, 44, 'no root: 0 ↦ 1,  1 ↦ 1', C.o, 27, 'start'));
  Q.forEach(([a, b], i) => { const x = 30 + 152 * i; o += fade(q, box(x, 78, 140, 92, i > 2 && ir > 0.5 ? C.g : '#66708f', i > 2 && ir > 0.5 ? 0.24 : 0.1, 2.5, 11) + bare(x + 70, 116, a, C.ink, 23) + (i < 3 ? bare(x + 70, 152, b, C.ink2, 20) : fade(ir, text(x + 70, 152, b, C.g, 19)))); });
  const row = (y, v, k) => v.map((z, i) => cell(160 + 90 * i, y, 82, 58, z, z ? WH : C.ink3, 30, k && z !== [1, 0, 0, 1, 1][i] ? '#5a2a3a' : TILE)).join('');
  return o + fade(s, mth(146, 254, '(/x/^{2} + /x/ + 1)^{2}', C.g, 21, 'end') + row(216, [1, 0, 1, 0, 1], 1)) + fade(s, mth(146, 328, '/x/^{4} + /x/ + 1', C.ink, 21, 'end') + row(290, [1, 0, 0, 1, 1], 0)) + fade(d, tile(130, 390, 380, '/f/  is irreducible over ' + BB('Q'), C.g, 62));
}
function drawModp(root, step, u) { put(root, '.fig', svg(650, 480, cross([modReduce, modCheck], step, u))); }

// ---- 4 new fields ----
function quoChains(u) {
  const a = go(u, 0.16, 0.22), b = go(u, 0.5, 0.56), g = go(u, 0.62, 0.68), m1 = go(u, 0.8, 0.86), bx = (x, y, s, c, w = 150) => box(x - w / 2, y - 34, w, 68, c, 0.22, 2.5, 15) + bare(x, y + 10, s, C.ink, 30), L = (x, y0, y1, c = '#4a5268') => line(PX, x, y0, x, y1, c, 4);
  let o = fade(a, mth(160, 36, '/p/ irreducible', C.g, 28) + bx(160, 96, '/F/[/x/]', C.ink3) + L(160, 134, 316, m1 > 0.5 ? C.g : '#4a5268') + bx(160, 350, '(/p/)', C.acc) + text(160, 432, 'quotient: a field', C.g, 23));
  o += fade(b, mth(460, 36, '/p/ = /g//h/', C.y, 28) + bx(460, 96, '/F/[/x/]', C.ink3) + bx(460, 350, '(/p/)', C.acc)) + fade(b * (1 - g), L(460, 134, 316)) + fade(g, L(460, 134, 188) + L(460, 260, 316) + bx(460, 224, '(/g/)', C.y));
  return o + fade(g, text(460, 420, 'not a field:', C.y, 23) + mth(460, 452, '/g/ · /h/ = 0', C.y, 25)) + fade(m1, text(176, 218, 'nothing', C.g, 22, 'start') + text(176, 244, 'between', C.g, 22, 'start'));
}
function quoElements(u) {
  const X = i => [30, 160, 290, 480][i], w = 110, nm = ['/a/_{0}', '/a/_{1}', '/a/_{2}', '/a/_{/n/−1}'], pn = ['1', '/α/', '/α/^{2}', '/α/^{/n/−1}'], a = go(u, 0.05, 0.1), al = go(u, 0.17, 0.22), q = go(u, 0.44, 0.5), z = go(u, 0.61, 0.66), k = go(u, 0.92, 0.96); let o = fade(al, mth(310, 60, '/α/ = /x/ + (/p/)', LAV, 34));
  nm.forEach((s, i) => { o += fade(al, mth(X(i) + w / 2, 134, pn[i], LAV, 29)) + fade(a, cell(X(i), 152, w, 72, s, C.ink, 31)); }); o += fade(a, mth(440, 198, '…', C.ink2, 34)) + fade(q, mth(310, 272, '/n/ coefficients in /F/, in exactly one way', C.ink2, 26));
  return o + fade(z, tile(150, 306, 320, '/p/(/α/) = 0', C.acc, 70)) + fade(go(u, 0.75, 0.8), mth(310, 416, '/p/ has a root in the new field', C.o, 27)) + fade(k, text(310, 454, 'Kronecker’s theorem', LAV, 24, 'middle', 'font-weight="600"'));
}
function drawQuotient(root, step, u) { put(root, '.fig', svg(620, 480, cross([quoChains, quoElements], step, u))); }

const E4 = ['0', '1', '/α/', '/α/+1'], M4 = [[0, 0, 0, 0], [0, 1, 2, 3], [0, 2, 3, 1], [0, 3, 1, 2]];
/** A 4 x 4 multiplication table; f(i, j) tells how far an entry is lit, c its colour. */
function table4(names, T, on, lit, c) {
  const s = 84, q = 90, x0 = 100, y0 = 84; let o = mth(x0 - 46, y0 - 24, '×', C.ink2, 30);
  names.forEach((n, k) => { o += bare(x0 + k * q + s / 2, y0 - 24, n, LAV, 28) + bare(x0 - 48, y0 + k * q + s / 2 + 9, n, LAV, 28); });
  T.forEach((r, i) => r.forEach((v, j) => { const f = lit(i, j); o += fade(on(i, j), cell(x0 + j * q, y0 + i * q, s, s, names[v], i && j ? C.ink : C.ink3, 28) + fade(f, cell(x0 + j * q, y0 + i * q, s, s, names[v], DK, 28, c))); }));
  return o;
}
function fourElements(u) {
  {   // the four remainders, and the reduction of alpha squared
    const e = i => go(u, 0.55 + 0.045 * i, 0.59 + 0.045 * i), t = [go(u, 0.2, 0.26), go(u, 0.36, 0.41), go(u, 0.44, 0.49)], q = go(u, 0.77, 0.82), r = go(u, 0.89, 0.94); let o = fade(t[0], mth(250, 60, '/p/ = /x/^{2} + /x/ + 1', LAV, 34)) + fade(t[1], mth(250, 116, '/p/(0) = 1,   /p/(1) = 3 = 1', C.o, 29)) + fade(t[2], text(250, 158, 'no root: irreducible', C.g, 24));
    E4.forEach((s, i) => { o += fade(e(i), tile(12 + 121 * i, 214, 112, s, C.acc, 82)); }); o += fade(q, mth(250, 372, '/α/^{2} + /α/ + 1 = 0', C.ink, 32)) + fade(r, mth(250, 430, '/α/^{2} = −/α/ − 1 = /α/ + 1', C.ink, 32));
    return o;
  }
}
function drawFour(root, step, u) {
  if (step < 1) { put(root, '.fig', svg(500, 470, fourElements(u))); return; }
  const f = step > 1 ? 1 : go(u, 0.04, 0.09), ex = step > 1 ? 1 : go(u, 0.5, 0.56), ones = step > 1 ? 1 : go(u, 0.63, 0.69);
  let o = fade(step > 1 ? 0 : 1 - go(u, 0, 0.05), fourElements(1)) + fade(f, table4(E4, M4, () => 1, (i, j) => M4[i][j] !== 1 ? 0 : i === 2 && j === 3 ? ex : ones, C.g)); if (step === 1) o += fade(during(u, 0.24, 0.62), frame(100 + 3 * 90, 84 + 2 * 90, 84, 84, WH));
  const Z = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => i * j % 4)), z = go(u, 0.42, 0.48);
  figs(root, svg(500, 470, o), step > 1 ? svg(500, 470, fade(go(u, 0.04, 0.1), table4(['0', '1', '2', '3'], Z, () => 1, (i, j) => i === 2 && j === 2 ? z : 0, C.r)).replace(new RegExp(LAV, 'g'), C.ink2)) : '');
}

const P8 = ['1', '/α/', '/α/^{2}', '/α/ + 1', '/α/^{2} + /α/', '/α/^{2} + /α/ + 1', '/α/^{2} + 1'], W8 = [72, 72, 80, 108, 126, 168, 124];
function drawEight(root, step, u) {
  // the powers of alpha in the field with eight elements, clockwise
  const c = [330, 250], r = 178, at = k => { const a = -Math.PI / 2 + TAU * k / 7; return [c[0] + r * 1.32 * Math.cos(a), c[1] + r * Math.sin(a) + 4]; }, tk = [0.34, 0.42, 0.475, 0.6, 0.76, 0.81, 0.86, 0.91]; let o = '';
  for (let k = 0; k < 7; k++) { const f = go(u, tk[k + 1] - 0.03, tk[k + 1]), a = at(k), b = at(k + 1), d = unit(add(b, a, -1)), hh = 32, cut = (v, k) => Math.min((W8[k % 7] / 2 + 3) / Math.max(1e-6, Math.abs(v[0])), hh / Math.max(1e-6, Math.abs(v[1]))) + 6; o += fade(f, arrow(PX, ...add(a, d, cut(d, k)), ...add(b, d, -cut(d, k + 1)), k > 1 && k !== 3 ? C.y : C.ink3, 4)); }
  for (let k = 0; k < 7; k++) { const f = go(u, tk[k], tk[k] + 0.04), a = at(k), back = k ? 0 : go(u, 0.9, 0.95); o += fade(f, box(a[0] - W8[k] / 2, a[1] - 29, W8[k], 58, back > 0.5 ? C.g : C.acc, 0.25, 2.5, 14) + bare(a[0], a[1] + 9, P8[k], C.ink, 25)); }
  o += mth(c[0], c[1] + 4, '· /α/', LAV, 38) + fade(go(u, 0.9, 0.95), mth(c[0], c[1] + 48, '/α/^{7} = 1', C.g, 30)); put(root, '.fig', svg(660, 480, o));
}

function drawQuestion(root, step, u) {
  const S = space(150, 412, 78, lerp(-34, -26, step < 1 ? 0 : u) * RAD, 20 * RAD); let o = '';
  [0, 1, 2].forEach((k, i) => { const X = 116 + 124 * i, f = step < 1 ? go(u, 0.2, 0.26) : 1; o += fade(f, cell(X, 24, 112, 56, k, C.ink, 28)) + fade(step < 1 ? 0 : go(u, 0.2 + 0.03 * i, 0.24 + 0.03 * i), cell(X, 92, 112, 56, 1, C.o, 28)) + fade(step < 1 ? f : 1 - go(u, 0.2 + 0.03 * i, 0.24 + 0.03 * i), cell(X, 92, 112, 56, '?', C.ink3, 28)); }); o += fade(step < 1 ? go(u, 0.2, 0.26) : 1, mth(96, 62, '/x/', C.ink2, 28, 'end')) + fade(step < 1 ? go(u, 0.2, 0.26) : 1, mth(96, 130, '/p/(/x/)', C.o, 28, 'end'));
  if (step > 0) { const pts = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let d = 0; d < 3; d++) pts.push([a, b, d]); [[0, 1, 2], [1, 0, 2], [2, 0, 1]].forEach(([ax, i, j]) => { for (let m1 = 0; m1 < 3; m1++) for (let n1 = 0; n1 < 3; n1++) { const p0 = [0, 0, 0], p1 = [0, 0, 0]; p0[i] = p1[i] = m1; p0[j] = p1[j] = n1; p1[ax] = 2; o += fade(go(u, 0.68, 0.74), line(PX, ...S(p0), ...S(p1), '#3c4675', 1.6)); } });
    pts.forEach((q, i) => { const e = S(q), f = go(u, 0.68 + 0.006 * i, 0.72 + 0.006 * i); o += fade(f, `<circle cx="${n2(e[0])}" cy="${n2(e[1])}" r="9" fill="${C.acc}" stroke="${C.bg}" stroke-width="2"/>`); }); o += fade(go(u, 0.9, 0.95), mth(446, 304, '3 · 3 · 3', C.ink2, 30) + mth(446, 356, '= 27', C.g, 40)); }
  put(root, '.fig', svg(540, 480, o));
}

const lav = s => R`\textcolor{${LAV}}{${s}}`, FF = R`\mathbb F`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(8, 'Polynomial rings', 'Division, factorisation, and how to build new fields', 'Abstract Algebra'),
    steps: [{ anim: true, say: 'Welcome to this class on polynomial rings. Polynomials behave very much like the integers. You can divide them with remainder, and split them into something like primes. With these primes we will build new fields, such as a field with four elements.' }],
  },
  {
    id: 'poly', chapter: 'Polynomials', draw: drawPoly,
    html: head(1, 'Polynomials') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow" style="height:480px;gap:14px">
        <div data-at="0:0.05">${card(R`Polynomial over a commutative ring R`, M(R`f = a_nx^n + \dots + a_1x + a_0`) + `<p class="center">${m(R`a_i \in R, \quad f \in R[x]`)}</p>`)}</div>
        <div data-at="0:0.56">${M(R`a_n \neq 0: \quad \deg f = n`)}</div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.81">${card('Over an integral domain', M(R`\deg(fg) = \deg f + \deg g`) + `<p class="center soft small">for ${m('f, g')} not zero: ${m(R`a_mb_n \neq 0`)}</p>`, 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.22">${card('ℤ₄ has zero divisors', M(R`(2x + 1)^2 = 4x^2 + 4x + 1 = 1`, 23), 'warn')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.77"><p class="center">From now on: coefficients in a field ${m('F')}</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'A polynomial is a list of coefficients from a commutative ring. The letter x is only a symbol. The highest power with a non-zero coefficient gives the degree. If this leading coefficient is one, the polynomial is called monic.' },
      { anim: true, say: 'To multiply, take every coefficient of one times every coefficient of the other. Products on the same diagonal have the same power of x, so add them. The product of the two leading terms stands alone. So over an integral domain, the degrees add up.' },
      { anim: true, say: 'Over Z mod four, this can fail. Two x plus one, squared, is four x squared plus four x plus one. But four is zero, so only one remains. From now on, our coefficients come from a field F.' },
    ],
  },
  {
    id: 'division', chapter: 'Division with remainder', draw: drawDivision,
    html: head(1, 'Division with remainder') + `<div class="cols"><div class="col" style="width:650px"><div class="fig"></div></div><div class="col grow" style="height:500px">
        <div data-at="0:0.15">${M(R`17 = 3\cdot 5 + 2, \quad 2 < 5`, 25)}</div>
        <div data-at="0:0.34">${card('Theorem · division with remainder', `<p class="center">${m(R`f, g \in F[x], \; g \neq 0`)}</p>` + M(R`f = q\,g + r`, 28) + `<p class="center">${m('q, r')} unique</p><p class="center" data-at="0:0.79">${m(R`r = 0 \;\text{ or }\; \deg r < \deg g`)}</p>`, 'thm')}</div>
        <div data-s="2"><div data-at="2:0.05">${M(R`\mathbb Q: \quad q = x^2 + 2x - 3, \quad ${col(C.o, 'r = 8 - x')}`, 23)}</div></div>
        <div data-s="2"><div data-at="2:0.82">${M(R`\mathbb F_5: \quad q = x^2 + 2x + 2, \quad ${col(C.o, 'r = 4x + 3')}`, 23)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Over a field, there is division with remainder, as for the integers. If g is not zero, then f is q times g plus r, with unique q and r, where r is zero, or has smaller degree than g.' },
      { anim: true, say: 'It is ordinary long division. The first quotient term is x squared: subtract x squared times g, and the leading term disappears. The next term is two x. The last one is minus three. The rest has degree one, smaller than two, so we stop.' },
      { anim: true, say: 'The quotient is x squared plus two x minus three, and the remainder is minus x plus eight. Over the field F five, the same calculation works: just reduce modulo five.' },
    ],
  },
  {
    id: 'roots', chapter: 'Roots and linear factors', draw: drawRoots,
    html: head(1, 'Roots and linear factors') + `<div class="cols"><div class="col" style="width:580px"><div class="fig"></div></div><div class="col grow" style="height:490px">
        <div data-at="0:0.04">${M(R`f = q\cdot(x - c) + ${col(C.o, 'r')}`, 27)}</div>
        <div data-u="1"><div data-at="0:0.34"><div class="readout"><div><span>${m('c')}</span><b class="rd-c"></b></div><div><span style="color:${C.o}">remainder ${m('r = f(c)')}</span><em class="rd-r"></em></div></div></div></div>
        <div data-at="0:0.74">${card('Theorem', M(R`f(c) = 0 \iff (x - c) \text{ divides } f`, 24), 'thm')}</div>
        <div data-s="1" data-u="2" data-gone>${M(R`f = \underset{${col(C.o, '1')}}{(x - 1)}\,\underset{${col(C.o, '-1')}}{(x + 1)}\,\underset{${col(C.o, '2')}}{(x - 2)}`)}</div>
        <div data-s="1"><div data-at="1:0.38">${card('Corollary', `<p class="center">degree ${m('n')} over a field: at most ${m('n')} roots</p>`, 'ok')}</div></div>
        <div data-s="2">${card('Warning · not in every ring', `<p class="center">${m('x^2 - 1')} has four roots in ${m(R`\mathbb Z_8`)}</p>`, 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now divide by x minus c. The remainder is a constant. Put in x equals c: the quotient term is zero, and the remainder is f of c. So c is a root exactly when x minus c divides f.' },
      { anim: true, say: 'Every root gives a linear factor, and each factor uses up one degree. So a polynomial of degree n over a field has at most n roots. This cubic has three roots, and then only a constant is left.' },
      { anim: true, say: 'A common mistake is to use this rule in every ring. Modulo eight, x squared minus one has four roots: one, three, five and seven. The rule fails, because Z mod eight has zero divisors.' },
    ],
  },
  {
    id: 'euclid', chapter: 'Greatest common divisors', draw: drawEuclid,
    html: head(1, 'Greatest common divisors') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="height:490px;gap:8px">
        <div data-at="0:0.04">${M(R`\begin{aligned}${col(C.b, 'f')} &= x^3 - 2x^2 - x + 2\\ ${col(CY, 'g')} &= x^3 - x^2 - 4x + 4\end{aligned}`, 23)}</div>
        <div style="height:196px"><div data-u="1" data-gone><div data-at="0:0.17">${card('Euclid’s algorithm', `<div>${M(R`f = 1\cdot g + ${col(C.o, '(-x^2 + 3x - 2)')}`, 23)}</div><div data-at="0:0.26">${M(R`g = (-x - 2)${col(C.o, '(-x^2 + 3x - 2)')} + 0`, 23)}</div>`)}</div></div><div data-s="1" data-gone><div data-at="1:0.05">${card('The ideal they generate', M(R`(f, g) = \{\,uf + vg\,\}`, 25) + `<div data-at="1:0.58">${M(R`(f, g) = (${lav('d')}), \quad ${lav('d')} = g - f`, 25)}</div>`)}</div></div></div>
        <div data-at="0:0.62">${M(R`${lav('d')} = \gcd(f, g) = ${lav('x^2 - 3x + 2')}`)}</div>
        <div data-s="1"><div data-at="1:0.76">${card('Theorem', `<p class="center">Every ideal of ${m('F[x]')} is principal.</p>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Euclid\'s algorithm works, too. Divide f by g, and then g by the remainder. The last remainder that is not zero, made monic, is the greatest common divisor. Here it is x squared minus three x plus two. Its roots, one and two, are the common roots of f and g.' },
      { anim: true, say: 'Behind this is an ideal. All combinations of f and g form one, and d is a non-zero element of smallest degree. Division shows that all the others are multiples of d. In the same way, every ideal of F x is principal.' },
    ],
  },
  {
    id: 'irred', chapter: 'Irreducible polynomials', draw: drawIrred,
    html: head(2, 'Irreducible polynomials') + `<div class="cols"><div class="col" style="width:570px"><div class="fig"></div></div><div class="col grow" style="height:490px">
        <div data-at="0:0.13">${card('Irreducible over F', `<p>${m('f')} is not constant, and not a product ${m('gh')} with ${m(R`g, h \in F[x]`)} of smaller degree</p>`, 'thm')}</div>
        <div data-u="1"><div data-at="0:0.62">${M(R`x^2 - 2 \;\text{ irreducible over } \mathbb Q`)}</div></div>
        <div data-u="1"><div data-at="0:0.86">${M(R`x^2 - 2 = (x - \sqrt2)(x + \sqrt2) \;\text{ over } \mathbb R`, 23)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.68">${card('Degree 2 or 3', `<p class="center">irreducible over ${m('F')} ${m(R`\iff`)} no root in ${m('F')}</p>`, 'ok')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.38">${card('Warning · degree 4', M('x^4 + 4 = (x^2 + 2x + 2)(x^2 - 2x + 2)', 22) + '<p class="center soft small">no real root</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What are the primes here? A non-constant polynomial is irreducible over F, if it is not a product of two polynomials over F of smaller degree. This depends on the field. Over Q, x squared minus two is irreducible. Over R, it splits, because R contains the square root of two.' },
      { anim: true, say: 'For degree two or three, there is a quick test. If such a polynomial splits, one factor has degree one. So it is irreducible exactly when it has no root in F.' },
      { anim: true, say: 'For degree four, this is not enough. x to the fourth plus four has no real root, but it is a product of two quadratics.' },
    ],
  },
  {
    id: 'fields', chapter: 'One polynomial, five fields', draw: drawFields,
    html: head(2, 'One polynomial, five fields') + `<div class="cols" style="gap:32px"><div class="col" style="width:700px"><div class="fig"></div></div><div class="col grow" style="height:480px">
        <div data-at="0:0.04">${card('Theorem · unique factorisation', M(R`f = c\,p_1p_2\cdots p_k`, 27) + `<p class="center small">${m(R`c \in F`)} not zero; ${m('p_i')} monic and irreducible; unique up to order</p>`, 'thm')}</div>
        <div data-s="1">${M(R`x^4 - 1 = (x - 1)(x + 1)(x^2 + 1)`, 22)}</div>
        <div data-s="1"><div data-at="1:0.47">${M(R`\mathbb C: \quad i^2 = -1`, 24)}</div></div>
        <div data-s="1"><div data-at="1:0.82">${M(R`\mathbb F_5: \quad 2^2 = 4 = -1`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Every non-constant polynomial over a field is a constant times monic irreducible factors. Apart from their order, these factors are unique. This is like prime factorisation. But the factors depend on the field.' },
      { anim: true, say: 'Take x to the fourth minus one. Over Q and over R, the factor x squared plus one is irreducible. Over C, it splits, with the roots i and minus i. Over F three, it does not split. But over F five, two squared is minus one, so it splits again.' },
    ],
  },
  {
    id: 'rational', chapter: 'Rational roots', draw: drawRational,
    html: head(3, 'Rational roots') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="height:490px">
        <div data-at="0:0.42">${card('Theorem', `<p>Integer coefficients, ${m(R`f(\tfrac rs) = 0`)}, lowest terms:</p><div data-at="0:0.76">${M(R`${col(C.o, 'r')} \mid a_0, \qquad ${lav('s')} \mid a_n`, 27)}</div>`, 'thm')}</div>
        <div data-u="1"><div data-at="0:0.48">${M(R`2x^2 + 5x - 3 = (2x - 1)(x + 3)`, 24)}</div></div>
        <div data-s="1" data-gone>${M(R`f = x^3 - 3x - 1`, 27)}</div>
        <div data-s="1" data-gone><div data-at="1:0.27">${M(R`\text{rational root: only } \pm1 \text{ possible}`, 23)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.56">${card('Degree 3, no rational root', `<p class="center">irreducible over ${m(R`\mathbb Q`)}</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'How can we show that a polynomial is irreducible over Q? First, look for rational roots. Let the coefficients be integers, and write a root as r over s in lowest terms. Then r divides the constant term, and s divides the leading coefficient.' },
      { anim: true, say: 'Take x cubed minus three x minus one. Only one and minus one are possible, and neither is a root. The degree is three, so this polynomial is irreducible over Q. It has three real roots, but none is rational.' },
    ],
  },
  {
    id: 'eisenstein', chapter: 'Eisenstein’s criterion', draw: drawEisenstein,
    html: head(3, 'Eisenstein’s criterion') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow" style="height:480px">
        <div data-at="0:0.05">${card('Gauss’s lemma', `<p>${m(R`f \in \mathbb Z[x]`)} splits over ${m(R`\mathbb Q`)}: then it also splits in ${m(R`\mathbb Z[x]`)}, with the same degrees.</p>`, 'thm')}</div>
        <div data-s="1">${card('Eisenstein’s criterion', `<p>${m(R`f \in \mathbb Z[x]`)}, ${m('p')} a prime:</p>` + M(R`p \nmid a_n, \quad p \mid a_{n-1}, \dots, a_0, \quad p^2 \nmid a_0`, 22) + `<p>Then ${m('f')} is irreducible over ${m(R`\mathbb Q`)}.</p>`, 'thm')}</div>
        <div data-s="2"><div data-at="2:0.32">${M(R`k, l \ge 1, \quad k + l = 5`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'For higher degrees, Gauss\'s lemma helps. If a polynomial with integer coefficients splits over Q, then it also splits into integer polynomials of the same degrees. Move a constant from one factor to the other.' },
      { anim: true, say: 'Now Eisenstein\'s criterion, for x to the fifth minus six x plus three, and the prime three. Three does not divide the leading coefficient. Three divides all the others. And nine does not divide the constant term. So the polynomial is irreducible over Q.' },
      { anim: true, say: 'Why? Modulo three, only x to the fifth remains. If there were two factors, each would become a constant times a positive power of x. So both constant terms would be divisible by three, and their product by nine. But the constant term is only three.' },
    ],
  },
  {
    id: 'modp', chapter: 'Reduction modulo a prime', draw: drawModp,
    html: head(3, 'Reduction modulo a prime') + `<div class="cols"><div class="col" style="width:650px"><div class="fig"></div></div><div class="col grow" style="height:480px">
        <div data-at="0:0.05">${card('The test modulo a prime', `<p>${m(R`f \in \mathbb Z[x]`)}, ${m(R`p \nmid a_n`)}:</p><p data-at="0:0.38" style="margin-top:8px">${m(R`\bar f`)} irreducible over ${m(R`\mathbb F_p`)}<br>${m(R`\Longrightarrow`)} ${m('f')} irreducible over ${m(R`\mathbb Q`)}</p>`, 'thm')}</div>
        <div>${M(R`f = x^4 + 10x^3 + 7x + 1`, 24)}</div>
        <div data-s="1"><div data-at="1:0.62">${card('Warning · not the other way', `<p>${m('x^4 + 1')} is irreducible over ${m(R`\mathbb Q`)}, but reducible modulo every prime.</p>` + M(R`x^4 + 1 = (x + 1)^4 \text{ over } \mathbb F_2`, 22), 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Another test is to reduce modulo a prime, which must not divide the leading coefficient. If the result is irreducible over F p, then the polynomial is irreducible over Q. Here, modulo two, we get x to the fourth plus x plus one.' },
      { anim: true, say: 'It has no root in F two. The only irreducible quadratic there is x squared plus x plus one, and its square is different. So our polynomial is irreducible. But if the test fails, you know nothing: x to the fourth plus one is irreducible over Q, and reducible modulo every prime.' },
    ],
  },
  {
    id: 'quotient', chapter: 'Fields from polynomials', draw: drawQuotient,
    html: head(4, 'Fields from polynomials') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow" style="height:480px">
        <div data-at="0:0.18">${card('Theorem', M(R`F[x]/(${lav('p')}) \text{ is a field}`) + M(R`\iff ${lav('p')} \text{ is irreducible over } F`), 'thm')}</div>
        <div data-s="1"><div data-at="1:0.3">${card('The elements', `<p class="center small">${m(R`\deg p = n`)}:</p>` + M(R`a_0 + a_1${lav(R`\alpha`)} + \dots + a_{n-1}${lav(R`\alpha`)}^{n-1}`, 23) + `<p class="center soft small">${m('F')} with ${m('q')} elements: a field with ${m('q^n')} elements</p>`)}</div></div>
        <div data-s="1"><div data-at="1:0.75">${M(R`\mathbb R[x]/(x^2 + 1) \cong \mathbb C`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now we build fields. The quotient of F x by the ideal of p is a field exactly when p is irreducible. The reason: a larger ideal would be generated by a divisor of p. So if p is irreducible, its ideal is maximal.' },
      { anim: true, say: 'The elements are the remainders. Let alpha be the class of x. If p has degree n, every element is a polynomial in alpha of degree less than n, in exactly one way. And p of alpha is zero. So in this larger field, p has a root. This is Kronecker\'s theorem.' },
    ],
  },
  {
    id: 'four', chapter: 'A field with four elements', draw: drawFour,
    html: head(4, 'A field with four elements') + `<div class="cols" style="gap:60px"><div class="col" style="width:500px"><div class="fig"></div><p class="center soft small" data-s="1" style="margin-top:8px">${m(R`\mathbb F_4`)}<span data-at="2:0.72" style="position:absolute">: &nbsp;${m('1 + 1 = 0')}</span></p></div>
        <div data-u="2" class="col grow"><div>${card('Construction', M(R`\mathbb F_4 = \mathbb F_2[x]/(x^2 + x + 1)`), 'thm')}</div><div data-at="0:0.5">${M(R`\{0,\; 1,\; ${lav(R`\alpha`)},\; ${lav(R`\alpha`)} + 1\}`)}</div><div data-at="0:0.8">${card('Rules', M(R`1 + 1 = 0, \qquad ${lav(R`\alpha`)}^2 = ${lav(R`\alpha`)} + 1`))}</div>
          <div data-s="1"><div data-at="1:0.24">${M(R`${lav(R`\alpha`)}(${lav(R`\alpha`)} + 1) = ${lav(R`\alpha`)}^2 + ${lav(R`\alpha`)} = 2${lav(R`\alpha`)} + 1 = ${col(C.g, '1')}`, 24)}</div></div></div>
        <div data-s="2" data-gone class="col" style="width:500px"><div class="fig"></div><p class="center soft small" style="margin-top:8px">${m(R`\mathbb Z_4`)}: &nbsp;<span style="color:${C.r}">${m(R`2\cdot 2 = 0`)}</span>, not a field</p></div></div>`,
    steps: [
      { anim: true, say: 'Let us build a field with four elements. Over F two, x squared plus x plus one has no root, so it is irreducible. The remainders are zero, one, alpha, and alpha plus one. And alpha squared is alpha plus one, because minus one equals one.' },
      { anim: true, say: 'Here is the multiplication table. For example, alpha times alpha plus one is alpha squared plus alpha, and that is one. Every non-zero row contains a one. So every non-zero element has an inverse.' },
      { anim: true, say: 'This is not Z mod four. There, two times two is zero, so it is not a field. And in our field, one plus one is zero.' },
    ],
  },
  {
    id: 'eight', chapter: 'A field with eight elements', draw: drawEight,
    html: head(4, 'A field with eight elements') + `<div class="cols"><div class="col" style="width:660px"><div class="fig"></div></div><div class="col grow">
        ${card('Construction', M(R`\mathbb F_8 = \mathbb F_2[x]/(x^3 + x + 1)`) + `<p class="center soft small">degree 3, no root in ${m(R`\mathbb F_2`)}: irreducible</p>`, 'thm')}
        <div data-at="0:0.56">${M(col(C.y, R`\alpha^3 = \alpha + 1`), 30)}</div>
        <div data-at="0:0.8">${card('The non-zero elements', `<p>powers of ${m(R`\alpha`)}: a cyclic group of order 7</p>`, 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Over F two, x cubed plus x plus one has no root, so it gives a field with eight elements. Start with one, and keep multiplying by alpha. Whenever alpha cubed appears, replace it by alpha plus one. After seven steps, we have met every non-zero element, and are back at one.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', M(R`\mathbb F_3[x]/(x^3 + 2x + 1)`) + '<p class="center">Is it a field? How many elements does it have?</p>')}
        <div data-s="1"><div data-at="1:0.05">${M(R`p(0) = 1, \quad p(1) = 4 = 1, \quad p(2) = 13 = 1`, 23)}</div></div>
        <div data-s="1"><div data-at="1:0.42">${M(R`\text{degree } 3, \text{ no root} \;\Longrightarrow\; \text{irreducible}`, 23)}</div></div>
        <div data-s="1"><div data-at="1:0.66">${card('Answer', M(R`a_0 + a_1${lav(R`\alpha`)} + a_2${lav(R`\alpha`)}^2`, 24) + `<p class="center">a field with ${m('3^3 = 27')} elements</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. Over F three, take x cubed plus two x plus one. Is the quotient a field? How many elements does it have? Pause the video to try it.' },
      { anim: true, say: 'Put in zero, one and two. The value is one each time, so there is no root. A cubic without a root is irreducible, so the quotient is a field. Its elements have three coefficients, with three choices for each. That makes twenty-seven.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`f = q\,g + r, \qquad r = 0 \;\text{ or }\; \deg r < \deg g`)}<p>At most ${m('n')} roots in degree ${m('n')}; every ideal of ${m('F[x]')} is principal; factorisation is unique.</p></div>
        <div data-s="1" class="card">${M(R`p \text{ prime}, \quad p \nmid a_n, \quad p \mid a_{n-1}, \dots, a_0, \quad p^2 \nmid a_0 \;\Longrightarrow\; \text{irreducible over } \mathbb Q`)}<p>Also: no rational root (degree 2 or 3), or irreducible modulo a prime ${m(R`p \nmid a_n`)}.</p></div>
        <div data-s="2" class="card">${M(R`p \text{ irreducible} \iff F[x]/(p) \text{ is a field}`)}<p>In this field, ${m('p')} has the root ${m(R`\alpha`)}: &nbsp;${m(R`\mathbb C, \; \mathbb F_4, \; \mathbb F_8, \; \mathbb F_{27}`)}</p></div></div>`,
    steps: [
      { say: 'Let us sum up. Over a field, polynomials have division with remainder. So a polynomial of degree n has at most n roots, every ideal is principal, and factorisation is unique.' },
      { say: 'Over Q, test for rational roots in degree two and three, use Eisenstein\'s criterion, or reduce modulo a prime.' },
      { say: 'And if p is irreducible, F x modulo p is a field in which p has a root. The last class of this course studies such field extensions, and the symmetries of the roots: Galwah theory. Thank you for watching.' },
    ],
  },
];
SCENES.spelt = { 'F x': 'F[x]' };
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/abstract-algebra/polynomials'] = { scenes: SCENES, ...{"duration":506.4,"steps":[{"scene":0,"step":0,"start":0.0,"end":15.4},{"scene":1,"step":0,"start":15.4,"end":29.5},{"scene":1,"step":1,"start":29.5,"end":44.7333},{"scene":1,"step":2,"start":44.7333,"end":59.7333},{"scene":2,"step":0,"start":59.7333,"end":72.2333},{"scene":2,"step":1,"start":72.2333,"end":89.1667},{"scene":2,"step":2,"start":89.1667,"end":100.2},{"scene":3,"step":0,"start":100.2,"end":114.2},{"scene":3,"step":1,"start":114.2,"end":126.4333},{"scene":3,"step":2,"start":126.4333,"end":139.5333},{"scene":4,"step":0,"start":139.5333,"end":158.1667},{"scene":4,"step":1,"start":158.1667,"end":173.0333},{"scene":5,"step":0,"start":173.0333,"end":191.8333},{"scene":5,"step":1,"start":191.8333,"end":202.4},{"scene":5,"step":2,"start":202.4,"end":210.3},{"scene":6,"step":0,"start":210.3,"end":224.0},{"scene":6,"step":1,"start":224.0,"end":242.1667},{"scene":7,"step":0,"start":242.1667,"end":258.3},{"scene":7,"step":1,"start":258.3,"end":273.4},{"scene":8,"step":0,"start":273.4,"end":286.5667},{"scene":8,"step":1,"start":286.5667,"end":303.5667},{"scene":8,"step":2,"start":303.5667,"end":320.4333},{"scene":9,"step":0,"start":320.4333,"end":334.9333},{"scene":9,"step":1,"start":334.9333,"end":352.9},{"scene":10,"step":0,"start":352.9,"end":368.2333},{"scene":10,"step":1,"start":368.2333,"end":386.5667},{"scene":11,"step":0,"start":386.5667,"end":402.9667},{"scene":11,"step":1,"start":402.9667,"end":416.7667},{"scene":11,"step":2,"start":416.7667,"end":426.4333},{"scene":12,"step":0,"start":426.4333,"end":444.3333},{"scene":13,"step":0,"start":444.3333,"end":456.6333},{"scene":13,"step":1,"start":456.6333,"end":473.2},{"scene":14,"step":0,"start":473.2,"end":484.7667},{"scene":14,"step":1,"start":484.7667,"end":491.8667},{"scene":14,"step":2,"start":491.8667,"end":506.4}],"cues":[[0.3,3.31,"Welcome to this class on polynomial rings."],[3.31,6.6,"Polynomials behave very much like the integers."],[6.6,10.88,"You can divide them with remainder, and split them into something like primes."],[10.88,15.4,"With these primes we will build new fields, such as a field with four elements."],[15.7,19.44,"A polynomial is a list of coefficients from a commutative ring."],[19.44,21.9,"The letter x is only a symbol."],[21.9,25.65,"The highest power with a non-zero coefficient gives the degree."],[25.65,29.5,"If this leading coefficient is one, the polynomial is called monic."],[29.8,34.41,"To multiply, take every coefficient of one times every coefficient of the other."],[34.41,38.65,"Products on the same diagonal have the same power of x, so add them."],[38.65,41.79,"The product of the two leading terms stands alone."],[41.79,44.73,"So over an integral domain, the degrees add up."],[45.03,47.88,"Over Z mod four, this can fail."],[47.88,52.82,"Two x plus one, squared, is four x squared plus four x plus one."],[52.82,56.21,"But four is zero, so only one remains."],[56.21,59.73,"From now on, our coefficients come from a field F."],[60.03,64.08,"Over a field, there is division with remainder, as for the integers."],[64.08,72.23,"If g is not zero, then f is q times g plus r, with unique q and r, where r is zero, or has smaller degree than g."],[72.53,74.76,"It is ordinary long division."],[74.76,80.95,"The first quotient term is x squared: subtract x squared times g, and the leading term disappears."],[80.95,83.2,"The next term is two x."],[83.2,85.72,"The last one is minus three."],[85.72,89.17,"The rest has degree one, smaller than two, so we stop."],[89.47,95.02,"The quotient is x squared plus two x minus three, and the remainder is minus x plus eight."],[95.02,100.2,"Over the field F five, the same calculation works: just reduce modulo five."],[100.5,103.12,"Now divide by x minus c."],[103.12,105.34,"The remainder is a constant."],[105.34,110.54,"Put in x equals c: the quotient term is zero, and the remainder is f of c."],[110.54,114.2,"So c is a root exactly when x minus c divides f."],[114.5,118.68,"Every root gives a linear factor, and each factor uses up one degree."],[118.68,122.95,"So a polynomial of degree n over a field has at most n roots."],[122.95,126.43,"This cubic has three roots, and then only a constant is left."],[126.73,129.95,"A common mistake is to use this rule in every ring."],[129.95,135.68,"Modulo eight, x squared minus one has four roots: one, three, five and seven."],[135.68,139.53,"The rule fails, because Z mod eight has zero divisors."],[139.83,142.54,"Euclid's algorithm works, too."],[142.54,146.11,"Divide f by g, and then g by the remainder."],[146.11,151.11,"The last remainder that is not zero, made monic, is the greatest common divisor."],[151.11,154.56,"Here it is x squared minus three x plus two."],[154.56,158.17,"Its roots, one and two, are the common roots of f and g."],[158.47,160.59,"Behind this is an ideal."],[160.59,166.22,"All combinations of f and g form one, and d is a non-zero element of smallest degree."],[166.22,169.57,"Division shows that all the others are multiples of d."],[169.57,173.03,"In the same way, every ideal of F[x] is principal."],[173.33,175.22,"What are the primes here?"],[175.22,182.22,"A non-constant polynomial is irreducible over F, if it is not a product of two polynomials over F of smaller degree."],[182.22,184.35,"This depends on the field."],[184.35,188.0,"Over Q, x squared minus two is irreducible."],[188.0,191.83,"Over R, it splits, because R contains the square root of two."],[192.13,195.33,"For degree two or three, there is a quick test."],[195.33,199.1,"If such a polynomial splits, one factor has degree one."],[199.1,202.4,"So it is irreducible exactly when it has no root in F."],[202.7,205.46,"For degree four, this is not enough."],[205.46,210.3,"x to the fourth plus four has no real root, but it is a product of two quadratics."],[210.6,215.93,"Every non-constant polynomial over a field is a constant times monic irreducible factors."],[215.93,219.2,"Apart from their order, these factors are unique."],[219.2,221.77,"This is like prime factorisation."],[221.77,224.0,"But the factors depend on the field."],[224.3,226.75,"Take x to the fourth minus one."],[226.75,231.36,"Over Q and over R, the factor x squared plus one is irreducible."],[231.36,235.02,"Over C, it splits, with the roots i and minus i."],[235.02,237.72,"Over F three, it does not split."],[237.72,242.17,"But over F five, two squared is minus one, so it splits again."],[242.47,246.37,"How can we show that a polynomial is irreducible over Q?"],[246.37,249.01,"First, look for rational roots."],[249.01,254.09,"Let the coefficients be integers, and write a root as r over s in lowest terms."],[254.09,258.3,"Then r divides the constant term, and s divides the leading coefficient."],[258.6,261.77,"Take x cubed minus three x minus one."],[261.77,265.81,"Only one and minus one are possible, and neither is a root."],[265.81,270.15,"The degree is three, so this polynomial is irreducible over Q."],[270.15,273.4,"It has three real roots, but none is rational."],[273.7,276.81,"For higher degrees, Gauss's lemma helps."],[276.81,284.03,"If a polynomial with integer coefficients splits over Q, then it also splits into integer polynomials of the same degrees."],[284.03,286.57,"Move a constant from one factor to the other."],[286.87,292.56,"Now Eisenstein's criterion, for x to the fifth minus six x plus three, and the prime three."],[292.56,295.57,"Three does not divide the leading coefficient."],[295.57,297.81,"Three divides all the others."],[297.81,300.75,"And nine does not divide the constant term."],[300.75,303.57,"So the polynomial is irreducible over Q."],[303.87,305.13,"Why?"],[305.13,308.54,"Modulo three, only x to the fifth remains."],[308.54,313.37,"If there were two factors, each would become a constant times a positive power of x."],[313.37,317.97,"So both constant terms would be divisible by three, and their product by nine."],[317.97,320.43,"But the constant term is only three."],[320.73,325.76,"Another test is to reduce modulo a prime, which must not divide the leading coefficient."],[325.76,331.16,"If the result is irreducible over F p, then the polynomial is irreducible over Q."],[331.16,334.93,"Here, modulo two, we get x to the fourth plus x plus one."],[335.23,337.47,"It has no root in F two."],[337.47,343.07,"The only irreducible quadratic there is x squared plus x plus one, and its square is different."],[343.07,345.82,"So our polynomial is irreducible."],[345.82,352.9,"But if the test fails, you know nothing: x to the fourth plus one is irreducible over Q, and reducible modulo every prime."],[353.2,355.17,"Now we build fields."],[355.17,360.37,"The quotient of F[x] by the ideal of p is a field exactly when p is irreducible."],[360.37,364.84,"The reason: a larger ideal would be generated by a divisor of p."],[364.84,368.23,"So if p is irreducible, its ideal is maximal."],[368.53,370.73,"The elements are the remainders."],[370.73,373.05,"Let alpha be the class of x."],[373.05,379.27,"If p has degree n, every element is a polynomial in alpha of degree less than n, in exactly one way."],[379.27,381.53,"And p of alpha is zero."],[381.53,384.66,"So in this larger field, p has a root."],[384.66,386.57,"This is Kronecker's theorem."],[386.87,389.58,"Let us build a field with four elements."],[389.58,394.73,"Over F two, x squared plus x plus one has no root, so it is irreducible."],[394.73,399.04,"The remainders are zero, one, alpha, and alpha plus one."],[399.04,402.97,"And alpha squared is alpha plus one, because minus one equals one."],[403.27,405.72,"Here is the multiplication table."],[405.72,411.2,"For example, alpha times alpha plus one is alpha squared plus alpha, and that is one."],[411.2,414.04,"Every non-zero row contains a one."],[414.04,416.77,"So every non-zero element has an inverse."],[417.07,419.27,"This is not Z mod four."],[419.27,423.31,"There, two times two is zero, so it is not a field."],[423.31,426.43,"And in our field, one plus one is zero."],[426.73,432.46,"Over F two, x cubed plus x plus one has no root, so it gives a field with eight elements."],[432.46,435.87,"Start with one, and keep multiplying by alpha."],[435.87,439.92,"Whenever alpha cubed appears, replace it by alpha plus one."],[439.92,444.33,"After seven steps, we have met every non-zero element, and are back at one."],[444.63,446.43,"Here is one for you."],[446.43,450.35,"Over F three, take x cubed plus two x plus one."],[450.35,452.36,"Is the quotient a field?"],[452.36,454.78,"How many elements does it have?"],[454.78,456.63,"Pause the video to try it."],[456.93,459.72,"Put in zero, one and two."],[459.72,463.26,"The value is one each time, so there is no root."],[463.26,467.45,"A cubic without a root is irreducible, so the quotient is a field."],[467.45,471.34,"Its elements have three coefficients, with three choices for each."],[471.34,473.2,"That makes twenty-seven."],[473.5,475.07,"Let us sum up."],[475.07,478.64,"Over a field, polynomials have division with remainder."],[478.64,484.77,"So a polynomial of degree n has at most n roots, every ideal is principal, and factorisation is unique."],[485.07,491.87,"Over Q, test for rational roots in degree two and three, use Eisenstein's criterion, or reduce modulo a prime."],[492.17,497.26,"And if p is irreducible, F[x] modulo p is a field in which p has a root."],[497.26,503.36,"The last class of this course studies such field extensions, and the symmetries of the roots: Galois theory."],[503.36,505.14,"Thank you for watching."]]} };
})();
