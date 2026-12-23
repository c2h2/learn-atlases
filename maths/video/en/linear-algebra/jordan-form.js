/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/jordan-form.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/jordan-form: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js.
 * Every drawing depends only on (step, u), so any moment can be shown at once.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const VI = C.acc;
const tint = (o, body) => `<g opacity="${n3(o)}">${body}</g>`, n3 = x => clamp(x).toFixed(3);
const bracket = (x, y, h, d, w = 3) => `<path d="M${x} ${y} q${-d * 0.13 * h} ${h / 2} 0 ${h}" fill="none" stroke="${C.ink}" stroke-width="${w}" stroke-linecap="round"/>`;
const box = (x, y, w, h, c, fill = 0.14, wd = 2) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="9" fill="${c}" fill-opacity="${fill}" stroke="${c}" stroke-opacity="0.75" stroke-width="${wd}"/>`, n1 = x => x.toFixed(1);
/** An n x n matrix with its corner at (x, y): cell(i, j) gives [text, colour] or nothing. */
function matrix(x, y, n, s, cell, size = 27, blocks = '') {
  let o = bracket(x - 8, y, n * s, 1) + bracket(x + n * s + 8, y, n * s, -1) + blocks;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const c = cell(i, j); if (c) o += mth(x + (j + 0.5) * s, y + (i + 0.5) * s + size * 0.33, c[0], c[1], size, 'middle', c[2] || ''); }
  return o;
}

const NODE = (q, t) => { const e = Math.exp(-t); return [e * (q[0] + t * q[1]), e * q[1]]; };          // the flow of x' = J_2(-1) x
function nodeFlow(p, r, n, u, col1, wd) {
  // paths through n points of a circle, each with a dot that runs along it again and again
  let o = ''; for (let k = 0; k < n; k++) { const a = (k + 0.5) / n * TAU, q = [r * Math.cos(a), r * Math.sin(a)], pts = []; for (let i = 0; i <= 44; i++) pts.push(NODE(q, 7 * (i / 44) ** 1.6)); o += path(p, pts, col1, wd); const t = 5 * ((u + k * 0.37) % 1), z = NODE(q, t); o += dot(p, ...z, C.b, 5.5, `opacity="${n3(Math.min(1, 4 * t, 2.5 * (5 - t)))}"`); }
  return o;
}
function drawTitle(root, step, u) {
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]);
  put(root, '.fig', svg(1280, 720, line(p, -9, 0, 9, 0, C.g, 3, 'opacity="0.8"') + nodeFlow(p, 9.4, 30, (2 * u) % 1, '#3a4270', 2), null));
}

function drawShear(root, step, u) {
  const p = plane(540, 500, [-3.24, 3.24], [-3, 3]);
  if (step < 1) {
    // the shear moves everything but the x axis
    const s = go(u, 0.28, 0.54), S = [[1, s], [0, 1]]; let o = grid(p);
    for (let k = -4; k <= 4; k++) o += line(p, ...mul(S, [k, -4]), ...mul(S, [k, 4]), '#37406a', 1.5) + line(p, ...mul(S, [-9, k]), ...mul(S, [9, k]), '#37406a', 1.5);
    o += line(p, -4, 0, 4, 0, C.g, 3.5);
    for (let k = 0; k < 12; k++) { const v = scl([Math.cos(k * TAU / 12), Math.sin(k * TAU / 12)], 1.55), e = k % 6 === 0; if (s > 0 && !e) o += line(p, 0, 0, ...v, C.ink3, 1.8, DASH); o += arrow(p, 0, 0, ...mul(S, v), e ? C.g : C.o, e ? 5.5 : 4); }
    o += mth(470, 236, '/λ/ = 1', C.g, 24);
    put(root, '.fig', svg(540, 500, o)); say(root, '.rd-e', ''); put(root, '.rd-s', '');
  } else {
    // (1 1; eps 1): eigenvectors (1, +-sqrt eps), which open when eps leaves 0 and meet again as it goes back
    const e = 0.36 * (go(u, 0.2, 0.36) - go(u, 0.64, 0.86)), r = Math.sqrt(e), one = r < 0.004; let o = grid(p);
    const a = unit([1, r]), b = unit([1, -r]); o += area(p, [[0, 0], scl(a, 9), scl(b, 9)], VI, 'opacity="0.1"') + area(p, [[0, 0], scl(a, -9), scl(b, -9)], VI, 'opacity="0.1"');
    o += line(p, ...scl(b, -6), ...scl(b, 6), one ? C.g : C.o, 3.5) + line(p, ...scl(a, -6), ...scl(a, 6), C.g, 3.5) + arrow(p, 0, 0, ...scl(b, 2.1), one ? C.g : C.o, 5.5) + arrow(p, 0, 0, ...scl(a, 2.1), C.g, 5.5);
    if (r > 0.25) o += tint(seg(r, 0.25, 0.4), mth(p.X(2.3 * a[0]) - 6, p.Y(2.3 * a[1]) - 22, '(1, √/ε/)', C.g, 24, 'end') + mth(p.X(2.3 * b[0]) - 6, p.Y(2.3 * b[1]) + 38, '(1, −√/ε/)', C.o, 24, 'end'));
    else if (one) o += mth(470, 236, 'one line', C.g, 24);
    put(root, '.fig', svg(540, 500, o));
    const d = one ? C.r : C.y; say(root, '.rd-e', e < 0.0005 ? '0' : fx(e, 2)); put(root, '.rd-s', `<b style="color:${d}">${one ? '0' : '±' + r.toFixed(2)}</b>`);
  }
}

const INB = (sizes => { const b = []; let at = 0; sizes.forEach(([k, l, c]) => { b.push({ at, k, l, c }); at += k; }); return b; });
const BL = INB([[3, 2, C.g], [1, 2, C.y], [2, 5, C.b]]);
const blockOf = (bs, i) => bs.find(b => i >= b.at && i < b.at + b.k);
function drawBlock(root, step, u) {
  const c = 74, x = 74, y = 24; put(root, '.fig', svg(370, 270, matrix(x, y, 3, c, (i, j) => i === j ? ['/λ/', C.g] : j === i + 1 ? ['1', C.o] : ['0', '#565e74'], 36)));
  const f = root.querySelectorAll('.fig2')[0]; if (!f) return; const s = 46, bs = INB([[3, 1, C.g], [2, 1, C.b], [1, 1, C.y]]);
  f.innerHTML = svg(370, 300, matrix(47, 12, 6, s, (i, j) => { const b = blockOf(bs, i); return i === j ? ['/λ/_{' + (bs.indexOf(b) + 1) + '}', b.c] : j === i + 1 && blockOf(bs, j) === b ? ['1', C.ink] : null; }, 25, bs.map(b => box(47 + b.at * s + 2, 12 + b.at * s + 2, b.k * s - 4, b.k * s - 4, b.c)).join('')));
}

const CA = [[1, 2], [3, 4]], CA2 = matmul(CA, CA);
function drawPath(root, step, u) {
  // A^2 v, then -5 A v, then -2 v: head to tail they lead back to zero, whatever v is
  const p = plane(440, 480, [-4.2, 11.2], [-1.9, 14.9]), th = step < 2 ? 0 : -21 * RAD * Math.sin(Math.PI * seg(u, 0.75, 0.99)), v = [Math.cos(th), Math.sin(th)], t = step < 2 ? [0, 0, 0] : [go(u, 0.14, 0.28), go(u, 0.31, 0.45), go(u, 0.49, 0.62)];
  const a = scl(mul(CA2, v), 0.93), b = scl(mul(CA, v), -5 * 0.93), d = scl(v, -2 * 0.93), q = add(a, b); let o = grid(p, 2);
  const old = step < 2 ? 1 : 1 - go(u, 0.03, 0.12); if (old > 0) { const w = scl(mul(CA, v), 0.93); o += tint(old, arrow(p, 0, 0, ...a, VI, 5.5) + arrow(p, 0, 0, ...w, C.o, 5.5) + arrow(p, 0, 0, ...scl(v, 0.93), C.g, 5.5) + mth(p.X(a[0] * 0.62) - 14, p.Y(a[1] * 0.62), '/A/^{2}*v*', VI, 25, 'end') + mth(p.X(w[0]) - 12, p.Y(w[1]) + 4, '/A/*v*', C.o, 25, 'end') + mth(p.X(0.93) + 14, p.Y(0) + 28, '*v*', C.g, 25, 'start')); }
  if (t[0] > 0) o += arrow(p, 0, 0, ...scl(a, t[0]), VI, 5.5); if (t[1] > 0) o += arrow(p, ...a, ...add(a, b, t[1]), C.o, 5.5); if (t[2] > 0) o += arrow(p, ...q, ...add(q, d, t[2]), C.g, 6.5);
  if (step > 1 && t[0] === 1) { const h = scl(a, 0.62); o += mth(p.X(h[0]) - 14, p.Y(h[1]), '/A/^{2}*v*', VI, 25, 'end'); }
  if (step > 1 && t[1] === 1) { const h = add(a, b, 0.5); o += mth(p.X(h[0]) + 18, p.Y(h[1]) + 12, '−5/A/*v*', C.o, 25, 'start'); }
  if (step > 1 && t[2] === 1) o += mth(p.X(q[0]) + 16, p.Y(q[1]) + 28, '−2*v*', C.g, 25, 'start');
  o += dot(p, 0, 0, '#ffffff', 7);
  put(root, '.fig', svg(440, 480, o));
}

function drawFall(root, step, u) {
  // N = S - I sends (x, y) to (y, 0), and then to (0, 0); in the end all the vectors are shown again
  const p = plane(500, 480, [-2.35, 3.95], [-3.024, 3.024]), a = step === 1 ? go(u, 0.36, 0.54) : 0, b = step === 1 ? go(u, 0.6, 0.74) : 0, back = step === 1 ? go(u, 0.8, 0.9) : 0; let o = grid(p) + line(p, -4, 0, 5, 0, C.g, 4), all = '', now = '';
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const x = i * 0.42, y = j * 0.42, c = y === 0 ? C.g : VI; if (a > 0 && back < 1 && j !== 0) o += dot(p, x, y, '#39415a', 3, ''); if (back < 1 && b < 1) now += dot(p, lerp(lerp(x, y, a), 0, b), lerp(y, 0, a), c, 5.5, ''); if (back > 0) all += dot(p, x, y, c, 5.5, ''); }
  o += now + (all ? tint(back, all) : '') + (b === 1 && back < 1 ? dot(p, 0, 0, '#ffffff', 9, `opacity="${n3(1 - back)}"`) : '');
  const t = a === 0 || back > 0 ? 'eigenvectors' : b === 1 ? 'after /N/^{2}' : a === 1 && b === 0 ? 'after /N/' : ''; o += mth(p.X(3.88), p.Y(0) - 14, t, t === 'eigenvectors' ? C.g : VI, 23, 'end', back > 0 ? `opacity="${n3(back)}"` : '');
  put(root, '.fig', svg(500, 480, o));
  root.querySelectorAll('.facts > div').forEach((n, i) => n.classList.toggle('hl', step === 1 && u < 1 && (i === 0 ? u > 0.29 && u < 0.57 : u >= 0.57 && u < 0.79)));
}

const CH = [['*v*_{3}', C.o, 150], ['*v*_{2}', VI, 440], ['*v*_{1}', C.g, 730], ['*0*', C.ink2, 1020]];
function drawChain(root, step, u) {
  const w = step < 1 ? [go(u, 0.39, 0.45), go(u, 0.46, 0.51), go(u, 0.52, 0.58)] : [1, 1, 1]; let o = '';
  for (let k = 0; k < 3; k++) { const x0 = CH[k][2] + 52, x1 = CH[k + 1][2] - 52; o += tint(0.22 + 0.78 * (w[k] > 0), arrow(PX, x0, 74, step < 1 && w[k] > 0 ? lerp(x0 + 20, x1, w[k]) : x1, 74, w[k] > 0 ? C.ink : C.ink3, 4)) + mth((x0 + x1) / 2, 50, '/N/', w[k] > 0 ? C.y : C.ink3, 28); }
  CH.forEach(([t, c, x], i) => { const on = i === 0 ? 1 : w[i - 1] >= 1 ? 1 : 0.35; o += tint(on, `<circle cx="${x}" cy="74" r="40" fill="${c}" fill-opacity="0.16" stroke="${c}" stroke-width="2.5"/>` + mth(x, 84, t, c, 32)); });
  if (w[2] >= 1) o += mth(730, 146, 'eigenvector', C.g, 23);
  put(root, '.fig', svg(1168, 160, o));
  const on = step < 1 || u < 0.23 || u >= 0.78 ? -1 : u < 0.38 ? 0 : u < 0.58 ? 1 : 2, cols = [C.g, VI, C.o], f = root.querySelector('.fig2');
  root.querySelectorAll('.facts > div').forEach((n, i) => n.classList.toggle('hl', i === on));
  if (f) f.innerHTML = svg(400, 262, matrix(86, 16, 3, 76, (i, j) => { const op = on < 0 || on === j ? '' : 'opacity="0.35"'; return i === j ? ['/λ/', cols[j], op] : j === i + 1 ? ['1', cols[i], op] : ['0', '#565e74', op]; }, 34, on >= 0 ? box(86 + on * 76 + 4, 16, 68, 228, cols[on], 0.1) : ''));
}

function drawJordan(root, step, u) {
  // J_3(2), J_1(2), J_2(5) down the diagonal; step 1 reads the numbers for the eigenvalue 2
  const s = 72, x = 54, y = 24, f = i => step < 1 ? go(u, 0.03 + 0.06 * i, 0.1 + 0.06 * i) : 1, k = step < 1 || u < 0.02 || u > 0.75 ? -1 : u < 0.28 ? 0 : u < 0.5 ? 1 : 2, one = step < 1 && u > 0.63 && u < 0.81 ? Math.floor((u - 0.63) / 0.06) : -1;
  const lit = b => one >= 0 ? (BL[one] === b ? 1 : 0.28) : k < 0 ? 1 : k === 2 ? (b.k === 3 ? 1 : 0.28) : b.l === 2 ? 1 : 0.28;
  let blocks = BL.map((b, i) => tint(f(i) * lit(b), box(x + b.at * s + 3, y + b.at * s + 3, b.k * s - 6, b.k * s - 6, b.c, 0.16, 2.5))).join('');
  if (k === 1) blocks += `<rect x="${x - 2}" y="${y - 2}" width="${4 * s + 4}" height="${4 * s + 4}" rx="12" fill="none" stroke="${C.ink}" stroke-width="2.5" ${DASH}/>`;
  const o = matrix(x, y, 6, s, (i, j) => { const b = blockOf(BL, i), n = BL.indexOf(b), op = `opacity="${n3(f(n) * lit(b))}"`; return i === j ? [String(b.l), b.c, op] : j === i + 1 && blockOf(BL, j) === b ? ['1', C.ink, op] : null; }, 32, blocks);
  put(root, '.fig', svg(540, 480, o));
  root.querySelectorAll('.facts > div').forEach((n, i) => n.classList.toggle('hl', i === k));
  const same = root.querySelector('.same'); if (same) same.style.opacity = step < 1 ? 0 : n3(go(u, 0.75, 0.81));
}

function draw3D(root, step, u) {
  // the chain of B: v1 = (1,0,1), v2 = (0,1,0), w = (2,0,1), and B v2 = v1 + 2 v2
  const S = space(64, 286, 192, lerp(-66, -57, step === 1 ? u : step < 1 ? 0 : 1) * RAD, 30 * RAD), A = (a, b, c, w, op = 1) => arrow(PX, ...S(a), ...S(b), c, w, op), O = [0, 0, 0], v1 = [1, 0, 1], v2 = [0, 1, 0], w = [2, 0, 1]; let o = '';
  [[1.55, 0, 0], [0, 2.35, 0], [0, 0, 1.45]].forEach((e, i) => { const q = S(add(e, unit(e), 0.1)); o += line(PX, ...S(O), ...S(e), '#5d6680', 2) + mth(q[0], q[1] + 7, '/' + 'xyz'[i] + '/', C.ink3, 21); });
  const L = (v, t, c, dx, dy, an = 'middle') => { const q = S(v); return mth(q[0] + dx, q[1] + dy, t, c, 26, an); };
  if (step < 1) o += A(O, v1, C.g, 6) + L(v1, '*v*_{1}', C.g, 4, -16) + A(O, w, C.y, 6) + L(w, '*w*', C.y, 24, 12);
  else if (step === 1) {
    const a = go(u, 0.42, 0.53), b = go(u, 0.67, 0.78), c = go(u, 0.84, 0.93);
    if (b > 0) o += A(O, scl(v2, 1 + b), VI, 3.5, 0.75) + A(scl(v2, 2), add(scl(v2, 2), v1, Math.max(c, 0.001)), C.g, 4.5, c > 0 ? 1 : 0) + (b === 1 ? L(scl(v2, 2), '2*v*_{2}', VI, 6, 34) : '');
    if (c === 1) o += A(O, add(v1, v2, 2), C.r, 6) + L(add(v1, v2, 2), '/B/*v*_{2}', C.r, -8, -14);
    o += A(O, v1, C.g, 6) + L(v1, '*v*_{1}', C.g, 4, -16); if (a > 0) o += A(O, scl(v2, a), VI, 6) + (a === 1 ? L(v2, '*v*_{2}', VI, 6, 32) : '');
  } else o += A(O, v1, C.g, 6) + L(v1, '*v*_{1}', C.g, 4, -16) + A(O, w, C.y, 6) + L(w, '*w*', C.y, 24, 12) + A(O, v2, VI, 6) + L(v2, '*v*_{2}', VI, 10, -18);
  put(root, '.fig', svg(540, 460, o));
}

function boxes(root, rk, at, bt, step, u) {
  // ranks of the powers as columns of squares; each drop is a column of the block diagram below;
  // `at` says when the three drops and the sizes appear, `bt` when the columns of blocks do
  const n = rk[0], J = rk.length - 1, h = Math.min(34, 168 / n), gap = 132, x0 = 62, base = 206, cs = [C.g, VI, C.o], drops = rk.slice(1).map((r, i) => rk[i] - r); let o = '';
  const t = j => step < 1 ? 0 : go(u, at[j], at[j] + 0.07), tb = j => step < 1 ? 0 : go(u, bt[j], bt[j] + 0.08);
  rk.forEach((r, j) => {
    const x = x0 + j * gap; for (let i = 0; i < n; i++) { const lost = j > 0 && i >= r && i < rk[j - 1], on = i < r; if (on || (lost && t(j - 1) > 0)) o += `<rect x="${x - 27}" y="${n1(base - (i + 1) * h + 2)}" width="54" height="${n1(h - 4)}" rx="6" fill="${on ? '#4a5480' : cs[j - 1]}" fill-opacity="${on ? 0.85 : n3(0.1 + 0.12 * t(j - 1))}" stroke="${on ? '#6b76a8' : cs[j - 1]}" stroke-opacity="${on ? 1 : n3(t(j - 1))}" stroke-width="1.6" ${on ? '' : 'stroke-dasharray="4 4"'}/>`; }
    o += line(PX, x - 34, base + 3, x + 34, base + 3, C.ink3, 2) + mth(x, base + 32, j === 0 ? '/I/' : j === 1 ? '/N/' : `/N/^{${j}}`, C.ink2, 24) + mth(x, base + 62, String(r), C.ink, 27, 'middle', 'font-weight="700"');
    if (j < J && t(j) > 0) o += tint(t(j), mth(x + gap / 2, base + 62, '−' + drops[j], cs[j], 25));
  });
  const by = 292, c = Math.min(46, 140 / drops[0]);
  drops.forEach((d, j) => { for (let i = 0; i < d; i++) o += tint(tb(j), box(150 + j * (c + 6), by + i * (c + 6), c, c, cs[j], 0.3)); });
  const last = step < 1 ? 0 : go(u, at[3], at[3] + 0.08); if (last > 0) for (let i = 0; i < drops[0]; i++) { const k = drops.filter(d => d > i).length; o += tint(last, mth(150 + 3 * (c + 6) + 22, by + i * (c + 6) + c / 2 + 9, `block of size ${k}`, C.ink, 24, 'start')); }
  put(root, '.fig', svg(520, 450, o)); const ans = root.querySelector('.ans'); if (ans) ans.style.opacity = n3(last);
}
const drawRanks = (root, step, u) => boxes(root, [4, 2, 1, 0], [0.12, 0.33, 0.6, 0.86], [0.22, 0.44, 0.71], step, u), drawQuestion = (root, step, u) => boxes(root, [6, 3, 1, 0], [0.07, 0.13, 0.19, 0.75], [0.26, 0.44, 0.61], step, u);

const PW = [m => 0.8 ** m, m => m * 0.8 ** (m - 1), m => m * (m - 1) / 2 * 0.8 ** (m - 2)];
function drawPowers(root, step, u) {
  const p = plane(620, 430, [-1.6, 32.8], [-0.75, 8.6]), mm = 3 * seg(u, 0.12, 0.34) + 2 * seg(u, 0.34, 0.45) + 5 * seg(u, 0.45, 0.63) + 22 * seg(u, 0.63, 0.95), k = Math.floor(mm + 1e-6), cs = [C.g, VI, C.o]; let o = '';
  for (let y = 0; y <= 8; y += 2) o += line(p, 0, y, 32, y, y ? C.grid : '#4a5268', y ? 1.2 : 1.8) + text(p.X(0) - 10, p.Y(y) + 6, y, C.ink3, 17, 'end'); for (let x = 5; x <= 30; x += 5) o += text(p.X(x), p.Y(0) + 24, x, C.ink3, 17); o += mth(p.X(31.4), p.Y(0) + 25, '/m/', C.ink2, 22);
  PW.forEach((f, i) => { const m0 = i === 2 ? 1 : 0; if (mm > m0 + 0.05) o += curve(p, f, m0, mm, cs[i], 3, 90, 'opacity="0.55"'); for (let q = 0; q <= k; q++) o += dot(p, q, f(q), cs[i], 4.5, ''); });
  if (mm > 5) o += mth(p.X(6.6), p.Y(2.25) - 4, '/m λ/^{/m/−1}', VI, 23, 'start'); if (mm > 14) o += mth(p.X(14.2), p.Y(6.7), '½ /m/(/m/−1) /λ/^{/m/−2}', C.o, 23, 'start');
  put(root, '.fig', svg(620, 430, o)); PW.forEach((f, i) => put(root, '.rd-' + i, `<b style="color:${cs[i]};font-size:28px">${f(k).toFixed(2)}</b>`)); say(root, '.rd-m', k);
}

function drawNode(root, step, u) {
  const p = plane(540, 500, [-1.62, 1.62], [-1.5, 1.5]), t = 5 * seg(u, 0.3, 0.87), q = [0, 1], pts = []; let o = grid(p, 0.5) + line(p, -2, 0, 2, 0, C.g, 3.5) + nodeFlow(p, 2.1, 20, (2 * u) % 1, '#3a4270', 1.8);
  for (let i = 0; i <= 60; i++) pts.push(NODE(q, t * i / 60)); o += path(p, pts, C.o, 4.5) + dot(p, ...NODE(q, t), C.o, 9) + mth(p.X(0) - 14, p.Y(1) + 4, '*x*(0)', C.o, 24, 'end');
  put(root, '.fig', svg(540, 500, o)); say(root, '.rd-t', t.toFixed(1)); say(root, '.rd-a', (t * Math.exp(-t)).toFixed(2)); say(root, '.rd-b', Math.exp(-t).toFixed(2));
}

function drawRoot(root, step, u) {
  // the eigenvalues 1 +- sqrt(eps) leave 1 infinitely steeply
  const p = plane(540, 430, [-0.012, 0.0425], [0.76, 1.24]), e = 0.04 * (1 - go(u, 0.05, 0.26)) ** 2 + 0.0016 * go(u, 0.38, 0.54), r = Math.sqrt(e), f = s => { const q = []; for (let i = 0; i <= 60; i++) { const z = 0.2 * i / 60; q.push([z * z, 1 + s * z]); } return q; }; let o = '';
  [0.8, 1, 1.2].forEach(y => { o +=  line(p, 0, y, 0.0425, y, C.grid, 1.2) + text(p.X(0) - 12, p.Y(y) + 6, y === 1 ? '1' : y.toFixed(1), C.ink3, 18, 'end'); }); o += line(p, 0, 0.78, 0, 1.22, '#4a5268', 1.8) + mth(p.X(0.0405), p.Y(1) + 28, '/ε/', C.ink2, 25) + mth(p.X(0) + 14, p.Y(1.22) + 4, 'eigenvalues', C.ink2, 21, 'start');
  o += path(p, f(1), C.g, 4) + path(p, f(-1), C.o, 4) + line(p, e, 1 - r, e, 1 + r, C.ink3, 2, DASH) + dot(p, e, 1 - r, r < 0.002 ? C.r : C.o, 9) + dot(p, e, 1 + r, r < 0.002 ? C.r : C.g, 9);
  put(root, '.fig', svg(540, 430, o));
}

const CT = [0.13, 0.19, 0.29, 0.32, 0.35, 0.39, 0.43, 0.47, 0.5, 0.53, 0.56, 0.6];
function drawCourse(root, step, u) { root.querySelectorAll('.chips span').forEach((n, i) => { n.style.opacity = n3(0.2 + 0.8 * go(u, CT[i], CT[i] + 0.05)); }); const f = root.querySelector('.idea'); if (f) f.style.opacity = n3(go(u, 0.64, 0.7)); }

const col2 = (c, h) => `<span style="color:${c}">${h}</span>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(12, 'The Jordan form', 'The simplest form of every square matrix'),
    steps: [{ anim: true, say: 'Welcome to the last class of this course. Some matrices have too few eigenvectors to be diagonalised. So what is the simplest form that every square matrix can take? The answer is the Jordan canonical form.' }],
  },
  {
    id: 'shear', chapter: 'Too few eigenvectors', draw: drawShear,
    html: head(1, 'Too few eigenvectors') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone>${M(R`S = ${pm('1&1', '0&1')}`, 30)}</div>
        <div data-u="1" data-gone>${M(R`\lambda = 1,\ 1 \qquad E_1 = \text{the } x\text{-axis}`)}</div>
        <div data-u="1" data-gone>${card('One line is missing', '<p>A basis of the plane needs two independent eigenvectors.</p>', 'bad')}</div>
        <div data-s="1" data-gone>${M(R`${pm('1&1', R`\varepsilon&1`)}: \quad \lambda = 1\pm\sqrt{\varepsilon}, \quad ${pm('1', R`\pm\sqrt{\varepsilon}`)}`)}<p class="center soft small">for ${m(R`\varepsilon > 0`)}: two eigenvalues, two eigenvector lines</p></div>
        <div data-s="1" data-gone class="readout"><div><span>${m(R`\varepsilon`)}</span><b class="rd-e"></b></div><div><span>slopes of the eigenvector lines</span><span class="rd-s" style="font-size:32px"></span></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the simplest example, a shear. Every arrow slides sideways, except those on the x axis. So there is only one line of eigenvectors. A basis of the plane would need two.' },
      { anim: true, say: 'Where did the second line go? Put a small positive number, epsilon, into the corner. Now there are two eigenvector lines, with slopes plus and minus root epsilon. Let epsilon go to zero, and they close up like scissors. At zero, two lines have become one.' },
    ],
  },
  {
    id: 'block', chapter: 'Jordan blocks', draw: drawBlock,
    html: head(1, 'Jordan blocks') + `<div class="stack tight"><div class="two" style="align-items:center;justify-items:center">
        <div><div class="fig"></div><p class="center soft" style="margin-top:12px">a Jordan block, ${m(R`J_3(\lambda)`)}</p></div>
        <div data-u="1" data-gone class="facts" style="width:440px"><div>${col2(C.g, m(R`\lambda`))} &nbsp;all along the diagonal</div><div>${col2(C.o, m('1'))} &nbsp;directly above it</div><div>${col2(C.ink3, m('0'))} &nbsp;everywhere else</div></div>
        <div data-s="1" data-gone><div class="fig2 fig"></div><p class="center soft" style="margin-top:12px">a Jordan matrix, made of blocks</p></div></div>
        <div data-s="1">${card('The goal', `<p class="center">Over ${m(R`\mathbb C`)}, every square matrix is similar to a Jordan matrix.</p>`, 'thm')}</div></div>`,
    steps: [
      { say: 'The way out is to allow ones just above the diagonal. A Jordan block has one eigenvalue all along its diagonal, ones directly above it, and zeros everywhere else.' },
      { say: 'And here is the goal. Over the complex numbers, every square matrix is similar to a matrix made of such blocks. To get there, we need two tools.' },
    ],
  },
  {
    id: 'cayley', chapter: 'The Cayley–Hamilton theorem', draw: drawPath,
    html: head(1, 'The Cayley–Hamilton theorem') + `<div class="stack tight" data-u="1" data-gone style="flex:1;justify-content:center">
        ${M(R`q(t) = t^2 + 3t + 7 \quad\longrightarrow\quad q(A) = A^2 + 3A + 7I`)}
        ${card('Cayley–Hamilton theorem', M(R`p_A(t) = \det(A - tI) \quad\Longrightarrow\quad p_A(A) = O`, 30) + '<p class="center">Every square matrix satisfies its own characteristic equation.</p>', 'thm')}</div>
      <div class="cols" data-s="1" data-gone style="flex:1"><div class="col" style="width:440px;flex:none"><div class="fig"></div></div><div class="col grow">
        ${M(R`A = ${pm('1&2', '3&4')}, \qquad p_A(t) = t^2 - 5t - 2`)}
        ${M(R`\underbrace{${pm('7&10', '15&22')}}_{A^2} - \underbrace{${pm('5&10', '15&20')}}_{5A} - \underbrace{${pm('2&0', '0&2')}}_{2I} = ${pm('0&0', '0&0')}`, 23)}
        <div data-s="2">${card('For every vector v', M(R`\textcolor{${VI}}{A^2${bf('v')}} \textcolor{${C.o}}{\,- 5A${bf('v')}} \textcolor{${C.g}}{\,- 2${bf('v')}} = ${bf('0')}`), 'ok')}</div></div></div>`,
    steps: [
      { say: 'First tool. You can put a matrix into a polynomial: write A in place of t, and give the constant term the identity matrix. The Cayley Hamilton theorem says: every square matrix satisfies its own characteristic equation.' },
      { say: 'Test it on this matrix. The trace is five and the determinant is minus two, so the polynomial is t squared, minus five t, minus two. Put the matrix in, and every entry cancels.' },
      { anim: true, say: 'As a picture: go along A squared v, then back along five A v, then back along two v. You are at zero again, whichever vector v you begin with.' },
    ],
  },
  {
    id: 'use', chapter: 'Using the theorem',
    html: head(1, 'Using the theorem') + `<div class="stack tight" style="gap:18px">
        ${card('An inverse', M(R`A^2 - 5A = 2I \quad\Longrightarrow\quad A^{-1} = \tfrac12(A - 5I) = \begin{pmatrix}-2&1\\ \tfrac32&-\tfrac12\end{pmatrix}`))}
        <div data-s="1">${card('Powers', M(R`A^2 = 5A + 2I \quad\Longrightarrow\quad A^3 = 5A^2 + 2A = 27A + 10I`))}</div>
        <div data-s="2">${card('Not a proof', M(R`p_A(A) = \det(A - A\,I) = \det O = 0`) + `<p class="center">${m('p_A(A)')} is a matrix, but a determinant is a number.</p>`, 'bad')}</div></div>`,
    steps: [
      { say: 'Move two I to the other side, take out a factor A, and you have the inverse: one half of A minus five I.' },
      { say: 'Powers get easy too. A squared is five A plus two I, so A cubed is twenty-seven A plus ten I. Every higher power comes down to A and I.' },
      { say: 'One warning. It is tempting to write A for t inside the determinant, and to say: the determinant of zero is zero. But that gives a number, and the theorem is about a matrix. The real proof uses the adjugate.' },
    ],
  },
  {
    id: 'minimal', chapter: 'The minimal polynomial',
    html: head(2, 'The minimal polynomial') + `<div class="stack tight" style="gap:16px;justify-content:flex-start">
        ${card('Definition', `<p>${m('m_A')} is the polynomial of smallest degree, with leading coefficient 1, such that ${m('m_A(A) = O')}. It divides ${m('p_A')} and has the same roots.</p>`)}
        <div data-u="1" data-gone style="margin-top:60px">${M(R`p_A(t) = \pm(t - \lambda_1)^{\textcolor{${C.y}}{m_1}}\cdots(t - \lambda_k)^{\textcolor{${C.y}}{m_k}}`)}<div style="height:26px"></div>${M(R`m_A(t) = (t - \lambda_1)^{\textcolor{${C.g}}{e_1}}\cdots(t - \lambda_k)^{\textcolor{${C.g}}{e_k}}, \qquad 1 \le \textcolor{${C.g}}{e_i} \le \textcolor{${C.y}}{m_i}`)}<p class="center soft small" style="margin-top:18px">for different ${m(R`\lambda_1, \dots, \lambda_k`)}, if ${m('p_A')} splits into linear factors</p></div>
        <div data-s="1" data-gone class="two">${card('Smaller one works', M(R`A = ${pm('2&1&-1', '0&0&2', '0&-1&3')}`, 22) + M(R`(A - 2I)(A - I) = O`, 23) + M(R`m_A(t) = (t - 2)(t - 1)`, 23), 'ok')}${card('Smaller one fails', M(R`B = ${pm('0&1&2', '0&2&0', '-1&1&3')}`, 22) + M(R`(B - 2I)(B - I) \neq O`, 23) + M(R`m_B(t) = (t - 2)^2(t - 1)`, 23), 'bad')}</div>
        <div data-s="2">${card('Theorem', `<p class="center">${m('A')} is diagonalisable ${m(R`\iff`)} ${m('m_A')} is a product of <b>different</b> linear factors.</p>`, 'thm')}</div></div>`,
    steps: [
      { say: 'Second tool. The characteristic polynomial always gives zero, but sometimes a smaller one does it too. The smallest is called the minimal polynomial. It divides the characteristic polynomial, and it has the same roots.' },
      { say: 'Here are the two matrices from the class on eigenvalues. Both have the double eigenvalue two, and the eigenvalue one. Try the smaller candidate, with t minus two only once. For the first matrix, the product is zero. For B it is not, so B needs the square.' },
      { say: 'And here is an exact test. A matrix is diagonalisable if and only if its minimal polynomial is a product of different linear factors. The first matrix passes, and B fails.' },
    ],
  },
  {
    id: 'generalised', chapter: 'Generalised eigenvectors', draw: drawFall,
    html: head(3, 'Generalised eigenvectors') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        ${card('Definition', M(R`${bf('v')} \neq ${bf('0')}, \quad (A - \lambda I)^k${bf('v')} = ${bf('0')} \text{ for some } k \ge 1`))}
        <div data-s="1" data-u="2" data-gone>${M(R`N = S - I = ${pm('0&1', '0&0')}`)}</div>
        <div data-s="1" data-u="2" data-gone class="facts"><div>${m('N')} &nbsp;pushes the plane onto the ${m('x')}-axis</div><div>${m('N^2 = O')} &nbsp;sends everything to zero</div></div>
        <div data-s="2" data-gone>${card('Primary decomposition', M(R`\mathbb C^n = K_1 \oplus K_2 \oplus \dots \oplus K_k`, 23) + `<p class="center">${m(R`\dim K_i`)} = multiplicity of ${m(R`\lambda_i`)} in ${m('p_A')}</p>`, 'thm')}</div>
        <div data-s="2" data-gone>${M(R`\text{on } K_i: \quad A = \lambda_iI + N_i, \quad N_i^{m_i} = O`, 23)}</div></div></div>`,
    steps: [
      { say: 'When there are too few eigenvectors, we enlarge the eigenspaces. A generalised eigenvector does not have to go to zero at once. It is enough if A minus lambda I sends it to zero after several steps.' },
      { anim: true, say: 'Take the shear again, and subtract the identity. Call the result N. Apply N once, and the whole plane falls onto the x axis. Apply it again, and everything lands on zero. So every vector here is a generalised eigenvector.' },
      { say: 'In general, each eigenvalue gets a generalised eigenspace, and its dimension is the algebraic multiplicity. Together, they fill the whole space. So we can study one eigenvalue at a time. There, A minus lambda I is nilpotent: some power of it is zero.' },
    ],
  },
  {
    id: 'chains', chapter: 'Jordan chains', draw: drawChain,
    html: head(4, 'Jordan chains') + `<div class="stack tight"><div class="fig"></div>
        <div data-u="1" data-gone style="height:262px;display:flex;flex-direction:column;justify-content:center;gap:26px">${M(R`N = A - \lambda I: \qquad N${bf('v')}_3 = ${bf('v')}_2, \quad N${bf('v')}_2 = ${bf('v')}_1, \quad N${bf('v')}_1 = ${bf('0')}, \quad ${bf('v')}_1 \neq ${bf('0')}`)}${card('Theorem', `<p class="center">If ${m('N')} is an ${m(R`n\times n`)} matrix with ${m('N^k = O')}, then the space has a basis made of such chains.</p>`, 'thm')}</div>
        <div data-s="1" data-gone class="two" style="align-items:center;grid-template-columns:1.25fr 1fr"><div class="facts"><div>${m(R`A${bf('v')}_1 = \textcolor{${C.g}}{\lambda${bf('v')}_1}`)}</div><div>${m(R`A${bf('v')}_2 = \textcolor{${C.g}}{${bf('v')}_1} + \textcolor{${VI}}{\lambda${bf('v')}_2}`)}</div><div>${m(R`A${bf('v')}_3 = \textcolor{${VI}}{${bf('v')}_2} + \textcolor{${C.o}}{\lambda${bf('v')}_3}`)}</div></div><div class="fig2 fig" style="justify-self:center"></div></div></div>`,
    steps: [
      { anim: true, say: 'How does a nilpotent matrix N act? It moves vectors along chains. Start with v three. N sends it to v two, then to v one, and then to zero. So v one, the last vector before zero, is a true eigenvector. Every nilpotent matrix has a basis made of such chains.' },
      { anim: true, say: 'Now use a chain as a basis, and read off the columns. A v one is lambda v one. A v two is v one plus lambda v two. A v three is v two plus lambda v three. That is a Jordan block: its ones are the steps of the chain.' },
    ],
  },
  {
    id: 'theorem', chapter: 'The Jordan canonical form', draw: drawJordan,
    html: head(4, 'The Jordan canonical form') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${card('Theorem', M(R`A = PJP^{-1}`, 28) + `<p class="center small">if ${m('p_A')} splits, for example over ${m(R`\mathbb C`)}; ${m('J')} is unique up to the order of its blocks</p>`, 'thm')}
        <div data-s="1" class="facts" style="font-size:23px"><div>number of blocks = geometric multiplicity</div><div>total size = algebraic multiplicity</div><div>largest block = exponent in ${m('m_A')}</div></div>
        <div data-s="1"><div class="same">${card('', `<p class="center">similar ${m(R`\iff`)} same Jordan form</p><p class="center soft small">for matrices whose characteristic polynomials split</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Put it all together, and you have the main theorem. If the characteristic polynomial splits into linear factors, the matrix is similar to a Jordan matrix like this one, with one block for each chain. Apart from the order of the blocks, it is unique.' },
      { anim: true, say: 'Eigenvalue two has two blocks here, so it has two independent eigenvectors. Their total size is four: its algebraic multiplicity. And the largest block has size three: the exponent in the minimal polynomial. So two such matrices are similar exactly when they have the same Jordan form.' },
    ],
  },
  {
    id: 'example', chapter: 'Computing a Jordan form', draw: draw3D,
    html: head(5, 'Computing a Jordan form') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        ${M(R`B = ${pm('0&1&2', '0&2&0', '-1&1&3')}, \quad \lambda = 2,\ 2,\ 1`)}
        ${M(R`E_2: \textcolor{${C.g}}{${bf('v')}_1 = (1,0,1)}, \quad E_1: \textcolor{${C.y}}{${bf('w')} = (2,0,1)}`, 22)}
        <div data-s="1">${M(R`(B - 2I)${bf('v')}_2 = ${bf('v')}_1 \;\Longrightarrow\; \textcolor{${VI}}{${bf('v')}_2 = (0,1,0)}`, 22)}</div>
        <div data-s="2">${M(R`P = ${pm(`${col(C.g, '1')}&${col(VI, '0')}&${col(C.y, '2')}`, `${col(C.g, '0')}&${col(VI, '1')}&${col(C.y, '0')}`, `${col(C.g, '1')}&${col(VI, '0')}&${col(C.y, '1')}`)}, \quad J = ${pm('2&1&0', '0&2&0', '0&0&1')}`)}${M(R`B = PJP^{-1}`)}</div></div></div>`,
    steps: [
      { say: 'Let us compute one: the matrix B, which cannot be diagonalised. Two is a double eigenvalue with only one line of eigenvectors, so it gets one block, of size two. The eigenvalue one gives the eigenvector w.' },
      { anim: true, say: 'The chain needs a second vector: B minus two I must send v two to v one. The second unit vector does it. In the picture, B stretches v two by the factor two, and then adds one step along v one.' },
      { say: 'Put the three vectors into the columns of P. Keep the chain in order, with the eigenvector first. Then B equals P J P inverse.' },
    ],
  },
  {
    id: 'ranks', chapter: 'Block sizes from ranks', draw: drawRanks,
    html: head(5, 'Block sizes from ranks') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow">
        ${M(R`M = ${pm('2&2&0&-1', '-1&2&1&0', '0&2&2&-1', '-1&0&1&2')}, \quad N = M - 2I`, 23)}
        ${M(R`p_M(t) = (t - 2)^4`)}
        <div data-s="1">${card('Counting rule', M(R`\text{blocks of size} \ge j \,=\, \operatorname{rank}N^{j-1} - \operatorname{rank}N^j`, 21), 'thm')}</div>
        <div data-s="1"><div class="ans">${M(R`J = J_3(2) \oplus J_1(2)`)}</div></div></div></div>`,
    steps: [
      { say: 'For larger matrices, count with ranks. This four by four matrix has only the eigenvalue two. Let N be M minus two I. The identity has rank four. N has rank two, N squared has rank one, and N cubed is zero.' },
      { anim: true, say: 'Look at the drops. The first drop is two, so there are two blocks. The second drop is one: only one block has size at least two. The third drop is one again: that block has size at least three. So the sizes are three and one.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(5, 'Try one yourself') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>A ${m(R`6\times6`)} matrix ${m('A')} has only the eigenvalue 5. With ${m('N = A - 5I')}, the ranks of ${m('N, N^2, N^3')} are 3, 1 and 0. Find the blocks of its Jordan form.</p>`)}
        <div data-s="1">${M(R`6 - 3 = 3, \quad 3 - 1 = 2, \quad 1 - 0 = 1`)}</div>
        <div data-s="1"><div class="ans">${M(R`J = J_3(5) \oplus J_2(5) \oplus J_1(5)`)}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. A six by six matrix has only the eigenvalue five. The ranks of A minus five I, its square, and its cube are three, one and zero. Which blocks does it have? Pause the video to try it.' },
      { anim: true, say: 'The drops are three, two and one. So there are three blocks. Two of them have size at least two, and one has size three. So the sizes are three, two and one.' },
    ],
  },
  {
    id: 'powers', chapter: 'Powers of a block', draw: drawPowers,
    html: head(6, 'Powers of a block') + `<div class="stack" data-u="1" data-gone style="flex:1;justify-content:center">${M(R`J = \lambda I + N, \qquad N^3 = O`)}${M(R`J^m = \lambda^mI + m\lambda^{m-1}N + \tbinom m2\lambda^{m-2}N^2 = \begin{pmatrix}\textcolor{${C.g}}{\lambda^m}&\textcolor{${VI}}{m\lambda^{m-1}}&\textcolor{${C.o}}{\binom m2\lambda^{m-2}}\\0&\textcolor{${C.g}}{\lambda^m}&\textcolor{${VI}}{m\lambda^{m-1}}\\0&0&\textcolor{${C.g}}{\lambda^m}\end{pmatrix}`)}</div>
      <div class="cols" data-s="1" data-gone style="flex:1"><div class="col" style="width:620px;flex:none"><div class="fig"></div></div><div class="col grow">
        ${M(R`\lambda = 0.8: \quad J^m = \begin{pmatrix}\textcolor{${C.g}}{\bullet}&\textcolor{${VI}}{\bullet}&\textcolor{${C.o}}{\bullet}\\0&\textcolor{${C.g}}{\bullet}&\textcolor{${VI}}{\bullet}\\0&0&\textcolor{${C.g}}{\bullet}\end{pmatrix}`)}
        <div class="readout"><div><span>power ${m('m')}</span><b class="rd-m" style="font-size:28px"></b></div><div><span style="color:${C.g}">diagonal entry</span><span class="rd-0"></span></div><div><span style="color:${VI}">entry above it</span><span class="rd-1"></span></div><div><span style="color:${C.o}">corner entry</span><span class="rd-2"></span></div></div></div></div>`,
    steps: [
      { say: 'Jordan blocks are easy to compute with. Write the block as lambda I plus N. N cubed is zero, so the binomial theorem stops after three terms. What is new are the factors in front: they grow with m.' },
      { anim: true, say: 'Take lambda equal to zero point eight. The diagonal entry decays from the start. But the entry above it first doubles, and the corner entry climbs to about seven and a half. Only then does the decay win. Eigenvalues tell you the long run, and chains tell you what comes before.' },
    ],
  },
  {
    id: 'node', chapter: 'Differential equations', draw: drawNode,
    html: head(6, 'Differential equations') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${M(R`${bf('x')}' = ${pm('-1&1', '0&-1')}${bf('x')}, \quad ${bf('x')}(0) = ${pm('0', '1')}`)}
        ${M(R`${bf('x')}(t) = ${pm(R`t\,e^{-t}`, 'e^{-t}')}`)}
        <div class="readout"><div class="wide"><span>time ${m('t')}</span><b class="rd-t"></b></div><div><span>${m('t\\,e^{-t}')}</span><b class="rd-a"></b></div><div><span>${m('e^{-t}')}</span><b class="rd-b"></b></div></div></div></div>`,
    steps: [
      { anim: true, say: 'The same happens in differential equations. This system has a Jordan block with eigenvalue minus one. One component of the solution is t times e to the minus t, and that factor t is the mark of the block. All paths run into zero, and they all bend towards the only eigenvector line. In mechanics, this is critical damping.' },
    ],
  },
  {
    id: 'numerics', chapter: 'Why software avoids it', draw: drawRoot,
    html: head(6, 'Why software avoids it') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${M(R`${pm('1&1', R`\varepsilon&1`)}: \quad \lambda = 1\pm\sqrt{\varepsilon}`)}
        ${card('Warning', `<p>For ${m(R`\varepsilon = 10^{-16}`)} the eigenvalues move by ${m('10^{-8}')}, and the Jordan block is gone.</p>`, 'warn')}
        <div data-s="1">${card('Schur decomposition', M(R`A = UTU^*`) + `<p class="center small">${m('U')} unitary, ${m('T')} upper triangular</p>`, 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'The Jordan form is a tool for thinking, not for computing. Remember epsilon: the smallest error in one entry can split the double eigenvalue, and the block is gone. Here an error of ten to the minus sixteen moves the eigenvalues by ten to the minus eight.' },
      { say: 'So software uses the Schur decomposition instead. It only makes the matrix triangular, but with a unitary change of basis, and that does not magnify errors.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(7, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`p_A(A) = O, \qquad m_A \text{ divides } p_A`)}<p>Diagonalisable exactly when ${m('m_A')} has only different linear factors.</p></div>
        <div data-s="1" class="card">${M(R`A = PJP^{-1}, \qquad J = J_{k_1}(\lambda_1) \oplus \dots \oplus J_{k_s}(\lambda_s)`)}<p>If ${m('p_A')} splits: one block for each chain. The ranks of ${m(R`(A - \lambda I)^j`)} give the sizes.</p></div>
        <div data-s="1" class="card">${M(R`m\lambda^{m-1}, \qquad t\,e^{\lambda t}`)}<p>The ones above the diagonal bring extra factors, and growth before decay.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. Every square matrix satisfies its own characteristic equation, and its minimal polynomial tells you whether it can be diagonalised.' },
      { say: 'Over the complex numbers, every square matrix has a Jordan form, with one block for each chain, and ranks give you the sizes. The ones above the diagonal put extra factors into powers and exponentials, so something can grow before it decays.' },
    ],
  },
  {
    id: 'course', chapter: 'The end of the course', draw: drawCourse,
    html: head(7, 'The end of the course') + `<div class="stack"><div class="chips"><span>Linear systems</span><span>Matrices</span><span>Vector spaces</span><span>Basis and dimension</span><span>Linear maps</span><span>Determinants</span><span>Eigenvalues</span><span>Inner products</span><span>Least squares</span><span>Spectral theorem</span><span>Singular values</span><span style="border-color:${C.g}">Jordan form</span></div>
        <div class="idea">${card('', '<p class="center">Twelve chapters, one idea: choose the basis in which the problem is simple.</p>', 'thm')}</div></div>`,
    steps: [
      { anim: true, say: 'And that completes linear algebra. We began by solving systems of equations. We met vector spaces and linear maps, determinants and eigenvalues, and then lengths and angles. Again and again, one idea did the work: choose the basis in which the problem is simple. Try the exercises below, and thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/jordan-form'] = { scenes: SCENES, ...{"duration":506.4,"steps":[{"scene":0,"step":0,"start":0.0,"end":13.5667},{"scene":1,"step":0,"start":13.5667,"end":26.2},{"scene":1,"step":1,"start":26.2,"end":43.8},{"scene":2,"step":0,"start":43.8,"end":53.7},{"scene":2,"step":1,"start":53.7,"end":63.7},{"scene":3,"step":0,"start":63.7,"end":77.5667},{"scene":3,"step":1,"start":77.5667,"end":89.9},{"scene":3,"step":2,"start":89.9,"end":99.8667},{"scene":4,"step":0,"start":99.8667,"end":106.1667},{"scene":4,"step":1,"start":106.1667,"end":116.5},{"scene":4,"step":2,"start":116.5,"end":130.2},{"scene":5,"step":0,"start":130.2,"end":144.6},{"scene":5,"step":1,"start":144.6,"end":162.2},{"scene":5,"step":2,"start":162.2,"end":173.8},{"scene":6,"step":0,"start":173.8,"end":186.4333},{"scene":6,"step":1,"start":186.4333,"end":202.0667},{"scene":6,"step":2,"start":202.0667,"end":219.2},{"scene":7,"step":0,"start":219.2,"end":239.0},{"scene":7,"step":1,"start":239.0,"end":255.8333},{"scene":8,"step":0,"start":255.8333,"end":270.2333},{"scene":8,"step":1,"start":270.2333,"end":288.3667},{"scene":9,"step":0,"start":288.3667,"end":302.5},{"scene":9,"step":1,"start":302.5,"end":315.6667},{"scene":9,"step":2,"start":315.6667,"end":325.0333},{"scene":10,"step":0,"start":325.0333,"end":341.4},{"scene":10,"step":1,"start":341.4,"end":357.5667},{"scene":11,"step":0,"start":357.5667,"end":372.9333},{"scene":11,"step":1,"start":372.9333,"end":384.8667},{"scene":12,"step":0,"start":384.8667,"end":398.4667},{"scene":12,"step":1,"start":398.4667,"end":416.5},{"scene":13,"step":0,"start":416.5,"end":437.3},{"scene":14,"step":0,"start":437.3,"end":452.1333},{"scene":14,"step":1,"start":452.1333,"end":462.1333},{"scene":15,"step":0,"start":462.1333,"end":470.8667},{"scene":15,"step":1,"start":470.8667,"end":484.7},{"scene":16,"step":0,"start":484.7,"end":506.4}],"cues":[[0.3,2.96,"Welcome to the last class of this course."],[2.96,6.98,"Some matrices have too few eigenvectors to be diagonalised."],[6.98,10.78,"So what is the simplest form that every square matrix can take?"],[10.78,13.57,"The answer is the Jordan canonical form."],[13.87,16.76,"Here is the simplest example, a shear."],[16.76,20.94,"Every arrow slides sideways, except those on the x axis."],[20.94,23.96,"So there is only one line of eigenvectors."],[23.96,26.2,"A basis of the plane would need two."],[26.5,28.69,"Where did the second line go?"],[28.69,32.4,"Put a small positive number, epsilon, into the corner."],[32.4,37.15,"Now there are two eigenvector lines, with slopes plus and minus root epsilon."],[37.15,40.96,"Let epsilon go to zero, and they close up like scissors."],[40.96,43.8,"At zero, two lines have become one."],[44.1,47.42,"The way out is to allow ones just above the diagonal."],[47.42,53.7,"A Jordan block has one eigenvalue all along its diagonal, ones directly above it, and zeros everywhere else."],[54.0,55.83,"And here is the goal."],[55.83,61.14,"Over the complex numbers, every square matrix is similar to a matrix made of such blocks."],[61.14,63.7,"To get there, we need two tools."],[64.0,65.48,"First tool."],[65.48,72.04,"You can put a matrix into a polynomial: write A in place of t, and give the constant term the identity matrix."],[72.04,77.57,"The Cayley–Hamilton theorem says: every square matrix satisfies its own characteristic equation."],[77.87,79.97,"Test it on this matrix."],[79.97,87.09,"The trace is five and the determinant is minus two, so the polynomial is t squared, minus five t, minus two."],[87.09,89.9,"Put the matrix in, and every entry cancels."],[90.2,96.27,"As a picture: go along A squared v, then back along five A v, then back along two v."],[96.27,99.87,"You are at zero again, whichever vector v you begin with."],[100.17,106.17,"Move two I to the other side, take out a factor A, and you have the inverse: one half of A minus five I."],[106.47,108.42,"Powers get easy too."],[108.42,113.67,"A squared is five A plus two I, so A cubed is twenty-seven A plus ten I."],[113.67,116.5,"Every higher power comes down to A and I."],[116.8,118.28,"One warning."],[118.28,124.23,"It is tempting to write A for t inside the determinant, and to say: the determinant of zero is zero."],[124.23,127.73,"But that gives a number, and the theorem is about a matrix."],[127.73,130.2,"The real proof uses the adjugate."],[130.5,132.06,"Second tool."],[132.06,137.74,"The characteristic polynomial always gives zero, but sometimes a smaller one does it too."],[137.74,140.74,"The smallest is called the minimal polynomial."],[140.74,144.6,"It divides the characteristic polynomial, and it has the same roots."],[144.9,148.44,"Here are the two matrices from the class on eigenvalues."],[148.44,152.37,"Both have the double eigenvalue two, and the eigenvalue one."],[152.37,156.24,"Try the smaller candidate, with t minus two only once."],[156.24,159.37,"For the first matrix, the product is zero."],[159.37,162.2,"For B it is not, so B needs the square."],[162.5,164.78,"And here is an exact test."],[164.78,170.73,"A matrix is diagonalisable if and only if its minimal polynomial is a product of different linear factors."],[170.73,173.8,"The first matrix passes, and B fails."],[174.1,178.19,"When there are too few eigenvectors, we enlarge the eigenspaces."],[178.19,182.15,"A generalised eigenvector does not have to go to zero at once."],[182.15,186.43,"It is enough if A minus lambda I sends it to zero after several steps."],[186.73,189.92,"Take the shear again, and subtract the identity."],[189.92,191.71,"Call the result N."],[191.71,195.69,"Apply N once, and the whole plane falls onto the x axis."],[195.69,198.99,"Apply it again, and everything lands on zero."],[198.99,202.07,"So every vector here is a generalised eigenvector."],[202.37,208.8,"In general, each eigenvalue gets a generalised eigenspace, and its dimension is the algebraic multiplicity."],[208.8,211.45,"Together, they fill the whole space."],[211.45,214.68,"So we can study one eigenvalue at a time."],[214.68,219.2,"There, A minus lambda I is nilpotent: some power of it is zero."],[219.5,222.21,"How does a nilpotent matrix N act?"],[222.21,224.82,"It moves vectors along chains."],[224.82,226.78,"Start with v three."],[226.78,230.92,"N sends it to v two, then to v one, and then to zero."],[230.92,235.4,"So v one, the last vector before zero, is a true eigenvector."],[235.4,239.0,"Every nilpotent matrix has a basis made of such chains."],[239.3,242.81,"Now use a chain as a basis, and read off the columns."],[242.81,245.46,"A v one is lambda v one."],[245.46,248.77,"A v two is v one plus lambda v two."],[248.77,252.17,"A v three is v two plus lambda v three."],[252.17,255.83,"That is a Jordan block: its ones are the steps of the chain."],[256.13,259.12,"Put it all together, and you have the main theorem."],[259.12,267.48,"If the characteristic polynomial splits into linear factors, the matrix is similar to a Jordan matrix like this one, with one block for each chain."],[267.48,270.23,"Apart from the order of the blocks, it is unique."],[270.53,275.34,"Eigenvalue two has two blocks here, so it has two independent eigenvectors."],[275.34,279.22,"Their total size is four: its algebraic multiplicity."],[279.22,283.82,"And the largest block has size three: the exponent in the minimal polynomial."],[283.82,288.37,"So two such matrices are similar exactly when they have the same Jordan form."],[288.67,293.29,"Let us compute one: the matrix B, which cannot be diagonalised."],[293.29,299.59,"Two is a double eigenvalue with only one line of eigenvectors, so it gets one block, of size two."],[299.59,302.5,"The eigenvalue one gives the eigenvector w."],[302.8,307.85,"The chain needs a second vector: B minus two I must send v two to v one."],[307.85,310.23,"The second unit vector does it."],[310.23,315.67,"In the picture, B stretches v two by the factor two, and then adds one step along v one."],[315.97,318.89,"Put the three vectors into the columns of P."],[318.89,322.23,"Keep the chain in order, with the eigenvector first."],[322.23,325.03,"Then B equals P J P inverse."],[325.33,328.29,"For larger matrices, count with ranks."],[328.29,332.16,"This four by four matrix has only the eigenvalue two."],[332.16,334.68,"Let N be M minus two I."],[334.68,337.07,"The identity has rank four."],[337.07,341.4,"N has rank two, N squared has rank one, and N cubed is zero."],[341.7,343.4,"Look at the drops."],[343.4,346.72,"The first drop is two, so there are two blocks."],[346.72,351.04,"The second drop is one: only one block has size at least two."],[351.04,355.26,"The third drop is one again: that block has size at least three."],[355.26,357.57,"So the sizes are three and one."],[357.87,359.66,"Here is one for you."],[359.66,363.51,"A six by six matrix has only the eigenvalue five."],[363.51,368.99,"The ranks of A minus five I, its square, and its cube are three, one and zero."],[368.99,371.08,"Which blocks does it have?"],[371.08,372.93,"Pause the video to try it."],[373.23,376.07,"The drops are three, two and one."],[376.07,378.1,"So there are three blocks."],[378.1,381.91,"Two of them have size at least two, and one has size three."],[381.91,384.87,"So the sizes are three, two and one."],[385.17,387.89,"Jordan blocks are easy to compute with."],[387.89,390.57,"Write the block as lambda I plus N."],[390.57,395.4,"N cubed is zero, so the binomial theorem stops after three terms."],[395.4,398.47,"What is new are the factors in front: they grow with m."],[398.77,401.57,"Take lambda equal to zero point eight."],[401.57,404.52,"The diagonal entry decays from the start."],[404.52,409.97,"But the entry above it first doubles, and the corner entry climbs to about seven and a half."],[409.97,412.28,"Only then does the decay win."],[412.28,416.5,"Eigenvalues tell you the long run, and chains tell you what comes before."],[416.8,419.76,"The same happens in differential equations."],[419.76,423.55,"This system has a Jordan block with eigenvalue minus one."],[423.55,429.57,"One component of the solution is t times e to the minus t, and that factor t is the mark of the block."],[429.57,434.62,"All paths run into zero, and they all bend towards the only eigenvector line."],[434.62,437.3,"In mechanics, this is critical damping."],[437.6,441.24,"The Jordan form is a tool for thinking, not for computing."],[441.24,447.29,"Remember epsilon: the smallest error in one entry can split the double eigenvalue, and the block is gone."],[447.29,452.13,"Here an error of ten to the minus sixteen moves the eigenvalues by ten to the minus eight."],[452.43,455.9,"So software uses the Schur decomposition instead."],[455.9,462.13,"It only makes the matrix triangular, but with a unitary change of basis, and that does not magnify errors."],[462.43,464.0,"Let us sum up."],[464.0,470.87,"Every square matrix satisfies its own characteristic equation, and its minimal polynomial tells you whether it can be diagonalised."],[471.17,478.16,"Over the complex numbers, every square matrix has a Jordan form, with one block for each chain, and ranks give you the sizes."],[478.16,484.7,"The ones above the diagonal put extra factors into powers and exponentials, so something can grow before it decays."],[485.0,487.39,"And that completes linear algebra."],[487.39,490.59,"We began by solving systems of equations."],[490.59,496.61,"We met vector spaces and linear maps, determinants and eigenvalues, and then lengths and angles."],[496.61,501.8,"Again and again, one idea did the work: choose the basis in which the problem is simple."],[501.8,505.13,"Try the exercises below, and thank you for watching."]]} };
})();
