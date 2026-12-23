/* Made by /videos/classes/build.py from kit.js and scenes/physics/general-relativity/rotating-black-holes.js: change those, not this file. */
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

/* Class video for physics/general-relativity/rotating-black-holes: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in GUIDE.md. Lengths are in units of GM/c^2, times in GM/c^3, and x is the spin chi.
 * Horizons, static limit, orbits, light cones and falling bodies are computed from the Kerr metric in Boyer-Lindquist coordinates; sections and views
 * from above are maps in which r is the distance from the centre, not true shapes. Violet is the horizon, orange what belongs to rotation, green the area
 * (irreducible mass, entropy), blue a body or an observer, yellow light and temperature, red a negative energy or a mistake. Ranges of go() are the
 * places of the phrases in work/physics/general-relativity/rotating-black-holes/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

/** Value at u of a movement through the points [u, value], smooth between them. */
const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const G = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
const left = u => 1 - go(u, 0, 0.07);   // 1 at the start of a step, soon 0: what the step before has left behind
const HZ = C.acc, HZ2 = '#b9b2ff', RO = C.o, AR = C.g, BO = C.b, LI = C.y, NE = C.r, WH = '#ffffff', HOLE = '#06080d';
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
const mt = s => `<span style="text-transform:none">${m(s)}</span>`;   // a formula inside the heading of a card
const circ = (x, y, r, fill, stroke = 'none', wd = 2, extra = '') => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(Math.max(0, r))}" fill="${fill}" stroke="${stroke}" stroke-width="${wd}" ${extra}/>`;
const put2 = (op, x, y, k, s) => op <= 0 ? '' : `<g opacity="${n2(op)}" transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})">${s}</g>`;

// ---- the Kerr metric, G = M = c = 1 ----
const root1 = x => Math.sqrt(Math.max(0, 1 - x * x));
const rp = x => 1 + root1(x), rE = (x, th) => 1 + root1(x * Math.cos(th));
const omg = (x, r) => 2 * x / (r ** 3 + x * x * r + 2 * x * x), gpp = (x, r) => r * r + x * x + 2 * x * x / r;
const omR = (x, r, s) => omg(x, r) + s * Math.sqrt(Math.max(0, r * r - 2 * r + x * x)) / gpp(x, r);   // the greatest (s = 1) and the least (s = -1) angular velocity in the equatorial plane
const isco = x => { const y = Math.abs(x), a = 1 + Math.cbrt(1 - y * y) * (Math.cbrt(1 + y) + Math.cbrt(1 - y)), b = Math.sqrt(3 * y * y + a * a); return 3 + b - (x < 0 ? -1 : 1) * Math.sqrt(Math.max(0, (3 - a) * (3 + a + 2 * b))); };   // x < 0: against the rotation
const kep = (x, r) => 1 / (r ** 1.5 + x), eff = x => 1 - Math.sqrt(1 - 2 / (3 * isco(x))), mirr = x => Math.sqrt(rp(x) / 2);
/** An equatorial geodesic with the energy E, the angular momentum L and the squared rest mass mu, from r0 outwards or inwards: samples [t, r, phi]. */
function fall(x, E, L, mu, r0, dir, tmax, rmax = 1e9) {
  const B = (L - x * E) ** 2, D = r => r * r - 2 * r + x * x, P = r => E * (r * r + x * x) - x * L, Q = r => P(r) ** 2 - D(r) * (mu * r * r + B);
  const f = ([r, v]) => { const d = D(r), p = P(r), k = x * E - L; return [v, 2 * E * r * p - (r - 1) * (mu * r * r + B) - d * mu * r, x * p / d - k, (r * r + x * x) * p / d - x * k]; };
  let s = [r0, dir * Math.sqrt(Math.max(0, Q(r0))), 0, 0], n = 0; const out = [[0, r0, 0]];
  while (n++ < 20000 && s[3] < tmax && s[0] < rmax) {
    const a = f(s), h = Math.min(0.03 / s[0], 0.12 / Math.abs(a[3])), st = (k, q) => s.map((z, i) => z + q * k[i]), b = f(st(a, h / 2)), c = f(st(b, h / 2)), d = f(st(c, h));
    s = s.map((z, i) => z + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); if (s[3] - out[out.length - 1][0] > 0.18) out.push([s[3], s[0], s[2]]);
  }
  return out;
}
const at = (w, t) => { if (t <= w[0][0]) return w[0]; let a = 0, b = w.length - 1; if (t >= w[b][0]) return w[b]; while (b - a > 1) { const c = (a + b) >> 1; if (w[c][0] > t) b = c; else a = c; } const s = (t - w[a][0]) / (w[b][0] - w[a][0]); return w[a].map((z, i) => lerp(z, w[b][i], s)); };
const back = w => w.slice(1).reverse().map(([t, r, f]) => [-t, r, -f]).concat(w);   // a path through a closest point: the way in is the mirror image of the way out
const DROP0 = fall(0, 1, 0, 1, 7.4, -1, 36), DROP9 = fall(0.9, 1, 0, 1, 7.4, -1, 62);   // a stone at rest far away, no angular momentum
const SHIP = back(fall(0.9, 1, 2.636038969321074, 1, 1.8, 0, 70, 9));                 // free fall from far away, closest point 1.8: inside the ergosphere
// The Penrose process: chi = 0.99, E = 1 for the unit rest mass, break-up at the closest point r = 1.28 into two flashes that leave at a right angle to the radius
const PX9 = 0.99, RB = 1.28, IN = back(fall(PX9, 1, 2.212516150113431, 1, RB, 0, 70, 7)).filter(q => q[0] <= 0), OUT = fall(PX9, 1.125, 2.61001453510209, 0, RB, 0, 70, 7), NEG = fall(PX9, -0.125, -0.3974983849886589, 0, RB, 0, 34);

// ---- pictures of the hole ----
const polar = (cx, cy, k, r, f) => [cx + k * r * Math.cos(f), cy - k * r * Math.sin(f)];
const track = (cx, cy, k, w, t0, t1, c, wd = 3, extra = '') => t1 <= t0 ? '' : path(PX, [at(w, t0), ...w.filter(q => q[0] > t0 && q[0] < t1), at(w, t1)].map(q => polar(cx, cy, k, q[1], q[2])), c, wd, extra);
/** An arc with an arrowhead at its end; angles in radians, anticlockwise from the right. */
function arc(cx, cy, r, a0, a1, c, wd = 3) {
  const p = Array.from({ length: 21 }, (_, i) => polar(cx, cy, r, 1, lerp(a0, a1, i / 20))), s = Math.sign(a1 - a0), e = p[20], d = [-Math.sin(a1) * s, -Math.cos(a1) * s], n = [-d[1], d[0]], h = wd * 3.4;
  return path(PX, p, c, wd) + area(PX, [add(e, d, h), add(e, n, h * 0.5), add(e, n, -h * 0.5)], c);
}
/** The hole seen from above; it turns by `turn`. */
function above(cx, cy, k, x, turn = 0, ergo = 1) {
  let o = x > 0.02 && ergo > 0 ? G(ergo, circ(cx, cy, 2 * k, RO, 'none', 0, 'fill-opacity="0.2"') + circ(cx, cy, 2 * k, 'none', RO, 2.5)) : '';
  o += circ(cx, cy, k * rp(x), HOLE, HZ, 3.5); if (x > 0.02) for (let i = 0; i < 3; i++) o += arc(cx, cy, k * rp(x) * 0.7, turn + i * TAU / 3, turn + i * TAU / 3 + 1.1, HZ, 2.5);
  return o;
}
/** Section that contains the axis: r and theta drawn as polar coordinates. */
function section(cx, cy, k, x, ergo = 0, inner = 0) {
  const e = Array.from({ length: 121 }, (_, i) => { const th = TAU * i / 120, r = k * rE(x, th); return [cx + r * Math.sin(th), cy - r * Math.cos(th)]; });
  return G(ergo, area(PX, e, RO, 'opacity="0.24"') + path(PX, e, RO, 3)) + circ(cx, cy, k * rp(x), HOLE, HZ, 4) + (inner > 0 && x > 0 ? G(inner, circ(cx, cy, k * (2 - rp(x)), 'none', C.ink2, 2, DASH)) : '');
}
/** The scale of r from the centre to the right, 0 to 2, in units of GM/c^2. */
const ruler = (cx, y, k) => line(PX, cx, y, cx + 2.2 * k, y, C.ink3, 2) + [0, 1, 2].map(i => line(PX, cx + i * k, y - 6, cx + i * k, y + 6, C.ink3, 2) + text(cx + i * k, y + 28, `${i}`, C.ink2, 19)).join('') + mth(cx - 16, y + 8, '/r/ in /GM/&#47;/c/^{2}', C.ink2, 21, 'end');
const MAP = (x, y) => text(x, y, 'a map: r is a coordinate, not a measured distance', C.ink2, 18);
/** The hole in space: the horizon as a globe that has turned by `turn`, the static limit as an orange cage. */
function solid(cx, cy, k, x, turn, el, cage = 0, J = 1) {
  const q = space(cx, cy, k, 0, el), g = globe(cx, cy, k * rp(x), turn, el), top = q([0, 0, 2.35]), rim = (r, z) => Array.from({ length: 41 }, (_, i) => q([r * Math.cos(i * TAU / 40), r * Math.sin(i * TAU / 40), z]));
  let o = G(J, line(PX, ...q([0, 0, -2.1]), ...q([0, 0, 0]), C.ink3, 2, DASH)) + g.ball({ fill: HOLE, line: '#5b52a8', edge: HZ, back: 0.12 });
  if (cage > 0) { let s = ''; for (let i = 0; i < 12; i++) s += path(PX, Array.from({ length: 25 }, (_, j) => { const th = Math.PI * j / 24, r = rE(x, th); return q([r * Math.sin(th) * Math.cos(i * TAU / 12), r * Math.sin(th) * Math.sin(i * TAU / 12), r * Math.cos(th)]); }), RO, 1.6); for (let j = 1; j < 6; j++) { const th = Math.PI * j / 6, r = rE(x, th); s += path(PX, rim(r * Math.sin(th), r * Math.cos(th)), RO, j === 3 ? 3 : 1.6); } o += G(cage, s); }
  return o + G(J, arrow(PX, ...q([0, 0, rp(x) * 1.0]), ...top, RO, 5));
}
/** Light cone in the plane of time (up) and the direction of rotation (right), in distances measured there: its edges are the greatest and the least angular velocity. */
function cone(cx, cy, h, x, r, pick = 0) {
  const w = Math.sqrt(gpp(x, r)), a = w * omR(x, r, -1), b = w * omR(x, r, 1), e = s => [cx + h * s, cy - h];
  return area(PX, [[cx, cy], e(a), e(b)], LI, 'opacity="0.2"') + line(PX, cx, cy, ...e(a), LI, 4) + line(PX, cx, cy, ...e(b), LI, 4) + `<ellipse cx="${n2(cx + h * (a + b) / 2)}" cy="${n2(cy - h)}" rx="${n2(h * (b - a) / 2)}" ry="${n2(h * (b - a) * 0.09)}" fill="${LI}" fill-opacity="0.25" stroke="${LI}" stroke-width="2.5"/>` + (pick ? arrow(PX, cx, cy, cx, cy - h * 0.86, r > 2 ? BO : NE, 6, pick) + circ(cx, cy, 7, WH) : '');
}
/** The mass of a rotating hole as the long side of a right triangle: M^2 = Mirr^2 + (cJ/2GMirr)^2. a is the short side of rotation, b the irreducible mass. */
const tri = (x0, y0, k, a, b, op = [1, 1, 1]) => { const A = [x0, y0 - k * b], B = [x0 + k * a, y0]; return G(op[2], area(PX, [[x0, y0], A, B], HZ, 'opacity="0.12"') + line(PX, ...A, ...B, HZ, lerp(18, 8, go(a, 0, 0.2)))) + G(op[1], line(PX, x0, y0, ...B, RO, 8)) + G(op[0], line(PX, x0, y0, ...A, AR, 8)) + G(Math.min(op[0], op[1]), a > 0.12 ? corner(PX, [x0, y0], [1, 0], [0, -1], 20, C.ink2, 2) : ''); };
const legs = x => { const b = mirr(x); return [x / (2 * b), b]; };

function drawTitle(root, step, u) {
  put(root, '.fig', svg(1280, 720, solid(640, 372, 205, 0.95, 0.3 + 3.2 * u, 20 * RAD, 0.75, 0), null));
}

function drawKerr(root, step, u) {
  const cx = 250, cy = 236, k = 100; let o = '', x = 0.9, none = false;
  if (step < 1) { const J = go(u, 0.46, 0.52); o = solid(cx, cy, k, x, 5.5 * u, 20 * RAD, 0, 1) + G(J, mth(cx + 40, 30, '/J/', RO, 30)) + G(go(u, 0.38, 0.44), mth(cx + k * 1.24, cy + k * 1.3, '/M/', HZ2, 30)); }
  else {
    x = step < 2 ? keys(u, [[0.03, 0.9], [0.28, 0], [0.49, 0], [0.95, 1]]) : keys(u, [[0.62, 1], [0.8, 0.9]]); const f = step < 2 ? go(u, 0, 0.08) : 1, no = step < 2 ? 0 : go(u, 0.04, 0.1) * (1 - go(u, 0.44, 0.5)); none = no > 0.5;
    const rul = ruler(cx, 458, k);
    const lab = G(1 - no, line(PX, cx + k * rp(x), cy, cx + k * rp(x), 458, HZ, 2, DASH) + mth(cx + k * rp(x) * 0.72 + 26, cy - k * rp(x) * 0.72 - 12, '/r/_{+}', HZ2, 28) + (x > 0.5 ? G(clamp((x - 0.5) * 6), mth(cx, cy + 9, '/r/_{−}', C.ink2, 26)) : ''));
    o = G(step < 2 ? left(u) : 0, solid(cx, cy, k, 0.9, 5.5, 20 * RAD, 0, 1) + mth(cx + 40, 30, '/J/', RO, 30) + mth(cx + k * 1.24, cy + k * 1.3, '/M/', HZ2, 30)) + G(f, G(1 - 0.92 * no, section(cx, cy, k, x, 0, 1)) + MAP(cx, 22) + rul + lab + G(no, text(cx, cy - 6, 'χ > 1', NE, 30, 'middle', 'font-weight="700"') + text(cx, cy + 32, 'no horizon', NE, 26)));
  }
  say(root, '.r-x', none ? '> 1' : fx(x)); say(root, '.r-p', none ? 'none' : fx(rp(x), 3)); say(root, '.r-m', none ? 'none' : fx(2 - rp(x), 3));
  // spins on a logarithmic scale
  const X = v => 60 + 440 * (Math.log10(v) + 2) / 5, s = step < 2 ? 0 : 1; let q = '';
  if (s) {
    const a = go(u, 0.41, 0.47), b = go(u, 0.51, 0.62); q = line(PX, 40, 92, 530, 92, C.ink3, 2.5) + [0.01, 0.1, 1, 10, 100, 1000].map(v => line(PX, X(v), 86, X(v), 98, C.ink3, 2) + text(X(v), 124, `${v}`, C.ink2, 19)).join('') + text(24, 99, 'χ', C.ink2, 22)
      + `<rect x="40" y="84" width="${n2(X(1) - 40)}" height="16" fill="${HZ}" opacity="0.35"/>` + line(PX, X(1), 66, X(1), 104, HZ, 4) + text(X(1), 22, 'largest spin', HZ2, 19) + text(X(1), 46, 'of a black hole', HZ2, 19)
      + G(a, dot(PX, X(0.218), 92, LI, 11) + text(X(0.218) - 6, 66, 'Sun 0.22', LI, 21, 'end')) + G(b, dot(PX, lerp(X(1), X(738), b), 92, BO, 11) + G(go(u, 0.6, 0.64), text(X(738) - 4, 66, 'Earth 738', BO, 21)));
  }
  figs(root, svg(500, 500, o), s ? svg(560, 170, q) : ''); late(root, step, u);
}

function drawErgo(root, step, u) {
  const x = 0.9, cx = 250, cy = 246, k = 100; let o, q = '';
  if (step < 1) {
    const r = keys(u, [[0.4, 4.5], [0.58, 2]]), e = go(u, 0.58, 0.65), X = Math.min(cx + k * r, 700); o = section(cx, cy, k, x, e, 0) + line(PX, cx, 18, cx, cy - k * rp(x), C.ink3, 2, DASH) + line(PX, cx, cy + k * rp(x), cx, 468, C.ink3, 2, DASH) + MAP(cx, 491);
    o += G(e, text(cx - 150, 72, 'static limit', RO, 23) + line(PX, cx - 118, 82, cx - k * rE(x, 0.95) * Math.sin(0.95), cy - k * rE(x, 0.95) * Math.cos(0.95), RO, 2)) + text(cx, cy + 8, 'horizon', HZ2, 22) + G(go(u, 0.79, 0.84), dot(PX, cx, cy - k * rp(x), WH, 8) + dot(PX, cx, cy + k * rp(x), WH, 8)) + G(go(u, 0.88, 0.93), dot(PX, cx - 2 * k, cy, WH, 8) + dot(PX, cx + 2 * k, cy, WH, 8) + mth(cx + 2 * k + 24, cy + 8, '/r/_{s}', C.ink, 28));
    q = G(go(u, 0.06, 0.12), line(PX, 60, 262, 500, 262, C.ink3, 2) + text(498, 288, 'direction of rotation →', RO, 20, 'end') + text(66, 28, 'time ↑', C.ink2, 20, 'start') + cone(240, 262, 205, x, r, 1) + text(252, 288, 'at rest ↑', r > 2.001 ? BO : NE, 21, 'end')) + text(514, 28, `r = ${fx(r)} GM/c²`, C.ink, 21, 'end');
    if (r < 2.41) o += G(go(-r, -2.4, -2.3), dot(PX, X, cy, BO, 9));
  } else {
    const K = 74, t = lerp(-37, 37, seg(u, 0.7, 0.98)), w = at(SHIP, t), P = polar(cx, cy + 4, K, w[1], w[2] - 1.2), L = SHIP.map(([a, b, c]) => [a, b, c - 1.2]), f = go(u, 0, 0.1), inn = w[1] < 2;
    o = G(1 - f, section(cx, cy, k, x, 1, 0) + text(cx, cy + 8, 'horizon', HZ2, 22)) + G(f, above(cx, cy + 4, K, x, 6 * u) + text(484, 484, 'seen from above', C.ink2, 21, 'end') + mth(cx - 90, 484, 'ergosphere', RO, 24) + line(PX, cx - 80, 460, cx - 40, cy + 4 + K * 1.68, RO, 2) + (u > 0.695 ? track(cx, cy + 4, K, L, -37, t, BO, 3.5) + dot(PX, ...P, inn ? WH : BO, 9) : ''));
    q = '';
  }
  figs(root, svg(500, 500, o), step < 1 ? svg(530, 300, q) : ''); late(root, step, u);
}

function drawDrag(root, step, u) {
  const W = 560, H = 404, k = 30, cx = 262, cy = 202, T0 = step < 1 ? lerp(0, 36, seg(u, 0.5, 0.97)) : 36, T9 = step < 1 ? lerp(-88, -20, u) : lerp(-20, 62, u);   // T9: time at the rotating hole, the stone is dropped at 0
  const web = [4, 6].map(r => circ(cx, cy, r * k, 'none', C.rule, 1.4)).join('');
  if (step < 2) {
    const one = (x, w, t, turn) => web + above(cx, cy, k, x, turn) + (t >= 0 ? track(cx, cy, k, w, 0, t, BO, 3.5) + dot(PX, ...polar(cx, cy, k, ...at(w, t).slice(1)), WH, 9) : dot(PX, ...polar(cx, cy, k, 7.4, 0), WH, 9));
    const y = step < 1 ? 0.4 : lerp(0.4, 1, go(u, 0.02, 0.08)), OM = 0.9 / (2 * rp(0.9));
    figs(root, svg(W, H, one(0, DROP0, T0, 0) + text(16, 30, 'no spin: χ = 0', C.ink, 22, 'start')), svg(W, H, G(y, one(0.9, DROP9, T9, OM * T9) + text(16, 30, 'χ = 0.9', C.ink, 22, 'start'))), '');
  } else {
    // allowed angular velocities in the equatorial plane, chi = 0.9, against r
    const x = 0.9, p = plane(640, 500, [0.55, 7.1], [-0.27, 0.5]), h = rp(x), r = keys(u, [[0.32, 5.6], [0.44, 2], [0.53, 2], [0.66, 1.6], [0.72, 1.6], [0.8, h]]), pts = s => Array.from({ length: 121 }, (_, i) => { const q = h + (7.1 - h) * (i / 120) ** 2.4; return [q, omR(x, q, s)]; }), up = pts(1), dn = pts(-1), a = go(u, 0.1, 0.18), l = go(u, 0.34, 0.4), e = go(u, 0.78, 0.84);
    let o = line(p, h, -0.27, h, 0.5, HZ, 3) + `<rect x="0" y="0" width="${n2(p.X(h))}" height="500" fill="${HOLE}" opacity="0.8"/>` + line(p, h, 0, 7.1, 0, C.ink3, 2) + G(a, area(p, [...up, ...dn.slice().reverse()], BO, 'opacity="0.18"') + path(p, up, BO, 4) + path(p, dn, BO, 4));
    o += path(p, up.map(q => [q[0], omg(x, q[0])]), RO, 3, DASH) + [2, 3, 4, 5, 6].map(i => line(p, i, -0.006, i, 0.006, C.ink3, 2) + text(p.X(i), p.Y(0) + 28, `${i}`, C.ink2, 19)).join('') + mth(p.X(6.65), p.Y(0) + 28, '/r/', C.ink2, 24) + mth(p.X(4.3), p.Y(0.44) , 'Ω = d/φ/&#47;d/t/', C.ink, 26);
    o += G(a, mth(p.X(4.15), p.Y(0.245), 'fastest', '#8fc0ff', 24) + mth(p.X(4.6), p.Y(-0.19), 'slowest', '#8fc0ff', 24)) + mth(p.X(3.1), p.Y(0.088), '/ω/', RO, 28) + G(l, line(p, 2, 0, 2, 0.5, RO, 2, DASH) + line(PX, p.X(2), p.Y(0) + 36, p.X(2), 500, RO, 2, DASH) + text(p.X(2) + 12, 486, 'static limit', RO, 21, 'start')) + text(p.X(h) - 10, 486, 'horizon', HZ2, 21, 'end');
    o += G(a, line(p, r, omR(x, r, -1), r, omR(x, r, 1), WH, 5) + dot(p, r, omR(x, r, 1), BO, 9) + dot(p, r, omR(x, r, -1), BO, 9)) + G(e, dot(p, h, omg(x, h), WH, 11) + mth(p.X(h) - 14, p.Y(omg(x, h)) + 9, 'Ω_{/H/}', HZ2, 28, 'end'));
    figs(root, '', '', svg(640, 500, o)); say(root, '.r-r', fx(r)); say(root, '.r-lo', fx(omR(x, r, -1), 3)); say(root, '.r-hi', fx(omR(x, r, 1), 3)); root.querySelector('.r-lo').style.color = omR(x, r, -1) > 0.0005 ? NE : BO;
  }
  late(root, step, u);
}

// phases of the two orbiting bodies: the angular velocities summed over the steps while the spin changes
const SPIN = [u => keys(u, [[0.5, 0], [0.8, 0.9]]), u => keys(u, [[0.05, 0.9], [0.32, 0], [0.54, 0], [0.62, 0.9], [0.72, 0.9], [0.8, 1]])];
const PHASE = (() => { const o = [[0, 0]], N = 120; for (let j = 0; j < 2; j++) for (let i = 0; i < N; i++) { const x = SPIN[j]((i + 0.5) / N), l = o[o.length - 1]; o.push([l[0] + 190 / N * kep(x, isco(x)), l[1] - 190 / N * kep(-x, isco(-x))]); } return (j, u) => { const z = (j + u) * N, i = Math.min(Math.floor(z), o.length - 2); return add(o[i], add(o[i + 1], o[i], -1), z - i); }; })();
// the gas of the disc: grains that go round with the angular velocity of a circular orbit and drift inwards; the angles are summed in advance
const GN = 90, grain = (z, u) => (z + 1 - 0.35 * u) % 1, GAS = Array.from({ length: 64 }, (_, i) => { const z = (i * 0.618034) % 1, w = [i * 2.399963]; for (let j = 0; j < GN; j++) { const v = (j + 0.5) / GN, x = SPIN[1](v); w.push(w[j] + 190 / GN * kep(x, lerp(isco(x), 9.1, grain(z, v)))); } return [z, w]; });
function drawOrbits(root, step, u) {
  const cx = 250, cy = 250, k = 25.5, x = SPIN[step](u), a = isco(x), b = isco(-x), [f, g] = PHASE(step, u), two = step < 1 ? 1 : left(u), arr = step < 1 ? go(u, 0.52, 0.58) : 1, gas = step < 1 ? 0 : go(u, 0.04, 0.12); let o = '';
  if (gas > 0) { let s = `<path fill-rule="evenodd" fill="${LI}" opacity="0.13" d="M${cx - 9.3 * k} ${cy} a${9.3 * k} ${9.3 * k} 0 1 0 ${18.6 * k} 0 a${9.3 * k} ${9.3 * k} 0 1 0 ${-18.6 * k} 0 M${n2(cx - a * k)} ${cy} a${n2(a * k)} ${n2(a * k)} 0 1 0 ${n2(2 * a * k)} 0 a${n2(a * k)} ${n2(a * k)} 0 1 0 ${n2(-2 * a * k)} 0"/>`; GAS.forEach(([z0, w]) => { const z = grain(z0, u), i = Math.min(Math.floor(u * GN), GN - 1), P = polar(cx, cy, k, lerp(a, 9.1, z), lerp(w[i], w[i + 1], u * GN - i)); s += circ(...P, 3.2, LI, 'none', 0, `opacity="${n2(0.8 * Math.min(1, 9 * z, 9 * (1 - z)))}"`); }); o += G(gas, s); }
  o += above(cx, cy, k, x, f * 0.8, 1) + circ(cx, cy, a * k, 'none', AR, 3.5) + G(two, circ(cx, cy, b * k, 'none', NE, 3.5) + dot(PX, ...polar(cx, cy, k, a, f), WH, 9) + dot(PX, ...polar(cx, cy, k, b, g + 2.4), WH, 9));
  o += G(two * arr, arc(cx, cy, b * k + 12, -2.3, -2.62, NE, 3) + arc(cx, cy, a * k + 12, 0.6, 0.6 + 1.1 / Math.sqrt(a / 2.3), AR, 3)) + text(14, 28, 'seen from above', C.ink2, 20, 'start');
  let q;
  if (step < 1) {
    const p = plane(520, 330, [-0.1, 1.32], [-1.2, 10]), c = s => curve(p, v => isco(s * v), 0, 1, s > 0 ? AR : NE, 4); q = line(p, 0, 0, 1, 0, C.ink3, 2) + line(p, 0, 0, 0, 9.6, C.ink3, 2) + [0, 3, 6, 9].map(v => text(p.X(0) - 10, p.Y(v) + 7, `${v}`, C.ink2, 19, 'end') + line(p, 0, v, 1, v, C.grid, 1)).join('') + [0, 0.5, 1].map(v => text(p.X(v), p.Y(0) + 25, `${v}`, C.ink2, 19)).join('') + mth(p.X(0.76), p.Y(0) + 26, '/χ/', C.ink2, 24) + c(1) + c(-1) + curve(p, v => rp(v), 0, 1, HZ, 3)
      + mth(p.X(1) + 12, p.Y(9) + 8, 'against', NE, 23, 'start') + mth(p.X(1) + 12, p.Y(1) - 16, 'with', AR, 23, 'start') + mth(p.X(1) + 12, p.Y(1) + 10, 'horizon', HZ2, 21, 'start') + line(p, x, 0, x, 9.6, WH, 1.6, DASH) + dot(p, x, a, AR, 9) + dot(p, x, b, NE, 9);
  } else {
    const p = plane(520, 330, [-0.14, 1.28], [-0.06, 0.5]); q = line(p, 0, 0, 1, 0, C.ink3, 2) + line(p, 0, 0, 0, 0.46, C.ink3, 2) + [0, 0.1, 0.2, 0.3, 0.4].map(v => text(p.X(0) - 10, p.Y(v) + 7, `${Math.round(v * 100)}%`, C.ink2, 19, 'end') + line(p, 0, v, 1, v, C.grid, 1)).join('') + [0, 0.5, 1].map(v => text(p.X(v), p.Y(0) + 25, `${v}`, C.ink2, 19)).join('') + mth(p.X(0.76), p.Y(0) + 26, '/χ/', C.ink2, 24) + path(p, Array.from({ length: 101 }, (_, i) => { const v = 1 - (1 - i / 100) ** 3; return [v, eff(v)]; }), LI, 4) + G(go(u, 0.28, 0.34), line(p, x, 0, x, eff(x), WH, 1.6, DASH) + dot(p, x, eff(x), LI, 10));
  }
  ['.r-x', '.r-x2'].forEach(s => say(root, s, fx(x))); ['.r-a', '.r-a2'].forEach(s => say(root, s, fx(a))); say(root, '.r-b', fx(b)); say(root, '.r-e', `${fx(100 * eff(x), 1)}%`); figs(root, svg(500, 500, o), svg(520, 330, q)); late(root, step, u);
}

const TI = -46;   // when the particle comes into the picture
function drawPenrose(root, step, u) {
  let o = '';
  if (step === 0) {
    const r = keys(u, [[0.46, 3.4], [0.74, 2.5], [0.8, 2.5], [0.9, 1.55]]), x = 0.99, ins = r < 2, pk = go(u, 0.33, 0.39);
    o = line(PX, 60, 440, 540, 440, C.ink3, 2) + text(538, 470, 'direction of rotation →', RO, 21, 'end') + text(66, 34, 'time ↑', C.ink2, 21, 'start') + cone(230, 440, 300, x, r, Math.max(pk, 0.001)) + G(pk, mth(218, 236, '∂_{0}', ins ? NE : '#8fc0ff', 32, 'end')) + text(544, 34, `r = ${fx(r)} GM/c²`, C.ink, 22, 'end') + text(544, 66, ins ? 'in the ergosphere' : 'outside the static limit', ins ? RO : C.ink2, 21, 'end');
  } else if (step < 3) {
    const cx = 280, cy = 262, k = 92, t = step < 2 ? (u < 0.55 ? lerp(TI, 0, seg(u, 0.14, 0.5)) : lerp(0, 30, seg(u, 0.58, 0.98))) : 30, bang = step < 2 ? seg(u, 0.5, 0.6) : 1, f = step < 2 ? go(u, 0.02, 0.1) : 1, broke = step > 1 || u >= 0.52;
    o = above(cx, cy, k, PX9, 0.434 * t, 1) + text(14, 30, 'seen from above', C.ink2, 21, 'start') + mth(478, 62, 'ergosphere', RO, 24) + line(PX, 452, 74, cx + k * 1.26, cy - k * 1.26, RO, 2);
    o += track(cx, cy, k, IN, TI, Math.min(t, 0), BO, 3.5, broke ? 'opacity="0.55"' : '');
    if (broke && t > 0) o += track(cx, cy, k, OUT, 0, t, LI, 4.5) + track(cx, cy, k, NEG, 0, t, NE, 4.5) + dot(PX, ...polar(cx, cy, k, ...at(NEG, t).slice(1)), NE, 9) + dot(PX, ...polar(cx, cy, k, ...at(OUT, t).slice(1)), LI, 10);
    if (!broke) o += dot(PX, ...polar(cx, cy, k, ...at(IN, t).slice(1)), WH, 10); if (bang > 0 && bang < 1) o += circ(...polar(cx, cy, k, RB, 0), 8 + 44 * bang, 'none', WH, 3, `opacity="${n2(1 - bang)}"`);
    if (step > 1 || broke) o += dot(PX, ...polar(cx, cy, k, RB, 0), WH, 7);
    o = G(f, o);
  } else {
    // energy against angular momentum: what may cross the horizon lies above the line E = Omega_H L
    const w = PX9 / (2 * rp(PX9)), p = plane(560, 520, [-8.4, 8.4], [-5.2, 6.2]), s = go(u, 0.2, 0.32), n = go(u, 0.56, 0.62), l = go(u, 0.68, 0.76), D = [8 * -0.3974983849886589, -1], v = [-8.4, 8.4].map(z => [z, w * z]);
    o = grid(p, 2) + mth(546, p.Y(0) - 14, '/L/', RO, 28, 'end') + mth(p.X(0) + 14, 32, '/E/', C.ink, 28, 'start') + G(s, area(p, [v[0], v[1], [8.4, 9], [-8.4, 9]], AR, 'opacity="0.15"') + path(p, v, AR, 4) + mth(p.X(4.7), p.Y(0.45), '/E/ = Ω_{/H/} /L/', AR, 27) + text(p.X(-4.4), p.Y(4.2), 'can cross the horizon', AR, 23)) + G(n, area(p, [[0, 0], v[0], [-8.4, 0]], NE, 'opacity="0.3"'));
    o += G(l, line(p, D[0], 0, ...D, NE, 2.5, DASH) + line(p, 0, D[1], ...D, NE, 2.5, DASH) + mth(p.X(D[0]), p.Y(0) - 14, '/L/ < 0', NE, 25) + mth(p.X(0) + 12, p.Y(-1) + 9, '−1', NE, 25, 'start')) + G(n, dot(p, ...D, NE, 11));
  }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

function drawIrr(root, step, u) {
  const K = 400, x0 = 60, y0 = 448; let a, b, o = '', op = [1, 1, 1], x;
  if (step === 0) { [a, b] = legs(0.9); op = [go(u, 0.84, 0.9), go(u, 0.58, 0.66), go(u, 0.27, 0.36)]; }
  else if (step === 1) { x = keys(u, [[0.34, 0.9], [0.45, 1]]); [a, b] = legs(x); if (u > 0.55) { b = Math.SQRT1_2; a = b * (1 - go(u, 0.6, 0.78)); } }
  else { x = 0.9; [a, b] = legs(0.9); const f = go(u, 0, 0.12); a = lerp(0, a, f); b = lerp(Math.SQRT1_2, b, f); }
  const mass = Math.hypot(a, b); o = tri(x0, y0, K, a, b, op);
  o += G(op[2], mth(x0 + K * a / 2 + 26, y0 - K * b / 2 - 14, '/M/', HZ2, 34, 'start')) + G(op[0], mth(x0 - 14, y0 - K * b / 2 + 8, '/M/_{irr}', AR, 30, 'middle').replace('<text', `<text transform="rotate(-90 ${n2(x0 - 29)} ${n2(y0 - K * b / 2)})"`)) + G(op[1] * go(a, 0.12, 0.3), mth(x0 + K * a / 2, y0 + 44, '/cJ/&#47;(2/GM/_{irr})', RO, 28));
  // the mass as a bar beside the triangle
  const bar = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.44, 0.52), X = 440, H = 400 * 1; if (bar > 0) { const f = step > 1 ? 1 - mirr(0.9) : 0, g = step > 1 ? go(u, 0.3, 0.4) : 0; o += G(bar, `<rect x="${X}" y="${n2(y0 - H)}" width="54" height="${H}" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-dasharray="6 6"/><rect x="${X}" y="${n2(y0 - H * mass)}" width="54" height="${n2(H * mass)}" fill="${HZ}" opacity="0.75"/>` + (g > 0 ? `<rect x="${X}" y="${n2(y0 - H)}" width="54" height="${n2(H * f)}" fill="${RO}" opacity="${n2(g)}"/>` + G(g, text(X + 27, y0 - H - 12, '15%', RO, 24, 'middle', 'font-weight="700"')) : '') + mth(X + 27, y0 + 38, '/M/', HZ2, 28)); if (step === 1) o += G(go(u, 0.88, 0.93), text(X + 27, y0 - H * 0.85 + 8, '29%', RO, 21, 'middle', 'font-weight="700"')); }
  put(root, '.fig', svg(540, 510, o)); say(root, '.r-m', fx(mass, 3)); say(root, '.r-i', fx(b, 3)); late(root, step, u);
}

const LUMPS = [[0.34, 0.16], [0.5, 0.1], [0.66, 0.26]];   // when a lump falls in, and its mass; the hole starts with 1 and does not rotate
function drawArea(root, step, u) {
  let o = '';
  if (step < 1) {
    const s = u, M0 = LUMPS.reduce((q, [w, d]) => q + d * go(s, w, w + 0.035), 1), R = 74 * M0, cx = 200, cy = 200; o += circ(cx, cy, R, AR, HZ, 4, 'fill-opacity="0.45"') + LUMPS.map(([w, d], i) => { const f = seg(s, w - 0.13, w + 0.01), a = [2.5, 0.5, 4.0][i], r = lerp(210, R * 0.86, f); return f > 0 && f < 1 ? dot(PX, ...polar(cx, cy, 1, r, a), BO, 8 + 24 * d) : ''; }).join('') + text(cx, cy + 8, 'area', WH, 23);
    const p = plane(250, 300, [-0.06, 1.05], [-0.1, 2.6]), f = [], g = t => LUMPS.reduce((q, [w, d]) => q + d * go(t, w, w + 0.035), 1) ** 2; for (let i = 0; i <= 90; i++) { const t = lerp(0.12, 0.97, i / 90); if (t <= Math.max(s, 0.12)) f.push([(t - 0.12) / 0.85, g(t)]); }
    o += `<g transform="translate(400 50)">` + line(p, 0, 0, 1.03, 0, C.ink3, 2) + line(p, 0, 0, 0, 2.55, C.ink3, 2) + mth(p.X(1), p.Y(0) + 24, '/t/', C.ink2, 23, 'end') + text(p.X(0) + 10, 20, 'area', AR, 21, 'start') + (f.length > 1 ? path(p, f, AR, 4.5) + dot(p, ...f[f.length - 1], AR, 7) : '') + '</g>';
  } else {
    // GW150914: discs with areas in the ratio of the horizon areas, 36^2, 29^2 and 3349 (62 solar masses, spin 0.67)
    const k = 2.75, A = 36 * k, B = 29 * k, F = Math.sqrt(3348.8) * k, S = Math.sqrt(2137) * k, s = go(u, 0.26, 0.42), y = 200, xa = lerp(120, 330 - B * 0.9, s), xb = lerp(520, 330 + A * 0.9, s), f = go(u, 0.4, 0.47), pre = go(u, 0.02, 0.1), n = go(u, 0.76, 0.82), l = go(u, 0.12, 0.18) * (1 - go(u, 0.34, 0.4));
    o += G(pre * (1 - f), circ(xa, y, A, AR, HZ, 4, 'fill-opacity="0.45"') + circ(xb, y, B, AR, HZ, 4, 'fill-opacity="0.45"')) + G(l, text(xa, y + 8, '36', WH, 26, 'middle', 'font-weight="700"') + text(xb, y + 8, '29', WH, 26, 'middle', 'font-weight="700"'));
    if (f > 0 && f < 1) o += circ(330, y, F + 210 * f, 'none', LI, 3, `opacity="${n2(0.8 * (1 - f))}"`); o += G(f, circ(330, y, F, AR, HZ, 4, 'fill-opacity="0.45"')) + G(f * (1 - n), text(330, y + 8, '62', WH, 28, 'middle', 'font-weight="700"')) + G(n, circ(330, y, S, 'none', WH, 3, DASH) + text(330, y - 4, 'before, together', WH, 20) + text(330, y + 24, '234 000 km²', WH, 20) + text(330 + F + 14, y - 4, 'after', AR, 21, 'start') + text(330 + F + 14, y + 24, '367 000', AR, 21, 'start') + text(330 + F + 14, y + 50, 'km²', AR, 21, 'start'));
    o += text(14, 392, 'masses in solar masses; the discs are to scale by area', C.ink2, 19, 'start');
  }
  put(root, '.fig', svg(660, 410, o)); late(root, step, u);
}

const wavy = (cx, cy, a, r0, r1, ph, c, op = 1) => { const n = 34, q = [], d = [Math.cos(a), -Math.sin(a)], e = [-d[1], d[0]]; for (let i = 0; i <= n; i++) { const s = i / n, r = lerp(r0, r1, s), w = 7 * Math.sin(Math.PI * s) * Math.sin(r / 7 - ph); q.push([cx + d[0] * r + e[0] * w, cy + d[1] * r + e[1] * w]); } return path(PX, q, c, 2.8, `opacity="${n2(op)}"`); };
const RAYS = Array.from({ length: 11 }, (_, i) => [i * TAU / 11 + 0.35 * Math.sin(i * 7), (i * 0.618) % 1]);
const glow = (cx, cy, R, v, n = 1, far = 120) => RAYS.map(([a, d]) => { const s = (v * 4 + d) % 1, r = R + 6 + far * s; return wavy(cx, cy, a, r, r + 50, 0, LI, n * Math.sin(Math.PI * s)); }).join('');
const MOL = Array.from({ length: 14 }, (_, i) => [(i * 0.618) % 1, (i * 0.381 + 0.1) % 1, i * 2.4]);
function drawHot(root, step, u) {
  const W = 540, H = 500; let o = '';
  if (step === 0) {
    const f = seg(u, 0.2, 0.4), g = go(u, 0.2, 0.4), bx = lerp(120, 300, g), by = lerp(90, 250, g), z = lerp(1, 0.12, g), R = 96 + 5 * go(u, 0.38, 0.44), S = f < 1;
    o = circ(300, 250, R, HOLE, HZ, 4); if (S) o += `<g transform="translate(${n2(bx)} ${n2(by)}) scale(${n2(z)})" opacity="${n2(1 - go(u, 0.36, 0.4))}"><rect x="-58" y="-48" width="116" height="96" rx="8" fill="#241a15" stroke="${NE}" stroke-width="4"/>` + MOL.map(([a, b, c]) => { const tr = v => Math.abs(((v % 2) + 2) % 2 - 1); return circ(-48 + 96 * tr(a * 2 + 9 * u * Math.cos(c)), -38 + 76 * tr(b * 2 + 9 * u * Math.sin(c)), 5, LI); }).join('') + '</g>' + G(1 - go(u, 0.2, 0.26), text(196, 82, 'hot gas', C.ink, 22, 'start') + text(196, 110, 'with entropy', C.ink2, 21, 'start'));
    o += G(go(u, 0.56, 0.61) * (1 - go(u, 0.8, 0.84)), mth(300, 260, '/S/ = ?', AR, 34)) + G(go(u, 0.85, 0.91), circ(300, 250, R - 3, AR, 'none', 0, 'fill-opacity="0.3"') + mth(300, 260, '/S/ ∝ area', WH, 30));
  } else if (step === 1) { const f = go(u, 0.02, 0.1); o = G(1 - f, circ(300, 250, 101, HOLE, HZ, 4) + circ(300, 250, 98, AR, 'none', 0, 'fill-opacity="0.3"') + mth(300, 260, '/S/ ∝ area', WH, 30)) + G(f, circ(lerp(300, 270, f), 250, 101, HOLE, HZ, 4) + glow(270, 250, 101, u, go(u, 0.31, 0.39))); }
  else if (step === 2) {
    // near the horizon, imaginary time is an angle: a cone in general, a flat disc for the period 2 pi c / kappa
    const s = keys(u, [[0.66, 0.5], [0.8, 1]]), h = Math.sqrt(1 - s * s), q = space(270, lerp(270, 280, s) + 0, 200, 0.5, 33 * RAD), P = (r, a) => q([r * s * Math.cos(a), r * s * Math.sin(a), h * (0.55 - r)]), f = go(u, 0.03, 0.12); let c = '';
    c += area(PX, Array.from({ length: 48 }, (_, i) => P(1, i * TAU / 48)), LI, 'opacity="0.12"'); for (let i = 0; i < 16; i++) c += line(PX, ...P(0, 0), ...P(1, i * TAU / 16), '#6b5a2a', 1.6); [0.25, 0.5, 0.75, 1].forEach(r => { c += path(PX, Array.from({ length: 49 }, (_, i) => P(r, i * TAU / 48)), r === 0.75 ? LI : '#6b5a2a', r === 0.75 ? 3 : 1.6); });
    const a = 7 * u + 4; c += arrow(PX, ...P(0.75, a), ...P(0.75, a + 0.22), WH, 5) + dot(PX, ...P(0.75, a), WH, 9) + dot(PX, ...P(0, 0), HZ, 10) + G(go(u, 0.36, 0.42), text(270, 470, 'one turn = one period of imaginary time', LI, 22)) + G(go(u, 0.55, 0.6) * (1 - go(u, 0.68, 0.74)), text(P(0, 0)[0] - 18, P(0, 0)[1] - 8, 'sharp tip', NE, 23, 'end')) + line(PX, 372, 104, P(0, 0)[0] + 9, P(0, 0)[1] - 9, HZ2, 2) + text(376, 94, 'horizon', HZ2, 22, 'start');
    o = G(1 - f, circ(270, 250, 101, HOLE, HZ, 4)) + G(f, c);
  } else {
    // the horizon covered with cells of four Planck areas (a picture only: there are 3.5e80 of them)
    const f = go(u, 0.02, 0.1), R = 170, n = 17, a = go(u, 0.16, 0.44); o = G(f, circ(270, 250, R, HOLE, HZ, 4)); let c = ''; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const X = i * 19, Y = j * 19; if (Math.hypot(X, Y) < R - 10 && (Math.hypot(X, Y) / R) < a * 1.02) c += `<rect x="${270 + X - 8}" y="${250 + Y - 8}" width="16" height="16" rx="3"/>`; } o += `<g fill="${AR}" opacity="0.6">${c}</g>` + G(go(u, 0.4, 0.46), mth(270, 468, 'one square: 4 ℓ_{/P/}^{2}, not to scale', AR, 24));
  }
  put(root, '.fig', svg(W, H, o)); late(root, step, u);
}

function drawEvap(root, step, u) {
  let o = '';
  if (step < 1) {
    const t = seg(u, 0.24, 0.66) * 0.9995, M0 = Math.cbrt(1 - t), T0 = Math.min(6, 1 / M0), p = plane(600, 500, [-0.12, 1.12], [-0.45, 4.1]), n = 80, z = Array.from({ length: n + 1 }, (_, i) => t * (1 - (1 - i / n) ** 3)); o = line(p, 0, 0, 1.08, 0, C.ink3, 2) + line(p, 0, 0, 0, 4, C.ink3, 2) + line(p, 1, 0, 1, 4, C.rule, 2, DASH) + [1, 2, 3].map(v => text(p.X(0) - 12, p.Y(v) + 7, `${v}`, C.ink2, 20, 'end')).join('') + text(p.X(1), p.Y(0) + 32, 'end', C.ink2, 21) + text(p.X(0.5), p.Y(0) + 32, 'time', C.ink2, 21);
    o += path(p, z.map(v => [v, Math.cbrt(1 - v)]), HZ, 5) + path(p, z.map(v => [v, Math.min(4.3, 1 / Math.cbrt(1 - v))]), LI, 5) + dot(p, t, M0, HZ, 9) + (T0 < 4.05 ? dot(p, t, T0, LI, 9) : '') + mth(p.X(0.2), p.Y(0.66) + 6, 'mass', HZ2, 25) + mth(p.X(0.2), p.Y(1.36), 'temperature', LI, 25);
    const R = 56 * M0, fd = 1 - go(t, 0.97, 1); o += G(fd, circ(p.X(0.6), p.Y(2.7), R, HOLE, HZ, 4) + glow(p.X(0.6), p.Y(2.7), R, u, go(u, 0.2, 0.28), 30)) + text(p.X(0) + 14, 26, 'in units of the first value', C.ink2, 19, 'start');
  } else {
    // the entropy of the hole falls while the area shrinks; then what the radiation gains (4/3 of it) and the sum
    const t = 0.9995 * seg(u, 0.5, 0.92), th = 0.9995 * seg(u, 0.05, 0.36), p = plane(600, 500, [-0.12, 1.28], [-0.14, 1.52]), S = v => Math.cbrt(1 - v) ** 2, n = 80, cv = (T, f) => Array.from({ length: n + 1 }, (_, i) => { const v = T * (1 - (1 - i / n) ** 3); return [v, f(v)]; }), rad = v => 4 / 3 * (1 - S(v)), sum = v => S(v) + rad(v), b = go(u, 0.5, 0.56);
    o = line(p, 0, 0, 1.08, 0, C.ink3, 2) + line(p, 0, 0, 0, 1.45, C.ink3, 2) + line(p, 0, 1, 1, 1, C.rule, 2, DASH) + text(p.X(0) - 12, p.Y(1) + 7, '1', C.ink2, 20, 'end') + text(p.X(0.5), p.Y(0) + 32, 'time', C.ink2, 21) + text(p.X(1), p.Y(0) + 32, 'end', C.ink2, 21) + text(p.X(0) + 14, 24, 'entropy', C.ink2, 21, 'start');
    o += path(p, cv(th, S), AR, 5) + dot(p, th, S(th), AR, 9) + mth(p.X(0.16), p.Y(0.74), 'hole', AR, 25) + G(b, path(p, cv(t, rad), LI, 5) + path(p, cv(t, sum), WH, 5) + dot(p, t, rad(t), LI, 9) + dot(p, t, sum(t), WH, 9) + mth(p.X(0.52), p.Y(0.24), 'radiation', LI, 25) + mth(p.X(0.3), p.Y(1.2), 'sum', WH, 25)) + G(go(u, 0.92, 0.96), mth(p.X(1) + 14, p.Y(4 / 3) + 8, '4/3', WH, 26, 'start')); o = G(go(u, 0, 0.06), o);
  }
  put(root, '.fig', svg(600, 500, o)); late(root, step, u);
}

function drawQuestion(root, step, u) {
  const x = 0.6, cx = 230, cy = 238, k = 100, h = step < 1 ? 0 : go(u, 0.31, 0.38), s = step < 1 ? 0 : go(u, 0.5, 0.58), [a, b] = legs(x); let o = G(1 - s, section(cx, cy, k, x, 1, 0) + text(cx, cy + 8, step < 1 || u < 0.1 ? 'χ = 0.6' : '', HZ2, 26) + ruler(cx, 458, k) + G(h, line(PX, cx, cy, cx + k * rp(x), cy, WH, 4) + line(PX, cx + k * rp(x), cy, cx + k * rp(x), 456, WH, 2, DASH) + mth(cx + k * 0.9, cy - 14, '1.8', WH, 28)));
  if (s > 0) o += G(s, tri(80, 440, 380, a, b) + mth(80 + 190 * a + 24, 440 - 190 * b - 12, '/M/', HZ2, 32, 'start') + mth(80 - 16, 440 - 190 * b, '0.949 /M/', AR, 25, 'middle').replace('<text', `<text transform="rotate(-90 58 ${n2(440 - 190 * b)})"`));
  put(root, '.fig', svg(460, 500, o)); late(root, step, u);
}

function drawSum(root, step, u) {
  let o; const f = go(u, 0, 0.09);
  const one = v => solid(220, 250, 88, 0.9, 0.5 + 3 * v, 20 * RAD, 0.8, 1), two = v => { const [a, b] = legs(0.95), e = a * (1 - go(v, 0.36, 0.6)); return tri(100, 420, 340, e, b) + mth(100 + 170 * e + 24, 420 - 170 * b - 10, '/M/', HZ2, 32, 'start') + mth(84, 420 - 170 * b, '/M/_{irr}', AR, 28, 'end'); }, thr = v => circ(220, 250, 92, HOLE, HZ, 4) + circ(220, 250, 90, AR, 'none', 0, 'fill-opacity="0.35"') + glow(220, 250, 92, v, 1);
  o = step === 0 ? one(u) : step === 1 ? G(1 - f, one(1)) + G(f, two(u)) : G(1 - f, two(1)) + G(f, thr(u));
  put(root, '.fig', svg(440, 500, o)); late(root, step, u);
}

const vc = s => col(HZ2, s), oc = s => col(RO, s), gc = s => col(AR, s), yc = s => col(LI, s), rc = s => col(NE, s), bc = s => col('#8fc0ff', s);
const law = (n, a, b, at) => `<div data-at="${at}" style="display:grid;grid-template-columns:120px 1fr 1.32fr;gap:20px;align-items:center" class="card"><b style="color:${C.ink2};font-size:22px">${n}</b><div>${a}</div><div>${b}</div></div>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(7, 'Rotating black holes and thermodynamics', 'Energy from spin, and the temperature of a horizon', 'General Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'In the galaxy M eighty-seven, a jet of plasma starts beside a black hole. Its power may come from the hole itself. How much of the mass of a black hole can we get out again? The answer leads from rotation to the laws of heat.' }],
  },
  {
    id: 'kerr', chapter: 'The Kerr metric', draw: drawKerr,
    html: head(1, 'The Kerr metric') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1"><div data-at="0:0.16">${card('Kerr, 1963', '<p>The vacuum around a black hole that has settled down</p>', 'thm')}</div><div data-at="0:0.36" style="margin-top:18px">${M(R`\text{two numbers:}\quad ${vc('M')},\ \ ${oc('J')}`)}</div><div data-at="0:0.62" style="margin-top:18px">${M(R`${oc('a')} = \frac{J}{Mc}\quad\text{(a length)}`)}</div><div data-at="0:0.78" style="margin-top:18px">${M(R`${oc(R`\chi`)} = \frac{a\,c^2}{GM} = \frac{cJ}{GM^2}\quad\text{(a number)}`)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.04">${M(R`ds^2 = \dots + \frac{\Sigma}{\Delta}\,dr^2 + \dots`)}</div><div data-at="1:0.12">${card('Horizons', M(R`\Delta = r^2 - r_s r + a^2 = 0`) + `<div data-at="1:0.22">${M(R`r_\pm = \frac{GM}{c^2} \pm \sqrt{\Bigl(\frac{GM}{c^2}\Bigr)^2 - a^2}`)}</div>`, 'thm')}</div><p class="center small soft" style="margin-top:12px">${m(R`r_s = 2GM/c^2`)}</p></div>
        <div data-s="2" data-gone><div data-at="2:0.12">${card('Spin of a black hole', M(R`${oc(R`\chi`)} \le 1`), 'thm')}</div></div><div data-s="2" data-gone class="fig"></div>
        <div data-s="1"><div class="readout" style="grid-template-columns:1fr 1fr 1fr">${box(`spin ${m(R`\chi`)}`, 'r-x', RO)}${box(`${m('r_+')}`, 'r-p', HZ2)}${box(`${m('r_-')}`, 'r-m', C.ink2)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A black hole in vacuum that has settled down is described by the Kerr metric, found by Roy Kerr in nineteen sixty-three. It has only two numbers: the mass M, and the angular momentum J. We often use the length ay, which is J over M c, or the spin chi, a pure number.' },
      { anim: true, say: 'The horizons lie where one function in the metric, Delta, is zero. Without spin, the larger root is the Schwarzschild radius. Now raise the spin, for the same mass. The event horizon, at r plus, shrinks. An inner horizon grows, and at chi equals one the two meet.' },
      { anim: true, say: 'Above one there is no horizon. So the spin of a black hole is at most one. The Sun has zero point two two, but the Earth has seven hundred and thirty-eight. To become a black hole, it would first have to lose almost all its angular momentum.' },
    ],
  },
  {
    id: 'ergo', chapter: 'The ergosphere', draw: drawErgo,
    html: head(1, 'The ergosphere') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:16px;height:530px">
        <div data-at="0:0.63">${card('Static limit', M(R`${oc('r_E')}(\theta) = \frac{GM}{c^2} + \sqrt{\Bigl(\frac{GM}{c^2}\Bigr)^2 - a^2\cos^2\theta}`, 23), 'thm')}</div>
        <div data-u="1"><div class="fig" style="margin-left:29px"></div></div>
        <div data-s="1" data-gone><div data-at="1:0.08">${card('Ergosphere', M(R`r_+ < r < r_E(\theta)`) + '<p class="center small">Nothing can stay at rest relative to the distant stars.</p>')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.46">${card('Common mistake', '<p>“Nothing comes back from the ergosphere.”</p><p data-at="1:0.66" style="margin-top:8px">It lies outside the event horizon. This body falls in from far away and leaves again.</p>', 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'An observer always moves inside her light cone. Far away, she can stay at rest, relative to the distant stars. Closer in, the cone leans over in the direction of rotation. At this surface, the static limit, its edge is vertical. It touches the horizon at the poles, and on the equator it lies at the Schwarzschild radius.' },
      { anim: true, say: 'Between the two surfaces lies the ergosphere. No engine can keep you at rest here. You must go round with the hole. A common mistake is to think that nothing comes back from here. But we are still outside the event horizon. This falling body enters the ergosphere, and leaves it again.' },
    ],
  },
  {
    id: 'drag', chapter: 'Frame dragging', draw: drawDrag,
    html: head(2, 'Frame dragging') + `<div data-u="2" style="flex:1"><div style="display:grid;grid-template-columns:1fr 1fr;gap:24px;height:404px"><div class="fig"></div><div class="fig"></div></div>
        <div style="display:grid;grid-template-columns:200px 1fr 390px;gap:20px;margin-top:16px;align-items:stretch"><div data-at="0:0.24">${card('stone', M('L = 0'))}</div><div data-s="1"><div data-at="1:0.61">${card('Frame dragging', M(R`\frac{d\phi}{dt} = ${oc(R`\omega`)} = \frac{c\,r_s r a}{(r^2 + a^2)^2 - a^2\Delta\sin^2\theta}`, 21), 'thm')}</div></div><div data-s="1"><div data-at="1:0.8">${card('Gravity Probe B', `<p class="small">theory: 39.2, measured: 37.2 ± 7.2</p><p class="small soft">milliarcseconds of drift per year</p>`)}</div></div></div></div>
      <div data-s="2" data-gone class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow">
        <div class="readout"><div class="wide"><span>${m('r')} in ${m('GM/c^2')}, in the equatorial plane, for ${m(R`\chi = 0.9`)}</span><b class="r-r"></b></div>${box('slowest', 'r-lo', BO)}${box('fastest', 'r-hi', '#8fc0ff')}</div><p class="center small soft">angular velocities in ${m('c^3/GM')}</p>
        <div data-at="2:0.82">${card('The horizon turns like a rigid body', M(R`${vc(R`\Omega_H`)} = \frac{ac}{r_+^2 + a^2}`), 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now drop a stone from rest, far away. Its angular momentum is zero, and stays zero. Without spin, it falls straight down. Seen from far away, it slows down near the horizon.' },
      { anim: true, say: 'On the right, the hole rotates. Nobody pushes the stone sideways, and its angular momentum is still zero. But it begins to turn with the hole. This is frame dragging. Near the Earth it is tiny, but the satellite Gravity Probe B has measured it.' },
      { anim: true, say: 'An observer with engines can stay at a fixed distance, and choose an angular velocity in this range. At the static limit, the lowest value reaches zero. Closer in, even the slowest observer turns with the hole. At the horizon one value is left, omega H, the same at all latitudes.' },
    ],
  },
  {
    id: 'orbits', chapter: 'Orbits with and against the spin', draw: drawOrbits,
    html: head(2, 'Orbits with and against the spin') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        <div data-u="1"><div class="readout" style="grid-template-columns:0.8fr 1fr 1fr">${box(`spin ${m(R`\chi`)}`, 'r-x', RO)}${box('with the rotation', 'r-a', AR)}${box('against it', 'r-b', NE)}</div><p class="center small soft" style="margin-top:10px">smallest stable circular orbit in the equatorial plane, ${m('r')} in ${m('GM/c^2')}</p></div>
        <div data-s="1" data-gone><div class="readout" style="grid-template-columns:0.8fr 1fr 1fr">${box(`spin ${m(R`\chi`)}`, 'r-x2', RO)}${box('inner edge', 'r-a2', AR)}${box('radiated', 'r-e', LI)}</div><p class="center small soft" style="margin-top:10px">part of the rest energy, ${m(R`1 - \sqrt{1 - \tfrac{2GM}{3c^2 r}}`)}</p></div>
        <div class="fig" style="align-self:center"></div><div data-s="1" data-gone><p class="center small soft" data-at="1:0.8">At ${m(R`\chi = 1`)} orbit and horizon have the same ${m('r')}, but do not touch.<br>${m('r')} is a coordinate, not a distance.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Spin also changes the orbits. Without spin, the smallest stable circular orbit is at six G M over c squared. With spin, it moves inwards for a body that goes with the rotation, and outwards for one against it. At zero point nine, they are at two point three and eight point seven.' },
      { anim: true, say: 'Gas in a thin disc that turns with the hole spirals slowly down to this smallest orbit, and radiates a part of its rest energy on the way. Without spin, that is five point seven per cent. At zero point nine it is almost sixteen, and at the limit forty-two. So the inner edge of a disc can tell us the spin.' },
    ],
  },
  {
    id: 'penrose', chapter: 'The Penrose process', draw: drawPenrose,
    html: head(3, 'The Penrose process') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1"><div data-at="0:0.12">${card('Conserved energy, measured far away', M(R`E = -p_t = -c\,p_\mu(\partial_0)^\mu`), 'thm')}</div><div data-at="0:0.6" style="margin-top:18px">${card('Outside the static limit', `<p>${m(R`\partial_0`)} lies inside the light cone: ${m('E > 0')}</p>`, 'ok')}</div><div data-at="0:0.86" style="margin-top:18px">${card('In the ergosphere', `<p>${m(R`\partial_0`)} lies outside the cone: ${m(rc('E < 0'))} is possible</p>`, 'bad')}</div></div>
        <div data-s="1" data-u="3" data-gone><div data-at="1:0.12"><p class="center soft">${m(R`\chi = 0.99`)}; paths computed from the Kerr metric</p></div>
          <div class="facts" style="margin-top:16px"><div data-at="1:0.18" style="display:flex;justify-content:space-between"><span><b style="color:${BO}">In:</b> a particle from rest, far away</span><span data-s="2"><span data-at="2:0.34">${m(bc('E = 8'))}</span></span></div><div data-at="1:0.62" style="display:flex;justify-content:space-between"><span><b style="color:${NE}">Falls in:</b> a flash with ${m('E < 0')}</span><span data-s="2"><span data-at="2:0.51">${m(rc('E = -1'))}</span></span></div><div data-at="1:0.82" style="display:flex;justify-content:space-between"><span><b style="color:${LI}">Escapes:</b> the other flash</span><span data-s="2"><span data-at="2:0.61">${m(yc('E = 9'))}</span></span></div></div>
          <div data-s="2"><div data-at="2:0.14" style="margin-top:16px">${M(R`r = 1.28\,\frac{GM}{c^2}`)}</div></div><div data-s="2"><div data-at="2:0.67">${M(R`${bc('8')} = ${rc('(-1)')} + ${yc('9')}`, 34)}</div><p class="center small soft" data-at="2:0.8">pieces with mass: relative speed above ${m('c/2')}</p></div></div>
        <div data-s="3" data-gone><div data-at="3:0.28">${card('Through the horizon', M(R`E \ge \Omega_H L`), 'thm')}</div><div data-at="3:0.62" style="margin-top:18px">${card(`If ${mt('E < 0')}, then ${mt('L < 0')}`, '<p>The hole loses angular momentum.</p>', 'warn')}</div><div data-at="3:0.88" style="margin-top:18px">${card('Bound', M(R`\delta(Mc^2) \ge \Omega_H\,\delta J`))}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now to the energy. A falling body has a conserved energy E, measured from far away. It belongs to this arrow, a step in time without a step in space. Outside the static limit, the arrow lies inside the light cone, and E is positive. In the ergosphere it lies outside, and E can be negative.' },
      { anim: true, say: 'Roger Penrose saw how to use this. A particle comes from far away, and enters the ergosphere of a hole that spins fast. There it breaks up into two flashes of light. One has negative energy, and falls through the horizon. The other escapes, with more energy than the particle brought in.' },
      { anim: true, say: 'The particle breaks up at one point two eight G M over c squared. It brought in eight units of energy. The flash that falls has minus one. So nine units escape, and the black hole has lost one. Pieces with mass would have to fly apart at more than half the speed of light.' },
      { anim: true, say: 'What did the hole pay with? Whatever crosses the horizon obeys this rule: E is at least omega H times L. So a body with negative energy has negative angular momentum too. The hole loses rotation.' },
    ],
  },
  {
    id: 'irr', chapter: 'The irreducible mass', draw: drawIrr,
    html: head(3, 'The irreducible mass') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="height:560px">
        <div data-at="0:0.32">${card('Mass of a Kerr black hole', M(R`${vc('M^2')} = ${gc(R`M_{\mathrm{irr}}^2`)} + ${oc(R`\Bigl(\frac{cJ}{2GM_{\mathrm{irr}}}\Bigr)^2`)}`), 'thm')}</div>
        <div data-u="1"><div data-at="0:0.9">${M(R`${gc(R`M_{\mathrm{irr}}^2`)} = \tfrac12 M^2\bigl(1 + \sqrt{1 - \chi^2}\bigr)`)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.1">${card(`Every such process`, M(R`\delta M_{\mathrm{irr}} \ge 0`), 'ok')}</div><div class="readout" style="margin-top:18px">${box(m('M'), 'r-m', HZ2)}${box(m(R`M_{\mathrm{irr}}`), 'r-i', AR)}</div><div data-at="1:0.88" style="margin-top:14px">${M(R`1 - \frac{1}{\sqrt2} = ${oc(R`29\%`)}`)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.08">${card('The black hole in M87', `<p>${m(R`6.5\times 10^9`)} solar masses; suppose ${m(R`\chi = 0.9`)}</p>` + `<div data-at="2:0.3">${M(R`1 - \frac{M_{\mathrm{irr}}}{M} = 1 - 0.847 = ${oc(R`15.3\%`)}`, 25)}</div>`)}</div><div data-at="2:0.41" style="margin-top:14px">${M(R`${oc('0.153')}\,Mc^2 = 1.8\times 10^{56}\,\text{J}`, 27)}</div><div data-at="2:0.5" style="margin-top:14px">${M(R`\frac{1.8\times 10^{56}\,\text{J}}{10^{37}\,\text{W}} \approx 6\times 10^{11}\ \text{years}`, 27)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'How much energy is stored in the rotation? The mass of the hole is like the long side of a right triangle. One short side comes from the angular momentum. The other is called the irreducible mass.' },
      { anim: true, say: 'The rule for E means that the irreducible mass cannot decrease here. At best, it stays the same. Take the largest spin, one. The two short sides are equal. Now remove all the rotation. The mass falls to one over root two of its value. So at most twenty-nine per cent can come out.' },
      { anim: true, say: 'If the hole in M eighty-seven has the spin zero point nine, fifteen per cent of its mass is available. That could feed the jet for about six hundred billion years. In nature, a magnetic field probably does the work, not particles.' },
    ],
  },
  {
    id: 'area', chapter: 'The area never decreases', draw: drawArea,
    html: head(4, 'The area never decreases') + `<div style="display:grid;grid-template-columns:660px 1fr;gap:28px;flex:1;align-items:center"><div class="fig"></div><div class="col" style="display:flex;flex-direction:column;gap:18px">
        <div data-at="0:0.1">${card('Area of the horizon', M(R`${gc(R`\mathcal A`)} = 4\pi(r_+^2 + a^2)`, 23) + M(R`= \frac{16\pi G^2}{c^4}\,${gc(R`M_{\mathrm{irr}}^2`)}`, 23))}</div>
        <div data-u="1"><div data-at="0:0.48">${card('Hawking, 1971', M(R`\delta ${gc(R`\mathcal A`)} \ge 0`) + `<p class="small soft" data-at="0:0.72">if the null energy condition holds, and no singularity is visible from outside</p>`, 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.1">${card('GW150914', M(R`36 + 29 \to 62 + \text{waves}`, 23) + `<p class="small soft">first two holes taken without spin, final spin 0.67</p>`)}</div></div><div data-s="1"><div data-at="1:0.9">${M(R`${gc(R`\mathcal A`)}:\ +57\%`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'The square of the irreducible mass is proportional to the area of the horizon. In nineteen seventy-one, Stephen Hawking proved that the total area of all event horizons never decreases. He assumed that matter obeys the null energy condition, and that no singularity is visible from outside.' },
      { anim: true, say: 'In the first signal that LIGO detected, black holes of thirty-six and twenty-nine solar masses became one of sixty-two. The mass decreased, because three solar masses left as waves. But the area, drawn here to scale, grew by about fifty-seven per cent.' },
    ],
  },
  {
    id: 'laws', chapter: 'Four laws', draw: late,
    html: head(4, 'Four laws') + `<div data-u="1" class="stack" style="gap:44px"><div style="display:grid;grid-template-columns:170px 150px 50px 130px 110px 60px 170px;justify-content:center;align-items:center;text-align:center;font-size:33px;row-gap:12px">
        <span data-at="0:0.05" class="soft" style="font-size:24px;text-align:left">heat</span>${['\\delta E', '=', yc('T'), R`\delta ${gc('S')}`, '+', oc(R`\text{work}`)].map(z => `<span data-at="0:0.05">${m(z)}</span>`).join('')}
        <span></span><span></span><span></span>${[['0:0.88', LI], ['0:0.72', AR], ['', ''], ['0:0.38', RO]].map(([w, c]) => w ? `<span data-at="${w}" style="color:${c};font-size:38px">↕</span>` : '<span></span>').join('')}
        <span data-at="0:0.15" class="soft" style="font-size:24px;text-align:left">black hole</span>${[R`\delta(Mc^2)`, '=', R`\dfrac{${yc(R`\kappa`)}\,c^2}{8\pi G}`, R`\delta ${gc(R`\mathcal A`)}`, '+', oc(R`\Omega_H\,\delta J`)].map(z => `<span data-at="0:0.15">${m(z)}</span>`).join('')}</div>
        <p class="center soft" data-at="0:0.86">${m(yc(R`\kappa`))}: surface gravity of the horizon, ${m(R`c^4/4GM`)} without spin, zero for ${m(R`\chi = 1`)}</p></div>
      <div data-s="1" data-gone class="stack" style="gap:16px"><div style="display:grid;grid-template-columns:120px 1fr 1.32fr;gap:20px;padding:0 24px;color:${C.ink2};font-size:22px;font-weight:600"><span>law</span><span>heat</span><span>stationary black holes</span></div>
        ${law('first', m(R`\delta E = ${yc('T')}\,\delta ${gc('S')} + ${oc(R`\text{work}`)}`), m(R`\delta(Mc^2) = \dfrac{${yc(R`\kappa`)}\,c^2}{8\pi G}\,\delta ${gc(R`\mathcal A`)} + ${oc(R`\Omega_H\,\delta J`)}`), '1:-1')}
        ${law('zeroth', `${m(yc('T'))} is uniform in equilibrium`, `${m(yc(R`\kappa`))} is the same all over the horizon`, '1:0.13')}
        ${law('second', m(R`\delta ${gc('S')} \ge 0`), m(R`\delta ${gc(R`\mathcal A`)} \ge 0`), '1:0.3')}
        ${law('third', `${m(`${yc('T')} = 0`)} not in finitely many steps`, `${m(`${yc(R`\kappa`)} = 0`)} not in finitely many steps<br><span class="small" data-at="1:0.76" style="color:${C.r}">a conjecture, false for some kinds of matter</span>`, '1:0.5')}</div>`,
    steps: [
      { anim: true, say: 'Compare this with heat. In the first law for black holes, omega H times the change of J is the work done on the rotation. The other part looks like T d S, with the area in the place of entropy, and the surface gravity, kappa, in the place of temperature.' },
      { anim: true, say: 'The other laws fit as well. Kappa is the same everywhere on the horizon. The area never decreases. The third law is weaker. It says that kappa cannot be brought to zero in finitely many steps. This was a conjecture, and it fails for some kinds of matter.' },
    ],
  },
  {
    id: 'hot', chapter: 'Black holes are hot', draw: drawHot,
    html: head(4, 'Black holes are hot') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="height:560px">
        <div data-u="1"><div data-at="0:0.12">${card('Bekenstein, 1972', '<p>If a black hole had no entropy, we could destroy entropy with it.</p>')}</div><div data-at="0:0.62" style="margin-top:18px">${card('Second law', '<p>The entropy of the whole world must not decrease.</p>', 'warn')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.22">${card('Hawking temperature, 1974', `<div data-at="1:0.5">${M(R`${yc('T_H')} = \frac{\hbar\,${yc(R`\kappa`)}}{2\pi c\,k_B}`)}</div>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.63">${card('Without spin', M(R`${yc('T_H')} = \frac{\hbar c^3}{8\pi G M k_B}`) + `<p class="center" data-at="1:0.76">one solar mass: ${m(R`6\times 10^{-8}\,\text{K}`)}</p><p class="center small soft" data-at="1:0.88">not observed yet</p>`)}</div></div>
        <div data-s="2" data-u="3" data-gone><div data-at="2:0.22">${M(R`t = -i\,t_E`)}</div><div data-at="2:0.7" style="margin-top:16px">${card('Period of the imaginary time', `<div style="display:grid;grid-template-columns:130px 1fr;align-items:center"><span class="soft">smooth</span>${M(R`t_E \to t_E + \frac{2\pi c}{\kappa}`, 24)}</div><div data-at="2:0.86" style="display:grid;grid-template-columns:130px 1fr;align-items:center"><span class="soft">heat</span>${M(R`t_E \to t_E + \frac{\hbar}{k_B T}`, 24)}</div>`)}</div></div>
        <div data-s="3" data-gone><div data-at="3:0.16">${card('Bekenstein–Hawking entropy', M(R`${gc('S')} = \frac{k_B\,${gc(R`\mathcal A`)}}{4\,\ell_P^2}, \qquad \ell_P = 1.6\times 10^{-35}\,\text{m}`, 24), 'ok')}</div><div data-at="3:0.5" style="margin-top:16px"><div class="readout"><div><span>after the merger: ${m('T_H')}</span><b style="color:${LI};font-size:28px">0.85 nK</b></div><div data-at="3:0.72"><span>${m('S/k_B')}</span><b style="color:${AR};font-size:28px">3.5 × 10⁸⁰</b></div></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Is this only an analogy? Throw a box of hot gas into a black hole. Its entropy is gone from the world outside. If the hole had no entropy, the second law would fail. So Jacob Bekenstein proposed that the area is an entropy.' },
      { anim: true, say: 'Then the hole must have a temperature. In nineteen seventy-four, Hawking found it. Quantum fields carry away radiation from the hole, at a temperature proportional to kappa. For one solar mass without spin, it is about sixty billionths of a kelvin. Nobody has observed this radiation yet.' },
      { anim: true, say: 'A short argument, for a hole without spin. Make time imaginary. Near the horizon, it becomes an angle. With a wrong period, the surface has a sharp tip. Only one period makes it smooth. And a state that repeats in imaginary time is a state of heat.' },
      { anim: true, say: 'Now the first law gives the entropy: a quarter of the area, in units of the Planck length squared, times the Boltzmann constant. Our merged black hole is colder than one nanokelvin. But its entropy is enormous: three point five times ten to the eighty, in units of k B.' },
    ],
  },
  {
    id: 'evap', chapter: 'Evaporation', draw: drawEvap,
    html: head(4, 'Evaporation') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1"><div data-at="0:0.06">${card('Smaller means hotter', M(R`T_H \propto \frac1M`), 'warn')}</div><div data-at="0:0.68" style="margin-top:18px">${card('Lifetime, for photons only', M(R`t = \frac{5120\,\pi G^2 M^3}{\hbar c^4}`) + `<p class="center" data-at="0:0.84">mass of the Sun: ${m(R`2\times 10^{67}`)} years</p>`)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.18">${card('Why the area may shrink', '<p>The quantum field breaks the null energy condition near the horizon.</p>')}</div><div data-at="1:0.56" style="margin-top:18px">${card('Generalised second law', M(R`\delta\bigl(${gc('S_{BH}')} + S_{\text{outside}}\bigr) \ge 0`) + '<p class="center small soft" data-at="1:0.9">In this estimate the sum grows by a third.</p>', 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Without spin, a smaller hole is hotter. In empty space it radiates, loses mass, gets hotter, and radiates faster, until it is gone. For the mass of the Sun, a simple estimate gives two times ten to the sixty-seven years.' },
      { anim: true, say: 'But then the area shrinks. The quantum field breaks the null energy condition near the horizon, so the area theorem does not apply. A wider law takes its place: the entropy of the hole, plus the entropy outside, never decreases.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:460px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        ${card('Question', `<p>A black hole has the spin ${m(R`\chi = 0.6`)}. Where is its event horizon? What fraction of its mass can be extracted at most?</p>`)}
        <div data-s="1"><div data-at="1:0.06">${M(R`\sqrt{1 - 0.6^2} = 0.8`)}</div></div>
        <div data-s="1"><div data-at="1:0.3">${card('Horizon', `<p class="center">${m(R`r_+ = (1 + 0.8)\,GM/c^2 = 1.8\,GM/c^2`)}</p>`, 'ok')}</div></div>
        <div data-s="1"><div data-at="1:0.52">${card('Energy', `<p class="center">${m(R`M_{\mathrm{irr}}/M = \sqrt{\tfrac12(1 + 0.8)} = \sqrt{0.9} = 0.949`)}</p><p class="center" data-at="1:0.86" style="margin-top:8px">${m(R`1 - 0.949 = 5.1\%`)}</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. A black hole has the spin zero point six. Where is its event horizon? And what fraction of its mass can be taken out at most? Pause the video to try it.' },
      { anim: true, say: 'The root of one minus chi squared is zero point eight. So the horizon is at one point eight G M over c squared. The irreducible mass is the root of zero point nine, times M. That is zero point nine four nine. So at most five point one per cent can come out.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(5, 'Summary') + `<div class="cols"><div class="col" style="width:440px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card">${M(R`r_\pm = \frac{GM}{c^2} \pm \sqrt{\Bigl(\frac{GM}{c^2}\Bigr)^2 - a^2}, \qquad \chi \le 1`, 25)}<p>In the ergosphere nothing stays at rest relative to distant stars.</p></div>
        <div data-s="1" class="card">${M(R`E \ge \Omega_H L, \qquad \delta\mathcal A \ge 0`, 25)}<p>At most 29% of the mass can be extracted.</p></div>
        <div data-s="2" class="card">${M(R`T_H = \frac{\hbar\kappa}{2\pi c\,k_B}, \qquad S = \frac{k_B\,\mathcal A}{4\,\ell_P^2}`, 25)}<p data-at="2:0.7">Next: gravitational radiation</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. A rotating black hole in vacuum has two numbers, mass and angular momentum. In its ergosphere, outside the horizon, nothing can stand still.' },
      { anim: true, say: 'The rotation is a store of energy, up to twenty-nine per cent of the mass. But without quantum effects, the area of the horizon never decreases.' },
      { anim: true, say: 'The area is an entropy, and the surface gravity is a temperature. When two black holes merge, energy leaves as gravitational waves. The next class shows how a moving source makes them. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/general-relativity/rotating-black-holes'] = { scenes: SCENES, ...{"duration":523.5,"steps":[{"scene":0,"step":0,"start":0.0,"end":13.9333},{"scene":1,"step":0,"start":13.9333,"end":30.3333},{"scene":1,"step":1,"start":30.3333,"end":48.8667},{"scene":1,"step":2,"start":48.8667,"end":63.5667},{"scene":2,"step":0,"start":63.5667,"end":83.8667},{"scene":2,"step":1,"start":83.8667,"end":102.1667},{"scene":3,"step":0,"start":102.1667,"end":115.2333},{"scene":3,"step":1,"start":115.2333,"end":131.3},{"scene":3,"step":2,"start":131.3,"end":149.0},{"scene":4,"step":0,"start":149.0,"end":166.3667},{"scene":4,"step":1,"start":166.3667,"end":184.8333},{"scene":5,"step":0,"start":184.8333,"end":203.6667},{"scene":5,"step":1,"start":203.6667,"end":221.5667},{"scene":5,"step":2,"start":221.5667,"end":238.8333},{"scene":5,"step":3,"start":238.8333,"end":252.3667},{"scene":6,"step":0,"start":252.3667,"end":264.7333},{"scene":6,"step":1,"start":264.7333,"end":284.6667},{"scene":6,"step":2,"start":284.6667,"end":299.0667},{"scene":7,"step":0,"start":299.0667,"end":315.5333},{"scene":7,"step":1,"start":315.5333,"end":330.9333},{"scene":8,"step":0,"start":330.9333,"end":345.9},{"scene":8,"step":1,"start":345.9,"end":363.5667},{"scene":9,"step":0,"start":363.5667,"end":379.1333},{"scene":9,"step":1,"start":379.1333,"end":397.1},{"scene":9,"step":2,"start":397.1,"end":414.3333},{"scene":9,"step":3,"start":414.3333,"end":430.7333},{"scene":10,"step":0,"start":430.7333,"end":444.8333},{"scene":10,"step":1,"start":444.8333,"end":458.6333},{"scene":11,"step":0,"start":458.6333,"end":471.3},{"scene":11,"step":1,"start":471.3,"end":489.4667},{"scene":12,"step":0,"start":489.4667,"end":499.9667},{"scene":12,"step":1,"start":499.9667,"end":508.5},{"scene":12,"step":2,"start":508.5,"end":523.5}],"cues":[[0.3,4.72,"In the galaxy M eighty-seven, a jet of plasma starts beside a black hole."],[4.72,7.42,"Its power may come from the hole itself."],[7.42,10.81,"How much of the mass of a black hole can we get out again?"],[10.81,13.93,"The answer leads from rotation to the laws of heat."],[14.23,20.94,"A black hole in vacuum that has settled down is described by the Kerr metric, found by Roy Kerr in nineteen sixty-three."],[20.94,25.34,"It has only two numbers: the mass M, and the angular momentum J."],[25.34,30.33,"We often use the length a, which is J over M c, or the spin chi, a pure number."],[30.63,35.09,"The horizons lie where one function in the metric, Delta, is zero."],[35.09,38.98,"Without spin, the larger root is the Schwarzschild radius."],[38.98,41.96,"Now raise the spin, for the same mass."],[41.96,45.21,"The event horizon, at r plus, shrinks."],[45.21,48.87,"An inner horizon grows, and at chi equals one the two meet."],[49.17,51.64,"Above one there is no horizon."],[51.64,54.6,"So the spin of a black hole is at most one."],[54.6,59.14,"The Sun has zero point two two, but the Earth has seven hundred and thirty-eight."],[59.14,63.57,"To become a black hole, it would first have to lose almost all its angular momentum."],[63.87,67.19,"An observer always moves inside her light cone."],[67.19,71.6,"Far away, she can stay at rest, relative to the distant stars."],[71.6,75.33,"Closer in, the cone leans over in the direction of rotation."],[75.33,79.05,"At this surface, the static limit, its edge is vertical."],[79.05,83.87,"It touches the horizon at the poles, and on the equator it lies at the Schwarzschild radius."],[84.17,87.1,"Between the two surfaces lies the ergosphere."],[87.1,89.71,"No engine can keep you at rest here."],[89.71,92.02,"You must go round with the hole."],[92.02,95.57,"A common mistake is to think that nothing comes back from here."],[95.57,98.52,"But we are still outside the event horizon."],[98.52,102.17,"This falling body enters the ergosphere, and leaves it again."],[102.47,105.51,"Now drop a stone from rest, far away."],[105.51,109.04,"Its angular momentum is zero, and stays zero."],[109.04,111.91,"Without spin, it falls straight down."],[111.91,115.23,"Seen from far away, it slows down near the horizon."],[115.53,118.06,"On the right, the hole rotates."],[118.06,122.85,"Nobody pushes the stone sideways, and its angular momentum is still zero."],[122.85,125.32,"But it begins to turn with the hole."],[125.32,127.22,"This is frame dragging."],[127.22,131.3,"Near the Earth it is tiny, but the satellite Gravity Probe B has measured it."],[131.6,137.06,"An observer with engines can stay at a fixed distance, and choose an angular velocity in this range."],[137.06,140.58,"At the static limit, the lowest value reaches zero."],[140.58,144.16,"Closer in, even the slowest observer turns with the hole."],[144.16,149.0,"At the horizon one value is left, omega H, the same at all latitudes."],[149.3,151.75,"Spin also changes the orbits."],[151.75,157.12,"Without spin, the smallest stable circular orbit is at six G M over c squared."],[157.12,162.51,"With spin, it moves inwards for a body that goes with the rotation, and outwards for one against it."],[162.51,166.37,"At zero point nine, they are at two point three and eight point seven."],[166.67,174.0,"Gas in a thin disc that turns with the hole spirals slowly down to this smallest orbit, and radiates a part of its rest energy on the way."],[174.0,177.49,"Without spin, that is five point seven per cent."],[177.49,181.95,"At zero point nine it is almost sixteen, and at the limit forty-two."],[181.95,184.83,"So the inner edge of a disc can tell us the spin."],[185.13,186.8,"Now to the energy."],[186.8,191.0,"A falling body has a conserved energy E, measured from far away."],[191.0,195.21,"It belongs to this arrow, a step in time without a step in space."],[195.21,200.38,"Outside the static limit, the arrow lies inside the light cone, and E is positive."],[200.38,203.67,"In the ergosphere it lies outside, and E can be negative."],[203.97,206.68,"Roger Penrose saw how to use this."],[206.68,211.75,"A particle comes from far away, and enters the ergosphere of a hole that spins fast."],[211.75,214.77,"There it breaks up into two flashes of light."],[214.77,218.29,"One has negative energy, and falls through the horizon."],[218.29,221.57,"The other escapes, with more energy than the particle brought in."],[221.87,226.29,"The particle breaks up at one point two eight G M over c squared."],[226.29,228.74,"It brought in eight units of energy."],[228.74,231.4,"The flash that falls has minus one."],[231.4,235.04,"So nine units escape, and the black hole has lost one."],[235.04,238.83,"Pieces with mass would have to fly apart at more than half the speed of light."],[239.13,241.12,"What did the hole pay with?"],[241.12,246.24,"Whatever crosses the horizon obeys this rule: E is at least omega H times L."],[246.24,250.27,"So a body with negative energy has negative angular momentum too."],[250.27,252.37,"The hole loses rotation."],[252.67,255.49,"How much energy is stored in the rotation?"],[255.49,259.17,"The mass of the hole is like the long side of a right triangle."],[259.17,262.34,"One short side comes from the angular momentum."],[262.34,264.73,"The other is called the irreducible mass."],[265.03,268.94,"The rule for E means that the irreducible mass cannot decrease here."],[268.94,271.48,"At best, it stays the same."],[271.48,273.92,"Take the largest spin, one."],[273.92,276.32,"The two short sides are equal."],[276.32,278.67,"Now remove all the rotation."],[278.67,282.01,"The mass falls to one over root two of its value."],[282.01,284.67,"So at most twenty-nine per cent can come out."],[284.97,290.72,"If the hole in M eighty-seven has the spin zero point nine, fifteen per cent of its mass is available."],[290.72,294.47,"That could feed the jet for about six hundred billion years."],[294.47,299.07,"In nature, a magnetic field probably does the work, not particles."],[299.37,303.73,"The square of the irreducible mass is proportional to the area of the horizon."],[303.73,309.97,"In nineteen seventy-one, Stephen Hawking proved that the total area of all event horizons never decreases."],[309.97,315.53,"He assumed that matter obeys the null energy condition, and that no singularity is visible from outside."],[315.83,322.59,"In the first signal that LIGO detected, black holes of thirty-six and twenty-nine solar masses became one of sixty-two."],[322.59,326.56,"The mass decreased, because three solar masses left as waves."],[326.56,330.93,"But the area, drawn here to scale, grew by about fifty-seven per cent."],[331.23,333.06,"Compare this with heat."],[333.06,338.98,"In the first law for black holes, omega H times the change of J is the work done on the rotation."],[338.98,345.9,"The other part looks like T d S, with the area in the place of entropy, and the surface gravity, kappa, in the place of temperature."],[346.2,348.3,"The other laws fit as well."],[348.3,351.17,"Kappa is the same everywhere on the horizon."],[351.17,353.41,"The area never decreases."],[353.41,355.56,"The third law is weaker."],[355.56,359.92,"It says that kappa cannot be brought to zero in finitely many steps."],[359.92,363.57,"This was a conjecture, and it fails for some kinds of matter."],[363.87,365.89,"Is this only an analogy?"],[365.89,369.05,"Throw a box of hot gas into a black hole."],[369.05,372.15,"Its entropy is gone from the world outside."],[372.15,375.68,"If the hole had no entropy, the second law would fail."],[375.68,379.13,"So Jacob Bekenstein proposed that the area is an entropy."],[379.43,381.75,"Then the hole must have a temperature."],[381.75,384.85,"In nineteen seventy-four, Hawking found it."],[384.85,389.92,"Quantum fields carry away radiation from the hole, at a temperature proportional to kappa."],[389.92,394.48,"For one solar mass without spin, it is about sixty billionths of a kelvin."],[394.48,397.1,"Nobody has observed this radiation yet."],[397.4,400.35,"A short argument, for a hole without spin."],[400.35,402.22,"Make time imaginary."],[402.22,404.92,"Near the horizon, it becomes an angle."],[404.92,408.22,"With a wrong period, the surface has a sharp tip."],[408.22,410.92,"Only one period makes it smooth."],[410.92,414.33,"And a state that repeats in imaginary time is a state of heat."],[414.63,421.66,"Now the first law gives the entropy: a quarter of the area, in units of the Planck length squared, times the Boltzmann constant."],[421.66,425.22,"Our merged black hole is colder than one nanokelvin."],[425.22,430.73,"But its entropy is enormous: three point five times ten to the eighty, in units of k B."],[431.03,433.96,"Without spin, a smaller hole is hotter."],[433.96,439.99,"In empty space it radiates, loses mass, gets hotter, and radiates faster, until it is gone."],[439.99,444.83,"For the mass of the Sun, a simple estimate gives two times ten to the sixty-seven years."],[445.13,447.12,"But then the area shrinks."],[447.12,452.97,"The quantum field breaks the null energy condition near the horizon, so the area theorem does not apply."],[452.97,458.63,"A wider law takes its place: the entropy of the hole, plus the entropy outside, never decreases."],[458.93,460.73,"Here is one for you."],[460.73,463.83,"A black hole has the spin zero point six."],[463.83,466.01,"Where is its event horizon?"],[466.01,469.44,"And what fraction of its mass can be taken out at most?"],[469.44,471.3,"Pause the video to try it."],[471.6,475.18,"The root of one minus chi squared is zero point eight."],[475.18,479.28,"So the horizon is at one point eight G M over c squared."],[479.28,483.46,"The irreducible mass is the root of zero point nine, times M."],[483.46,486.28,"That is zero point nine four nine."],[486.28,489.47,"So at most five point one per cent can come out."],[489.77,491.34,"Let us sum up."],[491.34,496.22,"A rotating black hole in vacuum has two numbers, mass and angular momentum."],[496.22,499.97,"In its ergosphere, outside the horizon, nothing can stand still."],[500.27,504.52,"The rotation is a store of energy, up to twenty-nine per cent of the mass."],[504.52,508.5,"But without quantum effects, the area of the horizon never decreases."],[508.8,512.76,"The area is an entropy, and the surface gravity is a temperature."],[512.76,517.23,"When two black holes merge, energy leaves as gravitational waves."],[517.23,520.46,"The next class shows how a moving source makes them."],[520.46,522.24,"Thank you for watching."]]} };
})();
