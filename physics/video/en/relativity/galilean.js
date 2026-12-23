/* Made by /videos/classes/build.py from kit.js and scenes/physics/relativity/galilean.js: change those, not this file. */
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

/* Class video for physics/relativity/galilean: the scenes, their narration and their drawings.
 * Colours: blue belongs to the frame S (shore, platform, air at rest), green to the frame S' (ship, train), orange to the
 * object that is watched, yellow to light. Every figure is drawn in metres and seconds, with one scale for both axes and
 * for both frames, so a speed on the screen is the speed in the text (in slow motion). data-at="k:a" fades an element in
 * at the moment u = a of step k; the ranges of go() are the places of the phrases in work/physics/relativity/galilean/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const S0 = C.b, S1 = C.g, OBJ = C.o, LIGHT = C.y, G0 = 9.8;
const op = f => `opacity="${n2(f)}"`;
const fade = (f, o) => f <= 0 ? '' : f >= 1 ? o : `<g ${op(f)}>${o}</g>`;
const from = (step, k, u, a, d = 0.05) => step > k ? 1 : step < k ? 0 : go(u, a, a + d);   // 0 before u = a of step k, then 1
const wrap = (x, a, b) => a + ((x - a) % (b - a) + (b - a)) % (b - a);
const tag = (w, s, c, x = 18) => text(x, 32, s, c, 21, 'start', `font-weight="600" paint-order="stroke" stroke="${C.bg}" stroke-width="7" stroke-linejoin="round"`);
/** Runs of a movement inside a step: [how far the run has come, 0 to 1; how visible it is]. It fades before the next run begins. */
const cycle = (u, runs) => { const i = Math.max(0, runs.findIndex((q, k) => !runs[k + 1] || u < runs[k + 1][0])), n = runs[i + 1]; return [seg(u, ...runs[i]), n ? 1 - go(u, Math.max(runs[i][1], n[0] - 0.03), n[0] - 0.003) : 1]; };
const halo = `paint-order="stroke" stroke="${C.bg}" stroke-width="6" stroke-linejoin="round"`, bare = t => t.replace(`stroke="${C.bg}" stroke-width="6" `, '');   // an outline in the colour of the ground; mth without it
const clock = (x, y, t, c = C.ink, s = '/t/', anchor = 'end') => mth(x, y, `${s} = ${fx(t)} s`, c, 24, anchor);
/** A speed with its number beside the arrow. */
const speed = (p, x0, y0, x1, y1, c, s, dx, dy, a = 1, size = 23, wd = 5) => fade(a, arrow(p, x0, y0, x1, y1, c, wd) + mth(p.X((x0 + x1) / 2) + dx, p.Y((y0 + y1) / 2) + dy, s, c, size));

/** The shore behind the water: houses and trees every 7 m, at rest in the frame of the shore; `s` is the shift of that frame. */
function shore(p, s, y0 = -0.9) {
  let o = area(p, [[p.xr[0], y0 - 0.2], [p.xr[1], y0 - 0.2], [p.xr[1], 0.1], [p.xr[0], 0.1]], '#1a2540');
  for (let k = Math.floor((p.xr[0] - s) / 7) - 1; k <= Math.ceil((p.xr[1] - s) / 7); k++) {
    const x = 7 * k + s, h = [[x, 0.1], [x + 2.2, 0.1], [x + 2.2, 1.7], [x + 1.1, 2.6], [x, 1.7]];
    o += area(p, h, '#1c2a49', `stroke="${S0}" stroke-opacity="0.55" stroke-width="1.6"`) + area(p, [[x + 0.8, 0.7], [x + 1.4, 0.7], [x + 1.4, 1.3], [x + 0.8, 1.3]], '#37548c');
    o += line(p, x + 4.4, 0.1, x + 4.4, 1.2, S0, 3, 'opacity="0.55"') + `<circle cx="${n2(p.X(x + 4.4))}" cy="${n2(p.Y(1.8))}" r="${n2(p.w / (p.xr[1] - p.xr[0]) * 0.75)}" fill="#1c2a49" stroke="${S0}" stroke-opacity="0.55" stroke-width="1.6"/>`;
  }
  return o;
}
function water(p, s, y0 = -0.9) {
  const q = [[p.xr[0], p.yr[0]]]; for (let i = 0; i <= 90; i++) { const x = lerp(p.xr[0], p.xr[1], i / 90); q.push([x, y0 + 0.09 * Math.sin((x - s) * TAU / 1.75)]); } q.push([p.xr[1], p.yr[0]]);
  return area(p, q, '#1b3358', 'fill-opacity="0.93"') + path(p, q.slice(1, -1), '#3f6db5', 2);
}
/** A sailing ship whose mast stands at x; the deck is y = 0, the ball falls 0.4 m in front of the mast. */
function ship(p, x) {
  const at = q => q.map(([a, b]) => [x + a, b]);
  return area(p, at([[-4.1, 0], [4.3, 0], [3.2, -1.7], [-3.5, -1.7]]), '#1d3a37', `stroke="${S1}" stroke-width="2.5" stroke-linejoin="round"`) + line(p, x, 0, x, 5.75, '#a98f63', 7) + line(p, x - 0.9, 5.3, x + 0.62, 5.3, '#a98f63', 4) + person(p, x - 1.9, 0, 1.7, S1, [x - 1.45, 0.95]);
}
/** A person of height h standing at (x, y), with a hand at `hand`. */
function person(p, x, y, h, c, hand) {
  const k = p.w / (p.xr[1] - p.xr[0]) * h, w = Math.max(3, k * 0.075);
  return line(p, x, y + 0.45 * h, x - 0.1 * h, y, c, w) + line(p, x, y + 0.45 * h, x + 0.1 * h, y, c, w) + line(p, x, y + 0.45 * h, x, y + 0.76 * h, c, w * 1.7) + (hand ? line(p, x, y + 0.72 * h, ...hand, c, w) : '') + dot(p, x, y + 0.9 * h, c, k * 0.095, '');
}
/** A carriage from x = a to x = b, floor at y = 0, h metres high inside. */
function wagon(p, a, b, h = 3.1, floor = true) {
  const s = p.w / (p.xr[1] - p.xr[0]), n = Math.max(2, Math.round((b - a) / 3.2)), w = (b - a) / n; let o = `<rect x="${n2(p.X(a))}" y="${n2(p.Y(h))}" width="${n2((b - a) * s)}" height="${n2(h * s)}" rx="${n2(0.35 * s)}" fill="#16302d" stroke="${S1}" stroke-width="2.5"/>`;
  for (let i = 0; i < n; i++) o += `<rect x="${n2(p.X(a + (i + 0.16) * w))}" y="${n2(p.Y(h * 0.84))}" width="${n2(0.68 * w * s)}" height="${n2(0.42 * h * s)}" rx="5" fill="#131e29" stroke="#2c6a58" stroke-width="1.3"/>`;
  [a + 1.3, a + 2.5, b - 2.5, b - 1.3].forEach(x => { o += `<circle cx="${n2(p.X(x))}" cy="${n2(p.Y(-0.36))}" r="${n2(0.36 * s)}" fill="#1b2131" stroke="${S1}" stroke-width="2"/>`; });
  return o + (floor ? line(p, a + 0.2, 0, b - 0.2, 0, S1, 4) : '');
}
/** Rails and, every `d` metres, a post of the platform; s is the shift of the platform's frame. */
function posts(p, s, d, h, y0 = -0.75) {
  let o = line(p, p.xr[0], y0, p.xr[1], y0, S0, 3, 'opacity="0.8"');
  for (let k = Math.ceil((p.xr[0] - s - 1) / d); k * d + s <= p.xr[1] + 1; k++) o += line(p, k * d + s, y0, k * d + s, h, S0, 4, 'opacity="0.55"') + dot(p, k * d + s, h, S0, 6, 'opacity="0.75"');
  return o;
}

function drawTitle(root, step, u) {
  // a ball hops on the deck of a sailing ship; the trace of its jumps in the frame of the shore
  const p = plane(1280, 720, [0, 32], [-3, 15]), v = 2.2, T = 1.9, H = 9.6, t = u * 14.2, y = q => { const s = ((q % T) + T) % T / T; return 0.3 + 4 * H * s * (1 - s); }, X = q => -1.4 + v * q; let o = '';
  for (let k = 0; k <= 32; k += 2) o += line(p, k, -3, k, 15, '#1b2338', 1.3); for (let k = -2; k <= 14; k += 2) o += line(p, 0, k, 32, k, '#1b2338', 1.3);
  for (let k = 0; k < 40; k++) o += dot(p, (k * 7.31) % 32, 5 + (k * 3.77) % 10, '#55607c', 1 + k % 3 * 0.5, '');
  const s = X(t), tr = []; for (let i = 0; i <= 260; i++) { const q = t * i / 260; tr.push([X(q) + 0.5, y(q)]); }
  o += path(p, tr, OBJ, 3, 'opacity="0.75"') + `<g transform="translate(${n2(p.X(s) - p.X(0))} 0)">` + area(p, [[-6, 0], [6.4, 0], [4.8, -2.4], [-5.2, -2.4]], '#1d3a37', `stroke="${S1}" stroke-width="3"`) + line(p, 0, 0, 0, 11.2, '#a98f63', 8) + '</g>';
  put(root, '.fig', svg(1280, 720, o + dot(p, s + 0.5, y(t), OBJ, 13, '') + water(p, 0, -1.1), null));
}

function drawCabin(root, step, u) {
  // the cabin in the frame of the ship; in step 1 the shore moves past at 2 m/s. Time runs at about two thirds of its speed
  const p = plane(1168, 452, [-7.3, 7.3], [-1.45, 4.2]), t = step < 1 ? 8.5 * u : 8.5 + 10 * u, on = step < 1 ? 1 : 1 - during(u, -0.03, 0.06), s = step < 1 ? 0 : -2 * 10 * u, y0 = 0.55;
  let bg = ''; const hill = []; for (let i = 0; i <= 120; i++) { const x = lerp(-7.3, 7.3, i / 120); hill.push([x, 2.05 + 0.55 * Math.sin((x - s) * TAU / 10) + 0.3 * Math.sin((x - s) * TAU / 5 + 1)]); }
  bg += area(p, [[-7.3, 0], ...hill, [7.3, 0]], '#18223c'); for (let k = Math.floor((-7.3 - s) / 5) - 1; k * 5 + s < 8; k++) { const x = k * 5 + s; bg += area(p, [[x, 0.5], [x, 3.05], [x + 0.8, 3.5], [x + 1.6, 3.05], [x + 1.6, 0.5]], '#1c2a49', `stroke="${S0}" stroke-opacity="0.6" stroke-width="1.6"`) + area(p, [[x + 0.5, 2.72], [x + 1.1, 2.72], [x + 1.1, 3.02], [x + 0.5, 3.02]], '#37548c') + line(p, x + 3.2, 0.5, x + 3.2, 3, S0, 3, 'opacity="0.6"') + dot(p, x + 3.2, 3.1, '#1c2a49', 27, `stroke="${S0}" stroke-opacity="0.6" stroke-width="1.6"`); }
  let o = fade(on, bg + water(p, s, y0)) + area(p, [[-5.3, 2.62], [5.7, 2.62], [4.4, -1.1], [-4.6, -1.1]], '#1d3a37', `stroke="${S1}" stroke-width="3" stroke-linejoin="round"`) + area(p, [[-4.25, 0], [4.25, 0], [4.25, 2.4], [-4.25, 2.4]], C.bg, `stroke="${S1}" stroke-width="2"`);
  // the bottle and the vessel: a drop leaves every second and falls 1.45 m
  const bx = -3.3; o += area(p, [[bx - 0.16, 2.4], [bx + 0.16, 2.4], [bx + 0.16, 2.05], [bx + 0.05, 1.93], [bx - 0.05, 1.93], [bx - 0.16, 2.05]], '#2f6a78', `stroke="${C.ink2}" stroke-width="1.8"`);
  for (let k = 0; k < 2; k++) { const q = t % 1 + k, y = 1.9 - G0 / 2 * q * q; if (y > 0.4) o += dot(p, bx, y, '#6cc3e0', 5.5, ''); }
  o += area(p, [[bx - 0.3, 0.42], [bx + 0.3, 0.42], [bx + 0.24, 0.02], [bx - 0.24, 0.02]], '#2f6a78') + path(p, [[bx - 0.34, 0.68], [bx - 0.26, 0.02], [bx + 0.26, 0.02], [bx + 0.34, 0.68]], C.ink2, 3);
  // the fish
  const f = 0.2 * Math.sin(t * 1.1), d = Math.cos(t * 1.1) >= 0 ? 1 : -1, w = 0.05 * Math.sin(t * 9); o += line(p, -1.9, 0.72, -0.6, 0.72, '#a98f63', 7) + line(p, -1.75, 0.7, -1.75, 0, '#a98f63', 5) + line(p, -0.75, 0.7, -0.75, 0, '#a98f63', 5);
  o += `<circle cx="${n2(p.X(-1.25))}" cy="${n2(p.Y(1.17))}" r="33" fill="#2f6a78" fill-opacity="0.6" stroke="${C.ink2}" stroke-width="2.5"/><ellipse cx="${n2(p.X(-1.25 + f))}" cy="${n2(p.Y(1.12))}" rx="11" ry="6" fill="${OBJ}"/>` + area(p, [[-1.25 + f - d * 0.1, 1.12], [-1.25 + f - d * 0.25, 1.2 + w], [-1.25 + f - d * 0.25, 1.04 + w]], OBJ);
  // the ball: 1.7 m in 0.8 s, there and back
  const q = t % 2.4, a = q % 1.2, z = Math.min(a, 0.8), k = q < 1.2 ? z / 0.8 : 1 - z / 0.8, h0 = [1.2, 1.3], h1 = [2.9, 1.3];
  o += person(p, 0.8, 0, 1.75, S1, h0) + person(p, 3.3, 0, 1.75, S1, h1) + dot(p, lerp(h0[0], h1[0], k), 1.38 + G0 / 2 * z * (0.8 - z), OBJ, 9);
  o += fade(on, step < 1 ? tag(0, 'the ship is at rest relative to the shore', C.ink2) : tag(0, 'the ship moves at constant velocity relative to the shore', C.ink2) + arrow(p, -1, -0.56, 0.9, -0.56, S1, 6) + bare(mth(p.X(1.25), p.Y(-0.56) + 8, '/v/', S1, 28)));
  put(root, '.fig', svg(1168, 452, o));
}

const FALL = [[0.68, 0.93], [0.52, 0.9]];   // the parts of steps 0 and 1 in which the ball falls for one second
function drawMast(root, step, u) {
  // the same second in two frames: the ship moves at 4 m/s, the ball falls 4.90 m
  const [a, b] = FALL[Math.min(step, 1)], t = step > 1 ? 1 : Math.min(1, (u - a) / (b - a)), s = step < 1 ? -4 * t - 4.53 : -4 * t, q = clamp(t), new1 = step === 1 ? go(u, 0.03, 0.08) : 1, y = z => 0.25 + 4.9 * (1 - z * z), ring = step > 1 ? go(u, 0.55, 0.62) : 0;
  [0, 1].forEach(i => {
    const p = plane(564, 340, i ? [-5.6, 9.5] : [-7.55, 7.55], [-2.7, 6.4]), X = z => 0.4 + (i ? 4 * z : 0), tr = Array(41).fill(0);
    const fall = (q, t) => { let e = q > 0 ? path(p, tr.map((_, k) => [X(q * k / 40), y(q * k / 40)]), OBJ, 3, 'opacity="0.8"') : ''; for (let k = 0; k < q * 5 - 1e-6; k++) e += dot(p, X(k / 5), y(k / 5), OBJ, 5, 'opacity="0.6"'); return e + dot(p, t < 0 ? X(t) : X(q), y(q), OBJ, 10); };
    let o = shore(p, i ? 0 : s) + ship(p, i ? 4 * t : 0) + water(p, i ? 0 : s) + (step === 1 && !i ? fade(1 - go(u, 0, 0.03), fall(1, 1)) : '') + fade(new1, fall(q, t));
    if (ring > 0) o += `<circle cx="${n2(p.X(X(1)))}" cy="${n2(p.Y(0.25))}" r="${n2(lerp(34, 19, ring))}" fill="none" stroke="#ffffff" stroke-width="3.5" ${op(ring)}/>`;
    o += tag(0, i ? 'frame of the shore' : 'frame of the ship', i ? S0 : S1) + fade(new1, clock(546, 34, q));
    if (i) { o += fade(from(step, 1, u, 0.2), arrow(p, 4 * t - 1.75, -0.45, 4 * t + 0.1, -0.45, S1, 5) + bare(mth(p.X(4 * t - 1.95), p.Y(-0.45) + 7, '4 m/s', S1, 21, 'end'))); const f = from(step, 1, u, 0.9, 0.05); o += fade(f, line(p, 0.4, 4.9, 0.4, -2.3, C.ink2, 2, DASH) + line(p, 4.4, -0.1, 4.4, -2.3, C.ink2, 2, DASH) + arrow(p, 1.7, -2.05, 0.45, -2.05, '#ffffff', 3) + arrow(p, 3.1, -2.05, 4.35, -2.05, '#ffffff', 3) + text(p.X(2.4), p.Y(-2.05) + 7, '4 m', '#ffffff', 21)); }
    else o += fade(step < 1 ? from(step, 0, u, 0.3) * 1 : 0, arrow(p, 2.1, 2.2, 2.1, 0.02, '#ffffff', 3) + arrow(p, 2.1, 3.3, 2.1, 5.15, '#ffffff', 3) + mth(p.X(2.1), p.Y(2.58), '4.90 m', '#ffffff', 23));
    put(root, '.f' + i, svg(564, 340, o)); if (step < 1 && i) return; say(root, `.d${i}`, fx(4.9 * q * q) + ' m'); say(root, `.h${i}`, fx(i ? 4 * q : 0) + ' m');
  });
}

function drawInertial(root, step, u) {
  // free pucks: on ice, then in a train at constant velocity, in a train that brakes at 2 m/s^2, on a turntable (0.9 rad/s)
  if (step < 1) {
    const p = plane(1168, 236, [0, 23.36], [-2.36, 2.36]), t = u < 0.62 ? 8 * seg(u, 0.17, 0.6) : 8 * seg(u, 0.64, 0.97), f = 1 - during(u, 0.6, 0.65), X = z => 1.6 + 2.45 * z, Y = z => -1.35 + 0.29 * z; let o = '';
    for (let k = 0; k <= 23; k++) o += line(p, k, -3, k, 3, '#22304a', 1.4); for (let k = -2; k <= 2; k++) o += line(p, 0, k, 24, k, '#22304a', 1.4);
    let e = t > 0 ? line(p, X(0), Y(0), X(t), Y(t), OBJ, 2.5, 'opacity="0.6"') : ''; for (let k = 0; k <= t + 1e-6; k++) e += dot(p, X(k), Y(k), OBJ, 5, 'opacity="0.65"');
    o += fade(f, e + disc(p, X(t), Y(t))) + (t > 0.3 ? fade(f, arrow(p, X(t) + 0.45, Y(t) + 0.053, X(t) + 2.2, Y(t) + 0.26, '#ffffff', 5)) : '') + disc(p, 15.6, -1.2) + text(p.X(15.6) + 34, p.Y(-1.2) + 7, 'at rest', C.ink2, 21, 'start') + tag(0, 'a floor without friction, seen from above', C.ink2);
    put(root, '.fw', svg(1168, 236, o)); return;
  }
  const w = 362, h = 236, p = plane(w, h, [-5.2, 5.2], [-1.6, 5.18]);
  { const t = step > 1 ? 3 : 3 * seg(u, 0.02, 0.4); let e = ''; for (let k = 0; k <= t * 2 + 1e-6; k++) e += dot(p, -3.6 + k * 1.05, 0.2, OBJ, 4, 'opacity="0.55"');
    put(root, '.f0', svg(w, h, posts(p, -6 * t, 4, 3.7) + wagon(p, -4.7, 4.7, 3.2) + e + puck(p, -3.6 + 2.1 * t) + tag(0, 'constant velocity', S1))); }
  { const t = step > 1 ? 2.6 : 2.6 * seg(u, 0.1, 0.46), x = z => -3.4 + z * z; let e = ''; for (let k = 0; k <= t * 2 + 1e-6; k++) e += dot(p, x(k / 2), 0.2, OBJ, 4, 'opacity="0.55"');
    put(root, '.f1', svg(w, h, posts(p, -(7 * t - t * t), 4, 3.7) + wagon(p, -4.7, 4.7, 3.2) + e + puck(p, x(t)) + tag(0, 'the train brakes', C.r))); }
  { const q = plane(w, h, [-8.6, 6.74], [-5, 5]), t = step > 1 ? 3 : 3 * seg(u, 0.52, 0.84), R0 = 3.9, at = z => mul(rot(-0.9 * z), [-3.7 + 2.45 * z, 0.7]), tr = []; for (let k = 0; k <= 50; k++) tr.push(at(t * k / 50)); let o = '';
    for (let k = 0; k < 10; k++) { const a = k * TAU / 10 - 0.9 * t; o += dot(q, 4.6 * Math.cos(a), 4.6 * Math.sin(a), S0, 6, 'opacity="0.75"'); }
    o += dot(q, 0, 0, '#331d28', R0 * 23.6, `stroke="${C.r}" stroke-width="2.5"`); for (let k = 0; k < 4; k++) o += line(q, 0.4 * Math.cos(k * TAU / 4), 0.4 * Math.sin(k * TAU / 4), R0 * Math.cos(k * TAU / 4), R0 * Math.sin(k * TAU / 4), '#6b3a4c', 2);
    o += path(q, tr, OBJ, 3); for (let k = 0; k <= t * 2 + 1e-6; k++) o += dot(q, ...at(k / 2), OBJ, 4, 'opacity="0.7"'); put(root, '.f2', svg(w, h, o + dot(q, ...at(t), OBJ, 9) + tag(0, 'a turntable', C.r))); }
}
const disc = (p, x, y) => dot(p, x, y, OBJ, 14, `stroke="#ffd2bb" stroke-width="3"`);
const puck = (p, x) => `<rect x="${n2(p.X(x) - 13)}" y="${n2(p.Y(0.44))}" width="26" height="14" rx="4" fill="${OBJ}" stroke="${C.bg}" stroke-width="2"/>`;

function drawAxes(root, step, u) {
  // S (blue) and S' (green) in standard configuration, v = 10 m/s; the flash is at x = 30 m, t = 2 s. One metre is 21.6 pixels
  const p = plane(1168, 352, [-14, 40], [-116, 236]), t = step < 1 ? Math.min(0, 1.32 * (u - 0.93)) : step > 1 ? 2 : 2 * seg(u, 0.05, 0.44), O = 10 * t, y1 = 62, F = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.435, 0.45), a = from(step, 1, u, 0.45), b = from(step, 1, u, 0.62), c = from(step, 1, u, 0.84);
  let o = `<rect x="${n2(p.X(O - 5))}" y="${n2(p.Y(172))}" width="${n2(19 * 21.63)}" height="110" rx="12" fill="#16302d" stroke="#2c6a58" stroke-width="2"/>`; for (let k = 0; k < 5; k++) o += `<rect x="${n2(p.X(O - 4.2 + k * 3.65))}" y="${n2(p.Y(160))}" width="64" height="42" rx="5" fill="#131e29" stroke="#24564a" stroke-width="1.2"/>`;
  o += arrow(p, -13.6, 0, 39.4, 0, S0, 3) + arrow(p, 0, 0, 0, 212, S0, 3) + mth(p.X(39) - 4, p.Y(0) - 14, '/x/', S0) + mth(p.X(0) - 20, p.Y(212) + 14, '/y/', S0); for (let k = -10; k <= 30; k += 10) o += line(p, k, 0, k, -7, S0, 2.5) + text(p.X(k), p.Y(-26), minus(k), S0, 18);
  o += arrow(p, O - 7, y1, O + 17, y1, S1, 3) + arrow(p, O, y1, O, 200, S1, 3) + mth(p.X(O + 17) - 2, p.Y(y1) - 13, '/x/^{′}', S1) + mth(p.X(O) + 22, p.Y(200) + 14, '/y/^{′}', S1); [-5, 5, 10].forEach(k => { o += line(p, O + k, y1, O + k, y1 - 7, S1, 2.5) + text(p.X(O + k) + (k > 9 ? 16 : 0), p.Y(y1 - 25), minus(k), S1, 17); });
  o += dot(p, 0, 0, S0, 7) + dot(p, O, y1, S1, 7) + fade(step < 1 ? from(step, 0, u, 0.52) : 1 - from(step, 1, u, 0.45), arrow(p, O + 0.6, 95, O + 7, 95, '#ffffff', 5) + mth(p.X(O + 8), p.Y(95) + 7, '/v/', '#ffffff', 27));
  o += fade(from(step, 0, u, 0.15), mth(870, 38, `/t/ = ${fx(t)} s`, S0, 25, 'start')) + fade(from(step, 0, u, 0.28), mth(1018, 38, `/t/^{′} = ${fx(t)} s`, S1, 25, 'start'));
  if (F > 0) { const z = step > 1 ? 1 : seg(u, 0.44, 0.56), x = p.X(30), y = p.Y(118); if (z < 1) o += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(12 + 60 * z)}" fill="none" stroke="${LIGHT}" stroke-width="3" ${op(1 - z)}/>`; o += line(p, 30, 118, 30, 0, LIGHT, 2, DASH) + star(x, y, 15, LIGHT); }
  const bar = (x0, x1, y, col, s, f) => fade(f, `<rect x="${n2(p.X(x0) + 1)}" y="${y}" width="${n2((x1 - x0) * 21.63 - 2)}" height="28" rx="6" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="2"/>` + bare(mth(p.X((x0 + x1) / 2), y + 21, s, col, 22)));
  o += bar(0, 30, 276, S0, '/x/ = 30 m', a) + bar(0, 20, 312, C.ink2, '/vt/ = 20 m', b) + bar(20, 30, 312, S1, '/x/^{′} = 10 m', c);
  put(root, '.fig', svg(1168, 352, o));
}
const star = (x, y, r, c) => { const q = []; for (let k = 0; k < 16; k++) { const a = k * TAU / 16, s = k % 2 ? r * 0.42 : r; q.push([x + s * Math.cos(a), y + s * Math.sin(a)]); } return area(PX, q, c); };

function drawMap(root, step, u) {
  // position to the right, time upwards; the lines x' = constant are x = x' + v t with v = 10 m/s
  const p = plane(620, 490, [-13, 49], [-0.42, 3.4]), s = step > 0 ? 1 : go(u, 0.82, 0.98), w = step > 0 ? 3.4 : 3.4 * seg(u, 0.6, 0.76), old = step > 0 ? 1 - from(step, 1, u, 0.02) : 1; let o = '';
  for (let k = -10; k <= 40; k += 10) o += line(p, k, 0, k, 4, k ? '#263a63' : S0, k ? 1.6 : 2.6) + (k === 30 && step > 0 ? '' : text(p.X(k), p.Y(0) + 24, minus(k), S0, 17)); for (let k = 0; k <= 3; k++) o += line(p, -13, k, 49, k, k ? '#2a3a57' : S0, k ? 1.6 : 2.6) + (k ? text(p.X(0) - 10, p.Y(k) - 8, k, S0, 17, 'end') : '');
  o += mth(600, p.Y(0) - 12, '/x/', S0, 25) + mth(p.X(0) + 20, 28, '/t/', S0, 25);
  if (w > 0) { if (s > 0) for (let k = -5; k <= 5; k++) if (k) o += line(p, 10 * k, 0, 10 * k + 35 * s, 3.5, S1, 1.8, 'stroke-' + op(0.6 * s)); if (step > 0) { const f = from(step, 1, u, 0.04, 0.08); for (let k = 0; k <= 3; k++) o += line(p, -13, k, lerp(-13, 49, f), k, S1, 2.2, 'opacity="0.75"'); } o += line(p, 0, 0, 10 * w, w, S1, 5) + (step < 1 ? dot(p, 10 * w, w, S1, 9) : ''); }
  // an event, and the line of a particle that moves to the left
  if (old > 0) { const e = from(step, 0, u, 0.27), z = 2.4 * (step > 0 ? 1 : seg(u, 0.42, 0.58)); o += fade(e * old, star(p.X(34), p.Y(2.5), 13, LIGHT) + text(p.X(34), p.Y(2.5) - 22, 'event', LIGHT, 19, 'middle', halo)) + (z > 0 ? fade(old, line(p, 24, 0, 24 - 7 * z, z, OBJ, 4) + dot(p, 24 - 7 * z, z, OBJ, 8) + text(p.X(18), p.Y(0.55), 'particle', OBJ, 19, 'end', halo)) : ''); }
  if (step > 0) { const f = from(step, 1, u, 0.36), g = from(step, 1, u, 0.56), h = from(step, 1, u, 0.78);
    o += fade(f, line(p, 30, 0, 30, 2, S0, 1.8, DASH) + line(p, 34, 0, 34, 2, S0, 1.8, DASH) + text(p.X(30) - 3, p.Y(0) + 24, '30', '#ffffff', 19, 'end') + text(p.X(34) + 3, p.Y(0) + 24, '34', '#ffffff', 19, 'start')) + fade(g, line(p, 10, 0, 30, 2, S1, 1.8, DASH) + line(p, 14, 0, 34, 2, S1, 1.8, DASH) + mth(p.X(30) - 14, p.Y(2) - 16, '10', S1, 22, 'end') + mth(p.X(34) + 14, p.Y(2) - 16, '14', S1, 22, 'start')) + fade(h, line(p, 30, 2, 34, 2, '#ffffff', 5) + mth(p.X(32), p.Y(2) + 32, '4 m', '#ffffff', 22)) + fade(f, dot(p, 30, 2, OBJ, 8) + dot(p, 34, 2, OBJ, 8)); }
  put(root, '.fig', svg(620, 490, o));
}

const THROW = [[[0.05, 0.38], [0.42, 0.75]], [[0.36, 0.6]], [[0.1, 0.42]], [[0.1, 0.4]]];
function drawVelocity(root, step, u) { if (step > 0 && u < 0.04) throwBall(root, step - 1, 1, 1 - go(u, 0, 0.038)); else throwBall(root, step, u, step > 0 ? go(u, 0.04, 0.08) : 1); }
function throwBall(root, step, u, seen) {
  // half a second, twice: above in the frame of the carriage, below in the frame of the platform. The ball is thrown level, 1.7 m up
  const runs = THROW[step], r = runs[runs.findIndex((_, i) => !runs[i + 1] || u < runs[i + 1][0] - 0.03)], t = 0.5 * seg(u, ...r), v1 = step === 2 ? -15 : 15, W = 1168, H = 176;
  const f = step === 0 ? (u < 0.42 ? 1 - go(u, 0.385, 0.405) : go(u, 0.405, 0.42)) * go(u, 0, 0.03) : seen, num = step > 0, a = step === 1 ? from(1, 1, u, 0.5) : step === 2 ? from(2, 2, u, 0.3) : from(3, 3, u, 0.56), b = step === 1 ? from(1, 1, u, 0.82) : step === 2 ? from(2, 2, u, 0.66) : from(3, 3, u, 0.43), y = z => 1.75 - G0 / 2 * z * z;
  [0, 1].forEach(i => {
    const p = plane(W, H, [-12.6, 24.4], [-0.95, 4.625]), s = i ? 20 * t : 0, X = z => (v1 + (i ? 20 : 0)) * z, vb = v1 + (i ? 20 : 0), tr = []; for (let k = 0; k <= 20; k++) tr.push([X(t * k / 20), y(t * k / 20)]);
    let o = posts(p, i ? 0 : -20 * t, 5, 3.75) + `<rect x="6" y="6" width="212" height="36" rx="8" fill="${C.bg}"/>` + wagon(p, s - 10, s + 10) + person(p, s - 0.55 * Math.sign(v1), 0, 1.75, S1, [s - 0.05 * Math.sign(v1), 1.6]) + path(p, tr, OBJ, 2.5, 'opacity="0.7"') + dot(p, X(t), y(t), OBJ, 9);
    const L = vb * 0.16, x0 = X(t) + 0.35 * Math.sign(vb), big = num ? (i ? b : a) : 1;
    o += speed(p, x0, y(t), x0 + L, y(t), OBJ, num ? `${vb > 0 ? '' : '−'}${Math.abs(vb)} m/s` : i ? '/u/' : '/u/^{′}', num && Math.abs(vb) > 6 ? (i ? 44 : -14 * Math.sign(vb)) : 0, -13, big * go(u, r[0], r[0] + 0.03), num ? 21 : 25);
    if (i) o += speed(p, s + 10.2, 2.6, s + 13.4, 2.6, S1, num ? '20 m/s' : '/v/', 0, -13, 1, num ? 21 : 25); else o += speed(p, 12.6 + 0.8, 2.6, 12.6 - 2.4, 2.6, S0, num ? '−20 m/s' : '−/v/', 24, -13, 1, num ? 21 : 25);
    put(root, '.f' + i, svg(W, H, fade(f, o) + tag(0, i ? 'frame of the platform' : 'frame of the carriage', i ? S0 : S1)));
  });
}

function drawRain(root, step, u) {
  // drops fall at 8 m/s in the frame of the platform; the train moves at 20 m/s. Slow motion, about one eighth of the true speed
  const t = step < 1 ? 1.4 * u : 1.4 + 1.9 * u, W = 564, H = 356, k = 40, streak = 0.055;
  const rainIn = (vx, seed) => { let o = ''; for (let i = 0; i < 70; i++) { const x = wrap(i * 0.7548777 * 17.1 + seed + vx * t, -1.5, 15.6), y = wrap(i * 0.5698403 * 11.2 - 8 * t, -1, 10.2); o += line({ X: a => a * k, Y: b => H - b * k }, x, y, x - vx * streak, y + 8 * streak, '#5f8fd6', 2.4, 'opacity="0.55"'); } return o; };
  const p = plane(W, H, [0, 14.1], [-0.6, 8.3]);
  let l = line(p, 0, 0, 14.1, 0, S0, 4) + line(p, 2.4, 0, 2.4, 4.6, S0, 5, 'opacity="0.7"') + dot(p, 2.4, 4.75, '#cfd6e8', 9, '') + person(p, 4.6, 0, 1.75, S0, [5.0, 1.15]) + rainIn(0, 0.4) + tag(0, 'frame of the platform', S0), a = from(step, 0, u, 0.5); const wx = 20 * (t - 1.4 * 0.7) - 13; if (wx > -13 && wx < 17) l = `<g transform="translate(0 ${n2(-0.72 * k)})">${wagon(p, wx, wx + 12)}</g>` + l;
  l += fade(a, arrow(p, 9.6, 5.8, 9.6, 5.8 - 8 * 0.32, '#ffffff', 7) + mth(p.X(9.6) + 58, p.Y(4.6), '8 m/s', '#ffffff', 26));
  put(root, '.f0', svg(W, H, l)); if (step < 1) return;
  const b = from(step, 1, u, 0.19), c = from(step, 1, u, 0.38), d = from(step, 1, u, 0.55, 0.08), e = from(step, 1, u, 0.82), q = [11.7, 5.75], g = 0.32, B = [q[0] - 20 * g, q[1]], D = [q[0] - 20 * g, q[1] - 8 * g];
  let r = `<rect x="16" y="50" width="532" height="286" rx="26" fill="#101826" stroke="${S1}" stroke-width="5"/><clipPath id="pane"><rect x="19" y="53" width="526" height="280" rx="23"/></clipPath><g clip-path="url(#pane)">`; for (let j = 0; j < 4; j++) { const x = wrap(11 + 14 * j - 20 * t, -20, 36); r += line(p, x, -0.6, x, 4.6, S0, 5, 'opacity="0.6"') + dot(p, x, 4.75, '#cfd6e8', 9, 'opacity="0.8"'); }
  r += rainIn(-20, 0.4) + '</g>' + tag(0, 'frame of the train', S1);
  r += fade(b, arrow(p, ...q, ...B, S1, 6) + mth(p.X(8.5), p.Y(q[1]) - 14, '−20 m/s', S1, 25)) + fade(c, arrow(p, ...B, ...D, '#ffffff', 6) + mth(p.X(B[0]) - 42, p.Y(4.4), '8 m/s', '#ffffff', 25));
  if (d > 0) { const z = add(q, scl(add(D, q, -1), d)); r += arrow(p, ...q, ...z, OBJ, 7) + fade(e, mth(p.X(8.9) + 6, p.Y(3.42) + 12, '21.5 m/s', OBJ, 26)); const arc = [], th = Math.atan(2.5); for (let j = 0; j <= 24; j++) { const s = -Math.PI / 2 - th * j / 24; arc.push([q[0] + 1.25 * Math.cos(s), q[1] + 1.25 * Math.sin(s)]); } r += fade(e, line(p, ...q, q[0], q[1] - 2.4, C.ink3, 2.5, DASH) + path(p, arc, C.ink, 3) + mth(p.X(q[0]) - 24, p.Y(3.55) + 6, '68°', C.ink, 25)); }
  put(root, '.f1', svg(W, H, r));
}

function drawSame(root, step, u) {
  // the fall from the mast again: velocity (orange) and acceleration (violet) at the same moments
  const run = step > 0 ? 0.62 : u < 0.59 ? seg(u, 0.03, 0.5) : 0.62 * seg(u, 0.64, 0.86), f = step > 0 ? 1 : 1 - during(u, 0.56, 0.62), t = clamp(run), a = step > 0 ? 1 : from(0, 0, u, 0.28);
  [0, 1].forEach(i => {
    const w = i ? 330 : 214, p = plane(w, 440, i ? [-0.75, 5.44] : [-2, 2.01], [-2.55, 5.7]), X = z => i ? 4 * z : 0, y = z => 4.9 * (1 - z * z), tr = []; for (let k = 0; k <= 40; k++) tr.push([X(k / 40), y(k / 40)]);
    let o = area(p, [[-3, -0.2], [6, -0.2], [6, -4], [-3, -4]], i ? '#1a2540' : '#1d3a37') + line(p, -3, -0.2, 6, -0.2, i ? S0 : S1, 2.5) + path(p, tr, OBJ, 2.5, 'opacity="0.5"'), e = ''; const x = X(t), z = y(t), k = 0.27;
    e += arrow(p, x, z, x + (i ? 4 * k : 0), z - G0 * t * k, OBJ, 5) + fade(a, arrow(p, x - 0.36, z, x - 0.36, z - 1.9, C.acc, 5) + mth(p.X(x - 0.36) - 18, p.Y(z - 1.2), '*g*', C.acc, 25)) + dot(p, x, z, OBJ, 10) + (t > 0.25 ? mth(p.X(x + (i ? 4 * k : 0)) + 20, p.Y(z - G0 * t * k) + 6, i ? '*u*' : '*u*^{′}', OBJ, 25) : '');
    put(root, '.f' + i, svg(w, 440, o + fade(f, e) + (i ? text(312, 32, 'shore', S0, 21, 'end', 'font-weight="600"') : tag(0, 'ship', S1))));
  });
}

function soundWave(i, t, plane2, a, seen = 1) {
  // t seconds after the clap: a circle of radius 340 t, whose centre moves with the air
  const p = plane(564, 344, [-222, 222], [-135.4, 135.4]), s = i ? -100 * t : 0; let o = '';
  for (let k = -4; k < 14; k++) for (let j = 0; j < 8; j++) { const x = wrap(k * 40 + (j % 2) * 20 + s, -240, 240 + 240), y = -126 + j * 36; o += dot(p, x, y, S0, 2.6, 'opacity="0.55"'); }
  o += fade(seen, `<circle cx="${n2(p.X(s))}" cy="${n2(p.Y(0))}" r="${n2(340 * t * 564 / 444)}" fill="${OBJ}" fill-opacity="0.07" stroke="${OBJ}" stroke-width="4"/>`) + star(p.X(s), p.Y(0), 9, OBJ);
  if (plane2) { const x = p.X(i ? 0 : 100 * t), y = p.Y(0); o += fade(a, `<g transform="translate(${n2(x)} ${n2(y)})"><path d="M-24 0 L-30 -9 L-24 -9 L-16 -3 L-4 -3 L-12 -17 L-5 -17 L8 -3 L18 -3 Q26 0 18 3 L8 3 L-5 17 L-12 17 L-4 3 L-16 3 L-24 9 L-30 9 Z" fill="${S1}" stroke="${C.bg}" stroke-width="2"/></g>`); }
  return [p, o];
}
function drawSound(root, step, u) {
  const [z, seen] = cycle(u, step < 1 ? [[0.16, 0.4], [0.44, 0.68], [0.72, 0.94]] : [[-1, -0.5], [0.05, 0.24], [0.28, 0.46]]), t = 0.32 * z;
  { const [p, o] = soundWave(0, t, step > 0, from(step, 1, u, 0.05), seen), a = from(step, 0, u, 0.74); let e = ''; if (t > 0.1) for (let k = 0; k < 8; k++) { const c = Math.cos(k * TAU / 8), s = Math.sin(k * TAU / 8), r = 340 * t; if (k % 4 !== 0 || step < 1) e += arrow(p, 16 * c, 16 * s, r * c, r * s, OBJ, 3, 0.75); }
    put(root, '.f0', svg(564, 344, o + fade(step > 0 ? 0 : a * seen, e) + tag(0, 'frame of the air', S0) + fade(step < 1 ? from(step, 0, u, 0.36) : 1, mth(546, 34, '340 m/s', OBJ, 24, 'end')))); }
  if (step < 1) return;
  const [p, o] = soundWave(1, t, true, 1, seen), a = from(step, 1, u, 0.47), b = from(step, 1, u, 0.66), w = from(step, 1, u, 0.24);
  put(root, '.f1', svg(564, 344, o + fade(w, arrow(p, 206, 94, 146, 94, S0, 5) + text(546, 32, 'the air: −100 m/s', S0, 20, 'end')) + fade(a, arrow(p, 24, 0, 240 * t, 0, '#ffffff', 5) + mth(p.X(240 * t) + 52, p.Y(0) + 8, '240', '#ffffff', 26)) + fade(b, arrow(p, -28, 0, -440 * t, 0, '#ffffff', 5) + mth(p.X(-440 * t) - 30, p.Y(0) + 8, '440', '#ffffff', 26)) + tag(0, 'frame of the plane', S1)));
}

function flash(i, t, seen) {
  // t in units in which light covers one length unit in one time unit; the Galilean picture with v = c/2
  const p = plane(564, 316, [-2.014, 2.014], [-1.129, 1.129]), s = i ? -0.5 * t : 0, r = t * 140, c = i ? S1 : S0; let o = line(p, -2, 0, 2, 0, '#4a5268', 1.6);
  o += fade(seen, `<circle cx="${n2(p.X(s))}" cy="${n2(p.Y(0))}" r="${n2(r)}" fill="${LIGHT}" fill-opacity="0.08" stroke="${LIGHT}" stroke-width="4"/>`);
  o += dot(p, i ? s : 0, 0, S0, 8) + dot(p, i ? 0 : 0.5 * t, 0, S1, 8) + (t > 0.12 ? mth(p.X(i ? s : 0) + (i ? 0 : -4), p.Y(0) + 34, '/O/', S0, 24) + mth(p.X(i ? 0 : 0.5 * t) + 2, p.Y(0) + 34, '/O/^{′}', S1, 24) : '');
  return [p, o + tag(0, i ? 'S′' : 'S', c) + (i ? text(546, 32, 'Galilean transformation', c, 20, 'end') : '')];
}
function drawLight(root, step, u) {
  if (step < 1) {   // an electromagnetic wave that runs to the right
    const p = plane(1168, 230, [0, 18], [-1.77, 1.77]), f = x => 1.35 * Math.sin((x - 7 * u) * TAU / 4.5); let o = line(p, 0.3, 0, 17.6, 0, '#4a5268', 2); for (let x = 0.4; x < 17.3; x += 0.32) o += arrow(p, x, 0, x, f(x), LIGHT, 2, 0.6);
    put(root, '.fw', svg(1168, 230, o + curve(p, f, 0.3, 17.4, LIGHT, 4, 200) + arrow(p, 15.2, 1.55, 17.4, 1.55, '#ffffff', 5) + mth(p.X(14.8), p.Y(1.45), '/c/', '#ffffff', 28))); return;
  }
  const [z, seen] = step > 1 ? [1, 1] : cycle(u, [[0.08, 0.34], [0.57, 0.735]]), t = 0.92 * z, a = from(step, 1, u, 0.24);
  const [p, o] = flash(0, t, seen), [q, e] = flash(1, t, seen), tip1 = d => arrow(p, 0, 0, t * Math.cos(d), t * Math.sin(d), '#ffffff', 3, 0.8); let m1 = ''; if (t > 0.2) { [40, 90, 140, 180, 220, 320].forEach(d => { m1 += tip1(d * RAD); }); m1 += mth(p.X(0) + 14, p.Y(0.6 * t) + 6, '/c/', '#ffffff', 26, 'start'); }
  put(root, '.f0', svg(564, 316, o + fade(a * seen, m1)));
  const b = from(step, 1, u, 0.76), c = from(step, 1, u, 0.9), d = from(step, 1, u, 0.37);
  put(root, '.f1', svg(564, 316, fade(d, e + fade(b, arrow(q, 0.05, 0, 0.5 * t, 0, '#ffffff', 5) + mth(q.X(0.5 * t) + 46, q.Y(0) - 14, '/c/ − /v/', '#ffffff', 25)) + fade(c, arrow(q, -0.05, 0, -1.5 * t, 0, '#ffffff', 5) + mth(q.X(-1.5 * t) + 50, q.Y(0) - 14, '/c/ + /v/', '#ffffff', 25)))));
}

function drawMichelson(root, step, u) {
  // seen in the frame of the instrument. Unit: the arm length L and the time L/c. With the wind /v/ = c/2 to the left, light on arm 1 needs
  // 1/(1 - v/c) out and 1/(1 + v/c) back, on arm 2 it needs 1/sqrt(1 - v^2/c^2) each way; then both go on to the detector, 0.76 L away
  const W = 620, H = 474, c0 = [310, 262], A = 188, be = 0.5, inst = from(step, 0, u, 0.53, 0.05), wind = step < 1 ? inst : step === 1 ? 1 : 1 - go(u, 0.02, 0.1), turn = step < 1 ? 0 : step === 1 ? go(u, 0.82, 0.93) : 1; let o = '';
  if (inst < 1) {   // the Earth on its orbit, in the frame of the Sun; the aether is at rest there
    let e = ''; for (let i = 0; i < 60; i++) e += dot(PX, (i * 97.3) % W, 14 + (i * 61.7) % (H - 20), S0, 2.6, 'opacity="0.5"');
    const a = (200 - 150 * u) * RAD, q = [310 + 235 * Math.cos(a), 250 - 128 * Math.sin(a)], d = unit([235 * Math.sin(a), 128 * Math.cos(a)]), z = go(u, 0.22, 0.28), m1 = add(q, d, 92);
    e += `<ellipse cx="310" cy="250" rx="235" ry="128" fill="none" stroke="#4a5268" stroke-width="2"/>` + dot(PX, 310, 250, C.y, 30, `stroke="#fff3c9" stroke-width="3"`) + text(310, 306, 'Sun', C.y, 20) + dot(PX, ...q, S1, 13) + fade(z, arrow(PX, ...add(q, d, 18), ...m1, '#ffffff', 5) + mth(m1[0] + 14, m1[1] - 16, '30 km/s', '#ffffff', 23, 'start')) + text(18, 32, 'aether', S0, 21, 'start', 'font-weight="600"');
    o += fade(1 - inst, e);
  }
  const drift = step < 1 ? 350 * u : step === 1 ? 350 + 450 * u : 800; for (let i = 0; i < 60; i++) { const x = wrap(i * 97.3 - drift, -30, W + 30), y = 86 + (i * 61.7) % (H - 100); o += `<line x1="${n2(x)}" y1="${n2(y)}" x2="${n2(x + 20)}" y2="${n2(y)}" stroke="${S0}" stroke-width="2.4" stroke-linecap="round" ${op(0.42 * wind)}/>`; }
  const mirror = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-5" y="-34" width="10" height="68" rx="3" fill="#cfd6e8"/></g>`;
  const beam = step > 0 ? 1 : seg(u, 0.8, 0.97), b1 = clamp(beam * 3), b2 = clamp((beam * 3 - 1) / 2), ln = (x0, y0, x1, y1, f = 1) => f <= 0 ? '' : `<line x1="${x0}" y1="${y0}" x2="${n2(lerp(x0, x1, f))}" y2="${n2(lerp(y0, y1, f))}" stroke="${LIGHT}" stroke-width="4" stroke-linecap="round" opacity="${n2(step < 1 ? 0.95 : step === 1 ? lerp(0.95, 0.3, go(u, 0, 0.1)) : 0.3)}"/>`;
  let g = ln(-A * 0.86, 0, 0, 0, b1) + ln(0, 0, A, 0, b2) + ln(0, 0, 0, -A, b2) + (step > 0 ? ln(0, 0, 0, A * 0.76, step === 1 ? go(u, 0, 0.1) : 1) : '');
  g += mirror(A + 6, 0, 0) + mirror(0, -A - 6, 90) + `<g transform="rotate(45)"><rect x="-3" y="-30" width="6" height="60" rx="2" fill="#9db4d8" opacity="0.9"/></g><rect x="${-A * 0.86 - 44}" y="-17" width="46" height="34" rx="7" fill="#3b3420" stroke="${LIGHT}" stroke-width="2.5"/><rect x="-24" y="${A * 0.76}" width="48" height="30" rx="7" fill="#1b2131" stroke="${C.ink2}" stroke-width="2.5"/>`;
  // the two halves of the light: out, back, and on to the detector
  const w1 = step === 1, T = w1 ? 3.62 * seg(u, 0.2, 0.68) : step > 1 ? 2.8 * seg(u, 0.12, 0.62) : -1, out1 = w1 ? 1 / (1 - be) : 1, back1 = w1 ? 1 / (1 + be) : 1, side = w1 ? 1 / Math.sqrt(1 - be * be) : 1, vis = w1 ? 1 - go(u, 0.72, 0.78) : 1;
  const run = (a, b) => T < a ? [T / a, 0] : T < a + b ? [1 - (T - a) / b, 0] : [0, Math.min(1, (T - a - b) / (0.76 * side))], [r1, d1] = run(out1, back1), [r2, d2] = run(side, side), dt = 0.68 * A;
  if (T > 0) g += fade(vis, `<circle cx="${n2(A * r1 - 11 * clamp(d1 * 8))}" cy="${n2(dt * d1)}" r="10" fill="${OBJ}" stroke="#ffffff" stroke-width="2.5"/><circle cx="${n2(11 * clamp(d2 * 8))}" cy="${n2(-A * r2 + dt * d2)}" r="10" fill="${C.acc}" stroke="#ffffff" stroke-width="2.5"/>`);
  o += fade(inst, `<g transform="translate(${c0[0]} ${c0[1]}) rotate(${n2(-90 * turn)})">${g}</g>`);
  const lab = (x, y, s, c) => { const q = mul(rot(-90 * turn * RAD), [x, y]); return mth(c0[0] + q[0], c0[1] + q[1] + 8, s, c, 23); }; if (step > 0) o += lab(112, 42, 'arm 1', OBJ) + lab(40, -112, 'arm 2', C.acc);
  o += fade(wind, arrow(PX, 596, 30, 516, 30, S0, 5) + text(504, 37, 'wind of aether', S0, 21, 'end') + (step > 0 ? mth(556, 70, '/v/ = ½ /c/', S0, 23) : ''));
  put(root, '.f0', svg(W, H, o));
  if (step < 1) return;
  // the times there and back as bars, in units of 2L/c
  const X = x => 74 + x * 300, f1 = 1 / (1 - be * be), f2 = 1 / Math.sqrt(1 - be * be), full = [lerp(f1, f2, turn), lerp(f2, f1, turn)]; let e = '';
  [0, 1].forEach(i => { const old = 1 - go(u, 0.02, 0.1), v = w1 ? Math.min(T / 2, full[i]) : u < 0.1 ? full[i] * old : Math.min(T / 2, 1), y = 46 + i * 60, c = i ? C.acc : OBJ, done = w1 ? T / 2 >= full[i] : u < 0.1 || T >= 2; e += mth(8, y + 25, `arm ${i + 1}`, c, 22, 'start') + (v > 0.01 ? `<rect x="${X(0)}" y="${y}" width="${n2(300 * v)}" height="36" rx="6" fill="${c}" fill-opacity="0.35" stroke="${c}" stroke-width="2"/>` + (done && v > 0.4 ? text(X(0) + 16, y + 26, fx(v), '#ffffff', 22, 'start', 'font-weight="600"') : '') : ''); });
  put(root, '.f1', svg(508, 178, line(PX, X(1), 34, X(1), 156, C.ink2, 2, DASH) + text(X(1), 24, 'without wind', C.ink2, 18) + e + text(X(0), 172, 'time there and back, in units of 2L/c', C.ink3, 18, 'start')));
}

function drawRoads(root, step, u) {
  if (step < 1) {   // light in the aether; an arm that shrinks along the wind by sqrt(1 - v^2/c^2) with v = c/2; a grid in which both families of lines lean
    const W = 372, H = 230, a = go(u, 0.13, 0.18), b = go(u, 0.46, 0.51), c = go(u, 0.69, 0.74), t = seg(u, 0.14, 0.44); let o = '', e = '', g = '';
    for (let k = 0; k < 9; k++) for (let j = 0; j < 6; j++) o += dot(PX, 14 + k * 43 + (j % 2) * 21, 20 + j * 38, S0, 2.6, 'opacity="0.55"');
    o += star(186, 115, 9, LIGHT) + `<circle cx="186" cy="115" r="${n2(100 * t)}" fill="${LIGHT}" fill-opacity="0.07" stroke="${LIGHT}" stroke-width="4"/>`;
    const L = 250 * lerp(1, Math.sqrt(0.75), go(u, 0.52, 0.6)); for (let i = 0; i < 26; i++) { const x = wrap(i * 97.3 - 700 * u, -30, W + 20), y = 16 + (i * 61.7) % (H - 30); e += line(PX, x, y, x + 20, y, S0, 2.4, 'opacity="0.42"'); }
    e += `<rect x="61" y="66" width="250" height="26" rx="6" fill="none" stroke="${C.ink3}" stroke-width="2" ${DASH}/><rect x="${n2(186 - L / 2)}" y="104" width="${n2(L)}" height="34" rx="7" fill="#3a2a20" stroke="${OBJ}" stroke-width="3"/>`;
    const p = plane(W, H, [-1.6, 4.4], [-0.5, 3.21]), s = 0.35 * go(u, 0.72, 0.84), k0 = 1 / Math.sqrt(1 - s * s), q = (x, y) => [k0 * (x + s * y), k0 * (y + s * x)]; for (let k = -9; k <= 9; k++) g += line(p, ...q(k * 0.75, -9), ...q(k * 0.75, 9), S1, k ? 1.6 : 4, k ? 'stroke-opacity="0.55"' : '') + line(p, ...q(-9, k * 0.75), ...q(9, k * 0.75), S1, k ? 1.6 : 4, k ? 'stroke-opacity="0.55"' : '');
    [[a, o], [b, e], [c, g]].forEach(([f, z], i) => put(root, '.r' + i, `<div style="opacity:${n2(f)}">${svg(W, H, z)}</div>`)); return;
  }
  const p = plane(540, 440, [-0.1, 0.98], [-0.13, 1.35]), g = x => x + 0.3, e = x => (x + 0.3) / (1 + 0.3 * x), a = go(u, 0.36, 0.5), b = go(u, 0.55, 0.7), c = go(u, 0.16, 0.22); let o = '';
  for (let k = 0; k <= 8; k += 2) o += line(p, k / 10, 0, k / 10, 1.35, C.grid, 1) + text(p.X(k / 10), p.Y(0) + 24, k / 10, C.ink3, 17); for (let k = 0; k <= 12; k += 2) o += line(p, 0, k / 10, 0.98, k / 10, C.grid, 1) + (k ? text(p.X(0) - 9, p.Y(k / 10) + 6, (k / 10).toFixed(1), C.ink3, 17, 'end') : '');
  o += line(p, 0, 0, 0.98, 0, '#4a5268', 2) + line(p, 0, 0, 0, 1.35, '#4a5268', 2) + line(p, 0, 1, 0.98, 1, LIGHT, 2.5, DASH) + mth(p.X(0) + 10, p.Y(1) - 10, 'speed of light', LIGHT, 20, 'start');
  o += fade(c, line(p, 0.2, 0, 0.2, 0.5, C.ink2, 2, DASH));
  o += (a > 0 ? curve(p, g, 0, lerp(0.02, 0.95, a), C.r, 4) : '') + (b > 0 ? curve(p, e, 0, lerp(0.02, 0.95, b), C.acc, 4) : '') + fade(from(1, 1, u, 0.44), dot(p, 0.2, 0.5, C.r, 8)) + fade(from(1, 1, u, 0.68), dot(p, 0.2, 0.5 / 1.06, C.acc, 8)) + fade(go(u, 0.48, 0.53), mth(p.X(0.76), p.Y(1.2), 'Galilean', C.r, 23, 'end')) + fade(go(u, 0.68, 0.73), mth(p.X(0.96), p.Y(0.82), 'correct', C.acc, 23, 'end'));
  put(root, '.fp', svg(540, 440, o));
}

function drawQuestion(root, step, u) {
  // four seconds in the frame of the dock: the ship 8 m/s, the walker 6.5 m/s
  const p = plane(1168, 210, [-16, 57], [-3.6, 9.52]), t = step < 1 ? 0 : 4 * seg(u, 0.17, 0.62), s = 8 * t, x = 6.5 * t, e = from(step, 1, u, 0.62); let o = '';
  for (let k = -10; k <= 50; k += 10) o += line(p, k, -0.9, k, 1.6, S0, 5, 'opacity="0.7"') + text(p.X(k), p.Y(2.1), minus(k), S0, 17); o += line(p, -16, 0.2, 57, 0.2, S0, 6, 'opacity="0.55"');
  o += area(p, [[s - 13, 3], [s + 14, 3], [s + 11, -2], [s - 11, -2]], '#1d3a37', `stroke="${S1}" stroke-width="2.5"`) + person(p, x, 3, 2.6, OBJ, null) + arrow(p, s + 0.5, 0.75, s + 7, 0.75, S1, 5) + bare(mth(p.X(s - 0.3), p.Y(0.75) + 7, '8 m/s', S1, 23, 'end')) + speed(p, x - 0.9, 5.2, x - 5, 5.2, OBJ, '1.5 m/s', -4, -12, step < 1 ? from(0, 0, u, 0.4) : 1, 22);
  o += water(p, 0, -1.2) + fade(e, line(p, 0, 7.9, 26, 7.9, '#ffffff', 2.5) + line(p, 0, 7.4, 0, 8.4, '#ffffff', 2.5) + line(p, 26, 7.4, 26, 8.4, '#ffffff', 2.5) + mth(p.X(13), p.Y(7.9) - 8, '26 m in 4 s', '#ffffff', 21));
  put(root, '.fig', svg(1168, 210, o + text(1150, 32, 'frame of the dock', S0, 21, 'end', 'font-weight="600"')));
}

const cap = (s, at = '') => `<p class="center soft small" style="margin-top:8px" ${at}>${s}</p>`;
const pair = (l, r, more = '') => `<div style="display:flex;gap:40px;${more}">${l}${r}</div>`;
const fell = i => `<div class="readout" style="margin-top:12px"><div><span>down</span><b class="d${i}"></b></div><div><span>forwards, in this frame</span><b class="h${i}" style="color:${[C.g, C.b][i]}"></b></div></div>`;
const B = (c, s) => `<b style="color:${c}">${s}</b>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(1, 'Inertial frames', 'What depends on the frame, and what does not', 'Special Relativity', 'Physics Atlas'),
    steps: [{ anim: true, say: 'Welcome to this class on inertial frames. The sea is calm, your ship sails steadily, and your cabin has no windows. Can any experiment tell you that the ship is moving? Galileo said no. But light seemed to say yes.' }],
  },
  {
    id: 'cabin', chapter: 'A cabin without windows', draw: drawCabin,
    html: head(1, 'A cabin without windows') + `<div class="stack tight" style="gap:18px"><div class="fig"></div>
        <div data-u="1" data-gone data-at="0:0.02">${card('', '<p class="center soft">Galileo Galilei, <i>Dialogue Concerning the Two Chief World Systems</i>, 1632</p>')}</div>
        <div data-s="1" data-gone><div data-at="1:0.76">${card('', '<p class="center">No mechanical experiment inside the closed cabin shows that the ship is moving.</p>', 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'In sixteen thirty-two, Galileo described such a cabin. Water drips from a bottle into a vessel below it. A fish swims in a bowl. Two friends throw a ball. The ship is at rest.' },
      { anim: true, say: 'Now the ship sails at constant velocity, without rocking. Inside, nothing changes. The drops still fall into the vessel, and the ball needs the same throw in both directions. No mechanical experiment in the closed cabin shows the motion.' },
    ],
  },
  {
    id: 'mast', chapter: 'Seen from ship and shore', draw: drawMast,
    html: head(1, 'Seen from ship and shore') + `<div class="stack tight" style="gap:16px">${pair(`<div style="width:564px"><div class="fig f0"></div>${fell(0)}</div>`, `<div style="width:564px"><div data-u="1" data-gone style="padding-top:60px">${card('One second of free fall', M(R`h = \tfrac12\,g\,t^2 = \tfrac12\,(9.80)(1.00)^2 = 4.90\ \mathrm{m}`, 25) + '<p class="center soft small">without air resistance</p>', '', 'data-at="0:0.32"')}</div><div data-s="1" data-gone><div class="fig f1"></div>${fell(1)}</div></div>`)}
        <div data-s="2" class="two"><div>${card('The frames disagree', '<p class="center">line or parabola; the velocity of the ball</p>', 'warn')}</div><div data-at="2:0.55">${card('The frames agree', '<p class="center">what happens, where on the ship, and when</p>', 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now go up on deck. A ball falls from the mast, from a height of four point nine metres. Neglect the air. For the sailor, it falls straight down, and one second later it lands at the foot of the mast.' },
      { anim: true, say: 'And from the shore? There, the ship moves at four metres per second, and so does the ball before it falls. It keeps this horizontal velocity. So its path is a curve, and it also lands at the foot of the mast, four metres further on.' },
      { anim: true, say: 'Two different paths, and both are correct. Each one belongs to a frame. But both frames agree that the ball hit the foot of the mast, after one second.' },
    ],
  },
  {
    id: 'inertial', chapter: 'What is an inertial frame?', draw: drawInertial,
    html: head(1, 'What is an inertial frame?') + `<div class="stack tight" style="gap:22px">
        <div data-at="0:0.6">${card('Definition · inertial frame', '<p class="center">Every free particle (no net force) moves in a straight line at constant speed, or stays at rest.</p>', 'thm')}</div>
        <div data-u="1" data-gone class="fig fw"></div><p data-u="1" data-gone class="center soft">the orange dots: equal distances in equal times</p>
        <div data-s="1" data-gone><div style="display:flex;gap:41px"><div style="width:362px"><div class="fig f0"></div><p class="center" style="margin-top:8px">${B(C.g, 'inertial')}</p></div><div style="width:362px"><div class="fig f1"></div><p class="center" style="margin-top:8px" data-at="1:0.81">${B(C.r, 'not inertial')}</p></div><div style="width:362px"><div data-at="1:0.48"><div class="fig f2"></div><p class="center" style="margin-top:8px" data-at="1:0.81">${B(C.r, 'not inertial')}</p></div></div></div></div>
        <div data-s="2">${card('', `<p class="center">Constant velocity relative to an inertial frame, no turning: ${B(C.g, 'inertial too')}. None is “really at rest”.</p>`, 'ok')}</div></div>`,
    steps: [
      { anim: true, say: 'Which frames can we use? Watch a free particle, with no net force on it. Here it is a puck on a floor without friction. If every free particle moves in a straight line at constant speed, or stays at rest, the frame is inertial.' },
      { anim: true, say: 'In a train that brakes, a puck at rest starts to slide forwards, although nothing pushes it. On a turntable, a free puck moves on a curve. These two frames are not inertial.' },
      { say: 'But every frame that moves at constant velocity relative to an inertial frame, without turning, is inertial too. And nothing tells us which of them is really at rest.' },
    ],
  },
  {
    id: 'axes', chapter: 'Two frames, one event', draw: drawAxes,
    html: head(2, 'Two frames, one event') + `<div class="stack tight" style="gap:16px"><div class="fig"></div>
        <div style="height:150px;display:flex;flex-direction:column;justify-content:center"><div data-u="1" data-gone class="steps3">${[['0.40', 'The axes are parallel.'], ['0.52', `The origin of ${m("S'")} moves along the ${m('x')} axis at constant ${m('v')}.`], ['0.81', `The origins meet<br>at ${m("t = t' = 0")}.`]].map(([a, t]) => `<div data-at="0:${a}">${card('', `<p class="center">${t}</p>`, '', 'style="height:100%"')}</div>`).join('')}</div>
        <div data-s="1" data-u="2" data-gone><div class="two"><div data-at="1:0.26">${card('The flash in S', M(R`x = 30\ \mathrm{m}, \qquad t = 2\ \mathrm{s}`, 24))}</div><div data-at="1:0.84">${card('The flash in S′', M(R`x' = 30 - 10\times2 = \textcolor{${C.g}}{10\ \mathrm{m}}, \qquad t' = 2\ \mathrm{s}`, 24))}</div></div></div>
        <div data-s="2" data-gone>${card('Galilean transformation', M(R`x' = x - vt, \qquad y' = y, \qquad z' = z, \qquad \textcolor{${C.y}}{t' = t}`, 29), 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Let us use coordinates. The platform is the frame S, and the train is the frame S prime. Their axes are parallel. The origin of S prime moves along the x axis of S, at constant speed v. When the two origins meet, both clocks show zero.' },
      { anim: true, say: 'An event has a place and a time: here, a flash. In S, it happens at x equals thirty metres, after two seconds. The train moves at ten metres per second, so its origin is now at twenty metres. In S prime, the flash is at ten metres.' },
      { say: 'In general, x prime equals x minus v t. And t prime equals t: one time for all frames. This is the Galilean transformation. Remember the last equation: the next chapter will replace it.' },
    ],
  },
  {
    id: 'map', chapter: 'A map of space and time', draw: drawMap,
    html: head(2, 'A map of space and time') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone class="facts"><div data-at="0:0.02">to the right: position ${m('x')} in metres<br>upwards: time ${m('t')} in seconds</div><div data-at="0:0.27">${B(C.y, 'an event')} is a point ${m('(x, t)')}</div><div data-at="0:0.42">${B(C.o, 'a particle')} is a line</div><div data-at="0:0.6">${B(C.g, 'the origin of S′')} is the line ${m('x = vt')}, here with ${m(R`v = 10\ \mathrm{m/s}`)}</div></div>
        <div data-s="1" data-gone>${card('In both frames', M("t' = t"), 'thm')}</div>
        <div data-s="1" data-gone class="readout"><div data-at="1:0.36"><span style="color:${C.b}">positions in S</span><b>30 and 34</b></div><div data-at="1:0.56"><span style="color:${C.g}">positions in S′</span><b>10 and 14</b></div></div>
        <div data-s="1" data-gone><div data-at="1:0.78">${card('Distance at one time', M(R`(x_2 - vt) - (x_1 - vt) = x_2 - x_1`, 24) + '<p class="center">the same in both frames</p>', 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Draw position to the right, and time upwards. A point on this map is an event, and a moving particle draws a line. The origin of S prime moves, so its line leans over, and the whole grid of S prime leans with it.' },
      { anim: true, say: 'But the lines of equal time stay horizontal. Take two events at the same time, at thirty and at thirty-four metres. In S prime, they are at ten and at fourteen. The distance between them is four metres in both frames.' },
    ],
  },
  {
    id: 'velocity', chapter: 'Velocities subtract', draw: drawVelocity,
    html: head(3, 'Velocities subtract') + `<div class="stack tight" style="gap:14px"><div class="fig f0"></div><div class="fig f1"></div>
        <div style="height:142px;display:flex;flex-direction:column;justify-content:center"><div data-u="1" data-gone><div class="two"><div data-at="0:0.52">${M(R`u' = \frac{\mathrm{d}}{\mathrm{d}t}(x - vt) = u - v`, 28)}<p class="center soft small" style="margin-top:6px">${m("t' = t")}, and ${m('v')} is constant</p></div><div data-at="0:0.77" style="align-self:center">${M(R`u = u' + v`, 28)}</div></div></div>
          <div data-s="1" data-u="2" data-gone><div data-at="1:0.64">${M(R`u = u' + v = 15 + 20 = \textcolor{${C.o}}{35\ \mathrm{m/s}} \quad\text{relative to the platform}`, 28)}</div></div>
          <div data-s="2" data-u="3" data-gone><div data-at="2:0.46">${M(R`u = u' + v = -15 + 20 = \textcolor{${C.o}}{+5\ \mathrm{m/s}} \quad\text{relative to the platform}`, 28)}</div></div>
          <div data-s="3" data-gone><div data-at="3:0.24">${card('A common mistake', '<p class="center">“The speed of the ball” means nothing until you name the frame.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now let a ball move along x with velocity u in S. Differentiate x minus v t, and you have its velocity in S prime: u prime equals u minus v. The other way round, u equals u prime plus v.' },
      { anim: true, say: 'An example. A carriage passes a platform at twenty metres per second. A passenger throws a ball forwards, at fifteen metres per second relative to the carriage. Relative to the platform, its horizontal velocity is fifteen plus twenty: thirty-five metres per second.' },
      { anim: true, say: 'Now a throw backwards, again at fifteen. In the carriage, the velocity is minus fifteen. On the platform, it is minus fifteen plus twenty: plus five. Relative to the platform, the ball moves forwards.' },
      { anim: true, say: 'So how fast is the ball really? This question has no answer. Thirty-five belongs to the platform, and fifteen to the carriage. Do not give a speed without its frame.' },
    ],
  },
  {
    id: 'rain', chapter: 'Rain on the window', draw: drawRain,
    html: head(3, 'Rain on the window') + `<div class="stack tight" style="gap:22px">${pair('<div class="fig f0" style="width:564px"></div>', `<div style="width:564px"><div data-u="1" data-gone style="padding-top:90px">${card('The rule for vectors', M(R`${bf('u')}' = ${bf('u')} - ${bf('v')}_{\text{frame}}`, 32), 'thm')}</div><div data-s="1" data-gone class="fig f1"></div></div>`)}
        <div data-s="1" class="two" style="align-items:center"><div data-at="1:0.19">${M(R`${bf('u')}' = (0,\,-8) - (20,\,0) = (-20,\,-8)\ \mathrm{m/s}`, 25)}</div><div data-at="1:0.6">${M(R`|${bf('u')}'| = \sqrt{20^2 + 8^2} = 21.5\ \mathrm{m/s}`, 25)}<div data-at="1:0.82">${M(R`\tan\theta = \tfrac{20}{8}, \quad \theta = 68^\circ`, 25)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'The rule works for vectors too. On the platform, rain falls straight down, at eight metres per second. How does it move relative to a train, at twenty metres per second?' },
      { anim: true, say: 'Subtract the velocity of the train. The horizontal part becomes minus twenty, and the vertical part is still eight, downwards. So relative to the train, the rain moves at twenty-one point five metres per second, sixty-eight degrees from the vertical.' },
    ],
  },
  {
    id: 'same', chapter: 'What does not change', draw: drawSame,
    html: head(3, 'What does not change') + `<div class="cols"><div class="col" style="width:568px"><div style="display:flex;gap:24px"><div class="fig f0"></div><div class="fig f1"></div></div>${cap(`the falling ball: velocity ${B(C.o, 'orange')}, acceleration ${B(C.acc, 'violet')}`)}</div><div class="col grow" style="gap:20px">
        <div data-u="1" data-gone><div data-at="0:0.14">${M(R`\frac{\mathrm{d}u'}{\mathrm{d}t} = \frac{\mathrm{d}}{\mathrm{d}t}(u - v) = \frac{\mathrm{d}u}{\mathrm{d}t}`, 28)}</div><div data-at="0:0.45" style="margin-top:22px">${card('The same acceleration', M(R`${bf('a')}' = ${bf('a')}`, 36), 'thm')}</div></div>
        <div data-s="1" data-gone class="stack" style="gap:16px">${card('Depends on the frame', '<p>position, path, velocity</p>', 'warn')}${card('The same in both frames', '<p>time, distance at one time, relative velocity, acceleration, mass</p>', 'ok')}
          <div data-at="1:0.34">${card('If all forces depend only on these', M(R`${bf('F')} = m${bf('a')} \;\text{ in } S \quad\iff\quad ${bf('F')} = m${bf('a')}' \;\text{ in } S'`, 24), 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What about acceleration? Differentiate once more. The frame velocity v is constant, so it drops out, and ay prime equals ay. For our falling ball, the velocities are different, but in both frames the acceleration is g, straight down.' },
      { anim: true, say: 'Distances at one time agree too, and so do relative velocities. If a force depends only on these, like gravity or a spring, it is the same in both frames. So F equals m a holds in all inertial frames, or in none. That is why the cabin tells you nothing.' },
    ],
  },
  {
    id: 'sound', chapter: 'Sound has a rest frame', draw: drawSound,
    html: head(4, 'Sound has a rest frame') + `<div class="stack tight" style="gap:22px">${pair('<div class="fig f0" style="width:564px"></div>', `<div style="width:564px"><div data-u="1" data-gone style="padding-top:80px"><div data-at="0:0.36">${card('Sound', `<p class="center">${m(R`c_{\mathrm s} = 340\ \mathrm{m/s}`)}, relative to the air</p><p class="center soft small" data-at="0:0.68" style="margin-top:8px">The blue dots are the air. Here it is at rest.</p>`, 'thm')}</div></div><div data-s="1" data-gone class="fig f1"></div></div>`)}
        <div data-s="1" class="two"><div data-at="1:0.44">${card('', M(R`\text{ahead: } c_{\mathrm s} - v = 240, \qquad \text{behind: } c_{\mathrm s} + v = 440`, 22))}</div><div data-at="1:0.79">${card('', '<p class="center">Only in the rest frame of the air are all the speeds equal.</p>', 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now a wave. A clap sends out a circle of sound. It spreads at three hundred and forty metres per second relative to the air. So in the frame where the air is at rest, its speed is the same in all directions.' },
      { anim: true, say: 'Now move with a plane, at one hundred metres per second. In this frame, the air carries the sound backwards. Ahead, the sound moves at two hundred and forty. Behind, at four hundred and forty. So sound has a special frame: the rest frame of the air.' },
    ],
  },
  {
    id: 'light', chapter: 'What about light?', draw: drawLight,
    html: head(4, 'What about light?') + `<div class="stack tight" style="gap:20px"><div data-u="1" data-gone class="stack" style="gap:26px"><div class="fig fw"></div><div data-at="0:0.28">${M(R`c = \frac{1}{\sqrt{\mu_0\,\varepsilon_0}} = 2.998\times10^8\ \mathrm{m/s}`, 32)}</div><div data-at="0:0.73">${card('', '<p class="center">Relative to what? The equations name no medium.</p>', 'warn')}</div></div>
        <div data-s="1" data-gone>${pair('<div class="fig f0" style="width:564px"></div>', '<div class="fig f1" style="width:564px"></div>')}</div>
        <div data-s="1" data-gone class="two" style="align-items:center"><div>${M(R`x^2 + y^2 + z^2 = c^2t^2`, 25)}</div><div data-at="1:0.5">${M(R`(x' + vt')^2 + y'^2 + z'^2 = c^2t'^2`, 25)}</div></div>
        <div data-s="1" data-gone><div data-s="2" class="two">${card('Either', '<p>the Galilean transformation is wrong,</p>', 'warn')}${card('or', `<p>light has the same speed ${m('c')} in all directions in one special frame only.</p>`, 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Light is a wave too. In a vacuum, the equations of Maxwell give its speed, from two constants of electricity and magnetism: about three hundred thousand kilometres per second. But relative to what? The equations name no medium.' },
      { anim: true, say: 'Send out a flash when the two origins meet. In S, it spreads at speed c in all directions. Now use the Galilean transformation, with v equal to half of c. In S prime, the whole sphere drifts backwards. Ahead, light moves at c minus v. Behind, at c plus v.' },
      { say: 'So one of two ideas has to go. Either the Galilean transformation is wrong, or the equations of Maxwell, with this one speed c, hold only in one special frame.' },
    ],
  },
  {
    id: 'michelson', chapter: 'Looking for the wind', draw: drawMichelson,
    html: head(4, 'Looking for the wind') + `<div class="cols"><div class="col" style="width:620px"><div class="fig f0"></div></div><div class="col grow" style="gap:18px">
        <div data-u="1" data-gone class="stack" style="gap:18px"><div data-at="0:0.21">${card('The Earth on its way round the Sun', M(R`v \approx 30\ \mathrm{km/s}, \qquad \frac{v}{c} \approx 10^{-4}`, 25), '')}</div><div data-at="0:0.55">${card('Michelson and Morley, 1887', '<p>One beam is split. The halves run along two arms and meet again.</p>', 'thm')}</div></div>
        <div data-s="1" data-gone class="fig f1"></div>
        <div data-s="1" data-gone><div data-at="1:0.3">${M(R`\text{along: } \frac{L}{c - v} + \frac{L}{c + v} = \frac{2L}{c}\cdot\frac{1}{1 - v^2/c^2}`, 21)}</div><div data-at="1:0.54">${M(R`\text{across: } \frac{2L}{\sqrt{c^2 - v^2}} = \frac{2L}{c}\cdot\frac{1}{\sqrt{1 - v^2/c^2}}`, 21)}</div></div>
        <div data-s="2"><div data-at="2:0.4">${card('Result', '<p>The expected change did not appear.</p>', 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Physicists called the medium of light the aether. The Earth moves round the Sun at thirty kilometres per second. If it moves through the aether, there should be a wind. In eighteen eighty-seven, Michelson and Morley looked for it. They split a beam of light, and sent it along two arms.' },
      { anim: true, say: 'Suppose there is a wind, here at half of c. Along the wind, light is slow on the way out, and fast on the way back. Across the wind, it loses less time, and comes back first. Turn the instrument, and the two arms change places.' },
      { anim: true, say: 'Michelson and Morley turned it, but the change that they expected did not appear. As far as they could measure, there was no wind.' },
    ],
  },
  {
    id: 'roads', chapter: 'Three ways out', draw: drawRoads,
    html: head(4, 'Three ways out') + `<div class="stack tight" data-u="1" data-gone style="gap:24px"><div class="steps3"><div class="fig r0"></div><div class="fig r1"></div><div class="fig r2"></div></div><div class="steps3"><div data-at="0:0.13">${card('One', '<p>Light has a special frame, the rest frame of the aether.</p><p class="soft small" data-at="0:0.34" style="margin-top:12px">But the wind was not found.</p>', 'warn', 'style="height:100%"')}</div><div data-at="0:0.46">${card('Two', '<p>Moving bodies shrink, by just enough to hide the wind.</p><p class="soft small" style="margin-top:12px">FitzGerald, Lorentz</p>', 'warn', 'style="height:100%"')}</div><div data-at="0:0.69">${card('Three', '<p>The Galilean transformation is wrong.</p><p class="soft small" data-at="0:0.89" style="margin-top:12px">Einstein, 1905</p>', 'ok', 'style="height:100%"')}</div></div></div>
        <div class="cols" data-s="1" data-gone><div class="col" style="width:540px"><div class="fig fp"></div>${cap(`the sum of ${m('0.3c')} and a velocity from ${m('0')} to ${m('0.95c')}`)}</div><div class="col grow" style="gap:20px">
        <div data-at="1:0.36">${card('Galilean', M(`0.2c + 0.3c = \\textcolor{${C.r}}{0.500c}`, 25), 'bad')}</div>
        <div data-at="1:0.53">${card('Relativistic', M(R`\frac{0.2c + 0.3c}{1 + 0.2\times0.3} = \textcolor{${C.acc}}{0.472c}`, 25), 'thm')}</div>
        <div data-at="1:0.78">${card('The ball in the carriage', M(R`\frac{u'v}{c^2} = \frac{15\times20}{c^2} \approx 3\times10^{-15}`, 25), 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'There were three ways out. One: light has a special frame, the frame of the aether. But the wind was not found. Two: moving bodies shrink, by just enough to hide the wind. Three: the Galilean transformation itself is wrong. Einstein took the third way.' },
      { anim: true, say: 'Then why did nobody notice? Take velocities of zero point two and zero point three c. The Galilean sum is zero point five. The correct sum, which we prove later, is zero point four seven two. But for a ball in a train, the difference is far too small to measure.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(5, 'Try one yourself') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        ${card('Question', `<p>The ship moves at a steady 8 m/s relative to the dock. You walk towards the back at a steady 1.5 m/s relative to the ship. What is your velocity relative to the dock? What is your acceleration in each frame?</p>`)}
        <div data-s="1" class="two"><div data-at="1:0.17">${card('Velocity relative to the dock', M(R`u = u' + v = -1.5 + 8 = \textcolor{${C.o}}{6.5\ \mathrm{m/s}}`, 25), 'ok')}</div><div data-at="1:0.66">${card('Acceleration', M(R`a = a' = 0`, 25), 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. A ship moves at a steady eight metres per second relative to the dock. You walk towards the back, at a steady one point five metres per second relative to the ship. Find your velocity relative to the dock, and your acceleration in each frame. Pause the video to try it.' },
      { anim: true, say: 'Towards the back is negative. So your velocity relative to the dock is minus one point five plus eight: six point five metres per second, forwards. Your velocity is constant, so your acceleration is zero, in both frames.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`\text{inertial frame:}\quad {\textstyle\sum}\,${bf('F')} = ${bf('0')} \;\Longrightarrow\; ${bf('u')} = \text{constant}`)}<p>No mechanical experiment tells you which inertial frame is at rest.</p></div>
        <div data-s="1" class="card">${M(R`x' = x - vt, \quad t' = t \qquad\Longrightarrow\qquad u' = u - v, \quad ${bf('a')}' = ${bf('a')}`)}<p>Velocities depend on the frame. Accelerations stay the same, and Newton’s laws keep their form.</p></div>
        <div data-s="2" class="card">${M(R`\text{light:}\quad c \pm v \;\text{ was expected, but not found}`)}<p>Next: Einstein’s two postulates, and a transformation with ${m(R`t' \neq t`)}.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. In an inertial frame, every free particle has constant velocity. And no mechanical experiment tells you which inertial frame is at rest.' },
      { say: 'In the Galilean transformation, x prime equals x minus v t, and t prime equals t. Velocities subtract. Accelerations stay the same, and so do the laws of Newton.' },
      { say: 'But light does not fit. In the next class, we start from two sentences of Einstein. They lead to a new transformation, where t prime is no longer t. Thank you for watching.' },
    ],
  },
];
SCENES.spelt = { 'S prime': 'S′', 'x prime': 'x′', 't prime': 't′', 'u prime': 'u′', 'a prime': 'a′', 'x minus v t': 'x − vt', 'F equals m a': 'F = ma' };
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;

(window.MA_CLASS = window.MA_CLASS || {})['en/relativity/galilean'] = { scenes: SCENES, ...{"duration":523.433,"steps":[{"scene":0,"step":0,"start":0.0,"end":15.1},{"scene":1,"step":0,"start":15.1,"end":28.0667},{"scene":1,"step":1,"start":28.0667,"end":43.3},{"scene":2,"step":0,"start":43.3,"end":56.3},{"scene":2,"step":1,"start":56.3,"end":70.8333},{"scene":2,"step":2,"start":70.8333,"end":81.0},{"scene":3,"step":0,"start":81.0,"end":95.6},{"scene":3,"step":1,"start":95.6,"end":106.8},{"scene":3,"step":2,"start":106.8,"end":116.3667},{"scene":4,"step":0,"start":116.3667,"end":133.0667},{"scene":4,"step":1,"start":133.0667,"end":149.1667},{"scene":4,"step":2,"start":149.1667,"end":163.2667},{"scene":5,"step":0,"start":163.2667,"end":176.5},{"scene":5,"step":1,"start":176.5,"end":190.9667},{"scene":6,"step":0,"start":190.9667,"end":204.4333},{"scene":6,"step":1,"start":204.4333,"end":220.9},{"scene":6,"step":2,"start":220.9,"end":235.2},{"scene":6,"step":3,"start":235.2,"end":246.7333},{"scene":7,"step":0,"start":246.7333,"end":257.8},{"scene":7,"step":1,"start":257.8,"end":272.8},{"scene":8,"step":0,"start":272.8,"end":288.4667},{"scene":8,"step":1,"start":288.4667,"end":305.3333},{"scene":9,"step":0,"start":305.3333,"end":318.2667},{"scene":9,"step":1,"start":318.2667,"end":335.0},{"scene":10,"step":0,"start":335.0,"end":349.5333},{"scene":10,"step":1,"start":349.5333,"end":369.2667},{"scene":10,"step":2,"start":369.2667,"end":379.5667},{"scene":11,"step":0,"start":379.5667,"end":396.8333},{"scene":11,"step":1,"start":396.8333,"end":411.9667},{"scene":11,"step":2,"start":411.9667,"end":419.8333},{"scene":12,"step":0,"start":419.8333,"end":437.6333},{"scene":12,"step":1,"start":437.6333,"end":456.1667},{"scene":13,"step":0,"start":456.1667,"end":473.9667},{"scene":13,"step":1,"start":473.9667,"end":488.6},{"scene":14,"step":0,"start":488.6,"end":498.3},{"scene":14,"step":1,"start":498.3,"end":509.9333},{"scene":14,"step":2,"start":509.9333,"end":523.4333}],"cues":[[0.3,3.21,"Welcome to this class on inertial frames."],[3.21,8.01,"The sea is calm, your ship sails steadily, and your cabin has no windows."],[8.01,10.96,"Can any experiment tell you that the ship is moving?"],[10.96,12.85,"Galileo said no."],[12.85,15.1,"But light seemed to say yes."],[15.4,19.28,"In sixteen thirty-two, Galileo described such a cabin."],[19.28,22.41,"Water drips from a bottle into a vessel below it."],[22.41,24.52,"A fish swims in a bowl."],[24.52,26.56,"Two friends throw a ball."],[26.56,28.07,"The ship is at rest."],[28.37,32.07,"Now the ship sails at constant velocity, without rocking."],[32.07,34.54,"Inside, nothing changes."],[34.54,39.68,"The drops still fall into the vessel, and the ball needs the same throw in both directions."],[39.68,43.3,"No mechanical experiment in the closed cabin shows the motion."],[43.6,45.37,"Now go up on deck."],[45.37,49.61,"A ball falls from the mast, from a height of four point nine metres."],[49.61,51.24,"Neglect the air."],[51.24,56.3,"For the sailor, it falls straight down, and one second later it lands at the foot of the mast."],[56.6,58.23,"And from the shore?"],[58.23,63.32,"There, the ship moves at four metres per second, and so does the ball before it falls."],[63.32,65.94,"It keeps this horizontal velocity."],[65.94,70.83,"So its path is a curve, and it also lands at the foot of the mast, four metres further on."],[71.13,74.07,"Two different paths, and both are correct."],[74.07,76.44,"Each one belongs to a frame."],[76.44,81.0,"But both frames agree that the ball hit the foot of the mast, after one second."],[81.3,83.47,"Which frames can we use?"],[83.47,86.77,"Watch a free particle, with no net force on it."],[86.77,89.63,"Here it is a puck on a floor without friction."],[89.63,95.6,"If every free particle moves in a straight line at constant speed, or stays at rest, the frame is inertial."],[95.9,101.16,"In a train that brakes, a puck at rest starts to slide forwards, although nothing pushes it."],[101.16,104.64,"On a turntable, a free puck moves on a curve."],[104.64,106.8,"These two frames are not inertial."],[107.1,113.33,"But every frame that moves at constant velocity relative to an inertial frame, without turning, is inertial too."],[113.33,116.37,"And nothing tells us which of them is really at rest."],[116.67,118.82,"Let us use coordinates."],[118.82,122.99,"The platform is the frame S, and the train is the frame S′."],[122.99,125.01,"Their axes are parallel."],[125.01,129.9,"The origin of S′ moves along the x axis of S, at constant speed v."],[129.9,133.07,"When the two origins meet, both clocks show zero."],[133.37,136.88,"An event has a place and a time: here, a flash."],[136.88,141.29,"In S, it happens at x equals thirty metres, after two seconds."],[141.29,146.37,"The train moves at ten metres per second, so its origin is now at twenty metres."],[146.37,149.17,"In S′, the flash is at ten metres."],[149.47,153.22,"In general, x′ equals x − vt."],[153.22,157.01,"And t′ equals t: one time for all frames."],[157.01,159.65,"This is the Galilean transformation."],[159.65,163.27,"Remember the last equation: the next chapter will replace it."],[163.57,166.61,"Draw position to the right, and time upwards."],[166.61,170.94,"A point on this map is an event, and a moving particle draws a line."],[170.94,176.5,"The origin of S′ moves, so its line leans over, and the whole grid of S′ leans with it."],[176.8,179.81,"But the lines of equal time stay horizontal."],[179.81,184.13,"Take two events at the same time, at thirty and at thirty-four metres."],[184.13,187.48,"In S′, they are at ten and at fourteen."],[187.48,190.97,"The distance between them is four metres in both frames."],[191.27,194.92,"Now let a ball move along x with velocity u in S."],[194.92,201.26,"Differentiate x − vt, and you have its velocity in S′: u′ equals u minus v."],[201.26,204.43,"The other way round, u equals u′ plus v."],[204.73,206.18,"An example."],[206.18,209.83,"A carriage passes a platform at twenty metres per second."],[209.83,214.91,"A passenger throws a ball forwards, at fifteen metres per second relative to the carriage."],[214.91,220.9,"Relative to the platform, its horizontal velocity is fifteen plus twenty: thirty-five metres per second."],[221.2,224.21,"Now a throw backwards, again at fifteen."],[224.21,227.62,"In the carriage, the velocity is minus fifteen."],[227.62,232.03,"On the platform, it is minus fifteen plus twenty: plus five."],[232.03,235.2,"Relative to the platform, the ball moves forwards."],[235.5,237.92,"So how fast is the ball really?"],[237.92,240.14,"This question has no answer."],[240.14,244.17,"Thirty-five belongs to the platform, and fifteen to the carriage."],[244.17,246.73,"Do not give a speed without its frame."],[247.03,249.43,"The rule works for vectors too."],[249.43,253.99,"On the platform, rain falls straight down, at eight metres per second."],[253.99,257.8,"How does it move relative to a train, at twenty metres per second?"],[258.1,260.66,"Subtract the velocity of the train."],[260.66,266.07,"The horizontal part becomes minus twenty, and the vertical part is still eight, downwards."],[266.07,272.8,"So relative to the train, the rain moves at twenty-one point five metres per second, sixty-eight degrees from the vertical."],[273.1,275.01,"What about acceleration?"],[275.01,277.19,"Differentiate once more."],[277.19,282.32,"The frame velocity v is constant, so it drops out, and a′ equals a."],[282.32,288.47,"For our falling ball, the velocities are different, but in both frames the acceleration is g, straight down."],[288.77,293.23,"Distances at one time agree too, and so do relative velocities."],[293.23,298.68,"If a force depends only on these, like gravity or a spring, it is the same in both frames."],[298.68,302.86,"So F = ma holds in all inertial frames, or in none."],[302.86,305.33,"That is why the cabin tells you nothing."],[305.63,307.2,"Now a wave."],[307.2,309.88,"A clap sends out a circle of sound."],[309.88,313.98,"It spreads at three hundred and forty metres per second relative to the air."],[313.98,318.27,"So in the frame where the air is at rest, its speed is the same in all directions."],[318.57,322.22,"Now move with a plane, at one hundred metres per second."],[322.22,325.57,"In this frame, the air carries the sound backwards."],[325.57,328.78,"Ahead, the sound moves at two hundred and forty."],[328.78,331.43,"Behind, at four hundred and forty."],[331.43,335.0,"So sound has a special frame: the rest frame of the air."],[335.3,337.19,"Light is a wave too."],[337.19,345.55,"In a vacuum, the equations of Maxwell give its speed, from two constants of electricity and magnetism: about three hundred thousand kilometres per second."],[345.55,347.41,"But relative to what?"],[347.41,349.53,"The equations name no medium."],[349.83,352.79,"Send out a flash when the two origins meet."],[352.79,356.37,"In S, it spreads at speed c in all directions."],[356.37,360.83,"Now use the Galilean transformation, with v equal to half of c."],[360.83,364.13,"In S′, the whole sphere drifts backwards."],[364.13,367.2,"Ahead, light moves at c minus v."],[367.2,369.27,"Behind, at c plus v."],[369.57,372.12,"So one of two ideas has to go."],[372.12,379.57,"Either the Galilean transformation is wrong, or the equations of Maxwell, with this one speed c, hold only in one special frame."],[379.87,382.85,"Physicists called the medium of light the aether."],[382.85,386.62,"The Earth moves round the Sun at thirty kilometres per second."],[386.62,389.86,"If it moves through the aether, there should be a wind."],[389.86,393.56,"In eighteen eighty-seven, Michelson and Morley looked for it."],[393.56,396.83,"They split a beam of light, and sent it along two arms."],[397.13,400.33,"Suppose there is a wind, here at half of c."],[400.33,404.86,"Along the wind, light is slow on the way out, and fast on the way back."],[404.86,408.95,"Across the wind, it loses less time, and comes back first."],[408.95,411.97,"Turn the instrument, and the two arms change places."],[412.27,416.72,"Michelson and Morley turned it, but the change that they expected did not appear."],[416.72,419.83,"As far as they could measure, there was no wind."],[420.13,422.14,"There were three ways out."],[422.14,425.89,"One: light has a special frame, the frame of the aether."],[425.89,428.09,"But the wind was not found."],[428.09,432.1,"Two: moving bodies shrink, by just enough to hide the wind."],[432.1,435.73,"Three: the Galilean transformation itself is wrong."],[435.73,437.63,"Einstein took the third way."],[437.93,440.24,"Then why did nobody notice?"],[440.24,444.38,"Take velocities of zero point two and zero point three c."],[444.38,447.54,"The Galilean sum is zero point five."],[447.54,452.13,"The correct sum, which we prove later, is zero point four seven two."],[452.13,456.17,"But for a ball in a train, the difference is far too small to measure."],[456.47,458.26,"Here is one for you."],[458.26,462.2,"A ship moves at a steady eight metres per second relative to the dock."],[462.2,467.5,"You walk towards the back, at a steady one point five metres per second relative to the ship."],[467.5,472.13,"Find your velocity relative to the dock, and your acceleration in each frame."],[472.13,473.97,"Pause the video to try it."],[474.27,476.51,"Towards the back is negative."],[476.51,483.57,"So your velocity relative to the dock is minus one point five plus eight: six point five metres per second, forwards."],[483.57,488.6,"Your velocity is constant, so your acceleration is zero, in both frames."],[488.9,490.47,"Let us sum up."],[490.47,494.45,"In an inertial frame, every free particle has constant velocity."],[494.45,498.3,"And no mechanical experiment tells you which inertial frame is at rest."],[498.6,504.48,"In the Galilean transformation, x′ equals x − vt, and t′ equals t."],[504.48,506.49,"Velocities subtract."],[506.49,509.93,"Accelerations stay the same, and so do the laws of Newton."],[510.23,512.08,"But light does not fit."],[512.08,516.03,"In the next class, we start from two sentences of Einstein."],[516.03,520.38,"They lead to a new transformation, where t′ is no longer t."],[520.38,522.15,"Thank you for watching."]]} };
})();
