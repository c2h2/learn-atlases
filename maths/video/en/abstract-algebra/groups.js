/* Made by /videos/classes/build.py from kit.js and scenes/maths/abstract-algebra/groups.js: change those, not this file. */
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

/* Class video for maths/abstract-algebra/groups: the scenes, their narration and their drawings.
 * The card is a triangle in its outline: a symmetry is a 2 x 2 matrix, `move(g, s)` is the part s of its movement (flips are
 * seen from above). Places 1, 2, 3 belong to the outline, the green, orange and blue corners to the card. As in the lesson,
 * ab means first b, then a. Every range of go() is the place of its phrase in work/.../phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const PLACE = ring(3), CORNER = [C.g, C.o, C.b], FRONT = '#4a4290', BACK = '#35435f', BASE = '#1b2131';
const det2 = A => A[0][0] * A[1][1] - A[0][1] * A[1][0], op1 = f => `opacity="${n2(f)}"`;
function move(g, s = 1) {
  if (g === 'e') return I2; if (g === 'r') return rot(120 * RAD * s); if (g === 'R') return rot(240 * RAD * s);
  const f = (90 + 120 * (g - 1)) * RAD; return matmul(rot(f), matmul([[1, 0], [0, Math.cos(Math.PI * s)]], rot(-f)));   // g = '1', '2', '3': the flip about the axis through that place
}
const ELS = ['e', 'r', 'R', '1', '2', '3'], LAB = { e: '/e/', r: '/r/', R: '/r/^{2}', 1: '/s/_{1}', 2: '/s/_{2}', 3: '/s/_{3}' };
const prod = (g, h) => ELS.find(k => { const A = move(k), B = matmul(move(g), move(h)); return Math.abs(A[0][0] - B[0][0]) + Math.abs(A[0][1] - B[0][1]) + Math.abs(A[1][0] - B[1][0]) + Math.abs(A[1][1] - B[1][1]) < 1e-6; });
const CAYLEY = ELS.map(g => ELS.map(h => prod(g, h)));
const box = (x, y, w, h, col, wd = 3, f = 1, rx = 9, fill = 'none') => f <= 0 ? '' : `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${rx}" fill="${fill}" stroke="${col}" stroke-width="${wd}" ${op1(f)}/>`;
const tile = (x, y, w, h, s, fill, f = 1, ink = C.ink, size = 34) => f <= 0 ? '' : `<g ${op1(f)}><rect x="${n2(x)}" y="${n2(y)}" width="${w}" height="${h}" rx="10" fill="${fill}"/>${mth(x + w / 2, y + h / 2 + size * 0.34, String(s), ink, size, 'middle', 'stroke="none"').replace('stroke="#131722" stroke-width="6" ', '')}</g>`;

/** The card at A inside its outline: centre [cx, cy], radius r. `f`, `frame`, `nums`, `dots` are opacities, `glow` rings some corners. */
function tri(cx, cy, r, A, { f = 1, frame = 1, nums = 0, dots = 1, big = 1, shift = [0, 0], axis = 0, axf = 1, glow = [], gf = 1, body = true } = {}) {
  if (f <= 0) return '';
  const at = (v, k, d = [0, 0]) => [cx + r * k * v[0] + d[0], cy - r * k * v[1] + d[1]], pts = q => q.map(z => n2(z[0]) + ',' + n2(z[1])).join(' '), sz = r > 100 ? 26 : r > 60 ? 21 : 18; let o = '';
  if (frame > 0) o += `<polygon points="${pts(PLACE.map(v => at(v, 1.13)))}" fill="none" stroke="#6a7390" stroke-width="${r > 100 ? 3 : 2}" stroke-linejoin="round" ${op1(frame)}/>`;
  if (nums > 0) PLACE.forEach((v, i) => { const q = at(v, 1.13 + (sz * 0.92) / r); const d = axis === i + 1 ? 32 * axf : 0; o += mth(q[0] + d * v[1], q[1] - d * v[0] * (i === 1 ? 1 : -1) * (i ? 1 : 0) + sz * 0.34, String(i + 1), C.ink2, sz, 'middle', op1(nums)); });
  if (body) {
    const w = PLACE.map(v => mul(A, v)), up = det2(A) > 0; o += `<polygon points="${pts(w.map(v => at(v, big, shift)))}" fill="${up ? FRONT : BACK}" stroke="${up ? C.acc : '#8b98b8'}" stroke-width="${r > 100 ? 3 : 2}" stroke-linejoin="round"/>`;
    if (dots > 0) w.forEach((v, i) => { const q = at(v, 0.7 * big, shift); o += `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${n2(r * 0.115)}" fill="${CORNER[i]}" ${op1(dots)}/>` + (glow.includes(i + 1) && gf > 0 ? `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${n2(r * 0.21)}" fill="none" stroke="#ffffff" stroke-width="3" ${op1(gf)}/>` : ''); });
  }
  if (axis > 0) { const v = PLACE[axis - 1]; o += line(PX, ...at(v, 1.36), ...at(v, -0.92), '#ffffff', 2.5, DASH + ' ' + op1(0.75 * axf)); }
  return `<g ${op1(f)}>${o}</g>`;
}
/** A film strip: the card at the start, then after each move. t[k] is how far move k has come; the card travels from place to place. */
function strip(x0, dx, y, r, moves, t, { f = 1, glow = [], gf = 0 } = {}) {
  let o = tri(x0, y, r, I2, { nums: 1, glow, gf }), A = I2, late1 = '', names = '';
  moves.forEach((g, k) => {
    const s = t[k], X = x0 + k * dx, Y = X + dx, B = matmul(move(g), A); if (s > 0) {
      o += tri(Y, y, r, B, { frame: clamp(3 * s), nums: clamp(3 * s), body: false }) + arrow(PX, X + 0.92 * r + 8, y - 0.18 * r, Y - 0.92 * r - 8, y - 0.18 * r, C.ink3, 3, clamp(3 * s));
      late1 += tri(lerp(X, Y, s), y, r, matmul(move(g, s), A), { frame: 0, glow: k === moves.length - 1 ? glow : [], gf }); names += mth((X + Y) / 2, y - 0.18 * r - 16, LAB[g], C.ink, r > 60 ? 28 : 24, 'middle', op1(clamp(3 * s)));
    } A = B;
  });
  return `<g ${op1(f)}>${o}${late1}${names}</g>`;
}
/** The Cayley table of the triangle from (x, y): show(i, j) is the opacity of an entry. */
function cayley(x, y, w, h, show = () => 1, size = 26) {
  const pos = (i, j) => [x + (j + 1) * (w + 4), y + (i + 1) * (h + 4)]; let o = '';
  ELS.forEach((g, i) => { const a = pos(i, -1), b = pos(-1, i); o += mth(a[0] + w / 2, a[1] + h / 2 + size * 0.34, LAB[g], C.ink2, size) + mth(b[0] + w / 2, b[1] + h / 2 + size * 0.34, LAB[g], C.ink2, size); });
  o += line(PX, x + w + 1, y + 6, x + w + 1, y + 7 * (h + 4) - 4, '#4a5268', 2) + line(PX, x + 6, y + h + 1, x + 7 * (w + 4) - 4, y + h + 1, '#4a5268', 2);
  o += cells(...pos(0, 0), CAYLEY.map(q => q.map(() => '')), { w, h, gap: 4, fill: () => BASE, op: (i, j) => +(show(i, j) < 1) });
  return [o + cells(...pos(0, 0), CAYLEY.map(q => q.map(k => LAB[k])), { w, h, gap: 4, size, op: show, fill: (i, j) => 'erR'.includes(CAYLEY[i][j]) ? FRONT : BACK }), pos];
}

/** A figure whose lower layer changes rarely: it is written again only when it differs. */
function layers(el, w, h, base, over) {
  if (el.base !== base) { el.base = base; el.innerHTML = `<div style="position:relative">${svg(w, h, base)}<div style="position:absolute;left:0;top:0"></div></div>`; }
  el.firstChild.lastChild.innerHTML = svg(w, h, over, null);
}

function drawTitle(root, step, u) {
  // a field of cards; every card makes one movement after another, each in its own time
  let o = '';
  for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) {
    const z = 3.2 * u + ((i * 5 + j * 3) % 7) / 7, k = Math.floor(z), s = go(z - k, 0.25, 0.75), list = ['r', '1', 'r', '3', 'R', '2']; let A = I2;
    for (let q = 0; q < k; q++) A = matmul(move(list[(i + 2 * j + q) % 6]), A);
    o += tri(40 + j * 150 + (i % 2 ? 75 : 0) - 40, 76 + i * 146, 58, matmul(move(list[(i + 2 * j + k) % 6], s), A), { f: 0.62 });
  }
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawSix(root, step, u) {
  // the movements one after another; the six small pictures on the right keep the results
  const cx = 280, cy = 290, r = 180, th = [0, 0, 0, 0, 0, 0]; let o = '', nm = '';
  if (step < 1) {
    const inn = go(u, 0.17, 0.33), up = go(u, 0.7, 0.78) - go(u, 0.86, 0.95);
    o = tri(cx, cy, r, rot(8 * RAD * (1 - inn) + 0.2 * up), { nums: go(u, 0.4, 0.46), dots: go(u, 0.54, 0.6), frame: go(u, 0.12, 0.18), big: 1 + 0.12 * (1 - inn) + 0.14 * up, shift: [70 * (1 - inn), -36 * (1 - inn) - 34 * up] });
  } else if (step === 1) {
    const a = go(u, 0.4, 0.58) + go(u, 0.8, 0.92); th[0] = go(u, 0.2, 0.25); th[1] = go(u, 0.68, 0.73); th[2] = go(u, 0.92, 0.97);
    o = tri(cx, cy, r, rot(120 * RAD * a), { nums: 1 }); nm = a >= 2 ? 'R' : a >= 1 && u < 0.8 ? 'r' : a <= 0 && u > 0.2 ? 'e' : '';
  } else {
    th[0] = th[1] = th[2] = 1; const T = [[0.31, 0.45, 0.53, 0.57], [0.6, 0.65, 0.67, 0.7], [0.71, 0.77, 2, 3]]; let A = rot(240 * RAD + 120 * RAD * go(u, 0, 0.08)), ax = 0, axf = 0;
    T.forEach(([a, b, c, d], k) => { th[3 + k] = go(u, b, b + 0.04); if (u > (k ? T[k - 1][3] : 0.08) && u <= d) { ax = k + 1; axf = k ? 1 : go(u, 0.12, 0.17); const s = go(u, a, b) - go(u, c, d); A = move(String(k + 1), s); nm = s >= 1 ? String(k + 1) : ''; } });
    o = tri(cx, cy, r, A, { nums: 1, axis: ax, axf, glow: [1], gf: during(u, 0.4, 0.53) });
  }
  if (nm) o += mth(cx, 474, LAB[nm], C.ink, 44);
  let e = ''; ELS.forEach((g, i) => { const x = 2 + (i % 3) * 188, y = 4 + Math.floor(i / 3) * 238, f = th[i]; e += box(x, y, 180, 226, C.rule, 1.5, 1, 14, '#161b29') + tri(x + 90, y + 98, 58, move(g), { f, nums: 1 }) + mth(x + 90, y + 206, LAB[g], C.ink, 30, 'middle', op1(f)); });
  figs(root, svg(560, 500, o), svg(560, 472, e, null));
}

function drawOrder(root, step, u) {
  // two film strips: r s1 above, s1 r below
  const y = [120, 336]; let o = '';
  const big = step < 1 ? 1 : step > 1 ? 0 : 1 - go(u, 0, 0.04);
  if (big > 0) {
    const v = step < 1 ? u : 1, a = go(v, 0.52, 0.57), b = go(v, 0.62, 0.67), c = go(v, 0.76, 0.82);
    if (v < 0.42) o += strip(254, 330, 236, 86, ['2', 'r'], [go(v, 0.08, 0.2), go(v, 0.22, 0.34)], { f: go(v, 0, 0.04) * (1 - go(v, 0.38, 0.42)) });
    o += `<g ${op1(big)}>` + mth(330, 200, '/a/', C.acc, 120, 'middle', op1(go(v, 0.42, 0.47))) + mth(430, 200, '/b/', C.g, 120, 'middle', op1(go(v, 0.44, 0.49)))
      + arrow(PX, 440, 312, 440, 236, C.g, 4, a) + text(440, 348, 'first', C.g, 28, 'start', op1(a)) + arrow(PX, 326, 312, 326, 236, C.acc, 4, b) + text(326, 348, 'then', C.acc, 28, 'end', op1(b))
      + mth(840, 188, '/f/ ( /g/ ( /x/ ) )', C.ink2, 58, 'middle', op1(c)) + text(840, 262, 'g works first, then f', C.ink2, 25, 'middle', op1(c)) + '</g>';
  }
  if (step > 0) {
    const f1 = step > 1 ? 1 : go(u, 0.04, 0.08), t1 = step > 1 ? [1, 1] : [go(u, 0.2, 0.29), go(u, 0.3, 0.39)], q = step > 1 ? 1 : go(u, 0.89, 0.93), later = step === 1 && u > 0.7;
    o += strip(130, 330, y[0], 74, ['1', 'r'], t1, { f: f1, glow: later ? [1, 2] : [3], gf: step > 1 ? 0 : later ? during(u, 0.72, 0.87) : during(u, 0.55, 0.7) });
    o += mth(944, y[0] + 6, '/r/ /s/_{1}', C.ink, 40, 'start', op1(f1)) + mth(1024, y[0] + 6, '= /s/_{3}', C.ink, 40, 'start', op1(q));
  }
  if (step > 1) {
    const q = go(u, 0.72, 0.77), z = go(u, 0.86, 0.9);
    o += strip(130, 330, y[1], 74, ['r', '1'], [go(u, 0.2, 0.29), go(u, 0.3, 0.39)], { f: go(u, 0.03, 0.07), glow: [2], gf: during(u, 0.43, 0.68) });
    o += mth(944, y[1] + 6, '/s/_{1} /r/', C.ink, 40, 'start', op1(go(u, 0.03, 0.07))) + mth(1024, y[1] + 6, '= /s/_{2}', C.ink, 40, 'start', op1(q)) + mth(944, 236, '/r/ /s/_{1}  ≠  /s/_{1} /r/', C.y, 34, 'start', op1(z));
  }
  put(root, '.fig', svg(1168, 440, o));
}

function drawTable(root, step, u) {
  const w = 66, h = 60, show = (i, j) => { if (step > 0) return 1; const all = go(u, 0.86 + (i * 6 + j) * 0.0028, 0.89 + (i * 6 + j) * 0.0028); return i === 1 && j === 3 ? Math.max(all, go(u, 0.56, 0.6)) : i === 3 && j === 1 ? Math.max(all, go(u, 0.76, 0.8)) : all; };
  const [base, pos] = cayley(18, 14, w, h, show); let o = ''; const at = (i, j, m = 1, n = 1, col = '#ffffff', f = 1) => { const q = pos(i, j); return box(q[0] - 3, q[1] - 3, n * (w + 4) + 2, m * (h + 4) + 2, col, 3, f); };
  if (step < 1) {
    o += at(0, -1, 6, 1, C.acc, during(u, 0.24, 0.35)) + at(-1, 0, 1, 6, C.g, during(u, 0.35, 0.44));
    [[1, 3, 0.47, 0.66], [3, 1, 0.67, 0.85]].forEach(([i, j, a, b]) => { o += at(i, -1, 1, 1, C.acc, during(u, a, b)) + at(-1, j, 1, 1, C.g, during(u, a + 0.03, b)) + at(i, j, 1, 1, '#ffffff', during(u, a + 0.05, b)); });
  } else {
    o += at(0, 0, 6, 6, '#ffffff', during(u, 0.06, 0.28)) + at(0, 0, 1, 6, '#ffffff', during(u, 0.31, 0.54)) + at(-1, 0, 1, 6, C.g, during(u, 0.33, 0.54));
    CAYLEY.forEach((q, i) => { const j = q.indexOf('e'), s = i === 0 ? 0 : i < 3 ? 1 : 2; o += at(i, j, 1, 1, '#ffffff', step > 1 ? 1 : go(u, 0.57 + 0.012 * i, 0.6 + 0.012 * i)); });
  }
  layers(root.querySelector('.fig'), 520, 476, base, o);
}

function drawAxioms(root, step, u) {
  if (step < 1) {   // two elements leave copies in the machine, and one element comes back into G
    const G = go(u, 0.26, 0.32), a = go(u, 0.42, 0.54), b = go(u, 0.48, 0.6), c = go(u, 0.68, 0.8), closed = go(u, 0.83, 0.88), A = [200, 128], B = [250, 226], P = [440, 190], S1 = [802, 128], S2 = [802, 212];
    let o = `<ellipse cx="330" cy="172" rx="270" ry="142" fill="${closed > 0 ? C.g : C.acc}" fill-opacity="${n2(0.1 + 0.08 * closed)}" stroke="${closed > 0.5 ? C.g : C.acc}" stroke-width="${n2(2.5 + 2 * closed)}" ${op1(G)}/>` + mth(78, 62, '/G/', closed > 0.5 ? C.g : C.acc, 38, 'middle', op1(G));
    [[360, 84], [350, 274], [140, 200], [480, 254], [500, 120], [300, 164]].forEach(q => { o += dot(PX, ...q, C.ink3, 7, op1(G)); });
    o += `<g ${op1(go(u, 0.33, 0.39))}>` + box(752, 78, 268, 184, C.ink3, 2, 1, 16, '#1a2033') + text(932, 164, 'the', C.ink2, 24) + text(932, 194, 'operation', C.ink2, 24) + '</g>';
    const n = (q, s, col, f = 1) => node(q, s, { r: 31, fill: '#1d2336', ring: col, ink: C.ink, size: 31, op: f, wd: 3 }), way = (p, q, s, up) => [lerp(p[0], q[0], s), lerp(p[1], q[1], s) - up * 4 * s * (1 - s)];
    o += n(A, '/a/', C.acc, G) + n(B, '/b/', C.g, G); if (a > 0) o += n(way(A, S1, a, 26), '/a/', C.acc); if (b > 0) o += n(way(B, S2, b, -30), '/b/', C.g); if (c > 0) o += n(way([1020, 170], P, c, 26), '/a//b/', C.ink);
    figs(root, svg(1168, 344, o)); return;
  }
  const v = step > 1 ? 1 : u, s = go(v, 0.3, 0.38); const y = 30, w = 66; let p = '', q, t;
  ['/a/', '/b/', '/c/'].forEach((x, i) => { p += tile(41 + i * 88, y + 14, w, w, x, [FRONT, '#1f6b52', '#8a4a2c'][i]); }); p += box(lerp(31, 119, s), y + 4, 174, w + 20, '#ffffff', 3, go(v, 0.2, 0.25), 16);
  const e = go(v, 0.54, 0.63), a = go(v, 0.7, 0.77) - go(v, 0.79, 0.87);
  q = tile(lerp(74, 129, e), y + 14, w, w, '/e/', '#39415a', 1 - e) + tile(lerp(162, 129, e), y + 14, w, w, '/a/', FRONT);
  t = tri(136, y + 60, 60, rot(120 * RAD * a)) + mth(246, y + 34, v < 0.785 ? '/a/' : '/a/^{−1}', C.ink, 32, 'middle', op1(go(v, 0.69, 0.73)));
  figs(root, undefined, svg(324, 152, p), svg(324, 152, q), svg(324, 152, t));
  root.querySelectorAll('.ax').forEach((n, i) => { n.style.opacity = n2(go(v, [0.13, 0.45, 0.66][i], [0.18, 0.5, 0.71][i])); });
}

const mark = k => `<svg width="34" height="34" viewBox="0 0 34 34" style="display:block;margin:4px auto 0">${k === 1 ? `<path d="M6 18 L14 26 L29 8" fill="none" stroke="${C.g}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : k === -1 ? `<path d="M7 7 L27 27 M27 7 L7 27" stroke="${C.r}" stroke-width="5" stroke-linecap="round"/>` : `<path d="M11 17 L23 17" stroke="#4a5268" stroke-width="4" stroke-linecap="round"/>`}</svg>`;
const SETS = [k => k % 2 !== 0, k => k >= 0, () => true, () => true];
function drawFail(root, step, u) {
  // jumps on the number line; the bright points belong to the set
  const X = k => 584 + (k - 0.5) * 96, y = 186, f = step < 1 ? go(u, 0.3, 0.36) : go(u, 0.04, 0.1), inn = k => lerp(step ? +SETS[step - 1](k) : 0, +SETS[step](k), f); let o = line(PX, 14, y, 1154, y, '#4a5268', 2);
  const lab = (x, yy, s, c, t, anchor = 'middle') => mth(x, yy, s, c, 27, anchor, op1(t));
  const hop = (a, b, t, c, h, s, ex = '') => { if (t < 0.03) return ''; const pt = z => [lerp(X(a), X(b), z), y - 16 - h * 4 * z * (1 - z)], q = []; for (let i = 0; i <= 40; i++) { const z = pt(t * i / 40), w = pt(t); if (Math.hypot(z[0] - w[0], z[1] - w[1]) > 13) q.push(z); } const e = pt(t), d = pt(Math.max(0, t - 0.06)); return path(PX, q, c, 4, ex) + arrow(PX, ...add(e, scl(unit(add(e, d, -1)), 24), -1), ...e, c, 4.5) + lab((X(a) + X(b)) / 2, y - 26 - h, s, c, go(t, 0.5, 1)); };
  const halo = (k, c, t) => t <= 0 ? '' : `<circle cx="${X(k)}" cy="${y}" r="21" fill="none" stroke="${c}" stroke-width="4" ${op1(t)}/>`;
  for (let k = -5; k <= 6; k++) { const a = inn(k); o += dot(PX, X(k), y, C.bg, 10, `stroke="#4a5268" stroke-width="2.5"`) + (a > 0 ? dot(PX, X(k), y, C.b, 11, op1(a)) : '') + mth(X(k), y + 50, minus(k), a > 0.5 ? C.ink : C.ink3, 25); }
  let ok = [0, 0, 0, 0];
  if (step === 0) { o += halo(1, C.g, during(u, 0.5, 0.72)) + hop(1, 2, go(u, 0.55, 0.64), C.g, 56, '+1') + halo(2, C.r, go(u, 0.68, 0.72)); if (u > 0.85) ok = [-1, 0, 0, 0]; }
  else if (step === 1) { o += halo(0, C.g, go(u, 0.46, 0.52)) + hop(0, 1, go(u, 0.68, 0.74), C.g, 104, '+1') + (u > 0.8 ? hop(1, 0, go(u, 0.8, 0.86), C.o, 32, '−1 ?', 'stroke-dasharray="6 7"') : '') + halo(-1, C.r, go(u, 0.88, 0.92)); ok = [u > 0.34, u > 0.38, u > 0.55, u > 0.92 ? -1 : 0].map(Number); }
  else if (step === 2) {
    o += halo(1, C.ink, during(u, 0.22, 0.4)) + hop(1, 0, go(u, 0.29, 0.34), C.o, 40, '−1') + hop(0, -1, go(u, 0.35, 0.41), C.o, 40, '−1') + halo(-1, C.o, go(u, 0.42, 0.46)) + lab(X(-1) - 60, 84, '(1 − 1) − 1 = −1', C.o, go(u, 0.42, 0.46), 'end');
    o += halo(1, C.g, go(u, 0.68, 0.72)) + lab(X(1) + 60, 84, '1 − (1 − 1) = 1 − 0 = 1', C.g, go(u, 0.58, 0.63), 'start'); ok = [u > 0.12, u > 0.86 ? -1 : 0, 0, 0].map(Number);
  } else { o += halo(0, C.g, go(u, 0.36, 0.42)) + hop(0, 3, go(u, 0.48, 0.58), C.g, 92, '+3') + (u > 0.6 ? hop(3, 0, go(u, 0.6, 0.69), C.o, 34, '−3') : ''); ok = [u > 0.12, u > 0.2, u > 0.42, u > 0.68].map(Number); }
  put(root, '.fig', svg(1168, 262, o)); root.querySelectorAll('.ok').forEach((n, i) => { if (n.k !== ok[i]) { n.k = ok[i]; n.innerHTML = mark(ok[i]); } });
  const bad = ok.includes(-1), all = ok.every(z => z === 1), key = step + (bad ? 'b' : all ? 'a' : '-'), v = root.querySelector('.verdict');
  say(root, '.set', (step < 1 && u < 0.27) ? 'Sets of numbers' : ['The odd integers, with addition', 'The set 0, 1, 2, 3, … with addition', 'All integers, with subtraction', 'All integers, with addition'][step]);
  if (v.k !== key) { v.k = key; v.innerHTML = bad ? `<b style="color:${C.r}">not a group</b>` : all ? `<b style="color:${C.g}">an abelian group of infinite order</b>` : '&nbsp;'; }
}

function drawClock(root, step, u) {
  // zero in place of twelve; the hand adds, clockwise
  const c = [270, 250], at = (h, r) => [c[0] + r * Math.sin(h / 12 * TAU), c[1] - r * Math.cos(h / 12 * TAU)], swap = step ? 1 : go(u, 0.26, 0.34), arc = (a, b, r, col, f = 1) => { const q = []; for (let i = 0; i <= 60; i++) q.push(at(lerp(a, b, i / 60), r)); return b - a < 0.02 ? '' : path(PX, q, col, 8, op1(f)); };
  let o = `<circle cx="${c[0]}" cy="${c[1]}" r="206" fill="#171c2b" stroke="#4a5268" stroke-width="3"/>`, h = 0, on = [];
  if (step < 1) { h = u < 0.44 ? 9 * go(u, 0.36, 0.43) : 9 + 5 * go(u, 0.5, 0.62); o += arc(9, Math.max(9, h), 224, C.g); on = u > 0.43 && u < 0.5 ? [9] : u > 0.62 ? [2, 9] : []; }
  else {
    const b = go(u, 0.02, 0.1), p = 4 * go(u, 0.55, 0.62), q = 8 * go(u, 0.65, 0.76); h = b < 1 ? 14 - 2 * b : p + q; o += arc(9, 14, 224, C.g, 1 - go(u, 0, 0.06)) + arc(0, p, 224, C.g) + arc(4, 4 + q, 224, C.o); on = u > 0.34 && u < 0.5 ? [0] : u >= 0.5 ? [4, 8] : [];
  }
  for (let k = 0; k < 12; k++) o += node(at(k, 170), k ? String(k) : swap > 0 && swap < 1 ? '' : swap ? '0' : '12', { r: 25, fill: on.includes(k) ? (k === 8 && step ? '#8a4a2c' : '#1f6b52') : '#1d2336', ring: on.includes(k) ? (k === 8 && step ? C.o : C.g) : '#39415a', size: 26 });
  if (swap > 0 && swap < 1) o += mth(...add(at(0, 170), [0, 9]), swap < 0.5 ? '12' : '0', C.ink, 26, 'middle', op1(Math.abs(2 * swap - 1)));
  o += arrow(PX, ...c, ...at(h, 132), C.ink, 6) + `<circle cx="${c[0]}" cy="${c[1]}" r="9" fill="${C.ink}"/>`;
  put(root, '.fig', svg(540, 500, o));
}

const U15 = [1, 2, 4, 7, 8, 11, 13, 14];
function drawUnits(root, step, u) {
  if (step < 1) {   // 2b modulo 6 goes round 0, 2, 4 and never meets 1
    const c = [230, 212], P = Array.from({ length: 6 }, (_, k) => [c[0] + 150 * Math.sin(k / 6 * TAU), c[1] - 150 * Math.cos(k / 6 * TAU)]), t = [go(u, 0.55, 0.59), go(u, 0.6, 0.64), go(u, 0.66, 0.71)], z = go(u, 0.76, 0.81), zero = during(u, 0.2, 0.34);
    let o = `<circle cx="${c[0]}" cy="${c[1]}" r="150" fill="none" stroke="#39415a" stroke-width="2"/>`; const on = [go(u, 0.51, 0.55), 0, t[0], 0, t[1], 0];
    [[0, 2], [2, 4], [4, 0]].forEach(([a, b], i) => { o += link(P[a], P[b], C.g, 5, { r: 30, head: true, op: t[i] }); });
    P.forEach((q, k) => { o += node(q, String(k), { r: 28, size: 28 }) + (on[k] > 0 ? node(q, String(k), { r: 28, size: 28, fill: '#1f6b52', ring: C.g, wd: 3, op: on[k] }) : ''); });
    o += `<circle cx="${n2(P[1][0])}" cy="${n2(P[1][1])}" r="36" fill="none" stroke="${C.r}" stroke-width="4" ${op1(z)}/><circle cx="${n2(P[0][0])}" cy="${n2(P[0][1])}" r="36" fill="none" stroke="${C.r}" stroke-width="4" ${op1(zero)}/>`;
    let e = mth(66, 52, '/b/', C.ink2, 28) + mth(66, 118, '2/b/', C.ink2, 28); e += cells(130, 18, [[0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5].map(b => 2 * b % 6)], { w: 66, h: 54, gap: 12, size: 28, fill: i => i ? '#1f6b52' : BASE, op: (i, j) => i ? go(u, 0.51 + 0.045 * j, 0.55 + 0.045 * j) : go(u, 0.36, 0.42) });
    figs(root, svg(460, 424, o), svg(620, 150, e)); return;
  }
  // the numbers 0 to 14: cross out what shares a factor with 15, then join the inverses
  const w = 66, X = k => 19 + k * 76 + w / 2, y = 132, keep = k => U15.includes(k), when = k => 0.7 + 0.011 * k, five = k => k === 5 || k === 10; let o = '';
  const v = step > 1 ? 1 : u, pair = [[2, 8, 0.16, C.g, 1], [7, 13, 0.5, C.o, -1]], self = [[1, 0.78], [4, 0.82], [11, 0.86], [14, 0.91]], arcs = (a, b, s, col, up) => { const q = [], h = up > 0 ? 88 : 88; for (let i = 0; i <= 40; i++) { const z = i / 40 * s; q.push([lerp(X(a), X(b), z), (up > 0 ? y - 6 : y + w + 6) - up * h * 4 * z * (1 - z) * 0.9]); } return path(PX, q, col, 4.5); };
  if (step > 1) { pair.forEach(([a, b, t, col, up]) => { const s = go(u, t, t + 0.11); if (s > 0) o += arcs(a, b, s, col, up); }); self.forEach(([k, t]) => { const s = go(u, t, t + 0.04); o += `<path d="M${X(k) - 14} ${y - 6} C ${X(k) - 40} ${y - 62}, ${X(k) + 40} ${y - 62}, ${X(k) + 14} ${y - 6}" fill="none" stroke="${C.b}" stroke-width="4.5" stroke-linecap="round" ${op1(s)}/>`; }); }
  for (let k = 0; k < 15; k++) {
    const x = X(k) - w / 2, gone = keep(k) ? 0 : go(v, when(k), when(k) + 0.03), up = keep(k) ? go(v, 0.9, 0.95) : 0, p = step > 1 ? pair.find(q => q[0] === k || q[1] === k) : 0, lit = p ? go(u, p[2] + (p[1] === k ? 0.09 : 0), p[2] + (p[1] === k ? 0.13 : 0.04)) : 0, sf = step > 1 && self.find(q => q[0] === k), me = sf ? go(u, sf[1], sf[1] + 0.04) : 0;
    o += tile(x, y, w, w, k, BASE, 1 - 0.2 * gone, gone > 0.5 ? C.ink2 : C.ink, 30) + tile(x, y, w, w, k, FRONT, up, C.ink, 30) + (lit > 0 ? tile(x, y, w, w, k, p[3] === C.g ? '#1f6b52' : '#8a4a2c', lit, C.ink, 30) : '') + (me > 0 ? tile(x, y, w, w, k, '#2a5590', me, C.ink, 30) : '');
    if (gone > 0) o += line(PX, x + 10, y + w - 10, x + 10 + (w - 20) * gone, y + w - 10 - (w - 20) * gone, C.r, 3.5);
  }
  o += mth(28, 50, '/U/(15)', C.ink, 32, 'start', op1(step > 1 ? 1 : go(u, 0.56, 0.61)));
  figs(root, undefined, undefined, svg(1168, 322, o));
}

function drawMatrices(root, step, u) {
  // left first B, then A; right first A, then B: the unit square and its two sides
  const A = [[1, 1], [0, 1]], B = [[1, 0], [1, 1]], a1 = go(u, 0.29, 0.34), b1 = go(u, 0.37, 0.42), a2 = go(u, 0.49, 0.56), b2 = go(u, 0.64, 0.71), p = plane(380, 380, [-0.4, 3.4], [-0.4, 3.4]);
  const pic = N => { const c1 = mul(N, [1, 0]), c2 = mul(N, [0, 1]); return svg(380, 380, grid(p) + area(p, [[0, 0], c1, add(c1, c2), c2], C.acc, `fill-opacity="0.3" stroke="${C.acc}" stroke-width="3"`) + arrow(p, 0, 0, ...c1, C.g, 6) + arrow(p, 0, 0, ...c2, C.o, 6)); };
  figs(root, pic(matmul(mix(I2, A, a2), mix(I2, B, b1))), pic(matmul(mix(I2, B, b2), mix(I2, A, a1))));
  say(root, '.sl', a2 >= 1 ? 'first B, then A:  AB' : b1 > 0 ? 'B' : 'the unit square'); say(root, '.sr', b2 >= 1 ? 'first A, then B:  BA' : a1 > 0 ? 'A' : 'the unit square');
}

const TILE = { a: ['/a/', FRONT], b: ['/b/', '#1f6b52'], c: ['/c/', '#8a4a2c'], i: ['/a/^{−1}', '#5b53a8'], e: ['/e/', '#39415a'] };
function drawCancel(root, step, u) {
  const w = 76, y = 22, T = (k, x, f = 1, dy = 0) => tile(x, y + dy, w, w, ...TILE[k], f), sign = (x, s, f = 1, c = C.ink) => mth(x, y + 51, s, c, 40, 'middle', op1(f)); let o = '';
  if (step < 1) {
    // both sides are multiplied by the inverse of a on the left; it meets a, and they leave together
    const f = go(u, 0.26, 0.31), s = go(u, 0.48, 0.58), g = go(u, 0.66, 0.73), k = go(u, 0.78, 0.84), z = go(u, 0.87, 0.94);
    [[390, 'b', 1], [780, 'c', -1]].forEach(([x, l, d]) => { const xi = x - 84, m = x - 42; o += T('a', lerp(x, m, g), f * (1 - g)) + T('i', lerp(xi, m, g), s * (1 - g), -90 * (1 - s)) + T('e', m, g * (1 - k)) + T(l, lerp(x + 84, l === 'b' ? 474 : 618, z), f); });
    o += sign(lerp(612, 584, z), '=', f);
  } else if (step === 1) {
    const f = go(u, 0.03, 0.1), old = 1 - go(u, 0, 0.05), x = go(u, 0.27, 0.32); o += T('b', 474, old) + sign(584, '=', old) + T('c', 618, old);
    o += T('a', 390, f) + T('b', 474, f) + sign(584, '=', f) + T('c', 618, f) + T('a', 702, f) + box(385, y - 5, w + 10, w + 10, C.y, 4, x, 14) + box(697, y - 5, w + 10, w + 10, C.y, 4, x, 14);
    const r = 50, s = step === 1 ? u : 1; const q = strip(78, 174, 86, r, ['1', 'r'], [go(s, 0.54, 0.59), go(s, 0.59, 0.64)]) + mth(496, 92, '= /s/_{3}', C.ink, 30, 'start', op1(go(s, 0.8, 0.84))), z = strip(78, 174, 86, r, ['r', '2'], [go(s, 0.68, 0.73), go(s, 0.73, 0.78)]) + mth(496, 92, '= /s/_{3}', C.ink, 30, 'start', op1(go(s, 0.8, 0.84)));
    figs(root, svg(1168, 122, o), svg(570, 144, q), svg(570, 144, z)); return;
  } else {
    const old = 1 - go(u, 0, 0.05), f = go(u, 0.3, 0.36), g = go(u, 0.44, 0.5), c = go(u, 0.64, 0.7), z = go(u, 0.72, 0.78);
    o += (T('a', 390) + T('b', 474) + sign(584, '=') + T('c', 618) + T('a', 702)).replace(/^/, `<g ${op1(old)}>`) + '</g>';
    o += T('a', 300, f * (1 - c)) + T('b', lerp(384, 474, z), f) + sign(500, '=', g * (1 - c)) + T('e', 546, g * (1 - c)) + sign(668, '=', g * (1 - c)) + T('a', 708, f * (1 - c)) + T('c', lerp(792, 618, z), f) + sign(584, '=', go(u, 0.74, 0.79));
  }
  figs(root, svg(1168, 122, o));
}

const FOOT = 'M196 20 L196 226 C194 268 172 282 172 316 C172 344 188 356 216 356 L432 356 C470 356 476 318 444 304 C398 286 330 274 312 226 L312 20 Z';
function drawSocks(root, step, u) {
  // b: the sock goes on, a: the shoe goes on; then a^-1 and b^-1
  const s = go(u, 0.24, 0.31) - go(u, 0.55, 0.63), h = go(u, 0.33, 0.4) - go(u, 0.45, 0.53), out = (k, f) => `transform="translate(${n2((1 - k) * 210)} ${n2((1 - k) * -10)})" ${op1(clamp(7 * k) * f)}`;
  let o = `<path d="M40 384 L560 384" stroke="#4a5268" stroke-width="3"/><path d="${FOOT}" fill="#c9a58b" transform="translate(0 6)"/>`;
  o += `<g ${out(s, 1)}><path d="M190 118 L190 232 C188 268 166 284 166 322 C166 352 186 368 216 368 L436 368 C482 368 486 314 448 298 C402 280 336 268 318 226 L318 118 Z" fill="${C.g}"/><path d="M190 118 L318 118 L318 146 L190 146 Z" fill="#1f8f68"/></g>`;
  o += `<g ${out(h, 1)}><path d="M160 262 C150 292 156 330 156 372 L486 372 C492 330 470 300 428 290 C392 282 352 270 326 236 C300 262 200 276 160 262 Z" fill="${C.o}"/><path d="M152 366 L488 366 L488 384 L152 384 Z" fill="#a8552f"/>${[0, 1, 2].map(k => `<path d="M${330 + k * 26} ${262 + k * 11} l-16 22" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>`;
  put(root, '.fig', svg(600, 420, o));
  const now = [0.2, 0.31, 0.43, 0.53], k = now.filter(t => u >= t).length - 1; root.querySelectorAll('.facts > div').forEach((n, i) => { n.style.opacity = n2(go(u, now[i], now[i] + 0.03)); n.classList.toggle('hl', i === k && u < 0.66); });
}

function drawLatin(root, step, u) {
  const old = step < 1 ? 1 : 1 - go(u, 0, 0.05); let o = '', under = '';
  if (old > 0) {   // the row of s2 comes down and is put in order
    const v = step < 1 ? u : 1, row = 4, w = 62, h = 48, x = 34, y = 10, [t, pos] = cayley(x, y, w, h, () => 1, 24), Y = 424; under = t; const q = pos(row, 0), hi = go(v, 0.2, 0.25);
    o += box(q[0] - 4, q[1] - 4, 6 * 66 + 4, h + 8, '#ffffff', 3, hi);
    ELS.forEach((g, j) => { const p = pos(row, j); o += mth(p[0] + w / 2, Y + 82, LAB[g], C.ink2, 24, 'middle', op1(hi)) + box(p[0], Y, w, h, '#39415a', 2, hi, 7); });
    CAYLEY[row].forEach((g, j) => { const p = pos(row, j), k = ELS.indexOf(g), s = go(v, 0.24 + 0.018 * j, 0.32 + 0.018 * j); if (s > 0) o += tile(lerp(p[0], pos(row, k)[0], s), lerp(p[1], Y, s), w, h, LAB[g], 'erR'.includes(g) ? FRONT : BACK, 1, C.ink, 24); });
    if (old < 1) { o = `<g ${op1(old)}>${under}${o}</g>`; under = ''; }
  }
  if (step > 0) {   // the only table with three elements
    const f = go(u, 0.05, 0.1), w = 92, g4 = 8, x = 66, y = 66, X = j => x + j * (w + g4), Y = i => y + i * (w + g4), S = ['/e/', '/a/', '/b/'], F = ['#39415a', FRONT, '#1f6b52'], when = [[0.21, 0.23, 0.25], [0.23, 0.8, 0.7], [0.25, 0.83, 0.86]]; let z = '';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const k = (i + j) % 3; z += tile(X(j + 1), Y(i + 1), w, w, '', BASE) + tile(X(j + 1), Y(i + 1), w, w, S[k], F[k], go(u, when[i][j], when[i][j] + 0.04), C.ink, 38); }
    S.forEach((s, i) => { z += mth(X(i + 1) + w / 2, Y(0) + 60, s, C.ink2, 38) + mth(X(0) + w / 2, Y(i + 1) + 58, s, C.ink2, 38); }); z += line(PX, X(1) - 5, Y(0) + 8, X(1) - 5, Y(4) - 8, '#4a5268', 2) + line(PX, X(0) + 8, Y(1) - 5, X(4) - 8, Y(1) - 5, '#4a5268', 2);
    const a = during(u, 0.47, 0.57), b = during(u, 0.58, 0.69); z += box(X(3) - 4, Y(2) - 4, w + 8, w + 8, '#ffffff', 4, during(u, 0.39, 0.76), 13) + box(X(1) - 4, Y(2) - 4, w + 8, w + 8, C.r, 4, a, 13) + box(X(3) - 4, Y(1) - 4, w + 8, w + 8, C.r, 4, b, 13);
    o += `<g ${op1(f)}>${z}</g>`;
  }
  layers(root.querySelector('.fig'), 530, 520, under, o);
}

const ZZ = '<tspan font-family="KaTeX_AMS">Z</tspan>', FOUR = [FRONT, '#1f6b52', '#8a4a2c', '#2a5590'];
function drawIso(root, step, u) {
  // Z4 on the left, U(5) on the right in the order 1, 2, 4, 3; in the last step U(8) takes its place
  const w = 60, h = 50, xl = 70, xr = 778, y = 14, L = [0, 1, 2, 3], R5 = [1, 2, 4, 3], R8 = [1, 3, 5, 7], pos = (x, i, j) => [x + (j + 1) * (w + 4), y + (i + 1) * (h + 4)];
  const col = step > 0 ? 1 : go(u, 0.82, 0.9), sw = step > 1 ? go(u, 0.08, 0.15) : 0;
  const table = (x, H, f, sign, c) => { const V = H.map(a => H.map(b => f(a, b))); let o = mth(x + w / 2, y + h / 2 + 9, sign, C.ink3, 28); H.forEach((s, i) => { const a = pos(x, i, -1), b = pos(x, -1, i); o += mth(a[0] + w / 2, a[1] + h / 2 + 9, String(s), C.ink2, 26) + mth(b[0] + w / 2, b[1] + h / 2 + 9, String(s), C.ink2, 26); }); o += line(PX, x + w + 1, y + 6, x + w + 1, y + 5 * (h + 4) - 4, '#4a5268', 2) + line(PX, x + 6, y + h + 1, x + 5 * (w + 4) - 4, y + h + 1, '#4a5268', 2); return o + cells(...pos(x, 0, 0), V.map(q => q.map(() => '')), { w, h, gap: 4, fill: (i, j) => BASE }) + (c > 0 ? cells(...pos(x, 0, 0), V.map(q => q.map(() => '')), { w, h, gap: 4, op: () => c, fill: (i, j) => FOUR[H.indexOf(V[i][j])] }) : '') + cells(...pos(x, 0, 0), V, { w, h, gap: 4, size: 26 }); };
  const g = (f, s) => f <= 0 ? '' : `<g ${op1(f)}>${s}</g>`, fr = (x, i, j, c, f) => { const q = pos(x, i, j); return box(q[0] - 3, q[1] - 3, w + 6, h + 6, c, 4, f, 10); };
  const lf = step ? 1 : go(u, 0.2, 0.25), rf = step ? 1 : go(u, 0.42, 0.47);
  let o = g(lf, table(xl, L, (a, b) => (a + b) % 4, '+', col) + text(xl + 162, 316, ZZ + '₄, addition modulo 4', C.ink2, 22)) + g(rf * (1 - sw), table(xr, R5, (a, b) => a * b % 5, '×', col) + text(xr + 162, 316, 'U(5), multiplication modulo 5', C.ink2, 22)) + g(sw, table(xr, R8, (a, b) => a * b % 8, '×', 1) + text(xr + 162, 316, 'U(8), multiplication modulo 8', C.ink2, 22));
  const phi = step === 1 ? go(u, 0.2, 0.25) : step > 1 ? 1 - sw : 0; if (phi > 0) o += arrow(PX, 440, 178, 730, 178, C.ink2, 4, phi) + mth(585, 156, '/k/ ↦ 2^{/k/}', C.ink, 32, 'middle', op1(phi));
  if (step === 1) {
    L.forEach(k => { const a = pos(xl, -1, k), b = pos(xr, -1, k), s = go(u, 0.22 + 0.02 * k, 0.29 + 0.02 * k); if (s > 0 && s < 1) o += tile(lerp(a[0], b[0], s), lerp(a[1], b[1], s) + 45 * 4 * s * (1 - s), w, h, s < 0.5 ? L[k] : R5[k], FOUR[k], 1, C.ink, 26); });
    const hl = (x, a, b, f) => fr(x, -1, 2, '#ffffff', f * a) + fr(x, 1, -1, '#ffffff', f * a) + fr(x, 1, 2, '#ffffff', b); const p = 1 - go(u, 0.68, 0.71); o += hl(xl, go(u, 0.36, 0.38), go(u, 0.41, 0.44), 1) + hl(xr, go(u, 0.5, 0.53), go(u, 0.58, 0.62), 1) + mth(585, 226, '1 + 2 = 3', C.ink, 27, 'middle', op1(go(u, 0.41, 0.44))) + mth(585, 264, '2 · 4 = 8 ≡ 3', C.ink, 27, 'middle', op1(go(u, 0.58, 0.62)));
    const s = go(u, 0.78, 0.88); if (s > 0 && s < 1) { const a = pos(xl, 1, 2), b = pos(xr, 1, 2); o += tile(lerp(a[0], b[0], s), a[1] - 72 * 4 * s * (1 - s), w, h, 3, FOUR[3], 1, C.ink, 26); }
  }
  if (step > 1) { L.forEach(k => { o += fr(xr, k, k, '#ffffff', go(u, 0.22 + 0.025 * k, 0.25 + 0.025 * k)); }); o += fr(xl, 1, 1, C.y, go(u, 0.42, 0.46)) + fr(xl, -1, 1, C.y, go(u, 0.4, 0.44)) + fr(xl, 1, -1, C.y, go(u, 0.4, 0.44)) + mth(585, 190, '≅', C.y, 60, 'middle', op1(go(u, 0.64, 0.69))) + line(PX, 572, 200, 598, 146, C.y, 4, op1(go(u, 0.64, 0.69))); }
  put(root, '.fig', svg(1168, 332, o));
}

function drawQuestion(root, step, u) {
  const w = 58, h = 54, [t, pos] = cayley(16, 12, w, h, () => 1, 25), fr = (i, j, c, f) => { const q = pos(i, j); return box(q[0] - 3, q[1] - 3, w + 6, h + 6, c, 4, f); }; let o = '';
  if (step > 0) o += fr(2, -1, '#ffffff', go(u, 0.33, 0.37)) + fr(-1, 3, '#ffffff', go(u, 0.35, 0.39)) + fr(2, 3, '#ffffff', go(u, 0.42, 0.46)) + fr(3, 2, C.y, go(u, 0.88, 0.92)) ;
  const f = root.querySelectorAll('.fig'); layers(f[0], 464, 432, t, o);
  f[1].innerHTML = svg(640, 150, step < 1 ? '' : strip(82, 190, 88, 54, ['2', 'r'], [go(u, 0.56, 0.61), go(u, 0.63, 0.68)], { f: go(u, 0.5, 0.54), glow: [1], gf: 0 }) + mth(542, 92, '= /s/_{1}', C.ink, 30, 'start', op1(go(u, 0.74, 0.79))));
}

const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`;
const Z = R`\mathbb Z`, OR = s => col(C.acc, s), GR = s => col(C.g, s);
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(1, 'Groups', 'What triangles, clocks and matrices have in common', 'Abstract Algebra', 'Maths Atlas'),
    steps: [
      { anim: true, say: 'Welcome to Abstract Algebra, and to its first class: groups. What do a triangle, a clock and a set of matrices have in common? In each of them we can combine two things, do nothing, or undo what we did.' },
    ],
  },
  {
    id: 'six', chapter: 'Six symmetries', draw: drawSix,
    html: head(1, 'Six symmetries') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone><div class="facts"><div data-at="0:0.4"><b>1, 2, 3</b> &nbsp;the places of the outline: they stay</div><div data-at="0:0.54"><b style="color:${C.g}">●</b> <b style="color:${C.o}">●</b> <b style="color:${C.b}">●</b> &nbsp;the corners of the card: they move</div></div>
        <p class="note center" data-at="0:0.7" style="margin-top:34px;font-size:30px">In how many ways does the card fit?</p></div>
        <div data-s="1" data-gone><div class="fig"></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Cut an equilateral triangle out of card, and lay it in its outline. The places are numbered, and the corners of the card are coloured. In how many ways can you pick it up, and put it back so that it fits?' },
      { anim: true, say: 'You can leave it alone. We call that e. You can turn it anticlockwise by one hundred and twenty degrees: that is r. Or you can turn it twice: r squared.' },
      { anim: true, say: 'Or you can flip it over, about an axis through one of the places. The flip s one leaves the corner at place one alone, and swaps the other two. In the same way there are s two and s three. That makes six, and there are no others.' },
    ],
  },
  {
    id: 'order', chapter: 'Order matters', draw: drawOrder,
    html: head(1, 'Order matters') + `<div class="stack tight" style="gap:14px"><div data-s="1">${M(R`${OR('a')}\,${GR('b')}: \quad\text{first } ${GR('b')}\text{, then } ${OR('a')}`)}</div><div class="fig"></div></div>`,
    steps: [
      { anim: true, say: 'We combine symmetries by doing one after the other. When we write ay b, we do b first, and then ay, just as with functions.' },
      { anim: true, say: 'Let us find r times s one. First the flip, and then the turn. Now compare the end with the start. The blue corner is back at place three, and the other two have changed places. So the result is s three.' },
      { anim: true, say: 'Now s one times r. First the turn, and then the flip. This time the orange corner is back at place two. The result is s two. So the order matters.' },
    ],
  },
  {
    id: 'table', chapter: 'The Cayley table', draw: drawTable,
    html: head(1, 'The Cayley table') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        <div data-at="0:0.24">${M(R`\text{row } ${OR('a')}, \text{ column } ${GR('b')}: \quad ${OR('a')}\,${GR('b')}`)}</div>
        <div class="two"><div data-at="0:0.56">${M(R`${OR('r')}\,${GR('s_1')} = s_3`)}</div><div data-at="0:0.76">${M(R`${OR('s_1')}\,${GR('r')} = s_2`)}</div></div>
        <p class="center soft small" data-at="0:0.89"><b style="color:${C.acc}">■</b> the card lies face up &nbsp;&nbsp;<b style="color:#8b98b8">■</b> it is turned over</p>
        <div data-s="1" class="facts"><div data-at="1:0.05">two symmetries always give one of the six</div><div data-at="1:0.32">${m('e')} changes nothing: &nbsp;${m('eg = ge = g')}</div><div data-at="1:0.6">each one can be undone: &nbsp;${m('r\\,r^2 = e')}, &nbsp;${m('s_is_i = e')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the table of all products, called the Cayley table. The row gives the left factor, and the column the right factor. So r times s one is here: s three. And s one times r is here: s two. So we fill all thirty-six places.' },
      { anim: true, say: 'Nothing new appears: the result is always one of the six. The row of e copies the top line, so e changes nothing. And every row contains an e, so every symmetry can be undone: r by r squared, and each flip by itself.' },
    ],
  },
  {
    id: 'axioms', chapter: 'The axioms', draw: drawAxioms,
    html: head(2, 'The axioms') + `<div class="stack tight" style="gap:16px;justify-content:flex-start">
        <div data-at="0:0.26">${card('Definition · group', `<p>A set ${m('G')} with an operation ${m('(a, b) \\mapsto ab')}. <span data-at="0:0.62">For all ${m('a, b')} in ${m('G')}, the result ${m('ab')} is again in ${m('G')}: &nbsp;</span><span data-at="0:0.83">${m('G')} is <b style="color:${C.g}">closed</b>.</span></p>`, 'thm')}</div>
        <div data-u="1" data-gone><div class="fig"></div></div>
        <div data-s="1" data-gone><div class="steps3">${[['1 · associativity', '(ab)c = a(bc)', 'for all ' + m('a, b, c') + ' in ' + m('G')], ['2 · identity', 'ea = ae = a', 'one ' + m('e') + ' in ' + m('G') + ' for all ' + m('a')], ['3 · inverses', 'aa^{-1} = a^{-1}a = e', 'for each ' + m('a') + ' an ' + m('a^{-1}') + ' in ' + m('G')]].map(q => `<div class="ax">${card(q[0], `<div class="fig"></div>${M(q[1])}<p class="center soft small">${q[2]}</p>`)}</div>`).join('')}</div>
        <div data-s="2" class="two" style="margin-top:16px"><div data-at="2:0.06">${card('Order', `<p>${m('|G|')} = number of elements. &nbsp;<span data-at="2:0.76">Triangle: ${m('6')}.</span></p>`, 'ok')}</div><div data-at="2:0.5">${card('Abelian', `<p>${m('ab = ba')} for all ${m('a, b')} in ${m('G')}. &nbsp;<span data-at="2:0.88">Triangle: no.</span></p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now let us make this precise. Start with a set G, and an operation that takes any two elements, and gives back one element of the same set. We say that G is closed.' },
      { anim: true, say: 'There are three axioms. First, associativity: ay b, times c, equals ay, times b c. Second, there is an identity e, which changes nothing. Third, every element has an inverse, which undoes it, from both sides. Then G is a group.' },
      { anim: true, say: 'The number of elements is the order of the group. And notice what is missing: ay b need not equal b ay. If the two are always equal, the group is called abelian. The triangle group has order six, and it is not abelian.' },
    ],
  },
  {
    id: 'fail', chapter: 'Sets that fail', draw: drawFail,
    html: head(2, 'Sets that fail') + `<div class="stack tight" style="gap:20px"><p class="set center" style="font-size:30px;font-weight:600"></p><div class="fig"></div>
        <div class="readout center" style="grid-template-columns:repeat(4,1fr)">${['closed', 'associative', 'identity', 'inverses'].map(s => `<div><span style="font-size:22px">${s}</span><div class="ok"></div></div>`).join('')}</div><p class="verdict center" style="font-size:30px"></p></div>`,
    steps: [
      { anim: true, say: 'Let us test some sets of numbers. Take the odd integers, with addition. One plus one is two, and two is not odd. The set is not closed.' },
      { anim: true, say: 'Take zero, one, two, three, and so on, with addition. Zero is the identity. But to undo plus one, we need minus one, and it is not there.' },
      { anim: true, say: 'Take all integers, with subtraction. Start at one, and subtract one twice: minus one. But one, minus the difference of one and one, is one. The brackets matter, so subtraction is not associative.' },
      { anim: true, say: 'But all integers, with addition, pass every test. Zero is the identity, and three is undone by minus three. This group is abelian, and it is infinite.' },
    ],
  },
  {
    id: 'clock', chapter: 'Clock arithmetic', draw: drawClock,
    html: head(3, 'Clock arithmetic') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.66">${M(R`9 + 5 = 2 \quad\text{in } ${Z}_{12}`, 30)}</div><div data-at="0:0.8">${M(R`9 + 5 = 14 = 1\cdot 12 + 2`)}</div>
        <div data-s="1" class="facts"><div data-at="1:0.34">identity: &nbsp;${m('0')}</div><div data-at="1:0.52">inverse of ${m('4')}: &nbsp;${m('8')}, &nbsp;because ${m('4 + 8 = 0')}</div></div>
        <div data-at="1:0.81">${card('The general case', `<p>For every ${m('n \\ge 1')}, ${m(R`${Z}_n = \{0, 1, \dots, n-1\}`)}, with addition modulo ${m('n')}, is an abelian group of order ${m('n')}. Inverse of ${m(R`a \neq 0`)}: ${m('n - a')}.</p>`, 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'There are finite groups of numbers too. Take a clock, with zero in place of twelve. Nine o’clock plus five hours is two o’clock, so here nine plus five is two. Add as usual, and keep the remainder on division by twelve.' },
      { anim: true, say: 'With this addition, the numbers from zero to eleven form the group Z mod twelve. The identity is zero. The inverse of four is eight, because four hours and eight more bring you back to zero. The same works for every positive whole number n.' },
    ],
  },
  {
    id: 'units', chapter: 'Multiplying on a clock', draw: drawUnits,
    html: head(3, 'Multiplying on a clock') + `<div class="stack tight" style="gap:14px">
        <div data-u="1" data-gone><div class="cols"><div class="col"><div class="fig"></div></div><div class="col grow">
          <div data-at="0:0.2">${M(R`0\cdot b = 0 \neq 1 \quad\text{for every } b`)}</div><div class="fig"></div><div data-at="0:0.86">${card(R`Multiplication modulo 6`, `<p>${m('2')} has no inverse, because ${m('2b')} never leaves the remainder ${m('1')}.</p>`, 'bad')}</div></div></div></div>
        <div data-s="1" data-gone><div data-at="1:0.04">${card('Theorem · an abelian group', M(R`U(n) = \{a \in \{1, \dots, n-1\} : \gcd(a, n) = 1\}, \text{ with multiplication modulo } n \quad (n \ge 2)`, 24), 'thm')}</div>
          <div class="fig" style="margin-top:14px"></div>
          <div data-s="2" class="steps3" style="margin-top:10px"><div data-at="2:0.22">${M(R`2\cdot 8 = 16 = 15 + 1`)}</div><div data-at="2:0.58">${M(R`7\cdot 13 = 91 = 6\cdot 15 + 1`)}</div><div data-at="2:0.83">${M(R`4\cdot 4 = 16 = 15 + 1`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Can we multiply on a clock as well? Zero has no inverse. And in Z mod six, the multiples of two are zero, two, four, and zero again. They never reach one. So two has no inverse either.' },
      { anim: true, say: 'So we keep only the numbers that share no factor with n, except one. Under multiplication, they form a group called U of n. For U of fifteen, cross out zero, and all multiples of three and five. Eight numbers remain.' },
      { anim: true, say: 'Now the inverses. Two times eight is sixteen, which leaves one. So two and eight undo each other. Seven times thirteen is ninety-one, one more than ninety: another pair. One, four, eleven and fourteen are their own inverses.' },
    ],
  },
  {
    id: 'matrices', chapter: 'Matrices', draw: drawMatrices,
    html: head(3, 'Matrices') + `<div class="cols" style="gap:30px"><div class="col"><div class="fig"></div><p class="center soft sl" style="margin-top:10px"></p></div><div class="col"><div class="fig"></div><p class="center soft sr" style="margin-top:10px"></p></div><div class="col grow" style="gap:12px">
        ${card(R`General linear group`, `<p>${m(R`\mathrm{GL}_n(\mathbb R)`)}: invertible real ${m(R`n\times n`)} matrices, with multiplication</p>`, 'thm')}
        <div data-at="0:0.27">${M(R`A = ${pm('1&1', '0&1')}, \; B = ${pm('1&0', '1&1')}`, 21)}</div>
        <div style="display:flex;justify-content:center;gap:14px"><div data-at="0:0.55">${M(R`AB = ${pm('2&1', '1&1')},`, 21)}</div><div data-at="0:0.7">${M(R`BA = ${pm('1&1', '1&2')}`, 21)}</div></div>
        <p class="center" data-at="0:0.84">Not abelian for ${m(R`n \ge 2`)}.</p></div></div>`,
    steps: [
      { anim: true, say: 'Invertible real matrices of size n form a group under multiplication. Here A pushes a square to the right, and B pushes it up. On the left, first B, then A. On the right, first A, then B. The two shapes are different. So for n at least two, this group is not abelian.' },
    ],
  },
  {
    id: 'cancel', chapter: 'Cancelling', draw: drawCancel,
    html: head(4, 'Cancelling') + `<div class="stack tight" style="gap:14px;justify-content:flex-start"><div class="fig"></div>
        <div data-at="0:0.28">${card('Theorem · cancel on the same side', `<div style="display:flex;justify-content:center"><div style="margin-right:12px">${M('ab = ac')}</div><div data-at="0:0.89">${M(R`\;\Longrightarrow\; b = c, \qquad\qquad ba = ca \;\Longrightarrow\; b = c`)}</div></div>`, 'thm')}</div>
        <div data-u="1" data-gone style="margin-top:14px"><div data-at="0:0.52">${M('a^{-1}(ab) = a^{-1}(ac)')}</div><div data-at="0:0.7" style="margin-top:14px">${M('(a^{-1}a)\\,b = (a^{-1}a)\\,c')}</div><div data-at="0:0.8" style="margin-top:14px">${M('e\\,b = e\\,c')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.29">${card('Different sides', `<p class="center">From ${m('ab = ca')} it does <b>not</b> follow that ${m('b = c')}: &nbsp;<span data-at="1:0.56">${m(R`r\,s_1 = s_2\,r`)},</span> &nbsp;<span data-at="1:0.88">but ${m(R`s_1 \neq s_2`)}.</span></p>`, 'warn')}</div><div class="two" style="margin-top:14px;gap:28px"><div class="fig"></div><div class="fig"></div></div></div>
        <div data-s="2" data-gone>${card('Theorem · uniqueness', `<p class="center" style="margin:6px 0">Each ${m('a')} in a group has exactly one inverse. <span data-at="2:0.82">We write it ${m('a^{-1}')}.</span></p>` + M(R`ab = e = ac \;\Longrightarrow\; b = c`), 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'What we now prove is true in every group at once. If ay b equals ay c, multiply both sides on the left by the inverse of ay. Next to ay it becomes e, and e changes nothing. So b equals c.' },
      { anim: true, say: 'But be careful. If ay b equals c ay, you cannot cancel: ay stands on different sides. In the triangle group, r times s one, and s two times r, are both s three. But s one is not s two.' },
      { anim: true, say: 'Cancelling also shows that inverses are unique. If b and c both undo ay, then ay b and ay c are both e. Cancel ay, and b equals c. We write it as ay to the minus one.' },
    ],
  },
  {
    id: 'socks', chapter: 'Undoing a product', draw: drawSocks,
    html: head(4, 'Undoing a product') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow">
        <div class="facts">${[['b', 'socks on'], ['a', 'shoes on'], ['a^{-1}', 'shoes off'], ['b^{-1}', 'socks off']].map(q => `<div><span style="display:inline-block;width:76px">${m(q[0])}</span>${q[1]}</div>`).join('')}</div>
        <div data-at="0:0.76">${card('Inverse of a product', M('(ab)^{-1} = b^{-1}a^{-1}', 32) + `<div data-at="0:0.9">${M(R`(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aa^{-1} = e`, 20)}</div>`, 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'How do we undo a product? In the morning you put on your socks, and then your shoes. In the evening the shoes come off first. It is the same in every group. The inverse of ay b is b inverse, times ay inverse.' },
    ],
  },
  {
    id: 'latin', chapter: 'Each element once', draw: drawLatin,
    html: head(4, 'Each element once') + `<div class="cols"><div class="col" style="width:530px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone><div data-at="0:0.45">${M(R`ag = ah \;\Longrightarrow\; g = h`, 30)}</div><div data-at="0:0.68" style="margin-top:26px">${card('Theorem · finite groups', `<p>In each row of the Cayley table, every element appears exactly once. <span data-at="0:0.91">The same holds for each column.</span></p>`, 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.48">${M(R`ab \neq a, \qquad ab \neq b`)}</div><div data-at="1:0.7" style="margin-top:18px">${M(R`\Longrightarrow\quad ab = e`)}</div><div data-at="1:0.82" style="margin-top:18px">${M(R`a^2 = b, \quad ba = e, \quad b^2 = a`)}</div>
          <div data-at="1:0.9" style="margin-top:26px">${card('Order 3', `<p>One table only. With ${m('a = 1')} and ${m('b = 2')} it is the table of ${m(R`${Z}_3`)}.</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Cancelling explains one more pattern. In a row of the table, every element appears exactly once. If ay g and ay h were equal, we could cancel ay, and g would equal h. So in a finite group nothing repeats, and nothing is missing. Columns work the same way.' },
      { anim: true, say: 'This decides the smallest groups. Take three elements: e, ay and b. The product ay b cannot be ay, which is in its row, or b, which is in its column. So it is e. The other places follow, and there is only one possible table.' },
    ],
  },
  {
    id: 'iso', chapter: 'Isomorphic groups', draw: drawIso,
    html: head(4, 'Isomorphic groups') + `<div class="stack tight" style="gap:20px;justify-content:flex-start;padding-top:16px"><div class="fig"></div>
        <div data-s="1" data-u="2">${card('Definition · isomorphism', `<p class="center">A bijection ${m(R`\varphi\colon G \to H`)} with &nbsp;${m(R`\varphi(ab) = \varphi(a)\,\varphi(b)`)}&nbsp; for all ${m('a, b')} in ${m('G')}. Then ${m(R`G \cong H`)}.</p><p class="center soft small" style="margin-top:8px">Here ${m(R`\varphi(j + k) = 2^{j+k} = 2^j\cdot 2^k = \varphi(j)\,\varphi(k)`)}, &nbsp;because ${m(R`2^4 = 1`)} modulo ${m('5')}.</p>`, 'thm')}</div>
        <div data-s="2" data-gone class="two"><div data-at="2:0.24">${card('The difference', `<p>In ${m('U(8)')}, ${m(R`x\cdot x = 1`)} for every ${m('x')}.<br><span data-at="2:0.44">In ${m(R`${Z}_4`)}, ${m(R`1 + 1 = 2 \neq 0`)}.</span></p>`, 'warn', 'style="height:100%"')}</div><div data-at="2:0.79">${card('Order 4', `<p>Exactly two groups, up to isomorphism: ${m(R`${Z}_4`)} and the Klein four-group ${m(R`V_4 \cong U(8)`)}.</p>`, 'thm', 'style="height:100%"')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Compare two groups of order four. On the left is Z mod four, with addition. On the right are one, two, four and three, multiplied modulo five. Colour the tables, and you see the same pattern.' },
      { anim: true, say: 'Such a matching is called an isomorphism. Here k goes to two to the power k. One plus two is three. On the other side, two times four is eight, which leaves three. Combine and then translate, or translate and then combine: the result is the same.' },
      { anim: true, say: 'But equal order is not enough. In U of eight, every element times itself is the identity. In Z mod four, one plus one is two, and not zero. So these two are not isomorphic. Up to isomorphism, there are exactly two groups of order four.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:464px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>In the triangle group, which ${m('x')} solves ${m('r\\,x = s_1')}?</p>`)}
        <div data-s="1"><div style="display:flex;justify-content:center;gap:12px"><div data-at="1:0.1">${M('x = r^{-1}s_1')}</div><div data-at="1:0.17">${M('= r^2s_1')}</div><div data-at="1:0.44">${M(`= ${GR('s_2')}`)}</div></div></div>
        <div data-s="1"><div class="fig"></div></div>
        <div data-at="1:0.85">${card('Wrong side', `<p>${m('s_1\\,r^2 = s_3')} solves ${m('x\\,r = s_1')} instead.</p>`, 'warn')}</div></div></div>`,
    steps: [
      { say: 'Here is one for you. In the triangle group, which x solves r x equals s one? You may use the table. Pause the video to try it.' },
      { anim: true, say: 'Multiply on the left by the inverse of r, which is r squared. So x is r squared times s one, and the table gives s two. Check it: first the flip s two, then the turn r. That is s one. On the wrong side, you would get s three.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`(ab)c = a(bc), \qquad ea = ae = a, \qquad aa^{-1} = a^{-1}a = e`)}<p>A group is closed and associative, with an identity and inverses. It is abelian if ${m('ab = ba')} for all ${m('a, b')}.</p></div>
        <div data-s="1" class="card">${M(R`ab = ac \;\Longrightarrow\; b = c, \qquad (ab)^{-1} = b^{-1}a^{-1}`)}<p>In the Cayley table of a finite group, each row and each column holds every element exactly once.</p></div>
        <div data-s="2" class="card">${M(R`\varphi(ab) = \varphi(a)\,\varphi(b), \qquad ${Z}_4 \cong U(5), \qquad ${Z}_4 \not\cong U(8)`)}<p>Isomorphic groups are the same group with new names.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. A group is a closed set with an associative operation, an identity, and an inverse for every element. If the order never matters, it is abelian.' },
      { say: 'From this alone, we can cancel on the same side, inverses are unique, and the table of a finite group has each element once in every row and column.' },
      { say: 'Isomorphic groups are the same group with new names. The next class looks at groups inside groups, and at groups that a single element builds. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/abstract-algebra/groups'] = { scenes: SCENES, ...{"duration":494.333,"steps":[{"scene":0,"step":0,"start":0.0,"end":12.8667},{"scene":1,"step":0,"start":12.8667,"end":24.6333},{"scene":1,"step":1,"start":24.6333,"end":35.7},{"scene":1,"step":2,"start":35.7,"end":50.4667},{"scene":2,"step":0,"start":50.4667,"end":58.9333},{"scene":2,"step":1,"start":58.9333,"end":73.2667},{"scene":2,"step":2,"start":73.2667,"end":85.1667},{"scene":3,"step":0,"start":85.1667,"end":101.6667},{"scene":3,"step":1,"start":101.6667,"end":116.2333},{"scene":4,"step":0,"start":116.2333,"end":127.0},{"scene":4,"step":1,"start":127.0,"end":144.9},{"scene":4,"step":2,"start":144.9,"end":159.3},{"scene":5,"step":0,"start":159.3,"end":169.8667},{"scene":5,"step":1,"start":169.8667,"end":180.6333},{"scene":5,"step":2,"start":180.6333,"end":194.5333},{"scene":5,"step":3,"start":194.5333,"end":205.2},{"scene":6,"step":0,"start":205.2,"end":219.4667},{"scene":6,"step":1,"start":219.4667,"end":234.5},{"scene":7,"step":0,"start":234.5,"end":249.1667},{"scene":7,"step":1,"start":249.1667,"end":263.7},{"scene":7,"step":2,"start":263.7,"end":280.3667},{"scene":8,"step":0,"start":280.3667,"end":300.1333},{"scene":9,"step":0,"start":300.1333,"end":313.7667},{"scene":9,"step":1,"start":313.7667,"end":328.3333},{"scene":9,"step":2,"start":328.3333,"end":341.8667},{"scene":10,"step":0,"start":341.8667,"end":356.5},{"scene":11,"step":0,"start":356.5,"end":373.9333},{"scene":11,"step":1,"start":373.9333,"end":390.4667},{"scene":12,"step":0,"start":390.4667,"end":403.9},{"scene":12,"step":1,"start":403.9,"end":420.8},{"scene":12,"step":2,"start":420.8,"end":437.8},{"scene":13,"step":0,"start":437.8,"end":447.9667},{"scene":13,"step":1,"start":447.9667,"end":464.7667},{"scene":14,"step":0,"start":464.7667,"end":474.7667},{"scene":14,"step":1,"start":474.7667,"end":482.4},{"scene":14,"step":2,"start":482.4,"end":494.3333}],"cues":[[0.3,4.37,"Welcome to Abstract Algebra, and to its first class: groups."],[4.37,8.35,"What do a triangle, a clock and a set of matrices have in common?"],[8.35,12.87,"In each of them we can combine two things, do nothing, or undo what we did."],[13.17,17.41,"Cut an equilateral triangle out of card, and lay it in its outline."],[17.41,20.85,"The places are numbered, and the corners of the card are coloured."],[20.85,24.63,"In how many ways can you pick it up, and put it back so that it fits?"],[24.93,26.75,"You can leave it alone."],[26.75,28.42,"We call that e."],[28.42,33.22,"You can turn it anticlockwise by one hundred and twenty degrees: that is r."],[33.22,35.7,"Or you can turn it twice: r squared."],[36.0,39.94,"Or you can flip it over, about an axis through one of the places."],[39.94,44.51,"The flip s one leaves the corner at place one alone, and swaps the other two."],[44.51,47.73,"In the same way there are s two and s three."],[47.73,50.47,"That makes six, and there are no others."],[50.77,54.21,"We combine symmetries by doing one after the other."],[54.21,58.93,"When we write a b, we do b first, and then a, just as with functions."],[59.23,61.76,"Let us find r times s one."],[61.76,64.33,"First the flip, and then the turn."],[64.33,66.85,"Now compare the end with the start."],[66.85,71.39,"The blue corner is back at place three, and the other two have changed places."],[71.39,73.27,"So the result is s three."],[73.57,75.62,"Now s one times r."],[75.62,78.16,"First the turn, and then the flip."],[78.16,81.33,"This time the orange corner is back at place two."],[81.33,83.42,"The result is s two."],[83.42,85.17,"So the order matters."],[85.47,89.1,"Here is the table of all products, called the Cayley table."],[89.1,92.71,"The row gives the left factor, and the column the right factor."],[92.71,96.03,"So r times s one is here: s three."],[96.03,99.19,"And s one times r is here: s two."],[99.19,101.67,"So we fill all thirty-six places."],[101.97,105.74,"Nothing new appears: the result is always one of the six."],[105.74,109.53,"The row of e copies the top line, so e changes nothing."],[109.53,116.23,"And every row contains an e, so every symmetry can be undone: r by r squared, and each flip by itself."],[116.53,118.92,"Now let us make this precise."],[118.92,124.94,"Start with a set G, and an operation that takes any two elements, and gives back one element of the same set."],[124.94,127.0,"We say that G is closed."],[127.3,129.3,"There are three axioms."],[129.3,135.07,"First, associativity: a b, times c, equals a, times b c."],[135.07,138.89,"Second, there is an identity e, which changes nothing."],[138.89,143.36,"Third, every element has an inverse, which undoes it, from both sides."],[143.36,144.9,"Then G is a group."],[145.2,147.91,"The number of elements is the order of the group."],[147.91,151.93,"And notice what is missing: a b need not equal b a."],[151.93,155.62,"If the two are always equal, the group is called abelian."],[155.62,159.3,"The triangle group has order six, and it is not abelian."],[159.6,162.19,"Let us test some sets of numbers."],[162.19,164.7,"Take the odd integers, with addition."],[164.7,168.1,"One plus one is two, and two is not odd."],[168.1,169.87,"The set is not closed."],[170.17,174.62,"Take zero, one, two, three, and so on, with addition."],[174.62,176.78,"Zero is the identity."],[176.78,180.63,"But to undo plus one, we need minus one, and it is not there."],[180.93,183.51,"Take all integers, with subtraction."],[183.51,187.45,"Start at one, and subtract one twice: minus one."],[187.45,191.24,"But one, minus the difference of one and one, is one."],[191.24,194.53,"The brackets matter, so subtraction is not associative."],[194.83,198.17,"But all integers, with addition, pass every test."],[198.17,202.37,"Zero is the identity, and three is undone by minus three."],[202.37,205.2,"This group is abelian, and it is infinite."],[205.5,208.12,"There are finite groups of numbers too."],[208.12,211.26,"Take a clock, with zero in place of twelve."],[211.26,216.05,"Nine o’clock plus five hours is two o’clock, so here nine plus five is two."],[216.05,219.47,"Add as usual, and keep the remainder on division by twelve."],[219.77,224.49,"With this addition, the numbers from zero to eleven form the group Z mod twelve."],[224.49,226.68,"The identity is zero."],[226.68,231.42,"The inverse of four is eight, because four hours and eight more bring you back to zero."],[231.42,234.5,"The same works for every positive whole number n."],[234.8,237.29,"Can we multiply on a clock as well?"],[237.29,239.51,"Zero has no inverse."],[239.51,245.17,"And in Z mod six, the multiples of two are zero, two, four, and zero again."],[245.17,247.06,"They never reach one."],[247.06,249.17,"So two has no inverse either."],[249.47,253.67,"So we keep only the numbers that share no factor with n, except one."],[253.67,257.24,"Under multiplication, they form a group called U of n."],[257.24,262.26,"For U of fifteen, cross out zero, and all multiples of three and five."],[262.26,263.7,"Eight numbers remain."],[264.0,265.8,"Now the inverses."],[265.8,269.18,"Two times eight is sixteen, which leaves one."],[269.18,271.7,"So two and eight undo each other."],[271.7,276.47,"Seven times thirteen is ninety-one, one more than ninety: another pair."],[276.47,280.37,"One, four, eleven and fourteen are their own inverses."],[280.67,285.2,"Invertible real matrices of size n form a group under multiplication."],[285.2,288.65,"Here A pushes a square to the right, and B pushes it up."],[288.65,291.65,"On the left, first B, then A."],[291.65,294.58,"On the right, first A, then B."],[294.58,296.65,"The two shapes are different."],[296.65,300.13,"So for n at least two, this group is not abelian."],[300.43,303.78,"What we now prove is true in every group at once."],[303.78,308.83,"If a b equals a c, multiply both sides on the left by the inverse of a."],[308.83,312.1,"Next to a it becomes e, and e changes nothing."],[312.1,313.77,"So b equals c."],[314.07,315.59,"But be careful."],[315.59,320.73,"If a b equals c a, you cannot cancel: a stands on different sides."],[320.73,326.3,"In the triangle group, r times s one, and s two times r, are both s three."],[326.3,328.33,"But s one is not s two."],[328.63,331.83,"Cancelling also shows that inverses are unique."],[331.83,336.69,"If b and c both undo a, then a b and a c are both e."],[336.69,339.44,"Cancel a, and b equals c."],[339.44,341.87,"We write it as a to the minus one."],[342.17,344.31,"How do we undo a product?"],[344.31,347.79,"In the morning you put on your socks, and then your shoes."],[347.79,350.49,"In the evening the shoes come off first."],[350.49,352.69,"It is the same in every group."],[352.69,356.5,"The inverse of a b is b inverse, times a inverse."],[356.8,359.41,"Cancelling explains one more pattern."],[359.41,363.23,"In a row of the table, every element appears exactly once."],[363.23,368.23,"If a g and a h were equal, we could cancel a, and g would equal h."],[368.23,372.11,"So in a finite group nothing repeats, and nothing is missing."],[372.11,373.93,"Columns work the same way."],[374.23,376.69,"This decides the smallest groups."],[376.69,380.04,"Take three elements: e, a and b."],[380.04,385.11,"The product a b cannot be a, which is in its row, or b, which is in its column."],[385.11,386.71,"So it is e."],[386.71,390.47,"The other places follow, and there is only one possible table."],[390.77,393.24,"Compare two groups of order four."],[393.24,396.3,"On the left is Z mod four, with addition."],[396.3,401.17,"On the right are one, two, four and three, multiplied modulo five."],[401.17,403.9,"Colour the tables, and you see the same pattern."],[404.2,406.95,"Such a matching is called an isomorphism."],[406.95,409.74,"Here k goes to two to the power k."],[409.74,411.81,"One plus two is three."],[411.81,415.95,"On the other side, two times four is eight, which leaves three."],[415.95,420.8,"Combine and then translate, or translate and then combine: the result is the same."],[421.1,423.45,"But equal order is not enough."],[423.45,427.11,"In U of eight, every element times itself is the identity."],[427.11,431.32,"In Z mod four, one plus one is two, and not zero."],[431.32,433.92,"So these two are not isomorphic."],[433.92,437.8,"Up to isomorphism, there are exactly two groups of order four."],[438.1,439.89,"Here is one for you."],[439.89,444.16,"In the triangle group, which x solves r x equals s one?"],[444.16,446.1,"You may use the table."],[446.1,447.97,"Pause the video to try it."],[448.27,452.23,"Multiply on the left by the inverse of r, which is r squared."],[452.23,456.61,"So x is r squared times s one, and the table gives s two."],[456.61,460.2,"Check it: first the flip s two, then the turn r."],[460.2,461.86,"That is s one."],[461.86,464.77,"On the wrong side, you would get s three."],[465.07,466.64,"Let us sum up."],[466.64,472.2,"A group is a closed set with an associative operation, an identity, and an inverse for every element."],[472.2,474.77,"If the order never matters, it is abelian."],[475.07,482.4,"From this alone, we can cancel on the same side, inverses are unique, and the table of a finite group has each element once in every row and column."],[482.7,486.13,"Isomorphic groups are the same group with new names."],[486.13,491.28,"The next class looks at groups inside groups, and at groups that a single element builds."],[491.28,493.06,"Thank you for watching."]]} };
})();
