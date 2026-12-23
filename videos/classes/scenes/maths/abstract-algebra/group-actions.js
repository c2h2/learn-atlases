/* Class video for maths/abstract-algebra/group-actions: the scenes, their narration and their drawings.
 * Green is the stabiliser, and a mark for "this g leaves this x where it is"; orange is the orbit of x. The corners of a
 * square are numbered 1 to 4 anticlockwise from the top right, r is the quarter turn anticlockwise and s the reflection in
 * the diagonal through corner 1; products are read from right to left. data-at="k:a" fades an element in at the moment
 * u = a of step k; the ranges of go() are the places of the phrases in work/maths/abstract-algebra/group-actions/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const CC = [C.g, C.o, C.b, C.acc], DK = ['#15392f', '#44291c', '#1c3254', '#2c2959'], GREY = '#1d2336';
const BEAD = [C.r, C.y, C.b], WB = ['#edeff5', '#080a10'];                  // three colours of beads; white and black
const disc = (q, s, k, o = {}) => node(q, s, { fill: k < 0 ? GREY : DK[k], ring: k < 0 ? C.ink3 : CC[k], ...o });
const fade = (s, a) => a <= 0 ? '' : a >= 1 ? s : `<g opacity="${n2(a)}">${s}</g>`;
const mid = (a, b, s) => a.map((x, i) => lerp(x, b[i], s));
const rim = (c, r, col, wd = 1.5, extra = '') => `<circle cx="${n2(c[0])}" cy="${n2(c[1])}" r="${r}" fill="none" stroke="${col}" stroke-width="${wd}" ${extra}/>`;
const box = (x, y, w, h, fill = '#161b29', ring = C.rule, wd = 1.5, rx = 16, extra = '') => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${rx}" fill="${fill}" stroke="${ring}" stroke-width="${wd}" ${extra}/>`;
const flat = s => s.replace(/stroke-width="6"/g, '');                         // letters on a coloured ground need no dark edge
const polar = (c, r, deg) => [c[0] + r * Math.cos(deg * RAD), c[1] - r * Math.sin(deg * RAD)];
/** An arc from the angle a to b (degrees, anticlockwise) around c, with an arrowhead at b. */
function arc(c, r, a, b, col, wd = 4, hd = 1) {
  const d = Math.sign(b - a), hl = wd * 3.4 / r / RAD * hd; if (Math.abs(b - a) < hl) return '';
  const q = []; for (let i = 0; i <= 30; i++) q.push(polar(c, r, lerp(a, b - d * hl * 0.8, i / 30)));
  return path(PX, q, col, wd) + area(PX, [polar(c, r, b), polar(c, r + wd * 1.7, b - d * hl), polar(c, r - wd * 1.7, b - d * hl)], col);
}

// ---- D4: [a, b] stands for r^a s^b ----
const D4 = [0, 1].flatMap(b => [0, 1, 2, 3].map(a => [a, b]));
const dname = ([a, b]) => (a ? '/r/' + (a > 1 ? `^{${a}}` : '') : '') + (b ? '/s/' : '') || '/e/';
/** The element as a map of the plane, carried out up to the part t: a turn, or a flip about the mirror. */
function act([a, b], t = 1) {
  if (!b) return rot((a === 3 ? -1 : a) * 90 * RAD * t);
  const w = (45 + 45 * a) * RAD; return matmul(matmul(rot(w), [[1, 0], [0, Math.cos(Math.PI * t)]]), rot(-w));
}
const COR = [[1, 1], [-1, 1], [-1, -1], [1, -1]], cor = (c, h, k) => [c[0] + h * COR[k - 1][0], c[1] - h * COR[k - 1][1]];
const sqr = (c, h, col = C.ink3, wd = 2.5, extra = '') => box(c[0] - h, c[1] - h, 2 * h, 2 * h, 'none', col, wd, 4, extra);
const mirror = (c, L, a, col, wd = 3, extra = DASH) => line(PX, ...polar(c, L, 45 + 45 * a), ...polar(c, L, 225 + 45 * a), col, wd, extra);
/** A small picture of an element of D4: an arc for a turn, a line for a reflection. */
function icon(c, g, h, col = C.ink2, name = true) {
  let o = sqr(c, h, col, 2, 'stroke-opacity="0.75"');
  if (g[1]) o += mirror(c, h * (g[0] % 2 ? 1.22 : 1.62), g[0], col, 3, ''); else if (g[0]) o += arc(c, h * 0.58, 45, 45 + 90 * g[0], col, 3, 0.9) + dot(PX, ...polar(c, h * 0.58, 45), col, 3.5, ''); else o += dot(PX, ...c, col, 4.5, '');
  return o + (name ? mth(c[0], c[1] + h + 34, dname(g), col, 23) : '');
}

// ---- necklaces: place k of n, anticlockwise from the top; turn is counted in places ----
const place = (c, R, k, n) => polar(c, R, 90 + 360 * k / n);
function neck(c, R, cols, turn = 0, rb = 14, wire = C.ink3, op = 1) {
  const n = cols.length; let o = rim(c, R, wire, Math.max(1.6, rb / 7));
  cols.forEach((x, k) => { const q = place(c, R, k + turn, n); o += dot(PX, ...q, x, rb, x === WB[1] ? `stroke="${C.ink2}" stroke-width="2"` : '') + (rb > 9 && x !== GREY ? dot(PX, q[0] - rb * 0.32, q[1] - rb * 0.34, '#ffffff', rb * 0.2, 'opacity="0.55"') : ''); });
  return fade(o, op);
}

function drawTitle(root, step, u) {
  // different necklaces, turning slowly
  const N = [[168, 176, 104, '011202'], [150, 556, 92, '012012'], [1112, 170, 96, '001122'], [1120, 548, 108, '010212'], [640, 92, 58, '000111'], [640, 634, 58, '020202'], [392, 640, 50, '222010'], [884, 82, 50, '121002']];
  put(root, '.fig', svg(1280, 720, N.map(([x, y, R, s], i) => neck([x, y], R, [...s].map(k => BEAD[k]), (i % 2 ? -1 : 1) * (0.4 + 1.6 * u), R * 0.25)).join(''), null));
}

const PAN = [8, 400, 792].map(x => [x + 184, 196]);
function drawDef(root, step, u) {
  const o = PAN.map(p => box(p[0] - 184, 4, 368, 350)).join('') + (step && u < 0.05 ? fade(defPanels(0, 1), 1 - go(u, 0, 0.05)) : '') + defPanels(step, u);
  put(root, '.fig', svg(1168, 358, o, null));
}
function defPanels(step, u) {
  const h = 82, r = 25, P = i => k => cor(PAN[i], h, k), num = (i, lit = {}) => [1, 2, 3, 4].map(k => disc(P(i)(k), String(k), lit[k] ?? -1, { r, size: 23 })).join(''), ttl = (i, s, a = 1) => fade(mth(PAN[i][0], 46, s, C.ink, 29), a);
  const lk = (i, a, b, col, bend, s, wd = 4) => link(P(i)(a), P(i)(b), col, wd, { r: r + 3, bend, head: true, op: s });
  let o = '';
  if (step < 1) {
    const g1 = go(u, 0.06, 0.12), mv = go(u, 0.16, 0.28), e = go(u, 0.44, 0.49), c = go(u, 0.61, 0.66), H = go(u, 0.68, 0.74), G = go(u, 0.78, 0.84), D = go(u, 0.91, 0.97), xr = (i, a, s = 1, b = a) => fade(rim(mid(P(i)(a), P(i)(b), s), r + 8, C.ink, 4), 1);
    o += PAN.map((p, i) => fade(sqr(p, h, '#39415f'), [g1, e, c][i])).join('') + ttl(0, '/x/ ↦ /g/ · /x/', g1) + ttl(1, '/e/ · /x/ = /x/', e) + ttl(2, '/g/ · (/h/ · /x/) = (/gh/) · /x/', c);
    o += lk(0, 1, 2, C.o, -14, mv) + [[2, 3], [3, 4], [4, 1]].map(([a, b]) => lk(0, a, b, C.ink3, -14, mv, 3)).join('');
    o += lk(2, 1, 2, C.b, -14, H) + lk(2, 2, 4, C.o, 0, G) + lk(2, 1, 4, C.acc, 14, D);
    o += fade(num(0), g1) + fade(num(1), e) + fade(num(2), c) + fade(xr(0, 1, mv, 2), g1) + fade(rim(P(1)(1), r + 8 + 5 * Math.sin(Math.PI * seg(u, 0.47, 0.6)), C.ink, 4), e) + fade(G > 0 ? xr(2, 2, G, 4) : xr(2, 1, H, 2), c);
    const lb = (i, k, s, col, dx, dy, anc = 'middle') => mth(P(i)(k)[0] + dx, P(i)(k)[1] + dy, s, col, 25, anc);
    o += fade(lb(0, 1, '/x/', C.ink, 48, -6), g1) + fade(lb(0, 2, '/g/ · /x/', C.o, -40, 4, 'end'), go(u, 0.26, 0.3)) + fade(mth(PAN[0][0], P(0)(1)[1] - 24, '/g/', C.o, 26), mv) + fade(lb(1, 1, '/x/', C.ink, 48, -6), e);
    o += fade(lb(2, 1, '/x/', C.ink, 48, -6), c) + fade(mth(PAN[2][0], P(2)(1)[1] - 24, '/h/', C.b, 26), H) + fade(mth(PAN[2][0] - 14, PAN[2][1] + 28, '/g/', C.o, 26, 'end'), G) + fade(mth(P(2)(1)[0] + 30, PAN[2][1] + 9, '/gh/', C.acc, 26, 'start'), D);
  } else {
    const nw = go(u, 0, 0.05), T = [[1, 0], [0, 1], [3, 1]], t = [go(u, 0.07, 0.15) * (1 - go(u, 0.22, 0.31)), go(u, 0.38, 0.46) * (1 - go(u, 0.51, 0.58)), go(u, 0.38, 0.46) * (1 - go(u, 0.51, 0.58))], back = u > 0.19 && u < 0.34 ? 1 : 0, ar = [go(u, 0.07, 0.12), go(u, 0.38, 0.43), go(u, 0.38, 0.43)], pm3 = go(u, 0.6, 0.66);
    PAN.forEach((p, i) => {
      const on = i ? go(u, 0.34, 0.38) : nw; o += fade(sqr(p, h, '#39415f') + (i ? mirror(p, i === 1 ? 142 : 116, T[i][0], C.ink3, 2.5) : ''), on);
      o += ar[i] <= 0 ? '' : (i === 0 ? [[1, 2], [2, 3], [3, 4], [4, 1]].map(([a, b]) => lk(0, a, b, C.ink3, -14, ar[0], 3)) : (i === 1 ? [[2, 4]] : [[1, 4], [2, 3]]).flatMap(([a, b]) => [lk(i, a, b, C.ink3, 9, ar[i], 3), lk(i, b, a, C.ink3, 9, ar[i], 3)])).join('');
      const M = act(T[i], t[i]); o += fade(COR.map((q, k) => { const z = mul(M, q); return disc([p[0] + h * z[0], p[1] - h * z[1]], String(k + 1), k, { r, size: 23 }); }).join(''), on);
      o += i ? ttl(i, ['', '/s/', '/sr/'][i], on) : ttl(0, '/r/', nw * (1 - back)) + ttl(0, '/r/^{−1}', back);
      o += fade(mth(p[0], 338, ['(1 2 3 4)', '(2 4)', '(1 4)(2 3)'][i], C.ink, 27), i ? Math.min(on, pm3 > 0 ? pm3 : 0) : pm3);
    });
  }
  return o;
}

// ---- a cube in space, turned by the 3 x 3 matrix M ----
const rot3 = (ax, d) => { const [x, y, z] = unit(ax), c = Math.cos(d * RAD), s = Math.sin(d * RAD), t = 1 - c; return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]]; };
const app = (M, v) => M.map(r => dotp(r, v));
const FACE = [[0, 0, 1], [0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, 0, -1]].map(n => { const k = n.findIndex(x => x), a = [(k + 1) % 3, (k + 2) % 3]; return { n, v: [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(q => { const w = [...n]; w[a[0]] = q[0]; w[a[1]] = q[1]; return w; }) }; });
/** paint(i) gives [colour, opacity] of face i; the faces at the back are drawn first. */
function cube(S, M, az, el, paint, edge = C.ink2) {
  const w = [-Math.sin(az) * Math.cos(el), -Math.cos(az) * Math.cos(el), Math.sin(el)], F = FACE.map((f, i) => ({ i, d: dotp(app(M, f.n), w), p: f.v.map(v => S(app(M, v))) })).sort((a, b) => a.d - b.d);
  return F.map(f => { const [c, op] = paint(f.i); return area(PX, f.p, c, `fill-opacity="${n2(op)}" stroke="${edge}" stroke-width="${f.d > 0 ? 3 : 1.6}" stroke-opacity="${f.d > 0 ? 1 : 0.45}" stroke-linejoin="round"`); }).join('');
}

function drawExamples(root, step, u) {
  const w = 268, h = 268, az = 28 * RAD, el = 24 * RAD, S = space(134, 138, 72, az, el), FC = [C.o, C.b, C.g, C.acc, C.y, C.r];
  const a = cube(S, matmul(rot3([1, 0, 0], 90 * go(u, 0.24, 0.3)), rot3([0, 0, 1], 90 * go(u, 0.16, 0.23))), az, el, i => [FC[i], 0.72], '#0f121a');
  const p = plane(w, h, [-2.4, 2.4], [-2.4, 2.4]), N = mix(I2, [[1.2, 0.8], [-0.3, 1.1]], go(u, 0.36, 0.46)), V = [[1, 0.9], [-1.1, 0.8], [-0.9, -1], [0.8, -1.2]]; let b = '';
  for (let k = -5; k <= 5; k++) b += line(p, ...mul(N, [k, -6]), ...mul(N, [k, 6]), '#2d3550', 1.4) + line(p, ...mul(N, [-6, k]), ...mul(N, [6, k]), '#2d3550', 1.4);
  V.forEach((v, i) => { b += arrow(p, 0, 0, ...mul(N, v), CC[i], 4.5); });
  const K = [134, 134], nm = ['/e/', '/r/', '/r/^{2}', '/r/^{3}', '/r/^{4}', '/r/^{5}'], sh = go(u, 0.6, 0.7); let c = rim(K, 92, '#39415f', 2.5);
  for (let k = 0; k < 6; k++) c += fade(arc(K, 92, 90 + 60 * k + 20, 90 + 60 * k + 42, C.ink3, 3), 1);
  nm.forEach((s, k) => { c += disc(place(K, 92, k, 6), s, -1, { r: 26, size: 24 }); });
  if (sh > 0) nm.forEach((s, k) => { c += disc(place(K, 92, k + sh, 6), nm[sh > 0.6 ? (k + 1) % 6 : k], 1, { r: 26, size: 24, op: Math.min(1, sh * 5) }); });
  c += mth(K[0], K[1] + 9, '/r/ ·', C.ink, 27);
  const Q = [134, 134], tr = go(u, 0.85, 0.95), cols = [WB[1], WB[0], WB[0], WB[0]]; let d = sqr(Q, 78, '#39415f');
  cols.forEach((x, k) => { const z = mul(act([1, 0], tr), COR[k]); d += dot(PX, Q[0] + 78 * z[0], Q[1] - 78 * z[1], x, 23, `stroke="${C.ink2}" stroke-width="2.5"`); });
  d += arc(Q, 46, 45, 45 + 90 * tr, C.o, 4);
  figs(root, svg(w, h, a), svg(w, h, b), svg(w, h, c), svg(w, h, d));
}

// ---- D4 on a grid of 25 points: one point of each of the six orbits ----
const REP = [[2, 1], [1, 1], [0, 0], [2, 2], [1, 0], [2, 0]], OC = [C.o, C.b, C.acc, C.r, C.y, '#5cc8d8'];
const orbit = x => { const q = []; D4.forEach(g => { const y = mul(act(g), x).map(Math.round); if (!q.some(z => z[0] === y[0] && z[1] === y[1])) q.push(y); }); return q.sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])); };
const ORB = REP.map(orbit), whose = q => ORB.findIndex(o => o.some(z => z[0] === q[0] && z[1] === q[1]));
function drawOrbits(root, step, u) {
  const p = plane(480, 480, [-2.75, 2.75], [-2.75, 2.75]), Pt = q => [p.X(q[0]), p.Y(q[1])], seen = [0, 0, 0, 0, 0, 0], lit = D4.map(() => 0), poly = [0, 0, 0, 0, 0, 0]; let o = '', litc = C.o, halo = null, hop = 1;
  const g1 = step ? 1 : go(u, 0.12, 0.2), first = k => { const y = mul(act(D4[k]), REP[0]).map(Math.round); return y; };
  if (step === 0) { D4.forEach((g, k) => { lit[k] = go(u, 0.4 + 0.026 * k, 0.43 + 0.026 * k); }); poly[0] = go(u, 0.62, 0.7); halo = REP[0]; hop = go(u, 0.32, 0.37); }
  else if (step === 1) { seen[0] = 1; poly[0] = 1; seen[1] = go(u, 0.2, 0.26); seen[2] = go(u, 0.38, 0.43); poly[1] = go(u, 0.24, 0.3); for (let k = 3; k < 6; k++) seen[k] = poly[k] = go(u, 0.56 + 0.05 * (k - 3), 0.63 + 0.05 * (k - 3)); halo = mid(mid(REP[0], REP[1], go(u, 0.02, 0.08)), REP[2], go(u, 0.36, 0.42)); hop = 1 - go(u, 0.55, 0.6); }
  else { seen.fill(1); poly.fill(1); litc = C.g; halo = u < 0.5 ? REP[0] : mid(REP[1], REP[2], go(u, 0.8, 0.85)); if (u < 0.6 && u >= 0.5) halo = mid(REP[0], REP[1], go(u, 0.53, 0.58)); hop = go(u, 0.04, 0.1); lit[0] = go(u, 0.36, 0.42); lit[4] = go(u, 0.68, 0.73); [1, 2, 3, 5, 6, 7].forEach(k => { lit[k] = go(u, 0.85, 0.9); }); }
  const mir = step === 2 ? [4, 5, 6, 7].map(k => lit[k]) : [0, 0, 0, 0];
  o += grid(p, 1, '#1c2233', false); mir.forEach((a, k) => { if (a > 0) o += fade(mirror([240, 240], k % 2 ? 228 : 322, k, C.g, 3), a * (k && u < 0.8 ? 0 : 1)); });
  poly.forEach((a, k) => { if (a > 0 && k !== 2) o += area(p, ORB[k], 'none', `stroke="${OC[k]}" stroke-width="2.5" stroke-opacity="${n2(0.6 * a)}"`); });
  if (step === 0) D4.forEach((g, k) => { if (k && lit[k] > 0) o += arrow(PX, ...Pt(REP[0]), ...mid(Pt(REP[0]), Pt(first(k)), lit[k] * (1 - 15 / Math.hypot(...add(Pt(first(k)), Pt(REP[0]), -1)))), C.o, 3, 0.75 * (1 - go(u, 0.82, 0.9) * 0.75)); });
  if (step === 1) ORB[1].forEach((q, i) => { const a = go(u, 0.1 + 0.04 * i, 0.15 + 0.04 * i); if (q[0] !== 1 || q[1] !== 1) o += a > 0 ? arrow(PX, ...Pt([1, 1]), ...mid(Pt([1, 1]), Pt(q), a * (1 - 15 / Math.hypot(...add(Pt(q), Pt([1, 1]), -1)))), C.b, 3, 0.75 * (1 - go(u, 0.34, 0.4))) : ''; });
  for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) {
    const k = whose([x, y]), hit = step === 0 && D4.some((g, i) => lit[i] >= 1 && first(i)[0] === x && first(i)[1] === y) || step === 1 && k === 1 && seen[1] > 0;
    o += fade(dot(p, x, y, hit || seen[k] > 0.5 ? OC[k] : '#5b6379', hit || seen[k] > 0.5 ? 12 : 8, ''), g1);
  }
  if (hop > 0) o += fade(rim(Pt(halo), 21, C.ink, 4) + mth(Pt(halo)[0] + (step > 1 && u > 0.8 ? 46 : 33), Pt(halo)[1] - (step > 1 && u > 0.8 ? 12 : 14), '/x/', C.ink, 28), hop);
  const ic = D4.map((g, k) => { const c = [41 + 80.8 * k, 46]; return icon(c, g, 24) + (lit[k] > 0 ? fade(box(c[0] - 38, 4, 76, 104, step === 2 ? DK[0] : DK[1], litc, 2.5, 12, 'fill-opacity="0.75"') + icon(c, g, 24, C.ink), lit[k]) : ''); }).join('');
  const on = [step ? 1 : go(u, 0.86, 0.92), step > 1 ? 1 : step ? go(u, 0.26, 0.32) : 0, step > 1 ? 1 : step ? go(u, 0.42, 0.48) : 0], st = step < 2 ? [0, 0, 0] : [go(u, 0.42, 0.48), go(u, 0.74, 0.8), go(u, 0.89, 0.94)]; let t = '';
  [[8, 1], [4, 2], [1, 8]].forEach(([a, b], i) => { const x = 108 + 216 * i; t += fade(box(x - 104, 2, 208, 126, '#161b29', OC[i], 2) + mth(x, 36, '/x/ = ' + ['(2, 1)', '(1, 1)', '(0, 0)'][i], OC[i], 23) + mth(x, 74, `|Orb(/x/)| = ${a}`, C.ink, 25), on[i]) + fade(mth(x, 112, `|Stab(/x/)| = ${b}`, C.g, 25), st[i]); });
  figs(root, svg(480, 480, o), svg(648, 112, ic, null), svg(648, 130, t, null));
}

function drawThm(root, step, u) {
  // left: D4 in cosets of the stabiliser of corner 1; right: the corner to which each coset sends x
  const Y = [48, 126, 204, 282], Q = [844, 165], h = 102, at = (a, b) => step ? 1 : go(u, a, b), t2 = step > 1 ? 1 : 0, NM = ['Stab(/x/)', '/r/ Stab(/x/)', '/r/^{2} Stab(/x/)', '/r/^{3} Stab(/x/)'], P = k => cor(Q, h, k + 1);
  const row = [at(0.42, 0.48), at(0.86, 0.92), step > 1 ? 1 : step ? go(u, 0.26, 0.32) : 0, step > 1 ? 1 : step ? go(u, 0.42, 0.48) : 0], got = [at(0.42, 0.48), at(0.78, 0.84), step > 1 ? 1 : step ? go(u, 0.34, 0.39) : 0, step > 1 ? 1 : step ? go(u, 0.5, 0.55) : 0];
  let o = box(8, 4, 508, 322) + box(532, 4, 628, 322) + mth(34, 40, '/D/_{4}', C.ink2, 28, 'start') + fade(sqr(Q, h, '#39415f', 3), at(0.18, 0.23));
  Y.forEach((y, k) => { o += fade(box(110, y - 33, 394, 66, DK[k], CC[k], 1.8, 16, 'fill-opacity="0.45"') + mth(400, y + 9, NM[k], CC[k], 25), row[k]); });
  D4.forEach(([a, b]) => { const on = step ? row[a] : a === 0 ? at(b ? 0.38 : 0.31, b ? 0.42 : 0.35) : a === 1 ? at(b ? 0.77 : 0.67, b ? 0.81 : 0.71) : 0; o += disc([b ? 252 : 168, Y[a]], dname([a, b]), on > 0.5 ? a : -1, { r: 27, size: 24, wd: on > 0.5 ? 3.5 : 2 }); });
  // the elements at work: s flips about the diagonal, r turns, r s flips about the vertical line
  if (!step) { const ds = during(u, 0.36, 0.48), dv = during(u, 0.76, 0.9); o += fade(mirror(Q, 176, 0, C.g, 3), ds) + fade(mirror(Q, 145, 1, C.o, 3), dv) + fade(arc(Q, 148, 52, 45 + 83 * go(u, 0.66, 0.75), C.o, 4), during(u, 0.66, 0.77)); }
  for (let k = 0; k < 4; k++) {
    const y = P(k), f = got[k], fl = step === 1 && k > 1 ? go(u, 0.27 + 0.16 * (k - 2), 0.38 + 0.16 * (k - 2)) : 0;
    if (fl > 0 && fl < 1) o += flat(box(lerp(400, y[0], fl) - 80, lerp(Y[k], y[1], fl) - 26, 160, 52, DK[k], CC[k], 2.5, 26) + mth(lerp(400, y[0], fl), lerp(Y[k], y[1], fl) + 8, NM[k], C.ink, 23));
    o += fade(disc(y, String(k + 1), f > 0.5 ? k : -1, { r: 30, size: 26, wd: f > 0.5 ? 4 : 2 }), at(0.18, 0.23));
    const L = ['/e/ · /x/ = /s/ · /x/', '/r/ · /x/ = /rs/ · /x/', '/r/^{2} · /x/ = /r/^{2}/s/ · /x/', '/r/^{3} · /x/ = /r/^{3}/s/ · /x/'][k], ln = k === 0 || k === 3 ? [y[0] + 50, 'start'] : [y[0] - 50, 'end']; o += k === 0 && !step ? fade(mth(ln[0], y[1] + 8, '/x/', C.ink, 27, 'start'), go(u, 0.2, 0.25) * (1 - go(u, 0.42, 0.46))) + fade(mth(ln[0], y[1] + 8, L, CC[0], 23, 'start'), go(u, 0.44, 0.49)) : fade(mth(ln[0], y[1] + 8, L, CC[k], 23, ln[1]), k === 1 ? at(0.8, 0.85) : f);
    if (step === 1) { const z = during(u, 0.75 + 0.055 * k, 0.81 + 0.055 * k); o += fade(rim(y, 39, '#ffffff', 4) + box(103, Y[k] - 39, 408, 78, 'none', '#ffffff', 3.5, 20), z); }
  }
  if (!step) {   // the place of x: carried round by r, straight across by r s
    const m1 = go(u, 0.66, 0.75), bk = go(u, 0.76, 0.765), m2 = go(u, 0.77, 0.84), ask = during(u, 0.5, 0.66), z = bk > 0 ? mid(P(0), P(1), m2) : polar(Q, h * Math.SQRT2, 45 + 90 * m1);
    o += fade(rim(P(1), 40 + 4 * Math.sin(u * 60), C.ink2, 3, DASH), ask) + fade(rim(z, 39, C.ink, 4), go(u, 0.2, 0.25));
  } else if (step === 1 && u < 0.05) o += fade(rim(P(1), 39, C.ink, 4), 1 - go(u, 0, 0.05));
  const cnt = step > 1 ? go(u, 0.6, 0.66) : 0, c4 = step > 1 ? go(u, 0.68, 0.73) : 0; o += fade(mth(Q[0], Q[1] - 6, 'Orb(/x/)', C.ink2, 26), step > 1 ? go(u, 0.3, 0.36) : 0) + fade(mth(Q[0], Q[1] + 34, '4 points', C.ink, 27), cnt) + fade(mth(34, 176, '4 × 2', C.ink, 27, 'start'), c4) + fade(mth(34, 208, '= 8', C.ink, 27, 'start'), c4);
  put(root, '.fig', svg(1168, 330, o, null));
}

function drawCube(root, step, u) {
  const az = 28 * RAD, el = 24 * RAD, S = space(280, 262, 128, az, el), rx = d => rot3([1, 0, 0], d), rz = d => rot3([0, 0, 1], d), ry = d => rot3([0, 1, 0], d); let M = rot3([0, 0, 1], 0), o = '';
  if (step < 1) {
    // the marked face goes from the top to the front, round the sides and to the bottom, and back to the top
    const t = [0.25, 0.3, 0.35, 0.4, 0.45].map(a => go(u, a, a + 0.045)), bk = go(u, 0.54, 0.6), q = [0.63, 0.69, 0.75].map(a => go(u, a, a + 0.05)), turn = 90 * (q[0] + q[1] + q[2]), ax = go(u, 0.6, 0.65);
    [rx(90 * t[0]), rz(90 * t[1]), rz(90 * t[2]), rz(90 * t[3]), ry(-90 * t[4]), ry(-180 * bk)].forEach(m => { M = matmul(m, M); });
    if (bk >= 1) M = rz(turn);
    const seen = [go(u, 0.02, 0.06), ...t], been = [0, 1, 2, 3, 4, 5], ghost = 1 - go(u, 0.6, 0.65);
    const A = [S([0, 0, 1.75]), S([0, 0, 1]), S([0, 0, -1]), S([0, 0, -1.6])];
    if (ax > 0) o += fade(line(PX, ...A[2], ...A[3], C.g, 5) + line(PX, ...A[1], ...A[2], C.g, 3, DASH), ax);
    o += cube(S, M, az, el, i => i === 0 ? [C.o, 0.85] : ['#2b3350', 0.42]);
    if (ghost > 0) o += fade(been.map(i => seen[i] >= 1 || !i ? dot(PX, ...S(FACE[i].n), C.o, 9, `stroke="#fff" stroke-width="2.5"`) : '').join(''), ghost);
    if (ax > 0) o += fade(line(PX, ...A[0], ...A[1], C.g, 5) + arc([A[0][0], A[0][1] + 26], 0, 0, 0, C.g), ax);
    const n = 1 + t.filter(x => x >= 1).length; o += fade(mth(28, 48, `places: ${n}`, C.o, 27, 'start'), during(u, 0.23, 0.6)) + fade(mth(28, 48, 'turn: ' + ['0°', '90°', '180°', '270°'][Math.round(turn / 90)], C.g, 27, 'start'), ax);
  } else {
    const a1 = go(u, 0.17, 0.27), a2 = go(u, 0.29, 0.33), a3 = go(u, 0.34, 0.43), ax = go(u, 0.5, 0.56), q = [0.58, 0.68].map(a => go(u, a, a + 0.07)), d = [1, -1, 1], back = go(u, 0.44, 0.49), V = COR.flatMap(([x, y]) => [[x, y, 1], [x, y, -1]]);
    // corner (1, -1, 1) runs round the top, drops to the bottom, runs round it, and comes back
    if (u < 0.44) M = matmul(rz(270 * a3), matmul(rx(90 * a2), rz(270 * a1))); else if (u < 0.5) M = matmul(matmul(rz(270 * (1 - back)), rx(90 * (1 - back))), rz(270 * (1 - back)));
    if (u >= 0.5) M = rot3(d, 120 * (q[0] + q[1]));
    const now = app(M, d), path1 = [[d, 0]]; let hit = V.filter(v => { if (v.every((x, i) => x === d[i])) return true; for (let i = 0; i <= 60; i++) { const w = lerp(0.17, Math.min(u, 0.44), i / 60), b1 = go(w, 0.17, 0.27), b2 = go(w, 0.29, 0.33), b3 = go(w, 0.34, 0.43), z = app(matmul(rz(270 * b3), matmul(rx(90 * b2), rz(270 * b1))), d); if (u > 0.17 && Math.hypot(...add(z, v, -1)) < 0.25) return true; } return false; });
    const A = [scl(d, 1.5), d, scl(d, -1), scl(d, -1.45)].map(S), gh = 1 - go(u, 0.5, 0.55);
    if (ax > 0) o += fade(line(PX, ...A[2], ...A[3], C.g, 5) + line(PX, ...A[1], ...A[2], C.g, 3, DASH), ax);
    if (u < 0.06) o += fade(line(PX, ...S([0, 0, -1]), ...S([0, 0, -1.6]), C.g, 5) + line(PX, ...S([0, 0, 1]), ...S([0, 0, -1]), C.g, 3, DASH), 1 - go(u, 0, 0.06));
    const f0 = 1 - go(u, 0.02, 0.1); o += cube(S, u < 0.12 ? rz(0) : M, az, el, i => i === 0 && f0 > 0 ? [C.o, 0.85 * f0] : ['#2b3350', 0.42]);
    if (u < 0.06) o += fade(line(PX, ...S([0, 0, 1.75]), ...S([0, 0, 1]), C.g, 5) + mth(28, 48, 'turn: 270°', C.g, 27, 'start'), 1 - go(u, 0, 0.06));
    if (gh > 0) o += fade(hit.map(v => rim(S(v), 15, C.o, 3.5)).join(''), gh * go(u, 0.02, 0.06));
    if (ax > 0) o += fade(line(PX, ...A[0], ...A[1], C.g, 5), ax);
    o += fade(dot(PX, ...S(now), C.o, 13, `stroke="#fff" stroke-width="2.5"`), go(u, 0.02, 0.06));
    if (ax > 0) { const e = [[-1, -1, 1], [1, 1, 1], [1, -1, -1]]; o += fade(e.map((v, i) => { const z = S(app(M, v)); return dot(PX, ...z, C.b, 9, ''); }).join(''), ax); }
    o += fade(mth(28, 48, `places: ${hit.length}`, C.o, 27, 'start'), during(u, 0.18, 0.5)) + fade(mth(28, 48, 'turn: ' + ['0°', '120°', '240°'][Math.round(q[0] + q[1])], C.g, 27, 'start'), ax);
  }
  put(root, '.fig', svg(560, 500, o));
}

// ---- the 16 colourings of the corners of a square, sorted into the six orbits of the rotations ----
const ORB16 = [['0000'], ['1111'], ['1000', '0100', '0010', '0001'], ['0111', '1011', '1101', '1110'], ['1100', '0110', '0011', '1001'], ['1010', '0101']], COL16 = ORB16.flat(), turned = (s, k) => [0, 1, 2, 3].map(i => s[(i - k + 4) % 4]).join('');
const OX = (() => { const x = []; let p = 96; ORB16.forEach(o => { o.forEach(() => { x.push(p); p += 58; }); p += 10; }); return x; })();
const tile = (c, h, s, r, a = 0, op = 1) => { let o = sqr(c, h, C.ink3, h > 40 ? 3 : 1.8); const M = rot(a * RAD); [...s].forEach((x, k) => { const z = mul(M, COR[k]); o += dot(PX, c[0] + h * z[0], c[1] - h * z[1], WB[+x], r, `stroke="${C.ink2}" stroke-width="${h > 40 ? 3 : 1.8}"`); }); return fade(o, op); };
function drawBurnside(root, step, u) {
  const y0 = 36, RY = [104, 152, 200, 248], bin = COL16.map((s, i) => [parseInt(s, 2), i]).sort((a, b) => a[0] - b[0]).map(q => q[1]), slot = COL16.map((_, i) => 96 + 61.5 * bin.indexOf(i)); let o = '';
  const sort = step ? 1 : go(u, 0.74, 0.84), ob = step ? 1 : go(u, 0.86, 0.94), xs = COL16.map((_, i) => lerp(slot[i], OX[i], sort) + 24);
  // boxes around the orbits
  let k = 0; const span = ORB16.map(q => { const a = OX[k], b = OX[k + q.length - 1] + 48; k += q.length; return [a - 4, b + 4]; }), low = step ? 1 : 0, cn = step === 2 ? [go(u, 0.7, 0.74), go(u, 0.74, 0.78), go(u, 0.36, 0.42), go(u, 0.4, 0.46), go(u, 0.44, 0.5), go(u, 0.56, 0.62)] : step > 2 ? [1, 1, 1, 1, 1, 1] : [0, 0, 0, 0, 0, 0];
  span.forEach(([a, b], i) => { o += fade(box(a, 6, b - a, lerp(60, 268, step === 1 ? go(u, 0, 0.08) : low), DK[1], C.o, 2, 12, 'fill-opacity="0.28"'), ob); });
  if (step === 1 && u < 0.05) o += fade(tile([440, 210], 58, '1000', 17) + tile([728, 210], 58, '0100', 17) + arc([584, 236], 46, 160, 30, C.ink2, 5) + mth(584, 174, '/r/', C.ink, 30) + text(584, 324, 'one orbit, so they count as the same', C.o, 23), 1 - seg(u, 0, 0.04));
  if (step) {
    const w = step > 1 ? [1, 1, 1, 1] : [go(u, 0.27, 0.42), go(u, 0.47, 0.54), go(u, 0.7, 0.78), go(u, 0.57, 0.64)], nm = step > 1 ? 1 : go(u, 0.04, 0.12), sum = [16, 2, 4, 2];
    RY.forEach((y, g) => {
      o += fade(mth(50, y + 9, dname([g, 0]), C.ink, 27), nm) + fade(line(PX, 90, y + 24, 1070, y + 24, '#2a3146', 1), nm);
      COL16.forEach((s, i) => { const fx = turned(s, g) === s; o += fade(dot(PX, xs[i], y, '#333b52', 4, ''), nm); if (fx) o += fade(dot(PX, xs[i], y, C.g, 13, ''), g ? w[g] : clamp(w[0] * 18 - i)); });
      o += fade(mth(1118, y + 9, String(sum[g]), C.g, 28), step > 1 ? 1 : go(w[g], 0.7, 1)); });
    o += fade(line(PX, 1088, 275, 1148, 275, C.ink2, 2.5) + mth(1118, 306, '24', C.g, 30), step > 1 ? 1 : go(u, 0.85, 0.91));
    if (step === 2) { const hl = (i, f) => fade(box(xs[i] - 27, 4, 54, 272, 'none', '#ffffff', 3.5, 12), f); o += hl(2, during(u, 0.19, 0.33)); }
    span.forEach(([a, b], i) => { o += fade(mth((a + b) / 2, 306, '4', C.g, 28), cn[i]); });
    if (step > 2) { const f = i => go(u, 0.83 + 0.022 * i, 0.86 + 0.022 * i); span.forEach(([a, b], i) => { o += fade(box((a + b) / 2 - 16, 322, 32, 32, C.o, C.o, 1, 16) + flat(text((a + b) / 2, 345, String(i + 1), '#0f121a', 21, 'middle', 'font-weight="700"')), f(i)); }); }
  } else {
    // one square is coloured at the corners; then a rotation turns one colouring into another
    const c0 = [584, 200], big = 1 - go(u, 0.44, 0.5), pick = '1100', nk = [0.13, 0.16, 0.19, 0.22].map(a => go(u, a, a + 0.03)), tw = go(u, 0.48, 0.54), a = go(u, 0.58, 0.7);
    if (big > 0) o += fade(sqr(c0, 76, C.ink3, 3) + [...pick].map((x, k) => { const q = cor(c0, 76, k + 1); return dot(PX, ...q, nk[k] > 0.5 ? WB[+x] : GREY, 22, `stroke="${C.ink2}" stroke-width="3"`); }).join(''), big * go(u, 0.02, 0.07));
    if (tw > 0) o += fade(tile([440, 210], 58, '1000', 17) + tile([728, 210], 58, '1000', 17, 90 * a) + arc([584, 236], 46, 160, 30, C.ink2, 5) + mth(584, 174, '/r/', C.ink, 30), tw) + fade(text(584, 324, 'one orbit, so they count as the same', C.o, 23), go(u, 0.72, 0.78));
  }
  COL16.forEach((s, i) => { o += tile([xs[i], y0], 15, s, 7.5, 0, step ? 1 : go(u, 0.29 + 0.009 * bin.indexOf(i), 0.31 + 0.009 * bin.indexOf(i))); });
  put(root, '.fig', svg(1168, 360, o, null));
}

const CY = [C.acc, '#5cc8d8', C.y, C.r, C.b, C.o];                             // colours of the cycles of places
/** The cycles of the rotation by k of n places, each drawn as a closed path through its places. */
function cycles(c, R, n, k, wd = 4, rb = 9, op = 1) {
  let o = ''; const seen = new Set(); let m = 0;
  for (let i = 0; i < n; i++) if (!seen.has(i)) { const q = []; let j = i; do { seen.add(j); q.push(place(c, R, j, n)); j = (j + k) % n; } while (j !== i); if (q.length > 1) o += path(PX, [...q, q[0]], CY[m], wd); o += q.map(z => dot(PX, ...z, CY[m], rb, '')).join(''); m++; }
  return fade(o, op);
}
function drawNecklace(root, step, u) {
  let o = '';
  if (step === 0) {
    const c = [240, 206], R = 128, two = go(u, 0.37, 0.46), cy = go(u, 0.49, 0.57), same = go(u, 0.62, 0.7), again = go(u, 0.72, 0.8), A = [0, 1, 1, 2, 0, 2], pal = u < 0.32 ? [...A.keys()].map(k => go(u, 0.13 + 0.03 * k, 0.15 + 0.03 * k) > 0.5 ? BEAD[A[k]] : GREY) : A.map(k => BEAD[k]);
    o += rim(c, R, C.ink3, 4) + fade(cycles(c, R, 6, 2, 5, 0), cy);
    const cols = pal.map((x, k) => same > 0.5 ? BEAD[(k % 2) * 2] : x), t = same > 0.5 ? 2 * again : 2 * two; o += neck(c, R, cols, t, 27, 'none');
    for (let k = 0; k < 6; k++) { const q = place(c, R + 50, k, 6); o += text(q[0], q[1] + 8, String(k + 1), C.ink2, 23); }
    const t2 = Math.max(two, 0); o += fade(arc(c, R - 48, 94, 94 + 112 * t2, C.ink, 4), during(u, 0.36, 0.5)) + fade(arc(c, R - 48, 94, 94 + 112 * again, C.ink, 4), go(u, 0.71, 0.74));
    o += fade(mth(c[0], c[1] + 10, '/ρ/^{2}', C.ink, 32), go(u, 0.36, 0.4));
    for (let i = 0; i < 9; i++) { const f = go(u, 0.83 + 0.014 * i, 0.86 + 0.014 * i), a = i % 3, b = (i - a) / 3; o += neck([700 + 170 * a, 72 + 134 * b], 42, [0, 1, 2, 3, 4, 5].map(k => BEAD[k % 2 ? b : a]), 0, 12, C.ink3, f); }
  } else if (step === 1) {
    const X = i => 98 + 194 * i, nc = [6, 1, 2, 3, 2, 1], fx = ['729', '3', '9', '27', '9', '3'], rho = ['/e/', '/ρ/', '/ρ/^{2}', '/ρ/^{3}', '/ρ/^{4}', '/ρ/^{5}'];
    for (let i = 0; i < 6; i++) { const a = go(u, 0.04 + 0.034 * i, 0.08 + 0.034 * i), f = go(u, 0.34 + 0.035 * i, 0.38 + 0.035 * i); o += fade(box(X(i) - 88, 4, 176, 306) + rim([X(i), 128], 56, '#39415f', 2.5) + cycles([X(i), 128], 56, 6, i, 4, 9) + mth(X(i), 42, rho[i], C.ink, 28) + text(X(i), 228, nc[i] + (nc[i] > 1 ? ' cycles' : ' cycle'), C.ink2, 23), a) + fade(mth(X(i), 280, `3^{${nc[i]}} = ${fx[i]}`, C.g, 27), f); }
  } else {
    const rows = [['011111', 6], ['001001', 3], ['020202', 2], ['000000', 1]], R = 25, T0 = [0.05, 0.6, 0.55, 0.41]; o += box(4, 4, 640, 318);
    rows.forEach(([s, n], i) => { const y = 44 + 79 * i, a = go(u, T0[i], T0[i] + 0.04), t = 6 * go(u, 0.44, 0.58); let r = text(120, y + 8, `orbit of ${n}`, C.o, 22); for (let k = 0; k < n; k++) r += neck([228 + 70 * k, y], R, [0, 1, 2, 3, 4, 5].map(j => BEAD[+s[(j - k + 6) % 6]]), i < 3 ? 0 : t, 7.5, C.ink3, i ? 1 : go(u, 0.06 + 0.025 * k, 0.09 + 0.025 * k)); o += fade(r, a); });
    const f = go(u, 0.7, 0.75), fl = go(u, 0.76, 0.9);
    let z = box(664, 4, 500, 318);
    // a flip about the vertical axis through places 1 and 4, and one about the horizontal axis between the places
    [[784, 90, [0, 1, 2, 0, 2, 1]], [1040, 0, [1, 2, 2, 1, 0, 0]]].forEach(([x, ax, s], i) => { const c = [x, 122], cs = Math.cos(Math.PI * fl); z += line(PX, ...polar(c, 104, ax), ...polar(c, 104, ax + 180), C.g, 3, DASH) + rim(c, 66, C.ink3, 2.5); s.forEach((b, k) => { const q = place([0, 0], 66, k, 6); z += dot(PX, c[0] + q[0] * (ax ? cs : 1), c[1] + q[1] * (ax ? 1 : cs), BEAD[b], 15, ''); }); z += text(x, 262, '3 such flips', C.ink2, 22) + mth(x, 300, i ? '3^{3} = 27 each' : '3^{4} = 81 each', C.g, 25); });
    o += fade(z, f);
  }
  put(root, '.fig', svg(1168, step ? 326 : 412, o, step ? null : undefined));
}

const FSH = [[-0.42, -0.62], [-0.42, 0.62], [0.5, 0.62], [0.5, 0.34], [-0.12, 0.34], [-0.12, 0.1], [0.32, 0.1], [0.32, -0.16], [-0.12, -0.16], [-0.12, -0.62]];
const CLS = [[[0, 0]], [[2, 0]], [[1, 0], [3, 0]], [[0, 1], [2, 1]], [[1, 1], [3, 1]]];
const P2s = [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]].map(q => `(${q.join(' ')})`);
const S4 = [['/e/'], ['(1 2)(3 4)', '(1 3)(2 4)', '(1 4)(2 3)'], P2s, ['(1 2 3 4)', '(1 2 4 3)', '(1 3 2 4)', '(1 3 4 2)', '(1 4 2 3)', '(1 4 3 2)'], ['(1 2 3)', '(1 3 2)', '(1 2 4)', '(1 4 2)', '(1 3 4)', '(1 4 3)', '(2 3 4)', '(2 4 3)']];
function drawConj(root, step, u) {
  let o = '';
  if (step < 1) {
    const X = [112, 426, 740, 1054], y = 140, h = 88, s1 = go(u, 0.45, 0.5), s2 = go(u, 0.5, 0.55), s3 = go(u, 0.56, 0.61), tm = go(u, 0.63, 0.74), F = (c, M, col = C.acc) => area(PX, FSH.map(q => { const z = mul(M, q); return [c[0] + h * z[0], c[1] - h * z[1]]; }), col, 'fill-opacity="0.85"');
    const M1 = t => rot(-90 * RAD * t), S = act([0, 1]), M2 = t => matmul(act([0, 1], t), M1(1)), M3 = t => matmul(rot(90 * RAD * t), matmul(S, M1(1))), st = [go(u, 0.03, 0.09), s1, s2, s3], ms = go(u, 0.33, 0.4);
    X.forEach((x, i) => { o += fade(sqr([x, y], h, '#4a5268', 2.5), i ? Math.max(go(st[i], 0, 0.3), i === 2 ? ms : 0) : st[0]); });
    o += fade(F([X[0], y], I2), st[0]) + (s1 > 0 ? F([lerp(X[0], X[1], s1), y], M1(s1)) : '') + (s2 > 0 ? F([lerp(X[1], X[2], s2), y], M2(s2)) : '') + (s3 > 0 ? F([lerp(X[2], X[3], s3), y], M3(s3)) : '');
    ['/r/^{−1}', '/s/', '/r/'].forEach((s, i) => { o += fade(arrow(PX, X[i] + h + 18, y, X[i + 1] - h - 18, y, i === 1 ? C.b : C.ink2, 5) + mth((X[i] + X[i + 1]) / 2, y - 22, s, i === 1 ? C.b : C.ink, 30), st[i + 1]); });
    o += fade(mirror([X[2], y], 142, 0, C.b, 4), Math.max(0, ms)) + fade(mth(X[2] + 112, y - 96, '/s/', C.b, 27), ms);
    // the mirror of s, turned by r
    if (tm > 0) { const L = 142, a = 45 + 90 * tm, ln = (x, op) => fade(line(PX, ...polar([x, y], L, a), ...polar([x, y], L, a + 180), C.o, 4, DASH), op); o += ln(X[3], 1) + ln(X[0], go(u, 0.72, 0.77)); }
    const w = go(u, 0.72, 0.79); if (w > 0) { const q = [], f = t => [lerp(X[0], X[3], t), 244 + 4 * 62 * t * (1 - t)]; for (let i = 0; i <= 50; i++) q.push(f(w * i / 50)); const e = q[50], d = unit(add(e, q[48], -1)); o += path(PX, q.slice(0, 50), C.o, 4.5) + area(PX, [add(e, d, 6), add(add(e, d, -12), [-d[1], d[0]], 8), add(add(e, d, -12), [d[1], -d[0]], 8)], C.o) + fade(mth(583, 350, '/rsr/^{−1} = /r/^{2}/s/', C.o, 30), go(u, 0.74, 0.8)); }
    put(root, '.fig', svg(1168, 372, o, null)); return;
  }
  // the five classes of D4, and below them the centraliser of s, or the classes of S4
  const h = 33, y = 62, grp = step > 1 ? 1 : go(u, 0.24, 0.33), W = [120, 120, 212, 212, 212], cen = step > 1 ? 1 : go(u, 0.76, 0.82), ct = step > 1 ? 1 - go(u, 0, 0.04) : go(u, 0.42, 0.5); let x = 126, n = 0;
  const pos = CLS.map((c, i) => { const a = x; x += W[i] + 22; return [a, W[i], c.map((_, j) => a + W[i] * (j + 0.5) / c.length)]; });
  pos.forEach(([a, w], i) => { o += fade(box(a, 4, w, 150, i < 2 && cen > 0.5 ? DK[0] : DK[1], i < 2 && cen > 0.5 ? C.g : C.o, 2.2, 14, 'fill-opacity="0.4"'), grp); });
  CLS.forEach((c, i) => c.forEach((g, j) => { const q = [lerp(118 + 133 * n, pos[i][2][j], grp), y]; n++; const inC = g[0] % 2 === 0; if (inC && ct > 0) o += fade(box(q[0] - 47, 11, 94, 136, 'none', C.g, 4, 12), ct); o += icon(q, g, h * 0.86, C.ink); }));
  const eq = step > 1 ? go(u, 0.38, 0.43) : 0; pos.forEach(([a, w], i) => { if (!(step > 1)) o += fade(mth(a + w / 2, 194, String(CLS[i].length), C.o, 28), grp * (step > 1 ? 1 - eq : 1)); });
  const t1 = step > 1 ? 1 : u; if (step === 1 || u < 0.05) o += fade(fade(mth(584, 252, '/x/ = /s/ :   /C/(/s/) = {/e/, /r/^{2}, /s/, /r/^{2}/s/}', C.g, 28), step > 1 ? 1 : ct) + fade(mth(584, 304, '|cl(/s/)| = 8 / 4 = 2'.replace(' / ', ' &#47; '), C.o, 28), go(t1, 0.56, 0.62)) + fade(mth(584, 366, '/Z/(/D/_{4}) = {/e/, /r/^{2}}', C.g, 28), go(t1, 0.8, 0.86)), step > 1 ? 1 - go(u, 0, 0.05) : 1);
  if (step > 1) {
    const old = 1 - eq, sg = pos.map(([a, w]) => a + w / 2); o += fade(sg.map((q, i) => mth(q, 194, String(CLS[i].length), C.o, 28)).join(''), old);
    o += fade(mth(70, 194, '8  =', C.ink, 29) + mth((sg[0] + sg[1]) / 2, 194, '2', C.g, 30) + [2, 3, 4].map(i => mth(sg[i], 194, '2', C.o, 30) + mth(pos[i][0] - 11, 194, '+', C.ink, 28)).join(''), eq);
    const cw = 104, gp = 6; let X0 = 100; S4.forEach((c, i) => { const nc = Math.ceil(c.length / 3), f = go(u, 0.61 + 0.035 * i, 0.66 + 0.035 * i), w = nc * cw + (nc - 1) * gp; o += fade(c.map((s, j) => { const X = X0 + Math.floor(j / 3) * (cw + gp), Y = 236 + (j % 3) * 42; return box(X, Y, cw, 36, i ? DK[1] : DK[0], i ? C.o : C.g, 1.6, 9) + flat(mth(X + cw / 2, Y + 25, s, C.ink, 20)); }).join('') + mth(X0 + w / 2, 394, String(c.length), i ? C.o : C.g, 30) + (i ? mth(X0 - 11, 394, '+', C.ink, 28) : mth(X0 - 40, 394, '24  =', C.ink, 29)), f); X0 += w + 22; });
  }
  put(root, '.fig', svg(1168, 404, o, null));
}

function drawPgroup(root, step, u) {
  // 27 elements, one column for each class of three; the first column is the centre
  const X = i => 92 + 122 * i + (i ? 8 : 0), Y = [68, 130, 192], cl = i => go(u, 0.38 + 0.02 * i, 0.42 + 0.02 * i), z = go(u, 0.6, 0.66), e = go(u, 0.81, 0.86); let o = '';
  for (let i = 0; i < 9; i++) {
    const a = i ? cl(i) : z; o += fade(box(X(i) - 46, 32, 92, 196, i ? DK[1] : DK[0], i ? C.o : C.g, 2.4, 18, 'fill-opacity="0.45"') + mth(X(i), 262, '3', i ? C.o : C.g, 29) + (i > 1 ? mth((X(i) + X(i - 1)) / 2, 262, '+', C.ink2, 26) : ''), a) + (i === 1 ? fade(mth((X(1) + X(0)) / 2, 262, '+', C.ink2, 26), z) : '');
    Y.forEach((y, j) => { const f = go(u, 0.15 + 0.012 * i, 0.18 + 0.012 * i); o += fade(disc([X(i), y], i ? '' : ['/e/', '/z/', '/z/^{2}'][j], a > 0.5 ? (i ? 1 : 0) : -1, { r: 24, size: 23, wd: a > 0.5 ? 3 : 2, ink: i || z > 0.5 ? C.ink : 'none' }), f); });
  }
  o += fade(mth(X(0), 21, '/Z/(/G/)', C.g, 26), z) + fade(rim([X(0), Y[0]], 33, '#ffffff', 4), e) + fade(text(660, 20, 'an example of order 27, with p = 3', C.ink2, 22), go(u, 0.2, 0.26));
  put(root, '.fig', svg(1168, 274, o, null));
}

function drawCauchy(root, step, u) {
  let o = '';
  if (step < 1) {
    const D = [1, 2, 3, 4, 6, 12], ex = ['/e/', '(1 2)(3 4)', '(1 2 3)', 'none', 'none', 'none'], X = i => 110 + 190 * i, a4 = go(u, 0.45, 0.53), pr = go(u, 0.68, 0.76);
    o += fade(mth(24, 40, '|/G/| = 12', C.ink, 29, 'start') + text(190, 40, 'possible orders of an element: the divisors of 12', C.ink2, 23, 'start'), go(u, 0.04, 0.1));
    D.forEach((d, i) => { const p = d === 2 || d === 3, f = go(u, 0.14 + 0.025 * i, 0.18 + 0.025 * i); o += fade(box(X(i) - 80, 68, 160, 92, '#161b29', C.rule, 2) + mth(X(i), 126, String(d), i > 2 ? (a4 > 0.5 ? C.ink3 : C.ink) : C.ink, 40), f) + fade(p ? box(X(i) - 80, 68, 160, 92, DK[0], C.g, 4) + mth(X(i), 126, String(d), C.g, 40).replace('stroke-width="6"', '') : '', pr) + fade(i > 2 ? text(X(i), 200, 'none', C.ink3, 23) : mth(X(i), 200, ex[i], C.ink, 25), a4); });
    o += fade(text(24, 246, 'under each number: an element of this order in A₄, a group of order 12', C.ink2, 22, 'start'), a4) + fade(box(X(1) - 90, 58, 370, 112, 'none', C.g, 2.5, 22, DASH) + text(X(1) + 95, 290, 'primes: in every group of order 12', C.g, 23), pr);
    put(root, '.fig', svg(1168, 304, o, null)); return;
  }
  const c = [196, 168], R = 104, dots = step > 1 ? 1 : go(u, 0.55, 0.7), sh = step > 1 ? 0 : go(u, 0.84, 0.95), lst = step === 1 ? ['(1 2)', '(1 3)', '(1 2 3)'] : u < 0.51 ? ['(1 2)', '(1 3)', '(1 2 3)'] : u < 0.65 ? ['/e/', '/e/', '/e/'] : ['(1 2 3)', '(1 2 3)', '(1 2 3)'], sw = step > 1 ? Math.min(1, Math.abs(u - 0.51) * 40, Math.abs(u - 0.65) * 40) : 1;
  const pl = k => polar(c, R, 90 - 120 * k), t0 = step > 1 && u < 0.51 ? 1 + go(u, 0.02, 0.07) + go(u, 0.09, 0.14) : sh;   // all three shifts of the list
  o += box(4, 4, 384, 326) + rim(c, R, '#39415f', 3) + [0, 1, 2].map(k => arc(c, R, 90 - 120 * k - 36, 90 - 120 * k - 82, C.ink3, 3)).join('');
  const ap = step > 1 ? [1, 1, 1] : [go(u, 0.17, 0.21), go(u, 0.21, 0.25), go(u, 0.37, 0.42)]; [0, 1, 2].forEach(k => { const q = pl(k - t0), fix = step > 1 && u >= 0.51; o += fade(disc(q, lst[k], fix ? 0 : step === 1 && k === 2 && u < 0.52 ? 1 : 2, { r: 45, size: fix && u < 0.65 ? 27 : 21, wd: 3 }), ap[k] * sw); });
  o += fade(mth(c[0], c[1] + 9, 'product /e/', C.ink, 24), step > 1 ? 1 : go(u, 0.25, 0.3));
  // the 36 lists
  const G = step > 1 ? go(u, 0.18, 0.27) : 0, fx = step > 1 ? go(u, 0.34, 0.42) : 0, Xc = i => 446 + 49 * i + (i === 11 ? 22 * G : 0), Yr = [84, 146, 208], e1 = step > 1 ? go(u, 0.52, 0.57) : 0, e2 = step > 1 ? go(u, 0.67, 0.72) : 0;
  o += box(408, 4, 756, 326) + fade(mth(786, 38, 'in the picture: /p/ = 3, /G/ = /S/_{3}', C.ink2, 23), step > 1 ? 1 : go(u, 0.13, 0.18));
  if (step === 1) { const no = 1 - go(u, 0.5, 0.54); o += fade(fade(mth(786, 110, '/g/_{1} :  6 choices', C.b, 28), go(u, 0.18, 0.22)) + fade(mth(786, 166, '/g/_{2} :  6 choices', C.b, 28), go(u, 0.22, 0.26)) + fade(mth(786, 222, '/g/_{3} = (/g/_{1}/g/_{2})^{−1} :  1 choice', C.o, 28), go(u, 0.37, 0.42)), no); }
  o += fade(Array.from({ length: 11 }, (_, i) => box(Xc(i) - 22, 56, 44, 180, DK[2], C.b, 2, 14, 'fill-opacity="0.5"')).join('') + Yr.map(y => box(Xc(11) - 22, y - 22, 44, 44, DK[0], C.g, 2, 14, 'fill-opacity="0.6"')).join(''), G);
  for (let i = 0; i < 12; i++) Yr.forEach((y, j) => { const f = clamp(dots * 14 - i); o += fade(dot(PX, Xc(i), y, i === 11 && G > 0.5 ? C.g : C.b, 12, ''), f); });
  o += fade(Yr.map((y, j) => mth(Xc(11) + 34, y + 7, ['(/e/, /e/, /e/)', '(/g/, /g/, /g/)', '(/g/^{2}, /g/^{2}, /g/^{2})'][j], C.g, 21, 'start')).join(''), fx);
  if (e1 > 0) o += fade(rim([Xc(11), Yr[0]], 19, '#ffffff', 4), e1 * (1 - e2)) + fade(rim([Xc(11), Yr[1]], 19, '#ffffff', 4), e2);
  if (step === 1) o += fade(mth(786, 292, '6 × 6 × 1 = 36 lists', C.ink, 29), go(u, 0.56, 0.62)); else o += fade(mth(786, 292, '36 = 11 × 3 + 3', C.ink, 29), fx) + fade(mth(c[0], 316, '/g/^{3} = /e/', C.g, 26), go(u, 0.83, 0.89));
  put(root, '.fig', svg(1168, 334, o, null));
}

function copies(u) {
  let o = '';
  {
    const f = go(u, 0.16, 0.22), g = go(u, 0.26, 0.33), Q = [584, 212], h = 74, mv = go(u, 0.55, 0.66), on = go(u, 0.41, 0.47), A = [[1, 2, 3, 4], [1, 3, 2, 4], [1, 2, 4, 3]];
    [2, 2, 2, 3].forEach((n, i) => { const x = 470 + 66 * i + (i > 2 ? 34 : 0); o += fade(box(x, 14, 54, 54, i < 3 && g > 0.5 ? DK[0] : GREY, i < 3 && g > 0.5 ? C.g : C.ink3, 2.2, 10) + flat(mth(x + 27, 51, String(n), C.ink, 29)) + (i ? mth(x - (i > 2 ? 23 : 6), 50, i > 2 ? '·' : '', C.ink2, 28) : ''), f); });
    o += fade(mth(450, 51, '24  =', C.ink, 29, 'end'), f) + fade(mth(776, 51, '=  8 · 3', C.g, 29, 'start'), g);
    [0, 1, 2].forEach(i => { const c = [lerp(Q[0], [584, 190, 978][i], i ? mv : 0), Q[1]], perm = A[i], op = i ? (mv > 0 ? 1 : 0) : on; o += fade(box(c[0] - 118, 88, 236, 226, '#161b29', C.g, 2) + sqr(c, h, '#4a5268', 2.5), op); [1, 2, 3, 4].forEach(n => { const from = A[0].indexOf(n), to = perm.indexOf(n), a = mul(I2, COR[from]), b = COR[to], q = mid(a, b, i ? mv : 0); o += fade(disc([c[0] + h * q[0], c[1] - h * q[1]], String(n), n - 1, { r: 25, size: 24 }), op); }); });
    o += fade(arrow(PX, 458, 212, 318, 212, C.ink2, 4.5) + mth(388, 192, '(2 3)', C.ink, 26) + arrow(PX, 710, 212, 850, 212, C.ink2, 4.5) + mth(780, 192, '(3 4)', C.ink, 26), go(u, 0.64, 0.69));
    return o;
  }
}
function drawSylow(root, step, u) {
  if (step < 1) { put(root, '.fig', svg(1168, 320, copies(u), null)); return; }
  let o = '';
  // order 15: the possible numbers of subgroups, and the count of the elements
  const row = (y, s, L, w, a, b) => fade(mth(26, y + 9, s, C.ink, 26, 'start') + L.map(([n, ok], i) => box(222 + 98 * i, y - 34, 84, 68, '#161b29', C.rule, 2) + fade(box(222 + 98 * i, y - 34, 84, 68, ok ? DK[0] : '#2c1a24', ok ? C.g : C.r, 3.5), b) + flat(mth(264 + 98 * i, y + 11, String(n), ok || b < 0.5 ? C.ink : C.r, 32))).join('') + fade(mth(424, y + 9, w, C.ink, 23, 'start'), b), a);
  o += box(4, 4, 616, 312) + fade(mth(312, 50, '|/G/| = 15 = 3 · 5', C.ink, 29), go(u, 0.34, 0.38)) + row(122, '/n/_{5} divides 3', [[1, 1], [3, 0]], 'and is 1, 6, 11, …', go(u, 0.36, 0.4), go(u, 0.43, 0.47)) + row(222, '/n/_{3} divides 5', [[1, 1], [5, 0]], 'and is 1, 4, 7, …', go(u, 0.38, 0.42), go(u, 0.51, 0.55));
  const E = [0, 5, 10, 3, 6, 9, 12, 1, 2, 4, 7, 8, 11, 13, 14], c = [894, 160], cir = go(u, 0.92, 0.98), g0 = i => i === 0 ? [746, 96] : i < 3 ? [746, 96 + 64 * i] : i < 7 ? [746 + 64 * (i - 2), 96] : [842 + 64 * ((i - 7) % 4), 178 + 64 * Math.floor((i - 7) / 4)];
  const P = go(u, 0.54, 0.58), F = go(u, 0.46, 0.5), sev = go(u, 0.63, 0.67), rest = go(u, 0.84, 0.88), all = go(u, 0.36, 0.42); o += box(640, 4, 524, 312);
  o += fade(box(712, 62, 324, 68, DK[2], C.b, 2.4, 22, 'fill-opacity="0.45"'), F * (1 - cir)) + fade(box(712, 62, 68, 196, DK[3], C.acc, 2.4, 22, 'fill-opacity="0.45"'), P * (1 - cir)) + fade(text(1050, 104, 'order 5', C.b, 21, 'start'), F * (1 - cir)) + fade(text(746, 290, 'order 3', C.acc, 21), P * (1 - cir)) + fade(text(938, 290, 'order 15', C.o, 21), rest * (1 - cir));
  o += rim(c, 118, C.rule, cir > 0 ? 3 * cir : 0);
  E.forEach((k, i) => { const q = mid(g0(i), polar(c, 118, 90 - 24 * k), cir), kd = i === 0 ? 0 : i < 3 ? 3 : i < 7 ? 2 : 1, on = i === 0 ? Math.max(P, F) : i < 3 ? P : i < 7 ? F : rest; o += fade(disc(q, i ? '' : '/e/', on > 0.5 ? kd : -1, { r: 21, size: 21, wd: on > 0.5 ? 3 : 2 }), all); });
  o += fade(mth(c[0], c[1] + 10, '/G/ ≅ ' + '<tspan font-family="KaTeX_AMS">Z</tspan>_{15}', C.ink, 28), go(u, 0.95, 0.985)) + fade(mth(666, 44, '1 + 2 + 4 = 7', C.ink, 26, 'start'), sev * (1 - cir)) + fade(mth(1138, 44, '15 − 7 = 8', C.o, 26, 'end'), rest * (1 - cir));
  const x = go(u, 0.3, 0.34); put(root, '.fig', svg(1168, 320, fade(copies(1), 1 - x) + fade(o, x), null));
  const e = root.querySelector('.n2'); if (e) e.style.opacity = n2(1 - x);
}

const NK5 = ['00000', '10000', '11000', '10100', '11100', '11010', '11110', '11111'];
function drawQuestion(root, step, u) {
  const ph = step > 0, sm = ph ? go(u, 0.02, 0.1) : 0, c = [300, lerp(240, 142, sm)], R = lerp(150, 88, sm), wb = s => [...s].map(x => WB[+x]); let o = '';
  const t = ph ? 0 : 2 * go(u, 0.58, 0.8), cy = ph ? go(u, 0.3, 0.38) : 0, k = u < 0.4 ? 1 : u < 0.46 ? 2 : u < 0.52 ? 3 : 4;
  o += fade(neck(c, R, wb('11000'), ph ? 2 : t, lerp(34, 23, sm)), 1 - 0.8 * cy * (1 - go(u, 0.6, 0.66)));
  if (cy > 0) o += fade(cycles(c, R, 5, k, 5, 11) + mth(c[0], c[1] + 10, '/ρ/' + (k > 1 ? `^{${k}}` : ''), C.ink, 30), cy * (1 - go(u, 0.6, 0.64)));
  for (let i = 1; i <= 5; i++) { const q = place(c, R + lerp(58, 40, sm), i - 1, 5); o += text(q[0], q[1] + 7, String(i), C.ink3, 20); }
  if (ph) NK5.forEach((s, i) => { o += neck([84 + 144 * (i % 4), 326 + 100 * Math.floor(i / 4)], 32, wb(s), 0, 10.5, C.ink3, i % 7 ? go(u, 0.83 + 0.015 * i, 0.86 + 0.015 * i) : go(u, 0.54, 0.59)); });
  put(root, '.fig', svg(600, 476, o));
}

const g = s => col(C.g, s), or = s => col(C.o, s), P2 = (a, b) => R`(${a}\;${b})`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(6, 'Group actions', 'Orbits, stabilisers and counting up to symmetry', 'Abstract Algebra'),
    steps: [{ anim: true, say: 'Welcome to this class on group actions. How many different necklaces can you make from six beads in three colours? How many rotations does a cube have? One idea answers both questions: let a group act on a set.' }],
  },
  {
    id: 'def', chapter: 'What an action is', draw: drawDef,
    html: head(1, 'What an action is') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div class="two">${card('Definition · action of G on X', `<div style="display:flex;justify-content:space-around"><div data-at="0:0.46">${M(R`e\cdot x = x`)}</div><div data-at="0:0.64">${M(R`g\cdot(h\cdot x) = (gh)\cdot x`)}</div></div><p class="center soft small" data-at="0:0.9">for all ${m(R`g, h \in G`)} and ${m(R`x \in X`)}</p>`, 'thm', 'data-at="0:0.3" style="height:100%"')}
        <div data-s="1"><div data-at="1:0.62" style="height:100%">${card('The same thing · a homomorphism', M(R`\rho\colon G \to \operatorname{Sym}(X), \quad \rho(g)(x) = g\cdot x`, 25) + `<p class="center small" data-at="1:0.8">${m(R`\rho(gh) = \rho(g)\,\rho(h)`)}</p>`, 'ok', 'style="height:100%"')}</div></div></div></div>`,
    steps: [{ anim: true, say: 'A group G acts on a set X when every g in G moves the points of X, and two rules hold. The identity moves nothing. And if you act with h first, and then with g, the result is the same as acting with the product g h.' }, { anim: true, say: 'So every g permutes the points, and g inverse brings them back. Here, D four permutes the four corners of a square. An action is the same thing as a homomorphism from G to the group of permutations of X.' }],
  },
  {
    id: 'examples', chapter: 'Actions are everywhere', draw: drawExamples,
    html: head(1, 'Actions are everywhere') + `<div class="four" style="gap:24px">
        <div data-at="0:0.13"><div class="fig"></div><h3 style="margin-top:14px">Faces of a cube</h3><p>the rotations act on 6 faces</p></div><div data-at="0:0.31"><div class="fig"></div><h3 style="margin-top:14px">Vectors</h3><span style="font-size:20px;white-space:nowrap">${m(R`\mathrm{GL}_n(\mathbb R) \text{ on } \mathbb R^n:\; A\cdot v = Av`)}</span></div>
        <div data-at="0:0.49"><div class="fig"></div><h3 style="margin-top:14px">The group itself</h3><span style="font-size:22px;white-space:nowrap">${m(R`G \text{ on } G:\; g\cdot x = gx`)}</span></div><div data-at="0:0.78"><div class="fig"></div><h3 style="margin-top:14px">Colourings</h3><span style="font-size:22px;white-space:nowrap">${m(R`(g\cdot c)(x) = c(g^{-1}\cdot x)`)}</span></div></div>`,
    steps: [{ anim: true, say: 'Actions are everywhere. The rotations of a cube move its six faces. Invertible matrices move the vectors of a space. A group acts on itself, by multiplication from the left: this gives Cayley\'s theorem. And a group that moves places also moves the colourings of these places.' }],
  },
  {
    id: 'orbits', chapter: 'Orbits and stabilisers', draw: drawOrbits,
    html: head(2, 'Orbits and stabilisers') + `<div class="cols"><div class="col" style="width:480px"><div class="fig"></div></div><div class="col grow" style="gap:20px"><div class="fig"></div>
        ${card('Definition · orbit', M(R`\operatorname{Orb}(x) = \{g\cdot x : g \in G\} \subseteq X`, 25), 'thm', 'data-at="0:0.61"')}
        <div class="fig"></div><div data-s="2">${card('Definition · stabiliser', M(R`\operatorname{Stab}(x) = \{g \in G : g\cdot x = x\} \le G`, 25), 'ok', 'data-at="2:0.31"')}</div></div></div>`,
    steps: [{ anim: true, say: 'Let D four act on a grid of twenty-five points. Take one point x, and apply every element of the group. The points that you reach form the orbit of x. This orbit has eight points.' }, { anim: true, say: 'This point on a diagonal reaches only four places. The centre stays alone. Every point lies in exactly one orbit, so the orbits divide the whole set.' }, { anim: true, say: 'Now ask the opposite question: which elements leave x where it is? They form the stabiliser of x, a subgroup of G. For this point, it contains the identity and one reflection. For the centre, it is the whole group.' }],
  },
  {
    id: 'thm', chapter: 'The orbit–stabiliser theorem', draw: drawThm,
    html: head(2, 'The orbit–stabiliser theorem') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div class="two"><div data-s="1"><div data-at="1:0.24" style="height:100%">${card('Same point, same coset', M(R`g\cdot x = k\cdot x \iff g^{-1}k \in ${g(R`\operatorname{Stab}(x)`)}`, 24) + `<div data-at="1:0.5">${M(R`\iff g\,${g(R`\operatorname{Stab}(x)`)} = k\,${g(R`\operatorname{Stab}(x)`)}`, 24)}</div>`, '', 'style="height:100%"')}</div></div>
        <div data-s="2"><div data-at="2:0.04" style="height:100%">${card('Orbit–stabiliser theorem', M(R`|\!\operatorname{Orb}(x)| = [G : ${g(R`\operatorname{Stab}(x)`)}]`, 24) + `<div data-at="2:0.24">${M(R`|G| = |\!\operatorname{Orb}(x)|\cdot|${g(R`\!\operatorname{Stab}(x)`)}| \quad\text{if } G \text{ is finite}`, 24)}</div>`, 'thm', 'style="height:100%"')}</div></div></div></div>`,
    steps: [{ anim: true, say: 'How do orbits and stabilisers fit together? Take corner one. The identity and s leave it in place. Which elements move it to corner two? The quarter turn r does, and so does r s. These two form a coset of the stabiliser.' }, { anim: true, say: 'This is true in general. Two elements move x to the same point exactly when they are in the same left coset of the stabiliser. So there is one coset for each point of the orbit.' }, { anim: true, say: 'This is the orbit stabiliser theorem. If G is finite, its order is the size of the orbit times the order of the stabiliser. Here, eight is four times two. So the size of every orbit divides the order of the group.' }],
  },
  {
    id: 'cube', chapter: 'The rotations of a cube', draw: drawCube,
    html: head(2, 'A worked example: the rotations of a cube') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="gap:12px">
        ${card('The top face', `<div data-at="0:0.46">${M(R`|\!\operatorname{Orb}| = ${or('6')}: \text{ all the faces}`, 23)}</div><div data-at="0:0.72">${M(R`|\!\operatorname{Stab}| = ${g('4')}: \; 0^\circ, 90^\circ, 180^\circ, 270^\circ`, 23)}</div><div data-at="0:0.85">${M(R`|G| = ${or('6')}\cdot${g('4')} = 24`, 25)}</div>`, '', 'data-at="0:0.24"')}
        <div data-s="1">${card('One corner', `<div data-at="1:0.36">${M(R`|\!\operatorname{Orb}| = ${or('8')}: \text{ all the corners}`, 23)}</div><div data-at="1:0.62">${M(R`|\!\operatorname{Stab}| = ${g('3')}: \; 0^\circ, 120^\circ, 240^\circ`, 23)}</div><div data-at="1:0.8">${M(R`|G| = ${or('8')}\cdot${g('3')} = 24`, 25)}</div>`)}</div>
        <p data-s="1" class="center soft small"><span data-at="1:0.92">Tetrahedron: ${m(R`4\cdot 3 = 12`)}. Dodecahedron: ${m(R`12\cdot 5 = 60`)}.</span></p></div></div>`,
    steps: [{ anim: true, say: 'How many rotations does a cube have? You can turn the top face to the place of any face, so its orbit has six elements. Four rotations keep it on top: those about the vertical axis. Six times four is twenty-four.' }, { anim: true, say: 'Check this with the corners. Any corner can go to any of the eight places. Three rotations fix a corner: those about the long diagonal through it. Eight times three is twenty-four again.' }],
  },
  {
    id: 'burnside', chapter: 'Burnside’s lemma', draw: drawBurnside,
    html: head(3, 'Counting orbits: Burnside’s lemma') + `<div class="stack tight" style="gap:18px"><div class="fig"></div><div style="height:172px">
        <div data-u="2" data-gone class="two"><div data-at="0:0.3">${card('Colourings', M(R`2^4 = 16`), '', 'style="height:100%"')}</div><div data-s="1"><div data-at="1:0.84" style="height:100%">${card('All marks', M(R`16 + 2 + 4 + 2 = ${g('24')}`), 'ok', 'style="height:100%"')}</div></div></div>
        <div data-s="2" data-u="3" data-gone>${card('Marks in one orbit', `<div style="display:flex;justify-content:space-around">` + [['4', '1', 0.4], ['2', '2', 0.58], ['1', '4', 0.74]].map(([a, b, t]) => `<div data-at="2:${t}">${M(R`${or(a)}\cdot${g(b)} = 4`)}</div>`).join('') + `<div data-at="2:0.84">${M(R`${or(R`|\!\operatorname{Orb}(x)|`)}\cdot${g(R`|\!\operatorname{Stab}(x)|`)} = |G|`)}</div></div>`, 'ok')}</div>
        <div data-s="3">${card('Burnside’s lemma · G and X finite', `<div style="display:flex;justify-content:center;align-items:center;gap:60px"><div data-at="3:0.33">${M(R`\text{number of orbits} = \frac{1}{|G|}\sum_{g\in G}|\!\operatorname{Fix}(g)|`, 25)}</div><div data-at="3:0.6">${M(R`\frac{${g('24')}}{4} = ${or('6')}`, 27)}</div></div>`, 'thm')}</div></div></div>`,
    steps: [{ anim: true, say: 'Colour each corner of a square black or white. There are sixteen colourings. But we count two of them as the same if a rotation turns one into the other. So we must count orbits.' }, { anim: true, say: 'For each rotation, mark the colourings that it leaves unchanged. The identity fixes all sixteen. A quarter turn fixes only two: all white and all black. The half turn fixes four. Together, there are twenty-four marks.' }, { anim: true, say: 'Now count the same marks by columns. A column shows the stabiliser of its colouring. In an orbit of four, each column has one mark. In the orbit of two, each has two. In an orbit of one, the column has four. So every orbit has four marks, the order of the group.' }, { anim: true, say: 'This is Burnside\'s lemma, for a finite group and a finite set. The number of orbits is the average number of fixed points. Twenty-four divided by four is six. There are six different squares.' }],
  },
  {
    id: 'necklace', chapter: 'Necklaces', draw: drawNecklace,
    html: head(3, 'A worked example: necklaces') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div data-u="1" data-gone class="two"><div data-at="0:0.2">${card('Six places, three colours', M(R`3^6 = 729`), '', 'style="height:100%"')}</div><div data-at="0:0.5">${card('Turn by two places', `<div style="display:flex;justify-content:space-around">${M(R`(1\;3\;5)(2\;4\;6)`, 25)}<div data-at="0:0.84">${M(R`3^2 = 9 \text{ fixed}`, 25)}</div></div>`, 'ok', 'style="height:100%"')}</div></div>
        <div data-s="1" data-u="2" data-gone>${card('Sum and average', `<div style="display:flex;justify-content:space-around;align-items:center"><div data-at="1:0.58">${M(R`729 + 3 + 9 + 27 + 9 + 3 = ${g('780')}`)}</div><div data-at="1:0.75">${M(R`\frac{${g('780')}}{6} = ${or('130')} \text{ necklaces}`)}</div></div>`, 'thm')}</div>
        <div data-s="2" data-gone class="two">${card('Common mistake', `<div style="display:flex;justify-content:center;gap:10px"><div>${M(R`\frac{729}{6}`)}</div><div data-at="2:0.26" style="align-self:center">${M(R`= 121.5`)}</div></div>` + `<p class="center" data-at="2:0.56">Not every orbit has 6 elements.</p>`, 'warn', 'data-at="2:0.06"')}<div data-at="2:0.72">${card('Turned over as well: 12 symmetries', M(R`\frac{780 + 3\cdot 81 + 3\cdot 27}{12} = \frac{1104}{12} = ${or('92')}`), 'thm', 'style="height:100%"')}</div></div></div>`,
    steps: [{ anim: true, say: 'Back to the necklaces. Six places and three colours give seven hundred and twenty-nine colourings. Turn the necklace by two places. The places form two cycles. A colouring stays the same exactly when each cycle has a single colour. So this rotation fixes three squared, nine colourings.' }, { anim: true, say: 'Count the cycles for all six rotations. With c cycles, a rotation fixes three to the power c colourings. The sum is seven hundred and eighty. Divide by six: there are one hundred and thirty necklaces.' }, { anim: true, say: 'It is a common mistake to divide seven hundred and twenty-nine by six. The result is not even a whole number. A necklace of one colour is alone in its orbit, so not every orbit has six elements. And if you may also turn a necklace over, the group has twelve elements, and ninety-two necklaces remain.' }],
  },
  {
    id: 'conj', chapter: 'Conjugacy classes', draw: drawConj,
    html: head(4, 'A group acts on itself') + `<div class="stack tight" style="gap:18px"><div class="fig"></div>
        <div data-u="1" data-gone class="two"><div data-at="0:0.2">${card('Conjugation', M(R`g\cdot x = g\,x\,g^{-1}`, 28), 'thm', 'style="height:100%"')}</div><div data-at="0:0.82">${card('Conjugate elements', `<p class="center">same order; in ${m('S_n')}, same cycle type</p>`, '', 'style="height:100%"')}</div></div>
        <div data-s="1" data-u="2" data-gone>${card('Orbits and stabilisers of conjugation', M(R`\operatorname{cl}(x) = \{gxg^{-1} : g \in G\}` + R`, \qquad \operatorname{Stab}(x) = ${g('C_G(x)')} = \{g : gx = xg\}`, 24), 'thm', 'data-at="1:0.06"')}</div>
        <div data-s="2" data-gone>${card('Class equation · G finite', M(R`|G| = ${g('|Z(G)|')} + \sum_{i} ${or('[G : C_G(a_i)]')}, \qquad ${or('a_i')} \text{: one from each class with more than one element}`, 23), 'thm', 'data-at="2:0.18"')}</div></div>`,
    steps: [{ anim: true, say: 'A group can also act on itself, by conjugation: g sends x to g x g inverse. Take s, a reflection. Turn back, reflect, and turn forward again. The result is a reflection too, but in the turned mirror. So conjugate elements do the same thing, seen from another side.' }, { anim: true, say: 'The orbits are called conjugacy classes. D four has five of them. The stabiliser of x is its centraliser: all elements that commute with x. The elements that are alone in their class form the centre of the group.' }, { anim: true, say: 'Add the sizes of all classes of a finite group, and you get the order of the group. This is the class equation. For D four, eight is two, for the centre, plus two plus two plus two. In S four, each class contains all permutations of one cycle type. Every class size divides the order of the group.' }],
  },
  {
    id: 'pgroup', chapter: 'Groups of prime power order', draw: drawPgroup,
    html: head(4, 'Groups of prime power order') + `<div class="stack tight" style="gap:22px"><div class="fig"></div>
        <div data-at="0:0.38">${M(R`${g('|Z(G)|')} \;=\; \underbrace{|G|}_{p^n} \;-\; \underbrace{\textstyle\sum_i ${or('[G : C_G(a_i)]')}}_{\text{each term divisible by } p}`, 25)}</div>
        ${card('Theorem', M(R`|G| = p^n, \; p \text{ prime}, \; n \ge 1 \;\implies\; ${g('|Z(G)| \\ge p')}`), 'thm', 'data-at="0:0.84"')}</div>`,
    steps: [{ anim: true, say: 'Here is a strong consequence. Let the order of G be a power of a prime p, greater than one. Each class with more than one element has a size divisible by p. So what is left, the centre, also has a size divisible by p. It contains the identity, so it has at least p elements.' }],
  },
  {
    id: 'cauchy', chapter: 'Cauchy’s theorem', draw: drawCauchy,
    html: head(5, 'Cauchy’s theorem') + `<div class="stack tight" style="gap:22px"><div class="fig"></div><div style="height:190px">
        <div data-u="1" data-gone data-at="0:0.67">${card('Cauchy’s theorem', M(R`G \text{ finite}, \; p \text{ prime}, \; p \mid |G| \;\implies\; \text{some } g \in G \text{ has order } p`), 'thm')}</div>
        <div data-s="1" data-gone class="two">${card('The set of lists', M(R`X = \{(g_1, \dots, g_p) : g_1g_2\cdots g_p = e\}`, 24) + `<div data-at="1:0.56">${M(R`|X| = |G|^{p-1}`, 24)}</div>`, '', 'data-at="1:0.14" style="height:100%"')}
        <div><div data-u="2" data-gone data-at="1:0.8" style="height:100%">${card('Shift by one place', M(R`g_2\cdots g_p\,g_1 = g_1^{-1}(g_1g_2\cdots g_p)\,g_1 = e`, 24), 'thm', 'style="height:100%"')}</div><div data-s="2" data-gone style="height:100%">${card('Lists that do not change', M(R`|X| = p\cdot(\ldots) + ${g(R`\#\{g : g^p = e\}`)}`, 24) + `<div data-at="2:0.84">${M(R`g \neq e, \; g^p = e \;\implies\; \operatorname{ord} g = p`, 24)}</div>`, 'ok', 'data-at="2:0.34" style="height:100%"')}</div></div></div></div></div>`,
    steps: [{ anim: true, say: 'In a finite group, the order of every element divides the order of the group: that is Lagronge\'s theorem. Koshy goes the other way, for primes. If a prime p divides the order of a finite group G, then G has an element of order p.' }, { anim: true, say: 'The proof is an action. Take all lists of p elements whose product is the identity. The last element is decided by the others. So the number of lists is a power of the order of G, and p divides it. Now shift a list round a circle: the product is still the identity.' }, { anim: true, say: 'The p shifts form a group, and p is prime. So each orbit has p lists, or only one. So the number of lists that do not change is divisible by p. One of them is the identity, p times. So there is another one: the same g, p times. Its power g to the p is the identity, and so g has order p.' }],
  },
  {
    id: 'sylow', chapter: 'The Sylow theorems', draw: drawSylow,
    html: head(5, 'The Sylow theorems') + `<div class="stack tight" style="gap:22px"><div class="two"><div data-at="0:0.18">${card('Sylow subgroup P', M(R`|G| = p^a m, \;\; p \nmid m: \quad |P| = p^a`, 24), '', 'style="height:100%"')}</div><div data-at="0:0.42"><div data-u="1" data-gone style="height:100%">${card('Sylow I and II', `<p class="center">They exist, and any two are conjugate.</p>`, 'thm', 'style="height:100%"')}</div><div data-s="1" data-gone style="height:100%">${card('Sylow III · the number of them', M(R`n_p \mid m, \qquad n_p \equiv 1 \pmod p`, 24), 'thm', 'style="height:100%" data-at="1:0.04"')}</div></div></div>
        <div class="fig"></div><p class="center soft" style="height:36px;position:relative"><span data-u="1" data-gone data-at="0:0.71">The three copies of ${m('D_4')} in ${m('S_4')}: conjugation by ${m(P2(2, 3))} or ${m(P2(3, 4))} changes the labels.</span><span data-s="1" data-gone><span style="position:absolute;left:0;right:0" data-at="1:0.92">Every group of order 15 is cyclic.</span><span class="n2">For ${m('S_4')}: ${m('n_2 = 3')} divides ${m('3')}, and ${m(R`3 = 1 + 2`)}.</span></span></p></div>`,
    steps: [{ anim: true, say: 'What about powers of primes? Take the largest power of p that divides the group order. Seelow proved that there are subgroups of this order, and that they are all conjugate. S four has three subgroups of order eight: three ways to put four numbers round a square.' }, { anim: true, say: 'Their number divides the other factor, m, and it leaves remainder one on division by p. Take a group of order fifteen. Only one subgroup has order five, and only one has order three. Together they contain seven elements: all those of order one, three and five. So the other eight have order fifteen, and the group is cyclic.' }],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(5, 'Try one yourself') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>How many necklaces of five beads are there, each bead black or white, up to rotation?</p>`, '', 'data-at="0:0.18"')}
        <div data-s="1"><div data-at="1:0.06">${M(R`e: \quad 2^5 = 32`)}</div><div data-at="1:0.32">${M(R`\rho, \rho^2, \rho^3, \rho^4: \quad \text{one cycle}, \; 2^1 = 2`)}</div></div>
        <div data-s="1"><div data-at="1:0.66">${M(R`32 + 4\cdot 2 = ${g('40')}`)}</div><div data-at="1:0.83">${M(R`\frac{${g('40')}}{5} = ${or('8')} \text{ necklaces}`)}</div></div></div></div>`,
    steps: [{ anim: true, say: 'Here is one for you. How many necklaces of five beads can you make, if each bead is black or white? Two necklaces are the same if you can rotate one into the other. Pause the video to try it.' }, { anim: true, say: 'There are thirty-two colourings, and the identity fixes them all. Five is prime, so each of the other four rotations moves the beads in one cycle, and fixes only two colourings. Thirty-two plus four times two is forty. Divide by five: there are eight necklaces.' }],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(6, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`|G| = |\!\operatorname{Orb}(x)|\cdot|\!\operatorname{Stab}(x)| \quad\text{if } G \text{ is finite}`)}<p>One left coset of the stabiliser for each point of the orbit.</p></div>
        <div data-s="1" class="card">${M(R`\text{number of orbits} = \frac{1}{|G|}\sum_{g\in G}|\!\operatorname{Fix}(g)|`)}<p>Burnside’s lemma counts up to symmetry: 130 necklaces, not 729 divided by 6.</p></div>
        <div data-s="2" class="card">${M(R`|G| = |Z(G)| + \sum_i [G : C_G(a_i)]`)}<p>The class equation. Cauchy: elements of prime order. Sylow: subgroups of prime power order.</p></div></div>`,
    steps: [{ say: 'Let us sum up. When a finite group acts on a set, the size of the orbit of x, times the order of the stabiliser of x, is the order of the group.' }, { say: 'The number of orbits is the average number of fixed points.' }, { say: 'And when a group acts on itself, it shows its own structure. In the next class, we take a second operation: we study rings and their ideals. Thank you for watching.' }],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
SCENES.spelt = { 'D four': 'D₄', 'S four': 'S₄', 'Seelow': 'Sylow' };
if (typeof module !== 'undefined') module.exports = SCENES;
