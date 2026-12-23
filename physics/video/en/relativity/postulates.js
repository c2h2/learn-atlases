/* Made by /videos/classes/build.py from kit.js and scenes/physics/relativity/postulates.js: change those, not this file. */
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

/* Class video for physics/relativity/postulates: the scenes, their narration and their drawings.
 * Colours: blue belongs to the frame S, green to the frame S', yellow to light, orange to the event or particle that is
 * watched, red to what is wrong. S' moves in the positive x direction of S. On a map, one unit of x and one unit of ct
 * have the same length, so light runs at 45 degrees. fwd(b) and inv(b) are the Lorentz transformation for v = b c and
 * its inverse, for the pair (x, ct). data-at="k:a" fades an element in at the moment u = a of step k; the ranges of go()
 * are the places of the phrases in work/physics/relativity/postulates/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const S0 = C.b, S1 = C.g, OBJ = C.o, LIGHT = C.y;
const op = f => `opacity="${n2(f)}"`;
const fade = (f, o) => f <= 0 ? '' : f >= 1 ? o : `<g ${op(f)}>${o}</g>`;
const from = (step, k, u, a, d = 0.05) => step > k ? 1 : step < k ? 0 : go(u, a, a + d);   // 0 before u = a of step k, then 1
const halo = `paint-order="stroke" stroke="${C.bg}" stroke-width="7" stroke-linejoin="round"`;
const tag = (s, c, x = 18, anchor = 'start') => text(x, 32, s, c, 21, anchor, `font-weight="600" ${halo}`);
const gam = b => 1 / Math.sqrt(1 - b * b), fwd = (b, k = gam(b)) => [[k, -k * b], [-k * b, k]], inv = b => fwd(-b);
/** Runs of a movement inside a step: [how far the run has come, 0 to 1; how visible it is]. It fades before the next run begins. */
const cycle = (u, runs) => { const i = Math.max(0, runs.findIndex((q, k) => !runs[k + 1] || u < runs[k + 1][0])), n = runs[i + 1]; return [seg(u, ...runs[i]), n ? 1 - go(u, Math.max(runs[i][1], n[0] - 0.03), n[0] - 0.003) : 1]; };
const star = (x, y, r, c) => { const q = []; for (let k = 0; k < 16; k++) { const a = k * TAU / 16, s = k % 2 ? r * 0.42 : r; q.push([x + s * Math.cos(a), y + s * Math.sin(a)]); } return area(PX, q, c); };
/** A plane with one scale for both axes: x from xr[0] to xr[1], upwards from y0. */
const even = (w, h, xr, y0) => plane(w, h, xr, [y0, y0 + h * (xr[1] - xr[0]) / w]);
/** The lines of a grid that the matrix N carries into the plane p; f is their strength. The lines through 0 are drawn thicker. */
function lattice(p, N, c, f = 1, wd = 1.7, n = 9, R0 = 14) {
  if (f <= 0) return ''; let o = '';
  for (let k = -n; k <= n; k++) { const e = `stroke-opacity="${n2((k ? 0.55 : 1) * f)}"`; o += line(p, ...mul(N, [k, -R0]), ...mul(N, [k, R0]), c, k ? wd : wd * 2.2, e) + line(p, ...mul(N, [-R0, k]), ...mul(N, [R0, k]), c, k ? wd : wd * 2.2, e); }
  return o;
}
/** An empty map: unit lines, the two axes and their names. */
function chart(p, prime, time = 'ct', numbers = 0) {
  const c = prime ? S1 : S0, g = prime ? '#1f463d' : '#25375c', s = prime ? '^{′}' : ''; let o = '';
  for (let k = Math.ceil(p.xr[0]); k <= p.xr[1]; k++) if (k) o += line(p, k, p.yr[0], k, p.yr[1], g, 1.4); for (let k = Math.ceil(p.yr[0]); k <= p.yr[1]; k++) if (k) o += line(p, p.xr[0], k, p.xr[1], k, g, 1.4);
  o += line(p, p.xr[0], 0, p.xr[1], 0, c, 2.6) + line(p, 0, p.yr[0], 0, p.yr[1], c, 2.6) + mth(p.w - 14, p.Y(0) - 11, `/x/${s}`, c, 25, 'end') + mth(p.X(0) + 12, 28, `/${time}/${s}`, c, 25, 'start');
  if (numbers) for (let k = 1; k <= numbers; k++) o += text(p.X(k), p.Y(0) + 23, k, c, 18) + text(p.X(0) - 10, p.Y(k) + 7, k, c, 18, 'end');
  return o;
}
const beam = (p, k, f = 1, wd = 4, c = LIGHT) => f <= 0 ? '' : line(p, 0, 0, k * 14 * f, 14 * f, c, wd);
/** The axes of two frames, one at rest in the picture and one that moves with velocity dir. */
function frames(w, h, moving, x, sc = 60) {
  const c = moving ? [S0, S1] : [S1, S0], n = moving ? ['/S/', '/S/^{′}'] : ['/S/^{′}', '/S/'], dir = moving ? 1 : -1, X0 = w / 2 - (w > 600 ? 300 : 140) * dir, y0 = h - 34, X = X0 + x * sc, L = 118; let o = '';
  const ax = (X, y, c, s, d) => arrow(PX, X - 24, y, X + L, y, c, 3.5) + arrow(PX, X, y + 18, X, y - 112, c, 3.5) + mth(X + d * 22, y - 96, s, c, 27);
  o += line(PX, 20, y0, w - 20, y0, '#2c3752', 1.6) + ax(X0, y0, c[0], n[0], -1) + ax(X, y0 - 14, c[1], n[1], moving ? 1 : -1);
  return o + arrow(PX, X + (moving ? 30 : -34), y0 - 58, X + (moving ? 30 : -34) + 78 * dir, y0 - 58, '#ffffff', 5) + mth(X + (moving ? 128 : -138), y0 - 50, moving ? '/v/' : '−/v/', '#ffffff', 27);
}

function drawTitle(root, step, u) {
  // the grid of a moving frame leans to one side and to the other; its points stay on the hyperbolas, the light lines stay where they are
  const p = plane(1280, 720, [-8, 8], [-1.6, 7.4]), b = 0.6 * Math.sin(u * TAU * 0.98), N = inv(b); let o = '';
  for (let k = -8; k <= 8; k++) o += line(p, k, -2, k, 8, '#1b2338', 1.3) + line(p, -8, k, 8, k, '#1b2338', 1.3);
  for (let k = 2; k <= 6; k += 2) o += curve(p, x => Math.sqrt(k * k + x * x), -8, 8, '#4d4594', 2, 80);
  o += lattice(p, N, S1, 0.62, 1.6, 12, 20) + beam(p, 1, 1, 4) + beam(p, -1, 1, 4); for (let k = 2; k <= 6; k += 2) o += dot(p, ...mul(N, [0, k]), OBJ, 9, '');
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawPostulates(root, step, u) {
  if (step > 0) {   // one frame: a lamp at rest and a lamp that moves at c/2 flash where they meet. Unit: 96 pixels
    const X = x => 330 + 96 * x, t = (u - 0.57) * 19.5, xb = 0.5 * t, W = 1168; let o = '';
    for (let k = 0; k <= 8; k++) o += line(PX, X(k), 262, X(k), 270, S0, 2.5); o += line(PX, 0, 262, W, 262, S0, 3) + tag('one frame: the platform', S0);
    const lamp = (x, y, c) => `<path d="M${n2(x - 15)} ${y - 13} L${n2(x + 9)} ${y - 18} L${n2(x + 9)} ${y + 18} L${n2(x - 15)} ${y + 13} Z" fill="#2a3047" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`;
    o += line(PX, X(0) - 6, 262, X(0) - 6, 216, S0, 5) + lamp(X(0), 200, S0) + `<rect x="${n2(X(xb) - 92)}" y="118" width="104" height="17" rx="5" fill="#16302d" stroke="${S1}" stroke-width="2.5"/>` + dot(PX, X(xb) - 74, 143, '#1b2131', 8, `stroke="${S1}" stroke-width="2.5"`) + dot(PX, X(xb) - 8, 143, '#1b2131', 8, `stroke="${S1}" stroke-width="2.5"`) + lamp(X(xb), 98, S1);
    const lab = go(u, 0.7, 0.75); if (xb < 5) o += fade(lab, arrow(PX, X(xb) - 168, 100, X(xb) - 108, 100, '#ffffff', 5) + mth(X(xb) - 138, 84, '/c/ / 2', '#ffffff', 23)) + fade(lab, text(X(0) - 42, 214, 'at rest', S0, 20, 'end'));
    if (t > 0) { const x = X(t), z = go(t, 0, 0.3), pulse = y => `<rect x="${n2(x - 34 * z)}" y="${y - 6}" width="${n2(34 * z)}" height="12" rx="6" fill="${LIGHT}"/>` + dot(PX, x, y, '#fff3c9', 8, `stroke="${LIGHT}" stroke-width="4"`);
      if (t < 0.6) [98, 200].forEach(y => { o += `<circle cx="${n2(X(0) + 10)}" cy="${y}" r="${n2(12 + 60 * t)}" fill="none" stroke="${LIGHT}" stroke-width="3" ${op(1 - t / 0.6)}/>`; });
      o += pulse(98) + pulse(200) + fade(go(u, 0.86, 0.9), line(PX, x, 62, x, 236, LIGHT, 2.5, DASH) + mth(x - 16, 158, '/x/ = /ct/', LIGHT, 25, 'end')); }
    put(root, '.fw', svg(W, 290, o)); return;
  }
  // first the same mechanics in two laboratories, then the magnet and the coil: the same relative motion, so the same current
  const swap = go(u, 0.53, 0.58), W = 564, H = 352, low = (o, d = 30) => `<g transform="translate(0,${d})">${o}</g>`;
  [0, 1].forEach(i => {
    let o = '';
    if (swap < 1) {
      const c = i ? S1 : S0, t = u * 18, y = 92 + 34 * Math.cos(t * 2.2), z = [[150, 44]], q = (t % 1.5) / 1.5, h = 210 - 480 * q * (1 - q); for (let k = 0; k <= 12; k++) z.push([150 + (k % 2 ? 11 : -11), 52 + (y - 60) * k / 12 + 0]); z.push([150, y + 2]);
      o += fade(1 - swap, low(`<rect x="70" y="44" width="424" height="190" rx="10" fill="${i ? '#14282a' : '#142036'}" stroke="${c}" stroke-width="3"/>` + path(PX, z, C.ink2, 2.5) + `<rect x="126" y="${n2(y)}" width="48" height="40" rx="6" fill="${OBJ}"/>` + line(PX, 330, 224, 430, 224, C.ink2, 3) + dot(PX, 380, h, OBJ, 13, '') + (i ? dot(PX, 130, 246, '#1b2131', 11, `stroke="${c}" stroke-width="3"`) + dot(PX, 434, 246, '#1b2131', 11, `stroke="${c}" stroke-width="3"`) + arrow(PX, 230, 262, 330, 262, '#ffffff', 5) + mth(350, 270, '/v/', '#ffffff', 25) : line(PX, 40, 238, 524, 238, c, 4))) + tag(i ? 'the frame S′' : 'the frame S', c));
    }
    if (swap > 0) {
      const R0 = 62, ph = (u - 0.56) * 18 * 1.45, zz = -112 - 82 * Math.cos(ph), dz = 82 * Math.sin(ph), flux = -3 * zz / R0 * Math.pow(1 + zz * zz / R0 / R0, -2.5), I = flux * dz / 82 * 1.05, cx = i ? 210 - zz : 380, mx = i ? 210 : 380 + zz, cy = 108, mv = i ? -dz : dz; let e = '';
      for (let k = -2; k <= 2; k++) e += `<path d="M${n2(cx + k * 17)} ${cy - 48} A 13 48 0 0 0 ${n2(cx + k * 17)} ${cy + 48}" fill="none" stroke="#8a4a2b" stroke-width="5"/>`;
      e += `<rect x="${n2(mx - 60)}" y="${cy - 18}" width="60" height="36" fill="#b8506d"/><rect x="${n2(mx)}" y="${cy - 18}" width="60" height="36" fill="#7f93b8"/>` + text(mx - 34, cy + 8, 'S', '#ffffff', 22, 'middle', 'font-weight="700"') + text(mx + 30, cy + 8, 'N', '#ffffff', 22, 'middle', 'font-weight="700"');
      for (let k = -2; k <= 2; k++) e += `<path d="M${n2(cx + k * 17)} ${cy - 48} A 13 48 0 0 1 ${n2(cx + k * 17)} ${cy + 48}" fill="none" stroke="${OBJ}" stroke-width="5"/>`;
      e += path(PX, [[cx - 34, cy + 48], [cx - 34, cy + 112], [cx - 28, cy + 112]], OBJ, 3) + path(PX, [[cx + 34, cy + 48], [cx + 34, cy + 112], [cx + 28, cy + 112]], OBJ, 3) + dot(PX, cx, cy + 118, '#1b2131', 36, `stroke="${C.ink2}" stroke-width="3"`) + line(PX, cx, cy + 138, cx + 46 * Math.sin(I * 0.95), cy + 138 - 46 * Math.cos(I * 0.95), LIGHT, 4) + line(PX, cx, cy + 86, cx, cy + 92, C.ink3, 2.5);
      const ax = i ? cx : mx, ay = 36, s = Math.min(1, Math.abs(mv) / 40); if (s > 0.25) e += arrow(PX, ax - 32 * Math.sign(mv) * s, ay, ax + 32 * Math.sign(mv) * s, ay, '#ffffff', 5);
      o += fade(swap, low(e, 38) + tag(i ? 'the coil moves' : 'the magnet moves', i ? S1 : S0, i ? 546 : 18, i ? 'end' : 'start'));
    }
    put(root, '.f' + i, svg(W, H, o));
  });
}

function drawFlash(root, step, u) {
  // the same flash in S and in S'. v = c/2, and the radius is ct in one picture and ct' in the other
  const [z, seen] = step > 0 ? [1, 1] : cycle(u, [[0.1, 0.24], [0.28, 0.5], [0.56, 0.92]]), t = 0.95 * z;
  [0, 1].forEach(i => {
    const p = plane(564, 372, [-1.8, 1.8], [-1.187, 1.187]), c = i ? S1 : S0, me = [0, 0], other = [(i ? -0.5 : 0.5) * t, 0]; let o = line(p, -2, 0, 2, 0, '#39435c', 1.8) + line(p, 0, -2, 0, 2, '#39435c', 1.8);
    o += fade(seen, `<circle cx="${n2(p.X(0))}" cy="${n2(p.Y(0))}" r="${n2(t * 156.7)}" fill="${LIGHT}" fill-opacity="0.08" stroke="${LIGHT}" stroke-width="4"/>`);
    if (t > 0.3) [38, 90, 142, 218, 322].forEach(d => { o += arrow(p, 0, 0, t * Math.cos(d * RAD), t * Math.sin(d * RAD), '#ffffff', 2.6, 0.75 * seen * seg(t, 0.3, 0.5)); });
    if (t > 0.3) o += fade(seen * seg(t, 0.3, 0.5), mth(p.X(0) + 18, p.Y(0.6 * t) + 6, '/c/', '#ffffff', 26));
    o += dot(p, ...other, i ? S0 : S1, 8) + dot(p, ...me, c, 10) + fade(seen * seg(t, 0.42, 0.58), mth(p.X(0), p.Y(0) + 38, i ? '/O/^{′}' : '/O/', c, 26) + mth(p.X(other[0]), p.Y(0) + 38, i ? '/O/' : '/O/^{′}', i ? S0 : S1, 26));
    put(root, '.f' + i, svg(564, 372, fade(i && step < 1 ? go(u, 0.53, 0.57) : 1, o + tag(i ? 'the frame S′' : 'the frame S', c))));
  });
}

const MW = 356, MH = 400, twoMaps = () => [even(MW, MH, [-3.1, 3.1], -1.5), even(MW, MH, [-3.1, 3.1], -1.5)];
const chip = (s, c) => `<rect x="8" y="${MH - 42}" width="${s.length > 2 ? 100 : 44}" height="34" rx="8" fill="${C.bg}" fill-opacity="0.9"/>` + text(20, MH - 18, s, c, 21, 'start', 'font-weight="700"');
function drawLinear(root, step, u) {
  // left the map of S, right the map of S' with the lines of S on it: first bent by a transformation that is not linear, then straight (v = 0.4 c)
  const [p, q] = twoMaps(), b = 0.4, k = step > 0 ? 0 : 1 - go(u, 0.58, 0.73), F = fwd(b), T = (x, y) => { const z = mul(F, [x, y]); return [z[0] + k * 0.42 * Math.sin(1.25 * y + 0.5), z[1] + k * 0.32 * Math.sin(1.15 * x)]; };
  const own = from(step, 0, u, 0.1), part = step > 0 ? 1 - go(u, 0.3, 0.36) : go(u, 0.34, 0.39), r = step > 0 ? 1 : seg(u, 0.37, 0.54), w = s => [1.9 - 0.75 * s, s], end = lerp(-1.4, 3.3, r);
  let l = chart(p, false, 't') + fade(own, line(p, -4 * b, -4, 6 * b, 6, S1, 4.5) + mth(p.X(b * 4.4) + 24, p.Y(4.4) + 4, '/O/^{′}', S1, 24)), e = '';
  const net = step > 0 ? 1 : go(u, 0.33, 0.38); let w2 = '';
  for (let j = -9; j <= 9; j++) { const a = [], c = []; for (let i = 0; i <= 26; i++) { const s = -7 + i * 0.54; a.push(T(j, s)); c.push(T(s, j)); } w2 += path(q, a, j ? '#2f4c85' : S0, j ? 1.8 : 3) + path(q, c, j ? '#2f4c85' : S0, j ? 1.8 : 3); }
  e += fade(net, w2) + line(q, -4, 0, 4, 0, S1, 2.4) + line(q, 0, -3, 0, 6, S1, 2.4) + mth(MW - 12, q.Y(0) - 11, '/x/^{′}', S1, 25, 'end') + mth(q.X(0) - 12, 28, '/t/^{′}', S1, 25, 'end');
  const im = []; for (let i = 0; i <= 40; i++) im.push(T(...w(lerp(-2.4, end, i / 40)))); const c = k > 0.02 ? C.r : OBJ;
  l += fade(part, path(p, [w(-2.4), w(end)], OBJ, 4.5) + dot(p, ...w(end), OBJ, 9)); e += fade(part, path(q, im, c, 4.5) + dot(q, ...im[40], c, 9));
  if (step > 0) { const g = go(u, 0.4, 0.45), f = go(u, 0.58, 0.63); e += fade(f, line(q, 0, -3, 0, 6, S1, 5) + mth(q.X(0) + 14, 34, '/x/^{′} = 0', S1, 24, 'start')); l += fade(g, mth(p.X(b * 2.6) + 12, p.Y(2.6) + 22, '/x/ = /vt/', S1, 24, 'start') + line(p, -4 * b, -4, 6 * b, 6, S1, 6)); }
  figs(root, svg(MW, MH, l + chip('S', S0)), svg(MW, MH, e + (k > 0.02 ? text(MW - 16, 30, 'not linear', C.r, 21, 'end', `font-weight="600" ${halo} ${op(k * net)}`) : '') + chip('S′', S1)));
}

function drawFront(root, step, u) {
  // the light lines are the same lines on both maps; two events with the same ct have different ct' (v = 0.4 c)
  const [p, q] = twoMaps(), b = 0.4, F = fwd(b), r = step > 0 ? 1 : seg(u, 0.1, 0.29), r1 = step > 0 ? 1 : seg(u, 0.3, 0.5), s = step < 1 ? 0 : step > 1 ? 1 : seg(u, 0.04, 0.24), old = step > 1 ? 1 - 0.6 * go(u, 0.3, 0.4) : 1; let l = chart(p, false), e = chart(q, true);
  const ray = (P, k, z, label) => z <= 0 ? '' : `<g ${op(old)}>` + line(P, 0, 0, k * 2.75 * z, 2.75 * z, LIGHT, 5) + dot(P, k * 2.75 * z, 2.75 * z, LIGHT, 8) + (z > 0.85 ? mth(P.X(k * 2.05), P.Y(3.2), label, LIGHT, 23) : '') + '</g>';
  l += ray(p, 1, r, '/x/ = /ct/') + ray(p, -1, s, '/x/ = −/ct/'); e += ray(q, 1, r1, '/x/^{′} = /ct/^{′}') + ray(q, -1, s, '/x/^{′} = −/ct/^{′}');
  if (step > 1) {
    const E = [[-1.2, 2], [1.2, 2]], f = go(u, 0.63, 0.67), g = go(u, 0.72, 0.77), h = go(u, 0.86, 0.91), G = E.map(z => mul(F, z)); l += fade(f, line(p, -2.4, 2, 2.4, 2, OBJ, 2.5, DASH) + E.map(z => dot(p, ...z, OBJ, 10)).join('')) ;
    e += fade(g, line(q, ...add(G[0], add(G[1], G[0], -1), -0.12), ...add(G[1], add(G[1], G[0], -1), 0.28), OBJ, 2.5, DASH)) + fade(h, G.map(z => line(q, ...z, 0, z[1], '#ffffff', 2.5) + dot(q, 0, z[1], '#ffffff', 5, '')).join('')) + fade(g, G.map(z => dot(q, ...z, OBJ, 10)).join(''));
  }
  figs(root, svg(MW, MH, l + chip('S', S0)), svg(MW, MH, e + chip('S′', S1)));
}

function drawGamma(root, step, u) {
  if (step < 1) { const x = 4.3 * seg(u, 0.04, 0.96); put(root, '.g0', svg(560, 206, frames(560, 206, true, x) + tag('in S', S0))); put(root, '.g1', svg(560, 206, fade(go(u, 0.27, 0.31), frames(560, 206, false, -x) + tag('in S′', S1, 542, 'end')))); return; }
  // a square of events goes to S' and back, for v = 0.6 c: with A = 1 it comes back smaller by 1 - v^2/c^2 = 0.64, with A = 1.25 as it was
  const p = even(560, 440, [-3.5, 3.5], -2.75), A = step > 1 ? lerp(1, 1.25, go(u, 0.08, 0.4)) : 1, a = step > 1 ? 1 : go(u, 0.12, 0.28), b = step > 1 ? 1 : go(u, 0.36, 0.56), N = matmul(mix(I2, fwd(-0.6, A), b), mix(I2, fwd(0.6, A), a)), P = (x, y) => mul(N, [x, y]); let o = '';
  for (let k = -3; k <= 3; k++) o += line(p, k, -3, k, 4, C.grid, 1.3) + line(p, -4, k, 4, k, C.grid, 1.3);
  const sq = [[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]], back = b >= 1, done = step > 1 && A > 1.249;
  o += area(p, sq.map(z => P(...z)), done ? C.g : C.acc, 'fill-opacity="0.16"'); for (let k = -1.5; k <= 1.5; k += 0.75) o += line(p, ...P(k, -1.5), ...P(k, 1.5), done ? C.g : C.acc, 2.6) + line(p, ...P(-1.5, k), ...P(1.5, k), done ? C.g : C.acc, 2.6);
  o += area(p, sq, 'none', `stroke="#ffffff" stroke-width="2.6" ${DASH}`) + tag(b <= 0 ? (a > 0 ? 'there: S → S′' : 'in S') : b < 1 ? 'and back: S′ → S' : 'there and back', C.ink) + mth(542, 34, `/A/ = ${A.toFixed(2)}`, C.ink, 25, 'end');
  if (back) o += fade(step > 1 ? 1 : go(u, 0.6, 0.65), mth(280, 424, `size × /A/^{2}(1 − 0.6^{2}) = ${(A * A * 0.64).toFixed(2)}`, done ? C.g : C.acc, 25));
  put(root, '.g2', svg(560, 440, o));
}

const PTS = [[0.5, '0.5 /c/', 0.1], [0.6, '0.6 /c/', 0.28], [0.8, '0.8 /c/', 0.42]];
function drawLorentz(root, step, u) {
  if (step < 1) { put(root, '.h0', svg(1168, 172, frames(1168, 172, true, 0.3 + 7 * u, 60))); return; }
  const p = plane(600, 470, [-0.09, 1.09], [-0.55, 6.6]), key = [[0, 0], [0.08, 0], [0.13, 0.5], [0.28, 0.5], [0.33, 0.6], [0.43, 0.6], [0.48, 0.8], [0.58, 0.8], [0.7, 0.986], [1, 0.986]], i = Math.max(0, key.findIndex((k, j) => u <= (key[j + 1] || [2])[0])), a = key[i], c = key[i + 1] || a, b = lerp(a[1], c[1], ease(seg(u, a[0], c[0] === a[0] ? 1 : c[0]))); let o = '';
  for (let k = 0; k <= 10; k += 2) o += line(p, k / 10, 0, k / 10, 7, C.grid, 1.2) + text(p.X(k / 10), p.Y(0) + 25, k / 10, C.ink3, 18); for (let k = 1; k <= 6; k++) o += line(p, 0, k, 1.1, k, C.grid, 1.2) + text(p.X(0) - 10, p.Y(k) + 6, k, C.ink3, 18, 'end');
  o += line(p, 0, 0, 1.09, 0, '#4a5268', 2) + line(p, 0, 0, 0, 7, '#4a5268', 2) + line(p, 0, 1, 1, 1, C.ink3, 2, DASH) + fade(go(u, 0.6, 0.65), line(p, 1, 0, 1, 7, LIGHT, 3, DASH) + mth(p.X(1) - 12, p.Y(0.3), '/v/ = /c/', LIGHT, 23, 'end')) + mth(p.X(0) + 14, 32, '/γ/', C.acc, 30, 'start') + mth(p.X(0.4), p.Y(0.3), 'speed /v/ in units of /c/', C.ink2, 22);
  o += curve(p, gam, 0, Math.max(b, 0.002), C.acc, 5, 200) + PTS.map(([x, , z]) => fade(go(u, z + 0.05, z + 0.08), dot(p, x, gam(x), OBJ, 8))).join('') + dot(p, b, gam(b), C.acc, 9);
  put(root, '.h1', svg(600, 470, o));
}

function drawGrid(root, step, u) {
  // the lines x' = constant and ct' = constant on the map of S: first Galileo (only one family leans), then Lorentz up to v = c/2
  const p = even(620, 490, [-2.6, 2.6], -0.75), ga = step > 0 ? 0 : 0.5 * (go(u, 0.45, 0.53) - go(u, 0.6, 0.65)), b = step > 0 ? 0.5 : 0.5 * go(u, 0.68, 0.9), lt = step > 0 ? 1 : go(u, 0.28, 0.38), N = ga > 0 ? [[1, ga], [0, 1]] : inv(b), on = step > 0 ? 1 : go(u, 0.42, 0.46); let o = chart(p, false);
  o += lattice(p, N, S1, on * (step > 0 ? 1 - 0.35 * go(u, 0.1, 0.18) : 1)) + (lt > 0 ? line(p, 0, 0, 4 * lt, 4 * lt, LIGHT, step > 0 ? 6 : 5) + line(p, 0, 0, -4 * lt, 4 * lt, LIGHT, step > 0 ? 6 : 5) : '');
  if (b > 0.49) { const q = mul(N, [0, 2.6]), r = mul(N, [1.85, 0]); o += mth(p.X(q[0]) + 28, p.Y(q[1]) + 6, '/ct/^{′}', S1, 25) + mth(p.X(r[0]) + 8, p.Y(r[1]) + 34, '/x/^{′}', S1, 25); }
  if (step > 0) {   // one step of x' and one step of ct' end on the light line, and so do one step of x and one of ct
    const E = mul(N, [1, 0]), F = mul(N, [1, 1]), a = go(u, 0.2, 0.28), c = go(u, 0.33, 0.42), d = go(u, 0.54, 0.6), e = go(u, 0.62, 0.68), A = (x, y, s, col) => s <= 0 ? '' : arrow(p, ...x, ...add(x, add(y, x, -1), s), col, 7);
    o += area(p, [[0, 0], E, F, mul(N, [0, 1])], S1, `fill-opacity="${n2(0.25 * c)}"`) + area(p, [[0, 0], [1, 0], [1, 1], [0, 1]], S0, `fill-opacity="${n2(0.35 * e)}"`) + A([0, 0], E, a, S1) + A(E, F, c, S1) + A([0, 0], [0, 1], d, S0) + A([0, 1], [1, 1], e, S0) + fade(go(u, 0.42, 0.46), dot(p, ...F, '#ffffff', 8)) + fade(go(u, 0.68, 0.72), dot(p, 1, 1, '#ffffff', 8));
  }
  put(root, '.fig', svg(620, 490, o));
}

function drawExample(root, step, u) {
  // the event (3, 4) and the light event (4, 4), on the map of S and on the map of S' (v = 0.6 c). In S' a point slides along ct^2 - x^2 = constant
  const w = 374, h = 420, p = even(w, h, [-1, 5.1], -0.75), q = even(w, h, [-1, 5.1], -0.75), k1 = step > 0 ? 1 : go(u, 0.71, 0.9), k2 = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.48, 0.66), a = from(step, 0, u, 0.52), li = step < 1 ? 0 : step > 1 ? 1 - go(u, 0.02, 0.08) : 1;
  let l = chart(p, false, 'ct', 4), e = chart(q, true, 'ct', 4); const mark = (P, z, c, s, dx = 14, dy = -14) => line(P, z[0], 0, ...z, c, 2, DASH) + line(P, 0, z[1], ...z, c, 2, DASH) + dot(P, ...z, c, 10) + mth(P.X(z[0]) + dx, P.Y(z[1]) + dy, s, c, 23, dx > 0 ? 'start' : 'middle');
  const hy = step > 1 ? go(u, 0.33, 0.45) : 0; if (hy > 0) [p, q].forEach((P, i) => { const o = curve(P, x => Math.sqrt(7 + x * x), -1, lerp(-0.9, 5.1, hy), C.acc, 4, 80); if (i) e += o; else l += o; });
  const f1 = step < 1 ? 1 : step > 1 ? lerp(0.35, 1, go(u, 0.02, 0.08)) : lerp(1, 0.35, go(u, 0, 0.05)), nm = step < 1 ? 1 : step > 1 ? go(u, 0.05, 0.1) : 1 - go(u, 0, 0.05), name = (P, z, s, dx, dy) => fade(nm, mth(P.X(z[0]) + dx, P.Y(z[1]) + dy, s, OBJ, 23, dx > 0 ? 'start' : 'middle')); l += fade(a * f1, mark(p, [3, 4], OBJ, '') + name(p, [3, 4], '(3, 4)', -36, -16)); if (k1 > 0) { const z = mul(fwd(0.6 * k1), [3, 4]); e += fade(go(k1, 0, 0.15) * f1, mark(q, z, OBJ, '')) + (k1 >= 1 ? name(q, z, '(0.75, 2.75)', 14, 32) : ''); }
  if (li > 0) { const g = step > 1 ? 1 : go(u, 0.05, 0.12), m1 = step > 1 ? 1 : go(u, 0.18, 0.23); l += fade(li * g, line(p, 0, 0, 5.4 * g, 5.4 * g, LIGHT, 4)) + fade(li * m1, mark(p, [4, 4], LIGHT, '(4, 4)', 12, 26)); e += fade(li * g, line(q, 0, 0, 5.4 * g, 5.4 * g, LIGHT, 4)); if (k2 > 0) { const z = mul(fwd(0.6 * k2), [4, 4]); e += fade(li, mark(q, z, LIGHT, k2 >= 1 ? '(2, 2)' : '', 14, 26)); } }
  const c = (s, col) => text(w - 10, h - 8, s, col, 21, 'end', `font-weight="700" ${halo}`); figs(root, svg(w, h, l + c('S', S0)), svg(w, h, e + c('S′', S1)));
}

function drawSame(root, step, u) {
  // two lamps at rest in S, 4 light seconds apart. In S' (v = 0.6 c) they are 3.2 light seconds apart and move to the left; the right one flashes at t' = -3 s
  const W = 1168, H = 206, X = x => 300 + 104 * x, lamp = (x, c, lit) => `<path d="M${n2(X(x) - 15)} 166 L${n2(X(x) - 7)} 138 L${n2(X(x) + 7)} 138 L${n2(X(x) + 15)} 166 Z" fill="#2a3047" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>` + dot(PX, X(x), 122, lit ? LIGHT : '#39435c', 15, `stroke="${c}" stroke-width="3"`);
  const ringAt = (x, dt) => dt <= 0 || dt > 1.7 ? '' : `<circle cx="${n2(X(x))}" cy="122" r="${n2(104 * dt)}" fill="${LIGHT}" fill-opacity="${n2(0.14 * (1 - dt / 1.7))}" stroke="${LIGHT}" stroke-width="4" ${op(1 - dt / 1.7)}/>`;
  const base = c => line(PX, 0, 168, W, 168, c, 3) + [-2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => line(PX, X(k), 168, X(k), 175, c, 2) + text(X(k), 195, minus(k), c, 17)).join('');
  { const t = step > 0 ? 1.8 : -2.6 + 4.4 * seg(u, 0.535, 0.985), g = step > 0 ? 1 : go(u, 0.22, 0.28);
    put(root, '.s0', svg(W, H, base(S0) + ringAt(0, t) + ringAt(4, t) + fade(g, lamp(0, S0, t >= 0) + lamp(4, S0, t >= 0)) + tag('the frame S: the lamps are at rest', S0) + mth(1150, 34, `/t/ = ${fx(Math.min(t, 0) , 1)} s`, S0, 25, 'end') + fade(t >= 0 ? go(t, 0, 0.3) : 0, text(X(2), 128, 'together', '#ffffff', 23, 'middle', 'font-weight="600"')))); }
  if (step < 1) { put(root, '.s1', svg(W, H, fade(0.3, base(S1)) + tag('the frame S′', S1))); return; }
  const t = Math.min(2, -3 + (u - 0.47) * 15.8), x1 = -0.6 * t, x2 = 3.2 - 0.6 * t, f1 = t >= 0, f2 = t >= -3;
  put(root, '.s1', svg(W, H, fade(0.3 + 0.7 * go(u, 0.02, 0.12), base(S1)) + fade(go(u, 0.02, 0.1), ringAt(5, t + 3) + ringAt(0, t) + lamp(x1, S1, f1) + lamp(x2, S1, f2) + (f2 ? star(X(5), 60, 11, LIGHT) + mth(X(5) + 20, 68, '/t/^{′} = −3 s', LIGHT, 24, 'start') : '') + (f1 ? star(X(0), 60, 11, LIGHT) + mth(X(0) + 20, 68, '/t/^{′} = 0', LIGHT, 24, 'start') : '')
    + fade(go(u, 0.3, 0.35), arrow(PX, X(x1 + 1.95), 122, X(x1 + 1.25), 122, '#ffffff', 5) + mth(X(x1 + 2.05), 130, '0.6 /c/', '#ffffff', 23, 'start'))) + tag('the frame S′' + (u > 0.29 ? ': the lamps move' : ''), S1) + fade(go(u, 0.02, 0.1), mth(1150, 34, `/t/^{′} = ${fx(t, 1)} s`, S1, 25, 'end'))));
}

function drawMistake(root, step, u) {
  // light to the right in S': the right line x' = ct', and the wrong line x' = 0.5 ct' that comes from t' = t (v = 0.6 c)
  const p = even(520, 470, [-0.8, 4.4], -0.66), a = go(u, 0.03, 0.12), b = seg(u, 0.44, 0.66), c = go(u, 0.88, 0.94); let o = chart(p, true, 'ct', 3);
  const T = 3.75; o += fade(b > 0 ? 1 : 0, line(p, 0, 0, 0.5 * T * b, T * b, C.r, 5.5) + dot(p, 0.5 * T * b, T * b, C.r, 9)) + fade(go(u, 0.64, 0.69), mth(p.X(1.5) - 18, p.Y(3.3), '/c/ / 2', C.r, 27, 'end')) + (a > 0 ? line(p, 0, 0, 4.9 * a, 4.9 * a, LIGHT, 3 + 2 * c, c < 1 ? DASH : '') : '') + fade(go(u, 0.1, 0.14), mth(p.X(2.75) + 20, p.Y(2.45), 'light: /c/', LIGHT, 25, 'start'));
  put(root, '.fig', svg(520, 470, o + text(510, 460, 'S′', S1, 21, 'end', `font-weight="700" ${halo}`)));
}

function drawSlow(root, step, u) {
  // the lines of S' on the map of S with t upwards, for one speed v, while c grows from 2v to infinity (z = 1/c in units where v = 1/2)
  const p = even(600, 480, [-3.3, 3.3], -0.95), z = step > 0 ? 0 : 1 - go(u, 0.18, 0.86), v = 0.5, b = v * z, k = gam(b), N = [[k, k * v], [k * v * z * z, k]]; let o = chart(p, false, 't');
  o += lattice(p, N, S1, 1) + line(p, 0, 0, 14, 14 * z, LIGHT, 5) + line(p, 0, 0, -14, 14 * z, LIGHT, 5) + mth(p.X(-3.1), p.Y(3.1 * z) - 14 - 14 * z, 'light', LIGHT, 23, 'start');
  put(root, '.fig', svg(600, 480, o)); say(root, '.rd-c', z < 0.004 ? '∞' : (2 / z < 20 ? (2 / z).toFixed(1) : Math.round(2 / z))); say(root, '.rd-g', k.toFixed(3)); say(root, '.rd-t', (v * z * z).toFixed(3));
}

function drawQuestion(root, step, u) {
  const w = 340, h = 420, p = even(w, h, [-4.9, 1.3], -0.9), k = step < 1 ? 0 : go(u, 0.18, 0.62), hy = step < 1 ? 0 : go(u, 0.7, 0.8), H = x => Math.sqrt(9 + x * x), hyp = hy > 0 ? curve(p, H, -4.9, lerp(-4.8, 1.3, hy), C.acc, 3.5, 80) : '', l = chart(p, false, 'ct') + hyp + [1, 2, 3, 4, 5].map(i => text(p.X(0) + 16, p.Y(i) + 7, i, S0, 18, 'start', halo)).join(''), z = mul(fwd(0.8 * k), [0, 3]);
  let e = chart(p, true, 'ct') + hyp + [1, 2, 3, 4, 5].map(i => text(p.X(0) + 16, p.Y(i) + 7, i, S1, 18, 'start', halo) + (i < 5 ? text(p.X(-i), p.Y(0) + 24, minus(-i), S1, 18) : '')).join('');
  if (k > 0) e += line(p, z[0], 0, ...z, OBJ, 2, DASH) + line(p, 0, z[1], ...z, OBJ, 2, DASH);
  const c = (s, col) => text(w - 12, h - 12, s, col, 21, 'end', `font-weight="700" ${halo}`), a = from(step, 0, u, 0.55), t = go(k, 0.97, 1);
  figs(root, svg(w, h, l + fade(a, dot(p, 0, 3, OBJ, 10) + mth(p.X(0) - 16, p.Y(3) + 30, '(0, 3)', OBJ, 24, 'end')) + c('S', S0)), svg(w, h, e + (step > 0 ? fade(go(u, 0.03, 0.08), dot(p, ...z, OBJ, 10)) + fade(t, mth(p.X(-4) + 14, p.Y(5) - 14, '(−4, 5)', OBJ, 24, 'start')) : '') + c('S′', S1)));
}

const cap = (s, at = '') => `<p class="center soft small" style="margin-top:8px" ${at}>${s}</p>`;
const pair = (l, r) => `<div style="display:flex;gap:40px">${l}${r}</div>`;
const B = (c, s) => `<b style="color:${c}">${s}</b>`;
const maps = (w, right) => `<div class="cols" style="gap:28px"><div class="col" style="width:${w}px"><div class="fig"></div></div><div class="col" style="width:${w}px"><div class="fig"></div></div><div class="col grow" style="gap:16px">${right}</div></div>`;
const c1 = s => R`\textcolor{${C.g}}{${s}}`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(2, 'The two postulates', 'From one speed of light to the Lorentz transformation', 'Special Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'Welcome to this class on the two postulates. In the last class, light did not fit into the Galilean transformation. In nineteen oh five, Einstein started again, from two short sentences. We follow them, step by step, to a new transformation of space and time.' }],
  },
  {
    id: 'postulates', chapter: 'Two postulates', draw: drawPostulates,
    html: head(1, 'Two postulates') + `<div class="stack tight" style="gap:18px"><div data-at="0:0.12">${card('First postulate · relativity', '<p class="center">The laws of physics take the same form in every inertial frame.</p>', 'thm')}</div>
        <div data-s="1" data-gone><div data-at="1:0.13">${card('Second postulate · the speed of light', `<p class="center">The speed of light in a vacuum is the same constant ${m('c')} in every inertial frame, independent of the motion of the source.</p>`, 'thm')}</div></div>
        <div data-u="1" data-gone>${pair('<div class="fig f0" style="width:564px"></div>', '<div class="fig f1" style="width:564px"></div>')}<div data-at="0:0.77" style="margin-top:18px">${card('', '<p class="center">The same relative motion gives the same current.</p>', 'ok')}</div></div><div data-s="1" data-gone class="fig fw"></div></div>`,
    steps: [
      { anim: true, say: 'Here is the first postulate. The laws of physics take the same form in every inertial frame. Not only mechanics, as for Galileo, but all of physics. Move a magnet into a coil, or move the coil over the magnet. The current is the same. Only the relative motion counts.' },
      { anim: true, say: 'The second postulate. The speed of light in a vacuum is the same constant c in every inertial frame, and it does not depend on the motion of the source. Here, two lamps flash when they meet. One is at rest, and one moves at half of c. The light of both stays together.' },
    ],
  },
  {
    id: 'flash', chapter: 'One flash, two centres', draw: drawFlash,
    html: head(1, 'One flash, two centres') + `<div class="stack tight" style="gap:16px">${pair('<div class="fig f0" style="width:564px"></div>', '<div class="fig f1" style="width:564px"></div>')}
        <div class="two"><div data-at="0:0.3">${M(R`x^2 + y^2 + z^2 = c^2t^2`, 26)}</div><div data-at="0:0.62">${M(R`x'^2 + y'^2 + z'^2 = c^2t'^2`, 26)}</div></div>
        <div data-s="1"><div data-at="1:0.51">${card('', `<p class="center">Both are true for one and the same flash. So ${m(R`t' = t`)} ${B(C.r, 'cannot be right.')}</p>`, 'bad')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now one flash, at the moment when the two origins meet. In S, the light is a growing sphere, and its centre is the origin of S. In S prime, the light is a growing sphere too, but its centre is the origin of S prime. The speed is c in both.' },
      { anim: true, say: 'How can one flash have two centres? With one time for all frames, it cannot. So the equation t prime equals t has to go. Let us find out what replaces it.' },
    ],
  },
  {
    id: 'linear', chapter: 'Straight lines stay straight', draw: drawLinear,
    html: head(2, 'Straight lines stay straight') + maps(MW, `
        <div data-u="1" data-gone class="facts"><div data-at="0:0.1">${B(C.g, 'the origin of S′')}: ${m('x = vt')}</div><div data-at="0:0.34">${B(C.o, 'a free particle')}: a straight line in every inertial frame</div><div data-at="0:0.74">No place and no moment is special.</div><div data-at="0:0.88">So the transformation is linear.</div></div>
        <div data-s="1" data-gone><div data-at="1:0.03">${M(R`x' = Ax + Bt`, 27)}</div><div data-at="1:0.18">${M(R`t' = Ct + Dx`, 27)}</div><p class="center soft small" data-at="1:0.3" style="margin-top:6px">${m('A, B, C, D')} do not depend on the event</p></div>
        <div data-s="1" data-gone><div data-at="1:0.45">${M(R`x = vt \;\iff\; x' = 0`, 25)}</div><div data-at="1:0.69" style="margin-top:14px">${card('', M(R`x' = A\,(x - vt)`, 30), 'thm')}</div></div>`),
    steps: [
      { anim: true, say: 'As before, S prime moves at speed v along the x axis of S, and the origins meet at time zero. A free particle has constant velocity in both frames. So a straight line on the map of space and time must stay a straight line. And no place and no moment is special. This makes the transformation linear.' },
      { anim: true, say: 'So x prime is A x plus B t, and t prime is C t plus D x, with four constants. The origin of S prime is the line x equals v t, and there, x prime is zero. So B is minus A v, and x prime equals A, times x minus v t.' },
    ],
  },
  {
    id: 'front', chapter: 'Follow the light', draw: drawFront,
    html: head(2, 'Follow the light') + maps(MW, `
        <div data-u="2" data-gone><div><div data-at="0:0.55">${M(R`\underbrace{A\,(c - v)\,t}_{x'} = c\,\underbrace{(C + Dc)\,t}_{t'}`, 24)}</div><div data-at="0:0.73" style="margin-top:14px">${M(R`C + Dc = A\,(1 - \beta)`, 26)}<p class="center soft small" style="margin-top:4px">${m(R`\beta = v/c`)}</p></div></div>
        <div data-s="1" style="margin-top:16px"><div data-at="1:0.27">${M(R`C - Dc = A\,(1 + \beta)`, 26)}</div><div data-at="1:0.62" style="margin-top:14px">${card('', M(R`C = A, \qquad D = -\frac{A\beta}{c}`, 24), 'ok')}</div></div></div>
        <div data-s="2" data-gone>${card('The new time', M(R`t' = A\left(t - \frac{v\,\textcolor{${C.o}}{x}}{c^2}\right)`, 29), 'thm')}<div data-at="2:0.63" style="margin-top:18px">${card('', '<p class="center">The same time in S, but different times in S′</p>', 'warn')}</div></div>`),
    steps: [
      { anim: true, say: 'Now the light. The front that runs to the right is x equals c t. By the second postulate, it is also x prime equals c t prime. Put both in, and write beta for v over c. We get: capital C, plus D times c, equals A, times one minus beta.' },
      { anim: true, say: 'The front that runs to the left is x equals minus c t. It gives capital C, minus D times c, equals A, times one plus beta. Add the two equations, and capital C equals A. Subtract them, and D equals minus A beta over c.' },
      { anim: true, say: 'So t prime equals A, times t minus v x over c squared. Look at this formula. The time in S prime depends on the position x. Two events at the same time in S, but at different places along x, have different times in S prime.' },
    ],
  },
  {
    id: 'gamma', chapter: 'There and back', draw: drawGamma,
    html: head(2, 'There and back') + `<div class="cols"><div class="col" style="width:560px"><div data-u="1" data-gone><div class="g0 fig"></div><div class="g1 fig" style="margin-top:18px"></div></div><div data-s="1" data-gone><div class="g2 fig"></div>${cap(`a square of events, ${m('v = 0.6c')}`)}</div></div><div class="col grow" style="gap:16px">
        <div><div data-at="0:0.03">${M(R`x' = A\,(x - vt), \quad t' = A\left(t - \frac{vx}{c^2}\right)`, 23)}</div><div data-at="0:0.69" style="margin-top:14px">${M(R`x = A\,(x' + vt'), \quad t = A\left(t' + \frac{vx'}{c^2}\right)`, 23)}</div></div>
        <div style="height:270px"><div data-s="1" data-u="2" data-gone><div data-at="1:0.1">${M(R`x' = A\left[A\,(x' + vt') - vA\left(t' + \frac{vx'}{c^2}\right)\right]`, 23)}</div><div data-at="1:0.48" style="margin-top:14px">${M(R`x' = A^2\left(1 - \frac{v^2}{c^2}\right)x'`, 26)}</div><div data-at="1:0.91" style="margin-top:14px">${M(R`A^2\left(1 - \frac{v^2}{c^2}\right) = 1`, 26)}</div></div>
        <div data-s="2" data-gone>${card('Gamma', M(R`A = \frac{1}{\sqrt{1 - v^2/c^2}} = \gamma`, 29), 'thm')}<p class="center soft small" data-at="2:0.43" style="margin-top:14px">the positive root: ${m(R`A = 1`)} at ${m('v = 0')}</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'One constant is left: A. Now we need the first postulate. Seen from S prime, the frame S moves at minus v. No frame is special, and no direction. So the way back has the same form, with the same A, and with minus v in place of v.' },
      { anim: true, say: 'Go there and back. Put x and t into x prime equals A, times x minus v t. The terms with t prime cancel. What is left is x prime, times A squared, times one minus v squared over c squared. But there and back must change nothing. So this factor is one.' },
      { anim: true, say: 'So A is one over the square root of one minus v squared over c squared. We take the positive root, because at v equals zero, nothing may change. This number is called gamma.' },
    ],
  },
  {
    id: 'lorentz', chapter: 'The Lorentz transformation', draw: drawLorentz,
    html: head(3, 'The Lorentz transformation') + `<div class="stack tight" data-u="1" data-gone style="gap:20px"><div class="h0 fig"></div>
        ${card('Lorentz transformation', `<div class="two" style="align-items:center"><div data-at="0:0.21">${M(R`x' = \gamma\,(x - vt)`, 32)}</div><div data-at="0:0.44">${M(R`t' = \gamma\left(t - \frac{vx}{c^2}\right)`, 32)}</div></div><div data-at="0:0.72" style="margin-top:6px">${M(R`y' = y, \qquad z' = z`, 26)}</div>`, 'thm')}
        <div data-at="0:0.85">${card('', `<p class="center">Condition: ${m('|v| < c')}, so that ${m(R`\gamma = 1/\sqrt{1 - v^2/c^2}`)} is a real number</p>`, 'warn')}</div></div>
        <div class="cols" data-s="1" data-gone><div class="col" style="width:600px"><div class="h1 fig"></div></div><div class="col grow">${M(R`\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`, 28)}
          <div class="facts"><div data-at="1:0.14">${m('v = 0.5c')}: &nbsp; ${m(R`\gamma = 1.15`)}</div><div data-at="1:0.32">${m('v = 0.6c')}: &nbsp; ${m(R`\gamma = 1.25`)}</div><div data-at="1:0.47">${m('v = 0.8c')}: &nbsp; ${m(R`\gamma = 5/3 = 1.67`)}</div></div>
          <div data-at="1:0.87">${card('', `<p class="center">No inertial frame moves at ${m('c')}.</p>`, 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the result: the Lorentz transformation. x prime equals gamma, times x minus v t. And t prime equals gamma, times t minus v x over c squared. y and z stay the same. The speed v must be smaller than c.' },
      { anim: true, say: 'Look at gamma. At half the speed of light, it is only one point one five. At zero point six c, it is one point two five, and at zero point eight c, five thirds. Near the speed of light, it grows beyond every limit. And at v equals c, there is no gamma. No inertial frame moves with the light.' },
    ],
  },
  {
    id: 'grid', chapter: 'The grid leans over', draw: drawGrid,
    html: head(3, 'The grid leans over') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone class="stack" style="gap:18px"><p class="note soft" data-at="0:0.14">upwards: ${m('ct')}, so ${B(C.y, 'light')} runs at 45°</p><div data-at="0:0.42">${card('Galileo', '<p>Only the lines of equal place lean. The lines of equal time stay horizontal.</p>')}</div><div data-at="0:0.77">${card('Lorentz', `<p>Both families lean by the same angle ${m(R`\alpha`)}:</p>${M(R`\tan\alpha = \frac{v}{c}`, 25)}`, 'thm')}</div></div>
        <div data-s="1" data-gone class="stack" style="gap:18px"><div data-at="1:0.2">${card('One step of S′', `<p class="center">${m(R`\textcolor{${C.g}}{\Delta x' = 1}`)} and ${m(R`\textcolor{${C.g}}{c\,\Delta t' = 1}`)}</p>`)}</div><div data-at="1:0.54">${card('One step of S', `<p class="center">${m(R`\textcolor{${C.b}}{\Delta x = 1}`)} and ${m(R`\textcolor{${C.b}}{c\,\Delta t = 1}`)}</p>`)}</div><div data-at="1:0.68">${card('', `<p class="center">Both end on the light line: speed ${m('c')} in both frames.</p>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now draw this on the map. We measure time as c t, so that light runs at forty-five degrees. For Galileo, only one family of lines leaned over. Now let the speed grow. Both families lean, by the same angle, towards the light line.' },
      { anim: true, say: 'But the light line itself does not move. One step of x prime, and one step of c t prime, lead along the same line. So in both frames, light moves one unit of length in one unit of time. This is the second postulate, as a picture.' },
    ],
  },
  {
    id: 'example', chapter: 'A worked example', draw: drawExample,
    html: head(3, 'A worked example') + maps(374, `
        <div data-at="0:0.08">${M(R`v = 0.6c, \quad \gamma = 1.25`, 25)}</div>
        <div style="height:300px"><div data-u="1" data-gone><div data-at="0:0.34"><p class="center soft small">units with ${m('c = 1')}</p></div><div data-at="0:0.71" style="margin-top:12px">${M(R`\begin{aligned}x' &= 1.25\,(3 - 0.6\cdot4)\\ &= ${c1('0.75')}\end{aligned}`, 23)}</div><div data-at="0:0.84" style="margin-top:12px">${M(R`\begin{aligned}t' &= 1.25\,(4 - 0.6\cdot3)\\ &= ${c1('2.75')}\end{aligned}`, 23)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.48">${M(R`\begin{aligned}x' &= 1.25\,(4 - 2.4) = ${c1('2')}\\ t' &= 1.25\,(4 - 2.4) = ${c1('2')}\end{aligned}`, 22)}</div><div data-at="1:0.79" style="margin-top:16px">${card('', '<p class="center">light in S, light in S′</p>', 'ok')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.49">${M(R`4^2 - 3^2 = \textcolor{${C.acc}}{7}`, 24)}</div><div data-at="2:0.67">${M(R`2.75^2 - 0.75^2 = \textcolor{${C.acc}}{7}`, 24)}</div><div data-at="2:0.81" style="margin-top:12px">${card('Invariant squared interval', M(R`c^2t'^2 - x'^2 = c^2t^2 - x^2`, 20), 'thm')}</div></div></div>`),
    steps: [
      { anim: true, say: 'An example, with v equal to zero point six c, so gamma is one point two five. We use units in which c is one. An event has x equals three, and t equals four. Then x prime is zero point seven five, and t prime is two point seven five.' },
      { anim: true, say: 'Check it with light. The event x equals four, t equals four is on the light line. In S prime, x prime is two, and t prime is two. So it is on the light line in both frames.' },
      { anim: true, say: 'Go back to the first event. The frames disagree about its place and about its time. But take c squared t squared, minus x squared. In S, this is sixteen minus nine: seven. In S prime, it is also seven. This squared interval from the origin is the same in all these frames.' },
    ],
  },
  {
    id: 'same', chapter: 'At the same time?', draw: drawSame,
    html: head(4, 'At the same time?') + `<div class="stack tight" style="gap:16px"><div class="s0 fig"></div><div class="s1 fig"></div>
        <div data-s="1" class="two" style="align-items:center"><div data-at="1:0.45">${M(R`t' = 1.25\,(0 - 0.6\cdot4)\ \mathrm{s} = -3\ \mathrm{s}`, 25)}</div><div data-at="1:0.7">${card('', '<p class="center">“At the same time” needs a frame.</p>', 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'What is really new here? Take two lamps at rest in S, four light seconds apart. So light needs four seconds from one to the other. In S, they flash at the same time.' },
      { anim: true, say: 'Now the same two flashes in S prime, with v equal to zero point six c. In this frame, the lamps move to the left. The lamp on the right flashes first, and the other one three seconds later. So the words, at the same time, need a frame. Both frames are right.' },
    ],
  },
  {
    id: 'mistake', chapter: 'A common mistake', draw: drawMistake,
    html: head(4, 'A common mistake') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.15">${card('Wrong', M(R`x' = \gamma\,(x - vt), \qquad \textcolor{${C.r}}{t' = t}`, 27), 'bad')}</div>
        <div data-at="0:0.39">${M(R`x = ct: \quad \frac{x'}{t'} = \gamma\,(c - v) = 1.25\cdot0.4c = \textcolor{${C.r}}{0.5c}`, 24)}</div>
        <div data-at="0:0.87">${card('Together', M(R`x' = \gamma\,(x - vt), \qquad t' = \gamma\left(t - \frac{vx}{c^2}\right)`, 25), 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the most common mistake. People write x prime with gamma, but they keep t prime equal to t. Then, for v equal to zero point six c, light to the right moves at only half of c in S prime. The second postulate is broken. The two equations belong together.' },
    ],
  },
  {
    id: 'slow', chapter: 'At low speeds', draw: drawSlow,
    html: head(4, 'At low speeds') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div class="readout"><div><span>${m('c/v')}</span><b class="rd-c"></b></div><div><span>${m(R`\gamma`)}</span><b class="rd-g"></b></div><div class="wide"><span>${m('v/c^2')}, the slope of the green lines of equal time</span><b class="rd-t"></b></div></div>
        <div data-at="0:0.8">${card('The limit', M(R`c \to \infty:\quad x' = x - vt, \quad t' = t`, 25), 'thm')}</div>
        <div data-s="1"><div data-at="1:0.32">${card('', M(R`v = 10\ \mathrm{m/s}:\quad \gamma - 1 \approx 5.6\times10^{-16}`, 25), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'And the old transformation? Keep v fixed, and let c become larger and larger. Gamma goes to one, and the term v x over c squared goes to zero. The lines of equal time become horizontal, and the Galilean map comes back.' },
      { anim: true, say: 'So the old transformation is the limit for low speeds. At ten metres per second, gamma differs from one only in the sixteenth decimal place. In daily life, you never notice it.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(5, 'Try one yourself') + `<div class="cols" style="gap:28px"><div class="col" style="width:340px"><div class="fig"></div></div><div class="col" style="width:340px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        ${card('Question', `<p>${m('v = 0.8c')}. An event has ${m('x = 0')}, ${m(R`t = 3\ \mathrm{s}`)}. Find ${m(R`\gamma`)}, ${m("x'")} and ${m("t'")}.</p>`)}
        <div data-s="1">${M(R`\gamma = \frac{1}{\sqrt{1 - 0.64}} = \frac53`, 24)}</div>
        <div data-s="1"><div data-at="1:0.15">${M(R`x' = \tfrac53\,(0 - 0.8c\cdot3\ \mathrm{s}) = ${c1(R`-4\ \text{light seconds}`)}`, 20)}</div><div data-at="1:0.45" style="margin-top:8px">${M(R`t' = \tfrac53\,(3\ \mathrm{s} - 0) = ${c1(R`5\ \mathrm{s}`)}`, 22)}</div></div>
        <div data-s="1"><div data-at="1:0.69">${card('Check', M(R`5^2 - 4^2 = 9 = 3^2 - 0^2`, 24), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. S prime moves at zero point eight c. In S, an event happens at x equals zero, at time three seconds. Find gamma, x prime and t prime. Pause the video to try it.' },
      { anim: true, say: 'Gamma is five thirds. x prime is gamma, times minus v t, which is minus four light seconds. And t prime is five thirds of three: five seconds. Check the squared interval: twenty-five minus sixteen is nine, and that is three squared.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`\text{the same laws, and the same } c, \text{ in every inertial frame}`)}<p>Einstein’s two postulates, 1905</p></div>
        <div data-s="1" class="card">${M(R`x' = \gamma\,(x - vt), \quad t' = \gamma\left(t - \frac{vx}{c^2}\right), \quad \gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`)}<p>${m('c^2t^2 - x^2')} is the same in ${m('S')} and ${m("S'")}. For ${m(R`v \ll c`)}: the Galilean transformation.</p></div>
        <div data-s="2" class="card">${M(R`\text{next: moving clocks, moving rods, and “at the same time”}`)}<p>measured in a given frame</p></div></div>`,
    steps: [
      { say: 'Let us sum up. The laws of physics have the same form in all inertial frames, and light in a vacuum has the same speed c in all of them.' },
      { say: 'From this follows the Lorentz transformation. It mixes time and place, but c squared t squared, minus x squared, stays the same. At low speeds, the Galilean transformation comes back.' },
      { say: 'In the next class, we study clocks and rods. We shall see why, in a given frame, a moving clock runs slow, and a moving rod is short. Thank you for watching.' },
    ],
  },
];
SCENES.spelt = { 'S prime': 'S′', 'x prime': 'x′', 't prime': 't′', 'capital C': 'C', 'c t': 'ct', 'v t': 'vt', 'v x': 'vx', 'A x': 'Ax', 'B t': 'Bt', 'C t': 'Ct', 'D x': 'Dx', 'A v': 'Av' };
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/relativity/postulates'] = { scenes: SCENES, ...{"duration":474.7,"steps":[{"scene":0,"step":0,"start":0.0,"end":16.9667},{"scene":1,"step":0,"start":16.9667,"end":35.0667},{"scene":1,"step":1,"start":35.0667,"end":52.5333},{"scene":2,"step":0,"start":52.5333,"end":68.2},{"scene":2,"step":1,"start":68.2,"end":80.0667},{"scene":3,"step":0,"start":80.0667,"end":99.4},{"scene":3,"step":1,"start":99.4,"end":116.7},{"scene":4,"step":0,"start":116.7,"end":135.4},{"scene":4,"step":1,"start":135.4,"end":151.8667},{"scene":4,"step":2,"start":151.8667,"end":167.6667},{"scene":5,"step":0,"start":167.6667,"end":184.5667},{"scene":5,"step":1,"start":184.5667,"end":204.2},{"scene":5,"step":2,"start":204.2,"end":216.1},{"scene":6,"step":0,"start":216.1,"end":232.6667},{"scene":6,"step":1,"start":232.6667,"end":254.2},{"scene":7,"step":0,"start":254.2,"end":270.7333},{"scene":7,"step":1,"start":270.7333,"end":286.5333},{"scene":8,"step":0,"start":286.5333,"end":303.9333},{"scene":8,"step":1,"start":303.9333,"end":316.7333},{"scene":8,"step":2,"start":316.7333,"end":336.5},{"scene":9,"step":0,"start":336.5,"end":348.1333},{"scene":9,"step":1,"start":348.1333,"end":366.1},{"scene":10,"step":0,"start":366.1,"end":384.0},{"scene":11,"step":0,"start":384.0,"end":398.8667},{"scene":11,"step":1,"start":398.8667,"end":410.5},{"scene":12,"step":0,"start":410.5,"end":425.3},{"scene":12,"step":1,"start":425.3,"end":441.9333},{"scene":13,"step":0,"start":441.9333,"end":449.9},{"scene":13,"step":1,"start":449.9,"end":462.3333},{"scene":13,"step":2,"start":462.3333,"end":474.7}],"cues":[[0.3,3.19,"Welcome to this class on the two postulates."],[3.19,7.49,"In the last class, light did not fit into the Galilean transformation."],[7.49,12.27,"In nineteen oh five, Einstein started again, from two short sentences."],[12.27,16.97,"We follow them, step by step, to a new transformation of space and time."],[17.27,19.58,"Here is the first postulate."],[19.58,23.25,"The laws of physics take the same form in every inertial frame."],[23.25,27.14,"Not only mechanics, as for Galileo, but all of physics."],[27.14,30.93,"Move a magnet into a coil, or move the coil over the magnet."],[30.93,32.86,"The current is the same."],[32.86,35.07,"Only the relative motion counts."],[35.37,37.31,"The second postulate."],[37.31,44.03,"The speed of light in a vacuum is the same constant c in every inertial frame, and it does not depend on the motion of the source."],[44.03,46.82,"Here, two lamps flash when they meet."],[46.82,50.18,"One is at rest, and one moves at half of c."],[50.18,52.53,"The light of both stays together."],[52.83,56.39,"Now one flash, at the moment when the two origins meet."],[56.39,60.9,"In S, the light is a growing sphere, and its centre is the origin of S."],[60.9,66.21,"In S′, the light is a growing sphere too, but its centre is the origin of S′."],[66.21,68.2,"The speed is c in both."],[68.5,71.2,"How can one flash have two centres?"],[71.2,74.28,"With one time for all frames, it cannot."],[74.28,77.59,"So the equation t′ equals t has to go."],[77.59,80.07,"Let us find out what replaces it."],[80.37,86.56,"As before, S′ moves at speed v along the x axis of S, and the origins meet at time zero."],[86.56,90.2,"A free particle has constant velocity in both frames."],[90.2,94.45,"So a straight line on the map of space and time must stay a straight line."],[94.45,97.17,"And no place and no moment is special."],[97.17,99.4,"This makes the transformation linear."],[99.7,106.0,"So x′ is Ax plus Bt, and t′ is Ct plus Dx, with four constants."],[106.0,111.39,"The origin of S′ is the line x equals vt, and there, x′ is zero."],[111.39,116.7,"So B is minus Av, and x′ equals A, times x minus vt."],[117.0,118.5,"Now the light."],[118.5,122.06,"The front that runs to the right is x equals ct."],[122.06,126.85,"By the second postulate, it is also x′ equals ct′."],[126.85,130.15,"Put both in, and write beta for v over c."],[130.15,135.4,"We get: C, plus D times c, equals A, times one minus beta."],[135.7,139.5,"The front that runs to the left is x equals minus ct."],[139.5,144.91,"It gives C, minus D times c, equals A, times one plus beta."],[144.91,148.6,"Add the two equations, and C equals A."],[148.6,151.87,"Subtract them, and D equals minus A beta over c."],[152.17,156.81,"So t′ equals A, times t minus vx over c squared."],[156.81,158.74,"Look at this formula."],[158.74,161.88,"The time in S′ depends on the position x."],[161.88,167.67,"Two events at the same time in S, but at different places along x, have different times in S′."],[167.97,170.38,"One constant is left: A."],[170.38,172.95,"Now we need the first postulate."],[172.95,176.65,"Seen from S′, the frame S moves at minus v."],[176.65,179.61,"No frame is special, and no direction."],[179.61,184.57,"So the way back has the same form, with the same A, and with minus v in place of v."],[184.87,186.55,"Go there and back."],[186.55,191.49,"Put x and t into x′ equals A, times x minus vt."],[191.49,193.96,"The terms with t′ cancel."],[193.96,199.86,"What is left is x′, times A squared, times one minus v squared over c squared."],[199.86,202.49,"But there and back must change nothing."],[202.49,204.2,"So this factor is one."],[204.5,209.34,"So A is one over the square root of one minus v squared over c squared."],[209.34,214.11,"We take the positive root, because at v equals zero, nothing may change."],[214.11,216.1,"This number is called gamma."],[216.4,219.64,"Here is the result: the Lorentz transformation."],[219.64,223.37,"x′ equals gamma, times x minus vt."],[223.37,227.96,"And t′ equals gamma, times t minus vx over c squared."],[227.96,230.22,"y and z stay the same."],[230.22,232.67,"The speed v must be smaller than c."],[232.97,234.49,"Look at gamma."],[234.49,238.64,"At half the speed of light, it is only one point one five."],[238.64,244.92,"At zero point six c, it is one point two five, and at zero point eight c, five thirds."],[244.92,248.39,"Near the speed of light, it grows beyond every limit."],[248.39,251.45,"And at v equals c, there is no gamma."],[251.45,254.2,"No inertial frame moves with the light."],[254.5,256.57,"Now draw this on the map."],[256.57,261.12,"We measure time as ct, so that light runs at forty-five degrees."],[261.12,264.87,"For Galileo, only one family of lines leaned over."],[264.87,266.96,"Now let the speed grow."],[266.96,270.73,"Both families lean, by the same angle, towards the light line."],[271.03,273.82,"But the light line itself does not move."],[273.82,278.95,"One step of x′, and one step of ct′, lead along the same line."],[278.95,283.61,"So in both frames, light moves one unit of length in one unit of time."],[283.61,286.53,"This is the second postulate, as a picture."],[286.83,292.43,"An example, with v equal to zero point six c, so gamma is one point two five."],[292.43,295.3,"We use units in which c is one."],[295.3,298.88,"An event has x equals three, and t equals four."],[298.88,303.93,"Then x′ is zero point seven five, and t′ is two point seven five."],[304.23,305.87,"Check it with light."],[305.87,310.09,"The event x equals four, t equals four is on the light line."],[310.09,314.04,"In S′, x′ is two, and t′ is two."],[314.04,316.73,"So it is on the light line in both frames."],[317.03,319.2,"Go back to the first event."],[319.2,322.69,"The frames disagree about its place and about its time."],[322.69,326.35,"But take c squared t squared, minus x squared."],[326.35,329.8,"In S, this is sixteen minus nine: seven."],[329.8,332.52,"In S′, it is also seven."],[332.52,336.5,"This squared interval from the origin is the same in all these frames."],[336.8,338.87,"What is really new here?"],[338.87,342.59,"Take two lamps at rest in S, four light seconds apart."],[342.59,345.65,"So light needs four seconds from one to the other."],[345.65,348.13,"In S, they flash at the same time."],[348.43,353.39,"Now the same two flashes in S′, with v equal to zero point six c."],[353.39,356.3,"In this frame, the lamps move to the left."],[356.3,360.68,"The lamp on the right flashes first, and the other one three seconds later."],[360.68,364.31,"So the words, at the same time, need a frame."],[364.31,366.1,"Both frames are right."],[366.4,368.81,"Here is the most common mistake."],[368.81,373.17,"People write x′ with gamma, but they keep t′ equal to t."],[373.17,379.18,"Then, for v equal to zero point six c, light to the right moves at only half of c in S′."],[379.18,381.63,"The second postulate is broken."],[381.63,384.0,"The two equations belong together."],[384.3,386.31,"And the old transformation?"],[386.31,389.92,"Keep v fixed, and let c become larger and larger."],[389.92,394.63,"Gamma goes to one, and the term vx over c squared goes to zero."],[394.63,398.87,"The lines of equal time become horizontal, and the Galilean map comes back."],[399.17,402.63,"So the old transformation is the limit for low speeds."],[402.63,407.71,"At ten metres per second, gamma differs from one only in the sixteenth decimal place."],[407.71,410.5,"In daily life, you never notice it."],[410.8,412.59,"Here is one for you."],[412.59,415.51,"S′ moves at zero point eight c."],[415.51,420.21,"In S, an event happens at x equals zero, at time three seconds."],[420.21,423.46,"Find gamma, x′ and t′."],[423.46,425.3,"Pause the video to try it."],[425.6,427.7,"Gamma is five thirds."],[427.7,432.7,"x′ is gamma, times minus vt, which is minus four light seconds."],[432.7,436.57,"And t′ is five thirds of three: five seconds."],[436.57,441.93,"Check the squared interval: twenty-five minus sixteen is nine, and that is three squared."],[442.23,443.8,"Let us sum up."],[443.8,449.9,"The laws of physics have the same form in all inertial frames, and light in a vacuum has the same speed c in all of them."],[450.2,453.05,"From this follows the Lorentz transformation."],[453.05,458.83,"It mixes time and place, but c squared t squared, minus x squared, stays the same."],[458.83,462.33,"At low speeds, the Galilean transformation comes back."],[462.63,465.83,"In the next class, we study clocks and rods."],[465.83,471.67,"We shall see why, in a given frame, a moving clock runs slow, and a moving rod is short."],[471.67,473.44,"Thank you for watching."]]} };
})();
