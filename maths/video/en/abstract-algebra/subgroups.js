/* Made by /videos/classes/build.py from kit.js and scenes/maths/abstract-algebra/subgroups.js: change those, not this file. */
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

/* Class video for maths/abstract-algebra/subgroups: the scenes, their narration and their drawings.
 * The triangle, its table and `layers` are those of groups.js. A dial is a clock with the numbers 0 to n - 1, clockwise from the
 * top; walk() draws the steps of one element on it. Green is the subgroup, or the walk that makes it. Every range of go() is
 * the place of its phrase in work/.../phrases.txt.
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

const GF = '#1f6b52', OF = '#8a4a2c', ZZ = '<tspan font-family="KaTeX_AMS">Z</tspan>', gcd = (a, b) => b ? gcd(b, a % b) : a;
const spot = (c, r, n, k) => [c[0] + r * Math.sin(k / n * TAU), c[1] - r * Math.cos(k / n * TAU)];
/** A clock with n numbers around c, radius r, discs of radius d; lit(k) is 0 to 1, how green number k is. */
function dial(c, r, n, d, { lit = () => 0, size = 24, f = 1, label = k => String(k), fill = GF, edge = C.g } = {}) {
  let o = `<circle cx="${n2(c[0])}" cy="${n2(c[1])}" r="${n2(r)}" fill="none" stroke="#39415a" stroke-width="2"/>`;
  for (let k = 0; k < n; k++) { const q = spot(c, r, n, k), a = lit(k); if (label(k) === '') { o += `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${n2(d)}" fill="${a ? fill : '#1d2336'}" stroke="${a ? edge : '#4a5268'}" stroke-width="2"/>`; continue; } o += (a >= 1 ? '' : node(q, label(k), { r: d, size, ring: '#4a5268' })) + (a > 0 ? node(q, label(k), { r: d, size, fill, ring: edge, wd: 3, op: a }) : ''); }
  return `<g ${op1(f)}>${o}</g>`;
}
/** t steps of `s` on that clock (t may be a fraction: then the last arrow is still growing). */
function walk(c, r, n, d, s, t, col = C.g, wd = 4) {
  let o = ''; for (let j = 0; j < t; j++) { const a = spot(c, r, n, j * s % n), b = spot(c, r, n, (j + 1) * s % n), v = unit(add(b, a, -1)), p = add(a, v, d + 2), q = add(b, v, -d - 3), z = Math.min(1, t - j); if (z > 0.04) o += arrow(PX, ...p, lerp(p[0], q[0], z), lerp(p[1], q[1], z), col, wd); }
  return o;
}
const reached = (s, n, t) => k => { for (let j = 0; j <= t + 1e-9; j++) if (j * s % n === k) return 1; return 0; };

function drawTitle(root, step, u) {
  // clocks of several sizes, each walked round by one element
  let o = ''; [[[190, 190], 160, 12, 5, 0], [[1120, 520], 190, 15, 4, 0.2], [[1090, 120], 95, 9, 2, 0.4], [[150, 610], 105, 10, 3, 0.1], [[640, 690], 110, 7, 3, 0.3], [[620, 40], 90, 8, 3, 0.5]].forEach(([c, r, n, s, z]) => {
    const t = n * clamp((u * 1.3 + z) * 0.9), d = r * 0.11; o += dial(c, r, n, d, { label: () => '', lit: reached(s, n, t) }) + walk(c, r, n, d, s, t, C.g, 3);
  });
  put(root, '.fig', svg(1280, 720, `<g opacity="0.62">${o}</g>`, null));
}

function drawInside(root, step, u) {
  // the block of the rotations leaves the table of the triangle and stands on its own
  const w = 62, h = 50, [t, pos] = cayley(22, 12, w, h, () => 1, 25), v = step > 0 ? 1 : u, hi = go(v, 0.27, 0.33), s = go(v, 0.83, 0.93), W = 88, H = 70, x0 = 730, y0 = 112, rots = ['e', 'r', 'R']; let o = '';
  const p = pos(0, 0), hb = pos(-1, 0), vb = pos(0, -1), fr = (q, n, m, c, f) => box(q[0] - 4, q[1] - 4, n * (w + 4) + 4, m * (h + 4) + 4, c, 4, f);
  o += fr(hb, 3, 1, C.g, hi * (1 - go(v, 0.46, 0.5))) + fr(vb, 1, 3, C.g, hi * (1 - go(v, 0.46, 0.5))) + fr(p, 3, 3, C.g, go(v, 0.47, 0.52));
  if (step < 1) CAYLEY.slice(0, 3).forEach((q, i) => { const j = q.indexOf('e'), z = pos(i, j); o += box(z[0] - 1, z[1] - 1, w + 2, h + 2, '#ffffff', 3, during(u, 0.61, 0.8), 8); });
  if (s > 0) {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const a = pos(i, j), ww = lerp(w, W, s), hh = lerp(h, H, s); o += tile(lerp(a[0], x0 + j * (W + 6), s), lerp(a[1], y0 + i * (H + 6), s), ww, hh, LAB[CAYLEY[i][j]], GF, 1, C.ink, lerp(25, 32, s)); }
    const l = go(v, 0.92, 0.96); rots.forEach((g, i) => { o += mth(x0 + i * (W + 6) + W / 2, y0 - 24, LAB[g], C.ink2, 30, 'middle', op1(l)) + mth(x0 - 36, y0 + i * (H + 6) + H / 2 + 10, LAB[g], C.ink2, 30, 'middle', op1(l)); });
    o += line(PX, x0 - 8, y0 - 60, x0 - 8, y0 + 3 * (H + 6), '#4a5268', 2, op1(l)) + line(PX, x0 - 66, y0 - 8, x0 + 3 * (W + 6), y0 - 8, '#4a5268', 2, op1(l));
  }
  const off = 1 - go(v, 0.79, 0.84);
  if (off > 0) { rots.forEach((g, i) => { const f = go(u, 0.29 + 0.05 * i, 0.33 + 0.05 * i) * off, x = 700 + i * 170; o += `<g ${op1(f)}>` + tri(x, 150, 62, move(g)) + mth(x, 240, LAB[g], C.ink, 32) + '</g>'; }); o += mth(870, 306, '/r/ /r/ = /r/^{2}', C.g, 32, 'middle', op1(go(u, 0.48, 0.52) * off)) + mth(870, 358, '/r/ /r/^{2} = /e/', C.g, 32, 'middle', op1(go(u, 0.64, 0.68) * off)); }
  if (step > 0) { const a = go(u, 0.2, 0.25), z = go(u, 0.72, 0.77), e = go(u, 0.9, 0.95); o += mth(x0 + 141, y0 + 272, '/H/ = { /e/, /r/, /r/^{2} }', C.g, 30, 'middle', op1(a)) + mth(540, 226, '/G/', C.acc, 40, 'middle', op1(a)) + box(p[0] - 1, p[1] - 1, w + 2, h + 2, '#ffffff', 4, z, 8) + box(14, 5, 482, 392, C.acc, 4, e, 14); }
  layers(root.querySelector('.fig'), 1168, 404, t, o);
}

function drawTest(root, step, u) {
  // H (green) inside G; two elements of H are combined, and the result has to lie in H again
  const P = { a: [150, 212], b: [160, 344], e: [296, 140], i: [426, 252], ab: [312, 402], x: [404, 280], j: [310, 150] }, S = { a: '/a/', b: '/b/', e: '/e/', i: '/b/^{−1}', ab: '/a//b/', x: '/a//b/^{−1}', j: '/a/^{−1}' };
  let o = `<ellipse cx="280" cy="256" rx="268" ry="240" fill="${C.acc}" fill-opacity="0.07" stroke="${C.acc}" stroke-width="2.5"/>` + mth(500, 60, '/G/', C.acc, 36) + `<ellipse cx="288" cy="272" rx="214" ry="178" fill="${C.g}" fill-opacity="0.12" stroke="${C.g}" stroke-width="3"/>` + mth(102, 150, '/H/', C.g, 34);
  [[270, 48], [80, 400], [524, 330], [420, 470]].forEach(q => { o += dot(PX, ...q, C.ink3, 6); });
  const N = (k, f, c = C.ink3) => f <= 0 ? '' : node(P[k], S[k], { r: 32 * lerp(0.6, 1, f), ring: c, size: 26, op: f, wd: 3 }), L = (k, z, f, bend = 0) => link(P[k], P[z], C.ink2, 3, { r: 34, bend, head: true, op: f });
  const old = step < 1 ? 0 : 1 - go(u, 0, 0.06), old1 = step < 2 ? 0 : 1 - go(u, 0, 0.06);
  const zero = (v, f = 1) => { const p = go(v, 0.64, 0.7) * f, q = go(v, 0.8, 0.86) * f; return L('a', 'ab', p, 6) + L('b', 'ab', p, 4) + N('ab', p, C.g) + L('a', 'j', q, -8) + N('j', q, C.g); };
  const one = (v, f = 1) => { const p = go(v, 0.48, 0.54) * f; return L('a', 'x', p, -4) + L('b', 'x', p, 4) + N('x', p, C.g); };
  if (step < 1) o += zero(u); else if (step === 1) o += (old > 0 ? zero(1, old) : '') + one(u);
  else { const p = go(u, 0.24, 0.3), q = go(u, 0.46, 0.54), z = go(u, 0.68, 0.78); o += (old1 > 0 ? one(1, old1) : '') + L('a', 'e', p, -8) + N('e', p, C.g) + L('e', 'i', q, -8) + L('b', 'i', q, 4) + N('i', q, C.g) + L('a', 'ab', z, 6) + L('i', 'ab', z, -8) + N('ab', z, C.g); }
  o += N('a', 1, C.acc) + N('b', 1, C.b); put(root, '.fig', svg(560, 512, o));
}

const NX = k => 584 + (k - 2.5) * 52;
function hopper(a, b, t, col, h, s, y, ex = '') {
  if (t < 0.03) return ''; const pt = z => [lerp(NX(a), NX(b), z), y - 16 - h * 4 * z * (1 - z)], e = pt(t), d = pt(Math.max(0, t - 0.06)), q = []; for (let i = 0; i <= 40; i++) { const z = pt(t * i / 40); if (Math.hypot(z[0] - e[0], z[1] - e[1]) > 13) q.push(z); }
  return path(PX, q, col, 4, ex) + arrow(PX, ...add(e, scl(unit(add(e, d, -1)), 24), -1), ...e, col, 4.5) + mth((NX(a) + NX(b)) / 2, y - 26 - h, s, col, 27, 'middle', op1(go(t, 0.5, 1)));
}
const halo = (x, y, c, t, r = 19) => t <= 0 ? '' : `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="none" stroke="${c}" stroke-width="4" ${op1(t)}/>`;
const FAM = [k => k % 3 === 0, k => k > 0, k => k >= 0 && k < 12];
function drawExamples(root, step, u) {
  const y = 158, f = step < 1 ? go(u, 0.12, 0.18) : step === 1 ? go(u, 0.04, 0.1) : go(u, 0.16, 0.22); let o = line(PX, 10, y, 1158, y, '#4a5268', 2);
  for (let k = -8; k <= 13; k++) { const a = lerp(step ? +FAM[step - 1](k) : 0, +FAM[step](k), f); o += dot(PX, NX(k), y, C.bg, 9, 'stroke="#4a5268" stroke-width="2.5"') + (a > 0 ? dot(PX, NX(k), y, C.g, 11, op1(a)) : '') + mth(NX(k), y + 48, minus(k), a > 0.5 ? C.ink : C.ink3, 23); }
  if (step < 1) o += halo(NX(0), y, '#ffffff', during(u, 0.28, 0.4)) + halo(NX(9), y, '#ffffff', during(u, 0.42, 0.68)) + hopper(9, 3, go(u, 0.48, 0.58), C.b, 84, '−6', y) + mth(NX(-4), 66, '9 − 6 = 3', C.b, 30, 'middle', op1(go(u, 0.56, 0.62)));
  else if (step === 1) o += hopper(2, 5, during(u, 0.1, 0.33) * go(u, 0.1, 0.18), C.b, 60, '+3', y) + halo(NX(0), y, C.r, go(u, 0.35, 0.39)) + [1, 2, 3, 4, 5, 6, 7, 8].map(k => halo(NX(-k), y, C.r, go(u, 0.45 + 0.012 * k, 0.48 + 0.012 * k))).join('');
  else o += halo(NX(6), y, '#ffffff', go(u, 0.56, 0.6)) + hopper(6, 13, go(u, 0.61, 0.69), C.o, 92, '+7', y) + halo(NX(13), y, C.r, go(u, 0.7, 0.74));
  put(root, '.fig', svg(1168, 226, o)); say(root, '.set', ['The multiples of 3', 'The positive integers', 'The numbers from 0 to 11'][step] + ', inside the integers');
}

function drawBoth(root, step, u) {
  // the two rows fall into the row of the common elements, and then into the row of the union
  const X = k => 206 + (k + 8) * 44, Y = [84, 146, 222, 298], two = k => k % 2 === 0, three = k => k % 3 === 0; let o = '';
  const row = (i, s, c, f = 1) => line(PX, X(-8) - 18, Y[i], X(13) + 18, Y[i], '#39415a', 2, op1(f)) + mth(150, Y[i] + 9, s, c, i > 2 ? 24 : 30, 'end', op1(f)), a = go(u, 0.27, 0.32), b = go(u, 0.36, 0.41), c = go(u, 0.44, 0.52), d = go(u, 0.55, 0.65);
  for (let k = -8; k <= 13; k++) o += mth(X(k), 40, minus(k), C.ink3, 21);
  o += row(0, '2' + ZZ, C.g) + row(1, '3' + ZZ, C.o) + row(2, 'both', C.acc, go(u, 0.1, 0.16)) + row(3, 'at least one', C.ink2, go(u, 0.53, 0.58));
  for (let k = -8; k <= 13; k++) {
    if (two(k)) o += dot(PX, X(k), Y[0], C.g, 10, op1(a)) + (d > 0 ? dot(PX, X(k), lerp(Y[0], Y[3], d), C.g, 10, op1(d < 1 ? 0.8 : 1)) : ''); if (three(k)) o += dot(PX, X(k), Y[1], C.o, 10, op1(b)) + (d > 0 && !two(k) ? dot(PX, X(k), lerp(Y[1], Y[3], d), C.o, 10, op1(d < 1 ? 0.8 : 1)) : '');
    if (two(k) && three(k) && c > 0) o += dot(PX, X(k), lerp(Y[0], Y[2], c), C.acc, 11) + dot(PX, X(k), lerp(Y[1], Y[2], c), C.acc, 11);
  }
  o += halo(X(2), Y[3], '#ffffff', go(u, 0.76, 0.79), 18) + halo(X(3), Y[3], '#ffffff', go(u, 0.8, 0.83), 18) + dot(PX, X(5), Y[3], C.bg, 9, `stroke="${C.r}" stroke-width="3" ` + op1(go(u, 0.92, 0.95))) + halo(X(5), Y[3], C.r, go(u, 0.92, 0.95), 18);
  put(root, '.fig', svg(1168, 334, o));
}

const POW = ['/e/', '/a/', '/a/^{2}', '/a/^{3}', '/a/^{4}', '/a/^{5}'];
function drawWalk(root, step, u) {
  const c = [270, 208], r = 160, back = step === 1 ? 1 : step > 1 ? 1 - go(u, 0, 0.05) : 1; let o = '';
  if (back > 0) {
    const t = step ? 3 : go(u, 0.44, 0.52) + go(u, 0.57, 0.65) + go(u, 0.7, 0.77), v = step === 1 ? u : step ? 1 : 0, q = go(v, 0.68, 0.73); let z = dial(c, r, 12, 25, { lit: reached(8, 12, t), f: 1 }) + walk(c, r, 12, 25, 8, t) + mth(c[0], c[1] + 14, t >= 3 ? '3 steps' : t >= 2 ? '2 steps' : t >= 1 ? '1 step' : '', C.ink, 30) + halo(...spot(c, r, 12, 0), '#ffffff', step ? 0 : during(u, 0.36, 0.44), 33);
    if (q > 0) { const y = 462, X = k => 60 + k * 44; z += `<g ${op1(q)}>` + line(PX, 20, y, 540, y, '#4a5268', 2) + mth(24, y - 22, ZZ, C.ink2, 28, 'start'); for (let k = 0; k < 11; k++) z += dot(PX, X(k), y, k % 2 ? C.bg : C.g, k % 2 ? 7 : 9, 'stroke="#4a5268" stroke-width="2"') + (k % 2 ? '' : mth(X(k), y + 32, String(k), C.ink2, 20)); const m = 5.3 * seg(v, 0.72, 0.97); for (let j = 0; j < 5 && j < m; j++) { const w = Math.min(1, m - j), e = []; for (let i = 0; i <= 14; i++) { const s = w * i / 14; e.push([X(2 * j) + 88 * s, y - 13 - 26 * 4 * s * (1 - s)]); } z += path(PX, e, C.g, 3.5); } z += '</g>'; }
    o += `<g ${op1(back)}>${z}</g>`;
  }
  if (step > 1) {   // a ring of n = 6 powers; the point goes round and the exponent counts on
    const k0 = [270, 250], R = 175, f = go(u, 0.03, 0.08), s = 12 * seg(u, 0.1, 0.6), k = Math.floor(s + 1e-9), g = go(s - k, 0.25, 0.95), all = go(u, 0.7, 0.76), m = Math.min(12, k), at = spot(k0, R, 6, m === 12 ? 12 : m + g); let z = '';
    z += dial(k0, R, 6, 36, { lit: j => Math.max(all, u > 0.1 && j === m % 6 && g < 0.3 ? 1 : 0), size: 30, label: j => POW[j] }); for (let j = 0; j < 6; j++) { const a = spot(k0, R, 6, j + 0.27), b = spot(k0, R, 6, j + 0.5), e = spot(k0, R, 6, j + 0.73); z += `<path d="M${n2(a[0])} ${n2(a[1])} Q${n2(2 * b[0] - (a[0] + e[0]) / 2)} ${n2(2 * b[1] - (a[1] + e[1]) / 2)} ${n2(e[0])} ${n2(e[1])}" fill="none" stroke="${C.g}" stroke-width="4" ${op1(0.6)}/>`; }
    z += halo(...at, '#ffffff', u > 0.1 ? 1 : 0, 44) + mth(k0[0], k0[1] - 4, `/a/^{${m}}`, C.ink, 58) + mth(k0[0], k0[1] + 48, m < 6 && m > 0 ? '' : `= ${POW[m % 6]}`, m % 6 ? C.ink2 : C.g, 38) + mth(60, 48, '/n/ = 6', C.ink2, 28);
    o += `<g ${op1(f)}>${z}</g>`;
  }
  put(root, '.fig', svg(540, 510, o));
}

const U15 = [1, 2, 4, 7, 8, 11, 13, 14], ORD = { 1: 1, 2: 4, 4: 2, 7: 4, 8: 4, 11: 2, 13: 4, 14: 2 };
function drawOrders(root, step, u) {
  // the powers of 2 and of 7 are two loops through 1 and 4
  const P = { 1: [300, 66], 4: [300, 366], 2: [96, 216], 8: [214, 216], 7: [504, 216], 13: [386, 216], 11: [110, 424], 14: [490, 424] }, v = step > 0 ? 1 : u, w = step > 0 ? u : 0; let o = '';
  const loop = (L, T, col) => L.map((k, i) => link(P[k], P[L[(i + 1) % 4]], col, 5, { r: 34, bend: (L[1] === 2 ? -20 : 20) * (i < 2 ? 1 : 0.2), head: true, op: go(v, T[i], T[i] + 0.04) })).join('');
  const two = [0.34, 0.375, 0.41, 0.48], sev = [0.72, 0.76, 0.8, 0.86]; o += loop([1, 2, 4, 8], two, C.g) + loop([1, 7, 4, 13], sev, C.o);
  U15.forEach(k => { const g = [1, 2, 4, 8].includes(k) ? go(v, k === 1 ? 0.3 : two[[1, 2, 4, 8].indexOf(k) - 1] + 0.03, k === 1 ? 0.34 : two[[1, 2, 4, 8].indexOf(k) - 1] + 0.06) : 0, h = [7, 13].includes(k) ? go(v, k === 7 ? 0.75 : 0.83, k === 7 ? 0.78 : 0.86) : 0, b = [11, 14].includes(k) ? go(w, 0.32, 0.38) : 0; o += node(P[k], String(k), { r: 32, size: 29, ring: '#4a5268' }) + (g > 0 ? node(P[k], String(k), { r: 32, size: 29, fill: GF, ring: C.g, wd: 3, op: g }) : '') + (h > 0 ? node(P[k], String(k), { r: 32, size: 29, fill: OF, ring: C.o, wd: 3, op: h }) : '') + (b > 0 ? node(P[k], String(k), { r: 32, size: 29, fill: '#2a5590', ring: C.b, wd: 3, op: b }) : ''); });
  const when = { 2: [0, 0.57], 7: [0, 0.91], 8: [1, 0.08], 13: [1, 0.12], 4: [1, 0.3], 11: [1, 0.34], 14: [1, 0.4], 1: [1, 0.52] }, show = k => { const [s, t] = when[k]; return step > s ? 1 : step < s ? 0 : go(u, t, t + 0.04); };
  const e = mth(38, 50, '/x/', C.ink2, 28) + mth(38, 114, 'order', C.ink2, 22) + cells(80, 14, [U15, U15.map(k => ORD[k])], { w: 50, h: 54, gap: 6, size: 27, fill: (i, j) => i ? [7, 13].includes(U15[j]) ? OF : [0, '#39415a', '#2a5590', 0, GF][ORD[U15[j]]] : BASE, op: (i, j) => i ? show(U15[j]) : 1 });
  figs(root, svg(600, 480, o), svg(530, 142, e));
}

function drawCyclic(root, step, u) {
  if (step < 1) {   // four groups: two that one element fills, and two that it does not
    const at = [0.31, 0.49, 0.65, 0.78], X = i => 6 + i * 292, mk = (x, good, f) => `<path d="${good ? `M${x - 14} 262 l10 11 l20 -24` : `M${x - 12} 250 l24 24 m0 -24 l-24 24`}" fill="none" stroke="${good ? C.g : C.r}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" ${op1(f)}/>`; let o = '';
    at.forEach((a, i) => { o += box(X(i), 6, 280, 290, C.rule, 1.5, go(u, a, a + 0.04), 14, '#161b29'); });
    let z = mth(X(0) + 140, 42, ZZ, C.ink, 32); const y = 150, zx = k => X(0) + 140 + k * 41, m = 3 * seg(u, 0.36, 0.48); z += line(PX, X(0) + 8, y, X(0) + 272, y, '#4a5268', 2);
    for (let k = -3; k <= 3; k++) { z += dot(PX, zx(k), y, Math.abs(k) <= m + 0.02 ? C.g : C.ink3, 8) + mth(zx(k), y + 36, minus(k), C.ink2, 20); } for (let j = 0; j < 3; j++) { const w = clamp(m - j); if (w > 0) [1, -1].forEach(s => { const e = []; for (let i = 0; i <= 12; i++) { const q = w * i / 12; e.push([zx(s * (j + q)), y - 12 - 20 * 4 * q * (1 - q)]); } z += path(PX, e, C.g, 3.5); }); }
    z += mk(X(0) + 140, 1, go(u, 0.44, 0.48)); o += `<g ${op1(go(u, at[0], at[0] + 0.04))}>${z}</g>`;
    const c = [X(1) + 140, 154], t = 12 * seg(u, 0.5, 0.62); o += `<g ${op1(go(u, at[1], at[1] + 0.04))}>` + mth(c[0], 42, ZZ + '_{/n/}', C.ink, 32) + dial(c, 66, 12, 12, { size: 18, label: () => '', lit: reached(1, 12, t) }) + walk(c, 66, 12, 12, 1, t, C.g, 3) + mk(c[0], 1, go(u, 0.6, 0.64)) + '</g>';
    const d = [X(2) + 140, 154], L = [1, 2, 4, 8], q = k => spot(d, 64, 8, [1, 7, 2, 11, 4, 13, 8, 14].indexOf(k)), s = go(u, 0.68, 0.74); o += `<g ${op1(go(u, at[2], at[2] + 0.03))}>` + mth(d[0], 42, '/U/(15)', C.ink, 32) + U15.map(k => node(q(k), String(k), { r: 19, size: 19, ring: '#4a5268' }) + (L.includes(k) ? node(q(k), String(k), { r: 19, size: 19, fill: GF, ring: C.g, op: s }) : '')).join('') + L.map((k, i) => link(q(k), q(L[(i + 1) % 4]), C.g, 3, { r: 21, head: true, op: s })).join('') + mk(d[0], 0, go(u, 0.73, 0.76)) + '</g>';
    const g = X(3) + 140, f = go(u, 0.86, 0.9); o += `<g ${op1(go(u, at[3], at[3] + 0.03))}>` + mth(g, 42, 'triangle', C.ink, 30) + tri(g - 66, 130, 48, matmul(move('r'), move('1'))) + tri(g + 66, 130, 48, matmul(move('1'), move('r'))) + mth(g - 66, 200, '/r/ /s/_{1}', C.ink2, 25) + mth(g + 66, 200, '/s/_{1} /r/', C.ink2, 25) + mth(g, 200, '≠', C.y, 30, 'middle', op1(f)) + mk(g, 0, go(u, 0.84, 0.87)) + '</g>';
    figs(root, svg(1168, 302, o, null)); return;
  }
  // the line of all integers bends until 0 and 6 meet: position on a circle of growing curvature
  const s = go(u, 0.73, 0.88), d = 98, r = 6 * d / TAU, x0 = lerp(350, 584, s), y0 = lerp(150, 78, s), kap = s * TAU / (6 * d), at = (k, out = 0) => { const a = kap * k * d, p = kap < 1e-6 ? [k * d, 0] : [Math.sin(a) / kap, (1 - Math.cos(a)) / kap]; return [x0 + p[0] + out * Math.sin(a), y0 + p[1] - out * Math.cos(a)]; };
  const lane = k => s * 44 * Math.floor((k + 6) / 6 - 1), one = go(u, 0.05, 0.1), pw = go(u, 0.27, 0.33), lo = -3, hi = 11; let o = '', q = [];
  for (let i = Math.round(lo * 10 * (1 - s)); i <= hi * 10; i++) q.push(at(i / 10, s * 44 * (i / 60)));
  o += path(PX, q, '#4a5268', 2.5, op1(one));
  for (let k = lo; k <= hi; k++) { const p = at(k, s * 44 * k / 6), f = one * (k < 0 ? 1 - s : 1) * clamp((1150 - p[0]) / 30) * clamp((384 - p[1]) / 30); if (f > 0) o += node(p, minus(k), { r: 23, size: 22, ring: C.ink3, op: f }) + (k % 6 === 0 && s > 0.8 ? node(p, String(k), { r: 23, size: 22, fill: GF, ring: C.g, op: go(s, 0.8, 1) * f }) : '') + (pw * f > 0 && s < 0.05 ? link([p[0], p[1] + 2], [p[0], p[1] + 104], C.g, 3, { r: 28, head: true, op: pw * (1 - 20 * s) }) + mth(p[0], p[1] + 114, k === 0 ? '/e/' : k === 1 ? '/a/' : `/a/^{${minus(k)}}`, C.g, 30, 'middle', op1(pw * (1 - 20 * s))) : ''); }
  const n = go(u, 0.88, 0.93); o += mth(584, y0 + r + 10, '/a/^{6} = /e/', C.g, 32, 'middle', op1(n)) + mth(40, 40, '/n/ = 6', C.ink2, 28, 'start', op1(go(s, 0.6, 0.9)));
  figs(root, undefined, svg(1168, 372, o));
}

const W5 = Array.from({ length: 12 }, (_, j) => (j + 1) * 5 % 12), W9 = [9, 6, 3, 0];
function drawGens(root, step, u) {
  if (step > 1) {   // twelve walks, one for each number
    let o = ''; for (let k = 0; k < 12; k++) { const c = [97 + (k % 6) * 195, 92 + Math.floor(k / 6) * 224], n = 12 / gcd(12, k), t = n * seg(u, 0.05 + 0.02 * (k % 6), 0.5 + 0.02 * (k % 6)), g = n === 12 ? go(u, 0.68, 0.73) : 0; o += box(c[0] - 91, c[1] - 88, 182, 212, g > 0 ? C.g : C.rule, 1.5 + 2 * g, 1, 14, '#161b29') + dial(c, 62, 12, 9, { label: () => '', lit: reached(k, 12, t) }) + (k ? walk(c, 62, 12, 9, k, t, C.g, 2.5) : '') + mth(c[0] - 78, c[1] + 110, `/k/ = ${k}`, g > 0.5 ? C.g : C.ink, 25, 'start') + text(c[0] + 78, c[1] + 108, `order ${n}`, C.ink2, 19, 'end'); }
    figs(root, undefined, undefined, svg(1168, 446, o, null)); return;
  }
  const c = [270, 250], r = 204, t = step < 1 ? 12 * seg(u, 0.405, 0.8) : 4 * seg(u, 0.13, 0.26), s = step < 1 ? 5 : 9, L = step < 1 ? W5 : W9; let e = '', o = '';
  if (step && u < 0.05) o += `<g ${op1(1 - u / 0.05)}>` + walk(c, r, 12, 28, 5, 12) + '</g>';
  o = dial(c, r, 12, 28, { size: 27, lit: k => { const a = reached(s, 12, t)(k); return step && u < 0.05 ? Math.max(a, 1 - u / 0.05) : a; } }) + o + walk(c, r, 12, 28, s, t) + mth(c[0], c[1] + 14, '', C.ink, 30);
  L.forEach((k, j) => { const f = clamp(4 * (t - j - 0.7)); e += tile(6 + (j % 6) * 88, 8 + Math.floor(j / 6) * 66, 80, 56, k, k ? GF : '#39415a', f, C.ink, 29); });
  figs(root, svg(540, 500, o), svg(540, 138, e, null));
}

function drawSmallest(root, step, u) {
  // H = multiples of m; a number k between two of them would leave a remainder r below m
  const m = 4, X = k => 70 + k * 62, y = 150, f = step ? 1 : go(u, 0.42, 0.48), a = step ? 1 : go(u, 0.66, 0.71), b = step ? 1 : go(u, 0.84, 0.92), v = step ? u : 0, kk = go(v, 0.04, 0.09), back = 3 * seg(v, 0.17, 0.27), bad = go(v, 0.38, 0.43), z = go(v, 0.5, 0.57); let o = line(PX, 10, y, 1158, y, '#4a5268', 2);
  for (let k = 0; k <= 17; k++) o += dot(PX, X(k), y, C.bg, 8, 'stroke="#4a5268" stroke-width="2.5"');
  for (let k = 0; k <= 16; k += m) { const g = k === 0 ? f : k === m ? a : b; o += dot(PX, X(k), y, C.g, 13, op1(g)) + mth(X(k), y + 50, k === 0 ? '0' : k === m ? '/m/' : `${k / m}/m/`, C.g, 28, 'middle', op1(g)); }
  if (kk > 0) {
    const pk = lerp(14, 12, z), pr = lerp(2, 0, z), fade = 1 - go(z, 0.8, 1); o += dot(PX, X(pk), y, C.o, 13, op1(kk * fade)) + mth(X(pk), y + 50, '/k/', C.o, 28, 'middle', op1(kk * (1 - go(z, 0, 0.3))));
    for (let j = 0; j < 3; j++) { const w = clamp(back - j), e = []; if (w > 0) { for (let i = 0; i <= 20; i++) { const s = w * i / 20; e.push([X(pk - 4 * j - 4 * s), y - 18 - 62 * 4 * s * (1 - s)]); } o += path(PX, e, C.o, 4, op1(1 - go(z, 0, 0.3))) + mth(X(pk - 4 * j - 2), y - 92, '−/m/', C.o, 26, 'middle', op1(go(w, 0.5, 1) * (1 - go(z, 0, 0.3)))); } }
    if (back > 2.9) o += dot(PX, X(pr), y, C.o, 13, op1(go(v, 0.26, 0.29) * fade)) + mth(X(pr), y + 50, '/r/', C.o, 28, 'middle', op1(go(v, 0.26, 0.29) * (1 - go(z, 0, 0.3)))) + halo(X(pr), y, C.r, bad * fade, 23);
  }
  put(root, '.fig', svg(1168, 234, o));
}

const LAT = [[1, [350, 60], '1'], [2, [190, 202], '2'], [3, [510, 202], '3'], [4, [190, 344], '4'], [6, [510, 344], '6'], [12, [350, 486], '0']], EDGE = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [3, 5], [4, 5]], GEN = [[1, 5, 7, 11], [2, 10], [3, 9], [4, 8], [6], [0]];
function drawLattice(root, step, u) {
  // a node is a clock with the subgroup in green; H_d has the generator 12/d
  let o = ''; const line1 = step < 1 ? 0 : step > 1 ? 1 : -1;
  EDGE.forEach(([i, j], k) => { const f = line1 >= 0 ? line1 : go(u, 0.05 + 0.03 * k, 0.09 + 0.03 * k), hot = step === 1 && i === 1 && j === 3 ? during(u, 0.42, 0.72) : 0; o += link(LAT[i][1], LAT[j][1], C.ink3, 3, { r: 55, op: f }) + link(LAT[i][1], LAT[j][1], C.g, 6, { r: 55, op: hot }); });
  if (step === 1) { const q = during(u, 0.56, 0.72); o += link(LAT[2][1], LAT[3][1], C.r, 4, { r: 55, op: q, extra: 'stroke-dasharray="9 9"' }); }
  LAT.forEach(([g, c, s], i) => {
    const d = 12 / g, w1 = step ? 1 : i ? go(u, 0.73 + 0.045 * (5 - i), 0.76 + 0.045 * (5 - i)) : 1, w = step ? 1 : i ? go(u, 0.38 + 0.03 * i, 0.42 + 0.03 * i) : go(u, 0, 0.05), right = i !== 1 && i !== 3, x = c[0] + (right ? 72 : -72), an = right ? 'start' : 'end';
    o += `<g ${op1(w)}>` + dial(c, 41, 12, 6.5, { label: () => '', lit: k => +(w1 > 0 && k % g === 0) }) + (d > 1 ? walk(c, 41, 12, 6.5, g, d * w1, C.g, 2.5) : '') + mth(x, c[1] - 2, `⟨${s}⟩`, C.ink, 32, an, op1(w1)) + text(x, c[1] + 28, `order ${d}`, C.ink2, 20, an) + '</g>';
  });
  if (step > 1) GEN.forEach((L, i) => { const c = LAT[i][1], right = i !== 1 && i !== 3; L.forEach((k, j) => { const early = k === 5 ? 0.28 : k === 9 ? 0.42 : 0, t0 = early || 0.6 + 0.045 * (5 - i), s = go(u, t0, t0 + 0.07), from = spot(LAT[0][1], 41, 12, k), to = i === 0 || i === 5 ? [c[0] + 180 + j * 44, c[1] - 6] : [c[0] + (right ? 90 : -90 - (L.length - 1) * 44) + j * 44, c[1] + 54]; if (s > 0) o += node([lerp(from[0], to[0], s), lerp(from[1], to[1], s)], String(k), { r: 19, size: 21, fill: '#2a5590', ring: C.b, op: clamp(5 * s) }); }); });
  put(root, '.fig', svg(700, 546, o));
}

function drawProduct(root, step, u) {
  // two hands move together; the cell (k mod p, k mod 4) takes the number k
  const p = step < 1 ? 3 : 2, n = step < 1 ? 12 : 4, t = step < 1 ? 12 * seg(u, 0.54, 0.8) : 4 * seg(u, 0.17, 0.34), k = Math.floor(t + 1e-6), g = go(t - k, 0.3, 1), c = [[150, 164], [430, 164]], h = Math.min(k, n), f = go(u, 0, 0.05); let o = '';
  [[p, C.g], [4, C.o]].forEach(([q, col], i) => { o += dial(c[i], 108, q, 30, { size: 29, lit: j => +(j === h % q), fill: i ? OF : GF, edge: col }) + arrow(PX, ...c[i], ...spot(c[i], 70, q, h === n ? 0 : (h + g) % q), col, 6) + `<circle cx="${c[i][0]}" cy="${c[i][1]}" r="8" fill="${col}"/>`; });
  const w = 92, hh = 74, x = 700, y = p === 3 ? 60 : 96; for (let j = 0; j < 4; j++) o += mth(x + j * 98 + w / 2, y - 16, String(j), C.o, 26); for (let i = 0; i < p; i++) o += mth(x - 26, y + i * 80 + hh / 2 + 9, String(i), C.g, 26);
  for (let i = 0; i < p; i++) for (let j = 0; j < 4; j++) { let v = -1; for (let q = 0; q < n; q++) if (q % p === i && q % 4 === j) v = q; const on = v >= 0 && v <= h; o += tile(x + j * 98, y + i * 80, w, hh, '', BASE) + (on ? tile(x + j * 98, y + i * 80, w, hh, v, FRONT, 1, C.ink, 32) : '') + (h % p === i && h % 4 === j ? box(x + j * 98, y + i * 80, w, hh, '#ffffff', 4, 1, 10) : ''); }
  o += text(290, 316, h ? `after ${h} step${h > 1 ? 's' : ''}` : 'at the start', C.ink, 26) + (step ? text(x + 193, 300, 'four pairs are never reached', C.y, 24, 'middle', op1(go(u, 0.42, 0.47))) : text(x + 193, 322, ZZ + '₃ × ' + ZZ + '₄: pairs, added on each clock', C.ink2, 22, 'middle', op1(go(u, 0.29, 0.34))));
  put(root, '.fig', svg(1168, 334, `<g ${op1(step ? f : 1)}>${o}</g>`));
}

function drawQuestion(root, step, u) {
  const t = step < 1 ? 0 : go(u, 0.76, 0.79) + go(u, 0.8, 0.83) + go(u, 0.85, 0.88) + go(u, 0.9, 0.93) + go(u, 0.94, 0.97), c = [270, 256];
  put(root, '.fig', svg(540, 512, dial(c, 222, 30, 20, { size: 20, lit: k => step < 1 ? 0 : t > 0 ? reached(18, 30, t)(k) : 0 }) + walk(c, 222, 30, 20, 18, t)));
}

const Z = R`\mathbb Z`, GR = s => col(C.g, s), gen = s => R`\langle ${s}\rangle`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(2, 'Subgroups and<br>cyclic groups', 'What one element can build', 'Abstract Algebra', 'Maths Atlas'),
    steps: [
      { anim: true, say: 'Welcome to this class on subgroups and cyclic groups. Large groups contain smaller groups. The simplest of them come from a single element and its powers. And about those we can find out everything.' },
    ],
  },
  {
    id: 'inside', chapter: 'A group inside a group', draw: drawInside,
    html: head(1, 'A group inside a group') + `<div class="stack tight" style="gap:16px;justify-content:flex-start"><div class="fig"></div>
        <div data-at="1:0.05">${card('Definition · subgroup', `<p>A subset ${m('H')} of a group ${m('G')} that is itself a group under the operation of ${m('G')}. We write ${m('H \\le G')}. <span data-at="1:0.6">Always there: &nbsp;${m('\\{e\\} \\le G')}, the trivial subgroup, and ${m('G \\le G')}.</span></p>`, 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'Here is the table of the six symmetries of a triangle. Look only at the rotations: e, r, and r squared. Two rotations give a rotation, e is among them, and every rotation is undone by a rotation. So we can take them out, and they form a group of their own.' },
      { anim: true, say: 'This is a subgroup. A subset H of a group G is a subgroup if it is itself a group, under the operation of G. Two subgroups are always there: the trivial one, with only e in it, and G itself.' },
    ],
  },
  {
    id: 'test', chapter: 'Subgroup tests', draw: drawTest,
    html: head(1, 'Subgroup tests') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.15">${card('Two-step test', `<p data-at="0:0.19" style="margin-bottom:6px">Associativity is free: it holds in all of ${m('G')}.</p><p data-at="0:0.5">${m(R`H \neq \varnothing`)}, <span data-at="0:0.62">and for all ${m('a, b')} in ${m('H')}:</span></p><div style="display:flex;justify-content:center;gap:40px"><div data-at="0:0.68">${M(R`ab \in H`)}</div><div data-at="0:0.82">${M(R`a^{-1} \in H`)}</div></div>`)}</div>
        <div data-s="1">${card('One-step test', `<p>${m(R`H \neq \varnothing`)}, and for all ${m('a, b')} in ${m('H')}:</p>${M(R`ab^{-1} \in H`)}<p class="center soft small" data-at="1:0.68">written with plus: &nbsp;${m(R`a - b \in H`)}</p>`, 'thm')}</div>
        <div data-s="2" class="facts" style="gap:8px"><div style="display:flex;gap:8px;padding:0;border:0;background:none"><div style="flex:1;background:#161b29;border:1.5px solid #2a3040;border-radius:12px;padding:8px 18px;white-space:nowrap" data-at="2:0.24">${m('b = a')}: &nbsp;${m(R`a\,a^{-1} = e`)}</div><div style="flex:1;background:#161b29;border:1.5px solid #2a3040;border-radius:12px;padding:8px 18px;white-space:nowrap" data-at="2:0.48">${m('a = e')}: &nbsp;${m(R`e\,b^{-1} = b^{-1}`)}</div></div><div data-at="2:0.72" style="padding:8px 18px">${m(R`a\,(b^{-1})^{-1} = ab`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'How do we test a subset H? Associativity is free, because it holds in all of G. So two things remain, if H is not empty. Products of elements of H must stay in H, and so must inverses. That is the two-step test.' },
      { anim: true, say: 'One step can do both. H is not empty, and whenever ay and b are in H, then ay times b inverse is in H. When we write the group with plus, this says: ay minus b is in H.' },
      { anim: true, say: 'Why is that enough? Take b equal to ay, and we get e. Take ay equal to e, and we get the inverse of b. And then ay times the inverse of b inverse is ay b. So we have all three.' },
    ],
  },
  {
    id: 'examples', chapter: 'Three examples', draw: drawExamples,
    html: head(1, 'Three examples') + `<div class="stack tight" style="gap:20px;justify-content:flex-start;padding-top:20px"><p class="set center" style="font-size:30px;font-weight:600"></p><div class="fig"></div>
        <div data-u="1"><div data-at="0:0.56">${M(R`3j - 3k = 3(j - k)`)}</div><div data-at="0:0.71" style="margin-top:18px">${card('A subgroup', `<p class="center">${m(R`3${Z} \le ${Z}`)}, <span data-at="0:0.84">&nbsp;and in the same way &nbsp;${m(R`n${Z} = \{nk : k \in ${Z}\} \le ${Z}`)}.</span></p>`, 'ok')}</div></div>
        <div data-s="1" data-u="2" data-gone><div class="two"><div data-at="1:0.36">${card('Not a subgroup', `<p>The set ${m(R`\{1, 2, 3, \dots\}`)} is closed under addition, but it has no ${m('0')} and no negatives.</p>`, 'bad', 'style="height:100%"')}</div><div data-at="1:0.62">${card('Theorem · finite subsets', `<p>A finite, non-empty subset of a group that is closed under the operation is a subgroup.</p>`, 'thm', 'style="height:100%"')}</div></div></div>
        <div data-s="2" data-gone><div data-at="2:0.38">${card('A common mistake', `<p>${m(R`${Z}_{12} = \{0, \dots, 11\}`)} is a group with addition modulo ${m('12')}, but it is <b>not</b> a subgroup of ${m(Z)}. <span data-at="2:0.6">In ${m(Z)}, ${m('6 + 7 = 13')}, outside the set.</span></p><p data-at="2:0.83" style="margin-top:8px">Always use the operation of the big group.</p>`, 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Try it on the multiples of three, inside the integers. Zero is one of them. And the difference of two multiples of three is again a multiple of three. So this is a subgroup. The same works for the multiples of any n.' },
      { anim: true, say: 'The positive integers are closed under addition, but they are not a subgroup. Zero is missing, and so are the negative numbers. For a finite set this cannot happen: if it is not empty, and closed, then it is a subgroup.' },
      { anim: true, say: 'Here is a common mistake. The numbers from zero to eleven form a group on the clock. But they are not a subgroup of the integers. With ordinary addition, six plus seven is thirteen, and that is outside. A subgroup must use the operation of the big group.' },
    ],
  },
  {
    id: 'both', chapter: 'Two subgroups together', draw: drawBoth,
    html: head(1, 'Two subgroups together') + `<div class="stack tight"><div class="fig"></div><div class="two"><div data-at="0:0.08">${card('Intersection', `<p>${m(R`H \cap K`)} is always a subgroup. &nbsp;<span data-at="0:0.48">${m(R`2${Z} \cap 3${Z} = 6${Z}`)}</span></p>`, 'ok', 'style="height:100%"')}</div><div data-at="0:0.56">${card('Union', `<p>${m(R`H \cup K`)} is a subgroup only if one of the two contains the other. <span data-at="0:0.9">${m('2 + 3 = 5')}</span></p>`, 'warn', 'style="height:100%"')}</div></div></div>`,
    steps: [
      { anim: true, say: 'The common elements of two subgroups always form a subgroup. The multiples of two and of three share the multiples of six. But the union is usually not a subgroup. Here it contains two and three, but not their sum, five.' },
    ],
  },
  {
    id: 'walk', chapter: 'The order of an element', draw: drawWalk,
    html: head(2, 'The order of an element') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div class="facts" style="gap:8px"><div data-at="0:0.6" style="padding:8px 20px">${m(R`8 + 8 = 16 = 4 \quad\text{in } ${Z}_{12}`)}</div><div data-at="0:0.73" style="padding:8px 20px">${m(R`8 + 8 + 8 = 24 = 0`)}, <span data-at="0:0.86">&nbsp;so ${m(R`\operatorname{ord}(8) = 3`)}</span></div></div>
        <div data-s="1">${card('Definition · order', `<p>${m(R`\operatorname{ord}(a)`)} is the smallest ${m(R`n \ge 1`)} with ${m('a^n = e')}. <span data-at="1:0.45">If there is none, ${m(R`\operatorname{ord}(a) = \infty`)}.</span></p>`)}</div>
        <div data-s="2">${card('Theorem', `<div style="display:flex;justify-content:center;align-items:center;gap:26px"><div data-at="2:0.03">${M(R`\operatorname{ord}(a) = n:`)}</div><div data-at="2:0.42">${M(R`a^k = e \iff n \mid k`)}</div></div><div data-at="2:0.69">${M(R`\langle a\rangle = \{e, a, a^2, \dots, a^{n-1}\} \le G`, 23)}</div><p class="center" data-at="2:0.86">exactly ${m('n')} elements</p>`, 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now take a single element, and repeat it. On the clock with twelve numbers, start at zero, and keep adding eight. We reach eight, then four, and then zero again. After three steps we are back, so eight has order three.' },
      { anim: true, say: 'In general, the order of an element ay is the smallest positive n for which ay to the n is e. If there is no such n, the order is infinite. In the integers, for example, every number except zero has infinite order.' },
      { anim: true, say: 'If the order is n, the powers walk round a ring, and after n steps they repeat. So ay to the k is e exactly when n divides k. All the powers together form a subgroup, and it has exactly n elements.' },
    ],
  },
  {
    id: 'orders', chapter: 'Orders in U(15)', draw: drawOrders,
    html: head(2, 'Example: the orders in U(15)') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.33">${M(R`2,\; 4,\; 8,\; 16 = 1 \quad\text{modulo } 15`)}</div><div data-at="0:0.73">${M(R`7,\; 49 = 4,\; 28 = 13,\; 91 = 1`)}</div>
        <div class="fig"></div>
        <div data-at="1:0.6">${card('No order 8', `<p>The group has eight elements, but no element has order ${m('8')}. <span data-at="1:0.78">One element alone cannot reach them all.</span></p>`, 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'An example: the group U of fifteen, with multiplication. The powers of two are two, four, eight, and then sixteen, which is one. So two has order four. Seven gives seven, four, thirteen, and one. It has order four as well.' },
      { anim: true, say: 'Eight and thirteen also have order four. Four, eleven and fourteen have order two, and one has order one. No element has order eight. So no single element reaches the whole group.' },
    ],
  },
  {
    id: 'cyclic', chapter: 'Cyclic groups', draw: drawCyclic,
    html: head(3, 'Cyclic groups') + `<div class="stack tight" style="gap:18px;justify-content:flex-start;padding-top:24px">
        <div data-u="1" data-gone>${card('Definition · cyclic group', `<p>${m(R`G = \langle a\rangle = \{a^k : k \in ${Z}\}`)} for some ${m('a')} in ${m('G')}. &nbsp;Such an ${m('a')} is a generator of ${m('G')}.</p>`, 'thm')}<div class="fig" style="margin-top:20px"></div></div>
        <div data-s="1" data-gone><div class="fig"></div><div class="two" style="margin-top:18px"><div data-at="1:0.46">${card('Infinite', M(R`G \cong ${Z}, \qquad k \mapsto a^k`), 'thm', 'style="height:100%"')}</div><div data-at="1:0.72">${card('Finite', M(R`|G| = n: \quad G \cong ${Z}_n, \qquad k \mapsto a^k`), 'thm', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'If one element does reach everything, the group is called cyclic, and the element is a generator. The integers are cyclic, with generator one. Every Z mod n is cyclic too. But U of fifteen is not. Nor is the triangle group, because every cyclic group is abelian.' },
      { anim: true, say: 'Up to isomorphism, there are no other examples. Send the number k to the power ay to the k. If the powers never repeat, the group is a copy of the integers. If ay has order n, the line winds round a ring, and we have a copy of Z mod n.' },
    ],
  },
  {
    id: 'gens', chapter: 'Which elements generate?', draw: drawGens,
    html: head(3, 'Which elements generate?') + `<div class="stack tight" style="gap:16px">
        <div data-u="2" data-gone><div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="align-self:stretch;justify-content:flex-start;padding-top:4px"><p class="note" data-at="0:0.16">Which numbers ${m('k')} generate all of ${m(R`${Z}_{12}`)}?</p><div class="fig"></div>
          <div data-u="1" data-gone><div data-at="0:0.89">${M(R`${gen(5)} = ${Z}_{12}`, 32)}</div></div>
          <div data-s="1" data-gone><div data-at="1:0.4">${M(R`\gcd(12, 9) = 3, \qquad \operatorname{ord}(9) = \tfrac{12}{3} = 4`)}</div><div data-at="1:0.7" style="margin-top:22px">${card('Theorem · orders in a cyclic group', M(R`\text{in } ${Z}_n: \quad \operatorname{ord}(k) = \frac{n}{\gcd(n, k)}`) + `<p class="center soft small">in general, if ${m(R`\operatorname{ord}(a) = n`)}: &nbsp;${m(R`\operatorname{ord}(a^k) = n/\gcd(n, k)`)}</p>`, 'thm')}</div></div></div></div></div>
        <div data-s="2" data-gone><div>${M(R`k \text{ generates } ${Z}_n \iff \gcd(n, k) = 1`)}</div><div class="fig" style="margin-top:16px"></div></div></div>`,
    steps: [
      { anim: true, say: 'So let us study the clock. Which numbers generate all of Z mod twelve? Walk in steps of five: five, ten, three, eight, one, and so on. We visit all twelve numbers before we are back at zero. So five is a generator.' },
      { anim: true, say: 'Steps of nine are different. Nine, six, three, zero: only four numbers. The greatest common divisor of nine and twelve is three, and twelve over three is four. In general, the order of k is n, divided by the greatest common divisor of n and k.' },
      { anim: true, say: 'So k is a generator exactly when it has no common factor with n, except one. Here are all twelve walks. Only one, five, seven and eleven visit every number.' },
    ],
  },
  {
    id: 'smallest', chapter: 'Every subgroup is cyclic', draw: drawSmallest,
    html: head(4, 'Every subgroup is cyclic') + `<div class="stack tight" style="gap:18px;justify-content:flex-start;padding-top:20px"><p class="center note" data-at="0:0.3">A subgroup ${m('H')} of ${m(Z)}, ${m(R`H \neq \{0\}`)}<span data-at="0:0.64">, with smallest positive element ${m('m')}</span></p><div class="fig"></div>
        <div style="display:flex;justify-content:center;gap:50px"><div data-at="1:0.17">${M(R`k = qm + r, \quad 0 \le r < m`)}</div><div data-at="1:0.28">${M(R`r = k - qm \in H`)}</div><div data-at="1:0.48">${M(R`\Longrightarrow\; r = 0`)}</div></div>
        <div data-at="1:0.76">${card('Theorem', `<p>Every subgroup of a cyclic group ${m(R`\langle a\rangle`)} is cyclic: it is ${m(R`\{e\}`)}, or ${m(R`\langle a^m\rangle`)} with the smallest ${m(R`m \ge 1`)} for which ${m('a^m')} lies in it.</p>`, 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'What are the subgroups of a cyclic group? Take a subgroup H of the integers that contains more than zero. It has a smallest positive number m, and it contains all multiples of m.' },
      { anim: true, say: 'Could there be another number k in H? Divide it by m. The remainder is also in H, and it is smaller than m. So it must be zero. H is exactly the set of multiples of m. The same proof works in every cyclic group: every subgroup is cyclic.' },
    ],
  },
  {
    id: 'lattice', chapter: 'All subgroups of Z₁₂', draw: drawLattice,
    html: head(4, `<span>All subgroups of ${m(R`${Z}_{12}`)}</span>`) + `<div class="cols" style="gap:32px"><div class="col" style="width:700px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-at="0:0.05">${card('Theorem', `<p>A cyclic group of order ${m('n')} has exactly one subgroup of order ${m('d')} for each divisor ${m(R`d \ge 1`)} of ${m('n')}, and no others. <br>In ${m(R`${Z}_n`)} it is ${m(R`\langle n/d\rangle`)}.</p>`, 'thm')}</div>
        <p class="center" data-at="0:0.45">divisors of ${m('12')}: &nbsp;${m('1, 2, 3, 4, 6, 12')}</p>
        <div data-at="1:0.73">${card('Order in the picture', `<p>The subgroup of order ${m('d')} lies inside the one of order ${m("d'")} exactly when ${m(R`d \mid d'`)}.</p>`)}</div>
        <div data-at="2:0.62">${M(R`1 + 1 + 2 + 2 + 2 + 4 = 12`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'If a cyclic group has order n, then every divisor of n gives exactly one subgroup. Twelve has six divisors, so Z mod twelve has six subgroups. Their orders are one, two, three, four, six and twelve.' },
      { anim: true, say: 'A line leads up to a larger subgroup that contains the smaller one. The multiples of four lie inside the multiples of two, but not inside the multiples of three. One lies inside another exactly when its order divides the other order.' },
      { anim: true, say: 'Each of the twelve numbers generates exactly one of these subgroups. Five generates everything, and nine generates the same subgroup as three. Count them: one, one, two, two, two and four. Together, twelve.' },
    ],
  },
  {
    id: 'product', chapter: 'Two clocks at once', draw: drawProduct,
    html: head(4, 'Two clocks at once') + `<div class="stack tight" style="gap:20px;justify-content:flex-start;padding-top:12px"><div class="fig"></div>
        <div class="two"><div data-at="0:0.86">${card('Cyclic', `<p class="center">${m(R`${Z}_3 \times ${Z}_4 = \langle (1, 1)\rangle \cong ${Z}_{12}`)}</p>`, 'ok')}</div><div data-at="1:0.44">${card('Not cyclic', `<p class="center">In ${m(R`${Z}_2 \times ${Z}_4`)}, every order is at most ${m('4')}.</p>`, 'warn')}</div></div>
        <div data-at="1:0.63">${card('Theorem', `<p class="center">${m(R`${Z}_m \times ${Z}_n \text{ is cyclic} \iff \gcd(m, n) = 1`)}</p>`, 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'Now two clocks at once, one with three numbers and one with four. The pairs of numbers form a group, if we add on each clock. It is the product of Z mod three and Z mod four. Now both hands move one step at a time. They are together at zero again only after twelve steps. So the product is cyclic, a copy of Z mod twelve.' },
      { anim: true, say: 'With two and four it is different. After four steps, both are back at zero. We have seen four of the eight pairs, and no other element does better. The product of Z mod m and Z mod n is cyclic exactly when m and n have no common factor, except one.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>What is the order of ${m('18')} in ${m(R`${Z}_{30}`)}, and which numbers does it generate?</p>`)}
        <div data-at="1:0.05">${M(R`\gcd(30, 18) = 6`)}</div><div data-at="1:0.28">${M(R`\operatorname{ord}(18) = \tfrac{30}{6} = ${GR('5')}`)}</div><div data-at="1:0.51">${M(R`${gen(18)} = ${gen(6)} = ${GR(R`\{0, 6, 12, 18, 24\}`)}`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. What is the order of eighteen in Z mod thirty, and which numbers does it generate? Pause the video to try it.' },
      { anim: true, say: 'The greatest common divisor of thirty and eighteen is six. Thirty over six is five, so the order is five. And eighteen generates the same subgroup as six. Check the walk: eighteen, six, twenty-four, twelve, and zero.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`H \neq \varnothing \;\text{ and }\; ab^{-1} \in H \text{ for all } a, b \in H \quad\iff\quad H \le G`)}<p>${m(R`\operatorname{ord}(a) = |\langle a\rangle|`)}: the order of an element is the size of the subgroup that it generates.</p></div>
        <div data-s="1" class="card">${M(R`G = \langle a\rangle: \quad G \cong ${Z} \;\text{ or }\; G \cong ${Z}_n, \qquad\quad \operatorname{ord}(k) = \frac{n}{\gcd(n, k)} \;\text{ in } ${Z}_n`)}<p>One subgroup for each divisor of ${m('n')}, and every subgroup is cyclic.</p></div>
        <div data-s="2" class="card">${M(R`\{e, s_1\}, \quad \{e, s_2\}, \quad \{e, s_3\}`)}<p>Other groups are less tidy: the triangle group has three subgroups of order ${m('2')}.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. A subset is a subgroup if it is not empty, and ay times b inverse stays inside, for all its elements ay and b. The order of an element is the size of the subgroup that it generates.' },
      { say: 'A cyclic group is a copy of the integers or of Z mod n. In Z mod n, the order of k is n divided by the greatest common divisor of n and k, and there is one subgroup for every divisor of n.' },
      { say: 'For other groups, subgroups are harder to find. The next class gives us the best examples: permutations, and the symmetries of polygons. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/abstract-algebra/subgroups'] = { scenes: SCENES, ...{"duration":457.9,"steps":[{"scene":0,"step":0,"start":0.0,"end":12.7667},{"scene":1,"step":0,"start":12.7667,"end":29.2667},{"scene":1,"step":1,"start":29.2667,"end":41.9667},{"scene":2,"step":0,"start":41.9667,"end":57.8},{"scene":2,"step":1,"start":57.8,"end":70.0333},{"scene":2,"step":2,"start":70.0333,"end":83.9},{"scene":3,"step":0,"start":83.9,"end":98.1667},{"scene":3,"step":1,"start":98.1667,"end":111.2667},{"scene":3,"step":2,"start":111.2667,"end":127.5667},{"scene":4,"step":0,"start":127.5667,"end":142.2333},{"scene":5,"step":0,"start":142.2333,"end":156.5},{"scene":5,"step":1,"start":156.5,"end":169.6},{"scene":5,"step":2,"start":169.6,"end":182.5333},{"scene":6,"step":0,"start":182.5333,"end":198.6667},{"scene":6,"step":1,"start":198.6667,"end":211.3},{"scene":7,"step":0,"start":211.3,"end":228.9667},{"scene":7,"step":1,"start":228.9667,"end":244.4667},{"scene":8,"step":0,"start":244.4667,"end":260.7333},{"scene":8,"step":1,"start":260.7333,"end":277.5667},{"scene":8,"step":2,"start":277.5667,"end":288.8},{"scene":9,"step":0,"start":288.8,"end":299.9333},{"scene":9,"step":1,"start":299.9333,"end":317.8333},{"scene":10,"step":0,"start":317.8333,"end":331.8333},{"scene":10,"step":1,"start":331.8333,"end":345.3667},{"scene":10,"step":2,"start":345.3667,"end":360.1},{"scene":11,"step":0,"start":360.1,"end":381.6667},{"scene":11,"step":1,"start":381.6667,"end":397.9667},{"scene":12,"step":0,"start":397.9667,"end":406.6333},{"scene":12,"step":1,"start":406.6333,"end":422.3667},{"scene":13,"step":0,"start":422.3667,"end":434.3},{"scene":13,"step":1,"start":434.3,"end":445.8},{"scene":13,"step":2,"start":445.8,"end":457.9}],"cues":[[0.3,3.76,"Welcome to this class on subgroups and cyclic groups."],[3.76,6.54,"Large groups contain smaller groups."],[6.54,10.09,"The simplest of them come from a single element and its powers."],[10.09,12.77,"And about those we can find out everything."],[13.07,16.44,"Here is the table of the six symmetries of a triangle."],[16.44,20.4,"Look only at the rotations: e, r, and r squared."],[20.4,26.17,"Two rotations give a rotation, e is among them, and every rotation is undone by a rotation."],[26.17,29.27,"So we can take them out, and they form a group of their own."],[29.57,31.27,"This is a subgroup."],[31.27,36.7,"A subset H of a group G is a subgroup if it is itself a group, under the operation of G."],[36.7,41.97,"Two subgroups are always there: the trivial one, with only e in it, and G itself."],[42.27,44.64,"How do we test a subset H?"],[44.64,48.49,"Associativity is free, because it holds in all of G."],[48.49,51.68,"So two things remain, if H is not empty."],[51.68,55.95,"Products of elements of H must stay in H, and so must inverses."],[55.95,57.8,"That is the two-step test."],[58.1,60.17,"One step can do both."],[60.17,65.85,"H is not empty, and whenever a and b are in H, then a times b inverse is in H."],[65.85,70.03,"When we write the group with plus, this says: a minus b is in H."],[70.33,72.13,"Why is that enough?"],[72.13,75.19,"Take b equal to a, and we get e."],[75.19,78.62,"Take a equal to e, and we get the inverse of b."],[78.62,82.09,"And then a times the inverse of b inverse is a b."],[82.09,83.9,"So we have all three."],[84.2,87.69,"Try it on the multiples of three, inside the integers."],[87.69,89.57,"Zero is one of them."],[89.57,93.73,"And the difference of two multiples of three is again a multiple of three."],[93.73,95.65,"So this is a subgroup."],[95.65,98.17,"The same works for the multiples of any n."],[98.47,102.68,"The positive integers are closed under addition, but they are not a subgroup."],[102.68,106.04,"Zero is missing, and so are the negative numbers."],[106.04,111.27,"For a finite set this cannot happen: if it is not empty, and closed, then it is a subgroup."],[111.57,113.59,"Here is a common mistake."],[113.59,117.09,"The numbers from zero to eleven form a group on the clock."],[117.09,119.71,"But they are not a subgroup of the integers."],[119.71,124.44,"With ordinary addition, six plus seven is thirteen, and that is outside."],[124.44,127.57,"A subgroup must use the operation of the big group."],[127.87,131.56,"The common elements of two subgroups always form a subgroup."],[131.56,135.34,"The multiples of two and of three share the multiples of six."],[135.34,138.13,"But the union is usually not a subgroup."],[138.13,142.23,"Here it contains two and three, but not their sum, five."],[142.53,145.37,"Now take a single element, and repeat it."],[145.37,149.71,"On the clock with twelve numbers, start at zero, and keep adding eight."],[149.71,153.24,"We reach eight, then four, and then zero again."],[153.24,156.5,"After three steps we are back, so eight has order three."],[156.8,162.08,"In general, the order of an element a is the smallest positive n for which a to the n is e."],[162.08,165.24,"If there is no such n, the order is infinite."],[165.24,169.6,"In the integers, for example, every number except zero has infinite order."],[169.9,174.73,"If the order is n, the powers walk round a ring, and after n steps they repeat."],[174.73,178.33,"So a to the k is e exactly when n divides k."],[178.33,182.53,"All the powers together form a subgroup, and it has exactly n elements."],[182.83,186.7,"An example: the group U of fifteen, with multiplication."],[186.7,191.47,"The powers of two are two, four, eight, and then sixteen, which is one."],[191.47,193.54,"So two has order four."],[193.54,196.96,"Seven gives seven, four, thirteen, and one."],[196.96,198.67,"It has order four as well."],[198.97,201.73,"Eight and thirteen also have order four."],[201.73,206.18,"Four, eleven and fourteen have order two, and one has order one."],[206.18,208.32,"No element has order eight."],[208.32,211.3,"So no single element reaches the whole group."],[211.6,216.85,"If one element does reach everything, the group is called cyclic, and the element is a generator."],[216.85,220.04,"The integers are cyclic, with generator one."],[220.04,222.81,"Every Z mod n is cyclic too."],[222.81,225.09,"But U of fifteen is not."],[225.09,228.97,"Nor is the triangle group, because every cyclic group is abelian."],[229.27,232.64,"Up to isomorphism, there are no other examples."],[232.64,235.61,"Send the number k to the power a to the k."],[235.61,239.6,"If the powers never repeat, the group is a copy of the integers."],[239.6,244.47,"If a has order n, the line winds round a ring, and we have a copy of Z mod n."],[244.77,246.85,"So let us study the clock."],[246.85,249.89,"Which numbers generate all of Z mod twelve?"],[249.89,255.29,"Walk in steps of five: five, ten, three, eight, one, and so on."],[255.29,258.86,"We visit all twelve numbers before we are back at zero."],[258.86,260.73,"So five is a generator."],[261.03,263.15,"Steps of nine are different."],[263.15,267.12,"Nine, six, three, zero: only four numbers."],[267.12,272.36,"The greatest common divisor of nine and twelve is three, and twelve over three is four."],[272.36,277.57,"In general, the order of k is n, divided by the greatest common divisor of n and k."],[277.87,282.75,"So k is a generator exactly when it has no common factor with n, except one."],[282.75,284.99,"Here are all twelve walks."],[284.99,288.8,"Only one, five, seven and eleven visit every number."],[289.1,291.88,"What are the subgroups of a cyclic group?"],[291.88,295.72,"Take a subgroup H of the integers that contains more than zero."],[295.72,299.93,"It has a smallest positive number m, and it contains all multiples of m."],[300.23,302.71,"Could there be another number k in H?"],[302.71,304.62,"Divide it by m."],[304.62,308.36,"The remainder is also in H, and it is smaller than m."],[308.36,310.33,"So it must be zero."],[310.33,313.35,"H is exactly the set of multiples of m."],[313.35,317.83,"The same proof works in every cyclic group: every subgroup is cyclic."],[318.13,323.37,"If a cyclic group has order n, then every divisor of n gives exactly one subgroup."],[323.37,327.8,"Twelve has six divisors, so Z mod twelve has six subgroups."],[327.8,331.83,"Their orders are one, two, three, four, six and twelve."],[332.13,336.11,"A line leads up to a larger subgroup that contains the smaller one."],[336.11,341.55,"The multiples of four lie inside the multiples of two, but not inside the multiples of three."],[341.55,345.37,"One lies inside another exactly when its order divides the other order."],[345.67,349.49,"Each of the twelve numbers generates exactly one of these subgroups."],[349.49,353.98,"Five generates everything, and nine generates the same subgroup as three."],[353.98,358.33,"Count them: one, one, two, two, two and four."],[358.33,360.1,"Together, twelve."],[360.4,364.29,"Now two clocks at once, one with three numbers and one with four."],[364.29,367.92,"The pairs of numbers form a group, if we add on each clock."],[367.92,371.49,"It is the product of Z mod three and Z mod four."],[371.49,374.57,"Now both hands move one step at a time."],[374.57,378.2,"They are together at zero again only after twelve steps."],[378.2,381.67,"So the product is cyclic, a copy of Z mod twelve."],[381.97,384.4,"With two and four it is different."],[384.4,387.53,"After four steps, both are back at zero."],[387.53,391.55,"We have seen four of the eight pairs, and no other element does better."],[391.55,397.97,"The product of Z mod m and Z mod n is cyclic exactly when m and n have no common factor, except one."],[398.27,400.06,"Here is one for you."],[400.06,404.77,"What is the order of eighteen in Z mod thirty, and which numbers does it generate?"],[404.77,406.63,"Pause the video to try it."],[406.93,410.65,"The greatest common divisor of thirty and eighteen is six."],[410.65,414.37,"Thirty over six is five, so the order is five."],[414.37,417.7,"And eighteen generates the same subgroup as six."],[417.7,422.37,"Check the walk: eighteen, six, twenty-four, twelve, and zero."],[422.67,424.24,"Let us sum up."],[424.24,430.79,"A subset is a subgroup if it is not empty, and a times b inverse stays inside, for all its elements a and b."],[430.79,434.3,"The order of an element is the size of the subgroup that it generates."],[434.6,438.39,"A cyclic group is a copy of the integers or of Z mod n."],[438.39,445.8,"In Z mod n, the order of k is n divided by the greatest common divisor of n and k, and there is one subgroup for every divisor of n."],[446.1,449.28,"For other groups, subgroups are harder to find."],[449.28,454.84,"The next class gives us the best examples: permutations, and the symmetries of polygons."],[454.84,456.62,"Thank you for watching."]]} };
})();
