/* Made by /videos/classes/build.py from kit.js and scenes/physics/general-relativity/einstein-equation.js: change those, not this file. */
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

/* Class video for physics/general-relativity/einstein-equation: the scenes, their narration and their drawings.
 * Conventions of the lesson: signature (-,+,+,+), G_mu nu = (8 pi G / c^4) T_mu nu, rho c^2 is the whole energy density.
 * Blue is energy (density and flow), orange momentum, pressure and tension, green the curvature side of the equation and the
 * ball of free particles that shows it, yellow is light, red what is wrong. The balls shrink by 1 - (rate) t^2 / 2 with rates in
 * the ratio of rho + (px + py + pz)/c^2; the potential is that of a sphere of uniform density. Ranges of go() are the places of
 * the phrases in work/physics/general-relativity/einstein-equation/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const Gp = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
const left = u => 1 - go(u, 0, 0.07);
const WH = '#ffffff', EN = C.b, MO = C.o, CU = C.g, LI = C.y;
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
/** Evenly mixed numbers between 0 and 1: the i-th place of a cloud of particles, always the same. */
const mixd = (i, k) => (0.5 + (i + 1) * [0.7548776662, 0.5698402910, 0.6180339887][k]) % 1;
const wrap = (x, n) => ((x % n) + n) % n;
/** Position on a track of the length n with a mirror at each end, and the direction there. */
const bounce = (x, n) => { const y = wrap(x, 2 * n); return y < n ? [y, 1] : [2 * n - y, -1]; };
/** Light in the box (x, y, w, h): n rays that move in straight lines and are reflected by the walls. */
function rays(x, y, w, h, n, s, tail = 24, r = 4, wd = 3) {
  let o = ''; for (let i = 0; i < n; i++) { const a = TAU * mixd(i, 2), [px, dx] = bounce(w * mixd(i, 0) * 2 + s * Math.cos(a), w), [py, dy] = bounce(h * mixd(i, 1) * 2 + s * Math.sin(a), h), q = [x + px, y + py], d = [dx * Math.cos(a), dy * Math.sin(a)]; o += line(PX, clamp(q[0] - tail * d[0], x, x + w), clamp(q[1] - tail * d[1], y, y + h), ...q, LI, wd, 'opacity="0.55"') + `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${r}" fill="${LI}"/>`; }
  return o;
}
const FIB = Array.from({ length: 90 }, (_, i) => { const z = 1 - 2 * (i + 0.5) / 90, r = Math.sqrt(1 - z * z), a = i * 2.399963; return [r * Math.cos(a), r * Math.sin(a), z]; });
/** A ball of free particles whose axes are stretched by m = [x, y, z]; dashed: the ball at the start. */
function cloud(cx, cy, r, m, c = CU) {
  const az = 0.5, q = space(cx, cy, r, az, 14 * RAD); let o = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-dasharray="7 7"/>`;
  FIB.map(v => [v[0] * m[0], v[1] * m[1], v[2] * m[2]]).map(v => [-v[0] * Math.sin(az) - v[1] * Math.cos(az), q(v)]).sort((a, b) => a[0] - b[0]).forEach(([d, p]) => { const f = clamp((d + 1) / 2); o += `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${n2(lerp(2.6, 5.4, f))}" fill="${c}" opacity="${n2(lerp(0.3, 1, f))}"/>`; });
  return o;
}
/** Radius after the time t of a ball whose volume starts with V'' / V = -3 rate (each axis has -rate). */
const fall = (rate, t) => 1 - 0.5 * rate * t * t;

function drawTitle(root, step, u) {
  // light in a box, and pebbles that draw together
  const k = 1 - 0.3 * u * u; let o = `<rect x="60" y="40" width="1160" height="640" rx="10" fill="none" stroke="${C.ink3}" stroke-width="7"/>` + rays(66, 46, 1148, 628, 60, 1500 * u, 40, 5, 4);
  for (let i = 0; i < 14; i++) { const a = TAU * i / 14 + 0.2, r = 0.82 + 0.18 * mixd(i, 1); o += dot(PX, 640 + 500 * r * k * Math.cos(a), 360 + 285 * r * k * Math.sin(a), WH, 11); }
  put(root, '.fig', svg(1280, 720, o, null));
}

const B6 = 0.6;
function drawDust(root, step, u) {
  // particles at rest, 48 px apart; at the speed beta they are 48/gamma apart along the motion
  const be = f => B6 * go(f, 0.03, 0.42), b = step < 1 ? 0 : be(u), g = 1 / Math.sqrt(1 - b * b), s = 48 / g; let X = 0, o = ''; if (step > 0) for (let i = 0; i < 40; i++) X += be(u * (i + 0.5) / 40) * u / 40; X *= 1500;
  const a = step < 1 ? go(u, 0.1, 0.2) : 1, bx = step < 1 ? go(u, 0.82, 0.88) : 1;
  for (let i = -9; i <= 9; i++) for (let j = 0; j < 10; j++) { const x = 280 + (wrap(i + 9 + (j % 2) / 2 + X / s, 19) - 9.5) * s; if (x < -12 || x > 572) continue; o += (b > 0.05 ? line(PX, x - 26 * b, 25 + 46 * j, x, 25 + 46 * j, EN, 3, 'opacity="0.4"') : '') + `<circle cx="${n2(x)}" cy="${25 + 46 * j}" r="${n2(6.5 * Math.pow(g, 1.6))}" fill="${EN}"/>`; }
  o = Gp(a, o) + Gp(bx, `<rect x="244" y="103" width="72" height="30" rx="7" fill="${C.bg}"/><rect x="184" y="140" width="192" height="184" rx="4" fill="${EN}" fill-opacity="0.12" stroke="${WH}" stroke-width="3"/>` + text(280, 126, '1 m³', WH, 22, 'middle', `paint-order="stroke" stroke="${C.bg}" stroke-width="7"`));
  put(root, '.fig', svg(560, 480, o)); say(root, '.r-b', fx(b) + ' c'); say(root, '.r-e', g.toFixed(2)); say(root, '.r-n', g.toFixed(2)); say(root, '.r-r', (g * g).toFixed(2)); late(root, step, u);
}

const BOX = space(265, 262, 104, 27 * RAD, 22 * RAD), AX = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const boxFaces = (() => { const q = BOX, F = [[1, 0, 2, 1], [1, 0, 2, -1], [0, 1, 2, 1], [0, 1, 2, -1], [0, 2, 1, 1], [0, 2, 1, -1]].map(([a, n, b, s]) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(add(scl(AX[n], s), AX[a], x), AX[b], y))); return op => F.map(f => area(PX, f.map(q), '#1b2138', `opacity="${op}" stroke="#5a6590" stroke-width="2"`)).join(''); })();
/** Particles that run through the box along the axis d; each carries an arrow of momentum along the axis m (or none). */
function stream(d, m, ph, c, op = 1, wd = 5) {
  let o = ''; for (let i = 0; i < 4; i++) { const t = wrap(i / 4 + ph, 1), z = lerp(-2.05, 2.05, t), f = Math.min(1, 6 * t, 6 * (1 - t)), p = scl(AX[d], z), q = BOX(p); o += Gp(f, (m === null ? '' : arrow(PX, ...q, ...BOX(add(p, AX[m], 0.62)), MO, wd)) + `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="7" fill="${c}"/>`); }
  return Gp(op, line(PX, ...BOX(scl(AX[d], -2.05)), ...BOX(scl(AX[d], 2.05)), c, 2, 'opacity="0.35"') + o);
}
const DIN = Array.from({ length: 26 }, (_, i) => [2 * mixd(i, 0) - 1, 2 * mixd(i, 1) - 1, 2 * mixd(i, 2) - 1].map(x => 0.86 * x));
function drawTensor(root, step, u) {
  const a = step > 0 ? 1 : go(u, 0.29, 0.36), e = step > 0 ? 1 : go(u, 0.42, 0.48), fl = step > 0 ? left(u) : go(u, 0.61, 0.66), mo = step > 0 ? left(u) : go(u, 0.83, 0.89), ph = u * (step < 1 ? 5 : 3.3); let o = Gp(a, boxFaces(0.35));
  o += Gp(e * (step > 0 ? 0.35 + 0.65 * left(u) : 1), DIN.map(v => { const q = BOX(v); return `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="6" fill="${EN}" opacity="0.75"/>`; }).join(''));
  if (step < 1 || u < 0.08) o += [0, 1, 2].map(d => stream(d, null, ph + 0.1 * d, EN, fl)).join('') + Gp(mo, [[0, [-0.55, -0.4, 0.5]], [1, [0.45, -0.2, -0.45]], [2, [-0.1, 0.3, -0.35]]].map(([d, p]) => arrow(PX, ...BOX(p), ...BOX(add(p, AX[d], 0.75)), MO, 5.5)).join(''));
  if (step > 0) { const p1 = go(u, 0.21, 0.27), p2 = go(u, 0.48, 0.54); o += stream(0, 0, ph, EN, p1 * (1 - 0.65 * p2)) + stream(2, 0, ph, EN, p2); }
  [['/x/', 0], ['/y/', 1], ['/z/', 2]].forEach(([s, d]) => { const q = BOX(scl(AX[d], [2.62, 3.5, 2.3][d])); o += Gp(a, mth(q[0] - (d === 1 ? 14 : 0), q[1] + (d === 2 ? 0 : 8), s, C.ink2, 25)); });
  // the table of components
  const w = 100, h = 72, on = (i, j) => i === 0 && j === 0 ? e : i === 0 ? (step > 0 ? 1 : go(u, 0.61, 0.67)) : j === 0 ? (step > 0 ? 1 : go(u, 0.88, 0.94)) : step < 1 ? 0 : i === j ? go(u, 0.24, 0.32) : go(u, 0.51, 0.59), cl = (i, j) => i === 0 && j === 0 ? '#2d62b0' : i === 0 ? '#244a80' : j === 0 ? '#7a4a30' : i === j ? '#b0602f' : '#7a4a30', sy = step < 1 ? 0 : go(u, 0.76, 0.84);
  let t = ''; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = 12 + j * (w + 8), y = 12 + i * (h + 8); t += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#1d2336"/>` + Gp(on(i, j), `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${cl(i, j)}"/>`) + Gp(step > 0 ? 1 : go(u, 0.05, 0.12), mth(x + w / 2, y + h / 2 + 10, `/T/ ^{${i}${j}}`, C.ink, 29).replace(`stroke="${C.bg}" stroke-width="6" `, '')) + (j >= i ? Gp(sy, `<rect x="${x + 2}" y="${y + 2}" width="${w - 4}" height="${h - 4}" rx="8" fill="none" stroke="${WH}" stroke-width="3.5"/>`) : ''); }
  figs(root, svg(540, 500, o), svg(448, 336, t)); late(root, step, u);
}

const GAS = Array.from({ length: 28 }, (_, i) => [mixd(i, 0), 28 + 400 * ((i * 0.6180339887 + 0.3) % 1), i % 2 ? -1 : 1, 0.75 + 0.5 * mixd(i, 1)]);
function drawGas(root, step, u) {
  const g = step < 1 ? 1 : 1 - go(u, 0.3, 0.37), b = step < 1 ? 0 : go(u, 0.34, 0.4), T = step < 1 ? u : 1 + u; let o = '';
  if (g > 0) {
    const R1 = step > 0 ? 1 : 1 - 0.8 * go(u, 0.48, 0.52) * (1 - go(u, 0.68, 0.72)), L1 = step > 0 ? 1 : 1 - 0.8 * go(u, 0.28, 0.32) * (1 - go(u, 0.48, 0.52)), ar = step > 0 ? 1 : go(u, 0.3, 0.36), sf = step > 0 ? 1 : go(u, 0.15, 0.22);
    let q = Gp(sf, `<rect x="276" y="14" width="8" height="432" rx="4" fill="${C.ink3}"/>`);
    GAS.forEach(([x0, y, d, v]) => { const x = wrap(x0 * 620 + d * v * 1500 * T, 620) - 30; q += Gp(d > 0 ? R1 : L1, Gp(ar, arrow(PX, x, y, x + d * 40 * v, y, MO, 4.5)) + `<circle cx="${n2(x)}" cy="${n2(y)}" r="8" fill="${EN}"/>`); });
    const f = step > 0 ? 1 : go(u, 0.7, 0.78); q += Gp(f, `<rect x="186" y="196" width="188" height="66" rx="12" fill="${C.bg}" opacity="0.92"/>` + arrow(PX, 200, 229, 200 + 160 * f, 229, MO, 12)); o += Gp(g, q);
  }
  if (b > 0) {
    // energy density and pressure, 200 px for rho c^2; the tension of the wire is drawn much too large
    const Y = 300, bar = (x, h, c, a) => { const H = Math.abs(h) * 200 * a; return H < 0.5 ? '' : `<rect x="${x}" y="${n2(h > 0 ? Y - H : Y)}" width="54" height="${n2(H)}" rx="5" fill="${c}"/>`; }; let q = '';
    [['cold matter', 0.004, 0.4], ['light', 1 / 3, 0.6], ['stretched wire', -0.32, 0.82]].forEach(([s, p, t], i) => { const x = 58 + 172 * i, a = go(u, t, t + 0.07), a2 = go(u, t + 0.05, t + 0.11); q += Gp(a, bar(x, 1, EN, a) + bar(x + 62, p, MO, a2) + text(x + 58, 424, s, C.ink, 21) + (i > 1 ? text(x + 58, 448, 'tension exaggerated', C.ink3, 18) : '')) + Gp(a2, mth(x + 89, p > 0 ? Y - 200 * p - 14 : Y + 86, ['/p/ ≈ 0', '⅓', '/p/ < 0'][i], MO, 24)); });
    o += Gp(b, q + line(PX, 30, Y, 540, Y, '#5a6480', 2.5) + Gp(go(u, 0.42, 0.48), mth(85, 84, '/ρc/^{2}', EN, 25)));
  }
  put(root, '.fig', svg(560, 460, o)); late(root, step, u);
}

/** A flat box with a flow from left to right: `n` particles, colour c. */
function flow(cx, cy, w, c, ph, n = 5) { let o = `<rect x="${cx - w / 2}" y="${cy - w / 2}" width="${w}" height="${w}" rx="8" fill="${c}" fill-opacity="0.14" stroke="${c}" stroke-width="3"/>`; const L = 1.6 * w; for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const t = wrap(i / n + ph + 0.13 * j, 1), x = cx - L / 2 + L * t, y = cy + (j - 1) * w * 0.27, f = Math.min(1, 8 * t, 8 * (1 - t)); o += Gp(f, line(PX, x - 15, y, x, y, c, 3, 'opacity="0.5"') + `<circle cx="${n2(x)}" cy="${n2(y)}" r="6" fill="${c}"/>`); } return o; }
function drawConserve(root, step, u) {
  let o = '';
  if (step < 1 || u < 0.08) {
    // five go in and three come out in the same time, so two stay
    const w = step < 1 ? u : 1, a = step < 1 ? go(u, 0.1, 0.17) : left(u), T = Math.max(0, w - 0.14) * 7, sq = [180, 130, 200]; let q = `<rect x="${sq[0]}" y="${sq[1]}" width="200" height="200" rx="6" fill="${EN}" fill-opacity="0.1" stroke="${WH}" stroke-width="3.5"/>`;
    for (let j = 0; j < 5; j++) { const t = wrap(T + j * 0.37, 1); q += Gp(Math.min(1, 6 * t, 9 * (1 - t)), dot(PX, 26 + 180 * t, 150 + 40 * j, EN, 8, '')); }
    for (let j = 0; j < 3; j++) { const t = wrap(T + j * 0.37 + 0.2, 1); q += Gp(Math.min(1, 9 * t, 6 * (1 - t)), dot(PX, 356 + 180 * t, 190 + 40 * j, EN, 8, '')); }
    const n = Math.min(26, 8 + Math.floor(2 * T)); for (let i = 0; i < n; i++) q += dot(PX, 200 + 160 * mixd(i, 0), 150 + 160 * mixd(i, 1), EN, 8, '');
    q += arrow(PX, 40, 372, 160, 372, C.ink2, 4) + arrow(PX, 400, 372, 520, 372, C.ink2, 4) + mth(100, 410, 'in: 5', C.ink, 26) + mth(460, 410, 'out: 3', C.ink, 26) + Gp(go(w, 0.26, 0.33), mth(280, 372, 'inside: +2', EN, 28)); o += Gp(a, q);
  }
  if (step === 1 && u > 0.05 || step === 2 && u < 0.09) {
    const w = step > 1 ? 1 : u, p = plane(560, 440, [-3.2, 3.2], [-0.42, 1.55]), prof = x => 1 / (1 + Math.exp((Math.abs(x) - 1.05) * 9)), a = step > 1 ? left(u) : go(u, 0.06, 0.14), r = go(w, 0.7, 0.78);
    o += Gp(a, area(p, [[-1.05, 0], [1.05, 0], [1.05, 1.42], [-1.05, 1.42]], EN, 'opacity="0.1"') + line(p, -3.1, 0, 3.1, 0, '#5a6480', 2.5) + curve(p, prof, -3.1, 3.1, EN, 5) + text(280, p.Y(0) + 34, 'star', C.ink, 23) + text(p.X(2.15), p.Y(0) + 34, 'empty space', C.ink2, 21) + text(280, p.Y(1.08) - 8, 'density', EN, 22, 'middle')
      + Gp(r, line(p, -3.1, 0.62, 3.1, 0.62, C.r, 5, 'stroke-dasharray="14 9"') + text(546, p.Y(0.62) - 14, 'same everywhere', C.r, 21, 'end')) + Gp(go(w, 0.92, 0.97), text(p.X(-2.15), p.Y(0.62) - 14, 'wrong', C.r, 26, 'middle', 'font-weight="700"')));
  }
  if (step === 2) { const a = go(u, 0.06, 0.14), b = go(u, 0.42, 0.5), ph = 3 * u; o += Gp(a, flow(125, 200, 124, CU, ph) + mth(125, 330, '/G/_{/μν/}', CU, 34)) + Gp(b, flow(435, 200, 124, C.acc, ph) + mth(435, 330, '/T/_{/μν/}', C.acc, 34)) + Gp(go(u, 0.24, 0.3), text(125, 382, 'no divergence', C.ink, 22)) + Gp(go(u, 0.88, 0.94), text(435, 382, 'no divergence', C.ink, 22)) + Gp(b, mth(280, 212, '= /κ/ ×', C.ink, 34)); }
  put(root, '.fig', svg(560, 440, o)); late(root, step, u);
}

const POT = x => Math.abs(x) < 1 ? -(3 - x * x) / 2 : -1 / Math.abs(x);   // potential of a uniform sphere, in GM/R
function drawNewton(root, step, u) {
  const p = plane(560, 290, [-3.2, 3.2], [-1.75, 0.35]), q = { ...plane(560, 120, [-3.2, 3.2], [-0.25, 1.35]) }, Y0 = 330, at = (k, a, b) => step > k ? 1 : step < k ? 0 : go(u, a, b); let o = '';
  o += Gp(at(0, 0.04, 0.12), `<rect x="${n2(p.X(-1))}" y="0" width="${n2(p.X(1) - p.X(-1))}" height="480" fill="${EN}" opacity="0.13"/>` + text(280, 26, 'matter', EN, 22) + text(p.X(2.1), 26, 'empty space', C.ink2, 21) + text(p.X(-2.1), 26, 'empty space', C.ink2, 21));
  o += Gp(at(0, 0.84, 0.9) * (step > 1 ? 1 : step > 0 ? 1 - go(u, 0.24, 0.3) : 1) * (step > 1 ? 0 : 1), [-2.1, 2.1].map(x => mth(p.X(x), 150, '/R/_{/μν/} = 0', CU, 27)).join('') + mth(280, 150, '/R/_{/μν/} ≠ 0', CU, 27));
  const c = step > 1 ? 1 : step < 1 ? 0 : seg(u, 0.28, 0.44), l = at(1, 0.56, 0.72); if (c > 0) o += curve(p, POT, -3.1, lerp(-3.1, 3.1, c), WH, 5) + Gp(go(c, 0.8, 1), mth(p.X(-2.75), p.Y(POT(2.75)) - 14, 'Φ', WH, 29));
  if (l > 0) o += `<g transform="translate(0 ${Y0})">` + Gp(l, line(q, -3.1, 0, 3.1, 0, '#5a6480', 2.5) + area(q, [[-1, 0], [1, 0], [1, l], [-1, l]], CU, 'opacity="0.55"') + mth(q.X(-3.05), 30, '∇^{2}Φ', CU, 27, 'start')) + Gp(at(2, 0.12, 0.2), mth(280, q.Y(0.5) + 9, '4/πGρ/', WH, 26) + mth(q.X(2.1), q.Y(0) - 12, '0', WH, 26)) + '</g>';
  put(root, '.fig', svg(560, 460, o)); late(root, step, u);
}

function drawStiff(root, step, u) {
  // lengths in metres on a scale of powers of ten
  const X = m => 60 + (Math.log10(m) - 6) * 172, a = step < 1 ? 0 : go(u, 0.04, 0.12), w = step < 1 ? 0 : u; let o = line(PX, 40, 130, 1130, 130, '#5a6480', 2.5);
  for (let k = 6; k <= 12; k++) o += line(PX, X(10 ** k), 122, X(10 ** k), 138, '#5a6480', 2.5) + mth(X(10 ** k), 170, `10^{${k}}`, C.ink3, 21);
  o += text(1130, 206, 'metres', C.ink3, 19, 'end') + Gp(go(w, 0.5, 0.58), dot(PX, X(9.86e10), 130, CU, 13) + text(X(9.86e10) - 6, 92, 'length for the Earth’s density: 9.9 × 10¹⁰ m', CU, 23, 'end')) + Gp(go(w, 0.62, 0.7), dot(PX, X(1.496e11), 130, LI, 13) + text(X(1.496e11) - 8, 50, 'distance to the Sun: 1.5 × 10¹¹ m', LI, 23, 'end') + line(PX, X(1.496e11), 62, X(1.496e11), 112, LI, 2, 'opacity="0.6"')) + Gp(go(w, 0.8, 0.88), dot(PX, X(6.371e6), 130, EN, 13) + text(X(6.371e6) - 20, 50, 'radius of the Earth: 6.4 × 10⁶ m', EN, 23, 'start') + line(PX, X(6.371e6), 62, X(6.371e6), 112, EN, 2, 'opacity="0.6"'));
  const b = step < 1 ? go(u, 0.12, 0.2) : left(u), c = step < 1 ? go(u, 0.3, 0.5) : 1, z = `<rect x="150" y="66" width="250" height="92" rx="12" fill="${EN}" fill-opacity="0.2" stroke="${EN}" stroke-width="3"/>` + mth(275, 122, '1 J/m^{3}', WH, 32) + text(275, 194, 'energy density', EN, 22) + (c > 0.02 ? arrow(PX, 430, 112, 430 + 260 * c, 112, C.ink2, 6) : '') + mth(560, 88, '× /κ/', C.ink, 30) + Gp(step < 1 ? go(u, 0.46, 0.56) : 1, `<rect x="718" y="66" width="300" height="92" rx="12" fill="${CU}" fill-opacity="0.14" stroke="${CU}" stroke-width="3"/>` + mth(868, 122, '2.08 × 10^{−43} m^{−2}', WH, 32) + text(868, 194, 'curvature', CU, 22));
  put(root, '.fig', svg(1168, 224, Gp(b, z) + Gp(a, o))); late(root, step, u);
}

const DOTS = Array.from({ length: 80 }, (_, i) => [mixd(i, 0), mixd(i, 1)]);
/** Matter that streams to the left with the speed b past the ball, closer together by gamma. */
const matter = (W, H, b, X, op, x0 = 0) => { const g = 1 / Math.sqrt(1 - b * b), P = 1.35 * W / g; let o = ''; DOTS.forEach(([a, c]) => { for (let k = 0; k < 2; k++) { const x = wrap((a + k) * P - X, 2 * P) - 40; if (x < W + 8) o += (b > 0.03 ? line(PX, x0 + x, c * H, x0 + x + 30 * b, c * H, EN, 2.5, 'opacity="0.4"') : '') + `<circle cx="${n2(x0 + x)}" cy="${n2(c * H)}" r="5" fill="${EN}" opacity="0.8"/>`; } }); return Gp(op, o); };
function drawBall(root, step, u) {
  // a rate of 1 is matter at rest; at 0.6 c the source is gamma^2 (1 + beta^2) = 2.125 times as large
  const be = f => B6 * go(f, 0.03, 0.18), b = step < 1 ? 0 : step > 1 ? B6 * (1 - go(u, 0, 0.1)) : be(u), g2 = 1 / (1 - b * b); let X = 0; if (step === 1) for (let i = 0; i < 30; i++) X += be(u * (i + 0.5) / 30) * u / 30; X *= 1500; if (step > 1) X = 1500 * 0.53;
  const m = step < 1 ? go(u, 0.13, 0.2) : step > 1 ? 1 - go(u, 0.05, 0.2) : 1, R0 = 0.17, k = step < 1 ? fall(R0 * 2, seg(u, 0.7, 1)) : step > 1 ? lerp(fall(R0 * 2 * 2.125, 0.85), 1, go(u, 0.02, 0.18)) : u < 0.12 ? lerp(fall(R0 * 2, 1), 1, go(u, 0, 0.1)) : fall(R0 * 2 * 2.125, 0.85 * seg(u, 0.44, 1)), h = step > 1 ? 0.36 * go(u, 0.5, 0.76) : 0;
  const o = matter(560, 480, b, X, 0.8 * m) + Gp(step < 1 ? go(u, 0.2, 0.28) : 1, `<circle cx="280" cy="240" r="132" fill="${C.bg}" opacity="${n2(0.55)}"/>` + cloud(280, 240, 120, [k * Math.exp(-h / 2), k * Math.exp(-h / 2), k * Math.exp(h)]) + dot(PX, 280, 240, WH, 8)) + Gp(step < 1 ? go(u, 0.7, 0.78) : step > 1 ? go(u, 0.5, 0.58) : go(u, 0.44, 0.52), text(step === 1 ? 280 : 268, 34, step === 1 ? 'change of volume exaggerated, change of shape not shown' : 'change exaggerated', C.ink2, 18, 'middle', `paint-order="stroke" stroke="${C.bg}" stroke-width="8"`));
  put(root, '.fig', svg(560, 480, o)); say(root, '.r-b', fx(b) + ' c'); say(root, '.r-d', g2.toFixed(4)); say(root, '.r-p', (g2 * b * b).toFixed(4)); say(root, '.r-s', (g2 * (1 + b * b)).toFixed(4)); late(root, step, u);
}

function drawPull(root, step, u) {
  let o = ''; const W = 600;
  if (step < 1 || u < 0.08) {
    const a = step < 1 ? 1 : left(u), t = step < 1 ? seg(u, 0.72, 0.98) : 1, w = step < 1 ? u : 1; o += Gp(a, Gp(go(w, 0.13, 0.2), `<svg x="8" y="8" width="284" height="330"><rect width="284" height="330" rx="10" fill="#10141f"/>${DOTS.slice(0, 46).map(([x, y]) => `<circle cx="${n2(284 * x)}" cy="${n2(330 * y)}" r="4.5" fill="${EN}" opacity="0.8"/>`).join('')}</svg>` + `<circle cx="150" cy="173" r="112" fill="#10141f" opacity="0.55"/>` + cloud(150, 173, 102, [1, 1, 1].map(() => fall(0.22, t))) + text(150, 376, 'cold matter', C.ink, 23)) + Gp(go(w, 0.31, 0.38), `<rect x="308" y="8" width="284" height="330" rx="10" fill="#10141f"/>` + rays(312, 12, 276, 322, 34, 1500 * w, 18, 3.5, 2.5) + `<circle cx="450" cy="173" r="112" fill="#10141f" opacity="0.55"/>` + cloud(450, 173, 102, [1, 1, 1].map(() => fall(0.44, t))) + text(450, 376, 'light', C.ink, 23)) + Gp(go(w, 0.72, 0.78), text(316, 376, 'change exaggerated', C.ink3, 18)));
  }
  if (step === 1 && u > 0.04 || step === 2 && u < 0.08) {
    // sources relative to the density: rho in blue, the three pressures on top of it in orange
    const w = step > 1 ? 1 : u, Y = 350, H = 148; let q = line(PX, 30, Y, 570, Y, '#5a6480', 2.5); [['centre of the Sun', 5.56e-6, 0.2, '+0.000006'], ['neutron star', 0.542, 0.44, '+0.54'], ['light', 1, 0.07, '+1']].forEach(([s, p, t, l], i) => { const x = 62 + 180 * i, a = go(w, t, t + 0.08), b = go(w, t + 0.07, t + 0.15); q += Gp(a, `<rect x="${x}" y="${n2(Y - H * a)}" width="112" height="${n2(H * a)}" rx="5" fill="${EN}"/>` + (p * b * H > 0.5 ? `<rect x="${x}" y="${n2(Y - H - 3 - H * p * b)}" width="112" height="${n2(H * p * b)}" rx="5" fill="${MO}"/>` : '') + text(x + 56, Y + 32, s, C.ink, 21) + mth(x + 56, Y - H / 2 + 9, '/ρ/', WH, 27)) + Gp(b, mth(x + 56, Y - H - H * p - 16, l, MO, 25)); }); o += Gp(step > 1 ? left(u) : go(u, 0.05, 0.12), q);
  }
  if (step === 2) {
    // the light pushes outwards, the walls are stretched
    const a = go(u, 0.05, 0.12), p = go(u, 0.22, 0.3), t = go(u, 0.33, 0.42), f = go(u, 0.76, 0.84); let q = `<rect x="70" y="80" width="250" height="250" rx="8" fill="#10141f" stroke="${C.ink2}" stroke-width="14"/>` + rays(80, 90, 230, 230, 26, 1300 * u, 18, 4, 2.6);
    q += Gp(p * (1 - t), [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => arrow(PX, 195 + 70 * x, 205 + 70 * y, 195 + 114 * x, 205 + 114 * y, LI, 6)).join(''));
    q += Gp(t, [80, 330].map(y => arrow(PX, 175, y, 90, y, MO, 5) + arrow(PX, 215, y, 300, y, MO, 5)).join('') + [70, 320].map(x => arrow(PX, x, 185, x, 100, MO, 5) + arrow(PX, x, 225, x, 310, MO, 5)).join('') + text(195, 48, 'walls under tension', MO, 22));
    q += Gp(f, dot(PX, 556, 205, WH, 11) + arrow(PX, 540, 205, 462, 205, CU, 6) + text(560, 176, 'far away', C.ink2, 21, 'end')); o += Gp(a, q);
  }
  put(root, '.fig', svg(W, 400, o)); late(root, step, u);
}

function drawLambda(root, step, u) {
  let o = '';
  if (step < 1 || u < 0.08) {
    const w = step < 1 ? u : 1, row = (y, s, d, c, a, b) => Gp(go(w, a, a + 0.06), `<rect x="40" y="${y}" width="480" height="84" rx="12" fill="#1a2032" stroke="${c}" stroke-width="2.5"/>` + mth(150, y + 52, s, C.ink, 32)) + Gp(go(w, b, b + 0.06), mth(400, y + 52, d, c, 30));
    o += Gp(step < 1 ? 1 : left(u), text(150, 62, 'tensor', C.ink2, 21) + text(400, 62, 'its divergence', C.ink2, 21) + row(84, '/R/_{/μν/}', '½ ∂_{/ν/} /R/', C.r, 0.18, 0.24) + row(190, '/G/_{/μν/}', '0', CU, 0.31, 0.37) + row(296, '/g/_{/μν/}', '0', MO, 0.52, 0.6));
  }
  if (step === 1 || step === 2 && u < 0.08) { const w = step > 1 ? 1 : u, k = 1 + 0.17 * 2 * 0.5 * seg(w, 0.72, 1) ** 2; o += Gp(step > 1 ? left(u) : go(u, 0.05, 0.14), `<rect x="20" y="20" width="520" height="430" rx="14" fill="${MO}" opacity="${n2(0.13 * go(w, 0.14, 0.24))}"/>` + cloud(280, 225, 130, [k, k, k]) + text(280, 432, 'empty space with Λ > 0', C.ink2, 21) + Gp(go(w, 0.72, 0.78), text(280, 52, 'change exaggerated', C.ink3, 18))); }
  if (step >= 2) {
    const p = plane(560, 460, [-0.22, 2.55], [-4.2, 3.2]), l = step > 2, a = l ? 1 : go(u, 0.04, 0.14), f = x => -1 / (x * x) + x, r = l ? 1 : go(u, 0.56, 0.7), s = l ? 1 : go(u, 0.74, 0.88);
    o += Gp(a, line(p, 0, 0, 2.5, 0, '#5a6480', 2.5) + line(p, 0, -4.1, 0, 3.1, '#5a6480', 2.5) + curve(p, x => -1 / (x * x), 0.49, 2.5, EN, 4, 80, s > 0.5 ? DASH : '') + mth(p.X(0.62) + 4, p.Y(-3.45), '−/GM///r/^{2}', EN, 25, 'start').replace('</tspan>//', '</tspan>/') + mth(546, p.Y(0) + 32, '/r/', C.ink2, 26, 'end') + text(p.X(0) + 12, 26, 'acceleration', C.ink2, 20, 'start'));
    o += Gp(r, curve(p, x => x, 0.02, 2.5, MO, 4, 40, DASH) + mth(p.X(1.62), p.Y(1.62) - 30, '+Λ/c/^{2}/r/ / 3', MO, 25, 'end')) + Gp(s, curve(p, f, 0.47, 2.5, WH, 5)) + Gp(l ? go(u, 0.42, 0.5) : 0, line(PX, p.X(1), p.Y(0), p.X(1.18), p.Y(-1.62), CU, 2, 'opacity="0.7"') + dot(p, 1, 0, CU, 11) + text(p.X(1.12), p.Y(-1.95), 'balance: about 360 light years', CU, 21, 'start') + text(p.X(1.12), p.Y(-1.95) + 26, '(the Sun alone)', C.ink2, 19, 'start'));
  }
  put(root, '.fig', svg(560, 460, o)); late(root, step, u);
}

function drawQuestion(root, step, u) {
  let o = ''; if (step < 1 || u < 0.08) o += Gp(step < 1 ? 1 : left(u), matter(540, 460, 0, 0, 0.7 * (step < 1 ? go(u, 0.1, 0.2) : 1)) + Gp(step < 1 ? go(u, 0.24, 0.32) * (1 - go(u, 0.35, 0.42)) : 0, [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, y]) => arrow(PX, 270 + 50 * x, 230 + 50 * y, 270 + 130 * x, 230 + 130 * y, MO, 7)).join('') + mth(270, 240, '/p/', MO, 34)) + Gp(step < 1 ? go(u, 0.38, 0.46) : 1, `<circle cx="270" cy="230" r="132" fill="${C.bg}" opacity="0.55"/>` + cloud(270, 230, 120, [1, 1, 1])) + Gp(step < 1 ? go(u, 0.71, 0.77) : 1, text(270, 250, '?', WH, 60, 'middle', 'font-weight="700" paint-order="stroke" stroke="' + C.bg + '" stroke-width="10"')));
  if (step > 0) {
    // V''/V in units of 4 pi G rho against w = p / (rho c^2): the line -(1 + 3w)
    const VV = (x, y) => mth(x, y, '/V///V/', C.ink2, 25, 'start') + [6, 14].map(k => `<circle cx="${n2(x + k)}" cy="${y - 23}" r="2.2" fill="${C.ink2}"/>`).join('');
    const p = plane(540, 460, [-1.28, 0.66], [-2.9, 2.75]), at = (a, b) => go(u, a, b), f = w => -(1 + 3 * w), Z = -1 / 3, w = keys(u, [[0.24, 0.6], [0.4, Z], [0.52, Z], [0.62, 0.5], [0.69, Z], [0.8, -0.85], [0.87, -1]]);
    o += Gp(at(0.05, 0.14), area(p, [[Z, 0], [0.62, 0], [0.62, f(0.62)]], EN, 'opacity="0.14"') + area(p, [[Z, 0], [-1.2, 0], [-1.2, f(-1.2)]], MO, 'opacity="0.14"') + line(p, -1.24, 0, 0.64, 0, '#5a6480', 2.5) + line(p, 0, -2.85, 0, 2.7, '#5a6480', 2) + curve(p, f, -1.24, 0.62, WH, 5) + mth(526, p.Y(0) - 14, '/p///ρc/^{2}', C.ink2, 24, 'end') + VV(p.X(0) + 12, 38));
    [[1 / 3, 'light', 0.55, 1], [0, 'cold matter', 0.55, 1], [-1, 'Λ', 0.84, -1]].forEach(([x, s, a, d]) => { o += Gp(at(a, a + 0.06), dot(p, x, f(x), x === -1 ? MO : EN, 9) + text(p.X(x) - 18 * d + (d < 0 ? 8 : 0), p.Y(f(x)) + (d > 0 ? 22 : -4), s, x === -1 ? MO : EN, 23, d > 0 ? 'end' : 'start')); });
    o += Gp(at(0.3, 0.4), dot(p, Z, 0, CU, 12) + mth(p.X(Z) - 30, p.Y(0) + 38, '−⅓', CU, 28)) + Gp(at(0.52, 0.6), text(p.X(0.34), p.Y(-0.5), 'shrinks', EN, 23)) + Gp(at(0.69, 0.76), text(p.X(-0.93), p.Y(0.5), 'grows', MO, 23)) + Gp(at(0.24, 0.28), `<circle cx="${n2(p.X(w))}" cy="${n2(p.Y(f(w)))}" r="16" fill="none" stroke="${WH}" stroke-width="3.5"/>`);
  }
  put(root, '.fig', svg(540, 460, o)); late(root, step, u);
}

function drawSum(root, step, u) {
  let o = ''; const a0 = step < 1 ? 1 : step > 1 ? 0 : left(u), a1 = step < 1 ? 0 : step > 1 ? left(u) : go(u, 0.05, 0.15), a2 = step > 1 ? go(u, 0.05, 0.12) : 0;
  if (a0 > 0) o += Gp(a0, `<g transform="translate(-19 14) scale(0.9)">${boxFaces(0.35) + DIN.map(v => { const q = BOX(v); return `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="6" fill="${EN}" opacity="0.6"/>`; }).join('') + stream(0, 0, 3 * u, EN) + stream(2, null, 3 * u, EN)}</g>`);
  const t = step > 1 ? 1 : seg(u, 0.62, 0.98); if (a1 > 0) o += Gp(a1, cloud(220, 122, 92, [1, 1, 1].map(() => fall(0.22, t))) + text(220, 240, 'cold matter', C.ink2, 20) + cloud(220, 358, 92, [1, 1, 1].map(() => fall(0.44, t))) + text(220, 478, 'light', C.ink2, 20));
  if (a2 > 0) { const k = fall(0.4, go(u, 0.24, 0.36)), h = 0.34 * go(u, 0.37, 0.47); o += Gp(a2, cloud(220, 122, 92, [k, k, k]) + text(220, 240, 'in matter: the volume', C.ink2, 20) + cloud(220, 362, 66, [Math.exp(-h / 2), Math.exp(-h / 2), Math.exp(h)]) + text(220, 490, 'in empty space: the shape', C.ink2, 20)); }
  o += Gp(step < 1 ? 0 : step > 1 ? 1 : go(u, 0.62, 0.7), text(430, 20, 'changes exaggerated', C.ink3, 18, 'end'));
  put(root, '.fig', svg(440, 500, o)); late(root, step, u);
}

const e_ = s => col('#7db4ff', s), o_ = s => col(MO, s), g_ = s => col(CU, s), r_ = s => col(C.r, s), v_ = s => col('#a097f7', s);
const KA = R`\frac{8\pi G}{c^4}`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(4, 'Einstein\u2019s equation', 'How matter curves spacetime', 'General Relativity', 'Physics Atlas'),
    steps: [
      { anim: true, say: 'Welcome to this class on Einstein\u2019s equation. Fill a box with light, and let a few small pebbles float freely inside it. The light draws the pebbles together twice as strongly as cold matter with the same energy would. Why twice? The answer is in the equation that says how matter curves spacetime.' },
    ],
  },
  {
    id: 'dust', chapter: 'The energy density', draw: drawDust,
    html: head(1, 'The energy density') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.16">${card('Newton', M(R`\nabla^2\Phi = 4\pi G\,\rho`) + '<p class="center soft small">source: the density of mass</p>')}</div>
        <div data-u="1" data-gone><div data-at="0:0.84">${card('Dust at rest', M(R`\text{energy density} = ${e_(R`\rho c^2`)}`))}</div></div>
        <div data-s="1" data-gone><div class="readout">${box('speed of the cloud', 'r-b', C.ink)}<div data-at="1:0.14"><span>energy of a particle ÷ ${m('mc^2')}</span><b class="r-e" style="color:${EN};font-size:30px"></b></div><div data-at="1:0.34"><span>particles per ${m(R`\text{m}^3`)} ÷ at rest</span><b class="r-n" style="color:${EN};font-size:30px"></b></div><div data-at="1:0.57"><span>energy density ÷ ${m(R`\rho c^2`)}</span><b class="r-r" style="color:${EN};font-size:30px"></b></div></div></div>
        <div data-s="1" data-gone><div data-at="1:0.6">${card('Two factors, two indices', M(R`${e_('T^{00}')} = \gamma^2 \rho c^2, \qquad T^{\mu\nu} = \rho\,u^\mu u^\nu`, 25), 'thm')}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'First, the source. For Newton, it is the density of mass. In relativity, all energy has inertia, so we take the density of energy. Here is a cloud of particles at rest, called dust. Its energy density is rho c squared.' },
      { anim: true, say: 'Now the cloud moves past you. Each particle has more energy, by a factor gamma. And the cloud is shorter, so each cubic metre holds more particles, by another factor gamma. The energy density is larger by gamma squared. No scalar and no vector changes like this. We need a tensor with two indices.' },
    ],
  },
  {
    id: 'tensor', chapter: 'The energy–momentum tensor', draw: drawTensor,
    html: head(1, 'The energy–momentum tensor') + `<div class="cols" style="gap:56px"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:14px"><div class="fig"></div>
        <div class="facts" style="font-size:23px"><div data-at="0:0.44" style="border:0;background:none;padding:2px 4px"><b style="color:#7db4ff">${m('T^{00}')}</b>&ensp;density of energy</div><div data-at="0:0.64" style="border:0;background:none;padding:2px 4px"><b style="color:#7db4ff">${m('T^{0i}')}</b>&ensp;flow of energy ${m(R`\div\, c`)}<span data-at="0:0.9"> = <span style="color:${MO}">${m('T^{i0}')}</span>&ensp;density of momentum ${m(R`\times\, c`)}</span></div><div data-s="1" style="border:0;background:none;padding:2px 4px"><span data-at="1:0.08"><b style="color:${MO}">${m('T^{ij}')}</b>&ensp;flow of ${m('i')} momentum through the face across ${m('j')}</span></div></div></div></div>`,
    steps: [
      { anim: true, say: 'This is the energy–momentum tensor. The lesson page calls it the stress–energy tensor. Take a small box in a local inertial frame. The first component is the energy inside, per unit volume. The next three are the flow of energy through the faces, divided by c. And energy that flows carries momentum, so the first column is the same.' },
      { anim: true, say: 'The other nine are the flow of momentum. X momentum that flows through the face across x is a pressure. If it flows through another face, it is a shear stress. The table is symmetric, so ten numbers are independent.' },
    ],
  },
  {
    id: 'gas', chapter: 'Pressure is a flow', draw: drawGas,
    html: head(1, 'Pressure is a flow') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone class="facts"><div data-at="0:0.32">to the right:&ensp;${m(R`P_x > 0,\; v_x > 0`)}&ensp;gives&ensp;${m(o_(R`P_x v_x > 0`))}</div><div data-at="0:0.52">to the left:&ensp;${m(R`P_x < 0,\; v_x < 0`)}&ensp;gives&ensp;${m(o_(R`P_x v_x > 0`))}</div></div>
        <div data-u="1" data-gone><div data-at="0:0.72">${card('Pressure', M(R`${o_('T^{xx}')} = \text{sum of } P_x v_x \text{ in } 1\,\text{m}^3`, 24) + `<p class="center soft small">${m('P_x')}: momentum of a particle along ${m('x')}</p>`, 'warn')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.05">${card('Perfect fluid in its rest frame', M(R`T^{\mu\nu} = \begin{pmatrix} ${e_(R`\rho c^2`)} & 0 & 0 & 0\\ 0 & ${o_('p')} & 0 & 0\\ 0 & 0 & ${o_('p')} & 0\\ 0 & 0 & 0 & ${o_('p')} \end{pmatrix}`, 24), 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.66">${M(R`\text{light:}\quad ${o_('p')} = \tfrac13\,${e_(R`\rho c^2`)}`)}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'Why is pressure a flow of momentum? Look at a surface inside a gas. Particles that move to the right carry positive momentum to the right. Particles that move to the left carry negative momentum to the left. Both count as a positive flow to the right. So there is a pressure, although the gas as a whole is at rest.' },
      { anim: true, say: 'A perfect fluid has no shear stress and no heat flow in its rest frame. Only the density and one pressure are left. For cold matter, the pressure is very small compared with rho c squared. For light that moves in all directions, it is one third of the energy density. And in a stretched wire it is negative along the wire: a tension.' },
    ],
  },
  {
    id: 'conserve', chapter: 'Both sides must balance', draw: drawConserve,
    html: head(2, 'Both sides must balance') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone><div data-at="0:0.4">${card('In a local inertial frame', M(R`\partial_\mu T^{\mu\nu} = 0`) + '<p class="center soft small">one law for energy, three for momentum</p>')}</div></div>
        <div data-u="2" data-gone><div data-at="0:0.72">${card('Conservation of energy and momentum', M(R`\nabla_\mu T^{\mu\nu} = 0`) + '<p class="center soft small">all matter and fields together, without gravity;<br>a local law: in general there is no conserved total energy</p>')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.24">${card('First idea', M(R`R_{\mu\nu} = \kappa\,T_{\mu\nu}, \quad \kappa \text{ constant}`) + `<div data-at="1:0.4">${M(R`\nabla^\mu R_{\mu\nu} = \tfrac12\,\partial_\nu R`, 25)}</div><div data-at="1:0.56">${M(R`\text{so } \partial_\nu T = 0, \quad T = g^{\mu\nu}T_{\mu\nu}: \text{ the trace}`, 23)}</div>`, 'bad')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.05">${card('Einstein tensor', M(R`${g_(R`G_{\mu\nu}`)} = R_{\mu\nu} - \tfrac12 R\,g_{\mu\nu}, \quad \nabla^\mu ${g_(R`G_{\mu\nu}`)} = 0`, 24))}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.46">${card('Einstein\u2019s equation', M(R`${g_(R`G_{\mu\nu}`)} = \kappa\,${v_(R`T_{\mu\nu}`)}`, 34), 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.88">${M(R`\Rightarrow\quad \nabla^\mu T_{\mu\nu} = 0`)}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'Now conservation. What flows into a small box, and does not flow out, stays inside. In a local inertial frame, this is true for energy, and for each component of momentum. In curved spacetime, we write it with the covariant derivative: the divergence of T is zero.' },
      { anim: true, say: 'So the other side of the equation must have no divergence either. The first idea is the Ricci tensor. But its divergence is half the gradient of R. Then the trace of T would be the same everywhere. For cold matter, that means the same density inside a star and outside. This cannot be right.' },
      { anim: true, say: 'The cure is the Einstein tensor from the last class. Its divergence is zero for every metric. So we set it equal to a constant, kappa, times T. Now the conservation of energy and momentum is not an extra assumption. It follows from the equation.' },
    ],
  },
  {
    id: 'newton', chapter: 'The Newtonian limit', draw: drawNewton,
    html: head(3, 'The Newtonian limit') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="2" data-gone><div data-at="0:0.34">${M(R`R - 2R = \kappa T \quad\Rightarrow\quad R = -\kappa T`, 25)}</div></div>
        <div data-u="2" data-gone><div data-at="0:0.65">${card('Solved for the Ricci tensor', M(R`${g_(R`R_{\mu\nu}`)} = \kappa\left(T_{\mu\nu} - \tfrac12\,T\,g_{\mu\nu}\right)`))}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.17"><p class="center soft small">${m(R`p \ll \rho c^2`)}, matter at rest, ${m(R`|\Phi| \ll c^2`)}, static field;<br>${m(R`g_{00} = -(1 + 2\Phi/c^2)`)} from chapter 2</p></div></div>
        <div data-s="1" data-gone><div data-at="1:0.5" style="display:flex;justify-content:center;align-items:center;gap:12px">${M(R`${g_('R_{00}')} = ${g_(R`\frac{\nabla^2\Phi}{c^2}`)}`)}<div data-at="1:0.83">${M(R`= \tfrac12\,\kappa\,${e_(R`\rho c^2`)}`)}</div></div></div>
        <div data-s="2" data-gone><div data-at="2:0.08">${M(R`\nabla^2\Phi = 4\pi G\rho`)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.4">${card('The constant', M(R`\kappa = ${KA}`), 'thm')}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'Next, the constant. First, we solve for the Ricci tensor. The trace of the equation says that R is minus kappa T, where T is the trace. Put this back, and you get this form. In empty space, the Ricci tensor is zero.' },
      { anim: true, say: 'Now compare with Newton. Take matter at rest with a small pressure, and a weak field that does not change in time. Then the zero zero component on the left is the Laplacian of the potential, divided by c squared. On the right is one half of kappa rho c squared.' },
      { anim: true, say: 'Newton\u2019s law says that the Laplacian of the potential is four pi G rho. The two agree if kappa is eight pi G over c to the fourth. So the only constant is fixed. The lesson page shows that the other nine equations hold too, to first order.' },
    ],
  },
  {
    id: 'stiff', chapter: 'How stiff is spacetime?', draw: drawStiff,
    html: head(3, 'How stiff is spacetime?') + `<div class="stack" style="gap:26px"><div class="two"><div data-at="0:0.12">${card('The constant', M(R`\kappa = ${KA} = 2.08\times10^{-43}\,\text{N}^{-1}`), 'thm')}</div><div data-s="1"><div data-at="1:0.05">${card('Inside the Earth, mean density 5514 kg/m³', M(R`R = \frac{8\pi G\rho}{c^2} = ${g_(R`1.0\times10^{-22}\,\text{m}^{-2}`)}`))}</div></div></div>
        <div class="fig"></div><p class="center soft" data-s="1">The length is ${m(R`1/\sqrt R`)}.</p></div>`,
    steps: [
      { anim: true, say: 'How large is it? Kappa is about two times ten to the minus forty-three, per newton. So spacetime is extremely stiff.' },
      { anim: true, say: 'Inside the Earth, the curvature scalar is ten to the minus twenty-two per square metre. As a length, this is two thirds of the distance to the Sun. The Earth is much smaller than that.' },
    ],
  },
  {
    id: 'ball', chapter: 'What the equation says', draw: drawBall,
    html: head(4, 'What the equation says') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.7">${card('At the moment of release', M(R`\frac{\ddot V}{V} = -4\pi G\left(${e_(R`\rho`)} + \frac{${o_('p_x + p_y + p_z')}}{c^2}\right)`) + `<p class="center soft small">${m(R`\Lambda = 0`)}: the cosmological constant comes in part 5</p>`, 'thm')}</div>
        <div data-u="1" data-gone><p class="center soft" data-at="0:0.45">${m('V')}: volume of a small ball of free particles,<br>at rest relative to one another at first;<br>their own gravity and collisions are left out;<br>${m(R`\rho, p`)}: in the frame of the middle particle</p></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.06"><div class="readout">${box('speed of the ball through cold matter', 'r-b', C.ink)}<div data-at="1:0.2"><span>density ÷ ${m(R`\rho`)} at rest</span><b class="r-d" style="color:${EN};font-size:30px"></b></div><div data-at="1:0.26"><span>pressure along the motion ÷ ${m(R`\rho c^2`)}</span><b class="r-p" style="color:${MO};font-size:30px"></b></div><div data-at="1:0.32"><span>sum: rate of shrinking</span><b class="r-s" style="color:${CU};font-size:30px"></b></div></div></div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.6"><p class="center">Everywhere and for every velocity:<br>${m(R`\iff G_{\mu\nu} = ${KA}T_{\mu\nu}`)}</p></div></div>
        <div data-s="2" data-gone><div data-at="2:0.08">${card('Empty space', M(R`\ddot V = 0 \quad\text{at first}`) + '<p class="center" data-at="2:0.54">The shape can still change: Weyl curvature.</p>')}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'What does the equation say? Inside matter, release a small ball of free particles, at rest relative to one another. Use the local inertial frame of the particle in the middle, at the moment of release. The volume starts to shrink, at a rate given by the density, plus the three pressures divided by c squared.' },
      { anim: true, say: 'The ball may have any velocity through the matter. The density and the pressures are then those in its own frame. If this one sentence is true everywhere, for balls of every velocity, it contains all ten equations. So it is the whole of Einstein\u2019s equation, without indices.' },
      { anim: true, say: 'In empty space, the right side is zero. The ball keeps its volume at first. But distant masses can still change its shape. This is the Weyl curvature from the last class.' },
    ],
  },
  {
    id: 'pull', chapter: 'Pressure pulls', draw: drawPull,
    html: head(4, 'Pressure pulls') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="2" data-gone><div>${card('Source of the shrinking', M(R`${e_(R`\rho`)} + \frac{${o_('3p')}}{c^2}`))}</div></div>
        <div data-u="1" data-gone class="facts"><div data-at="0:0.18">cold matter:&ensp;${m(R`${e_(R`\rho`)} + 0`)}</div><div data-at="0:0.4">light:&ensp;${m(R`${e_(R`\rho`)} + 3 \cdot ${o_(R`\tfrac13\rho`)} = 2\rho`)}</div></div>
        <div data-s="1" data-u="2" data-gone class="facts"><div data-at="1:0.22">Sun, centre:&ensp;${m(R`p = 2.5\times10^{16}\,\text{Pa}`)}<br>${m(R`\rho c^2 = 1.3\times10^{22}\,\text{J/m}^3`)}</div><div data-at="1:0.45">neutron star, core:&ensp;${m(R`p = 1.3\times10^{34}\,\text{Pa}`)}<br>${m(R`\rho c^2 = 7.2\times10^{34}\,\text{J/m}^3`)}</div></div>
        <div data-s="2" data-gone class="facts"><div data-at="2:0.24">pressure of the light, energy ${m('E')}:&ensp;${m(o_(R`+E/c^2`))}</div><div data-at="2:0.42">tension in the walls:&ensp;${m(o_(R`-E/c^2`))}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.6">${card('Static, isolated, weak field', M(R`M = \int\!\Bigl(${e_(R`\rho`)} + \frac{${o_('p_x + p_y + p_z')}}{c^2}\Bigr)dV = ${e_(R`\int\!\rho\,dV`)}`, 21) + '<p class="center soft small">energy of light and walls together, divided by c²</p>', 'thm')}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'So pressure pulls, too. In cold matter, only the density counts. In light, each of the three pressures is one third of the energy density. Together they count as much as the energy itself. So the ball starts to shrink at twice the rate. That was our first question.' },
      { anim: true, say: 'In ordinary stars, this is a small effect. At the centre of the Sun, the three pressures add only about six parts in a million. In the core of a neutron star, they add about one half. The pressure that holds the star up also makes gravity stronger. This is one reason why a neutron star cannot be too heavy.' },
      { anim: true, say: 'And what does the box of light weigh from outside? The light pushes on the walls, so the walls are under tension, and tension counts with a minus sign. For a box at rest with a weak field, the two cancel in the sum. Far away, the box pulls like its energy, divided by c squared.' },
    ],
  },
  {
    id: 'lambda', chapter: 'The cosmological constant', draw: drawLambda,
    html: head(5, 'The cosmological constant') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.6">${card('With one more term', M(R`${g_(R`G_{\mu\nu}`)} + ${o_(R`\Lambda\, g_{\mu\nu}`)} = ${KA}\,T_{\mu\nu}`), 'thm')}</div>
        <div data-u="1" data-gone><p class="center soft" data-at="0:0.26">Lovelock\u2019s theorem: four dimensions, only<br>${m('g')}, ${m(R`\partial g`)} and ${m(R`\partial\partial g`)}, zero divergence for every metric</p></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.2">${card('Vacuum as a fluid', M(R`\rho_\Lambda = \frac{\Lambda c^2}{8\pi G}, \qquad ${o_(R`p_\Lambda = -\rho_\Lambda c^2`)}`, 25))}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.57">${M(R`\rho_\Lambda + \frac{3p_\Lambda}{c^2} = \rho_\Lambda - 3\rho_\Lambda = -2\rho_\Lambda`, 25)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.05">${M(R`\ddot r = ${e_(R`-\frac{GM}{r^2}`)} ${o_(R`{}+ \frac{\Lambda c^2}{3}\,r`)}`)}<p class="center soft small">outside a spherical mass, weak field, slow motion</p></div></div>
        <div data-s="3" data-gone><div data-at="3:0.05">${card('Measured', M(R`\Lambda = 1.1\times10^{-52}\,\text{m}^{-2}`))}</div></div>
        <div data-s="3" data-gone><p class="center soft" data-at="3:0.75">Einstein added this term in 1917.</p></div>
</div></div>`,
    steps: [
      { anim: true, say: 'Could the left side have another term? Suppose we use only the metric and its first and second derivatives, in four dimensions. Then exactly one more term without divergence is possible: a constant times the metric. The constant is called Lambda, the cosmological constant.' },
      { anim: true, say: 'Move it to the right side, and it looks like a fluid that fills empty space. Its density is constant, and its pressure is minus rho c squared. One minus three is minus two. So if Lambda is positive, a ball of free particles in empty space starts to grow.' },
      { anim: true, say: 'Around a mass, attraction wins nearby. But the repulsion grows with distance.' },
      { anim: true, say: 'The measured Lambda is tiny: one point one times ten to the minus fifty-two per square metre. For the Sun alone, the two would balance about three hundred and sixty light years away. So Lambda matters only for very large systems, and for the universe as a whole.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(5, 'Try one yourself') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Question', `<p>A fluid has density ${m(R`\rho > 0`)} and the pressure ${m('p')} in all directions; ${m(R`\Lambda = 0`)}. A ball of free particles is released in it, at rest relative to the fluid. For which ${m('p')} does its volume not change at first?</p>`)}
        <div data-s="1" data-gone><div data-at="1:0.06">${M(R`\rho + \frac{3p}{c^2} = 0`)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.3">${card('Answer', M(R`p = -\tfrac13\,\rho c^2`) + '<p class="center" data-at="1:0.44">a tension</p>', 'ok')}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. A fluid has the density rho, and the same pressure in all directions. In it, a ball of free particles is released, at rest relative to the fluid. Lambda is zero. For which pressure does the volume not change at first? Pause the video to try it.' },
      { anim: true, say: 'The density plus three times the pressure over c squared must be zero. So the pressure is minus one third of rho c squared. This is a tension. With a higher pressure, the ball starts to shrink. With a lower one, it starts to grow. The fluid that stands for Lambda is here, at minus one.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(5, 'Summary') + `<div class="cols"><div class="col" style="width:440px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card" data-at="0:0.2">${M(R`\nabla_\mu T^{\mu\nu} = 0, \qquad \nabla_\mu G^{\mu\nu} = 0`)}<p>The source: energy, momentum, and their flow.</p></div>
        <div data-s="1" class="card">${M(R`G_{\mu\nu} + \Lambda\,g_{\mu\nu} = ${KA}\,T_{\mu\nu}`)}<p>Newton\u2019s law fixes the constant. Pressure is a source, too.</p></div>
        <div data-s="2" class="card">${M(R`\frac{\ddot V}{V} = -4\pi G\left(\rho + \frac{p_x + p_y + p_z}{c^2}\right) \quad (\Lambda = 0)`, 25)}<p data-at="2:0.5">Next: the equation solved for a sphere.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. The source of gravity is the energy–momentum tensor: energy, momentum, and their flow. Its divergence is zero, and so is the divergence of the Einstein tensor.' },
      { anim: true, say: 'Newton\u2019s law, for weak static fields and slow matter, fixes the constant. And pressure is a source of gravity, just like energy.' },
      { anim: true, say: 'A small ball of free particles tells the whole story. Matter changes its volume, and Weyl curvature changes its shape. In the next class, we solve the equation for a sphere: outside a star, and inside it. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/general-relativity/einstein-equation'] = { scenes: SCENES, ...{"duration":477.933,"steps":[{"scene":0,"step":0,"start":0.0,"end":18.5667},{"scene":1,"step":0,"start":18.5667,"end":34.4},{"scene":1,"step":1,"start":34.4,"end":55.3},{"scene":2,"step":0,"start":55.3,"end":76.5333},{"scene":2,"step":1,"start":76.5333,"end":90.3},{"scene":3,"step":0,"start":90.3,"end":109.9},{"scene":3,"step":1,"start":109.9,"end":130.4},{"scene":4,"step":0,"start":130.4,"end":147.4667},{"scene":4,"step":1,"start":147.4667,"end":166.5333},{"scene":4,"step":2,"start":166.5333,"end":183.2333},{"scene":5,"step":0,"start":183.2333,"end":198.9667},{"scene":5,"step":1,"start":198.9667,"end":215.0667},{"scene":5,"step":2,"start":215.0667,"end":230.8},{"scene":6,"step":0,"start":230.8,"end":239.4667},{"scene":6,"step":1,"start":239.4667,"end":250.7},{"scene":7,"step":0,"start":250.7,"end":268.8667},{"scene":7,"step":1,"start":268.8667,"end":285.1},{"scene":7,"step":2,"start":285.1,"end":297.1667},{"scene":8,"step":0,"start":297.1667,"end":314.8},{"scene":8,"step":1,"start":314.8,"end":334.0667},{"scene":8,"step":2,"start":334.0667,"end":351.5},{"scene":9,"step":0,"start":351.5,"end":367.9333},{"scene":9,"step":1,"start":367.9333,"end":384.3667},{"scene":9,"step":2,"start":384.3667,"end":389.9},{"scene":9,"step":3,"start":389.9,"end":405.0333},{"scene":10,"step":0,"start":405.0333,"end":423.0},{"scene":10,"step":1,"start":423.0,"end":442.4333},{"scene":11,"step":0,"start":442.4333,"end":453.7333},{"scene":11,"step":1,"start":453.7333,"end":461.6667},{"scene":11,"step":2,"start":461.6667,"end":477.9333}],"cues":[[0.3,3.27,"Welcome to this class on Einstein’s equation."],[3.27,7.96,"Fill a box with light, and let a few small pebbles float freely inside it."],[7.96,12.99,"The light draws the pebbles together twice as strongly as cold matter with the same energy would."],[12.99,14.63,"Why twice?"],[14.63,18.57,"The answer is in the equation that says how matter curves spacetime."],[18.87,20.8,"First, the source."],[20.8,23.61,"For Newton, it is the density of mass."],[23.61,28.19,"In relativity, all energy has inertia, so we take the density of energy."],[28.19,31.73,"Here is a cloud of particles at rest, called dust."],[31.73,34.4,"Its energy density is rho c squared."],[34.7,37.04,"Now the cloud moves past you."],[37.04,40.41,"Each particle has more energy, by a factor gamma."],[40.41,46.08,"And the cloud is shorter, so each cubic metre holds more particles, by another factor gamma."],[46.08,49.42,"The energy density is larger by gamma squared."],[49.42,52.64,"No scalar and no vector changes like this."],[52.64,55.3,"We need a tensor with two indices."],[55.6,58.03,"This is the energy–momentum tensor."],[58.03,61.16,"The lesson page calls it the stress–energy tensor."],[61.16,64.27,"Take a small box in a local inertial frame."],[64.27,68.21,"The first component is the energy inside, per unit volume."],[68.21,72.58,"The next three are the flow of energy through the faces, divided by c."],[72.58,76.53,"And energy that flows carries momentum, so the first column is the same."],[76.83,79.44,"The other nine are the flow of momentum."],[79.44,83.13,"X momentum that flows through the face across x is a pressure."],[83.13,86.81,"If it flows through another face, it is a shear stress."],[86.81,90.3,"The table is symmetric, so ten numbers are independent."],[90.6,93.17,"Why is pressure a flow of momentum?"],[93.17,95.8,"Look at a surface inside a gas."],[95.8,99.75,"Particles that move to the right carry positive momentum to the right."],[99.75,103.7,"Particles that move to the left carry negative momentum to the left."],[103.7,106.6,"Both count as a positive flow to the right."],[106.6,109.9,"So there is a pressure, although the gas as a whole is at rest."],[110.2,114.68,"A perfect fluid has no shear stress and no heat flow in its rest frame."],[114.68,117.62,"Only the density and one pressure are left."],[117.62,122.04,"For cold matter, the pressure is very small compared with rho c squared."],[122.04,126.53,"For light that moves in all directions, it is one third of the energy density."],[126.53,130.4,"And in a stretched wire it is negative along the wire: a tension."],[130.7,132.43,"Now conservation."],[132.43,136.99,"What flows into a small box, and does not flow out, stays inside."],[136.99,142.14,"In a local inertial frame, this is true for energy, and for each component of momentum."],[142.14,147.47,"In curved spacetime, we write it with the covariant derivative: the divergence of T is zero."],[147.77,151.58,"So the other side of the equation must have no divergence either."],[151.58,154.39,"The first idea is the Ricci tensor."],[154.39,157.5,"But its divergence is half the gradient of R."],[157.5,160.42,"Then the trace of T would be the same everywhere."],[160.42,165.04,"For cold matter, that means the same density inside a star and outside."],[165.04,166.53,"This cannot be right."],[166.83,170.19,"The cure is the Einstein tensor from the last class."],[170.19,173.29,"Its divergence is zero for every metric."],[173.29,177.11,"So we set it equal to a constant, kappa, times T."],[177.11,181.14,"Now the conservation of energy and momentum is not an extra assumption."],[181.14,183.23,"It follows from the equation."],[183.53,185.49,"Next, the constant."],[185.49,188.34,"First, we solve for the Ricci tensor."],[188.34,193.3,"The trace of the equation says that R is minus kappa T, where T is the trace."],[193.3,196.0,"Put this back, and you get this form."],[196.0,198.97,"In empty space, the Ricci tensor is zero."],[199.27,201.27,"Now compare with Newton."],[201.27,206.2,"Take matter at rest with a small pressure, and a weak field that does not change in time."],[206.2,211.95,"Then the zero zero component on the left is the Laplacian of the potential, divided by c squared."],[211.95,215.07,"On the right is one half of kappa rho c squared."],[215.37,219.76,"Newton’s law says that the Laplacian of the potential is four pi G rho."],[219.76,223.86,"The two agree if kappa is eight pi G over c to the fourth."],[223.86,226.32,"So the only constant is fixed."],[226.32,230.8,"The lesson page shows that the other nine equations hold too, to first order."],[231.1,232.79,"How large is it?"],[232.79,237.05,"Kappa is about two times ten to the minus forty-three, per newton."],[237.05,239.47,"So spacetime is extremely stiff."],[239.77,244.88,"Inside the Earth, the curvature scalar is ten to the minus twenty-two per square metre."],[244.88,248.37,"As a length, this is two thirds of the distance to the Sun."],[248.37,250.7,"The Earth is much smaller than that."],[251.0,253.1,"What does the equation say?"],[253.1,258.52,"Inside matter, release a small ball of free particles, at rest relative to one another."],[258.52,263.04,"Use the local inertial frame of the particle in the middle, at the moment of release."],[263.04,268.87,"The volume starts to shrink, at a rate given by the density, plus the three pressures divided by c squared."],[269.17,271.99,"The ball may have any velocity through the matter."],[271.99,275.53,"The density and the pressures are then those in its own frame."],[275.53,281.6,"If this one sentence is true everywhere, for balls of every velocity, it contains all ten equations."],[281.6,285.1,"So it is the whole of Einstein’s equation, without indices."],[285.4,288.51,"In empty space, the right side is zero."],[288.51,291.21,"The ball keeps its volume at first."],[291.21,294.24,"But distant masses can still change its shape."],[294.24,297.17,"This is the Weyl curvature from the last class."],[297.47,299.63,"So pressure pulls, too."],[299.63,302.66,"In cold matter, only the density counts."],[302.66,306.77,"In light, each of the three pressures is one third of the energy density."],[306.77,309.85,"Together they count as much as the energy itself."],[309.85,312.94,"So the ball starts to shrink at twice the rate."],[312.94,314.8,"That was our first question."],[315.1,318.23,"In ordinary stars, this is a small effect."],[318.23,322.87,"At the centre of the Sun, the three pressures add only about six parts in a million."],[322.87,326.76,"In the core of a neutron star, they add about one half."],[326.76,330.63,"The pressure that holds the star up also makes gravity stronger."],[330.63,334.07,"This is one reason why a neutron star cannot be too heavy."],[334.37,337.42,"And what does the box of light weigh from outside?"],[337.42,342.92,"The light pushes on the walls, so the walls are under tension, and tension counts with a minus sign."],[342.92,347.05,"For a box at rest with a weak field, the two cancel in the sum."],[347.05,351.5,"Far away, the box pulls like its energy, divided by c squared."],[351.8,354.28,"Could the left side have another term?"],[354.28,359.43,"Suppose we use only the metric and its first and second derivatives, in four dimensions."],[359.43,364.64,"Then exactly one more term without divergence is possible: a constant times the metric."],[364.64,367.93,"The constant is called Lambda, the cosmological constant."],[368.23,372.65,"Move it to the right side, and it looks like a fluid that fills empty space."],[372.65,376.99,"Its density is constant, and its pressure is minus rho c squared."],[376.99,379.69,"One minus three is minus two."],[379.69,384.37,"So if Lambda is positive, a ball of free particles in empty space starts to grow."],[384.67,387.66,"Around a mass, attraction wins nearby."],[387.66,389.9,"But the repulsion grows with distance."],[390.2,395.66,"The measured Lambda is tiny: one point one times ten to the minus fifty-two per square metre."],[395.66,400.48,"For the Sun alone, the two would balance about three hundred and sixty light years away."],[400.48,405.03,"So Lambda matters only for very large systems, and for the universe as a whole."],[405.33,407.13,"Here is one for you."],[407.13,411.26,"A fluid has the density rho, and the same pressure in all directions."],[411.26,415.84,"In it, a ball of free particles is released, at rest relative to the fluid."],[415.84,417.71,"Lambda is zero."],[417.71,421.14,"For which pressure does the volume not change at first?"],[421.14,423.0,"Pause the video to try it."],[423.3,427.68,"The density plus three times the pressure over c squared must be zero."],[427.68,431.31,"So the pressure is minus one third of rho c squared."],[431.31,433.0,"This is a tension."],[433.0,436.21,"With a higher pressure, the ball starts to shrink."],[436.21,438.96,"With a lower one, it starts to grow."],[438.96,442.43,"The fluid that stands for Lambda is here, at minus one."],[442.73,444.3,"Let us sum up."],[444.3,449.41,"The source of gravity is the energy–momentum tensor: energy, momentum, and their flow."],[449.41,453.73,"Its divergence is zero, and so is the divergence of the Einstein tensor."],[454.03,458.63,"Newton’s law, for weak static fields and slow matter, fixes the constant."],[458.63,461.67,"And pressure is a source of gravity, just like energy."],[461.97,465.38,"A small ball of free particles tells the whole story."],[465.38,469.46,"Matter changes its volume, and Weyl curvature changes its shape."],[469.46,474.88,"In the next class, we solve the equation for a sphere: outside a star, and inside it."],[474.88,476.66,"Thank you for watching."]]} };
})();
