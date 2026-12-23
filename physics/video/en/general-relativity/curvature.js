/* Made by /videos/classes/build.py from kit.js and scenes/physics/general-relativity/curvature.js: change those, not this file. */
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
// v turned about the unit axis k by an angle: moves a point along a great circle, and carries a tangent vector with it
const spin = (v, k, a) => { const c = Math.cos(a), s = Math.sin(a), d = dotp(v, k) * (1 - c); return [v[0] * c + (k[1] * v[2] - k[2] * v[1]) * s + k[0] * d, v[1] * c + (k[2] * v[0] - k[0] * v[2]) * s + k[1] * d, v[2] * c + (k[0] * v[1] - k[1] * v[0]) * s + k[2] * d]; };
const vprod = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/* A unit sphere of r pixels, seen like `space`. G.at(theta, phi): the point (theta from the north pole). G.q(v): its pixels.
 * G.front(v): is it on the near side? G.path(points, col, wd): a curve, faint where it runs behind. G.great(a, b): the
 * points of the shorter great circle from a to b. G.vec(v, t, col): the tangent vector t at v. G.ball(): disc and grid. */
function globe(cx, cy, r, az, el) {
  const q = space(cx, cy, r, az, el), eye = [-Math.sin(az) * Math.cos(el), -Math.cos(az) * Math.cos(el), Math.sin(el)], G = { q, eye };
  G.front = v => dotp(v, eye) >= -1e-9;
  G.at = (th, ph) => [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];
  G.path = (pts, col, wd = 4, back = 0.28, extra = '') => {
    let o = '', run = [], side = null; const end = () => { if (run.length > 1) o += path(PX, run, col, wd, `${extra} opacity="${side ? 1 : back}"`); };
    pts.forEach(v => { const f = G.front(v), p = q(v); if (side !== null && f !== side) { run.push(p); end(); run = []; } run.push(p); side = f; }); end(); return o;
  };
  G.great = (a, b, n = 40) => { const c = vprod(a, b), l = len(c), k = scl(c, 1 / l), w = Math.atan2(l, dotp(a, b)); return Array.from({ length: n + 1 }, (_, i) => spin(a, k, w * i / n)); };
  G.vec = (v, t, col, wd = 5, op = 1) => arrow(PX, ...q(v), ...q(add(v, t)), col, wd, G.front(v) ? op : op * 0.35);
  G.ball = ({ fill = '#161c2c', line: ln = C.rule, step = 30, wd = 1.5, back = 0.35, edge = C.ink3 } = {}) => {
    let o = `<circle cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r)}" fill="${fill}" stroke="${edge}" stroke-width="2"/>`; const N = 48;
    for (let a = step; a < 180; a += step) o += G.path(Array.from({ length: N + 1 }, (_, i) => G.at(a * RAD, TAU * i / N)), ln, wd, back);
    for (let a = 0; a < 360; a += step) o += G.path(Array.from({ length: N / 2 + 1 }, (_, i) => G.at(Math.PI * i / (N / 2), a * RAD)), ln, wd, back);
    return o;
  };
  return G;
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

if (typeof module !== 'undefined') module.exports = { R, C, clamp, ease, lerp, seg, go, TAU, RAD, mul, mix, matmul, rot, I2, dotp, add, scl, len, unit, plane, PX, space, spin, vprod, globe, svg, line, DASH, grid, arrow, path, area, dot, curve, corner, text, mth, hat, tip, cells, parens, node, link, ring, figs, late, during, put, say, minus, fx, head, m, M, col, card, title, T, bf, pm };

/* Class video for physics/general-relativity/curvature: the scenes, their narration and their drawings.
 * Conventions of the lesson: signature (-,+,+,+), Riemann tensor as in Misner-Thorne-Wheeler, sphere of radius a (drawn with radius 1).
 * Blue is a path or a geodesic, violet the vector that is carried, orange the separation of two neighbours, green the turn, the area
 * and everything that belongs to the Ricci tensor (curvature K of a surface, change of volume), yellow the tide and the Weyl tensor
 * (change of shape), red a mistake. Vectors on the sphere are carried with spin(), which is parallel transport along a great
 * circle; tides are computed from the matrix diag(-2, 1, 1) GM/r^3. Ranges of go() are the places of the phrases in
 * work/physics/general-relativity/curvature/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const Gp = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
const left = u => 1 - go(u, 0, 0.07);
const WH = '#ffffff', PA = C.b, VE = C.acc, KA = C.g, XI = C.o, WE = C.y;
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
/** A formula inside the heading of a card, which is set in capitals otherwise. */
const mt = s => `<span style="text-transform:none">${m(s)}</span>`;
const cap = s => `<p class="center soft small">${s}</p>`;

/** Transport of the vector v along the closed polygon pts of great circles; s counts the sides. Gives [point, vector]. */
function tour(pts, v, s) {
  let p = pts[0];
  for (let i = 0; i < pts.length; i++) {
    const q = pts[(i + 1) % pts.length], c = vprod(p, q), l = len(c), k = scl(c, 1 / l), w = Math.atan2(l, dotp(p, q)), f = clamp(s - i);
    if (f <= 0) break; v = spin(v, k, w * f); p = f < 1 ? spin(p, k, w * f) : q;
  }
  return [p, v];
}
/** The part of that polygon that has been walked. */
const walked = (pts, s) => { const o = []; for (let i = 0; i < pts.length && s > i; i++) { const f = clamp(s - i), n = 30; for (let j = 0; j <= Math.ceil(n * f); j++) o.push(tour([pts[i], pts[(i + 1) % pts.length]], [0, 0, 1], Math.min(j / n, f))[0]); } return o; };
const NP = [0, 0, 1];
const tri = A => [NP, [1, 0, 0], [Math.cos(A), Math.sin(A), 0]];   // one corner at the pole, two on the equator, opening angle A
const triArea = (G, A, op = 0.2) => { const q = []; for (let i = 0; i <= 24; i++) q.push(G.q(G.at(Math.PI / 2 * i / 24, 0))); for (let i = 1; i <= 24; i++) q.push(G.q(G.at(Math.PI / 2, A * i / 24))); for (let i = 1; i <= 24; i++) q.push(G.q(G.at(Math.PI / 2 * (1 - i / 24), A))); return area(PX, q, KA, `opacity="${op}"`); };
/** The angle at the pole from the direction 0 to A. */
const poleArc = (G, A, r, c, wd = 4) => path(PX, Array.from({ length: 25 }, (_, i) => G.q([r * Math.cos(A * i / 24), r * Math.sin(A * i / 24), 1])), c, wd);

function drawTitle(root, step, u) {
  // arrows carried along a circle of latitude of a slowly turning sphere
  const g = globe(640, 420, 420, 0.5 + 0.9 * u, 24 * RAD), th = 62 * RAD, c = Math.cos(th); let o = g.ball({ fill: 'none', line: '#2b3150', step: 15, wd: 1.5 });
  for (const t of [th, 104 * RAD]) {
    o += g.path(Array.from({ length: 97 }, (_, i) => g.at(t, TAU * i / 96)), PA, 4, 0.3);
    for (let i = 0; i < 32; i++) { const f = TAU * i / 32, w = f * Math.cos(t), v = g.at(t, f), et = [Math.cos(t) * Math.cos(f), Math.cos(t) * Math.sin(f), -Math.sin(t)], ef = [-Math.sin(f), Math.cos(f), 0]; o += g.vec(v, add(scl(et, 0.17 * Math.cos(w)), ef, -0.17 * Math.sin(w)), VE, 4); }
  }
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawLoop(root, step, u) {
  // left: a flat triangle; right: the triangle with three right angles. The same arrow is carried round both
  const Q = [[126, 335], [462, 335], [330, 112]], per = [0, 1, 2].map(i => len(add(Q[(i + 1) % 3], Q[i], -1))), V = [6, -84], s = step > 0 ? 3 : 3 * seg(u, 0.24, 0.6), at = s => { const i = Math.min(2, Math.floor(s)); return add(Q[i], add(Q[(i + 1) % 3], Q[i], -1), s - i); };
  let o = path(PX, [...Q, Q[0]], C.ink3, 2.5) + (s > 0 ? path(PX, [...[0, 1, 2].filter(i => s >= i).map(i => Q[i]), at(s)], PA, 5) : '');
  for (let k = 0; k < 12; k++) if (s > k / 4) { const q = at(k / 4); o += arrow(PX, ...q, ...add(q, V), VE, 3.5, 0.38); }
  o += Gp(step > 0 ? 1 : go(u, 0.03, 0.1), arrow(PX, ...at(s), ...add(at(s), V), VE, 6.5) + dot(PX, ...at(s), WH, 8));
  o += Gp(step > 0 ? 1 : go(u, 0.6, 0.66), text(282, 392, 'the same direction as at the start', C.ink2, 21));
  const A = 90 * RAD, g = globe(282, 222, 178, -135 * RAD, 27 * RAD), T = tri(A), v0 = [0.44, 0, 0], z = step < 1 ? 0 : 3 * seg(u, 0.32, 0.56), on = step < 1 ? 0 : go(u, 0.05, 0.12), [p, v] = tour(T, v0, z); let r = g.ball();
  if (step > 0) {
    r += Gp(on, triArea(g, A, 0.1) + g.path(walked(T, 3), C.ink3, 2.5)) + (z > 0 ? g.path(walked(T, z), PA, 5) : '');
    for (let k = 1; k < 12; k++) if (z >= k / 4) { const [a, b] = tour(T, v0, k / 4); r += g.vec(a, scl(b, 0.8), VE, 3.5, 0.45); }
    const e = go(u, 0.86, 0.92); if (z > 0) r += g.vec(NP, v0, WH, 3.5, 0.6);
    r += Gp(e, poleArc(g, A, 0.2, KA, 5) + mth(g.q([0.3, 0.3, 1])[0], g.q([0.3, 0.3, 1])[1] + 14, '90°', KA, 25)) + Gp(go(u, 0.12, 0.18), g.vec(p, v, VE, 6.5) + dot(PX, ...g.q(p), WH, 8));
  }
  figs(root, svg(564, 410, o), Gp(1, svg(564, 410, r))); root.querySelectorAll('.fig')[1].style.opacity = step > 0 ? 1 : 0.35; late(root, step, u);
}

const CELLS = 4;
/** The cell (i, j) of the triangle as a loop with an arrowhead on each side; inset k = 1 fills the cell. */
function cellLoop(g, i, j, k, c, wd, op, skip = () => false) {
  const D = Math.PI / 2 / CELLS, th = f => (i + 0.5 + (f - 0.5) * k) * D, ph = f => (j + 0.5 + (f - 0.5) * k) * D; let o = '';
  [[[0, 0], [1, 0]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[0, 1], [0, 0]]].forEach(([a, b], e) => {
    if ((i === 0 && k > 0.99 && e === 3) || skip(e)) return;
    const pt = f => g.q(g.at(th(lerp(a[0], b[0], f)), ph(lerp(a[1], b[1], f)))), q = [0, 0.25, 0.5, 0.75, 1].map(pt), m = pt(0.62), t = pt(0.5), d = Math.hypot(m[0] - t[0], m[1] - t[1]); o += path(PX, q, c, wd);
    if (d > 1.2) { const x = [(m[0] - t[0]) / d, (m[1] - t[1]) / d], h = Math.min(9, 1.4 * d + 3), n = [-x[1] * h * 0.5, x[0] * h * 0.5]; o += area(PX, [add(m, x, h * 0.5), add(add(m, x, -h * 0.5), n), add(add(m, x, -h * 0.5), n, -1)], c); }
  });
  return Gp(op, o);
}
function drawArea(root, step, u) {
  const A = (step > 0 ? 90 : keys(u, [[0.03, 90], [0.13, 40], [0.32, 112], [0.6, 65], [0.84, 90]])) * RAD, g = globe(280, 262, 218, -135 * RAD + (A - Math.PI / 2) / 2 * 0, 27 * RAD), v1 = [0.42 * Math.cos(A), 0.42 * Math.sin(A), 0], T = tri(A), f = step < 1 ? 1 : left(u); let o = g.ball();
  const f1 = step < 1 ? 1 : 1 - go(u, 0.51, 0.57);
  o += Gp(f1, triArea(g, A, 0.2) + g.path(walked(T, 3), PA, 5));
  o += Gp(f, g.vec(NP, [0.42, 0, 0], WH, 4, 0.75) + g.vec(NP, v1, VE, 6.5) + poleArc(g, A, 0.2, KA, 5));
  if (step > 0) {
    const a = go(u, 0.05, 0.13), k = lerp(0.72, 1, go(u, 0.17, 0.27)), inn = 1 - go(u, 0.29, 0.38), z = go(u, 0.51, 0.6);
    for (let i = 0; i < CELLS; i++) for (let j = 0; j < CELLS; j++) {
      const inner = e => !((e === 1 && i === CELLS - 1) || (e === 0 && j === 0) || (e === 2 && j === CELLS - 1));
      o += cellLoop(g, i, j, k, KA, 2.6, a * inn * (1 - z), e => !inner(e) && k > 0.99) + (k > 0.99 ? cellLoop(g, i, j, 1, KA, lerp(2.6, 6, go(u, 0.38, 0.46)), 1 - z, inner) : cellLoop(g, i, j, k, KA, 2.6, 0));
    }
    if (z > 0) { const D = Math.PI / 2 / CELLS, q = []; const i = 2, j = 1.5; for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 1]]) for (let n = 0; n < 6; n++) { const c = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], m = [[0, 0], [1, 0], [1, 1], [0, 1]].findIndex(w => w[0] === x && w[1] === y), b = c[m + 1]; q.push(g.q(g.at((i + lerp(x, b[0], n / 6)) * D, (j + lerp(y, b[1], n / 6)) * D))); } o += Gp(z, area(PX, q, KA, 'opacity="0.4"') + cellLoop(g, i, j, 1, KA, 5, 1)); }
  }
  put(root, '.fig', svg(560, 500, o)); say(root, '.r-a', Math.round(A / RAD) + '°'); say(root, '.r-t', Math.round(A / RAD) + '° = ' + A.toFixed(2)); say(root, '.r-s', A.toFixed(2)); late(root, step, u);
}

/** A close view of the sphere: the loop with the sides a (east) and b (north), 0.42 rad long. */
const EPS = 0.42, P0 = [Math.cos(38 * RAD) * Math.cos(-0.16), Math.cos(38 * RAD) * Math.sin(-0.16), Math.sin(38 * RAD)];
const E1 = [-Math.sin(-0.16), Math.cos(-0.16), 0], E2 = vprod(P0, E1);
const exp = (p, t) => { const l = len(t); return add(scl(p, Math.cos(l)), t, Math.sin(l) / l); };
const P1 = exp(P0, scl(E1, EPS)), P3 = exp(P0, scl(E2, EPS)), P2 = (() => { const k = vprod(P0, E1); return exp(P1, scl(spin(E2, k, EPS), EPS)); })();
const LOOP4 = [P0, P1, P2, P3], V4 = add(scl(E1, 0.3 * Math.cos(118 * RAD)), E2, 0.3 * Math.sin(118 * RAD)), W4 = tour(LOOP4, V4, 4)[1];
function drawRiemann(root, step, u) {
  if (step > 0 && u > 0.08) return drawGamma(root, step, u);
  const g = globe(285, 640, 690, Math.PI + Math.PI / 2, 10 * RAD), w = step > 0 ? 1 : u; let o = '';
  for (let i = -5; i <= 6; i++) o += path(PX, Array.from({ length: 13 }, (_, k) => g.q(g.at((20 + 5 * k) * RAD, i * 8 * RAD))), C.rule, 1.5) + path(PX, Array.from({ length: 21 }, (_, k) => g.q(g.at((i * 7 + 50) * RAD, (k - 10) * 4.5 * RAD))), C.rule, 1.5);
  const at = (a, b) => go(w, a, b), s = 4 * seg(w, 0.31, 0.47), [p, v] = tour(LOOP4, V4, s), side = (a, b, f) => f <= 0 ? '' : arrow(PX, ...g.q(a), ...g.q(tour([a, b], NP, f)[0]), PA, 6);
  o += Gp(at(0.12, 0.18), area(PX, LOOP4.map(g.q), KA, 'opacity="0.16"') + path(PX, [...LOOP4, P0].map(g.q), C.ink3, 2)) + side(P0, P1, at(0.13, 0.2)) + side(P0, P3, at(0.19, 0.26));
  const lab = (q, dx, dy, t, c, sz = 30) => mth(g.q(q)[0] + dx, g.q(q)[1] + dy, t, c, sz);
  o += Gp(at(0.17, 0.21), lab(exp(P0, scl(E1, EPS / 2)), 4, 36, '/a/', PA)) + Gp(at(0.23, 0.27), lab(exp(P1, scl(add(P2, P1, -1), 0.5)), -266, 0, '', PA) + lab(exp(P0, scl(E2, EPS / 2)), 26, 8, '/b/', PA));
  const e0 = add(P0, V4), e1 = add(P0, W4);
  o += Gp(at(0.28, 0.32), g.vec(P0, V4, s > 0 ? WH : VE, s > 0 ? 4 : 6, s > 0 ? 0.8 : 1) + (s > 0 ? g.vec(p, v, VE, 6) : '') + Gp(1, lab(e0, 6, -14, '/V/', s > 0 ? WH : VE)) + dot(PX, ...g.q(p), WH, 8));
  o += Gp(at(0.52, 0.58), arrow(PX, ...g.q(e0), ...g.q(e1), KA, 5) + lab(e1, -34, -2, 'Δ/V/', KA));
  put(root, '.fig', svg(560, 480, Gp(step > 0 ? left(u) : 1, o))); late(root, step, u);
}
function drawGamma(root, step, u) {
  // one Christoffel symbol along a line through the event P: other coordinates move the curve down to zero at P, but not its slope
  const p = plane(560, 480, [0.52, 1.62], [-0.95, 2.75]), sh = go(u, 0.38, 0.52), f = x => 1 / (x * x) - sh, a = go(u, 0.08, 0.14), t = go(u, 0.62, 0.7); let o = line(p, 0.52, 0, 1.62, 0, '#4a5268', 2) + line(p, 1, -0.85, 1, 2.6, C.ink3, 2, DASH);
  o += curve(p, f, 0.63, 1.58, VE, 5) + Gp(t, line(p, 0.8, f(1) + 0.4, 1.24, f(1) - 0.48, KA, 6)) + dot(p, 1, f(1), WH, 10) + dot(p, 1, 0, C.ink3, 6);
  o += mth(p.X(0.7), p.Y(f(0.7)) - 10, 'Γ', VE, 32, 'start') + mth(p.X(1) + 12, p.Y(-0.8), '/P/', C.ink, 27, 'start') + text(544, p.Y(0) + 30, 'position', C.ink2, 20, 'end') + Gp(t, text(p.X(0.96), p.Y(-0.42), 'a slope remains', KA, 22, 'end')) + Gp(go(u, 0.46, 0.53), mth(p.X(1) + 16, p.Y(f(1)) - 16, 'Γ = 0', C.ink, 25, 'start')) + text(544, 30, 'schematic: one of the symbols', C.ink3, 18, 'end');
  put(root, '.fig', svg(560, 480, Gp(a, o))); late(root, step, u);
}

function drawHand(root, step, u) {
  // a cell of the grid of theta and phi; near the pole the same step in phi is shorter
  const th = (step < 1 ? 62 : keys(u, [[0.2, 62], [0.34, 24], [0.42, 24], [0.6, 62]])) * RAD, D = 15 * RAD, f0 = 38 * RAD, g = globe(260, 262, 215, -135 * RAD, 27 * RAD); let o = g.ball({ step: 15 });
  const c = (a, b, n = 8) => Array.from({ length: n + 1 }, (_, i) => g.q(g.at(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)))), K = [[th, f0], [th + D, f0], [th + D, f0 + D], [th, f0 + D]];
  o += g.path(Array.from({ length: 33 }, (_, i) => g.at(th * i / 32, f0)), C.ink2, 3) + area(PX, [...c(K[0], K[1]), ...c(K[1], K[2]), ...c(K[2], K[3]), ...c(K[3], K[0])], KA, 'opacity="0.45"') + path(PX, c(K[0], K[1]), PA, 5.5) + path(PX, c(K[1], K[2]), PA, 5.5) + dot(PX, ...g.q(NP), WH, 7) + dot(PX, ...g.q(g.at(th, f0)), WH, 7);
  const q = g.q(g.at(th * 0.55, f0)), w = g.q(g.at(th + D, f0 + D / 2)), m2 = step < 1 ? 0 : go(u, 0.08, 0.16);
  o += mth(q[0] - 18, q[1] + 4, '/θ/', C.ink, 27, 'end') + Gp(step < 1 ? 1 : left(u), mth(w[0], w[1] + 32, 'Δ/ϕ/', PA, 24)) + Gp(m2, mth(w[0] + 6, w[1] + 34, '/a/ sin/θ/ Δ/ϕ/', PA, 24)) + (() => { const z = g.q(g.at(th + D / 2, f0)); return Gp(step < 1 ? 1 : left(u), mth(z[0] - 14, z[1] + 8, 'Δ/θ/', PA, 24, 'end')) + Gp(m2, mth(z[0] - 14, z[1] + 8, '/a/ Δ/θ/', PA, 24, 'end')); })();
  put(root, '.fig', svg(520, 500, o)); late(root, step, u);
}

/** The sheet (s, z) rolled up with the curvature k: k = 1 is a closed cylinder, k = 0 the plane. */
const roll = (k, s, z) => k < 1e-3 ? [s, 0, z] : [Math.sin(k * s) / k, (1 - Math.cos(k * s)) / k, z];
function drawFlat(root, step, u) {
  let o = '';
  if (step < 1 || u < 0.1) {
    const w = step < 1 ? u : 1, k = keys(w, [[0.46, 1], [0.62, 0], [0.82, 0], [0.96, 0.62]]), q = space(280, 250, lerp(118, 80, 1 - k), 0.0, lerp(8, 22, k) * RAD), P = (s, z) => q(roll(k, s, z)), H = 1.35, N = 24;
    const strips = Array.from({ length: N }, (_, i) => { const a = lerp(-Math.PI, Math.PI, i / N), b = lerp(-Math.PI, Math.PI, (i + 1) / N), y = roll(k, (a + b) / 2, 0)[1]; return [y, i, area(PX, [P(a, -H), P(b, -H), P(b, H), P(a, H)], '#1d2440', `stroke="#1d2440" stroke-width="1" opacity="${k > 0.02 && Math.cos(k * (a + b) / 2) < 0 ? 0.55 : 1}"`) + (i % 2 ? '' : line(PX, ...P(a, -H), ...P(a, H), '#343d5e', 1.5)) + [-H, -0.45, 0.45, H].map(z => path(PX, [P(a, z), P(b, z)], '#343d5e', 1.5)).join('')]; }).sort((a, b) => b[0] - a[0]);
    const slit = line(PX, ...P(Math.PI, -H), ...P(Math.PI, H), '#5a6590', 2) + line(PX, ...P(-Math.PI, -H), ...P(-Math.PI, H), '#5a6590', 2); o += (k > 0.5 ? slit : '') + strips.map(s => s[2]).join('') + (k > 0.5 ? '' : slit);
    const Q = [[-1.05, -0.7], [1.05, -0.7], [0.2, 0.85]], s = 3 * seg(w, 0.62, 0.79), at = t => { const i = Math.min(2, Math.floor(t)); return add(Q[i], add(Q[(i + 1) % 3], Q[i], -1), t - i); }, side = (a, b) => Array.from({ length: 13 }, (_, i) => P(...add(a, add(b, a, -1), i / 12)));
    const vec = (t, wd, op) => { const c = at(t), e = 0.1, d = [0.36, 0.42], a = P(...c), b = P(c[0] + e * d[0], c[1] + e * d[1]); return arrow(PX, ...a, a[0] + (b[0] - a[0]) / e, a[1] + (b[1] - a[1]) / e, VE, wd, op); };
    o += path(PX, [...side(Q[0], Q[1]), ...side(Q[1], Q[2]), ...side(Q[2], Q[0])], PA, 4.5); for (let j = 0; j < 12; j++) if (s > j / 4) o += vec(j / 4, 3.2, 0.4); o += Gp(go(w, 0.58, 0.63), vec(s, 6, 1) + dot(PX, ...P(...at(s)), WH, 7));
    o = Gp((step < 1 ? go(u, 0.16, 0.26) : 1 - go(u, 0, 0.09)), o);
  }
  if (step > 0 && u > 0.08) {
    // polar coordinates: the basis at a point that goes round, and one constant vector
    const p = plane(560, 500, [-2.8, 2.8], [-2.5, 2.5]), a = lerp(20, 380, go(u, 0.27, 0.7)) * RAD, r = 1.65, c = [r * Math.cos(a), r * Math.sin(a)], er = [Math.cos(a), Math.sin(a)], ef = [-Math.sin(a), Math.cos(a)]; let g = '';
    for (let k = 1; k <= 6; k++) g += path(p, ring(64, 0.55 * k).concat([[0, 0.55 * k]]), C.rule, 1.6); for (let k = 0; k < 12; k++) g += line(p, 0, 0, 4 * Math.cos(k * 30 * RAD), 4 * Math.sin(k * 30 * RAD), C.rule, 1.6);
    g += path(p, ring(64, r).concat([[0, r]]), PA, 3, 'opacity="0.6"') + arrow(p, ...c, ...add(c, er, 0.72), WH, 4.5) + arrow(p, ...c, ...add(c, ef, 0.72), WH, 4.5) + arrow(p, ...c, ...add(c, [0.44, 0.62]), VE, 6.5) + dot(p, ...c, PA, 8);
    g += mth(p.X(c[0] + 0.92 * er[0]), p.Y(c[1] + 0.92 * er[1]) + 8, '/r/', C.ink, 23) + mth(p.X(c[0] + 0.92 * ef[0]), p.Y(c[1] + 0.92 * ef[1]) + 8, '/ϕ/', C.ink, 23);
    o += Gp(go(u, 0.08, 0.17), g);
  }
  put(root, '.fig', svg(560, 500, o)); late(root, step, u);
}

const SHIP = 17 * RAD;
function drawShips(root, step, u) {
  const g = globe(260, 262, 215, -135 * RAD, 24 * RAD), f0 = 45 * RAD, L = (step > 0 ? 90 : keys(u, [[0.24, 0], [0.7, 34], [0.9, 90]])) * RAD, on = step > 0 ? 1 : go(u, 0.15, 0.22), at = (l, s) => g.at(Math.PI / 2 - l, f0 + s * SHIP); let o = g.ball();
  for (const s of [-1, 1]) o += L > 0 ? g.path(Array.from({ length: 33 }, (_, i) => at(L * i / 32, s)), PA, 5) : '';
  const bar = (l, op, wd) => l > 89 * RAD ? '' : Gp(op, path(PX, Array.from({ length: 13 }, (_, i) => g.q(at(l, -1 + i / 6))), XI, wd));
  for (const l of [0, 20, 40, 60, 75]) if (L > l * RAD + 0.02) o += bar(l * RAD, 0.5, 2.5); o += Gp(on, bar(L, 1, 5));
  const c = step > 0 ? 0 : go(u, 0.57, 0.62) * (1 - go(u, 0.72, 0.78)); for (const s of [-1, 1]) { const q = l => (a, b) => g.q(at(a, s + b)); const z = q(0); o += Gp(c, path(PX, [z(0.1, 0), z(0.1, -s * 0.33), z(0, -s * 0.33)], C.ink, 3)); }
  o += Gp(on, [-1, 1].map(s => dot(PX, ...g.q(at(L, s)), WH, 9)).join('')); say(root, '.r-l', Math.round(L / RAD) + '°'); say(root, '.r-x', Math.cos(L).toFixed(2));
  // the separation of neighbours against the distance s, in units of 1/sqrt|K|
  const p = plane(560, 340, [-0.22, 1.95], [-0.32, 2.7]), q = (a, b) => step < 1 ? 0 : seg(u, a, b), gr = (f, k, col, s, lx, ly) => k <= 0 ? '' : curve(p, f, 0, 1.57 * k, col, 5, 40) + Gp(go(k, 0.6, 1), mth(p.X(lx), p.Y(ly), s, col, 23, 'start'));
  const h = line(p, 0, 0, 1.9, 0, '#4a5268', 2) + line(p, 0, 0, 0, 2.6, '#4a5268', 2) + mth(552, p.Y(0) + 28, '/s/', C.ink2, 24, 'end') + mth(p.X(0) - 14, 26, '/ξ/', XI, 26, 'end') + gr(x => Math.cos(x), q(0.5, 0.66), KA, '/K/ > 0', 1.25, 0.5) + gr(() => 1, q(0.7, 0.84), C.ink, '/K/ = 0', 1.6, 0.93) + gr(x => Math.cosh(x), q(0.87, 0.97), C.r, '/K/ < 0', 1.02, 2.0) + dot(p, 0, 1, XI, 8);
  figs(root, svg(520, 500, o), svg(560, 340, h)); late(root, step, u);
}

/** Two neighbours: xi(t) = xi0 f(t); time runs upwards. */
function drawWorld(root, step, u) {
  const p = plane(300, 480, [-1.5, 1.5], [-0.72, 4.45]), T = step < 1 ? 4 * seg(u, 0.41, 0.95) : 4 * (u < 0.13 ? 1 - go(u, 0, 0.12) : seg(u, 0.16, 0.7)), fl = () => 0.42, cu = t => 0.42 * Math.cosh(0.33 * t);
  const pan = (f, name, acc) => {
    let o = grid(p, 0.5, '#1d2334', false) + arrow(p, -1.3, 0, -1.3, 4.2, C.ink3, 2.5) + mth(p.X(-1.3) + 14, p.Y(3.35), '/t/', C.ink2, 26, 'start');
    for (const s of [-1, 1]) o += path(p, Array.from({ length: 25 }, (_, i) => [s * f(4 * i / 24), 4 * i / 24]), PA, 2, 'opacity="0.35"') + (T > 0 ? path(p, Array.from({ length: 25 }, (_, i) => [s * f(T * i / 24), T * i / 24]), PA, 5) : '');
    const x = f(T); o += line(p, -x, T, x, T, XI, 4.5) + mth(150, p.Y(T) - 12, '/ξ/', XI, 28);
    if (acc && step > 0) { const a = 0.44 * x * go(u, 0.16, 0.24); for (const s of [-1, 1]) o += arrow(p, s * x, T, s * (x + a), T, WE, 5); }
    return o + dot(p, -x, T, WH, 9) + dot(p, x, T, WH, 9) + name.map((s, i) => text(150, 440 + 25 * i, s, C.ink2, 20)).join('');
  };
  figs(root, svg(300, 480, pan(fl, ['flat spacetime'], false)), svg(300, 480, pan(cu, ['near the Earth,', 'one above the other'], true))); late(root, step, u);
}

const TIDE = [[0, 1], [0, -1], [1, 0], [-1, 0], [0.707, 0.707], [-0.707, 0.707], [0.707, -0.707], [-0.707, -0.707]];
function earth(cx, cy, r) { return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1b3358" stroke="${C.b}" stroke-width="3"/>`; }
function drawTide(root, step, u) {
  // eight particles on a ring round a falling observer, at the distance r0 = 440 px from the centre of the Earth; the pull is GM/r^2
  const c = [280, 190], r0 = 440, R = 62, E = [280, c[1] + r0], gE = q => { const d = add(E, q, -1), l = len(d); return scl(d, r0 * r0 / l / l / l); }, gl = 74, sub = step > 0 ? 1 : go(u, 0.74, 0.9); let o = earth(E[0], E[1], 235) + text(280, 455, 'Earth', C.ink2, 22);
  const t = step < 1 ? 0 : 0.62 * keys(u, [[0.03, 0], [0.2, 1]]), X = Math.cos(t), Y = Math.cosh(Math.SQRT2 * t), ring0 = path(PX, Array.from({ length: 61 }, (_, i) => [c[0] + R * X * Math.cos(i * TAU / 60), c[1] - R * Y * Math.sin(i * TAU / 60)]), C.ink3, 2.5);
  if (step > 0) o += path(PX, Array.from({ length: 61 }, (_, i) => [c[0] + R * Math.cos(i * TAU / 60), c[1] - R * Math.sin(i * TAU / 60)]), C.ink3, 2, DASH);
  o += ring0; const ga = go(u, 0.2, 0.27), gs = go(u, 0.41, 0.47), gc = go(u, 0.68, 0.73);
  TIDE.forEach(([x, y], i) => {
    const q = [c[0] + R * X * x, c[1] - R * Y * y], g = gE(q), rel = add(g, [0, 1], -1), lin = [-x * X * 0.44, -2 * y * Y * 0.44], v = scl(sub > 0 ? [lerp(g[0], lin[0], sub), lerp(g[1], lin[1], sub)] : g, gl), a = step > 0 ? 1 : i < 2 ? ga : gs;
    o += Gp(a, arrow(PX, ...q, q[0] + v[0], q[1] + v[1], sub > 0.5 ? WE : PA, 5)) + dot(PX, ...q, WH, 8);
  });
  o += Gp(step > 0 ? 0 : gc * (1 - sub), arrow(PX, ...c, c[0], c[1] + gl, C.r, 5)) + dot(PX, ...c, VE, 9);
  put(root, '.fig', svg(560, 480, o + Gp(sub > 0 ? go(sub, 0.7, 1) : 0, text(546, 32, 'arrows enlarged', C.ink3, 18, 'end')))); late(root, step, u);
}

const TT = 2 * 3.986004e14 / 6.791e6 ** 3;   // 2GM/r^3 at 420 km
function drawStation(root, step, u) {
  const t = step > 0 ? 60 : 60 * seg(u, 0.64, 0.97), in_ = (a, b) => step > 0 ? 1 : go(u, a, b), d = 0.5 * TT * t * t * 1000, px = 9 * d; let o = '';   // d in mm, 9 px for 1 mm (1 m is 280 px, so the drift is drawn 32 times too large)
  o += Gp(in_(0.12, 0.2), arrow(PX, 60, 396, 60, 440, C.ink3, 2.5) + text(28, 464, 'to the Earth', C.ink3, 18, 'start') + line(PX, 118, 90, 118, 370, XI, 4) + line(PX, 104, 90, 132, 90, XI, 3) + line(PX, 104, 370, 132, 370, XI, 3) + mth(104, 238, '1 m', XI, 25, 'end'));
  for (const [y, s] of [[90, -1], [370, 1]]) o += (px > 1 ? `<circle cx="176" cy="${y}" r="17" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-dasharray="5 5"/>` : '') + Gp(in_(0.02, 0.08), dot(PX, 176, y + s * px / 2, WH, 17, '')) + Gp(in_(0.57, 0.62), arrow(PX, 176, y + s * (22 + px / 2), 176, y + s * (58 + px / 2), WE, 5));
  const p = plane(330, 400, [-14, 66], [-0.9, 5.4]); let g = line(p, 0, 0, 64, 0, '#4a5268', 2) + line(p, 0, 0, 0, 5.3, '#4a5268', 2);
  for (let k = 1; k <= 5; k++) g += line(p, 0, k, 64, k, C.grid, 1.4) + mth(p.X(0) - 10, p.Y(k) + 7, k, C.ink2, 20, 'end'); for (const k of [20, 40, 60]) g += line(p, k, 0, k, 5.3, C.grid, 1.4) + mth(p.X(k), p.Y(0) + 26, k, C.ink2, 20);
  g += text(p.X(32), p.Y(0) + 50, 'seconds', C.ink2, 19) + text(p.X(0) + 10, 22, 'millimetres', C.ink2, 19, 'start') + curve(p, x => 0.5 * TT * x * x * 1000, 0, Math.max(t, 0.01), WE, 5, 40) + dot(p, t, d, WH, 8) + (t > 59 ? mth(p.X(60) - 12, p.Y(4.58) - 14, '4.6', WE, 27, 'end') : '');
  put(root, '.f1', svg(570, 480, o + `<g transform="translate(232 36)" opacity="${n2(in_(0.4, 0.5))}">${g}</g>`));
  if (step > 0) { const a = go(u, 0.48, 0.6), b = go(u, 0.63, 0.75), k = 210; put(root, '.f2', svg(480, 146, Gp(a, line(PX, 24, 50, 24 + 1.879 * k * a, 50, KA, 8) + mth(24, 32, '1.9 × 10^{11} m', KA, 24, 'start')) + Gp(b, line(PX, 24, 118, 24 + 1.496 * k * b, 118, C.ink2, 8) + dot(PX, 24, 118, C.b, 9) + dot(PX, 24 + 1.496 * k * b, 118, WH, 16) + text(24, 98, 'Earth to Sun', C.ink2, 20, 'start')))); }
  late(root, step, u);
}

/** The twenty independent components in the 16 x 16 table of (rho sigma) and (mu nu): pairs in order, upper half, without R_0123. */
const PAIRS = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], INDEP = new Set(PAIRS.flatMap((a, i) => PAIRS.slice(i).map(b => [a, b])).filter(([a, b]) => !(a[0] === 0 && a[1] === 1 && b[0] === 2)).map(([a, b]) => (4 * a[0] + a[1]) * 16 + 4 * b[0] + b[1]));
function drawParts(root, step, u) {
  const n = step > 0 ? 1 : go(u, 0.06, 0.5), k = step > 0 ? 1 : go(u, 0.72, 0.84), s = 25; let o = '';
  for (let i = 0; i < 256; i++) { const on = INDEP.has(i), a = clamp(n * 1.6 * 256 / 256 - 0.6 * i / 256); if (a <= 0) continue; o += `<rect x="${n2(16 + (i % 16) * s)}" y="${n2(16 + Math.floor(i / 16) * s)}" width="${s - 4}" height="${s - 4}" rx="4" fill="${on && k > 0 ? VE : '#39415e'}" opacity="${n2(a * (on ? 1 : 1 - 0.55 * k))}"/>`; }
  // 4 + 3 + 2 + 1 = 10 cells on each side of the staircase through a block of 4 x 5
  const w = 62, sp = step < 1 ? 0 : go(u, 0.04, 0.18), c1 = step < 1 ? 0 : go(u, 0.44, 0.52), c2 = step < 1 ? 0 : go(u, 0.62, 0.68), X = 150, Y = 74; let q = '';
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { const L = j < 4 - i, x = X + j * w + (L ? -1 : 1) * 66 * sp, y = Y + i * w; q += Gp(k, `<rect x="${n2(x)}" y="${y}" width="${w - 7}" height="${w - 7}" rx="9" fill="${VE}"/>` + Gp(L ? c1 : c2, `<rect x="${n2(x)}" y="${y}" width="${w - 7}" height="${w - 7}" rx="9" fill="${L ? KA : WE}"/>`)); }
  q += Gp(k * (1 - sp), text(302, 50, '20', C.ink, 34, 'middle', 'font-weight="700"')) + Gp(sp, text(X + 58, 50, '10', C.ink, 34, 'middle', 'font-weight="700"') + text(X + 5 * w - 58, Y + 4 * w + 36, '10', C.ink, 34, 'middle', 'font-weight="700"')) + Gp(c1, text(X - 66 + 4, Y + 4 * w + 34, 'Ricci', KA, 27, 'start', 'font-weight="700"')) + Gp(c2, text(X + 5 * w + 60, 50, 'Weyl', WE, 27, 'end', 'font-weight="700"'));
  figs(root, svg(428, 428, o), svg(604, 380, q)); root.querySelectorAll('.fig')[1].style.opacity = k; late(root, step, u);
}

const FIB = Array.from({ length: 110 }, (_, i) => { const z = 1 - 2 * (i + 0.5) / 110, r = Math.sqrt(1 - z * z), a = i * 2.399963; return [r * Math.cos(a), r * Math.sin(a), z]; });
/** A ball of free particles whose axes are stretched by m = [x, y, z]; the first ball is dashed. */
function cloud(cx, cy, r, m, c, az = 0.5) {
  const q = space(cx, cy, r, az, 14 * RAD), dep = v => -v[0] * Math.sin(az) - v[1] * Math.cos(az); let o = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-dasharray="7 7"/>`;
  FIB.map(v => [v[0] * m[0], v[1] * m[1], v[2] * m[2]]).map(v => [dep(v), q(v)]).sort((a, b) => a[0] - b[0]).forEach(([d, p]) => { const f = clamp((d + 1) / 2); o += `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${n2(lerp(3, 6, f))}" fill="${c}" opacity="${n2(lerp(0.3, 1, f))}"/>`; });
  return o;
}
function drawBall(root, step, u) {
  const s = step < 1 ? 0.26 * go(u, 0.78, 0.98) : step > 1 ? 0.26 * (1 - go(u, 0.24, 0.4)) : 0.26, k = 1 - s, h = step < 1 ? 0 : step < 2 ? 0.36 * go(u, 0.24, 0.52) : 0.36 * (1 - go(u, 0.8, 0.87)), w = step < 2 ? 0 : 0.28 * Math.sin(TAU * 1.25 * seg(u, 0.86, 1)), lab = (t, o, x) => Gp(o, text(x, 340, t, C.ink2, 21)), big = x => Gp(go(Math.abs(x), 0.01, 0.06), text(548, 32, 'change exaggerated', C.ink3, 18, 'end')), a = step < 1 ? go(u, 0.17, 0.28) : 1;
  figs(root, svg(564, 360, Gp(a, cloud(282, 180, 112, [k, k, k], KA) + lab('in matter', step < 1 ? go(u, 0.78, 0.84) : step > 1 ? 1 - go(u, 0.22, 0.28) : 1, 90) + lab('empty space', step > 1 ? go(u, 0.3, 0.36) : 0, 90) + big(s))), svg(564, 360, Gp(step < 1 ? 0.35 * a : 1, cloud(282, 180, 112, [Math.exp(-h / 2 + w), Math.exp(-h / 2), Math.exp(h - w)], WE) + lab('empty space', step > 1 ? 1 : step < 1 ? 0 : go(u, 0.78, 0.84), 90) + lab('gravitational wave', step > 1 ? go(u, 0.87, 0.92) : 0, 460) + big(step > 1 && u > 0.8 ? 1 : h)))); late(root, step, u);
}

function drawBianchi(root, step, u) {
  // six faces, each with a loop that turns anticlockwise seen from outside: every edge is used twice, in opposite directions
  const q = space(260, 240, 118, 28 * RAD, 24 * RAD), eye = [-Math.sin(28 * RAD) * Math.cos(24 * RAD), -Math.cos(28 * RAD) * Math.cos(24 * RAD), Math.sin(24 * RAD)]; let o = '';
  const F = [[[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 1, 0], [-1, 0, 0], [0, 0, 1]], [[-1, 0, 0], [0, -1, 0], [0, 0, 1]], [[0, 0, -1], [0, 1, 0], [1, 0, 0]]], at = (f, a, b) => add(add(f[0], f[1], a), f[2], b);
  const faces = F.map((f, i) => [dotp(f[0], eye), f, i]).sort((a, b) => a[0] - b[0]), off = step > 0 ? 1 : go(u, 0.5, 0.59);
  faces.forEach(([d, f, i]) => {
    const vis = d > 0, on = step > 0 ? 0 : go(u, 0.11 + 0.033 * i, 0.14 + 0.033 * i); o += area(PX, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => q(at(f, a, b))), '#1b2138', `opacity="${vis ? 0.75 : 0.4}" stroke="#5a6590" stroke-width="2"`);
    const K = [[-1, -1], [1, -1], [1, 1], [-1, 1]], k = lerp(0.74, 0.93, step < 1 ? go(u, 0.32, 0.38) : 1);
    if (on * (1 - off) > 0) o += Gp(on * (1 - off) * (vis ? 1 : 0.32), K.map((a, j) => { const b = K[(j + 1) % 4]; return arrow(PX, ...q(at(f, a[0] * k, a[1] * k)), ...q(at(f, lerp(a[0], b[0], 0.94) * k, lerp(a[1], b[1], 0.94) * k)), VE, 4); }).join(''));
  });
  if (step < 1) o += Gp(go(u, 0.37, 0.41) * (1 - off), arrow(PX, ...q([-0.93, -1, 0.93]), ...q([-0.93, -1, -0.86]), WH, 6) + arrow(PX, ...q([-1, -0.93, -0.93]), ...q([-1, -0.93, 0.86]), WH, 6));
  else {
    // no divergence: what flows in on one side flows out on the others
    const a = go(u, 0.57, 0.65), ph = (u * 9) % 1; [[[-2.05, 0, 0], [-1, 0, 0]], [[1, 0, 0], [2.05, 0, 0]], [[0, -1, 0], [0, -2.05, 0]], [[0, 2.05, 0], [0, 1, 0]], [[0, 0, 1], [0, 0, 1.75]], [[0, 0, -1.75], [0, 0, -1]]].forEach(([s, e], i) => { const h = add(s, add(e, s, -1), 0.0); o += Gp(a * (i === 3 || i === 5 ? 0.45 : 1), arrow(PX, ...q(h), ...q(e), KA, [6, 6, 5, 5, 4, 4][i]) + dot(PX, ...q(add(s, add(e, s, -1), 0.75 * ph)), WH, 5)); });
  }
  put(root, '.fig', svg(520, 480, o)); late(root, step, u);
}

function drawQuestion(root, step, u) {
  const d = step < 1 ? 0 : 2.29 * go(u, 0.3, 0.52), px = 9 * d, y = 170; let o = earth(270, 720, 330) + text(270, 440, 'Earth', C.ink2, 22) + line(PX, 130, y + 62, 410, y + 62, XI, 4) + line(PX, 130, y + 48, 130, y + 76, XI, 3) + line(PX, 410, y + 48, 410, y + 76, XI, 3) + mth(270, y + 96, '1 m', XI, 25);
  for (const [x, s] of [[130, 1], [410, -1]]) o += (px > 1 ? `<circle cx="${x}" cy="${y}" r="17" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-dasharray="5 5"/>` : '') + dot(PX, x + s * px / 2, y, WH, 17, '') + (step > 0 ? arrow(PX, x + s * (24 + px / 2), y, x + s * (24 + px / 2 + 46 * go(u, 0.08, 0.16)), y, WE, 5) : '');
  o += Gp(step > 0 ? go(u, 0.3, 0.38) : 0, text(526, 30, 'drift drawn 32 times larger', C.ink3, 18, 'end'));
  let b = ''; if (step > 0) { const p = plane(500, 160, [0, 5], [-3.2, 5.4]), v = [4.58 * go(u, 0.75, 0.82), -2.29 * go(u, 0.54, 0.6), -2.29 * go(u, 0.64, 0.7)]; b = line(p, 0.2, 0, 4.8, 0, C.ink3, 2); v.forEach((h, i) => { const x = p.X(0.75 + 1.5 * i), Y = p.Y(Math.max(h, 0)), H = Math.abs(p.Y(h) - p.Y(0)); if (H > 0.5) b += `<rect x="${n2(x - 32)}" y="${n2(Y)}" width="64" height="${n2(H)}" rx="6" fill="${WE}"/>` + Gp(go(Math.abs(h), 1.8, 2.28), mth(x + 42, p.Y(h / 2) + 8, ['+4.6', '−2.3', '−2.3'][i], C.ink, 24, 'start')); }); }
  figs(root, svg(540, 480, o), b ? svg(500, 160, b) : ''); late(root, step, u);
}

function drawSum(root, step, u) {
  const A = 90 * RAD, g = globe(220, 248, 180, -135 * RAD, 27 * RAD), T = tri(A), v0 = [0.44, 0, 0], z = step > 0 ? 3 : 3 * seg(u, 0.36, 0.62), [p, v] = tour(T, v0, z), a = step < 1 ? 1 : step > 1 ? 0 : left(u); let o = '';
  if (a > 0) { o += g.ball() + triArea(g, A, 0.12) + g.path(walked(T, 3), C.ink3, 2.5) + (z > 0 ? g.path(walked(T, z), PA, 5) : '') + g.vec(NP, v0, WH, 3.5, 0.6) + g.vec(p, v, VE, 6.5) + dot(PX, ...g.q(p), WH, 8); o = Gp(a, o); }
  if (step > 0) { const s = step > 1 ? 0.24 : 0.24 * go(u, 0.66, 0.8), h = step > 1 ? 0.36 : 0.36 * go(u, 0.82, 0.96); o += Gp(step > 1 ? 1 : go(u, 0.06, 0.14), cloud(220, 128, 96, [1 - s, 1 - s, 1 - s], KA) + cloud(220, 364, 80, [Math.exp(-h / 2), Math.exp(-h / 2), Math.exp(h)], WE) + Gp(step > 1 ? 1 : go(u, 0.68, 0.74), text(428, 20, 'changes exaggerated', C.ink3, 18, 'end'))); }
  put(root, '.fig', svg(440, 500, o)); late(root, step, u);
}

const k_ = s => col(KA, s), x_ = s => col(XI, s), v_ = s => col('#a097f7', s), p_ = s => col('#7db4ff', s), w_ = s => col(WE, s), dim = s => col(C.ink3, s);
const RIE = R`R^\rho{}_{\sigma\mu\nu}`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(3, 'Curvature', 'What is left of gravity in free fall', 'General Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'Welcome to this class on curvature. In the International Space Station, two steel balls float at rest, one metre apart, one above the other as seen from the Earth. One minute later, they are four point six millimetres farther apart. Nothing pushed them. So what is left of gravity in free fall? The answer is curvature.' }],
  },
  {
    id: 'loop', chapter: 'Once round a loop', draw: drawLoop,
    html: head(1, 'Once round a loop') + `<div class="two" style="gap:40px;margin-top:6px"><div><div class="fig"></div><div data-at="0:0.8" style="margin-top:18px">${card('Flat sheet', '<p>The arrow comes back unchanged.</p>')}</div></div><div><div class="fig"></div><div data-s="1" style="margin-top:18px"><div data-at="1:0.86">${card('Sphere', `<p>The arrow comes back turned by ${m(k_(R`90^\circ`))}.</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'First, take a flat sheet. Carry an arrow round a triangle, and keep it parallel to itself all the way. When it comes back, it points in the same direction as before. On a flat sheet, this is true for every closed loop.' },
      { anim: true, say: 'Now a sphere. Start at the north pole, with the arrow along the first side. Go down to the equator, a quarter of the way round, and back up. Each side is a great circle, so on each side the arrow keeps its angle to the path. And yet, it comes back turned by ninety degrees.' },
    ],
  },
  {
    id: 'area', chapter: 'Turn and area', draw: drawArea,
    html: head(1, 'Turn and area') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div class="readout" data-u="1" data-gone>${box('angle at the pole', 'r-a', C.ink)}<div data-at="0:0.14"><span>turn of the arrow</span><b class="r-t" style="color:${KA};font-size:30px"></b></div><div class="wide" data-at="0:0.32"><span>area of the triangle, divided by ${m('a^2')} (${m('a')}: radius of the sphere)</span><b class="r-s" style="color:${KA};font-size:30px"></b></div></div>
        <div data-at="0:0.62">${card('On a sphere, for a loop of any shape', M(k_(R`\text{turn} = \frac{\text{area}}{a^2}`)) + '<p class="center soft small">in the direction in which we go round the loop</p>', 'thm')}</div>
        <div data-s="1" data-gone><div data-at="1:0.18">${card('Large loop = many small loops', '<p>Inner sides cancel, and the turns add up.</p>')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.76">${card('Curvature at a point', M(R`K = \lim_{\text{loop}\to 0} \frac{\text{turn}}{\text{area}}\; ${k_(R`= \frac{1}{a^2}`)}`), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Change the angle at the pole. The turn is always equal to this angle. And the area of the triangle is the same angle, in radians, times the radius squared. So the turn is the area divided by the radius squared. On a sphere, this holds for a loop of any shape.' },
      { anim: true, say: 'A large loop can be filled with small ones. Each inner side is used twice, in opposite directions, so it cancels. Only the outer loop is left. So what counts is the turn of a very small loop, divided by its area. This is the curvature at one point. Here it is one over the radius squared.' },
    ],
  },
  {
    id: 'riemann', chapter: 'The Riemann tensor', draw: drawRiemann,
    html: head(2, 'The Riemann tensor') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:20px">
        <div data-u="1" data-gone><p class="center" data-at="0:0.31">Once round: ${m('V')} is carried along ${m('a')},<br>along ${m('b')}, and back along ${m('-a')} and ${m('-b')}.</p></div>
        <div data-at="0:0.66">${card(`A small loop with sides ${mt('a')} and ${mt('b')}`, M(R`${k_(R`\Delta V^\rho`)} = -${RIE}\;${v_(R`V^\sigma`)}\,${p_(R`a^\mu\, b^\nu`)}`) + `<p class="center soft small">to second order in the size of the loop</p>`, 'thm')}</div>
        <div data-u="1" data-gone><p class="center" data-at="0:0.86">Four indices: the change, ${m('V')}, ${m('a')} and ${m('b')}.</p></div>
        <div data-s="1" data-gone><div data-at="1:0.08">${card('Its components', M(R`${RIE} = \partial_\mu\Gamma^\rho{}_{\nu\sigma} - \partial_\nu\Gamma^\rho{}_{\mu\sigma}`, 25) + `<div data-at="1:0.22">${M(R`{}+ \Gamma^\rho{}_{\mu\lambda}\Gamma^\lambda{}_{\nu\sigma} - \Gamma^\rho{}_{\nu\lambda}\Gamma^\lambda{}_{\mu\sigma}`, 25)}</div>`)}</div></div>
        <div data-s="1" data-gone><p class="center" data-at="1:0.62">Where spacetime is curved, ${m(R`\Gamma = 0`)} is possible<br>at one event ${m('P')}, but not ${m(R`\partial\Gamma = 0`)} for all of them.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Now the general case. A small loop has two sides, ay and b. Carry a vector V along ay, then along b, and back again. It returns with a small change, delta V. This change is proportional to V, to ay, and to b. So we need a tensor with four indices: the Riemann tensor.' },
      { anim: true, say: 'It is made from the Christoffel symbols: their derivatives, and products of two of them. In free fall, all Christoffel symbols can be zero at one event. But some of their derivatives remain, and so does the curvature. No choice of coordinates removes it.' },
    ],
  },
  {
    id: 'hand', chapter: 'The sphere by hand', draw: drawHand,
    html: head(2, 'The sphere by hand') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-at="0:0.05">${M(R`ds^2 = a^2(d\theta^2 + \sin^2\theta\,d\phi^2)`, 25)}</div>
        <div data-at="0:0.17">${M(R`\Gamma^\theta{}_{\phi\phi} = -\sin\theta\cos\theta, \qquad \Gamma^\phi{}_{\theta\phi} = \Gamma^\phi{}_{\phi\theta} = \cot\theta`, 22)}</div>
        <div data-at="0:0.33">${M(R`R^\theta{}_{\phi\theta\phi} = \partial_\theta\Gamma^\theta{}_{\phi\phi} ${dim('- 0 + 0')} - \Gamma^\theta{}_{\phi\phi}\Gamma^\phi{}_{\theta\phi}`, 25)}</div>
        <div data-at="0:0.52" style="display:flex;justify-content:center;align-items:center;gap:12px">${M(R`= (\sin^2\theta - \cos^2\theta)`, 25)}<div data-at="0:0.72">${M(R`{}+ \cos^2\theta`, 25)}</div><div data-at="0:0.88">${M(k_(R`= \sin^2\theta`), 25)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.4">${card('In lengths instead of angles', M(R`\frac{R_{\theta\phi\theta\phi}}{a^2 \cdot a^2\sin^2\theta} = \frac{a^2\sin^2\theta}{a^4\sin^2\theta} ${k_(R`= \frac{1}{a^2}`)}`, 25), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us compute it for the sphere. Only these Christoffel symbols are not zero. Of the four terms in the formula, two are left. The derivative gives sine squared minus cosine squared. The product gives plus cosine squared. So this component is sine squared theta.' },
      { anim: true, say: 'But theta and phi are angles, not lengths. A step in phi gets shorter near the pole. So lower the first index, and divide by the squares of both lengths. The result is one over the radius squared, at every point. This is the same number as with the loop.' },
    ],
  },
  {
    id: 'flat', chapter: 'When is a space flat?', draw: drawFlat,
    html: head(2, 'When is a space flat?') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:20px">
        <div data-at="0:0.04">${card('Theorem', `${M(R`${RIE} = 0 \text{ in a region} \iff \text{it is flat}`, 24)}<p class="center soft small">flat: near each of its points there are coordinates<br>in which the metric is constant</p>`, 'thm')}</div>
        <div data-at="0:0.78">${card('Cylinder', `<p>Bent in space, but flat inside: ${m(R`${RIE} = 0`)}.</p>`, 'ok')}</div>
        <div data-s="1"><div data-at="1:0.06">${card('Common mistake', `<p>${m(R`\Gamma \neq 0`)}, so the space is curved.</p>`, 'bad')}</div></div>
        <div data-s="1"><p class="center" data-at="1:0.34">Polar coordinates: ${m(R`\Gamma^r{}_{\phi\phi} = -r,\; \Gamma^\phi{}_{r\phi} = \tfrac1r`)}<br><span data-at="1:0.83">but ${m(R`R^r{}_{\phi r\phi} = -1 + r \cdot \tfrac1r = 0`)}</span></p></div></div></div>`,
    steps: [
      { anim: true, say: 'The Riemann tensor is zero throughout a region exactly when this region is flat. Take a cylinder. It looks bent. But we can unroll it without stretching it, and an arrow carried round this loop comes back unchanged. So measured from inside the surface, the cylinder is flat at every point.' },
      { anim: true, say: 'A common mistake is to look only at the Christoffel symbols. In polar coordinates on a flat sheet, some of them are not zero, because the basis vectors change from place to place. But the Riemann tensor is zero.' },
    ],
  },
  {
    id: 'ships', chapter: 'Two ships', draw: drawShips,
    html: head(3, 'Two ships') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div class="readout" data-u="1" data-gone>${box('latitude', 'r-l', C.ink)}${box('distance ÷ first distance', 'r-x', XI)}</div>
        <div data-u="1" data-gone><div data-at="0:0.91">${card('No force', '<p>Both courses are geodesics. The surface is curved.</p>')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.27">${M(R`\frac{d^2${x_(R`\xi`)}}{ds^2} = -${k_('K')}\,${x_(R`\xi`)}`)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.44"><div class="fig"></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is a second sign of curvature. Two ships start at the equator, side by side, and both sail due north. Each one goes straight ahead, on a great circle. At the start, their courses are parallel. But the distance between them shrinks, and at the pole they would meet. No force pushed them together.' },
      { anim: true, say: 'For close neighbours, the separation, ksai, obeys a short equation. Its second derivative is minus K times ksai, where K is the curvature. If K is positive, neighbours that start parallel come together. If K is zero, the distance stays the same. If K is negative, they move apart.' },
    ],
  },
  {
    id: 'worldlines', chapter: 'Neighbours in free fall', draw: drawWorld,
    html: head(3, 'Neighbours in free fall') + `<div class="cols" style="gap:28px"><div class="col" style="width:300px"><div class="fig"></div></div><div class="col" style="width:300px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone><div data-at="0:0.24">${card('Spacetime diagram', `<p>Time ${m('t')} runs upwards, distance to the sides. On this scale a light ray is practically horizontal.</p>`)}</div></div>
        <div data-u="1" data-gone><div data-at="0:0.8">${card('Curved spacetime', '<p>Each particle is in free fall, on a geodesic. The distance still changes.</p>', 'warn')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.18">${card('Geodesic deviation', M(R`\frac{D^2${x_(R`\xi^\rho`)}}{d\tau^2} = ${RIE}\,u^\sigma u^\mu\,${x_(R`\xi^\nu`)}`, 25) + `<p class="center soft small">${m('u')}: four-velocity, ${m(R`\tau`)}: proper time</p>`, 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.47">${card('For an observer in free fall', M(R`${w_(R`\ddot\xi^i`)} = -\mathcal E^i{}_j\,${x_(R`\xi^j`)}`, 25) + `<div data-at="1:0.75">${M(R`\mathcal E_{ij} = c^2 R_{i0j0}`, 25)}<p class="center soft small">the tidal tensor, in axes that do not rotate</p></div>`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'In spacetime, particles in free fall play the part of the ships. In these diagrams, time runs upwards. The particles start at rest relative to each other. On the left, spacetime is flat, and their worldlines stay parallel. On the right it is curved, and they move apart, although each of them is a geodesic.' },
      { anim: true, say: 'The rule is called geodesic deviation. The relative acceleration is the Riemann tensor, times the four-velocity twice, times the separation. For an observer in free fall, this becomes minus a three by three matrix, E, times the separation. This matrix is the tidal tensor. So the tide is curvature that we can measure.' },
    ],
  },
  {
    id: 'tide', chapter: 'The tide of the Earth', draw: drawTide,
    html: head(3, 'The tide of the Earth') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone><div data-at="0:0.2">${card('Pull of the Earth', `<p>Towards its centre, ${m(R`${p_(R`GM/r^2`)}`)}: different at each particle.</p>`)}</div></div>
        <div data-u="1" data-gone><div data-at="0:0.78">${card('Tide', `<p>The pull at the particle, minus <span style="color:${C.r}">the pull at the middle</span>.</p>`, 'warn')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.36">${card('Outside a spherical mass', M(R`\ddot\xi^r = {\color{${WE}}+2}\,\frac{GM}{r^3}\,\xi^r`) + `<div data-at="1:0.45">${M(R`\ddot\xi^\theta = {\color{${WE}}-}\frac{GM}{r^3}\,\xi^\theta, \qquad \ddot\xi^\phi = {\color{${WE}}-}\frac{GM}{r^3}\,\xi^\phi`, 25)}</div>`, 'thm')}</div></div>
        <div data-s="1" data-gone><p class="center" data-at="1:0.64">exact for an observer who falls along the radius</p><p class="center soft" data-at="1:0.82">space station: its speed adds about 1 part in ${m('10^9')}</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Where does it come from, near the Earth? In Newton\u2019s picture, gravity is stronger below, and weaker above. And at the sides, it points inwards, towards the centre of the Earth. A falling observer does not notice the pull at the middle, so subtract it. What is left is the tide.' },
      { anim: true, say: 'It stretches along the radius, and squeezes across it. Outside a spherical mass, general relativity gives the same pattern: plus two, minus one, minus one, times G M over r cubed. For an observer who falls straight down, this is exact. For the space station, it is very nearly true.' },
    ],
  },
  {
    id: 'station', chapter: 'Two balls in the station', draw: drawStation,
    html: head(3, 'Two balls in the station') + `<div class="cols" style="gap:36px"><div class="col" style="width:570px"><div class="fig f1"></div></div><div class="col grow" style="gap:16px">
        <p data-u="1" data-gone class="center soft small">at rest relative to each other at first,<br>in a frame that does not rotate; drift drawn 32 times larger</p>
        <div data-at="0:0.28">${M(R`\frac{2GM}{r^3} = \frac{2 \times 3.986\times10^{14}}{(6.791\times10^6)^3}\,\text{s}^{-2} = 2.55\times10^{-6}\,\text{s}^{-2}`, 21)}</div>
        <div data-at="0:0.78">${M(R`\tfrac12 \times 2.55\times10^{-6} \times 60^2 \times 1\,\text{m} = {\color{${WE}}4.6\,\text{mm}}`, 23)}</div>
        <div data-s="1"><div data-at="1:0.08">${card('Curvature of spacetime', M(R`\frac{2GM}{c^2r^3} = ${k_(R`2.8\times10^{-23}\,\text{m}^{-2}`)}`, 25), 'ok')}</div></div>
        <div data-s="1"><div data-at="1:0.45"><div class="fig f2"></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now the two balls, four hundred and twenty kilometres above the ground. Two G M over r cubed is two point five five times ten to the minus six, per second squared. Times one metre, this is the relative acceleration. One half of it, times sixty seconds squared, is four point six millimetres.' },
      { anim: true, say: 'Divide by c squared, and you have the curvature itself: two point eight times ten to the minus twenty-three, per square metre. One over its square root is a length. It is longer than the distance from the Earth to the Sun. This is why spacetime around us looks so flat.' },
    ],
  },
  {
    id: 'parts', chapter: 'Twenty numbers', draw: drawParts,
    html: head(4, 'Twenty numbers') + `<div class="cols" style="gap:60px"><div class="col" style="width:428px"><div class="fig"></div>${cap(`the ${m(R`16 \times 16`)} components ${m(R`R_{\rho\sigma\mu\nu}`)}`)}</div><div class="col grow" style="gap:14px"><div class="fig"></div>
        <div data-s="1" class="two"><div data-at="1:0.44">${card('Ricci tensor', M(k_(R`R_{\mu\nu} = R^\lambda{}_{\mu\lambda\nu}`), 24), 'ok')}</div><div data-at="1:0.83">${card('Weyl tensor', M(w_(R`C^\lambda{}_{\mu\lambda\nu} = 0`), 24), 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'How much information is in the Riemann tensor? In spacetime, four indices give two hundred and fifty-six components. But its symmetries leave only twenty that are independent.' },
      { anim: true, say: 'They fall into two halves of ten. A contraction, which is a sum over two of the indices, gives the Ricci tensor. The rest is the Weyl tensor. Every contraction of it is zero.' },
    ],
  },
  {
    id: 'ball', chapter: 'Volume and shape', draw: drawBall,
    html: head(4, 'Volume and shape') + `<div class="two" style="gap:40px;margin-top:2px"><div><div class="fig"></div><div data-at="0:0.54" style="margin-top:16px">${card('Ricci: the volume', M(R`\frac{\ddot V}{V} = -${k_(R`R_{\mu\nu}`)}\,u^\mu u^\nu`, 25) + '<p class="center soft small">at the start, seen by the middle particle</p>', 'ok')}</div></div><div><div class="fig"></div><div data-s="1" style="margin-top:16px"><div data-at="1:0.05">${card('Weyl: the shape', M(R`\frac{\ddot V}{V} = 0`, 25) + '<p class="center soft small">at the start: only the shape changes</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What does each half do? Take a small ball of free particles, released at rest relative to one another. The Ricci tensor tells how its volume starts to change. In ordinary matter at rest, the ball begins to shrink.' },
      { anim: true, say: 'The Weyl tensor changes only the shape. Here the ball gets longer in one direction, and thinner in the others. But at first its volume does not change. This is the tide outside the Earth.' },
      { anim: true, say: 'So zero Ricci does not mean flat. In empty space the Ricci tensor vanishes, as the next class will show, but the Weyl tensor can remain. It carries the tides of the Moon, the field of a black hole, and gravitational waves.' },
    ],
  },
  {
    id: 'bianchi', chapter: 'The Bianchi identity', draw: drawBianchi,
    html: head(4, 'The Bianchi identity') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone><p class="center" data-at="0:0.34">Each edge is used twice,<br>in opposite directions.</p><p class="center soft" data-at="0:0.52">Sum over the six faces: zero, to leading order.</p></div>
        <div data-at="0:0.68">${card('Bianchi identity', M(R`\nabla_\lambda R^\rho{}_{\sigma\mu\nu} + \nabla_\mu R^\rho{}_{\sigma\nu\lambda} + \nabla_\nu R^\rho{}_{\sigma\lambda\mu} = 0`, 23))}</div>
        <div data-s="1" data-gone><div data-at="1:0.18">${card('Einstein tensor', M(R`G_{\mu\nu} = ${k_(R`R_{\mu\nu}`)} - \tfrac12\,R\,g_{\mu\nu}`) + `<p class="center soft small">${m(R`R = g^{\mu\nu}R_{\mu\nu}`)}: the curvature scalar</p>`, 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.58">${M(R`\nabla^\mu G_{\mu\nu} = 0 \qquad \text{for every metric}`)}</div></div>
        <div data-s="1" data-gone><p class="center soft" data-at="1:0.76">No divergence: nothing is made or lost at any point.<br>The same is true of energy and momentum.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'One more property. Take a small cube, and carry a vector round each of its six faces. Every edge is used twice, in opposite directions. So the changes cancel. This is the idea behind the Bianchi identity, an equation for the derivatives of the Riemann tensor. The proof is on the lesson page.' },
      { anim: true, say: 'Contract it twice, and one combination stands out: the Ricci tensor, minus one half of the curvature scalar R times the metric. This is the Einstein tensor, G. Its divergence is zero, for every metric. Energy and momentum have the same property, and this will lead us to Einstein\u2019s equation.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Question', `<p>In the space station, two balls ${m(R`1\,\text{m}`)} apart, at the same height, are released at rest relative to each other in a frame that does not rotate. How does their distance change in one minute?</p>`)}
        <div data-s="1" data-gone><div data-at="1:0.14" style="display:flex;justify-content:center;align-items:center;gap:12px">${M(R`-\frac{GM}{r^3} \cdot \tfrac12 t^2 \cdot 1\,\text{m}`, 25)}<div data-at="1:0.5">${M(R`= {\color{${WE}}-2.3\,\text{mm}}`, 25)}</div></div></div>
        <div data-s="1" data-gone><div data-at="1:0.52"><div class="fig"></div><p class="center soft small" style="margin-top:8px">one direction along the radius, two across it (mm)</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. In the space station, release two other balls, again one metre apart, and at rest relative to each other. But this time they are side by side, at the same height. How does their distance change in one minute? Pause the video to try it.' },
      { anim: true, say: 'Across the radius, the factor is minus one instead of plus two. So the balls come closer, by half of four point six: two point three millimetres. There are two such directions, and together they balance the stretching. This curvature is pure Weyl.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(5, 'Summary') + `<div class="cols"><div class="col" style="width:440px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="two"><div class="card" data-at="0:0.38">${M(R`\Delta V^\rho = -${RIE}\,V^\sigma a^\mu b^\nu`, 22)}<p>once round a small loop</p></div><div class="card" data-at="0:0.66">${M(R`\tfrac{D^2\xi^\rho}{d\tau^2} = ${RIE}\,u^\sigma u^\mu\xi^\nu`, 22)}<p>neighbours in free fall</p></div></div>
        <div data-s="1" class="card">${M(R`${RIE} = 0 \iff \text{flat}`)}<p>Ricci: the volume. Weyl: the shape.</p></div>
        <div data-s="2" class="card">${M(R`G_{\mu\nu} = R_{\mu\nu} - \tfrac12 R\,g_{\mu\nu}, \qquad \nabla^\mu G_{\mu\nu} = 0`, 25)}<p data-at="2:0.44">Next: Einstein\u2019s equation.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. Curvature shows itself in two ways. A vector carried round a closed loop can come back turned. And neighbours in free fall, which start at rest relative to each other, can begin to move.' },
      { anim: true, say: 'Both are given by one tensor, the Riemann tensor. It is zero throughout a region exactly when the region is flat. Its Ricci half changes volumes, and its Weyl half changes shapes.' },
      { anim: true, say: 'The Einstein tensor is made from the Ricci tensor, and its divergence is always zero. In the next class it meets its source: energy, momentum and pressure. Thank you for watching.' },
    ],
  },
];
SCENES.spelt = { ksai: 'xi' };
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/general-relativity/curvature'] = { scenes: SCENES, ...{"duration":514.833,"steps":[{"scene":0,"step":0,"start":0.0,"end":20.8667},{"scene":1,"step":0,"start":20.8667,"end":35.1333},{"scene":1,"step":1,"start":35.1333,"end":53.2},{"scene":2,"step":0,"start":53.2,"end":70.3333},{"scene":2,"step":1,"start":70.3333,"end":90.2333},{"scene":3,"step":0,"start":90.2333,"end":110.8},{"scene":3,"step":1,"start":110.8,"end":126.4333},{"scene":4,"step":0,"start":126.4333,"end":144.4},{"scene":4,"step":1,"start":144.4,"end":161.4},{"scene":5,"step":0,"start":161.4,"end":179.2667},{"scene":5,"step":1,"start":179.2667,"end":192.0333},{"scene":6,"step":0,"start":192.0333,"end":211.5667},{"scene":6,"step":1,"start":211.5667,"end":231.0333},{"scene":7,"step":0,"start":231.0333,"end":250.4},{"scene":7,"step":1,"start":250.4,"end":271.4667},{"scene":8,"step":0,"start":271.4667,"end":289.0},{"scene":8,"step":1,"start":289.0,"end":307.8667},{"scene":9,"step":0,"start":307.8667,"end":326.4333},{"scene":9,"step":1,"start":326.4333,"end":342.6333},{"scene":10,"step":0,"start":342.6333,"end":353.3667},{"scene":10,"step":1,"start":353.3667,"end":365.5333},{"scene":11,"step":0,"start":365.5333,"end":379.4},{"scene":11,"step":1,"start":379.4,"end":391.5},{"scene":11,"step":2,"start":391.5,"end":405.6333},{"scene":12,"step":0,"start":405.6333,"end":425.4333},{"scene":12,"step":1,"start":425.4333,"end":444.4333},{"scene":13,"step":0,"start":444.4333,"end":461.0333},{"scene":13,"step":1,"start":461.0333,"end":476.9},{"scene":14,"step":0,"start":476.9,"end":490.2},{"scene":14,"step":1,"start":490.2,"end":502.0},{"scene":14,"step":2,"start":502.0,"end":514.8333}],"cues":[[0.3,2.76,"Welcome to this class on curvature."],[2.76,9.95,"In the International Space Station, two steel balls float at rest, one metre apart, one above the other as seen from the Earth."],[9.95,14.24,"One minute later, they are four point six millimetres farther apart."],[14.24,15.9,"Nothing pushed them."],[15.9,18.95,"So what is left of gravity in free fall?"],[18.95,20.87,"The answer is curvature."],[21.17,23.5,"First, take a flat sheet."],[23.5,28.18,"Carry an arrow round a triangle, and keep it parallel to itself all the way."],[28.18,31.98,"When it comes back, it points in the same direction as before."],[31.98,35.13,"On a flat sheet, this is true for every closed loop."],[35.43,36.99,"Now a sphere."],[36.99,40.74,"Start at the north pole, with the arrow along the first side."],[40.74,44.85,"Go down to the equator, a quarter of the way round, and back up."],[44.85,49.92,"Each side is a great circle, so on each side the arrow keeps its angle to the path."],[49.92,53.2,"And yet, it comes back turned by ninety degrees."],[53.5,55.6,"Change the angle at the pole."],[55.6,58.35,"The turn is always equal to this angle."],[58.35,63.63,"And the area of the triangle is the same angle, in radians, times the radius squared."],[63.63,67.34,"So the turn is the area divided by the radius squared."],[67.34,70.33,"On a sphere, this holds for a loop of any shape."],[70.63,73.61,"A large loop can be filled with small ones."],[73.61,78.24,"Each inner side is used twice, in opposite directions, so it cancels."],[78.24,80.52,"Only the outer loop is left."],[80.52,84.98,"So what counts is the turn of a very small loop, divided by its area."],[84.98,87.45,"This is the curvature at one point."],[87.45,90.23,"Here it is one over the radius squared."],[90.53,92.54,"Now the general case."],[92.54,96.04,"A small loop has two sides, a and b."],[96.04,100.13,"Carry a vector V along a, then along b, and back again."],[100.13,103.39,"It returns with a small change, delta V."],[103.39,107.21,"This change is proportional to V, to a, and to b."],[107.21,110.8,"So we need a tensor with four indices: the Riemann tensor."],[111.1,115.86,"It is made from the Christoffel symbols: their derivatives, and products of two of them."],[115.86,120.03,"In free fall, all Christoffel symbols can be zero at one event."],[120.03,123.8,"But some of their derivatives remain, and so does the curvature."],[123.8,126.43,"No choice of coordinates removes it."],[126.73,129.0,"Let us compute it for the sphere."],[129.0,131.93,"Only these Christoffel symbols are not zero."],[131.93,135.2,"Of the four terms in the formula, two are left."],[135.2,138.92,"The derivative gives sine squared minus cosine squared."],[138.92,141.74,"The product gives plus cosine squared."],[141.74,144.4,"So this component is sine squared theta."],[144.7,147.81,"But theta and phi are angles, not lengths."],[147.81,150.71,"A step in phi gets shorter near the pole."],[150.71,154.94,"So lower the first index, and divide by the squares of both lengths."],[154.94,158.91,"The result is one over the radius squared, at every point."],[158.91,161.4,"This is the same number as with the loop."],[161.7,166.47,"The Riemann tensor is zero throughout a region exactly when this region is flat."],[166.47,168.11,"Take a cylinder."],[168.11,169.68,"It looks bent."],[169.68,175.22,"But we can unroll it without stretching it, and an arrow carried round this loop comes back unchanged."],[175.22,179.27,"So measured from inside the surface, the cylinder is flat at every point."],[179.57,183.05,"A common mistake is to look only at the Christoffel symbols."],[183.05,189.58,"In polar coordinates on a flat sheet, some of them are not zero, because the basis vectors change from place to place."],[189.58,192.03,"But the Riemann tensor is zero."],[192.33,194.87,"Here is a second sign of curvature."],[194.87,199.9,"Two ships start at the equator, side by side, and both sail due north."],[199.9,203.14,"Each one goes straight ahead, on a great circle."],[203.14,206.02,"At the start, their courses are parallel."],[206.02,209.7,"But the distance between them shrinks, and at the pole they would meet."],[209.7,211.57,"No force pushed them together."],[211.87,216.22,"For close neighbours, the separation, xi, obeys a short equation."],[216.22,220.92,"Its second derivative is minus K times xi, where K is the curvature."],[220.92,224.72,"If K is positive, neighbours that start parallel come together."],[224.72,228.23,"If K is zero, the distance stays the same."],[228.23,231.03,"If K is negative, they move apart."],[231.33,235.53,"In spacetime, particles in free fall play the part of the ships."],[235.53,238.6,"In these diagrams, time runs upwards."],[238.6,241.77,"The particles start at rest relative to each other."],[241.77,246.16,"On the left, spacetime is flat, and their worldlines stay parallel."],[246.16,250.4,"On the right it is curved, and they move apart, although each of them is a geodesic."],[250.7,253.63,"The rule is called geodesic deviation."],[253.63,259.77,"The relative acceleration is the Riemann tensor, times the four-velocity twice, times the separation."],[259.77,265.99,"For an observer in free fall, this becomes minus a three by three matrix, E, times the separation."],[265.99,268.65,"This matrix is the tidal tensor."],[268.65,271.47,"So the tide is curvature that we can measure."],[271.77,274.26,"Where does it come from, near the Earth?"],[274.26,278.65,"In Newton’s picture, gravity is stronger below, and weaker above."],[278.65,282.95,"And at the sides, it points inwards, towards the centre of the Earth."],[282.95,287.25,"A falling observer does not notice the pull at the middle, so subtract it."],[287.25,289.0,"What is left is the tide."],[289.3,292.69,"It stretches along the radius, and squeezes across it."],[292.69,301.21,"Outside a spherical mass, general relativity gives the same pattern: plus two, minus one, minus one, times G M over r cubed."],[301.21,304.85,"For an observer who falls straight down, this is exact."],[304.85,307.87,"For the space station, it is very nearly true."],[308.17,312.27,"Now the two balls, four hundred and twenty kilometres above the ground."],[312.27,318.31,"Two G M over r cubed is two point five five times ten to the minus six, per second squared."],[318.31,321.77,"Times one metre, this is the relative acceleration."],[321.77,326.43,"One half of it, times sixty seconds squared, is four point six millimetres."],[326.73,333.84,"Divide by c squared, and you have the curvature itself: two point eight times ten to the minus twenty-three, per square metre."],[333.84,336.49,"One over its square root is a length."],[336.49,339.6,"It is longer than the distance from the Earth to the Sun."],[339.6,342.63,"This is why spacetime around us looks so flat."],[342.93,345.94,"How much information is in the Riemann tensor?"],[345.94,350.27,"In spacetime, four indices give two hundred and fifty-six components."],[350.27,353.37,"But its symmetries leave only twenty that are independent."],[353.67,356.3,"They fall into two halves of ten."],[356.3,360.89,"A contraction, which is a sum over two of the indices, gives the Ricci tensor."],[360.89,363.18,"The rest is the Weyl tensor."],[363.18,365.53,"Every contraction of it is zero."],[365.83,367.78,"What does each half do?"],[367.78,372.45,"Take a small ball of free particles, released at rest relative to one another."],[372.45,376.15,"The Ricci tensor tells how its volume starts to change."],[376.15,379.4,"In ordinary matter at rest, the ball begins to shrink."],[379.7,382.46,"The Weyl tensor changes only the shape."],[382.46,386.49,"Here the ball gets longer in one direction, and thinner in the others."],[386.49,389.38,"But at first its volume does not change."],[389.38,391.5,"This is the tide outside the Earth."],[391.8,394.66,"So zero Ricci does not mean flat."],[394.66,400.64,"In empty space the Ricci tensor vanishes, as the next class will show, but the Weyl tensor can remain."],[400.64,405.63,"It carries the tides of the Moon, the field of a black hole, and gravitational waves."],[405.93,407.66,"One more property."],[407.66,411.88,"Take a small cube, and carry a vector round each of its six faces."],[411.88,415.46,"Every edge is used twice, in opposite directions."],[415.46,417.54,"So the changes cancel."],[417.54,423.3,"This is the idea behind the Bianchi identity, an equation for the derivatives of the Riemann tensor."],[423.3,425.43,"The proof is on the lesson page."],[425.73,433.47,"Contract it twice, and one combination stands out: the Ricci tensor, minus one half of the curvature scalar R times the metric."],[433.47,436.31,"This is the Einstein tensor, G."],[436.31,439.58,"Its divergence is zero, for every metric."],[439.58,444.43,"Energy and momentum have the same property, and this will lead us to Einstein’s equation."],[444.73,446.53,"Here is one for you."],[446.53,452.61,"In the space station, release two other balls, again one metre apart, and at rest relative to each other."],[452.61,456.34,"But this time they are side by side, at the same height."],[456.34,459.19,"How does their distance change in one minute?"],[459.19,461.03,"Pause the video to try it."],[461.33,465.51,"Across the radius, the factor is minus one instead of plus two."],[465.51,470.7,"So the balls come closer, by half of four point six: two point three millimetres."],[470.7,474.62,"There are two such directions, and together they balance the stretching."],[474.62,476.9,"This curvature is pure Weyl."],[477.2,478.77,"Let us sum up."],[478.77,481.67,"Curvature shows itself in two ways."],[481.67,485.22,"A vector carried round a closed loop can come back turned."],[485.22,490.2,"And neighbours in free fall, which start at rest relative to each other, can begin to move."],[490.5,493.99,"Both are given by one tensor, the Riemann tensor."],[493.99,497.89,"It is zero throughout a region exactly when the region is flat."],[497.89,502.0,"Its Ricci half changes volumes, and its Weyl half changes shapes."],[502.3,507.45,"The Einstein tensor is made from the Ricci tensor, and its divergence is always zero."],[507.45,511.79,"In the next class it meets its source: energy, momentum and pressure."],[511.79,513.57,"Thank you for watching."]]} };
})();
