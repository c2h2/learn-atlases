/* Made by /videos/classes/build.py from kit.js and scenes/physics/general-relativity/horizons.js: change those, not this file. */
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

/* Class video for physics/general-relativity/horizons: the scenes, their narration and their drawings.
 * Signature (-,+,+,+), lengths in units of r_s = 2GM/c^2. In every diagram time runs upwards and r to the right.
 * T is the time c t* = v - r of the ingoing Eddington-Finkelstein form -f dv^2 + 2 dv dr: ingoing radial light runs along
 * T + r = const, outgoing light along T - r - 2 ln|r - 1| = const. Kruskal: UV = (1 - r) e^r, V = e^{v/2}.
 * Yellow is light, violet the horizon, red the singularity, blue Alice, orange Bob (or a traveller), grey-blue the matter of a
 * star. Light rays, free fall and wave fronts are computed from the metric. Ranges of go() are the places of the phrases in
 * work/physics/general-relativity/horizons/phrases.txt.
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
const LT = C.y, HZ = '#a097f7', SG = C.r, ALI = '#6fb1ff', BOB = C.o, DUST = '#27304a', WH = '#ffffff';
const disc = (x, y, r, fill, extra = '') => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const flash = (x, y, s, c = LT) => s <= 0 || s >= 1 ? '' : disc(x, y, 7 + 30 * s, 'none', `stroke="${c}" stroke-width="3" opacity="${n2(1 - s)}"`);
/** Script I with a sign: null infinity. */
const scri = (x, y, sign, c = LT, size = 30) => `<text x="${n2(x)}" y="${n2(y)}" fill="${c}" font-size="${size}" text-anchor="middle" font-family="KaTeX_Script" paint-order="stroke" stroke="${C.bg}" stroke-width="6">I<tspan dy="${-size * 0.35}" font-size="${size * 0.7}" font-family="KaTeX_Main">${sign}</tspan></text>`;

/** A plot of w x h pixels with room for labels on the four sides (left, right, top, bottom). */
function chart(w, h, [l, r, t, b], xr, yr) {
  const kx = (w - l - r) / (xr[1] - xr[0]), ky = (h - t - b) / (yr[1] - yr[0]);
  return Object.assign(plane(w, h, [xr[0] - l / kx, xr[1] + r / kx], [yr[0] - b / ky, yr[1] + t / ky]), { xi: xr, yi: yr });
}
/** The frame of a diagram r against time: the centre on the left, the horizon at r = 1. */
function field(p, { yl = '/ct/^{*}', hz = 1, xs = [1, 2, 3, 4], from = p.yi[0] } = {}) {
  let o = line(p, p.xi[0], p.yi[0], p.xi[1], p.yi[0], '#4a5268', 1.8) + line(p, 0, p.yi[0], 0, p.yi[1], SG, 4);
  xs.filter(x => x <= p.xi[1]).forEach(x => { o += line(p, x, p.yi[0], x, p.yi[0] + 6 / (p.Y(0) - p.Y(1)), '#4a5268', 2) + mth(p.X(x), p.Y(p.yi[0]) + 28, x === 1 ? '/r/_{s}' : `${x}/r/_{s}`, x === 1 ? HZ : C.ink2, 21); });
  return o + grp(hz, line(p, 1, from, 1, p.yi[1], HZ, 4)) + mth(p.X(p.xi[1]) + 4, p.Y(p.yi[0]) - 12, '/r/', C.ink2, 24, 'end') + mth(p.X(0) - 12, p.Y(p.yi[1]) + 14, yl, C.ink2, 24, 'end');
}

// ---- light and free fall in the Schwarzschild metric, r_s = 1, c = 1 ----
const lg = r => Math.log(Math.abs(r - 1));
/** r on the outgoing ray r + 2 ln|r - 1| = c: outside (side 1) or inside (side -1) the horizon. */
function rOut(c, side) { let a = -40, b = side > 0 ? 4 : 0; for (let i = 0; i < 46; i++) { const s = (a + b) / 2, r = 1 + side * Math.exp(s); if ((r + 2 * s < c)) a = s; else b = s; } return 1 + side * Math.exp((a + b) / 2); }
/** The outgoing ray that starts at (r0, T0), up to the time T. */
function rayOut(r0, T0, T, n = 40) {
  if (Math.abs(r0 - 1) < 1e-9) return [[1, T0], [1, T]];
  const side = r0 > 1 ? 1 : -1, k = T0 - r0 - 2 * lg(r0); if (T <= T0) return [[r0, T0]];
  const end = side < 0 && T >= k ? 0 : rOut(T - k, side), a = lg(r0), b = end === 0 ? 0 : lg(end);
  return lin(a, b, n).map(s => { const r = 1 + side * Math.exp(s); return [r, k + r + 2 * s]; });
}
/** Free fall from rest at r0, starting at the value v0 of v: rows [eta, r, v, tau]. */
function fall(r0, v0, n = 600) {
  const e = Math.sqrt(1 - 1 / r0), q = [[0, r0, v0, 0]], rate = x => { const r = r0 / 2 * (1 + Math.cos(x)), dt = r * Math.sqrt(r0); return [dt / (e + Math.sqrt(Math.max(0, 1 / Math.max(r, 1e-12) - 1 / r0))), dt]; }, h = Math.PI / n;
  for (let i = 0; i < n; i++) { const a = rate(i * h), b = rate((i + 0.5) * h), c = rate((i + 1) * h - 1e-9), l = q[i]; q.push([(i + 1) * h, r0 / 2 * (1 + Math.cos((i + 1) * h)), l[2] + h / 6 * (a[0] + 4 * b[0] + c[0]), l[3] + h / 6 * (a[1] + 4 * b[1] + c[1])]); }
  return q;
}
/** The row of such a table where column j has the value x. */
function rowAt(q, j, x) { let a = 0, b = q.length - 1; if (x <= q[0][j]) return q[0]; if (x >= q[b][j]) return q[b]; while (b - a > 1) { const c = (a + b) >> 1; if (q[c][j] <= x) a = c; else b = c; } const s = (x - q[a][j]) / (q[b][j] - q[a][j]); return q[a].map((y, k) => lerp(y, q[b][k], s)); }

function drawTitle(root, step, u) {
  const p = { X: r => 200 + r * 210, Y: t => 720 - t * 110 }, sh = u * 2.2; let o = '';
  for (let k = -8; k < 14; k++) { const c = k - sh % 1; o += line(p, 0, c + 0, 6, c - 6 + 0, '#4a4527', 1.4) + line(p, 0, c + 6, 6, c, '#4a4527', 1.4); }
  for (let k = -14; k < 9; k++) { const c = k - sh % 1, T = r => c + r + 2 * lg(r); o += path(p, lin(-7, 1.65, 50).map(s => { const r = 1 + Math.exp(s); return [r, T(r)]; }).filter(q => q[1] > -1 && q[1] < 8), '#7a6a32', 1.8) + path(p, lin(-7, 0, 40).map(s => { const r = 1 - Math.exp(s); return [r, c + r + 2 * s]; }).filter(q => q[1] > -1 && q[1] < 8), '#7a6a32', 1.8); }
  put(root, '.fig', svg(1280, 720, o + line(p, 1, -1, 1, 8, HZ, 5) + line(p, 0, -1, 0, 8, SG, 5), null));
}

/** A light cone at (r, T), h high, in the time c t + lam ln|r - 1|: lam = 0 is Schwarzschild's t, lam = 1 the time c t*. */
function cone(p, r, T, lam, h, op = 1, wd = 3) {
  const f = 1 - 1 / r, a = h * f / (1 + lam / r), b = lam > 0.999 ? -h : -h * f / (1 - lam / r);
  return grp(op, area(p, [[r, T], [r + a, T + h], [r + b, T + h]], LT, 'opacity="0.22"') + line(p, r, T, r + a, T + h, LT, wd) + line(p, r, T, r + b, T + h, LT, wd) + dot(p, r, T, WH, 5, ''));
}
function drawCones(root, step, u) {
  const p = chart(560, 520, [56, 21, 40, 60], [0, 4.2], [0, 3.652]), lam = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.24, 0.62), ins = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.62, 0.7), dim = step < 2 ? 1 : lerp(1, 0.14, go(u, 0, 0.08)), rows = [0.3, 1.2, 2.1, 3.0]; let o = '';
  o += field(p, { yl: lam < 0.5 ? '/ct/' : '/ct/^{*}', hz: 1 });
  const on = i => step > 0 ? 1 : go(u, 0.16 + 0.035 * i, 0.22 + 0.035 * i);
  [3.4, 2.6, 1.95, 1.45, 1.1].forEach((r, i) => rows.forEach(T => { o += cone(p, r, T, lam, 0.45, on(i) * dim); }));
  [0.7, 0.3].forEach(r => rows.forEach(T => { o += cone(p, r, T, 1, r < 0.5 ? 0.28 : 0.42, ins * dim); }));
  // one ingoing ray from (2.2, 0.1): T = c - r - (1 - lam) ln(r - 1)
  const g = step < 1 ? seg(u, 0.6, 0.86) : 1, L = Math.log(1.2), c = 2.3 + (1 - lam) * L, T = x => c - 1 - Math.exp(x) - (1 - lam) * x, ray = lin(L, lerp(L, -8, g), 90).map(x => [1 + Math.exp(x), T(x)]).filter(q => q[1] < 3.65);
  const white = path(p, ray, WH, 5) + grp(ins, line(p, 1, 1.3, 0, 2.3, WH, 5)); o += grp(step < 1 ? (u < 0.6 ? 0 : 1) : step > 1 ? left(u) : 1, white);
  if (step === 2) { const r = keys(u, [[0.1, 3.2], [0.24, 3.2], [0.36, 1], [0.52, 1], [0.64, 0.62], [0.99, 0.62]]); o += cone(p, r, 1.1, 1, Math.min(1.25, r), go(u, 0.02, 0.08), 5) + grp(during(u, 0.36, 0.55), text(p.X(1) + 14, p.Y(1.75), 'vertical', LT, 23, 'start')) + grp(go(u, 0.8, 0.86), arrow(p, 0.62, 1.1, lerp(0.62, 0.3, go(u, 0.8, 0.94)), lerp(1.1, 1.64, go(u, 0.8, 0.94)), WH, 5)); }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

function drawRays(root, step, u) {
  // rays sent outwards at the same T from 1.5, 1.05, 1 and 0.95 r_s
  const p = chart(560, 520, [56, 24, 40, 60], [0, 4.4], [0, 5.65]); let o = field(p, { hz: step < 1 ? 0.35 : 1 });
  const R = [[1.5, 0.36], [1.05, 0.54], [0.95, 0.8]], grow = i => step > 0 ? 5.65 : 5.65 * seg(u, R[i][1], R[i][1] + [0.18, 0.26, 0.18][i]), lab = i => step > 0 ? 1 : go(u, R[i][1] + [0.08, 0.22, 0][i], R[i][1] + [0.12, 0.27, 0.05][i]);
  R.forEach(([r], i) => { const q = rayOut(r, 0, grow(i)); if (grow(i) > 0) o += path(p, q, LT, 5) + dot(p, ...q[q.length - 1], WH, 7); });
  o += R.map(([r]) => grp(step > 0 ? 1 : go(u, 0.2, 0.26), dot(p, r, 0, LT, 7))).join('');
  o += grp(lab(0), mth(p.X(2.45), p.Y(2.3), '1.5 /r/_{s}', LT, 24, 'start')) + grp(lab(1), mth(p.X(1.72), p.Y(5.3), '1.05 /r/_{s}', LT, 24, 'start')) + grp(lab(2), mth(p.X(0.86), p.Y(0.5), '0.95 /r/_{s}', LT, 24, 'end'));
  o += text(544, 418, 'time axis compressed', C.ink3, 18, 'end');
  if (step === 1) {
    const s = go(u, 0.6, 0.76), z = go(u, 0.82, 0.9), h = 5.65 * seg(u, 0.02, 0.24); o += line(p, 1, 0, 1, h, LT, 8) + line(p, 1, 0, 1, h, HZ, 4) + grp(go(u, 0.3, 0.36), text(p.X(1), p.Y(5.65) - 13, 'horizon', HZ, 23));
    o += grp(s, arrow(p, 2.5, 1.2, lerp(2.5, 0.35, s), lerp(1.2, 3.35, s), C.g, 5)) + grp(z, arrow(p, 0.6, 4.35, 0.97, 4.35, SG, 5) + line(p, 1.07, 4.2, 1.24, 4.5, SG, 5) + line(p, 1.07, 4.5, 1.24, 4.2, SG, 5));
  }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

const SEC = 42.3592, FALL = fall(2, 2);   // r_s/c in seconds for 4.30 million solar masses; Bob falls from rest at 2 r_s, v = 2
const BT = FALL.map(q => [q[1], q[2] - q[1]]);   // his worldline in (r, c t*)
const SENT = [25, 50, 75, 100, 125, 150, 175].map(s => { const q = rowAt(FALL, 3, s / SEC), r = q[1], T = q[2] - r; return { s, r, T, at: r > 1 ? T - r - 2 * lg(r) + 2 : null }; });   // arrival at Alice, r = 2: c t* = c t there
function drawFall(root, step, u) {
  const p = chart(560, 520, [58, 96, 42, 58], [0, 2.6], [0, 11.6]); let o = field(p, { xs: [1, 2] });
  const tau = step < 1 ? keys(u, [[0.3, 0], [0.62, 154.004], [0.8, 154.004], [0.93, 188.197]]) : step > 1 ? 188.197 : 188.197 * seg(u, 0.05, 0.36), b = rowAt(FALL, 3, tau / SEC), n = Math.max(1, Math.round(b[0] / Math.PI * 600)), now = step < 1 ? b[2] - b[1] : 99;
  o += text(550, 484, 'time axis', C.ink3, 18, 'end') + text(550, 505, 'compressed', C.ink3, 18, 'end') + line(p, 2, 0, 2, 11.6, ALI, 5) + text(p.X(2), p.Y(11.6) - 14, 'Alice', ALI, 23);
  if (step === 1) {   // a flash every 25 seconds of his own time
    const cl = u < 0.36 ? b[2] - b[1] : lerp(6.283, 11.6, seg(u, 0.36, 0.47));
    SENT.forEach((f, i) => { if (tau < f.s) return; const T = f.at === null ? cl : Math.min(cl, f.at), q = rayOut(f.r, f.T, T); o += path(p, q, i === 6 ? '#b98a2a' : LT, 3) + dot(p, f.r, f.T, BOB, 6.5) + (f.at !== null && cl >= f.at ? dot(p, 2, f.at, LT, 6.5) + mth(p.X(2) + 14, p.Y(f.at) + 7, `${Math.round(f.at * SEC / Math.SQRT2)} s`, LT, 21, 'start') : ''); });
    o += grp(go(u, 0.56, 0.62), text(p.X(0.09), p.Y(3.3), 'the seventh', LT, 20, 'start') + line(p, 0.42, 3.7, 0.4, 5.6, C.ink3, 1.8));
  }
  if (step > 1) {
    SENT.forEach((f, i) => { o += grp(left(u), path(p, rayOut(f.r, f.T, f.at === null ? 11.6 : f.at), i === 6 ? '#b98a2a' : LT, 3) + dot(p, f.r, f.T, BOB, 6.5) + (f.at !== null ? dot(p, 2, f.at, LT, 6.5) + mth(p.X(2) + 14, p.Y(f.at) + 7, `${Math.round(f.at * SEC / Math.SQRT2)} s`, LT, 21, 'start') : '')); });
    const msg = (T0, re, t0, t1, lab, dy) => { const s = seg(u, t0, t1), r = lerp(2, re, s); return s <= 0 ? '' : line(p, 2, T0, r, T0 + 2 - r, LT, 5) + dot(p, r, T0 + 2 - r, s < 1 ? LT : WH, 8) + mth(p.X(2) + 14, p.Y(T0) + dy, lab, LT, 23, 'start'); };
    o += msg(2.6, rowAt(FALL, 2, 4.6)[1], 0.05, 0.15, '', 0) + msg(Math.PI + Math.LN2, 1, 0.2, 0.36, '115 s', 20) + msg(2 * Math.PI - 2, 0, 0.44, 0.6, '128 s', -4);
    o += grp(go(u, 0.66, 0.74), area(p, [[2, Math.PI + Math.LN2], [1, Math.PI + Math.LN2 + 1], [0, 2 * Math.PI], [2, 2 * Math.PI - 2]], LT, 'opacity="0.35"'));
  }
  o += path(p, BT.slice(0, n + 1).filter((_, i) => i % 6 === 0).concat([[b[1], b[2] - b[1]]]), BOB, 5.5) + dot(p, b[1], b[2] - b[1], WH, 9);
  if (step < 1) o += grp(go(u, 0.6, 0.64), dot(p, 1, Math.PI + 1 + Math.LN2, HZ, 9) + mth(p.X(1) + 16, p.Y(4.83) - 10, '154 s', HZ, 24, 'start')) + (tau >= 188 ? dot(p, 0, 2 * Math.PI, SG, 9) + mth(p.X(0) + 14, p.Y(6.28) - 14, '188 s', SG, 24, 'start') : '');
  o += grp(step < 1 ? go(u, 0.28, 0.34) : 1, text(p.X(1.42), p.Y(2.1), 'Bob', BOB, 23, 'end'));
  put(root, '.fig', svg(560, 520, o)); say(root, '.r-t', tau.toFixed(0) + ' s'); say(root, '.r-r', b[1].toFixed(2)); late(root, step, u);
}

// ---- Kruskal's map and its compact form. s = 0: the map itself; s = 1: every label squeezed by the arctangent ----
const sq = (x, s) => s < 0.004 ? x : Math.atan(s * x) / s;
const KM = s => (U, V) => { const P = sq(U, s), Q = sq(V, s); return [(Q - P) / 2, (Q + P) / 2]; };   // [X, T]
/** A body released at r0 from rest, [U, V] at equal steps; `end` is the V where it meets r = 0 (this fixes the t of the release). */
const plunge = (r0, end) => { const q = fall(r0, 0, 240), k = end / Math.exp(q[240][2] / 2); return q.map(w => { const V = k * Math.exp(w[2] / 2); return [(1 - w[1]) * Math.exp(w[1]) / V, V]; }).filter((_, i) => i % 6 === 0); };
const WAY = plunge(1.4, 1.75), STAR = plunge(1.5, 1.2);
/** The whole vacuum solution. `half` hides the part V < 0, the second outside and the white hole. */
function kruskal(p, s, { half = 0, hyp = 1, gridOp = 0.35, big = 6 } = {}) {
  const f = KM(s), B = big, z1 = s > 0.004 ? 4 : 2.2, L = (a, b, c, d) => line(p, ...f(a, b), ...f(c, d), LT, 1.3, `opacity="${gridOp}"`); let o = '', q = '';
  for (let k = -8; k <= 8; k++) { const c = k * 0.6, end = c > 0 ? Math.min(B, 1 / c) : B, beg = c < 0 ? Math.max(-B, 1 / c) : -B; if (!k) continue; o += L(c, 0, c, end) + (c > 0 ? L(beg, c, end, c) : ''); q += L(c, beg, c, 0) + (c < 0 ? L(beg, c, end, c) : ''); }
  const hy = (r, side, c, w) => { const a = (1 - r) * Math.exp(r), g = Math.sqrt(Math.abs(a)) * side; return path(p, lin(-z1, z1, 60).map(z => f((a < 0 ? -g : g) * Math.exp(-z), g * Math.exp(z))), c, w); };
  return o + grp(1 - half, q) + [1, -1].map(z => grp(z < 0 ? 1 - half : 1, grp(hyp, [1.3, 1.5].map(r => hy(r, z, C.ink3, 1.8)).join('')) + hy(0, z, SG, 6))).join('');
}
const lineH = (p, s, half, B = 6, wd = 5) => { const f = KM(s); return line(p, ...f(0, 0), ...f(0, B), HZ, wd) + grp(half, line(p, ...f(0, 0), ...f(-B, 0), HZ, 2, DASH)) + grp(1 - half, line(p, ...f(B, 0), ...f(-B, 0), HZ, wd) + line(p, ...f(0, 0), ...f(0, -B), HZ, wd)); };
/** The four edges of its Penrose diagram that lie at infinity. */
const edges = (p, s, B) => { const f = KM(s); return [[[-B, B], [0, B]], [[-B, B], [-B, 0]], [[B, -B], [B, 0]], [[B, -B], [0, -B]]].map(([a, b]) => line(p, ...f(...a), ...f(...b), LT, 4)).join(''); };
function coneK(p, f, U, V, h) { return area(p, [f(U, V), f(U + h, V), f(U + h, V + h), f(U, V + h)], LT, 'opacity="0.22"') + line(p, ...f(U, V), ...f(U + h, V), LT, 4) + line(p, ...f(U, V), ...f(U, V + h), LT, 4) + dot(p, ...f(U, V), WH, 6, ''); }
function drawKruskal(root, step, u) {
  const p = plane(560, 520, [-2.67, 2.67], [-2.48, 2.48]), f = KM(0), half = step < 2 ? 1 : 1 - go(u, 0.08, 0.2), h1 = step > 0 ? 1 : go(u, 0.71, 0.79), h2 = step > 0 ? 1 : go(u, 0.87, 0.93), st = step > 1 ? go(u, 0.75, 0.84) : 0, clear = step > 1 ? 1 - go(u, 0.68, 0.75) : 1;
  let o = grp(step > 0 ? 1 : go(u, 0.06, 0.16), kruskal(p, 0, { half, hyp: h1, gridOp: step > 0 ? 0.3 : 0.45 }) + grp(clear, mth(p.X(0), p.Y(1) - 22, '/r/ = 0', SG, 26)) + grp(st, mth(p.X(0.88), p.Y(1.66), '/r/ = 0', SG, 26))) + grp(h2, lineH(p, 0, half) + mth(p.X(1.4), p.Y(1.2) + 6, '/r/_{s}', HZ, 27)) + grp(h1, mth(p.X(1.98) + 8, p.Y(-1.2) + 6, '1.5/r/_{s}', C.ink2, 21, 'start'));
  const two = (x, a, b) => text(p.X(x), p.Y(0) - 4, a, C.ink, 23) + text(p.X(x), p.Y(0) + 22, b, C.ink, 23);
  if (step < 1) { const s = keys(u, [[0.2, 0], [0.38, 1], [0.66, 2]]), q = s < 1 ? [lerp(-2.4, -0.7, s), 0.5] : [lerp(-0.7, 0.1, s - 1), lerp(0.5, 0.55, s - 1)]; o += grp(go(u, 0.14, 0.2) * (1 - go(u, 0.68, 0.73)), coneK(p, f, ...q, 0.55)); }
  else {
    const bh = step > 1 ? go(u, 0, 0.06) * clear : go(u, 0.11, 0.16) * (1 - go(u, 0.55, 0.6)), w = step > 1 ? 1 : seg(u, 0.22, 0.4), n = Math.round(w * (WAY.length - 1));
    o += grp(step > 1 ? 1 : go(u, 0.03, 0.08), two(2.17, 'our', 'outside')) + grp(bh, text(p.X(0), p.Y(0.62), 'black hole', C.ink, 23));
    if (w > 0) o += grp(clear, path(p, WAY.slice(0, n + 1).map(q => f(...q)), BOB, 5.5) + dot(p, ...f(...WAY[n]), WH, 8));
    if (step === 1 || u < 0.06) { const c = step > 1 ? left(u) : go(u, 0.57, 0.62), s = step > 1 ? 1 : seg(u, 0.62, 0.74), E = [[0.25, 0.7], [0.75, 0.3], [0.5, 1.2]]; o += grp(c, E.map(([U, V]) => line(p, ...f(U, V), ...f(lerp(U, 1 / V, s), V), LT, 4) + line(p, ...f(U, V), ...f(U, lerp(V, 1 / U, s)), LT, 4) + dot(p, ...f(U, V), WH, 7)).join('')); }
  }
  if (step === 2) {
    const s = seg(u, 0.4, 0.54);
    o += grp(go(u, 0.16, 0.23) * clear, two(-2.17, 'second', 'outside')) + grp(go(u, 0.27, 0.33) * clear, text(p.X(0), p.Y(-0.76), 'white hole', C.ink, 23)) + grp(during(u, 0.38, 0.64), arrow(p, -1.45, -0.42, lerp(-1.45, 1.4, s), lerp(-0.42, 0.36, s), SG, 6));
    // the star: its surface rests at 1.5 r_s until it is released; to the left of it another metric holds
    const v0 = Math.sqrt(0.5 * Math.exp(1.5)), z0 = Math.log(STAR[0][1] / v0), surf = lin(-1.6, z0, 16).map(z => [v0 * Math.cosh(z), v0 * Math.sinh(z)]).concat(STAR.map(q => f(...q))); o += grp(st, area(p, [...surf, ...lin(surf[surf.length - 1][0], -2.8, 24).map(x => [x, Math.sqrt(1 + x * x) + 0.05]), [-2.8, -2.6], [surf[0][0], -2.6]], DUST) + path(p, surf, '#8fa3cf', 5) + text(p.X(-0.75), p.Y(0.1), 'inside the star:', C.ink, 24) + text(p.X(-0.75), p.Y(0.1) + 32, 'a different metric', C.ink, 24));
  }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

function drawPage(root, step, u) {
  let o = '';
  if (step < 2 || u < 0.08) {   // flat spacetime: u = ct - r and v = ct + r, squeezed
    const s = step < 1 ? go(u, 0.47, 0.66) ** 2 : 1, k = lerp(24, 77, go(s, 0, 1)), x0 = 150, y0 = 260, f = (a, b) => { const P = sq(a, s), Q = sq(b, s); return [x0 + k * (Q - P), y0 - k * (P + Q)]; }, B = 1e5, on = step > 0 ? 1 : go(u, 0.2, 0.26), ry = step > 0 ? 1 : go(u, 0.32, 0.4), at = (r, t) => f(t - r, t + r), T = lin(-1, 1, 60).map(z => Math.sinh(6 * z)); let q = '';
    const dim = step > 0 ? 0.55 : 1;
    q += grp(ry * dim, [-8, -4, -2, -1, 0, 1, 2, 4, 8].map(c => line(PX, ...f(c, c), ...f(c, s > 0.01 ? B : 30), LT, 1.8, 'opacity="0.65"') + line(PX, ...f(c, c), ...f(s > 0.01 ? -B : -30, c), LT, 1.8, 'opacity="0.65"')).join(''));
    q += grp(on * dim, [1, 2, 4].map(r => path(PX, T.map(t => at(r, t)), C.ink3, 1.8)).join('') + [-4, -2, 0, 2, 4].map(t => path(PX, lin(0, 1, 40).map(z => at(Math.sinh(6 * z), t)), C.ink3, 1.8, 'stroke-dasharray="3 7"')).join(''));
    q += line(PX, x0, s > 0.5 ? y0 - k * Math.PI : 0, x0, s > 0.5 ? y0 + k * Math.PI : 520, WH, 4.5) + mth(x0 - 16, 270, '/r/ = 0', C.ink, 24, 'end');
    const e = step > 0 ? 1 : go(u, 0.64, 0.7), h = k * Math.PI; q += grp(e, line(PX, x0, y0 - h, x0 + h, y0, LT, 5) + line(PX, x0, y0 + h, x0 + h, y0, LT, 5));
    if (step > 0) {
      const w = go(u, 0.36, 0.41), z = seg(u, 0.37, 0.5), l = seg(u, 0.55, 0.65);
      q += grp(w, [0, 0.45, 0.8].map(b => path(PX, lin(0, 1, 50).map(y => Math.sinh(12 * y * z)).map(t => at(b * t, t)), BOB, 4)).join('') + mth(x0 - 16, y0 - h + 22, '/i/^{+}', BOB, 28, 'end')) + dot(PX, ...at(0, 0), WH, 7, '');
      q += grp(go(u, 0.55, 0.58), [0, 1.4, -1.4].map(c => { const v1 = Math.tan(lerp(Math.atan(c), Math.PI / 2 - 1e-6, l)); return line(PX, ...f(c, c), ...f(c, v1), WH, 4.5) + (l < 1 ? dot(PX, ...f(c, v1), WH, 7) : ''); }).join('')) + grp(go(u, 0.64, 0.7), scri(x0 + h * 0.5 + 34, y0 - h * 0.5 - 12, '+') + text(x0 + h * 0.5 + 66, y0 - h * 0.5 - 14, 'future null infinity', LT, 21, 'start'));
      q += grp(go(u, 0.72, 0.78), text(x0 + h * 0.5 + 40, y0 + h * 0.5 + 32, 'past null infinity', C.ink3, 20, 'start'));
    }
    o += grp(step < 2 ? 1 : 1 - go(u, 0, 0.07), q);
  }
  if (step === 2) {   // Kruskal's map, squeezed in the same way
    const s = go(u, 0.12, 0.34) ** 1.5, k = lerp(100, 165, go(s, 0, 1)), p = { X: x => 280 + k * x, Y: y => 260 - k * y }, f = KM(s), B = s > 0.05 ? 1e5 : 8; let q = kruskal(p, s, { gridOp: 0.3, big: B }) + grp(go(u, 0.28, 0.34), edges(p, s, B));
    q += lineH(p, s, 0, B) + grp(go(u, 0.34, 0.4), mth(280, 260 - k * Math.PI / 4 - 16, '/r/ = 0', SG, 26));
    const A = [-1.6, 0.55], I = [0.4, 0.45], a = go(u, 0.4, 0.45), la = seg(u, 0.44, 0.56), b = go(u, 0.61, 0.66), lb = seg(u, 0.65, 0.76), sw = (x0, x1, t) => Math.tan(lerp(Math.atan(x0), x1 > 1e4 ? Math.PI / 2 - 1e-6 : Math.atan(x1), t));
    q += grp(a, line(p, ...f(...A), ...f(A[0], sw(A[1], 1e6, la)), LT, 5) + line(p, ...f(...A), ...f(sw(A[0], 1 / A[1], la), A[1]), LT, 5) + dot(p, ...f(...A), WH, 8)) + grp(b, line(p, ...f(...I), ...f(I[0], sw(I[1], 1 / I[0], lb)), LT, 5) + line(p, ...f(...I), ...f(sw(I[0], 1 / I[1], lb), I[1]), LT, 5) + dot(p, ...f(...I), WH, 8)) + grp(go(u, 0.52, 0.58), scri(280 + k * 1.24, 260 - k * 0.42 - 10, '+'));
    o += grp(go(u, 0.02, 0.09), q);
  }
  put(root, '.fig', svg(560, 520, o)); late(root, step, u);
}

// A ball of dust released from rest at 4 r_s, in coordinates where radial light is at 45 degrees everywhere: inside it the
// metric is b^2(-d eta^2 + d chi^2 + ...), 0 < chi < chi0, sin chi0 = 1/2. Outside, U and V are relabelled so that they agree with
// eta -+ chi at the surface and the singularity UV = 1 is eta = pi. Then i+ is (3 chi0, pi), i0 (pi + 3 chi0, 0); the horizon starts at (0, pi - 3 chi0).
const CH = Math.PI / 6;
function dust(p, { hz = 1, back = 1, lab = true } = {}) {
  let o = area(p, [[0, 0], [CH, 0], [CH, Math.PI], [0, Math.PI]], DUST) + [1, 2, 3].map(i => line(p, CH * i / 4, 0, CH * i / 4, Math.PI, '#3d4a6e', 1.6)).join('') + line(p, CH, 0, CH, Math.PI, '#8fa3cf', 4);
  o += line(p, 0, 0, 9 * CH, 0, C.ink3, 2.5, DASH) + line(p, 0, 0, 0, Math.PI, WH, 4.5) + line(p, 3 * CH, Math.PI, 9 * CH, 0, LT, 5) + line(p, 0, Math.PI, 3 * CH, Math.PI, SG, 7);
  if (hz > 0) o += line(p, 3 * CH, Math.PI, 3 * CH * (1 - hz), Math.PI - 3 * CH * hz, HZ, 6);
  if (lab) o += mth(p.X(3 * CH) + 8, p.Y(Math.PI) - 10, '/i/^{+}', C.ink, 26, 'start') + scri(p.X(6 * CH) + 34, p.Y(Math.PI / 2) - 8, '+');
  return o;
}
function drawCollapse(root, step, u) {
  const p = { X: x => 66 + 106 * x, Y: y => 392 - 106 * y }, hz = step < 1 ? 0 : seg(u, 0.22, 0.44), eta = step < 1 ? Math.PI * seg(u, 0.08, 0.34) : Math.PI; let o = '';
  if (step < 1) o += area(p, [[0, 0], [CH, 0], [CH, eta], [0, eta]], DUST);
  const all = step < 1 ? go(u, 0.34, 0.42) : 1; o += grp(all, dust(p, { hz }));
  if (step < 1) o += grp(1 - all, line(p, 0, 0, 0, eta, WH, 4.5) + line(p, 0, 0, 9 * CH, 0, C.ink3, 2.5, DASH) + line(p, CH, 0, CH, eta, '#8fa3cf', 4));
  o += text(p.X(CH / 2), p.Y(0) + 32, 'star', '#b7c6ea', 23) + text(p.X(9 * CH) - 4, p.Y(0) + 32, 'the moment of release', C.ink3, 19, 'end') + grp(step < 1 ? go(u, 0.36, 0.42) : 1, mth(p.X(CH) - 6, p.Y(Math.PI) - 14, '/r/ = 0', SG, 24));
  if (step < 1) { const w = seg(u, 0.78, 0.97), q = [3.1 * CH, 0.9]; o += grp(go(u, 0.75, 0.79), text(250, 262, 'a traveller', BOB, 21, 'start') + text(250, 286, '(schematic path)', BOB, 19, 'start') + path(p, lin(0, w, 12).map(t => [lerp(q[0], 1.9 * CH, t * t * 0.6 + t * 0.4), lerp(q[1], Math.PI, t)]), BOB, 5) + dot(p, lerp(q[0], 1.9 * CH, w * w * 0.6 + w * 0.4), lerp(q[1], Math.PI, w), WH, 8)); }
  else {
    const b = go(u, 0.46, 0.51), e = go(u, 0.6, 0.66); o += flash(p.X(3 * CH), p.Y(Math.PI), seg(u, 0.14, 0.26), WH) + grp(b, dot(p, 0, Math.PI / 2, HZ, 10) + flash(p.X(0), p.Y(Math.PI / 2), seg(u, 0.46, 0.58), HZ)) + grp(e, line(p, 0, Math.PI / 2, CH, Math.PI / 2, C.ink, 2.5, DASH) + dot(p, CH, Math.PI / 2, WH, 7) + mth(p.X(CH) + 12, p.Y(Math.PI / 2) + 20, '2/r/_{s}', WH, 25, 'start')) + grp(go(u, 0.3, 0.36), text(p.X(2.3 * CH) + 20, p.Y(2.2 * CH + Math.PI / 2) + 40, 'horizon', HZ, 23, 'start'));
    const g = seg(u, 0.8, 0.97); if (g > 0) o += dot(p, 3 * CH * g, Math.PI / 2 + 3 * CH * g, LT, 9);
  }
  put(root, '.fig', svg(600, 440, o)); late(root, step, u);
}

const FL = [100, 70].map(s => s / SEC / 2);   // a flash 2 s r_s/c before the shell meets it at r = s
function drawEvent(root, step, u) {
  // T = ct inside the shell, c t* outside; the shell is the ingoing ray T = -r
  const p = chart(520, 520, [92, 22, 24, 56], [0, 4.3], [-3.7, 2.8]), now = step < 1 ? lerp(-3.7, -2.75, seg(u, 0.12, 0.98)) : 9, bh = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.8, 0.88); let o = '';
  o += grp(bh, area(p, [[0, -2], [1, -1], [1, 2.8], [0, 2.8]], HZ, `opacity="${step > 1 ? 0.24 : 0.2}"`));
  o += line(p, 0, -3.7, 4.3, -3.7, '#4a5268', 1.8) + line(p, 0, -3.7, 0, 0, ALI, 5) + line(p, 0, 0, 0, 2.8, SG, 5) + [1, 2, 3, 4].map(x => line(p, x, -3.7, x, -3.62, '#4a5268', 2) + mth(p.X(x), p.Y(-3.7) + 28, x === 1 ? '/r/_{s}' : `${x}/r/_{s}`, x === 1 ? HZ : C.ink2, 21)).join('') + text(p.X(0) - 12, p.Y(-3.35), 'you', ALI, 23, 'end') + mth(p.X(0) - 12, p.Y(2.6), '/ct/^{*}', C.ink2, 23, 'end');
  o += text(508, 36, 'time axis compressed', C.ink3, 18, 'end');
  const sh = step < 1 ? seg(u, 0.24, 0.5) : 1, e = step < 1 ? lerp(3.7, 0, sh) : 0; o += grp(step < 1 ? go(u, 0.22, 0.27) : 1, line(p, 3.7, -3.7, e, -e, LT, 7)) + grp(step < 1 ? go(u, 0.4, 0.46) : 1, text(p.X(2.5), p.Y(-2.1), 'shell of light', LT, 22, 'start'));
  if (step < 1) o += grp(go(u, 0.56, 0.62), text(p.X(0.95), p.Y(-3.05), 'flat', C.ink, 25));
  else o += text(p.X(1.5), p.Y(-3.05), 'flat', C.ink3, 23);
  o += grp(step < 1 ? go(u, 0.5, 0.56) : 1, mth(p.X(0) - 12, p.Y(0) + 8, '0', LT, 22, 'end'));
  if (step > 0) {
    const fl = (s, t0, t1, lab, c) => { const T0 = -2 * s, T = step > 1 ? 2.8 : lerp(T0, 2.8, seg(u, t0, t1)); if (T <= T0) return ''; const q = T < -s ? [[0, T0], [T - T0, T]] : [[0, T0], ...rayOut(s, -s, T)]; return path(p, q, c, 4.5) + (step > 1 || T >= 2.8 ? '' : dot(p, ...q[q.length - 1], WH, 7)) + dot(p, 0, T0, c, 7) + mth(p.X(0) - 12, p.Y(T0) + 8, lab, c, 21, 'end'); };
    const f = step > 1 ? 0.4 : 1; o += grp(f, fl(FL[0], 0.03, 0.3, '−100 s', LT) + fl(FL[1], 0.36, 0.6, '−70 s', '#d99a5b'));
    const h = step > 1 ? 1 : seg(u, 0.64, 0.8); if (h > 0) { const T = lerp(-2, 2.8, h); o += path(p, T < -1 ? [[0, -2], [T + 2, T]] : [[0, -2], [1, -1], [1, T]], HZ, 6) + dot(p, 0, -2, HZ, 8) + mth(p.X(0) - 12, p.Y(-2) + 8, '−85 s', HZ, 22, 'end'); }
    o += grp(step > 1 ? go(u, 0.04, 0.12) : go(u, 0.9, 0.96), text(p.X(0.52), p.Y(2.45), 'black', C.ink, 21) + text(p.X(0.52), p.Y(2.45) + 24, 'hole', C.ink, 21));
  }
  put(root, '.fig', svg(520, 520, o)); late(root, step, u);
}

function drawTrapped(root, step, u) {
  // cuts through two flashing spheres, at r = 3 (left) and r = 0.7 (right): their two wave fronts, and the areas of these
  const pane = (r0, k, Tm, t, side, rs, glow = 0) => {
    const T = Tm * t, a = t > 0 ? rOut(r0 + 2 * lg(r0) + T, side) : r0, b = r0 - T, cx = 178, cy = 178; let o = disc(cx, cy, rs * k, '#1a1830', `stroke="${HZ}" stroke-width="3"`);
    o += disc(cx, cy, r0 * k, 'none', `stroke="${WH}" stroke-width="${t > 0 ? 2.5 : 5}" ${t > 0 ? DASH : ''}`) + (t > 0 ? disc(cx, cy, a * k, 'none', `stroke="${LT}" stroke-width="5"`) + disc(cx, cy, b * k, 'none', `stroke="${C.g}" stroke-width="5"`) : '');
    o += grp(glow, disc(cx, cy, r0 * k, 'none', `stroke="${LT}" stroke-width="9"`)) + (rs * k < 100 ? mth(cx, cy + 8, '/r/_{s}', HZ, 26) : mth(cx + 126, cy - 132, '/r/_{s}', HZ, 26, 'start'));
    const p = { X: x => 404 + 146 * x, Y: y => 292 - 118 * y }, pt = f => path(p, lin(0, t, 24).map(z => [z, f(Tm * z)]), f(0) && f === fa ? LT : C.g, 4.5), fa = z => (z > 0 ? rOut(r0 + 2 * lg(r0) + z, side) / r0 : 1) ** 2, fb = z => ((r0 - z) / r0) ** 2;
    o += line(p, 0, 0, 1, 0, '#4a5268', 2) + line(p, 0, 0, 0, 2, '#4a5268', 2) + line(p, 0, 1, 1, 1, C.ink3, 1.6, DASH) + text(404, 38, 'area', C.ink2, 20) + text(550, 322, 'time', C.ink2, 20, 'end') + (t > 0 ? pt(fa) + pt(fb) + dot(p, t, fa(T), LT, 6) + dot(p, t, fb(T), C.g, 6) : dot(p, 0, 1, WH, 7));
    return o;
  };
  const t0 = step < 1 ? keys(u, [[0.56, 0], [0.94, 1]]) : 1, t1 = step < 1 ? 0 : seg(u, 0.1, 0.46);
  const L = pane(3, 41, 1.8, t0, 1, 1, step < 1 ? during(u, 0.4, 0.58) : 0), RR = pane(0.7, 168, 0.62, t1, -1, 1);
  figs(root, svg(566, 360, L), step < 1 ? '' : svg(566, 360, grp(go(u, 0, 0.06), RR))); late(root, step, u);
}

// a beam of light: d theta / d lambda = - theta^2/2 - (matter), theta(0) = -1. The width y obeys y'' = -(matter/2) y, y' = theta y/2
const BEAM = (() => { const q = [[0, 1, 1]], h = 0.01, k = x => 0.9 * Math.exp(-(((x - 0.72) / 0.2) ** 2)); let y = 1, z = -0.5; for (let i = 0; i < 200; i++) { const x = i * h, a = z - h / 2 * k(x) * y, b = y + h / 2 * z; y += h * a; z -= h * k(x + h / 2) * b; q.push([x + h, Math.max(0, y), 1 - (x + h) / 2]); } return q; })();
const BEND = BEAM.find(q => q[1] <= 0)[0];
function drawTheorem(root, step, u) {
  let o = '';
  if (step < 1 || u < 0.06) {
    const v = step ? 1 : u, p = chart(560, 440, [40, 30, 40, 70], [0, 2.15], [-1.25, 1.25]), g = seg(v, 0.41, 0.86), x = 2 * g, m1 = go(v, 0.26, 0.34); let s = '';
    s += grp(m1, [[0.62, 0.55], [0.76, -0.2], [0.68, -0.75], [0.8, 0.8], [0.74, 0.2]].map(([a, b], i) => disc(p.X(a), p.Y(b), 40 - 3 * i, '#8fa3cf', 'opacity="0.17"')).join('') + text(p.X(0.72), p.Y(-1.12), 'matter', '#8fa3cf', 21)) + line(p, 0, -1.25, 2.15, -1.25, '#4a5268', 2) + text(p.X(2.15), p.Y(-1.25) + 30, 'along the ray', C.ink2, 20, 'end') + text(540, 30, 'schematic', C.ink3, 19, 'end');
    for (let i = -4; i <= 4; i++) { const c = i / 4; s += grp(0.5, line(p, 0, c, Math.min(x, 2), c * (1 - Math.min(x, 2) / 2), C.ink3, 1.8, DASH)); const q = BEAM.filter(r => r[0] <= Math.min(x, BEND)); s += path(p, q.map(r => [r[0], c * r[1]]), LT, 3); }
    s += line(p, 0, -1.05, 0, 1.05, WH, 5) + (x >= BEND ? dot(p, BEND, 0, SG, 9) : '') + grp(go(v, 0.86, 0.92), dot(p, 2, 0, C.ink3, 7) + text(p.X(1.99), p.Y(0) + 38, 'at the latest', C.ink2, 20, 'end') + mth(p.X(1.99), p.Y(0) + 66, '2 &#47; |/θ/_{0}|', C.ink2, 23, 'end'));
    o += grp(step ? left(u) : 1, s);
  }
  if (step > 0) {   // the collapsing ball of dust as an example: the infinite space at the start, and a sphere from which both light rays end
    const v = step > 1 ? 1 : u, p = { X: x => 34 + 104 * x, Y: y => 392 - 104 * y }, q = [1.7 * CH, 2.72], sp = go(v, 0.36, 0.42), tr = go(v, 0.56, 0.62), t = (Math.PI - q[1]) * seg(v, 0.72, 0.86), e = go(v, 0.86, 0.9); let s = dust(p, { hz: 1 });
    s += grp(sp, lin(0.35, 4.35, 10).map(x => area(p, [[x, 0], [x - 0.17, 0.17], [x + 0.17, 0.17]], C.g, 'opacity="0.35"')).join('') + line(p, 0, 0, 9 * CH, 0, C.g, 6) + text(p.X(2.4), p.Y(0) + 32, 'one infinite space', C.g, 22));
    s += grp(tr, line(p, q[0] + 0.06, q[1] - 0.12, 1.45, 1.92, C.ink3, 2) + text(p.X(1.05), p.Y(1.92) + 24, 'trapped surface', WH, 22, 'start') + line(p, ...q, q[0] + t, q[1] + t, WH, 5) + line(p, ...q, q[0] - t, q[1] + t, WH, 5) + dot(p, ...q, WH, 8)) + [1, -1].map(z => grp(e, disc(p.X(q[0] + z * (Math.PI - q[1])), p.Y(Math.PI), 9, C.bg, `stroke="${WH}" stroke-width="4"`))).join('');
    if (step > 1) s += grp(go(u, 0.2, 0.26), text(p.X(q[0]), p.Y(Math.PI) - 14, '?', WH, 34)) + grp(go(u, 0.4, 0.46), text(p.X(0.27), p.Y(1.98) + 6, '?', HZ, 34));
    o += grp(step > 1 ? 1 : go(u, 0.02, 0.08), s) + text(540, 40, 'example: the ball of dust', C.ink3, 20, 'end');
  }
  put(root, '.fig', svg(560, 440, o)); late(root, step, u);
}

/** The Penrose diagram of the whole vacuum solution, with the black hole shaded. */
const penrose = p => { const f = KM(1), B = 1e6; return area(p, [f(0, 0), f(0, B), f(B, 0)], HZ, 'opacity="0.14"') + kruskal(p, 1, { gridOp: 0.22, big: B, hyp: 0 }) + edges(p, 1, B) + lineH(p, 1, 0, B); };
function drawQuestion(root, step, u) {
  const k = 172, p = { X: x => 290 + k * x, Y: y => 200 - k * y }, f = KM(1), A = [-0.9, 0.42], E = [0.42, -0.9], M1 = [0.72, 0.72]; let o = penrose(p) + mth(290, 200 - k * Math.PI / 4 - 14, '/r/ = 0', SG, 25);
  const ed = [1 / A[1], 1 / E[0]];
  if (step > 0) {
    const l = seg(u, 0.04, 0.22), sw = (a, b, t) => Math.tan(lerp(Math.atan(a), Math.atan(b), t)), sh = go(u, 0.42, 0.49), w = seg(u, 0.48, 0.62), z = seg(u, 0.66, 0.79);
    o += grp(sh, area(p, [f(E[0], A[1]), f(1 / A[1], A[1]), ...lin(0, 1, 10).map(t => { const V = sw(A[1], 1 / E[0], t); return f(1 / V, V); }), f(E[0], 1 / E[0])], C.g, 'opacity="0.4"'));
    o += line(p, ...f(...A), ...f(sw(A[0], ed[0], l), A[1]), LT, 4) + line(p, ...f(...E), ...f(E[0], sw(E[1], ed[1], l)), LT, 4);
    const go2 = (S, c) => { const q = lin(0, w, 16).map(t => { const a = S[0], b = S[1]; return f(sw(a, M1[0], t), sw(b, M1[1], t)); }); return path(p, q, c, 5); }; o += grp(go(u, 0.45, 0.51), text(290, 378, 'paths of Alice and Eve: schematic', C.ink3, 19)); if (w > 0) o += go2(A, ALI) + go2(E, C.g); if (z > 0) o += line(p, ...f(...M1), ...f(sw(M1[0], 1, z), sw(M1[1], 1, z)), WH, 5); if (w >= 1) o += dot(p, ...f(...M1), WH, 9);
  }
  o += dot(p, ...f(...A), ALI, 11) + text(p.X(f(...A)[0]) + 4, p.Y(f(...A)[1]) + 36, 'Alice', ALI, 24) + dot(p, ...f(...E), C.g, 11) + text(p.X(f(...E)[0]) - 4, p.Y(f(...E)[1]) + 36, 'Eve', C.g, 24) + text(290, 200 + k * 0.5, 'white hole', C.ink3, 19);
  put(root, '.fig', svg(580, 400, o)); late(root, step, u);
}

function drawSum(root, step, u) {
  const p = chart(440, 250, [40, 20, 20, 44], [0, 4.2], [0, 1.9]), t = (step + u) / 3, r = keys(t, [[0, 3.4], [0.34, 0.55], [0.6, 0.55], [1, 3.4]]), qq = { X: x => 46 + 74 * x, Y: y => 250 - 74 * y }; let o = line(p, 0, 0, 4.2, 0, '#4a5268', 1.8) + line(p, 0, 0, 0, 1.9, SG, 4) + line(p, 1, 0, 1, 1.9, HZ, 4) + mth(p.X(1), p.Y(0) + 28, '/r/_{s}', HZ, 22) + mth(p.X(4.2), p.Y(0) + 28, '/r/', C.ink2, 22, 'end');
  o += cone(p, r, 0.35, 1, Math.min(1.2, r), 1, 4);
  figs(root, svg(440, 250, o), svg(440, 268, dust(qq, { lab: false }))); late(root, step, u);
}

const ch = s => col(HZ, s), cl = s => col(LT, s), cs = s => col(SG, s), al = s => col(ALI, s), bo = s => col(BOB, s);
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(6, 'Horizons and<br>causal structure', 'Who can send news to whom?', 'General Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'A horizon is not a wall, and you cannot touch it. It is a statement about light: which events can send news to the world outside, and which cannot. In this class we follow light rays through the Schwarzschild spacetime, until we can draw all of it on one page.' }],
  },
  {
    id: 'cones', chapter: 'Light cones that tip', draw: drawCones,
    html: head(1, 'Light cones that tip') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="2"><div data-at="0:0.34">${card(`Schwarzschild’s time ${mt('t')}`, M(R`\frac{dr}{d(ct)} = \pm\Bigl(1 - \frac{r_s}{r}\Bigr)`) + `<p class="center" data-at="0:0.52">the cones close at ${m(ch('r_s'))}</p>`)}</div></div>
        <div data-s="1"><div data-at="1:0.2">${card('Ingoing Eddington–Finkelstein time', M(R`ct^* = ct + r_s\ln\Bigl|\frac{r}{r_s} - 1\Bigr|`) + `<div data-at="1:0.42">${M(R`\text{in: } \frac{dr}{d(ct^*)} = -1, \quad \text{out: } \frac{1 - r_s/r}{1 + r_s/r}`, 24)}</div>`, 'thm')}</div></div>
        <div data-s="2" data-gone class="facts"><div data-at="2:0.14">${m(R`r > r_s`)}: light can go out or in.</div><div data-at="2:0.34">${m(R`r = ${ch('r_s')}`)}: the outer edge is vertical.</div><div data-at="2:0.62">${m(R`r < r_s`)}: both edges lead inwards, for any choice of time.</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Draw r to the right, and time upwards. The edges of a light cone show where light can go along the radius. With the Schwarzschild time t, the cones close near r s. Falling light seems to need for ever. But this is only a bad choice of time.' },
      { anim: true, say: 'So choose a time that fits the falling light. Add a function of r to c t, so that ingoing light always runs at forty-five degrees. Now the cones do not close. They tip over, towards the centre. The metric is regular at r s, and light simply crosses it.' },
      { anim: true, say: 'Carry one cone inwards. Far away, it stands upright. At r s, its outer edge is vertical: light sent outwards stays at r s. Further in, both edges point to smaller r. Nothing can leave its light cone. So inside, everything must move inwards, even light.' },
    ],
  },
  {
    id: 'rays', chapter: 'A surface made of light', draw: drawRays,
    html: head(1, 'A surface made of light') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.12">${card('Light sent outwards', M(R`ct^* = r + 2r_s\ln\Bigl|\frac{r}{r_s} - 1\Bigr| + \text{const}`, 25))}</div>
        <div data-s="1"><div data-at="1:0.33">${card('Horizon', `<p>The rays that stay at ${m(ch('r_s'))}: a null surface.</p>`, 'thm')}</div></div>
        <div data-s="1"><div data-at="1:0.57">${card('One way only', '<p>Inwards: allowed. Outwards: faster than light.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now follow whole light rays, computed from the metric. All start outwards at the same moment. From one and a half r s, the ray escapes. From five per cent outside r s, it also escapes, but it is held back for a long time. From five per cent inside, it falls to the centre.' },
      { anim: true, say: 'Between them is the ray that stays at r s for ever. The horizon is made of such rays. It is a surface with one direction: you can cross it inwards, but never outwards.' },
    ],
  },
  {
    id: 'traveller', chapter: 'A falling traveller', draw: drawFall,
    html: head(2, 'A falling traveller') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <p class="center soft">${m(R`M = 4.3 \times 10^6\,M_\odot, \qquad r_s/c = 42.4\,\text{s}`)}<br><span class="small">a black hole that does not rotate</span></p>
        <div data-u="1" class="readout">${box('Bob’s own clock', 'r-t', BOB)}${box(m(R`r/r_s`), 'r-r', C.ink)}</div>
        <div data-u="1"><div data-at="0:0.67">${card('At the horizon', '<p>Bob notices nothing special.</p>', 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone>${card('A flash every 25 s of Bob’s time', '<p data-at="1:0.23">Alice receives them later and later, and redder and redder.</p>')}</div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.75">${card('Alice never sees him cross', '<p>The light sent at the horizon stays there.</p>', 'warn')}</div></div>
        <div data-s="2" data-gone>${card('Messages from Alice', `<p data-at="2:0.2">Sent before <b style="color:${LT}">115 s</b>: he gets it outside.</p><p data-at="2:0.46" style="margin-top:8px">Sent before <b style="color:${LT}">128 s</b>: he gets it before ${m(cs('r = 0'))}.</p>`)}</div>
        <div data-s="2" data-gone><p class="center soft small" data-at="2:0.2">times on Alice’s clock, from the release</p></div></div></div>`,
    steps: [
      { anim: true, say: 'A rocket holds Alice at two r s, outside the black hole in the centre of our galaxy. She lets Bob fall from rest. After one hundred and fifty-four seconds on his clock, he crosses the horizon. He notices nothing special there. Thirty-four seconds later, he is at r equals zero.' },
      { anim: true, say: 'Every twenty-five seconds on his clock, Bob sends a flash to Alice. She receives them with longer and longer gaps. The sixth one arrives after more than five minutes. The seventh never arrives, because he sends it from inside. So Alice never sees him cross. She sees his light grow redder and weaker.' },
      { anim: true, say: 'Alice can also send messages to Bob. Before one hundred and fifteen seconds on her clock, they reach him outside. Until one hundred and twenty-eight seconds, they still reach him before the end. A message from these last thirteen seconds finds him inside. He receives it, but he cannot answer.' },
    ],
  },
  {
    id: 'kruskal', chapter: 'The whole map', draw: drawKruskal,
    html: head(3, 'The map of Kruskal and Szekeres') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="2"><div data-at="0:0.42">${card('New labels for the light rays', M(R`U = -e^{-(ct - r_*)/2r_s}, \quad V = e^{(ct + r_*)/2r_s}`, 23) + `<p class="small soft center">${m(R`r_* = r + r_s\ln|r/r_s - 1|`)}</p>`)}</div></div>
        <div data-u="1"><div data-at="0:0.58">${M(R`ds^2 = -\frac{4r_s^3}{r}\,e^{-r/r_s}\,dU\,dV + r^2d\Omega^2`, 25)}</div></div>
        <div data-u="2"><div data-at="0:0.72">${M(R`UV = \Bigl(1 - \frac{r}{r_s}\Bigr)e^{r/r_s}`, 25)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.76">${card(`The singularity ${mt('r = 0')}`, '<p>Not a place, but a moment.</p>', 'warn')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.1">${card('The complete vacuum solution', '<p>Two outside regions, a black hole and a white hole. No signal connects the two outsides: it would be faster than light.</p>')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.76">${card('A black hole made by collapse', '<p>Only the part outside the star is Schwarzschild’s metric.</p>', 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Can we draw a map where all radial light runs at forty-five degrees? Yes, with the coordinates of Kruskal and Szekeres. They give new labels to the light rays, chosen so that the metric is regular at r s. Curves of constant r become hyperbolas. And the horizon is simply a light ray.' },
      { anim: true, say: 'On the right is our outside, and above it the black hole. A traveller crosses the horizon and ends on the red curve, r equals zero. This is not like the centre of a star. From every event in the black hole, both radial light rays end there. So r equals zero is not a place. It is a moment in the future.' },
      { anim: true, say: 'The map continues. The complete solution has a second outside, on the left, and a white hole below. No signal goes from one outside to the other: it would have to be faster than light. But this is an eternal vacuum. A real black hole forms from a star, and then the left and the lower parts do not exist.' },
    ],
  },
  {
    id: 'page', chapter: 'Penrose diagrams', draw: drawPage,
    html: head(4, 'How to draw infinity') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1"><div data-at="0:0.2">${card('Flat spacetime', M(R`u = ct - r, \qquad v = ct + r`))}</div></div>
        <div data-u="2"><div data-at="0:0.46">${card('Squeeze the labels', M(R`P = \arctan\frac{u}{L}, \qquad Q = \arctan\frac{v}{L}`, 25) + `<p class="small soft center">${m('L')}: any length</p>`, 'thm')}</div></div>
        <div data-u="1"><div data-at="0:0.8"><p class="center">Wrong: distances and times.<br>Right: <b style="color:${LT}">light at 45°</b>.</p></div></div>
        <div data-s="1" data-u="2" data-gone>${card('Penrose diagram', `<p>One point: a sphere.</p><p data-at="1:0.36">Corner ${m('i^+')}: the end of free fall.</p><p data-at="1:0.55">Edge ${m(cl(R`\mathscr I^+`))}: the end of outgoing light.</p>`, 'thm')}</div>
        <div data-s="2" data-gone><div data-at="2:0.22">${card('Schwarzschild', M(R`UV = 1 \;\longrightarrow\; P + Q = \frac{\pi}{2}`, 25), 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.42">${card('Outside', `<p>One light ray reaches ${m(cl(R`\mathscr I^+`))}.</p>`, 'ok')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.63">${card('Inside', '<p>Both light rays end on the singularity.</p>', 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Next, we bring infinity onto the page. Start with flat spacetime: r to the right, time upwards, and light at forty-five degrees. Now replace the label of each light ray by its arctangent. All of spacetime fits into a triangle. Distances are wrong in this picture, but light still runs at forty-five degrees.' },
      { anim: true, say: 'This is a Penrose diagram. Each point stands for a sphere, and the left edge is the centre. Bodies in free fall all end at the top corner. Outgoing light ends on the upper edge, called future null infinity. So to see who can reach infinity, we only draw lines at forty-five degrees.' },
      { anim: true, say: 'Now do the same with the map of Kruskal and Szekeres. The singularity becomes a horizontal line. From an event outside, one light ray reaches infinity. From an event inside, both rays end on the singularity. The horizon is the border between the two.' },
    ],
  },
  {
    id: 'collapse', chapter: 'A star collapses', draw: drawCollapse,
    html: head(4, 'A star collapses') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-at="0:0.1">${card('A ball of dust', `<p>uniform, without pressure, at rest at ${m('4r_s')} when it is released</p>`)}</div>
        <div data-u="1"><div data-at="0:0.57"><p class="center">No second outside, no white hole.</p></div></div>
        <div data-s="1" data-gone><div data-at="1:0.46">${card('The horizon begins at the centre', `<p>before the surface falls through ${m('r_s')}: it is still at ${m('2r_s')}.</p>`, 'thm')}</div></div>
        <div data-s="1" data-gone><p class="center soft small" data-at="1:0.7">“Still” means: at the same time on the clocks of the dust.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is a black hole that forms from a star: a ball of dust, falling from rest at four r s. The left edge is the centre of the star, until the singularity. There is no second outside, and no white hole. A traveller who falls in later still ends at r equals zero.' },
      { anim: true, say: 'Where does the horizon begin? Take the light ray that ends exactly in the corner, and follow it back. It enters the star, and reaches the centre. There the horizon is born, as a point. At this time, the surface of the star is still at two r s. Then the horizon grows at the speed of light, until its radius is r s.' },
    ],
  },
  {
    id: 'event', chapter: 'Eighty-five seconds', draw: drawEvent,
    html: head(5, 'The event horizon needs the whole future') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        <div data-u="2"><div data-at="0:0.24">${card('A thin shell of light', `<p>energy ${m('Mc^2')} with ${m(R`M = 4.3 \times 10^6\,M_\odot`)}; it reaches you at time zero.</p>`)}</div></div>
        <div data-u="1"><div data-at="0:0.53">${card('Birkhoff’s theorem', `<p>No mass inside the shell: ${m('r_s = 0')} there, and spacetime is flat.</p>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.66">${card('The last flash that does not fall back', M(R`\frac{2r_s}{c} = 85\,\text{s before the shell}`), 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.1">${card('Definition', '<p>In a spacetime that is flat far away:</p><p>The black hole: all events from which no signal reaches infinity.</p><p>The event horizon: its boundary.</p>', 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.63">${card('A common mistake', '<p>“You would notice the event horizon when you cross it.”</p><p data-at="2:0.82" style="margin-top:8px">No local experiment can find it.</p>', 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now a strange example. You float in empty space. A thin shell of light comes from all sides, with the rest energy of four million Suns. Inside the shell, spacetime is flat, by Birkhoff’s theorem. You feel nothing, and you cannot know about the shell: no news travels faster than light.' },
      { anim: true, say: 'Send a flash one hundred seconds before the shell arrives. It meets the shell outside r s, and escapes. Send one seventy seconds before. It meets the shell inside r s, and falls back. The limit is eighty-five seconds. From then on, you are inside a black hole, and the spacetime around you is still flat.' },
      { anim: true, say: 'So what is a black hole? All events from which no signal reaches infinity. The event horizon is its boundary. To find it, you must know the whole future. It is a common mistake to think that a traveller would notice it. No local experiment can find an event horizon.' },
    ],
  },
  {
    id: 'trapped', chapter: 'Trapped surfaces', draw: drawTrapped,
    html: head(5, 'Trapped surfaces') + `<div class="stack tight" style="gap:18px"><div class="two" style="gap:36px"><div class="fig"></div><div class="fig"></div></div>
        <div class="two" style="gap:36px"><div data-at="0:0.74" style="height:100%">${card(`Sphere at ${mt('3r_s')}`, `<p>The <b style="color:${LT}">outer front</b> grows, the <b style="color:${C.g}">inner front</b> shrinks.</p>`, '', 'style="height:100%"')}</div><div data-s="1"><div data-at="1:0.44" style="height:100%">${card(`Sphere at ${mt('0.7r_s')}: a trapped surface`, `<p>Closed: finite, without an edge. The areas of <b>both</b> wave fronts shrink.</p>`, 'thm', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Is there something that we can test here and now, without the future? Take a sphere that flashes at one moment. Two wave fronts leave it. Usually, the outer one grows, and the inner one shrinks.' },
      { anim: true, say: 'Inside r s, both fronts shrink. Even the front that starts outwards has a smaller and smaller area. Such a closed surface is called trapped. To find one, we only need the geometry near it, at one time. In the flat space inside the shell, there are none.' },
    ],
  },
  {
    id: 'theorem', chapter: 'Penrose’s theorem', draw: drawTheorem,
    html: head(5, 'Penrose’s theorem') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        <div data-u="1"><div data-at="0:0.16">${card('Null energy condition', M(R`R_{\mu\nu}k^\mu k^\nu \ge 0`, 25) + `<p class="small soft center">${m('k')}: the direction of any light ray</p>`)}</div></div>
        <div data-u="1"><div data-at="0:0.42">${card('Focusing', M(R`\frac{d\theta}{d\lambda} \le -\tfrac12\theta^2`) + `<p class="small soft center">${m(R`\theta`)}: growth rate of a wave front’s area; ${m(R`\lambda`)}: affine parameter</p>`, 'thm')}</div></div>
        <div data-s="1" data-gone>${card('It assumes', `<p data-at="1:0.26">1. Matter focuses light: the null energy condition.</p><p data-at="1:0.36">2. The data on one infinite space fix the whole spacetime (a Cauchy surface, not compact).</p><p data-at="1:0.56">3. There is a trapped surface.</p>`)}</div>
        <div data-s="1" data-gone><div data-at="1:0.67">${card('Then', `<p>at least one light ray from it ends at a finite affine parameter ${m(R`\lambda`)}.</p>`, 'thm')}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.16">${card('It does not say', '<p>that the curvature becomes infinite;</p><p data-at="2:0.4">that a horizon hides the end (cosmic censorship: not proved).</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What follows from a trapped surface? We assume the null energy condition: matter focuses light, and never spreads it. So if a part of a wave front begins to shrink, it goes on shrinking, and matter makes this faster. Neighbouring rays must meet after a finite distance lambda along the ray, if they go on that far.' },
      { anim: true, say: 'In 1965, Roger Penrose proved a theorem with three assumptions. Matter focuses light. The data on one infinite space fix the whole spacetime. And there is a trapped surface. Then at least one light ray from this surface comes to an end at a finite lambda. The theorem needs no symmetry.' },
      { anim: true, say: 'But look at what the theorem does not say. It does not say that the curvature becomes infinite there. And it does not say that the end is hidden behind a horizon. That is a conjecture, called cosmic censorship, and nobody has proved it.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(5, 'Try one yourself') + `<div class="cols"><div class="col" style="width:580px"><div class="fig"></div></div><div class="col grow" style="gap:18px">
        ${card('Question', '<p>In the complete vacuum solution, Alice jumps in from the right, and Eve from the left. Can they meet? Can Eve visit Alice’s home?</p>')}
        <div data-s="1"><div data-at="1:0.54">${card('They can meet', '<p>inside the black hole, if both jump early enough.</p>', 'ok')}</div></div>
        <div data-s="1"><div data-at="1:0.65">${card('No way home', '<p>Every path from there ends on the singularity. No news gets out.</p>', 'bad')}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. In the complete vacuum solution, Alice jumps in from the right, and Eve from the left. Can they meet? And can Eve visit Alice’s home? Pause the video to try it.' },
      { anim: true, say: 'Draw a light ray inwards from each of them. If they start early enough, the two rays cross inside the black hole. Above the crossing, both can arrive, so they can meet there. But from there, every path ends on the singularity. Neither of them can go home, or send any news.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(6, 'Summary') + `<div class="cols"><div class="col" style="width:440px"><div class="fig"></div><div data-s="1" class="fig" style="margin-top:18px"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card">${M(R`\text{out: } \frac{dr}{d(ct^*)} = \frac{1 - r_s/r}{1 + r_s/r}, \qquad \text{in: } -1`, 24)}<p>Regular at ${m('r_s')}. Inside, ${m('r = 0')} lies in the future.</p></div>
        <div data-s="1" class="card"><p style="color:${C.ink}">Penrose diagram: light at 45°, infinity on the page.</p><p>Event horizon: needs the whole future.</p><p>Trapped surface: here and now.</p></div>
        <div data-s="2" class="card"><p style="color:${C.ink}">Trapped surface: some light ray ends (Penrose).</p><p data-at="2:0.52">Next: black holes that rotate.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. With good coordinates, nothing is singular at r s. The light cones tip over, and at the horizon their outer edge is vertical. Inside, r equals zero is a moment in the future.' },
      { anim: true, say: 'A Penrose diagram puts the whole spacetime on one page, with light at forty-five degrees. An event horizon depends on the whole future. A trapped surface can be found here and now.' },
      { anim: true, say: 'And with a trapped surface, Penrose’s theorem says that some light ray must come to an end, if its other assumptions hold. Real black holes rotate, and that is the next chapter. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/general-relativity/horizons'] = { scenes: SCENES, ...{"duration":512.367,"steps":[{"scene":0,"step":0,"start":0.0,"end":15.2333},{"scene":1,"step":0,"start":15.2333,"end":31.3667},{"scene":1,"step":1,"start":31.3667,"end":48.8},{"scene":1,"step":2,"start":48.8,"end":68.3},{"scene":2,"step":0,"start":68.3,"end":86.7333},{"scene":2,"step":1,"start":86.7333,"end":97.9},{"scene":3,"step":0,"start":97.9,"end":116.4},{"scene":3,"step":1,"start":116.4,"end":136.0667},{"scene":3,"step":2,"start":136.0667,"end":154.7},{"scene":4,"step":0,"start":154.7,"end":172.9333},{"scene":4,"step":1,"start":172.9333,"end":193.1667},{"scene":4,"step":2,"start":193.1667,"end":212.1333},{"scene":5,"step":0,"start":212.1333,"end":232.3333},{"scene":5,"step":1,"start":232.3333,"end":250.5333},{"scene":5,"step":2,"start":250.5333,"end":267.2},{"scene":6,"step":0,"start":267.2,"end":284.2},{"scene":6,"step":1,"start":284.2,"end":305.0333},{"scene":7,"step":0,"start":305.0333,"end":323.7333},{"scene":7,"step":1,"start":323.7333,"end":344.5},{"scene":7,"step":2,"start":344.5,"end":362.0},{"scene":8,"step":0,"start":362.0,"end":374.5333},{"scene":8,"step":1,"start":374.5333,"end":392.0333},{"scene":9,"step":0,"start":392.0333,"end":410.5333},{"scene":9,"step":1,"start":410.5333,"end":430.2667},{"scene":9,"step":2,"start":430.2667,"end":444.3},{"scene":10,"step":0,"start":444.3,"end":456.7667},{"scene":10,"step":1,"start":456.7667,"end":474.3},{"scene":11,"step":0,"start":474.3,"end":487.4},{"scene":11,"step":1,"start":487.4,"end":498.9},{"scene":11,"step":2,"start":498.9,"end":512.3667}],"cues":[[0.3,3.53,"A horizon is not a wall, and you cannot touch it."],[3.53,9.08,"It is a statement about light: which events can send news to the world outside, and which cannot."],[9.08,15.23,"In this class we follow light rays through the Schwarzschild spacetime, until we can draw all of it on one page."],[15.53,18.39,"Draw r to the right, and time upwards."],[18.39,22.26,"The edges of a light cone show where light can go along the radius."],[22.26,26.38,"With the Schwarzschild time t, the cones close near r s."],[26.38,29.02,"Falling light seems to need for ever."],[29.02,31.37,"But this is only a bad choice of time."],[31.67,34.59,"So choose a time that fits the falling light."],[34.59,40.12,"Add a function of r to c t, so that ingoing light always runs at forty-five degrees."],[40.12,42.55,"Now the cones do not close."],[42.55,45.19,"They tip over, towards the centre."],[45.19,48.8,"The metric is regular at r s, and light simply crosses it."],[49.1,51.21,"Carry one cone inwards."],[51.21,53.87,"Far away, it stands upright."],[53.87,59.07,"At r s, its outer edge is vertical: light sent outwards stays at r s."],[59.07,62.21,"Further in, both edges point to smaller r."],[62.21,64.62,"Nothing can leave its light cone."],[64.62,68.3,"So inside, everything must move inwards, even light."],[68.6,72.1,"Now follow whole light rays, computed from the metric."],[72.1,74.76,"All start outwards at the same moment."],[74.76,78.1,"From one and a half r s, the ray escapes."],[78.1,83.7,"From five per cent outside r s, it also escapes, but it is held back for a long time."],[83.7,86.73,"From five per cent inside, it falls to the centre."],[87.03,90.31,"Between them is the ray that stays at r s for ever."],[90.31,93.09,"The horizon is made of such rays."],[93.09,97.9,"It is a surface with one direction: you can cross it inwards, but never outwards."],[98.2,103.45,"A rocket holds Alice at two r s, outside the black hole in the centre of our galaxy."],[103.45,105.94,"She lets Bob fall from rest."],[105.94,110.51,"After one hundred and fifty-four seconds on his clock, he crosses the horizon."],[110.51,113.02,"He notices nothing special there."],[113.02,116.4,"Thirty-four seconds later, he is at r equals zero."],[116.7,120.85,"Every twenty-five seconds on his clock, Bob sends a flash to Alice."],[120.85,123.88,"She receives them with longer and longer gaps."],[123.88,127.23,"The sixth one arrives after more than five minutes."],[127.23,131.06,"The seventh never arrives, because he sends it from inside."],[131.06,133.6,"So Alice never sees him cross."],[133.6,136.07,"She sees his light grow redder and weaker."],[136.37,139.09,"Alice can also send messages to Bob."],[139.09,143.56,"Before one hundred and fifteen seconds on her clock, they reach him outside."],[143.56,148.14,"Until one hundred and twenty-eight seconds, they still reach him before the end."],[148.14,152.0,"A message from these last thirteen seconds finds him inside."],[152.0,154.7,"He receives it, but he cannot answer."],[155.0,159.21,"Can we draw a map where all radial light runs at forty-five degrees?"],[159.21,162.42,"Yes, with the coordinates of Kruskal and Szekeres."],[162.42,167.71,"They give new labels to the light rays, chosen so that the metric is regular at r s."],[167.71,170.56,"Curves of constant r become hyperbolas."],[170.56,172.93,"And the horizon is simply a light ray."],[173.23,176.87,"On the right is our outside, and above it the black hole."],[176.87,181.47,"A traveller crosses the horizon and ends on the red curve, r equals zero."],[181.47,184.11,"This is not like the centre of a star."],[184.11,188.2,"From every event in the black hole, both radial light rays end there."],[188.2,191.28,"So r equals zero is not a place."],[191.28,193.17,"It is a moment in the future."],[193.47,195.33,"The map continues."],[195.33,200.07,"The complete solution has a second outside, on the left, and a white hole below."],[200.07,204.66,"No signal goes from one outside to the other: it would have to be faster than light."],[204.66,206.98,"But this is an eternal vacuum."],[206.98,212.13,"A real black hole forms from a star, and then the left and the lower parts do not exist."],[212.43,215.51,"Next, we bring infinity onto the page."],[215.51,221.22,"Start with flat spacetime: r to the right, time upwards, and light at forty-five degrees."],[221.22,224.87,"Now replace the label of each light ray by its arctangent."],[224.87,227.85,"All of spacetime fits into a triangle."],[227.85,232.33,"Distances are wrong in this picture, but light still runs at forty-five degrees."],[232.63,234.88,"This is a Penrose diagram."],[234.88,238.67,"Each point stands for a sphere, and the left edge is the centre."],[238.67,241.9,"Bodies in free fall all end at the top corner."],[241.9,245.98,"Outgoing light ends on the upper edge, called future null infinity."],[245.98,250.53,"So to see who can reach infinity, we only draw lines at forty-five degrees."],[250.83,254.02,"Now do the same with the map of Kruskal and Szekeres."],[254.02,257.13,"The singularity becomes a horizontal line."],[257.13,260.72,"From an event outside, one light ray reaches infinity."],[260.72,264.4,"From an event inside, both rays end on the singularity."],[264.4,267.2,"The horizon is the border between the two."],[267.5,273.25,"Here is a black hole that forms from a star: a ball of dust, falling from rest at four r s."],[273.25,277.24,"The left edge is the centre of the star, until the singularity."],[277.24,280.53,"There is no second outside, and no white hole."],[280.53,284.2,"A traveller who falls in later still ends at r equals zero."],[284.5,286.72,"Where does the horizon begin?"],[286.72,290.7,"Take the light ray that ends exactly in the corner, and follow it back."],[290.7,293.63,"It enters the star, and reaches the centre."],[293.63,296.44,"There the horizon is born, as a point."],[296.44,300.44,"At this time, the surface of the star is still at two r s."],[300.44,305.03,"Then the horizon grows at the speed of light, until its radius is r s."],[305.33,307.44,"Now a strange example."],[307.44,309.67,"You float in empty space."],[309.67,314.8,"A thin shell of light comes from all sides, with the rest energy of four million Suns."],[314.8,319.04,"Inside the shell, spacetime is flat, by Birkhoff’s theorem."],[319.04,323.73,"You feel nothing, and you cannot know about the shell: no news travels faster than light."],[324.03,327.67,"Send a flash one hundred seconds before the shell arrives."],[327.67,331.06,"It meets the shell outside r s, and escapes."],[331.06,333.78,"Send one seventy seconds before."],[333.78,337.33,"It meets the shell inside r s, and falls back."],[337.33,339.88,"The limit is eighty-five seconds."],[339.88,344.5,"From then on, you are inside a black hole, and the spacetime around you is still flat."],[344.8,346.79,"So what is a black hole?"],[346.79,349.97,"All events from which no signal reaches infinity."],[349.97,352.43,"The event horizon is its boundary."],[352.43,355.45,"To find it, you must know the whole future."],[355.45,358.87,"It is a common mistake to think that a traveller would notice it."],[358.87,362.0,"No local experiment can find an event horizon."],[362.3,366.09,"Is there something that we can test here and now, without the future?"],[366.09,368.92,"Take a sphere that flashes at one moment."],[368.92,371.08,"Two wave fronts leave it."],[371.08,374.53,"Usually, the outer one grows, and the inner one shrinks."],[374.83,377.75,"Inside r s, both fronts shrink."],[377.75,381.66,"Even the front that starts outwards has a smaller and smaller area."],[381.66,384.48,"Such a closed surface is called trapped."],[384.48,388.8,"To find one, we only need the geometry near it, at one time."],[388.8,392.03,"In the flat space inside the shell, there are none."],[392.33,394.85,"What follows from a trapped surface?"],[394.85,399.7,"We assume the null energy condition: matter focuses light, and never spreads it."],[399.7,405.22,"So if a part of a wave front begins to shrink, it goes on shrinking, and matter makes this faster."],[405.22,410.53,"Neighbouring rays must meet after a finite distance lambda along the ray, if they go on that far."],[410.83,415.67,"In 1965, Roger Penrose proved a theorem with three assumptions."],[415.67,417.67,"Matter focuses light."],[417.67,421.43,"The data on one infinite space fix the whole spacetime."],[421.43,423.61,"And there is a trapped surface."],[423.61,428.23,"Then at least one light ray from this surface comes to an end at a finite lambda."],[428.23,430.27,"The theorem needs no symmetry."],[430.57,433.21,"But look at what the theorem does not say."],[433.21,436.46,"It does not say that the curvature becomes infinite there."],[436.46,439.88,"And it does not say that the end is hidden behind a horizon."],[439.88,444.3,"That is a conjecture, called cosmic censorship, and nobody has proved it."],[444.6,446.39,"Here is one for you."],[446.39,451.17,"In the complete vacuum solution, Alice jumps in from the right, and Eve from the left."],[451.17,452.63,"Can they meet?"],[452.63,454.92,"And can Eve visit Alice’s home?"],[454.92,456.77,"Pause the video to try it."],[457.07,459.79,"Draw a light ray inwards from each of them."],[459.79,464.12,"If they start early enough, the two rays cross inside the black hole."],[464.12,467.74,"Above the crossing, both can arrive, so they can meet there."],[467.74,470.95,"But from there, every path ends on the singularity."],[470.95,474.3,"Neither of them can go home, or send any news."],[474.6,476.17,"Let us sum up."],[476.17,479.81,"With good coordinates, nothing is singular at r s."],[479.81,484.13,"The light cones tip over, and at the horizon their outer edge is vertical."],[484.13,487.4,"Inside, r equals zero is a moment in the future."],[487.7,493.2,"A Penrose diagram puts the whole spacetime on one page, with light at forty-five degrees."],[493.2,496.24,"An event horizon depends on the whole future."],[496.24,498.9,"A trapped surface can be found here and now."],[499.2,505.76,"And with a trapped surface, Penrose’s theorem says that some light ray must come to an end, if its other assumptions hold."],[505.76,509.32,"Real black holes rotate, and that is the next chapter."],[509.32,511.1,"Thank you for watching."]]} };
})();
