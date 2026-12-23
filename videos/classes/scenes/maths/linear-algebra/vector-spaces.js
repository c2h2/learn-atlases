/* Class video for maths/linear-algebra/vector-spaces: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in inner-products.js, data-at in svd.js: every
 * range of go() below is the place of its phrase in work/maths/linear-algebra/vector-spaces/phrases.txt.
 * Colours: the first vector is green, the second orange, a sum or a combination purple; sets and spaces are blue.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const op = f => `opacity="${n2(f)}"`, BB = s => R`\mathbb{${s}}`, F1 = [1, 0, 1], F2 = [1, 2, 3];
/** The part o + s a + t b of a plane in space, s from r[0] to r[1] and t from r[2] to r[3], with a line at every `d`. */
function sheet3(S, o, a, b, r, f = 1, d = 0.5, c = C.b) {
  const at = (s, t) => S(add(add(o, a, s), b, t)); let z = area(PX, [at(r[0], r[2]), at(r[1], r[2]), at(r[1], r[3]), at(r[0], r[3])], '#1f3358', `fill-opacity="0.5" stroke="${c}" stroke-opacity="0.65" stroke-width="1.6"`);
  for (let s = Math.ceil(r[0] / d + 1e-6) * d; s < r[1] - 1e-6; s += d) z += line(PX, ...at(s, r[2]), ...at(s, r[3]), '#34507f', 1);
  for (let t = Math.ceil(r[2] / d + 1e-6) * d; t < r[3] - 1e-6; t += d) z += line(PX, ...at(r[0], t), ...at(r[1], t), '#34507f', 1);
  return f >= 1 ? z : `<g ${op(f)}>${z}</g>`;
}
const vec3 = (S, a, b, c, w = 5, f = 1) => arrow(PX, ...S(a), ...S(b), c, w, f), seg3 = (S, a, b, c, w = 2, ex = '') => line(PX, ...S(a), ...S(b), c, w, ex);
const lab3 = (S, v, s, c, dx, dy, f = 1, size = 26) => { const q = S(v); return f > 0 ? mth(q[0] + dx, q[1] + dy, s, c, size, 'middle', op(f)) : ''; };
const zero = (q, f = 1, c = '#ffffff') => dot(PX, q[0], q[1], c, 7, `${op(f)} stroke="${C.bg}" stroke-width="2.5"`);

function drawTitle(root, step, u) {
  // two waves and their sum, height by height
  const p = plane(1280, 720, [-7.4, 7.4], [-4.1625, 4.1625]), a = 1.5 + 0.7 * Math.sin(TAU * u), b = 1.3 + 0.8 * Math.cos(TAU * u * 1.5), w = 2.2 * u, f = x => a * Math.sin(x - w), g = x => b * Math.cos(x - w); let o = '';
  for (let k = -7; k <= 7; k++) o += line(p, k, -5, k, 5, '#1b2132', 1.3); for (let k = -4; k <= 4; k++) o += line(p, -8, k, 8, k, k ? '#1b2132' : '#3a4258', k ? 1.3 : 2);
  for (let i = 0; i <= 28; i++) { const x = -7 + i * 0.5, y = f(x), z = g(x); o += line(p, x, 0, x, y, C.g, 2, 'opacity="0.35"') + line(p, x + 0.05, y, x + 0.05, y + z, C.o, 2, 'opacity="0.35"'); }
  put(root, '.fig', svg(1280, 720, o + curve(p, f, -7.6, 7.6, C.g, 3, 200, 'opacity="0.7"') + curve(p, g, -7.6, 7.6, C.o, 3, 200, 'opacity="0.7"') + curve(p, x => f(x) + g(x), -7.6, 7.6, C.acc, 6, 220), null));
}

function drawAdd(root, step, u) {
  // left: arrows, tip to tail, then a multiple of u; right: the same for two functions
  const p = plane(560, 420, [-3.75, 5.25], [-2.35, 4.4]), a = [3, 0.8], b = [0.8, 2.2], s = [3.8, 3], t = step > 0 ? 1 : go(u, 0.22, 0.36), f = step > 0 ? 1 : go(u, 0.37, 0.41), k = step > 0 ? -1 : u < 0.8 ? lerp(1, 0.5, go(u, 0.68, 0.75)) : lerp(0.5, -1, go(u, 0.84, 0.95)), on = step > 0 ? 1 : go(u, 0.5, 0.54); let o = grid(p);
  o += arrow(p, 0, 0, ...b, C.o, 5, t > 0 ? 0.35 : 1) + arrow(p, ...scl(a, t), ...add(b, a, t), C.o, 5.5) + arrow(p, 0, 0, ...a, C.g, 5.5) + arrow(p, 0, 0, ...s, C.acc, 6, f);
  o += tip(p, a, '*u*', C.g, 22) + mth(p.X(b[0] / 2 + a[0] * t) + (t > 0.5 ? 22 : -22), p.Y(b[1] / 2 + a[1] * t) + 8, '*v*', C.o) + mth(p.X(1.75), p.Y(2.15), '*u* + *v*', C.acc, 26, 'middle', op(f));
  if (on > 0) o += arrow(p, 0, 0, ...scl(a, k), '#ffffff', 5, on) + mth(p.X(a[0] * k) + (k < 0 ? 0 : 6), p.Y(a[1] * k) + 36, k < -0.99 ? '−*u*' : Math.abs(k - 0.5) < 0.01 ? '½*u*' : '', '#ffffff');
  root.querySelector('.slide').style.transform = `translateX(${n2(step > 0 ? 304 * (1 - go(u, 0, 0.12)) : 304)}px)`;   // alone in the middle, then to the left
  if (step < 1) return figs(root, svg(560, 420, o), '');
  const q = plane(560, 420, [-0.45, 6.75], [-2.25, 2.25]), x = TAU * lerp(seg(u, 0.45, 0.68), go(u, 0.45, 0.68), 0.5), tr = go(u, 0.41, 0.44), A = Math.sin, B = Math.cos, m = lerp(1, 2, go(u, 0.84, 0.94)), dim = 1 - 0.6 * go(u, 0.73, 0.78), x1 = go(u, 0.25, 0.29), x2 = go(u, 0.33, 0.37); let e = grid(q, 1, C.grid);
  e += curve(q, A, 0, TAU, C.g, 4, 90, op(x1 * dim)) + curve(q, B, 0, TAU, C.o, 4, 90, op(x2 * dim)) + mth(q.X(2.25), q.Y(0.79) - 14, 'sin /x/', C.g, 23, 'start', op(x1 * (1 - go(u, 0.8, 0.84)))) + mth(q.X(5.25), q.Y(0.52) - 12, 'cos /x/', C.o, 23, 'end', op(x2));
  if (tr > 0) { e += (x > 0 ? curve(q, z => A(z) + B(z), 0, x, C.acc, 5, 90, op(dim)) : ''); if (x < TAU - 0.01) e += line(q, x - 0.03, 0, x - 0.03, A(x), C.g, 6, op(tr)) + line(q, x + 0.05, A(x), x + 0.05, A(x) + B(x), C.o, 6, op(tr)) + dot(q, x, A(x) + B(x), C.acc, 8); }
  const n = go(u, 0.74, 0.78); if (n > 0) e += curve(q, z => m * A(z), 0, TAU, '#ffffff', 4.5, 90, op(n)) + (m > 1.99 ? mth(q.X(1.95), q.Y(1.86) - 8, '2 sin /x/', '#ffffff', 23, 'start') : '');
  e += mth(q.X(2.9), q.Y(-1.12) + 30, 'sin /x/ + cos /x/', C.acc, 23, 'end', op(go(u, 0.66, 0.7)));
  figs(root, svg(560, 420, o), svg(560, 420, e));
}

const RULES = [R`u + v = v + u`, R`(u + v) + w = u + (v + w)`, R`v + 0 = v`, R`v + w = 0 \text{ for some } w`, R`1v = v`, R`a(bv) = (ab)v`, R`a(u + v) = au + av`, R`(a + b)v = av + bv`];
function drawSpace(root, step, u) {
  // a set V, drawn as a pool: sums and multiples stay inside; at the end its vectors show what they can be
  const at = (k, a) => step > k ? 1 : step < k ? 0 : go(u, a, a + 0.04), pts = []; for (let i = 0; i <= 80; i++) { const t = i / 80 * TAU, r = 1 + 0.045 * Math.sin(3 * t + 0.6) + 0.035 * Math.cos(5 * t); pts.push([222 + 200 * r * Math.cos(t), 245 + 218 * r * Math.sin(t)]); }
  const flash = step < 1 ? during(u, 0.55, 0.73) : 0, old = step > 1 ? 1 - go(u, 0.1, 0.16) : 1, q = { u: [120, 175], v: [105, 300], s: [300, 165], m: [300, 330], z: [215, 245], n: [180, 395] }; let o = `<g>${area(PX, pts, '#1f3358', `fill-opacity="${n2(0.42 + 0.25 * flash)}" stroke="${C.b}" stroke-width="${n2(2.5 + 2.5 * flash)}"`)}</g>` + mth(398, 62, '/V/', C.b, 34);
  const disc = (p, s, c, f, dx, dy) => f > 0 ? dot(PX, ...p, c, 9, op(f)) + mth(p[0] + dx, p[1] + dy, s, c, 26, 'middle', op(f)).replace(/stroke="#131722"/, 'stroke="#17243d"') : '';
  if (old > 0) {
    let g = link(q.u, q.s, C.g, 3, { r: 12, head: true, op: at(0, 0.31), bend: -8 }) + link(q.v, q.s, C.o, 3, { r: 12, head: true, op: at(0, 0.31), bend: 10 }) + link(q.v, q.m, C.o, 3, { r: 12, head: true, op: at(0, 0.44), bend: 10 });
    g += disc(q.u, '/u/', C.g, at(0, 0.24), -20, -8) + disc(q.v, '/v/', C.o, at(0, 0.24), -20, 4) + disc(q.s, '/u/ + /v/', C.acc, at(0, 0.34), 14, -20) + disc(q.m, '/av/', C.o, at(0, 0.47), 12, 34);
    g += disc(q.z, '0', '#ffffff', at(1, 0.38), 20, 26) + disc(q.n, '−/v/', C.o, at(1, 0.53), 30, 10); o += `<g ${op(old)}>${g}</g>`;
  }
  if (step > 1) {
    const f = [0.29, 0.36, 0.41, 0.48].map(a => go(u, a, a + 0.05)), T = (x, y, s, i, z = 27) => mth(x, y, s, C.ink, z, 'middle', op(f[i])).replace(/stroke="#131722"/, 'stroke="none"');
    o += `<g ${op(f[0])}>` + parens(112, 118, 26, 108, C.ink, 2.6) + '</g>' + T(125, 146, '2', 0) + T(125, 181, '0', 0) + T(125, 216, '1', 0);
    o += `<g ${op(f[1])}>` + parens(268, 128, 74, 76, C.ink, 2.6) + '</g>' + T(285, 157, '1', 1) + T(327, 157, '4', 1) + T(285, 194, '0', 1) + T(327, 194, '3', 1);
    o += T(140, 318, '1 + 2/x/ − /x/^{2}', 2); const c = []; for (let i = 0; i <= 60; i++) c.push([250 + 2.2 * i, 330 - 30 * Math.sin(i / 60 * TAU * 1.25)]); o += path(PX, c, C.ink, 4, op(f[3])) + T(316, 400, 'sin /x/', 3, 25);
  }
  put(root, '.fig', svg(444, 490, o, null));
  const w = [0.18, 0.65, 0.24, 0.79, 0.38, 0.85, 0.5, 0.91]; root.querySelectorAll('.rule').forEach((n, i) => { n.style.opacity = step > 1 ? 1 : step < 1 ? 0 : n2(go(u, w[i], w[i] + 0.04)); });
}

function drawStrange(root, step, u) {
  // the positive numbers with multiplication as addition, and below them their logarithms, where it is addition
  const at = (k, a) => step > k ? 1 : step < k ? 0 : go(u, a, a + 0.04), X = v => 100 + 116 * v, Z = t => 480 + 160 * t, y = 84, z = 262, lg = Math.log2; let o = arrow(PX, X(0), y, 1140, y, C.b, 3.5) + `<circle cx="${X(0)}" cy="${y}" r="8" fill="${C.bg}" stroke="${C.b}" stroke-width="3"/>`;
  for (let k = 1; k <= 8; k++) o += line(PX, X(k), y - 7, X(k), y + 7, C.b, 2) + ([1, 2, 4, 8].includes(k) ? '' : text(X(k), y + 32, k, C.ink3, 18));
  const L = at(1, 0.38), M8 = at(0, 0.39); if (L > 0) { o += `<g ${op(L)}>` + arrow(PX, 60, z, 1140, z, C.ink3, 3) + text(1128, z + 34, 'log₂ v', C.ink2, 20, 'end'); for (let k = -2; k <= 3; k++) o += line(PX, Z(k), z - 7, Z(k), z + 7, C.ink3, 2) + text(Z(k), z + 34, minus(k), C.ink2, 20); o += '</g>'; }
  const arc = step < 1 ? go(u, 0.36, 0.4) : 1 - go(u, 0.3, 0.36); if (arc > 0) o += `<g ${op(arc)}>` + link([X(2), y + 6], [X(8), y + 6], C.o, 4, { r: 12, bend: -75, head: true }) + mth(X(5), y + 118, '⊕ 4', C.o, 28) + '</g>';
  const pt = (v, c, f, s, dy = -22) => { const g = go(u, 0.46, 0.58), h = step < 1 ? 0 : g; if (L > 0) o += line(PX, X(v), y + 10, lerp(X(v), Z(lg(v)), h), lerp(y + 10, z - 10, h), c, 2, DASH + op(0.8 * L)) + (h > 0.98 ? dot(PX, Z(lg(v)), z, c, 9) : ''); o += dot(PX, X(v), y, c, 10, op(f)) + mth(X(v), y + dy, s, c, 27, 'middle', op(f)); };
  pt(2, C.g, at(0, 0.31), '2'); pt(4, C.o, at(0, 0.34), '4'); pt(8, C.acc, M8, '8'); pt(1, '#ffffff', at(0, 0.76), '1'); pt(0.25, C.o, at(1, 0.14), '¼');
  const a = step < 1 ? 0 : go(u, 0.6, 0.7); if (a > 0) o += arrow(PX, Z(0), z - 26, lerp(Z(0), Z(1), a), z - 26, C.g, 4.5) + arrow(PX, Z(1), z - 26, lerp(Z(1), Z(3), a), z - 26, C.o, 4.5);
  put(root, '.fig', svg(1168, 316, o));
}

function drawTest(root, step, u) {
  // the line y = 2x: sums and multiples of its vectors slide along it
  const p = plane(500, 500, [-3.5, 3.5], [-3.5, 3.5]), d = [1, 2], n = unit([-2, 1]), of = s => scl(n, s); let o = grid(p) + line(p, -3, -6, 3, 6, C.b, 6, 'opacity="0.85"') + mth(p.X(-1.5) - 24, p.Y(-3) + 4, '/U/', C.b, 30, 'end') + mth(30, 40, '/V/ = ℝ²', C.ink2, 25, 'start');
  if (step < 1) { const f = during(u, 0.68, 0.78); o += zero([p.X(0), p.Y(0)], go(u, 0.62, 0.66)) + (f > 0 ? `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${n2(12 + 10 * f)}" fill="none" stroke="#ffffff" stroke-width="3" ${op(f)}/>` : ''); }
  else {
    const a = lerp(0.6, 0.85, go(u, 0.48, 0.56)), b = lerp(0.85, 0.5, go(u, 0.48, 0.56)), f = go(u, 0.34, 0.38), g = go(u, 0.44, 0.48), gone = go(u, 0.57, 0.6), k = u < 0.68 ? lerp(1, 1.5, go(u, 0.6, 0.67)) : lerp(1.5, -1.5, go(u, 0.68, 0.79)), v = 1 - gone;
    if (v > 0) o += arrow(p, ...of(0.2), ...add(of(0.2), d, a), C.g, 5.5, f * v) + arrow(p, ...add(of(0.2), d, a), ...add(of(0.2), d, a + b), C.o, 5.5, f * v) + mth(...((q) => [p.X(q[0]) - 32, p.Y(q[1])])(scl(d, a / 2)), '*u*', C.g, 27, 'middle', op(f * v)) + mth(...((q) => [p.X(q[0]) - 34, p.Y(q[1])])(scl(d, a + b / 2)), '*w*', C.o, 27, 'middle', op(f * v)) + arrow(p, 0, 0, ...scl(d, a + b), C.acc, 6, g * v) + mth(p.X(a + b) + 20, p.Y(2 * (a + b)) + 14, '*u* + *w*', C.acc, 27, 'start', op(g * v));
    if (gone > 0) o += arrow(p, 0, 0, ...scl(d, k), C.g, 6, gone) + mth(p.X(k) + 20, p.Y(2 * k) + 16, `${minus(k.toFixed(1))} *u*`, C.g, 27, 'start', op(gone));
    o += zero([p.X(0), p.Y(0)]);
  }
  put(root, '.fig', svg(500, 500, o));
}

function drawFails(root, step, u) {
  // three sets: a line beside zero, a quarter plane, two axes; each is tested in its own step
  const S = [0, 1, 2].map(() => plane(360, 330, [-2.4, 2.4], [-2.2, 2.2])), on = i => step > i ? 1 : step < i ? 0 : 1, fl = (i, a, b = a + 0.05) => step > i ? 1 : step < i ? 0 : go(u, a, b), out = [];
  { const p = S[0], a = [-1, -1], b = [0.5, 2], s = fl(0, 0.86, 0.94); let o = grid(p) + line(p, -3, -5, 3, 7, C.b, 6) + mth(p.X(-1.35), p.Y(-1.4), '', C.b); const z = fl(0, 0.5);
    o += `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="9" fill="${C.bg}" stroke="${C.r}" stroke-width="3.5" ${op(z)}/>` + mth(p.X(0) + 18, p.Y(0) + 28, '*0*', C.r, 26, 'start', op(z));
    o += arrow(p, 0, 0, ...a, C.g, 4.5, fl(0, 0.79)) + arrow(p, 0, 0, ...b, C.o, 4.5, fl(0, 0.79)) + arrow(p, 0, 0, ...scl(add(a, b), s), C.r, 5) + (s > 0.95 ? mth(p.X(-0.5) - 12, p.Y(1) - 8, 'sum', C.r, 23, 'end') : ''); out.push(o); }
  { const p = S[1], a = [1.3, 0.4], b = [0.5, 1.4], v = step > 1 ? 1 : fl(1, 0.38) * (1 - fl(1, 0.52)), k = step > 1 ? -1 : lerp(1, -1, fl(1, 0.62, 0.73)), g = fl(1, 0.54); let o = grid(p) + area(p, [[0, 0], [5, 0], [5, 5], [0, 5]], C.b, `fill-opacity="0.28" stroke="${C.b}" stroke-width="5"`);
    if (step === 1 && v > 0) o += arrow(p, 0, 0, ...a, C.g, 4.5, v) + arrow(p, 0, 0, ...b, C.o, 4.5, v) + arrow(p, 0, 0, ...add(a, b), C.acc, 5, v);
    if (g > 0) o += arrow(p, 0, 0, 1, 1, C.g, 5, g) + mth(p.X(1) + 10, p.Y(1) - 8, '(1, 1)', C.g, 23, 'start', op(g)).replace('stroke="#131722"', 'stroke="#233b5c"') + (k < 0.98 ? arrow(p, 0, 0, k, k, k < 0 ? C.r : C.acc, 5) : '') + (k < -0.97 ? mth(p.X(-1) - 4, p.Y(-1) + 30, '(−1, −1)', C.r, 23) : ''); out.push(o); }
  { const p = S[2], v = fl(2, 0.18, 0.21), k = 1.9 * Math.cos(TAU * seg(u, 0.2, 0.38)), h = fl(2, 0.37, 0.4), a = fl(2, 0.41), b = fl(2, 0.47), s = fl(2, 0.56, 0.63); let o = grid(p) + line(p, -3, 0, 3, 0, C.b, 6) + line(p, 0, -3, 0, 3, C.b, 6);
    if (step === 2 && h < 1) o += arrow(p, 0, 0, k, 0, C.g, 6, v * (1 - h)); o += arrow(p, 0, 0, 1, 0, C.g, 6, a) + arrow(p, 0, 0, 0, 1, C.o, 6, b) + mth(p.X(1), p.Y(0) + 32, '(1, 0)', C.g, 23, 'middle', op(a)) + mth(p.X(0) - 12, p.Y(1) + 6, '(0, 1)', C.o, 23, 'end', op(b));
    if (s > 0) o += line(p, 1, 0, 1, 1, C.o, 2, DASH + op(s)) + line(p, 0, 1, 1, 1, C.g, 2, DASH + op(s)) + arrow(p, 0, 0, s, s, C.r, 5) + mth(p.X(1) + 10, p.Y(1) - 8, '(1, 1)', C.r, 23, 'start', op(s)); out.push(o); }
  figs(root, ...out.map((o, i) => svg(360, 330, on(i) ? o : `<g opacity="0.3">${o}</g>`)));
}

function drawNull(root, step, u) {
  // the solutions of x + y - z = 0, a plane through zero; for x + y - z = 1 the plane moves away from zero
  const S = space(262, 248, 108, lerp(8, 20, step < 1 ? u : 1 + 0.4 * u) * RAD, 17 * RAD), h = step < 1 ? 0 : go(u, 0.7, 0.84), O = [0, 0, 0], e1 = scl([1, 0, 1], 1), e2 = [-0.5, 1, 0.5], o0 = [0, 0, -h], a = [1.15, -0.35, 0.8], s = step < 1 ? go(u, 0.5, 0.54) : 1, w = step < 1 ? [-0.55 + 0.35 * Math.sin(5 * u), 0.9, 0.35 + 0.35 * Math.sin(5 * u)] : [-0.55 + 0.35 * Math.sin(5), 0.9, 0.35 + 0.35 * Math.sin(5)], old = 1 - h; let o = '';
  const ax = i => { const e = [0, 0, 0]; e[i] = i > 1 ? 1.55 : 2.05; return seg3(S, O, e, '#6b7590', 2) + lab3(S, scl(e, 1.08), '/' + 'xyz'[i] + '/', C.ink2, 0, 8, 1, 22); };
  o += ax(0) + ax(1) + sheet3(S, o0, e1, e2, [-1, 1.25, -1.1, 1.2], step < 1 ? go(u, 0.12, 0.17) : 1) + ax(2);   // the z axis is in front of the plane
  if (old > 0.01) { const f = s * old, g = (step < 1 ? go(u, 0.64, 0.68) : 1) * old, q = add(a, w); o += seg3(S, a, q, C.o, 2, DASH + op(g)) + seg3(S, w, q, C.g, 2, DASH + op(g)) + vec3(S, O, a, C.g, 5.5, f) + vec3(S, O, w, C.o, 5.5, f) + vec3(S, O, q, C.acc, 6, g) + lab3(S, a, '*u*', C.g, 22, 12, f) + lab3(S, w, '*w*', C.o, -18, -12, f) + lab3(S, q, '*u* + *w*', C.acc, 48, -16, g); }
  if (h > 0) { const x = add(add(o0, e1, 0.95), e2, -0.7), f = go(u, 0.87, 0.91); o += seg3(S, O, o0, C.r, 2.5, DASH) + vec3(S, O, x, C.y, 5, f) + lab3(S, x, '*x*', C.y, 20, 10, f); }
  o += zero(S(O), step < 1 ? go(u, 0.36, 0.4) : 1, h > 0.5 ? C.r : '#ffffff') + lab3(S, O, '*0*', h > 0.5 ? C.r : C.ink, h > 0 ? -20 : 2, h > 0 ? 4 : 32, step < 1 ? go(u, 0.36, 0.4) : 1);
  put(root, '.fig', svg(540, 500, o));
}

function drawPolys(root, step, u) {
  // p = x^3 - 2x^2 + 1 and q = x^2 - 1 are zero at 1, and so is every sum; raised by 1 they have the value 1, and their sum 2
  const h = step < 1 ? 0 : go(u, 0.08, 0.2), p = plane(560, 490, [-1.35, 2.65], [-1.7, 3.3]), f = x => x ** 3 - 2 * x * x + 1 + h, g = x => x * x - 1 + h, at = (a, b) => step > 0 ? 1 : go(u, a, b), F = at(0.2, 0.26), G = F, k = step < 1 ? lerp(1, -1.4, go(u, 0.66, 0.77)) + 2.4 * go(u, 0.77, 0.88) : 1, s = step < 1 ? go(u, 0.6, 0.64) : 1 - go(u, 0.03, 0.07) + go(u, 0.28, 0.34), c = h > 0.5 ? C.r : C.acc; let o = grid(p);
  o += text(p.X(2) + 12, p.Y(0) + 24, 2, C.ink3, 18) + mth(p.X(1) + 12, 474, '/x/ = 1', C.ink2, 23, 'start'); [[1, h], [2, 1 - h], [3, 1]].forEach(([y, f]) => { o += text(p.X(0) - 14, p.Y(y) + 7, y, C.ink3, 18, 'middle', op(f)); });
  o += line(p, 1, -2, 1, 4, C.ink3, 2, DASH) + curve(p, f, -1.35, 2.65, C.g, 4.5, 90, op(F)) + curve(p, g, -1.35, 2.65, C.o, 4.5, 90, op(G)) + curve(p, x => f(x) + k * g(x), -1.35, 2.65, c, 5.5, 90, op(s));
  o += mth(p.X(2.2) + 22, p.Y(f(2.2)) + 26, '/p/', C.g, 27, 'middle', op(F)) + mth(p.X(-1.2) + 6, p.Y(g(-1.2)) - 26, '/q/', C.o, 27, 'middle', op(G));
  o += dot(p, 1, h, step < 1 ? '#ffffff' : C.ink, 9) + (step > 0 ? dot(p, 1, 2, C.r, 10, op(go(u, 0.36, 0.4)) + ` stroke="${C.bg}" stroke-width="3"`) : '');
  put(root, '.fig', svg(560, 490, o)); say(root, '.rd-v', step < 1 ? '0' : u < 0.36 ? '–' : '2');
  put(root, '.rd-k', step < 1 ? `<span style="color:${C.g};display:inline;font-size:inherit">p</span> ${k < 0 ? '−' : '+'} ${Math.abs(k).toFixed(1)} <span style="color:${C.o};display:inline;font-size:inherit">q</span>` : '');
}

const VIEW = [14 * RAD, 16 * RAD], N2 = [-1, 2, 1];   // F2 = 2 F1 + N2, and N2 is perpendicular to F1
function drawSpan(root, step, u) {
  // the multiples of v1 fill a line; the second vector carries the line across a plane; a v2 on the line adds nothing
  const S = space(235, 385, 60, lerp(9, 16, (step + u) / 3) * RAD, VIEW[1]), O = [0, 0, 0], turn = step < 2 ? 0 : go(u, 0.1, 0.24) - go(u, 0.52, 0.64), b = add(scl(F2, 1 - turn), F1, 2.4 * turn), gr = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.8, 0.95); let o = '';
  [[2.6, 0, 0], [0, 2.6, 0], [0, 0, 4.6]].forEach((e, i) => { o += seg3(S, O, e, '#5d6680', 2) + lab3(S, scl(e, 1.06), '/' + 'xyz'[i] + '/', C.ink3, 0, 8, 1, 22); });
  const sw = seg(u, 0.52, 0.86), wv = 1 + 1.7 * Math.sin(TAU * sw), full = step < 1 ? go(u, 0.86, 0.94) : 1, hi = sw < 0.25 ? wv : 2.7, lo = sw < 0.25 ? 1 : sw < 0.75 ? Math.min(1, wv) : -0.7; if (gr > 0) o += sheet3(S, O, F1, b, [-1, 2.4, -0.2 * gr, 1.1 * gr], 1, 0.5);
  if (step > 0 || sw > 0) o += seg3(S, scl(F1, lerp(lo, -2, full)), scl(F1, lerp(hi, 3.4, full)), C.b, 5);
  const c1 = step < 1 ? wv : step === 1 ? 1 + 1.1 * Math.sin(TAU * seg(u, 0.3, 1)) * go(u, 0.24, 0.3) : 1, c2 = step === 1 ? lerp(1, 0.6, go(u, 0.24, 0.3)) + 0.45 * Math.sin(2 * TAU * seg(u, 0.3, 1)) : 0.6, x = scl(F1, c1), y = scl(b, c2), q = add(x, y), f2 = step < 1 ? 0 : step > 1 ? 1 : go(u, 0.05, 0.1), cm = step === 1 ? go(u, 0.25, 0.3) : step > 1 ? 1 - go(u, 0.02, 0.06) : 0;
  if (cm > 0) o += seg3(S, x, q, C.o, 2, DASH + op(cm)) + seg3(S, y, q, C.g, 2, DASH + op(cm)) + vec3(S, O, x, C.g, 3.5, 0.75 * cm) + vec3(S, O, y, C.o, 3.5, 0.75 * cm) + vec3(S, O, q, C.acc, 5, cm);
  o += vec3(S, O, F1, C.g, 6) + lab3(S, F1, '*v*_{1}', C.g, 26, 18) + vec3(S, O, b, C.o, 6, f2) + lab3(S, b, '*v*_{2}', C.o, lerp(4, 26, turn), lerp(-18, 18, turn), f2);
  if (step < 1 && sw > 0) { const z = S(x); o += dot(PX, ...z, C.acc, 9); }
  o += zero(S(O)); put(root, '.fig', svg(560, 500, o)); say(root, '.rd-1', fx(c1, 1)); say(root, '.rd-2', step < 1 ? '–' : fx(c2, 1));
}

/** A matrix with room under each row. An operation {from, to, k, a, b} takes a copy of row `from`, k times as large, under row
 *  `to` while u goes from a to b, and the two are added. `ink(i, j, stage)` colours the entries, `ring(i, j)` marks pivots. */
function reduce(X, Y, rows, ops, u, { w = 66, pitch = 76, size = 29, ink = () => C.ink, mark = () => 0 } = {}) {
  let M0 = rows, o = ''; const cell = (i, j, s, c, f, z = size, dy = 0) => mth(X + j * w + w / 2, Y + i * pitch + 32 + dy, minus(s), c, z, 'middle', op(f)).replace('stroke="#131722" stroke-width="6"', ''); let live = null;
  const add1 = (Q, q) => Q.map((r, i) => i === q.to ? r.map((v, j) => v + q.k * Q[q.from][j]) : r);
  ops.forEach(q => { if (u >= q.b) M0 = add1(M0, q); else if (u > q.a) live = q; });
  M0.forEach((r, i) => r.forEach((v, j) => { const m1 = mark(i, j); if (m1 > 0) o += `<rect x="${n2(X + j * w + 8)}" y="${n2(Y + i * pitch - 2)}" width="${w - 16}" height="46" rx="9" fill="#3a3478" stroke="${C.acc}" stroke-width="2" ${op(m1)}/>`; }));
  const s = live ? seg(u, live.a, live.b) : 0, N = live ? add1(M0, live) : M0, fold = go(s, 0.72, 0.9);
  M0.forEach((r, i) => r.forEach((v, j) => { const hit = live && i === live.to; o += hit ? cell(i, j, v, ink(i, j), 1 - fold) + cell(i, j, N[i][j], ink(i, j), fold) : cell(i, j, v, ink(i, j), 1); }));
  if (live) { const t = go(s, 0.08, 0.5), y = lerp(live.from, live.to, t), f = go(s, 0, 0.08) * (1 - fold), n = t > 0.02 ? live.k : 1; M0[live.from].forEach((v, j) => { o += cell(y, j, n * v, C.acc, f, 23, 30 * go(s, 0, 0.2) - 28 * fold); }); }
  return o;
}

function drawExample(root, step, u) {
  // left the span of the columns, the plane x + y = z, with b and c; right the elimination for both right sides at once
  const S = space(150, 425, 66, lerp(14, 17, step < 3 ? 0 : u) * RAD, VIEW[1]), O = [0, 0, 0], b = [2, 1, 5], c = [3, 2, 5], at = (k, a) => step > k ? 1 : step < k ? 0 : go(u, a, a + 0.05), fb = at(1, 0.28), fc = at(1, 0.43), st = at(3, 0.56); let o = '';
  [[2.8, 0, 0], [0, 2.8, 0], [0, 0, 5.6]].forEach((e, i) => { o += seg3(S, O, e, '#5d6680', 2) + lab3(S, scl(e, 1.05), '/' + 'xyz'[i] + '/', C.ink3, 0, 8, 1, 22); });
  o += sheet3(S, O, F1, N2, [-0.35, 4.4, -0.25, 1.25], step < 1 ? go(u, 0.05, 0.12) : 1);
  o += vec3(S, O, F1, C.g, 5.5) + vec3(S, O, F2, C.o, 5.5) + lab3(S, F1, '*v*_{1}', C.g, 26, 18) + lab3(S, F2, '*v*_{2}', C.o, 2, -18);
  const cf = at(2, 0.82); if (cf > 0) o += vec3(S, F1, scl(F1, 2), C.g, 3.5, 0.8 * cf) + seg3(S, scl(F1, 2), c, C.o, 2.5, DASH + op(cf));
  const fx1 = step < 1 ? go(u, 0.32, 0.37) : step > 1 ? 0 : 1 - go(u, 0.04, 0.12), tt = step < 1 ? seg(u, 0.36, 0.98) : 1, x1 = 1.5 + 1.1 * Math.sin(TAU * tt), x2 = 0.75 + 0.45 * Math.cos(TAU * tt), Ax = add(scl(F1, x1), F2, x2);
  if (fx1 > 0) o += seg3(S, scl(F1, x1), Ax, C.o, 2, DASH + op(fx1)) + seg3(S, scl(F2, x2), Ax, C.g, 2, DASH + op(fx1)) + vec3(S, O, Ax, C.acc, 5.5, fx1) + lab3(S, Ax, '/A/*x*', C.acc, 24, -8, fx1);
  o += vec3(S, O, c, C.acc, 5.5, fc) + lab3(S, c, '*c*', C.acc, 20, -4, fc) + vec3(S, O, b, C.r, 5.5, fb) + lab3(S, b, '*b*', C.r, -4, -16, fb);
  if (st > 0) { const f = [2, 1, 3]; o += seg3(S, f, b, C.r, 3, DASH + op(st)) + dot(PX, ...S(f), C.r, 6, op(st)); }
  const X = 26, Y = 52, inks = [C.g, C.o, C.r, C.acc], ops = step < 1 ? [] : [{ from: 0, to: 2, k: -1, a: step > 1 ? -2 : 0.58, b: step > 1 ? -1 : 0.79 }, { from: 1, to: 2, k: -1, a: step > 1 ? -2 : 0.8, b: step > 1 ? -1 : 0.99 }];
  const mk = (i, j) => step < 2 ? 0 : i === 2 && j === 2 ? (step > 2 ? 0 : during(u, 0.16, 0.55)) : i === 2 && j === 3 ? (step > 2 ? 0 : during(u, 0.57, 0.98)) : 0;
  const shown = j => j < 2 ? 1 : j === 2 ? fb : fc; let e = ''; ['*v*_{1}', '*v*_{2}', '*b*', '*c*'].forEach((s, j) => { e += mth(X + j * 66 + 33, 34, s, inks[j], 27, 'middle', op(shown(j))); });
  e += reduce(X, Y, [[1, 1, 2, 3], [0, 2, 1, 2], [1, 3, 5, 5]], ops, step < 2 ? u : 0, { ink: (i, j) => shown(j) < 0.5 ? 'none' : C.ink, mark: mk }) + parens(X, Y - 8, 132 + 132 * fb, 216) + line(PX, X + 132, Y - 2, X + 132, Y + 204, C.ink3, 2, op(fb));
  if (fx1 > 0) e += `<g ${op(fx1)}>` + parens(X + 182, Y + 24, 74, 108) + mth(X + 219, Y + 62, fx(x1, 1), C.g, 27) + mth(X + 219, Y + 118, fx(x2, 1), C.o, 27) + mth(X + 219, 34, '*x*', C.ink, 27) + '</g>';
  figs(root, svg(470, 500, o), svg(320, 280, e));
}

function drawIndep(root, step, u) {
  // step 0: v1 + v2 - v3 is a walk back to zero; step 1: v3 leaves the plane; step 2: seen from above, three vectors in a plane
  const up = step < 2 ? 0 : go(u, 0.6, 0.75), h = step < 1 ? 0 : step > 1 ? 1 - go(u, 0.5, 0.62) : go(u, 0.06, 0.22), S = space(lerp(165, 235, up), lerp(300, 290, up), 104, -24 * RAD, lerp(30, 90, up) * RAD), O = [0, 0, 0], a = [1.9, 0.1, 0], b = [0.35, 1.5, 0]; let o = '';
  const e1 = [1, 0, 0], e2 = [0, 1, 0]; o += sheet3(S, O, e1, e2, [lerp(-0.6, -2, up), lerp(2.9, 3.2, up), lerp(-0.6, -1.5, up), lerp(2.1, 2.3, up)]);
  const r = step > 1 ? go(u, 0.77, 0.82) : 0, th = step > 1 ? 2.2 * go(u, 0.79, 0.98) : 0, w0 = add(a, b), ws = step > 1 ? [lerp(w0[0], 1.7 * Math.cos(0.62 + th), r), lerp(w0[1], 1.7 * Math.sin(0.62 + th), r), h] : add(w0, [0, 0, h]);
  if (step > 1 && up > 0.98) { const D = a[0] * b[1] - a[1] * b[0], p = (ws[0] * b[1] - ws[1] * b[0]) / D, q = (a[0] * ws[1] - a[1] * ws[0]) / D, x = scl(a, p), y = scl(b, q); o += vec3(S, O, x, C.g, 3, 0.8) + vec3(S, O, y, C.o, 3, 0.8) + seg3(S, x, ws, C.o, 2, DASH) + seg3(S, y, ws, C.g, 2, DASH); }
  const f3 = step < 1 ? go(u, 0.24, 0.3) : 1; o += (h > 0.02 && up < 0.5 ? seg3(S, w0, ws, C.ink2, 2, DASH) : '') + vec3(S, O, a, C.g, 5.5) + vec3(S, O, b, C.o, 5.5) + vec3(S, O, ws, C.acc, 5.5, f3) + lab3(S, a, '*v*_{1}', C.g, 26, 14) + lab3(S, b, '*v*_{2}', C.o, -20, -14) + lab3(S, ws, '*v*_{3}', C.acc, lerp(6, -16, clamp(th - 0.4)), -18, f3);
  if (step < 2) {   // the walk: along v1, along v2, back along v3
    const t = step < 1 ? 3 * seg(u, 0.45, 0.76) : 3 * seg(u, 0.27, 0.44), P = [O, a, w0, add(w0, ws, -1)], i = Math.min(2, Math.floor(t)), q = add(P[i], add(P[i + 1], P[i], -1), t - i), vis = step < 1 ? go(u, 0.42, 0.45) : go(u, 0.23, 0.26);
    if (t > 0) { const z = P.slice(0, i + 1).concat([q]).map(S); o += path(PX, z, '#ffffff', 3.5, 'stroke-dasharray="2 9" ' + op(vis)); if (step > 0 && t >= 3) o += seg3(S, P[3], O, C.r, 3, DASH); } o += dot(PX, ...S(q), '#ffffff', 9, op(vis));
  }
  o += zero(S(O)) + lab3(S, O, '*0*', C.ink, -18, 20, 1, 24); put(root, '.fig', svg(560, 480, o));
}

const W1 = [2, 0.5], W2 = [0.5, 1.5], W3 = add(W1, W2), WP = add(scl(W1, 2), W2);
function drawUnique(root, step, u) {
  // the point 2 v1 + v2 on the grid of v1 and v2; with v3 = v1 + v2 there are many ways to the same point
  const p = plane(560, 480, [-1.4, 5.6], [-1.6, 4.4]), t = step < 1 ? 0 : step > 1 ? 1 - go(u, 0.5, 0.6) : 2 * go(u, 0.56, 0.66) - go(u, 0.74, 0.82), c = [2 - t, 1 - t, t], a = step < 1 ? 2 * go(u, 0.68, 0.8) : 2, b = step < 1 ? go(u, 0.84, 0.93) : 1; let o = `<rect width="560" height="480" fill="${C.bg}"/>`;
  for (let k = -6; k <= 6; k++) o += line(p, ...add(scl(W1, -7), W2, k), ...add(scl(W1, 7), W2, k), '#2b3653', 1.4) + line(p, ...add(scl(W2, -7), W1, k), ...add(scl(W2, 7), W1, k), '#2b3653', 1.4);
  const f3 = step < 1 ? 0 : step > 1 ? 1 - go(u, 0.5, 0.57) : go(u, 0.08, 0.14), dim = 1;
  if (step < 1) o += arrow(p, 0, 0, ...scl(W1, a), C.g, 9, a > 0.01 ? 0.45 : 0) + arrow(p, ...scl(W1, 2), ...add(scl(W1, 2), W2, b), C.o, 9, b > 0.01 ? 0.45 : 0);
  else { let z = [0, 0]; [[W1, c[0], C.g], [W2, c[1], C.o], [W3, c[2], C.acc]].forEach(([v, k, q]) => { const e = add(z, v, k); if (Math.abs(k) > 0.02) o += arrow(p, ...z, ...e, q, 9, 0.5 * dim); z = e; }); }
  o += arrow(p, 0, 0, ...W1, C.g, 5) + arrow(p, 0, 0, ...W2, C.o, 5) + arrow(p, 0, 0, ...W3, C.acc, 5, f3) + mth(p.X(1.1), p.Y(0.2) + 26, '*v*_{1}', C.g) + mth(p.X(0.18) - 18, p.Y(0.9), '*v*_{2}', C.o) + mth(p.X(1.55), p.Y(1.5) - 12, '*v*_{3}', C.acc, 26, 'middle', op(f3));
  o += dot(p, ...WP, '#ffffff', 10, op(step < 1 ? go(u, 0.6, 0.64) : dim) + ` stroke="${C.bg}" stroke-width="3"`) + mth(p.X(WP[0]) + 14, p.Y(WP[1]) - 14, '*p*', '#ffffff', 27, 'start', op(step < 1 ? go(u, 0.6, 0.64) : dim)) + zero([p.X(0), p.Y(0)]);
  put(root, '.fig', svg(560, 480, o)); [a, b, 0].forEach((x, i) => say(root, '.rd-' + (i + 1), step < 1 ? (i < 2 ? fx(x, 1) : '–') : fx(c[i], 1)));
}

function drawWaves(root, step, u) {
  // left the coefficients (a, b), right the wave a sin x + b cos x; it ends as sin(x + 1)
  const p = plane(280, 280, [-2.4, 2.4], [-2.4, 2.4]), q = plane(860, 280, [-7.2, 7.2], [-2.35, 2.35]), t = TAU * lerp(seg(u, 0.18, 0.58), go(u, 0.18, 0.58), 0.5), k = step > 0 ? 1 : go(u, 0.58, 0.68), r = 1.5 + 0.5 * Math.cos(2 * t), c = [lerp(r * Math.cos(t + 0.6), Math.cos(1), k), lerp(r * Math.sin(t + 0.6), Math.sin(1), k)]; let o = grid(p), e = '';
  for (let j = -2; j <= 2; j++) e += line(q, j * Math.PI, -3, j * Math.PI, 3, j ? C.grid : '#4a5268', j ? 1.3 : 1.6) + mth(q.X(j * Math.PI) + (8), 270, (j < 0 ? '−' : '') + (Math.abs(j) > 1 ? '2' : '') + (j ? '/π/' : '0'), C.ink3, 20, 'start'); e += line(q, -8, 0, 8, 0, '#4a5268', 1.6);
  const sc = step > 0 ? 1 : 0.35 + 0.65 * go(u, 0.74, 0.8), main = step > 0 ? 1 - go(u, 0.02, 0.06) : 1, w = step > 0 ? 4.5 : 3; e += curve(q, Math.sin, -7.2, 7.2, C.g, w, 130, op(sc)) + curve(q, Math.cos, -7.2, 7.2, C.o, w, 130, op(sc));
  const wave = (a, b, f) => { if (f > 0) { e += curve(q, x => a * Math.sin(x) + b * Math.cos(x), -7.2, 7.2, C.acc, 5.5, 130, op(f)); o += line(p, a, 0, a, b, C.o, 2.5, DASH + op(f)) + line(p, 0, b, a, b, C.g, 2.5, DASH + op(f)) + arrow(p, 0, 0, a, b, C.acc, 5, f); } };
  wave(...c, main); const no = step < 1 ? 0 : go(u, 0.17, 0.22) * (1 - go(u, 0.5, 0.54)); wave(1, -1, no);   // sin x - cos x is zero at pi/4, and not everywhere
  if (step > 0) {   // each value of x is one condition on (a, b); together they leave only (0, 0)
    const pt = (a, y, c, s, g, dx = 10, dy = -18) => { if (g > 0) e += line(q, a, 0, a, y, c, 3, DASH + op(g)) + dot(q, a, y, c, 9, op(g) + ` stroke="${C.bg}" stroke-width="3"`) + mth(q.X(a) + dx, q.Y(y) + dy, s, c, 23, 'start', op(g)); }, z0 = go(u, 0.6, 0.65), z1 = go(u, 0.76, 0.81), f = go(u, 0.12, 0.16) * (1 - go(u, 0.5, 0.54)), x = Math.PI / 4;
    if (f > 0) e += line(q, x, Math.sin(x), x, 1.35, '#ffffff', 2, DASH + op(f)) + dot(q, x, Math.sin(x), '#ffffff', 9, op(f) + ` stroke="${C.bg}" stroke-width="3"`) + mth(q.X(x), q.Y(1.35) - 10, '/x/ = /π//4', '#ffffff', 23, 'middle', op(f)) + dot(q, x, 0, C.acc, 8, op(no));
    pt(0, 1, C.o, '/x/ = 0', z0); pt(Math.PI / 2, 1, C.g, '/x/ = /π//2', z1);
    o += line(p, -3, 0, 3, 0, C.o, 6, op(z0)) + line(p, 0, -3, 0, 3, C.g, 6, op(z1)) + mth(20, p.Y(0) - 14, '/b/ = 0', C.o, 23, 'start', op(z0)) + mth(p.X(0) + 14, 264, '/a/ = 0', C.g, 23, 'start', op(z1)) + dot(p, 0, 0, '#ffffff', 10, op(go(u, 0.88, 0.92)) + ` stroke="${C.bg}" stroke-width="3"`);
  }
  o += mth(262, p.Y(0) + 28, '/a/', C.g, 26) + mth(p.X(0) + 20, 28, '/b/', C.o, 26);
  figs(root, svg(280, 280, o), svg(860, 280, e)); say(root, '.rd-a', step > 0 ? '' : fx(c[0])); say(root, '.rd-b', step > 0 ? '' : fx(c[1]));
}

function drawQuestion(root, step, u) {
  const ops = step < 1 ? [] : [{ from: 0, to: 1, k: -2, a: 0.19, b: 0.27 }, { from: 0, to: 2, k: -3, a: 0.27, b: 0.34 }, { from: 1, to: 2, k: -2, a: 0.34, b: 0.42 }], one = step < 1 ? 0 : go(u, 0.05, 0.14), W = lerp(116, 80, one), X = 200 - 1.5 * W, Y = 74, f = (i, j) => step < 1 ? 0 : (i === 0 && j === 0) || (i === 1 && j === 1) ? go(u, 0.44, 0.48) : 0, nc = step < 1 ? 0 : go(u, 0.51, 0.55); let o = '';
  ['*v*_{1}', '*v*_{2}', '*v*_{3}'].forEach((s, j) => { o += mth(X + (j + 0.5) * W, 48, s, [C.g, C.o, C.acc][j], 29); });
  if (nc > 0) o += `<rect x="${X + 168}" y="${Y - 6}" width="64" height="${n2(2 * 80 + 60)}" rx="12" fill="none" stroke="${C.y}" stroke-width="2.5" ${DASH} ${op(nc)}/>`;
  o += reduce(X, Y, [[1, 4, 7], [2, 5, 8], [3, 6, 9]], ops, step < 1 ? 0 : u, { w: W, pitch: 80, size: 32, mark: f }); for (let j = 0; j < 3; j++) o += one < 1 ? `<g ${op(1 - one)}>` + parens(X + (j + 0.5) * W - 22, Y - 6, 44, 220, C.ink2, 2.4) + '</g>' : ''; if (one > 0) o += `<g ${op(one)}>` + parens(X, Y - 8, 3 * W, 224) + '</g>'; put(root, '.fig', svg(400, 330, o));
}

const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(3, 'Vector spaces', 'One set of rules for arrows, functions and matrices'),
    steps: [{ anim: true, say: 'Welcome to this class on vector spaces. Arrows, functions, polynomials and matrices look very different. But you can add them and multiply them by numbers, and the same rules hold. So one theory is enough for all of them.' }],
  },
  {
    id: 'add', chapter: 'Arrows and functions', draw: drawAdd,
    html: head(1, 'Arrows and functions') + `<div class="cols" style="justify-content:space-between;align-items:center"><div class="col slide" style="width:560px"><div class="fig"></div><p class="center" style="margin-top:14px">two arrows: ${m(R`${bf('u')} + ${bf('v')}`)} and ${m(R`a${bf('u')}`)}</p></div>
        <div class="col" style="width:560px" data-at="1:0.13"><div class="fig"></div><p class="center" style="margin-top:14px">${m('(f + g)(x) = f(x) + g(x)')} and ${m(R`(af)(x) = a\,f(x)`)}</p></div></div>`,
    steps: [
      { anim: true, say: 'You know how to add two arrows: put the second at the tip of the first. And you can multiply an arrow by a number. One half makes it shorter, and a negative number turns it round.' },
      { anim: true, say: 'Functions work in the same way. Here are sine x and cosine x. At every x, add the two heights, and you get a new function. Or multiply a function by two: then every height is doubled.' },
    ],
  },
  {
    id: 'axioms', chapter: 'The eight rules', draw: drawSpace,
    html: head(1, 'The definition') + `<div class="cols" style="gap:44px"><div class="col" style="width:444px"><div class="fig"></div></div><div class="col grow" style="gap:16px">
        ${card('Vector space V over a field F', `<div style="display:flex;justify-content:center;gap:44px"><div data-at="0:0.31">${M(R`u + v \in V`)}</div><div data-at="0:0.44">${M(R`av \in V`)}</div></div><p class="center soft small" data-at="0:0.73">${m(R`u, v \in V`)}, &nbsp;scalars ${m(R`a \in ${BB('F')}`)}: &nbsp;${m(R`${BB('F')} = ${BB('R')},\ ${BB('C')}`)} or another field</p>`, 'thm')}
        <div class="two" style="gap:10px 14px">${[0, 4, 1, 5, 2, 6, 3, 7].map(i => `<div class="rule" style="background:#161b29;border:1.5px solid #2a3040;border-radius:10px;padding:6px 14px;font-size:21px">${m(RULES[i])}</div>`).join('')}</div>
        <div data-at="2:0.53">${card('Facts that follow', `<div style="display:flex;justify-content:center;gap:60px"><div data-at="2:0.63">${M('0v = 0')}</div><div data-at="2:0.82">${M('(-1)v = -v')}</div></div>`, 'ok')}</div></div></div>`,
    steps: [
      { anim: true, say: 'So we keep only the rules. In a vector space V, you can add two vectors, and you can multiply a vector by a scalar. Both results must lie in V again. The scalars are the real numbers, the complex numbers, or another field.' },
      { anim: true, say: 'And eight rules must hold. The order and the grouping of a sum do not matter. There is a zero vector, and every vector has an additive inverse. One times v is v. And products and sums work together as they do for numbers.' },
      { anim: true, say: 'The rules do not say what a vector is. It can be a column, a matrix, a polynomial or a function. Other facts follow: zero times v is the zero vector, and minus one times v is the additive inverse.' },
    ],
  },
  {
    id: 'strange', chapter: 'A strange example', draw: drawStrange,
    html: head(1, 'A strange example') + `<div class="stack tight" style="gap:22px">
        <div class="two"><div>${card('The positive real numbers', `<div style="display:flex;justify-content:center;gap:50px"><div data-at="0:0.14">${M(R`u \oplus v = uv`)}</div><div data-at="0:0.45">${M(R`a \odot v = v^a \;\; (a \in ${BB('R')})`)}</div></div>`, 'thm', 'style="height:100%"')}</div><div data-at="0:0.75">${card('Zero vector and inverse', `<div style="display:flex;justify-content:center;gap:36px"><div>${M(R`v \oplus 1 = v`)}</div><div data-at="1:0.22">${M(R`4 \oplus \tfrac14 = 1`)}</div></div>`, 'ok', 'style="height:100%"')}</div></div>
        <div class="fig"></div><div style="display:flex;justify-content:center;gap:70px"><div data-at="0:0.33">${M(R`${col(C.g, '2')} \oplus ${col(C.o, '4')} = ${col(C.acc, '8')}`)}</div><div data-at="0:0.52">${M(R`3 \odot ${col(C.g, '2')} = ${col(C.g, '2')}^3 = ${col(C.acc, '8')}`)}</div><div data-at="1:0.58">${M(R`\log_2(uv) = \log_2 u + \log_2 v`)}</div></div></div>`,
    steps: [
      { anim: true, say: 'Take the positive real numbers, and let the sum of two numbers be their product. So two plus four is eight. And ay times v means v to the power ay. All eight rules hold. The zero vector is the number one, because multiplying by one changes nothing.' },
      { anim: true, say: 'The additive inverse of four is one quarter, because together they give one. The logarithm explains everything: it turns products into sums. So this space is the ordinary number line in disguise.' },
    ],
  },
  {
    id: 'test', chapter: 'The subspace test', draw: drawTest,
    html: head(2, 'The subspace test') + `<div class="cols"><div class="col" style="width:500px"><div class="fig"></div></div><div class="col grow">
        <p class="note" data-at="0:0.1">A <b>subspace</b> of ${m('V')} is a subset that is itself a vector space, with the operations of ${m('V')}.</p>
        <div data-at="0:0.6" class="card thm"><div class="tag">Theorem · a subset U of V is a subspace if and only if</div><div class="stack" style="gap:10px;margin-top:10px"><div data-at="0:0.69">${m(R`0 \in U`)}</div><div data-at="0:0.8">${m(R`u, w \in U \;\Rightarrow\; u + w \in U`)}</div><div data-at="0:0.9">${m(R`u \in U,\ a \in ${BB('F')} \;\Rightarrow\; au \in U`)}</div></div></div>
        <p class="center" data-at="1:0.82">The line ${m('y = 2x')} passes the test.</p></div></div>`,
    steps: [
      { anim: true, say: 'A subspace of V is a subset that is itself a vector space, with the same operations. We need not check eight rules again. Three conditions are enough: it contains the zero vector, sums stay inside, and multiples stay inside.' },
      { anim: true, say: 'Test the line y equals two x. It contains zero. Add two vectors on the line: the sum is on the line. Stretch a vector, or turn it round: it stays on the line. So this line is a subspace of the plane.' },
    ],
  },
  {
    id: 'fails', chapter: 'Three sets that fail', draw: drawFails,
    html: head(2, 'Three sets that fail') + `<div class="stack"><div class="steps3" style="gap:44px">
        <div><div class="fig"></div><p class="center" style="margin-top:12px">the line ${m('y = 2x + 1')}</p><div data-s="0" style="margin-top:14px"><div data-at="0:0.54">${card('', `<p class="center">${m(bf('0'))} is missing</p>`, 'bad')}</div></div></div>
        <div><div class="fig"></div><p class="center" style="margin-top:12px">${m(R`x \ge 0`)} and ${m(R`y \ge 0`)}</p><div data-at="1:0.7" style="margin-top:14px">${card('', `<p class="center">a multiple leaves the set</p>`, 'bad')}</div></div>
        <div><div class="fig"></div><p class="center" style="margin-top:12px">the two axes, ${m('xy = 0')}</p><div data-at="2:0.62" style="margin-top:14px">${card('', `<p class="center">a sum leaves the set</p>`, 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now three sets that fail. First, the line y equals two x plus one. It does not contain the zero vector, so it is out at once. And the sum of these two vectors is not on the line either.' },
      { anim: true, say: 'Second, the quarter plane where x and y are not negative. It contains zero, and sums stay inside. But multiply one, one by minus one, and it leaves the set. A common mistake is to forget the negative scalars.' },
      { anim: true, say: 'Third, the two axes together. Every multiple stays inside. But add one, zero and zero, one: the sum lies on neither axis. So the union of two subspaces is usually not a subspace.' },
    ],
  },
  {
    id: 'null', chapter: 'The null space', draw: drawNull,
    html: head(2, 'The null space') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        <p class="center" data-at="0:0.14">${m(R`A${bf('x')} = ${bf('0')}`)}, &nbsp;here with ${m(R`A = (1\ \ 1\ {-1})`)}: &nbsp;${m('x + y - z = 0')}</p>
        <div data-at="0:0.58">${M(R`A(${bf('u')} + ${bf('w')}) = A${bf('u')} + A${bf('w')} = ${bf('0')}`)}</div><div data-at="0:0.73">${M(R`A(a${bf('u')}) = a\,A${bf('u')} = ${bf('0')}`)}</div>
        <div data-at="0:0.84">${card('Null space of an <span style="text-transform:none">m × n</span> matrix A', M(R`\operatorname{Nul}(A) = \{${bf('x')} \in ${BB('F')}^n : A${bf('x')} = ${bf('0')}\}`), 'thm')}</div>
        <div data-s="1">${card('Not a subspace', M(R`A${bf('x')} = ${bf('b')},\ \ ${bf('b')} \neq ${bf('0')} \qquad (x + y - z = 1)`, 24), 'bad')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the most important example: all solutions of A x equals zero. The zero vector is one of them. If u and w are solutions, then so is their sum, and so is every multiple. This subspace is called the null space of A.' },
      { anim: true, say: 'But if the right side is a vector b that is not zero, the solutions never form a subspace, because A times zero is not b. In the picture, the plane moves away from the zero point.' },
    ],
  },
  {
    id: 'polys', chapter: 'Polynomials with a zero at one', draw: drawPolys,
    html: head(2, 'The same test for polynomials') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone>${card('Subspace', `<p class="center">all polynomials of degree at most 3 with</p>` + M('p(1) = 0'), 'ok')}</div><div data-s="1" data-gone>${card('Not a subspace', `<p class="center">all polynomials of degree at most 3 with</p>` + M('p(1) = 1'), 'bad')}</div>
        <div data-u="1" data-gone data-at="0:0.2">${M(R`\begin{aligned}${col(C.g, 'p')} &= x^3 - 2x^2 + 1\\ ${col(C.o, 'q')} &= x^2 - 1\end{aligned}`)}</div><div data-s="1" data-gone>${M(R`\begin{aligned}${col(C.g, 'p')} &= x^3 - 2x^2 + 2\\ ${col(C.o, 'q')} &= x^2\end{aligned}`)}</div>
        <div class="readout"><div data-u="1" data-gone data-at="0:0.6"><span>combination</span><em class="rd-k" style="font-size:28px"></em></div><div data-at="0:0.6"><span data-u="1" data-gone>its value at ${m('x = 1')}</span><span data-s="1" data-gone>value of ${m('p + q')} at ${m('x = 1')}</span><b class="rd-v"></b></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now take all polynomials of degree at most three that are zero at x equals one. Their graphs go through this point, and so does the graph of every combination. So this is a subspace.' },
      { anim: true, say: 'Now ask for the value one instead. The sum of two such polynomials has the value two there, so it is not in the set. Remember: linear conditions with zero on the right side give subspaces.' },
    ],
  },
  {
    id: 'span', chapter: 'Span', draw: drawSpan,
    html: head(3, 'Linear combinations and span') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone data-at="0:0.62">${card(`One vector`, M(R`\operatorname{Span}(${bf('v')}_1) = \{a_1${bf('v')}_1\}`) + `<p class="center">for ${m(R`${bf('v')}_1 \neq ${bf('0')}`)}, a line through ${m(bf('0'))}</p>`, 'thm')}</div>
        <div data-s="1" data-gone><div data-at="1:0.42">${card('Linear combination', M(R`a_1${bf('v')}_1 + a_2${bf('v')}_2 + \dots + a_k${bf('v')}_k`))}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.58">${card('Span', `<p class="center">${m(R`\operatorname{Span}(${bf('v')}_1, \dots, ${bf('v')}_k)`)}: the set of all these combinations</p>`, 'thm')}</div></div>
        <div class="readout" data-u="2" data-gone data-at="0:0.5"><div><span style="color:${C.g}">coefficient of ${m(R`${bf('v')}_1`)}</span><b class="rd-1"></b></div><div><span style="color:${C.o}">coefficient of ${m(R`${bf('v')}_2`)}</span><b class="rd-2"></b></div></div>
        <div data-s="2" data-gone><div data-at="2:0.66">${card('Theorem', '<p>The span is the smallest subspace that contains the given vectors.</p>', 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'How do we build a subspace? Start with one vector that is not zero. A subspace that contains it must contain all its multiples, and they form a line through zero.' },
      { anim: true, say: 'Add a second vector that is not on this line. Multiply each vector by a number, and add: this is a linear combination. The set of all linear combinations is the span. Here, the line sweeps out a plane through zero.' },
      { anim: true, say: 'But if the second vector lies on the line, the span is still only the line. In every case, the span is a subspace, and the smallest one that contains the given vectors.' },
    ],
  },
  {
    id: 'example', chapter: 'Is it in the span?', draw: drawExample,
    html: head(3, 'Is it in the span?') + `<div class="cols" style="gap:36px"><div class="col" style="width:470px"><div class="fig"></div></div><div class="col grow" style="gap:14px">
        ${card('Column space', M(R`\operatorname{Col}(A) = \operatorname{Span}(\text{columns of } A) = \{A${bf('x')}\}`, 23), 'thm')}
        <div style="display:flex;gap:26px;align-items:center"><div class="fig"></div><div style="flex:1;display:flex;flex-direction:column;gap:14px"><p class="center" data-at="0:0.67">${m(R`A${bf('x')} = ${bf('b')}`)} has a solution exactly when ${m(R`${bf('b')} \in \operatorname{Col}(A)`)}</p>
          <div data-at="2:0.24">${M(R`${col(C.r, bf('b'))}:\; 0 = 2`)}</div><div><div data-at="2:0.82">${M(R`${col(C.acc, bf('c'))} = 2${bf('v')}_1 + ${bf('v')}_2`)}</div></div></div></div>
        <div data-s="3"><div data-at="3:0.16"><div style="display:flex;justify-content:center;gap:34px">${M(R`\operatorname{Col}(A): \; x + y = z`, 23)}<div data-at="3:0.4">${M(R`${col(C.acc, '3 + 2 = 5')}`, 23)}</div><div data-at="3:0.58">${M(R`${col(C.r, R`2 + 1 \neq 5`)}`, 23)}</div></div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'The span of the columns of a matrix A is called its column space. A x is a combination of the columns, with the entries of x as coefficients. So A x equals b has a solution exactly when b lies in the column space.' },
      { anim: true, say: 'Let us test two vectors at once: b equals two, one, five, and c equals three, two, five. Subtract row one from row three. Then subtract row two from row three.' },
      { anim: true, say: 'The last row decides. For b, it says that zero equals two. This is impossible, so b is not in the span. For c, it says zero equals zero. So c is in the span: it is two v one plus v two.' },
      { anim: true, say: 'In the picture, the span is the plane where x plus y equals z. This is true for c. But for b, two plus one is three, not five. So b lies above the plane.' },
    ],
  },
  {
    id: 'independent', chapter: 'Linear independence', draw: drawIndep,
    html: head(4, 'Linear independence') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone data-at="0:0.26">${M(R`${col(C.acc, R`${bf('v')}_3`)} = ${col(C.g, R`${bf('v')}_1`)} + ${col(C.o, R`${bf('v')}_2`)}`)}</div>
        <div data-u="1" data-gone data-at="0:0.76">${M(R`${col(C.g, R`${bf('v')}_1`)} + ${col(C.o, R`${bf('v')}_2`)} - ${col(C.acc, R`${bf('v')}_3`)} = ${bf('0')}`)}</div>
        <div data-u="1" data-gone data-at="0:0.84">${card('Linearly dependent', `<p>Some combination with coefficients that are not all zero gives the zero vector.</p>`, 'warn')}</div>
        <div data-s="1" data-gone><div data-at="1:0.45">${card('Linearly independent', M(R`a_1${bf('v')}_1 + \dots + a_k${bf('v')}_k = ${bf('0')}`) + `<p class="center">only for ${m(R`a_1 = \dots = a_k = 0`)}</p>`, 'thm')}</div></div>
        <div data-s="2"><div data-at="2:0.16"><p class="note">${m(R`${bf('v')}_1, \dots, ${bf('v')}_k \in ${BB('F')}^m`)} are independent exactly when every column of ${m(R`(${bf('v')}_1 \cdots ${bf('v')}_k)`)} is a pivot column.</p></div></div>
        <div data-s="2"><div data-at="2:0.55">${card('Theorem', `<p>More than ${m('m')} vectors in ${m(R`${BB('F')}^m`)} are linearly dependent.</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Some lists contain more vectors than they need. Here the third vector is the sum of the first two. So walk along v one, then along v two, then back along v three, and you are at zero again. Such a list is called linearly dependent.' },
      { anim: true, say: 'Now lift the third vector out of the plane. This walk misses zero, and so does every other one, unless all coefficients are zero. This list is linearly independent.' },
      { anim: true, say: 'For columns of numbers, elimination decides: every column must have a pivot. With m rows there are at most m pivots, so more than m vectors are always dependent. In the plane, any three vectors are dependent.' },
    ],
  },
  {
    id: 'unique', chapter: 'One way or many ways', draw: drawUnique,
    html: head(4, 'One way or many ways') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div class="readout" data-at="0:0.58" style="grid-template-columns:1fr 1fr 1fr"><div><span style="color:${C.g}">times ${m(R`${bf('v')}_1`)}</span><b class="rd-1"></b></div><div><span style="color:${C.o}">times ${m(R`${bf('v')}_2`)}</span><b class="rd-2"></b></div><div data-s="1"><span style="color:${C.acc}">times ${m(R`${bf('v')}_3`)}</span><b class="rd-3"></b></div></div>
        <div data-at="0:0.1">${card('Independent list', `<p>Every vector in the span has exactly one set of coefficients.</p>`, 'ok')}</div>
        <div data-s="1"><div data-at="1:0.58">${card('Dependent list', `<p>There are many ways to the same point.</p>`, 'warn')}</div></div>
        <div data-at="2:0.08">${card('Linear dependence lemma', `<p>In a dependent list, some vector ${m('v_j')} lies in the span of the vectors before it. Without ${m('v_j')}, the span is the same.</p>`, 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'If a list is independent, every vector in its span can be reached in exactly one way. The only way to the point p is two times v one, plus one times v two.' },
      { anim: true, say: 'Now add v three, which is v one plus v two. It reaches no new point. But there are now many ways to p: one v one and one v three, for example.' },
      { anim: true, say: 'In every dependent list, some vector lies in the span of the vectors before it. Remove it, and the span does not change. Repeat this until the list is independent.' },
    ],
  },
  {
    id: 'waves', chapter: 'Independent functions', draw: drawWaves,
    html: head(4, 'Independent functions') + `<div class="stack tight" style="gap:18px"><div style="display:flex;gap:28px"><div class="fig"></div><div class="fig"></div></div>
        <div style="display:flex;gap:28px;align-items:flex-start;height:210px"><div style="width:280px"><div data-u="1" class="readout"><div><span style="color:${C.g}">${m('a')}</span><b class="rd-a"></b></div><div><span style="color:${C.o}">${m('b')}</span><b class="rd-b"></b></div></div></div>
        <div style="flex:1;display:flex;flex-direction:column;gap:14px"><div data-u="1" data-gone>${M(R`a\sin x + b\cos x = r\sin(x + \varphi), \qquad r = \sqrt{a^2 + b^2}`)}</div>
          <div data-u="1" data-gone data-at="0:0.76">${card('Dependent', M(R`\sin(x + 1) = \cos 1 \cdot \sin x + \sin 1 \cdot \cos x \quad \text{for every } x`), 'warn')}</div>
          <div data-s="1" data-gone><p class="center" data-at="1:0.18">${m(R`${col(C.acc, R`\sin x - \cos x`)}`)} is zero at ${m(R`x = \tfrac{\pi}{4}`)}, but not at every ${m('x')}.</p></div><div data-s="1" data-gone><div data-at="1:0.46">${card('Independent', `<p class="center">Let ${m(R`a\sin x + b\cos x = 0`)} for every ${m('x')}.</p><div style="display:flex;justify-content:center;gap:60px"><div data-at="1:0.64">${M(R`x = 0: \; b = 0`)}</div><div data-at="1:0.83">${M(R`x = \tfrac{\pi}{2}: \; a = 0`)}</div></div>`, 'ok')}</div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Functions can span a space too. The combinations of sine x and cosine x are waves with the same period, but different heights and positions. Sine of x plus one is one of them. So sine x, cosine x and sine of x plus one are dependent.' },
      { anim: true, say: 'A common mistake: sine and cosine are equal at pi over four, so are they dependent? No. A relation must hold at every x. Suppose a combination is zero everywhere. Then x equals zero gives b equals zero, and pi over two gives ay equals zero. So they are independent.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols" style="gap:60px"><div class="col" style="width:400px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p>Are ${m('(1,2,3),\\ (4,5,6),\\ (7,8,9)')} linearly independent?</p>`)}
        <div data-at="1:0.52"><p class="center">No: column 3 has no pivot, so ${m('x_3')} is free.</p></div>
        <div data-at="1:0.7">${M(R`x_3 = 1, \quad x_2 = -2, \quad x_1 = 1`)}</div>
        <div data-at="1:0.94">${card('Dependence relation', M(R`${col(C.g, R`${bf('v')}_1`)} - 2${col(C.o, R`${bf('v')}_2`)} + ${col(C.acc, R`${bf('v')}_3`)} = ${bf('0')}`), 'ok')}</div></div></div>`,
    steps: [
      { say: 'Here is one for you. Are these three vectors linearly independent: one, two, three; then four, five, six; then seven, eight, nine? Pause the video to try it.' },
      { anim: true, say: 'Put them into the columns of a matrix, and eliminate. Subtract multiples of row one, and then two times row two. There are only two pivots, and column three has none. So the vectors are dependent. Set x three equal to one. Then x two is minus two, and x one is one.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`u + v \in V, \qquad av \in V, \qquad \text{and eight rules}`)}<p>The vectors may be columns, matrices, polynomials or functions.</p></div>
        <div data-s="1" class="card">${M(R`0 \in U, \qquad u + w \in U, \qquad au \in U`)}<p>The test for a subspace. The span of some vectors is the smallest subspace that contains them.</p></div>
        <div data-s="2" class="card">${M(R`a_1v_1 + \dots + a_kv_k = 0 \quad\text{only for}\quad a_1 = \dots = a_k = 0`)}<p>Linear independence: no vector is a combination of the others, and coefficients are unique.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. In a vector space you can add, and multiply by scalars, and eight rules hold. The vectors can be columns, matrices, polynomials or functions.' },
      { say: 'A subset is a subspace exactly when it contains zero, and sums and multiples stay inside. The span of some vectors is the smallest subspace that contains them.' },
      { say: 'Vectors are independent when only zero coefficients give the zero vector. An independent list that spans the whole space is called a basis. In the next class, we will see why all bases of a space have the same size: its dimension. Thank you for watching.' },
    ],
  },
];
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;
