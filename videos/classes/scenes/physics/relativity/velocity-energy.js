/* Class for physics/relativity/velocity-energy: the scenes, their narration and their drawings. GUIDE.md describes the conventions.
 * Colours: in the first half blue is the frame S, orange the moving frame S' and what is at rest in it, yellow is light. In the second half violet is
 * the total energy, green the rest energy, orange the kinetic energy and blue the momentum; a red dashed line is the classical formula.
 * In the glancing collision the two equal particles are orange and violet.
 * Speeds, wave crests, tracks and triangles are to scale. Every range of go() and seg() is the place of a phrase in work/…/phrases.txt.
 * The lesson tests m v with a head-on elastic collision, where m v is conserved as well; here the particles glance off each other.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

const LAB = C.b, MOV = C.o, LIGHT = C.y, TOT = C.acc, REST = C.g, KIN = C.o, MOM = C.b, OLD = C.r, NUM = 'font-weight="700" style="font-variant-numeric:tabular-nums"', BOLD = 'font-weight="700"';
const gam = b => 1 / Math.sqrt(1 - b * b), G = (f, s) => f <= 0.004 || !s ? '' : f >= 0.996 ? s : `<g opacity="${n2(f)}">${s}</g>`;
const box = (x, y, w, h, fill, extra = '') => `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" fill="${fill}" ${extra}/>`;
const span = (x0, x1, y, s, c, dy = -12, size = 24) => line(PX, x0, y, x1, y, c, 2.5) + line(PX, x0, y - 8, x0, y + 8, c, 2.5) + line(PX, x1, y - 8, x1, y + 8, c, 2.5) + mth((x0 + x1) / 2, y + dy, s, c, size);
function burst(x, y, r, c = '#ffe9a3') { const q = []; for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, s = k % 2 ? 0.36 * r : r; q.push([x + s * Math.sin(a), y - s * Math.cos(a)]); } return area(PX, q, c); }
const rocket = (x, y, s = 1) => area(PX, [[x + 26 * s, y], [x + 6 * s, y - 11 * s], [x - 22 * s, y - 11 * s], [x - 22 * s, y + 11 * s], [x + 6 * s, y + 11 * s]], MOV) + area(PX, [[x - 22 * s, y - 11 * s], [x - 34 * s, y - 18 * s], [x - 34 * s, y + 18 * s], [x - 22 * s, y + 11 * s]], '#a85a34');
/** A pulse of light at x, moving to the right (d = 1) or to the left. */
const pulse = (x, y, d = 1) => line(PX, x, y - 14, x, y + 14, LIGHT, 5) + area(PX, [[x + 15 * d, y], [x, y - 9], [x, y + 9]], LIGHT);

function drawTitle(root, step, u) {
  // each row has had one equal kick more than the row above: the speeds are tanh(0.3 n); the last row is light
  const t = 16 * u + 4, c = 105; let o = '';
  for (let n = 0; n <= 11; n++) { const b = n < 11 ? Math.tanh(0.3 * n) : 1, y = 34 + 59 * n, gap = 330; for (let k = -Math.ceil(b * c * t / gap) - 1; k < 5; k++) { const x = 60 + k * gap + b * c * t; if (x < -10 || x > 1290 + 150) continue; o += line(PX, x - 1.3 * b * c, y, x, y, n < 11 ? '#8a5236' : LIGHT, 3, 'opacity="0.6"') + (n < 11 ? dot(PX, x, y, MOV, 9, 'opacity="0.8"') : pulse(x, y)); } }
  put(root, '.fig', svg(1280, 720, o, null));
}

const RUN = 860;   // pixels that light goes in the time of one run
/** A run in one frame. `s` is the time from 0 to 1; list: [speed, colour, name, kind]. */
function lanes(y0, x0, s, title0, c, list) {
  let o = box(0, y0, 1168, 178, '#151a28', 'rx="10"') + text(20, y0 + 32, title0, c, 22, 'start', BOLD) + line(PX, x0, y0 + 46, x0, y0 + 168, C.ink3, 2, DASH);
  list.forEach(([b, col0, name, kind, f = 1], i) => { if (f <= 0) return; const y = y0 + 66 + 40 * i, x = x0 + b * RUN * s, body = kind === 'ship' ? `<g transform="translate(${n2(x)} ${y}) scale(${n2(1 / gam(b))} 1)">${rocket(0, 0)}</g>` : kind === 'light' ? pulse(x, y) : kind === 'post' ? dot(PX, x, y, col0, 9, '') : dot(PX, x, y, col0, 11, ''); o += G(f, line(PX, x0, y, x, y, col0, 2.5, 'opacity="0.5"') + body + mth(b < 0 ? x - 18 : x + 38, y + 9, name, col0, 25, b < 0 ? 'end' : 'start')); });
  return o;
}
function drawAdd(root, step, u) {
  let a = 0, b = 0, A = [[0.5, MOV, '/v/ = 0.5/c/', 'ship']], B = [[0, MOV, 'the ship', 'ship']]; const P = '#c9b8ff';
  if (step < 1) { a = seg(u, 0.04, 0.24); b = seg(u, 0.42, 0.64); B.push([0.5, P, '/u/′ = 0.5/c/', 'probe', go(u, 0.38, 0.42)]); }
  else if (step < 2) { a = b = 1; B.push([0.5, P, '/u/′ = 0.5/c/', 'probe']); }
  else {
    const one = u < 0.41; a = one ? 1 - go(u, 0.02, 0.06) + seg(u, 0.08, 0.36) * (u > 0.06) : seg(u, 0.46, 0.78); b = one ? 1 : seg(u, 0.46, 0.78); if (one && u < 0.08) a = 1 - go(u, 0.02, 0.07); else if (one) a = seg(u, 0.08, 0.36);
    if (u >= 0.4 && u < 0.46) a = b = 1 - go(u, 0.4, 0.45); A.push([0.8, P, '/u/ = 0.8/c/', 'probe', go(u, 0.05, 0.08)], [1, LIGHT, '/c/', 'light', go(u, 0.42, 0.46)]); B.push([0.5, P, '/u/′ = 0.5/c/', 'probe'], [1, LIGHT, '/c/', 'light', go(u, 0.42, 0.46)]);
  }
  let o = lanes(0, 110, a, 'in the frame S', LAB, A) + G(step < 1 ? go(u, 0.24, 0.3) : 1, lanes(192, 110, b, 'in the frame of the ship, S′', MOV, B));
  if (step < 1) o += G(go(u, 0.66, 0.7) , mth(130, 115, 'the probe: /u/ = ?', P, 26, 'start'));
  else if (step < 2) o += mth(130, 115, 'the probe: /u/ = ?', P, 26, 'start'); else o += G(1 - go(u, 0.02, 0.06), mth(130, 115, 'the probe: /u/ = ?', P, 26, 'start'));
  put(root, '.fig', svg(1168, 370, o, null));
}

const boost = (v, [x, y]) => { const d = 1 - v * x; return [(x - v) / d, y * Math.sqrt(1 - v * v) / d]; };   // the velocity (x, y) of S, seen from a frame that moves at v along x
function drawDisc(root, step, u) {
  const R1 = 232, p = { X: x => 280 + R1 * x, Y: y => 272 - R1 * y }, v = step < 1 ? 0.8 * seg(u, 0.47, 0.95) : u < 0.5 ? 0.8 * (1 - go(u, 0.02, 0.12)) : 0.6 * go(u, 0.74, 0.86), dim = step < 1 ? 1 : 1 - 0.72 * go(u, 0.02, 0.12), pts = step < 1 ? go(u, 0.22, 0.28) : 1; let o = '', g = '';
  for (let k = -3; k <= 3; k++) { const a = k / 4, h = Math.sqrt(1 - a * a); g += path(p, [boost(v, [a, -h]), boost(v, [a, h])], '#2f3a58', 1.6) + path(p, [boost(v, [-h, a]), boost(v, [h, a])], '#2f3a58', 1.6); }
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i * i + j * j < 16 && (i || j)) g += dot(p, ...boost(v, [i / 4, j / 4]), C.b, 6, '');
  for (let k = 0; k < 24; k++) g += dot(p, ...boost(v, [Math.cos(k / 24 * TAU), Math.sin(k / 24 * TAU)]), LIGHT, 6, '');
  o += line(p, -1.16, 0, 1.17, 0, '#4a5268', 1.6) + line(p, 0, -1.13, 0, 1.15, '#4a5268', 1.6) + G(dim * pts, g) + `<circle cx="280" cy="272" r="${R1}" fill="none" stroke="${LIGHT}" stroke-width="3.5"/>`;
  o += G(pts * dim, dot(p, ...boost(v, [0, 0]), '#ffffff', 9));
  if (step > 0) {
    const f = go(u, 0.55, 0.6), w = boost(v, [0, 1]), c = v > 0.59 ? 1 : 0; o += arrow(p, 0, 0, ...w, LIGHT, 6, f) + (v > 0.02 ? G(go(u, 0.84, 0.9), line(p, 0, 0, w[0], 0, MOV, 4) + line(p, w[0], 0, ...w, REST, 4) + mth(p.X(w[0] / 2), p.Y(0) + 32, '−/v/', MOV, 26) + mth(p.X(w[0]) - 14, p.Y(0.36), '/c/ ⁄ /γ/', REST, 26, 'end')) : '') + (f > 0 ? G(f, dot(p, ...w, '#ffffff', 5, '')) : '');
  }
  o += mth(536, 296, '/u/_{/x/}', C.ink2, 24) + mth(306, 26, '/u/_{/y/}', C.ink2, 24) + mth(p.X(0.76), p.Y(0.8), '/c/', LIGHT, 28);
  put(root, '.fig', svg(560, 540, o)); say(root, '.rd-v', v.toFixed(2) + ' c');
}

/** A colour for a wavelength in nanometres (the usual straight-line formula for a screen). */
function hue(w) {
  const r = w < 440 ? (440 - w) / 60 : w < 510 ? 0 : w < 580 ? (w - 510) / 70 : 1, g = w < 440 ? 0 : w < 490 ? (w - 440) / 50 : w < 580 ? 1 : w < 645 ? (645 - w) / 65 : 0, b = w < 490 ? 1 : w < 510 ? (510 - w) / 20 : 0, s = w < 420 ? 0.3 + 0.7 * (w - 380) / 40 : w > 700 ? Math.max(0.08, 0.3 + 0.7 * (780 - w) / 80) : 1, q = x => Math.round(255 * Math.pow(clamp(x * s), 0.8));
  return `rgb(${q(r)},${q(g)},${q(b)})`;
}
function drawDoppler(root, step, u) {
  if (step > 1) {   // the hydrogen line of 434 nm from a source that recedes at v, up to 0.5 c
    const X = w => 40 + (w - 380) / 440 * 1088, v = 0.5 * go(u, 0.24, 0.62), w = 434 * Math.sqrt((1 + v) / (1 - v)); let o = ''; for (let k = 0; k < 110; k++) o += box(40 + k * 1088 / 110, 110, 1088 / 110 + 0.6, 110, hue(380 + (k + 0.5) * 4));
    for (let k = 400; k <= 800; k += 50) o += line(PX, X(k), 220, X(k), 230, C.ink3, 2) + text(X(k), 254, `${k} nm`, C.ink3, 19);
    o += line(PX, X(434), 96, X(434), 220, '#ffffff', 3, DASH) + text(X(434) + 6, 82, 'sent: 434 nm', C.ink, 23, 'end', BOLD) + (v > 0.002 ? line(PX, X(w), 96, X(w), 220, '#ffffff', 5) + (v > 0.1 ? text(X(w) - 6, 82, `received: ${w.toFixed(0)} nm`, C.ink, 23, 'start', NUM) : '') + (X(w) - X(434) > 30 ? arrow(PX, X(434) + 8, 165, X(w) - 8, 165, '#ffffff', 5) : '') : '');
    o += text(1128, 34, `the source moves away at ${v.toFixed(2)} c`, MOV, 22, 'end', NUM);
    root.querySelector('.f2').innerHTML = svg(1168, 270, o); return;
  }
  // crests leave the source at the times 1.25 n (in units of T0) and grow at the speed of light
  const px = 64, b = 0.6, t = step > 0 ? 11.6 : 11.6 * seg(u, 0.03, 0.97), x0 = 330, y = 156, xs = x0 + b * px * t; let o = '';
  for (let n = 0; n * 1.25 <= t; n++) { const r = px * (t - n * 1.25), cx = x0 + b * px * n * 1.25; o += `<circle cx="${n2(cx)}" cy="${y}" r="${n2(r)}" fill="none" stroke="${LIGHT}" stroke-width="2.6" opacity="${n2(clamp(1.1 - r / 900, 0.25, 1))}"/>`; }
  const eye = (x, n) => `<path d="M${x - 30} ${y} q30 -34 60 0 q-30 34 -60 0 z" fill="#0f121a" stroke="${LAB}" stroke-width="4"/>` + dot(PX, x, y, LAB, 9, '') + text(x, y + 48, n, LAB, 20, 'middle', `font-weight="700" paint-order="stroke" stroke="${C.bg}" stroke-width="5"`);
  o += line(PX, 0, y, 1168, y, '#39415a', 1.5) + eye(46, 'behind') + eye(1122, 'in front') + dot(PX, xs, y, MOV, 13) + arrow(PX, xs, y - 34, xs + 60, y - 34, MOV, 5) + box(xs - 18, y - 74, 96, 32, '#111720', 'rx="6"') + mth(xs + 30, y - 50, '/v/ = 0.6/c/', MOV, 24);
  const fr = k => x0 + b * px * 1.25 * k + px * (t - 1.25 * k), bk = k => x0 + b * px * 1.25 * k - px * (t - 1.25 * k), one = step > 0 ? 1 : go(u, 0.82, 0.87), two = step > 0 ? 1 : go(u, 0.91, 0.96);
  o += G(one * (t > 9 ? 1 : 0), box((fr(5) + fr(4)) / 2 - 42, 278, 84, 34, '#111720') + span(fr(5), fr(4), 268, '0.5 /c//T/_{0}', C.ink, 34)) + G(two * (t > 9 ? 1 : 0), span(bk(4), bk(5), 268, '2 /c//T/_{0}', C.ink, 34));
  root.querySelector('.f1').innerHTML = svg(1168, 312, o);
}

const VX = 0.6, VY = 0.3, gv = gam(VX), IN = [[VX, -VY], [-VX, VY]].map(q => [q, boost(VX, q)]);   // the two velocities before the collision, in S and in S'
function drawCollision(root, step, u) {
  const sw = step < 2 ? 0 : go(u, 0.24, 0.38);
  const show = (f, T) => {
    // f = 0: frame S, 1: S'. T runs from -1 to 1.
    const k = 285, cx = f ? 500 : 345, cy = 134, col2 = [MOV, TOT]; let o = text(20, 32, f ? 'in the frame S′' : 'in the frame S', f ? MOV : LAB, 22, 'start', BOLD);
    IN.forEach((q, i) => { const a = q[f], P = t => [cx + k * a[0] * t, cy + k * a[1] * Math.abs(t) + (i ? 14 : -14)]; const z = [P(-1)]; if (T > 0) z.push(P(0)); z.push(P(T)); o += path(PX, z, col2[i], 3, 'opacity="0.5"') + dot(PX, ...P(T), col2[i], 13); });
    if (T > -0.02 && T < 0.25) o += G(1 - seg(T, 0, 0.25), burst(cx, cy, 34));
    return o;
  };
  const bars = (f, w, T, on) => {
    // the arrows of the y parts before and after; one unit is 125 pixels; `on` goes from 0 (m u_y) to 1 (gamma m u_y)
    let o = line(PX, 0, 258, 560, 258, '#2a3040', 1.5); const y = 338, s = 125, val = i => lerp(1, gam(len(IN[i][f])), on) * IN[i][f][1], sum = val(0) + val(1);
    [['before', 96, 1, 1], ['after', 372, -1, T > 0.3 ? 1 : 0]].forEach(([n, x, g, vis]) => { if (!vis) return; o += line(PX, x - 80, y, x + 62, y, C.ink3, 2) + text(x + 72, 296, n, C.ink2, 21, 'start'); [0, 1].forEach(i => { const v = g * val(i), q = x - 52 + 38 * i; o += arrow(PX, q, y, q, y - s * v, [MOV, TOT][i], 6); }); o += (Math.abs(sum) > 0.01 ? arrow(PX, x + 58, y, x + 58, y - s * g * sum, '#ffffff', 6) : dot(PX, x + 58, y, '#ffffff', 6, '')) + text(x + 72, y + (Math.abs(sum) < 0.01 ? 7 : g * sum > 0 ? -8 : 24), `sum ${fx(g * sum, 2)}`, '#ffffff', 21, 'start', NUM); });
    return G(w, o);
  };
  const lab = w => G(w * (1 - seg(sw, 0, 0.5)), mth(544, 394, '/m//u/_{/y/}', C.ink, 27, 'end')) + G(w * seg(sw, 0.5, 1), mth(544, 394, '/γ//m//u/_{/y/}', C.ink, 27, 'end'));
  const T0 = step > 0 ? 1 : lerp(-1, 1, seg(u, 0.3, 0.6)), T1 = step > 1 ? 1 : lerp(-1, 1, seg(u, 0.28, 0.6)), w0 = step > 0 ? 1 : go(u, 0.64, 0.7), w1 = step > 1 ? 1 : go(u, 0.62, 0.67);
  const left = show(0, T0) + bars(0, w0, T0, sw) + lab(w0), right = step < 1 ? '' : show(1, T1) + bars(1, w1, T1, sw) + lab(w1);
  figs(root, svg(560, 408, left), svg(560, 408, right));
}

const speedOf = p => p / Math.sqrt(1 + p * p);   // v/c for a momentum p in units of mc
function drawKicks(root, step, u) {
  const p = plane(600, 540, [-0.13, 1.1], [-0.42, 3.35]), at = [0.12, 0.27, 0.37, 0.47, 0.58, 0.67, 0.78], n = step > 0 ? 6 : at.filter((q, i) => i && u >= q).length, k = step > 0 ? 6 : n === 0 ? 0 : n - 1 + go(u, at[n], at[n] + 0.05), P = k / 2, v = speedOf(P), A = step < 1 ? 0 : 3 * go(u, 0.5, 0.7); let o = '';
  for (let i = 0; i <= 5; i++) o += line(p, i / 5, 0, i / 5, 3.3, i ? C.grid : '#4a5268', i ? 1 : 1.8) + text(p.X(i / 5), p.Y(0) + 28, i ? (i / 5).toFixed(1) : '0', C.ink3, 19); for (let i = 1; i <= 3; i++) o += line(p, 0, i, 1.06, i, C.grid, 1) + text(p.X(0) - 14, p.Y(i) + 7, i, C.ink3, 19, 'end');
  if (A > 0.01) { const q = [[0, 0]]; for (let i = 0; i <= 60; i++) q.push([speedOf(A * i / 60), A * i / 60]); q.push([0, A]); o += area(p, q, KIN, 'opacity="0.32"') + G(go(u, 0.6, 0.66), mth(p.X(0.36), p.Y(1.75), '/T/', KIN, 40)); }
  o += line(p, 0, 0, 1.06, 0, '#4a5268', 1.8) + line(p, 1, 0, 1, 3.35, LIGHT, 3) + mth(p.X(1) + 18, p.Y(3.05), '/c/', LIGHT, 27) + line(p, 0, 0, 1.06, 1.06, OLD, 3, DASH) + mth(p.X(0.8) + 8, p.Y(0.55), '/m//v/', OLD, 25) + curve(p, x => x * gam(x), 0, 0.9578, MOM, 4.5, 200) + mth(p.X(0.9), p.Y(2.69), '/γ//m//v/', MOM, 27, 'end');
  for (let i = 1; i <= Math.min(6, Math.floor(k + 0.02)); i++) o += line(p, 0, i / 2, speedOf(i / 2), i / 2, MOM, 1.6, 'opacity="0.6"') + line(p, speedOf(i / 2), i / 2, speedOf(i / 2), 0, C.ink3, 1.4, 'opacity="0.7"') + dot(p, speedOf(i / 2), i / 2, MOM, 6, '');
  if (step < 1 && n > 0) o += G(1 - seg(u, at[n] + 0.02, at[n] + 0.08), arrow(p, -0.095, P - 0.5, -0.095, P, KIN, 7));
  if (step > 0) { const d = go(u, 0.3, 0.36) * (1 - go(u, 0.48, 0.52)); o += G(d, area(p, [[0, 1.5], [speedOf(1.5), 1.5], [speedOf(1.62), 1.62], [0, 1.62]], KIN) + mth(p.X(0.3), p.Y(1.74), '/v/ d/p/', KIN, 28)); }
  o += dot(p, v, P, '#ffffff', 10) + mth(p.X(1.04), p.Y(0) + 54, '/v/ ⁄ /c/', C.ink2, 24) + mth(p.X(0) + 14, 30, '/p/ ⁄ /m//c/', C.ink2, 24, 'start');
  put(root, '.fig', svg(600, 540, o)); say(root, '.rd-n', n); say(root, '.rd-p', fx(P, 2)); say(root, '.rd-v', fx(v, 3));
}

function drawCurve(root, step, u) {
  const p = plane(600, 540, [-0.11, 1.1], [-0.6, 4.75]), f = x => gam(x) - 1, old = x => x * x / 2, oc = step > 0 ? 1 : go(u, 0.19, 0.25), v = step > 0 ? 0.98 : u < 0.62 ? 0.1 * go(u, 0.4, 0.46) : lerp(0.1, 0.98, seg(u, 0.63, 0.86)), run = step > 0 ? 1 : go(u, 0.38, 0.41); let o = '';
  for (let i = 0; i <= 5; i++) o += line(p, i / 5, 0, i / 5, 4.7, i ? C.grid : '#4a5268', i ? 1 : 1.8) + text(p.X(i / 5), p.Y(0) + 28, i ? (i / 5).toFixed(1) : '0', C.ink3, 19); for (let i = 1; i <= 4; i++) o += line(p, 0, i, 1.06, i, C.grid, 1) + text(p.X(0) - 14, p.Y(i) + 7, i, C.ink3, 19, 'end');
  o += line(p, 0, 0, 1.06, 0, '#4a5268', 1.8) + line(p, 1, 0, 1, 4.75, LIGHT, 3) + mth(p.X(1) + 18, p.Y(4.45), '/c/', LIGHT, 27) + curve(p, f, 0, 0.9832, KIN, 4.5, 220) + mth(p.X(0.66), p.Y(1.0), '(/γ/ − 1) /m//c/^{2}', KIN, 26, 'end') + G(oc, curve(p, old, 0, 1.05, OLD, 3.5, 80, DASH) + mth(p.X(0.965), p.Y(0) - 5, '½ /m//v/^{2}', OLD, 24, 'end'));
  if (step > 0) { const a = go(u, 0.46, 0.52), b = go(u, 0.76, 0.8); o += G(a, line(p, 0, f(0.98), 0.98, f(0.98), KIN, 2.5, DASH)) + G(b, line(p, 0, old(0.98), 0.98, old(0.98), OLD, 2.5, DASH) + dot(p, 0.98, old(0.98), OLD, 9)) + line(p, 0.98, 0, 0.98, f(0.98), C.ink3, 1.6); }
  o += G(run, dot(p, v, f(v), '#ffffff', 10)) + mth(p.X(1.04), p.Y(0) + 56, '/v/ ⁄ /c/', C.ink2, 24) + mth(p.X(0) + 14, 30, '/T/ ⁄ /m//c/^{2}', C.ink2, 24, 'start');
  put(root, '.fig', svg(600, 540, o)); say(root, '.rd-v', v.toFixed(2)); say(root, '.rd-t', f(v) < 0.1 ? f(v).toFixed(5) : f(v).toFixed(2)); say(root, '.rd-o', old(v) < 0.1 ? old(v).toFixed(5) : old(v).toFixed(2));
}

function drawRest(root, step, u) {
  if (step < 1) {   // gamma m c^2 at five speeds, in units of m c^2
    const s = 150, y0 = 392, V = [0, 0.3, 0.6, 0.8, 0.9]; let o = line(PX, 30, y0, 1000, y0, '#4a5268', 2) + line(PX, 30, y0 - s, 1000, y0 - s, REST, 2, DASH);
    const k = go(u, 0.56, 0.72), r = go(u, 0.78, 0.86), a = go(u, 0.03, 0.12), e = go(u, 0.28, 0.36);
    V.forEach((v, i) => { const x = 60 + 190 * i, h = s * gam(v), kin = h - s; o += box(x, y0 - s * a, 110, s * a, REST, `opacity="${n2(0.45 + 0.4 * r)}"`) + (kin > 0 ? box(x, y0 - (s + kin) * a, 110, kin * a, KIN, `opacity="${n2(0.45 + 0.4 * k)}"`) : '') + G(e, `<rect x="${x}" y="${n2(y0 - h)}" width="110" height="${n2(h)}" fill="none" stroke="${TOT}" stroke-width="4" rx="3"/>` + mth(x + 55, y0 - h - 14, (gam(v)).toFixed(2), TOT, 25)) + mth(x + 55, y0 + 32, i ? `${v}/c/` : 'at rest', C.ink2, 23); });
    o += G(r, mth(1016, y0 - s / 2 + 10, '/m//c/^{2}', REST, 30, 'start')) + G(k, mth(1016, y0 - s - 90, '/T/', KIN, 32, 'start')) + G(e, mth(1016, y0 - 1.29 * s - s - 14, '/E/ = /γ//m//c/^{2}', TOT, 28, 'start'));
    root.querySelector('.f1').innerHTML = svg(1168, 436, o); return;
  }
  // the Sun: light goes out in all directions, and the mass falls by 4.2 million tonnes in a second
  const t = 13.4 * u, X = 270, Y = 180; let o = `<circle cx="${X}" cy="${Y}" r="78" fill="#f2b33d"/><circle cx="${X}" cy="${Y}" r="78" fill="none" stroke="#ffdf8f" stroke-width="4"/>`;
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU, z = []; for (let i = 0; i <= 40; i++) { const r = 84 + (t * 46 + k * 37) % 60 + i * 1.7, w = 7 * Math.sin(i / 40 * TAU * 2) * Math.sin(i / 40 * Math.PI); z.push([X + r * Math.cos(a) - w * Math.sin(a), Y + r * Math.sin(a) + w * Math.cos(a)]); } o += path(PX, z, LIGHT, 3, `opacity="${n2(1 - ((t * 46 + k * 37) % 60) / 75)}"`); }
  const s = Math.max(0, t - 13.4 * 0.6); o += G(go(u, 0.6, 0.66), text(556, 130, 'light sent out: 3.8 × 10²⁶ W', LIGHT, 27, 'start', BOLD) + text(556, 184, 'mass lost: about 4 million tonnes a second', REST, 27, 'start', BOLD) + text(556, 238, `in ${s.toFixed(1)} s: ${(4.23 * s).toFixed(0)} million tonnes`, C.ink2, 25, 'start', 'style="font-variant-numeric:tabular-nums"'));
  root.querySelector('.f2').innerHTML = svg(1168, 360, o);
}

/** The triangle with the sides a = mc^2 (along x) and b = pc (upwards), from the corner (x, y), in pixels. */
function tri(x, y, a, b, c = {}) {
  const e = Math.hypot(a, b); let o = area(PX, [[x, y], [x + a, y], [x + a, y - b]], TOT, 'opacity="0.1"');
  if (a > 14 && b > 14) o += corner(PX, [x + a, y], [-1, 0], [0, -1], 14, C.ink2, 2);
  return o + (a > 0.5 ? line(PX, x, y, x + a, y, REST, 6) : '') + line(PX, x + a, y, x + a, y - b, MOM, 6) + line(PX, x, y, x + a, y - b, a > 0.5 ? TOT : LIGHT, 6);
}
function drawTriangle(root, step, u) {
  const s = 172, x = 130, y = 470, v = step < 1 ? (u < 0.6 ? 0.6 : lerp(0.6, 0.915, 0.5 - 0.5 * Math.cos(Math.PI * seg(u, 0.61, 0.86)))) : 0.915; let o = '';
  if (step < 1) {
    const f = go(u, 0.46, 0.54), b = s * v * gam(v), side = [go(u, 0.2, 0.26), go(u, 0.27, 0.32), go(u, 0.37, 0.43)];
    o += G(f, tri(x, y, s, b)) + (f < 1 ? G(side[2] * (1 - f), line(PX, x, y, x + s, y, REST, 6)) + G(side[1] * (1 - f), line(PX, x + s, y, x + s, y - b, MOM, 6)) + G(side[0] * (1 - f), line(PX, x, y, x + s, y - b, TOT, 6)) : '');
    o += G(side[2], mth(x + s / 2, y + 38, '/m//c/^{2}', REST, 30)) + G(side[1], mth(x + s + 20, y - b / 2 + 10, '/p//c/', MOM, 32, 'start')) + G(side[0], mth(x + s / 2 - 22, y - b / 2 - 16, '/E/', TOT, 34, 'end'));
  } else {
    // three frames that see the particle at 0.915 c, 0.35 c and 0.75 c: one base; then the base shrinks to nothing
    const z = go(u, 0.44, 0.58), w = [0.915, 0.35, 0.75], a = s * (1 - z), b0 = s * 0.915 * gam(0.915); [1, 2].forEach(i => { const b = s * w[i] * gam(w[i]); o += G(go(u, 0.03 + 0.08 * (i - 1), 0.08 + 0.08 * (i - 1)) * (1 - go(u, 0.42, 0.46)), line(PX, x, y, x + s, y - b, TOT, 3.5, DASH) + dot(PX, x + s, y - b, TOT, 7) + text(x + s + 74, y - b + 7, `frame ${i + 1}`, C.ink2, 21, 'start')); });
    o += tri(x, y, a, b0) + G(1 - go(u, 0.42, 0.47), text(x + s + 74, y - b0 + 7, 'frame 1', C.ink2, 21, 'start') + mth(x + s + 20, y - b0 * 0.78, '/p//c/', MOM, 32, 'start') + mth(x + s / 2 - 34, y - b0 / 2 - 30, '/E/', TOT, 34, 'end')) + G(1 - z, mth(x + a / 2, y + 38, '/m//c/^{2}', REST, 30)) + G(go(u, 0.56, 0.62), mth(x + 26, y - b0 / 2, '/E/ = /p//c/', LIGHT, 34, 'start') + text(x + 26, y - b0 / 2 + 40, 'mass zero', C.ink2, 22, 'start'));
    const q = x0 => { const r = []; for (let i = 0; i <= 50; i++) r.push([x0 + i * 2.2, 110 + 14 * Math.sin(i / 50 * TAU * 3) * Math.sin(i / 50 * Math.PI)]); return path(PX, r, LIGHT, 3.5); }; o += G(go(u, 0.68, 0.72), q(190 + 200 * seg(u, 0.68, 1)));
  }
  put(root, '.fig', svg(520, 530, o));
}

function drawProton(root, step, u) {
  const s = 0.33, x = 120, y = 440, a = 938.27 * s, b = 1000 * s, f = (i, j) => step > 0 ? 1 : go(u, i, j), e = f(0.56, 0.62), t = f(0.82, 0.87); let o = '';
  o += G(f(0.18, 0.24), line(PX, x, y, x + a, y, REST, 6) + mth(x + a / 2, y + 40, '/m//c/^{2} = 938', REST, 28)) + G(f(0.42, 0.47), line(PX, x + a, y, x + a, y - b, MOM, 6) + mth(x + a + 18, y - b / 2 + 10, '/p//c/ = 1000', MOM, 28, 'start') + corner(PX, [x + a, y], [-1, 0], [0, -1], 16, C.ink2, 2));
  o += G(e, line(PX, x, y, x + a, y - b, TOT, 6) + mth(x + a / 2 - 26, y - b / 2 - 46, '/E/ = 1371', TOT, 28, 'end'));
  // the arc carries the rest energy onto the long side; what is left is T
  const d = unit([a, -b]), q = [x + a * d[0], y + a * d[1]], arc = []; for (let i = 0; i <= 30; i++) { const w = i / 30 * Math.atan2(b, a); arc.push([x + a * Math.cos(w), y - a * Math.sin(w)]); } o += G(t, path(PX, arc, REST, 2.5, DASH) + line(PX, ...q, x + a, y - b, KIN, 9) + mth((q[0] + x + a) / 2 - 20, (q[1] + y - b) / 2 - 12, '/T/ = 433', KIN, 27, 'end'));
  if (step > 0) o += G(go(u, 0.14, 0.2) * (1 - go(u, 0.56, 0.62)), line(PX, x + a, y, x + a, y - b, '#ffffff', 2.5) + line(PX, x, y, x + a, y - b, '#ffffff', 2.5));
  put(root, '.fig', svg(600, 510, o));
}

const photon = (x, y, a, c = LIGHT) => { const z = []; for (let i = 0; i <= 60; i++) { const r = -i * 1.6, w = 11 * Math.sin(i / 60 * TAU * 3) * Math.sin(i / 60 * Math.PI); z.push([x + r * Math.cos(a) - w * Math.sin(a), y + r * Math.sin(a) + w * Math.cos(a)]); } return path(PX, z, c, 3.5) + area(PX, [[x + 14 * Math.cos(a), y + 14 * Math.sin(a)], [x - 9 * Math.sin(a), y + 9 * Math.cos(a)], [x + 9 * Math.sin(a), y - 9 * Math.cos(a)]], c); };
const charge = (x, y, s, c) => dot(PX, x, y, c, 19, '') + text(x, y + 9, s, '#0f121a', 28, 'middle', BOLD);
function drawAnnihilation(root, step, u) {
  const X = 584, Y = 190; let o = '';
  if (step < 1) {
    // v = pc / E = 1.00 / 1.123 = 0.890 c; one unit of time carries light 430 pixels. They meet at u = 0.6
    const v = 0.8905, k = 430, t = (u - 0.6) / 0.19 * 0.62, a = -28 * RAD, on = go(u, 0.14, 0.19); if (t < 0) { const m1 = Math.min(1.13, -t), d = v * k * m1; o += G(on, line(PX, 60, Y, 1108, Y, '#2a3040', 1.5) + charge(X - d - 19 * (1 - seg(t, -0.05, 0)), Y, '−', LAB) + charge(X + d + 19 * (1 - seg(t, -0.05, 0)), Y, '+', OLD) + (m1 > 0.35 ? arrow(PX, X - d + 26, Y, X - d + 84, Y, LAB, 5) + arrow(PX, X + d - 26, Y, X + d - 84, Y, OLD, 5) : '')); }
    else { const d = k * t; o += line(PX, 60, Y, 1108, Y, '#2a3040', 1.5) + G(1 - seg(t, 0, 0.4), burst(X, Y, 24 + 90 * t)) + (d > 40 ? [0, Math.PI].map(w => { const r = Math.min(d, 356); return line(PX, X, Y, X + r * Math.cos(a + w), Y + r * Math.sin(a + w), LIGHT, 1.5, 'opacity="0.4"') + photon(X + r * Math.cos(a + w), Y + r * Math.sin(a + w), a + w); }).join('') : ''); }
    o += G(on * (1 - go(u, 0.56, 0.6)), text(150, 60, 'electron', LAB, 24, 'middle', BOLD) + text(1018, 60, 'positron', OLD, 24, 'middle', BOLD)) + G(go(u, 0.38, 0.43) * (1 - go(u, 0.58, 0.63)), mth(150, 300, '/p//c/ = 1.00 MeV', LAB, 26) + mth(1018, 300, '/p//c/ = 1.00 MeV', OLD, 26) + mth(150, 342, '/E/ = 1.12 MeV', LAB, 26) + mth(1018, 342, '/E/ = 1.12 MeV', OLD, 26)) + G(go(u, 0.84, 0.88), mth(X + 210, 44, '1.12 MeV', LIGHT, 26, 'end') + mth(X - 210, 350, '1.12 MeV', LIGHT, 26, 'start'));
  } else {
    // a ring of detectors; pairs at rest send two photons in opposite directions, and every line goes through the place of the source
    const Rr = 158, S = [X + 26, Y + 22], cyc = seg(u, 0.05, 1) * 5; for (let k = 0; k < 40; k++) { const a = k / 40 * TAU; o += line(PX, X + (Rr + 6) * Math.cos(a), Y + (Rr + 6) * Math.sin(a), X + (Rr + 22) * Math.cos(a), Y + (Rr + 22) * Math.sin(a), '#4a5478', 16); }
    o += `<ellipse cx="${X}" cy="${Y}" rx="92" ry="112" fill="#232b40"/>`; const A = [0.35, 1.5, 2.5, 0.95, 2.02];
    const hit = (a, w) => { const d = [Math.cos(a + w), Math.sin(a + w)], q = add(S, [-X, -Y]), b = dotp(q, d); return -b + Math.sqrt(b * b - dotp(q, q) + Rr * Rr); };
    A.forEach((a, k) => { const t = cyc - k; if (t < 0) return; const l = [0, Math.PI].map(w => hit(a, w)); if (t > 0.55) o += line(PX, ...add(S, [Math.cos(a), Math.sin(a)], l[0]), ...add(S, [Math.cos(a), Math.sin(a)], -l[1]), LIGHT, 2, 'opacity="0.55"') + [0, 1].map(i => dot(PX, ...add(S, [Math.cos(a), Math.sin(a)], i ? -l[1] : l[0]), LIGHT, 7, '')).join(''); else o += [0, 1].map(i => { const r = Math.min(l[i], 330 * t); return r > 4 ? dot(PX, ...add(S, [Math.cos(a), Math.sin(a)], i ? -r : r), LIGHT, 6, '') : ''; }).join(''); });
    o += dot(PX, ...S, OLD, 8, '') + mth(250, 170, 'each photon:', C.ink2, 25) + mth(250, 212, '0.511 MeV', LIGHT, 32) + text(918, 170, 'a ring of detectors', C.ink2, 23) + G(go(u, 0.5, 0.56), text(918, 206, 'every line passes through', C.ink2, 23) + text(918, 238, 'the source', OLD, 23));
  }
  put(root, '.fig', svg(1168, 380, o));
}

function drawLump(root, step, u) {
  // 0.6 c towards each other, so each is contracted to 0.8; one unit of time carries light 420 pixels
  const X = 584, Y = 86, t = step > 0 ? 1 : (u - 0.55) / 0.4 * 1.9, d = Math.max(0, -t) * 0.6 * 420, glow = step > 0 ? 0.45 + 0.15 * Math.sin(u * 17 * 1.6) : clamp(t * 3) * 0.6; let o = '';
  if (t < 0) o += [-1, 1].map(k => `<ellipse cx="${n2(X + k * (32 + d))}" cy="${Y}" rx="32" ry="40" fill="${LAB}"/>`).join('') + mth(X - 32 - d, Y + 10, '/m/', '#0f121a', 32).replace(`stroke="${C.bg}" stroke-width="6" `, '') + mth(X + 32 + d, Y + 10, '/m/', '#0f121a', 32).replace(`stroke="${C.bg}" stroke-width="6" `, '') + arrow(PX, X - d + 8, Y, X - d + 70, Y, LAB, 5, d > 90 ? 1 : 0) + arrow(PX, X + d - 8, Y, X + d - 70, Y, LAB, 5, d > 90 ? 1 : 0) + mth(X - 32 - d, Y - 56, '0.6/c/', LAB, 25) + mth(X + 32 + d, Y - 56, '0.6/c/', LAB, 25);
  else o += dot(PX, X, Y, KIN, 66, `opacity="${n2(glow * 0.6)}"`) + `<ellipse cx="${X}" cy="${Y}" rx="58" ry="50" fill="${LAB}"/><ellipse cx="${X}" cy="${Y}" rx="58" ry="50" fill="${KIN}" opacity="${n2(glow)}"/>` + mth(X, Y + 12, '/M/', '#0f121a', 36).replace(`stroke="${C.bg}" stroke-width="6" `, '') + text(X + 92, Y + 8, 'at rest', C.ink2, 22, 'start');
  put(root, '.fig', svg(1168, 162, o));
}

// what is said, step by step
const SAY = {
  title: [
    'Welcome to this class on velocity, energy and momentum. Push a particle again and again. It gets faster and faster, but it never reaches the speed of light. So where does the energy go? To answer that, we must first learn to add velocities.',
  ],
  add: [
    'A spaceship moves at half the speed of light in the frame S. The ship is the frame S prime. It sends out a probe, which moves forward at half of c in the frame of the ship. How fast is the probe in S? Galileo would simply add the two speeds, and get c.',
    'But time and length also change with the frame. Take the small steps d x and d t from the Lorentz transformation, and divide them. Gamma cancels, and we find: u equals u prime plus v, over one plus u prime v over c squared.',
    'For our probe, that is one, divided by one and a quarter: eight tenths of c. And if the ship sends out light, u prime is c, and the formula gives exactly c again. Light has the same speed in both frames.',
  ],
  disc: [
    'Here is a picture of all velocities in the x y plane. Each point is one velocity, and the circle is the speed of light. Now we change to a frame that moves to the right, faster and faster. The points move to the left. They crowd together near the circle, but none of them crosses it.',
    'Be careful with a velocity across the motion. The distance d y does not change, but the time does. So the y part contains gamma. Take light that goes straight up in S. In S prime it goes on a slant, as in the moving light clock, and its speed is still c.',
  ],
  doppler: [
    'Now a source of light moves at zero point six c. In its own rest frame, it sends out one crest every T zero. In S its clock runs slow, so this time is gamma times T zero. And the source runs after its own light. So the crests are close together in front of it, and far apart behind it.',
    'In front, the period is gamma times T zero, times one minus v over c. So the frequency is f zero, times the square root of one plus v over c, over one minus v over c. At zero point six c, this factor is exactly two. Behind the source, the two signs change places, and the factor is one half.',
    'Now let a source move away from us at half the speed of light. Its frequency falls to fifty-eight per cent. This blue line of hydrogen arrives as deep red. Astronomers call this a red shift.',
  ],
  collision: [
    'Next, momentum. Is it still m times v? Let us test this. Two equal particles meet, and bounce off each other. In the frame S, everything is symmetric. The two y velocities are equal and opposite, before and after. So their sum is zero, and it stays zero.',
    'Now watch the same collision from S prime, which moves with the x velocity of the orange particle. That one only goes down, and up again. The other one is fast, and its y velocity is smaller. The sum of m u y is no longer zero, and it changes sign in the collision. So m v is not conserved here.',
    'One factor repairs this. Give each particle the momentum gamma m u, where gamma belongs to its own speed. Then the two y parts are equal and opposite again, before and after. So p equals gamma m v. This m is the mass in the rest frame, and it is the same for everyone.',
  ],
  kicks: [
    'Now push a particle that starts at rest, with equal kicks. Each kick adds the same momentum. At first, the speed grows quickly. Then its steps become smaller and smaller. The momentum can grow as large as you like, but the speed stays below c.',
    'How much energy does this take? The work, force times distance, equals speed times the change of momentum. So the kinetic energy T is the area between the curve and the p axis. Work out this integral, and you get m c squared, times gamma minus one.',
  ],
  curve: [
    'Here is the kinetic energy against the speed. The dashed curve is the old formula, one half m v squared. At one tenth of c, the two differ by less than one per cent. But close to c, the true curve rises without limit. No finite energy can bring a mass to the speed of light.',
    'Take an electron at zero point nine eight c. Its m c squared is zero point five one one million electron volts. Gamma is about five, so the kinetic energy is two point zero six million electron volts. The old formula gives only zero point two five, about twelve per cent of that.',
  ],
  rest: [
    'So T is gamma m c squared, minus m c squared. We call gamma m c squared the total energy, E. It has two parts. One is the kinetic energy, which depends on the speed. The other is still there when the particle is at rest: m c squared, the rest energy.',
    'So be careful. E equals m c squared is true only at rest. But rest energy is real energy. The Sun sends out light, and so its mass gets smaller, by about four million tonnes every second.',
  ],
  triangle: [
    'Energy and momentum belong together. The square of E is the square of p c, plus the square of m c squared. So they form a right triangle. When the particle gets faster, p c and E grow. But the side m c squared stays the same.',
    'In another frame, the same particle has another energy and another momentum. But every inertial frame finds the same mass. And if the mass is zero, one side disappears, and E equals p c. That is light. A photon has energy and momentum, but no mass, and its speed is always c.',
  ],
  proton: [
    'Let us use this triangle. A proton has a rest energy of nine hundred and thirty-eight million electron volts. Let p c be one thousand. Then Pythagoras gives the total energy: one thousand three hundred and seventy-one. Subtract the rest energy, and four hundred and thirty-three is kinetic.',
    'And the speed? Divide p c by E. Gamma, m and c cancel, and you get v over c: zero point seven three. A common mistake is to use p equals m v here. That would give a speed greater than c.',
  ],
  annihilation: [
    'Rest energy can also change its form. An electron and a positron meet, with equal and opposite momenta. Each of them has a total energy of one point one two million electron volts. They disappear, and two photons fly away. The total momentum is zero, so the photons go in opposite directions, and share the energy equally.',
    'If the pair is almost at rest, each photon gets just the rest energy of one electron. Hospitals use these photons to find a place inside the body. This is a PET scan.',
  ],
  question: [
    'Here is one for you. Two equal lumps, each of mass m, fly towards each other, each at zero point six c. They collide, and stick together. No energy escapes. What is the mass of the new lump? Pause the video to try it.',
    'The total momentum is zero, so the new lump is at rest. Its rest energy is the total energy from before. Gamma is five quarters, so M is two times five quarters m, or two and a half m. The kinetic energy is now inside the lump, and it counts as mass.',
  ],
  summary: [
    'Let us sum up. Velocities do not simply add. Two speeds below c always give a speed below c, and light keeps the speed c in every inertial frame.',
    'Momentum is gamma m v, and energy is gamma m c squared. Close to c, a push hardly changes the speed. The energy that we put in makes gamma larger.',
    'And the triangle connects them: E, p c and m c squared. The mass is the same in every frame. In the next class, energy and momentum become one single object, a four-vector. Thank you for watching.',
  ],
};
const STILL = ['summary0', 'summary1', 'summary2'];   // steps in which nothing moves

const cap = (s, extra = '') => `<p class="center soft small" ${extra}>${s}</p>`, K = (c, s) => R`\textcolor{${c}}{${s}}`, TOP = 'justify-content:flex-start;padding-top:4px';
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(4, 'Velocity, energy<br>and momentum', 'Why a push near the speed of light hardly changes the speed', 'Special Relativity', 'Physics Atlas'),
  },
  {
    id: 'add', chapter: 'Adding velocities', draw: drawAdd,
    html: head(1, 'Adding velocities') + `<div class="stack tight" style="gap:14px;${TOP}"><div class="fig"></div>
        <div data-u="1" data-gone><div data-at="0:0.81">${card('Galileo', M(R`u = u' + v = 0.5c + 0.5c = c\,?`), 'bad')}</div></div>
        <div data-s="1" data-u="2" data-gone><div style="display:flex;justify-content:center;align-items:center;gap:44px"><div data-at="1:0.24">${M(R`u = \frac{\mathrm{d}x}{\mathrm{d}t} = \frac{\gamma\,(\mathrm{d}x' + v\,\mathrm{d}t')}{\gamma\,(\mathrm{d}t' + v\,\mathrm{d}x'/c^2)}`)}</div><div data-at="1:0.68">${card('', M(R`u = \frac{u' + v}{1 + u'v/c^2}`), 'thm')}</div></div></div>
        <div data-s="2" data-gone class="two"><div data-at="2:0.06">${card('The probe', M(R`u = \frac{0.5c + 0.5c}{1 + 0.25} = 0.8c`), 'ok')}</div><div data-at="2:0.5">${card('Light from the ship', M(R`u' = c: \quad u = \frac{c + v}{1 + v/c} = c`), 'ok')}</div></div></div>`,
  },
  {
    id: 'disc', chapter: 'All velocities', draw: drawDisc,
    html: head(1, 'All velocities at once') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" style="align-self:flex-start;padding-top:26px">
        <div class="readout"><div class="wide"><span>the new frame ${m("S'")} moves to the right at</span><b class="rd-v" style="color:${MOV}"></b></div></div>
        <div data-u="1" data-gone><div data-at="0:0.26">${card('', `<p><b style="color:${LAB}">blue points</b>: velocities of particles in ${m('S')}</p><p><b style="color:${LIGHT}">yellow points</b>: light, always on the circle</p>`)}</div></div>
        <div data-u="1" data-gone><div data-at="0:0.84">${card('', `<p>Below ${m('c')} in one frame means below ${m('c')} in every inertial frame.</p>`, 'ok')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.22">${card('Velocity transformation', M(R`u'_x = \frac{u_x - v}{1 - vu_x/c^2}`) + `<div data-at="1:0.41">${M(R`u'_y = \frac{u_y}{${K(C.r, R`\gamma`)}\,(1 - vu_x/c^2)}`)}</div>`, 'thm')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.88">${M(R`${K(MOV, 'v')}^2 + \Big(${K(REST, R`\frac{c}{\gamma}`)}\Big)^2 = v^2 + c^2 - v^2 = ${K(LIGHT, 'c')}^2`, 23)}</div></div></div></div>`,
  },
  {
    id: 'doppler', chapter: 'The Doppler shift', draw: drawDoppler,
    html: head(2, 'The Doppler shift') + `<div class="stack tight" data-u="2" data-gone style="gap:14px;flex:1;${TOP}"><div class="fig f1"></div>
        <div data-u="1" data-gone><div class="two"><div data-at="0:0.22">${card('The clock of the source', `<p class="center">one crest every ${m('T_0')}<span data-at="0:0.45">; in ${m('S')}, every ${m(R`\gamma T_0 = 1.25\,T_0`)}</span></p>`)}</div><div data-at="0:0.67">${card('The motion of the source', `<p class="center">it moves ${m(R`0.75\,cT_0`)} between two crests</p>`)}</div></div></div>
        <div data-s="1" data-gone><div style="display:flex;justify-content:center;align-items:center;gap:40px"><div data-at="1:0.03">${M(R`T = \gamma T_0\Big(1 - \frac vc\Big)`)}</div><div data-at="1:0.3">${card('', M(R`f = f_0\sqrt{\frac{1 + v/c}{1 - v/c}}`), 'thm')}</div><div data-at="1:0.62">${M(R`\sqrt{\tfrac{1.6}{0.4}} = 2`)}</div></div></div>
        <div data-s="1" data-gone><div class="two"><div data-at="1:0.64">${card('', `<p class="center">in front, the source approaches: ${m(R`f = 2f_0`)}</p>`)}</div><div data-at="1:0.8">${card('', `<p class="center">behind, it moves away: ${m(R`f = \tfrac12 f_0`)}</p>`)}</div></div></div></div>
      <div class="stack tight" data-s="2" data-gone style="flex:1;justify-content:center"><div class="fig f2"></div>
        <div data-at="2:0.34">${M(R`v = 0.5c: \quad f = f_0\sqrt{\frac{1 - 0.5}{1 + 0.5}} = \frac{f_0}{\sqrt3} \approx 0.58\,f_0`)}</div>
        <div data-at="2:0.82">${card('Red shift', `<p class="center">${m(R`z = \frac{f_0 - f}{f} = \sqrt3 - 1 \approx 0.73`)}</p>`, 'thm')}</div></div>`,
  },
  {
    id: 'collision', chapter: 'Testing momentum', draw: drawCollision,
    html: head(3, 'Is momentum m times v?') + `<div class="stack tight" style="gap:16px;${TOP}"><div style="display:flex;gap:48px"><div class="fig"></div><div class="fig" data-s="1"></div></div>
        <div data-u="2" data-gone><div class="two" style="gap:48px"><div data-at="0:0.88">${card('In S', `<p class="center">sum of ${m('mu_y')}: zero before and after</p>`, 'ok')}</div><div data-s="1"><div data-at="1:0.88">${card("In S'", `<p class="center">sum of ${m('mu_y')}: <b>not conserved</b></p>`, 'bad')}</div></div></div></div>
        <div data-s="2" data-gone><div class="two" style="gap:48px"><div data-at="2:0.65">${card('', M(R`p = \gamma m v = \frac{mv}{\sqrt{1 - v^2/c^2}}`, 24), 'thm')}</div><div data-at="2:0.8">${card('Mass', `<p>${m('m')}: measured in the rest frame of the particle; the same number in every inertial frame</p>`)}</div></div></div></div>`,
  },
  {
    id: 'kicks', chapter: 'Equal kicks', draw: drawKicks,
    html: head(3, 'Equal kicks') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow">
        <div class="readout"><div class="wide"><span>equal kicks</span><b class="rd-n"></b></div><div><span>momentum ${m('p/mc')}</span><b class="rd-p" style="color:${MOM}"></b></div><div><span>speed ${m('v/c')}</span><b class="rd-v"></b></div></div>
        <div data-s="1"><div data-at="1:0.18">${M(R`\mathrm{d}T = F\,\mathrm{d}x = \frac{\mathrm{d}p}{\mathrm{d}t}\,\mathrm{d}x = v\,\mathrm{d}p`)}</div></div>
        <div data-s="1"><div data-at="1:0.8">${card('Kinetic energy', M(R`T = \int v\,\mathrm{d}p = (\gamma - 1)\,mc^2`), 'thm')}</div></div></div></div>`,
  },
  {
    id: 'curve', chapter: 'Kinetic energy', draw: drawCurve,
    html: head(4, 'Kinetic energy') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div></div><div class="col grow" style="align-self:flex-start;padding-top:26px">
        <div class="readout"><div class="wide"><span>speed ${m('v/c')}</span><b class="rd-v"></b></div><div><span>${m('T/mc^2')}</span><b class="rd-t" style="color:${KIN}"></b></div><div><span>${m(R`\tfrac12 mv^2`)} instead</span><b class="rd-o" style="color:${OLD}"></b></div></div>
        <div data-u="1" data-gone><div data-at="0:0.44">${card('At low speed', M(R`T = \tfrac12 mv^2\Big(1 + \tfrac34\,\frac{v^2}{c^2} + \dots\Big)`), 'ok')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.2">${card('A fast electron', M(R`mc^2 = 0.511\text{ MeV}, \quad \gamma \approx 5.03`, 23) + `<div data-at="1:0.56">${M(R`T = (\gamma - 1)\,mc^2 = ${K(KIN, R`2.06\text{ MeV}`)}`, 23)}</div><div data-at="1:0.77">${M(R`\tfrac12 mv^2 = ${K(OLD, R`0.25\text{ MeV}`)}`, 23)}</div>`)}</div></div>
        <p class="center soft small" data-s="1"><span data-at="1:0.26">1 MeV = one million electron volts</span></p></div></div>`,
  },
  {
    id: 'rest', chapter: 'Rest energy', draw: drawRest,
    html: head(4, 'Rest energy') + `<div class="stack tight" data-u="1" data-gone style="gap:18px;flex:1;justify-content:center"><div class="fig f1"></div>
        <div data-at="0:0.05">${M(R`${K(KIN, 'T')} = \gamma mc^2 - mc^2`)}</div></div>
      <div class="stack tight" data-s="1" data-gone style="flex:1;justify-content:center"><div class="fig f2"></div>
        <div class="two"><div data-at="1:0.05">${card('Be careful', `<p>${m(R`E = mc^2`)} holds only for a particle at rest. In motion, ${m(R`E = \gamma mc^2`)}.</p>`, 'warn')}</div><div data-at="1:0.44">${card('Rest energy', `<p>${m('E_0 = mc^2')}: when a body at rest gives away the energy ${m(R`\Delta E`)}, it loses the mass ${m(R`\Delta E/c^2`)}.</p>`, 'thm')}</div></div></div>`,
  },
  {
    id: 'triangle', chapter: 'Energy, momentum, mass', draw: drawTriangle,
    html: head(4, 'Energy, momentum and mass') + `<div class="cols"><div class="col" style="width:520px"><div class="fig"></div></div><div class="col grow" style="align-self:flex-start;padding-top:26px">
        <div data-at="0:0.2">${card('Theorem', M(R`${K(TOT, 'E')}^2 = (${K(MOM, 'p')}c)^2 + (${K(REST, 'm')}c^2)^2`, 32), 'thm')}</div>
        <div data-u="1" data-gone><div data-at="0:0.62">${card('A faster particle', M(R`E = \gamma mc^2, \qquad p = \gamma mv`))}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.26">${card('In every inertial frame', M(R`E^2 - (pc)^2 = (mc^2)^2`) + `<p class="center">${m('E')} and ${m('p')} change, ${m('m')} does not.</p>`, 'ok')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.6">${card('Mass zero: light', M(R`E = pc, \qquad v = c`))}</div></div></div></div>`,
  },
  {
    id: 'proton', chapter: 'A worked example', draw: drawProton,
    html: head(4, 'A worked example: a fast proton') + `<div class="cols"><div class="col" style="width:600px"><div class="fig"></div>${cap('all energies in MeV', 'style="margin-top:6px"')}</div><div class="col grow">
        <div data-at="0:0.58">${M(R`E = \sqrt{1000^2 + 938^2} = ${K(TOT, '1371')}\text{ MeV}`, 24)}</div>
        <div data-at="0:0.83">${M(R`T = 1371 - 938 = ${K(KIN, '433')}\text{ MeV}`, 24)}</div>
        <div data-s="1"><div data-at="1:0.14">${card('The speed', M(R`\frac{pc}{E} = \frac{\gamma mvc}{\gamma mc^2} = \frac vc = \frac{1000}{1371} = 0.73`), 'ok')}</div></div>
        <div data-s="1"><div data-at="1:0.62">${card('Common mistake', M(R`p = mv: \quad \frac vc = \frac{pc}{mc^2} = \frac{1000}{938} > 1`, 24), 'bad')}</div></div></div></div>`,
  },
  {
    id: 'annihilation', chapter: 'Electron meets positron', draw: drawAnnihilation,
    html: head(4, 'An electron meets a positron') + `<div class="stack tight" style="gap:18px;${TOP}"><div class="fig"></div>
        <div data-u="1" data-gone class="two"><div data-at="0:0.36">${card('Before', M(R`E = \sqrt{1.00^2 + 0.511^2} = 1.12\text{ MeV}`, 24))}</div><div data-at="0:0.78">${card('After', M(R`\text{two photons: } E = pc = 1.12\text{ MeV}`, 24), 'ok')}</div></div>
        <div data-s="1" data-gone><div data-at="1:0.12">${card('Both almost at rest', M(R`2\,mc^2 = 2 \times 0.511\text{ MeV} \;\longrightarrow\; \text{two photons of } 0.511\text{ MeV}`), 'thm')}</div></div></div>`,
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawLump,
    html: head(4, 'Try one yourself') + `<div class="stack tight" style="gap:14px;${TOP}">
        ${card('Question', `<p>Two equal lumps of mass ${m('m')} collide head-on, each at ${m('0.6c')}, and stick together. No energy escapes. What is the mass ${m('M')} of the new lump?</p>`)}
        <div class="fig"></div>
        <div data-s="1"><div data-at="1:0.28">${M(R`Mc^2 = 2\,\gamma mc^2, \qquad \gamma = \frac{1}{\sqrt{1 - 0.36}} = \frac54`)}</div></div>
        <div data-s="1"><div data-at="1:0.6">${card('', M(R`M = 2.5\,m, \qquad (M - 2m)\,c^2 = 0.5\,mc^2 = ${K(KIN, R`\text{the kinetic energy}`)}`), 'ok')}</div></div></div>`,
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(5, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`u = \frac{u' + v}{1 + u'v/c^2}`)}<p>Below ${m('c')} stays below ${m('c')}, and light keeps the speed ${m('c')}.</p></div>
        <div data-s="1" class="card">${M(R`p = \gamma mv, \qquad E = \gamma mc^2 = mc^2 + T`)}<p>Both grow without limit when ${m('v')} comes close to ${m('c')}.</p></div>
        <div data-s="2" class="card">${M(R`E^2 = (pc)^2 + (mc^2)^2`)}<p>The mass ${m('m')} is the same in every inertial frame; for light, ${m('m = 0')} and ${m('E = pc')}.</p></div></div>`,
  },
];
SCENES.forEach(sc => { sc.steps = SAY[sc.id].map((say, k) => ({ say, anim: !STILL.includes(sc.id + k) })); const f = sc.draw; sc.draw = (root, step, u) => { if (f) f(root, step, u); late(root, step, u); }; });
if (typeof module !== 'undefined') module.exports = SCENES;
