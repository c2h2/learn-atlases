/* Made by /videos/classes/build.py from kit.js and scenes/physics/general-relativity/cosmological-spacetimes.js: change those, not this file. */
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

/* Class video for physics/general-relativity/cosmological-spacetimes: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in ../../maths/linear-algebra/inner-products.js.
 * Every curve of our universe comes from the Planck 2018 parameters of the lesson: TAB holds the age t and the conformal
 * time eta against ln a, in billions of years, so c eta and the comoving distance chi are in billions of light years.
 * In every spacetime diagram time runs upwards; in the plane of chi and c eta radial light is at 45 degrees.
 * Blue is what is comoving (galaxies, matter), yellow light and radiation, green the scale factor and what follows from
 * it (a, H), violet Lambda and the event horizon, orange a thing that is looked at, red the beginning and what is wrong,
 * white ourselves. Ranges of go() are the places of the phrases in work/…/cosmological-spacetimes/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const G = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
const WH = '#ffffff', LV = '#b9b2ff', left = u => 1 - go(u, 0, 0.07);
/** A plane with `k` pixels for one unit in both directions, whose origin is at the pixel (ox, oy). */
const field = (w, h, k, ox, oy) => plane(w, h, [-ox / k, (w - ox) / k], [-(h - oy) / k, oy / k]);
const mt = s => `<span style="text-transform:none">${m(s)}</span>`;
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
/** Many equal discs as one shape. */
const dots = (pts, r, c, extra = '') => `<path d="${pts.map(q => `M${(q[0] - r).toFixed(1)} ${q[1].toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`).join('')}" fill="${c}" ${extra}/>`;
const cross = (x, y, r, c = C.r, wd = 7) => line(PX, x - r, y - r, x + r, y + r, c, wd) + line(PX, x - r, y + r, x + r, y - r, c, wd);
/** Random numbers that are the same every time. */
const dice = seed => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// ---- our universe ----
const OM = 0.315, OR = 9.2e-5, OL = 0.685, TH = 14.5073;      // TH = 1/H0 in billions of years
const SQ = a => Math.sqrt(OR + OM * a + OL * a ** 4);          // a^2 H / H0
const TAB = (() => {
  const n = 1360, y0 = -25, h = 34 / n, L = [y0], E = [TH * Math.exp(y0) / Math.sqrt(OR)], T = [TH * Math.exp(2 * y0) / 2 / Math.sqrt(OR)], e = y => { const a = Math.exp(y); return TH * a / SQ(a); }, t = y => Math.exp(y) * e(y);
  for (let i = 0; i < n; i++) { const y = y0 + i * h, s = f => (f(y) + 4 * f(y + h / 2) + f(y + h)) * h / 6; L.push(y + h); E.push(E[i] + s(e)); T.push(T[i] + s(t)); }
  return { L, E, T };
})();
const look = (X, Y, x) => { let i = 0, j = X.length - 1; if (x <= X[0]) return Y[0]; if (x >= X[j]) return Y[j]; while (j - i > 1) { const k = (i + j) >> 1; if (X[k] <= x) i = k; else j = k; } return lerp(Y[i], Y[j], (x - X[i]) / (X[j] - X[i])); };
const etaA = a => a < 1e-10 ? 0 : look(TAB.L, TAB.E, Math.log(a)), tA = a => a < 1e-10 ? 0 : look(TAB.L, TAB.T, Math.log(a));
const aEta = e => e <= TAB.E[0] ? 0 : Math.exp(look(TAB.E, TAB.L, e)), aT = t => t <= TAB.T[0] ? 0 : Math.exp(look(TAB.T, TAB.L, t));
const HR = a => TH * a / SQ(a);                                // the comoving Hubble radius c/aH
const NOW = etaA(1), AGE = tA(1), END = TAB.E[1360] + TH / Math.sqrt(OL) / Math.exp(9), CE = END - NOW;   // 46.1, 13.8, 62.8, 16.7
const Z3 = NOW - etaA(0.25), LAST = END - Z3;                  // the galaxy of redshift 3: 21.2; the last chance: 41.6
const LS = etaA(1 / 1091), CMB = NOW - LS;                     // last scattering

function drawTitle(root, step, u) {
  // distance to the right, time upwards: galaxies, and the light that reaches one of them at a moment that moves on
  const k = 34, X = d => 640 + k * d, Y = t => 716 - k * t; let o = '';
  for (let j = -30; j <= 30; j++) { const q = []; for (let i = 0; i <= 30; i++) { const a = 1.75 * i / 30; q.push([X(a * j * 2.4), Y(tA(a))]); } o += path(PX, q, j ? '#2b4a7c' : '#8d97b5', j ? 2 : 4); }
  const t0 = lerp(9, 17.5, u), e0 = etaA(aT(t0)); [1, -1].forEach(s => { const q = []; for (let i = 0; i <= 50; i++) { const e = e0 * (i / 50) ** 2, a = aEta(e); q.push([X(s * a * (e0 - e)), Y(tA(a))]); } o += path(PX, q, C.y, 5); });
  put(root, '.fig', svg(1280, 720, o + dot(PX, 640, Y(t0), WH, 10), null));
}

// ---- 1: what symmetry leaves ----
const SKY = (() => { const r = dice(77), q = []; for (let i = -1; i < 25; i++) for (let j = -1; j < 22; j++) if (r() < 0.93) q.push([i * 24 + 23 * r(), j * 24 + 23 * r()]); return q; })();
const PLACES = [[280, 262], [128, 150], [442, 366], [420, 120]];
function forbidden(u) {   // four things that eight neighbours can do
  const P = [['acceleration', 0.2, 0.38], ['rotation', 0.5, 0.59], ['one axis stretched more', 0.64, 0.74], ['equal in all directions', 0.79, 2]]; let o = '';
  P.forEach(([name, a, x], i) => {
    const f = go(u, a, a + 0.05); if (!f) return;
    const ox = i % 2 * 284, oy = (i >> 1) * 254, c = [ox + 138, oy + 108], s = ease(0.5 - 0.5 * Math.cos(TAU * Math.min(1.5, (u - a) * 22 / 4.5))), ok = i === 3, cl = ok ? C.g : C.b; let q = `<rect x="${ox}" y="${oy}" width="276" height="246" rx="12" fill="${C.bg}"/>`;
    const at = j => { const w = TAU * j / 8 + 0.2, v = [Math.cos(w), Math.sin(w)], r = 52; return i === 0 ? [r * v[0] + lerp(-34, 34, s), r * v[1]] : i === 1 ? [r * Math.cos(w + 1.1 * s), r * Math.sin(w + 1.1 * s)] : i === 2 ? [r * v[0] * lerp(0.8, 1.75, s), r * v[1] * lerp(1.1, 0.85, s)] : [r * v[0] * lerp(0.65, 1.5, s), r * v[1] * lerp(0.65, 1.5, s)]; };
    const R0 = Array.from({ length: 9 }, (_, j) => add(c, at(j % 8))); q += path(PX, R0, cl, 1.5, 'opacity="0.5"') + dots(R0.slice(0, 8), 7, cl) + dot(PX, c[0] + (i ? 0 : lerp(-34, 34, s)), c[1], WH, 7);
    if (i === 0) q += arrow(PX, c[0] - 45, c[1] + 82, c[0] + 45, c[1] + 82, C.ink2, 4); if (i === 1) q += path(PX, Array.from({ length: 15 }, (_, j) => { const w = -2.3 + 1.5 * j / 14; return [c[0] + 78 * Math.cos(w), c[1] + 78 * Math.sin(w)]; }), C.ink2, 4) + arrow(PX, c[0] + 78 * Math.cos(-0.82), c[1] + 78 * Math.sin(-0.82), c[0] + 78 * Math.cos(-0.62), c[1] + 78 * Math.sin(-0.62), C.ink2, 4);
    if (i === 2) q += arrow(PX, c[0] - 30, c[1] + 82, c[0] - 105, c[1] + 82, C.ink2, 4) + arrow(PX, c[0] + 30, c[1] + 82, c[0] + 105, c[1] + 82, C.ink2, 4);
    q += text(ox + 138, oy + 230, name, ok ? C.g : C.ink, 21) + (ok ? '' : G(go(u, x, x + 0.03), cross(ox + 246, oy + 30, 13))); o += G(f, q);
  });
  return o;
}
/** Slices of constant time, stacked: a square of flat space with the half side a(t); the lines that join them are comoving. */
function stack(u, az, lines = 1, top = 0) {
  const A = space(290, 424, 148, az, 24 * RAD), z = a => tA(a) / AGE * 1.75; let o = '';
  const at = (x, y, a) => A([1.12 * a * x, 1.12 * a * y, z(a)]), AS = [1.6, 5, 9, AGE].map(aT);
  AS.forEach((a, i) => {
    const f = clamp(u * 4 - i), hot = i === 3 ? top : 0; if (f <= 0) return; let g = area(PX, [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(v => at(...v, a)), C.b, `opacity="${n2(0.13 + 0.12 * hot)}"`);
    for (let j = -2; j <= 2; j++) g += line(PX, ...at(j / 2, -1, a), ...at(j / 2, 1, a), hot ? C.g : C.ink3, hot ? 2 + hot : 1.6) + line(PX, ...at(-1, j / 2, a), ...at(1, j / 2, a), hot ? C.g : C.ink3, hot ? 2 + hot : 1.6);
    if (i) for (let j = -2; j <= 2; j++) for (let l = -2; l <= 2; l += Math.abs(j) === 2 ? 1 : 4) o += path(PX, Array.from({ length: 9 }, (_, n) => at(j / 2, l / 2, lerp(AS[i - 1], a, n / 8))), C.b, 2, `opacity="${n2(0.75 * lines * f)}"`);
    o += G(f, g);
  });
  return { o, at, AS };
}
function drawSymmetry(root, step, u) {
  let o = '';
  if (step === 0) {
    const c = [0, 1].map(i => keys(u, [[0, PLACES[0][i]], [0.62, PLACES[0][i]], [0.69, PLACES[1][i]], [0.75, PLACES[1][i]], [0.82, PLACES[2][i]], [0.87, PLACES[2][i]], [0.94, PLACES[3][i]]])), r = 104, w = u * TAU * 2.6, v = go(u, 0.2, 0.28);
    o = dots(SKY, 2.6, C.b, 'opacity="0.8"') + G(v, `<circle cx="${n2(c[0])}" cy="${n2(c[1])}" r="${r}" fill="none" stroke="${WH}" stroke-width="2.5"/>` + area(PX, [c, ...Array.from({ length: 9 }, (_, i) => [c[0] + r * Math.cos(w + i * 0.07), c[1] + r * Math.sin(w + i * 0.07)])], WH, 'opacity="0.25"')) + dot(PX, ...c, WH, 9);
    PLACES.forEach((q, i) => { if (i && u > [0, 0.69, 0.82, 0.94][i] - 0.001) o += dot(PX, ...q, WH, 7); }); if (u > 0.66) o += dot(PX, ...PLACES[0], WH, 7);
  } else if (step === 1) o = G(left(u), dots(SKY, 2.6, C.b, 'opacity="0.8"')) + forbidden(u);
  else {
    const s = stack(seg(u, 0.08, 0.34), lerp(18, 34, u) * RAD, 1); o = s.o + G(go(u, 0.2, 0.26), arrow(PX, 36, 452, 36, 100, C.ink3, 3) + mth(36, 82, '/t/', C.ink, 26));
  }
  put(root, '.fig', svg(560, 500, o, step === 1 ? 'none' : C.bg)); late(root, step, u);
}

const KP = [[1, 'k > 0'], [0, 'k = 0'], [-1, 'k < 0']], CHI = 1.2;
/** The point at the distance x from the middle in the direction w, on a sphere, a plane and a saddle (two dimensions of space). */
const onK = (k, x, w) => { if (k > 0) return [Math.sin(x) * Math.cos(w), Math.sin(x) * Math.sin(w), Math.cos(x) - 0.55]; if (!k) return [x * Math.cos(w), x * Math.sin(w), 0]; const c = Math.cos(2 * w) * 0.5; let r = x; for (let i = 0; i < 3; i++) r = x / (1 + (2 * c * r) ** 2 / 6); return [r * Math.cos(w), r * Math.sin(w), c * r * r]; };
function drawSpace(root, step, u) {
  if (step === 0) {
    const x = CHI * go(u, 0.15, 0.36); let o = '';
    KP.forEach(([k, s], i) => {
      const A = space(195 + 389 * i, k < 0 ? 158 : 168, k < 0 ? 98 : 112, 24 * RAD, 30 * RAD), f = [go(u, 0.74, 0.79), go(u, 0.48, 0.53), go(u, 0.9, 0.94)][i], P = (r, w) => A(onK(k, r, w)), lim = k > 0 ? 1.75 : 1.62, N = 48; let q = '';
      for (let r = 1; r <= 5; r++) q += path(PX, Array.from({ length: N + 1 }, (_, j) => P(lim * r / 5, TAU * j / N)), '#3a4560', 1.4);
      for (let j = 0; j < 16; j++) q += path(PX, Array.from({ length: 9 }, (_, n) => P(lim * n / 8, TAU * j / 16)), '#3a4560', 1.4);
      q = area(PX, Array.from({ length: N }, (_, j) => P(lim, TAU * j / N)), '#1a2133') + q;
      if (x > 0.01) q += path(PX, Array.from({ length: N + 1 }, (_, j) => P(x, TAU * j / N)), C.o, 5) + path(PX, Array.from({ length: 9 }, (_, n) => P(x * n / 8, -0.5)), WH, 4) + (x > 0.35 ? mth(P(x * 0.55, -0.5)[0] + 4, P(x * 0.55, -0.5)[1] - 12, '/χ/', WH, 26) : '');
      q += dot(PX, ...P(0, 0), WH, 6);
      const ratio = x < 0.01 ? 1 : k > 0 ? Math.sin(x) / x : k ? Math.sinh(x) / x : 1, bx = 195 + 389 * i - 110, full = 175;
      q += G(f, `<rect x="${bx}" y="352" width="${n2(full * ratio)}" height="16" rx="4" fill="${C.o}"/>` + line(PX, bx + full, 340, bx + full, 380, WH, 3) + mth(195 + 389 * i, 414, `${fx(ratio)} × 2/πχ/`, C.ink, 25));
      q += mth(195 + 389 * i, 322, s.replace('k', '/k/'), C.ink, 28); o += `<rect x="${389 * i}" y="0" width="390" height="430" fill="${C.bg}"/>` + q + (i ? line(PX, 389 * i, 20, 389 * i, 410, C.rule, 2) : '');
    });
    figs(root, svg(1168, 430, o));
  } else {
    const f = go(u, 0.16, 0.24), s = stack(1, lerp(34, 48, u) * RAD, 1, f), q = s.at(1, 1, 1), g = go(u, 0.52, 0.6);
    figs(root, undefined, svg(560, 500, s.o + G(f, text(290, 44, 'one moment: flat space', C.g, 23)) + G(g, path(PX, [[46, 462], [34, 462], [34, 180], [46, 180]], C.o, 3.5) + `<g transform="translate(24 322) rotate(-90)">${text(0, 0, 'spacetime: curved', C.o, 23)}</g>`)));
  }
  late(root, step, u);
}

const LAT = (() => { const r = dice(41), q = []; for (let i = -7; i <= 7; i++) for (let j = -6; j <= 6; j++) if (i || j) q.push([i + 0.56 * (r() - 0.5), j + 0.56 * (r() - 0.5)]); else q.push([0, 0]); return q; })();
const near = v => LAT.reduce((b, q) => Math.hypot(q[0] - v[0], q[1] - v[1]) < Math.hypot(b[0] - v[0], b[1] - v[1]) ? q : b), GB = near([1, 1]), GA = near([-1, 0]);
function drawExpand(root, step, u) {
  const a = step ? 1 : lerp(0.45, 1, go(u, 0.3, 0.8)), k = 124 * a, P = v => [280 + k * v[0], 250 - k * v[1]]; let o = '';
  for (let i = -7; i <= 7; i++) o += line(PX, ...P([i, -7]), ...P([i, 7]), '#26324d', 1.5) + line(PX, ...P([-7, i]), ...P([7, i]), '#26324d', 1.5);
  o += dots(LAT.map(P).filter(q => q[0] > -12 && q[0] < 572 && q[1] > -12 && q[1] < 512), 8, C.b);
  const pair = (step ? left(u) : go(u, 0.3, 0.36)); o += G(pair, line(PX, ...P(GA), ...P(GB), C.o, 5) + mth((P(GA)[0] + P(GB)[0]) / 2 - 16, (P(GA)[1] + P(GB)[1]) / 2 - 18, '/a χ/', C.o, 28) + dot(PX, ...P(GA), WH, 11) + dot(PX, ...P(GB), WH, 11));
  if (step) {
    const s = go(u, 0.33, 0.44), ref = [lerp(GA[0], GB[0], s), lerp(GA[1], GB[1], s)], f = go(u, 0.12, 0.2);
    LAT.forEach(v => { const q = P(v), d = add(v, ref, -1), L = len(d); if (L < 0.3 || q[0] < -60 || q[0] > 620 || q[1] < -60 || q[1] > 560) return; o += arrow(PX, ...q, q[0] + 0.33 * k * d[0], q[1] - 0.33 * k * d[1], C.g, 3.5, f); });
    o += G(1 - s, dot(PX, ...P(GA), WH, 12)) + G(s, dot(PX, ...P(GB), WH, 12)) + `<circle cx="${n2(P(ref)[0])}" cy="${n2(P(ref)[1])}" r="24" fill="none" stroke="${WH}" stroke-width="3" opacity="${n2(go(u, 0.06, 0.12))}"/>`;
  }
  put(root, '.fig', svg(560, 500, o)); say(root, '.r-a', fx(a)); say(root, '.r-d', `${Math.round(300 * a)}`); late(root, step, u);
}

// ---- 2: Einstein's equation ----
const TIN = tA(Math.cbrt(OM / 2 / OL));   // here the curve a(t) stops bending down
function drawFriedmann(root, step, u) {
  const p = { ...plane(560, 480, [-1.6, 30], [-0.3, 2.75]) }, T = step === 0 ? keys(u, [[0.5, 2], [0.76, 24], [0.96, AGE]]) : keys(u, [[0, AGE], [0.14, 4.6], [0.6, 4.6], [0.78, TIN], [0.97, 20]]), a = aT(T), da = SQ(a) / a / TH; let o = '';
  o += line(p, 0, 0, 30, 0, '#4a5268', 2) + line(p, 0, 0, 0, 2.75, '#4a5268', 2) + mth(p.X(0) + 20, 28, '/a/', C.g, 28, 'start') + mth(548, p.Y(0) + 30, '/t/', C.ink2, 26, 'end') + line(p, 0, 1, AGE, 1, C.ink3, 1.8, DASH) + line(p, AGE, 0, AGE, 1, C.ink3, 1.8, DASH) + mth(p.X(0) - 8, p.Y(1) + 8, '1', C.ink2, 22, 'end') + text(p.X(AGE), p.Y(0) + 28, 'today', C.ink2, 20);
  const pts = (t0, t1) => Array.from({ length: 61 }, (_, i) => { const t = lerp(t0, t1, i / 60); return [t, aT(t)]; });
  o += path(p, [[0, 0], ...Array.from({ length: 24 }, (_, i) => { const x = aT(3) * (i + 1) / 24; return [tA(x), x]; }), ...pts(3, 25.6)], C.g, 5);
  if (step === 0) { const f = go(u, 0.46, 0.52), w = 4.4; o += G(f, line(p, T - w, a - w * da, T + w, a + w * da, WH, 3.5)) + dot(p, T, a, WH, 10); }
  else {
    const b = go(u, 0.8, 0.85), k = 96, up = OL * a * k, dn = (0.5 * OM / a / a + OR / a ** 3) * k; o += G(b, dot(p, TIN, aT(TIN), WH, 7) + text(p.X(TIN) + 12, p.Y(aT(TIN)) + 30, '6 billion years ago', C.ink, 20, 'start', 'paint-order="stroke" stroke="#131722" stroke-width="6"'));
    const x = p.X(T), y = p.Y(a), f = go(u, 0.24, 0.3), g = go(u, 0.44, 0.5); o += G(f, arrow(PX, x, y, x, y + dn, C.b, 6)) + G(g, arrow(PX, x, y, x, y - up, C.acc, 6)) + dot(p, T, a, WH, 9);
  }
  figs(root, svg(560, 480, o));
  say(root, '.r-h', fx(67.4 * da / a * TH, 1));
  late(root, step, u);
}

// Histories without Lambda through (now, 1) with slope 1, in units of 1/H0: dust with Omega_m, its curvature from 1 - Omega_m
const PASTS = [0.3, 1, 2.2].map(O => { const f = a => Math.sqrt(O / a + 1 - O), back = [[0, 1]], fwd = [[0, 1]]; let t = 0; for (let i = 200; i > 0; i--) { const x = i / 200, y = (i - 1) / 200, mid = (x + y) / 2; t -= (x - y) / f(mid); if (i % 5 === 1 || i < 12) back.push([t, y]); } let a = 1; t = 0; for (let i = 0; i < 60; i++) { const s = 1 / f(a); a += 0.01; t += 0.01 * s; if (i % 6 === 5 && f(a) > 0) fwd.push([t, a]); } return { back, fwd }; });
const LIVES = [0.93, 0.8, 0.72, 0.86, 0.62, 0.78, 0.9, 0.68, 0.84, 0.75, 0.95];   // 3/theta for each observer, in units of the bound
function drawBeginning(root, step, u) {
  let o = '';
  if (step === 0) {
    const p = plane(560, 480, [-1.18, 0.42], [-0.17, 1.55]), s = go(u, 0.4, 0.54), g = go(u, 0.67, 0.78), z = go(u, 0.88, 0.93);
    o += line(p, -1.18, 0, 0.42, 0, '#4a5268', 2) + line(p, 0, 0, 0, 1, C.ink3, 1.8, DASH) + text(p.X(0), p.Y(0) + 30, 'today', C.ink2, 20) + mth(548, p.Y(0) + 32, '/t/', C.ink2, 26, 'end') + mth(24, 34, '/a/', C.g, 28);
    PASTS.forEach(({ back, fwd }, i) => { const n = Math.max(2, Math.ceil(s * back.length)); o += path(p, fwd, C.g, i === 1 ? 5 : 2.5, i === 1 ? '' : 'opacity="0.6"') + (s > 0 ? path(p, back.slice(0, n), C.g, i === 1 ? 5 : 2.5, i === 1 ? '' : 'opacity="0.6"') : ''); if (z > 0) o += G(z, dot(p, ...back[back.length - 1], C.r, i === 1 ? 10 : 7)); });
    const f = go(u, 0.53, 0.59); o += G(f, line(p, 0.42, 1.42, lerp(0, -1, g), 1 - g, WH, 3.5)) + (g >= 1 ? dot(p, -1, 0, WH, 9) : '') + G(go(u, 0.76, 0.81), mth(p.X(-1), p.Y(0) + 34, '−1∕/H/_{0}', WH, 25)) + dot(p, 0, 1, WH, 10);
  } else {
    // one bar for each observer, as long as the proper time to the point where its neighbours meet
    const top = 96, B = 302, x = i => 52 + 45.6 * i, s = go(u, 0.67, 0.82), e = go(u, 0.17, 0.24), th = go(u, 0.38, 0.44);
    o += G(e, line(PX, 24, top, 536, top, C.ink2, 5) + mth(546, top + 30, 'Σ', C.ink, 27, 'end') + text(24, 40, 'rings: the neighbours of each observer', C.ink2, 20, 'start')) + G(go(u, 0.76, 0.82), line(PX, 24, top + B, 536, top + B, WH, 2.5, DASH) + mth(280, top + B + 32, '3∕/θ/_{0}', WH, 27));
    LIVES.forEach((l, i) => { const L = l * B * s, r = 17 * (1 - s); if (s > 0) { o += line(PX, x(i), top, x(i), top + L, C.b, 3.5); for (let d = 0.12; d < 0.99; d += 0.22) if (d * l * B < L) o += `<ellipse cx="${n2(x(i))}" cy="${n2(top + d * l * B)}" rx="${n2(17 * (1 - d))}" ry="${n2(5 * (1 - d))}" fill="none" stroke="${C.b}" stroke-width="2" opacity="0.7"/>`; } if (e > 0) o += G(e, `<ellipse cx="${n2(x(i))}" cy="${top}" rx="17" ry="5" fill="${C.bg}" stroke="${C.b}" stroke-width="2.5"/>` + dot(PX, x(i), top, C.b, 5)); o += G(th * (1 - go(u, 0.62, 0.67)), arrow(PX, x(i) - 5, top - 16, x(i) - 5 - 11 / l, top - 16, C.g, 3) + arrow(PX, x(i) + 5, top - 16, x(i) + 5 + 11 / l, top - 16, C.g, 3)); if (s >= 1) o += dot(PX, x(i), top + L, C.r, 7); });
    o += G(e, text(280, 469, 'schematic: a line is as long as its proper time into the past', C.ink2, 20));
  }
  put(root, '.fig', svg(560, 480, o)); late(root, step, u);
}

// ---- 3: light and horizons ----
const KC = 6.6, KD = NOW * KC / AGE;
/** Our universe in two sets of labels: s = 0 is (a chi, t), s = 1 is (chi, c eta); [x, y] in pixels. T: drawn up to this scale factor. */
function world(s, { cx = 320, base = 396, T = 1, lit = 1, gal = 1, light = 1 } = {}) {
  const at = (x, a) => [cx + lerp(KD * a * x, KC * x, s), base - lerp(KD * tA(a), KC * etaA(a), s)]; let o = line(PX, ...at(-48, 0), ...at(48, 0), C.r, 5);
  for (let j = -9; j <= 9; j++) { const x = 5 * j, q = Array.from({ length: 33 }, (_, i) => at(x, T * i / 32)); o += path(PX, q, j ? C.b : WH, j ? 2.5 : 4, `opacity="${n2(gal * (j ? 0.85 : 1))}"`); if (gal > 0.5) o += dot(PX, ...q[32], j ? C.b : WH, j ? 6 : 9); }
  [1, -1].forEach(d => { const q = []; for (let i = 0; i <= 44; i++) { const e = etaA(lit) * (i / 44) ** 1.6; q.push(at(d * (NOW - e), aEta(e))); } if (light > 0) o += path(PX, q, C.y, 5, `opacity="${light}"`) + (lit < 1 ? dot(PX, ...q[44], C.y, 9) : ''); });
  return o;
}
function drawConformal(root, step, u) {
  const s = step ? go(u, 0.5, 0.8) : 0, grow = step ? 1 : go(u, 0.31, 0.46), li = step ? 1 : go(u, 0.46, 0.66); let o = G(step ? 1 : go(u, 0.29, 0.33), world(s, { T: Math.max(0.02, grow), lit: Math.max(0.0005, li ** 1.2), light: step ? 1 : go(u, 0.44, 0.48) }));
  const y = 396 - KC * NOW; o += line(PX, 0, y, 640, y, C.ink3, 1.6, DASH) + text(22, y - 12, 'today', C.ink2, 21, 'start');
  o += G(1 - go(s, 0.1, 0.4), arrow(PX, 36, 396, 36, y + 30, C.ink3, 3) + mth(17, (396 + y) / 2, '/t/', C.ink, 26) + text(622, 418, 'distance at that time', C.ink2, 20, 'end')) + G(go(s, 0.7, 0.95), text(320, 424, 'the beginning: the red line', C.r, 20) + mth(622, y - 12, '/χ/ →', C.ink, 25, 'end') + mth(320, 34, '/cη/ ↑', C.ink, 25));
  if (!step) o += G(go(u, 0.9, 0.95), text(320, 424, 'the beginning', C.r, 20));
  put(root, '.fig', svg(640, 440, o)); late(root, step, u);
}

const PART = (() => { const q = [[Z3, NOW - Z3]]; let x = Z3; const e0 = NOW - Z3, n = 240, h = (NOW + 5 - e0) / n, v = e => { const p = 0.25 / aEta(e); return p / Math.hypot(1, p); }; for (let i = 0; i < n; i++) { const e = e0 + i * h; x -= h * v(e + h / 2); q.push([x, e + h]); } return { q, v }; })();
function drawRedshift(root, step, u) {
  const p = field(560, 480, 15, 84, 480 + 20 * 15), E0 = NOW - Z3, D = 3.2; let o = '';
  for (let x = 2.65; x < 32; x += 2.65) o += line(p, x, 18, x, 54, C.b, 2, 'opacity="0.45"');
  o += line(p, 0, 18, 0, 54, WH, 4) + line(p, Z3, 18, Z3, 54, C.b, 5) + text(p.X(0) + 12, 468, 'we', WH, 21, 'start', 'paint-order="stroke" stroke="#131722" stroke-width="6"') + text(p.X(Z3) + 12, 468, 'galaxy', C.b, 21, 'start', 'paint-order="stroke" stroke="#131722" stroke-width="6"');
  const ray = (d, s, op = 1) => s <= 0 ? '' : G(op, line(p, Z3, E0 + d, lerp(Z3, 0, s), lerp(E0 + d, NOW + d, s), C.y, 4) + dot(p, lerp(Z3, 0, s), lerp(E0 + d, NOW + d, s), C.y, 8)), br = (x, e, dx, op, s) => G(op, path(PX, [[p.X(x) + dx, p.Y(e)], [p.X(x) + 2 * dx, p.Y(e)], [p.X(x) + 2 * dx, p.Y(e + D)], [p.X(x) + dx, p.Y(e + D)]], WH, 3) + mth(p.X(x) + 2 * dx + Math.sign(dx) * 8, p.Y(e + D / 2) + 8, s, WH, 24, dx > 0 ? 'start' : 'end'));
  const run = go(u, 0.12, 0.42), dim = step ? 1 - 0.7 * go(u, 0.02, 0.1) : 1;
  if (step === 0) o += ray(0, seg(u, 0.16, 0.36)) + ray(D, seg(u, 0.2, 0.4)) + br(Z3, E0, 9, go(u, 0.42, 0.46), '/c/ Δ/η/') + br(0, NOW, -9, go(u, 0.48, 0.52), '/c/ Δ/η/');
  else {
    const n = Math.round(240 * (Z3 / (NOW + 5 - E0)) * seg(u, 0.05, 0.86)), q = PART.q.slice(0, n + 1), e = q[q.length - 1]; o += ray(0, 1, dim) + ray(D, 1, left(u)) + G(left(u), br(Z3, E0, 9, 1, '/c/ Δ/η/') + br(0, NOW, -9, 1, '/c/ Δ/η/'));
    if (q.length > 1) o += path(p, q, C.o, 5.5); o += dot(p, ...e, C.o, 10) + dot(p, Z3, E0, WH, 7);
    const a = aEta(e[1]); say(root, '.r-a2', fx(a)); say(root, '.r-p', fx(0.25 / a) + ' mc'); say(root, '.r-v', fx(PART.v(e[1])) + ' c');
  }
  // the wave, a stretched by the scale factor while it travels
  const aw = step ? 1 : lerp(0.25, 1, go(u, 0.62, 0.8)), wv = path(PX, Array.from({ length: 121 }, (_, i) => { const x = 10 + 480 * i / 120; return [x, 48 + 30 * Math.sin(TAU * (x - 10) / (150 * aw) + 0.6)]; }), C.y, 4);
  figs(root, svg(560, 480, o), svg(500, 126, wv + arrow(PX, 10, 104, 10 + 150 * aw, 104, WH, 3) + mth(24 + 150 * aw, 112, '/λ/', WH, 24, 'start') + mth(486, 112, `/a/ = ${fx(aw)}`, C.g, 24, 'end')));
  late(root, step, u);
}

/** The plane of chi and c eta from the beginning to the infinite future, for a field p. */
const lines = (p, to = END, step = 5, op = 0.5) => { let o = ''; for (let x = Math.ceil(p.xr[0] / step) * step; x < p.xr[1]; x += step) if (Math.abs(x) > 1e-9) o += line(p, x, 0, x, to, C.b, 1.8, `opacity="${op}"`); return o; };
const begin = p => line(p, p.xr[0], 0, p.xr[1], 0, C.r, 5), last = p => line(p, p.xr[0], END, p.xr[1], END, C.acc, 5);
const brace = (p, x, y, s, c, dy, size = 25) => arrow(p, 0, y, x, y, c, 3.5) + arrow(p, x, y, 0, y, c, 3.5) + mth(p.X(x / 2), p.Y(y) + dy, s, c, size);
function drawHorizons(root, step, u) {
  const p = field(680, 500, KC, 340, 460), top = step ? go(u, 0.22, 0.46) : 0, a = step ? 1 : go(u, 0.15, 0.33), ce = step ? go(u, 0.56, 0.72) : 0, pn = step ? 1 : go(u, 0.48, 0.56), nm = step ? 1 : go(u, 0.85, 0.9); let o = '';
  if (ce > 0) o += G(0.2 * ce, area(p, [[0, END], [62.8, 0], [90, 0], [90, END]], C.acc) + area(p, [[0, END], [-62.8, 0], [-90, 0], [-90, END]], C.acc));
  o += lines(p, lerp(NOW, END, top)) + line(p, 0, 0, 0, lerp(NOW, END, top), WH, 4);
  o += line(p, 0, NOW, a * NOW, NOW * (1 - a), C.y, 5) + line(p, 0, NOW, -a * NOW, NOW * (1 - a), C.y, 5) + begin(p) + text(p.X(-30), p.Y(0) + 28, 'the beginning', C.r, 21) + line(p, -60, NOW, 60, NOW, C.ink3, 1.6, DASH) + text(16, p.Y(NOW) - 10, 'today', C.ink2, 21, 'start');
  o += G(pn, line(p, NOW, 0, NOW, NOW, C.b, 5) + line(p, -NOW, 0, -NOW, NOW, C.b, 5)) + G(pn, brace(p, NOW, 4.2, '', C.y, -12)) + G(nm, mth(p.X(23), p.Y(4.2) - 12, fx(NOW, 1), C.y, 25));
  if (top > 0) o += G(go(u, 0.42, 0.48), last(p) + text(p.X(-30), p.Y(END) - 14, 'the infinite future', LV, 21));
  if (ce > 0) o += line(p, 0, END, ce * 62.8, END - ce * 62.8, C.acc, 5) + line(p, 0, END, -ce * 62.8, END - ce * 62.8, C.acc, 5) + G(go(u, 0.82, 0.88), brace(p, CE, NOW, `${fx(CE, 1)}`, LV, -12));
  put(root, '.fig', svg(680, 500, o + dot(p, 0, NOW, WH, 10) + (ce > 0 ? dot(p, 0, END, WH, 8) : ''))); late(root, step, u);
}

function drawReach(root, step, u) {
  const p = field(560, 500, 7.1, 130, 470), ga = step ? 1 : go(u, 0.12, 0.18), se = step ? 1 : go(u, 0.88, 0.96), ms = step ? 1 : go(u, 0.5, 0.66), gp = step ? 1 : go(u, 0.68, 0.74), bk = step ? go(u, 0.17, 0.41) : 0, mo = step ? go(u, 0.43, 0.49) : 0, vis = step ? go(u, 0.74, 0.92) : 0; let o = lines(p) + begin(p) + last(p) + line(p, 0, 0, 0, END, WH, 4) + line(p, -30, NOW, 80, NOW, C.ink3, 1.6, DASH) + text(548, p.Y(NOW) - 10, 'today', C.ink2, 21, 'end');
  o += text(548, p.Y(0) + 24, 'the beginning', C.r, 20, 'end') + text(548, p.Y(END) - 10, 'the infinite future', LV, 20, 'end') + text(p.X(0) - 14, p.Y(8), 'we', WH, 22, 'end');
  o += G(ga, line(p, Z3, 0, Z3, END, C.o, 5) + text(p.X(Z3) + 12, p.Y(8), 'galaxy, redshift 3', C.o, 21, 'start'));
  if (vis > 0) o += line(p, Z3, 0, Z3, LAST * vis, C.y, 9) + G(go(vis, 0.9, 1), dot(p, Z3, LAST, WH, 8) + text(p.X(Z3) + 14, p.Y(LAST - 6), 'all that we shall', C.y, 21, 'start', 'paint-order="stroke" stroke="#131722" stroke-width="6"') + text(p.X(Z3) + 14, p.Y(LAST - 6) + 26, 'ever see of it', C.y, 21, 'start', 'paint-order="stroke" stroke="#131722" stroke-width="6"'));
  o += G(se, line(p, 0, NOW, Z3, NOW - Z3, C.y, 3, DASH) + dot(p, Z3, NOW - Z3, C.o, 8)) + (step ? '' : G(go(u, 0.34, 0.39) * (1 - go(u, 0.5, 0.54)), brace(p, Z3, NOW, fx(Z3, 1), C.o, 32)));
  if (ms > 0) o += line(p, 0, NOW, CE * ms, NOW + CE * ms, C.y, 5) + (ms < 1 ? dot(p, CE * ms, NOW + CE * ms, C.y, 9) : '') + G(gp, dot(p, CE, END, C.y, 8) + line(p, CE + 0.5, END - 2.4, Z3 - 0.5, END - 2.4, C.r, 5) + mth(p.X(0) + 52, p.Y(NOW + 10.5), '16.7', C.y, 24, 'end'));
  if (bk > 0) o += line(p, Z3, END, lerp(Z3, 0, bk), lerp(END, LAST, bk), WH, 4.5, DASH) + G(mo, dot(p, 0, LAST, C.g, 11) + G(go(u, 0.6, 0.65), mth(p.X(0) - 16, p.Y(LAST) + 22, '/a/ = 0.75', C.g, 24, 'end')));
  put(root, '.fig', svg(560, 500, o + dot(p, 0, NOW, WH, 10))); late(root, step, u);
}

// ---- 4: de Sitter space ----
const DS = az => { const A = space(280, 262, 116, az, 17 * RAD), ca = Math.cos(az), sa = Math.sin(az), back = v => v[0] * sa + v[1] * ca > 1e-9; return { A, back, path: (pts, c, wd = 4, dim = 0.3, extra = '') => { let o = '', run = [], side = null; const end = () => { if (run.length > 1) o += path(PX, run, c, wd, `opacity="${side ? dim : 1}" ${extra}`); }; pts.forEach(v => { const b = back(v), q = A(v); if (side !== null && b !== side) { run.push(q); end(); run = []; } run.push(q); side = b; }); end(); return o; } }; };
const XM = 1.5;   // the picture shows |X0| up to 1.5 l
const slice = (h, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const r = Math.sqrt(1 + h * h), w = TAU * i / n; return [r * Math.cos(w), r * Math.sin(w), h]; });
/** The flat slice at ct = s l: X1 = e^s x, up to the edge of the picture. */
const flat = (s, x1 = 9, n = 40) => { const e = Math.exp(s), lim = Math.min(x1, Math.sqrt(Math.max(0, 2 * (XM - Math.sinh(s)) / e))), x0 = x1 < 9 ? 0 : -lim; return Array.from({ length: n + 1 }, (_, i) => { const x = lerp(x0, lim, i / n); return [e * x, Math.cosh(s) - e * x * x / 2, Math.sinh(s) + e * x * x / 2]; }); };
function drawDeSitter(root, step, u) {
  const D = DS(lerp([150, 162, 174][step], [162, 174, 186][step], u) * RAD), show = step ? 1 : go(u, 0.36, 0.62); let o = '';
  if (step === 0 && u < 0.4) { const k = 26 * (1 + 7 * go(u, 0.06, 0.38)); o += G(go(u, 0, 0.04) * (1 - go(u, 0.33, 0.39)), dots(LAT.concat(LAT.map(v => [v[0] + 15, v[1]]), LAT.map(v => [v[0] - 15, v[1]]), LAT.map(v => [v[0], v[1] + 13]), LAT.map(v => [v[0], v[1] - 13])).map(v => [280 + k * v[0], 260 - k * v[1]]).filter(q => q[0] > -9 && q[0] < 569 && q[1] > -9 && q[1] < 529), 7, C.b)); }
  const hs = [-1.5, -1.2, -0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9, 1.2, 1.5].filter(h => h <= lerp(-1.5, 1.5, show) + 1e-9);
  if (show > 0) { const q = slice(XM).map(D.A); o += hs.map(h => D.path(slice(h), Math.abs(h) === 1.5 ? C.ink3 : '#4a5878', Math.abs(h) === 1.5 ? 3 : 1.7, 0.45)).join(''); }
  const ry = step ? lerp(1, 0.28, go(u, step > 1 ? -1 : 0, step > 1 ? -0.5 : 0.08)) : go(u, 0.88, 0.95), w1 = step ? 1 : go(u, 0.82, 0.95);
  if (ry > 0) for (let j = 0; j < 12; j++) { const w = TAU * j / 12 + 0.13; [1, -1].forEach(d => { o += D.path(Array.from({ length: 13 }, (_, i) => { const s = lerp(-XM, lerp(-XM, XM, w1), i / 12); return [Math.cos(w) - s * Math.sin(w), Math.sin(w) + s * Math.cos(w), d * s]; }).map(v => d > 0 ? v : [v[0], v[1], v[2]]), C.y, 2, 0.3, '').replace(/<polyline/g, `<polyline stroke-opacity="${n2(ry)}"`); }); }
  if (step === 1) {
    const f = go(u, 0.03, 0.08) * (1 - go(u, 0.36, 0.41)), T = lerp(-1.45, 1.45, seg(u, 0.1, 0.36)), pins = q => { const [a, b] = [false, true].map(z => q.filter(v => D.back(v) === z).map(D.A)); return dots(a, 6.5, C.b) + dots(b, 5, C.b, 'opacity="0.5"'); };
    if (f > 0) o += G(f, D.path(slice(T), C.g, 7, 0.55) + pins(slice(T, 12).slice(1)));
    const k = go(u, 0.42, 0.48), S = lerp(-1.15, 1.1, seg(u, 0.5, 0.78)); if (k > 0) { for (let s = -1.15; s <= S + 1e-9; s += 0.45) o += G(0.55 * k, D.path(flat(s), C.o, 3, 0.6)); o += G(k, D.path(flat(S), C.o, 7, 0.6) + pins([-0.3, -0.15, 0, 0.15, 0.3].map(x => { const e = Math.exp(S); return [e * x, Math.cosh(S) - e * x * x / 2, Math.sinh(S) + e * x * x / 2]; }))); }
    o += G(go(u, 0.72, 0.78), [1, -1].map(x => D.path([[x, XM, -XM], [x, -XM, XM]], WH, 3, 0.8, DASH)).join(''));
  }
  if (step === 2) {
    const f = left(u); o += G(f, [-1.15, -0.7, -0.25, 0.2, 0.65, 1.1].map(s => D.path(flat(s), C.o, 3, 0.6)).join('') + [1, -1].map(x => D.path([[x, XM, -XM], [x, -XM, XM]], WH, 3, 0.8, DASH)).join(''));
    const k = go(u, 0.24, 0.3), W = Array.from({ length: 31 }, (_, i) => { const h = lerp(-XM, XM, i / 30); return [0, Math.sqrt(1 + h * h), h]; }), h = go(u, 0.36, 0.43), l = go(u, 0.45, 0.5), S = lerp(-0.9, 0.72, go(u, 0.5, 0.94));
    o += G(k, D.path(W, WH, 6, 1)) + G(h, [1, -1].map(x => D.path([[x, 0, 0], [x, XM, XM]], C.acc, 6, 0.9) + D.path([[x, -XM, -XM], [x, 0, 0]], C.acc, 3, 0.3)).join('')) + G(l, D.path(flat(S, Math.exp(-S), 16), C.o, 6, 0.8) + mth(...add(D.A(flat(S, Math.exp(-S) / 2, 4)[4]), [0, -16]), '/ℓ/', C.o, 30));
    if (k > 0) { const q = D.A(W[30]); o += G(k, text(q[0], Math.max(24, q[1] - 14), 'observer', WH, 21)); }
  }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

// ---- 5: two puzzles ----
/** The front of a sky covered with discs of the angular radius of the particle horizon at last scattering, in five groups. */
const PATCH = LS / CMB, GROUPS = (() => { const N = Math.round(4 / PATCH ** 2), r = dice(9), g = [[], [], [], [], []], el = 20 * RAD, R0 = 226; for (let i = 0; i < N; i++) { const z = 1 - 2 * (i + 0.5) / N, w = i * Math.PI * (3 - Math.sqrt(5)), s = Math.sqrt(1 - z * z), x = s * Math.cos(w), y = s * Math.sin(w), d = z * Math.sin(el) - y * Math.cos(el); if (d > 0.02) g[Math.floor(5 * r())].push([250 + R0 * x, 250 - R0 * (z * Math.cos(el) + y * Math.sin(el))]); } return g; })();
const flatY = a => Math.log10(0.002 * (HR(a) / HR(1)) ** 2);
function drawPuzzles(root, step, u) {
  if (step === 0) {
    const k = 6.5, p = field(640, 520, k, 320, 330), a = go(u, 0.15, 0.35), z = go(u, 0.62, 0.72), kz = 7 * k; let o = lines(p, NOW, 5, 0.35) + begin(p) + line(p, 0, 0, 0, NOW, WH, 4) + line(p, 0, NOW, a * CMB, NOW - a * CMB, C.y, 5) + line(p, 0, NOW, -a * CMB, NOW - a * CMB, C.y, 5) + text(p.X(0) + 18, 28, 'we, today', WH, 21, 'start');
    if (a >= 1) o += [1, -1].map(d => dot(p, d * CMB, LS, C.o, 7)).join('');
    [[-1, 128], [1, 512]].forEach(([d, x]) => { const y = 440, r = 72, q = [p.X(d * CMB), p.Y(LS)], id = d < 0 ? 'zl' : 'zr'; if (z <= 0) return;
      const Q = { X: t => x + kz * (t - d * CMB), Y: t => y + 26 - kz * t }; let s = `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#0f121a"/>` + area(Q, [[d * CMB, LS], [d * CMB + LS, 0], [d * CMB - LS, 0]], C.o, 'opacity="0.45"') + line(Q, d * CMB, LS, d * (CMB - 4), LS + 4, C.y, 4) + line(Q, d * CMB, LS, d * CMB + LS, 0, C.o, 4) + line(Q, d * CMB, LS, d * CMB - LS, 0, C.o, 4) + line(Q, d * CMB - 3, 0, d * CMB + 3, 0, C.r, 5) + dot(Q, d * CMB, LS, C.o, 8);
      o += G(z, `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>` + line(PX, q[0], q[1] + 8, x + d * r * 0.72, y - r * 0.72, C.ink3, 2) + `<g clip-path="url(#${id})">${s}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${C.ink3}" stroke-width="3"/>`); });
    o += G(z, text(320, 436, 'magnified', C.ink2, 21) + text(320, 462, '7 times', C.ink2, 21)) + G(go(u, 0.85, 0.91), text(320, 366, 'no contact', C.r, 24, 'middle', 'font-weight="700"'));
    figs(root, svg(640, 520, o));
  } else if (step === 1) {
    const e = root.querySelector('.sky'); if (e && !e.firstChild) e.innerHTML = svg(500, 500, `<circle cx="250" cy="250" r="230" fill="#5a4310"/>` + GROUPS.map((g, i) => dots(g, 4.3, ['#e5563f', '#f0834d', '#e3b341', '#7fc4d8', '#4b7ff0'][i], 'class="p"')).join('') + `<circle class="one" cx="250" cy="250" r="231" fill="#e3b341"/><g class="ring"><circle cx="250" cy="250" r="4.6" fill="#0f121a"/><circle cx="250" cy="250" r="22" fill="none" stroke="#0f121a" stroke-width="3"/>${text(250, 212, 'one horizon', '#0f121a', 22, 'middle', 'font-weight="600"')}${text(250, 306, 'radius 1.2°', '#0f121a', 22, 'middle', 'font-weight="600"')}</g>`, null);
    if (e) { e.querySelector('.one').style.opacity = n2(1 - go(u, 0.42, 0.5) + go(u, 0.68, 0.78)); e.querySelector('.ring').style.opacity = n2(go(u, 0.06, 0.12) * (1 - go(u, 0.38, 0.43))); }
  } else {
    const p = plane(560, 480, [-12.4, 1.6], [-23, 1.6]), f = go(u, 0.42, 0.62), n = 70; let o = line(p, -11, -20.6, 1.4, -20.6, '#4a5268', 2) + line(p, -11, -20.6, -11, 1, '#4a5268', 2) + [0, -5, -10, -15, -20].map(k => line(p, -11, k, 1.4, k, C.grid, 1.5) + mth(p.X(-11) - 8, p.Y(k) + 8, k ? `10^{${minus(k)}}` : '1', C.ink2, 20, 'end')).join('') + [-10, -5, 0].map(k => mth(p.X(k), p.Y(-20.6) + 28, k ? `10^{${minus(k)}}` : '1', C.ink2, 21)).join('') + mth(548, p.Y(-20.6) + 28, '/a/', C.g, 26, 'end');
    const y0 = Math.log10(1.7e-10), q = Array.from({ length: n + 1 }, (_, i) => { const y = lerp(0, y0, i / n); return [y, flatY(10 ** y)]; }), all = q.slice().reverse(); o += mth(p.X(-11) + 16, p.Y(-2.5) + 9, '|Ω − 1|', C.o, 27, 'start') + (f > 0 ? path(p, all.slice(0, Math.max(2, Math.round(f * n) + 1)), C.o, 5) : '');
    o += G(go(u, 0.64, 0.69), dot(p, 0, flatY(1), WH, 9) + text(p.X(0) - 14, p.Y(flatY(1)) - 14, 'today: below 0.002', C.ink, 21, 'end')) + G(go(u, 0.79, 0.84), dot(p, y0, flatY(1.7e-10), WH, 9) + text(p.X(y0) + 18, p.Y(flatY(1.7e-10)) + 6, 'one second', C.ink, 21, 'start'));
    figs(root, undefined, svg(560, 480, o));
  }
  late(root, step, u);
}

const AE = Math.log10(2.412e-29), EY = Math.log10(HR(2.412e-29) / HR(1));   // the end of inflation at 10^16 GeV
function drawInflation(root, step, u) {
  if (step === 0) {
    const p = plane(560, 480, [-62, 6], [-32, 6.5]), a = go(u, 0.24, 0.43), b = go(u, 0.46, 0.6), n = 60, q = Array.from({ length: n + 1 }, (_, i) => { const y = lerp(AE, 0.4, i / n); return [y, Math.log10(HR(10 ** y) / HR(1))]; }); let o = line(p, -60, -29, 5, -29, '#4a5268', 2) + mth(p.X(5), p.Y(-29) + 28, 'log /a/', C.ink2, 23, 'end') + mth(p.X(AE) + 18, 34, 'log (/c/∕/aH/)', C.g, 25, 'start');
    if (a > 0) o += path(p, q.slice(0, Math.max(2, Math.round(a * n) + 1)), C.g, 5); if (b > 0) o += area(p, [[-59, -29], [AE, -29], [AE, 4], [-59, 4]], C.acc, `opacity="${n2(0.13 * b)}"`) + line(p, AE, EY, lerp(AE, AE + EY, b), lerp(EY, 0, b), C.acc, 6) + G(go(u, 0.69, 0.74), text(p.X(AE) - 12, p.Y(-27.6), 'inflation', LV, 24, 'end'));
    o += G(go(u, 0.86, 0.91), line(p, AE + EY, 0, 3, 0, C.ink3, 2, DASH) + arrow(p, AE, 2.4, AE + EY, 2.4, WH, 3) + arrow(p, AE + EY, 2.4, AE, 2.4, WH, 3) + mth(p.X(AE + EY / 2), p.Y(2.4) - 12, '/a/ grows by /e/^{61}', WH, 24)) + (a >= 1 ? dot(p, 0, 0, WH, 9) : '') + G(go(u, 0.4, 0.45), text(p.X(0) + 4, p.Y(0) - 18, 'today', C.ink, 21));
    figs(root, svg(560, 480, o));
  } else {
    const k = 5.1, p = field(560, 520, k, 280, 250), f = step > 1 ? 1 : go(u, 0.24, 0.43), c = step > 1 ? 1 : go(u, 0.44, 0.5), d = step > 1 ? 1 : go(u, 0.05, 0.18), low = -54; let o = area(p, [[-60, 0], [60, 0], [60, lerp(0, low, d)], [-60, lerp(0, low, d)]], C.acc, 'opacity="0.13"') + G(0.8, (() => { let s = ''; for (let x = -50; x <= 50; x += 5) if (x) s += line(p, x, lerp(0, low, d), x, NOW, C.b, 1.6, 'opacity="0.4"'); return s; })()) + line(p, 0, lerp(0, LS - CMB, d), 0, NOW, WH, 3, 'opacity="0.8"');
    const e = lerp(LS, low, f), w = LS - e; [1, -1].forEach(s => { o += area(p, [[s * CMB, LS], [s * CMB - w, e], [s * CMB + w, e]], C.o, 'opacity="0.2"') + line(p, s * CMB, LS, s * CMB - w, e, C.o, 4) + line(p, s * CMB, LS, s * CMB + w, e, C.o, 4); });
    o += line(p, 0, NOW, CMB, LS, C.y, 5) + line(p, 0, NOW, -CMB, LS, C.y, 5) + line(p, -60, 0, 60, 0, C.r, 4, DASH) + dot(p, CMB, LS, C.o, 8) + dot(p, -CMB, LS, C.o, 8) + dot(p, 0, NOW, WH, 10) + G(c, dot(p, 0, LS - CMB, WH, 9) + text(p.X(0), p.Y(-51), 'common past', WH, 21, 'middle', 'paint-order="stroke" stroke="#4b3a40" stroke-width="6"')) + text(p.X(0) + 14, p.Y(2.2), 'the old beginning', C.r, 20, 'start') + G(d, text(p.X(0) + 14, p.Y(-8.5), 'inflation', LV, 22, 'start'));
    figs(root, undefined, svg(560, 520, o));
  }
  late(root, step, u);
}

const TZ1 = tA(0.5);
const CLOUD = (() => { const q = [[0, 0.5]]; let x = 0; for (let i = 0; i < 100; i++) { const t = lerp(TZ1, AGE, (i + 0.5) / 100), a = aT(t); x += 300 * 1.0227e-3 * ((AGE - TZ1) / 100) / a / a; q.push([x, aT(lerp(TZ1, AGE, (i + 1) / 100))]); } return q; })();   // comoving megaparsecs
function drawQuestion(root, step, u) {
  // squares of one comoving megaparsec; the cloud moves as computed, 600 km/s at a = 1/2
  const i = step ? Math.round(100 * go(u, 0.08, 0.74)) : 0, [x, a] = CLOUD[i], k = 72 * a, P = v => [40 + k * v[0], 250 - k * v[1]], v = 300 / a; let o = '';
  for (let j = -2; j <= 16; j++) o += line(PX, ...P([j, -8]), ...P([j, 8]), '#26324d', 1.5) + line(PX, ...P([-2, j - 8]), ...P([16, j - 8]), '#26324d', 1.5); const pts = []; for (let j = -1; j <= 15; j++) for (let l = -7; l <= 7; l++) pts.push(P([j, l])); o += dots(pts.filter(q => q[0] > -9 && q[0] < 569 && q[1] > -9 && q[1] < 489), 5, C.b) + `<rect x="0" y="444" width="396" height="36" fill="${C.bg}"/>` + text(16, 468, 'squares: one comoving megaparsec wide', C.ink2, 20, 'start');
  const q = add(P([x, 0]), [0, 0]); o += [[0, 0, 19], [-15, 7, 13], [15, 6, 14], [-5, -9, 13], [9, -8, 12]].map(([dx, dy, r]) => `<circle cx="${n2(q[0] + dx)}" cy="${n2(q[1] + dy)}" r="${r}" fill="${C.o}"/>`).join('') + arrow(PX, q[0], q[1] - 42, q[0] + v / 600 * 150, q[1] - 42, WH, 5) + mth(q[0] + v / 600 * 75, q[1] - 58, `${Math.round(v)} km∕s`, WH, 25);
  put(root, '.fig', svg(560, 480, o)); say(root, '.r-a', fx(a)); late(root, step, u);
}

function drawSum(root, step, u) {
  // the same universe in both sets of labels; the future is drawn only in the labels in which it is finite
  const s = step ? keys(u, [[0.09, 1], [0.24, 0], [0.32, 0], [0.5, 1]]) : go(u, 0.3, 0.56), f = step ? left(u) + go(u, 0.52, 0.6) : go(u, 0.62, 0.7), e = step ? f : go(u, 0.84, 0.92), base = 438, p = field(500, 480, KC, 250, base); let o = '';
  if (f > 0) o += G(f, lines(p, END, 5, 0.85) + line(p, 0, 0, 0, END, WH, 4) + last(p) + G(e, line(p, 0, END, 70, END - 70, C.acc, 5) + line(p, 0, END, -70, END - 70, C.acc, 5) + dot(p, 0, END, WH, 8)));
  put(root, '.fig', svg(500, 480, o + world(s, { cx: 250, base }))); late(root, step, u);
}

const ac = s => col(C.g, s), rc = s => col(C.b, s), lc = s => col('#a097f7', s);
const FLRW = R`ds^2 = -c^2\,dt^2 + ${ac('a(t)^2')}\left[\frac{dr^2}{1 - k r^2} + r^2\,d\Omega^2\right]`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(9, 'Cosmological spacetimes', 'One solution for the whole universe', 'General Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'Welcome to the last class of this course. Send a radio message to a distant galaxy. It travels at the speed of light for ever. Still, it may never arrive. To find out why, we solve Einstein\u2019s equation for the whole universe.' }],
  },
  {
    id: 'symmetry', chapter: 'What symmetry leaves', draw: drawSymmetry,
    html: head(1, 'What symmetry leaves') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="2"><div data-at="0:0.2">${card('Observed', '<p>Averaged over a few hundred megaparsecs, the universe looks the same to us in all directions.</p>')}</div></div>
        <div data-u="2"><div data-at="0:0.66">${card('Assumed', '<p>It looks the same to every comoving observer.</p>', 'thm')}</div></div>
        <div data-s="1" data-u="2"><div data-at="1:0.37">${card('', '<p>Comoving observers are in free fall.</p>')}</div></div>
        <div data-s="1" data-u="2"><div data-at="1:0.84">${card('', '<p>Left: one rate of growth, for all directions.</p>', 'ok')}</div></div>
        <div data-s="2" data-gone>${M(FLRW, 23)}</div>
        <div data-s="2" data-gone><div class="facts"><div data-at="2:0.2">${m('t')}: proper time of every comoving observer</div><div data-at="2:0.46">${m('k')}: a constant, the curvature of space today</div><div data-at="2:0.76">${m(ac('a(t)'))}: the scale factor, ${m(ac('a') + ' = 1')} today</div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'On the largest scales, the universe looks the same to us in all directions. We assume that our place is not special. Then it looks the same to every observer who moves with the matter: every comoving observer.' },
      { anim: true, say: 'So there is no special direction anywhere. An acceleration would have one, so comoving observers fall freely. There is no axis of rotation, and no axis of stronger stretching. Only equal growth, or shrinking, in all directions is left.' },
      { anim: true, say: 'So the metric must have this form. The time t is the proper time of every comoving observer. Space has constant curvature, given by one number, k. Distances in space are multiplied by one function of time, ay, the scale factor. Today, ay is one.' },
    ],
  },
  {
    id: 'space', chapter: 'Curved or flat space', draw: drawSpace,
    html: head(1, 'Curved or flat space') + `<div data-u="1" class="stack" style="gap:16px"><div class="fig"></div><p class="center soft small" data-at="0:0.16">Two of the three dimensions of space. The saddle has constant curvature only near its middle.</p></div>
      <div data-s="1" data-gone class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Common mistake', '<p>“The universe is flat, so spacetime is flat.”</p>', 'bad')}
        <div data-at="1:0.2">${card('Flat space', M(R`k = 0`) + '<p class="center">at one moment of cosmic time</p>', 'ok')}</div>
        <div data-at="1:0.53">${card('Spacetime', `<p>Its curvature also contains ${m(ac(R`\dot a`))} and ${m(ac(R`\ddot a`))}, the first and second rates of change of ${m(ac('a'))}.</p>`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'What does k mean? Draw a circle of radius chi, and measure its circumference. In flat space, k is zero, and we get two pi chi. With positive k, as on a sphere, we get less. With negative k, we get more.' },
      { anim: true, say: 'Here is a common mistake. A flat universe means flat space, at one moment of cosmic time. But when ay changes, spacetime is still curved. Our own space is flat, as far as we can measure.' },
    ],
  },
  {
    id: 'expand', chapter: 'Expansion without a centre', draw: drawExpand,
    html: head(1, 'Expansion without a centre') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div class="readout">${box(`scale factor ${m(ac('a'))}`, 'r-a', C.g)}${box('distance, million light years', 'r-d', C.o)}</div>
        <div data-at="0:0.46">${M(R`d = ${ac('a')}\,\chi`)}</div>
        <div data-at="0:0.64">${card('Hubble\u2019s law', M(R`\dot d = ${ac(R`\dot a`)}\,\chi = ${ac('H')}\,d, \qquad ${ac('H')} = \frac{${ac(R`\dot a`)}}{${ac('a')}}`), 'thm')}</div>
        <div data-s="1"><div data-at="1:0.56">${card('Not an explosion', '<p>No centre, no edge, no empty space outside. The beginning was dense everywhere.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Apart from small motions of their own, galaxies keep their coordinates. The distance between two of them is ay times a fixed number. It grows at a rate of H times the distance, where H is the rate of change of ay, divided by ay.' },
      { anim: true, say: 'Where is the centre? Seen from this galaxy, the others move away. Seen from that one, they move away by the same law. So this is not an explosion at one point of an empty space. There is no centre, and the beginning was dense everywhere.' },
    ],
  },
  {
    id: 'friedmann', chapter: 'Einstein\u2019s equation', draw: drawFriedmann,
    html: head(2, 'Einstein\u2019s equation for a uniform universe') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.05">${M(R`G_{\mu\nu} + ${lc(R`\Lambda`)}\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,${rc(R`T_{\mu\nu}`)}`, 25)}</div>
        <div data-at="0:0.6">${card('The rate of expansion', M(R`${ac('H')}^2 = \frac{8\pi G}{3}\,${rc(R`\rho`)} - \frac{k c^2}{${ac('a')}^2} + \frac{${lc(R`\Lambda`)} c^2}{3}`, 24), 'thm')}</div>
        <div><div data-at="0:0.48" class="readout">${box(`${m(ac('H'))} in km/s for each megaparsec<span data-at="1:0.84">: it falls, even while ${m(ac(R`\dot a`))} grows</span>`, 'r-h', C.g, true)}</div></div>
        <div data-s="1"><div data-at="1:0.08">${card(`How the speed ${mt(ac(R`\dot a`))} changes`, M(R`\frac{${ac(R`\ddot a`)}}{${ac('a')}} = -\frac{4\pi G}{3}\left(${rc(R`\rho`)} + \frac{3p}{c^2}\right) + \frac{${lc(R`\Lambda`)} c^2}{3}`, 24), 'thm')}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'Now Einstein\u2019s equation. For this metric it gives two independent equations, derived on the lesson page. The first gives the rate of expansion. H squared is a density term, minus a curvature term, plus a term with the cosmological constant, Lambda.' },
      { anim: true, say: 'The second says how the speed of ay changes. Density and positive pressure slow it down: the blue arrow. A positive Lambda speeds it up: the violet arrow. In our universe, the curve first bends down. For the last six billion years, it has been bending up.' },
    ],
  },
  {
    id: 'beginning', chapter: 'Was there a beginning?', draw: drawBeginning,
    html: head(2, 'Was there a beginning?') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1"><div data-at="0:0.12">${card('Conditions', M(R`\Lambda = 0, \qquad \rho + \frac{3p}{c^2} \ge 0`), 'warn')}</div></div>
        <div data-u="1"><div data-at="0:0.42">${M(R`${ac(R`\ddot a`)} \le 0`)}</div></div>
        <div data-u="1"><div data-at="0:0.88">${card('If the universe expands today', M(R`\text{age} \le \frac{1}{H_0}`) + '<p class="center">Any matter had infinite density at the start.</p>', 'thm')}</div></div>
        <div data-s="1" data-gone>${card('Hawking\u2019s theorem', `<p data-at="1:0.17">1. A slice ${m(R`\Sigma`)} that every possible worldline crosses exactly once: a Cauchy surface.</p><p data-at="1:0.38" style="margin-top:8px">2. On ${m(R`\Sigma`)}, every small volume grows at a rate <span style="white-space:nowrap">${m(R`\theta \ge \theta_0 > 0`)}.</span></p><p data-at="1:0.54" style="margin-top:8px">3. ${m(R`R_{\mu\nu}t^\mu t^\nu \ge 0`)} for every timelike ${m(R`t^\mu`)}: the strong energy condition, if ${m(R`\Lambda = 0`)}.</p>`, 'warn')}</div>
        <div data-s="1" data-gone><div data-at="1:0.69">${card('', `<p>No worldline goes back further than the proper time ${m(R`3/\theta_0`)}. In a uniform universe, ${m(R`\theta = 3H`)}.</p>`, 'thm')}<p class="center soft small" data-at="1:0.8" style="margin-top:12px">In our universe, take an early slice: before it,<br>${m(R`\Lambda`)} was too weak to break the third condition.</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Was there a beginning? Suppose that Lambda is zero, and rho plus three p over c squared is never negative. Then the curve never bends up, and in the past it never lies above its tangent. The tangent reaches zero at one over H before today. So ay was zero at most that long ago.' },
      { anim: true, say: 'Hawking\u2019s theorem needs no symmetry. Take a slice that every possible worldline crosses exactly once. Let space expand everywhere on it, at least at the rate theta nought, and let matter obey the strong energy condition. Then no worldline goes back further than this proper time. The theorem does not say what happens there.' },
    ],
  },
  {
    id: 'conformal', chapter: 'Better labels for light', draw: drawConformal,
    html: head(3, 'Better labels for light') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone><div class="facts"><div data-at="0:0.32"><b style="color:${C.b}">Blue:</b> galaxies</div><div data-at="0:0.45"><b style="color:${C.y}">Yellow:</b> the light that reaches us today</div></div></div>
        <div data-s="1" data-gone><div data-at="1:0.14">${card('New labels', `<p>${m(R`\chi`)}: comoving distance</p><div data-at="1:0.4">${M(R`d\eta = \frac{dt}{${ac('a(t)')}}`)}</div>`, 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.72">${M(R`ds^2 = ${ac('a')}^2\left(-c^2 d\eta^2 + d\chi^2 + \dots\right)`, 25)}<p class="center soft small">The factor ${m(ac('a') + '^2')} does not change the light rays.</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'This is our universe, with time upwards, and the distance at that time to the side. Blue lines are galaxies. The yellow line is the light that reaches us today. It looks bent, because distances grow while the light travels. The beginning looks like a point.' },
      { anim: true, say: 'Now change the labels: the comoving distance chi, fixed for each galaxy, and the conformal time eta, with d eta equal to d t over ay. Galaxies become vertical lines, radial light runs at forty-five degrees, and the beginning is not a point, but a whole line.' },
    ],
  },
  {
    id: 'redshift', chapter: 'Redshift and momentum', draw: drawRedshift,
    html: head(3, 'Redshift and momentum') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" class="fig" style="align-self:center"></div>
        <div data-u="1"><div data-at="0:0.56">${M(R`\Delta t = ${ac('a')}\,\Delta\eta, \qquad \lambda \propto ${ac('a')}`)}</div></div>
        <div data-u="1"><div data-at="0:0.8">${card('Redshift', M(R`1 + z = \frac{${ac('a')}_{\text{arrival}}}{${ac('a')}_{\text{departure}}} = \frac{1}{0.25} = 4`), 'thm')}</div></div>
        <div data-s="1" data-gone><div class="readout">${box(`scale factor ${m(ac('a'))}`, 'r-a2', C.g, true)}${box(`momentum (${m('m')}: mass)`, 'r-p', C.o)}${box('speed', 'r-v', C.o)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.52">${card('Free particles', M(R`p \propto \frac{1}{${ac('a')}}`) + '<p class="center">measured by comoving observers</p>', 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now the redshift is easy. Two wave crests leave a galaxy. Their lines are parallel, so the conformal time between them is the same at both ends. The proper time is ay times that, and the wavelength grows like ay. So one plus z is ay at arrival, divided by ay at departure.' },
      { anim: true, say: 'The orange line is a free particle with mass. Its momentum, measured by the comoving observers that it passes, also falls as one over ay. No force slows it down: the observers ahead are moving away in the same direction.' },
    ],
  },
  {
    id: 'horizons', chapter: 'Two horizons', draw: drawHorizons,
    html: head(3, 'Two horizons') + `<div class="cols"><div class="col" style="width:680px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <p class="center soft small">${m(R`\chi`)} to the side, ${m(R`c\eta`)} upwards,<br>in billions of light years</p>
        <div data-at="0:0.59">${card('Particle horizon', M(R`\chi_{\mathrm p} = c\int_0^{t}\frac{dt'}{${ac("a(t')")}}`, 24) + '<p class="center small">the greatest distance from which<br>a signal can have reached us</p>', 'warn')}</div>
        <div data-s="1"><div data-at="1:0.77">${card('Event horizon', M(R`\chi_{\mathrm e} = c\int_t^{\infty}\frac{dt'}{${ac("a(t')")}}`, 24) + '<p class="center small">signals sent now from beyond it<br>never reach us</p>', 'thm')}</div></div>
</div></div>`,
    steps: [
      { anim: true, say: 'How far can we see? Follow our light lines back to the beginning. Signals sent since then can have reached us from at most this comoving distance: the particle horizon. With only matter, radiation and Lambda, it is forty-six billion light years today.' },
      { anim: true, say: 'The future has a limit too. With Lambda, the expansion becomes almost exponential, and the conformal time that is left is finite. The diagram ends at this line. Signals from outside these last light lines never reach us. This is the event horizon, today at sixteen point seven billion light years.' },
    ],
  },
  {
    id: 'reach', chapter: 'Who can still be reached?', draw: drawReach,
    html: head(3, 'Who can still be reached?') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.14">${card('The galaxy', M(R`z = 3, \qquad \chi = 21.2 \text{ billion light years}`, 23))}</div>
        <div data-at="0:0.64">${card('A message sent today', M(R`\chi_{\mathrm e} = 16.7 < 21.2`) + '<p class="center" data-at="0:0.8">It never arrives.</p>', 'bad')}</div>
        <div data-s="1"><div data-at="1:0.42">${card('The last chance', M(R`c\eta = 62.8 - 21.2 = 41.6`) + `<p class="center" data-at="1:0.48">${m(R`${ac('a')} = 0.75`)}, 3.9 billion years ago</p>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Back to our message. This orange galaxy has redshift three, and its comoving distance is twenty-one billion light years. A message sent today covers only sixteen point seven billion before the diagram ends. So it never arrives, although we can see this galaxy today.' },
      { anim: true, say: 'When was our last chance? Go back from the end of its worldline, at forty-five degrees, to our own line. That was three point nine billion years ago, when ay was about three quarters. We shall go on seeing the galaxy, redder and fainter, but only its history up to that moment.' },
    ],
  },
  {
    id: 'desitter', chapter: 'De Sitter space', draw: drawDeSitter,
    html: head(4, 'The far future: de Sitter space') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:16px;min-height:526px">
        <div data-at="0:0.44">${card('De Sitter space', M(R`-X_0^2 + X_1^2 + X_2^2 + X_3^2 + X_4^2 = \ell^2`, 23) + `<p class="center small">The picture shows ${m('X_0')} upwards, ${m('X_1')} and ${m('X_4')}.</p>`, 'thm')}</div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.04">${card('Closed', M(R`${ac('a')} = \cosh\frac{ct}{\ell}, \quad k = \frac{1}{\ell^2}`, 23), 'ok')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.44">${card('Flat', M(R`${ac('a')} = e^{ct/\ell}, \quad k = 0`, 23) + '<p class="center small" data-at="1:0.72">only half of the surface</p>', 'warn')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.4">${card('Event horizon', M(R`\text{distance } \ell = \sqrt{\frac{3}{${lc(R`\Lambda`)}}}`, 25) + '<p class="center" data-at="2:0.82">our far future: 17.5 billion light years</p>', 'thm')}</div></div>
        <div data-s="2" data-gone><p class="center soft small" data-at="2:0.5">Measured along the flat cuts: the orange line has<br>the length ${m(R`\ell`)} at every moment. The picture distorts it.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'And the far future? Matter thins out, and Lambda is left. The empty solution with the greatest symmetry is de Sitter space, drawn here with two dimensions left out. Time runs upwards, and the straight yellow lines are light rays.' },
      { anim: true, say: 'Cut it horizontally, in green: space is a closed sphere that shrinks and then grows. Cut it at this angle, in orange: space is flat and grows exponentially, but these cuts cover only half. It is one spacetime, with different labels.' },
      { anim: true, say: 'Without matter, no observers are special. But every freely falling observer has an event horizon, at the distance ell, the square root of three over Lambda. In our far future, this is seventeen and a half billion light years.' },
    ],
  },
  {
    id: 'puzzles', chapter: 'Two puzzles', draw: drawPuzzles,
    html: head(5, 'Two puzzles') + `<div class="cols"><div class="col" style="width:640px"><div data-u="1" class="fig"></div><div data-s="1" data-u="2" data-gone class="sky" style="width:500px;margin:0 auto"></div><div data-s="2" data-gone class="fig" style="margin-left:40px"></div></div><div class="col grow" style="gap:18px">
        <div data-u="2"><div data-at="0:0.39">${card('Before the microwave background', '<p>Suppose: only matter and radiation, back to the beginning.</p>', 'warn')}</div></div>
        <div data-u="2"><div data-at="0:0.85">${card('The horizon puzzle', '<p>Opposite regions of the sky had no contact.</p><p data-at="1:0.7" style="margin-top:8px">Still, their temperature is the same, to a few parts in 100 000, when the effect of our own motion is removed.</p>', 'bad')}</div></div>
        <div data-s="1" data-u="2"><p class="center" data-at="1:0.42">about ${m(R`10\,000`)} separate discs on the sky</p></div>
        <div data-s="2" data-gone>${card('The flatness puzzle', `<div data-at="2:0.18">${M(R`\Omega = \frac{8\pi G\,\rho}{3${ac('H')}^2}`, 24)}<p class="center small">${m(R`\rho`)}: with the density of ${m(R`\Lambda`)}</p></div><div data-at="2:0.42" style="margin-top:8px">${M(R`|\Omega - 1| = \frac{|k|\,c^2}{(${ac('aH')})^2}`, 24)}</div>`, 'bad')}</div>
        <div data-s="2" data-gone><div data-at="2:0.8">${card('One second after the beginning', M(R`|\Omega - 1| < 10^{-18}`), 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now two puzzles. We look at the microwave background in two opposite directions. Suppose that before it there was only matter and radiation. Then the particle horizon of each region was very small. The two regions had never had contact.' },
      { anim: true, say: 'On our sky, such a horizon is a disc with a radius of about one degree. About ten thousand of them could have different temperatures, like this. But the real temperature is the same everywhere, to a few parts in a hundred thousand.' },
      { anim: true, say: 'The second puzzle is flatness. Omega is the total density, divided by the density of a flat universe with the same H. While the expansion slows down, any difference from one grows. Today it is below about two thousandths. One second after the beginning, it was below ten to the minus eighteen.' },
    ],
  },
  {
    id: 'inflation', chapter: 'Inflation, a proposed answer', draw: drawInflation,
    html: head(5, 'Inflation, a proposed answer') + `<div class="cols"><div class="col" style="width:560px"><div data-u="1" class="fig"></div><div data-s="1" data-gone class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone><div data-at="0:0.14">${card('Comoving Hubble radius', M(R`${ac(R`\frac{c}{aH}`)} = ${ac(R`\frac{c}{\dot a}`)}`))}</div></div>
        <div data-u="1" data-gone><div data-at="0:0.61">${card('Inflation', M(R`${ac(R`\ddot a`)} > 0 \quad \text{very early}`), 'thm')}</div></div>
        <div data-u="1" data-gone><div data-at="0:0.8"><p class="center soft">for an energy scale of ${m(R`10^{16}\,\text{GeV}`)} and constant ${m(ac('H'))},<br>so that today\u2019s comoving Hubble radius<br>was inside the one at the start</p></div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.48">${card('Horizon puzzle', '<p>The two regions have a common past.</p>', 'ok')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.62">${card('Flatness puzzle', M(R`|\Omega - 1| \propto \left(${ac(R`\frac{c}{aH}`)}\right)^2 \to 0`, 24), 'ok')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.76">${card('Hawking\u2019s theorem', `<p>${m(R`\rho + 3p/c^2 < 0`)}: its third condition fails. The question of a beginning stays open.</p>`)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.12">${card('Measured', '<p>expansion, a hot early phase, space very nearly flat</p>', 'ok')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.36">${card('Proposed', '<p>Inflation. Many models agree with the pattern of the small variations in the microwave background.</p>', 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.76">${card('Not known', '<p>if it happened, what drove it, what came before; its gravitational waves have not been seen</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Both puzzles come from one length, the comoving Hubble radius, c over ay H. While the expansion slows down, this length grows. Suppose that, very early, it was shrinking. That means accelerated expansion: inflation. To solve the puzzles at a very high energy, it must multiply ay by at least e to the sixty-one.' },
      { anim: true, say: 'Then the diagram continues below the old beginning. With enough inflation, the light lines of the two regions meet. So the regions can have been in contact, and the curvature term becomes tiny. The strong energy condition fails, so Hawking\u2019s theorem does not apply.' },
      { anim: true, say: 'What is established? Expansion, a hot early phase, and very nearly flat space. Inflation is a proposed answer. Many of its models agree with the small variations in the microwave background. But nobody knows what drove it, and its gravitational waves have not been seen.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(5, 'Try one yourself') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Question', `<p>A gas cloud leaves a cluster at redshift ${m('z = 1')}, at ${m(R`600\,\text{km/s}`)} relative to the comoving observers there, and moves freely. How fast is it, relative to the comoving observers around it today?</p>`)}
        <div data-s="1"><div data-at="1:0.12">${card('', M(R`${ac('a')}: \ \tfrac12 \to 1, \qquad p \propto \frac{1}{${ac('a')}}`))}</div></div>
        <div data-s="1"><div data-at="1:0.76">${card('Answer', M(R`v = \tfrac12 \times 600 = 300\,\text{km/s}`), 'ok')}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. A gas cloud leaves a cluster at redshift one, at six hundred kilometres per second relative to the comoving observers there, and then moves freely. How fast is it, relative to the comoving observers around it today? Pause the video to try it.' },
      { anim: true, say: 'Since redshift one, ay has doubled, so the momentum has halved. The speed is much smaller than c, so it has halved too: three hundred kilometres per second.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(6, 'Summary') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card" data-at="0:0.14">${M(FLRW, 23)}<p>one function of time, ${m(ac('a(t)'))}, and one number, ${m('k')}</p></div>
        <div class="card" data-at="0:0.62"><p style="color:${C.ink}">Light at ${m(R`45^\circ`)} shows two limits.</p><p>Today, in billions of light years:<br>particle horizon 46.1, without inflation;<br>event horizon 16.7.</p></div>
        <div data-s="1" class="card"><p style="color:${C.ink}">Coordinates are labels.</p><div data-at="1:0.5">${M(R`G_{\mu\nu} + ${lc(R`\Lambda`)}\,g_{\mu\nu} = \frac{8\pi G}{c^4}\,${rc(R`T_{\mu\nu}`)}`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. Symmetry leaves one function of time and one number, and Einstein’s equation connects them with matter and Lambda. Straight light lines show two limits: the particle horizon and the event horizon.' },
      { anim: true, say: 'This course began with one idea: coordinates are only labels. What does not depend on them is the geometry of spacetime. One equation connects it with matter, for a falling stone, a black hole, and the whole universe. Thank you for watching.' },
    ],
  },
];
SCENES.spelt = { ell: 'ℓ' };
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/general-relativity/cosmological-spacetimes'] = { scenes: SCENES, ...{"duration":523.167,"steps":[{"scene":0,"step":0,"start":0.0,"end":15.7},{"scene":1,"step":0,"start":15.7,"end":27.9667},{"scene":1,"step":1,"start":27.9667,"end":42.9},{"scene":1,"step":2,"start":42.9,"end":60.5},{"scene":2,"step":0,"start":60.5,"end":75.2},{"scene":2,"step":1,"start":75.2,"end":88.8667},{"scene":3,"step":0,"start":88.8667,"end":102.4667},{"scene":3,"step":1,"start":102.4667,"end":118.1},{"scene":4,"step":0,"start":118.1,"end":134.1333},{"scene":4,"step":1,"start":134.1333,"end":151.6333},{"scene":5,"step":0,"start":151.6333,"end":169.4},{"scene":5,"step":1,"start":169.4,"end":188.9667},{"scene":6,"step":0,"start":188.9667,"end":205.3667},{"scene":6,"step":1,"start":205.3667,"end":220.8667},{"scene":7,"step":0,"start":220.8667,"end":238.8333},{"scene":7,"step":1,"start":238.8333,"end":252.7333},{"scene":8,"step":0,"start":252.7333,"end":268.4},{"scene":8,"step":1,"start":268.4,"end":287.9333},{"scene":9,"step":0,"start":287.9333,"end":304.5667},{"scene":9,"step":1,"start":304.5667,"end":321.8333},{"scene":10,"step":0,"start":321.8333,"end":336.4667},{"scene":10,"step":1,"start":336.4667,"end":351.2333},{"scene":10,"step":2,"start":351.2333,"end":365.1333},{"scene":11,"step":0,"start":365.1333,"end":380.4667},{"scene":11,"step":1,"start":380.4667,"end":393.7333},{"scene":11,"step":2,"start":393.7333,"end":412.9333},{"scene":12,"step":0,"start":412.9333,"end":433.8},{"scene":12,"step":1,"start":433.8,"end":449.7333},{"scene":12,"step":2,"start":449.7333,"end":467.8667},{"scene":13,"step":0,"start":467.8667,"end":484.0},{"scene":13,"step":1,"start":484.0,"end":494.0333},{"scene":14,"step":0,"start":494.0333,"end":506.6},{"scene":14,"step":1,"start":506.6,"end":523.1667}],"cues":[[0.3,2.96,"Welcome to the last class of this course."],[2.96,5.94,"Send a radio message to a distant galaxy."],[5.94,8.74,"It travels at the speed of light for ever."],[8.74,11.38,"Still, it may never arrive."],[11.38,15.7,"To find out why, we solve Einstein’s equation for the whole universe."],[16.0,20.57,"On the largest scales, the universe looks the same to us in all directions."],[20.57,23.42,"We assume that our place is not special."],[23.42,27.97,"Then it looks the same to every observer who moves with the matter: every comoving observer."],[28.27,30.97,"So there is no special direction anywhere."],[30.97,34.97,"An acceleration would have one, so comoving observers fall freely."],[34.97,39.23,"There is no axis of rotation, and no axis of stronger stretching."],[39.23,42.9,"Only equal growth, or shrinking, in all directions is left."],[43.2,45.74,"So the metric must have this form."],[45.74,49.37,"The time t is the proper time of every comoving observer."],[49.37,53.28,"Space has constant curvature, given by one number, k."],[53.28,58.45,"Distances in space are multiplied by one function of time, a, the scale factor."],[58.45,60.5,"Today, a is one."],[60.8,62.48,"What does k mean?"],[62.48,66.18,"Draw a circle of radius chi, and measure its circumference."],[66.18,72.9,"In flat space, k is zero, and we get two pi chi. With positive k, as on a sphere, we get less."],[72.9,75.2,"With negative k, we get more."],[75.5,77.53,"Here is a common mistake."],[77.53,82.05,"A flat universe means flat space, at one moment of cosmic time."],[82.05,85.35,"But when a changes, spacetime is still curved."],[85.35,88.87,"Our own space is flat, as far as we can measure."],[89.17,93.46,"Apart from small motions of their own, galaxies keep their coordinates."],[93.46,96.94,"The distance between two of them is a times a fixed number."],[96.94,102.47,"It grows at a rate of H times the distance, where H is the rate of change of a, divided by a."],[102.77,104.47,"Where is the centre?"],[104.47,107.61,"Seen from this galaxy, the others move away."],[107.61,111.0,"Seen from that one, they move away by the same law."],[111.0,114.75,"So this is not an explosion at one point of an empty space."],[114.75,118.1,"There is no centre, and the beginning was dense everywhere."],[118.4,120.59,"Now Einstein’s equation."],[120.59,125.47,"For this metric it gives two independent equations, derived on the lesson page."],[125.47,128.1,"The first gives the rate of expansion."],[128.1,134.13,"H squared is a density term, minus a curvature term, plus a term with the cosmological constant, Lambda."],[134.43,137.39,"The second says how the speed of a changes."],[137.39,141.34,"Density and positive pressure slow it down: the blue arrow."],[141.34,144.75,"A positive Lambda speeds it up: the violet arrow."],[144.75,148.14,"In our universe, the curve first bends down."],[148.14,151.63,"For the last six billion years, it has been bending up."],[151.93,153.5,"Was there a beginning?"],[153.5,158.76,"Suppose that Lambda is zero, and rho plus three p over c squared is never negative."],[158.76,163.22,"Then the curve never bends up, and in the past it never lies above its tangent."],[163.22,167.0,"The tangent reaches zero at one over H before today."],[167.0,169.4,"So a was zero at most that long ago."],[169.7,172.34,"Hawking’s theorem needs no symmetry."],[172.34,176.39,"Take a slice that every possible worldline crosses exactly once."],[176.39,182.64,"Let space expand everywhere on it, at least at the rate theta nought, and let matter obey the strong energy condition."],[182.64,186.3,"Then no worldline goes back further than this proper time."],[186.3,188.97,"The theorem does not say what happens there."],[189.27,194.07,"This is our universe, with time upwards, and the distance at that time to the side."],[194.07,196.25,"Blue lines are galaxies."],[196.25,199.46,"The yellow line is the light that reaches us today."],[199.46,203.41,"It looks bent, because distances grow while the light travels."],[203.41,205.37,"The beginning looks like a point."],[205.67,213.8,"Now change the labels: the comoving distance chi, fixed for each galaxy, and the conformal time eta, with d eta equal to d t over a."],[213.8,220.87,"Galaxies become vertical lines, radial light runs at forty-five degrees, and the beginning is not a point, but a whole line."],[221.17,223.34,"Now the redshift is easy."],[223.34,225.89,"Two wave crests leave a galaxy."],[225.89,230.67,"Their lines are parallel, so the conformal time between them is the same at both ends."],[230.67,234.83,"The proper time is a times that, and the wavelength grows like a."],[234.83,238.83,"So one plus z is a at arrival, divided by a at departure."],[239.13,242.21,"The orange line is a free particle with mass."],[242.21,247.96,"Its momentum, measured by the comoving observers that it passes, also falls as one over a."],[247.96,252.73,"No force slows it down: the observers ahead are moving away in the same direction."],[253.03,255.08,"How far can we see?"],[255.08,257.9,"Follow our light lines back to the beginning."],[257.9,263.41,"Signals sent since then can have reached us from at most this comoving distance: the particle horizon."],[263.41,268.4,"With only matter, radiation and Lambda, it is forty-six billion light years today."],[268.7,270.92,"The future has a limit too."],[270.92,276.75,"With Lambda, the expansion becomes almost exponential, and the conformal time that is left is finite."],[276.75,279.22,"The diagram ends at this line."],[279.22,283.05,"Signals from outside these last light lines never reach us."],[283.05,287.93,"This is the event horizon, today at sixteen point seven billion light years."],[288.23,289.99,"Back to our message."],[289.99,295.88,"This orange galaxy has redshift three, and its comoving distance is twenty-one billion light years."],[295.88,301.11,"A message sent today covers only sixteen point seven billion before the diagram ends."],[301.11,304.57,"So it never arrives, although we can see this galaxy today."],[304.87,306.97,"When was our last chance?"],[306.97,311.97,"Go back from the end of its worldline, at forty-five degrees, to our own line."],[311.97,316.67,"That was three point nine billion years ago, when a was about three quarters."],[316.67,321.83,"We shall go on seeing the galaxy, redder and fainter, but only its history up to that moment."],[322.13,323.93,"And the far future?"],[323.93,326.79,"Matter thins out, and Lambda is left."],[326.79,332.68,"The empty solution with the greatest symmetry is de Sitter space, drawn here with two dimensions left out."],[332.68,336.47,"Time runs upwards, and the straight yellow lines are light rays."],[336.77,341.99,"Cut it horizontally, in green: space is a closed sphere that shrinks and then grows."],[341.99,348.31,"Cut it at this angle, in orange: space is flat and grows exponentially, but these cuts cover only half."],[348.31,351.23,"It is one spacetime, with different labels."],[351.53,354.37,"Without matter, no observers are special."],[354.37,360.56,"But every freely falling observer has an event horizon, at the distance ℓ, the square root of three over Lambda."],[360.56,365.13,"In our far future, this is seventeen and a half billion light years."],[365.43,367.23,"Now two puzzles."],[367.23,371.03,"We look at the microwave background in two opposite directions."],[371.03,374.48,"Suppose that before it there was only matter and radiation."],[374.48,378.03,"Then the particle horizon of each region was very small."],[378.03,380.47,"The two regions had never had contact."],[380.77,385.41,"On our sky, such a horizon is a disc with a radius of about one degree."],[385.41,389.31,"About ten thousand of them could have different temperatures, like this."],[389.31,393.73,"But the real temperature is the same everywhere, to a few parts in a hundred thousand."],[394.03,396.35,"The second puzzle is flatness."],[396.35,401.77,"Omega is the total density, divided by the density of a flat universe with the same H."],[401.77,405.95,"While the expansion slows down, any difference from one grows."],[405.95,408.86,"Today it is below about two thousandths."],[408.86,412.93,"One second after the beginning, it was below ten to the minus eighteen."],[413.23,418.48,"Both puzzles come from one length, the comoving Hubble radius, c over a H."],[418.48,422.13,"While the expansion slows down, this length grows."],[422.13,425.27,"Suppose that, very early, it was shrinking."],[425.27,428.61,"That means accelerated expansion: inflation."],[428.61,433.8,"To solve the puzzles at a very high energy, it must multiply a by at least e to the sixty-one."],[434.1,437.36,"Then the diagram continues below the old beginning."],[437.36,441.2,"With enough inflation, the light lines of the two regions meet."],[441.2,445.61,"So the regions can have been in contact, and the curvature term becomes tiny."],[445.61,449.73,"The strong energy condition fails, so Hawking’s theorem does not apply."],[450.03,451.78,"What is established?"],[451.78,455.98,"Expansion, a hot early phase, and very nearly flat space."],[455.98,458.53,"Inflation is a proposed answer."],[458.53,463.26,"Many of its models agree with the small variations in the microwave background."],[463.26,467.87,"But nobody knows what drove it, and its gravitational waves have not been seen."],[468.17,469.96,"Here is one for you."],[469.96,477.79,"A gas cloud leaves a cluster at redshift one, at six hundred kilometres per second relative to the comoving observers there, and then moves freely."],[477.79,482.14,"How fast is it, relative to the comoving observers around it today?"],[482.14,484.0,"Pause the video to try it."],[484.3,488.53,"Since redshift one, a has doubled, so the momentum has halved."],[488.53,494.03,"The speed is much smaller than c, so it has halved too: three hundred kilometres per second."],[494.33,495.9,"Let us sum up."],[495.9,502.11,"Symmetry leaves one function of time and one number, and Einstein’s equation connects them with matter and Lambda."],[502.11,506.6,"Straight light lines show two limits: the particle horizon and the event horizon."],[506.9,511.09,"This course began with one idea: coordinates are only labels."],[511.09,514.57,"What does not depend on them is the geometry of spacetime."],[514.57,520.12,"One equation connects it with matter, for a falling stone, a black hole, and the whole universe."],[520.12,521.89,"Thank you for watching."]]} };
})();
