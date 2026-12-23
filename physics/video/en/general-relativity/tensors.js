/* Made by /videos/classes/build.py from kit.js and scenes/physics/general-relativity/tensors.js: change those, not this file. */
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

/* Class video for physics/general-relativity/tensors: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in ../../maths/linear-algebra/inner-products.js.
 * Signature (-,+,+,+) and x^0 = ct, as in the lesson; the Special Relativity classes use (+,-,-,-).
 * Violet is a vector, green a one-form (level lines), blue and orange are the first and the second coordinate with
 * their components (r and phi, time and space), yellow is light, white an observer or a point, red what is wrong or
 * cannot be removed. Ranges of go() are the places of the phrases in work/physics/general-relativity/tensors/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

/** Value at u of a movement through the points [u, value], smooth between them. */
const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const grp = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
/** Fades in at u = a during step k, stays afterwards. */
const from = (step, k, u, a, w = 0.05) => step > k ? 1 : step < k ? 0 : go(u, a, a + w);
/** One figure gives way to another at the start of a step. */
const swap = (u, old, now) => { const f = go(u, 0, 0.07); return f < 1 ? grp(1 - f, old()) + grp(f, now) : now; };
/** What the step before has left behind: 1 at its start, soon 0. */
const left = u => 1 - go(u, 0, 0.07);
const field = (w, h, k, ox, oy) => plane(w, h, [-ox / k, (w - ox) / k], [-(h - oy) / k, oy / k]);
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
const mt = s => `<span style="text-transform:none">${m(s)}</span>`;   // a formula inside the heading of a card
const WH = '#ffffff', VEC = C.acc, FORM = C.g;

/** A grid of curved coordinate lines: the labels (a, b) sit at bend(s, a, b). */
const bend = (s, a, b) => [a + 0.62 * s * Math.sin(0.9 * b + 0.6), b + 0.55 * s * Math.sin(0.8 * a - 0.4)];
function curved(p, s, col, n = 11, wd = 1.5) {
  let o = ''; for (let k = -n; k <= n; k++) { const a = [], b = []; for (let i = -24; i <= 24; i++) { const t = i * n / 24; a.push(bend(s, k, t)); b.push(bend(s, t, k)); } o += path(p, a, col, wd) + path(p, b, col, wd); }
  return o;
}
function drawTitle(root, step, u) {
  // the coordinate lines bend, the arrows stay as they are
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]); let o = curved(p, Math.sin(u * TAU * 1.25 + 0.5), '#39406e');
  [[-6.6, 1.7, 1.9, 1.2], [-5.9, -3.4, 1.5, 0.9], [4.6, -3.3, 2.0, 0.5], [5.2, 2.1, 1.6, 1.4]].forEach(([x, y, a, b]) => { o += arrow(p, x, y, x + a, y + b, VEC, 7) + dot(p, x, y, WH, 7); });
  put(root, '.fig', svg(1280, 720, o, null));
}

// ---- the flash that falls towards the black hole, in units of r_s ----
const rstar = r => r + Math.log(r - 1);
const rOf = s => { let y = s > 1 ? Math.log(Math.max(s - 1, 0.05)) : s - 1; for (let i = 0; i < 30; i++) y -= (1 + Math.exp(y) + y - s) / (1 + Math.exp(y)); return 1 + Math.exp(y); };
const RAY0 = 7, RS0 = rstar(RAY0), CT = 11, RAY = Array.from({ length: 111 }, (_, i) => [rOf(RS0 - i / 10), i / 10]);
const ctAt = r => RS0 - rstar(r);
function drawCrawl(root, step, u) {
  const k = 36, H = 440, p = field(400, H, k, 52, 408), q = field(560, H, k, 145, 408);
  // step 0: the flash passes r = 1.5 r_s when the voice says so; step 1: both pictures run together
  const T = step < 1 ? keys(u, [[0.05, 0], [0.4, 1.2], [0.67, ctAt(1.5)], [0.84, ctAt(1.5)], [0.99, CT]]) : CT, run = step < 1 ? T : CT * seg(u, 0.12, 0.38), now = rOf(RS0 - run);
  const pts = RAY.filter(z => z[1] <= T); pts.push([rOf(RS0 - T), T]);
  let o = grid(p, 1, C.grid, false) + area(p, [[-2, -1], [1, -1], [1, 13], [-2, 13]], C.r, 'opacity="0.1"') + line(p, -2, 0, 12, 0, C.b, 2.2) + line(p, 1, -1, 1, 13, C.r, 2.5, DASH);
  o += mth(386, p.Y(0) + 23, '/r/', C.b, 25, 'end') + mth(p.X(1) - 8, p.Y(0) + 23, '/r/_{/s/}', C.r, 23, 'end') + mth(16, 32, '/ct/', C.ink2, 24, 'start');
  for (let i = 0; i <= T; i++) o += dot(p, rOf(RS0 - i), 0, C.y, 5, '');
  o += path(p, pts, C.y, 4.5) + dot(p, now, run, WH, 9) + (run > 0.2 && run < CT ? line(p, now, run, now, 0, C.y, 1.6, DASH) : '');
  const near = step < 1 ? go(u, 0.64, 0.68) : 0; o += grp(near * (1 - go(u, 0.84, 0.88)), mth(p.X(1.5) + 18, p.Y(ctAt(1.5)) + 6, '/r/ = 1.5 /r/_{/s/}', C.ink, 23, 'start'));
  let s = '';
  if (step > 0) {
    s = grid(q, 1, C.grid, false) + line(q, -9, 0, 14, 0, C.b, 2.2) + mth(546, q.Y(0) + 23, '/r/_{*}', C.b, 25, 'end') + mth(16, 32, '/ct/', C.ink2, 24, 'start');
    for (let i = 0; i <= run; i++) s += dot(q, RS0 - i, 0, C.y, 5, '');
    s += line(q, RS0, 0, RS0 - run, run, C.y, 4.5) + dot(q, RS0 - run, run, WH, 9) + (run > 0.2 && run < CT ? line(q, RS0 - run, run, RS0 - run, 0, C.y, 1.6, DASH) : '');
  }
  figs(root, svg(400, H, o), s ? svg(560, H, s) : ''); say(root, '.r-v', fx(1 - 1 / now) + ' c'); say(root, '.r-r', now.toFixed(2) + ' rₛ'); late(root, step, u);
}

// ---- charts of the sphere ----
/** The point of the sphere with the coordinates (a, b) in the projection from the north pole (k = 1) or the south pole (k = -1). */
const stereo = (a, b, k) => { const s = a * a + b * b; return [2 * a / (1 + s), 2 * b / (1 + s), k * (s - 1) / (1 + s)]; };
const STEREO = [1, -1].map(k => { const l = []; for (let i = -6; i <= 6; i++) { const a = [], b = []; for (let j = -26; j <= 26; j++) { const t = Math.sinh(j / 26 * 3.4); a.push(stereo(i / 2, t, k)); b.push(stereo(t, i / 2, k)); } l.push(a, b); } return l; });
const CH1 = C.b, CH2 = C.o;
function drawCharts(root, step, u) {
  const el = step < 1 ? 36 : keys(u, [[0.33, 36], [0.43, -26], [0.5, -26], [0.61, 14]]), g = globe(260, 250, 220, 0, el * RAD);
  let o;
  if (step < 1) {
    const s = keys(u, [[0.5, 62], [0.66, 0], [0.8, 0], [0.96, -28]]), lon = s > 0.3 ? 30 : s < -0.3 ? -150 : null, at = z => g.at(Math.abs(z) * RAD, (z >= 0 ? -62 : 118) * RAD), tr = []; for (let i = 0; i <= 40; i++) tr.push(at(lerp(62, s, i / 40)));
    o = g.ball({ line: '#3b4672', wd: 1.8 }) + grp(go(u, 0.13, 0.18), g.path(tr, C.y, 4) + dot(PX, ...g.q(at(s)), WH, 10));
    o += grp(go(u, 0.56, 0.61), text(g.q([0, 0, 1])[0] - 16, g.q([0, 0, 1])[1] + 26, 'pole', C.ink, 21, 'end'));
    say(root, '.r-lat', (90 - Math.abs(s)).toFixed(0) + '° N'); say(root, '.r-lon', lon === null ? 'none' : Math.abs(lon) + '° ' + (lon > 0 ? 'E' : 'W')); root.querySelector('.r-lon').style.color = lon === null ? C.r : C.ink;
  } else {
    const a = go(u, 0.17, 0.23), b = go(u, 0.35, 0.41), dim = 1 - 0.55 * go(u, 0.6, 0.66), th = keys(u, [[0.62, 105], [0.74, 58], [0.86, 118], [0.98, 80]]) * RAD, ph = keys(u, [[0.62, -100], [0.98, -48]]) * RAD, v = g.at(th, ph), on = go(u, 0.6, 0.64);
    const pole = (z, c) => { const w = [0, 0, z], q0 = g.q(w); return g.front(w) ? `<circle cx="${n2(q0[0])}" cy="${n2(q0[1])}" r="8" fill="${C.bg}" stroke="${c}" stroke-width="3.5"/>` : ''; };
    o = `<circle cx="260" cy="250" r="220" fill="#161c2c" stroke="${C.ink3}" stroke-width="2"/>` + grp(1 - go(u, 0.14, 0.22), g.ball({ line: '#3b4672', wd: 1.8 })) + grp(left(u), text(g.q([0, 0, 1])[0] - 16, g.q([0, 0, 1])[1] + 26, 'pole', C.ink, 21, 'end') + g.path(Array.from({ length: 41 }, (_, i) => { const z = lerp(62, -28, i / 40); return g.at(Math.abs(z) * RAD, (z >= 0 ? -62 : 118) * RAD); }), C.y, 4) + dot(PX, ...g.q(g.at(28 * RAD, 118 * RAD)), WH, 10));
    o += grp(a * dim, STEREO[0].map(l => g.path(l, CH1, 1.7, 0.2)).join('')) + grp(b * dim, STEREO[1].map(l => g.path(l, CH2, 1.7, 0.2)).join('')) + grp(a, pole(1, CH1)) + grp(b, pole(-1, CH2)) + grp(on, dot(PX, ...g.q(v), WH, 11));
    const flat = (k, c, op, n) => { const p = plane(270, 270, [-3, 3], [-3, 3]), x = v[0] / (1 - k * v[2]), y = v[1] / (1 - k * v[2]); let s = ''; for (let i = -6; i <= 6; i++) s += line(p, i / 2, -3, i / 2, 3, c, i ? 1 : 2, 'opacity="0.55"') + line(p, -3, i / 2, 3, i / 2, c, i ? 1 : 2, 'opacity="0.55"'); return svg(270, 270, grp(op, s + mth(258, 128, n[0], c, 24, 'end') + mth(146, 24, n[1], c, 24, 'start') + grp(on, dot(p, x, y, WH, 9)))); };
    figs(root, svg(520, 500, o), flat(1, CH1, a, ['/u/', '/v/']), flat(-1, CH2, b, ['/u/′', '/v/′'])); late(root, step, u); return;
  }
  figs(root, svg(520, 500, o), '', ''); late(root, step, u);
}

// ---- a curve on the sphere and its tangent vector ----
const thL = l => 1.12 - 0.42 * Math.sin(1.3 * l), phL = l => -1.62 + l, dth = l => -0.42 * 1.3 * Math.cos(1.3 * l), L0 = 0.32;
function drawVector(root, step, u) {
  const g = globe(280, 250, 220, 0, 24 * RAD), cv = (a, b) => Array.from({ length: 41 }, (_, i) => { const l = lerp(a, b, i / 40); return g.at(thL(l), phL(l)); });
  const l = step < 1 ? keys(u, [[0.82, -1.15], [0.98, L0]]) : L0, P = g.at(thL(l), phL(l)), eT = [Math.cos(thL(l)) * Math.cos(phL(l)), Math.cos(thL(l)) * Math.sin(phL(l)), -Math.sin(thL(l))], eP = [-Math.sin(thL(l)) * Math.sin(phL(l)), Math.sin(thL(l)) * Math.cos(phL(l)), 0], S = 0.62, V = add(scl(eT, dth(l)), eP);
  const sph = step < 1 ? go(u, 0.34, 0.42) : 1; let o = grp(sph, g.ball({ line: '#2c3550' }));
  if (step < 1) {
    // flat space first: a sheet seen from the side with an arrow on it
    const fl = space(280, 270, 62, 0.35, 40 * RAD), fo = 1 - sph; if (fo > 0) { let s = ''; for (let k = -3; k <= 3; k++) s += line(PX, ...fl([k, -3, 0]), ...fl([k, 3, 0]), '#3b4672', 1.8) + line(PX, ...fl([-3, k, 0]), ...fl([3, k, 0]), '#3b4672', 1.8); const A0 = fl([-1.8, -1.2, 0]), B0 = fl([1.7, 1.3, 0]), w0 = go(u, 0.17, 0.3); o += grp(fo, s + dot(PX, ...A0, WH, 9) + dot(PX, ...B0, WH, 9) + arrow(PX, ...A0, lerp(A0[0], B0[0], w0), lerp(A0[1], B0[1], w0), VEC, 6)); }
    const A = g.at(1.15, -2.55), B = g.at(1.0, -0.45), w = go(u, 0.42, 0.52), f = 1 - go(u, 0.76, 0.81);
    o += grp(f * go(u, 0.4, 0.43), arrow(PX, ...g.q(A), ...g.q(add(A, add(B, A, -1), w)), C.r, 5) + dot(PX, ...g.q(A), WH, 9) + dot(PX, ...g.q(B), WH, 9) + grp(go(u, 0.5, 0.55), text(280, (g.q(A)[1] + g.q(B)[1]) / 2 - 22, 'through the inside', C.r, 22)));
  }
  const c = step < 1 ? go(u, 0.8, 0.84) : 1;
  if (step > 0) {   // the tangent plane at P with the basis vectors and the two parts of V
    const a = go(u, 0.7, 0.76), t = go(u, 0.12, 0.2), pl = [[-0.62, -0.62], [-0.62, 0.62], [0.62, 0.62], [0.62, -0.62]].map(([x, y]) => g.q(add(P, add(scl(eT, x), scl(eP, y / Math.sin(thL(l)))))));
    o += grp(t, area(PX, pl, VEC, `fill-opacity="0.16" stroke="${VEC}" stroke-width="1.6"`));
    o += g.path(cv(-1.15, l), C.ink2, 3) + grp(go(u, 0.02, 0.1), g.path(cv(l, 1.3), C.ink2, 3)) + grp(go(u, 0.54, 0.6), g.vec(P, scl(eT, dth(l) * S), CH1, 4.5) + arrow(PX, ...g.q(add(P, scl(eT, dth(l) * S))), ...g.q(add(P, scl(V, S))), CH2, 4.5));
    const n1 = g.q(add(P, scl(eT, dth(l) * S * 0.5))), n2_ = g.q(add(P, add(scl(eT, dth(l) * S), scl(eP, S * 0.5)))); o += grp(a, mth(n1[0] - 14, n1[1] + 6, '/V/^{/θ/}∂_{/θ/}', '#8fc0ff', 25, 'end') + mth(n2_[0] - 8, n2_[1] - 18, '/V/^{/ϕ/}∂_{/ϕ/}', C.o, 25));
  } else o += grp(c, g.path(cv(-1.15, l), C.ink2, 3));
  o += grp(c, g.vec(P, scl(V, S), VEC, 6) + dot(PX, ...g.q(P), WH, 9) + mth(g.q(add(P, scl(V, S * 0.55)))[0] + 18, g.q(add(P, scl(V, S * 0.55)))[1] + 26, '/V/', '#b9b2ff', 28));
  put(root, '.fig', svg(560, 500, o)); say(root, '.r-t', fx(dth(l))); say(root, '.r-p', fx(1)); late(root, step, u);
}

// ---- the aircraft on the radar screen: kilometres, 250 m/s towards the east at y = 40 ----
const KM = 5, VS = 0.1;   // pixels per km; km of arrow per m/s
function polar(p, op = 1, dphi = 15, rmax = 130, step = 10) { let o = ''; for (let r = step; r <= rmax; r += step) o += `<circle cx="${n2(p.X(0))}" cy="${n2(p.Y(0))}" r="${n2(p.X(r) - p.X(0))}" fill="none" stroke="#34406a" stroke-width="1.3"/>`; for (let a = 0; a < 360; a += dphi) o += line(p, 0, 0, rmax * Math.cos(a * RAD), rmax * Math.sin(a * RAD), '#34406a', 1.3); return grp(op, o); }
const craft = (p, x, y) => `<path d="M${n2(p.X(x) + 13)} ${n2(p.Y(y))} l-22 -9 l5 9 l-5 9 z" fill="${WH}" stroke="${C.bg}" stroke-width="2"/>`;
/** The aircraft at x with its velocity, and the two parts of the velocity along r and phi. */
function flight(p, x, l1, l2 = l1) {
  const y = 40, r = Math.hypot(x, y), c = x / r, s = y / r, a = 250 * c * VS, q = [x + a * c, y + a * s], e = [x + 250 * VS, y];
  return grp(l1, arrow(p, x, y, ...q, CH1, 5)) + grp(l2, arrow(p, ...q, ...e, CH2, 5)) + arrow(p, x, y, ...e, VEC, 6) + craft(p, x, y);
}
function radar(step, u) {
  const p = field(560, 500, KM, 140, 420), x = step < 1 ? keys(u, [[0.1, -20], [0.98, 30]]) : step > 1 ? keys(u, [[0.04, 30], [0.72, 56]]) : 30, g = step < 1 ? 1 : step > 1 ? 0 : 1 - go(u, 0.02, 0.12), d = step === 1 ? go(u, 0.18, 0.24) : step > 1 ? left(u) : 0;
  let o = grp(g, grid(p, 10, '#2b3350')) + polar(p, 1 - g) + line(p, -30, 40, 90, 40, C.ink3, 1.6, DASH) + dot(p, 0, 0, C.ink2, 8) + text(p.X(0) + 14, p.Y(0) + 28, 'radar', C.ink2, 20, 'start');
  if (step > 1) o += grp(0.9, line(p, 0, 0, x, 40, C.ink2, 2.2));
  o += grp(d, line(p, 0, 0, 30, 40, C.ink2, 2.5) + line(p, 30, 0, 30, 40, C.ink3, 2, DASH) + mth(p.X(15), p.Y(0) - 10, '30 km', C.ink2, 22) + mth(p.X(30) + 10, p.Y(20), '40 km', C.ink2, 22, 'start') + mth(p.X(14) - 12, p.Y(21), '50 km', C.ink2, 22, 'end'));
  o += flight(p, x, from(step, 1, u, 0.44), from(step, 1, u, 0.66)) + mth(p.X(x + 12.5), p.Y(40) + 36, '/V/', '#b9b2ff', 28);
  return [svg(560, 500, o), x];
}
function drawRadar(root, step, u) {
  const [f, x] = radar(step, u), r2 = x * x + 1600; put(root, '.fig', f); say(root, '.r-x', '250 m/s'); say(root, '.r-y', '0 m/s');
  say(root, '.r-r', (250 * x / Math.sqrt(r2)).toFixed(0) + ' m/s'); say(root, '.r-p', fx(-250 * 40 / r2 , 2) + ' × 10⁻³ rad/s'); late(root, step, u);
}

// ---- level lines and arrows: temperature gradient (1.5, 0.6) K/m, arrows in m/s ----
const W = [1.5, 0.6];
function levels(p, op = 1) {   // the lines w.x = k + 1/2
  let o = ''; const n = Math.hypot(...W), e = [W[0] / n, W[1] / n]; for (let k = -6; k <= 11; k++) { const s = (k + 0.5) / n, c = [e[0] * s, e[1] * s]; o += line(p, c[0] - 9 * -e[1], c[1] - 9 * e[0], c[0] + 9 * -e[1], c[1] + 9 * e[0], FORM, 2.6, 'opacity="0.8"'); }
  return grp(op, o);
}
function drawForm(root, step, u) {
  const p = field(560, 500, 78, 130, 340), a0 = Math.atan2(W[0], -W[1]);
  const back = u > 0.34, ang = step === 1 && !back ? keys(u, [[0.02, 0], [0.09, a0], [0.17, a0], [0.24, Math.PI]]) : 0;   // along the lines, then to the colder side (-4/3 m/s along x), then twice as long
  const L = step < 1 ? 2 * go(u, 0.6, 0.72) : step === 1 ? (back ? keys(u, [[0.34, -4 / 3], [0.39, 2], [0.41, 2], [0.48, 4]]) : keys(u, [[0.17, 2], [0.24, 4 / 3]])) : lerp(4, 2, go(u, 0, 0.08)), V = [L * Math.cos(ang), L * Math.sin(ang)], n = dotp(W, V);
  // the plate, warmer from line to line, and the lines
  const hot = k => { const f = clamp((k + 3) / 13), a = [75, 151, 240], b = [240, 131, 77]; return `rgb(${a.map((x, i) => Math.round(lerp(x, b[i], f))).join(',')})`; }, nw = Math.hypot(...W), ew = [W[0] / nw, W[1] / nw]; let o = '';
  for (let k = -6; k <= 11; k++) o += area(p, [[k - 0.5, -9], [k + 0.5, -9], [k + 0.5, 9], [k - 0.5, 9]].map(([s, t]) => [ew[0] * s / nw - ew[1] * t, ew[1] * s / nw + ew[0] * t]), hot(k), 'opacity="0.2"');
  o = grp(step < 1 ? go(u, 0.16, 0.22) : 1, o) + levels(p, step < 1 ? go(u, 0.36, 0.44) : 1);
  const lab = step < 1 ? go(u, 0.44, 0.5) : 1; for (let k = 1; k < 10; k++) { const x = (k + 0.5 - W[1] * 3.9) / W[0]; o += grp(lab, text(p.X(x), p.Y(3.9), `${20 + k}°`, FORM, 19, 'middle', `paint-order="stroke" stroke="${C.bg}" stroke-width="8"`)); }
  const rings = step < 1 ? go(u, 0.72, 0.76) : 1;
  if (Math.abs(L) > 0.02) { for (let k = -12; k < 12; k++) { const t = (k + 0.5) / n; if (Math.abs(n) > 0.05 && t > 0 && t <= 1) o += grp(rings, `<circle cx="${n2(p.X(V[0] * t))}" cy="${n2(p.Y(V[1] * t))}" r="10" fill="none" stroke="${WH}" stroke-width="3"/>`); } o += arrow(p, 0, 0, ...V, VEC, 6); }
  o += grp(step < 1 ? go(u, 0.29, 0.34) : 1, dot(p, 0, 0, WH, 8) + mth(p.X(0) - 14, p.Y(0) + 30, '/p/', C.ink, 25));
  if (step > 1) {   // a ruler below the arrow, first in metres and then in half metres
    const y = -0.95, h = go(u, 0.1, 0.16), r = go(u, 0.01, 0.06); let s = `<rect x="${n2(p.X(0) - 8)}" y="${n2(p.Y(y) - 4)}" width="${n2(78 * 4.8 + 12)}" height="52" rx="8" fill="#1d2336" stroke="${C.ink3}" stroke-width="2"/>`;
    for (let i = 0; i <= 8; i++) { const m0 = i % 2 === 0; s += grp(m0 ? 1 : h, line(PX, p.X(i / 2), p.Y(y) - 2, p.X(i / 2), p.Y(y) + 14, C.ink, 2.5)); s += (m0 ? grp(1 - h, text(p.X(i / 2), p.Y(y) + 38, `${i / 2}`, C.ink, 20)) : '') + grp(h, text(p.X(i / 2), p.Y(y) + 38, `${i}`, C.o, 20)); }
    s += grp(1 - h, text(p.X(4) + 40, p.Y(y) + 38, 'm', C.ink, 20)) + grp(h, text(p.X(4) + 40, p.Y(y) + 38, '½ m', C.o, 20)); o += grp(r, s);
    say(root, '.r-a', u > 0.2 ? '4' : '2'); say(root, '.r-b', u > 0.44 ? '0.75 K' : '1.5 K');
  }
  put(root, '.fig', svg(560, 500, o)); say(root, '.r-n', fx(n, 1)); late(root, step, u);
}

// ---- the machine with two slots, and one tensor in two charts ----
const TT = [[1, 2], [0, 3]], VV = [2, 1], WW = [1, 1];   // T(V, W) = 2 + 4 + 0 + 3 = 9
function drawTensor(root, step, u) {
  let o = ''; const f0 = step < 1 ? 1 : left(u);
  if (f0 > 0) {
    const w = step < 1 ? u : 1, dbl = 1 + go(w, 0.51, 0.56) * (1 - go(w, 0.65, 0.68)), s1 = go(w, 0.18, 0.24), s2 = go(w, 0.24, 0.3), basis = go(w, 0.7, 0.75), out = go(w, 0.33, 0.37), X = 470, Y = 40;
    const tray = (y, c, v, nm, s, bs) => { const x = lerp(60, 262, s), q = plane(150, 100, [-0.6, 4.65], [-0.8, 2.7]); return grp(Math.max(0.25, go(w, 0.02, 0.08)), `<g transform="translate(${n2(x)} ${y})"><rect width="196" height="100" rx="12" fill="#1a2032" stroke="${c}" stroke-width="2"/>${grp(1 - basis, arrow(q, 0, 0, ...v, c, 5) + dot(q, 0, 0, WH, 5) + mth(168, 60, nm, c, 28))}${grp(basis, mth(98, 62, bs, c, 32))}</g>`); };
    let s = `<rect x="${X}" y="${Y}" width="250" height="240" rx="18" fill="#18172e" stroke="#6d63c9" stroke-width="3"/>` + mth(X + 125, Y + 142, '/T/', C.ink, 64);
    [66, 194].forEach(y => { s += `<rect x="${X - 8}" y="${y}" width="16" height="72" rx="6" fill="${C.bg}" stroke="#6d63c9" stroke-width="3"/>`; });
    s += tray(52, VEC, scl(VV, dbl), dbl > 1.5 ? '2/V/' : '/V/', s1, '∂_{/μ/}') + tray(180, '#6fd3e8', WW, '/W/', s2, '∂_{/ν/}');
    s += grp(out, arrow(PX, X + 262, 160, X + 330, 160, C.ink2, 5) + grp(1 - basis, mth(X + 350, 176, fx(9 * dbl, 0), C.ink, 52, 'start')) + grp(basis, mth(X + 350, 174, '/T/_{/μν/}', C.ink, 46, 'start')));
    o += grp(f0, s);
  }
  if (step > 0) {
    const s = keys(u, [[0.04, 0], [0.1, 1], [0.18, -0.5], [0.26, 0.8]]), z = 1 - go(u, 0.28, 0.4), J = [[1, 0.6 * s], [-0.4 * s, 1 + 0.5 * s]], A = TT.map(r => r.map(x => x * z)), B = matmul(matmul([[J[0][0], J[1][0]], [J[0][1], J[1][1]]], A), J), one = (X, M, c, t) => cells(X, 78, M.map(r => r.map(x => fx(x, 1))), { w: 120, h: 76, gap: 8, size: 32, fill: () => '#1d2336', ink: () => z < 0.02 ? C.g : c }) + parens(X, 78, 248, 160, c) + text(X + 124, 44, t, c, 23);
    o += grp(go(u, 0.03, 0.1), one(170, A, '#b9b2ff', 'components in one chart') + one(750, B, C.o, 'components in another chart') + arrow(PX, 470, 158, 700, 158, C.ink2, 5) + text(584, 134, 'one factor for each index', C.ink2, 20));
  }
  put(root, '.fig', svg(1168, 300, o)); late(root, step, u);
}

// ---- the metric: a scalar product, a step in longitude, the speed of the aircraft ----
function metricFig(root, step, u) {
  if (step > 1) {
    const p = field(560, 500, 7.4, 60, 446); let o = polar(p) + dot(p, 0, 0, C.ink2, 8) + text(p.X(0) + 14, p.Y(0) + 28, 'radar', C.ink2, 20, 'start') + line(p, 0, 0, 30, 40, C.ink2, 2.2) + mth(p.X(14) - 14, p.Y(21), '50 km', C.ink2, 22, 'end');
    o += flight(p, 30, go(u, 0.05, 0.1)) + grp(go(u, 0.44, 0.48), mth(p.X(34.5) - 14, p.Y(46) - 10, '150', '#8fc0ff', 25, 'end')) + grp(go(u, 0.55, 0.59), mth(p.X(47) + 16, p.Y(46.5) - 6, '200', C.o, 25, 'start')) + grp(go(u, 0.66, 0.7), mth(p.X(43), p.Y(40) + 36, '250', '#b9b2ff', 27));
    return swap(u, () => metricFig(root, 1, 1), o);
  }
  const g = globe(280, 250, 225, 0, 22 * RAD); let o = g.ball({ line: '#2c3550' });
  if (step < 1 || u < 0.08) {
    const w = step < 1 ? u : 1, one = go(w, 0.75, 0.83);   // one: both arrows become the same small step dx
    const P = g.at(1.05, -1.45), eT = [Math.cos(1.05) * Math.cos(-1.45), Math.cos(1.05) * Math.sin(-1.45), -Math.sin(1.05)], eP = [-Math.sin(-1.45), Math.cos(-1.45), 0], at = (r, a) => add(scl(eP, r * Math.cos(a)), scl(eT, -r * Math.sin(a))), a = keys(w, [[0.42, 30], [0.61, 90], [0.74, 90], [0.83, 0]]) * RAD;
    const V = at(0.62, 0.35), lw = lerp(0.5, 0.62, one), Wv = at(lw, 0.35 + a), on = go(w, 0.35, 0.41); o += grp(step < 1 ? on : left(u), area(PX, [[-0.7, -0.7], [-0.7, 0.7], [0.7, 0.7], [0.7, -0.7]].map(([x, y]) => g.q(add(P, add(scl(eT, x), scl(eP, y))))), VEC, `fill-opacity="0.13" stroke="${VEC}" stroke-width="1.5"`) + g.vec(P, Wv, '#6fd3e8', 6) + g.vec(P, V, VEC, 6) + dot(PX, ...g.q(P), WH, 9) + grp(1 - one, mth(g.q(add(P, scl(V, 1.16)))[0], g.q(add(P, scl(V, 1.16)))[1] + 10, '/V/', '#b9b2ff', 28) + mth(g.q(add(P, scl(Wv, 1.22)))[0], g.q(add(P, scl(Wv, 1.22)))[1] + 10, '/W/', '#6fd3e8', 28)) + grp(one, mth(g.q(add(P, scl(V, 0.6)))[0] + 14, g.q(add(P, scl(V, 0.6)))[1] + 34, '/dx/', '#b9b2ff', 28)));
    say(root, '.r-d', fx(2 * (2 * lw / 0.62) * Math.cos(a))); say(root, '.r-g', (a / RAD).toFixed(0) + '°');
  }
  if (step > 0) {
    const th = keys(u, [[0.36, 90], [0.45, 30], [0.52, 30], [0.59, 12], [0.7, 12], [0.84, 40]]) * RAD, a0 = -1.85, a1 = a0 + 40 * RAD, me = a => Array.from({ length: 31 }, (_, i) => g.at(i * Math.PI / 60, a)), arc = Array.from({ length: 21 }, (_, i) => g.at(th, lerp(a0, a1, i / 20))), eq = Array.from({ length: 21 }, (_, i) => g.at(Math.PI / 2, lerp(a0, a1, i / 20)));
    o += grp(go(u, 0.06, 0.12), g.path(me(a0), CH2, 2.4) + g.path(me(a1), CH2, 2.4) + g.path(eq, C.ink3, 3) + g.path(arc, CH2, 8) + mth(g.q(g.at(th, a1))[0] + 16, g.q(g.at(th, a1))[1] + 6, '/dϕ/', C.o, 26, 'start'));
    const ts = 90 - th / RAD, tp = Array.from({ length: 21 }, (_, i) => g.at(lerp(0.02, th, i / 20), a0)); o += grp(go(u, 0.85, 0.9), g.path(tp, CH1, 5) + mth(g.q(g.at(th / 2, a0))[0] - 14, g.q(g.at(th / 2, a0))[1] + 2, '/θ/', '#8fc0ff', 26, 'end'));
    say(root, '.r-t', ts.toFixed(0) + (ts > 0.5 ? '° N' : '°')); say(root, '.r-l', fx(Math.sin(th)));
  }
  return o;
}
function drawMetric(root, step, u) { put(root, '.fig', svg(560, 500, metricFig(root, step, u))); late(root, step, u); }

// ---- signs ----
const cone = (p, op = 1) => grp(op, line(p, -9, -9, 9, 9, C.y, 3.5) + line(p, 9, -9, -9, 9, C.y, 3.5));
function drawSign(root, step, u) {
  const p = field(500, 500, 88, 250, 330); let o = grid(p, 1) + cone(p) + mth(486, p.Y(0) + 30, '/x/', C.o, 25, 'end') + mth(p.X(0) - 14, 32, '/ct/', '#8fc0ff', 25, 'end') + text(14, p.Y(2.0), 'light', C.y, 20, 'start');
  let V;
  if (step < 2) { const a = step < 1 ? keys(u, [[0.47, 80], [0.7, 62], [0.75, 45], [0.85, 45], [0.93, 14]]) : keys(u, [[0.48, 14], [0.62, 72]]); V = [2.3 * Math.cos(a * RAD), 2.3 * Math.sin(a * RAD)]; }
  else { const s = go(u, 0, 0.1), f = keys(u, [[0.56, Math.atanh(1 / Math.tan(72 * RAD))], [0.68, 0.9], [0.82, -0.7], [0.96, 0.32]]), v0 = [2.3 * Math.cos(72 * RAD), 2.3 * Math.sin(72 * RAD)], v1 = [Math.sinh(f), Math.cosh(f)]; V = add(v0, add(v1, v0, -1), s); if (u > 0.5) { const h = []; for (let k = -30; k <= 30; k++) h.push([Math.sinh(k / 14), Math.cosh(k / 14)]); o += grp(go(u, 0.52, 0.58), path(p, h, C.g, 3.5) + mth(p.X(0.3), p.Y(2.62), '/u/ · /u/ = −/c/^{2}', C.g, 24, 'start')); } }
  const q = V[0] * V[0] - V[1] * V[1], c = Math.abs(q) < 0.02 ? C.y : q < 0 ? '#8fc0ff' : C.o; const nu = step > 1 ? go(u, 0.02, 0.1) : 0; o += grp(step < 1 ? go(u, 0.45, 0.5) : 1, arrow(p, 0, 0, ...V, VEC, 6.5) + grp(1 - nu, tip(p, V, '/V/', '#b9b2ff', 24, 28)) + grp(nu, mth(p.X(V[0] / 2) - 22, p.Y(V[1] / 2) + 4, '/u/', '#b9b2ff', 28))) + dot(p, 0, 0, WH, 8);
  put(root, '.fig', svg(500, 500, o)); say(root, '.r-q', fx(q)); say(root, '.r-k', Math.abs(q) < 0.02 ? 'null' : q < 0 ? 'timelike' : 'spacelike'); root.querySelectorAll('.r-q, .r-k').forEach(n => { n.style.color = c; });
  say(root, '.r-h', fx(q)); say(root, '.r-o', fx(-q)); late(root, step, u);
}

// ---- observers ----
const PM = [0.9, 1.9];   // the four-momentum [p, E/c] of a particle, in some unit
function observerFig(root, step, u) {
  let o = '';
  if (step < 1) {
    const p = field(560, 500, 112, 210, 400), f = keys(u, [[0.86, 0], [0.97, -0.4]]), e0 = [Math.sinh(f), Math.cosh(f)], e1 = [Math.cosh(f), Math.sinh(f)], E = PM[1] * e0[1] - PM[0] * e0[0], k = go(u, 0.13, 0.2), pp = go(u, 0.5, 0.55), pr = go(u, 0.74, 0.8);
    o = grid(p, 1, C.grid, false) + cone(p, 0.6) + grp(pr, line(p, ...PM, ...scl(e0, E), '#8fc0ff', 3, DASH) + line(p, 0, 0, ...scl(e0, E), C.b, 9, 'opacity="0.55"') + mth(p.X(e0[0] * E) - 16, p.Y(e0[1] * E) - 2, '/E///c/'.replace('///', '/ ∕ /'), '#8fc0ff', 27, 'end'));
    o += grp(pp, arrow(p, 0, 0, ...PM, VEC, 6) + tip(p, PM, '/p/', '#b9b2ff', 22, 28)) + grp(k, arrow(p, 0, 0, ...e0, WH, 6) + arrow(p, 0, 0, ...e1, WH, 6) + mth(p.X(e0[0]) - 14, p.Y(e0[1]) + 22, '/e/_{(0)}', WH, 25, 'end') + mth(p.X(e1[0]) + 4, p.Y(e1[1]) + 34, '/e/_{(1)}', WH, 25)) + dot(p, 0, 0, WH, 9);
    say(root, '.r-e', pr < 0.5 ? '–' : fx(E));
  } else {   // r = 1.5 r_s: f = 1/3; the bars show dt and dr, and what clock and ruler make of them
    const S = Math.sqrt(1 / 3), L = 330, x = 180, bar = (y, w, c, op) => grp(op, `<rect x="${x}" y="${y}" width="${n2(Math.max(w, 1))}" height="26" rx="5" fill="${c}"/>`), nm = (y, s, op, c = C.ink) => grp(op, mth(x - 14, y + 21, s, c, 25, 'end'));
    const cy = 92, X = 150, R0 = 118, hx = 60, k1 = go(u, 0.28, 0.33), k2 = go(u, 0.36, 0.43), k3 = go(u, 0.5, 0.56), k4 = go(u, 0.58, 0.66), fl = seg(u, 0.02, 0.98), eqn = go(u, 0.83, 0.88);
    const px = r => hx + r * R0; o += `<circle cx="${hx}" cy="${cy}" r="${R0}" fill="#05070c" stroke="${C.r}" stroke-width="3"/>` + text(hx + 14, cy + 8, 'black hole', C.ink3, 19);
    o += line(PX, px(1), cy, 560, cy, C.b, 2.2) + mth(px(1) + 8, cy + 34, '/r/_{/s/}', C.r, 24, 'start') + line(PX, px(1.5), cy - 10, px(1.5), cy + 10, C.ink, 3) + mth(px(1.5) + 10, cy + 34, '1.5 /r/_{/s/}', C.ink, 24, 'start') + dot(PX, px(1.5), cy, WH, 10) + text(px(1.5), cy - 28, 'observer', WH, 20) + mth(546, cy + 32, '/r/', C.b, 25, 'end');
    const rr = rOf(rstar(4) - fl * 5.2); o += dot(PX, px(rr), cy, C.y, 8);
    o += nm(230, '/c dt/', k1, '#8fc0ff') + bar(230, L * k1, C.b, k1) + nm(272, 'her clock', k2) + bar(272, L * lerp(1, S, k2), WH, k2) + grp(k2, mth(x + L * S + 14, 294, '0.577 × /c dt/', C.ink, 24, 'start'));
    o += nm(366, '/dr/', k3, C.o) + bar(366, L / 3 * k3, C.o, k3) + nm(408, 'her ruler', k4) + bar(408, L / 3 * lerp(1, 1 / S, k4), WH, k4) + grp(k4, mth(x + L * S + 14, 430, '1.732 × /dr/', C.ink, 24, 'start'));
    o += grp(eqn, line(PX, x + L * S, 256, x + L * S, 450, C.g, 2.5, DASH) + text(x + L * S / 2, 342, 'equal: speed c', C.g, 22, 'middle', 'font-weight="700"'));
    o = swap(u, () => observerFig(root, 0, 1), o);
  }
  return o;
}
function drawObserver(root, step, u) { put(root, '.fig', svg(560, 500, observerFig(root, step, u))); late(root, step, u); }

// ---- how far coordinates can go ----
const T0 = 60 * RAD;   // the point p on a sphere: g_phiphi along the meridian, in three systems of coordinates
const g0 = y => Math.sin(T0 + y) ** 2, g1 = y => g0(y) / g0(0), g2 = y => Math.abs(y) < 1e-6 ? 1 : (Math.sin(y) / y) ** 2;
function drawLocal(root, step, u) {
  const p = plane(560, 380, [-0.95, 0.95], [0.25, 1.75]), a = step < 1 ? go(u, 0.38, 0.5) : 1, b = step < 1 ? go(u, 0.58, 0.69) : 1, f = y => lerp(lerp(g0(y), g1(y), a), g2(y), b), sl = (f(1e-3) - f(-1e-3)) / 2e-3, on = step < 1 ? go(u, 0.15, 0.22) : 1;
  let o = ''; for (let k = -8; k <= 8; k += 2) o += line(p, k / 10, 0, k / 10, 2, C.grid, 1); for (let k = 2; k <= 17; k += 2) o += line(p, -1, k / 10, 1, k / 10, C.grid, 1);
  o += line(p, -1, 1, 1, 1, C.g, 2.2, DASH) + mth(16, p.Y(1) - 12, 'flat: 1', C.g, 23, 'start') + line(p, 0, 0, 0, 2, '#4a5268', 1.6) + text(p.X(0) + 10, 366, 'the point p', C.ink2, 20, 'start');
  o += grp(on, curve(p, f, -0.94, 0.94, C.b, 5) + line(p, -0.4, f(0) - 0.4 * sl, 0.4, f(0) + 0.4 * sl, C.ink2, 3) + dot(p, 0, f(0), WH, 9)) + text(544, 366, 'distance from p', C.ink3, 19, 'end');
  let s = '';
  if (step > 0) {
    const rows = [['value', 16, 10, 0.02, 0.02], ['first derivatives', 40, 40, 0.06, 0.06], ['second derivatives', 80, 100, 0.38, 0.19]], k = 3.9, X = 14;
    rows.forEach(([n, free, need, t1, t2], i) => { const y = 26 + i * 116, w1 = go(u, t1, t1 + 0.1), w2 = go(u, t2, t2 + 0.1), n1 = Math.max(w1, w2); s += grp(n1, text(X, y, n, C.ink2, 20, 'start')) + grp(w2, `<rect x="${X}" y="${y + 12}" width="${n2(need * k * w2)}" height="26" rx="4" fill="${C.b}"/>` + mth(X + need * k * w2 + 12, y + 33, `${need} numbers`, '#8fc0ff', 23, 'start')) + grp(w1, `<rect x="${X}" y="${y + 44}" width="${n2(free * k * w1)}" height="26" rx="4" fill="${C.g}"/>` + (i < 2 ? mth(X + free * k * w1 + 12, y + 65, `${free} free`, C.g, 23, 'start') : mth(X + free * k * w1 - 12, y + 65, `${free} free`, '#0f121a', 23, 'end', 'style="stroke:none"'))); });
    const r = go(u, 0.52, 0.58); s += grp(r, `<rect x="${X + 80 * k}" y="${26 + 232 + 44}" width="${20 * k}" height="26" rx="4" fill="none" stroke="${C.r}" stroke-width="3"/>` + mth(X + 100 * k + 12, 26 + 232 + 65, '20 left', C.r, 24, 'start'));
  }
  figs(root, svg(560, 380, o), s ? svg(568, 360, s) : ''); late(root, step, u);
}

function drawBoat(root, step, u) {
  const p = field(540, 480, 0.86, 66, 410), a = 40 * RAD, x = 400 * Math.cos(a), y = 400 * Math.sin(a), S = 34, c = Math.cos(a), s = Math.sin(a), k0 = step < 1 ? go(u, 0.36, 0.42) : 1, k = step < 1 ? 0 : go(u, 0.34, 0.4), v = step < 1 ? 0 : go(u, 0.8, 0.86), q = [x + 3 * S * c, y + 3 * S * s], e = [q[0] - 4 * S * s, q[1] + 4 * S * c];
  let o = polar(p, 1, 15, 700, 100) + dot(p, 0, 0, C.ink2, 8) + text(p.X(0) - 4, p.Y(0) + 32, 'radar', C.ink2, 20) + line(p, 0, 0, x, y, C.ink2, 2.2) + mth(p.X(x / 2) + 16, p.Y(y / 2) + 26, '400 m', C.ink2, 22, 'start');
  o += grp(k0, arrow(p, x, y, ...q, CH1, 5) + mth(p.X((x + q[0]) / 2) + 12, p.Y((y + q[1]) / 2) + 28, '3', '#8fc0ff', 25, 'start')) + grp(k, arrow(p, ...q, ...e, CH2, 5) + mth(p.X((q[0] + e[0]) / 2) + 18, p.Y((q[1] + e[1]) / 2) - 8, '400 × 0.01 = 4', C.o, 23, 'start')) + grp(v, arrow(p, x, y, ...e, VEC, 6) + mth(p.X((x + e[0]) / 2) - 14, p.Y((y + e[1]) / 2) + 4, '5', '#b9b2ff', 28, 'end')) + dot(p, x, y, WH, 10) + text(p.X(x) - 20, p.Y(y) - 4, 'boat', WH, 20, 'end');
  put(root, '.fig', svg(540, 480, o)); late(root, step, u);
}

function drawSum(root, step, u) {
  // the grid bends, the arrow and the level lines stay, and so does the number of lines crossed
  const p = plane(420, 500, [-2.7, 2.7], [-3.2, 3.23]), s = Math.sin((step + u) * TAU * 0.62); let o = curved(p, 1.1 * s, '#3a4370', 5, 1.6);
  const w = [0.9, 0.75], n = Math.hypot(...w), e = [w[0] / n, w[1] / n], A = [-1.5, -1.3], V = [2.8, 2.0]; for (let k = -4; k <= 4; k++) { const c = [e[0] * (k + 0.3) / n, e[1] * (k + 0.3) / n]; o += line(p, c[0] + 7 * e[1], c[1] - 7 * e[0], c[0] - 7 * e[1], c[1] + 7 * e[0], FORM, 2.4, 'opacity="0.75"'); }
  for (let k = -4; k <= 4; k++) { const t = ((k + 0.3) - dotp(w, A)) / dotp(w, V); if (t > 0 && t < 1) { const c = add(A, V, t); o += `<circle cx="${n2(p.X(c[0]))}" cy="${n2(p.Y(c[1]))}" r="9" fill="none" stroke="${WH}" stroke-width="3"/>`; } }
  put(root, '.fig', svg(420, 500, o + arrow(p, ...A, A[0] + V[0], A[1] + V[1], VEC, 6.5) + dot(p, ...A, WH, 8))); late(root, step, u);
}

const c1 = s => col('#8fc0ff', s), c2 = s => col(C.o, s), cv = s => col('#b9b2ff', s), cg = s => col(C.g, s), pd = (a, b) => R`\frac{\partial ${a}}{\partial ${b}}`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(1, 'Manifolds, vectors and tensors', 'What is real, and what is only a label?', 'General Relativity', 'Physics Atlas').replace('<h1>', '<h1 style="font-size:70px">'),
    steps: [{ anim: true, say: 'Welcome to general relativity. In this course, gravity is the curvature of spacetime. It explains black holes, gravitational waves and the expanding universe. First we need a language that does not depend on our coordinates. What is real, and what is only a label?' }],
  },
  {
    id: 'crawl', chapter: 'How fast is the light?', draw: drawCrawl,
    html: head(1, 'How fast is the light?') + `<div class="cols" style="justify-content:center;align-items:flex-start"><div class="col" style="width:400px"><div class="fig"></div><div class="readout" style="margin-top:14px">${box(m('r'), 'r-r', '#8fc0ff', false, 27)}${box(m(R`|dr/dt|`), 'r-v', C.y, false, 27)}</div></div>
        <div class="col grow" style="flex:none;width:560px"><div data-u="1" class="stack" style="gap:34px;padding-top:30px"><div data-at="0:0.18">${card('Schwarzschild coordinates', `<p>${m('r')} and ${m('t')} name the events around the hole.<br>Time runs upwards.</p>`)}</div><div data-at="0:0.7">${M(R`\frac{dr}{dt} = -\Bigl(1 - \frac{r_s}{r}\Bigr)c`, 30)}</div><div data-at="0:0.78">${M(R`r = 1.5\,r_s: \qquad \Bigl(1 - \frac{1}{1.5}\Bigr)c = ${col(C.y, R`\tfrac13\,c`)}`)}</div></div>
        <div data-s="1" data-gone><div class="fig"></div><div class="readout" style="margin-top:14px"><div data-at="1:0.14"><span>new label</span><div style="font-size:21px;line-height:34px;white-space:nowrap">${m(R`dr_* = dr/(1 - r_s/r)`)}</div></div><div data-at="1:0.24"><span>${m(R`|dr_*/dt|`)}</span><b style="font-size:27px;color:${C.y}">1.00 c</b></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'A flash of light falls straight towards a black hole. We use the Schwarzschild coordinates r and t, and time runs upwards. Far away, light runs at almost forty-five degrees. At one and a half Schwarzschild radii, d r by d t is only c over three. Close to the horizon, the flash almost stops.' },
      { anim: true, say: 'Now give the same places new labels, called r star. The same flash moves at c everywhere. So how fast is the light? Neither number is a measurement. Both tell us only how fast the labels change. We shall find the answer later in this class.' },
    ],
  },
  {
    id: 'charts', chapter: 'Charts and manifolds', draw: drawCharts,
    html: head(1, 'Charts and manifolds') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" class="stack tight"><div data-at="0:0.05">${card('Coordinates', '<p>They name the points. They do not measure distances.</p>')}</div><div data-at="0:0.14" class="readout">${box('latitude', 'r-lat')}${box('longitude', 'r-lon')}</div><div data-at="0:0.7">${card('One chart is not enough', '<p>At the pole, longitude has no value.</p>', 'warn')}</div></div>
        <div data-s="1" data-gone class="stack tight" style="gap:16px"><div class="two" style="gap:28px"><div><div class="fig"></div><p class="small center" data-at="1:0.24" style="color:#8fc0ff;margin-top:6px">all but the north pole</p></div><div><div class="fig"></div><p class="small center" data-at="1:0.41" style="color:${C.o};margin-top:6px">all but the south pole</p></div></div>
          <div data-at="1:0.68">${M(R`u' = \frac{u}{u^2 + v^2}, \qquad v' = \frac{v}{u^2 + v^2}`, 25)}</div>
          <div data-at="1:0.86">${card('Manifold', '<p>A set of points, covered by charts that are smoothly related where they overlap.</p>', 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Coordinates name the events, as latitude and longitude name the places on the Earth. They need not measure anything. And they can fail. Walk to the north pole: there, longitude has no value. On the other side, it has jumped by one hundred and eighty degrees.' },
      { anim: true, say: 'So we use two maps, called charts. The first covers all points except the north pole. The second misses only the south pole. Together they cover the sphere. Where they overlap, each set of coordinates is a smooth function of the other. A set of points with such charts is a manifold.' },
    ],
  },
  {
    id: 'vector', chapter: 'What is a vector?', draw: drawVector,
    html: head(2, 'What is a vector?') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" class="stack tight"><div data-at="0:0.54">${card('Not an arrow between two points', '<p>It would leave the space.</p>', 'bad')}</div><div data-at="0:0.86">${card('A velocity at one point', '<p>The tangent of a curve.</p>', 'ok')}</div></div>
        <div data-s="1" data-gone class="stack tight" style="gap:16px"><div data-at="1:0.05">${card(`Tangent vector`, M(R`${cv('V')}f = \frac{df}{d\lambda}`) + `<p class="center soft small">${m(R`\lambda`)}: the parameter that runs along the curve</p>`, 'thm')}</div>
          <div data-at="1:0.34" class="readout">${box(m(R`V^\theta = d\theta/d\lambda`), 'r-t', '#8fc0ff')}${box(m(R`V^\phi = d\phi/d\lambda`), 'r-p', C.o)}</div>
          <div data-at="1:0.62">${M(R`${cv('V')} = V^\mu\,\partial_\mu = ${c1(R`V^\theta\partial_\theta`)} + ${c2(R`V^\phi\partial_\phi`)}`, 28)}</div><p class="center soft" data-at="1:0.84">An index once up and once down: a sum.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Next, vectors. In flat space, a vector can be an arrow from one point to another. On a sphere, such an arrow runs through the inside. And curved spacetime has no outside to draw it in. What remains is the velocity of a curve, at one point.' },
      { anim: true, say: 'So a vector V tells us how fast any function f changes, when we move along the curve. Its components are the rates of change of the coordinates. The basis vectors point along the coordinate lines, and we write them as partial derivatives. An index once up and once down means a sum.' },
    ],
  },
  {
    id: 'radar', chapter: 'One vector, two charts', draw: drawRadar,
    html: head(2, 'One vector, two charts') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:16px;align-self:flex-start;margin-top:41px">
        <div data-at="0:0.53" class="readout">${box(m('V^x'), 'r-x')}${box(m('V^y'), 'r-y')}</div>
        <div data-s="1"><div class="readout"><div data-at="1:0.46"><span>${m('V^r')}</span><b class="r-r" style="color:#8fc0ff;font-size:30px"></b></div><div data-at="1:0.68"><span>${m(R`V^\phi`)}</span><b class="r-p" style="color:${C.o};font-size:25px"></b></div></div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.5">${M(R`${c1('V^r')} = \cos\phi \times 250 = 0.6 \times 250 = 150`, 24)}</div><div data-at="1:0.72">${M(R`${c2(R`V^\phi`)} = -\frac{\sin\phi}{r} \times 250 = -\frac{0.8 \times 250}{50\,000}`, 24)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.28">${card('Change of chart', M(R`V'^\mu = ${pd(R`x'^\mu`, R`x^\nu`)}\,V^\nu`) + `<p class="center soft small">${m('x')}: old coordinates, ${m("x'")}: new coordinates</p>`, 'thm')}</div></div>
        <div data-s="2" data-gone><p class="center" data-at="2:0.76">The components belong to the chart.<br>The vector does not.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'A radar tracks an aircraft that flies due east, at two hundred and fifty metres per second. In x and y, its components are two hundred and fifty, and zero. They stay the same.' },
      { anim: true, say: 'Now take polar coordinates. The aircraft is thirty kilometres east and forty kilometres north, so r is fifty. The distance r grows by one hundred and fifty metres per second. The angle phi falls, by four thousandths of a radian per second. Even the units are different.' },
      { anim: true, say: 'As the aircraft flies on, both polar components change. But its velocity is constant. What turns is the basis: at each place, the r direction is a new one. So the components belong to the chart, and the vector does not.' },
    ],
  },
  {
    id: 'form', chapter: 'One-forms', draw: drawForm,
    html: head(3, 'One-forms') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:16px;align-self:flex-start;margin-top:41px">
        <div data-at="0:0.76" class="readout"><div class="wide"><span>lines crossed: rise of the temperature, in kelvin per second</span><b class="r-n" style="font-size:34px;color:${C.g}"></b></div></div>
        <div data-u="1"><p class="center soft" data-at="0:0.4">The temperature near ${m('p')}, in degrees Celsius.<br>From line to line: one kelvin.</p></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.52"><p class="center">The gradient of a function ${m('f')}:</p>${M(R`${cg('df')}(${cv('V')}) = \partial_\mu f\,V^\mu`)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.76">${card('One-form', `<p>A linear map from vectors to numbers.</p>` + M(R`${cg(R`\omega`)}(${cv('V')}) = \omega_\mu V^\mu`), 'thm')}</div></div>
        <div data-s="2" data-gone><div class="readout">${box(m('V^x'), 'r-a', '#b9b2ff')}${box('gradient, per unit of ' + m('x'), 'r-b', C.g)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.6">${M(R`2 \times 1.5 = 4 \times 0.75 = 3`, 25)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.76">${M(R`V'^\mu = ${pd(R`x'^\mu`, R`x^\nu`)}V^\nu, \qquad \omega'_\mu = ${pd(R`x^\nu`, R`x'^\mu`)}\,\omega_\nu`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'There is a second kind of object. Take the temperature on a metal plate. Near a point p, we draw its level lines, one kelvin apart. An ant walks through p, and the arrow is its velocity. It crosses three lines, so the temperature under the ant rises by three kelvin per second.' },
      { anim: true, say: 'An arrow along the lines crosses none of them. Towards the colder side, the count is negative. An arrow twice as long crosses twice as many. So the gradient takes a vector and returns a number, and it does so linearly. Such an object is called a one-form. It needs no lengths and no angles.' },
      { anim: true, say: 'Now measure x in half metres. The same arrow has the component four, not two. But the temperature rises only half as much for each half metre. The product is still three. So the components of vectors and one-forms change in opposite ways, and the number stays the same.' },
    ],
  },
  {
    id: 'tensor', chapter: 'Tensors', draw: drawTensor,
    html: head(3, 'Tensors') + `<div class="stack tight" style="gap:22px"><div class="fig"></div><div class="two"><div><div data-at="0:0.04" style="height:100%">${card('Tensor', '<p>A map from vectors and one-forms to numbers, linear in each slot.</p>' + M(R`T(V, W) = T_{\mu\nu}\,V^\mu W^\nu`, 25), 'thm', 'style="height:100%"')}</div></div>
        <div data-u="1" data-gone><div data-at="0:0.7" style="height:100%">${card('Components', '<p>The values on the basis vectors.</p>' + M(R`T_{\mu\nu} = T(\partial_\mu, \partial_\nu)`, 25), '', 'style="height:100%"')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.04" style="height:100%">${card('Change of chart', M(R`T'_{\mu\nu} = ${pd(R`x^\alpha`, R`x'^\mu`)}\,${pd(R`x^\beta`, R`x'^\nu`)}\,T_{\alpha\beta}`, 25), '', 'style="height:100%"')}</div></div></div>
        <div data-s="1"><p class="center" data-at="1:0.54" style="color:${C.g}">A tensor equation that is true in one chart is true in every chart.</p></div></div>`,
    steps: [
      { anim: true, say: 'A tensor can have several slots. This one takes two vectors, V and W, and returns a number: nine. It is linear in each slot: if V doubles, the result doubles. To find the components, put the basis vectors into the slots. Other tensors have slots for one-forms too.' },
      { anim: true, say: 'In a new chart, each index brings one factor, and the numbers change. But if all components are zero in one chart, they are zero in every chart. So a tensor equation that is true in one chart is true in all. That is our method: prove it in the easiest chart, and use it in any.' },
    ],
  },
  {
    id: 'metric', chapter: 'The metric', draw: drawMetric,
    html: head(4, 'The metric') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:16px;align-self:flex-start;margin-top:41px">
        <div data-u="2"><div data-at="0:0.2">${card('Metric', M(R`${cv('V')}\cdot ${col('#6fd3e8', 'W')} = g_{\mu\nu}V^\mu W^\nu`) + `<p class="center soft small">symmetric, with ${m(R`\det(g_{\mu\nu}) \neq 0`)}</p>`, 'thm')}</div></div>
        <div data-u="1"><div data-at="0:0.4" class="readout">${box('angle between them', 'r-g')}${box(m(R`V\cdot W`), 'r-d')}</div></div>
        <div data-u="1"><div data-at="0:0.84">${M(R`ds^2 = g_{\mu\nu}\,dx^\mu dx^\nu`, 28)}</div></div>
        <div data-s="1" data-u="2" data-gone><div class="readout">${box('latitude', 'r-t', '#8fc0ff')}${box('length, equator = 1', 'r-l', C.o)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.62">${card(`Sphere of radius ${mt('a')}`, M(R`ds^2 = a^2\,${c1(R`d\theta^2`)} + a^2\sin^2\theta\,${c2(R`d\phi^2`)}`) + `<p class="center soft small" data-at="1:0.87">${m(R`\theta`)}: the angle from the north pole</p>`)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.12">${card('Plane, polar coordinates', M(R`ds^2 = ${c1('dr^2')} + r^2\,${c2(R`d\phi^2`)}`), 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.42">${M(R`${c1('150')}^2 + (50\,000 \times ${c2('0.004')})^2 = 150^2 + 200^2`, 24)}</div><div data-at="2:0.65">${M(R`= 250^2 \;\text{m}^2/\text{s}^2`, 24)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.8">${card('Common mistake', M(R`150^2 + 0.004^2`, 25) + '<p class="center">squares added without the metric</p>', 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'So far, nothing measures a length. For that we need one more tensor, the metric. It takes two vectors at the same point, and returns their scalar product. At a right angle, it is zero. Put the same small step into both slots, and you get its squared length, d s squared.' },
      { anim: true, say: 'On a sphere, take a fixed small step in longitude. At the equator it is long. At sixty degrees north it is only half as long, and near the pole it is tiny. So in front of d phi squared stands the sine of theta, squared. Here theta is the angle from the pole.' },
      { anim: true, say: 'Back to our aircraft. In polar coordinates, d phi squared has the factor r squared. So the squared speed is one hundred and fifty squared, plus two hundred squared. That is two hundred and fifty squared. A common mistake is to add the squares of the components without the metric.' },
    ],
  },
  {
    id: 'sign', chapter: 'Minus, plus, plus, plus', draw: drawSign,
    html: head(4, 'Minus, plus, plus, plus') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:18px;align-self:flex-start;margin-top:41px">
        <div data-at="0:0.26">${card('Here: (−, +, +, +)', M(R`ds^2 = ${col('#8fc0ff', '-')}c^2dt^2 + dx^2 + dy^2 + dz^2`, 25), 'thm')}</div>
        <div data-u="1"><div data-at="0:0.47" class="readout">${box(m(R`V\cdot V`), 'r-q')}${box('this vector is', 'r-k')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.1">${card('Special relativity classes: (+, −, −, −)', M(R`ds^2 = c^2dt^2 - dx^2 - dy^2 - dz^2`, 25), 'warn')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.68" class="readout"><div><span>${m(R`V\cdot V`)}, signs of this course</span><b class="r-h" style="font-size:30px;color:#8fc0ff"></b></div><div><span>${m(R`V\cdot V`)}, opposite signs</span><b class="r-o" style="font-size:30px;color:${C.y}"></b></div></div></div>
        <div data-s="2" data-gone><div class="facts" style="gap:10px">${[['', 'metric used', 'here', 'special relativity', 0.03], [m(R`u^\mu`), 'never', 'the same', 'the same', 0.36], [m(R`u\cdot u`), 'once', m(cg('-c^2')), m('c^2'), 0.57], [m(R`E`), 'once', m(cg(R`-p\cdot u`)), m(R`p\cdot u`), 0.74]].map(([a, k, b, c, t]) => `<div data-at="2:${t}" style="display:grid;grid-template-columns:90px 150px 1fr 190px;padding:12px 20px;align-items:center${a ? '' : ';font-size:20px;color:#b7bcca'}"><span>${a}</span><span>${k}</span><span>${b}</span><span>${c}</span></div>`).join('')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'The metric of spacetime has one minus sign, for time. Without gravity, in inertial coordinates, it looks like this. The square of a vector is negative inside the light cone: the vector is timelike. It is zero on the cone, for a null vector, and positive outside, for a spacelike vector.' },
      { anim: true, say: 'Be careful here. The classes on special relativity used the opposite signs: plus for time, and minus for space. Now we follow the usual choice for gravity. This vector is still timelike, but its square has the other sign. The physics is the same.' },
      { anim: true, say: 'To translate, count how often the metric was used. An odd number means a change of sign. The four-velocity u keeps its components. But its square is now minus c squared, and the energy that an observer measures is minus p dot u. If you forget this sign, you get negative energies.' },
    ],
  },
  {
    id: 'observer', chapter: 'What an observer measures', draw: drawObserver,
    html: head(4, 'What an observer measures') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1"><div data-at="0:0.14">${card('Orthonormal frame', `<p>One clock and three rulers: four unit vectors at right angles.</p>` + M(R`e_{(0)} = u/c`), '')}</div></div>
        <div data-u="1"><div data-at="0:0.74">${card('Measured energy', M(R`E = -p\cdot u = -g_{\mu\nu}\,p^\mu u^\nu`), 'thm')}</div></div>
        <div data-u="1"><div data-at="0:0.77" class="readout"><div class="wide"><span>${m('E/c')}, in the units of the grid</span><b class="r-e" style="font-size:30px;color:#8fc0ff"></b></div></div></div>
        <div data-s="1" data-gone><div data-at="1:0.12">${card('Hovering observer', M(R`1 - \frac{r_s}{r} = \frac13 \qquad\text{at } r = 1.5\,r_s`, 25))}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.37">${M(R`\text{clock: } \sqrt{\tfrac13}\;dt`, 26)}</div><div data-at="1:0.62">${M(R`\text{ruler: } \frac{dr}{\sqrt{1/3}}`, 26)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.73">${card('Measured speed of light', M(R`3\,\Bigl|\frac{dr}{dt}\Bigr| = 3 \times \frac c3 = ${col(C.y, 'c')}`), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What does an observer measure? She carries a clock and three rulers at right angles: four unit vectors. The numbers she measures are scalar products with these vectors. A particle passes, with four-momentum p. Her own four-velocity is u, and she finds the energy minus p dot u. An observer with another velocity finds another energy.' },
      { anim: true, say: 'And now our flash. An observer hovers at one and a half Schwarzschild radii. Her clock shows less than d t: d t times the root of one third. Her ruler shows more than d r: d r divided by that root. So she finds three times c over three. The light passes her at c, as it passes every observer.' },
    ],
  },
  {
    id: 'local', chapter: 'What coordinates cannot hide', draw: drawLocal,
    html: head(4, 'What coordinates cannot hide') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div><p class="center small soft" style="margin-top:10px">One component of the metric of a sphere, near a point ${m('p')}</p></div><div class="col grow" style="gap:18px">
        <div data-u="1"><div data-at="0:0.46">${M(R`g_{\mu\nu}(p) = \eta_{\mu\nu} = \begin{pmatrix} -1 &&& \\ & 1 && \\ && 1 & \\ &&& 1 \end{pmatrix}`, 26)}</div></div>
        <div data-u="1"><div data-at="0:0.64">${M(R`\partial_\lambda g_{\mu\nu}(p) = 0`, 28)}</div></div>
        <div data-u="1"><div data-at="0:0.74">${card(`Local inertial coordinates at ${mt('p')}`, '<p>The coordinates of a freely falling laboratory. They exist at every event.</p>', 'thm')}</div></div>
        <div data-s="1" data-gone><div class="fig"></div></div>
        <div data-s="1" data-gone><p class="center" data-at="1:0.6" style="color:${C.r}">20 numbers: the curvature</p></div></div></div>`,
    steps: [
      { anim: true, say: 'How simple can we make the metric? Here is one component, near a point p. With good coordinates we can always give it the flat value at p. We can also make its slope zero there. In spacetime, these are local inertial coordinates: the coordinates of a freely falling laboratory.' },
      { anim: true, say: 'But the curve still bends. In spacetime, the metric has one hundred second derivatives, and a change of coordinates has only eighty free numbers to remove them. In general, twenty combinations remain. That is the curvature: gravity that no choice of coordinates can hide. The lesson page has the proof.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawBoat,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Question', `<p>A boat is ${m(R`400\,\text{m}`)} from the radar, with ${m(R`V^r = 3\,\text{m/s}`)} and ${m(R`V^\phi = 0.01\,\text{rad/s}`)}. What is its speed?</p>`)}
        <div data-s="1"><div data-at="1:0.04">${M(R`|V|^2 = g_{\mu\nu}V^\mu V^\nu = (V^r)^2 + r^2\,(V^\phi)^2`, 25)}</div></div>
        <div data-s="1"><div data-at="1:0.58">${M(R`= ${c1('3')}^2 + ${c2('4')}^2 = 25`)}</div></div>
        <div data-s="1"><div data-at="1:0.82">${card('Answer', M(R`|V| = 5\;\text{m/s}`), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. A harbour radar sees a boat, four hundred metres away. The component along r is three metres per second. The component along phi is one hundredth of a radian per second. How fast is the boat? Pause the video to try it.' },
      { anim: true, say: 'Use the metric of the plane. The second component gets the factor r: four hundred times one hundredth is four metres per second. Three squared plus four squared is twenty-five. So the speed is five metres per second.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(5, 'Summary') + `<div class="cols"><div class="col" style="width:420px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card"><p style="color:${C.ink}">Coordinates name events. They measure nothing.</p>${M(R`${cv('V')} = V^\mu\partial_\mu, \qquad ${cg(R`\omega`)}(${cv('V')}) = \omega_\mu V^\mu`, 25)}</div>
        <div data-s="1" class="card">${M(R`ds^2 = g_{\mu\nu}\,dx^\mu dx^\nu, \qquad E = -p\cdot u`, 25)}<p>Signature ${m('(-,+,+,+)')}. Tensor equations hold in every chart.</p></div>
        <div data-s="2" class="card"><p style="color:${C.ink}">Next: covariant derivatives and geodesics</p><p>What does it mean to go straight ahead?</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. Coordinates are labels. A vector is the velocity of a curve, and a one-form counts the level lines that it crosses. The grid may bend as it likes: the arrow, the lines and the number stay the same.' },
      { anim: true, say: 'A tensor equation that is true in one chart is true in all of them. The metric gives lengths, times, angles and light cones. And what an observer measures is a scalar product.' },
      { anim: true, say: 'One problem is left. The basis vectors turn from place to place, so the ordinary derivative of a vector field is not a tensor. The next class repairs the derivative, and then asks what a straight line is. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/general-relativity/tensors'] = { scenes: SCENES, ...{"duration":517.867,"steps":[{"scene":0,"step":0,"start":0.0,"end":17.9},{"scene":1,"step":0,"start":17.9,"end":38.6},{"scene":1,"step":1,"start":38.6,"end":56.1667},{"scene":2,"step":0,"start":56.1667,"end":72.7667},{"scene":2,"step":1,"start":72.7667,"end":91.4667},{"scene":3,"step":0,"start":91.4667,"end":108.1667},{"scene":3,"step":1,"start":108.1667,"end":125.3},{"scene":4,"step":0,"start":125.3,"end":136.7333},{"scene":4,"step":1,"start":136.7333,"end":154.4667},{"scene":4,"step":2,"start":154.4667,"end":169.1667},{"scene":5,"step":0,"start":169.1667,"end":186.9333},{"scene":5,"step":1,"start":186.9333,"end":205.9667},{"scene":5,"step":2,"start":205.9667,"end":223.4333},{"scene":6,"step":0,"start":223.4333,"end":242.0333},{"scene":6,"step":1,"start":242.0333,"end":259.7667},{"scene":7,"step":0,"start":259.7667,"end":277.5333},{"scene":7,"step":1,"start":277.5333,"end":294.8333},{"scene":7,"step":2,"start":294.8333,"end":312.8},{"scene":8,"step":0,"start":312.8,"end":330.7667},{"scene":8,"step":1,"start":330.7667,"end":347.2333},{"scene":8,"step":2,"start":347.2333,"end":365.7},{"scene":9,"step":0,"start":365.7,"end":387.0333},{"scene":9,"step":1,"start":387.0333,"end":408.8333},{"scene":10,"step":0,"start":408.8333,"end":426.8667},{"scene":10,"step":1,"start":426.8667,"end":445.8667},{"scene":11,"step":0,"start":445.8667,"end":462.9},{"scene":11,"step":1,"start":462.9,"end":477.1},{"scene":12,"step":0,"start":477.1,"end":490.9},{"scene":12,"step":1,"start":490.9,"end":502.1},{"scene":12,"step":2,"start":502.1,"end":517.8667}],"cues":[[0.3,2.68,"Welcome to general relativity."],[2.68,6.29,"In this course, gravity is the curvature of spacetime."],[6.29,11.17,"It explains black holes, gravitational waves and the expanding universe."],[11.17,15.14,"First we need a language that does not depend on our coordinates."],[15.14,17.9,"What is real, and what is only a label?"],[18.2,21.44,"A flash of light falls straight towards a black hole."],[21.44,26.05,"We use the Schwarzschild coordinates r and t, and time runs upwards."],[26.05,29.9,"Far away, light runs at almost forty-five degrees."],[29.9,35.6,"At one and a half Schwarzschild radii, d r by d t is only c over three."],[35.6,38.6,"Close to the horizon, the flash almost stops."],[38.9,42.62,"Now give the same places new labels, called r star."],[42.62,45.39,"The same flash moves at c everywhere."],[45.39,47.68,"So how fast is the light?"],[47.68,49.9,"Neither number is a measurement."],[49.9,53.28,"Both tell us only how fast the labels change."],[53.28,56.17,"We shall find the answer later in this class."],[56.47,61.38,"Coordinates name the events, as latitude and longitude name the places on the Earth."],[61.38,63.57,"They need not measure anything."],[63.57,65.31,"And they can fail."],[65.31,69.12,"Walk to the north pole: there, longitude has no value."],[69.12,72.77,"On the other side, it has jumped by one hundred and eighty degrees."],[73.07,75.96,"So we use two maps, called charts."],[75.96,79.29,"The first covers all points except the north pole."],[79.29,81.97,"The second misses only the south pole."],[81.97,84.1,"Together they cover the sphere."],[84.1,88.4,"Where they overlap, each set of coordinates is a smooth function of the other."],[88.4,91.47,"A set of points with such charts is a manifold."],[91.77,93.72,"Next, vectors."],[93.72,97.85,"In flat space, a vector can be an arrow from one point to another."],[97.85,101.41,"On a sphere, such an arrow runs through the inside."],[101.41,104.81,"And curved spacetime has no outside to draw it in."],[104.81,108.17,"What remains is the velocity of a curve, at one point."],[108.47,113.75,"So a vector V tells us how fast any function f changes, when we move along the curve."],[113.75,117.12,"Its components are the rates of change of the coordinates."],[117.12,122.23,"The basis vectors point along the coordinate lines, and we write them as partial derivatives."],[122.23,125.3,"An index once up and once down means a sum."],[125.6,131.01,"A radar tracks an aircraft that flies due east, at two hundred and fifty metres per second."],[131.01,135.28,"In x and y, its components are two hundred and fifty, and zero."],[135.28,136.73,"They stay the same."],[137.03,139.34,"Now take polar coordinates."],[139.34,144.41,"The aircraft is thirty kilometres east and forty kilometres north, so r is fifty."],[144.41,148.33,"The distance r grows by one hundred and fifty metres per second."],[148.33,152.69,"The angle phi falls, by four thousandths of a radian per second."],[152.69,154.47,"Even the units are different."],[154.77,158.54,"As the aircraft flies on, both polar components change."],[158.54,160.92,"But its velocity is constant."],[160.92,165.52,"What turns is the basis: at each place, the r direction is a new one."],[165.52,169.17,"So the components belong to the chart, and the vector does not."],[169.47,171.83,"There is a second kind of object."],[171.83,174.35,"Take the temperature on a metal plate."],[174.35,178.56,"Near a point p, we draw its level lines, one kelvin apart."],[178.56,182.02,"An ant walks through p, and the arrow is its velocity."],[182.02,186.93,"It crosses three lines, so the temperature under the ant rises by three kelvin per second."],[187.23,190.08,"An arrow along the lines crosses none of them."],[190.08,193.28,"Towards the colder side, the count is negative."],[193.28,196.42,"An arrow twice as long crosses twice as many."],[196.42,200.94,"So the gradient takes a vector and returns a number, and it does so linearly."],[200.94,203.59,"Such an object is called a one-form."],[203.59,205.97,"It needs no lengths and no angles."],[206.27,208.7,"Now measure x in half metres."],[208.7,212.09,"The same arrow has the component four, not two."],[212.09,215.9,"But the temperature rises only half as much for each half metre."],[215.9,218.08,"The product is still three."],[218.08,223.43,"So the components of vectors and one-forms change in opposite ways, and the number stays the same."],[223.73,226.21,"A tensor can have several slots."],[226.21,231.2,"This one takes two vectors, V and W, and returns a number: nine."],[231.2,235.47,"It is linear in each slot: if V doubles, the result doubles."],[235.47,239.31,"To find the components, put the basis vectors into the slots."],[239.31,242.03,"Other tensors have slots for one-forms too."],[242.33,246.63,"In a new chart, each index brings one factor, and the numbers change."],[246.63,251.49,"But if all components are zero in one chart, they are zero in every chart."],[251.49,255.47,"So a tensor equation that is true in one chart is true in all."],[255.47,259.77,"That is our method: prove it in the easiest chart, and use it in any."],[260.07,262.72,"So far, nothing measures a length."],[262.72,265.85,"For that we need one more tensor, the metric."],[265.85,270.15,"It takes two vectors at the same point, and returns their scalar product."],[270.15,272.7,"At a right angle, it is zero."],[272.7,277.53,"Put the same small step into both slots, and you get its squared length, d s squared."],[277.83,281.41,"On a sphere, take a fixed small step in longitude."],[281.41,283.54,"At the equator it is long."],[283.54,288.18,"At sixty degrees north it is only half as long, and near the pole it is tiny."],[288.18,292.51,"So in front of d phi squared stands the sine of theta, squared."],[292.51,294.83,"Here theta is the angle from the pole."],[295.13,297.08,"Back to our aircraft."],[297.08,301.34,"In polar coordinates, d phi squared has the factor r squared."],[301.34,306.17,"So the squared speed is one hundred and fifty squared, plus two hundred squared."],[306.17,308.81,"That is two hundred and fifty squared."],[308.81,312.8,"A common mistake is to add the squares of the components without the metric."],[313.1,316.87,"The metric of spacetime has one minus sign, for time."],[316.87,320.92,"Without gravity, in inertial coordinates, it looks like this."],[320.92,325.69,"The square of a vector is negative inside the light cone: the vector is timelike."],[325.69,330.77,"It is zero on the cone, for a null vector, and positive outside, for a spacelike vector."],[331.07,332.78,"Be careful here."],[332.78,338.62,"The classes on special relativity used the opposite signs: plus for time, and minus for space."],[338.62,341.55,"Now we follow the usual choice for gravity."],[341.55,345.58,"This vector is still timelike, but its square has the other sign."],[345.58,347.23,"The physics is the same."],[347.53,351.01,"To translate, count how often the metric was used."],[351.01,353.64,"An odd number means a change of sign."],[353.64,356.67,"The four-velocity u keeps its components."],[356.67,362.63,"But its square is now minus c squared, and the energy that an observer measures is minus p dot u."],[362.63,365.7,"If you forget this sign, you get negative energies."],[366.0,367.99,"What does an observer measure?"],[367.99,372.63,"She carries a clock and three rulers at right angles: four unit vectors."],[372.63,376.13,"The numbers she measures are scalar products with these vectors."],[376.13,379.23,"A particle passes, with four-momentum p."],[379.23,383.98,"Her own four-velocity is u, and she finds the energy minus p dot u."],[383.98,387.03,"An observer with another velocity finds another energy."],[387.33,389.15,"And now our flash."],[389.15,392.86,"An observer hovers at one and a half Schwarzschild radii."],[392.86,397.64,"Her clock shows less than d t: d t times the root of one third."],[397.64,402.0,"Her ruler shows more than d r: d r divided by that root."],[402.0,405.14,"So she finds three times c over three."],[405.14,408.83,"The light passes her at c, as it passes every observer."],[409.13,411.58,"How simple can we make the metric?"],[411.58,414.65,"Here is one component, near a point p."],[414.65,418.75,"With good coordinates we can always give it the flat value at p."],[418.75,421.47,"We can also make its slope zero there."],[421.47,426.87,"In spacetime, these are local inertial coordinates: the coordinates of a freely falling laboratory."],[427.17,429.26,"But the curve still bends."],[429.26,436.29,"In spacetime, the metric has one hundred second derivatives, and a change of coordinates has only eighty free numbers to remove them."],[436.29,439.36,"In general, twenty combinations remain."],[439.36,443.64,"That is the curvature: gravity that no choice of coordinates can hide."],[443.64,445.87,"The lesson page has the proof."],[446.17,447.96,"Here is one for you."],[447.96,451.59,"A harbour radar sees a boat, four hundred metres away."],[451.59,454.93,"The component along r is three metres per second."],[454.93,458.94,"The component along phi is one hundredth of a radian per second."],[458.94,461.07,"How fast is the boat?"],[461.07,462.9,"Pause the video to try it."],[463.2,465.34,"Use the metric of the plane."],[465.34,470.97,"The second component gets the factor r: four hundred times one hundredth is four metres per second."],[470.97,474.24,"Three squared plus four squared is twenty-five."],[474.24,477.1,"So the speed is five metres per second."],[477.4,478.97,"Let us sum up."],[478.97,481.12,"Coordinates are labels."],[481.12,486.41,"A vector is the velocity of a curve, and a one-form counts the level lines that it crosses."],[486.41,490.9,"The grid may bend as it likes: the arrow, the lines and the number stay the same."],[491.2,495.07,"A tensor equation that is true in one chart is true in all of them."],[495.07,499.24,"The metric gives lengths, times, angles and light cones."],[499.24,502.1,"And what an observer measures is a scalar product."],[502.4,504.26,"One problem is left."],[504.26,510.27,"The basis vectors turn from place to place, so the ordinary derivative of a vector field is not a tensor."],[510.27,514.82,"The next class repairs the derivative, and then asks what a straight line is."],[514.82,516.6,"Thank you for watching."]]} };
})();
