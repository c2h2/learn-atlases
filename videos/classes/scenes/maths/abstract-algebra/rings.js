/* Class video for maths/abstract-algebra/rings: the scenes, their narration and their drawings. GUIDE.md describes the format.
 * Colours: units green, zero divisors orange, the ideal (and with it the zero of the quotient) purple; the other cosets blue,
 * cyan, pink and grey. Every range of go() below is the place of its phrase in work/maths/abstract-algebra/rings/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const CY = '#35c3cf', PK = '#d98ae0', WH = '#ffffff', DK = '#0f121a', HU = [C.acc, C.b, CY, PK, '#a3b1d3'];
const BB = s => `<tspan font-family="KaTeX_AMS">${s}</tspan>`;                     // blackboard letters for mth
const bare = (x, y, s, c, size = 26, anchor = 'middle') => mth(x, y, String(s), c, size, anchor).replace('stroke="#131722" stroke-width="6" ', '');   // mth without the dark edge, for coloured grounds
const fade = (f, o) => f <= 0 ? '' : f >= 1 ? o : `<g opacity="${n2(f)}">${o}</g>`;
/** pics[k](u) is the picture of step k; the picture before it fades out first. */
const cross = (pics, step, u) => step < 1 ? pics[0](u) : fade(1 - go(u, 0, 0.04), pics[step - 1](1)) + fade(go(u, 0.03, 0.08), pics[step](u));
/** A jump below the number line from a to b (pixels), `dp` deep and drawn as far as f, with its head at the front. */
function hop(a, b, dp, f, c, wd = 4) {
  if (f <= 0.02) return ''; const m1 = [(a[0] + b[0]) / 2, a[1] + 2 * dp], q = add(scl(a, 1 - f), m1, f), r = add(scl(m1, 1 - f), b, f), e = add(scl(q, 1 - f), r, f), d = unit(add(e, q, -1)), h = wd * 4, z = add(e, d, -h * 0.8), w = [-d[1] * h * 0.44, d[0] * h * 0.44], k = add(e, d, -h);
  return `<path d="M${n2(a[0])} ${n2(a[1])} Q${n2(q[0])} ${n2(q[1])} ${n2(z[0])} ${n2(z[1])}" fill="none" stroke="${c}" stroke-width="${wd}" stroke-linecap="round"/><polygon points="${n2(e[0])},${n2(e[1])} ${n2(k[0] + w[0])},${n2(k[1] + w[1])} ${n2(k[0] - w[0])},${n2(k[1] - w[1])}" fill="${c}"/>`;
}
const box = (x, y, w, h, c, fill = 0.1, wd = 2, rx = 12, extra = '') => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${rx}" fill="${c}" fill-opacity="${n2(fill)}" stroke="${c}" stroke-width="${wd}" ${extra}/>`;
/** A filled disc with a number in it. */
const coin = (x, y, s, c, r = 18, size = 21, ink = DK) => node([x, y], minus(s), { r, fill: c, ring: c, ink, size, wd: 1 });
const mod = (a, n) => ((a % n) + n) % n;

function drawTitle(root, step, u) {
  // the grid of the Gaussian integers is turned and stretched into the multiples of 2 + i
  const p = plane(1280, 720, [-1.9, 14.1], [-1.7, 7.3]), s = 0.5 - 0.5 * Math.cos(u * TAU * 1.5), w = [1 + s, s], Z = (a, b) => [a * w[0] - b * w[1], a * w[1] + b * w[0]]; let o = '';
  for (let k = -2; k <= 15; k++) o += line(p, k, -2, k, 8, '#1c2233', 1.3) + (k < 8 ? line(p, -2, k, 15, k, '#1c2233', 1.3) : '');
  for (let k = -8; k <= 14; k++) o += line(p, ...Z(k, -14), ...Z(k, 14), '#322f63', 1.6) + line(p, ...Z(-14, k), ...Z(16, k), '#322f63', 1.6);
  for (let a = -1; a <= 14; a++) for (let b = -1; b <= 7; b++) o += dot(p, a, b, '#39425c', 4, '');
  for (let a = -3; a <= 14; a++) for (let b = -8; b <= 8; b++) { const z = Z(a, b); if (z[0] > -2 && z[0] < 14.2 && z[1] > -1.8 && z[1] < 7.4) o += dot(p, ...z, C.acc, 7, ''); }
  put(root, '.fig', svg(1280, 720, o + arrow(p, 0, 0, ...w, C.b, 6) + arrow(p, 0, 0, -w[1], w[0], CY, 6), null));
}

// ---- 1 rings ----
const tiles = (x, y, rows, cls, s, c) => { let o = ''; for (let i = 0; i < rows; i++) for (let j = 0; j < cls; j++) o += `<rect x="${n2(x + j * s + 2)}" y="${n2(y + i * s + 2)}" width="${s - 4}" height="${s - 4}" rx="6" fill="${c}" fill-opacity="0.75"/>`; return o; };
function ringLaws(u) {
  const f = go(u, 0.08, 0.13), a = go(u, 0.2, 0.25), b = go(u, 0.37, 0.42), l = go(u, 0.64, 0.7), r = go(u, 0.79, 0.83), g = 44 * go(u, 0.88, 0.94), s = 46, x = 150 - g / 2, y = 304, law = (X, Y, s, t) => fade(go(u, t, t + 0.04), mth(X, Y, s, C.ink, 24));
  let o = fade(f, box(50, 20, 150, 92, C.acc, 0.1 + 0.16 * a, 2 + a) + mth(125, 84, '+', C.ink, 56) + box(340, 20, 150, 92, C.acc, 0.1 + 0.16 * b, 2 + b) + mth(415, 82, '×', C.ink, 56));
  o += law(125, 152, '/a/ + /b/ = /b/ + /a/', 0.22) + law(125, 188, '/a/ + 0 = /a/', 0.26) + law(125, 224, '/a/ + (−/a/) = 0', 0.3) + law(415, 152, '(/ab/)/c/ = /a/(/bc/)', 0.39) + law(415, 188, '1/a/ = /a/1 = /a/', 0.52);
  o += fade(l, line(PX, 204, 66, 336, 66, C.acc, 5) + text(270, 100, 'distributive', C.ink2, 20) + text(270, 124, 'laws', C.ink2, 20));
  o += fade(r, tiles(x, y, 3, 4, s, C.b) + tiles(x + 4 * s + g, y, 3, 2, s, CY) + mth(x - 14, y + 1.5 * s + 9, '/a/ = 3', C.ink, 26, 'end') + mth(x + 2 * s, y - 16, '/b/ = 4', C.b, 26) + mth(x + 5 * s + g, y - 16, '/c/ = 2', CY, 26));
  return o + fade(go(u, 0.92, 0.97), mth(270, y + 3 * s + 42, '3 · (4 + 2)  =  3 · 4  +  3 · 2  =  18', C.ink, 26));
}
function ringKinds(u) {
  // the even integers have no one; two matrices whose products differ
  const X = k => 270 + 58 * k, ev = go(u, 0.24, 0.3), no = go(u, 0.36, 0.41), m1 = go(u, 0.47, 0.53), ne = go(u, 0.85, 0.9), k = 46, gp = 4, sz = 2 * k + gp; let o = fade(ev, line(PX, 16, 64, 524, 64, '#4a5268', 2));
  for (let i = -4; i <= 4; i++) o += i % 2 ? fade(ev, line(PX, X(i), 57, X(i), 71, '#4a5268', 2)) : fade(ev, coin(X(i), 64, i, C.b, 20));
  o += fade(no, `<circle cx="${X(1)}" cy="64" r="20" fill="${C.bg}" stroke="${C.r}" stroke-width="2.5" stroke-dasharray="5 6"/>` + mth(X(1), 72, '1', C.r, 21) + text(X(1), 120, 'no 1 among the even integers', C.r, 20));
  const mat = (x, y, a, c) => cells(x, y, a, { w: k, gap: gp, size: 24, fill: () => c === C.ink ? '#20283d' : '#1b2131', ink: () => c }) + parens(x, y, sz, sz, C.ink2, 2.5), E = [[0, 1], [0, 0]], F = [[0, 0], [1, 0]];
  const row = (y, a, b, na, nb, r) => mat(30, y, a, na) + mat(166, y, b, nb) + mth(300, y + 58, '=', C.ink, 30) + mat(336, y, r, C.ink);
  o += fade(m1, row(196, E, F, C.b, CY, matmul(E, F)) + row(350, F, E, CY, C.b, matmul(F, E)) + mth(78, 180, '/x/', C.b, 26) + mth(214, 180, '/y/', CY, 26) + mth(78, 334, '/y/', CY, 26) + mth(214, 334, '/x/', C.b, 26));
  return o + fade(ne, mth(480, 334, '≠', C.r, 44));
}
function ringSigns(u) {
  // -3 times 2, 1, 0, -1, -2: every result is 3 larger
  let o = ''; const t = [0.54, 0.57, 0.2, 0.84, 0.91];
  [2, 1, 0, -1, -2].forEach((k, i) => { const y = 62 + i * 96, f = go(u, t[i], t[i] + 0.04), c = k < 0 ? C.g : C.ink; o += fade(f, (k < 0 ? box(56, y - 40, 330, 58, C.g, 0.1, 1.5) : '') + mth(250, y, `−3 · ${k < 0 ? `(−${-k})` : k}`, C.ink, 32, 'end') + mth(276, y, '=', C.ink2, 32) + mth(350, y, minus(-3 * k), c, 32, 'end'));
    if (i) o += fade(go(u, i < 3 ? 0.68 : t[i], i < 3 ? 0.73 : t[i] + 0.04), link([400, y - 104], [400, y - 14], C.y, 3, { r: 2, bend: 17, head: true }) + mth(454, y - 50, '+3', C.y, 26)); });
  return o;
}
function drawRing(root, step, u) { put(root, '.fig', svg(540, 500, cross([ringLaws, ringKinds, ringSigns], step, u))); }

function drawGauss(root, step, u) {
  const p = plane(600, 510, [-2.4, 4.4], [-1.3, 4.48]), z = [2, 1], w = [1, 1], cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], ap = (a, b) => step > 0 ? 1 : go(u, a, b); let o = '';
  const gr = ap(0.57, 0.66); o += fade(gr, grid(p)); if (gr < 1) o += line(p, -3, 0, 5, 0, '#4a5268', 1.6) + line(p, 0, -2, 0, 5, '#4a5268', 1.6);
  for (let a = -2; a <= 4; a++) for (let b = -1; b <= 4; b++) { const t = 0.2 + 0.3 * (a + b + 3) / 11, f = ap(t, t + 0.04); if (f > 0) o += dot(p, a, b, '#8591b3', 5.5 * f, ''); }
  o += mth(p.X(1) + 4, p.Y(0) + 28, '1', C.ink2, 22) + mth(p.X(0) - 16, p.Y(1) + 8, '/i/', C.ink2, 24, 'end');
  const A = (v, c, wd = 5, f = 1, from = [0, 0]) => arrow(p, ...from, ...v, c, wd, f), lab = (v, s, c, dx, dy, f) => fade(f, mth(p.X(v[0]) + dx, p.Y(v[1]) + dy, s, c, 25, 'middle'));
  const f = ap(0.8, 0.84), g = step > 0 ? 1 - go(u, 0, 0.05) : go(u, 0.88, 0.94), sum = add(z, w);
  o += fade(g, line(p, ...z, ...sum, CY, 3, DASH) + line(p, ...w, ...sum, C.b, 3, DASH)) + A(sum, WH, 5, g) + lab(sum, '3 + 2/i/', WH, 40, -14, g);
  if (step > 0) {
    const t = go(u, 0.76, 0.93), d = go(u, 0.6, 0.66), q = []; for (let k = 0; k <= 30; k++) { const s = t * k / 30, r = Math.sqrt(5) * Math.pow(2, s / 2), a = Math.atan2(1, 2) + s * Math.PI / 4; q.push([r * Math.cos(a), r * Math.sin(a)]); }
    const e = q[30], arc = (r, a0, a1, c, wd) => { const v = []; for (let k = 0; k <= 20; k++) { const a = lerp(a0, a1, k / 20); v.push([r * Math.cos(a), r * Math.sin(a)]); } return path(p, v, c, wd); }, a1 = Math.atan2(1, 2), a2 = Math.PI / 4;
    o += fade(go(u, 0.72, 0.76), path(p, q, WH, 2, DASH) + arc(0.62, 0, a2, CY, 4) + arc(1.0, 0, a1, C.b, 4) + (t > 0 ? arc(1.0, a1, a1 + a2 * t, CY, 4) + arrow(p, 0, 0, ...e, WH, 5) : ''));
    o += fade(d, dot(p, 1, 3, WH, 9) + mth(p.X(1) - 14, p.Y(3) - 18, '1 + 3/i/', WH, 25));
  }
  o += A(z, C.b, 5, f) + A(w, CY, 5, f) + lab(z, '2 + /i/', C.b, 34, 26, f) + lab(w, '1 + /i/', CY, -14, -16, f);
  put(root, '.fig', svg(600, 510, o));
}

// ---- 2 units, domains, fields ----
function drawUnits(root, step, u) {
  // the multiplication table modulo 6: the ones of the units in green, the zeros of the zero divisors in orange
  const s = 60, g = 6, x0 = 92, y0 = 92, q = s + g, on = (k, a) => step > k ? 1 : step < k ? 0 : go(u, a, a + 0.04), f5 = on(0, 0.77), f1 = on(0, 0.93), z23 = on(1, 0.24), zz = on(1, 0.7), z4 = on(1, 0.84), c1 = on(2, 0.25), c4 = on(2, 0.35);
  const row = step < 1 ? [5, go(u, 0.48, 0.53)] : step < 2 ? (u < 0.05 ? [5, 1 - go(u, 0, 0.03)] : [2, go(u, 0.05, 0.1)]) : [2, 1 - go(u, 0.54, 0.6)]; let o = mth(x0 - 40, y0 - 26, '×', C.ink2, 30);
  const head2 = k => { const un = k === 5 ? f5 : k === 1 ? f1 : 0, zd = k === 2 || k === 3 ? z23 : k === 4 ? z4 : 0, c = un ? C.g : zd ? C.o : null, F = un || zd; return [c, F]; };
  for (let k = 0; k < 6; k++) { const [c, F] = head2(k), put2 = (x, y) => fade(F, `<rect x="${x + 5}" y="${y + 5}" width="${s - 10}" height="${s - 10}" rx="25" fill="${c}"/>`) + bare(x + s / 2, y + s / 2 + 9, k, F > 0.5 ? DK : C.ink2, 27); o += put2(x0 + k * q, y0 - q - 2) + put2(x0 - q - 2, y0 + k * q); }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
    const v = i * j % 6, F = v === 1 ? (i === 5 ? f5 : f1) : v === 0 && i && j ? (i * j === 6 && (i === 2 || i === 3) ? z23 : z4) : 0, c = v === 1 ? C.g : C.o, X = x0 + j * q, Y = y0 + i * q;
    o += `<rect x="${X}" y="${Y}" width="${s}" height="${s}" rx="8" fill="${i === row[0] && row[1] > 0.5 ? '#2a3350' : '#1b2131'}"/>` + fade(F, `<rect x="${X}" y="${Y}" width="${s}" height="${s}" rx="8" fill="${c}"/>`) + bare(X + s / 2, Y + s / 2 + 9, v, F > 0.5 ? DK : i && j ? C.ink : C.ink3, 27);
  }
  const frame = (X, Y, w, h, c, f) => fade(f, `<rect x="${X - 4}" y="${Y - 4}" width="${w + 8}" height="${h + 8}" rx="11" fill="none" stroke="${c}" stroke-width="3.5"/>`);
  o += frame(x0, y0 + row[0] * q, 6 * q - g, s, C.ink2, row[1]) + frame(x0 + q, y0 + 2 * q, s, s, C.y, c1) + frame(x0 + 4 * q, y0 + 2 * q, s, s, C.y, c4);
  put(root, '.fig', svg(500, 500, o));
}

function drawDomains(root, step, u) {
  const on = (k, a, w = 0.05) => step > k ? 1 : step < k ? 0 : go(u, a, a + w), d = on(0, 0.38), f = on(1, 0.02), up = step < 1 ? 0 : go(u, 0.84, 0.9);
  const item = (x, y, s, c, F) => fade(F, bare(x, y, s, c, 34)), lab = (x, y, s, c, F = 1) => fade(F, text(x, y, s, c, 23, 'start', 'font-weight="600"'));
  let o = box(8, 8, 624, 494, C.ink3, 0.03, 2, 20) + lab(32, 44, 'rings', C.ink2) + item(520, 52, '/M/_{2}(' + BB('R') + ')', C.ink2, 1);
  o += box(34, 72, 572, 406, C.ink2, 0.05, 2, 18) + lab(58, 108, 'commutative rings', C.ink) + item(520, 116, BB('Z') + '_{6}', C.o, on(0, 0.86));
  o += fade(d, box(60, 138, 520, 316, C.b, 0.13, 2.5 + 2 * up, 16) + lab(84, 174, 'integral domains', C.b)) + item(420, 184, BB('Z'), C.ink, on(0, 0.56)) + item(516, 184, BB('Z') + '[/i/]', C.ink, on(0, 0.74));
  o += fade(f, box(86, 212, 468, 218, C.g, 0.15, 2.5 + 2 * up, 14) + lab(110, 248, 'fields', C.g)); ['Q', 'R', 'C'].forEach((s, i) => { o += item(200 + 120 * i, 350, BB(s), C.ink, on(1, 0.51 + 0.05 * i)); });
  put(root, '.fig', svg(640, 510, o));
}

const gcd = (a, b) => b ? gcd(b, a % b) : a;
function drawPrime(root, step, u) {
  const s = 38, q = 43, x0 = 60, y0 = 18, at = (a, w = 0.05) => step > 0 ? 1 : go(u, a, a + w), G = at(0.36), Z = at(0.45), n12 = step < 1 ? 0 : step > 1 ? 0 : go(u, 0.09, 0.13), n11 = step === 1 ? go(u, 0.54, 0.58) : 0; let o = '';
  for (let n = 2; n <= 12; n++) {
    const y = y0 + (n - 2) * q, pr = [2, 3, 5, 7, 11].indexOf(n), P = pr < 0 ? 0 : at(0.54 + 0.035 * pr, 0.03), r = at(0.15 + 0.012 * n, 0.03), dim = step < 1 || n === 12 ? 1 : 1 - 0.72 * (step > 1 ? (n === 11 ? 0 : 1 - go(u, 0, 0.06)) : n === 11 ? n12 * (1 - n11) : n12); let e = '';
    if (P > 0) e += fade(P, `<rect x="${x0 - 5}" y="${y - 3}" width="${(n - 1) * q + 4}" height="${s + 6}" rx="9" fill="none" stroke="${C.g}" stroke-width="2.5"/>`);
    e += mth(38, y + 28, String(n), P > 0.5 ? C.g : C.ink2, 25, 'middle');
    for (let k = 1; k < n; k++) { const un = gcd(k, n) === 1, F = un ? G : Z, x = x0 + (k - 1) * q; e += `<rect x="${x}" y="${y}" width="${s - 1}" height="${s}" rx="6" fill="#252d42"/>` + fade(F, `<rect x="${x}" y="${y}" width="${s - 1}" height="${s}" rx="6" fill="${un ? C.g : C.o}"/>`) + bare(x + s / 2 - 0.5, y + 26, k, F > 0.5 ? DK : C.ink, 20); }
    o += fade(Math.min(r, dim), e);
    const h = n < 11 || step < 1 ? 0 : step > 1 ? 1 - go(u, 0, 0.06) : n === 12 ? go(u, 0.13, 0.17) : go(u, 0.58, 0.62); [3, 4].forEach(k => { o += fade(h, `<rect x="${x0 + (k - 1) * q - 3}" y="${y - 3}" width="${s + 5}" height="${s + 6}" rx="8" fill="none" stroke="${WH}" stroke-width="3.5"/>`); });
  }
  o += fade(G, `<rect x="330" y="34" width="${s}" height="${s}" rx="6" fill="${C.g}"/>` + text(382, 61, 'unit', C.g, 23, 'start')) + fade(Z, `<rect x="330" y="84" width="${s}" height="${s}" rx="6" fill="${C.o}"/>` + text(382, 111, 'zero divisor', C.o, 23, 'start'));
  // the map x -> 3x on Z mod 7
  const X = k => 42 + 76 * k; let e = '', done = step === 2 ? go(u, 0.72, 0.78) : 0;
  if (step === 2) for (let k = 0; k < 7; k++) { const t = 0.26 + 0.035 * k, v = 3 * k % 7, F = go(u, t, t + 0.04), last = v === 1 ? done : 0, c = last ? C.g : C.b; e += link([X(k), 52], [X(v), 182], last ? C.g : '#7f8fbd', last ? 5 : 3, { r: 23, head: true, op: F }); }
  if (step === 2) for (let k = 0; k < 7; k++) { const hit = go(u, 0.26 + 0.035 * (5 * k % 7) + 0.03, 0.26 + 0.035 * (5 * k % 7) + 0.06); e += node([X(k), 52], String(k), { r: 23, ring: k === 5 && done > 0.5 ? C.g : C.ink3, ink: k === 5 && done > 0.5 ? C.g : C.ink, wd: 2.5 }) + node([X(k), 182], String(k), { r: 23, ring: k === 1 && done > 0.5 ? C.g : C.ink3, fill: k === 1 && done > 0.5 ? '#174434' : hit > 0.5 ? '#2b3a63' : '#1d2336', wd: 2.5 }); }
  figs(root, svg(540, 500, o), svg(540, 226, e));
}

// ---- 3 ideals ----
/** The point k of a line that is rolled up by t (0 straight, 1 with `per` steps in a turn), each turn `off` pixels outside the last. */
function tape(k, t, { per, d0, d1, a0, a1, k0, off, up }) {
  const d = lerp(d0, d1, t * t), x = lerp(a0[0], a1[0], t), y = lerp(a0[1], a1[1], Math.min(1, 1.8 * t)); if (t < 1e-3) return up ? [x, y - k * d] : [x + k * d, y];
  const f = k * t * TAU / per, r = d / (t * TAU / per), z = r + off * t * (k - k0) / per; return up ? [x - r + z * Math.cos(f), y - z * Math.sin(f)] : [x + z * Math.sin(f), y + r - z * Math.cos(f)];
}
const HT = { per: 3, d0: 58, d1: 200, a0: [214, 90], a1: [344, 165], k0: -3, off: 41 };
function drawHom(root, step, u) {
  const t = step > 0 ? 1 : go(u, 0.44, 0.76), P = k => tape(k, t, HT), hue = step > 0 ? 1 : go(u, 0.78, 0.84), ker = step > 0 ? go(u, 0.05, 0.11) : 0, q = []; for (let k = -3.4; k <= 8.41; k += 0.05) q.push(P(k));
  let o = ''; if (hue > 0) for (let c = 0; c < 3; c++) { const a = P(c - 3), b = P(c + 6), d = unit(add(b, a, -1)); o += fade(hue * (c && step > 0 ? 1 - 0.7 * ker : 1), line(PX, ...add(a, d, -26), ...add(b, d, 28), HU[c], 30, 'opacity="0.16"') + mth(a[0] - d[0] * 46, a[1] - d[1] * 46 + 10, String(c), HU[c], 32)); }
  o += path(PX, q, '#4a5268', 3); const lb = go(u, 0.1, 0.15);
  for (let k = -3; k <= 8; k++) { const c = mod(k, 3), x = P(k), F = c && step > 0 ? 1 - 0.7 * ker : 1; o += fade(F, `<circle cx="${n2(x[0])}" cy="${n2(x[1])}" r="20" fill="#2a3350"/>` + fade(hue, `<circle cx="${n2(x[0])}" cy="${n2(x[1])}" r="20" fill="${HU[c]}"/>`) + bare(x[0], x[1] + 8, minus(k), hue > 0.5 ? DK : C.ink, 22)); }
  if (step > 0) [[3, 6, 0.42], [3, -3, 0.52]].forEach(([a, b, w], i) => { const F = go(u, w, w + 0.06); o += link(P(a), P(b), C.y, 4, { r: 22, bend: i ? 34 : 24, head: true, op: F }) + fade(F, i ? mth(P(0)[0] + 98, P(0)[1] + 4, '· (−1)', C.y, 23, 'middle') : mth(P(6)[0] - 62, P(6)[1] + 12, '· 2', C.y, 23, 'middle')); });
  put(root, '.fig', svg(700, 510, o));
}

const comb = (X, ys, yt, ts, c, f = 1, wd = 9) => fade(f, line(PX, -20, ys, 1188, ys, c, wd + 3) + ts.map(t => line(PX, X(t), ys, X(t), yt, c, wd)).join(''));
const rng = (a, b, s = 1) => { const o = []; for (let k = a; k <= b; k += s) o.push(k); return o; };
const numbers = (X, y, a, b, on = () => C.ink3, sz = 21) => rng(a, b).map(k => line(PX, X(k), y - 6, X(k), y + 6, '#4a5268', 2) + mth(X(k), y + 34, minus(k), on(k), sz)).join('');
function idealAbsorb(u) {
  const X = k => 584 + 56 * k, y = 126, h = go(u, 0.1, 0.16); let o = line(PX, 0, y, 1168, y, '#4a5268', 2.5) + comb(X, 34, y - 9, rng(-9, 9, 3), C.acc, h) + numbers(X, y, -10, 10, k => k % 3 ? C.ink3 : lerp(0, 1, h) > 0.5 ? '#b9b2ff' : C.ink3);
  [[6, '· 2', 0.66, 30, 34], [-3, '· (−1)', 0.73, 58, -52], [9, '· 3', 0.82, 62, 34], [-6, '· (−2)', 0.88, 92, -52]].forEach(([b, s, t, dp, dx]) => { const f = go(u, t, t + 0.06); o += hop([X(3), y + 46], [X(b), y + 46], dp, f, C.y, 4) + fade(go(u, t + 0.04, t + 0.08), mth(X(b) + dx, y + 68, s, C.y, 24)); });
  return o;
}
function idealNot(u) {
  // the integers inside the rational numbers: seen closer, and multiplied by one half
  const z = go(u, 0.29, 0.4), sc = lerp(56, 250, z), X = v => lerp(584, 300, z) + sc * v, y = 126; let o = line(PX, 0, y, 1168, y, '#4a5268', 2.5), ts = rng(-10, 10).filter(k => X(k) > 8 && X(k) < 1160);
  if (z > 0.6) for (let k = -8; k <= 24; k++) if (k % 6) o += fade((z - 0.6) / 0.4, line(PX, X(k / 6), y - 4, X(k / 6), y + 4, '#4a5268', 1.5));
  o += comb(X, 34, y - 9, ts, C.b) + ts.map(k => mth(X(k), y + 36, minus(k), '#8fc0fb', lerp(21, 27, z))).join('');
  o += hop([X(1), y + 52], [X(0.5), y + 52], 56, go(u, 0.52, 0.6), C.r, 4.5) + fade(go(u, 0.52, 0.57), mth(X(0.75), y + 142, '· ½', C.r, 28)) + fade(go(u, 0.59, 0.64), dot(PX, X(0.5), y, C.r, 11) + mth(X(0.5), y + 38, '½', C.r, 30));
  return o + fade(go(u, 0.24, 0.3), mth(1140, 262, BB('Z') + ' ⊂ ' + BB('Q'), C.ink2, 27, 'end'));
}
function idealGen(u) {
  const X = k => 584 + 56 * k, y = 126, a = go(u, 0.14, 0.18), b = go(u, 0.18, 0.22), d = go(u, 0.4, 0.47), e = go(u, 0.48, 0.56), k2 = go(u, 0.59, 0.65); let o = line(PX, 0, y, 1168, y, '#4a5268', 2.5);
  o += numbers(X, y, -10, 10, k => k % 2 === 0 && e > 0.5 ? '#b9b2ff' : C.ink3) + comb(X, 34, y - 9, rng(-8, 8, 4), C.b, a * (e < 1 ? 1 : 0)) + comb(X, 258, y + 48, rng(-6, 6, 6), CY, b * (1 - 0.75 * k2)) + fade(a * (1 - e), mth(X(-9.2), 74, '(4)', C.b, 28)) + fade(b * (1 - 0.6 * k2), mth(X(-9.2), 240, '(6)', CY, 28));
  if (e > 0) o += comb(X, 34, lerp(34, y - 9, e), rng(-10, 10, 2), C.acc, e, 9);
  o += d > 0 ? fade(1 - 0.6 * k2, hop([X(6) - 12, y + 44], [X(2), y + 44], 34, d, C.y, 4) + fade(go(u, 0.43, 0.47), mth(X(4), y + 112, '6 − 4 = 2', C.y, 25))) : '';
  return o + fade(e, mth(1140, 238, '(4, 6) = (2)', '#b9b2ff', 30, 'end'));
}
function drawIdeal(root, step, u) { put(root, '.fig', svg(1168, 300, cross([idealAbsorb, idealNot, idealGen], step, u))); }

// ---- 4 quotient rings ----
const NAMES = ['0 + /I/', '1 + /I/', '2 + /I/'];
function cosetRows(shift, zero = 0) {
  // the integers -3..8 in three rows: 3Z, 1 + 3Z and 2 + 3Z, the last two copied from the first by a shift
  const X = k => 150 + 44 * (k + 3), Y = [70, 180, 290]; let o = '';
  for (let k = -3; k <= 8; k++) o += line(PX, X(k), 36, X(k), 384, '#20263a', 1.5) + mth(X(k), 416, minus(k), C.ink3, 20);
  o += line(PX, 118, 384, 666, 384, '#4a5268', 2);
  for (let c = 0; c < 3; c++) { const f = c ? shift[c - 1] : 1; if (f <= 0) continue; const y = lerp(Y[0], Y[c], Math.min(1, f * 2)), sh = c * clamp(f * 2 - 1), dim = c ? 1 - 0.65 * zero : 1;
    o += fade(dim, `<rect x="${n2(X(-3) - 26 + 44 * sh)}" y="${n2(y - 26)}" width="${n2(44 * 9 + 52)}" height="52" rx="26" fill="${HU[c]}" fill-opacity="0.15"/>` + rng(-3, 6, 3).map(k => coin(X(k + sh), y, k + Math.round(sh), HU[c], 19, 22)).join('') + fade(c ? clamp(f * 4 - 3) : 1, mth(18, y + 9, NAMES[c], HU[c], 26, 'start'))); }
  return o;
}
const quoRows = u => cosetRows([go(u, 0.39, 0.48), go(u, 0.48, 0.57)]);
function quoProduct(u) {
  const a = 270, b = 190, i = 120 * go(u, 0.22, 0.29), j = 100 * go(u, 0.35, 0.41), x = 170, y = 74, on = go(u, 0.61, 0.67); let o = `<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${C.b}" fill-opacity="0.55"/>`;
  const part = (X, Y, w, h, s, f) => w < 1 || h < 1 ? '' : `<rect x="${n2(X)}" y="${n2(Y)}" width="${n2(w)}" height="${n2(h)}" fill="${C.acc}" fill-opacity="${n2(0.2 + 0.5 * on)}" stroke="${C.bg}" stroke-width="3"/>` + fade(f, bare(X + w / 2, Y + h / 2 + 10, s, C.ink, 30));
  const f = go(u, 0.29, 0.33), g = go(u, 0.41, 0.45); o += part(x + a, y, i, b, '/ib/', f) + part(x, y + b, a, j, '/aj/', g) + part(x + a, y + b, i, j, '/ij/', g);
  o += bare(x + a / 2, y + b / 2 + 11, '/ab/', C.ink, 34) + mth(x + a / 2, y - 20, '/a/', C.b, 30) + mth(x - 26, y + b / 2 + 9, '/b/', C.b, 30) + fade(f, mth(x + a + i / 2, y - 20, '+ /i/', '#b9b2ff', 30)) + fade(g, mth(x - 26, y + b + j / 2 + 9, '+ /j/', '#b9b2ff', 30, 'middle'));
  return o + fade(on, text(x + (a + i) / 2, y + b + j + 44, 'all three purple pieces lie in I', '#b9b2ff', 22));
}
const quoZero = u => { const z = go(u, 0.5, 0.56); return cosetRows([1, 1], z) + fade(z, `<rect x="6" y="36" width="664" height="68" rx="34" fill="none" stroke="${C.acc}" stroke-width="3"/>`); };
function drawQuotient(root, step, u) { put(root, '.fig', svg(684, 440, cross([quoRows, quoProduct, quoZero], step, u))); }

const SPOTS = [[36, 24], [92, 58], [150, 22], [206, 56], [256, 28]];
function isoMap(u) {
  // the cosets of the kernel are the bands of R; each band shrinks to one value
  const nm = ['/K/ = ker /φ/', '/a/ + /K/', '/b/ + /K/', '/c/ + /K/'], vl = ['0', '/φ/(/a/)', '/φ/(/b/)', '/φ/(/c/)'], f = go(u, 0.22, 0.27), g = go(u, 0.32, 0.37), im = go(u, 0.88, 0.93); let o = fade(f, text(180, 34, 'R', C.ink, 28, 'middle', 'font-weight="700"') + box(20, 50, 320, 396, C.ink3, 0.04, 2, 18)) + fade(g, text(530, 34, 'S', C.ink, 28, 'middle', 'font-weight="700"') + box(430, 50, 200, 396, C.ink3, 0.04, 2, 18));
  o += fade(im, box(442, 62, 122, 372, C.g, 0.08, 2.5, 14, 'stroke-dasharray="8 7"') + mth(598, 256, 'im /φ/', C.g, 24)) + fade(g, [[604, 96], [596, 170], [608, 330], [592, 400]].map(q => dot(PX, ...q, '#4a5268', 6, '')).join(''));
  for (let c = 0; c < 4; c++) { const y = 62 + 94 * (3 - c), T = 0.44 + 0.05 * c, h = go(u, 0.42, 0.46), t = go(u, T + 0.03, T + 0.13), v = [476, y + 44]; o += fade(h, `<rect x="30" y="${y}" width="300" height="88" rx="12" fill="${HU[c]}" fill-opacity="0.2"/>` + text(0, 0, '', C.ink)) + fade(g, dot(PX, ...v, '#4a5268', 9, '')) + fade(t, link([334, y + 44], [470, y + 44], HU[c], 4, { r: 2, head: true }));
    SPOTS.forEach((s, k) => { const a = [40 + s[0], y + s[1] - 4], z = t > 0 && t < 1 ? add(scl(a, 1 - t), v, t) : null; o += fade(f, dot(PX, ...a, h > 0.5 ? HU[c] : '#7d8496', 6, '')) + (z ? dot(PX, ...z, HU[c], 6, '') : ''); });
    o += fade(h, mth(44, y + 80, nm[c], HU[c], 21, 'start')) + fade(go(u, T + 0.12, T + 0.15), dot(PX, ...v, HU[c], 10, '') + mth(v[0] + 18, v[1] + 8, vl[c], HU[c], 23, 'start')); }
  return o;
}
const PT = { per: 4, d0: 56, d1: 160, a0: [430, 436], a1: [402, 240], k0: 0, off: 52, up: true };
function isoPowers(u) {
  // the powers of x, rolled up with four steps in a turn, lie over the powers of i
  const t = go(u, 0.12, 0.34), P = k => tape(k, t, PT), q = [], g = go(u, 0.3, 0.36), c = [300, 240]; for (let k = -0.3; k <= 7.31; k += 0.05) q.push(P(k));
  let o = fade(g, line(PX, 40, 240, 610, 240, '#4a5268', 2) + line(PX, 300, 14, 300, 470, '#4a5268', 2)) + path(PX, q, '#4a5268', 3);
  o += fade(g, [['1', 58, -12], ['/i/', 20, -48], ['−1', -56, -12], ['−/i/', 26, 66]].map(([s, dx, dy], k) => mth(c[0] + dx, c[1] + dy, s, HU[k + 1], 32)).join(''));
  for (let k = 0; k < 8; k++) { const x = P(k), h = HU[k % 4 + 1]; o += `<circle cx="${n2(x[0])}" cy="${n2(x[1])}" r="24" fill="#2a3350"/>` + fade(g, `<circle cx="${n2(x[0])}" cy="${n2(x[1])}" r="24" fill="${h}"/>`) + bare(x[0], x[1] + 8, k ? k > 1 ? `/x/^{${k}}` : '/x/' : '1', g > 0.5 ? DK : C.ink, 24); }
  return o;
}
function drawIso(root, step, u) { put(root, '.fig', svg(650, 480, cross([isoMap, isoPowers], step, u))); }

function drawFive(root, step, u) {
  // the multiples of 2 + i, and the map x + yi -> x + 3y modulo 5
  const p = plane(620, 510, [-5.5, 5.5], [-3.5, 5.548]), s = step > 0 ? 1 : go(u, 0.44, 0.66), w = [1 + s, s], Z = (a, b) => [a * w[0] - b * w[1], a * w[1] + b * w[0]], new1 = step > 0 ? 1 : go(u, 0.41, 0.44), num = step < 1 ? 0 : 1, sq = step > 1 ? go(u, 0.58, 0.63) : 0, foc = step > 1 ? 1 - go(u, 0.02, 0.07) * 0.6 : 1; let o = '';
  for (let k = -5; k <= 5; k++) o += line(p, k, -5, k, 6, C.grid, 1) + line(p, -6, k, 6, k, C.grid, 1); o += line(p, -6, 0, 6, 0, '#4a5268', 1.6) + line(p, 0, -5, 0, 6, '#4a5268', 1.6);
  if (new1 > 0) { let l = ''; for (let k = -7; k <= 7; k++) l += line(p, ...Z(k, -12), ...Z(k, 12), '#544da0', 2) + line(p, ...Z(-12, k), ...Z(12, k), '#544da0', 2); o += fade(new1 * (step === 1 ? 1 - 0.6 * go(u, 0.05, 0.12) : step > 1 ? 0.4 + 0.6 * go(u, 0.1, 0.16) : 1), l); }
  if (sq > 0) o += fade(sq, area(p, [[0, 0], [2, 1], [1, 3], [-1, 2]], C.y, `fill-opacity="0.2" stroke="${C.y}" stroke-width="4" stroke-linejoin="round"`));
  for (let a = -5; a <= 5; a++) for (let b = -3; b <= 5; b++) {
    const v = mod(a + 3 * b, 5), t = 0.12 + 0.18 * (a + b + 8) / 17, f = step < 1 ? 0 : step > 1 ? 1 : go(u, t, t + 0.04), inSq = [[0, 0], [0, 1], [0, 2], [1, 1], [1, 2]].some(q => q[0] === a && q[1] === b), dim = v ? (inSq ? Math.max(foc, sq) : foc) : 1;
    if (f < 1) o += dot(p, a, b, '#66708f', 5, ''); if (f > 0) o += fade(f * dim, coin(p.X(a), p.Y(b), v, HU[v], 17, 21));
  }
  if (step < 1 && new1 > 0) for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) { const z = Z(a, b); if (Math.abs(z[0]) < 5.7 && z[1] > -3.8 && z[1] < 5.8) o += fade(new1, dot(p, ...z, C.acc, 9)); }
  if (step < 1) o += fade(go(u, 0.24, 0.29), arrow(p, 0, 0, 2, 1, WH, 5) + mth(p.X(2) + 40, p.Y(1) + 26, '2 + /i/', WH, 25)) + mth(p.X(0) - 14, p.Y(0) + 26, '0', C.ink2, 21, 'end');
  put(root, '.fig', svg(620, 510, o));
}

function maxDefs(u, v = 0) {
  // above: a product that lies in P, and one of its factors with it; below: nothing fits between M and R
  const a = go(u, 0.28, 0.33), b = go(u, 0.44, 0.5), c = go(u, 0.55, 0.61), d = go(u, 0.67, 0.72), e = go(u, 0.8, 0.86), x = go(u, 0.93, 0.97); let o = fade(a, box(14, 14, 472, 214, C.ink3, 0.04, 2, 16) + mth(40, 52, '/R/', C.ink2, 28) + box(262, 34, 206, 174, C.acc, 0.2, 2.5, 14) + mth(442, 70, '/P/', '#b9b2ff', 28));
  o += fade(b, dot(PX, 380, 146, WH, 9, '') + mth(380, 182, '/ab/', WH, 26)); o += fade(c, dot(PX, 120, 126, C.b, 9, '') + mth(120, 108, '/a/', C.b, 28) + dot(PX, 316, 96, CY, 9, '') + mth(316, 80, '/b/', CY, 28) + path(PX, [[132, 127], [368, 145]], C.ink3, 2, DASH) + path(PX, [[325, 103], [370, 138]], C.ink3, 2, DASH));
  o += fade(go(v, 0.2, 0.25), mth(40, 204, '/R/&#47;/P/', C.b, 25, 'start') + text(94, 203, 'integral domain', C.b, 20, 'start')) + fade(go(v, 0.52, 0.57), mth(418, 420, '/R/&#47;/M/', C.g, 25, 'start') + text(424, 450, 'field', C.g, 20, 'start'));
  o += fade(d, box(14, 256, 472, 230, C.ink3, 0.04, 2, 16) + mth(40, 294, '/R/', C.ink2, 28) + box(160, 330, 180, 90, C.acc, 0.3, 2.5, 14) + mth(250, 385, '/M/', '#b9b2ff', 30));
  return o + fade(e, box(92, 288, 316, 170, C.y, 0.05, 2.5, 16, 'stroke-dasharray="9 8"') + mth(116, 322, '/J/', C.y, 28)) + fade(x, line(PX, 372, 300, 396, 324, C.r, 6) + line(PX, 396, 300, 372, 324, C.r, 6));
}
const LAT = { 1: [250, 54], 2: [140, 172], 3: [360, 172], 4: [60, 302], 6: [250, 302], 12: [150, 430] };
function maxLattice(u) {
  const f = go(u, 0.03, 0.12), h = go(u, 0.27, 0.32), q = go(u, 0.46, 0.51), n = go(u, 0.6, 0.65), nn = go(u, 0.76, 0.81), nm = k => k === '1' ? BB('Z') : k + BB('Z'); let o = '';
  [[2, 1], [3, 1], [4, 2], [6, 2], [6, 3], [12, 4], [12, 6]].forEach(([a, b]) => { o += fade(f, link(LAT[a], LAT[b], b === 1 && h > 0.5 ? C.g : '#4a5268', b === 1 && h > 0.5 ? 5 : 3, { r: 34 })); });
  Object.entries(LAT).forEach(([k, p]) => { const mx = k === '2' || k === '3' ? h : 0, bad = k === '6' ? n : 0; o += fade(f, node(p, nm(k), { r: 34, size: k.length > 1 ? 25 : 28, ring: mx > 0.5 ? C.g : bad > 0.5 ? C.o : C.acc, fill: mx > 0.5 ? '#174434' : bad > 0.5 ? '#4a2a1c' : '#28254f', wd: mx > 0.5 || bad > 0.5 ? 4 : 2.5 })); });
  o += fade(q, mth(90, 126, BB('Z') + '/2' + BB('Z') + ' is a field', C.g, 21) + mth(412, 126, BB('Z') + '/3' + BB('Z') + ' is a field', C.g, 21));
  return o + fade(n, mth(300, 294, '2 · 3 = 6 ∈ 6' + BB('Z'), C.o, 25, 'start')) + fade(nn, mth(300, 330, '2, 3 ∉ 6' + BB('Z'), C.o, 25, 'start'));
}
function maxChain(u) {
  const f = go(u, 0.2, 0.26), q1 = go(u, 0.44, 0.5), a = go(u, 0.62, 0.68), q2 = go(u, 0.86, 0.91), P = [[118, 420], [118, 240], [118, 60]], bx = (p, s, c) => box(p[0] - 96, p[1] - 38, 192, 76, c, 0.2, 2.5, 16) + mth(p[0], p[1] + 10, s, C.ink, 30);
  let o = fade(f, bx(P[2], BB('Z') + '[/x/]', C.ink3) + bx(P[0], '(/x/)', C.acc)) + fade(f * (1 - a), line(PX, 118, 378, 118, 102, '#4a5268', 4)) + fade(a, line(PX, 118, 378, 118, 282, '#4a5268', 4) + line(PX, 118, 198, 118, 102, '#4a5268', 4) + bx(P[1], '(2, /x/)', C.acc));
  o += fade(q1, mth(236, 414, BB('Z') + '[/x/]&#47;(/x/)  ≅  ' + BB('Z'), C.b, 28, 'start') + text(236, 448, 'a domain, not a field', C.b, 21, 'start'));
  return o + fade(q2, mth(236, 234, BB('Z') + '[/x/]&#47;(2, /x/)  ≅  ' + BB('Z') + '_{2}', C.g, 28, 'start') + text(236, 268, 'a field', C.g, 21, 'start'));
}
function drawMaximal(root, step, u) { put(root, '.fig', svg(500, 500, step === 1 ? maxDefs(1, u) : cross([maxDefs, v => maxDefs(1, v), maxLattice, maxChain], step, u))); }

function drawQuestion(root, step, u) {
  const p = plane(560, 500, [-3.4, 4.45], [-2.45, 4.56]), f = step > 0 ? go(u, 0.05, 0.16) : 0, cl = [[0, 0], [1, 0], [0, 1], [1, 1]], col4 = [C.acc, C.b, CY, C.o], nm = ['0', '1', '/i/', '1+/i/']; let o = '';
  for (let k = -4; k <= 5; k++) o += line(p, k, -4, k, 6, C.grid, 1) + line(p, -5, k, 6, k, C.grid, 1); o += line(p, -5, 0, 6, 0, '#4a5268', 1.6) + line(p, 0, -5, 0, 6, '#4a5268', 1.6);
  const t = i => step < 1 ? 0 : go(u, 0.3 + 0.04 * i, 0.34 + 0.04 * i), sq = step < 1 ? 0 : go(u, 0.47, 0.51), im = step < 1 ? 0 : go(u, 0.52, 0.61);
  o += fade(t(0), box(p.X(-0.45), p.Y(1.45), p.X(1.45) - p.X(-0.45), p.Y(-0.45) - p.Y(1.45), C.y, 0.08, 2.5, 18));
  for (let a = -3; a <= 4; a++) for (let b = -2; b <= 4; b++) { const k = mod(a, 2) + 2 * mod(b, 2), here = a >= 0 && a < 2 && b >= 0 && b < 2; o += k ? dot(p, a, b, '#66708f', 7, '') + fade(f, dot(p, a, b, col4[k], 11, '')) : dot(p, a, b, C.acc, step < 1 ? 7 + 4 * go(u, 0.38, 0.44) : 11, '').replace(C.acc, step < 1 && u < 0.36 ? '#66708f' : C.acc); if (here) o += fade(t(k), node([p.X(a), p.Y(b)], nm[k], { r: 25, fill: col4[k], ring: col4[k], ink: DK, size: k > 2 ? 19 : 24 })); }
  if (sq > 0) { const e = []; for (let k = 0; k <= 30; k++) { const s = lerp(0.36, Math.max(0.36, im), k / 30), r = Math.SQRT2 * Math.pow(Math.SQRT2, s), a = Math.PI / 4 * (1 + s); e.push([r * Math.cos(a), r * Math.sin(a)]); } o += fade(sq, path(p, e, WH, 2.5, DASH)) + (im > 0.98 ? `<circle cx="${n2(p.X(0))}" cy="${n2(p.Y(2))}" r="17" fill="none" stroke="${WH}" stroke-width="4"/>` : dot(p, ...e[30], WH, 8, '')) + fade(go(u, 0.59, 0.63), mth(p.X(0) - 24, p.Y(2) - 24, '(1 + /i/)² = 2/i/', WH, 25, 'end')); }
  put(root, '.fig', svg(560, 500, o));
}

const Zn = R`\mathbb Z`, ppl = s => R`\textcolor{#b9b2ff}{${s}}`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(7, 'Rings and ideals', 'Addition, multiplication, and new number systems', 'Abstract Algebra'),
    steps: [{ anim: true, say: 'Welcome to this class on rings and ideals. Numbers can be added and multiplied, and so can polynomials and matrices. Which rules do they share? How can we build new number systems from old ones?' }],
  },
  {
    id: 'ring', chapter: 'What is a ring?', draw: drawRing,
    html: head(1, 'What is a ring?') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        <div data-u="2" class="facts"><div data-at="0:0.19">${m('(R, +)')} is an <b>abelian group</b>, identity ${m('0')}</div><div data-at="0:0.36">multiplication is <b>associative</b>, with ${m('1a = a1 = a')}</div><div data-at="0:0.64">${m('a(b + c) = ab + ac')}<br>${m('(a + b)c = ac + bc')}</div></div>
        <div data-s="1" data-u="2">${card('In this course', `<p>Every ring has a ${m('1')}, so ${m(R`2\mathbb Z`)} is not a ring.</p>`)}</div>
        <div data-s="1" data-u="2"><div data-at="1:0.46">${card('Commutative ring', `<p>${m('ab = ba')} for all ${m('a, b')}</p><p class="soft small" style="margin-top:4px">yes: ${m(R`\mathbb Z, \mathbb Q, \mathbb R, \mathbb C, \mathbb Z_n`)} &nbsp; no: ${m(R`M_2(\mathbb R)`)}</p>`, 'thm')}</div></div>
        <div data-s="2" data-gone class="stack tight" style="gap:16px"><div data-at="2:0.18">${card('Zero', M('0a = (0 + 0)a = 0a + 0a', 23) + M(R`\Longrightarrow\quad 0a = 0`, 23))}</div>
          <div data-at="2:0.38">${card('Minus', M('ab + (-a)b = (a + (-a))\\,b = 0', 23) + M(R`\Longrightarrow\quad (-a)b = -(ab)`, 23) + M(R`${col(C.g, '(-a)(-b)')} = -(a(-b)) = ${col(C.g, 'ab')}`, 23))}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A ring is a set with two operations. With addition, it is an abelian group. Multiplication is associative, and has an identity, called one. And the distributive laws join the two. Cut a rectangle into two parts, and the areas add up.' },
      { anim: true, say: 'Every ring in this course has a one. So for us, the even integers are not a ring. If x times y always equals y times x, the ring is commutative. Two by two matrices are not.' },
      { anim: true, say: 'Some familiar rules now follow. Zero times anything is zero. Minus times minus is plus. Look at the pattern: each result is three larger than the last. The distributive law makes it go on like this.' },
    ],
  },
  {
    id: 'gauss', chapter: 'The Gaussian integers', draw: drawGauss,
    html: head(1, 'The Gaussian integers') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.19">${M(R`\mathbb Z[i] = \{a + bi : a, b \in \mathbb Z\}`)}</div>
        <div data-at="0:0.86">${card('Sum', M(R`${col(C.b, '(2 + i)')} + ${col(CY, '(1 + i)')} = 3 + 2i`))}</div>
        <div data-s="1"><div data-at="1:0.22">${card('Product', M(R`${col(C.b, '(2 + i)')}${col(CY, '(1 + i)')} = 2 + 2i + i + i^2`) + `<div data-at="1:0.6">${M(R`2 + 3i - 1 = 1 + 3i`)}</div>`)}</div></div>
        <div data-s="1"><div class="readout" data-at="1:0.73"><div><span>length</span><p>${m(R`\sqrt5\cdot\sqrt2 = \sqrt{10}`)}</p></div><div><span>angle</span><p>${m(R`26.6^\circ + 45^\circ`)}</p></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is a ring that you can see. The Gaussian integers are the numbers x plus y i, with integers x and y. They form a square grid in the complex plane. Add two of them, and you reach another grid point.' },
      { anim: true, say: 'Products stay in the grid, too. Take two plus i, times one plus i. Because i squared is minus one, the result is one plus three i. In the picture, lengths are multiplied, and angles are added.' },
    ],
  },
  {
    id: 'units', chapter: 'Units and zero divisors', draw: drawUnits,
    html: head(2, 'Units and zero divisors') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.26">${card('Unit', `<p>${m('uv = vu = 1')} for some ${m('v')} in the ring</p><p class="small" style="margin-top:4px;color:${C.g}" data-at="0:0.84">${m(R`\mathbb Z_6`)}: &nbsp;1, 5</p>`, 'ok')}</div>
        <div data-s="1"><div data-at="1:0.46">${card(`<span style="color:${C.o}">Zero divisor</span>`, `<p>${m(R`a \neq 0`)}, and ${m('ab = 0')} for some ${m(R`b \neq 0`)}</p><p class="small" style="margin-top:4px;color:${C.o}" data-at="1:0.72">${m(R`\mathbb Z_6`)}: &nbsp;2, 3, 4</p>`, '', `style="border-color:#7a4a33"`)}</div></div>
        <div data-s="2">${card('Warning · do not cancel a zero divisor', `<p data-at="2:0.24">${m(R`2\cdot 1 = 2\cdot 4`)} &nbsp;in ${m(R`\mathbb Z_6`)}, &nbsp;but ${m(R`1 \neq 4`)}</p>`, 'warn')}</div>
        <div data-s="2"><div data-at="2:0.56">${M(R`u \text{ a unit}, \; ub = 0 \;\Longrightarrow\; b = u^{-1}ub = 0`, 23)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the multiplication table modulo six. An element with a multiplicative inverse is called a unit. In the row of five, five times five is twenty-five, which is one modulo six. So five is a unit, and so is one.' },
      { anim: true, say: 'The row of two is different. Two times three is zero, although neither factor is zero. We call such elements zero divisors. Here, they are two, three and four: four times three is also zero.' },
      { anim: true, say: 'A common mistake is to cancel without looking. Two times one equals two times four, but one is not four. You may cancel a unit: multiply by its inverse. So a unit is never a zero divisor.' },
    ],
  },
  {
    id: 'domains', chapter: 'Integral domains and fields', draw: drawDomains,
    html: head(2, 'Integral domains and fields') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.05">${card(`<span style="color:${C.b}">Integral domain</span>`, `<p>commutative, ${m(R`1 \neq 0`)}, and</p>${M(R`ab = 0 \;\Rightarrow\; a = 0 \text{ or } b = 0`, 23)}`)}</div>
        <div data-s="1">${card(`<span style="color:${C.g}">Field</span>`, `<p>commutative, ${m(R`1 \neq 0`)}, and every ${m(R`a \neq 0`)} has an inverse ${m('a^{-1}')}</p>`, 'ok')}</div>
        <div data-s="1"><div data-at="1:0.84"><p class="center">every field is an integral domain</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'A commutative ring without zero divisors, where one is not zero, is called an integral domain. The integers are a domain, and so are the Gaussian integers. But Z mod six is not.' },
      { anim: true, say: 'A field is a commutative ring where one is not zero, and every non-zero element is a unit. Examples are the rational, real and complex numbers. Units are never zero divisors, so every field is an integral domain.' },
    ],
  },
  {
    id: 'prime', chapter: 'When is Z mod n a field?', draw: drawPrime,
    html: head(2, `When is ${m(R`\mathbb Z_n`)} a field?`) + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" style="height:500px">
        <div data-at="0:0.8"><div>${card('Theorem', `<p class="center">For ${m(R`n \ge 2`)}: &nbsp;${m(R`\mathbb Z_n`)} is a field ${m(R`\iff`)} ${m('n')} is prime.</p>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone class="stack tight" style="gap:18px"><div data-at="1:0.13">${card(`<span style="color:${C.o}">12 is not prime</span>`, M(R`3\cdot 4 = 12 \equiv ${col(C.o, '0')} \pmod{12}`), '', 'style="border-color:#7a4a33"')}</div>
          <div data-at="1:0.57">${card('11 is prime', M(R`3\cdot 4 = 12 \equiv ${col(C.g, '1')} \pmod{11}`) + `<p class="center soft small" data-at="1:0.76">${m(R`\gcd(a, p) = 1`)}, so ${m('a')} has an inverse</p>`, 'ok')}</div></div>
        <div data-s="2" data-gone class="stack tight" style="gap:16px">${card('Theorem', '<p class="center">Every finite integral domain is a field.</p>', 'thm')}
          <div><p class="center soft small" data-at="2:0.24" style="margin-bottom:8px">${m(R`x \mapsto 3x`)} in ${m(R`\mathbb Z_7`)}</p><div class="fig"></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'When is Z mod n a field? Each row shows the non-zero elements for one n. Units are green, and zero divisors are orange. Two, three, five, seven and eleven are completely green. Z mod n is a field exactly when n is prime.' },
      { anim: true, say: 'Why? Modulo twelve, three times four is zero. In the same way, if n is a product of two smaller factors, both are zero divisors. Modulo eleven, three times four is one. If n is prime, every smaller positive number is coprime to n, and has an inverse.' },
      { anim: true, say: 'In fact, every finite integral domain is a field. Multiply all elements by a fixed non-zero element, here by three, modulo seven. We can cancel, so no two results are equal. Then every element is reached, including one. So three has an inverse.' },
    ],
  },
  {
    id: 'hom', chapter: 'Ring homomorphisms', draw: drawHom,
    html: head(3, 'Ring homomorphisms') + `<div class="cols" style="gap:30px"><div class="col" style="width:700px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.08">${card('Ring homomorphism', M(R`\begin{aligned}\varphi(a + b) &= \varphi(a) + \varphi(b)\\ \varphi(ab) &= \varphi(a)\,\varphi(b)\\ \varphi(1) &= 1\end{aligned}`, 22), 'thm')}</div>
        <div data-at="0:0.42">${M(R`\varphi: \mathbb Z \to \mathbb Z_3`, 23)}</div>
        <div data-s="1">${card('Kernel', M(R`\ker\varphi = \{a : \varphi(a) = 0\} = ${ppl(R`3\mathbb Z`)}`, 22))}</div>
        <div data-s="1"><div data-at="1:0.67">${M(R`\varphi(ra) = \varphi(r)\cdot 0 = 0`, 24)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'A ring homomorphism is a map phi that respects sums and products, and phi of one is one. For example, roll up the number line like a tape, with three steps in each turn. Every integer lands on its remainder modulo three.' },
      { anim: true, say: 'The elements that go to zero form the kernel, here the multiples of three. Multiply one of them by any element of the ring. The result stays in the kernel, because anything times zero is zero.' },
    ],
  },
  {
    id: 'ideal', chapter: 'Ideals', draw: drawIdeal,
    html: head(3, 'Ideals') + `<div class="stack tight" style="gap:26px"><div class="fig"></div>
        <div style="height:150px"><div data-u="1"><div data-at="0:0.35">${card('Definition · ideal of a commutative ring R', `<p class="center">an additive subgroup ${m(R`I \subseteq R`)} with ${m(R`ra \in I`)} for all ${m(R`r \in R`)} and ${m(R`a \in I`)}</p>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone class="two"><div data-at="1:0.5" style="height:100%">${card('Not an ideal of ℚ', M(R`\tfrac12\cdot 1 = \tfrac12 \notin \mathbb Z`), 'bad', 'style="height:100%"')}</div><div data-at="1:0.77" style="height:100%">${card('If 1 lies in the ideal', M(R`r = r\cdot 1 \in I \;\text{ for all } r \;\Longrightarrow\; I = R`), 'thm', 'style="height:100%"')}</div></div>
        <div data-s="2" data-gone class="two"><div data-at="2:0.7" style="height:100%">${card('The ideals of ℤ', M(R`n\mathbb Z, \quad n = 0, 1, 2, 3, \dots`), 'thm', 'style="height:100%"')}</div><div data-at="2:0.89" style="height:100%">${card('Principal ideal', M(R`(a) = \{ra : r \in R\}`), '', 'style="height:100%"')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'This property has a name. From now on, all rings are commutative. An ideal is an additive subgroup that absorbs multiplication. Multiply three by two, by minus one, or by any other integer: you land on a multiple of three.' },
      { anim: true, say: 'The integers are closed under addition and multiplication. But inside the rational numbers, they are not an ideal: one times one half is not an integer. An ideal that contains one is the whole ring.' },
      { anim: true, say: 'Now the ideals of Z. Four and six generate an ideal, the smallest that contains both. It contains their difference, two, and so all even numbers. One generator is enough. Every ideal of Z consists of the multiples of a single number. We call it principal.' },
    ],
  },
  {
    id: 'quotient', chapter: 'Quotient rings', draw: drawQuotient,
    html: head(4, 'Quotient rings') + `<div class="cols" style="gap:32px"><div class="col" style="width:684px"><div class="fig"></div></div><div class="col grow" style="height:440px">
        <div data-at="0:0.57">${card('Quotient ring R/I', `${M(R`(a + I) + (b + I) = (a + b) + I`, 21)}${M(R`(a + I)(b + I) = ab + I`, 21)}`, 'thm')}</div>
        <div data-u="1"><div data-at="0:0.8">${card('Example · I = 3ℤ', M(R`${col(C.b, '(1 + I)')}${col(CY, '(2 + I)')} = ${col(CY, '2 + I')}`, 22) + `<p class="center small">${m(R`1\cdot 2 = 2, \quad 4\cdot 2 = 8, \quad 1\cdot 5 = 5`)}</p>`)}</div></div>
        <div data-s="1" data-u="2" data-gone class="stack tight" style="gap:14px"><p class="center soft small">${m("a' = a + i, \\quad b' = b + j")}</p><div data-at="1:0.44">${M(R`a'b' = ab + ${ppl('aj + ib + ij')}`, 24)}</div><div data-at="1:0.84">${M(R`\Longrightarrow\quad a'b' + I = ab + I`, 24)}</div></div>
        <div data-s="2" data-gone>${card('Warning', `<p>${m('R/I')} is not a part of ${m('R')}. Its elements are cosets.</p><p data-at="2:0.7" style="margin-top:8px">${m(R`a + I = 0 \iff a \in I`)}</p>`, 'warn')}</div></div></div>`,
    steps: [
      { anim: true, say: 'An ideal does for rings what a normal subgroup does for groups. Shift the multiples of three by one, and by two. We get three cohsets, the elements of the quotient ring. To add or multiply them, use any of their members.' },
      { anim: true, say: 'But is the product well defined? Change ay by an element i of the ideal, and b by an element j. The product gets three new pieces. Each has a factor from the ideal, and the ideal absorbs. So the coset of the product stays the same.' },
      { anim: true, say: 'Be careful. The quotient is not R with some elements removed. Its elements are cohsets, and its zero is the ideal itself. So the coset of ay is zero exactly when ay lies in the ideal.' },
    ],
  },
  {
    id: 'iso', chapter: 'The first isomorphism theorem', draw: drawIso,
    html: head(4, 'The first isomorphism theorem') + `<div class="cols"><div class="col" style="width:650px"><div class="fig"></div></div><div class="col grow" style="gap:12px">
        <div data-at="0:0.8">${card('Theorem', M(R`R/\ker\varphi \;\cong\; \operatorname{im}\varphi`, 28) + `<p class="center">${m(R`a + \ker\varphi \;\mapsto\; \varphi(a)`)}</p>`, 'thm')}</div>
        <div data-u="1"><div data-at="0:0.23">${M(R`\varphi: R \to S, \qquad K = \ker\varphi`)}</div></div>
        <div data-s="1" data-gone>${M(R`\mathbb R[x] \to \mathbb C, \quad f \mapsto f(i)`)}</div>
        <div data-s="1"><div data-at="1:0.48">${M(R`\text{kernel} = ${ppl('(x^2 + 1)')}`)}</div></div>
        <div data-s="1"><div data-at="1:0.68">${card('The complex numbers', M(R`\mathbb R[x]/(x^2 + 1) \cong \mathbb C`) + `<p class="center soft small">modulo ${m('x^2 + 1')}: &nbsp;${m('x^2 = -1')}</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'This is the first isomorphism theorem. Take a homomorphism phi from R to S. Each coset of the kernel goes to one value, and different cohsets go to different values. So R modulo the kernel is isomorphic to the image.' },
      { anim: true, say: 'For example, put the number i into every real polynomial. We reach all complex numbers, and the kernel consists of the multiples of x squared plus one. So the complex numbers are real polynomials, calculated modulo x squared plus one.' },
    ],
  },
  {
    id: 'five', chapter: 'A field with five elements', draw: drawFive,
    html: head(4, 'A field with five elements') + `<div class="cols"><div class="col" style="width:620px"><div class="fig"></div></div><div class="col grow" style="height:510px">
        <div data-u="1"><div data-at="0:0.45">${card('Times (2 + <i style="text-transform:none">i</i>)', `<p>turns by ${m(R`26.6^\circ`)}, stretches by ${m(R`\sqrt5`)}</p>`)}</div></div>
        <div data-u="1"><div data-at="0:0.8">${card('Ideal', M(R`${ppl('(2 + i)')} = \{(2 + i)z : z \in \mathbb Z[i]\}`, 23), 'thm')}</div></div>
        <div data-s="1" data-gone>${card('Homomorphism', M(R`\varphi: \mathbb Z[i] \to \mathbb Z_5`, 23) + M(R`\varphi(a + bi) = a + 3b \bmod 5`, 23), 'thm')}</div>
        <div data-s="1" data-gone><div data-at="1:0.46">${M(R`3^2 = 9 \equiv -1 \pmod 5`, 23)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.05">${M(R`\ker\varphi = ${ppl('(2 + i)')}, \quad \varphi(2 + i) = 5 \equiv 0`, 22)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.42">${card('Result', M(R`\mathbb Z[i]/(2 + i) \cong \mathbb Z_5`), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now a complete example. Which Gaussian integers are multiples of two plus i? Multiplication by two plus i turns the grid and stretches it. The new points form a tilted grid: the ideal generated by two plus i.' },
      { anim: true, say: 'Send x plus y i to x plus three y, modulo five. Why three? Because three squared is nine, which is minus one modulo five. So three behaves like i, and the map is a ring homomorphism.' },
      { anim: true, say: 'The zeros are exactly the points of our ideal, so it is the kernel. All five values occur, so the quotient is isomorphic to Z mod five. One tilted square shows it: a corner, and four points inside. This is a field with five elements.' },
    ],
  },
  {
    id: 'maximal', chapter: 'Prime and maximal ideals', draw: drawMaximal,
    html: head(4, 'Prime and maximal ideals') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.28">${card('Prime ideal P ≠ R', M(R`ab \in P \;\Longrightarrow\; a \in P \text{ or } b \in P`))}</div>
        <div data-at="0:0.66">${card('Maximal ideal M ≠ R', `<p class="center">no ideal ${m('J')} with ${m(R`M \subsetneq J \subsetneq R`)}</p>`)}</div>
        <div data-s="1">${card('Theorem', `<div data-at="1:0.08">${M(R`P \text{ prime} \iff R/P \text{ is an ${col(C.b, R`\text{integral domain}`)}}`, 23)}</div><div data-at="1:0.44">${M(R`M \text{ maximal} \iff R/M \text{ is a ${col(C.g, R`\text{field}`)}}`, 23)}</div>`, 'thm')}</div>
        <div data-s="1"><div data-at="1:0.78"><p class="center">every maximal ideal is prime</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'When is a quotient a domain, or even a field? A proper ideal P is prime if a product lies in P only when one of its factors does. A proper ideal M is maximal if no ideal lies strictly between M and the whole ring.' },
      { anim: true, say: 'The answer: R modulo P is an integral domain exactly when P is prime. R modulo M is a field exactly when M is maximal. Fields are domains, so every maximal ideal is prime.' },
      { anim: true, say: 'Here are the ideals of Z that contain twelve. The multiples of two and of three are maximal, and their quotients are fields. The multiples of six are not even prime: two times three lies there, but neither two nor three does.' },
      { anim: true, say: 'A prime ideal need not be maximal. Take polynomials with integer coefficients. Modulo x, we get Z, a domain but not a field. A larger proper ideal is generated by two and x. It gives Z mod two, a field.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>How many elements does ${m(R`\mathbb Z[i]/(2)`)} have?<br>Is it a field?</p>`)}
        <div data-s="1"><div data-at="1:0.28">${M(R`\text{cosets of }\; ${ppl('0')},\; ${col(C.b, '1')},\; ${col(CY, 'i')},\; ${col(C.o, '1 + i')}`)}</div></div>
        <div data-s="1"><div data-at="1:0.5">${M(R`(1 + i)^2 = 1 + 2i - 1 = 2i \in (2)`)}</div></div>
        <div data-s="1"><div data-at="1:0.76">${card('Answer', `<p>Four elements; not a field. The ideal ${m('(2)')} is not prime in ${m(R`\mathbb Z[i]`)}.</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. Take the Gaussian integers modulo the ideal generated by two. How many elements does this ring have, and is it a field? Pause the video to try it.' },
      { anim: true, say: 'Only the parities of the two coordinates matter, so there are four cohsets: of zero, one, i, and one plus i. The square of one plus i is two i, and that is zero in the quotient. So one plus i gives a zero divisor, and this is not a field.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`${col(C.g, R`\text{fields}`)} \;\subset\; ${col(C.b, R`\text{integral domains}`)} \;\subset\; \text{commutative rings} \;\subset\; \text{rings}`)}<p>every ${m(R`a \neq 0`)} is a unit; &nbsp;no zero divisors; &nbsp;${m('ab = ba')}</p></div>
        <div data-s="1" class="card">${M(R`r \in R,\; a \in I \;\Longrightarrow\; ra \in I \qquad\qquad R/\ker\varphi \cong \operatorname{im}\varphi`)}<p>An ideal absorbs multiplication, so the cosets can be multiplied.</p></div>
        <div data-s="2" class="card">${M(R`P \text{ prime} \iff R/P \text{ a domain} \qquad\qquad M \text{ maximal} \iff R/M \text{ a field}`)}<p>${m(R`\mathbb R[x]/(x^2 + 1) \cong \mathbb C, \qquad \mathbb Z[i]/(2 + i) \cong \mathbb Z_5`)}</p></div></div>`,
    steps: [
      { say: 'Let us sum up. A ring has two operations, joined by the distributive laws. Integral domains have no zero divisors. In fields, every non-zero element is a unit.' },
      { say: 'An ideal is an additive subgroup that absorbs multiplication. That is what a quotient ring needs. And R modulo a kernel is isomorphic to the image.' },
      { say: 'Prime ideals give domains, and maximal ideals give fields. In the next class, we use this to build new fields from polynomials, which behave very much like the integers. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;
