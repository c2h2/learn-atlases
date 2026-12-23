/* Made by /videos/classes/build.py from kit.js and scenes/physics/general-relativity/gravitational-radiation.js: change those, not this file. */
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

/* Class video for physics/general-relativity/gravitational-radiation: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in GUIDE.md. The motion of free masses, the wave of a binary under any inclination,
 * the shrinking orbit (integrated once when the file loads), the eccentric orbit of the binary pulsar and the ringing of a Kerr black hole are computed from
 * the formulas of the lesson. Violet is the wave and its plus part, orange its cross part, blue a body or a free mass, green what does not depend on
 * coordinates (curvature) and a result, yellow energy, red a ripple of the coordinates or a mistake. Ranges of go() are the places of the phrases in
 * work/physics/general-relativity/gravitational-radiation/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

/** Value at u of a movement through the points [u, value], smooth between them. */
const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const G = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
const HP = C.acc, HP2 = '#b9b2ff', HX = C.o, BO = C.b, BO2 = '#8fc0ff', PH = C.g, EN = C.y, NE = C.r, WH = '#ffffff', HOLE = '#06080d', sin = Math.sin, cos = Math.cos;
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
const circ = (x, y, r, fill, stroke = 'none', wd = 2, extra = '') => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(Math.max(0, r))}" fill="${fill}" stroke="${stroke}" stroke-width="${wd}" ${extra}/>`;
const rect = (x, y, w, h, fill, rx = 4, extra = '') => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${rx}" fill="${fill}" ${extra}/>`;
const tab = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
/** The direction of a wave that comes out of the screen. */
const outw = (x, y, s = 'wave: out of the screen') => circ(x, y, 11, 'none', HP, 2.5) + circ(x, y, 3.5, HP) + text(x + 22, y + 7, s, C.ink2, 20, 'start');
/** Free masses that rest on a circle of radius r before the wave comes; hp and hx are the strains of the plus and of the cross part: dx_i = h_ij x_j / 2. */
const moved = (x, y, hp, hx) => [x + (hp * x + hx * y) / 2, y + (hx * x - hp * y) / 2];
function masses(cx, cy, r, hp, hx, n = 24, mark = -1) {
  const P = (a, k = r) => { const [x, y] = moved(k * cos(a), k * sin(a), hp, hx); return [cx + x, cy - y]; };
  return circ(cx, cy, r, 'none', C.ink3, 1.6, DASH) + area(PX, tab(60, s => P(TAU * s)), HP, 'opacity="0.16"') + path(PX, tab(60, s => P(TAU * s)), HP, 2.5) + Array.from({ length: n }, (_, i) => dot(PX, ...P(TAU * i / n), i === mark ? WH : BO, i === mark ? 11 : 8)).join('');
}

// ---- a circular pair that loses energy: da/dt = -(64/5) m1 m2 M / a^3, dphi/dt = sqrt(M/a^3); lengths and masses in seconds ----
const TS = 4.925491e-6, KM = 299792.458, MCH = 30, M1 = MCH * 2 ** 0.2 * TS, MT = 2 * M1, BETA = 64 / 5 * M1 * M1 * MT;   // equal masses, chirp mass 30 solar masses
const sepOf = f => Math.cbrt(MT / (Math.PI * f) ** 2), fOf = a => Math.sqrt(MT / a ** 3) / Math.PI;                          // f: frequency of the wave, twice that of the orbit
const SPIRAL = (() => {
  const g = a => [-BETA / a ** 3, Math.sqrt(MT / a ** 3)]; let a = sepOf(20), p = 0, t = -(a ** 4) / (4 * BETA); const o = [[t, a, p]], end = sepOf(150);
  while (a > end && o.length < 4000) { const h = Math.min(0.06 / g(a)[1], 0.004 * a / -g(a)[0]), k1 = g(a), k2 = g(a + h / 2 * k1[0]), k3 = g(a + h / 2 * k2[0]), k4 = g(a + h * k3[0]), s = i => h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); a += s(0); p += s(1); t += h; o.push([t, a, p]); }
  const [q, z] = o.slice(-2), v = (q[1] - end) / (q[1] - z[1]); o[o.length - 1] = q.map((x, i) => lerp(x, z[i], v)); return o;
})();
const at = (w, t) => { if (t <= w[0][0]) return w[0]; let a = 0, b = w.length - 1; if (t >= w[b][0]) return w[b]; while (b - a > 1) { const c = (a + b) >> 1; if (w[c][0] > t) b = c; else a = c; } const s = (t - w[a][0]) / (w[b][0] - w[a][0]); return w[a].map((z, i) => lerp(z, w[b][i], s)); };
const T0 = SPIRAL[0][0], T1 = SPIRAL[SPIRAL.length - 1][0], T35 = SPIRAL.find(q => fOf(q[1]) >= 35)[0];
const strain = ([, a, p]) => (sepOf(150) / a) * cos(2 * p);   // h goes as f^(2/3), that is as 1/a
/** The signal in the figure: the pair from 35 to 150 Hz, a bridge, and the ringing of a Kerr hole with 250 Hz and 4.0 ms. [t, h, part] */
const SIGNAL = (() => {
  const o = SPIRAL.filter(q => q[0] >= T35).map(q => [q[0], strain(q) * 0.75, 0]), F1 = 250, TQ = 0.004, L = 0.0055, [t1, , p1] = SPIRAL[SPIRAL.length - 1]; let ph = 2 * p1; const n = 40, dt = L / n;
  for (let i = 1; i <= n; i++) { const s = i / n; ph += TAU * lerp(150, F1, ease((i - 0.5) / n)) * dt; o.push([t1 + s * L, lerp(0.75, 1, ease(s)) * cos(ph), 1]); }
  for (let i = 1; i <= 110; i++) { const t = i * 0.0002; o.push([t1 + L + t, Math.exp(-t / TQ) * cos(ph + TAU * F1 * t), 2]); }
  return o;
})();

function drawTitle(root, step, u) {
  const cx = 640, cy = 360, t = 0.6 + 7 * u, K = 1 / 92; let o = '';
  for (let j = 0; j < 4; j++) o += path(PX, tab(120, s => { const r = 74 + 700 * s, f = t - r * K + j * Math.PI / 2; return [cx + r * cos(f), cy - r * sin(f)]; }), j % 2 ? HX : HP, j % 2 ? 3 : 6);
  for (const j of [0, 1]) o += circ(cx + 40 * cos(t + j * Math.PI), cy - 40 * sin(t + j * Math.PI), 17, BO);
  put(root, '.fig', svg(1280, 720, G(0.7, o), null));
}

const HL = (i, j) => `/h/_{${Math.min(i, j)}${Math.max(i, j)}}`;
function drawWeak(root, step, u) {
  const w = 70, g = 7, s = 4 * w + 3 * g, y = 12, a = go(u, 0.06, 0.12), b = go(u, 0.44, 0.5), eta = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => i !== j ? '0' : i ? '1' : '−1')), h = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => HL(i, j)));
  let o = G(a, cells(166, y, eta, { w, gap: g, size: 28, fill: (i, j) => i === j ? '#23304a' : '#171c29', ink: (i, j) => i === j ? C.ink : C.ink3 }) + parens(166, y, s, s));
  o += G(b, mth(560, y + s / 2 + 14, '+', C.ink, 44) + cells(640, y, h, { w, gap: g, size: 26, fill: (i, j) => `rgba(138,127,240,${n2(0.2 + 0.12 * sin(TAU * 2.2 * u - 0.7 * (i + j)))})`, ink: () => HP2 }) + parens(640, y, s, s));
  put(root, '.fig', svg(1120, 326, o, null)); late(root, step, u);
}

function drawGauge(root, step, u) {
  const W = 640, x0 = 116, yc = 150, T = step + u, rip = step < 1 ? go(u, 0.27, 0.38) : 1 - go(u, 0.38, 0.52), hw = step < 1 ? 0 : 0.44 * go(u, 0.01, 0.12), kr = TAU / 176, kw = TAU / 300, A = 11.5 * rip, sr = 760 * T, sw = 330 * T;
  const real = z => z + A * sin(kr * (z - sr)), h = z => hw * cos(kw * (z - sw)), cv = rip > 0.02 ? NE : C.ink3; let o = '';
  for (let z = x0 - 32; z <= W + 40; z += 32) { const q = real(z); if (q > x0 - 1) o += line(PX, q, yc - 128, q, yc + 128, rip > 0.02 ? NE : C.ink3, 1.8, `opacity="${n2(lerp(0.55, 0.75, rip))}"`); }
  for (const x of [-105, -63, -21, 21, 63, 105]) o += path(PX, hw > 0.001 ? tab(90, s => { const z = lerp(x0, W, s); return [z, yc - x * (1 + h(z) / 2)]; }) : [[x0, yc - x], [W, yc - x]], C.ink3, 1.8, 'opacity="0.7"');
  for (let z = x0 + 28; z < W; z += 64) for (const x of [-105, -63, -21, 21, 63, 105]) o += circ(z, yc - x * (1 + h(z) / 2), 6.5, BO);
  o += text(14, 40, 'space', C.ink2, 21, 'start') + text(14, 156, 'free', BO2, 21, 'start') + text(14, 181, 'bodies', BO2, 21, 'start') + mth(W - 14, 302, '/z/ →', C.ink2, 24, 'end') + G(Math.max(rip, hw / 0.44), text(14, 216, 'not to scale', C.ink2, 18, 'start'));
  const strip = (y, lab, c, f, op = 1) => G(op, line(PX, x0, y, W, y, C.ink3, 1.6) + path(PX, tab(130, s => { const z = lerp(x0, W, s); return [z, y - f(z)]; }), c, 4) + (lab.startsWith('/') ? mth(14, y + 9, lab, c, 27, 'start') : text(14, y + 7, lab, c, 21, 'start')));
  o += strip(348, '/h/_{/zz/}', NE, z => 27 * rip * cos(kr * (z - sr)), step < 1 ? go(u, 0.59, 0.63) : 1) + strip(424, '/h/_{/xx/}', HP2, z => 27 * h(z) / 0.44, step < 1 ? 0 : go(u, 0.02, 0.1)) + strip(500, 'curvature', PH, z => 27 * h(z) / 0.44, step < 1 ? go(u, 0.66, 0.7) : 1);
  put(root, '.fig', svg(W, 540, o)); late(root, step, u);
}

function drawCount(root, step, u) {
  const w = 104, a = seg(u, 0.12, 0.3), b = go(u, 0.33, 0.4), c = go(u, 0.53, 0.61), e = go(u, 0.72, 0.78), id = (i, j) => { const p = Math.min(i, j), q = Math.max(i, j); return [0, 4, 7, 9][p] + q - p; };
  const lor = (i, j) => Math.min(i, j) === 0, res = (i, j) => !lor(i, j) && (i === 3 || j === 3 || (i === 2 && j === 2)), rows = [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => HL(i, j))), end = [['0', '0', '0', '0'], ['0', '/h/_{+}', '/h/_{×}', '0'], ['0', '/h/_{×}', '−/h/_{+}', '0'], ['0', '0', '0', '0']];
  const gone = (i, j) => lor(i, j) ? b : res(i, j) ? c : 0, on = (i, j) => i > j ? 1 : go(a * 10, id(i, j), id(i, j) + 1), bright = (i, j) => i <= j ? 1 : 0.35;
  const fill = (i, j) => { const g = gone(i, j), v = (0.12 + 0.3 * on(i, j)) * bright(i, j) * (1 - g); return g > 0.5 ? '#171c29' : `rgba(138,127,240,${n2(Math.max(0.05, v))})`; };
  let o = G(1 - e, cells(22, 22, rows, { w, gap: 8, size: 32, fill, ink: (i, j) => gone(i, j) > 0.5 ? C.ink3 : HP2, op: (i, j) => i > j ? 0.55 : 1 }));
  o += G(e, cells(22, 22, end, { w, gap: 8, size: 34, fill: (i, j) => end[i][j] === '0' ? '#171c29' : i === j ? 'rgba(138,127,240,0.42)' : 'rgba(240,131,77,0.36)', ink: (i, j) => end[i][j] === '0' ? C.ink3 : i === j ? HP2 : HX }));
  put(root, '.fig', svg(484, 484, o)); late(root, step, u);
}

const RH = 0.4;   // strain in the picture of the ring
function drawRing(root, step, u) {
  const T = TAU * 2.6 * (step + u), cx = 270, cy = 268, R = 165; let ap, ax, hp, hx;
  if (step === 0) { ap = go(u, 0.3, 0.42); ax = 0; } else if (step === 1) { ap = 1 - go(u, 0, 0.12); ax = go(u, 0.06, 0.2); } else { ap = go(u, 0, 0.14); ax = 1; }
  const h1 = t => cos(t), h2 = t => sin(t); hp = RH * ap * h1(T); hx = RH * ax * h2(T); const m2 = step < 2 ? 0 : go(u, 0.24, 0.3);
  let o = line(PX, 40, cy, 500, cy, C.rule, 1.5) + line(PX, cx, 50, cx, 490, C.rule, 1.5) + mth(506, cy - 12, '/x/', C.ink2, 24) + mth(cx + 16, 56, '/y/', C.ink2, 24) + G(step === 1 ? go(u, 0.24, 0.32) : step > 1 ? 1 - go(u, 0, 0.1) : 0, line(PX, cx - 170, cy + 170, cx + 170, cy - 170, HX, 2, DASH) + line(PX, cx - 170, cy - 170, cx + 170, cy + 170, HX, 2, DASH)) + masses(cx, cy, R, hp, hx, 24, m2 > 0.5 ? 3 : -1) + outw(26, 522);
  if (m2 > 0) { const b = TAU * 3 / 24, r = RH * R / 2; o += G(m2, circ(cx + R * cos(b), cy - R * sin(b), r, 'none', WH, 2.5) + G(go(u, 0.6, 0.66), (() => { const f = T / 2, P = [cos(f) * R * 1.28, sin(f) * R * 1.28]; return arrow(PX, cx, cy, cx + P[0], cy - P[1], HP2, 5); })())); }
  // strain against time
  const p = plane(530, 230, [-1.9, 0.35], [-1.3, 1.95]), n = 90, c = (f, amp, col2) => amp <= 0.01 ? '' : G(amp, path(p, tab(n, s => { const d = -1.85 + 1.85 * s; return [d, f(T + TAU * d)]; }), col2, 4) + dot(p, 0, f(T), col2, 9));
  const q = line(p, -1.85, 0, 0.3, 0, C.ink3, 1.8) + line(p, 0, -1.2, 0, 1.2, C.ink3, 1.6, DASH) + c(h1, ap, HP) + c(h2, ax, HX) + text(p.X(0) + 12, p.Y(-1.2), 'now', C.ink2, 19, 'start') + G(ap, mth(40, 30, '/h/_{+}', HP2, 27)) + G(ax, mth(100, 30, '/h/_{×}', HX, 27));
  figs(root, svg(540, 540, o), svg(530, 230, q)); late(root, step, u);
}

function drawDetector(root, step, u) {
  const x0 = 150, y0 = 420, L = 330, s = step < 1 ? go(u, 0.42, 0.52) : 1, h = 0.17 * s * sin(TAU * 2.4 * (step + u)), lx = L * (1 + h / 2), ly = L * (1 - h / 2), f = step < 1 ? 0 : go(u, 0.66, 0.74), LT = '#ff8f7a'; let o = '';
  if (f < 1) {
    const mir = (x, y, v) => rect(v ? x - 7 : x - 36, v ? y - 36 : y - 7, v ? 14 : 72, v ? 72 : 14, BO), wire = (x, y) => line(PX, x, y - 36, x, y - 72, C.ink3, 1.6);
    let a = line(PX, x0 + L, y0 - 62, x0 + L, y0 + 48, C.ink3, 1.6, DASH) + line(PX, x0 - 62, y0 - L, x0 + 62, y0 - L, C.ink3, 1.6, DASH);
    a += line(PX, 78, y0, x0 + lx, y0, LT, 4) + line(PX, x0, y0 - ly, x0, y0 + 62, LT, 4) + line(PX, x0 - 24, y0 + 24, x0 + 24, y0 - 24, C.ink, 5) + rect(20, y0 - 20, 60, 40, '#2b3247', 6) + text(50, y0 + 46, 'laser', C.ink2, 20) + rect(x0 - 26, y0 + 60, 52, 26, '#2b3247', 6) + text(x0 + 40, y0 + 81, 'light meter', C.ink2, 20, 'start');
    a += mir(x0 + lx + 7, y0, 1) + mir(x0, y0 - ly - 7, 0) + mth(x0 + L / 2, y0 + 34, '/L/', C.ink2, 28) + mth(x0 + 30, y0 - L / 2, '/L/', C.ink2, 28) + text(x0 + L + 4, y0 - 76, 'mirror', BO2, 21) + text(x0 + 74, y0 - L + 30, 'mirror', BO2, 21, 'start') + outw(330, 60);
    if (s > 0.2) { const d = 46 * Math.sign(h || 1), k = Math.min(1, Math.abs(h) / 0.05); a += arrow(PX, x0 + lx + 7 - d / 2, y0 + 64, x0 + lx + 7 + d / 2, y0 + 64, HP2, 5, k) + arrow(PX, x0 - 74, y0 - ly - 7 - d / 2, x0 - 74, y0 - ly - 7 + d / 2, HP2, 5, k); }
    o += G(1 - f, a);
  }
  if (f > 0) o += G(f, circ(290, 262, 210, '#1b2a44', BO, 3) + text(290, 190, 'proton', BO2, 26) + line(PX, 290, 262, 500, 262, WH, 2) + mth(395, 292, '0.84 × 10^{−15} m', C.ink, 24) + rect(290 - 0.25, 322, 0.5, 80, HP2, 0) + text(306, 356, 'change of', HP2, 21, 'start') + text(306, 382, 'one arm', HP2, 21, 'start'));
  put(root, '.fig', svg(580, 530, o)); late(root, step, u);
}

function drawSources(root, step, u) {
  const T = TAU * 1.9 * (step + u), W = 374, on = [1, step > 0 ? 1 : 0.28, step > 1 ? 1 : 0.28], lit = i => i <= step ? (i === step && step > 0 ? lerp(0.28, 1, go(u, 0, 0.08)) : 1) : 0.28;
  const strip = (f, c) => { const p = plane(W, 110, [-1.75, 0.2], [-1.35, 1.35]); return `<g transform="translate(0 262)">` + line(PX, 14, 55, W - 14, 55, C.ink3, 1.6) + path(p, tab(90, s => { const d = -1.65 + 1.65 * s; return [d, f(T + TAU * d)]; }), c, 4) + dot(p, 0, f(T), c, 8) + '</g>'; };
  const a = 63 + 14 * sin(T), A = circ(187, 116, a, '#1d3354', BO, 4) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const d = [cos(i * TAU / 8), sin(i * TAU / 8)], s = cos(T); return Math.abs(s) < 0.12 ? '' : arrow(PX, 187 + d[0] * (a + (s > 0 ? 8 : 34)), 116 + d[1] * (a + (s > 0 ? 8 : 34)), 187 + d[0] * (a + (s > 0 ? 34 : 8)), 116 + d[1] * (a + (s > 0 ? 34 : 8)), BO2, 3.5, Math.min(1, 2 * Math.abs(s))); }).join('') + text(16, 250, 'monopole part of the wave: none', C.ink2, 20, 'start') + strip(() => 0, HP);
  const d = 150 + 46 * sin(T), xa = 187 - d / 3, xb = 187 + 2 * d / 3, n = 9, v = cos(T);   // masses 2 : 1, so the distances from the centre of mass are 1 : 2
  const B = path(PX, tab(2 * n, s => [lerp(xa + 30, xb - 22, s), 128 + (s === 0 || s === 1 ? 0 : (Math.round(s * 2 * n) % 2 ? 13 : -13))]), C.ink3, 3) + circ(xa, 128, 30, '#1d3354', BO, 4) + circ(xb, 128, 22, '#1d3354', BO, 4) + mth(xa, 136, '2/m/', C.ink, 23).replace('stroke="#131722" stroke-width="6" ', '') + mth(xb, 136, '/m/', C.ink, 23).replace('stroke="#131722" stroke-width="6" ', '')
    + arrow(PX, xa, 74, xa - 34 * v, 74, BO2, 4) + arrow(PX, xb, 74, xb + 68 * v, 74, BO2, 4) + line(PX, 187, 96, 187, 182, PH, 3, DASH) + text(187, 206, 'centre of mass', PH, 20) + text(16, 250, 'dipole part of the wave: none', C.ink2, 20, 'start') + strip(() => 0, HP);
  const f = T / 2, Q = (r, s) => [187 + r * cos(f + s), 118 - r * sin(f + s)], D = circ(187, 118, 74, 'none', C.ink3, 1.6, DASH) + `<ellipse cx="187" cy="118" rx="102" ry="44" fill="${HP}" opacity="0.2" transform="rotate(${n2(-f / RAD)} 187 118)"/>` + circ(...Q(74, 0), 22, '#1d3354', BO, 4) + circ(...Q(74, Math.PI), 22, '#1d3354', BO, 4) + text(16, 250, 'quadrupole wave', C.ink2, 20, 'start') + strip(t => cos(t), HP);
  figs(root, svg(W, 374, G(lit(0), A)), svg(W, 374, G(lit(1), B)), svg(W, 374, G(lit(2), D))); late(root, step, u);
}

function drawFormula(root, step, u) {
  if (step < 1) {
    const W = 1160, H = 290, x0 = 110, y = 150, c = 215 * 18.5, t = u, lam = 262, X1 = 1060, te = 0.5, xc = x0 + c * 0.24 * seg(u, te, te + 0.24), ph = s => TAU * (s * c / lam), f = z => 78 * Math.min(1, 190 / (z - x0 + 60)) * cos(ph(t - (z - x0) / c)), w = go(u, 0.1, 0.2);
    let o = line(PX, x0 + 62, y, X1 - 34, y, C.ink3, 1.5) + G(w, path(PX, tab(240, s => { const z = lerp(x0 + 62, X1 - 34, s); return [z, y - f(z)]; }), HP, 4.5));
    const b = ph(t) / 2; o += circ(x0, y, 40, 'none', C.ink3, 1.5, DASH) + [0, Math.PI].map(j => circ(x0 + 40 * cos(b + j), y - 40 * sin(b + j), 14, BO)).join('') + text(x0, 262, 'source', BO2, 22) + rect(X1 - 6, y - 52, 12, 104, BO) + text(X1 + 6, 262, 'observer', BO2, 22);
    const m1 = go(u, te - 0.02, te + 0.02); o += G(m1, arrow(PX, x0 + 62, 262, lerp(x0 + 72, X1 - 50, seg(xc, x0, X1)), 262, PH, 3.5) + line(PX, Math.max(xc, x0 + 62), y - 112, Math.max(xc, x0 + 62), 238, PH, 2.5, DASH)) + G(go(u, 0.58, 0.64), text((x0 + X1) / 2 - 20, 244, 'distance r, time r/c', PH, 22));
    figs(root, svg(W, H, o)); 
  } else {
    const inc = keys(u, [[0.45, 0], [0.58, 60], [0.62, 60], [0.73, 90]]) * RAD, ci = cos(inc), T = TAU * 3.2 * u, cx = 230, cy = 230, R = 160, Q = j => [cx + R * cos(T + j), cy - R * ci * sin(T + j)], front = j => sin(T + j) < 0;
    const el = `<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="${n2(Math.max(0.5, R * ci))}" fill="${BO}" fill-opacity="0.08" stroke="${C.ink3}" stroke-width="2" stroke-dasharray="7 7"/>`, bd = j => circ(...Q(j), 20 + (front(j) ? 3 : -3) * sin(inc), '#1d3354', BO, 4), o = (front(0) ? bd(Math.PI) + bd(0) : bd(0) + bd(Math.PI)) + '';
    const lab = text(20, 34, 'the orbit as the observer sees it', C.ink2, 21, 'start') + text(230, 448, `angle to the axis: ι = ${Math.round(inc / RAD)}°`, C.ink, 23);
    const p = plane(640, 300, [-0.25, TAU + 0.35], [-1.3, 1.3]), ap = (1 + ci * ci) / 2, F = x => -ap * cos(2 * x), K = x => -ci * sin(2 * x), x = T % TAU, q = line(p, 0, 0, TAU, 0, C.ink3, 1.8) + line(p, 0, -1.15, 0, 1.15, C.ink3, 1.8) + curve(p, K, 0, TAU, HX, 4, 120) + curve(p, F, 0, TAU, HP, 4, 120) + line(p, x, -1.15, x, 1.15, C.ink3, 1.6, DASH) + dot(p, x, K(x), HX, 9) + dot(p, x, F(x), HP, 9) + text(p.X(TAU), 290, 'one orbit', C.ink2, 20, 'end');
    figs(root, undefined, svg(460, 470, lab + el + o), svg(640, 300, q)); say(root, '.r-p', fx(ap)); say(root, '.r-x', fx(ci));
  }
  late(root, step, u);
}

function drawBead(root, step, u) {
  let o = '';
  if (step < 1) {
    const s = go(u, 0.54, 0.61), T = TAU * 4 * u, h = 0.34 * s * sin(T), y = 215, d = 145 * (1 + h), heat = go(u, 0.7, 1), mixc = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), k)).toString(16).padStart(2, '0')).join(''), rod = mixc('#5a6275', '#f0a23c', heat);
    if (heat > 0) for (const j of [-1, 1]) o += [54, 38, 24].map(r => `<ellipse cx="${300 + j * 145}" cy="${y}" rx="${r + 46}" ry="${r}" fill="${EN}" opacity="${n2(0.09 * heat)}"/>`).join('');
    o += rect(44, y - 9, 512, 18, rod, 9) + [-1, 1].map(j => line(PX, 300 + j * 145, y + 30, 300 + j * 145, y + 78, C.ink3, 1.6, DASH) + rect(300 + j * d - 26, y - 30, 52, 60, BO, 12)).join('');
    if (s > 0.1) { const v = cos(T), k = Math.min(1, 2 * Math.abs(v)) * s; o += [-1, 1].map(j => arrow(PX, 300 + j * d, y - 54, 300 + j * (d + 58 * Math.sign(v)), y - 54, HP2, 5, k)).join(''); }
    o += text(300, y + 120, 'stiff rod', C.ink2, 22) + text(300, 118, 'beads', BO2, 22) + outw(30, 442);
    // thermometer
    o += rect(538, 296, 20, 118, '#20263a', 10) + circ(548, 418, 19, EN) + rect(543, 414 - 12 - 86 * heat, 10, 16 + 86 * heat, EN, 5) + text(520, 360, 'heat', EN, 22, 'end');
  } else {
    const a = go(u, 0.34, 0.4), b = go(u, 0.44, 0.51), T = 1.6 * u, p = plane(600, 205, [-0.12, 2.6], [-1.3, 1.45]), q = plane(600, 205, [-0.12, 2.6], [-0.25, 1.4]), f = x => sin(TAU * (x - T)), g = x => cos(TAU * (x - T)) ** 2;
    o = line(p, 0, 0, 2.5, 0, C.ink3, 1.8) + curve(p, f, 0, 2.5, HP, 4, 130) + mth(24, 32, '/h/', HP2, 30) + G(a, line(p, 0, 0, 2.5, 0, WH, 4, 'stroke-dasharray="14 9"') + text(p.X(2.5), 26, 'average: zero', WH, 22, 'end'));
    o += G(b, `<g transform="translate(0 245)">` + line(q, 0, 0, 2.5, 0, C.ink3, 1.8) + curve(q, g, 0, 2.5, EN, 4, 130) + text(14, 22, 'square of the rate of change', EN, 21, 'start') + line(q, 0, 0.5, 2.5, 0.5, WH, 4, 'stroke-dasharray="14 9"') + text(q.X(2.5), 22, 'average: not zero', WH, 22, 'end') + '</g>');
  }
  put(root, '.fig', svg(600, 470, o)); late(root, step, u);
}

const bright = c => ((1 + c * c) / 2) ** 2 + c * c;   // flux of a circular pair in the direction with cos(angle to the axis) = c: 2 on the axis, 1/4 in the plane
function drawPower(root, step, u) {
  const k = step < 1 ? 0 : go(u, 0.03, 0.22), q = space(270, 268, 112, 0.35 + 0.5 * (step + u) * 0.6, 20 * RAD), rad = c => lerp(1.5, bright(c), k), g = step < 1 ? go(u, 0, 0.14) : 1, P = (th, ph) => { const r = rad(cos(th)) * g; return q([r * sin(th) * cos(ph), r * sin(th) * sin(ph), r * cos(th)]); }; let o = '', T = TAU * 2.4 * (step + u);
  for (let j = 0; j < 12; j++) o += path(PX, tab(28, s => P(Math.PI * s, TAU * j / 12)), EN, 1.8, 'opacity="0.75"');
  for (let j = 1; j < 8; j++) o += path(PX, tab(36, s => P(Math.PI * j / 8, TAU * s)), EN, j === 4 ? 2.6 : 1.4, 'opacity="0.55"');
  o += line(PX, ...q([0, 0, -2.25]), ...q([0, 0, 2.25]), C.ink3, 1.6, DASH) + path(PX, tab(40, s => q([0.2 * cos(TAU * s), 0.2 * sin(TAU * s), 0])), BO, 1.8) + [0, Math.PI].sort((a, b) => sin(T + b) - sin(T + a)).map(j => circ(...q([0.2 * cos(T + j), 0.2 * sin(T + j), 0]), 9, BO)).join('') + mth(254, 26, 'axis', C.ink2, 23, 'end');
  if (step < 1) { const w = (u * 5) % 1, a = go(u, 0.02, 0.1); for (let i = 0; i < 8; i++) { const f = i * TAU / 8 + 0.2, d = [cos(f), sin(f)], r = 176 + 34 * w; o += G(a * (1 - w), arrow(PX, 270 + d[0] * r, 268 + d[1] * r, 270 + d[0] * (r + 44), 268 + d[1] * (r + 44), EN, 4)); } }
  else o += G(go(u, 0.38, 0.43), mth(290, 40, '8', EN, 40, 'start') + text(322, 38, 'along the axis', C.ink2, 20, 'start')) + G(go(u, 0.51, 0.56), mth(362, 292, '1', EN, 40, 'start') + text(392, 291, 'in the plane', C.ink2, 20, 'start'));
  put(root, '.fig', svg(540, 540, o)); late(root, step, u);
}

function drawSpiral(root, step, u) {
  const t = step < 1 ? lerp(T0, T35, u) : lerp(T35, T1, seg(u, 0, 0.9)), s = at(SPIRAL, t), [, a, p] = s, f = fOf(a), k = 220 / (sepOf(20) * KM / 2), r = a * KM / 2 * k, cx = 250, cy = 250, tr = SPIRAL.filter(q => q[0] < t && q[0] > t - 0.9 / f), rh = 2 * M1 * KM * k;
  let o = circ(cx, cy, 220, 'none', C.rule, 1.6, DASH); for (const j of [0, Math.PI]) o += path(PX, [...tr, s].map(q => { const z = q[1] * KM / 2 * k; return [cx + z * cos(q[2] + j), cy - z * sin(q[2] + j)]; }), BO, 3, 'opacity="0.6"'); for (const j of [0, Math.PI]) o += circ(cx + r * cos(p + j), cy - r * sin(p + j), rh, HOLE, BO, 3.5);
  const P = plane(560, 220, [-0.83, 0.06], [-24, 172]), Q = plane(560, 150, [-0.83, 0.06], [-1.15, 1.15]), past = SPIRAL.filter(q => q[0] <= t).concat([s]);
  const q1 = line(P, -0.78, 0, 0.03, 0, C.ink3, 1.8) + [50, 100, 150].map(v => line(P, -0.78, v, 0.03, v, C.grid, 1.2) + text(P.X(-0.78) + 4, P.Y(v) - 6, `${v} Hz`, C.ink2, 19, 'start')).join('') + path(P, past.map(z => [z[0], fOf(z[1])]), PH, 4.5) + dot(P, t, f, PH, 9) + [-0.6, -0.4, -0.2, 0].map(v => line(P, v, 0, v, 4, C.ink3, 1.6) + text(P.X(v), P.Y(0) + 22, v ? fx(v, 1) : '0 s', C.ink2, 19)).join('');
  const q2 = line(Q, -0.78, 0, 0.03, 0, C.ink3, 1.6) + path(Q, past.map(z => [z[0], strain(z)]), HP, 2.6) + mth(22, 30, '/h/', HP2, 28);
  figs(root, svg(500, 500, o + text(16, 32, 'slow motion', C.ink2, 20, 'start') + text(486, 32, 'horizons to scale', C.ink2, 20, 'end') + text(250, 491, 'computed with the quadrupole formula only', C.ink2, 18)), svg(560, 220, q1), svg(560, 150, q2)); say(root, '.r-a', `${Math.round(a * KM)} km`); say(root, '.r-f', `${Math.round(f)} Hz`); late(root, step, u);
}

// the binary pulsar: e = 0.6171, masses 1.438 and 1.390
const EC = 0.6171, MPS = 1.438, MCO = 1.39, kepler = M => { let E = M + EC * sin(M); for (let i = 0; i < 12; i++) E -= (E - EC * sin(E) - M) / (1 - EC * cos(E)); return E; };
const lum = E => { const nu = 2 * Math.atan2(Math.sqrt(1 + EC) * sin(E / 2), Math.sqrt(1 - EC) * cos(E / 2)), c = 1 + EC * cos(nu); return c ** 4 * (12 * c * c + (EC * sin(nu)) ** 2) / (12 * (1 - EC * EC) ** 5); };   // radiated power, circular orbit of the same size = 1
const LUM = tab(400, s => { const M = lerp(-Math.PI, Math.PI, s); return [s, lum(kepler(M))]; });
function drawPulsar(root, step, u) {
  let o;
  if (step < 1) {
    const N = 3.1 * u + 0.12, M = TAU * ((N % 1) - 0.5), E = kepler(M), a = 292, X = E1 => a * (cos(E1) - EC), Y = E1 => a * Math.sqrt(1 - EC * EC) * sin(E1), cx = 280, cy = 150, ka = -MCO / (MPS + MCO), kb = MPS / (MPS + MCO), P = lum(E), body = (k, E1) => [cx + k * X(E1), cy - k * Y(E1)], g = Math.min(1, P / 196);
    o = [ka, kb].map(k => path(PX, tab(80, s => body(k, TAU * s)), BO, 2, 'opacity="0.6"')).join('') + (g > 0.01 ? [70, 48, 28].map(r => circ(cx, cy, r + 26 * g, EN, 'none', 0, `opacity="${n2(0.2 * g)}"`)).join('') : '') + line(PX, cx - 7, cy, cx + 7, cy, C.ink3, 2) + line(PX, cx, cy - 7, cx, cy + 7, C.ink3, 2);
    o += circ(...body(kb, E), 13, BO) + circ(...body(ka, E), 13, WH) + text(546, 26, 'pulsar: white', WH, 20, 'end');
    const p = plane(560, 200, [-0.05, 1.05], [-30, 235]); o += `<g transform="translate(0 298)">` + line(p, 0, 0, 1, 0, C.ink3, 1.8) + path(p, LUM, EN, 4) + dot(p, N % 1, P, EN, 9) + text(20, 26, 'radiated power', EN, 21, 'start') + text(p.X(1), p.Y(0) + 24, 'time, one orbit', C.ink2, 20, 'end') + '</g>';
  } else {
    const p = plane(560, 510, [-5.5, 33], [-45, 6]), y = t => -38.5626 * (t / 30) ** 2, t = 30 * go(u, 0.2, 0.44), a = go(u, 0.42, 0.48);
    o = [0, -10, -20, -30, -40].map(v => line(p, 0, v, 32, v, C.grid, 1.2) + text(p.X(0) - 10, p.Y(v) + 7, minus(v), C.ink2, 20, 'end')).join('') + line(p, 0, 0, 32, 0, C.ink3, 2) + line(p, 0, 0, 0, -43, C.ink3, 2) + [10, 20, 30].map(v => text(p.X(v), p.Y(0) - 12, `${v}`, C.ink2, 20)).join('') + text(p.X(16), 24, 'years', C.ink2, 21) + text(p.X(0) + 14, p.Y(-43) + 4, 'shift of the closest approach, in seconds', C.ink2, 20, 'start');
    o += curve(p, y, 0, Math.max(0.01, t), HP, 5) + dot(p, t, y(t), HP, 10) + G(a, line(p, 0, y(30), 30, y(30), WH, 2, DASH) + text(p.X(17), p.Y(y(30)) - 14, '39 seconds early', WH, 23)) + G(go(u, 0.5, 0.56), text(p.X(9), p.Y(-11.5), 'prediction', HP2, 23));
  }
  put(root, '.fig', svg(560, 510, o)); late(root, step, u);
}

function drawLigo(root, step, u) {
  const p = plane(1160, 290, [-0.182, 0.034], [-1.3, 1.3]), t = step < 1 ? lerp(T35, SIGNAL[SIGNAL.length - 1][0], seg(u, 0.22, 0.56)) : 1, seen = SIGNAL.filter(q => q[0] <= t), part = i => seen.filter((q, j) => q[2] === i || (i && seen[j + 1] && seen[j + 1][2] === i && q[2] === i - 1)), a = step < 1 ? 0 : go(u, 0.24, 0.3), b = step < 1 ? 0 : go(u, 0.44, 0.5), c = step < 1 ? 0 : go(u, 0.8, 0.85), t1 = T1, t2 = T1 + 0.0055;
  const hl = (x0, x1, col2, op, s) => G(op, rect(p.X(x0), 0, p.X(x1) - p.X(x0), 290, col2, 0, 'opacity="0.13"') + s), last = seen[seen.length - 1] || SIGNAL[0];
  let o = hl(T35, t1, HP, a, text(p.X(-0.115), 28, 'quadrupole formula, only roughly', HP2, 22)) + hl(t1, t2, NE, b, text(p.X(t1) - 8, 28, 'merger', NE, 22, 'end')) + hl(t2, 0.034, PH, c, text(p.X(0.0187), 28, 'ringing', PH, 22));
  o += line(p, -0.178, 0, 0.03, 0, C.ink3, 1.6) + (part(0).length > 1 ? path(p, part(0), HP, 4) : '') + (part(1).length > 1 ? path(p, part(1), NE, 3.5, 'stroke-dasharray="6 6"') : '') + (part(2).length > 1 ? path(p, part(2), PH, 4) : '') + dot(p, last[0], last[1], WH, 7);
  o += text(p.X(T35) + 12, 270, '35 Hz', C.ink2, 21, 'start') + G(step < 1 ? go(u, 0.46, 0.52) : 1, text(p.X(0.011), 270, '250 Hz', C.ink2, 21, 'start')) + line(PX, p.X(-0.1), 256, p.X(-0.05), 256, C.ink2, 2.5) + line(PX, p.X(-0.1), 249, p.X(-0.1), 263, C.ink2, 2.5) + line(PX, p.X(-0.05), 249, p.X(-0.05), 263, C.ink2, 2.5) + text(p.X(-0.075), 280, '0.05 s', C.ink2, 20);
  figs(root, svg(1160, 290, o)); late(root, step, u);
}

function drawQuestion(root, step, u) {
  const cx = 240, cy = 235, R = 150, T = TAU * 2.2 * (step + u), psi = step < 1 ? 30 : keys(u, [[0.74, 30], [0.84, 45]]), f = psi * RAD, h = 0.36 * sin(T), arm = (g, c) => { const [x, y] = [R * cos(g), R * sin(g)], s = h * cos(2 * g) / 2, k = 1 + s; return line(PX, cx, cy, cx + x * k, cy - y * k, c, 7) + circ(cx + x * k, cy - y * k, 12, c); };
  let o = line(PX, 30, cy, 450, cy, C.ink3, 1.6, DASH) + line(PX, cx, 30, cx, 440, C.ink3, 1.6, DASH) + mth(452, cy - 12, '/x/', C.ink2, 24) + mth(cx + 16, 40, '/y/', C.ink2, 24) + G(0.75, masses(cx, cy, R, h, 0, 24)) + arm(f, EN) + arm(f + Math.PI / 2, EN) + path(PX, tab(12, s => [cx + 66 * cos(f * s), cy - 66 * sin(f * s)]), WH, 3) + mth(cx + 98 * cos(f / 2), cy - 98 * sin(f / 2) + 8, `${Math.round(psi)}°`, WH, 25) + text(20, 462, 'arms of the detector: yellow', EN, 20, 'start');
  const p = plane(560, 230, [-6, 97], [-1.3, 1.3]), g = step < 1 ? 0 : go(u, 0.06, 0.14), q = line(p, 0, 0, 92, 0, C.ink3, 1.8) + line(p, 0, -1.15, 0, 1.15, C.ink3, 1.8) + curve(p, x => cos(2 * x * RAD), 0, 90, HP, 4) + [30, 45, 90].map(v => text(p.X(v), p.Y(0) + (v > 45 ? -12 : 26), `${v}°`, C.ink2, 19)).join('') + line(p, psi, 0, psi, cos(2 * f), WH, 2, DASH) + dot(p, psi, cos(2 * f), WH, 9) + mth(p.X(50), 32, '/h/′_{+} / /h/'.replace(' / ', '&#47;'), HP2, 26);
  figs(root, svg(480, 480, o), step < 1 ? '' : svg(560, 230, G(g, q))); late(root, step, u);
}

function drawSum(root, step, u) {
  let o; const T = TAU * 2 * (step + u);
  if (step < 1) o = masses(220, 235, 140, 0.4 * cos(T), 0.4 * sin(T), 24) + outw(24, 462);
  else if (step < 2) { const f = T / 2; o = ''; for (let j = 0; j < 2; j++) o += path(PX, tab(80, s => { const r = 60 + 250 * s, a = f - r / 46 + j * Math.PI; return [220 + r * cos(a), 235 - r * sin(a)]; }), HP, 5, 'opacity="0.7"'); for (const j of [0, Math.PI]) o += circ(220 + 34 * cos(f + j), 235 - 34 * sin(f + j), 15, BO); }
  else { const p = plane(440, 300, [-0.075, 0.03], [-1.25, 1.25]), z = SIGNAL.filter(q => q[0] > -0.072 && q[0] < lerp(-0.07, 0.03, go(u, 0, 0.3))); o = `<g transform="translate(0 85)">` + line(p, -0.072, 0, 0.028, 0, C.ink3, 1.6) + (z.length > 1 ? path(p, z, HP, 4) : '') + '</g>'; }
  put(root, '.fig', svg(440, 480, o)); late(root, step, u);
}

const vc = s => col(HP2, s), oc = s => col(HX, s), gc = s => col(PH, s), yc = s => col(EN, s), rc = s => col(NE, s), bc = s => col(BO2, s);
const hTT = R`h_{ij}^{\mathrm{TT}}`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(8, 'Gravitational radiation', 'Waves of curvature, and the energy they carry', 'General Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'Two neutron stars go round each other in less than eight hours. After each circuit, their orbit is three millimetres smaller. They lose energy at an enormous rate, but no telescope sees it. Where does the energy go? And how can empty space carry it?' }],
  },
  {
    id: 'weak', chapter: 'A small disturbance', draw: drawWeak,
    html: head(1, 'A small disturbance') + `<div class="stack" style="gap:22px"><div data-at="0:0.26">${M(R`g_{\mu\nu} = \eta_{\mu\nu} + ${vc(R`h_{\mu\nu}`)}, \qquad |${vc(R`h_{\mu\nu}`)}| \ll 1`, 36)}</div><div class="fig" style="align-self:center"></div>
        <div data-at="0:0.55">${card('Linearised gravity', `<p>Keep only the first power of ${m(vc(R`h_{\mu\nu}`))}.</p>`, 'thm')}</div></div>`,
    steps: [{ anim: true, say: 'Far from a strong source, spacetime is nearly flat. So we write the metric as the flat metric eta, plus a small field h. We keep only the first power of h. This is called linearised gravity. We want to find waves in h.' }],
  },
  {
    id: 'gauge', chapter: 'Wave or only coordinates?', draw: drawGauge,
    html: head(1, 'Wave or only coordinates?') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1"><div data-at="0:0.12">${card('Flat spacetime', '<p>Free bodies rest. Only the red coordinate lines ripple.</p>')}</div><div data-at="0:0.76" style="margin-top:18px">${card('Common mistake', `<p>“The metric oscillates, so there is a wave.”</p><p data-at="0:0.9" style="margin-top:8px">A wave needs a <b style="color:${PH}">curvature</b> that oscillates.</p>`, 'bad')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.16">${card('Change of coordinates', M(R`h'_{\mu\nu} = h_{\mu\nu} - \partial_\mu\xi_\nu - \partial_\nu\xi_\mu`, 25) + `<p class="center small" data-at="1:0.3">The curvature stays the same, to first order.</p>`, 'ok')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.68">${card('Lorenz gauge', M(R`\Box\,${vc(R`\bar h_{\mu\nu}`)} = -\frac{16\pi G}{c^4}\,T_{\mu\nu}`, 27) + `<p class="small soft center">${m(R`\bar h_{\mu\nu} = h_{\mu\nu} - \tfrac12\eta_{\mu\nu}h, \quad \partial^\mu\bar h_{\mu\nu} = 0`)}</p>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'But take care. This spacetime is flat, and the free bodies stay at rest. Only our coordinate lines ripple. We can choose any speed for them, even one faster than light. The metric oscillates, but the curvature is zero. So an oscillating metric is not yet a wave. The curvature must oscillate.' },
      { anim: true, say: 'Now a real wave passes too. A small change of coordinates, xi, changes h, but not the curvature. It takes the ripple away, and leaves the wave. This is gauge freedom. With a good choice, the Lorenz gauge, Einstein\'s equation becomes a wave equation. Its waves travel at the speed of light.' },
    ],
  },
  {
    id: 'count', chapter: 'Two polarisations', draw: drawCount,
    html: head(1, 'Two polarisations') + `<div class="cols"><div class="col" style="width:484px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.2"><div class="facts"><div><b style="color:${HP2}">10</b> components: symmetric</div></div></div><div data-at="0:0.33"><div class="facts"><div><b style="color:${HP2}">− 4</b> conditions of the Lorenz gauge</div></div></div><div data-at="0:0.53"><div class="facts"><div><b style="color:${HP2}">− 4</b> by a further change of coordinates, in vacuum</div></div></div>
        <div data-at="0:0.72">${card('Plane wave along z', M(R`${hTT} = \begin{pmatrix} ${vc('h_+')} & ${oc(R`h_\times`)} & 0\\ ${oc(R`h_\times`)} & ${vc('-h_+')} & 0\\ 0 & 0 & 0\end{pmatrix}`, 26) + '<p class="center small soft">TT: transverse (nothing along z) and traceless</p>', 'thm')}</div></div></div>`,
    steps: [{ anim: true, say: 'How much of h is physical? It is symmetric, so it has ten components. The Lorenz gauge gives four conditions. In empty space, a further change of coordinates removes four more. For a wave along z, two are left: h plus, and h cross. They are the two polarisations.' }],
  },
  {
    id: 'ring', chapter: 'A ring of free masses', draw: drawRing,
    html: head(1, 'A ring of free masses') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:11px;height:540px"><div class="fig"></div>
        <div data-u="2"><div data-at="0:0.36">${card('Small displacements', M(R`\delta x^i = \tfrac12\,${hTT}\,x^j`, 27) + '<p class="center small soft">distances change, TT coordinates do not</p>')}</div></div>
        <div data-u="1"><div data-at="0:0.8">${card('Exaggerated', `<p>strain in the picture: 0.4<br>strain at the Earth: about ${m('10^{-21}')}</p>`, 'warn')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.3">${card('Cross', '<p>the same pattern, turned by 45°</p>')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.04">${card('Circular polarisation', `<p>${m(vc('h_+'))} and ${m(oc(R`h_\times`))} equal, a quarter of a wave apart</p>`)}</div><div data-at="2:0.77" style="margin-top:18px">${card('Helicity 2', '<p>One period of the wave: half a turn of the ellipse.</p>', 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What does the wave do? It comes out of the screen, through a ring of free masses. With plus polarisation, the ring becomes wide, then tall, then wide again. Along the direction of travel, nothing is stretched. The strain here is exaggerated, by about twenty powers of ten.' },
      { anim: true, say: 'With cross polarisation, we see the same pattern, turned by forty-five degrees. Now the diagonals of the ring grow and shrink. A plane wave is always a sum of these two.' },
      { anim: true, say: 'Now both together, a quarter of a wave apart. The ellipse turns. But follow one mass: it moves on a small circle about its own place. Nothing travels round the ring. In one period, the ellipse makes half a turn. This belongs to helicity two. Light has helicity one.' },
    ],
  },
  {
    id: 'detector', chapter: 'A detector', draw: drawDetector,
    html: head(1, 'A detector') + `<div class="cols"><div class="col" style="width:580px"><div class="fig"></div></div><div class="col grow" style="gap:16px;height:530px">
        <div data-at="0:0.52">${card('Tidal force, short arms', M(R`\ddot\xi^i = \tfrac12\,\ddot h_{ij}^{\mathrm{TT}}\,\xi^j`, 28))}</div>
        <div data-at="0:0.85">${card('Change of one arm', M(R`\delta L = \tfrac12\,${vc('h')}\,L`, 30), 'thm')}</div>
        <div data-s="1"><div data-at="1:0.15">${card('First signal of LIGO', M(R`L = 4\,\text{km}, \quad ${vc('h')} \approx 10^{-21}`, 26) + `<div data-at="1:0.47">${M(R`\delta L = \tfrac12\times 10^{-21}\times 4000\,\text{m} = ${gc(R`2\times 10^{-18}\,\text{m}`)}`, 23)}</div>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A detector uses two arms at right angles. The mirrors at the ends hang like pendulums, and for fast waves they move like free masses. In the laboratory, the wave acts as a tidal force. For this wave, one arm becomes longer, while the other becomes shorter. The change of each arm is half of h times its length.' },
      { anim: true, say: 'Let us put in numbers. The arms of LIGO are four kilometres long, and for its first signal, h was about ten to the minus twenty-one. So each arm changes by two times ten to the minus eighteen metres. That is four hundred times less than the radius of a proton. Here both are drawn to scale.' },
    ],
  },
  {
    id: 'sources', chapter: 'Which sources radiate?', draw: drawSources,
    html: head(2, 'Which sources radiate?') + `<div style="display:grid;grid-template-columns:repeat(3,374px);gap:22px;margin-top:22px"><div class="fig"></div><div class="fig"></div><div class="fig"></div>
        <div data-at="0:0.52">${card('Mass', `<p class="center">${m(R`M`)} is constant</p>`)}</div><div data-s="1"><div data-at="1:0.16">${card('Dipole', `<p class="center">${m(R`\frac{d}{dt}\int\!\rho\,\mathbf x\,d^3x = \mathbf P`)}, constant</p>`)}</div></div><div data-s="2"><div data-at="2:0.12">${card('Quadrupole', M(R`${gc('Q_{ij}')} = \int\!\rho\,\bigl(x_ix_j - \tfrac13\delta_{ij}r^2\bigr)d^3x`, 21), 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Which motions of matter make such waves? First, a star that pulsates, but stays a perfect sphere. Its mass is constant, and the field outside stays the Schwarzschild field. So there is no monopole radiation.' },
      { anim: true, say: 'Next, the dipole. Its rate of change is the total momentum, and for an isolated source, this is constant too. When one body moves to the left, the other moves to the right, and the centre of mass stays at rest. So mass has no dipole radiation, although electric charge has.' },
      { anim: true, say: 'What remains is the quadrupole moment, Q. It measures how far the distribution of mass is from a sphere. For two bodies in a circular orbit, it changes all the time. After half a turn, it is the same again. So the wave has twice the frequency of the orbit.' },
    ],
  },
  {
    id: 'formula', chapter: 'The quadrupole formula', draw: drawFormula,
    html: head(2, 'The quadrupole formula') + `<div data-u="1" class="stack" style="gap:26px"><div data-at="0:0.02">${card('Quadrupole formula', M(R`${vc(hTT)}(t) = \frac{2G}{c^4\,r}\,${gc(R`\ddot Q_{ij}^{\mathrm{TT}}`)}\Bigl(t - \frac rc\Bigr)`, 36), 'thm')}</div><div class="fig" style="align-self:center"></div>
        <div data-at="0:0.7"><p class="center">Conditions: ${m(R`v \ll c`)}, and ${m('r')} much larger than the source and the wavelength</p></div></div>
      <div data-s="1" data-gone class="cols"><div class="col" style="width:460px"><div class="fig"></div></div><div class="col grow" style="gap:18px"><div class="fig" style="align-self:center"></div><div class="readout" style="grid-template-columns:1fr 1fr">${box(`strength of ${m('h_+')}`, 'r-p', HP2)}${box(`strength of ${m(R`h_\times`)}`, 'r-x', HX)}</div>
        <p class="center" data-at="1:0.2">${m(R`\dfrac{${vc('h_+')}}{h_0} = -\dfrac{1 + \cos^2\iota}{2}\cos 2\omega t_r, \qquad \dfrac{${oc(R`h_\times`)}}{h_0} = -\cos\iota\,\sin 2\omega t_r`)}</p><p class="center small soft" data-at="1:0.2">${m('h_0')}: strength along the axis, ${m('t_r = t - r/c')}</p></div></div>`,
    steps: [
      { anim: true, say: 'This is the quadrupole formula. The wave is two G over c to the fourth r, times the second time derivative of Q. We take Q at the earlier time, when the wave left the source. The formula holds for slow motion, and far away from the source. The proof is on the lesson page.' },
      { anim: true, say: 'How does this pair look from different directions? Along the axis, we see a circle, and get both polarisations with equal strength. When we tilt the orbit, cross becomes weaker. From the side, only plus is left, with half the strength. So the two strengths tell us the tilt of the orbit.' },
    ],
  },
  {
    id: 'bead', chapter: 'Do the waves carry energy?', draw: drawBead,
    html: head(3, 'Do the waves carry energy?') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1"><div data-at="0:0.18">${card('Feynman and Bondi, 1957', '<p>Two beads on a stiff rod, with a little friction</p>')}</div><div data-at="0:0.82" style="margin-top:18px">${card('Result', '<p>The rod gets warm. The wave carries energy.</p>', 'ok')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.08">${card('Einstein’s equation in vacuum', M(R`G_{\mu\nu} = 0`))}</div><div data-at="1:0.6" style="margin-top:18px">${card('Energy flux', M(R`${yc('F')} = \frac{c^3}{16\pi G}\bigl\langle\dot h_+^2 + \dot h_\times^2\bigr\rangle`, 29), 'thm')}</div><div data-at="1:0.72" style="margin-top:18px">${card('First signal, 150 Hz', `<p class="center">${m(R`${yc('F')} = 3.6\times 10^{-3}\,\text{W/m}^2`)}</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Does the wave carry energy? In nineteen fifty-seven, Richard Feynman and Hermann Bondi gave a simple argument. Two beads sit on a stiff rod, with a little friction. The wave moves the beads, but the rod keeps its length. The beads rub on the rod, and it gets warm. This heat must come from the wave.' },
      { anim: true, say: 'But in empty space, Einstein\'s equation has zero on the right. The energy hides in the second order of h. The average of h is zero. The average of the square of its rate of change is not. This gives the energy flux. Near its peak, the first LIGO signal brought almost four milliwatts per square metre, about as much as the light of the full Moon.' },
    ],
  },
  {
    id: 'power', chapter: 'The power of a source', draw: drawPower,
    html: head(3, 'The power of a source') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:18px;height:540px">
        <div data-at="0:0.18">${card('Quadrupole luminosity', M(R`${yc('P')} = \frac{G}{5c^5}\bigl\langle\dddot Q_{ij}\,\dddot Q_{ij}\bigr\rangle`, 32), 'thm')}</div>
        <div data-u="1"><div data-at="0:0.52">${card('A tiny factor', M(R`\frac{G}{c^5} = 2.8\times 10^{-53}\ \text{per watt}`, 26))}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.62">${card('Circular orbit', M(R`${yc('P')} = \frac{32}{5}\,\frac{G}{c^5}\,\mu^2 a^4\omega^6`, 29) + `<p class="center small soft">reduced mass ${m(R`\mu = m_1m_2/(m_1 + m_2)`)}, distance ${m('a')}</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Add up the flux over a large sphere. The total power is G over five c to the fifth, times the average square of the third time derivative of Q. The factor in front is tiny. So we need huge masses that move fast. No machine in a laboratory makes a wave that we could detect.' },
      { anim: true, say: 'The power is not the same in all directions. For a circular orbit, the flux along the axis is eight times as strong as in the plane of the orbit. And for a given distance between the bodies, the power grows with the sixth power of the angular velocity.' },
    ],
  },
  {
    id: 'spiral', chapter: 'The orbit shrinks', draw: drawSpiral,
    html: head(3, 'The orbit shrinks') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:14px"><div class="readout" style="grid-template-columns:1fr 1fr">${box('distance', 'r-a', BO2)}${box('frequency of the wave', 'r-f', PH)}</div><div class="fig" style="align-self:center"></div><div class="fig" style="align-self:center"></div>
        <p class="center" data-u="1" style="height:62px">${m(R`\dfrac{da}{dt} = -\dfrac{64}{5}\,\dfrac{G^3m_1m_2(m_1 + m_2)}{c^5a^3}`)}</p><p class="center" data-s="1" data-gone style="height:62px"><span data-at="1:0.74">chirp mass ${m(R`\mathcal M = \dfrac{(m_1m_2)^{3/5}}{(m_1 + m_2)^{1/5}} = 30\,M_\odot`)}</span></p></div></div>`,
    steps: [
      { anim: true, say: 'The pair pays for this energy. The bodies come closer together, and by Kepler\'s law, they go round faster. So they radiate more, and the orbit shrinks faster and faster. Here is this motion, integrated for two equal black holes, in slow motion.' },
      { anim: true, say: 'The frequency of the wave rises, and its strength grows. This is called a chirp. The rise from thirty-five to one hundred and fifty hertz takes less than two tenths of a second. Its rate tells us one combination of the masses, the chirp mass. Here it is thirty solar masses.' },
    ],
  },
  {
    id: 'pulsar', chapter: 'The binary pulsar', draw: drawPulsar,
    html: head(4, 'The binary pulsar') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1"><div data-at="0:0.2">${card('PSR B1913+16', `<p>masses 1.44 and 1.39 ${m(R`M_\odot`)}<br>period 7.75 hours, eccentricity 0.617</p>`)}</div><div data-at="0:0.68" style="margin-top:18px">${card('Ellipse against circle, same semi-major axis', `<p class="center">factor ${m(R`F(e) = 11.9`)}</p>`)}</div><div data-at="0:0.82" style="margin-top:18px">${card('Mean power', M(R`${yc('P')} = 7.8\times 10^{24}\,\text{W} \approx 0.02\,L_\odot`, 27), 'warn')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.06">${card('Orbit', M(R`\Delta a = -3.1\,\text{mm per circuit}`, 27))}</div><div data-at="1:0.62" style="margin-top:18px">${card('Measured decay / prediction', M(R`0.998 \pm 0.002`, 30) + '<p class="center small soft">Weisberg and Huang, 2016</p>', 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now back to the two neutron stars. Russell Hulse and Joseph Taylor found them in nineteen seventy-four. One is a pulsar, an excellent clock. The orbit is an ellipse, and most of the energy leaves near the closest approach. On average, the pair radiates two per cent of the power of the Sun.' },
      { anim: true, say: 'So the orbit shrinks by three point one millimetres in each circuit. After thirty years, the closest approach comes thirty-nine seconds early. This curve is the prediction. The measured decay agrees with it to about zero point two per cent. It was the first evidence that gravitational waves carry energy.' },
    ],
  },
  {
    id: 'ligo', chapter: 'The first signal', draw: drawLigo,
    html: head(4, 'The first signal') + `<div class="stack" style="gap:20px"><div class="fig" style="align-self:center"></div><p class="center small soft">computed picture, not the measured data; the dashed part and the strength of the ringing are only sketched</p>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px"><div data-at="0:0.58">${card('GW150914', M(R`36 + 29 \to 62`, 28) + '<p class="center small soft">solar masses, redshift removed</p>', '', 'style="height:100%"')}</div><div data-at="0:0.86">${card('Radiated energy', M(R`${yc(R`3\,M_\odot c^2 = 5\times 10^{47}\,\text{J}`)}`, 25), 'warn', 'style="height:100%"')}</div><div data-s="1"><div data-at="1:0.12" style="height:100%">${card('Too fast for the formula', M(R`\frac vc \approx \frac13\quad\text{at 35 Hz}`, 25), 'bad', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'In September twenty fifteen, LIGO detected such a wave directly. In two tenths of a second, the frequency rose from thirty-five to about two hundred and fifty hertz. Two black holes, of thirty-six and twenty-nine solar masses, became one of sixty-two. Three solar masses of energy left as waves.' },
      { anim: true, say: 'But already at thirty-five hertz, the relative speed of the holes is a third of the speed of light. The quadrupole formula can only describe the beginning, and only roughly. The merger needs the full equations on a computer. Frans Pretorius first solved this in two thousand and five. At the end, the new black hole rings like a bell, and settles down.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:480px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        ${card('Question', `<p>A pure plus wave has the amplitude ${m('h')}. The arms are turned by 30° about the direction of the wave. What amplitude does the detector measure?</p>`)}
        <div data-s="1" class="fig" style="align-self:center"></div>
        <div data-s="1"><div data-at="1:0.24">${card('Answer', M(R`${vc("h'_+")} = h\cos(2\times 30^\circ) = ${gc(R`\tfrac12\,h`)}`, 28), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. A wave has pure plus polarisation, with the amplitude h. We turn the detector by thirty degrees, about the direction of the wave. What amplitude does it measure now? Pause the video to try it.' },
      { anim: true, say: 'The pattern goes with twice the angle. So the amplitude is h times the cosine of sixty degrees: half of h. The rest is a cross wave, and these arms do not feel it. At forty-five degrees, the detector would see nothing at all.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(5, 'Summary') + `<div class="cols"><div class="col" style="width:440px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card">${M(R`\Box\,\bar h_{\mu\nu} = 0, \qquad 10 - 4 - 4 = 2`, 27)}<p>two polarisations; the curvature is what counts</p></div>
        <div data-s="1" class="card">${M(R`${hTT} = \frac{2G}{c^4r}\,\ddot Q_{ij}^{\mathrm{TT}}, \qquad P = \frac{G}{5c^5}\bigl\langle\dddot Q_{ij}\dddot Q_{ij}\bigr\rangle`, 27)}<p>no monopole, no dipole radiation</p></div>
        <div data-s="2" class="card">${M(R`v \ll c`, 27)}<p>for these formulas; a merger needs the full equations</p><p data-at="2:0.4">Next: cosmological spacetimes</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. A wave in empty space has two polarisations. Its curvature does not depend on our coordinates. It stretches and squeezes a ring of free masses.' },
      { anim: true, say: 'The source is a changing quadrupole moment. There is no monopole and no dipole radiation. The waves carry energy, and so the orbits of pairs shrink.' },
      { anim: true, say: 'The formula needs slow motion. A merger needs the full equations. In the next and last class, the metric is no longer nearly flat. It describes the whole universe. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/general-relativity/gravitational-radiation'] = { scenes: SCENES, ...{"duration":513.867,"steps":[{"scene":0,"step":0,"start":0.0,"end":16.4},{"scene":1,"step":0,"start":16.4,"end":32.5},{"scene":2,"step":0,"start":32.5,"end":53.0},{"scene":2,"step":1,"start":53.0,"end":73.2333},{"scene":3,"step":0,"start":73.2333,"end":92.6667},{"scene":4,"step":0,"start":92.6667,"end":110.6},{"scene":4,"step":1,"start":110.6,"end":121.5667},{"scene":4,"step":2,"start":121.5667,"end":141.3333},{"scene":5,"step":0,"start":141.3333,"end":160.9},{"scene":5,"step":1,"start":160.9,"end":179.7667},{"scene":6,"step":0,"start":179.7667,"end":193.8333},{"scene":6,"step":1,"start":193.8333,"end":211.2333},{"scene":6,"step":2,"start":211.2333,"end":228.3333},{"scene":7,"step":0,"start":228.3333,"end":246.3},{"scene":7,"step":1,"start":246.3,"end":264.6333},{"scene":8,"step":0,"start":264.6333,"end":284.2},{"scene":8,"step":1,"start":284.2,"end":306.1333},{"scene":9,"step":0,"start":306.1333,"end":324.2333},{"scene":9,"step":1,"start":324.2333,"end":338.6667},{"scene":10,"step":0,"start":338.6667,"end":354.0333},{"scene":10,"step":1,"start":354.0333,"end":371.5667},{"scene":11,"step":0,"start":371.5667,"end":389.6},{"scene":11,"step":1,"start":389.6,"end":408.1},{"scene":12,"step":0,"start":408.1,"end":426.5667},{"scene":12,"step":1,"start":426.5667,"end":447.9},{"scene":13,"step":0,"start":447.9,"end":462.5333},{"scene":13,"step":1,"start":462.5333,"end":477.5},{"scene":14,"step":0,"start":477.5,"end":488.8667},{"scene":14,"step":1,"start":488.8667,"end":498.7667},{"scene":14,"step":2,"start":498.7667,"end":513.8667}],"cues":[[0.3,4.35,"Two neutron stars go round each other in less than eight hours."],[4.35,8.03,"After each circuit, their orbit is three millimetres smaller."],[8.03,12.01,"They lose energy at an enormous rate, but no telescope sees it."],[12.01,13.97,"Where does the energy go?"],[13.97,16.4,"And how can empty space carry it?"],[16.7,20.34,"Far from a strong source, spacetime is nearly flat."],[20.34,24.95,"So we write the metric as the flat metric eta, plus a small field h."],[24.95,27.71,"We keep only the first power of h."],[27.71,30.15,"This is called linearised gravity."],[30.15,32.5,"We want to find waves in h."],[32.8,34.3,"But take care."],[34.3,38.19,"This spacetime is flat, and the free bodies stay at rest."],[38.19,40.82,"Only our coordinate lines ripple."],[40.82,44.67,"We can choose any speed for them, even one faster than light."],[44.67,47.96,"The metric oscillates, but the curvature is zero."],[47.96,51.19,"So an oscillating metric is not yet a wave."],[51.19,53.0,"The curvature must oscillate."],[53.3,55.72,"Now a real wave passes too."],[55.72,60.49,"A small change of coordinates, xi, changes h, but not the curvature."],[60.49,63.71,"It takes the ripple away, and leaves the wave."],[63.71,65.62,"This is gauge freedom."],[65.62,70.57,"With a good choice, the Lorenz gauge, Einstein's equation becomes a wave equation."],[70.57,73.23,"Its waves travel at the speed of light."],[73.53,75.7,"How much of h is physical?"],[75.7,78.74,"It is symmetric, so it has ten components."],[78.74,81.56,"The Lorenz gauge gives four conditions."],[81.56,85.77,"In empty space, a further change of coordinates removes four more."],[85.77,90.23,"For a wave along z, two are left: h plus, and h cross."],[90.23,92.67,"They are the two polarisations."],[92.97,94.82,"What does the wave do?"],[94.82,98.39,"It comes out of the screen, through a ring of free masses."],[98.39,103.57,"With plus polarisation, the ring becomes wide, then tall, then wide again."],[103.57,106.84,"Along the direction of travel, nothing is stretched."],[106.84,110.6,"The strain here is exaggerated, by about twenty powers of ten."],[110.9,115.91,"With cross polarisation, we see the same pattern, turned by forty-five degrees."],[115.91,118.98,"Now the diagonals of the ring grow and shrink."],[118.98,121.57,"A plane wave is always a sum of these two."],[121.87,125.01,"Now both together, a quarter of a wave apart."],[125.01,126.8,"The ellipse turns."],[126.8,131.14,"But follow one mass: it moves on a small circle about its own place."],[131.14,133.49,"Nothing travels round the ring."],[133.49,136.84,"In one period, the ellipse makes half a turn."],[136.84,139.32,"This belongs to helicity two."],[139.32,141.33,"Light has helicity one."],[141.63,144.73,"A detector uses two arms at right angles."],[144.73,149.96,"The mirrors at the ends hang like pendulums, and for fast waves they move like free masses."],[149.96,153.57,"In the laboratory, the wave acts as a tidal force."],[153.57,157.83,"For this wave, one arm becomes longer, while the other becomes shorter."],[157.83,160.9,"The change of each arm is half of h times its length."],[161.2,163.12,"Let us put in numbers."],[163.12,169.49,"The arms of LIGO are four kilometres long, and for its first signal, h was about ten to the minus twenty-one."],[169.49,173.89,"So each arm changes by two times ten to the minus eighteen metres."],[173.89,177.54,"That is four hundred times less than the radius of a proton."],[177.54,179.77,"Here both are drawn to scale."],[180.07,183.04,"Which motions of matter make such waves?"],[183.04,187.07,"First, a star that pulsates, but stays a perfect sphere."],[187.07,191.53,"Its mass is constant, and the field outside stays the Schwarzschild field."],[191.53,193.83,"So there is no monopole radiation."],[194.13,196.17,"Next, the dipole."],[196.17,201.53,"Its rate of change is the total momentum, and for an isolated source, this is constant too."],[201.53,207.22,"When one body moves to the left, the other moves to the right, and the centre of mass stays at rest."],[207.22,211.23,"So mass has no dipole radiation, although electric charge has."],[211.53,214.54,"What remains is the quadrupole moment, Q."],[214.54,218.29,"It measures how far the distribution of mass is from a sphere."],[218.29,222.36,"For two bodies in a circular orbit, it changes all the time."],[222.36,225.33,"After half a turn, it is the same again."],[225.33,228.33,"So the wave has twice the frequency of the orbit."],[228.63,230.97,"This is the quadrupole formula."],[230.97,236.25,"The wave is two G over c to the fourth r, times the second time derivative of Q."],[236.25,240.13,"We take Q at the earlier time, when the wave left the source."],[240.13,244.16,"The formula holds for slow motion, and far away from the source."],[244.16,246.3,"The proof is on the lesson page."],[246.6,249.65,"How does this pair look from different directions?"],[249.65,254.63,"Along the axis, we see a circle, and get both polarisations with equal strength."],[254.63,257.75,"When we tilt the orbit, cross becomes weaker."],[257.75,261.56,"From the side, only plus is left, with half the strength."],[261.56,264.63,"So the two strengths tell us the tilt of the orbit."],[264.93,266.9,"Does the wave carry energy?"],[266.9,271.96,"In nineteen fifty-seven, Richard Feynman and Hermann Bondi gave a simple argument."],[271.96,275.41,"Two beads sit on a stiff rod, with a little friction."],[275.41,279.05,"The wave moves the beads, but the rod keeps its length."],[279.05,282.19,"The beads rub on the rod, and it gets warm."],[282.19,284.2,"This heat must come from the wave."],[284.5,288.43,"But in empty space, Einstein's equation has zero on the right."],[288.43,291.4,"The energy hides in the second order of h."],[291.4,293.72,"The average of h is zero."],[293.72,297.04,"The average of the square of its rate of change is not."],[297.04,299.25,"This gives the energy flux."],[299.25,306.13,"Near its peak, the first LIGO signal brought almost four milliwatts per square metre, about as much as the light of the full Moon."],[306.43,309.03,"Add up the flux over a large sphere."],[309.03,315.47,"The total power is G over five c to the fifth, times the average square of the third time derivative of Q."],[315.47,317.82,"The factor in front is tiny."],[317.82,320.9,"So we need huge masses that move fast."],[320.9,324.23,"No machine in a laboratory makes a wave that we could detect."],[324.53,327.52,"The power is not the same in all directions."],[327.52,333.0,"For a circular orbit, the flux along the axis is eight times as strong as in the plane of the orbit."],[333.0,338.67,"And for a given distance between the bodies, the power grows with the sixth power of the angular velocity."],[338.97,341.14,"The pair pays for this energy."],[341.14,345.69,"The bodies come closer together, and by Kepler's law, they go round faster."],[345.69,349.52,"So they radiate more, and the orbit shrinks faster and faster."],[349.52,354.03,"Here is this motion, integrated for two equal black holes, in slow motion."],[354.33,357.97,"The frequency of the wave rises, and its strength grows."],[357.97,359.82,"This is called a chirp."],[359.82,365.05,"The rise from thirty-five to one hundred and fifty hertz takes less than two tenths of a second."],[365.05,369.14,"Its rate tells us one combination of the masses, the chirp mass."],[369.14,371.57,"Here it is thirty solar masses."],[371.87,374.73,"Now back to the two neutron stars."],[374.73,378.76,"Russell Hulse and Joseph Taylor found them in nineteen seventy-four."],[378.76,381.57,"One is a pulsar, an excellent clock."],[381.57,386.02,"The orbit is an ellipse, and most of the energy leaves near the closest approach."],[386.02,389.6,"On average, the pair radiates two per cent of the power of the Sun."],[389.9,393.9,"So the orbit shrinks by three point one millimetres in each circuit."],[393.9,398.35,"After thirty years, the closest approach comes thirty-nine seconds early."],[398.35,400.51,"This curve is the prediction."],[400.51,404.45,"The measured decay agrees with it to about zero point two per cent."],[404.45,408.1,"It was the first evidence that gravitational waves carry energy."],[408.4,412.56,"In September twenty fifteen, LIGO detected such a wave directly."],[412.56,418.38,"In two tenths of a second, the frequency rose from thirty-five to about two hundred and fifty hertz."],[418.38,423.77,"Two black holes, of thirty-six and twenty-nine solar masses, became one of sixty-two."],[423.77,426.57,"Three solar masses of energy left as waves."],[426.87,432.16,"But already at thirty-five hertz, the relative speed of the holes is a third of the speed of light."],[432.16,436.43,"The quadrupole formula can only describe the beginning, and only roughly."],[436.43,439.62,"The merger needs the full equations on a computer."],[439.62,443.69,"Frans Pretorius first solved this in two thousand and five."],[443.69,447.9,"At the end, the new black hole rings like a bell, and settles down."],[448.2,449.99,"Here is one for you."],[449.99,453.89,"A wave has pure plus polarisation, with the amplitude h."],[453.89,458.19,"We turn the detector by thirty degrees, about the direction of the wave."],[458.19,460.68,"What amplitude does it measure now?"],[460.68,462.53,"Pause the video to try it."],[462.83,465.31,"The pattern goes with twice the angle."],[465.31,470.08,"So the amplitude is h times the cosine of sixty degrees: half of h."],[470.08,473.76,"The rest is a cross wave, and these arms do not feel it."],[473.76,477.5,"At forty-five degrees, the detector would see nothing at all."],[477.8,479.37,"Let us sum up."],[479.37,482.71,"A wave in empty space has two polarisations."],[482.71,486.02,"Its curvature does not depend on our coordinates."],[486.02,488.87,"It stretches and squeezes a ring of free masses."],[489.17,492.03,"The source is a changing quadrupole moment."],[492.03,495.41,"There is no monopole and no dipole radiation."],[495.41,498.77,"The waves carry energy, and so the orbits of pairs shrink."],[499.07,501.44,"The formula needs slow motion."],[501.44,504.16,"A merger needs the full equations."],[504.16,508.28,"In the next and last class, the metric is no longer nearly flat."],[508.28,510.84,"It describes the whole universe."],[510.84,512.61,"Thank you for watching."]]} };
})();
