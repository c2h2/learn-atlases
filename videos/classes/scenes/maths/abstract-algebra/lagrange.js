/* Class video for maths/abstract-algebra/lagrange: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in GUIDE.md. Products of permutations are read from right to
 * left, as in the lesson. H is always purple, its other cosets are green, orange and blue; red is what cannot be.
 * Every range of go() is the place of its phrase in work/maths/abstract-algebra/lagrange/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const COS = [C.acc, C.g, C.o, C.b], DARK = '#1d2336', op = f => `opacity="${n2(f)}"`, sub = (x, y, t, c = C.ink2, z = 20, ex = '') => text(x, y, t, c, z, 'middle', ex);
const spot = (c, r, k, n, a0 = -90) => [c[0] + r * Math.cos((a0 + 360 * k / n) * RAD), c[1] + r * Math.sin((a0 + 360 * k / n) * RAD)];   // clockwise from the top
const disc = (q, s, c, { r = 25, op: a = 1, size = 24 } = {}) => a <= 0 ? '' : `<g ${op(a)}>` + dot(PX, ...q, c, r, '') + text(q[0], q[1] + size * 0.36, s, '#0f121a', size, 'middle', 'font-weight="700"') + '</g>';   // a point that belongs to a coset
const halo = (q, c, a, r = 33) => a <= 0 ? '' : `<circle cx="${n2(q[0])}" cy="${n2(q[1])}" r="${r}" fill="none" stroke="${c}" stroke-width="3.5" ${op(a)}/>`;
const flat = s => s.replace(/stroke="#131722" stroke-width="6" /g, '');   // letters without a rim, on a coloured ground
const at = (step, u) => (k, a, d = 0.05) => step > k ? 1 : step < k ? 0 : go(u, a, a + d);   // 0 before the moment a of step k, 1 after it

// ---- permutations of 1..n as lists of images ----
const after = (p, q) => q.map(i => p[i - 1]);   // first q, then p
const perm = (s, n) => { const p = Array.from({ length: n }, (_, i) => i + 1); (s.match(/\([^)]*\)/g) || []).forEach(c => { const z = c.slice(1, -1).split(' ').map(Number); z.forEach((x, k) => { p[x - 1] = z[(k + 1) % z.length]; }); }); return p; };   // disjoint cycles
const nameOf = p => { const seen = {}; let s = ''; p.forEach((_, i) => { let x = i + 1; const c = []; while (!seen[x]) { seen[x] = 1; c.push(x); x = p[x - 1]; } if (c.length > 1) s += '(' + c.join(' ') + ')'; }); return s || 'e'; };
const A4 = ['e', '(1 2)(3 4)', '(1 3)(2 4)', '(1 4)(2 3)', '(1 2 3)', '(1 3 2)', '(1 2 4)', '(1 4 2)', '(1 3 4)', '(1 4 3)', '(2 3 4)', '(2 4 3)'];
const CUT = ['e', '(1 2)(3 4)', '(1 3)(2 4)', '(1 4)(2 3)'].map(a => ['e', '(1 2 3)', '(1 3 2)'].map(h => nameOf(after(perm(a, 4), perm(h, 4)))));   // the left cosets of H = <(1 2 3)>
const tile = (x, y, w, h, s, c, { op: a = 1, size = 23, rim = null, ink = null } = {}) => a <= 0 ? '' : `<g ${op(a)}><rect x="${n2(x)}" y="${n2(y)}" width="${w}" height="${h}" rx="11" fill="${c || DARK}" stroke="${rim || (c ? c : '#3a4258')}" stroke-width="${rim ? 3.5 : 2}"/>${flat(mth(x + w / 2, y + h / 2 + size * 0.34, s === 'e' ? '/e/' : s, ink || (c ? '#0f121a' : C.ink), size))}</g>`;

function drawTitle(root, step, u) {
  // the squares of the plane in five colours: one is a subgroup of the grid, the other four are its cosets, which light up in turn
  const s = 84, cols = [C.acc, C.g, C.o, C.b, '#d98be0'], dx = u * 120, dy = u * 46; let o = '';
  for (let i = -3; i < 17; i++) for (let j = -2; j < 10; j++) { const k = (((i + 2 * j) % 5) + 5) % 5, a = k === 0 ? 0.62 : 0.05 + 0.5 * go(u, 0.12 * k + 0.02, 0.12 * k + 0.12) * (1 - 0.35 * go(u, 0.7, 0.8)); o += `<rect x="${n2(i * s + dx - 40)}" y="${n2(j * s + dy - 60)}" width="${s - 8}" height="${s - 8}" rx="12" fill="${cols[k]}" ${op(a)}/>`; }
  put(root, '.fig', svg(1280, 720, o, null));
}

function drawClock(root, step, u) {
  // Z12 as a clock: the triangle 0, 4, 8 is turned by one, two and three hours, and at last by four
  const c = [280, 250], R = 184, on = at(step, u), P = k => spot(c, R, k, 12), tri = (h, k, a) => a <= 0 ? '' : area(PX, [0, 4, 8].map(x => P(x + h)), COS[k], `fill-opacity="${n2(0.13 * a)}" stroke="${COS[k]}" stroke-opacity="${n2(0.85 * a)}" stroke-width="3.5" stroke-linejoin="round"`);
  const h0 = on(0, 0.27), t1 = on(0, 0.46, 0.09), t2 = on(1, 0.04, 0.06), t3 = on(1, 0.12, 0.06), back = step === 1 ? 4 * go(u, 0.5, 0.6) : 0, again = step === 1 ? 4 * go(u, 0.72, 0.82) : 0, quiet = step < 2 ? 1 : 1 - 0.75 * go(u, 0.02, 0.08);
  let o = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#2c3346" stroke-width="2"/>`;
  o += tri(3 * t3, 3, quiet * (t3 > 0 ? 1 : 0)) + tri(2 * t2, 2, quiet * (t2 > 0 ? 1 : 0)) + tri(t1 + again, 1, t1 > 0 ? 1 : 0) + tri(back, 0, h0);
  const lit = [h0, on(0, 0.55), on(1, 0.09), on(1, 0.17)], arr = on(2, 0.42, 0.1);
  if (arr > 0) [0, 4, 8].forEach(h => { o += link(P(h), P(h + 1), '#ffffff', 4, { r: 29, bend: 11, head: true, op: arr }); });
  for (let k = 0; k < 12; k++) { const a = lit[k % 4], q = step > 1 && k % 4 > 1 ? (quiet - 0.25) / 0.75 : 1; o += node(P(k), String(k), { r: 25, size: 24, op: 0.55 + 0.45 * q, ring: q < 1 ? COS[k % 4] : C.ink2 }) + disc(P(k), k, COS[k % 4], { op: a * q }); }
  o += halo(P(0), C.y, step === 0 ? during(u, 0.73, 0.9) : 0) + (step === 1 ? halo(P(1), '#ffffff', during(u, 0.68, 0.99)) + halo(P(5), '#ffffff', during(u, 0.76, 0.99)) : '');
  put(root, '.fig', svg(560, 500, o));
}

function drawPlane(root, step, u) {
  // a line through zero and its translates; the unit circle and its multiples
  const p = plane(540, 400, [-4.05, 4.05], [-3, 3]), d = unit([2, 1]), n = [-d[1], d[0]], L = (t, col, w, a) => line(p, ...add(scl(n, t), d, -9), ...add(scl(n, t), d, 9), col, w, op(a)); let o = grid(p), e = grid(p);
  const mv = 1.3 * go(u, 0.43, 0.49), more = k => 0.55 * go(u, 0.49 + 0.012 * k, 0.52 + 0.012 * k), a = go(u, 0.33, 0.38);
  for (let k = 1; k < 7; k++) [k, -k].forEach(z => { if (z !== 2) o += L(0.65 * z, C.g, 2.5, more(k)); });
  o += L(mv, C.g, 4.5, go(u, 0.42, 0.44)) + L(0, C.acc, 5.5, a) + (mv > 0 ? arrow(p, 0, 0, ...scl(n, mv), '#ffffff', 4) + mth(p.X(n[0] * mv) - 16, p.Y(n[1] * mv / 2) + 6, '*v*', C.ink, 24, 'end', op(go(u, 0.47, 0.5))) : '') + tag(p.X(2.9), p.Y(1.45) + 9, '/H/', C.acc, 40, a) + tag(p.X(1.75), p.Y(2.33) + 9, '*v* + /H/', C.g, 88, go(u, 0.48, 0.51));
  const b = go(u, 0.76, 0.81), r = lerp(1, 2, go(u, 0.86, 0.91)), O = (R, col, w, z) => `<circle cx="${n2(p.X(0))}" cy="${n2(p.Y(0))}" r="${n2(R * 66.67)}" fill="none" stroke="${col}" stroke-width="${w}" ${op(z)}/>`, w = [Math.cos(35 * RAD), Math.sin(35 * RAD)];
  [0.5, 1.5, 2.5, 3, 3.5, 4, 4.5].forEach((R, k) => { e += O(R, C.g, 2.5, 0.55 * go(u, 0.9 + 0.01 * k, 0.93 + 0.01 * k)); });
  e += O(r, C.g, 4.5, go(u, 0.85, 0.87)) + O(1, C.acc, 5.5, b) + (r > 1 ? arrow(p, 0, 0, ...scl(w, r), '#ffffff', 4) + tag(p.X(w[0] * r) + 21, p.Y(w[1] * r) - 8, '/a/', C.ink, 26, go(u, 0.89, 0.92)) + tag(p.X(-1.42), p.Y(1.42) + 9, '/aH/', C.g, 48, go(u, 0.89, 0.92)) : '') + tag(p.X(-0.71), p.Y(-0.71) + 9, '/H/', C.acc, 38, b) + `<circle cx="${n2(p.X(0))}" cy="${n2(p.Y(0))}" r="6" fill="${C.bg}" stroke="${C.ink2}" stroke-width="2.5"/>`;
  figs(root, svg(540, 400, o), svg(540, 400, e));
}

const blob = (x, y, rx, ry, col, a = 1, wd = 3) => a <= 0 ? '' : `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${rx}" ry="${ry}" fill="${col}" fill-opacity="${n2(0.13 * a)}" stroke="${col}" stroke-width="${wd}" stroke-opacity="${n2(a)}"/>`;
function drawLemma(root, step, u) {
  // step 0: H is sent to aH; step 1: two cosets with a common element slide into one; step 2: the test
  const on = at(step, u), Y = k => 118 + 62 * k, X = k => [12, -34, 26, -22, 16][k]; let o = '';
  if (step === 0 || (step === 1 && u < 0.06)) {
    const f = step > 0 ? 1 - go(u, 0, 0.05) : 1, NM = ['/e/', '/h/', '/k/', '', ''], NA = ['/a/', '/ah/', '/ak/', '', '']; let s = blob(158, 242, 108, 190, C.acc) + blob(482, 242, 108, 190, C.g, on(0, 0.23)) + mth(158, 36, '/H/', C.acc, 30) + mth(482, 36, '/aH/', C.g, 30, 'middle', op(on(0, 0.23)));
    for (let k = 0; k < 5; k++) { const g = on(0, 0.24 + 0.045 * k, 0.07), A = [158 + X(k), Y(k)], B = [482 + X(k), Y(k)]; if (g > 0) s += arrow(PX, A[0] + 12, A[1], lerp(A[0] + 12, B[0] - 11, g), B[1], '#8790aa', 3); s += dot(PX, ...A, C.acc, 9, '') + dot(PX, ...B, C.g, 9, op(go(g, 0.8, 1))) + (NM[k] ? mth(A[0] - 20, A[1] + 7, NM[k], C.ink, 24, 'end') + mth(B[0] + 20, B[1] + 7, NA[k], C.ink, 24, 'start', op(go(g, 0.8, 1))) : ''); }
    const bad = step > 0 ? 0 : during(u, 0.58, 0.82); s += bad > 0 ? arrow(PX, 158 + X(2) + 12, Y(2), 482 + X(1) - 10, Y(1) + 7, C.r, 4, bad) : '';
    o += `<g ${op(f)}>${s}</g>`;
  }
  if (step === 1 || (step === 2 && u < 0.06)) {
    const f = step > 1 ? 1 - go(u, 0, 0.05) : go(u, 0.03, 0.09), z = on(1, 0.76, 0.16), one = on(1, 0.91), xa = lerp(232, 320, z), xb = lerp(408, 320, z), c = [320, 250], q = on(1, 0.24);
    o += `<g ${op(f)}>` + blob(xa, 250, 150, 168, C.g, 1, 3.5) + blob(xb, 250, 150, 168, C.o, 1, 3.5) + dot(PX, lerp(150, 235, z), 300, C.g, 9, '') + mth(lerp(150, 235, z) - 16, 306, '/a/', C.ink, 26, 'end') + dot(PX, lerp(490, 405, z), 300, C.o, 9, '') + mth(lerp(490, 405, z) + 16, 306, '/b/', C.ink, 26, 'start')
      + mth(xa - 70 + 0 * z, 62, '/aH/', C.g, 30, 'middle', op(1 - z)) + mth(xb + 70, 62, '/bH/', C.o, 30, 'middle', op(1 - z)) + mth(320, 58, '/aH/ = /cH/ = /bH/', C.ink, 30, 'middle', op(one)) + (q > 0 ? dot(PX, ...c, C.y, 11, op(q)) + mth(320, 226, '/c/', C.y, 28, 'middle', op(q)) : '') + '</g>';
  }
  if (step === 2) {
    const f = go(u, 0.04, 0.1), e = [150, 150], h = [150, 330], a = [482, 150], b = [482, 330], t = go(u, 0.36, 0.42), v = go(u, 0.48, 0.54);
    o += `<g ${op(f)}>` + blob(150, 242, 108, 190, C.acc) + blob(482, 242, 108, 190, C.g) + mth(150, 36, '/H/', C.acc, 30) + mth(482, 36, '/aH/ = /bH/', C.g, 30, 'middle', op(t)) + link(e, a, '#8790aa', 3.5, { r: 13, head: true, op: v }) + link(h, b, '#8790aa', 3.5, { r: 13, head: true, op: v }) + mth(318, 134, '/a/ ·', C.ink2, 24, 'middle', op(v)) + mth(318, 314, '/a/ ·', C.ink2, 24, 'middle', op(v))
      + link(e, h, C.y, 4, { r: 13, head: true, op: v }) + link(a, b, C.y, 4, { r: 13, head: true, op: v }) + dot(PX, ...e, C.acc, 10, '') + dot(PX, ...a, C.g, 10, '') + dot(PX, ...b, C.g, 10, '') + dot(PX, ...h, C.acc, 10, op(v)) + mth(e[0], 122, '/e/', C.ink, 26) + mth(a[0], 122, '/a/', C.ink, 26) + mth(b[0], 370, '/b/', C.ink, 26) + mth(h[0], 372, '/a/^{−1}/b/', C.y, 26, 'middle', op(v)) + '</g>';
  }
  put(root, '.fig', svg(640, 470, o));
}

const S3 = [['e', '(1 3)', '(2 3)'], ['(1 2)', '(1 2 3)', '(1 3 2)']], SX = j => 22 + 172 * j, SY = i => 34 + 138 * i, SQ = n => { const i = S3.findIndex(r => r.includes(n)); return [i, S3[i].indexOf(n)]; };
const tag = (x, y, s, c, w, a) => a <= 0 ? '' : `<rect x="${n2(x - w / 2)}" y="${n2(y - 25)}" width="${w}" height="36" rx="8" fill="#131722" ${op(0.92 * a)}/>` + mth(x, y, s, c, 26, 'middle', op(a));   // a label on lines
/** The six elements of S3; each pair [names, colour, opacity of its first and of its second element] is one coset. */
function pairs(list, a) {
  let o = ''; const mid = n => { const [i, j] = SQ(n); return [SX(j) + 76, SY(i) + 32]; };
  list.forEach(([[x, y], c, , g]) => { o += line(PX, ...mid(x), ...mid(y), c, 15, op(0.75 * g)); });
  S3.forEach((r, i) => r.forEach((n, j) => { const hit = list.find(z => z[0].includes(n)), f = hit ? hit[hit[0].indexOf(n) ? 3 : 2] : 0; o += tile(SX(j), SY(i), 152, 64, n, null, { size: 26 }) + tile(SX(j), SY(i), 152, 64, n, hit ? hit[1] : null, { size: 26, op: f }); }));
  return `<g ${op(a)}>` + o + '</g>';
}
function drawSides(root, step, u) {
  const on = at(step, u), l = [[['e', '(1 2)'], C.acc, on(0, 0.29), on(0, 0.36)], [['(1 3)', '(1 2 3)'], C.g, on(0, 0.46), on(0, 0.77)], [['(2 3)', '(1 3 2)'], C.o, on(0, 0.88), on(0, 0.92)]], r = [[['e', '(1 2)'], C.acc, on(1, 0.08), on(1, 0.08)], [['(1 3)', '(1 3 2)'], C.g, on(1, 0.14), on(1, 0.38)], [['(2 3)', '(1 2 3)'], C.o, on(1, 0.5), on(1, 0.54)]];
  figs(root, svg(540, 272, pairs(l, on(0, 0.08))), svg(540, 272, pairs(r, 1)));
  root.querySelector('.mv').style.transform = `translateX(${n2(298 * (1 - on(1, 0.005, 0.055)))}px)`;
}

const POOL = ['(1 2)(3 4)', '(1 2 3)', '(1 4 3)', '(2 3 4)', 'e', '(1 4)(2 3)', '(1 3 4)', '(1 2 4)', '(2 4 3)', '(1 3)(2 4)', '(1 4 2)', '(1 3 2)'];
function drawCut(root, step, u) {
  // the twelve elements of A4 fly from the pool on the left into the cosets on the right; in step 2 twelve squares and pieces of five
  const on = at(step, u), T = [0.36, 0.55, 0.75, 0.87], fade = step < 2 ? 1 : 1 - go(u, 0.02, 0.08); let o = '', top = '';
  if (fade > 0) {
    POOL.forEach((n, i) => { const x = 14 + 118 * (i % 3), y = 40 + 70 * (i / 3 | 0), k = CUT.findIndex(c => c.includes(n)), j = CUT[k].indexOf(n), X = 452 + 180 * k, Y = 58 + 82 * j, s = on(0, T[k] + (j ? 0.04 + 0.01 * j : 0), 0.06), pick = j === 0 && k ? on(0, T[k] - 0.05, 0.02) : 0, w = lerp(108, 156, s), h = lerp(60, 72, s); o += `<rect x="${x}" y="${y}" width="108" height="60" rx="11" fill="none" stroke="#2c3346" stroke-width="2" stroke-dasharray="6 6"/>`; const t = tile(lerp(x, X, s), lerp(y, Y, s), n2(w), n2(h), n, s > 0 || pick > 0 ? COS[k] : null, { size: lerp(20, 25, s), op: on(0, 0.2 + 0.008 * i) || 0 }); if (s > 0 && s < 1) top += t; else o += t; });
    CUT.forEach((c, k) => { o += mth(452 + 180 * k + 78, 42, k ? ['', '/aH/', '/bH/', '/cH/'][k] : '/H/', COS[k], 28, 'middle', op(on(0, T[k] + 0.03))); });
  }
  let e = ''; if (step > 1) { const a = go(u, 0.07, 0.13); for (let i = 0; i < 12; i++) { const g = i < 5 ? go(u, 0.42, 0.46) : i < 10 ? go(u, 0.48, 0.52) : 0, x = 76 + 86 * i; e += tile(x, 130, 72, 72, '', null, {}) + tile(x, 130, 72, 72, '', i < 5 ? C.r : '#b95672', { op: g }); } [[0, 5, 0.42, '5'], [5, 10, 0.48, '5'], [10, 12, 0.55, '2 left over']].forEach(([i, j, t, s]) => { const f = go(u, t, t + 0.04), x0 = 76 + 86 * i, x1 = 76 + 86 * j - 14; e += path(PX, [[x0, 218], [x0, 230], [x1, 230], [x1, 218]], i > 9 ? C.y : C.r, 3, op(f)) + sub((x0 + x1) / 2, 262, s, i > 9 ? C.y : C.r, 26, `font-weight="700" ${op(f)}`); }); e = `<g ${op(a)}>` + sub(584, 96, 'twelve elements', C.ink2, 24) + e + '</g>'; }
  put(root, '.fig', svg(1168, 326, (fade > 0 ? `<g ${op(fade)}>` + o + top + '</g>' : '') + e));
}

function drawOrder(root, step, u) {
  // the powers of an element on a wheel; then the units modulo 15: the powers of 2, and the coset of 7
  const on = at(step, u), s = on(1, 0.02, 0.08), c = [lerp(320, 160, s), 214], R = lerp(118, 108, s), c2 = [480, 214], NA = ['/e/', '/a/', '/a/^{2}', '/a/^{3}'], N1 = [1, 2, 4, 8], N2 = [7, 14, 13, 11]; let o = '';
  const show = k => on(0, 0.23 + 0.05 * k), arc = k => step > 0 ? (s < 1 ? 1 - s : on(1, [0.405, 0.428, 0.45, 0.495][k], 0.025)) : go(u, 0.26 + 0.05 * k, 0.31 + 0.05 * k), num = on(1, 0.09), alive = on(1, 0.4), P = (z, k) => spot(z, R, k, 4), two = on(1, 0.7);
  for (let k = 0; k < 4; k++) o += link(P(c, k), P(c, k + 1), C.acc, 4.5, { r: 36, bend: 17, head: true, op: arc(k) }) + (step > 0 ? link(P(c2, k), P(c2, k + 1), C.g, 4.5, { r: 36, bend: 17, head: true, op: on(1, 0.7 + 0.015 * k) }) : '');
  for (let k = 0; k < 4; k++) { const q = P(c, k), a = step > 0 ? 1 - s : 1; if (a > 0) o += `<g ${op(show(k) * a)}>` + dot(PX, ...q, C.acc, 31, '') + flat(mth(q[0], q[1] + 9, NA[k], '#0f121a', 27)) + '</g>'; if (num > 0) o += node(q, String(N1[k]), { r: 31, size: 27, op: num }) + disc(q, N1[k], C.acc, { r: 31, size: 27, op: on(1, [0.395, 0.415, 0.435, 0.46][k], 0.025) }) + node(P(c2, k), String(N2[k]), { r: 31, size: 27, op: num }) + disc(P(c2, k), N2[k], C.g, { r: 31, size: 27, op: two }); }
  if (step === 0 || u < 0.04) { const v = step ? 1 : u, j = 8 * seg(v, 0.76, 0.97), k = Math.floor(j + 1e-6), z = k + ease(j - k), q = spot(c, R + 52, z, 4); if (v > 0.74) o += `<g ${op(step ? 1 - go(u, 0, 0.04) : go(u, 0.74, 0.76))}>` + dot(PX, ...q, '#ffffff', 9, '') + mth(320, 208, `/a/^{${k}}` + (k % 4 ? '' : ' = /e/'), C.ink, 34, 'middle') + sub(320, 246, 'here |G| = 8', C.ink3, 20) + '</g>'; }
  if (step > 0) o += mth(160, 222, '⟨2⟩', C.acc, 30, 'middle', op(on(1, 0.6))) + mth(480, 222, '7⟨2⟩', C.g, 30, 'middle', op(two)) + sub(320, 424, 'an arrow multiplies by 2, modulo 15', C.ink3, 20, op(on(1, 0.42)));
  put(root, '.fig', svg(640, 440, o));
}

function drawSmall(root, step, u) {
  let old = ''; if (step < 1 || u < 0.09) { const v = u; if (step > 0) u = 1;   // seven elements: the powers of a, of its square and of its cube each visit all of them
    const c = [280, 240], R = 182, P = k => spot(c, R, k, 7), T = [[0.52, 0.62], [0.63, 0.73], [0.74, 0.84]], cols = [C.acc, C.g, C.o]; let o = ''; const cur = u > 0.735 ? 2 : u > 0.625 ? 1 : 0;
    T.forEach(([a, b], g) => { const j = 7 * seg(u, a, b), f = g === cur ? 1 : 0.16; for (let k = 0; k < Math.ceil(j); k++) { const p = P(k * (g + 1)), q = P((k + 1) * (g + 1)), z = clamp(j - k); o += z >= 1 ? link(p, q, cols[g], 4, { r: 31, head: true, op: f }) : line(PX, ...p, lerp(p[0], q[0], z), lerp(p[1], q[1], z), cols[g], 4); } });
    for (let k = 0; k < 7; k++) o += node(P(k), '', { r: 28 }) + mth(P(k)[0], P(k)[1] + 9, k ? (k > 1 ? `/a/^{${k}}` : '/a/') : '/e/', C.ink, 26, 'middle', op(k > 1 ? go(u, 0.51 + 0.0143 * k, 0.53 + 0.0143 * k) : k ? go(u, 0.48, 0.51) : 1));   // the powers get their names when the first way reaches them
    T.forEach(([a, b], g) => { if (g !== cur) return; const j = Math.floor(7 * seg(u, a, b) + 1e-6); if (u > a) for (let k = 0; k <= Math.min(6, j); k++) { const n = (k * (g + 1)) % 7; o += dot(PX, ...P(n), cols[g], 28, '') + flat(mth(P(n)[0], P(n)[1] + 9, n ? (n > 1 ? `/a/^{${n}}` : '/a/') : '/e/', '#0f121a', 26)); } });
    if (step < 1) { put(root, '.fig', svg(560, 480, o)); return; }
    u = v; old = `<g ${op(1 - go(u, 0.02, 0.09))}>${o}</g>`;
  }
  const on = at(step, u), G = (c, r, n, col, a, head, turn = 1) => { const P = k => spot(c, r, turn * k, n); let s = ''; for (let k = 0; k < n; k++) s += link(P(k), P(k + 1), col, 3.5, { r: 11, head, op: a }); return s; }, D = (c, r, n, a, a0) => Array.from({ length: n }, (_, k) => dot(PX, ...spot(c, r, k, n, a0), C.ink, 8, op(a))).join('');
  const a = on(1, 0.355), b = on(1, 0.405), c = on(1, 0.715), d = on(1, 0.76), p4 = on(1, 0.09), p6 = on(1, 0.15), V = [spot([420, 105], 72, 0.5, 4), spot([420, 105], 72, 1.5, 4), spot([420, 105], 72, 2.5, 4), spot([420, 105], 72, 3.5, 4)]; let o = '';
  o += G([140, 105], 72, 4, C.acc, a, true) + D([140, 105], 72, 4, p4) + mth(140, 216, 'ℤ_{4}', C.ink, 27, 'middle', op(a));
  o += [[0, 1, C.acc], [2, 3, C.acc], [1, 2, C.g], [3, 0, C.g]].map(([i, j, k]) => link(V[i], V[j], k, 3.5, { r: 11, op: b })).join('') + V.map(q => dot(PX, ...q, C.ink, 8, op(p4))).join('') + mth(420, 216, '/V/_{4}', C.ink, 27, 'middle', op(b));
  o += G([140, 345], 80, 6, C.acc, c, true) + D([140, 345], 80, 6, p6) + mth(140, 464, 'ℤ_{6}', C.ink, 27, 'middle', op(c));
  o += G([420, 352], 88, 3, C.acc, d, true) + G([420, 352], 34, 3, C.acc, d, true, -1) + [0, 1, 2].map(k => link(spot([420, 352], 88, k, 3), spot([420, 352], 34, k, 3), C.g, 3.5, { r: 11, op: d })).join('') + D([420, 352], 88, 3, p6) + D([420, 352], 34, 3, p6) + mth(420, 464, '/S/_{3}', C.ink, 27, 'middle', op(d));
  put(root, '.fig', svg(560, 480, old + line(PX, 280, 24, 280, 456, C.rule, 1.5, op(p4)) + line(PX, 24, 240, 536, 240, C.rule, 1.5, op(p4)) + o));
}

const gcd = (a, b) => b ? gcd(b, a % b) : a, power = (a, k, n) => { let x = 1; for (let i = 0; i < k; i++) x = x * a % n; return x; };
/** The remainders modulo n on a clock, and the way of the powers of a: j steps from 1. The units are purple once `lit`. */
function dial(c, R, n, a, j, { lit = 1, r = 27, col = C.g, from = 0, all = 0 } = {}) {
  const P = k => spot(c, R, k, n), units = Array.from({ length: n }, (_, k) => gcd(k, n) === 1), done = Math.floor(j + 1e-6); let o = `<circle cx="${c[0]}" cy="${c[1]}" r="${R}" fill="none" stroke="#2c3346" stroke-width="2"/>`;
  let len = 1; while (power(a, len, n) !== 1) len++;
  if (all > 0) for (let k = 0; k < len; k++) o += link(P(power(a, k, n)), P(power(a, k + 1, n)), '#4a5478', 3, { r: r + 3, head: true, op: all });
  for (let k = from; k < j; k++) { const p = P(power(a, k, n)), q = P(power(a, k + 1, n)), z = clamp(j - k); o += z >= 1 ? link(p, q, col, 4.5, { r: r + 3, head: true }) : line(PX, ...p, lerp(p[0], q[0], ease(z)), lerp(p[1], q[1], ease(z)), col, 4.5); }
  units.forEach((g, k) => { o += node(P(k), String(k), { r, size: 26, op: g ? 1 : 1 - 0.65 * lit, ring: C.ink3 }) + (g ? disc(P(k), k, C.acc, { r, size: 26, op: lit }) : ''); });
  if (j > from) for (let k = from; k <= done; k++) { const v = power(a, k, n); o += disc(P(v), v, col, { r, size: 26 }); }
  return o;
}
function drawEuler(root, step, u) {
  const c = [270, 240]; let o = '', k = 0;
  if (step < 1) { const j = 6 * seg(u, 0.69, 0.9); k = Math.floor(j + 1e-6); o = dial(c, 180, 9, 2, j, { lit: go(u, 0.44, 0.5) }); }
  else { const j = 6 * seg(u, 0.635, 0.79), f = go(u, 0.02, 0.07); k = f < 1 ? 6 : Math.floor(j + 1e-6); o = (f < 1 ? `<g ${op(1 - f)}>${dial(c, 180, 9, 2, 6)}</g>` : '') + `<g ${op(f)}>${dial(c, 180, 7, 3, j, { lit: go(u, 0.12, 0.2) })}</g>`; }
  put(root, '.fig', svg(540, 480, o)); const [a, n] = step < 1 || u < 0.05 ? [2, 9] : [3, 7]; put(root, '.rd-k', `${a}<sup style="font-size:22px">${k}</sup>`); say(root, '.rd-v', power(a, k, n)); say(root, '.rd-m', `remainder modulo ${n}`);
}
function drawPowers(root, step, u) {
  // step 0: sixteen rounds and four steps; step 1: the powers of 3 modulo 100, by squaring
  const c = [270, 240]; let ring = '';
  if (step > 0 && u < 0.05) ring += `<g ${op(1 - go(u, 0, 0.05))}>${dial(c, 180, 7, 3, 100, { from: 96, all: 1, col: C.o })}</g>`;
  if (step > 0 && u < 0.5) {   // the exponent runs round a ring of forty: fifty rounds, and 26 is left
    const k = 2026 * ease(seg(u, 0.22, 0.4)), z = Math.floor(k + 1e-6), last = go(u, 0.4, 0.43), w = k % 40, a = go(u, 0.03, 0.08) * (1 - go(u, 0.45, 0.49)); let s = '';
    for (let i = 0; i < 40; i++) s += dot(PX, ...spot(c, 178, i, 40), last > 0 && i > 0 && i <= 26 ? C.o : '#4a5478', i % 10 ? 6 : 9, '');
    [0, 10, 20, 30].forEach(i => { const q = spot(c, 212, i, 40); s += text(q[0], q[1] + 8, String(i), C.ink2, 22); });
    { const q = spot(c, 212, 26, 40); s += text(q[0], q[1] + 8, '26', C.o, 24, 'middle', `font-weight="700" ${op(last)}`); }
    s += dot(PX, ...spot(c, 178, w, 40), '#ffffff', 12, '') + mth(270, 226, `3^{${z}}`, C.ink, 44, 'middle') + sub(270, 276, `${z / 40 | 0} full rounds of 40`, C.ink2, 22); ring += `<g ${op(a)}>${s}</g>`;
  }
  if (step < 1) { const k = u < 0.45 ? 6 * seg(u, 0.25, 0.41) : u < 0.7 ? 6 + 90 * seg(u, 0.46, 0.62) : 96 + 4 * seg(u, 0.735, 0.848), z = Math.floor(k + 1e-6), fast = u >= 0.45 && u < 0.7; put(root, '.fig', svg(540, 480, fast || u >= 0.7 ? dial(c, 180, 7, 3, u >= 0.7 ? k : z, { from: u >= 0.7 ? 96 : Math.max(6, z - 1), all: 1, col: u >= 0.7 ? C.o : C.g }) : dial(c, 180, 7, 3, k))); put(root, '.rd-k', `3<sup style="font-size:22px">${z}</sup>`); say(root, '.rd-v', power(3, z, 7)); say(root, '.rd-r', z / 6 | 0); return; }
  const L = [['/3/^{5} = 243', '43', 0.5], ['43^{2} = 1849', '49', 0.64], ['49^{2} = 2401', '01', 0.74]], nm = ['3^{5}', '3^{10}', '3^{20}']; let o = '';
  L.forEach(([w, v, t], i) => { const f = go(u, t, t + 0.05), y = 26 + 128 * i; if (i) o += arrow(PX, 88, y - 38, 88, y - 6, C.ink2, 4, f) + sub(150, y - 14, 'square', C.ink3, 20, op(f)); o += tile(20, y, 136, 76, nm[i], null, { size: 30, op: f }) + mth(276, y + 48, w.replace(/\//g, ''), C.ink2, 26, 'middle', op(f)) + mth(396, y + 48, '→', C.ink3, 26, 'middle', op(f)) + tile(428, y, 92, 76, v, C.acc, { size: 32, op: f }); });
  const f = go(u, 0.83, 0.88), g = go(u, 0.93, 0.97); o += line(PX, 20, 392, 520, 392, C.rule, 2, op(f)) + mth(212, 446, '1 · 43 · 3 = 129', C.ink, 28, 'middle', op(f)) + mth(396, 446, '→', C.ink3, 26, 'middle', op(g)) + tile(428, 404, 92, 66, '29', C.o, { size: 32, op: g });
  put(root, '.fig', svg(540, 480, ring + o));
}

const THREE = A4.slice(4), OTHER = A4.slice(0, 4), SLOT = (b, i) => [(b ? 330 : 16) + 10 + 138 * (i % 2), 62 + 76 * (i / 2 | 0)];
function drawConverse(root, step, u) {
  if (step === 3 && u < 0.05) { drawConverse(root, 2, 1); const old = root.querySelector('.fig svg').innerHTML; put(root, '.fig', svg(640, 460, `<g ${op(1 - go(u, 0, 0.05))}>${old}</g>`)); return; }
  const on = at(step, u); let o = '';
  if (step < 3) {   // two boxes with six places each: H and the rest; below them the elements of A4
    const b0 = on(0, 0.83), b1 = on(0, 0.93), full = on(2, 0.66, 0.02); [[0, C.acc, '/H/', b0], [1, C.ink3, step === 1 && u > 0.42 || step > 1 ? 'the rest = /gH/' : 'the rest', b1]].forEach(([b, c, t, a]) => { const x = b ? 330 : 16; o += `<g ${op(a)}><rect x="${x}" y="50" width="294" height="236" rx="18" fill="${c}" fill-opacity="0.08" stroke="${c}" stroke-width="3"/>` + mth(x + 147, 34, t, b ? C.ink2 : c, 26); for (let i = 0; i < 6; i++) { const [X, Y] = SLOT(b, i); o += `<rect x="${X}" y="${Y}" width="136" height="60" rx="11" fill="none" stroke="#3a4258" stroke-width="2" stroke-dasharray="6 6"/>`; } o += '</g>'; });
    let fly = ''; [...THREE, ...OTHER].forEach((n, i) => { const X = 16 + 102 * (i % 6), Y = 322 + 66 * (i / 6 | 0), t = i < 8, s = t && i < 6 ? on(2, 0.66 + 0.022 * i, 0.06) : 0, bad = t && i > 5 ? on(2, 0.82) : 0, q = SLOT(0, i), a = on(0, 0.12 + 0.01 * i), dimmed = t ? 1 : 1 - 0.7 * on(2, 0.03); o += s > 0 ? `<rect x="${X}" y="${Y}" width="96" height="56" rx="11" fill="none" stroke="#2c3346" stroke-width="2"/>` : ''; const tl = tile(lerp(X, q[0] + 4, s), lerp(Y, q[1] + 4, s), n2(lerp(96, 128, s)), n2(lerp(56, 52, s)), n, bad > 0.5 ? C.r : t && on(2, 0.04) > 0 ? C.g : null, { size: 19 + 3 * s, op: a * dimmed }); if (s > 0) fly += tl; else o += tl; }); o += fly;
    if (step === 1 || u < 0.04) { const out = step > 1 ? 1 - go(u, 0, 0.04) : 1; if (step > 1) u = 1; if (step > 0) { const g = (q, s, c, a) => a <= 0 ? '' : `<g ${op(a)}>` + dot(PX, ...q, c, 29, '') + flat(mth(q[0], q[1] + 9, s, '#0f121a', 27)) + '</g>', c1 = during(u, 0.18, 0.34), c2 = go(u, 0.35, 0.4), q = go(u, 0.55, 0.59), mv = go(u, 0.9, 0.97), A = [84, 168], B = [236, 168], D = [398, 168], E = [552, 168]; o += `<g ${op(out)}>` + g(A, '/g/', C.acc, c1) + g(B, '/g/^{2}', C.acc, c1) + link(A, B, C.ink, 4, { r: 32, bend: -16, head: true, op: c1 }) + g(D, '/g/', C.o, c2) + (q > 0 ? g([lerp(E[0], 160, mv), lerp(168, 168, mv) - 70 * Math.sin(Math.PI * mv)], '/g/^{2}', mv > 0.5 ? C.acc : C.r, q) + (mv <= 0 ? link(D, E, C.r, 4, { r: 32, bend: -16, head: true, op: q }) : '') : '') + '</g>'; } }
  } else {   // the divisors of 12, and which of them are orders of subgroups of A4
    const f = go(u, 0.05, 0.1), h = go(u, 0.55, 0.6), G = ['{/e/}', '⟨(1 2)(3 4)⟩', '⟨(1 2 3)⟩', '{/e/, (1 2)(3 4), (1 3)(2 4), (1 4)(2 3)}', 'no subgroup', '/A/_{4}'];
    [1, 2, 3, 4, 6, 12].forEach((d, i) => { const y = 92 + 66 * i, no = d === 6, x = 128; o += disc([58, y], d, no ? C.r : C.g, { r: 25, size: 25 }) + (no ? path(PX, [[x - 12, y - 12], [x + 12, y + 12]], C.r, 5) + path(PX, [[x + 12, y - 12], [x - 12, y + 12]], C.r, 5) : path(PX, [[x - 13, y], [x - 3, y + 11], [x + 14, y - 12]], C.g, 5)) + mth(178, y + 8, G[i], no ? C.r : C.ink, 24, 'start') + (d === 2 || d === 3 ? halo([58, y], '#ffffff', h, 32) + text(604, y + 8, 'prime', C.y, 22, 'end', op(h)) : ''); });
    o = `<g ${op(f)}>` + sub(320, 38, 'the divisors of 12, and subgroups of A₄ of that order', C.ink2, 22) + o + '</g>';
  }
  put(root, '.fig', svg(640, 460, o));
}

function drawQuestion(root, step, u) { const j = step < 1 ? 0 : 5 * seg(u, 0.785, 0.905); put(root, '.fig', svg(540, 480, dial([270, 240], 186, 11, 5, j, { r: 26 }))); }

const cap = s => `<p class="center soft small" style="margin-top:8px">${s}</p>`, br = R`\ `, pc = s => R`(${s.split('').join(br)})`, set = s => R`\{${s}\}`, Hc = col(C.acc, 'H');
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(4, 'Cosets and<br>Lagrange’s theorem', 'A subgroup cuts a group into equal pieces', 'Abstract Algebra'),
    steps: [{ anim: true, say: 'Welcome to this class on cohsets and Lagronge’s theorem. Can a group with twelve elements have a subgroup with five elements? One short argument shows that the answer is no, for every such group. The idea is to cut a group into equal pieces.' }],
  },
  {
    id: 'clock', chapter: 'Cosets on a clock', draw: drawClock,
    html: head(1, 'Cosets on a clock') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div class="facts" style="gap:10px"><div data-at="0:0.28">${m(R`${Hc} = ${set('0, 4, 8')}`)} &nbsp;in ${m(R`\mathbb{Z}_{12}`)}, a subgroup</div><div data-at="0:0.57">${m(R`1 + ${Hc} = ${col(C.g, set('1, 5, 9'))}`)}</div><div data-at="1:0.05">${m(R`2 + ${Hc} = ${col(C.o, set('2, 6, 10'))}`)}</div><div data-at="1:0.13">${m(R`3 + ${Hc} = ${col(C.b, set('3, 7, 11'))}`)}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.52">${M(R`4 + H = H`)}</div><div data-at="1:0.7">${M(R`1 + H = 5 + H = 9 + H`)}</div></div>
        <div data-s="2" data-gone>${card('Definition · left and right coset', `<div data-at="2:0.4">${M(R`aH = \{ah : h \in H\}`)}</div><div data-at="2:0.72">${M(R`Ha = \{ha : h \in H\}`)}</div>`, 'thm')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Take the numbers from zero to eleven, and add them modulo twelve. Zero, four and eight form a subgroup H. Now add one to all three. We get one, five and nine. This is not a subgroup, because zero is missing. It is called a coset of H.' },
      { anim: true, say: 'Add two instead, and then three. Now every number is in exactly one of four cohsets, and each coset has three elements. If we add four, we are back at H. And one plus H is the same set as five plus H. So a coset has many names.' },
      { anim: true, say: 'In general, let H be a subgroup of a group G, and let ay be an element of G. The left coset ay H contains all products ay h, with h in H. For the right coset H ay, we multiply by ay on the right.' },
    ],
  },
  {
    id: 'plane', chapter: 'Lines and circles', draw: drawPlane,
    html: head(1, 'Lines and circles') + `<div class="stack tight"><div style="display:flex;justify-content:center;gap:56px"><div><div class="fig"></div><p class="center" style="margin-top:14px" data-at="0:0.22">${m(R`(\mathbb{R}^2, +)`)}: &nbsp;<span style="color:${C.acc}">a line through 0</span> and <span style="color:${C.g}">its cosets</span></p></div><div data-at="0:0.58"><div class="fig"></div><p class="center" style="margin-top:14px">${m(R`(\mathbb{C}^\times, \cdot\,)`)}: &nbsp;<span style="color:${C.acc}">the unit circle</span> and <span style="color:${C.g}">its cosets</span></p></div></div></div>`,
    steps: [{ anim: true, say: 'A coset is a copy of the subgroup, moved to another place. In the plane, with addition, let H be a line through zero. Its cohsets are all the lines parallel to it. Or take the non-zero complex numbers, with multiplication, and let H be the unit circle. Its cohsets are all the circles around zero.' }],
  },
  {
    id: 'lemma', chapter: 'Equal or disjoint', draw: drawLemma,
    html: head(2, 'Equal or disjoint') + `<div class="cols" style="gap:36px"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1"><div data-at="0:0.22">${M(R`H \to aH, \qquad h \mapsto ah`)}</div></div><div data-u="1"><div data-at="0:0.66">${M(R`ah = ak \;\Longrightarrow\; h = k`)}</div></div><div data-u="1"><div data-at="0:0.9">${card('Equal size', M(R`|aH| = |H|`, 32), 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.33">${M(R`c = ah \quad\text{with } h \in H`)}</div><div data-at="1:0.48" style="margin-top:14px">${M(R`cH = ahH = aH`)}</div><div data-at="1:0.75" style="margin-top:14px">${M(R`c = bk \;\Longrightarrow\; cH = bH`)}</div><div data-at="1:0.9" style="margin-top:22px">${card('A common element', M(R`aH = bH`, 32), 'ok')}</div></div>
        <div data-s="2" data-gone>${card('Two left cosets', M(R`aH = bH \quad\text{or}\quad aH \cap bH = \varnothing`), 'thm')}</div><div data-s="2" data-gone><div data-at="2:0.35">${card('The test', M(R`aH = bH \iff ${col(C.y, 'a^{-1}b')} \in H`), 'thm')}</div></div><div data-s="2" data-gone><div data-at="2:0.62">${card('For right cosets', M(R`Ha = Hb \iff ab^{-1} \in H`), 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Why do all left cohsets of H have the same size? Send each h in H to ay h. This reaches every element of ay H. And no two elements land on the same place: if ay h equals ay k, cancel ay, and h equals k. So the map is a bijection.' },
      { anim: true, say: 'Can two cohsets overlap only in part? Suppose that ay H and b H share an element c. Then c equals ay h, with h in H. So c H equals ay h H, and that is ay H, because h H is H. In the same way, c H equals b H. So the two cohsets are equal.' },
      { anim: true, say: 'So two left cohsets are either equal, or they have no common element. And there is a test: ay H equals b H exactly when ay inverse b is in H. For right cohsets, the test uses ay b inverse. A common mistake is to mix up the two.' },
    ],
  },
  {
    id: 'sides', chapter: 'Left and right', draw: drawSides,
    html: head(2, 'Left and right') + `<div class="stack tight" style="gap:16px"><div data-at="0:0.2">${M(R`S_3, \qquad ${Hc} = ${set(R`e, ${pc('12')}`)}`)}</div><div style="display:flex;justify-content:center;gap:56px">
        <div class="mv" style="width:540px"><p class="center" style="margin-bottom:12px" data-at="0:0.44">left cosets</p><div class="fig"></div><div style="margin-top:14px" data-at="0:0.62">${M(R`${pc('13')}${pc('12')} = ${col(C.g, pc('123'))}`)}</div><div data-at="0:0.8">${M(R`${pc('13')}H = ${set(R`${pc('13')}, ${pc('123')}`)}`)}</div></div>
        <div style="width:540px" data-at="1:0.05"><p class="center" style="margin-bottom:12px">right cosets</p><div class="fig"></div><div style="margin-top:14px" data-at="1:0.23">${M(R`${pc('12')}${pc('13')} = ${col(C.g, pc('132'))}`)}</div><div data-at="1:0.42">${M(R`H${pc('13')} = ${set(R`${pc('13')}, ${pc('132')}`)}`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'If the group is not abelian, left and right can differ. Take S three, and let H contain the identity and the transposition one two. Multiply H by one three from the left. Reading from right to left, one three times one two is the cycle one, two, three. This gives three left cohsets.' },
      { anim: true, say: 'Now multiply H by one three from the right. One two times one three is the other cycle: one, three, two. So the right cohsets are different pairs. For some subgroups, left and right cohsets agree. They are the subject of the next class.' },
    ],
  },
  {
    id: 'theorem', chapter: 'Lagrange’s theorem', draw: drawCut,
    html: head(3, 'Lagrange’s theorem') + `<div class="stack tight" style="gap:18px;justify-content:flex-start"><div class="fig"></div>
        <div data-u="1" data-gone class="two" style="margin-top:14px"><div class="facts" style="gap:10px"><div data-at="0:0.2">${m(R`G = A_4, \quad |G| = 12`)}</div><div data-at="0:0.36">${m(R`${Hc} = ${set(R`e, ${pc('123')}, ${pc('132')}`)}, \quad |H| = 3`)}</div></div><div class="facts" style="gap:10px"><div data-at="0:0.52">${m(R`a = ${col(C.g, R`${pc('12')}${pc('34')}`)}`)}</div><div data-at="0:0.72">${m(R`b = ${col(C.o, R`${pc('13')}${pc('24')}`)}, \quad c = ${col(C.b, R`${pc('14')}${pc('23')}`)}`)}</div></div></div>
        <div data-s="1" data-u="2" data-gone class="two"><div data-at="1:0.52">${card('Theorem · G finite, H a subgroup', `<p class="center">${m('|H|')} divides ${m('|G|')}</p>` + M(R`|G| = (\text{number of left cosets})\cdot|H|`, 23), 'thm', 'style="height:100%;box-sizing:border-box"')}</div><div data-at="1:0.29">${card('Here', M(R`12 = 4 \cdot 3`, 28) + `<div data-at="1:0.84">${M(R`\text{index } [G : H] = |G| / |H| = 4`, 23)}</div>`)}</div></div>
        <div data-s="2" data-gone><div data-at="2:0.63" style="margin-top:10px">${card('', M(R`5 \nmid 12: \quad \text{no group of order } 12 \text{ has a subgroup of order } 5`), 'bad')}</div></div></div>`,
    steps: [
      { anim: true, say: 'Now we cut a finite group into pieces. These are the twelve elements of A four, and H is a subgroup with three elements. Take an element outside H, and form its left coset. Take an element that is not used yet, and do the same. After four cohsets, the group is used up.' },
      { anim: true, say: 'The pieces do not overlap, they have equal size, and they cover the group. So the order of G is the number of cohsets, times the order of H. This is Lagronge’s theorem: in a finite group, the order of a subgroup divides the order of the group. The number of left cohsets is called the index of H.' },
      { anim: true, say: 'And this answers our first question. You cannot cut twelve elements into pieces of five. So a group of order twelve never has a subgroup of order five.' },
    ],
  },
  {
    id: 'order', chapter: 'The order of an element', draw: drawOrder,
    html: head(3, 'The order of an element') + `<div class="cols" style="gap:36px"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.3">${M(R`\langle a\rangle = \{e, a, a^2, \dots\}, \quad |\langle a\rangle| = \operatorname{ord}(a)`, 23)}</div>
        ${card('Corollary · G finite', `<div data-at="0:0.52">${M(R`\operatorname{ord}(a) \text{ divides } |G|`)}</div><div data-at="0:0.82">${M(R`a^{|G|} = e`)}</div>`, 'thm', 'data-at="0:0.5"')}
        <div data-s="1"><div data-at="1:0.05">${M(R`U(15) = ${set('1, 2, 4, 7, 8, 11, 13, 14')}`, 23)}</div></div><div data-s="1"><div data-at="1:0.6">${M(R`\operatorname{ord}(2) = 4, \qquad 8 = 2 \cdot 4`)}</div></div>
        <div data-s="1"><div data-at="1:0.8">${card('', `<p class="center">${m(R`3 \nmid 8`)}: no element of order 3</p>`, 'bad')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Take an element ay of a finite group. Its powers form a subgroup, and the size of this subgroup is the order of ay. So the order of every element divides the order of the group. It follows that ay, to the power of the order of G, is the identity.' },
      { anim: true, say: 'Look at U fifteen: the eight numbers below fifteen that are coprime to fifteen, multiplied modulo fifteen. The powers of two are one, two, four, eight, and then one again. So two has order four, and its subgroup has two cohsets. An element of order three is impossible, because three does not divide eight.' },
    ],
  },
  {
    id: 'small', chapter: 'Small groups', draw: drawSmall,
    html: head(3, 'Small groups') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow">
        <div data-at="0:0.03">${card('Prime order', `<p>${m(R`|G| = p`)}, a prime number</p><p data-at="0:0.27">${m(R`\operatorname{ord}(a) \mid p`)}, so ${m(R`\operatorname{ord}(a) = 1`)} or ${m('p')}</p><p data-at="0:0.5">If ${m(R`a \neq e`)}, then ${m(R`\operatorname{ord}(a) = p`)} and ${m(R`\langle a\rangle = G`)}.</p><p data-at="0:0.84">So ${m('G')} is cyclic: ${m(R`G \cong \mathbb{Z}_p`)}.</p>`, 'thm')}</div>
        <div data-s="1"><div data-at="1:0.22">${card('Up to isomorphism', `<div data-at="1:0.35">${M(R`\text{order } 4: \quad \mathbb{Z}_4,\; V_4`)}</div><div data-at="1:0.71">${M(R`\text{order } 6: \quad \mathbb{Z}_6,\; S_3`)}</div>`, 'thm')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What if the order of a group is a prime number p? The order of an element can only be one or p. So every element except the identity has order p, and its powers fill the whole group. A group of prime order is cyclic.' },
      { anim: true, say: 'Groups of order four or six are also easy to list. Up to isomorphism, a group of order four is Z mod four, or V four, where every element times itself is the identity. A group of order six is Z mod six or S three. The lesson proves this with Lagronge’s theorem.' },
    ],
  },
  {
    id: 'euler', chapter: 'Euler and Fermat', draw: drawEuler,
    html: head(4, 'Euler and Fermat') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone><div data-at="0:0.26">${M(R`\gcd(a, n) = 1 \;\Longrightarrow\; a \bmod n \,\in\, U(n)`)}</div></div><div data-at="0:0.54">${M(R`|U(n)| = \varphi(n)`)}</div>
        <div data-at="0:0.67">${card('Euler’s theorem', M(R`\gcd(a, n) = 1 \;\Longrightarrow\; a^{\varphi(n)} \equiv 1 \pmod n`, 23), 'thm')}</div>
        <div class="readout" data-at="0:0.66"><div><span>power</span><b class="rd-k"></b></div><div><span class="rd-m"></span><b class="rd-v"></b></div></div>
        <div data-s="1" data-gone><div data-at="1:0.36">${card('Fermat’s little theorem', M(R`p \text{ prime},\; p \nmid a \;\Longrightarrow\; a^{p-1} \equiv 1 \pmod p`, 23), 'thm')}</div></div>
        </div></div>`,
    steps: [
      { anim: true, say: 'Lagronge’s theorem gives us two famous results about numbers. Let ay have no common factor with n. Then its remainder is in the group U n, and this group has phi of n elements. So ay to the power phi of n is congruent to one, modulo n. This is Oiler’s theorem.' },
      { anim: true, say: 'If n is a prime p, all numbers from one to p minus one are in the group. So phi of p is p minus one, and we have Fermat’s little theorem. Here are the powers of three, modulo seven: three, two, six, four, five, one. After six steps, we are back at one.' },
    ],
  },
  {
    id: 'powers', chapter: 'Huge powers', draw: drawPowers,
    html: head(4, 'Huge powers') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone class="stack tight" style="gap:14px">${card('Question', M(R`3^{100} \bmod 7`, 26))}<div class="readout"><div><span>power</span><b class="rd-k"></b></div><div><span>remainder modulo 7</span><b class="rd-v"></b></div><div class="wide"><span>full rounds of six steps</span><b class="rd-r"></b></div></div><div data-at="0:0.52">${M(R`100 = 6 \cdot 16 + 4`)}</div><div data-at="0:0.9">${M(R`3^{100} \equiv 3^4 = 81 \equiv ${col(C.o, '4')} \pmod 7`)}</div></div>
        <div data-s="1" data-gone>${card('Question', M(R`3^{2026} \bmod 100`, 30))}</div><div data-s="1" data-gone><div data-at="1:0.22">${M(R`\varphi(100) = 40, \quad \gcd(3, 100) = 1`)}</div></div><div data-s="1" data-gone><div data-at="1:0.38">${M(R`2026 = 40 \cdot 50 + 26`)}</div></div><div data-s="1" data-gone><div data-at="1:0.83">${M(R`3^{26} = 3^{20}\cdot 3^5 \cdot 3 \equiv ${col(C.o, '29')} \pmod{100}`)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'What is three to the power one hundred, modulo seven? Every six steps, we are back at one. One hundred is six times sixteen, plus four. So only four steps count: three, two, six, four. The answer is four.' },
      { anim: true, say: 'What are the last two digits of three to the power two thousand and twenty-six? Phi of one hundred is forty, so we divide the exponent by forty, and twenty-six is left. Three to the fifth is forty-three, modulo one hundred. Square it: forty-nine. Square again: one. So we need forty-three times three, and the last digits are twenty-nine.' },
    ],
  },
  {
    id: 'converse', chapter: 'The converse is false', draw: drawConverse,
    html: head(5, 'The converse is false') + `<div class="cols" style="gap:36px"><div class="col" style="width:640px"><div class="fig"></div></div><div class="col grow">
        <div data-u="1" data-gone><div data-at="0:0.05">${card('The converse', `<p>If ${m('d')} divides ${m('|G|')}, then ${m('G')} has a subgroup of order ${m('d')}.</p><p data-at="0:0.16" style="color:${C.r}">false</p>`, 'bad')}</div></div>
        <div data-u="3" data-gone><div data-at="0:0.34">${card('A₄ has no subgroup of order 6', `<p data-at="0:0.57">Suppose ${m(R`|H| = 6`)}. <span data-at="0:0.72">Then ${m(R`[A_4 : H] = 2`)}.</span></p>`, 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone><div data-at="1:0.03">${M(R`\text{Claim: } g^2 \in H \text{ for every } g`)}</div><div data-at="1:0.34" style="margin-top:16px">${M(R`g \notin H: \quad gH = \text{the rest}`)}</div><div data-at="1:0.58" style="margin-top:16px">${M(R`${col(C.r, R`g^2 = gh`)} \;\Longrightarrow\; g = h \in H`)}</div><p class="center" data-at="1:0.9" style="margin-top:16px">a contradiction, so ${m(R`g^2 \in H`)}</p></div>
        <div data-s="2" data-u="3" data-gone><div data-at="2:0.05">${M(R`\sigma \text{ a cycle of length } 3: \quad \sigma^3 = e`)}</div><div data-at="2:0.2" style="margin-top:16px">${M(R`\sigma^4 = \sigma^3\,\sigma = \sigma`)}</div><div data-at="2:0.36" style="margin-top:16px">${M(R`\sigma = (\sigma^2)^2 \in H`)}</div><div data-at="2:0.8" style="margin-top:22px">${card('', M(R`8 \text{ cycles}, \; 6 \text{ places}`), 'bad')}</div></div>
        <div data-s="3" data-gone><div data-at="3:0.26">${card('Not promised', `<p>a subgroup of order ${m('d')} for every ${m(R`d \mid |G|`)}</p><p>an element of order ${m('d')}: ${m('S_4')} has order 24, but no element of order 6</p>`, 'warn')}</div></div>
        <div data-s="3" data-gone><div data-at="3:0.54">${card('Cauchy’s theorem', `<p>If a prime ${m('p')} divides ${m('|G|')}, then ${m('G')} has an element of order ${m('p')}.</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Be careful: the converse is false. Six divides twelve, but A four has no subgroup of order six. Suppose that H were one. Then there would be only two left cohsets: H itself, and the rest.' },
      { anim: true, say: 'Then the square of every g would be in H. For g in H, that is true by closure. For g outside H, the coset g H is the rest. If g squared were there too, then g squared would equal g h, with h in H. Cancel g, and g equals h. But g is not in H.' },
      { anim: true, say: 'Now take a cycle of length three. Its fourth power is the cycle itself. So it is a square: the square of its own square. So it must be in H. But A four has eight cycles of length three, and H has only six places. So H cannot exist.' },
      { anim: true, say: 'So Lagronge’s theorem tells you what is impossible. It does not promise a subgroup, or an element, for every divisor. But for every prime that divides the order of a finite group, there is an element of that order. This is Koshy’s theorem.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(5, 'Try one yourself') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow">
        ${card('Question', `<p class="center">What is ${m(R`5^{38} \bmod 11`)}?</p>`)}
        <div data-s="1"><div data-at="1:0.12">${M(R`5^{10} \equiv 1, \qquad 38 = 3 \cdot 10 + 8`)}</div></div><div data-s="1"><div data-at="1:0.38">${M(R`5^2 \equiv 3, \quad 5^4 \equiv 9, \quad 5^8 \equiv 81 \equiv 4`)}</div></div><div data-s="1"><div data-at="1:0.68">${M(R`5^{38} \equiv ${col(C.g, '4')} \pmod{11}`)}</div></div>
        <div data-s="1"><div data-at="1:0.9">${card('', `<p class="center">${m(R`\operatorname{ord}(5) = 5`)} in ${m('U(11)')}, and 5 divides 10</p>`, 'ok')}</div></div></div></div>`,
    steps: [
      { say: 'Here is one for you. What is five to the power thirty-eight, modulo eleven? Pause the video to try it.' },
      { anim: true, say: 'Eleven is prime, so five to the power ten is one. Thirty-eight is three times ten, plus eight. Five squared is three, the fourth power is nine, and the eighth power is eighty-one, which is four. So the answer is four. Five is back at one after only five steps, and five divides ten.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(6, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`|aH| = |H|, \qquad aH = bH \iff a^{-1}b \in H`)}<p>The left cosets cut the group into pieces of equal size.</p></div>
        <div data-s="1" class="card">${M(R`|G| = [G : H]\,|H|, \qquad \operatorname{ord}(a) \mid |G|, \qquad a^{\varphi(n)} \equiv 1 \pmod n`)}<p>${m('G')} finite; in the last formula, ${m(R`\gcd(a, n) = 1`)}.</p></div>
        <div data-s="2" class="card">${M(R`6 \mid 12, \text{ but } A_4 \text{ has no subgroup of order } 6`)}<p>The theorem says which orders are impossible, not which ones occur.</p></div></div>`,
    steps: [
      { say: 'Let us sum up. The left cohsets of a subgroup H cut the group into pieces of equal size. Two of them are equal, or they have no element in common.' },
      { say: 'In a finite group, the order of a subgroup divides the order of the group, and so does the order of every element. For the groups U n, this gives the theorems of Oiler and Fermat.' },
      { say: 'But a divisor need not be the order of a subgroup. In the next class, we ask when the cohsets themselves form a group. That leads to homomorphisms and quotient groups. Thank you for watching.' },
    ],
  },
];
SCENES.spelt = { 'a h H': 'ahH', 'a H': 'aH', 'b H': 'bH', 'c H': 'cH', 'g H': 'gH', 'h H': 'hH', 'H a': 'Ha', 'a h': 'ah', 'a k': 'ak', 'g h': 'gh', 'S three': 'S₃', 'A four': 'A₄', 'V four': 'V₄', 'U fifteen': 'U(15)', 'U n': 'U(n)', 'phi of n': 'φ(n)', 'phi of p': 'φ(p)', 'Phi of one hundred': 'φ(100)' };
SCENES.forEach(sc => { const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;
