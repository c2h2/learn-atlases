/* Made by /videos/classes/build.py from kit.js and scenes/physics/general-relativity/spherical-spacetimes.js: change those, not this file. */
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

/* Class video for physics/general-relativity/spherical-spacetimes: the scenes, their narration and their drawings.
 * Signature (-,+,+,+), r_s = 2GM/c^2, metric -e^{2 alpha} c^2 dt^2 + e^{2 beta} dr^2 + r^2 dOmega^2, as in the lesson.
 * Blue is time (clocks, alpha), orange the radial ruler (beta), violet the matter of a star, green its pressure, yellow the
 * Schwarzschild radius, red Buchdahl's limit and what it forbids, grey dashed lines Newton's theory. All curves come from the
 * equations; the two tables (stars of free neutrons, stars of the stiffest matter) were integrated with a Runge-Kutta
 * method in Python. Ranges of go() are the places of the phrases in work/physics/general-relativity/spherical-spacetimes/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

/** Value at u of a movement through the points [u, value], smooth between them. */
const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const grp = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
const lin = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => lerp(a, b, i / n));
/** 1 at the start of a step, soon 0: what the step before has left behind. */
const left = u => 1 - go(u, 0, 0.06);
const mt = s => `<span style="text-transform:none">${m(s)}</span>`;
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
const CLK = '#6fb1ff', RUL = C.o, MAT = '#a097f7', PRS = C.g, RSC = C.y, LIM = C.r;

/** A plot of w x h pixels with room for labels on the four sides (left, right, top, bottom). */
function chart(w, h, [l, r, t, b], xr, yr) {
  const kx = (w - l - r) / (xr[1] - xr[0]), ky = (h - t - b) / (yr[1] - yr[0]);
  return Object.assign(plane(w, h, [xr[0] - l / kx, xr[1] + r / kx], [yr[0] - b / ky, yr[1] + t / ky]), { xi: xr, yi: yr });
}
/** Its two axes with ticks: xs and ys are lists of values, or of pairs [value, label]. */
function axes(p, xs, ys, xl, yl, yc = C.ink2) {
  let o = ''; const lab = v => Array.isArray(v) ? v : [v, String(v)];
  xs.map(lab).forEach(([v, s]) => { o += line(p, v, p.yi[0], v, p.yi[1], C.grid, 1.2) + mth(p.X(v), p.Y(p.yi[0]) + 28, s, C.ink2, 20); });
  ys.map(lab).forEach(([v, s]) => { o += line(p, p.xi[0], v, p.xi[1], v, C.grid, 1.2) + mth(p.X(p.xi[0]) - 12, p.Y(v) + 7, s, C.ink2, 20, 'end'); });
  o += line(p, p.xi[0], p.yi[0], p.xi[1], p.yi[0], '#4a5268', 1.8) + line(p, p.xi[0], p.yi[0], p.xi[0], p.yi[1], '#4a5268', 1.8);
  return o + mth(p.X(p.xi[1]), p.Y(p.yi[0]) + 54, xl, C.ink2, 22, 'end') + mth(p.X(p.xi[0]) - 6, p.Y(p.yi[1]) - 16, yl, yc, 22, 'start');
}
/** The part of a curve below the top of the plot. */
function cut(pts, top) { const q = []; for (let i = 0; i < pts.length; i++) { const [x, y] = pts[i]; if (y <= top) { if (i && pts[i - 1][1] > top) { const a = pts[i - 1], s = (top - y) / (a[1] - y); q.push([lerp(x, a[0], s), top]); } q.push(pts[i]); } else if (i && pts[i - 1][1] <= top) { const a = pts[i - 1], s = (top - a[1]) / (y - a[1]); q.push([lerp(a[0], x, s), top]); } } return q; }
/** A clock whose hand has made `turns` turns. */
function dial(x, y, r, turns, c) {
  let o = `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="#1a2032" stroke="${c}" stroke-width="3.5"/>`;
  for (let k = 0; k < 12; k++) { const a = k * TAU / 12; o += line(PX, x + (r - 9) * Math.sin(a), y - (r - 9) * Math.cos(a), x + (r - 5) * Math.sin(a), y - (r - 5) * Math.cos(a), C.ink3, 2); }
  const a = turns * TAU; return o + line(PX, x, y, x + (r - 12) * Math.sin(a), y - (r - 12) * Math.cos(a), c, 4) + dot(PX, x, y, c, 4.5, '');
}
/** Maths without the dark outline, for coloured grounds. */
const bare = (...a) => mth(...a).replace('stroke="#131722" stroke-width="6" ', '');
/** A smooth curve through the rows of a table (Catmull and Rom). */
const smooth = (T, n = 5) => T.slice(0, -1).flatMap((b, i) => { const a = T[Math.max(0, i - 1)], c = T[i + 1], d = T[Math.min(T.length - 1, i + 2)]; return lin(0, 1 - 1 / n, n - 1).map(t => b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t))); }).concat([T[T.length - 1]]);
const disc = (x, y, r, fill, extra = '') => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(Math.max(0, r))}" fill="${fill}" ${extra}/>`;

// ---- the geometry ----
/** Height of the embedding surface above the centre: a star of uniform density with radius R, and empty space outside. */
const emb = (r, R, rs) => { const q = R ** 1.5 / Math.sqrt(rs), zr = q - Math.sqrt(q * q - R * R); return r < R ? q - Math.sqrt(q * q - r * r) : zr + 2 * Math.sqrt(rs) * (Math.sqrt(r - rs) - Math.sqrt(R - rs)); };
function bowl(A, R, rs, max, { rings = 14, spokes = 24, cin = '#5d52b8', cout = '#39406e', wd = 1.6 } = {}) {
  let o = ''; const ring = (r, c, w) => path(PX, lin(0, TAU, 56).map(a => A([r * Math.cos(a), r * Math.sin(a), emb(r, R, rs)])), c, w);
  for (let i = 0; i < spokes; i++) { const a = TAU * i / spokes, at = r => A([r * Math.cos(a), r * Math.sin(a), emb(r, R, rs)]); o += path(PX, lin(0.02 * R, R, 8).map(at), cin, wd) + path(PX, lin(0, 1, 14).map(s => at(R + (max - R) * s * s)), cout, wd); }
  for (let i = 1; i <= rings; i++) { const r = max * i / rings; o += ring(r, r < R ? cin : cout, wd); }
  return o + ring(R, MAT, wd * 2);
}
// a star of uniform density, of compactness s = r_s/R, at x = r/R: pressure in units of rho c^2, and the rate of clocks
const Yf = (s, x) => Math.sqrt(1 - s * x * x);
const pUni = (s, x) => (Yf(s, x) - Yf(s, 1)) / (3 * Yf(s, 1) - Yf(s, x));
const cUni = (s, x) => (3 * Yf(s, 1) - Yf(s, x)) / 2;
/** A surface that falls freely from rest at R0, at the fraction q of the whole fall time: its radius. */
const fallR = (R0, q) => { let a = 0, b = Math.PI; for (let i = 0; i < 30; i++) { const c = (a + b) / 2; if (c + Math.sin(c) < Math.PI * clamp(q)) a = c; else b = c; } return R0 / 2 * (1 + Math.cos((a + b) / 2)); };

const NS = { M: 1.4, R: 12, s: 0.344546, sun: 2.953249 };   // the neutron star of the lesson: solar masses, km, r_s/R, r_s of the Sun in km

function drawTitle(root, step, u) {
  const rs = 0.58 - 0.24 * Math.cos(u * TAU * 1.2), A = space(640, 640, 235, u * 0.9, 24 * RAD);
  put(root, '.fig', svg(1280, 720, bowl(A, 1, rs, 3.6, { rings: 18, spokes: 30, cin: '#6a5fd0', cout: '#3a4274', wd: 1.8 }), null));
}

function drawMetric(root, step, u) {
  let o = '';
  if (step < 1 || (step === 1 && u < 0.06)) {   // the area of a sphere, tile by tile
    const v = step ? 1 : u, r = 180 * keys(v, [[0, 0.82], [0.2, 1]]), g = globe(280, 262, r, (20 + 24 * v) * RAD, 24 * RAD), n = 72 * seg(v, 0.46, 0.62), q = go(v, 0.9, 0.95); let s = g.ball();
    for (let i = 0; i < 72; i++) if (i < n) { const t = Math.floor(i / 12) * 30, f = (i % 12) * 30; const e = []; for (let k = 0; k < 4; k++) e.push([t, f + 7.5 * k]); for (let k = 0; k < 4; k++) e.push([t + 7.5 * k, f + 30]); for (let k = 0; k < 4; k++) e.push([t + 30, f + 30 - 7.5 * k]); for (let k = 0; k < 4; k++) e.push([t + 30 - 7.5 * k, f]); const pt = e.map(([a, b]) => g.at(a * RAD, b * RAD)); if (!pt.some(g.front)) continue; s += area(PX, pt.map(w => g.q(g.front(w) ? w : unit(add(w, g.eye, -dotp(w, g.eye))))), C.g, `opacity="${n2(0.42 * clamp(n - i))}" stroke="${C.g}" stroke-width="1"`); }
    s += grp(go(v, 0.61, 0.67), mth(280, 494, 'area = 4/πr/^{2}', C.g, 30)) + grp(q, line(PX, 280, 262, 280 + r * 0.94, 262 - r * 0.33, LIM, 3.5, DASH) + dot(PX, 280, 262, LIM, 6) + text(330, 214, 'not measured', LIM, 21));
    o += grp(step ? left(u) : 1, s);
  }
  if (step === 1 || (step === 2 && u < 0.06)) {   // the table of the components: what symmetry removes
    const v = step === 2 ? 1 : u, a = go(v, 0.42, 0.54), b = go(v, 0.68, 0.8), c = go(v, 0.88, 0.95), nm = ['0', '/r/', '/θ/', '/ϕ/'], kind = (i, j) => i === j ? 0 : i * j === 0 ? a : i === 1 || j === 1 ? b : c;
    const w = 112, h = 92, x = 78, y = 78; let s = nm.map((t, i) => mth(x + i * (w + 6) + w / 2, 58, ['/ct/', '/r/', '/θ/', '/ϕ/'][i], C.ink3, 24) + mth(48, y + i * (h + 6) + h / 2 + 8, ['/ct/', '/r/', '/θ/', '/ϕ/'][i], C.ink3, 24)).join('');
    s += cells(x, y, nm.map((t, i) => nm.map((z, j) => i === j && i > 1 && c > 0.5 ? (i === 2 ? '/r/^{2}' : '/r/^{2}sin^{2}/θ/') : `/g/_{${[t, z].sort((e, f) => nm.indexOf(e) - nm.indexOf(f)).join('')}}`)), { w, h, gap: 6, size: 27, fill: (i, j) => i === j ? '#1f2740' : kind(i, j) > 0.02 ? '#3a1f2b' : '#1a2032', ink: (i, j) => i === j ? (i < 1 ? CLK : i < 2 ? RUL : C.ink) : kind(i, j) > 0.02 ? LIM : C.ink2, op: (i, j) => 1 - kind(i, j) });
    o += grp(step === 2 ? left(u) : go(u, 0, 0.06), s);
  }
  if (step === 2) {   // a clock near the star and one far away; a ruler between two neighbouring spheres
    const cx = 60, cy = 330, arc = (r, c, w, e = '') => path(PX, lin(-34, 60, 40).map(d => [cx + r * Math.cos(d * RAD), cy + r * Math.sin(d * RAD)]), c, w, e), at = (r, d) => [cx + r * Math.cos(d * RAD), cy + r * Math.sin(d * RAD)], a = go(u, 0.2, 0.26), b = go(u, 0.66, 0.72), gr = go(u, 0.68, 0.84);
    let s = disc(cx, cy, 78, '#3a3370') + text(cx + 10, cy + 8, 'star', C.ink, 21) + arc(215, C.ink3, 2.5) + arc(300, C.ink3, 2.5) + mth(...add(at(215, 60), [-4, 28]), '/r/', C.ink2, 24) + mth(...add(at(300, 60), [6, 28]), '/r/ + d/r/', C.ink2, 24);
    const N = at(215, -50), T = 3.4 * seg(u, 0.05, 1); s += grp(a, dial(N[0], N[1] - 30, 42, T * 0.62, CLK) + mth(N[0] - 4, N[1] - 88, 'd/τ/ = /e/^{/α/} d/t/', CLK, 25)) + grp(a, dial(480, 92, 42, T, C.ink2) + text(480, 160, 'far away', C.ink2, 20) + mth(480, 34, 'd/t/', C.ink2, 25));
    s += grp(b, line(PX, cx + 215, cy, cx + 215 + 85 * gr, cy, RUL, 12, 'style="stroke-linecap:butt"') + lin(0, 1, 8).filter(t => t <= gr + 1e-6).map(t => line(PX, cx + 215 + 85 * t, cy - 6, cx + 215 + 85 * t, cy + (t % 0.5 ? 0 : 5), '#0f121a', 1.6)).join('') + mth(cx + 330, cy + 9, '/e/^{/β/} d/r/', RUL, 27, 'start'));
    o += grp(go(u, 0, 0.06), s);
  }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

function drawVacuum(root, step, u) {
  let o = '';
  if (step < 1 || (step === 1 && u < 0.06)) {   // a rectangle of area one: ruler factor times clock factor
    const v = step ? 1 : u, a = keys(v, [[0.76, 1], [0.92, 0.6], [0.99, 0.72]]), k = 236, x = 120, y = 420, on = go(v, 0.46, 0.52), em = 1 - go(v, 0.4, 0.46); let s = '';
    s += grp(em, disc(280, 262, 92, '#3a3370', `stroke="${MAT}" stroke-width="3"`) + text(280, 268, 'star', C.ink, 22) + [0, 1, 2, 3].map(i => grp(0.6 * go(v, 0.06 + 0.04 * i, 0.12 + 0.04 * i), disc(280, 262, 116 + 22 * i, 'none', `stroke="${C.ink3}" stroke-width="1.8"`))).join('') + text(280, 56, 'no matter here', C.ink2, 22));
    s += grp(on, `<rect x="${x}" y="${y - k}" width="${k}" height="${k}" fill="none" stroke="${C.ink3}" stroke-width="2" ${DASH}/>` + area(PX, [[x, y], [x + k / a, y], [x + k / a, y - k * a], [x, y - k * a]], C.acc, 'fill-opacity="0.16"') + line(PX, x, y, x + k / a, y, RUL, 8) + line(PX, x, y, x, y - k * a, CLK, 8) + mth(x + k / a / 2, y + 44, `/e/^{/β/} = ${(1 / a).toFixed(2)}`, RUL, 28) + mth(x - 16, y - k * a / 2 + 8, '/e/^{/α/}', CLK, 28, 'end') + mth(x + 16, y - k * a - 16, a.toFixed(2), CLK, 28)
      + grp(go(v, 0.88, 0.94), mth(x + k / a / 2, y - k * a / 2 + 10, 'area = 1', C.ink, 28)) + text(x + k + 8, y - k - 12, 'far away', C.ink3, 20, 'end'));
    o += grp(step ? left(u) : 1, s);
  }
  if (step === 1 || (step === 2 && u < 0.06)) {   // a line of slope one: only the shift is free
    const v = step === 2 ? 1 : u, p = chart(560, 520, [56, 24, 56, 64], [0, 5], [0, 5]), k = keys(v, [[0.36, 0], [0.5, 1], [0.62, 1], [0.69, 2.4], [0.77, 0.4], [0.8, 0.4], [0.86, 0], [0.92, 0], [0.99, 1]]), l = go(v, 0.12, 0.26), n = go(v, 0.54, 0.6);
    let s = axes(p, [0, 1, 2, 3, 4, 5].map(q => [q, '']), [0, 1, 2, 3, 4, 5].map(q => [q, '']), '/r/', '/r e/^{−2/β/}', RUL) + line(p, 0, 0, 5 * l, 5 * l, C.ink3, 2.5, DASH) + grp(l, line(p, k, 0, 5, 5 - k, RUL, 6));
    s += grp(go(v, 0.2, 0.26) * (1 - go(v, 0.35, 0.38)), line(p, 2, 2, 3, 2, C.ink, 2.5) + line(p, 3, 2, 3, 3, C.ink, 2.5) + mth(p.X(2.5), p.Y(2) + 26, '1', C.ink, 24) + mth(p.X(3) + 16, p.Y(2.5) + 8, '1', C.ink, 24));
    s += grp(go(v, 0.38, 0.44), dot(p, k, 0, RSC, 10)) + grp(n, mth(p.X(k), p.Y(0) + 34, '/r/_{s}', RSC, 28)) + grp(go(v, 0.85, 0.9), text(p.X(2.7), p.Y(3.6), 'flat', C.ink2, 22));
    o += grp(step === 2 ? left(u) : go(u, 0, 0.06), s);
  }
  if (step === 2) {   // the rate of a clock at rest against r; a clock is carried in from far away
    const p = chart(560, 520, [64, 20, 56, 64], [0, 8], [0, 1]), r = keys(u, [[0.48, 7.6], [0.66, 2]]), f = Math.sqrt(1 - 1 / r), T = 5 * u;
    let s = axes(p, [0, 1, 2, 4, 6, 8].map(q => [q, q === 1 ? '' : String(q)]), [0, 0.5, 1], '/r/ &#47; /r/_{s}', 'rate of a clock at rest', CLK) + line(p, 1, 0, 1, 1, RSC, 3, DASH) + mth(p.X(1), p.Y(0) + 31, '1', RSC, 22) + path(p, lin(0, 1, 60).map(t => { const q = 1 + 7 * t * t; return [q, Math.sqrt(1 - 1 / q)]; }), CLK, 5);
    s += grp(go(u, 0.43, 0.48), line(p, r, 0, r, f, C.ink3, 2, DASH) + dot(p, r, f, '#ffffff', 10) + dial(p.X(4.4), p.Y(0.36), 44, T * f, CLK) + dial(p.X(6.7), p.Y(0.36), 44, T, C.ink2) + text(p.X(4.4), p.Y(0.36) + 70, 'this clock', CLK, 20) + text(p.X(6.7), p.Y(0.36) + 70, 'far away', C.ink2, 20)) + grp(go(u, 0.74, 0.79), mth(p.X(2) + 18, p.Y(0.7071) + 30, '0.71', '#ffffff', 26, 'start'));
    o += grp(go(u, 0, 0.06), s);
  }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

const LW = w => w * Math.sqrt(1 + w * w) + Math.asinh(w);   // proper distance from r_s to r = r_s (1 + w^2), in units of r_s
function drawRuler(root, step, u) {
  // Flamm's surface z = 2 sqrt(r_s (r - r_s)); under it the circles of the same r on a flat map
  const A = space(310, 396, 72, (28 + 10 * (step + u)) * RAD, 26 * RAD), z = r => 2 * Math.sqrt(Math.max(0, r - 1)), dn = 0.62, circ = (r, h, c, w, e = '') => path(PX, lin(0, TAU, 64).map(a => A([r * Math.cos(a), r * Math.sin(a), h])), c, w, e), a0 = -(28 + 10 * (step + u)) * RAD - 0.35;
  const s1 = step < 1 ? 0 : go(u, 0.02, 0.1), w = step < 1 ? 1 : 1 - seg(u, 0.5, 0.74), r = 1 + w * w, on = step < 1 ? 0 : go(u, 0.46, 0.5), fl = step < 1 ? 0 : go(u, 0.27, 0.34), P = (q, h) => A([q * Math.cos(a0), q * Math.sin(a0), h]); let o = '';
  o += grp(fl, circ(1, -dn, RSC, 2.5, DASH) + circ(2, -dn, C.ink2, 2.5, DASH) + line(PX, ...P(1, -dn), ...P(2, -dn), '#ffffff', 5) + mth(P(2, -dn)[0] + 16, P(2, -dn)[1] + 8, '1.00 /r/_{s}', '#ffffff', 24, 'start'));
  for (let i = 0; i < 28; i++) { const a = TAU * i / 28; o += path(PX, lin(0, 1.732, 14).map(t => A([(1 + t * t) * Math.cos(a), (1 + t * t) * Math.sin(a), 2 * t])), '#39406e', 1.6); }
  [1.25, 1.5, 2, 2.5, 3, 3.5, 4].forEach(q => { o += circ(q, z(q), '#4a5290', 1.7); });
  o += circ(1, 0, RSC, 4) + grp(s1, circ(2, 2, C.ink2, 4));
  if (step < 1) { const g = seg(u, 0.5, 0.68), t = lerp(1.6, 0.7, g); o += grp(during(u, 0.49, 0.98), path(PX, lin(1.6, t, 14).map(e => P(1 + e * e, 2 * e)), RUL, 6)); }
  o += grp(on, path(PX, lin(1, w, 20).map(e => P(1 + e * e, 2 * e)), RUL, 7) + disc(...P(r, 2 * w), 9, '#ffffff'));
  o += mth(310, A([0, 0, 0])[1] + 8, '/r/_{s}', RSC, 24) + grp(s1, mth(P(2, 2)[0] + 18, P(2, 2)[1] + 6, '2/r/_{s}', C.ink, 24, 'start'));
  put(root, '.fig', svg(620, 520, o)); say(root, '.r-l', fx(step < 1 ? 0 : LW(1) - LW(w)) + ' '); late(root, step, u);
}

function drawBirkhoff(root, step, u) {
  // above: a cut through the star, with a planet outside; below: the rate of clocks at rest, against r
  const cx = 280, cy = 138, k = 25, p = { X: x => 62 + x * 80, Y: y => 474 - y * 176 }; let o = '', q = '';
  const R = step < 1 ? 2.6 + 0.75 * Math.sin(TAU * 2 * seg(u, 0.28, 1)) : fallR(2.6, seg(u, 0.06, 0.34));
  q += line(p, 0, 0, 6, 0, '#4a5268', 1.8) + line(p, 0, 0, 0, 1.1, '#4a5268', 1.8) + line(p, 0, 1, 6, 1, C.grid, 1.4) + mth(p.X(0) - 10, p.Y(1) + 7, '1', C.ink2, 20, 'end') + mth(p.X(0) - 10, p.Y(0) + 7, '0', C.ink2, 20, 'end') + [1, 2, 3, 4, 5, 6].map(v => line(p, v, 0, v, 0.03, '#4a5268', 2) + mth(p.X(v), p.Y(0) + 26, String(v), v === 1 ? RSC : C.ink2, 20)).join('') + mth(p.X(6) + 8, p.Y(0) - 12, '/r/ &#47; /r/_{s}', C.ink2, 21, 'end') + mth(p.X(0) + 12, p.Y(1) - 14, 'rate of a clock at rest', CLK, 20, 'start');
  const curveFrom = (a, c, w, e = '') => path(p, lin(0, 1, 50).map(t => { const r = a + (6 - a) * t * t; return [r, Math.sqrt(Math.max(0, 1 - 1 / r))]; }), c, w, e);
  const ang = TAU * 1.05 * (step + u) - 0.6, bh = step === 1 ? go(u, 0.27, 0.34) : 0;
  o += disc(cx, cy, 4.35 * k, 'none', `stroke="${C.ink3}" stroke-width="1.8" ${DASH}`) + disc(cx + 4.35 * k * Math.cos(ang), cy - 4.35 * k * Math.sin(ang), 9, C.g) + text(cx + 92, cy - 82, 'planet', C.g, 21, 'start') + text(548, 206, 'orbit and motion:', C.ink3, 18, 'end') + text(548, 228, 'schematic', C.ink3, 18, 'end');
  o += grp(bh, disc(cx, cy, k, '#05060a')) + disc(cx, cy, R * k, '#4a4194') + disc(cx, cy, R * k, 'none', `stroke="${MAT}" stroke-width="3"`) + grp(step ? 1 : 0.55, disc(cx, cy, k, 'none', `stroke="${RSC}" stroke-width="2.5" ${R > 1 ? DASH : ''}`));
  q += area(p, [[0, 0], [R, 0], [R, 1.0], [0, 1.0]], MAT, 'opacity="0.22"') + (R > 0.5 ? grp(clamp((R - 1.15) / 0.4), text(p.X(0.5), p.Y(0.42), 'star', MAT, 21)) : '') + line(p, 1, 0, 1, 1, RSC, 2.5, DASH) + curveFrom(1, CLK, 2, 'opacity="0.35" ' + DASH) + curveFrom(Math.max(1, R), CLK, 6) + (R > 1 ? dot(p, R, Math.sqrt(1 - 1 / R), MAT, 9) : '');
  if (step === 1 && bh > 0) q += grp(go(u, 0.34, 0.4), text(p.X(0.5), p.Y(0.42), 'black', C.ink, 19) + text(p.X(0.5), p.Y(0.42) + 22, 'hole', C.ink, 19));
  put(root, '.fig', svg(560, 520, o + q)); late(root, step, u);
}

const mOf = r => NS.M * (r / NS.R) ** 3;
const XR = Math.asin(Math.sqrt(NS.s)), mpOf = r => { const x = Math.asin(Math.sqrt(NS.s) * r / NS.R); return 1.5 * NS.M * (x - Math.sin(x) * Math.cos(x)) / Math.sin(XR) ** 3; };
function drawMass(root, step, u) {
  // mass per kilometre of r, for 1.4 solar masses of uniform density in 12 km: with the volume 4 pi r^2 dr, and with the true one
  const p = chart(560, 520, [70, 20, 54, 64], [0, 13], [0, 0.45]), fa = r => 3 * NS.M * r * r / NS.R ** 3, fb = r => fa(r) / Math.sqrt(1 - NS.s * r * r / NS.R ** 2);
  const r1 = step < 1 ? 12 * seg(u, 0.5, 0.84) : 12, r2 = step < 1 ? 0 : step > 1 ? 12 : 12 * seg(u, 0.54, 0.7); let o = axes(p, [0, 4, 8, 12], [0, 0.1, 0.2, 0.3, 0.4], '/r/ (km)', 'solar masses per km of /r/');
  const under = (f, r) => [[0, 0], ...lin(0, r, 50).map(x => [x, f(x)]), [r, 0]];
  o += area(p, under(fa, r1), C.acc, `opacity="${step > 1 ? 0.18 : 0.3}"`) + path(p, lin(0, r1, 50).map(x => [x, fa(x)]), MAT, 5);
  if (r2 > 0) o += area(p, [...lin(0, r2, 50).map(x => [x, fa(x)]), ...lin(r2, 0, 50).map(x => [x, fb(x)])], step > 1 ? C.g : RUL, `opacity="${step > 1 ? n2(lerp(0.35, 0.75, go(u, 0.22, 0.3))) : 0.35}"`) + path(p, lin(0, r2, 50).map(x => [x, fb(x)]), RUL, 5);
  o += line(p, 12, 0, 12, Math.max(fa(12) * (r1 >= 12 ? 1 : 0), r2 >= 12 ? fb(12) : 0), C.ink3, 2, DASH);
  if (step < 1 && r1 > 0 && r1 < 12) o += line(p, r1, 0, r1, fa(r1), '#ffffff', 4);
  // the star itself: filled up to r, then with one layer picked out, then at its birth, when neutrinos carry the difference away
  const cx = 206, cy = 184, K = 76 / 12; o += grp(step ? 1 : go(u, 0.12, 0.2), disc(cx, cy, 76, '#241f45', `stroke="${MAT}" stroke-width="3"`) + disc(cx, cy, r1 * K, '#4a4194'));
  if (step === 1) { const n = go(u, 0.2, 0.26) * (1 - go(u, 0.52, 0.58)), x = 9.4, w = 0.45, t = go(u, 0.36, 0.48); o += grp(n, area(p, [[x, 0], [x + w, 0], [x + w, fa(x + w)], [x, fa(x)]], '#ffffff', 'opacity="0.85"') + area(p, [[x, fa(x)], [x + w, fa(x + w)], [x + w, lerp(fa(x + w), fb(x + w), t)], [x, lerp(fa(x), fb(x), t)]], RUL) + mth(p.X(x) - 12, p.Y(0.055), 'one layer', C.ink, 21, 'end') + disc(cx, cy, (x + w / 2) * K, 'none', `stroke="#ffffff" stroke-width="${n2(4 + 1.6 * t)}"`)); }
  if (step > 1) { const a = go(u, 0.68, 0.74), t = seg(u, 0.7, 1); let q = ''; for (let i = 0; i < 48; i++) { const f = t * 2 + (i * 0.7549) % 1; if (f < 1) continue; const g = f % 1, b = i * 2.39996; q += disc(cx + (80 + 44 * g) * Math.cos(b), cy + (80 + 44 * g) * Math.sin(b), 3.6, C.g, `opacity="${n2(Math.sin(Math.PI * g))}"`); } o += grp(a, q + text(cx, cy + 150, 'neutrinos (schematic)', C.g, 21)); }
  put(root, '.fig', svg(560, 520, o)); say(root, '.r-m', fx(mOf(r1))); say(root, '.r-p', step < 1 ? '' : fx(mpOf(r2))); late(root, step, u);
}

const TF = [1.0994, 1.2981, 1.0943];   // the three factors at r = R/2 of this star
function drawTov(root, step, u) {
  let o = '';
  if (step < 1 || (step === 1 && u < 0.06)) {   // one layer: pressure from both sides, and its weight
    const v = step ? 1 : u, cx = 280, cy = 760, a = go(v, 0.24, 0.32), b = go(v, 0.36, 0.44), w = go(v, 0.48, 0.56), at = (r, d) => [cx + r * Math.sin(d * RAD), cy - r * Math.cos(d * RAD)], sec = (r0, r1, d) => [...lin(-d, d, 24).map(e => at(r1, e)), ...lin(d, -d, 24).map(e => at(r0, e))];
    let s = area(PX, sec(0, 690, 88), '#3a3370', 'opacity="0.45"') + area(PX, sec(455, 525, 40), C.acc, 'opacity="0.28"') + area(PX, sec(455, 525, 8), MAT, 'opacity="0.9"') + text(500, 236, 'a layer', MAT, 22);
    s += grp(a, arrow(PX, 280, 440, 280, 440 - 128 * a, PRS, 8) + text(262, 420, 'pressure from below', PRS, 21, 'end')) + grp(b, arrow(PX, 280, 158, 280, 158 + 72 * b, PRS, 8) + text(262, 168, 'pressure from above', PRS, 21, 'end')) + grp(w, arrow(PX, 326, 270, 326, 270 + 56 * w, '#ffffff', 7) + text(344, 344, 'weight', '#ffffff', 22, 'start'));
    o += grp(step ? left(u) : 1, s + text(280, 500, 'towards the centre', C.ink3, 19));
  }
  if (step === 1 || (step === 2 && u < 0.06)) {   // the three factors at half the radius of the neutron star, one after the other
    const v = step === 2 ? 1 : u, k = 226, y = 440, w = 92, X = i => 52 + i * 124, on = [go(v, 0.05, 0.1), go(v, 0.2, 0.28), go(v, 0.33, 0.41), go(v, 0.48, 0.56)], tot = [1, TF[0], TF[0] * TF[1], TF[0] * TF[1] * TF[2]], cs = [C.ink3, C.o, C.g, '#6fd3e8']; let s = line(PX, 30, y, 530, y, '#4a5268', 2);
    tot.forEach((t, i) => { const h0 = i ? tot[i - 1] : 0, h = lerp(h0, t, on[i]); s += grp(on[i], (i ? `<rect x="${X(i)}" y="${n2(y - h0 * k)}" width="${w}" height="${n2(h0 * k)}" fill="${C.ink3}" opacity="0.35"/>` + line(PX, X(i - 1) + w, y - h0 * k, X(i), y - h0 * k, C.ink3, 2, DASH) : '') + `<rect x="${X(i)}" y="${n2(y - h * k)}" width="${w}" height="${n2((h - h0) * k)}" fill="${cs[i]}" opacity="${i ? 0.95 : 0.6}"/>` + mth(X(i) + w / 2, y + 36, ['Newton', '× 1.10', '× 1.30', '× 1.09'][i], i ? cs[i] : C.ink2, 23) + (i === 3 ? '' : '')); });
    s += grp(go(v, 0.88, 0.94), mth(X(3) + w / 2, y - tot[3] * k - 16, '1.56', '#ffffff', 30)) + mth(X(0) + w / 2, y - k - 14, '1', C.ink2, 24) + text(280, 42, 'pressure gradient, halfway out', C.ink2, 21);
    o += grp(step === 2 ? left(u) : go(u, 0, 0.06), s);
  }
  if (step === 2) {   // both gradients integrated inwards from the surface, for the same star
    const p = chart(560, 520, [58, 24, 54, 64], [0, 12], [0, 5]), e = 34.5655, pc = 2.9773, a = 12 * (1 - seg(u, 0.16, 0.36)), gr = x => e * pUni(NS.s, x / 12), ne = x => pc * (1 - x * x / 144);
    let s = axes(p, [0, 4, 8, 12], [0, 1, 2, 3, 4, 5], '/r/ (km)', 'pressure (10^{33} Pa)', PRS) + path(p, lin(12, a, 60).map(x => [x, ne(x)]), C.ink2, 4, DASH) + path(p, lin(12, a, 60).map(x => [x, gr(x)]), PRS, 6) + dot(p, 12, 0, '#ffffff', 8);
    s += grp(go(u, 0.36, 0.42), mth(p.X(0) + 14, p.Y(pc) + 34, '3.0', C.ink2, 26, 'start') + mth(p.X(4.6), p.Y(1.75), 'Newton', C.ink2, 22)) + grp(go(u, 0.53, 0.58), mth(p.X(0) + 14, p.Y(gr(0)) - 12, '4.6', PRS, 28, 'start') + mth(p.X(6.4), p.Y(3.75), 'general relativity', PRS, 22, 'start'));
    o += grp(go(u, 0, 0.06), s);
  }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

function drawUniform(root, step, u) {
  // the same mass in a smaller and smaller sphere: x = R / r_s goes from 2.90 to 1.25, and then to 9/8
  const x = step < 1 ? keys(u, [[0.2, 1 / NS.s], [0.78, 1.25]]) : keys(u, [[0.02, 1.25], [0.3, 1.12501]]), s = 1 / x, p = chart(560, 520, [58, 20, 54, 64], [0, 1], [0, 2.4]), pc = pUni(s, 0), T = u * 3;
  let o = axes(p, [0, 0.5, [1, '1']], [0, 1, 2], '/r/ &#47; /R/', '', C.ink3) + path(p, lin(0, 1, 70).map(t => [t, cUni(s, t)]), CLK, 5) + path(p, cut(lin(0, 1, 160).map(t => [t, pUni(s, t)]), 2.4), PRS, 6);
  o += mth(p.X(0.12), p.Y(cUni(s, 0.2)) + lerp(32, -14, go(s, 0.7, 0.8)), 'clock rate', CLK, 23, 'start') + (pc < 2.4 ? dot(p, 0, pc, PRS, 8) : arrow(p, 0.03, 2.05, 0.03, 2.38, PRS, 5)) + dot(p, 0, cUni(s, 0), CLK, 8) + mth(p.X(0.4), p.Y(clamp(pUni(s, 0.34), 0, 2.1)) - 18, '/p/ &#47; /ρc/^{2}', PRS, 24, 'start');
  const k = 72, cx = 266, cy = 128; let q = disc(cx, cy, x * k * 0.6, '#3a3370', `stroke="${MAT}" stroke-width="4"`) + disc(cx, cy, k * 0.6, 'none', `stroke="${RSC}" stroke-width="3" ${DASH}`) + bare(cx, cy + 8, '/r/_{s}', RSC, 24) + mth(cx + x * k * 0.6 + 14, cy + 8, '/R/', MAT, 26, 'start');
  if (step > 0) q += grp(go(u, 0.24, 0.3), disc(cx, cy, 1.125 * k * 0.6 + 7, 'none', `stroke="${LIM}" stroke-width="3"`));
  figs(root, svg(560, 520, o), svg(568, 256, q)); say(root, '.r-x', x < 1.1252 ? '9/8' : x.toFixed(2)); say(root, '.r-p', x < 1.1252 ? '∞' : pc.toFixed(2)); say(root, '.r-c', cUni(s, 0).toFixed(2)); late(root, step, u);
}

// central density (10^18 kg/m^3), radius (km), mass (solar masses): stars of a cold gas of free neutrons, and of matter with p = (rho - rho_0) c^2, rho_0 = 5.4e17 kg/m^3
const OV = [[0.011, 30.97, 0.1095], [0.023, 27, 0.1588], [0.044, 24.16, 0.211], [0.073, 21.98, 0.2644], [0.115, 20.23, 0.3174], [0.169, 18.77, 0.369], [0.248, 17.4, 0.4233], [0.409, 15.7, 0.4968], [0.631, 14.31, 0.5592], [0.925, 13.14, 0.6097], [1.305, 12.14, 0.6485], [1.785, 11.28, 0.6766], [2.38, 10.53, 0.6953], [3.106, 9.87, 0.706], [3.981, 9.29, 0.71], [5.024, 8.77, 0.7088], [6.255, 8.32, 0.7034], [7.697, 7.91, 0.6947], [9.372, 7.55, 0.6838], [11.305, 7.23, 0.6711], [13.522, 6.94, 0.6573], [16.049, 6.69, 0.6428], [18.916, 6.46, 0.6279], [22.153, 6.25, 0.6129], [25.791, 6.07, 0.598], [29.863, 5.9, 0.5833], [34.403, 5.76, 0.569], [39.448, 5.63, 0.5551]];
const CAUS = [[4.642, 0.115], [6.268, 0.285], [7.782, 0.551], [9.044, 0.877], [10.035, 1.219], [10.879, 1.588], [11.501, 1.927], [11.967, 2.247], [12.214, 2.475], [12.331, 2.652], [12.326, 2.786], [12.207, 2.858], [12.018, 2.879]];
// the star of largest mass (0.71 solar masses, 9.15 km): r/R, p/p_c, m/M
const PRO = [[0, 1, 0], [0.033, 0.991, 0.0004], [0.067, 0.9646, 0.0028], [0.1, 0.9223, 0.0093], [0.133, 0.8661, 0.0215], [0.167, 0.799, 0.0406], [0.2, 0.7241, 0.0673], [0.233, 0.6447, 0.1019], [0.267, 0.5639, 0.1442], [0.3, 0.4848, 0.1935], [0.333, 0.4096, 0.2486], [0.367, 0.3402, 0.3083], [0.4, 0.2778, 0.3712], [0.433, 0.223, 0.4358], [0.467, 0.176, 0.5005], [0.5, 0.1366, 0.564], [0.533, 0.1042, 0.6252], [0.567, 0.0781, 0.6831], [0.6, 0.0574, 0.7368], [0.633, 0.0413, 0.7858], [0.667, 0.029, 0.8296], [0.7, 0.0199, 0.8682], [0.733, 0.0132, 0.9013], [0.767, 0.0084, 0.9291], [0.8, 0.0051, 0.9516], [0.833, 0.0029, 0.9693], [0.867, 0.0015, 0.9824], [0.9, 0.0006, 0.9914], [0.933, 0.0002, 0.9969], [0.967, 0, 0.9995], [1, 0, 1]];
const row = (T, q) => { const i = Math.min(T.length - 2, Math.floor(q)), s = q - i; return T[i].map((v, j) => lerp(v, T[i + 1][j], s)); };
const OVX = [0.12, 0.156, 0.192, 0.228, 0.264, 0.3].concat(lin(0.34, 1.6, 21));   // the Fermi momentum at the centre, p_F/(m c), for each row of OV

function drawBuchdahl(root, step, u) {
  // central clock rate against r_s/R: the uniform star is the upper edge of what Buchdahl's theorem allows
  const p = chart(600, 520, [58, 24, 54, 64], [0, 1], [0, 1]), a = step > 0 ? 1 : go(u, 0.7, 0.78), cv = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.5, 0.82), sh = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.36, 0.44), eq = step > 1 ? 1 : go(u, 0.54, 0.6); let o = axes(p, [0, 0.25, 0.5, 0.75, 1], [], '/r/_{s} &#47; /R/', ''); if (step > 0) o += grp(step > 1 ? 1 : go(u, 0.04, 0.12), axes(p, [], [0, 0.5, 1], '', 'rate of the clock at the centre', CLK));
  o += grp(a, area(p, [[8 / 9, 0], [1, 0], [1, 1], [8 / 9, 1]], LIM, 'opacity="0.2"') + line(p, 8 / 9, 0, 8 / 9, 1, LIM, 5) + mth(p.X(8 / 9) - 10, p.Y(0.93), '8/9', LIM, 26, 'end')) + line(p, 1, 0, 1, 1, RSC, 4) + mth(p.X(1) - 8, p.Y(1) - 14, 'horizon', RSC, 21, 'end');
  if (step > 0) {
    const pts = lin(0, 8 / 9 * cv, 60).map(s => [s, cUni(s, 0)]); o += grp(sh, area(p, [[0, 0], ...lin(0, 8 / 9, 60).map(s => [s, cUni(s, 0)])], MAT, 'opacity="0.16"')) + (cv > 0 ? path(p, pts, CLK, 5.5) : '') + grp(step > 1 ? left(u) : sh, text(p.X(0.2), p.Y(0.3), 'all other stars of this kind', MAT, 21, 'start')) + grp(eq, text(p.X(0.55), p.Y(0.86), 'uniform star', CLK, 22, 'start'));
    o += grp(sh, OV.slice(4, 15).map((r, i) => { const s = NS.sun * r[2] / r[1], x = OVX[i + 4]; return dot(p, s, Math.sqrt(1 - s) / Math.sqrt(1 + x * x), MAT, 5, ''); }).join('') + text(p.X(0.1), p.Y(0.6), 'examples', MAT, 19, 'start'));
  }
  if (step < 1 || (step === 1 && u < 0.06)) {   // a star that shrinks until it reaches the limit
    const s = step ? 8 / 9 : keys(u, [[0.26, 0.25], [0.5, 0.5], [0.8, 8 / 9]]), x = 1 / s; o += grp(step ? left(u) : 1, dot(p, s, 0, MAT, 11) + disc(300, 200, Math.min(130, 44 * x), '#3a3370', `stroke="${MAT}" stroke-width="4"`) + disc(300, 200, 44, 'none', `stroke="${RSC}" stroke-width="3" ${DASH}`) + bare(300, 208, '/r/_{s}', RSC, 24));
  }
  if (step === 2) {
    const R = keys(u, [[0.2, 12.4], [0.33, 6.9106], [0.42, 6.9106], [0.52, 6.2]]), s = 2.08 * NS.sun / R, bad = s > 0.8895, cl = go(u, 0.74, 0.8); o += grp(go(u, 0.03, 0.09), line(p, s, 0, s, 1, bad ? LIM : '#ffffff', 4, DASH) + dot(p, s, 0, bad ? LIM : '#ffffff', 11) + mth(p.X(8 / 9) - 12, p.Y(0.74), `/R/ = ${R.toFixed(1)} km`, bad ? LIM : '#ffffff', 23, 'end'));
    o += grp(cl, line(p, 0.708, 0, 0.708, 0.56, C.g, 4) + mth(p.X(0.708), p.Y(0.6), '0.71', C.g, 24));
  }
  put(root, '.fig', svg(600, 520, o)); late(root, step, u);
}

function drawMistake(root, step, u) {
  // free fall of a surface from rest at 3 r_s: the radius against its proper time (r_s/c), and the star itself
  const p = chart(640, 500, [58, 200, 40, 64], [0, 8.2], [0, 3.2]), R0 = 3, tf = Math.PI * R0 ** 1.5 / 2, q = seg(u, 0.5, 0.82), R = fallR(R0, q); let o = axes(p, [0, 2, 4, 6, 8], [0, 1, 2, 3], 'proper time (/r/_{s} &#47; /c/)', '/R/ &#47; /r/_{s}', MAT);
  o += line(p, 0, 1.125, 8.2, 1.125, LIM, 3.5) + line(p, 0, 1, 8.2, 1, RSC, 3.5) + mth(p.X(0) + 10, p.Y(1.125) - 10, '9/8', LIM, 23, 'start') + mth(p.X(0) + 10, p.Y(1) + 26, '/r/_{s}', RSC, 24, 'start');
  o += path(p, lin(0, q, 90).map(t => [t * tf, fallR(R0, t)]), MAT, 6) + dot(p, q * tf, R, '#ffffff', 9);
  const cx = 540, cy = 230, k = 30; o += (R < 1 ? disc(cx, cy, k, '#05060a') : '') + disc(cx, cy, R * k, '#4a4194', `stroke="${MAT}" stroke-width="3"`) + disc(cx, cy, 1.125 * k + 3, 'none', `stroke="${LIM}" stroke-width="2.5"`) + disc(cx, cy, k, 'none', `stroke="${RSC}" stroke-width="2.5"`);
  o += text(cx, 356, 'free fall,', C.ink3, 19) + text(cx, 380, 'no pressure', C.ink3, 19); put(root, '.fig', svg(640, 500, o)); late(root, step, u);
}

/** A cold gas of free neutrons, x = p_F / m c: energy density and pressure, both in units of m^4 c^5 / (8 pi^2 hbar^3). */
const eosN = x => { const e = Math.sqrt(1 + x * x), l = Math.asinh(x); return [x * (2 * x * x + 1) * e - l, x * (2 * x * x / 3 - 1) * e + l]; };
function drawMax(root, step, u) {
  const p = chart(560, 520, [58, 20, 54, 64], [4, 20], [0, 3.2]), IM = 14.25; let o = axes(p, [4, 8, 12, 16, 20], [0, 1, 2, 3], '/R/ (km)', '/M/ (solar masses)', MAT), a = [];
  const q = step < 1 ? IM : step > 1 ? IM : u < 0.1 ? lerp(IM, 5, go(u, 0, 0.1)) : keys(u, [[0.1, 5], [0.42, IM], [0.64, IM], [0.92, 26]]), now = row(OV, q), top = OV.slice(5, 15).map(r => [r[1], r[2]]).concat([[9.15, 0.7102]]), low = [[9.15, 0.7102]].concat(OV.slice(15).map(r => [r[1], r[2]]));
  const sofar = T => { const e = []; for (let i = 5; i <= Math.floor(q); i++) e.push([OV[i][1], OV[i][2]]); e.push([now[1], now[2]]); return e; };
  if (step === 1) { const e = sofar(); if (u > 0.1) o += path(p, e.filter((r, i) => i + 5 <= 14.26), MAT, 6) + (q > 14.25 ? path(p, [[9.16, 0.7101], ...e.filter((r, i) => i + 5 > 14.26)], LIM, 5, DASH) : ''); }
  if (step > 1) o += path(p, top, MAT, 6) + path(p, low, LIM, 4, DASH);
  const pr = step < 1 ? seg(u, 0.42, 0.58) : 1, on = step < 1 ? go(u, 0.61, 0.66) : 1;
  if (step < 2) o += grp(on, line(p, now[1], 0, now[1], now[2], C.ink3, 2, DASH) + line(p, 4, now[2], now[1], now[2], C.ink3, 2, DASH) + dot(p, now[1], now[2], '#ffffff', 11));
  if (step > 0) o += grp(step > 1 ? 1 : go(u, 0.42, 0.48), line(p, 4, 0.71, 20, 0.71, C.ink3, 1.6, DASH) + mth(p.X(19.8), p.Y(0.71) - 12, '0.71', '#ffffff', 25, 'end'));
  if (step > 0) o += grp(step > 1 ? 1 : go(u, 0.36, 0.42), text(p.X(16.4), p.Y(0.5) + 34, 'free neutrons', MAT, 21));
  if (step > 1) {
    const b = go(u, 0.04, 0.12), c = go(u, 0.84, 0.9), d = go(u, 0.66, 0.76); o += grp(c, area(p, [[4, 2], [20, 2], [20, 3], [4, 3]], RSC, 'opacity="0.18"') + text(p.X(6.7), p.Y(2.42), 'the maximum', RSC, 22) + text(p.X(6.7), p.Y(2.42) + 26, 'lies here', RSC, 22)) + grp(b, line(p, 11.4, 2.08, 13.7, 2.08, C.g, 5) + line(p, 12.4, 2.01, 12.4, 2.15, C.g, 5) + dot(p, 12.4, 2.08, C.g, 9) + text(p.X(14.4), p.Y(2.08) + 26, 'pulsar J0740', C.g, 20, 'start'));
    o += grp(d, path(p, smooth(CAUS), '#6fd3e8', 4) + text(p.X(12.9), p.Y(2.6), 'the stiffest matter', '#6fd3e8', 21, 'start'));
  }
  let g = ''; if (step < 1) {   // the integration outwards
    const v = chart(540, 262, [40, 20, 40, 46], [0, 1], [0, 1]), n = Math.max(1, Math.round(pr * 30)); e = 1 - go(u, 0.32, 0.36), es = lin(0, seg(u, 0.1, 0.24), 30).map(x => [eosN(0.835 * x ** 0.4)[0] / eosN(0.835)[0], eosN(0.835 * x ** 0.4)[1] / eosN(0.835)[1]]); g = axes(v, [], [], '', 'pressure /p/', PRS) + grp(e, path(v, es, PRS, 5) + mth(v.X(0.5), v.Y(0) + 34, 'density /ρ/', C.ink2, 23) + grp(go(u, 0.2, 0.25), text(v.X(0.28), v.Y(0.62), 'equation of state', PRS, 22))) + grp(go(u, 0.36, 0.4), mth(v.X(0.5), v.Y(0) + 34, '/r/', C.ink2, 23) + dot(v, 0, 1, PRS, 9)) + (pr > 0 ? path(v, PRO.slice(0, n + 1), PRS, 5) + path(v, PRO.slice(0, n + 1).map(r => [r[0], r[2]]), MAT, 5) : '') + grp(go(u, 0.55, 0.6), mth(v.X(0.93), v.Y(0.8), '/m/(/r/)', MAT, 23, 'end') + dot(v, 1, 0, '#ffffff', 8) + mth(v.X(1) - 4, v.Y(0) + 34, '/R/', '#ffffff', 24)); }
  figs(root, svg(560, 520, o), g ? svg(540, 262, g) : ''); const idle = step < 1 && u < 0.61; say(root, '.r-d', step < 1 && u < 0.36 ? '–' : now[0] < 0.2 ? now[0].toFixed(2) : now[0].toFixed(1)); say(root, '.r-r', idle ? '–' : now[1].toFixed(1) + ' km'); say(root, '.r-m', idle ? '–' : now[2].toFixed(2)); root.querySelector('.r-m').style.color = step === 1 && q > 14.6 ? LIM : MAT; late(root, step, u);
}

function drawQuestion(root, step, u) {
  // the same light at the surface and far away: four times the wavelength
  const wv = (y, l, c, sh) => path(PX, lin(150, 520, 240).map(x => [x, y + 26 * Math.sin(TAU * (x / l - sh))]), c, 4), t = 6 * (step + u); let o = disc(20, 130, 90, '#3a3370', `stroke="${MAT}" stroke-width="4"`) + wv(130, 25, C.y, t * 1.2) + text(335, 78, 'at the surface', C.ink2, 21) + wv(290, 100, C.r, t * 0.3) + text(335, 236, 'far away', C.ink2, 21);
  if (step > 0) { const p = { X: x => 60 + x * 420, Y: y => 440 - y }, a = go(u, 0.36, 0.42), s = lerp(0, 15 / 16, go(u, 0.42, 0.56)); o += grp(a, line(p, 0, 0, 1, 0, '#4a5268', 3) + line(p, 8 / 9, 0, 1, 0, LIM, 10) + line(p, 8 / 9, -14, 8 / 9, 26, LIM, 4) + line(p, 1, -14, 1, 26, RSC, 4) + mth(p.X(8 / 9) - 8, p.Y(26) - 2, '8/9', LIM, 24, 'end') + mth(p.X(1) + 14, p.Y(0) + 8, '1', RSC, 24, 'start') + mth(p.X(0) - 14, p.Y(0) + 8, '0', C.ink2, 22, 'end') + dot(p, s, 0, '#ffffff', 10) + mth(p.X(s), p.Y(0) + 42, s > 0.93 ? '15/16' : '', '#ffffff', 25)); }
  put(root, '.fig', svg(560, 490, o)); late(root, step, u);
}

function drawSum(root, step, u) {
  const rs = lerp(0.35, 0.86, 0.5 - 0.5 * Math.cos((step + u) * TAU / 3 * 2)), A = space(220, 388, 84, (step + u) * 0.5, 26 * RAD);
  put(root, '.fig', svg(440, 500, bowl(A, 1, rs, 2.5, { rings: 10, spokes: 24, cin: '#7a6fe0', cout: '#4a5290', wd: 1.8 }) + text(220, 478, 'space at one moment', C.ink3, 19))); late(root, step, u);
}

const ca = s => col(CLK, s), cb = s => col(RUL, s), cp = s => col(PRS, s), cr = s => col(RSC, s), cm = s => col(MAT, s);
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(5, 'Spherical stars<br>and black holes', 'How small can a star be?', 'General Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'One of the heaviest known pulsars has twice the mass of the Sun, in a ball of about twelve kilometres radius. Its Schwarzschild radius is six kilometres. Could it stand still at six point two, just outside? The answer is no, and we need to know very little about its matter.' }],
  },
  {
    id: 'metric', chapter: 'What symmetry leaves', draw: drawMetric,
    html: head(1, 'What symmetry leaves free') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1"><div data-at="0:0.71">${card('The areal radius', M(R`\text{area} = 4\pi r^2`) + `<p class="center" data-at="0:0.85">${m('r')} tells us an area, not a distance.</p>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.18">${card('Static', `<p>Nothing depends on ${m('t')}, and ${m(R`t \to -t`)} changes nothing.</p>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.48"><p class="center">no ${m(R`dt\,dr`)}, no ${m(R`dt\,d\theta`)}, no ${m(R`dt\,d\phi`)}</p></div><div data-at="1:0.74"><p class="center" style="margin-top:12px">no ${m(R`dr\,d\theta`)}, no ${m(R`dr\,d\phi`)}</p></div></div>
        <div data-s="2" data-gone>${M(R`\begin{aligned} ds^2 = &-e^{2${ca(R`\alpha(r)`)}}c^2dt^2 + e^{2${cb(R`\beta(r)`)}}dr^2\\ &+ r^2(d\theta^2 + \sin^2\!\theta\,d\phi^2)\end{aligned}`, 25)}</div>
        <div data-s="2" data-gone><div class="two"><div data-at="2:0.34">${card('Time', M(R`d\tau = e^{${ca(R`\alpha`)}}\,dt`))}</div><div data-at="2:0.78">${card('Space', M(R`d\ell = e^{${cb(R`\beta`)}}\,dr`))}</div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'What does symmetry tell us? In a spherically symmetric spacetime, every event lies on a sphere whose points are all equivalent. Measure its area, and write it as four pi r squared. This defines r. So r measures an area, not the distance to a centre.' },
      { anim: true, say: 'Here are the components of the metric. Let the field be static: it does not change with time, and reversing time makes no difference. Then no term can mix time with space. A term with d r and an angle would pick out a direction on the sphere, so it goes too. The angles keep the metric of an ordinary sphere.' },
      { anim: true, say: 'Two functions of r are left. Alpha belongs to time: a clock at rest advances by e to the alpha times d t. Beta belongs to space: a ruler between two neighbouring spheres measures e to the beta times d r.' },
    ],
  },
  {
    id: 'vacuum', chapter: 'Empty space', draw: drawVacuum,
    html: head(2, 'Empty space: the Schwarzschild metric') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.18">${M(R`R_{\mu\nu} = 0`, 30)}</div>
        <div data-u="2"><div data-at="0:0.44">${card(`First: ${mt(R`R^r{}_r - R^0{}_0 = 0`)}`, M(R`${ca(R`\alpha'`)} + ${cb(R`\beta'`)} = 0`) + `<div data-at="0:0.7">${M(R`${ca(R`\alpha`)} = -${cb(R`\beta`)}`)}</div>`)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.08">${card(`Second: ${mt(R`R_{\theta\theta} = 0`)}`, M(R`\bigl(r\,e^{-2${cb(R`\beta`)}}\bigr)' = 1`) + `<div data-at="1:0.37">${M(R`r\,e^{-2${cb(R`\beta`)}} = r - ${cr('r_s')}`)}</div>`)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.18">${M(R`${cr('r_s')} = \frac{2GM}{c^2}`)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.31">${card('Schwarzschild', M(R`ds^2 = -\Bigl(1 - \frac{${cr('r_s')}}{r}\Bigr)c^2dt^2 + \frac{dr^2}{1 - ${cr('r_s')}/r} + r^2d\Omega^2`, 21.5) + `<p class="small soft center">${m(R`d\Omega^2 = d\theta^2 + \sin^2\!\theta\,d\phi^2`)}</p>`, 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.86">${M(R`1 + z = \frac{1}{\sqrt{1 - ${cr('r_s')}/r}}`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Outside the star there is no matter, so the Ricci tensor is zero. The lesson page computes it. One equation says that alpha plus beta does not change with r. With a suitable unit of t, the sum is zero. So the two factors multiply to one.' },
      { anim: true, say: 'A second equation says that r times e to the minus two beta has slope one. So it is r minus a constant, which we call r s. We can only shift this line. With r s zero, spacetime is flat.' },
      { anim: true, say: 'Far away, gravity must agree with Newton. So r s is two G M over c squared. This is the Schwarzschild metric. Compared with a clock far away, a clock at rest runs slow by the square root of one minus r s over r. At two r s, this is zero point seven one. And its light arrives far away with its frequency lowered by the same factor.' },
    ],
  },
  {
    id: 'ruler', chapter: 'Area, not distance', draw: drawRuler,
    html: head(2, 'What r means: area, not distance') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.23">${card('An embedding diagram', `<p>The plane ${m(R`\theta = 90^\circ`)} outside ${m('r_s')}, at one moment of ${m('t')}: space, not spacetime.</p>`, 'thm')}</div>
        <div data-u="1"><div data-at="0:0.5"><p class="center"><b style="color:${RUL}">Along the surface:</b> real distances.</p></div><div data-at="0:0.69"><p class="center" style="margin-top:10px"><b>The height:</b> no physical meaning.</p></div></div>
        <div data-s="1" data-gone class="readout"><div><span>difference of the ${m('r')} values</span><b data-at="1:0.32">1.00 ${m('r_s')}</b></div><div><span>measured with a ruler</span><b style="color:${RUL}"><span class="r-l"></span>${m('r_s')}</b></div></div>
        <div data-s="1" data-gone><div data-at="1:0.72">${M(R`\int_{r_s}^{2r_s}\!\frac{dr}{\sqrt{1 - r_s/r}} = 2.30\,r_s`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Suppose all the mass is inside r s. This surface shows the plane of the equator outside r s, at one moment of t. Distances along the surface are the real distances. The height has no physical meaning. And it is a picture of space, not of spacetime.' },
      { anim: true, say: 'Take the two spheres at two r s and at r s. Their values of r differ by one r s. But walk from one to the other with a ruler, and you measure two point three r s. So never read a difference in r as a distance.' },
    ],
  },
  {
    id: 'birkhoff', chapter: 'Birkhoff\u2019s theorem', draw: drawBirkhoff,
    html: head(2, 'Birkhoff’s theorem') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="2"><div data-at="0:0.14">${card('Birkhoff', `<p>Empty and spherically symmetric: then the metric is Schwarzschild’s, with a constant ${m(cr('r_s'))}. Where ${m(`r > ${cr('r_s')}`)}, it is static.</p>`, 'thm')}</div></div>
        <div data-u="2"><div data-at="0:0.46">${M(R`R_{0r} = \frac{2}{r}\,\frac{\partial\beta}{\partial x^0} = 0`)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.33">${card('Spherical collapse', '<p>The orbit outside stays the same.</p><p data-at="1:0.52">No gravitational waves.</p>', 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'We assumed a static field. Birkhoff’s theorem says that we did not have to. Let the star pulsate, but keep it spherical. In the empty space outside, one more component of the Ricci tensor says that beta cannot change with time. So the metric is still Schwarzschild’s, with the same constant. The surface only covers and uncovers parts of the same curve.' },
      { anim: true, say: 'Now let it collapse, still spherical, and without losing any energy. The planet stays on the same orbit. Spherical motion sends out no gravitational waves. What remains is a black hole, with the same metric outside.' },
    ],
  },
  {
    id: 'mass', chapter: 'Mass and binding energy', draw: drawMass,
    html: head(3, 'Inside a star: mass and binding energy') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-u="1"><div data-at="0:0.36">${card('The mass function', M(R`e^{-2${cb(R`\beta`)}} = 1 - \frac{2G\,${cm('m(r)')}}{c^2r}`) + `<div data-at="0:0.54">${M(R`${cm('m(r)')} = \int_0^r 4\pi r'^2\rho\,dr'`)}<p class="small soft center">${m(R`\rho c^2`)}: energy density, measured by the fluid</p></div>`, 'thm')}</div></div>
        <div data-s="1" data-gone>${M(R`${cm('M')} = \int_0^R 4\pi r^2\rho\,dr`)}<div data-at="1:0.5">${M(R`${cb(R`M_{\text{p}}`)} = \int_0^R 4\pi r^2\rho\;${cb(R`e^{\beta}`)}\,dr \;>\; ${cm('M')}`)}</div></div>
        <p class="center soft small">uniform star, ${m(R`M = 1.40\,M_\odot`)}, ${m(R`R = 12.0\,\text{km}`)}</p>
        <div class="readout"><div><span>${m('m(r)')} in solar masses</span><b class="r-m" style="color:${MAT};font-size:30px"></b></div><div data-s="1"><span>sum of the parts</span><b class="r-p" style="color:${RUL};font-size:30px"></b></div></div>
        <div data-s="2"><div data-at="2:0.24">${card('Binding energy', M(R`(M_{\text{p}} - M)\,c^2 = ${col(C.g, R`0.18\,M_\odot c^2`)} = 3.2 \times 10^{46}\,\text{J}`, 23), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now we go into the star. Take a fluid at rest, with density rho. Einstein’s equation gives beta from a mass function, m of r: the integral of four pi r squared rho. At the surface, m is the total mass M, which rules the orbits outside.' },
      { anim: true, say: 'This looks like Newton’s formula, but be careful. The true volume of a layer is larger, because its thickness is e to the beta times d r. Add up the pieces with their true volumes. For this neutron star, with uniform density, the sum is thirteen per cent larger than M.' },
      { anim: true, say: 'So the star has less mass than the sum of its parts. The difference is the gravitational binding energy. Here it is zero point one eight solar masses, times c squared. An energy of this order leaves when such a star is born, nearly all of it as neutrinos.' },
    ],
  },
  {
    id: 'tov', chapter: 'Pressure against gravity', draw: drawTov,
    html: head(3, 'Pressure against gravity') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:20px">
        <div data-at="0:0.7">${card('Newton', M(R`\frac{dp}{dr} = -\frac{G\,m\,\rho}{r^2}`))}</div>
        <div data-s="1"><div data-at="1:0.04">${card('Tolman, Oppenheimer, Volkoff', M(R`\frac{dp}{dr} = -\frac{G\,\bigl(m + ${cp(R`4\pi r^3p/c^2`)}\bigr)\bigl(\rho + ${col(C.o, 'p/c^2')}\bigr)}{r^2\,\bigl(${col('#6fd3e8', R`1 - 2Gm/(c^2r)`)}\bigr)}`, 25), 'thm')}</div></div>
        <div data-s="2"><div data-at="2:0.7">${card('Two roles', '<p>Pressure holds the star up. It also adds to the gravity that pulls it down.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What holds a star up? Pressure. Each layer is pressed from below more strongly than from above, and the difference carries its weight. In Newton’s theory, the pressure falls outwards at the rate G m rho over r squared.' },
      { anim: true, say: 'General relativity changes this in three places. The pressure adds to the density of the layer. It also adds to the mass that pulls. And the geometry of space makes the gradient steeper still. This is the equation of Tolman, Oppenheimer and Volkoff. Halfway out in our star, the three factors together give one point five six.' },
      { anim: true, say: 'Start at the surface, where the pressure is zero, and integrate inwards. At the centre, Newton asks for three times ten to the thirty-three pascals. General relativity asks for four point six. Pressure holds the star up. But in relativity, it also helps to pull the star down.' },
    ],
  },
  {
    id: 'uniform', chapter: 'Squeezing a star', draw: drawUniform,
    html: head(4, 'Squeezing a star of uniform density') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div class="fig"></div>
        <div class="readout" style="grid-template-columns:repeat(3,1fr)">${box(m(R`R/r_s`), 'r-x', MAT)}${box(`central ${m(R`p/\rho c^2`)}`, 'r-p', PRS)}${box('central clock', 'r-c', CLK)}</div>
        <div data-at="0:0.42">${M(R`\frac{${cp('p_c')}}{\rho c^2} = \frac{1 - Y}{3Y - 1}, \qquad Y = \sqrt{1 - \frac{r_s}{R}}`, 24)}</div>
        <div data-s="1"><p class="center" data-at="1:0.2" style="color:${LIM}">infinite at ${m(R`Y = \tfrac13`)}, that is ${m(R`R = \tfrac98\,r_s`)}</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Now squeeze this star. Keep the mass, keep the density uniform, and make the radius smaller. The pressure at the centre rises, faster and faster, and the clock there runs slower. At one and a quarter r s, the pressure there is already one point six times rho c squared.' },
      { anim: true, say: 'At nine eighths of r s, the formula asks for infinite pressure, and the clock at the centre stops. The star is still larger than its horizon would be. But no finite pressure can hold it up.' },
    ],
  },
  {
    id: 'buchdahl', chapter: 'Buchdahl\u2019s bound', draw: drawBuchdahl,
    html: head(4, 'Buchdahl’s bound') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.28">${card('Buchdahl’s theorem, 1959', `<p>Static spherical fluid star, regular inside, equal pressure in all directions; ${m(R`\rho \ge 0`)}, not increasing outwards:</p><div data-at="0:0.72">${M(R`R > \tfrac98\,r_s, \qquad \frac{r_s}{R} < ${col(LIM, R`\tfrac89`)}`)}</div>`, 'thm')}</div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.6">${M(R`e^{\alpha(0)} \le \tfrac12(3Y - 1), \qquad Y = \sqrt{1 - \frac{r_s}{R}}`, 24)}</div></div>
        <div data-s="2" data-gone>${card('PSR J0740+6620', M(R`M = 2.08\,M_\odot, \qquad r_s = 6.14\,\text{km}`, 24) + `<div data-at="2:0.3">${M(R`\tfrac98\,r_s = ${col(LIM, R`6.91\,\text{km}`)}`)}</div>`)}</div>
        <div data-s="2" data-gone><p class="center" data-at="2:0.68">Stable, sound not faster than light: ${m(R`r_s/R < 0.71`)}</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Is this only a problem of uniform stars? No. In 1959, Hans Buchdahl proved it for static, spherical stars made of a perfect fluid, if the density is not negative and does not increase outwards. Their radius is larger than nine eighths of r s. No other property of the fluid matters.' },
      { anim: true, say: 'The proof looks at the clock at the centre. In a static star, it must run. Among such stars with the same mass and radius, the uniform one has the fastest central clock. And at nine eighths of r s, even this clock has stopped. The steps are on the lesson page.' },
      { anim: true, say: 'Back to our pulsar. Its radius is about twelve kilometres. The limit is six point nine. So at six point two, no star of this kind can stand still. If sound is not faster than light, stable stars stop even earlier, where r s over R is zero point seven one.' },
    ],
  },
  {
    id: 'mistake', chapter: 'A common mistake', draw: drawMistake,
    html: head(4, 'A common mistake') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.06">${card('Wrong', `<p>Nothing can be smaller than ${m(R`\tfrac98\,r_s`)}.</p>`, 'bad')}</div>
        <div data-at="0:0.33">${card('Right', `<p>A static star of this kind cannot be smaller.</p><p data-at="0:0.52" style="margin-top:8px">A collapsing star passes through, but it cannot stop there.</p>`, 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'A common mistake is to say that nothing can be smaller than nine eighths of r s. But the theorem is about static stars. A collapsing star falls through this radius, and then through r s, without stopping. But it cannot come to rest there.' },
    ],
  },
  {
    id: 'maximum', chapter: 'The maximum mass', draw: drawMax,
    html: head(4, 'The maximum mass of a neutron star') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-u="1" class="fig"></div>
        <div data-u="2"><div class="readout" style="grid-template-columns:repeat(3,1fr)">${box(`${m(R`\rho_c`)}, ${m(R`10^{18}\,\text{kg/m}^3`)}`, 'r-d', C.ink, false, 27)}${box(m('R'), 'r-r', C.ink, false, 27)}${box('solar masses', 'r-m', MAT, false, 27)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.36">${card('Free neutrons', M(R`M_{\max} = 0.71\,M_\odot`), 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.66">${card('Beyond the maximum', '<p>Unstable: squeezed a little, the star goes on collapsing.</p>', 'bad')}</div></div>
        <div data-s="2" data-gone>${card('Measured: PSR J0740+6620', M(R`2.08 \pm 0.07\,M_\odot`), 'ok')}</div>
        <div data-s="2" data-gone><div data-at="2:0.82">${card('Upper limit', `<p>about ${m(R`3\,M_\odot`)} without rotation, if nuclear matter is understood up to twice its normal density, and sound above that is not faster than light</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now real matter. We need its equation of state: the pressure at each density. Choose a density at the centre, and integrate outwards until the pressure is zero. This gives one star. Oppenheimer and Volkoff did this in 1939, for a cold gas of free neutrons.' },
      { anim: true, say: 'Raise the central density. At first the mass grows. At zero point seven one solar masses it reaches a maximum. Beyond it, the stars are unstable: squeeze one a little, and it goes on collapsing.' },
      { anim: true, say: 'But pulsars of about two solar masses have been measured. So real neutron matter is stiffer than free neutrons. How stiff is not well known. But trust nuclear physics up to twice the density of a nucleus. Above that, let sound be no faster than light. Then, without rotation, a star has at most about three solar masses.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Question', `<p>Light arrives with redshift ${m('z = 3')}, caused by gravity alone. Can it come from the surface of a static fluid star, whose density does not increase outwards?</p>`)}
        <div data-s="1"><div style="display:flex;justify-content:center;gap:36px;align-items:center"><div data-at="1:0.06">${M(R`\frac{1}{\sqrt{1 - r_s/R}} = 1 + z = 4`, 24)}</div><div data-at="1:0.22">${M(R`1 - \frac{r_s}{R} = \frac{1}{16}`, 24)}</div></div></div>
        <div data-s="1"><div data-at="1:0.6">${card('No', M(R`\frac{r_s}{R} = \frac{15}{16} > \frac89`) + `<p class="center" data-at="1:0.82">The theorem allows only ${m('z < 2')}.</p>`, 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. Light from a distant object arrives with a redshift of three. Can it come from the surface of a static fluid star, whose density does not increase outwards? Only the gravity of the star causes the redshift. Pause the video to try it.' },
      { anim: true, say: 'One plus the redshift is four. So one minus r s over R is one sixteenth, and r s over R is fifteen sixteenths. That is more than eight ninths, so the answer is no. The theorem allows only redshifts below two.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(5, 'Summary') + `<div class="cols"><div class="col" style="width:440px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card">${M(R`-g_{00} = \frac{1}{g_{rr}} = 1 - \frac{r_s}{r}, \qquad r_s = \frac{2GM}{c^2}`, 24)}<p>Outside any spherical body, even if it collapses.</p></div>
        <div data-s="1" class="card">${M(R`M < M_{\text{p}}, \qquad R > \tfrac98\,r_s`, 26)}<p>Static fluid star, density not increasing outwards.</p></div>
        <div data-s="2" class="card">${M(R`2\,M_\odot \;\lesssim\; M_{\max} \;\lesssim\; 3\,M_\odot`, 26)}<p>Below: a measured pulsar. Above: sound not faster than light.</p><p>Next: what a traveller meets at ${m('r_s')}.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. In empty space, spherical symmetry leaves only one constant, the mass. The metric is Schwarzschild’s, even if the star pulsates or collapses, as long as it stays spherical. And r measures area, not distance.' },
      { anim: true, say: 'A star has less mass than the sum of its parts, and pressure adds to gravity. A static fluid star, with density not increasing outwards, is larger than nine eighths of its Schwarzschild radius.' },
      { anim: true, say: 'And neutron stars have a maximum mass: at least the two solar masses that we have measured, and at most about three. A heavier one collapses, and its surface falls through r s. What does a traveller find there? That is the next chapter: horizons. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/general-relativity/spherical-spacetimes'] = { scenes: SCENES, ...{"duration":517.433,"steps":[{"scene":0,"step":0,"start":0.0,"end":16.6333},{"scene":1,"step":0,"start":16.6333,"end":33.0},{"scene":1,"step":1,"start":33.0,"end":52.0},{"scene":1,"step":2,"start":52.0,"end":65.8333},{"scene":2,"step":0,"start":65.8333,"end":82.7},{"scene":2,"step":1,"start":82.7,"end":96.4333},{"scene":2,"step":2,"start":96.4333,"end":119.7667},{"scene":3,"step":0,"start":119.7667,"end":136.6333},{"scene":3,"step":1,"start":136.6333,"end":151.6333},{"scene":4,"step":0,"start":151.6333,"end":173.8333},{"scene":4,"step":1,"start":173.8333,"end":188.3333},{"scene":5,"step":0,"start":188.3333,"end":204.2333},{"scene":5,"step":1,"start":204.2333,"end":221.0333},{"scene":5,"step":2,"start":221.0333,"end":237.1333},{"scene":6,"step":0,"start":237.1333,"end":250.6333},{"scene":6,"step":1,"start":250.6333,"end":271.7333},{"scene":6,"step":2,"start":271.7333,"end":290.3667},{"scene":7,"step":0,"start":290.3667,"end":307.1667},{"scene":7,"step":1,"start":307.1667,"end":319.0667},{"scene":8,"step":0,"start":319.0667,"end":338.6667},{"scene":8,"step":1,"start":338.6667,"end":355.7333},{"scene":8,"step":2,"start":355.7333,"end":374.1333},{"scene":9,"step":0,"start":374.1333,"end":389.1667},{"scene":10,"step":0,"start":389.1667,"end":406.8667},{"scene":10,"step":1,"start":406.8667,"end":420.0667},{"scene":10,"step":2,"start":420.0667,"end":441.5333},{"scene":11,"step":0,"start":441.5333,"end":457.8},{"scene":11,"step":1,"start":457.8,"end":472.8667},{"scene":12,"step":0,"start":472.8667,"end":487.7667},{"scene":12,"step":1,"start":487.7667,"end":498.6333},{"scene":12,"step":2,"start":498.6333,"end":517.4333}],"cues":[[0.3,6.15,"One of the heaviest known pulsars has twice the mass of the Sun, in a ball of about twelve kilometres radius."],[6.15,9.26,"Its Schwarzschild radius is six kilometres."],[9.26,12.83,"Could it stand still at six point two, just outside?"],[12.83,16.63,"The answer is no, and we need to know very little about its matter."],[16.93,18.99,"What does symmetry tell us?"],[18.99,24.52,"In a spherically symmetric spacetime, every event lies on a sphere whose points are all equivalent."],[24.52,28.2,"Measure its area, and write it as four pi r squared."],[28.2,29.98,"This defines r."],[29.98,33.0,"So r measures an area, not the distance to a centre."],[33.3,35.71,"Here are the components of the metric."],[35.71,41.3,"Let the field be static: it does not change with time, and reversing time makes no difference."],[41.3,44.13,"Then no term can mix time with space."],[44.13,49.22,"A term with d r and an angle would pick out a direction on the sphere, so it goes too."],[49.22,52.0,"The angles keep the metric of an ordinary sphere."],[52.3,54.66,"Two functions of r are left."],[54.66,59.93,"Alpha belongs to time: a clock at rest advances by e to the alpha times d t."],[59.93,65.83,"Beta belongs to space: a ruler between two neighbouring spheres measures e to the beta times d r."],[66.13,70.48,"Outside the star there is no matter, so the Ricci tensor is zero."],[70.48,72.83,"The lesson page computes it."],[72.83,76.79,"One equation says that alpha plus beta does not change with r."],[76.79,80.2,"With a suitable unit of t, the sum is zero."],[80.2,82.7,"So the two factors multiply to one."],[83.0,87.54,"A second equation says that r times e to the minus two beta has slope one."],[87.54,91.25,"So it is r minus a constant, which we call r s."],[91.25,93.55,"We can only shift this line."],[93.55,96.43,"With r s zero, spacetime is flat."],[96.73,99.97,"Far away, gravity must agree with Newton."],[99.97,103.53,"So r s is two G M over c squared."],[103.53,105.82,"This is the Schwarzschild metric."],[105.82,112.02,"Compared with a clock far away, a clock at rest runs slow by the square root of one minus r s over r."],[112.02,115.49,"At two r s, this is zero point seven one."],[115.49,119.77,"And its light arrives far away with its frequency lowered by the same factor."],[120.07,123.02,"Suppose all the mass is inside r s."],[123.02,127.99,"This surface shows the plane of the equator outside r s, at one moment of t."],[127.99,131.31,"Distances along the surface are the real distances."],[131.31,133.72,"The height has no physical meaning."],[133.72,136.63,"And it is a picture of space, not of spacetime."],[136.93,140.51,"Take the two spheres at two r s and at r s."],[140.51,143.67,"Their values of r differ by one r s."],[143.67,148.57,"But walk from one to the other with a ruler, and you measure two point three r s."],[148.57,151.63,"So never read a difference in r as a distance."],[151.93,154.23,"We assumed a static field."],[154.23,157.39,"Birkhoff’s theorem says that we did not have to."],[157.39,160.43,"Let the star pulsate, but keep it spherical."],[160.43,166.44,"In the empty space outside, one more component of the Ricci tensor says that beta cannot change with time."],[166.44,170.36,"So the metric is still Schwarzschild’s, with the same constant."],[170.36,173.83,"The surface only covers and uncovers parts of the same curve."],[174.13,178.4,"Now let it collapse, still spherical, and without losing any energy."],[178.4,180.96,"The planet stays on the same orbit."],[180.96,184.65,"Spherical motion sends out no gravitational waves."],[184.65,188.33,"What remains is a black hole, with the same metric outside."],[188.63,190.74,"Now we go into the star."],[190.74,193.77,"Take a fluid at rest, with density rho."],[193.77,200.02,"Einstein’s equation gives beta from a mass function, m of r: the integral of four pi r squared rho."],[200.02,204.23,"At the surface, m is the total mass M, which rules the orbits outside."],[204.53,207.82,"This looks like Newton’s formula, but be careful."],[207.82,213.14,"The true volume of a layer is larger, because its thickness is e to the beta times d r."],[213.14,215.94,"Add up the pieces with their true volumes."],[215.94,221.03,"For this neutron star, with uniform density, the sum is thirteen per cent larger than M."],[221.33,224.63,"So the star has less mass than the sum of its parts."],[224.63,227.67,"The difference is the gravitational binding energy."],[227.67,232.0,"Here it is zero point one eight solar masses, times c squared."],[232.0,237.13,"An energy of this order leaves when such a star is born, nearly all of it as neutrinos."],[237.43,239.33,"What holds a star up?"],[239.33,240.58,"Pressure."],[240.58,245.79,"Each layer is pressed from below more strongly than from above, and the difference carries its weight."],[245.79,250.63,"In Newton’s theory, the pressure falls outwards at the rate G m rho over r squared."],[250.93,254.38,"General relativity changes this in three places."],[254.38,257.18,"The pressure adds to the density of the layer."],[257.18,259.8,"It also adds to the mass that pulls."],[259.8,263.43,"And the geometry of space makes the gradient steeper still."],[263.43,267.19,"This is the equation of Tolman, Oppenheimer and Volkoff."],[267.19,271.73,"Halfway out in our star, the three factors together give one point five six."],[272.03,276.41,"Start at the surface, where the pressure is zero, and integrate inwards."],[276.41,281.09,"At the centre, Newton asks for three times ten to the thirty-three pascals."],[281.09,284.51,"General relativity asks for four point six."],[284.51,286.66,"Pressure holds the star up."],[286.66,290.37,"But in relativity, it also helps to pull the star down."],[290.67,292.7,"Now squeeze this star."],[292.7,297.06,"Keep the mass, keep the density uniform, and make the radius smaller."],[297.06,301.85,"The pressure at the centre rises, faster and faster, and the clock there runs slower."],[301.85,307.17,"At one and a quarter r s, the pressure there is already one point six times rho c squared."],[307.47,313.18,"At nine eighths of r s, the formula asks for infinite pressure, and the clock at the centre stops."],[313.18,316.42,"The star is still larger than its horizon would be."],[316.42,319.07,"But no finite pressure can hold it up."],[319.37,322.33,"Is this only a problem of uniform stars?"],[322.33,323.48,"No."],[323.48,332.77,"In 1959, Hans Buchdahl proved it for static, spherical stars made of a perfect fluid, if the density is not negative and does not increase outwards."],[332.77,336.22,"Their radius is larger than nine eighths of r s."],[336.22,338.67,"No other property of the fluid matters."],[338.97,341.53,"The proof looks at the clock at the centre."],[341.53,344.31,"In a static star, it must run."],[344.31,349.93,"Among such stars with the same mass and radius, the uniform one has the fastest central clock."],[349.93,353.62,"And at nine eighths of r s, even this clock has stopped."],[353.62,355.73,"The steps are on the lesson page."],[356.03,357.88,"Back to our pulsar."],[357.88,360.8,"Its radius is about twelve kilometres."],[360.8,363.15,"The limit is six point nine."],[363.15,367.31,"So at six point two, no star of this kind can stand still."],[367.31,374.13,"If sound is not faster than light, stable stars stop even earlier, where r s over R is zero point seven one."],[374.43,378.96,"A common mistake is to say that nothing can be smaller than nine eighths of r s."],[378.96,381.8,"But the theorem is about static stars."],[381.8,387.04,"A collapsing star falls through this radius, and then through r s, without stopping."],[387.04,389.17,"But it cannot come to rest there."],[389.47,391.14,"Now real matter."],[391.14,394.94,"We need its equation of state: the pressure at each density."],[394.94,399.69,"Choose a density at the centre, and integrate outwards until the pressure is zero."],[399.69,401.67,"This gives one star."],[401.67,406.87,"Oppenheimer and Volkoff did this in 1939, for a cold gas of free neutrons."],[407.17,409.29,"Raise the central density."],[409.29,411.47,"At first the mass grows."],[411.47,415.37,"At zero point seven one solar masses it reaches a maximum."],[415.37,420.07,"Beyond it, the stars are unstable: squeeze one a little, and it goes on collapsing."],[420.37,423.67,"But pulsars of about two solar masses have been measured."],[423.67,427.37,"So real neutron matter is stiffer than free neutrons."],[427.37,429.78,"How stiff is not well known."],[429.78,433.84,"But trust nuclear physics up to twice the density of a nucleus."],[433.84,437.18,"Above that, let sound be no faster than light."],[437.18,441.53,"Then, without rotation, a star has at most about three solar masses."],[441.83,443.63,"Here is one for you."],[443.63,447.32,"Light from a distant object arrives with a redshift of three."],[447.32,452.69,"Can it come from the surface of a static fluid star, whose density does not increase outwards?"],[452.69,455.95,"Only the gravity of the star causes the redshift."],[455.95,457.8,"Pause the video to try it."],[458.1,460.46,"One plus the redshift is four."],[460.46,466.62,"So one minus r s over R is one sixteenth, and r s over R is fifteen sixteenths."],[466.62,469.94,"That is more than eight ninths, so the answer is no."],[469.94,472.87,"The theorem allows only redshifts below two."],[473.17,474.74,"Let us sum up."],[474.74,479.49,"In empty space, spherical symmetry leaves only one constant, the mass."],[479.49,485.45,"The metric is Schwarzschild’s, even if the star pulsates or collapses, as long as it stays spherical."],[485.45,487.77,"And r measures area, not distance."],[488.07,492.36,"A star has less mass than the sum of its parts, and pressure adds to gravity."],[492.36,498.63,"A static fluid star, with density not increasing outwards, is larger than nine eighths of its Schwarzschild radius."],[498.93,505.3,"And neutron stars have a maximum mass: at least the two solar masses that we have measured, and at most about three."],[505.3,509.45,"A heavier one collapses, and its surface falls through r s."],[509.45,511.6,"What does a traveller find there?"],[511.6,514.38,"That is the next chapter: horizons."],[514.38,516.16,"Thank you for watching."]]} };
})();
