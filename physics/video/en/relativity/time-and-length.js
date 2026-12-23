/* Made by /videos/classes/build.py from kit.js and scenes/physics/relativity/time-and-length.js: change those, not this file. */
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

/* Class for physics/relativity/time-and-length: the scenes, their narration and their drawings. GUIDE.md describes the conventions.
 * Colours: blue is what is at rest in S (lab, platform, Earth), orange what moves with S', yellow is light, green a proper time or a proper length.
 * Every movement is to scale: light has one speed in a picture, moving things are contracted, moving clocks are slowed, and clocks that are
 * synchronised in S' differ in S by v L0 / c^2. Every range of go() and seg() is the place of a phrase in work/…/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const LAB = C.b, MOV = C.o, LIGHT = C.y, OWN = C.g, NUM = 'font-weight="700" style="font-variant-numeric:tabular-nums"', BOLD = 'font-weight="700"';
const gam = b => 1 / Math.sqrt(1 - b * b), G = (f, s) => f <= 0.004 || !s ? '' : f >= 0.996 ? s : `<g opacity="${n2(f)}">${s}</g>`;
const box = (x, y, w, h, fill, extra = '') => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" fill="${fill}" ${extra}/>`;
/** A clock with one hand; `per` is the time of one turn, `txt` is written below it. */
function dial(x, y, r, v, c, { per = 12, txt, size = 24 } = {}) {
  let s = `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="#0f121a" stroke="${c}" stroke-width="4"/>`;
  for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; s += line(PX, x + 0.76 * r * Math.sin(a), y - 0.76 * r * Math.cos(a), x + 0.86 * r * Math.sin(a), y - 0.86 * r * Math.cos(a), '#5d6680', 2); }
  const a = TAU * v / per; s += line(PX, x, y, x + 0.66 * r * Math.sin(a), y - 0.66 * r * Math.cos(a), '#ffffff', 4) + dot(PX, x, y, '#ffffff', 4, '');
  return s + (txt === undefined ? '' : text(x, y + r + size + 2, txt, c, size, 'middle', NUM));
}
/** A flash: the star of an event. */
function burst(x, y, r, c = '#ffe9a3') { const q = []; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, s = k % 2 ? 0.36 * r : r; q.push([x + s * Math.sin(a), y - s * Math.cos(a)]); } return area(PX, q, c); }
/** A distance between x0 and x1 at the height y, with ends and a label above it. */
const span = (x0, x1, y, s, c, dy = -12, size = 25) => line(PX, x0, y, x1, y, c, 2.5) + line(PX, x0, y - 9, x0, y + 9, c, 2.5) + line(PX, x1, y - 9, x1, y + 9, c, 2.5) + mth((x0 + x1) / 2, y + dy, s, c, size);
const person = (x, y, c, h = 62) => dot(PX, x, y - h * 0.84, c, h * 0.16, '') + `<path d="M${n2(x - h * 0.2)} ${n2(y)} v${n2(-h * 0.36)} a${n2(h * 0.2)} ${n2(h * 0.24)} 0 0 1 ${n2(h * 0.4)} 0 v${n2(h * 0.36)} z" fill="${c}"/>`;

function drawTitle(root, step, u) {
  // rows of light clocks at 0, 0.4, 0.6, 0.8 and 0.9 c, contracted, slowed, and synchronised in their own frames
  const t = 15 * u + 3, c = 70, L = 86, own = 250; let o = '';
  [0, 0.4, 0.6, 0.8, 0.9].forEach((b, i) => {
    const g = gam(b), y = 144 * i + 115, w = 32 / g, at = 30 + b * c * t, up = s => { const q = (((s * c / (2 * L)) % 1) + 1) % 1; return y - L * (q < 0.5 ? 2 * q : 2 - 2 * q); };
    for (let n = Math.ceil((-150 - at) * g / own); n * own / g + at < 1330; n++) {
      const x = n * own / g + at, own0 = t / g - b * n * own / c, tr = []; for (let k = 0; k <= 26; k++) { const s = 1.7 * k / 26; tr.push([x - b * c * s, up(own0 - s / g)]); }
      o += path(PX, tr, LIGHT, 2, 'opacity="0.3"') + line(PX, x - w, y - L - 6, x + w, y - L - 6, i ? '#7a4a35' : '#33558a', 5) + line(PX, x - w, y + 6, x + w, y + 6, i ? '#7a4a35' : '#33558a', 5) + dot(PX, x, up(own0), LIGHT, 6, '');
    }
  });
  put(root, '.fig', svg(1280, 720, o, null));
}

/** One moving clock passes two clocks at rest. k goes from 0 to 1 between the two events; dir = -1 moves to the left. */
function passing(xa, xb, k, cm, cr, dir, { ym = 100, yr = 262, r = 42, rest = 1, floor = 338 } = {}) {
  const a = dir > 0 ? xa : xb, b = dir > 0 ? xb : xa, x = lerp(a, b, k); let o = line(PX, xa - 90, floor, xb + 90, floor, cr, 3);
  o += G(rest, dial(xa, yr, r, 5 * k, cr, { txt: fx(5 * k, 1) }) + dial(xb, yr, r, 5 * k, cr, { txt: fx(5 * k, 1) }));
  o += arrow(PX, x + dir * (r + 8), ym, x + dir * (r + 62), ym, cm, 4) + mth(x + dir * (r + 36), ym - 16, '/v/', cm, 24) + dial(x, ym, r, 4 * k, cm, { txt: fx(4 * k, 1) });
  return o;
}
function drawEvents(root, step, u) {
  const W = 1168, H = 370, old = step < 1 ? 1 : 1 - go(u, 0.01, 0.05); let o = '';
  if (old > 0) {
    const q = step < 1 ? u : 1, X = 130, Y = 318, ex = 780, ey = 150, S = go(q, 0.57, 0.62), P = go(q, 0.67, 0.71), x = X + 40 + 1100 * (q - 0.69), f = seg(q, 0.33, 0.37); let s = '';
    [[250, 90, 0.04], [520, 240, 0.075], [980, 110, 0.11], [360, 210, 0.145]].forEach(([a, b, t]) => { const g = seg(q, t, t + 0.05); if (g > 0) s += G(1 - g, burst(a, b, 12 + 26 * g)) + dot(PX, a, b, C.ink3, 4, ''); });
    s += G(S, arrow(PX, X, Y, 1130, Y, LAB, 3) + arrow(PX, X, Y, X, 60, LAB, 3) + mth(1130, Y - 16, '/x/', LAB, 24) + mth(X - 26, 78, '/S/', LAB, 34));
    s += G(P, arrow(PX, x, Y - 7, x + 330, Y - 7, MOV, 3) + arrow(PX, x, Y - 7, x, 60, MOV, 3) + mth(x + 28, 78, '/S/′', MOV, 34) + arrow(PX, x + 14, 200, x + 104, 200, MOV, 5) + mth(x + 58, 184, '/v/', MOV, 26));
    if (f > 0) s += G(1 - seg(q, 0.37, 0.44), burst(ex, ey, 20 + 60 * f)) + burst(ex, ey, 15) + G(go(q, 0.41, 0.45), text(ex + 28, ey + 8, 'one event', C.ink, 23, 'start'));
    o += G(old, s);
  }
  if (step > 0) {
    const A = 230, B = 830, first = u < 0.745, k = first ? seg(u, 0.07, 0.24) : seg(u, 0.79, 0.93), on = go(u, 0.03, 0.07) * (first ? 1 - go(u, 0.715, 0.745) : go(u, 0.745, 0.775)), rest = go(u, 0.7, 0.74), two = u > 0.93;
    o += G(go(u, 0.03, 0.07), line(PX, A - 90, 346, B + 90, 346, LAB, 3));
    o += G(rest, dial(A, 264, 42, first ? 0 : 5 * k, LAB, { txt: fx(first ? 0 : 5 * k, 1) }) + dial(B, 264, 42, first ? 0 : 5 * k, LAB, { txt: fx(first ? 0 : 5 * k, 1) }));
    const x = lerp(A, B, k); o += G(on, arrow(PX, x + 50, 84, x + 104, 84, MOV, 4) + mth(x + 78, 68, '/v/', MOV, 24) + dial(x, 84, 42, 4 * k, MOV, { txt: fx(4 * k, 1) }));
    [[A, 0.07, 'event 1'], [B, 0.24, 'event 2']].forEach(([a, t, s], i) => { const g = seg(u, t, t + 0.05), h = first ? 0 : seg(u, i ? 0.93 : 0.79, i ? 0.98 : 0.84); if (g > 0) o += G(1 - g, burst(a, 190, 20 + 44 * g)) + (h > 0 && h < 1 ? G(1 - h, burst(a, 190, 20 + 44 * h)) : '') + burst(a, 190, 12) + text(a + (i ? 26 : -26), 197, s, C.ink, 21, i ? 'start' : 'end'); });
    o += G(go(u, 0.44, 0.5), mth(1045, 92, 'Δ/τ/ = 4', OWN, 34) + text(1045, 122, 'one clock', C.ink2, 19)) + G(go(u, 0.93, 0.96), mth(1045, 270, 'Δ/t/ = 5', LAB, 34) + text(1045, 300, 'two clocks', C.ink2, 19));
  }
  put(root, '.fig', svg(W, H, o));
}

/** Two mirrors, L = 150 pixels apart; `s` is the time on the clock in units of L/c, `w` half the width of a mirror. */
const bounce = s => { const q = ((s / 2 % 1) + 1) % 1; return q < 0.5 ? 2 * q : 2 - 2 * q; };
const mirrors = (x, y, L, w, c) => line(PX, x - w, y - L - 9, x + w, y - L - 9, c, 7) + line(PX, x - w, y + 9, x + w, y + 9, c, 7);
function drawLight(root, step, u) {
  const L = 150, y = 222, x0 = 95; let o = '';
  // s is the time in S in units of L/c: a clock at rest needs 2 for a tick, the one at 0.6 c needs 2.5. Five ticks and four ticks take 10
  const s = step < 1 ? 10 * seg(u, 0.25, 1) : 10 * (u - 0.277) / 0.693, stop = Math.min(s, 10);
  o += mirrors(x0, y, L, 45, LAB) + line(PX, x0, y, x0, y - L, LIGHT, 2.5, 'opacity="0.4"') + dot(PX, x0, y - L * bounce(stop), LIGHT, 10, '');
  if (step < 1) {
    const a = go(u, 0.42, 0.48), b = go(u, 0.55, 0.6), d = go(u, 0.76, 0.82);
    o += G(a, line(PX, 190, y, 190, y - L, OWN, 2.5) + line(PX, 181, y, 199, y, OWN, 2.5) + line(PX, 181, y - L, 199, y - L, OWN, 2.5) + mth(214, y - L / 2 + 9, '/L/', OWN, 30, 'start'));
    o += G(b, text(640, 96, 'one tick: up and down', C.ink, 28)) + G(d, mth(640, 180, 'Δ/τ/ = 2/L/ ⁄ /c/', OWN, 46) + text(640, 230, 'in the rest frame of the clock', C.ink2, 21));
  } else {
    const c = L, f = go(s, -0.9, -0.3), X = t => 215 + 0.6 * c * t, z = [], now = Math.max(stop, -4);
    if (s > 0) { for (let k = 0; k * 1.25 < stop; k++) z.push([X(k * 1.25), y - L * (k % 2)]); z.push([X(stop), y - L * bounce(0.8 * stop)]); o += path(PX, z, LIGHT, 3, 'opacity="0.55"'); }
    o += G(f, mirrors(X(now), y, L, 36, MOV) + dot(PX, X(now), y - L * bounce(0.8 * now), LIGHT, 10, '')) + (s < 9.9 ? G(f, arrow(PX, X(now) + 48, y - L / 2, X(now) + 98, y - L / 2, MOV, 4)) : '');
    const n = Math.max(0, Math.floor(stop / 2 + 1e-9)), k = Math.max(0, Math.floor(stop / 2.5 + 1e-9)); say(root, '.rd-a', n); say(root, '.rd-b', k);
  }
  o += text(x0, 274, 'at rest', LAB, 21, 'middle', BOLD) + (step > 0 ? G(go(u, 0.24, 0.28), text(262, 274, 'moving at 0.6c', MOV, 21, 'middle', BOLD)) : '');
  o += step > 0 ? text(1148, 34, 'in the frame S', LAB, 21, 'end', BOLD) : ''; put(root, '.fig', svg(1168, 296, o));
}

function drawTriangle(root, step, u) {
  // one tick of the moving clock in S: half of it is a triangle with the sides 3, 4 and 5
  const L = 260, b = 195, y = 350, x = [85, 85 + b, 85 + 2 * b], r = step < 1 ? seg(u, 0.03, 0.2) : 1, f = (a, d = 0.05) => step > 0 ? 1 : go(u, a, a + d), n = step < 1 ? 0 : go(u, 0.76, 0.82); let o = '';
  x.forEach((q, i) => { o += G(i === 1 ? 1 : 0.45, mirrors(q, y, L, 42, MOV)); });
  const top = Math.min(1, 2 * r), dn = Math.max(0, 2 * r - 1), z = [[x[0], y], [lerp(x[0], x[1], top), y - L * top]]; if (dn > 0) z.push([lerp(x[1], x[2], dn), y - L + L * dn]);
  o += G(f(0.12), area(PX, [[x[0], y], [x[1], y], [x[1], y - L]], LIGHT, 'opacity="0.1"')) + path(PX, z, LIGHT, 3, 'opacity="0.55"');
  o += G(f(0.24), line(PX, x[1], y, x[1], y - L, OWN, 5) + mth(x[1] + 24, y - L / 2 + 10, '/L/', OWN, 30, 'start')) + G(f(0.42), line(PX, x[0], y, x[1], y, MOV, 5) + mth(x[0] + b / 2 + 4, y + 44, '/v/ Δ/t/ ⁄ 2', MOV, 28)) + G(f(0.68), line(PX, x[0], y, x[1], y - L, LIGHT, 5) + mth(x[0] + b / 2 - 26, y - L / 2 - 14, '/c/ Δ/t/ ⁄ 2', LIGHT, 28, 'end'));
  o += corner(PX, [x[1], y], [-1, 0], [0, -1], 18, C.ink2, 2) + dot(PX, ...z[z.length - 1], LIGHT, 10, '');
  o += G(n, mth(x[1] - 26, y - L / 2 + 40, '4', OWN, 34) + mth(x[0] + b / 2 + 14, y - 16, '3', MOV, 34) + mth(x[0] + b / 2 + 22, y - L / 2 + 22, '5', LIGHT, 34)) + G(step < 1 ? 0 : go(u, 0.87, 0.92), mth(424, y + 50, '/v/ = 0.6/c/:  /γ/ = 5 ⁄ 4', C.ink, 26));
  put(root, '.fig', svg(560, 430, o));
}

function drawGamma(root, step, u) {
  if (step > 0) {
    const ks = [seg(u, 0.3, 0.5), seg(u, 0.56, 0.78)]; root.querySelectorAll('.pair .fig').forEach((n, i) => { n.innerHTML = svg(566, 372, passing(130, 436, ks[i], i ? LAB : MOV, i ? MOV : LAB, i ? -1 : 1, { r: 40 })); }); return;
  }
  const p = plane(620, 450, [-0.09, 1.06], [-0.55, 5.4]), v = u < 0.34 ? 0.975 * seg(u, 0.08, 0.32) : u < 0.62 ? lerp(0.975, 0.8, go(u, 0.35, 0.44)) : lerp(0.8, 0, go(u, 0.62, 0.7)), g = gam(v), e = u >= 0.62 ? 1 - go(u, 0.62, 0.66) : go(u, 0.44, 0.5); let o = '';
  for (let k = 0; k <= 5; k++) o += line(p, 0, k, 1.03, k, k ? C.grid : '#4a5268', k ? 1 : 1.6) + (k ? text(p.X(0) - 12, p.Y(k) + 7, k, C.ink3, 19, 'end') : '');
  for (let k = 0; k <= 5; k++) o += line(p, k / 5, 0, k / 5, 5.2, k ? C.grid : '#4a5268', k ? 1 : 1.6) + text(p.X(k / 5), p.Y(0) + 26, (k / 5).toFixed(1), C.ink3, 19);
  o += line(p, 1, 0, 1, 5.4, C.y, 2, DASH) + curve(p, gam, 0, 0.982, C.acc, 4.5, 200) + mth(p.X(0) + 18, 32, '/γ/', C.acc, 30, 'start') + mth(p.X(0.9), p.Y(0) - 12, '/v/ ⁄ /c/', C.ink2, 24);
  o += G(e, line(p, 0.8, 0, 0.8, 5 / 3, C.ink2, 2, DASH) + line(p, 0, 5 / 3, 0.8, 5 / 3, C.ink2, 2, DASH) + mth(p.X(0.36), p.Y(5 / 3) - 14, '5 ⁄ 3', C.ink, 28)) + dot(p, v, g, '#ffffff', 10);
  put(root, '.plot .fig', svg(620, 450, o)); say(root, '.rd-v', v.toFixed(3)); say(root, '.rd-g', g.toFixed(2));
}

const MUON = { v: 0.8 * 299.792458, own: 2.2, t: 11 / 3, d: 0.8 * 299.792458 * 11 / 3 };   // metres per microsecond, microseconds, metres
const muon = (x, y, r = 17) => dot(PX, x, y, MOV, r, `stroke="${C.bg}" stroke-width="3"`) + mth(x, y + r * 0.42, '/μ/', '#0f121a', r * 1.45).replace('stroke="#131722" stroke-width="6" ', '');
/** Air between two heights in pixels, with a line for every 100 m of the Earth's ruler, and the ground below it. */
function air(w, h, top, ground, every, labels = true) {
  let o = box(0, Math.max(0, top), w, Math.max(0, ground - Math.max(0, top)), '#1a2947'); for (let k = 0; top + k * every < ground - 1; k++) { const y = top + k * every; if (y > -5) o += line(PX, 0, y, w, y, '#2b426f', 1.4) + (labels && k % 2 === 0 && y > 20 && y + 26 < ground ? text(14, y + 22, `${k * 100} m`, '#7f9bd0', 18, 'start') : ''); }
  return ground < h ? o + box(0, ground, w, h - ground, '#2b3a33') + line(PX, 0, ground, w, ground, '#5f8a70', 3) : o;
}
function drawMuon(root, step, u) {
  const W = 520, H = 540, top = 50, k = 0.5, g = top + MUON.d * k, X = 400, first = step < 1 && u < 0.68, run = step > 0 ? 1 : first ? seg(u, 0.47, 0.62) : seg(u, 0.73, 0.98), t = (first ? MUON.own : MUON.t) * run, y = top + MUON.v * t * k, lab = first ? t : 0.6 * t, y5 = top + MUON.v * MUON.own * k;
  const on = step > 0 ? 1 : first ? go(u, 0.05, 0.09) * (1 - go(u, 0.63, 0.67)) : go(u, 0.68, 0.72), red = step > 0 ? 1 : go(u, 0.58, 0.63); let o = air(W, H, top, g, 100 * k);
  if (step < 1 && u < 0.14) o += G(1 - seg(u, 0.08, 0.14), burst(X, top, 20 + 500 * Math.max(0, u - 0.05)));
  o += G(red, line(PX, 0, y5, W, y5, C.r, 2.5, DASH) + text(W - 16, y5 - 12, '528 m', C.r, 24, 'end', BOLD)) + (on > 0 && t > 0 ? G(on, line(PX, X, top, X, y, MOV, 3, 'opacity="0.6"')) : '');
  o += G(on, muon(X, y) + (run < 1 ? arrow(PX, X, y + 24, X, y + 72, MOV, 4) : '') + dial(X - 74, y < g - 40 ? y + 8 : g - 48, 28, lab, MOV, { per: 4 }) + text(X - 112, (y < g - 40 ? y : g - 56) + 16, fx(lab, 2) + ' µs', MOV, 23, 'end', NUM));
  o += G(step > 0 ? 1 : go(u, 0.69, 0.73), dial(66, g + 28, 21, first ? 0 : t, LAB, { per: 4 }) + text(100, g + 37, `Earth clocks: ${fx(first ? 0 : t, 2)} µs`, LAB, 23, 'start', NUM));
  if (run >= 1 && !first) o += burst(X, g, 24) + muon(X, g);
  put(root, '.fig', svg(W, H, o));
}

/** The two flashes: all lengths in units of half the platform distance, times in that unit over c. `f` is the frame: 0 platform, 1 train. */
const TR = { b: 0.6, g: 1.25, l: 290, x: 584 };
function bolt(x, y) { return path(PX, [[x + 22, 46], [x - 6, lerp(46, y, 0.5)], [x + 12, lerp(46, y, 0.54)], [x, y]], '#fff3c4', 5); }
function railway(f, t, { train = 1, M = 1, lamps = true } = {}) {
  const { b, g, l, x: x0 } = TR, tr = f ? 0 : b * t, half = f ? g : 1, mp = f ? -b * t : 0, ph = f ? 1 / g : 1, tF = f ? -b * g : 0, tB = f ? b * g : 0, xF = f ? g : 1, xB = -xF, X = x => x0 + l * x; let o = '';
  o += box(0, 262, 1168, 158, '#182440') + line(PX, 0, 262, 1168, 262, '#33558a', 3); for (let k = -14; k <= 14; k++) { const q = X(mp + k * 0.25 * ph); o += line(PX, q, 262, q, 272, '#33558a', 2); }
  [-1, 1].forEach(s => { const q = X(mp + s * ph); o += line(PX, q, 262, q, 300, LAB, 5); });
  if (train > 0) {
    const a = X(tr - half), w = 2 * half * l; let s = box(a, 128, w, 104, '#3a2a26', `rx="12" stroke="${MOV}" stroke-width="3"`); for (let k = 0; k < 10; k++) if (k !== 4 && k !== 5) s += box(a + w * (0.03 + 0.095 * k + (k > 5 ? 0.02 : 0)), 148, w * 0.07, 34, '#1b2131', 'rx="4"'); for (const k of [0.1, 0.2, 0.8, 0.9]) s += `<ellipse cx="${n2(a + w * k)}" cy="244" rx="${n2(14 * (f ? 1 : 1 / g))}" ry="14" fill="#0f121a" stroke="${MOV}" stroke-width="3"/>`;
    o += G(train, s + person(X(tr), 230, MOV, 62) + mth(X(tr) + 34, 222, '/M/′', MOV, 25));
  }
  if (M > 0) o += G(M, person(X(mp), 400, LAB, 68) + mth(X(mp) + 34, 396, '/M/', LAB, 27));
  // the strokes, their marks and their light: one speed c in both frames
  [[1, tF, xF], [-1, tB, xB]].forEach(([s, ts, xs]) => {
    const d = t - ts; if (d < 0) return; o += G(1 - seg(d, 0.12, 0.4), bolt(X(xs), 128) + burst(X(xs), 250, 34)) + burst(X(mp + s * ph), 282, 11) + (train > 0 ? G(train, burst(X(tr + s * half), 140, 11)) : '');
    [-1, 1].forEach(w => { const q = X(xs + w * d); if (q > -10 && q < 1178) o += G(w !== -s ? 0.25 : train > 0 ? 1 : 1 - 0.8 * seg(d, 1.02, 1.25), line(PX, q, 104, q, 408, LIGHT, 5) + area(PX, [[q + w * 16, 116], [q, 107], [q, 125]], LIGHT) + area(PX, [[q + w * 16, 396], [q, 387], [q, 405]], LIGHT)); });
  });
  if (lamps) {
    const lamp = (x, y, on) => `<circle cx="${n2(x)}" cy="${y}" r="9" fill="${on ? LIGHT : '#1b2131'}" stroke="${on ? '#fff3c4' : C.ink3}" stroke-width="2.5"/>`;
    // M meets both at t = 1; M' meets the front flash at 1/(1 + b) and the rear one at 1/(1 - b), in her own frame earlier by the factor g
    const both = f ? g : 1, fr = f ? 1 / (1 + b) / g : 1 / (1 + b), re = f ? 1 / (1 - b) / g : 1 / (1 - b); if (M > 0) o += G(M, lamp(X(mp) - 13, 314, t >= both - 1e-9) + lamp(X(mp) + 13, 314, t >= both - 1e-9));
    if (train > 0) o += G(train, lamp(X(tr) - 13, 150, t >= re) + lamp(X(tr) + 13, 150, t >= fr));
  }
  return o + text(20, 34, f ? 'in the frame of the train, S′' : 'in the frame of the platform, S', f ? MOV : LAB, 23, 'start', BOLD);
}
function drawTrain(root, step, u) {
  let o = ''; const t1 = v => (v - 0.2) / 0.56, t2 = v => -0.967 + 3.26 * v;
  if (step < 1) {
    const M = go(u, 0.46, 0.52), a = u < 0.44; o = railway(0, a ? (u - 0.08) / 0.15 : (u - 0.71) / 0.15, { train: 0, M });
    if (a && u > 0.4) o = G(1 - seg(u, 0.4, 0.44), o) + G(seg(u, 0.4, 0.44), railway(0, -1, { train: 0, M: 0 }));
    o += G(go(u, 0.54, 0.6), span(TR.x - TR.l, TR.x - 60, 344, 'same distance', C.ink2, -14, 23) + span(TR.x + 60, TR.x + TR.l, 344, 'same distance', C.ink2, -14, 23));
  } else if (step < 2) { const f = go(u, 0, 0.05); o = G(1 - f, railway(0, 0.29 / 0.15, { train: 0 })) + G(f, railway(0, t1(u))); }
  else { const f = go(u, 0, 0.05); o = G(1 - f, railway(0, t1(1))) + G(f, railway(1, t2(u))); }
  put(root, '.fig', svg(1168, 420, o));
}

function drawGap(root, step, u) {
  // S clocks (blue) in one row, S' clocks (orange) above them, at one time t of S. Unit: one microsecond, or the way of light in it
  const px = 190, X = x => 584 + px * x, b = 0.6, g = 1.25; let o = '';
  if (step < 2) {
    const t = step < 1 ? -1.6 * (1 - seg(u, 0.02, 0.2)) : 2 * seg(u, 0.08, 0.95), more = step < 1 ? 0 : go(u, 0.03, 0.1), s1 = step < 1 ? go(u, 0.76, 0.81) : 1, own = (n, t) => t / g - b * g * (n + 1);   // clock n is at x = n when t = 0
    o += line(PX, 0, 322, 1168, 322, LAB, 3) + text(20, 34, step < 1 ? 'the frame S, at one time t' : 'the frame S: the orange clocks move at 0.6c', LAB, 22, 'start', BOLD);
    [-2, -1, 0, 1, 2].forEach(n => { o += G(Math.abs(n) === 1 ? 1 : more, dial(X(n), 246, 34, t, LAB, { per: 4, txt: fx(t, 2), size: 22 })); });
    for (let n = -4; n <= 2; n++) { const x = X(n + b * t); if (x > -60 && x < 1230) o += G((Math.abs(n) === 1 ? 1 : more) * s1, dial(x, 104, 34, own(n, t), MOV, { per: 4, txt: fx(own(n, t), 2), size: 22 })); }
    if (step < 1) { const f = seg(u, 0.2, 0.27); if (f > 0 && f < 1) o += G(1 - f, burst(X(-1), 184, 18 + 46 * f) + burst(X(1), 184, 18 + 46 * f)); if (u >= 0.2) o += burst(X(-1), 184, 12) + burst(X(1), 184, 12); o += G(go(u, 0.59, 0.64), span(X(-1) + 60, X(1) - 60, 246, 'light needs 2.00 µs', LIGHT, -16, 24)) + G(s1, arrow(PX, X(1 + b * t) + 48, 104, X(1 + b * t) + 104, 104, MOV, 4) + mth(X(1 + b * t) + 76, 88, '/v/', MOV, 24)); }
    else { const n = -1, f = go(u, 0.53, 0.58), x0 = X(n + b * t), x1 = X(n + 1 + b * t); o += G(1 - go(u, 0, 0.05), burst(X(-1), 184, 12) + burst(X(1), 184, 12) + arrow(PX, X(1) + 48, 104, X(1) + 104, 104, MOV, 4) + mth(X(1) + 76, 88, '/v/', MOV, 24) + span(X(-1) + 60, X(1) - 60, 246, 'light needs 2.00 µs', LIGHT, -16, 24)) + G(f, mth((x0 + x1) / 2, 98, '0.75', OWN, 27) + mth((x0 + x1) / 2, 126, 'behind', OWN, 21)); }
    put(root, '.row .fig', svg(1168, 330, o)); return;
  }
  // the time between two events in every frame, for one pair that light can connect and for one that it cannot
  const p = plane(620, 440, [-1.12, 1.12], [-3.6, 6.2]), A = v => gam(v) * (2 - v), B = v => gam(v) * (1 - 2 * v), sweep = (a, b) => -0.93 + 1.86 * lerp(seg(u, a, b), go(u, a, b), 0.6), va = sweep(0.34, 0.66), vb = sweep(0.72, 0.95), fb = go(u, 0.7, 0.74);
  for (let k = -3; k <= 6; k++) o += line(p, -1.02, k, 1.02, k, k ? C.grid : '#8b93a8', k ? 1 : 2) + (k % 2 === 0 ? text(p.X(-1.03) - 4, p.Y(k) + 6, minus(k), C.ink3, 18, 'end') : '');
  [-1, -0.5, 0, 0.5, 1].forEach(k => { o += line(p, k, -3.2, k, 6.2, C.grid, 1) + text(p.X(k), 432, minus(k), C.ink3, 18); }); o += mth(p.X(0.77), 420, '/v/ ⁄ /c/', C.ink2, 23) + mth(p.X(-0.6), 34, 'Δ/t/′ in µs', C.ink2, 23, 'start');
  o += curve(p, A, -0.95, 0.985, OWN, 4.5, 160) + G(fb, curve(p, B, -0.92, 0.95, C.acc, 4.5, 160)) + dot(p, u < 0.3 ? 0 : va, A(u < 0.3 ? 0 : va), OWN, 10) + (fb > 0 ? G(fb, dot(p, vb, B(vb), C.acc, 10)) : '');
  put(root, '.order .fig', svg(620, 440, o));
}

const ROD = { px: 250, x: 330, y: 92, h: 40 };
function ruler(x0, y) { let o = line(PX, 0, y, 1168, y, LAB, 3); for (let k = -8; k < 18; k++) { const x = x0 + k * ROD.px / 4; if (x > 0 && x < 1168) o += line(PX, x, y, x, y + (k % 4 ? 10 : 20), LAB, 2.5) + (k % 4 ? '' : text(x, y + 44, k / 4 < 0 ? minus(k / 4) : `${k / 4} m`, LAB, 20)); } return o; }
const rod = (x, y, len0, c = MOV, op = 1) => box(x, y, len0 * ROD.px, ROD.h, c, `rx="5" opacity="${op}"`) + line(PX, x + 3, y, x + 3, y + ROD.h, '#ffffff', 5) + line(PX, x + len0 * ROD.px - 3, y, x + len0 * ROD.px - 3, y + ROD.h, '#ffffff', 5);
const mark = (x, c, s, y0 = 92, y1 = 226) => line(PX, x, y0, x, y1, c, 2.5, DASH) + area(PX, [[x, y1], [x - 9, y1 - 15], [x + 9, y1 - 15]], c) + (s ? mth(x + 10, y1 - 22, s, c, 25, 'start') : '');
function drawLength(root, step, u) {
  const { px, x: x0, y, h } = ROD, L0 = 2, L = 1.2; let o = '';
  const rest = q => rod(x0, y, L0, OWN) + ruler(x0, 226) + G(go(q, 0.36, 0.42), span(x0, x0 + L0 * px, 58, '/L/_{0} = 2.00 m', OWN)) + G(go(q, 0.7, 0.73), mark(x0, C.ink, '/t/_{1}', y + h)) + G(go(q, 0.88, 0.91), mark(x0 + L0 * px, C.ink, '/t/_{2}', y + h)) + text(20, 34, 'rest frame of the rod', OWN, 22, 'start', BOLD);
  const marks = q => [[0.3, C.r, 'rear', 1 - go(q, 0.75, 0.8)], [0.42, C.r, 'front', 1 - go(q, 0.75, 0.8)], [0.88, OWN, 'both ends', 1]];
  const move = q => {
    // two rods, one behind the other, at 1250 pixels per step; the first is marked at two times, the second at one time
    const a = x0 + 1250 * (q - 0.3), b = a - 1250 * 0.58, bad = 1 - go(q, 0.75, 0.8), xf = x0 + 1250 * 0.12 + L * px; let s = ruler(x0, 226) + text(20, 34, 'frame S: the rod moves at 0.8c', LAB, 22, 'start', BOLD);
    [a, b].forEach(r => { if (r > -320 && r < 1180) s += rod(r, y, L) + arrow(PX, r + L * px + 8, y + h / 2, r + L * px + 62, y + h / 2, MOV, 4); });
    if (q > 0.3) s += G(bad, mark(x0, C.r, '/t/_{1}') + G(1 - seg(q, 0.3, 0.34), burst(x0, y + h, 26)) + (q > 0.42 ? mark(xf, C.r, '/t/_{2}') + G(1 - seg(q, 0.42, 0.46), burst(xf, y + h, 26)) : '')) + G(bad * go(q, 0.5, 0.55), span(x0, xf, 174, '1.80 m: not a length', C.r, -10, 24));
    if (q > 0.88) s += mark(x0, OWN, '/t/') + mark(x0 + L * px, OWN, '/t/') + G(1 - seg(q, 0.88, 0.94), burst(x0, y + h, 26) + burst(x0 + L * px, y + h, 26)) + G(go(q, 0.89, 0.93), span(x0, x0 + L * px, 182, '/L/', OWN, -10, 27));
    return s;
  };
  // the times at which the ends are marked
  const tx = q => 360 + 560 * q, when = (now, list) => line(PX, 340, 312, 940, 312, C.ink3, 2.5) + area(PX, [[954, 312], [938, 306], [938, 318]], C.ink3) + text(322, 319, 'time', C.ink2, 21, 'end') + list.map(([q, c, n, f]) => now >= q && f > 0 ? G(f, line(PX, tx(q), 300, tx(q), 324, c, 6) + text(tx(q), 346, n, c, 20)) : '').join('') + line(PX, tx(now), 298, tx(now), 326, '#ffffff', 2.5);
  if (step < 1) o = rest(u) + when(u, [[0.7, C.ink, 'rear', 1], [0.88, C.ink, 'front', 1]]); else if (step < 2) { const f = go(u, 0, 0.04); o = G(1 - f, rest(1) + when(1, [[0.7, C.ink, 'rear', 1], [0.88, C.ink, 'front', 1]])) + G(f, move(u) + when(u, marks(u))); }
  else {
    const f = go(u, 0, 0.05), k = go(u, 0.56, 0.62), z = go(u, 0.85, 0.9);
    o = when(1, marks(1)) + G(1 - f, move(1)) + G(f, ruler(x0, 226) + text(20, 34, 'frame S, at one time t', LAB, 22, 'start', BOLD) + rod(x0, 118, L) + arrow(PX, x0 + L * px + 8, 138, x0 + L * px + 62, 138, MOV, 4) + mark(x0, OWN, '', 118) + mark(x0 + L * px, OWN, '', 118) + span(x0, x0 + L * px, 190, k > 0.5 ? '/L/ = 1.20 m' : '/L/', OWN, -8, 25));
    o += G(k, rod(x0, 52, L0, '#5d6680') + text(x0 + L0 * px + 16, 79, 'at rest: 2.00 m', C.ink2, 22, 'start')) + G(z, line(PX, x0 - 60, 52, x0 - 8, 52, C.ink2, 2, DASH) + line(PX, x0 - 60, 92, x0 - 8, 92, C.ink2, 2, DASH) + line(PX, x0 - 60, 118, x0 - 8, 118, C.ink2, 2, DASH) + line(PX, x0 - 60, 158, x0 - 8, 158, C.ink2, 2, DASH) + text(x0 - 72, 112, 'same height', C.ink2, 21, 'end'));
  }
  put(root, '.fig', svg(1168, 352, o));
}

function drawMuonFrame(root, step, u) {
  // the same scale and the same speed in both pictures; the air of 879 m is 528 m deep in the frame of the muon
  const W = 380, H = 480, k = 0.44, r = 0.07, tA = MUON.t * seg(u, 0.13, 0.13 + MUON.t * r), tB = MUON.own * seg(u, 0.5, 0.5 + MUON.own * r), top = 46, g = top + MUON.d * k, X = 190, y = top + MUON.v * tA * k, m0 = 236, rise = MUON.v * tB * k, on = go(u, 0.36, 0.42);
  const deep = (y0, y1, s, c) => line(PX, 340, y0, 340, y1, c, 2.5) + line(PX, 331, y0, 349, y0, c, 2.5) + line(PX, 331, y1, 349, y1, c, 2.5) + text(328, clamp((y0 + y1) / 2, 60, 440) + 8, s, C.ink, 24, 'end', BOLD);
  let a = air(W, H, top, g, 100 * k) + line(PX, X, top, X, y, MOV, 3, 'opacity="0.6"') + (tA < MUON.t ? arrow(PX, X, y + 22, X, y + 66, MOV, 4) : burst(X, g, 24)) + muon(X, y) + text(W - 14, 30, `t = ${fx(tA, 2)} µs`, LAB, 23, 'end', NUM) + G(go(u, 0.2, 0.25), deep(top, g, '879 m', LAB));
  let b = air(W, H, m0 - rise, m0 + MUON.d * 0.6 * k - rise, 100 * k * 0.6) + (tB < MUON.own ? [60, 120, 250, 300].map(x => arrow(PX, x, 470, x, 430, LAB, 4)).join('') : burst(X, m0, 24)) + muon(X, m0) + text(306, 34, `t′ = ${fx(tB, 2)} µs`, MOV, 23, 'end', NUM) + G(go(u, 0.56, 0.6), deep(m0 - rise, m0 + MUON.d * 0.6 * k - rise, '528 m', LAB));
  figs(root, svg(W, H, a), svg(W, H, G(on, b)));
}

function drawBarn(root, step, u) {
  // barn 8 m, pole 10 m, v = 0.8 c; both doors are closed for |t| < 0.75 m/c and moving until 1.15 m/c, in the frame of the barn
  const px = 44, b = 0.8, g = 5 / 3, X = x => 584 + px * x, shut = t => 1 - ease(seg(Math.abs(t), 0.75, 1.15));
  const view = (f, t) => {
    const cx = f ? -b * t : 0, half = f ? 4 / g : 4, pc = f ? 0 : b * t, ph = f ? 5 : 3, bar = px * 0.5, tx = q => 560 + 25 * q; let o = '';
    const a = X(cx - half), w = 2 * half * px; o += line(PX, 0, 262, 1168, 262, C.ink3, 2.5) + box(a, 62, w, 200, LAB, 'opacity="0.12"') + area(PX, [[a - 14, 66], [a + w / 2, 26], [a + w + 14, 66]], '#2c4a7a') + line(PX, a, 66, a + w, 66, LAB, 5);
    o += box(X(pc - ph), 176, 2 * ph * px, 13, MOV, 'rx="6"') + line(PX, X(pc - ph) + 3, 172, X(pc - ph) + 3, 193, '#ffffff', 4) + line(PX, X(pc + ph) - 3, 172, X(pc + ph) - 3, 193, '#ffffff', 4);
    [-1, 1].forEach(s => { const q = X(cx + s * half), z = shut(f ? t / g + s * 4 * b : t); o += line(PX, q, 66, q, 66 + 28 + 168 * z, z > 0.98 ? C.r : LAB, 9); });
    if (f) o += mth(584, 214, 'pole 10 m', MOV, 24) + mth(clamp(X(cx), 100, 1070), 18, 'barn 4.8 m', LAB, 24); else o += mth(X(0), 18, 'barn 8 m', LAB, 24) + mth(clamp(X(pc), 80, 1080), 214, 'pole 6 m', MOV, 24);
    // the times at which each door is closed, in this frame
    o += line(PX, 250, 402, 866, 402, '#5d6680', 2) + area(PX, [[880, 402], [864, 396], [864, 408]], '#5d6680') + text(892, 409, f ? 'time in the frame of the pole' : 'time in the frame of the barn', C.ink2, 19, 'start');
    [[1, 326, 'far door'], [-1, 366, 'near door']].forEach(([s, y, n]) => { const c = f ? -s * 4 * b * g : 0, h = 0.95 * (f ? g : 1); o += text(236, y + 7, n, C.ink2, 21, 'end') + line(PX, 250, y, 870, y, '#2a3040', 12); const e = clamp(t, c - h, c + h); if (t > c - h) o += line(PX, tx(c - h), y, tx(e), y, C.r, 14); });
    o += line(PX, 900, 346, 930, 346, C.r, 14) + text(948, 353, 'door closed', C.ink2, 21, 'start'); const q = clamp(tx(t), 250, 870); return o + line(PX, q, 306, q, 402, '#ffffff', 2.5);
  };
  const t0 = v => 20 * (v - 0.84), t1 = v => -5.33 + 35.5 * (v - 0.5), f = go(u, 0, 0.05);
  put(root, '.fig', svg(1168, 424, step < 1 ? view(0, t0(u)) : G(1 - f, view(0, t0(1))) + G(f, view(1, t1(u)))));
}

function drawTwins(root, step, u) {
  const k = 45, X0 = 120, Y0 = 494, P = (x, t) => [X0 + k * x, Y0 - k * t], t = step > 0 ? 10 : u < 0.45 ? 5 * seg(u, 0.3, 0.45) : 5 + 5 * seg(u, 0.46, 0.61), far = s => 0.8 * (s < 5 ? s : 10 - s), a = step < 1 ? 0 : go(u, 0.33, 0.38), b = step < 1 ? 0 : go(u, 0.5, 0.55); let o = '';
  for (let i = 0; i <= 10; i++) o += line(PX, X0, Y0 - k * i, 440, Y0 - k * i, C.grid, 1); for (let i = 0; i <= 7; i++) o += line(PX, X0 + k * i, Y0, X0 + k * i, 44, C.grid, 1);
  o += line(PX, X0, Y0, 440, Y0, '#4a5268', 1.6) + mth(178, 32, '/t/ in years, in his frame', C.ink2, 22, 'start') + text(X0 + 4 * k, 520, '4 light-years', C.ink2, 19) + line(PX, X0 + 4 * k, Y0, X0 + 4 * k, 44, C.ink3, 1.6, DASH) + line(PX, ...P(0, 0), ...P(6.9, 6.9), LIGHT, 2, DASH + ' opacity="0.6"') + text(P(6.4, 6)[0], P(6.4, 6)[1] + 24, 'light', LIGHT, 20);
  const legs = [[P(0, 0), P(4, 5)], [P(4, 5), P(0, 10)]], c2 = C.acc;
  o += line(PX, ...P(0, 0), ...P(0, t), LAB, 6) + path(PX, t < 5 ? [P(0, 0), P(far(t), t)] : [P(0, 0), P(4, 5), P(far(t), t)], MOV, 6);
  if (b > 0) o += G(b, line(PX, ...legs[1][0], ...legs[1][1], c2, 6) + dot(PX, ...legs[1][0], '#ffffff', 8, ''));
  for (let i = 0; i <= 10; i++) if (i <= t + 1e-9) { const q = P(0, i); o += line(PX, q[0] - 8, q[1], q[0] + 8, q[1], '#ffffff', 3) + text(q[0] - 18, q[1] + 7, i, LAB, 20, 'end', NUM); }
  for (let i = 1; i <= 6; i++) if (i * 5 / 3 <= t + 1e-9) { const q = P(far(i * 5 / 3), i * 5 / 3), d = unit(i <= 3 ? [5, 4] : [5, -4]); o += line(PX, q[0] - 8 * d[0], q[1] - 8 * d[1], q[0] + 8 * d[0], q[1] + 8 * d[1], '#ffffff', 3) + (i < 6 ? text(q[0] + (i === 3 ? 22 : 18), q[1] + (i < 3 ? 22 : i === 3 ? 7 : -4), i, i > 3 && b > 0.5 ? c2 : MOV, 20, 'start', NUM) : text(q[0] + 18, q[1] - 6, 6, b > 0.5 ? c2 : MOV, 20, 'start', NUM)); }
  o += dot(PX, ...P(0, t), LAB, 9) + dot(PX, ...P(far(t), t), MOV, 9);
  o += G(a, text(40, 262, 'one', LAB, 21, 'middle', BOLD) + text(40, 288, 'frame', LAB, 21, 'middle', BOLD)) + G(b, text(314, 420, 'frame 1: out', MOV, 22, 'start', BOLD) + text(314, 118, 'frame 2: back', c2, 22, 'start', BOLD));
  put(root, '.fig', svg(470, 534, o)); say(root, '.rd-h', fx(t, 1)); say(root, '.rd-s', fx(0.6 * t, 1));
}

function drawSeeing(root, step, u) {
  // the clock ticks every 1.25 in S, and its flashes arrive every 0.5; one unit of time is one tick on its own dial
  const px = 170, b = 0.6, t = 8.95 * seg(u, 0.17, 0.95), x0 = 90, eye = 1090, y = 96, x = s => x0 + b * px * s, T0 = 300, q = 92; let o = '';
  const xc = x(t); o += line(PX, 0, 176, 1168, 176, LAB, 3) + `<path d="M${eye - 36} ${y} q36 -40 72 0 q-36 40 -72 0 z" fill="#0f121a" stroke="${LAB}" stroke-width="4"/>` + dot(PX, eye, y, LAB, 11, '') + text(eye, 156, 'you', LAB, 21, 'middle', BOLD);
  for (let k = 0; k <= 7; k++) { const s = 1.25 * k; if (t < s) continue; const f = x(s) + px * (t - s); if (f < eye - 38) o += line(PX, f, y - 26, f, y + 26, LIGHT, 5) + area(PX, [[f + 14, y], [f, y - 9], [f, y + 9]], LIGHT); if (t - s < 0.25) o += G(1 - (t - s) / 0.25, burst(x(s) + 32, y, 26)); }
  o += dial(xc, y, 34, 0.8 * t, MOV, { per: 12 }) + text(xc, 156, fx(0.8 * t, 1), MOV, 23, 'middle', NUM);
  [['flashes sent', 226, 0, 1.25, LIGHT, 'one every 1.25'], ['flashes received', 286, (eye - x0) / px, 0.5, LAB, 'one every 0.50']].forEach(([n, h, s0, d, c, w]) => { o += text(T0 - 24, h + 7, n, C.ink, 22, 'end') + line(PX, T0, h, T0 + 9.2 * q, h, '#39415a', 3); for (let k = 0; k <= 7; k++) if (t >= s0 + k * d) o += line(PX, T0 + q * (s0 + k * d), h - 15, T0 + q * (s0 + k * d), h + 15, c, 6); });
  o += area(PX, [[T0 + 9.2 * q + 14, 286], [T0 + 9.2 * q, 279], [T0 + 9.2 * q, 293]], '#39415a') + area(PX, [[T0 + 9.2 * q + 14, 226], [T0 + 9.2 * q, 219], [T0 + 9.2 * q, 233]], '#39415a') + text(T0 + 4.6 * q, 326, 'time in your frame', C.ink3, 19);
  put(root, '.fig', svg(1168, 340, o));
}

function drawFlight(root, step, u) {
  // above: the frame of the Earth, 6 light-years. Below: the frame of the ship, 4.8 light-years. The same scale and the same speed 0.6 c; what moves is contracted to 0.8
  const k = 130, r = 0.042, tE = step < 1 ? 0 : 10 * seg(u, 0.02, 0.02 + 10 * r), tS = step < 1 ? 0 : 8 * seg(u, 0.6, 0.6 + 8 * r), two = step < 1 ? 0 : go(u, 0.55, 0.6), E = (x, y, w = 20) => `<ellipse cx="${n2(x)}" cy="${y}" rx="${w}" ry="20" fill="${LAB}"/>` + text(x - 48, y + 7, 'Earth', LAB, 21, 'end'), S = (x, y) => burst(x, y, 24, '#ffe9a3') + text(x + 38, y + 7, 'star', '#ffe9a3', 21, 'start');
  const ship = (x, y) => area(PX, [[x + 32, y], [x + 8, y - 12], [x - 24, y - 12], [x - 24, y + 12], [x + 8, y + 12]], MOV) + area(PX, [[x - 24, y - 12], [x - 38, y - 20], [x - 38, y + 20], [x - 24, y + 12]], '#a85a34');
  const xe = 190, xs = xe + 6 * k, x = xe + 0.6 * k * tE; let o = text(20, 32, 'frame of the Earth', LAB, 21, 'start', BOLD) + E(xe, 74) + S(xs, 74) + span(xe, xs, 112, '6 light-years', LAB, 26, 23) + `<g transform="translate(${n2(x)} 74) scale(0.8 1)">${ship(0, 0)}</g>` + text(900, 32, `ship's clock: ${fx(0.8 * tE, 1)} y`, MOV, 22, 'start', NUM) + text(860, 32, `Earth clocks: ${fx(tE, 1)} y`, LAB, 22, 'end', NUM);
  if (two > 0) { const X = 380, e = X - 0.6 * k * tS, s = e + 4.8 * k; o += G(two, line(PX, 0, 154, 1168, 154, '#2a3040', 2) + text(20, 186, 'frame of the ship', MOV, 21, 'start', BOLD) + (e > -60 ? E(e, 228, 16) : '') + S(s, 228) + span(e, s, 266, '', MOV) + mth(Math.max(100, (e + s) / 2), 292, '4.8 light-years', MOV, 23) + ship(X, 228) + text(900, 186, `ship's clock: ${fx(tS, 1)} y`, MOV, 22, 'start', NUM)); }
  put(root, '.fig', svg(1168, 306, o));
}

// what is said, step by step
const SAY = {
  title: [
    'Welcome to this class on time, length and simultaneity. A moving clock runs slow, and a moving rod is short. Both follow from one fact: light has the same speed in every inertial frame. But slow and short compared with what?',
  ],
  events: [
    'Physics starts from events. An event has one place and one instant, like this flash. We describe it in two inertial frames. S is the lab. S prime moves along the x axis of S, at a constant speed v, less than c.',
    'Now take two events on a clock that moves with S prime. This one clock is present at both. The time it records is the proper time, delta tau. In S, the events are at different places, so we need two synchronised clocks. And they say that more time has passed.',
  ],
  lightclock: [
    'To see why, we build a simple clock. A pulse of light runs between two mirrors, a distance L apart. One trip up and down is one tick. In the rest frame of the clock, it takes two L over c.',
    'Now a second clock of the same kind moves past at zero point six c. In the lab, its light takes a longer, slanted path. But its speed is still c, so each tick takes longer. When the clock at rest has made five ticks, the moving clock has made only four.',
  ],
  triangle: [
    'Half a tick gives us a right triangle. One side is L. The second is how far the clock moves, v times half of delta t. And the long side is the path of the light, c times half of delta t. Pythagoras gives this equation.',
    'In the rest frame, L is c times half of delta tau. Put it in, solve for delta t, and we find: delta t equals gamma times delta tau. For our clock, the triangle has the sides three, four and five, and gamma is five quarters.',
  ],
  gamma: [
    'Gamma is one at rest, and it grows without limit as v comes close to c. At eight tenths of c, it is exactly five thirds. But at thirty metres per second, two clocks differ by less than one trillionth of a second in a minute.',
    'So moving clocks run slow. But read this with care. On the left, in S, one moving clock passes two clocks of the lab. On the right, in S prime, a lab clock is the moving one, and there it runs slow. Both are true, because they compare different events.',
  ],
  muon: [
    'A muon is created high in the air, and flies down at eight tenths of c. In its rest frame, it lives two point two microseconds. In that time, it would cover only five hundred and twenty-eight metres. But in the Earth frame it lives gamma times longer, and covers eight hundred and seventy-nine metres, down to the ground.',
    'But now ask the muon. In its own frame it is at rest, and it lives only two point two microseconds. How can the ground reach it in time? To answer that, we must know what we mean by: at the same time.',
  ],
  train: [
    'When do two distant events happen at the same time? Einstein\'s rule uses light. Stand at rest, halfway between the two places. If the two flashes reach you together, the events were simultaneous in your frame.',
    'Now a train passes at zero point six c, and lightning strikes both of its ends. M prime sits in the middle of the train. She moves towards the front flash, and meets it first. M, on the platform, stands halfway between the two marks, and receives both flashes together. So in the platform frame, the two strokes were simultaneous.',
    'Here is the same story in the frame of the train. M prime is at rest, exactly in the middle, and both flashes travel at c. The front flash reaches her first, so the front stroke happened first. M still receives both together. Nobody made a mistake. Simultaneity depends on the frame.',
  ],
  gap: [
    'The Lorentz transformation tells us how much. If two events are simultaneous in S, delta t is zero, and delta t prime is minus gamma, v, delta x, over c squared. Let light need two microseconds from one to the other. At zero point six c, the event in front is one and a half microseconds earlier in S prime.',
    'So clocks that are synchronised in S prime are not synchronised in S. At each moment of S, the clocks in front show an earlier time. The lag is v, L zero, over c squared. L zero is the distance between two clocks in S prime, and there is no gamma.',
    'Can this turn cause and effect around? No. If light can get from the first event to the second, every inertial frame has the same order. The order can change only if the events are too far apart for light.',
  ],
  length: [
    'Now we can measure a rod. In its rest frame, its length is L zero, the proper length. The ends do not move there, so you may mark them at different times.',
    'But if the rod moves, the times matter. Mark the rear end now, and the front end later, and the rod has moved in between. That distance is not a length. You must mark both ends at the same time, in your own frame.',
    'So put delta t equal to zero in the Lorentz transformation. Then L zero is gamma times L, and L is L zero over gamma. At eight tenths of c, a rod of two metres is one point two metres long in S. Only the length along the motion changes.',
  ],
  muonframe: [
    'Now back to the muon. In the Earth frame, the air is at rest, and eight hundred and seventy-nine metres deep. In the muon\'s frame, the air rushes up at eight tenths of c, and it is only five hundred and twenty-eight metres deep. That takes two point two microseconds. Both frames agree: the muon reaches the ground.',
  ],
  barn: [
    'Can a ten metre pole fit into an eight metre barn? Let it fly at eight tenths of c. In the frame of the barn, the pole is only six metres long. For a moment it is completely inside, and both doors close and open again together.',
    'But in the frame of the pole, the barn is only four point eight metres long. The pole never fits. And still no door hits it. The far door closes and opens first. The near door closes later, behind the pole. In this frame, the doors are never closed together.',
  ],
  twins: [
    'Now let the moving clock come back. One twin stays on Earth. His sister flies away at eight tenths of c for five years of Earth time, turns quickly, and flies home. Each half takes only three years on her clock. When they meet, he is ten years older, but she is only six years older.',
    'Could she say that he is the one who moved, so he must be younger? No. He stays in one inertial frame. She uses two, one out and one back. Between the same two meetings, the clock that stays in one inertial frame shows the longest time.',
  ],
  seeing: [
    'Do not mix up measuring and seeing. This clock comes towards you at zero point six c, and sends a flash at every tick. In your frame it runs slow. But each flash has a shorter way to go than the one before. So while your own clock makes one tick, you see this clock make two. That is the Doppler effect.',
  ],
  question: [
    'Here is one for you. A star is six light-years from the Earth, in the frame of the Earth. A ship flies there at zero point six c. How long does the flight take on the ship\'s own clock? Pause the video to try it.',
    'In the Earth frame, the flight takes ten years. The ship\'s clock is present at both events, so we divide by gamma, five quarters. That gives eight years. Now check it in the ship\'s frame. The distance is only four point eight light-years, and at zero point six c, that also takes eight years.',
  ],
  summary: [
    'Let us sum up. The proper time between two events is recorded by one clock that moves uniformly from one to the other. In a frame where this clock moves, the time is longer, by the factor gamma.',
    'Two events that are simultaneous in S, but at different x, are not simultaneous in S prime. The one in front is earlier.',
    'The length of a moving rod is measured at one time. It is the proper length divided by gamma. So first write down the two events, and ask: same place, or same time, and in which frame? In the next class, we add velocities, and rebuild momentum and energy. Thank you for watching.',
  ],
};
const STILL = ['question0', 'summary0', 'summary1', 'summary2'];   // steps in which nothing moves

const cap = (s, extra = '') => `<p class="center soft small" ${extra}>${s}</p>`, OP = (c, s) => R`\textcolor{${c}}{${s}}`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(3, 'Time, length<br>and simultaneity', 'What moving clocks and moving rods really show', 'Special Relativity', 'Physics Atlas'),
  },
  {
    id: 'events', chapter: 'One clock, two events', draw: drawEvents,
    html: head(1, 'One clock, two events') + `<div class="stack tight" style="gap:18px"><div class="fig"></div><div class="two">
        <div data-at="0:0.17">${card('Event', `<p>one place and one instant<br><span data-at="0:0.6">${m('(t, x)')} in the frame ${m('S')}</span><span data-at="0:0.7">, and ${m("(t', x')")} in ${m("S'")}</span></p>`)}</div>
        <div data-s="1"><div data-at="1:0.4">${card('Proper time', `<p>${m(R`\Delta\tau`)}: the time on one clock that is present at both events and moves uniformly</p>`, 'thm')}</div></div></div></div>`,
  },
  {
    id: 'lightclock', chapter: 'A light clock', draw: drawLight,
    html: head(1, 'A light clock') + `<div class="stack tight" style="gap:20px"><div class="fig"></div>
        <div data-at="0:0.26">${card('Postulate', `<p class="center">In vacuum, light has the same speed ${m('c')} in every inertial frame, whatever the motion of its source.</p>`, 'thm')}</div>
        <div data-s="1"><div class="two" data-at="1:0.26"><div class="readout" style="grid-template-columns:1fr"><div><span>ticks of the clock at rest</span><b class="rd-a" style="color:${LAB}"></b></div></div><div class="readout" style="grid-template-columns:1fr"><div><span>ticks of the moving clock</span><b class="rd-b" style="color:${MOV}"></b></div></div></div></div></div>`,
  },
  {
    id: 'triangle', chapter: 'Time dilation', draw: drawTriangle,
    html: head(1, 'Time dilation') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="height:556px;gap:16px">
        <div data-at="0:0.88">${M(R`\Big(\frac{${OP(LIGHT, R`c\,\Delta t`)}}{2}\Big)^2 = ${OP(OWN, 'L')}^2 + \Big(\frac{${OP(MOV, R`v\,\Delta t`)}}{2}\Big)^2`)}</div>
        <div data-u="1" data-gone><div class="facts"><div data-at="0:0.24"><b style="color:${OWN}">the distance between the mirrors</b><br>it is the same in both frames: ${m("y' = y")}</div><div data-at="0:0.36"><b style="color:${MOV}">how far the clock moves</b><br>at speed ${m('v')}, for half a tick in ${m('S')}</div><div data-at="0:0.64"><b style="color:${LIGHT}">the path of the light</b><br>at speed ${m('c')}, for the same time</div></div></div>
        <div data-s="1">${M(R`${OP(OWN, 'L')} = \frac{c\,\Delta\tau}{2} \;\Longrightarrow\; (\Delta t)^2\Big(1 - \frac{v^2}{c^2}\Big) = (\Delta\tau)^2`, 23)}</div>
        <div data-s="1"><div data-at="1:0.44">${card('Theorem · time dilation', M(R`\Delta t = \gamma\,\Delta\tau, \qquad \gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`) + `<p class="center soft small">${m(R`\Delta\tau`)}: one clock, present at both events. ${m(R`\Delta t`)}: a frame where it moves at speed ${m('v < c')}.</p>`, 'thm')}</div></div></div></div>`,
  },
  {
    id: 'gamma', chapter: 'How large is gamma?', draw: drawGamma,
    html: head(1, 'How large is the effect?') + `<div class="plot cols" data-u="1" data-gone><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow">
          ${M(R`\gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`)}
          <div class="readout"><div><span>${m('v/c')}</span><b class="rd-v"></b></div><div><span>${m(R`\gamma`)}</span><b class="rd-g" style="color:${C.acc}"></b></div></div>
          <div data-at="0:0.45">${card('', `<p class="center">${m(R`v = 0.8c: \quad \gamma = \tfrac{1}{\sqrt{0.36}} = \tfrac53`)}</p>`)}</div>
          <div data-at="0:0.64">${card('', `<p class="center">${m(R`v = 30\text{ m/s}: \quad \gamma - 1 \approx 5\times10^{-15}`)}</p><p class="center soft small">after 60 s: a difference of ${m(R`3\times10^{-13}`)} s</p>`)}</div></div></div>
      <div class="pair stack tight" data-s="1" data-gone style="gap:18px"><div style="display:flex;gap:36px"><div data-at="1:0.27"><div class="fig"></div>${cap(`in the frame ${m('S')}: the lab clocks are at rest`, 'style="margin-top:8px"')}</div><div data-at="1:0.52"><div class="fig"></div>${cap(`in the frame ${m("S'")}: the lab clock moves`, 'style="margin-top:8px"')}</div></div>
        <div data-at="1:0.82">${card('What the sentence means', `<p>One moving clock is compared with <b>two</b> synchronised clocks at rest, which it passes.</p>`, 'warn')}</div></div>`,
  },
  {
    id: 'muon', chapter: 'A muon falls', draw: drawMuon,
    html: head(1, 'A muon falls') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        <div data-at="0:0.2">${M(R`v = 0.8c, \quad \gamma = \tfrac53, \quad \Delta\tau = 2.20\ \mu\text{s}`)}<p class="center soft small">a muon that lives exactly the mean lifetime</p></div>
        <div data-at="0:0.52">${card('Without time dilation', M(R`0.8c \times 2.20\ \mu\text{s} = 528\text{ m}`), 'bad')}</div>
        <div data-at="0:0.76">${card('In the frame of the Earth', M(R`\Delta t = \gamma\,\Delta\tau = 3.67\ \mu\text{s}, \quad 0.8c \times 3.67\ \mu\text{s} = 879\text{ m}`, 21), 'ok')}</div>
        <div data-s="1"><div data-at="1:0.36">${card('In the frame of the muon', `<p>It lives ${m(R`2.20\ \mu\text{s}`)}, and the ground comes at ${m('0.8c')}. How can the ground arrive in time?</p>`, 'warn')}</div></div></div></div>`,
  },
  {
    id: 'train', chapter: 'At the same time?', draw: drawTrain,
    html: head(2, 'At the same time?') + `<div class="stack tight" style="gap:18px;justify-content:flex-start;padding-top:6px"><div class="fig"></div><div class="two">
        <div data-u="1" data-gone style="grid-column:1/3"><div data-at="0:0.7">${card('Simultaneous in a frame', `<p class="center">Light from both events reaches an observer at rest, halfway between them, at the same time.</p>`, 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.77">${card(`M, at rest on the platform`, `<p>both flashes together: in ${m('S')} the strokes were <b>simultaneous</b></p>`)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.56">${card(`M′, at rest in the train`, `<p>front flash first<span data-s="2"><span data-at="2:0.5">: in ${m("S'")} the <b>front stroke</b> was earlier</span></span></p>`)}</div></div></div></div>`,
  },
  {
    id: 'gap', chapter: 'The size of the effect', draw: drawGap,
    html: head(2, 'The size of the effect') + `<div class="row0 stack tight" data-u="2" data-gone style="gap:22px;flex:1;justify-content:flex-start;padding-top:16px"><div class="row" style="border:0;padding:0"><div class="fig"></div></div>
        <div data-u="1" data-gone><div style="display:flex;justify-content:center;gap:50px"><div data-at="0:0.06">${M(R`\Delta t' = \gamma\Big(\Delta t - \frac{v\,\Delta x}{c^2}\Big)`)}</div><div data-at="0:0.3">${M(R`\Delta t = 0: \quad \Delta t' = -\gamma\,\frac{v\,\Delta x}{c^2}`)}</div></div></div>
        <div data-u="1" data-gone><div data-at="0:0.86">${M(R`\Delta t' = -\tfrac54 \times 0.6 \times 2.00\ \mu\text{s} = -1.50\ \mu\text{s}`)}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.52">${card('Clocks in front lag', `<div style="display:flex;justify-content:center;align-items:center;gap:36px">${M(R`\text{lag} = \frac{v L_0}{c^2} = 0.6 \times 1.25\ \mu\text{s} = 0.75\ \mu\text{s}`)}<p>${m('L_0')}: the distance between<br>two neighbours in ${m("S'")}</p></div>`, 'thm')}</div></div></div>
      <div class="order cols" data-s="2" data-gone><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow">
        <div data-at="2:0.33">${card('Light can connect them', M(R`c\,|\Delta t| \ge |\Delta x|`) + `<p>The order is the same in every inertial frame. A cause always comes first.</p><p class="soft small">here ${m(R`\Delta t = 2\ \mu\text{s}, \; \Delta x/c = 1\ \mu\text{s}`)}</p>`, 'ok')}</div>
        <div data-at="2:0.7">${card('Too far apart for light', M(R`|\Delta x| > c\,|\Delta t|`) + `<p>The order depends on the frame.</p><p class="soft small">here ${m(R`\Delta t = 1\ \mu\text{s}, \; \Delta x/c = 2\ \mu\text{s}`)}</p>`, 'thm')}</div></div></div>`,
  },
  {
    id: 'length', chapter: 'A moving rod', draw: drawLength,
    html: head(3, 'The length of a moving rod') + `<div class="stack tight" style="gap:9px;justify-content:flex-start;padding-top:0"><div class="fig"></div>
        <div data-u="1" data-gone><div data-at="0:0.42">${card('Proper length', `<p class="center">${m('L_0')}: the length of the rod in the frame where it is at rest</p>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.76">${card('Length in a frame', `<p class="center">the distance between the two ends <b>at one time in that frame</b></p>`, 'thm')}</div></div>
        <div data-s="2" data-gone><div style="display:flex;justify-content:center;align-items:center;gap:50px">${M(R`\Delta x' = \gamma(\Delta x - v\,\Delta t), \quad \Delta t = 0`)}<div data-at="2:0.28">${M(R`\Longrightarrow\quad L_0 = \gamma L`)}</div></div></div>
        <div data-s="2" data-gone><div data-at="2:0.42">${card('', M(R`L = L_0/\gamma \qquad\quad 2.00\text{ m} \times \tfrac35 = 1.20\text{ m}`), 'thm')}</div></div></div>`,
  },
  {
    id: 'muonframe', chapter: 'The muon again', draw: drawMuonFrame,
    html: head(3, 'The muon again') + `<div class="cols" style="gap:28px"><div class="col"><div class="fig"></div>${cap('frame of the Earth', 'style="margin-top:8px"')}</div><div class="col" data-at="0:0.36"><div class="fig"></div>${cap('frame of the muon', 'style="margin-top:8px"')}</div><div class="col grow" style="gap:16px">
        <div data-at="0:0.24">${card('Earth', `<p>air: <b>879 m</b><br>time: 3.67 µs</p>`)}</div>
        <div data-at="0:0.56">${card('Muon', M(R`\tfrac{879\text{ m}}{5/3} = 528\text{ m}`, 21) + `<div data-at="0:0.69">${M(R`\tfrac{528\text{ m}}{0.8c} = 2.20\ \mu\text{s}`, 21)}</div>`)}</div>
        <div data-at="0:0.86">${card('', '<p>The same two events in both frames</p>', 'ok')}</div></div></div>`,
  },
  {
    id: 'barn', chapter: 'The pole and the barn', draw: drawBarn,
    html: head(3, 'The pole and the barn') + `<div class="stack tight" style="gap:18px"><div class="fig"></div><div class="two">
        <div data-at="0:0.46">${card('Frame of the barn', `<p>pole ${m(R`10 \times \tfrac35 = 6`)} m, barn 8 m: <b>it fits inside</b></p>`)}</div>
        <div data-s="1">${card('Frame of the pole', `<p>barn ${m(R`8 \times \tfrac35 = 4.8`)} m, pole 10 m: <b>it never fits</b></p>`)}</div></div></div>`,
  },
  {
    id: 'twins', chapter: 'The twins', draw: drawTwins,
    html: head(4, 'The twins') + `<div class="cols"><div class="col" style="width:470px"><div class="fig"></div></div><div class="col grow">
        <div class="readout"><div><span>his clock, years</span><b class="rd-h" style="color:${LAB}"></b></div><div><span>her clock, years</span><b class="rd-s" style="color:${MOV}"></b></div></div>
        <div data-at="0:0.64">${M(R`\text{each half:}\quad \frac{5}{\gamma} = 5 \times \frac35 = 3\text{ years}`)}</div>
        <div data-at="0:0.7">${card('Along any path', M(R`\tau = \int \frac{\mathrm{d}t}{\gamma(v(t))}`))}</div>
        <div data-s="1"><div data-at="1:0.68">${card('Between the same two meetings', `<p>The clock that stays in one inertial frame shows the longest time.</p>`, 'ok')}</div></div></div></div>`,
  },
  {
    id: 'seeing', chapter: 'Measuring and seeing', draw: drawSeeing,
    html: head(4, 'Measuring is not seeing') + `<div class="stack tight" style="gap:20px"><div class="fig"></div><div class="two">
        <div data-at="0:0.44">${card('Measured in your frame', `<p>The clock runs <b>slow</b>: one tick takes 1.25 units of your time.</p><p class="soft small">${m(R`1 \times \gamma = 1.25`)}</p>`)}</div>
        <div data-at="0:0.74">${card('Seen by eye', `<p>The flashes come <b>fast</b>: one every 0.50 units of your time.</p><p class="soft small">${m(R`1.25 \times (1 - 0.6) = 0.50`)}</p>`, 'warn')}</div></div></div>`,
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawFlight,
    html: head(4, 'Try one yourself') + `<div class="stack tight" style="gap:18px">
        ${card('Question', `<p>A star is 6 light-years from the Earth, in the frame of the Earth. A ship flies there at ${m('0.6c')}. How long does the flight take on the ship's clock?</p>`)}
        <div class="fig"></div>
        <div style="display:flex;justify-content:center;gap:70px"><div data-s="1"><div data-at="1:0.36">${M(R`\Delta\tau = \frac{10}{5/4} = 8\text{ years}`, 24)}</div></div><div data-s="1"><div data-at="1:0.72">${M(R`\frac{6}{5/4} = 4.8, \qquad \frac{4.8}{0.6} = 8\text{ years}`, 24)}</div></div></div></div>`,
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`\Delta t = \gamma\,\Delta\tau, \qquad \gamma = \frac{1}{\sqrt{1 - v^2/c^2}}`)}<p>${m(R`\Delta\tau`)}: one clock, present at both events. ${m(R`\Delta t`)}: a frame where this clock moves at speed ${m('v')}.</p></div>
        <div data-s="1" class="card">${M(R`\Delta t = 0 \;\Longrightarrow\; \Delta t' = -\gamma\,\frac{v\,\Delta x}{c^2}`)}<p>Simultaneity depends on the frame; ${m("S'")} moves at ${m('v')} along the ${m('x')} axis of ${m('S')}.</p></div>
        <div data-s="2" class="card">${M(R`L = \frac{L_0}{\gamma}`)}<p>Both ends at one time, in the frame where the rod moves along its length.</p></div></div>`,
  },
];
SCENES.forEach(sc => { sc.steps = SAY[sc.id].map((say, k) => ({ say, anim: !STILL.includes(sc.id + k) })); const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/relativity/time-and-length'] = { scenes: SCENES, ...{"duration":498.067,"steps":[{"scene":0,"step":0,"start":0.0,"end":15.0},{"scene":1,"step":0,"start":15.0,"end":30.6667},{"scene":1,"step":1,"start":30.6667,"end":48.1333},{"scene":2,"step":0,"start":48.1333,"end":61.3667},{"scene":2,"step":1,"start":61.3667,"end":78.1333},{"scene":3,"step":0,"start":78.1333,"end":94.2667},{"scene":3,"step":1,"start":94.2667,"end":109.9333},{"scene":4,"step":0,"start":109.9333,"end":123.6},{"scene":4,"step":1,"start":123.6,"end":140.7},{"scene":5,"step":0,"start":140.7,"end":159.3},{"scene":5,"step":1,"start":159.3,"end":173.0667},{"scene":6,"step":0,"start":173.0667,"end":186.9},{"scene":6,"step":1,"start":186.9,"end":207.9667},{"scene":6,"step":2,"start":207.9667,"end":227.4},{"scene":7,"step":0,"start":227.4,"end":248.0667},{"scene":7,"step":1,"start":248.0667,"end":264.9667},{"scene":7,"step":2,"start":264.9667,"end":277.9},{"scene":8,"step":0,"start":277.9,"end":288.2667},{"scene":8,"step":1,"start":288.2667,"end":301.8333},{"scene":8,"step":2,"start":301.8333,"end":318.4},{"scene":9,"step":0,"start":318.4,"end":338.1333},{"scene":10,"step":0,"start":338.1333,"end":352.5},{"scene":10,"step":1,"start":352.5,"end":370.5},{"scene":11,"step":0,"start":370.5,"end":389.1333},{"scene":11,"step":1,"start":389.1333,"end":405.5667},{"scene":12,"step":0,"start":405.5667,"end":425.3333},{"scene":13,"step":0,"start":425.3333,"end":439.5},{"scene":13,"step":1,"start":439.5,"end":458.6333},{"scene":14,"step":0,"start":458.6333,"end":470.5},{"scene":14,"step":1,"start":470.5,"end":478.3667},{"scene":14,"step":2,"start":478.3667,"end":498.0667}],"cues":[[0.3,4.14,"Welcome to this class on time, length and simultaneity."],[4.14,7.85,"A moving clock runs slow, and a moving rod is short."],[7.85,12.44,"Both follow from one fact: light has the same speed in every inertial frame."],[12.44,15.0,"But slow and short compared with what?"],[15.3,17.44,"Physics starts from events."],[17.44,21.13,"An event has one place and one instant, like this flash."],[21.13,24.17,"We describe it in two inertial frames."],[24.17,25.83,"S is the lab."],[25.83,30.67,"S prime moves along the x axis of S, at a constant speed v, less than c."],[30.97,34.66,"Now take two events on a clock that moves with S prime."],[34.66,37.27,"This one clock is present at both."],[37.27,40.78,"The time it records is the proper time, delta tau."],[40.78,45.57,"In S, the events are at different places, so we need two synchronised clocks."],[45.57,48.13,"And they say that more time has passed."],[48.43,51.35,"To see why, we build a simple clock."],[51.35,55.37,"A pulse of light runs between two mirrors, a distance L apart."],[55.37,57.98,"One trip up and down is one tick."],[57.98,61.37,"In the rest frame of the clock, it takes two L over c."],[61.67,66.16,"Now a second clock of the same kind moves past at zero point six c."],[66.16,69.91,"In the lab, its light takes a longer, slanted path."],[69.91,73.53,"But its speed is still c, so each tick takes longer."],[73.53,78.13,"When the clock at rest has made five ticks, the moving clock has made only four."],[78.43,81.13,"Half a tick gives us a right triangle."],[81.13,82.9,"One side is L."],[82.9,87.54,"The second is how far the clock moves, v times half of delta t."],[87.54,92.18,"And the long side is the path of the light, c times half of delta t."],[92.18,94.27,"Pythagoras gives this equation."],[94.57,98.37,"In the rest frame, L is c times half of delta tau."],[98.37,103.96,"Put it in, solve for delta t, and we find: delta t equals gamma times delta tau."],[103.96,109.93,"For our clock, the triangle has the sides three, four and five, and gamma is five quarters."],[110.23,114.74,"Gamma is one at rest, and it grows without limit as v comes close to c."],[114.74,118.4,"At eight tenths of c, it is exactly five thirds."],[118.4,123.6,"But at thirty metres per second, two clocks differ by less than one trillionth of a second in a minute."],[123.9,126.15,"So moving clocks run slow."],[126.15,128.03,"But read this with care."],[128.03,132.5,"On the left, in S, one moving clock passes two clocks of the lab."],[132.5,137.62,"On the right, in S prime, a lab clock is the moving one, and there it runs slow."],[137.62,140.7,"Both are true, because they compare different events."],[141.0,145.57,"A muon is created high in the air, and flies down at eight tenths of c."],[145.57,149.33,"In its rest frame, it lives two point two microseconds."],[149.33,153.45,"In that time, it would cover only five hundred and twenty-eight metres."],[153.45,159.3,"But in the Earth frame it lives gamma times longer, and covers eight hundred and seventy-nine metres, down to the ground."],[159.6,161.67,"But now ask the muon."],[161.67,166.33,"In its own frame it is at rest, and it lives only two point two microseconds."],[166.33,169.07,"How can the ground reach it in time?"],[169.07,173.07,"To answer that, we must know what we mean by: at the same time."],[173.37,176.75,"When do two distant events happen at the same time?"],[176.75,179.11,"Einstein's rule uses light."],[179.11,182.58,"Stand at rest, halfway between the two places."],[182.58,186.9,"If the two flashes reach you together, the events were simultaneous in your frame."],[187.2,192.24,"Now a train passes at zero point six c, and lightning strikes both of its ends."],[192.24,194.94,"M prime sits in the middle of the train."],[194.94,198.61,"She moves towards the front flash, and meets it first."],[198.61,204.4,"M, on the platform, stands halfway between the two marks, and receives both flashes together."],[204.4,207.97,"So in the platform frame, the two strokes were simultaneous."],[208.27,211.33,"Here is the same story in the frame of the train."],[211.33,216.0,"M prime is at rest, exactly in the middle, and both flashes travel at c."],[216.0,220.29,"The front flash reaches her first, so the front stroke happened first."],[220.29,222.76,"M still receives both together."],[222.76,224.79,"Nobody made a mistake."],[224.79,227.4,"Simultaneity depends on the frame."],[227.7,230.81,"The Lorentz transformation tells us how much."],[230.81,239.25,"If two events are simultaneous in S, delta t is zero, and delta t prime is minus gamma, v, delta x, over c squared."],[239.25,242.59,"Let light need two microseconds from one to the other."],[242.59,248.07,"At zero point six c, the event in front is one and a half microseconds earlier in S prime."],[248.37,252.66,"So clocks that are synchronised in S prime are not synchronised in S."],[252.66,256.74,"At each moment of S, the clocks in front show an earlier time."],[256.74,260.37,"The lag is v, L zero, over c squared."],[260.37,264.97,"L zero is the distance between two clocks in S prime, and there is no gamma."],[265.27,267.91,"Can this turn cause and effect around?"],[267.91,269.07,"No."],[269.07,274.04,"If light can get from the first event to the second, every inertial frame has the same order."],[274.04,277.9,"The order can change only if the events are too far apart for light."],[278.2,280.34,"Now we can measure a rod."],[280.34,284.43,"In its rest frame, its length is L zero, the proper length."],[284.43,288.27,"The ends do not move there, so you may mark them at different times."],[288.57,291.37,"But if the rod moves, the times matter."],[291.37,295.99,"Mark the rear end now, and the front end later, and the rod has moved in between."],[295.99,298.33,"That distance is not a length."],[298.33,301.83,"You must mark both ends at the same time, in your own frame."],[302.13,306.16,"So put delta t equal to zero in the Lorentz transformation."],[306.16,310.78,"Then L zero is gamma times L, and L is L zero over gamma."],[310.78,315.72,"At eight tenths of c, a rod of two metres is one point two metres long in S."],[315.72,318.4,"Only the length along the motion changes."],[318.7,320.69,"Now back to the muon."],[320.69,325.55,"In the Earth frame, the air is at rest, and eight hundred and seventy-nine metres deep."],[325.55,331.92,"In the muon's frame, the air rushes up at eight tenths of c, and it is only five hundred and twenty-eight metres deep."],[331.92,334.8,"That takes two point two microseconds."],[334.8,338.13,"Both frames agree: the muon reaches the ground."],[338.43,341.6,"Can a ten metre pole fit into an eight metre barn?"],[341.6,344.22,"Let it fly at eight tenths of c."],[344.22,348.01,"In the frame of the barn, the pole is only six metres long."],[348.01,352.5,"For a moment it is completely inside, and both doors close and open again together."],[352.8,357.06,"But in the frame of the pole, the barn is only four point eight metres long."],[357.06,359.01,"The pole never fits."],[359.01,361.22,"And still no door hits it."],[361.22,364.11,"The far door closes and opens first."],[364.11,367.34,"The near door closes later, behind the pole."],[367.34,370.5,"In this frame, the doors are never closed together."],[370.8,373.34,"Now let the moving clock come back."],[373.34,375.54,"One twin stays on Earth."],[375.54,381.73,"His sister flies away at eight tenths of c for five years of Earth time, turns quickly, and flies home."],[381.73,384.92,"Each half takes only three years on her clock."],[384.92,389.13,"When they meet, he is ten years older, but she is only six years older."],[389.43,393.28,"Could she say that he is the one who moved, so he must be younger?"],[393.28,394.44,"No."],[394.44,397.07,"He stays in one inertial frame."],[397.07,400.08,"She uses two, one out and one back."],[400.08,405.57,"Between the same two meetings, the clock that stays in one inertial frame shows the longest time."],[405.87,408.39,"Do not mix up measuring and seeing."],[408.39,413.42,"This clock comes towards you at zero point six c, and sends a flash at every tick."],[413.42,415.6,"In your frame it runs slow."],[415.6,419.0,"But each flash has a shorter way to go than the one before."],[419.0,423.34,"So while your own clock makes one tick, you see this clock make two."],[423.34,425.33,"That is the Doppler effect."],[425.63,427.43,"Here is one for you."],[427.43,431.35,"A star is six light-years from the Earth, in the frame of the Earth."],[431.35,434.45,"A ship flies there at zero point six c."],[434.45,437.66,"How long does the flight take on the ship's own clock?"],[437.66,439.5,"Pause the video to try it."],[439.8,442.98,"In the Earth frame, the flight takes ten years."],[442.98,448.09,"The ship's clock is present at both events, so we divide by gamma, five quarters."],[448.09,450.08,"That gives eight years."],[450.08,452.46,"Now check it in the ship's frame."],[452.46,458.63,"The distance is only four point eight light-years, and at zero point six c, that also takes eight years."],[458.93,460.5,"Let us sum up."],[460.5,466.2,"The proper time between two events is recorded by one clock that moves uniformly from one to the other."],[466.2,470.5,"In a frame where this clock moves, the time is longer, by the factor gamma."],[470.8,476.51,"Two events that are simultaneous in S, but at different x, are not simultaneous in S prime."],[476.51,478.37,"The one in front is earlier."],[478.67,481.95,"The length of a moving rod is measured at one time."],[481.95,484.75,"It is the proper length divided by gamma."],[484.75,490.56,"So first write down the two events, and ask: same place, or same time, and in which frame?"],[490.56,495.04,"In the next class, we add velocities, and rebuild momentum and energy."],[495.04,496.81,"Thank you for watching."]]} };
})();
