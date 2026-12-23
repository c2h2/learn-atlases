/* Made by /videos/classes/build.py from kit.js and scenes/maths/linear-algebra/linear-maps.js: change those, not this file. */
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

/* Class video for maths/linear-algebra/linear-maps: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js.
 * Colours: green and orange are the first and the second basis vector (and the columns of a matrix), blue the image, yellow the
 * kernel, violet the images of a grid. data-at="k:a" fades an element in at the moment u = a of step k; every range of go()
 * below is the place of its phrase in work/.../linear-maps/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const op = f => `opacity="${n2(f)}"`, MESH = '#46507c';
/** The grid of the plane after the map N, moved by o. */
function mesh(p, N, { col = MESH, n = 8, w = 1.4, o = [0, 0], f = 1 } = {}) {
  let s = ''; for (let k = -n; k <= n; k++) s += line(p, ...add(o, mul(N, [k, -n])), ...add(o, mul(N, [k, n])), col, w) + line(p, ...add(o, mul(N, [-n, k])), ...add(o, mul(N, [n, k])), col, w);
  return f < 1 ? `<g ${op(f)}>${s}</g>` : s;
}
/** An arrow from a to b that grows with f. */
const grow = (p, a, b, c, w, f) => f > 0 ? arrow(p, ...a, ...[lerp(a[0], b[0], f), lerp(a[1], b[1], f)], c, w) : '';
/** A label without its dark halo, for places where no line passes. */
const plain = s => s.replace(/stroke="#131722" stroke-width="6" /g, '');
const O2 = [0, 0], on2 = (N, q) => q.map(v => mul(N, v)), FLAG = [[0.3, 0.2], [0.5, 0.2], [0.5, 0.75], [1.35, 1.15], [0.3, 1.6]];
/** A stage of a movement: keys [u, matrix]; between two of them the matrix changes smoothly. */
function through(keys, u) { let i = 0; while (i < keys.length - 2 && u > keys[i + 1][0]) i++; const [a, M0] = keys[i], [b, M1] = keys[i + 1]; return mix(M0, M1, go(u, a, b)); }

function drawTitle(root, step, u) {
  // the grid is sheared, turned, pressed onto a line and opened again
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), t = rot(38 * RAD), N = through([[0, I2], [0.18, [[1, 0.7], [0, 1]]], [0.24, [[1, 0.7], [0, 1]]], [0.36, t], [0.44, t], [0.55, [[0.8, 0.4], [0.4, 0.2]]], [0.6, [[0.8, 0.4], [0.4, 0.2]]], [0.86, [[1.2, -0.6], [0.4, 1]]]], u);
  put(root, '.fig', svg(1280, 720, mesh(p, N, { col: '#2a3350', n: 16 }) + arrow(p, 0, 0, ...mul(N, [3.2, 0]), C.g, 7) + arrow(p, 0, 0, ...mul(N, [0, 3.2]), C.o, 7), null));
}

const RT = [[0.9, -0.8], [0.35, 0.9]], RU = [2, 0.5], RV = [0.5, 1.5];
function drawRules(root, step, u) {
  // left a u + b v, right its image a T(u) + b T(v)
  const p = plane(470, 380, [-1, 4.2], [-0.6, 3.6]), q = plane(470, 380, [-2.2, 3], [-0.6, 3.6]), s0 = step < 1, s1 = step === 1, k = step > 1 ? 1 - go(u, 0.25, 0.42) : 1, w = s1 ? go(u, 0.6, 0.94) : 0;
  const a = s0 ? 1 : s1 ? 1 - 0.5 * Math.sin(Math.PI * w) + 0.1 * w : 1.1 * k, b = s0 ? 1 : s1 ? 1 + 0.4 * go(u, 0.24, 0.42) - 0.7 * w : 0.7 * k;
  const others = s0 ? 1 : s1 ? 1 - go(u, 0.02, 0.08) + go(u, 0.56, 0.62) : 1, at = (x, y) => s0 ? go(u, x, y) : 1, f = { u: at(0.05, 0.11), Tu: at(0.17, 0.23), v: at(0.5, 0.55), sum: at(0.58, 0.64), Tsum: at(0.68, 0.74), Tv: at(0.78, 0.83), para: at(0.86, 0.91) };
  const one = (r, U, V, n, su, sv, ss, sp) => {
    const A = scl(U, a), B = scl(V, b), S = add(A, B), nm = (x, s) => s0 || (s1 && u < 0.58 && x === 'a') ? s : `/${x}/&#8202;${s}`; let o = grid(r);
    if (k > 0.02) {
      o += `<g ${op(others)}>` + (sp > 0 ? line(r, ...A, ...S, C.ink3, 2, DASH + ' ' + op(sp)) + line(r, ...B, ...S, C.ink3, 2, DASH + ' ' + op(sp)) : '') + grow(r, O2, A, C.g, 5, su) + grow(r, O2, S, '#ffffff', 5.5, ss) + '</g>' + grow(r, O2, B, C.o, 5, sv);
      const lab = step > 1 ? 1 - go(u, 0.22, 0.27) : 1, v1 = s1 && u < 0.58, name = x => n ? `/T/(/${x}/)` : `/${x}/`, g = (s, z) => s.replace('<text', `<text ${op(z * lab)}`);
      if (su > 0) o += g(n ? mth(r.X(A[0]) + 18, r.Y(A[1]) + 26, nm('a', name('u')), C.g, 25, 'start') : tip(r, A, nm('a', name('u')), C.g, 24, 25), su * others);
      if (sv > 0) o += g(mth(r.X(B[0]) - 12, r.Y(B[1]) - (n ? 10 : 14), v1 ? (b > 1.01 ? fx(b, 1) + '&#8202;' : '') + name('v') : nm('b', name('v')), C.o, 25, 'end'), sv);
      if (ss > 0 && (!v1 || u < 0.3)) o += g(mth(r.X(S[0]) + (n ? 0 : 6), r.Y(S[1]) - 18, s0 || v1 ? (n ? '/T/(/u/ + /v/)' : '/u/ + /v/') : (n ? '/a/ /T/(/u/) + /b/ /T/(/v/)' : '/a/&#8202;/u/ + /b/&#8202;/v/'), '#ffffff', 25), ss * others);
    }
    if (step > 1) { const z = go(u, 0.4, 0.46), pulse = 9 + 5 * during(u, 0.46, 0.7); o += dot(r, 0, 0, '#ffffff', pulse, op(z)) + mth(r.X(0) + 26, r.Y(0) - 14, '0', '#ffffff', 27, 'middle', op(z)); }
    return svg(470, 380, o);
  };
  figs(root, one(p, RU, RV, 0, f.u, f.v, f.sum, f.sum), one(q, mul(RT, RU), mul(RT, RV), 1, f.Tu, f.Tv, Math.max(f.Tsum, 0), f.para));
}

function drawTests(root, step, u) {
  const W = 352, H = 280, p = plane(W, H, [-3, 3], [-2.386, 2.386]), done = k => step > k; let o = '';
  const N = rot(50 * RAD * (done(0) ? 1 : go(u, 0.2, 0.44))), a = mul(N, [1.4, 0.2]), b = mul(N, [0.3, 1.1]), s = add(a, b);
  o = grid(p) + mesh(p, N, { n: 5 }) + area(p, [O2, a, s, b], C.acc, 'opacity="0.22"') + line(p, ...a, ...s, C.ink3, 2, DASH) + line(p, ...b, ...s, C.ink3, 2, DASH) + arrow(p, 0, 0, ...a, C.g, 4.5) + arrow(p, 0, 0, ...b, C.o, 4.5) + arrow(p, 0, 0, ...s, '#ffffff', 4.5);
  const t = scl([1.3, 0.8], step < 1 ? 0 : done(1) ? 1 : go(u, 0.42, 0.68)); let e = grid(p) + mesh(p, I2, { n: 5, o: t }) + dot(p, 0, 0, C.ink3, 6, '') + arrow(p, 0, 0, ...t, C.r, 4.5) + dot(p, ...t, '#ffffff', 8) + (t[0] > 0.6 ? mth(p.X(t[0] / 2) + 4, p.Y(t[1] / 2) - 14, '*b*', C.r, 26) : '');
  const q = plane(W, H, [-0.75, 5.25], [-0.55, 4.222]), g = (x, y) => step < 2 ? 0 : go(u, x, y), S = v => [v[0] + v[1], v[0] * v[1]]; let r = grid(q) + dot(q, 0, 0, '#ffffff', 8 + 4 * during(step < 2 ? 0 : u, 0.31, 0.46));
  const go1 = (v, x, y, l0, l1) => { const f = g(x, y), z = S(v), c = add(scl(v, 1 - f), z, f), h = g(x - 0.05, x); return dot(q, ...v, C.ink3, 7) + mth(q.X(v[0]) - 12, q.Y(v[1]) + (v[0] > 1 ? -8 : -10), l0, C.ink2, 21, 'end') + (h > 0 ? arrow(q, ...v, ...c, C.acc, 2.5, 0.7 * f) + dot(q, ...c, '#ffffff', 8, op(h)) + mth(q.X(z[0]) + (v[0] > 1 ? -14 : 4), q.Y(z[1]) + (v[0] > 1 ? 7 : 28), l1, '#ffffff', 22, v[0] > 1 ? 'end' : 'start', op(g(y, y + 0.03))) : ''); };
  const w = g(0.9, 0.95); r += line(q, 0, 0, 4, 2, C.g, 2.5, DASH + ' ' + op(w)) + go1([1, 1], 0.55, 0.62, '(1, 1)', '(2, 1)') + go1([2, 2], 0.73, 0.8, '(2, 2)', '(4, 4)') + `<circle cx="${n2(q.X(4))}" cy="${n2(q.Y(2))}" r="9" fill="none" stroke="${C.g}" stroke-width="3" ${op(w)}/>` + mth(q.X(4) + 4, q.Y(2) + 34, '(4, 2)', C.g, 22, 'middle', op(w));
  figs(root, svg(W, H, o), svg(W, H, e), svg(W, H, r));
}

const BA = [[2, -1], [1, 1]];
function drawBasis(root, step, u) {
  const p = plane(470, 340, [-2.2, 4.85], [-0.95, 4.15]), s0 = step < 1, at = (a, b) => s0 ? go(u, a, b) : 1, st = at(0.5, 0.65), lx = at(0.63, 0.68);
  const stair = (N, f, w) => { const a = mul(N, [1, 0]), b = mul(N, [2, 0]), c = mul(N, [2, 1]); return grow(p, a, b, C.g, w, seg(f, 0, 0.5)) + grow(p, b, c, C.o, w, seg(f, 0.5, 1)); };
  let l = grid(p) + (step === 1 ? mesh(p, I2, { f: go(u, 0.02, 0.1), n: 5 }) : step > 1 ? mesh(p, I2, { n: 5 }) : '') + `<g opacity="0.6">${stair(I2, st, 4)}</g>` + grow(p, O2, [2, 1], '#ffffff', 5, lx) + arrow(p, 0, 0, 1, 0, C.g, 6) + arrow(p, 0, 0, 0, 1, C.o, 6);
  l += mth(p.X(0.62), p.Y(0) + 34, '*e*_{1}', C.g, 26) + mth(p.X(0) - 26, p.Y(0.62), '*e*_{2}', C.o, 26) + mth(p.X(2) + 18, p.Y(1) - 10, '*x*', '#ffffff', 27, 'middle', op(lx));
  const s = step !== 1 ? 1 : 1 - go(u, 0.04, 0.18) + go(u, 0.24, 0.46), N = mix(I2, BA, s), f1 = at(0.29, 0.36), f2 = at(0.37, 0.44), t = at(0.76, 0.92), z = at(0.93, 0.97), n = s > 0.97 ? 1 : 0; let r = grid(p);
  if (step > 0) r += mesh(p, N, { f: step > 1 ? 1 : go(u, 0.02, 0.1), n: 6 });
  if (step === 1) { const h = [during(u, 0.6, 0.77), during(u, 0.79, 0.96)]; for (let k = -6; k <= 6; k++) h.forEach((f, i) => { if (f > 0) r += line(p, ...mul(N, i ? [k, -9] : [-9, k]), ...mul(N, i ? [k, 9] : [9, k]), '#a9a1ff', 2.6, op(f)); }); }
  r += `<g opacity="0.6">${stair(N, t, 4)}</g>` + grow(p, O2, mul(N, [2, 1]), '#ffffff', 5, z) + grow(p, O2, mul(N, [1, 0]), C.g, 6, f1) + grow(p, O2, mul(N, [0, 1]), C.o, 6, f2);
  if (n) r += mth(p.X(1.25) + 14, p.Y(0.62) + 34, '/T/(*e*_{1})', C.g, 25, 'middle', op(f1)) + mth(p.X(-1) - 18, p.Y(1) - 18, '/T/(*e*_{2})', C.o, 25, 'middle', op(f2)) + mth(p.X(3) + 10, p.Y(3) - 18, '/T/(*x*)', '#ffffff', 26, 'middle', op(z));
  figs(root, svg(470, 340, l), svg(470, 340, r));
}

function drawGallery(root, step, u) {
  const p = plane(270, 270, [-2.1, 2.1], [-2.1, 2.1]), th = 40 * RAD * (step > 0 ? 1 : go(u, 0.24, 0.44)), sh = step > 0 ? 1 : go(u, 0.83, 0.93), re = step < 1 ? 0 : go(u, 0.2, 0.36), pr = step < 1 ? 0 : go(u, 0.64, 0.8);
  const mini = (N, extra = '', under = '') => { const a = mul(N, [1, 0]), b = mul(N, [0, 1]); return svg(270, 270, grid(p) + mesh(p, N, { n: 6 }) + area(p, [O2, a, add(a, b), b], C.acc, 'opacity="0.25"') + under + arrow(p, 0, 0, ...b, C.o, 5) + arrow(p, 0, 0, ...a, C.g, 5) + extra); };
  const arc = []; for (let k = 0; k <= 20; k++) arc.push([0.55 * Math.cos(th * k / 20), 0.55 * Math.sin(th * k / 20)]);
  figs(root, mini(rot(th), path(p, arc, '#ffffff', 2.5) + mth(p.X(0.92), p.Y(0.22), '/θ/', '#ffffff', 23, 'middle', op(seg(th, 0.3, 0.6)))), mini([[1, sh], [0, 1]]), mini([[1, 0], [0, 1 - 2 * re]]), mini([[1, 0], [0, 1 - pr]], pr > 0.95 ? dot(p, 0, 0, C.o, 7) : '', line(p, -3, 0, 3, 0, C.b, 4, op(step < 1 ? 0 : go(u, 0.8, 0.86)))));
}

function drawCompose(root, step, u) {
  // the same two maps in both orders: a reflection in the x axis and a quarter turn
  const p = plane(480, 340, [-2.541, 2.541], [-1.8, 1.8]), F = s => [[1, 0], [0, 1 - 2 * s]], Q = s => rot(90 * RAD * s), a = [0.25, 0.32, 0.37, 0.45], b = [0.23, 0.32, 0.39, 0.48];
  const one = (N, m, on) => { const x = mul(N, [1, 0]), y = mul(N, [0, 1]); return svg(480, 340, grid(p) + mesh(p, N, { n: 4 }) + (m > 0 ? line(p, -3 * on, -3, 3 * on, 3, '#ffffff', 2.5, DASH + ' ' + op(m)) : '') + plain(mth(p.X(1) + 4, p.Y(0) + 32, '*e*_{1}', C.ink2, 24) + mth(p.X(0) - 24, p.Y(1) + 6, '*e*_{2}', C.ink2, 24)) + area(p, FLAG, 'none', `stroke="${C.ink3}" stroke-width="2" stroke-dasharray="5 6"`) + area(p, on2(N, FLAG), C.b, 'opacity="0.85"') + arrow(p, 0, 0, ...x, C.g, 6) + arrow(p, 0, 0, ...y, C.o, 6)); };
  const s = step > 0, l = matmul(Q(s ? 1 : go(u, a[2], a[3])), F(s ? 1 : go(u, a[0], a[1]))), r = matmul(F(s ? go(u, b[2], b[3]) : 0), Q(s ? go(u, b[0], b[1]) : 0));
  figs(root, one(l, s ? 1 : go(u, 0.86, 0.91), 1), one(r, s ? go(u, 0.6, 0.68) : 0, -1));
}

const KD = unit([2, 1]), KN = unit([-1, 2]), kp = (a, b) => add(scl(KD, a), KN, b);
function drawKernel(root, step, u) {
  // the orthogonal projection onto the line through (2, 1): the point a d + b n goes to a d
  const p = plane(540, 470, [-3.45, 3.45], [-3, 3]), s0 = step < 1, f = s0 ? go(u, 0.2, 0.33) : 1, im = s0 ? go(u, 0.34, 0.4) : 1, ke = s0 ? go(u, 0.64, 0.69) : 1, kf = s0 ? go(u, 0.72, 0.8) : 1, lab = s0 ? go(u, 0.86, 0.9) : 1, dim = s0 ? 1 : step === 1 ? 1 - go(u, 0.38, 0.46) : 0;
  let o = grid(p) + line(p, ...kp(-6, 0), ...kp(6, 0), C.b, 4) + line(p, ...kp(0, -6), ...kp(0, 6), C.y, 4, op(ke));
  if (dim > 0) { let z = ''; [-2.6, -1.95, -1.3, -0.65, 0.65, 1.3, 1.95, 2.6].forEach(a => [-1.8, -1.1, 0.9, 1.6].forEach((b, i) => { const c = b + 0.25 * Math.sin(5 * a + i); z += line(p, ...kp(a, c), ...kp(a, lerp(c, 0, f)), '#4a5268', 1.5) + dot(p, ...kp(a, c), '#4a5268', 3.5, '') + dot(p, ...kp(a, lerp(c, 0, f)), '#a9c9f7', 5.5, ''); })); o += dim < 1 ? `<g ${op(dim)}>${z}</g>` : z; }
  const ks = (g, h) => { let z = ''; [-2.4, -1.6, -0.8, 0.8, 1.6, 2.4].forEach(b => { z += dot(p, ...kp(0, b * (1 - g)), C.y, 6.5); }); return h > 0 ? `<g ${op(h)}>${z}</g>` : ''; };
  if (step < 2) o += ks(kf, s0 ? ke : dim); if (step > 1) o += ks(go(u, 0.76, 0.93), go(u, 0.66, 0.73));
  o += corner(p, O2, KD, KN, 0.24, C.ink, 2, op(step > 1 ? 0 : step === 1 ? 1 - go(u, 0.42, 0.48) : lab)) + mth(p.X(2.9), p.Y(1.38) + 36, 'im /T/', C.b, 26, 'middle', op(im)) + mth(p.X(-1.1) - 44, p.Y(2.2) + 12, 'ker /T/', C.y, 26, 'middle', op(lab));
  if (step > 0) {
    const s = step > 1 ? 1 : 0, g = (a, b) => s ? 1 : go(u, a, b), U = kp(2.1, 1.5), V = kp(2.1, -1), I = kp(2.1, 0), h = g(0.49, 0.55), d = g(0.58, 0.64), w = g(0.82, 0.87), mv = g(0.89, 0.96), from = scl(V, 1 - mv);
    o += line(p, ...U, ...[lerp(U[0], I[0], d), lerp(U[1], I[1], d)], '#ffffff', 2.2, DASH + ' ' + op(d > 0 ? 1 : 0)) + line(p, ...V, ...[lerp(V[0], I[0], d), lerp(V[1], I[1], d)], '#ffffff', 2.2, DASH + ' ' + op(d > 0 ? 1 : 0)) + grow(p, O2, U, C.g, 5, h) + grow(p, O2, V, C.o, 5, h) + dot(p, ...I, '#ffffff', 8, op(d)) + grow(p, from, add(from, add(U, V, -1)), C.y, 6, w);
    if (h > 0) o += tip(p, U, '/u/', C.g, 22, 26).replace('<text', `<text ${op(h)}`) + mth(p.X(V[0]) + 6, p.Y(V[1]) + 34, '/v/', C.o, 26).replace('<text', `<text ${op(h)}`) + mth(p.X(-1.12) - 50, p.Y(1.6) + 34, '/u/ − /v/', C.y, 26, 'middle', op(g(0.95, 0.98)));
  }
  put(root, '.fig', svg(540, 470, o));
}

function drawRN(root, step, u) {
  // V with its kernel, W with the image; the discs are a basis of V and the images of its vectors
  const s0 = step < 1, s1 = step === 1, at = (k, a, b) => step > k ? 1 : step < k ? 0 : go(u, a, b), box = (x, y, w, h, c, f, z) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${c}" fill-opacity="${n2(z)}" stroke="${c}" stroke-width="2.5" ${op(f)}/>`;
  const k = at(0, 0.4, 0.46), im = at(0, 0.53, 0.59), ys = [112, 176, 262, 326, 390], X = 130, Y = 492, f = i => at(1, i < 2 ? 0.2 + 0.05 * i : 0.35 + 0.04 * i - 0.08, i < 2 ? 0.24 + 0.05 * i : 0.39 + 0.04 * i - 0.08), g = i => i < 2 ? at(1, 0.5 + 0.05 * i, 0.58 + 0.05 * i) : at(1, 0.72 + 0.04 * (i - 2), 0.8 + 0.04 * (i - 2));
  let o = box(24, 44, 212, 390, C.ink3, 1, 0.06) + box(386, 44, 212, 390, C.ink3, 1, 0.06) + mth(130, 32, '/V/', C.ink, 28) + mth(492, 32, '/W/', C.ink, 28) + box(42, 72, 176, 144, C.y, k, 0.13) + box(404, 228, 176, 192, C.b, im, 0.13);
  o += mth(130, 152, 'ker /T/', C.y, 28, 'middle', op(k * (1 - at(1, 0.14, 0.2)))) + mth(492, 334, 'im /T/', C.b, 28, 'middle', op(im * (1 - at(1, 0.62, 0.7))));
  ['/u/_{1}', '/u/_{2}', '/v/_{1}', '/v/_{2}', '/v/_{3}'].forEach((s, i) => {
    const c = i < 2 ? C.y : C.b, b = [Y, i < 2 ? 144 : ys[i]], a = [X, ys[i]], h = g(i);
    if (h > 0) { const e = [lerp(a[0] + 28, b[0] - (i < 2 ? 22 : 40), h), lerp(a[1], b[1], h)]; o += arrow(PX, a[0] + 28, a[1], ...e, c, 3.5); }
    o += node(a, s, { r: 26, ring: c, ink: C.ink, op: f(i), size: 23 }); if (i > 1) o += node(b, `/T/(/v/_{${i - 1}})`, { r: 31, ring: c, op: at(1, 0.78 + 0.04 * (i - 2), 0.82 + 0.04 * (i - 2)), size: 20 });
  });
  o += dot(PX, Y, 144, at(1, 0.5, 0.6) > 0.5 ? C.y : C.ink2, 10, op(1)) + mth(Y + 30, 153, '0', C.ink, 28);
  put(root, '.fig', svg(620, 446, o));
}

const nice = x => Math.abs(x - Math.round(x)) < 0.005 ? minus(String(Math.round(x) || 0)) : fx(x, 1);
function poly(a, b, c) { let s = ''; [[a, ''], [b, 'x'], [c, 'x²']].forEach(([k, n]) => { if (Math.abs(k) < 0.05) return; const w = nice(Math.abs(k)), t = n && w === '1' ? n : w + (n ? ' ' + n : ''); s += s ? (k < 0 ? ' − ' : ' + ') + t : (k < 0 ? '−' : '') + t; }); return s || '0'; }
function drawExample(root, step, u) {
  // left the graph of p = a + bx + cx^2, right the point T(p) = (p(0), p'(1)) = (a, b + 2c)
  const p = plane(460, 380, [-1, 3], [-2.5, 2.7]), q = plane(320, 380, [-2.4, 2.4], [-2.85, 2.85]), s0 = step < 1, s1 = step === 1; let a = 1, b = -1, c = 1;
  if (s1) { const k = go(u, 0.3, 0.46), z = seg(u, 0.72, 0.98); a = 1 - k; b = -1 - k; c = 1; if (z > 0) { c = z < 0.7 ? lerp(1, -1.6, go(z, 0, 0.7)) : lerp(-1.6, -1, go(z, 0.7, 1)); b = -2 * c; } }
  if (step > 1) { const k = go(u, 0.12, 0.2), l = go(u, 0.36, 0.44), z = seg(u, 0.6, 0.76), r = Math.sin(Math.PI * z), t = z * TAU; a = lerp(0, 1, k); b = lerp(2, 0, k); c = lerp(-1, 0, k); a = lerp(a, 0, l); b = lerp(b, 1, l); if (z > 0 && z < 1) { a = 1.7 * r * Math.sin(t); b = lerp(1, 1.7 * Math.cos(t), r); } }
  const ker = (s1 && u >= 0.46) || (step > 1 && u < 0.12), F = x => a + b * x + c * x * x, sl = b + 2 * c, on = s0 ? go(u, 0.06, 0.2) : 1, v0 = s0 ? go(u, 0.43, 0.48) : 1, v1 = s0 ? go(u, 0.54, 0.59) : 1, out = s0 ? go(u, 0.6, 0.66) : 1, col1 = ker ? C.y : C.acc;
  let o = grid(p); if (step > 0) { const w = s1 ? go(u, 0.54, 0.7) : 1 - go(u, 0.02, 0.1); if (w > 0) [-2, -1.5, -0.5, 0.5, 1.5, 2].forEach((k, i) => { const f = s1 ? go(u, 0.54 + 0.025 * i, 0.58 + 0.025 * i) : w; o += curve(p, x => k * (x * x - 2 * x), -1, 3, C.y, 2, 60, op(0.45 * f)) + (s1 ? line(p, 0.78, -k, 1.22, -k, C.o, 3, op(go(u, 0.88, 0.93))) : line(p, 0.78, -k, 1.22, -k, C.o, 3, op(w))); }); }
  o += line(p, 1, -3, 1, 3, C.ink3, 1.5, DASH) + curve(p, F, -1, lerp(-1, 3, on), col1, 4.5, 100) + line(p, 1 - 0.55, F(1) - 0.55 * sl, 1 + 0.55, F(1) + 0.55 * sl, C.o, 5, op(v1)) + dot(p, 1, F(1), C.o, 7, op(v1)) + dot(p, 0, F(0), C.g, 9, op(v0));
  const lb = s0 ? 1 : s1 ? 1 - go(u, 0.03, 0.12) : 0; if (lb > 0) o += mth(p.X(0) + 14, p.Y(1) - 14, '/p/(0)', C.g, 24, 'start', op(v0 * lb)) + mth(p.X(1) + 16, p.Y(1) + 34, 'slope /p/^{′}(1)', C.o, 24, 'start', op(v1 * lb)); o += text(p.X(1) + 10, p.Y(0) + 24, '1', C.ink3, 18, 'start');
  let e = grid(q); const e1 = step > 1 ? go(u, 0.24, 0.3) : 0, e2 = step > 1 ? go(u, 0.48, 0.54) : 0, all = step > 1 ? go(u, 0.62, 0.74) : 0;
  e += `<rect width="320" height="380" fill="${C.b}" ${op(0.17 * all)}/>` + grow(q, O2, [1, 0], C.g, 5.5, e1) + grow(q, O2, [0, 1], C.o, 5.5, e2) + dot(q, a, sl, ker ? C.y : '#ffffff', 9, op(out));
  if (lb > 0) e += mth(q.X(1) + 4, q.Y(1) - 18, '/T/(/p/) = (1, 1)', '#ffffff', 23, 'middle', op(out * lb)); if (step > 1) e += mth(q.X(0.55), q.Y(0) + 32, '/T/(1)', C.g, 23, 'middle', op(e1)) + mth(q.X(0) - 14, q.Y(1) - 4, '/T/(/x/)', C.o, 23, 'end', op(e2));
  figs(root, svg(460, 380, o), svg(320, 380, e)); say(root, '.rd-p', poly(a, b, c)); say(root, '.rd-t', `(${nice(a)}, ${nice(sl)})`);
}

function drawMatrix(root, step, u) {
  // the matrix of the derivative, the column of p = 5 - x + 4x^2 + 2x^3, and their product
  const at = (k, a, b) => step > k ? 1 : step < k ? 0 : go(u, a, b), w = 64, g = 4, x0 = 150, y0 = 152, X = j => x0 + j * (w + g), Y = i => y0 + i * (w + g), D = [[0, 1, 0, 0], [0, 0, 2, 0], [0, 0, 0, 3]], P = [5, -1, 4, 2], Rs = [-1, 8, 6], B = ['1', '/x/', '/x/^{2}', '/x/^{3}'], I = ['0', '1', '2/x/', '3/x/^{2}'];
  const hb = at(0, 0.43, 0.48), hc = at(0, 0.48, 0.53), tm = [0.35, 0.46, 0.57, 0.7], cx = 640, cy = 118, rx = 912, ry = y0, row = i => step > 2 ? 1 : at(2, 0.33 + 0.05 * i, 0.36 + 0.05 * i), act = step === 2 && u < 0.48 ? (u < 0.25 ? -1 : u < 0.36 ? 0 : u < 0.41 ? 1 : 2) : -1; let o = '';
  o += text(x0 - 36, 34, 'basis', C.ink3, 19, 'end', op(hb)); o += text(x0 - 36, 104, 'derivative', C.ink3, 19, 'end', op(at(1, 0.28, 0.34)));
  B.forEach((s, j) => { const f = at(1, tm[j], tm[j] + 0.05), m0 = X(j) + w / 2; o += mth(m0, 36, s, C.ink, 27, 'middle', op(hb)) + arrow(PX, m0, 50, m0, 50 + 24 * f, C.ink3, 2.5) + mth(m0, 105, I[j], j ? C.b : C.y, 27, 'middle', op(f)); if (j < 3) o += mth(x0 - 40, Y(j) + 41, s, C.ink3, 25, 'middle', op(hc)); });
  const frame = at(0, 0.73, 0.79), pick = step === 0 ? seg(u, 0.8, 0.99) * 4 : -1; o += `<g ${op(frame)}>` + cells(x0, y0, D.map(r => r.map(() => '')), { w, g, fill: (i, j) => Math.floor(pick) === j ? '#3a3568' : i === act ? '#3a3568' : '#1b2131' }) + parens(x0, y0, 4 * w + 3 * g, 3 * w + 2 * g) + '</g>';
  D[0].forEach((_, j) => { const f = at(1, 0.82 + 0.035 * j, 0.88 + 0.035 * j); if (f > 0) o += cells(X(j), y0, D.map(r => [String(r[j])]), { w, ink: i => D[i][j] ? C.b : j ? C.ink3 : C.y, op: () => f, dy: () => -30 * (1 - f) }); });
  // the column of p
  const pc = at(0, 0.55, 0.6), pm0 = [[cx - 72], [cx - 30], [cx + 20], [cx + 84]]; o += mth(cx, 60, '/p/ = 5 − /x/ + 4/x/^{2} + 2/x/^{3}', '#ffffff', 27) + parens(cx - w / 2, cy, w, 4 * w + 3 * g).replace(/<path/g, `<path ${op(pc)}`);
  P.forEach((v, i) => { const f = at(0, 0.58 + 0.025 * i, 0.64 + 0.025 * i); if (f > 0) o += cells(cx - w / 2, cy + i * (w + g), [[String(v)]], { w, fill: () => act >= 0 ? '#3a3568' : '#1b2131', op: () => f, dx: () => (pm0[i][0] - cx) * (1 - f), dy: () => (30 - cy - i * (w + g)) * (1 - f) * 0.9 }); });
  // the product
  const eq = at(2, 0.24, 0.29); if (eq > 0) { o += mth((cx + rx) / 2, y0 + 1.5 * w + g + 10, '=', C.ink, 34, 'middle', op(eq)) + parens(rx - w / 2, ry, w, 3 * w + 2 * g).replace(/<path/g, `<path ${op(eq)}`); Rs.forEach((v, i) => { o += cells(rx - w / 2, ry + i * (w + g), [[String(v)]], { w, fill: () => i === act ? '#3a3568' : '#1b2131', ink: () => C.b, op: () => row(i) }); }); }
  o += mth(rx - 100, 60, '/p/^{′} = ' + [['−1', 0.56], [' + 8/x/', 0.62], [' + 6/x/^{2}', 0.7]].map(([s, t]) => `<tspan fill="${C.b}" fill-opacity="${n2(at(2, t, t + 0.04))}">${s}</tspan>`).join(''), '#ffffff', 27, 'start', op(at(2, 0.5, 0.54)));
  const ask = step === 0 ? go(u, 0.05, 0.1) * (1 - go(u, 0.66, 0.73)) : 0; if (ask > 0) o += parens(x0, y0, 4 * w + 3 * g, 3 * w + 2 * g).replace(/<path/g, `<path ${op(ask)}`) + mth(x0 + 2 * w + 6, y0 + 118, '?', C.acc, 60, 'middle', op(ask));
  put(root, '.fig', svg(1168, 402, o));
}

const V1 = [1, 2], V2 = [-2, 1], MIR = [[-0.6, 0.8], [0.8, 0.6]];
function drawReflection(root, step, u) {
  // the reflection in y = 2x, shown as a flip about the line: the part along v2 is multiplied by s, from 1 to -1
  const p = plane(520, 480, [-2.71, 2.71], [-2.5, 2.5]), s0 = step < 1, s1 = step === 1, flip = s => mix(MIR, I2, (s + 1) / 2), s = s0 ? 1 : s1 ? 1 - 2 * go(u, 0.38, 0.52) : -1 + 2 * go(u, 0.03, 0.12), N = flip(s), L = s0 ? go(u, 0.29, 0.39) : 1; let o = grid(p);
  if (!s0) { const f = s1 ? go(u, 0.02, 0.1) : 1 - go(u, 0.03, 0.12); if (f > 0) o += mesh(p, matmul(N, [[1, -2], [2, 1]]), { n: 3, f }); }
  o += line(p, -2 * L, -4 * L, 2 * L, 4 * L, '#ffffff', 2.5, DASH) + mth(p.X(1) + 54, p.Y(2) - 8, '/y/ = 2/x/', C.ink2, 24, 'start', op(L));
  if (s0) { const h = go(u, 0.42, 0.5), G = [[1.35, -0.4], [1.5, -0.45], [1.7, 0.1], [2.45, 0], [1.75, 1.05]], f = during(u, 0.36, 0.72); if (f > 0) o += `<g ${op(f)}>` + area(p, G, C.b, 'opacity="0.35"') + area(p, on2(flip(1 - 2 * h), G), C.b, 'opacity="0.85"') + '</g>'; }
  const e = s0 ? go(u, 0.53, 0.58) : s1 ? 1 - go(u, 0.02, 0.08) : go(u, 0.66, 0.7), f1 = s0 ? go(u, 0.8, 0.86) : 1, f2 = s0 ? go(u, 0.89, 0.95) : 1, v2 = mul(N, V2), keep = s1 ? during(u, 0.24, 0.38) : 0;
  if (s1 && u > 0.38) o += arrow(p, 0, 0, ...V2, C.o, 4, 0.35 * go(u, 0.38, 0.44)); if (step > 1 && u < 0.12) o += arrow(p, 0, 0, ...V2, C.o, 4, 0.35);
  o += ((s1 && u > 0.08) || (step > 1 && u < 0.12) ? '' : corner(p, O2, V1, V2, 0.24, C.ink2, 2, op(step > 1 ? go(u, 0.12, 0.16) * (1 - go(u, 0.62, 0.68)) : s1 ? 1 - go(u, 0.02, 0.08) : f2))) + grow(p, O2, V1, C.g, 6 + 4 * keep, f1) + grow(p, O2, v2, C.o, 6, f2) + mth(p.X(1) - 40, p.Y(2) + 12, '*v*_{1}', C.g, 27, 'middle', op(f1)) + mth(p.X(-2) - 6, p.Y(1) - 18, '*v*_{2}', C.o, 27, 'middle', op(f2));
  const neg = s1 ? go(u, 0.52, 0.57) : step > 1 ? 1 - go(u, 0.02, 0.06) : 0; if (neg > 0) o += mth(p.X(2) + 6, p.Y(-1) + 34, '−*v*_{2}', C.o, 27, 'middle', op(neg));
  o += grow(p, O2, [1, 0], '#ffffff', 5, e > 0 ? (s0 ? e : 1) : 0).replace('<g opacity="1"', `<g ${op(e)}`) + mth(p.X(1) + 4, p.Y(0) + 32, '*e*_{1}', '#ffffff', 26, 'middle', op(e));
  if (s0) o += mth(p.X(-0.62), p.Y(0.72), '?', C.acc, 40, 'middle', op(during(u, 0.6, 0.79)));
  if (step > 1) { const t = go(u, 0.72, 0.82); o += line(p, 1, 0, ...[lerp(1, -0.6, t), 0.8 * t], C.ink3, 2.2, DASH + ' ' + op(t > 0 ? 1 : 0)) + grow(p, O2, mul(flip(1 - 2 * t), [1, 0]), C.acc, 5.5, t > 0 ? 1 : 0).replace('<g opacity="1"', `<g ${op(go(u, 0.72, 0.75))}`) + mth(p.X(-0.6) - 40, p.Y(0.8) - 14, '/T/(*e*_{1})', C.acc, 25, 'middle', op(go(u, 0.82, 0.86))); }
  put(root, '.fig', svg(520, 480, o));
}

const oldB = '<tspan font-family="KaTeX_Caligraphic">B</tspan>', newB = oldB + '<tspan font-family="Archivo, sans-serif" font-weight="600" font-size="150%">′</tspan>';
function drawChange(root, step, u) {
  // the long way round (P, the old matrix, the inverse of P) and the short way (the new matrix), for the reflection
  const s0 = step < 1, at = (a, b) => s0 ? go(u, a, b) : 1, sw = step === 1 ? go(u, 0.6, 0.66) : step > 1 ? 1 : 0, Q = { a: [126, 330], b: [126, 106], c: [434, 106], d: [434, 330] }, bw = 172, bh = 92, f = { a: at(0.15, 0.2), b: at(0.24, 0.3), c: at(0.6, 0.65), d: at(0.73, 0.78) };
  const val = { a: ['(2, 1)', '(1, 0)'], b: ['(0, 5)', '(1, 2)'], c: ['(4, 3)', '(1, 2)'], d: ['(2, −1)', '(1, 0)'] }, nam = { a: `[/v/]_{${newB}}`, b: `[/v/]_{${oldB}}`, c: `[/T/(/v/)]_{${oldB}}`, d: `[/T/(/v/)]_{${newB}}` }, hot = { a: s0 && u > 0.33 && u < 0.45, b: s0 && u > 0.45 && u < 0.58, c: s0 && u > 0.6 && u < 0.7, d: s0 && u > 0.73 && u < 0.97 }; let o = `<rect x="18" y="38" width="524" height="136" rx="20" fill="${C.ink3}" fill-opacity="0.07"/><rect x="18" y="262" width="524" height="136" rx="20" fill="${C.g}" fill-opacity="0.07"/>` + text(280, 26, 'coordinates in the old basis ' + oldB.replace('>B', ' font-size="23">B'), C.ink2, 20) + text(280, 426, 'coordinates in the new basis ' + newB.replace('>B', ' font-size="23">B'), C.ink2, 20);
  const box = k => { const [x, y] = Q[k]; o += `<g ${op(f[k])}><rect x="${x - bw / 2}" y="${y - bh / 2}" width="${bw}" height="${bh}" rx="12" fill="${hot[k] ? '#2b2750' : '#161b29'}" stroke="${hot[k] ? C.acc : '#3a4258'}" stroke-width="2"/>` + plain(mth(x, y - 11, nam[k], C.ink2, 26)) + val[k].map((t, i) => plain(mth(x, y + 28, t, i ? C.g : '#ffffff', 28, 'middle', op(i ? sw : 1 - sw)))).join('') + '</g>'; };
  Object.keys(Q).forEach(box);
  const P = at(0.16, 0.26), A = at(0.54, 0.6), Pi = at(0.67, 0.73), N = at(0.82, 0.92);
  o += arrow(PX, 126, 280, 126, lerp(280, 156, P), C.acc, 5) + mth(94, 228, '/P/', C.acc, 30, 'middle', op(P)) + arrow(PX, 216, 106, lerp(216, 344, A), 106, '#ffffff', 5) + plain(mth(280, 88, `[/T/&#8202;]_{${oldB}}`, '#ffffff', 27, 'middle', op(A))) + arrow(PX, 434, 156, 434, lerp(156, 280, Pi), C.acc, 5) + plain(mth(478, 228, '/P/&#8202;^{−1}', C.acc, 30, 'middle', op(Pi))) + arrow(PX, 216, 330, lerp(216, 344, N), 330, C.g, 5) + plain(mth(280, 312, `[/T/&#8202;]_{${newB}}`, C.g, 27, 'middle', op(N)));
  put(root, '.fig', svg(560, 440, o));
}

function drawQuestion(root, step, u) {
  const p = plane(480, 440, [-1.64, 1.64], [-1.5, 1.5]), s = step < 1 ? 0 : go(u, 0.22, 0.34), h = [0.5, 0.5], z = step < 1 ? 0 : go(u, 0.34, 0.39), k = step < 1 ? 0 : go(u, 0.82, 0.88), im = step < 1 ? 0 : go(u, 0.68, 0.73), a = [lerp(1, 0.5, s), 0.5 * s], b = [0.5 * s, lerp(1, 0.5, s)]; let o = grid(p, 0.5) + line(p, -3, -3, 3, 3, C.b, 4) + line(p, -3, 3, 3, -3, C.y, 4, op(k));
  if (s > 0) o += arrow(p, 0, 0, 1, 0, C.g, 4, 0.3) + arrow(p, 0, 0, 0, 1, C.o, 4, 0.3) + line(p, 1, 0, ...a, C.ink3, 2.2, DASH) + line(p, 0, 1, ...b, C.ink3, 2.2, DASH);
  o += arrow(p, 0, 0, ...b, C.o, lerp(6, 9, seg(s, 0.7, 1))) + arrow(p, 0, 0, ...a, C.g, s > 0.99 ? 4.5 : 6) + (z > 0 ? dot(p, ...h, '#ffffff', 8, op(z)) : '') + mth(p.X(1) + 6, p.Y(0) + 32, '*e*_{1}', C.g, 26) + mth(p.X(0) - 24, p.Y(1) + 4, '*e*_{2}', C.o, 26) + mth(p.X(0.5) + 32, p.Y(0.5) + 9, '(½, ½)', '#ffffff', 25, 'start', op(z)) + mth(p.X(1.08), p.Y(1.2) + 8, '/y/ = /x/', C.b, 24, 'end') + mth(p.X(-1.2) + 26, p.Y(1.2), 'kernel', C.y, 24, 'start', op(k)) + mth(p.X(-1.05) + 22, p.Y(-1.05) + 14, 'image', C.b, 24, 'start', op(im));
  put(root, '.fig', svg(480, 440, o));
}

const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`, ker = R`\operatorname{ker}`, im = R`\operatorname{im}`, vv = bf('v'), uu = bf('u'), ee = i => bf('e') + '_' + i;
const G = s => col(C.g, s), OO = s => col(C.o, s), B_ = s => col(C.b, s), Y_ = s => col(C.y, s), arrowT = `<div class="center" style="align-self:center;width:90px">${m('T')}<div style="font-size:40px;line-height:.7;color:${C.ink3}">⟶</div></div>`;
const verdict = (ok, s) => `<b style="color:${ok ? C.g : C.r}">${s}</b>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(5, 'Linear transformations', 'Two rules, and one matrix'),
    steps: [{ anim: true, say: 'Welcome to this class on linear transformations. Turning a picture, taking a derivative, casting a shadow on a line: these look very different. But they all follow the same two rules. And once you choose a basis, each of them becomes a matrix.' }],
  },
  {
    id: 'rules', chapter: 'Two rules', draw: drawRules,
    html: head(1, 'Two rules') + `<div class="stack tight" style="gap:22px"><div style="display:flex;justify-content:center;gap:14px"><div class="fig"></div>${arrowT}<div class="fig"></div></div>
        <div class="steps3"><div data-at="0:0.46">${card('Sums', M('T(u + v) = T(u) + T(v)'), 'thm')}</div><div data-s="1">${card('Multiples', M(R`T(av) = a\,T(v)`), 'thm')}</div><div data-s="2"><div data-at="2:0.44">${card('So', M('T(0) = 0'), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A map T takes a vector, and gives back a vector, perhaps in another space. It is called linear if it keeps two things. First, sums. You can add u and v, and then apply T. Or you can apply T to each, and then add. The result is the same.' },
      { anim: true, say: 'Second, multiples. Stretch v by some number, and its image is stretched by the same number. Together, the two rules say that T keeps every linear combination, with the same weights.' },
      { anim: true, say: 'One thing follows at once. Take the multiple zero. The zero vector must go to the zero vector. So a linear map never moves the origin.' },
    ],
  },
  {
    id: 'tests', chapter: 'Linear or not?', draw: drawTests,
    html: head(1, 'Linear or not?') + `<div class="stack tight" style="gap:22px"><div class="steps3" style="justify-items:center;gap:36px;text-align:center">
        <div><div class="fig"></div><p style="margin-top:12px">rotation about ${m('0')}</p><p data-at="0:0.3">${verdict(1, 'linear')}</p></div>
        <div><div class="fig"></div><p style="margin-top:12px">${m(R`${bf('x')} \mapsto ${bf('x')} + ${bf('b')}, \;\; ${bf('b')} \neq ${bf('0')}`)}</p><p data-at="1:0.3">${verdict(0, 'not linear')}</p></div>
        <div><div class="fig"></div><p style="margin-top:12px">${m(R`(x, y) \mapsto (x + y,\; xy)`)}</p><p data-at="2:0.92">${verdict(0, 'not linear')}</p></div></div>
        <div class="two"><div data-at="0:0.68">${card('Also linear · differentiation', M(R`(f + g)' = f' + g', \qquad (af)' = a f'`), 'ok')}</div><div data-s="2"><div data-at="2:0.4" style="height:100%">${card('Common mistake', `<p class="center" style="padding:16px 0">${m('T(0) = 0')} is necessary, but it is not enough.</p>`, 'warn', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us test some maps. A rotation about the origin is linear. The whole parallelogram turns, and the sum is still at its corner. Differentiation is linear too: the derivative of a sum is the sum of the derivatives.' },
      { anim: true, say: 'A translation is not linear. It pushes every point in the same direction, so the origin moves as well.' },
      { anim: true, say: 'This third map sends x, y to x plus y, and x times y. It keeps zero, but that is not enough. The point one, one goes to two, one. Double the input, and you get four, four. A linear map would give four, two.' },
    ],
  },
  {
    id: 'basis', chapter: 'A basis decides everything', draw: drawBasis,
    html: head(2, 'A basis decides everything') + `<div class="stack tight" style="gap:20px"><div style="display:flex;justify-content:center;gap:14px"><div class="fig"></div>${arrowT}<div class="fig"></div></div>
        <div class="two"><div data-at="0:0.52">${card('', M(R`${bf('x')} = 2${G(ee(1))} + ${OO(ee(2))}`) + `<div data-at="0:0.78">${M(R`T(${bf('x')}) = 2\,${G(`T(${ee(1)})`)} + ${OO(`T(${ee(2)})`)} = (3, 3)`)}</div>`, '', 'style="height:100%"')}</div>
        <div data-s="2">${card('', M(R`A = \begin{pmatrix}${G(`T(${ee(1)})`)} & ${OO(`T(${ee(2)})`)}\end{pmatrix} = \begin{pmatrix}${G(2)}&${OO(-1)}\\${G(1)}&${OO(1)}\end{pmatrix}`) + `<div data-at="2:0.34">${M(R`T(${bf('x')}) = A${bf('x')}`)}</div>`, 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now the main idea. Suppose you know only where T sends e one and e two. Then take x, equal to two e one plus e two. Its image must be two times the green arrow, plus the orange arrow.' },
      { anim: true, say: 'And that works for every point. Watch the whole grid move with the two arrows. The origin stays, lines go to lines, and evenly spaced parallel lines stay evenly spaced and parallel.' },
      { anim: true, say: 'So write the two images as the columns of a matrix A. Then T of x is A times x. Every linear map from R n to R m works like this, and A is called its standard matrix.' },
    ],
  },
  {
    id: 'gallery', chapter: 'Reading the matrix', draw: drawGallery,
    html: head(2, 'Reading the matrix') + `<div class="four">
        <div><div class="mini fig"></div><h3>rotation by ${m(R`\theta`)}</h3><div data-at="0:0.46">${M(R`\begin{pmatrix}${G(R`\cos\theta`)}&${OO(R`-\sin\theta`)}\\${G(R`\sin\theta`)}&${OO(R`\cos\theta`)}\end{pmatrix}`, 23)}</div></div>
        <div><div class="mini fig"></div><h3>shear</h3><div data-at="0:0.86">${M(R`\begin{pmatrix}${G(1)}&${OO(1)}\\${G(0)}&${OO(1)}\end{pmatrix}`, 23)}</div></div>
        <div><div class="mini fig"></div><h3>reflection</h3><div data-at="1:0.36">${M(R`\begin{pmatrix}${G(1)}&${OO(0)}\\${G(0)}&${OO(-1)}\end{pmatrix}`, 23)}</div></div>
        <div><div class="mini fig"></div><h3>projection</h3><div data-at="1:0.76">${M(R`\begin{pmatrix}${G(1)}&${OO(0)}\\${G(0)}&${OO(0)}\end{pmatrix}`, 23)}</div></div></div>`,
    steps: [
      { anim: true, say: 'So you can read a matrix as a picture. Rotate by an angle theta: e one goes to cosine theta, sine theta, and e two goes to minus sine theta, cosine theta. A shear keeps e one, and pushes e two to the side.' },
      { anim: true, say: 'The reflection in the x axis keeps e one, and turns e two upside down. The projection onto the x axis keeps e one too, but it sends e two to zero. The whole plane is pressed onto a line.' },
    ],
  },
  {
    id: 'compose', chapter: 'One after the other', draw: drawCompose,
    html: head(2, 'One after the other') + `<div class="cols" style="justify-content:center;gap:80px"><div class="col" style="width:480px"><p class="center soft" style="margin-bottom:10px">first reflect, then rotate</p><div class="fig"></div>
        <div style="margin-top:14px">${M(R`\underbrace{\begin{pmatrix}0&-1\\1&0\end{pmatrix}}_{\text{rotate}}\,\underbrace{\begin{pmatrix}1&0\\0&-1\end{pmatrix}}_{\text{reflect}} = \begin{pmatrix}${G(0)}&${OO(1)}\\${G(1)}&${OO(0)}\end{pmatrix}`, 23)}</div><p class="center" data-at="0:0.86" style="margin-top:8px">reflection in ${m('y = x')}</p></div>
        <div class="col" style="width:480px"><p class="center soft" style="margin-bottom:10px">first rotate, then reflect</p><div class="fig"></div>
        <div data-at="1:0.05" style="margin-top:14px">${M(R`\underbrace{\begin{pmatrix}1&0\\0&-1\end{pmatrix}}_{\text{reflect}}\,\underbrace{\begin{pmatrix}0&-1\\1&0\end{pmatrix}}_{\text{rotate}} = \begin{pmatrix}${G(0)}&${OO(-1)}\\${G(-1)}&${OO(0)}\end{pmatrix}`, 23)}</div><p class="center" data-at="1:0.62" style="margin-top:8px">reflection in ${m('y = -x')}</p></div></div>`,
    steps: [
      { anim: true, say: 'Do one map after another, and their matrices multiply. Here we reflect in the x axis, and then rotate by ninety degrees, anticlockwise. Read the product from right to left: the first map stands on the right. The result swaps e one and e two. It is the reflection in the line y equals x.' },
      { anim: true, say: 'Now change the order. Rotate first, and then reflect. This time we get the reflection in the other diagonal. So the order matters.' },
    ],
  },
  {
    id: 'kernel', chapter: 'Kernel and image', draw: drawKernel,
    html: head(3, 'Kernel and image') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.35">${card('Image · all outputs', M(R`${B_(im + R`\,T`)} = \{\,T(v) : v \in V\,\} \subseteq W`))}</div>
        <div data-at="0:0.63">${card('Kernel · what goes to zero', M(R`${Y_(ker + R`\,T`)} = \{\,v \in V : T(v) = 0\,\} \subseteq V`))}</div>
        <div data-s="1"><div data-at="1:0.58">${M(R`T(u) = T(v) \;\Longrightarrow\; T(u - v) = 0`)}</div></div>
        <div data-s="2">${card('Theorem', M(R`T \text{ is one-to-one} \iff ${ker}\,T = \{0\}`), 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Every linear map has two important subspaces. Look at the projection onto this blue line. Its image is the set of all outputs. Here, that is the line itself. Its kernel is the set of all vectors that go to zero. Here, that is the yellow line, perpendicular to the blue one.' },
      { anim: true, say: 'The kernel also tells you if a map is one to one. That means: different vectors have different images. Suppose u and v have the same image. Then T of u minus v is zero, so the difference u minus v lies in the kernel.' },
      { anim: true, say: 'So T is one to one exactly when its kernel contains only the zero vector. Just ask which inputs go to zero.' },
    ],
  },
  {
    id: 'ranknullity', chapter: 'Rank and nullity', draw: drawRN,
    html: head(3, 'Rank and nullity') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.26">${card('Rank–nullity · V of finite dimension', M(R`\dim V = ${Y_(R`\underbrace{\dim ${ker}\,T}_{\text{nullity}}`)} + ${B_(R`\underbrace{\dim ${im}\,T}_{\text{rank}}`)}`), 'thm')}</div>
        <p class="center" data-at="1:0.3">${m(R`${Y_('u_1, u_2')}`)}: a basis of the kernel</p>
        <div data-s="2">${card(R`${m(R`T \colon \mathbb{R}^5 \to \mathbb{R}^3`)}`, M(R`\dim ${ker}\,T \ge 5 - 3 = 2`)).replace('class="tag"', 'class="tag" style="text-transform:none;letter-spacing:0;font-size:22px"')}</div>
        <div data-s="2"><div data-at="2:0.54">${card(R`${m(R`\dim V = \dim W`)}, finite`, `<p class="center">one-to-one ${m(R`\iff`)} onto &nbsp;${m(R`(${im}\,T = W)`)}</p>`, 'ok').replace('class="tag"', 'class="tag" style="text-transform:none;letter-spacing:0;font-size:22px"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'How large are these two subspaces? If V has finite dimension, then the dimension of the kernel, plus the dimension of the image, is the dimension of V. The first number is called the nullity, and the second is the rank.' },
      { anim: true, say: 'Why is that? Take a basis of the kernel, and extend it to a basis of V. The kernel vectors all go to zero. The images of the other vectors are independent, and they span the image.' },
      { anim: true, say: 'So a linear map from R five to R three has a kernel of dimension at least two. It is never one to one. And between spaces of the same finite dimension, a linear map is one to one exactly when it is onto.' },
    ],
  },
  {
    id: 'example', chapter: 'A worked example', draw: drawExample,
    html: head(3, 'A worked example') + `<div class="stack tight" style="gap:16px">
        <div style="display:flex;justify-content:center;gap:70px"><div data-at="0:0.28">${M(R`T(p) = \bigl(${G('p(0)')},\; ${OO("p'(1)")}\bigr)`)}</div><div data-at="0:0.64">${M(R`T(a + bx + cx^2) = (${G('a')},\; ${OO('b + 2c')})`)}</div></div>
        <div class="cols" style="gap:30px"><div class="col"><div class="fig"></div>${cap(`the graph of ${m('p')}`)}</div><div class="col"><div class="fig"></div>${cap(`the output ${m('T(p)')} in ${m(R`\mathbb{R}^2`)}`)}</div><div class="col grow" style="gap:12px">
        <div class="readout" style="grid-template-columns:1fr;gap:10px" data-at="0:0.62"><div><span>${m('p')}</span><em class="rd-p" style="font-size:25px"></em></div><div><span>${m('T(p)')}</span><em class="rd-t" style="font-size:25px"></em></div></div>
        <div data-s="1"><div data-at="1:0.54">${M(R`${Y_(ker + R`\,T`)} = \operatorname{span}(x^2 - 2x)`, 21)}</div></div>
        <div data-s="2"><div data-at="2:0.62">${M(R`${B_(im + R`\,T`)} = \mathbb{R}^2`, 21)}</div><div data-at="2:0.78" style="margin-top:12px">${M(R`3 = ${Y_('1')} + ${B_('2')}`)}</div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is an example with polynomials of degree at most two. T gives two numbers: the value of p at zero, and its slope at one. For ay, plus b x, plus c x squared, these are ay, and b plus two c.' },
      { anim: true, say: 'Which polynomials are in the kernel? Both numbers must be zero, so ay is zero, and b is minus two c. These are the multiples of x squared minus two x. They all pass through the origin, and they are all flat at x equals one.' },
      { anim: true, say: 'And the image? The polynomial one goes to one, zero. The polynomial x goes to zero, one. So the image is the whole plane. Now count: three equals one plus two.' },
    ],
  },
  {
    id: 'matrix', chapter: 'The matrix of a map', draw: drawMatrix,
    html: head(4, 'The matrix of a map') + `<div class="stack tight" style="gap:16px"><div class="fig"></div>
        <div class="two" style="grid-template-columns:1.25fr 1fr"><div data-at="0:0.74">${card('', M(R`[T]_{\mathcal{C}\leftarrow\mathcal{B}} = \begin{pmatrix}[T(v_1)]_{\mathcal{C}} & \cdots & [T(v_n)]_{\mathcal{C}}\end{pmatrix}`), 'thm')}</div><div data-s="2">${card('', M(R`[T(v)]_{\mathcal{C}} = [T]_{\mathcal{C}\leftarrow\mathcal{B}}\,[v]_{\mathcal{B}}`), 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Can we write such a map as a matrix? Yes, if both spaces have finite dimension. Choose a basis in each space, and every polynomial becomes a column of coordinates. Each column of the matrix holds the coordinates of the image of one basis vector.' },
      { anim: true, say: 'Take differentiation, from degree at most three to degree at most two. One goes to zero, x goes to one, x squared goes to two x, and x cubed goes to three x squared. Their coordinates are the four columns.' },
      { anim: true, say: 'Now multiply this matrix by the column of p. Row by row, we get minus one, eight, and six. So the derivative is minus one, plus eight x, plus six x squared. We have differentiated by multiplying.' },
    ],
  },
  {
    id: 'reflection', chapter: 'Choosing a good basis', draw: drawReflection,
    html: head(5, 'Choosing a good basis') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow">
        <p class="center" data-at="0:0.28">${m('T')}: the reflection in the line ${m('y = 2x')}</p>
        <div data-at="0:0.76">${M(R`${G(bf('v') + '_1')} = (1, 2), \qquad ${OO(bf('v') + '_2')} = (-2, 1)`)}</div>
        <div data-s="1"><div data-at="1:0.56">${card('In the new basis', M(R`[T]_{\mathcal{B}'} = \begin{pmatrix}1&0\\0&-1\end{pmatrix}`), 'ok')}</div></div>
        <div data-s="2">${card('In the standard basis', `<div style="display:flex;justify-content:center;align-items:center;gap:22px"><div data-at="2:0.12">${M(R`P = \begin{pmatrix}${G(1)}&${OO(-2)}\\${G(2)}&${OO(1)}\end{pmatrix}`, 21)}</div><div data-at="2:0.36">${M(R`P\begin{pmatrix}1&0\\0&-1\end{pmatrix}P^{-1} = \tfrac15\begin{pmatrix}${col(C.acc, -3)}&4\\${col(C.acc, 4)}&3\end{pmatrix}`, 21)}</div></div>`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'The matrix depends on the basis, so choose a good one. Let T be the reflection in the line y equals two x. Where does e one go? That is hard to see. So take v one along the line, and v two perpendicular to it.' },
      { anim: true, say: 'Now the map is simple. It keeps v one, and it reverses v two. So in the new basis, the matrix is diagonal, with the entries one and minus one.' },
      { anim: true, say: 'To return to the standard basis, put v one and v two into the columns of P. The standard matrix is P, times the diagonal matrix, times P inverse. Its first column tells us where e one goes: to minus three fifths, four fifths.' },
    ],
  },
  {
    id: 'change', chapter: 'Changing the basis', draw: drawChange,
    html: head(5, 'Changing the basis') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div><p class="center small soft" data-at="0:0.14" style="margin-top:12px">the columns of ${m('P')}: the new basis in old coordinates</p></div><div class="col grow" style="gap:16px">
        <p class="center" data-at="0:0.14">${m(R`[v]_{\mathcal{B}} = P\,[v]_{\mathcal{B}'}`)}</p>
        <div data-at="0:0.78">${card('Change of basis', M(R`[T]_{\mathcal{B}'} = P^{-1}\,[T]_{\mathcal{B}}\,P`), 'thm')}</div>
        <div data-s="1">${card(`Common mistake · ${m('P')} instead of ${m('P^{-1}')}`, `<div data-at="1:0.36">${M(R`\text{Test:}\quad \tfrac15\begin{pmatrix}-3&4\\4&3\end{pmatrix}\begin{pmatrix}1\\2\end{pmatrix} = \begin{pmatrix}1\\2\end{pmatrix}`)}</div>`, 'warn').replace('class="tag"', 'class="tag" style="text-transform:none;letter-spacing:0;font-size:21px"')}</div>
        <div data-s="2">${card('Similar matrices', `<p class="center">${m(R`B = P^{-1}AP`)}<span data-at="2:0.58">: &nbsp;same rank, same trace</span></p><p class="center small" data-at="2:0.7" style="margin-top:10px">trace = sum of the diagonal: &nbsp;<span data-at="2:0.82">${m(R`-\tfrac35 + \tfrac35 = 0 = 1 - 1`)}</span></p>`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the general rule. P takes new coordinates, and gives back old ones. Start with new coordinates, and apply P. Then apply the old matrix of T. Then P inverse brings you back. So the new matrix is P inverse, times the old one, times P.' },
      { anim: true, say: 'The most common mistake is to use P where you need P inverse. So test your matrix on one vector. In our example, the vector one, two lies on the line, and it must stay where it is.' },
      { anim: true, say: 'Matrices that are related in this way are called similar. They describe the same map in two bases. So they have the same rank, and the same trace. Here, both traces are zero.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(6, 'Try one yourself') + `<div class="cols"><div class="col" style="width:480px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>What is the standard matrix of the orthogonal projection onto the line ${m('y = x')}?</p>`)}
        <div data-s="1"><div data-at="1:0.36">${M(R`T(${ee(1)}) = T(${ee(2)}) = (\tfrac12, \tfrac12)`)}</div></div>
        <div data-s="1"><div data-at="1:0.47">${M(R`A = \begin{pmatrix}${G(R`\tfrac12`)}&${OO(R`\tfrac12`)}\\[4pt]${G(R`\tfrac12`)}&${OO(R`\tfrac12`)}\end{pmatrix}`)}</div></div>
        <div data-s="1"><div data-at="1:0.68">${M(R`${B_(im + ' T')}: \; y = x \qquad ${Y_(ker + ' T')}: \; y = -x`)}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. What is the standard matrix of the orthogonal projection onto the line y equals x? Pause the video to try it.' },
      { anim: true, say: 'Just ask where e one and e two go. Both land on the same point: one half, one half. So every entry of the matrix is one half. The image is the line y equals x, and the kernel is the line y equals minus x.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(7, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`T(a_1v_1 + \dots + a_kv_k) = a_1T(v_1) + \dots + a_kT(v_k), \qquad A = \begin{pmatrix}T(${ee(1)}) & \cdots & T(${ee('n')})\end{pmatrix}`, 23)}<p>A linear map is decided by the images of a basis.</p></div>
        <div data-s="1" class="card">${M(R`\dim V = \dim ${ker}\,T + \dim ${im}\,T`)}<p>For ${m('V')} of finite dimension. ${m('T')} is one-to-one exactly when its kernel is ${m(R`\{0\}`)}.</p></div>
        <div data-s="2" class="card">${M(R`[T]_{\mathcal{B}'} = P^{-1}\,[T]_{\mathcal{B}}\,P`)}<p>Similar matrices: the same map in two bases, with the same rank and trace.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. A linear map keeps sums and multiples. It is decided by the images of a basis, and these are the columns of its matrix.' },
      { say: 'The kernel is what goes to zero, and the image is what comes out. When V has finite dimension, the two dimensions add up to the dimension of V.' },
      { say: 'In a new basis, the matrix becomes P inverse A P, and a good basis makes it simple. The next class finds one number that tells you if a square matrix is invertible: the determinant. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/linear-algebra/linear-maps'] = { scenes: SCENES, ...{"duration":490.233,"steps":[{"scene":0,"step":0,"start":0.0,"end":15.4},{"scene":1,"step":0,"start":15.4,"end":32.7333},{"scene":1,"step":1,"start":32.7333,"end":44.1},{"scene":1,"step":2,"start":44.1,"end":54.5667},{"scene":2,"step":0,"start":54.5667,"end":68.3333},{"scene":2,"step":1,"start":68.3333,"end":75.0667},{"scene":2,"step":2,"start":75.0667,"end":91.8667},{"scene":3,"step":0,"start":91.8667,"end":105.1333},{"scene":3,"step":1,"start":105.1333,"end":116.6},{"scene":3,"step":2,"start":116.6,"end":128.3333},{"scene":4,"step":0,"start":128.3333,"end":142.3},{"scene":4,"step":1,"start":142.3,"end":155.2333},{"scene":5,"step":0,"start":155.2333,"end":174.5},{"scene":5,"step":1,"start":174.5,"end":184.0667},{"scene":6,"step":0,"start":184.0667,"end":203.0667},{"scene":6,"step":1,"start":203.0667,"end":217.6333},{"scene":6,"step":2,"start":217.6333,"end":225.3},{"scene":7,"step":0,"start":225.3,"end":238.3},{"scene":7,"step":1,"start":238.3,"end":250.3333},{"scene":7,"step":2,"start":250.3333,"end":263.3},{"scene":8,"step":0,"start":263.3,"end":277.4333},{"scene":8,"step":1,"start":277.4333,"end":292.9333},{"scene":8,"step":2,"start":292.9333,"end":306.4667},{"scene":9,"step":0,"start":306.4667,"end":321.8333},{"scene":9,"step":1,"start":321.8333,"end":335.5333},{"scene":9,"step":2,"start":335.5333,"end":350.4667},{"scene":10,"step":0,"start":350.4667,"end":365.5},{"scene":10,"step":1,"start":365.5,"end":375.8667},{"scene":10,"step":2,"start":375.8667,"end":391.4667},{"scene":11,"step":0,"start":391.4667,"end":409.9},{"scene":11,"step":1,"start":409.9,"end":421.7333},{"scene":11,"step":2,"start":421.7333,"end":434.0333},{"scene":12,"step":0,"start":434.0333,"end":442.9667},{"scene":12,"step":1,"start":442.9667,"end":458.0667},{"scene":13,"step":0,"start":458.0667,"end":467.1},{"scene":13,"step":1,"start":467.1,"end":476.0},{"scene":13,"step":2,"start":476.0,"end":490.2333}],"cues":[[0.3,3.47,"Welcome to this class on linear transformations."],[3.47,9.04,"Turning a picture, taking a derivative, casting a shadow on a line: these look very different."],[9.04,11.83,"But they all follow the same two rules."],[11.83,15.4,"And once you choose a basis, each of them becomes a matrix."],[15.7,20.26,"A map T takes a vector, and gives back a vector, perhaps in another space."],[20.26,23.16,"It is called linear if it keeps two things."],[23.16,25.03,"First, sums."],[25.03,28.15,"You can add u and v, and then apply T."],[28.15,31.1,"Or you can apply T to each, and then add."],[31.1,32.73,"The result is the same."],[33.03,35.02,"Second, multiples."],[35.02,39.33,"Stretch v by some number, and its image is stretched by the same number."],[39.33,44.1,"Together, the two rules say that T keeps every linear combination, with the same weights."],[44.4,46.57,"One thing follows at once."],[46.57,48.65,"Take the multiple zero."],[48.65,51.79,"The zero vector must go to the zero vector."],[51.79,54.57,"So a linear map never moves the origin."],[54.87,56.88,"Let us test some maps."],[56.88,59.65,"A rotation about the origin is linear."],[59.65,63.71,"The whole parallelogram turns, and the sum is still at its corner."],[63.71,68.33,"Differentiation is linear too: the derivative of a sum is the sum of the derivatives."],[68.63,70.96,"A translation is not linear."],[70.96,75.07,"It pushes every point in the same direction, so the origin moves as well."],[75.37,80.07,"This third map sends x, y to x plus y, and x times y."],[80.07,83.1,"It keeps zero, but that is not enough."],[83.1,86.2,"The point one, one goes to two, one."],[86.2,89.21,"Double the input, and you get four, four."],[89.21,91.87,"A linear map would give four, two."],[92.17,94.06,"Now the main idea."],[94.06,97.76,"Suppose you know only where T sends e one and e two."],[97.76,101.33,"Then take x, equal to two e one plus e two."],[101.33,105.13,"Its image must be two times the green arrow, plus the orange arrow."],[105.43,107.69,"And that works for every point."],[107.69,110.68,"Watch the whole grid move with the two arrows."],[110.68,116.6,"The origin stays, lines go to lines, and evenly spaced parallel lines stay evenly spaced and parallel."],[116.9,120.35,"So write the two images as the columns of a matrix A."],[120.35,123.01,"Then T of x is A times x."],[123.01,128.33,"Every linear map from R n to R m works like this, and A is called its standard matrix."],[128.63,131.27,"So you can read a matrix as a picture."],[131.27,139.08,"Rotate by an angle theta: e one goes to cosine theta, sine theta, and e two goes to minus sine theta, cosine theta."],[139.08,142.3,"A shear keeps e one, and pushes e two to the side."],[142.6,147.38,"The reflection in the x axis keeps e one, and turns e two upside down."],[147.38,152.55,"The projection onto the x axis keeps e one too, but it sends e two to zero."],[152.55,155.23,"The whole plane is pressed onto a line."],[155.53,159.18,"Do one map after another, and their matrices multiply."],[159.18,164.48,"Here we reflect in the x axis, and then rotate by ninety degrees, anticlockwise."],[164.48,168.72,"Read the product from right to left: the first map stands on the right."],[168.72,171.61,"The result swaps e one and e two."],[171.61,174.5,"It is the reflection in the line y equals x."],[174.8,176.58,"Now change the order."],[176.58,179.21,"Rotate first, and then reflect."],[179.21,182.33,"This time we get the reflection in the other diagonal."],[182.33,184.07,"So the order matters."],[184.37,187.56,"Every linear map has two important subspaces."],[187.56,190.52,"Look at the projection onto this blue line."],[190.52,193.21,"Its image is the set of all outputs."],[193.21,195.84,"Here, that is the line itself."],[195.84,199.43,"Its kernel is the set of all vectors that go to zero."],[199.43,203.07,"Here, that is the yellow line, perpendicular to the blue one."],[203.37,206.68,"The kernel also tells you if a map is one to one."],[206.68,210.04,"That means: different vectors have different images."],[210.04,212.74,"Suppose u and v have the same image."],[212.74,217.63,"Then T of u minus v is zero, so the difference u minus v lies in the kernel."],[217.93,222.69,"So T is one to one exactly when its kernel contains only the zero vector."],[222.69,225.3,"Just ask which inputs go to zero."],[225.6,228.36,"How large are these two subspaces?"],[228.36,234.9,"If V has finite dimension, then the dimension of the kernel, plus the dimension of the image, is the dimension of V."],[234.9,238.3,"The first number is called the nullity, and the second is the rank."],[238.6,240.16,"Why is that?"],[240.16,243.95,"Take a basis of the kernel, and extend it to a basis of V."],[243.95,246.76,"The kernel vectors all go to zero."],[246.76,250.33,"The images of the other vectors are independent, and they span the image."],[250.63,255.3,"So a linear map from R five to R three has a kernel of dimension at least two."],[255.3,257.48,"It is never one to one."],[257.48,263.3,"And between spaces of the same finite dimension, a linear map is one to one exactly when it is onto."],[263.6,267.4,"Here is an example with polynomials of degree at most two."],[267.4,272.04,"T gives two numbers: the value of p at zero, and its slope at one."],[272.04,277.43,"For a, plus b x, plus c x squared, these are a, and b plus two c."],[277.73,280.23,"Which polynomials are in the kernel?"],[280.23,285.45,"Both numbers must be zero, so a is zero, and b is minus two c."],[285.45,288.95,"These are the multiples of x squared minus two x."],[288.95,292.93,"They all pass through the origin, and they are all flat at x equals one."],[293.23,294.6,"And the image?"],[294.6,297.84,"The polynomial one goes to one, zero."],[297.84,300.98,"The polynomial x goes to zero, one."],[300.98,303.37,"So the image is the whole plane."],[303.37,306.47,"Now count: three equals one plus two."],[306.77,309.45,"Can we write such a map as a matrix?"],[309.45,312.75,"Yes, if both spaces have finite dimension."],[312.75,317.68,"Choose a basis in each space, and every polynomial becomes a column of coordinates."],[317.68,321.83,"Each column of the matrix holds the coordinates of the image of one basis vector."],[322.13,326.6,"Take differentiation, from degree at most three to degree at most two."],[326.6,333.26,"One goes to zero, x goes to one, x squared goes to two x, and x cubed goes to three x squared."],[333.26,335.53,"Their coordinates are the four columns."],[335.83,339.12,"Now multiply this matrix by the column of p."],[339.12,343.0,"Row by row, we get minus one, eight, and six."],[343.0,347.72,"So the derivative is minus one, plus eight x, plus six x squared."],[347.72,350.47,"We have differentiated by multiplying."],[350.77,354.26,"The matrix depends on the basis, so choose a good one."],[354.26,358.11,"Let T be the reflection in the line y equals two x."],[358.11,359.93,"Where does e one go?"],[359.93,361.82,"That is hard to see."],[361.82,365.5,"So take v one along the line, and v two perpendicular to it."],[365.8,367.78,"Now the map is simple."],[367.78,371.06,"It keeps v one, and it reverses v two."],[371.06,375.87,"So in the new basis, the matrix is diagonal, with the entries one and minus one."],[376.17,381.25,"To return to the standard basis, put v one and v two into the columns of P."],[381.25,386.33,"The standard matrix is P, times the diagonal matrix, times P inverse."],[386.33,391.47,"Its first column tells us where e one goes: to minus three fifths, four fifths."],[391.77,393.92,"Here is the general rule."],[393.92,397.48,"P takes new coordinates, and gives back old ones."],[397.48,400.67,"Start with new coordinates, and apply P."],[400.67,403.3,"Then apply the old matrix of T."],[403.3,405.77,"Then P inverse brings you back."],[405.77,409.9,"So the new matrix is P inverse, times the old one, times P."],[410.2,414.01,"The most common mistake is to use P where you need P inverse."],[414.01,416.75,"So test your matrix on one vector."],[416.75,421.73,"In our example, the vector one, two lies on the line, and it must stay where it is."],[422.03,425.52,"Matrices that are related in this way are called similar."],[425.52,428.49,"They describe the same map in two bases."],[428.49,431.59,"So they have the same rank, and the same trace."],[431.59,434.03,"Here, both traces are zero."],[434.33,436.13,"Here is one for you."],[436.13,441.11,"What is the standard matrix of the orthogonal projection onto the line y equals x?"],[441.11,442.97,"Pause the video to try it."],[443.27,446.0,"Just ask where e one and e two go."],[446.0,449.8,"Both land on the same point: one half, one half."],[449.8,452.99,"So every entry of the matrix is one half."],[452.99,458.07,"The image is the line y equals x, and the kernel is the line y equals minus x."],[458.37,459.94,"Let us sum up."],[459.94,462.8,"A linear map keeps sums and multiples."],[462.8,467.1,"It is decided by the images of a basis, and these are the columns of its matrix."],[467.4,471.61,"The kernel is what goes to zero, and the image is what comes out."],[471.61,476.0,"When V has finite dimension, the two dimensions add up to the dimension of V."],[476.3,481.71,"In a new basis, the matrix becomes P inverse A P, and a good basis makes it simple."],[481.71,487.19,"The next class finds one number that tells you if a square matrix is invertible: the determinant."],[487.19,488.97,"Thank you for watching."]]} };
})();
