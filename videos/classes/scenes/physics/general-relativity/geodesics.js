/* Class video for physics/general-relativity/geodesics: the scenes, their narration and their drawings.
 * The conventions (data-s, data-u, data-hl, draw, anim) are described in ../../maths/linear-algebra/inner-products.js.
 * Signature (-,+,+,+) and x^0 = ct, as in the lesson. On the globe lat and lon are in degrees, theta is the angle from
 * the north pole; an arrow is carried by the formula of the lesson (a circle of latitude) or by a turn about the axis of
 * a great circle. Violet is a vector that is carried or differentiated, green a geodesic, orange a path that is not one
 * (and the phi direction), blue the r direction and things at rest, red what is wrong or removed, white points.
 * Ranges of go() are the places of the phrases in work/physics/general-relativity/geodesics/phrases.txt.
 */
if (typeof require !== 'undefined') Object.assign(globalThis, require('../../../kit.js'));

/** Value at u of a movement through the points [u, value], smooth between them. */
const keys = (u, k) => { let i = 0; while (i < k.length - 1 && u > k[i + 1][0]) i++; const a = k[i], b = k[i + 1] || a; return b === a ? a[1] : lerp(a[1], b[1], go(u, a[0], b[0])); };
const grp = (op, s) => op <= 0 ? '' : `<g opacity="${n2(op)}">${s}</g>`;
/** What the step before has left behind: 1 at its start, soon 0. */
const left = u => 1 - go(u, 0, 0.07);
/** One figure gives way to another at the start of a step. */
const swap = (u, old, now) => { const f = go(u, 0, 0.07); return f < 1 ? grp(1 - f, old()) + grp(f, now) : now; };
const field = (w, h, k, ox, oy) => plane(w, h, [-ox / k, (w - ox) / k], [-(h - oy) / k, oy / k]);
const box = (label, cls, c = C.ink, wide = false, size = 30) => `<div${wide ? ' class="wide"' : ''}><span>${label}</span><b class="${cls}" style="color:${c};font-size:${size}px"></b></div>`;
const mt = s => `<span style="text-transform:none">${m(s)}</span>`;   // a formula inside the heading of a card
const top_ = (gap = 16, mt_ = 41) => `style="gap:${gap}px;align-self:flex-start;margin-top:${mt_}px"`;   // a column that starts level with the figure
const WH = '#ffffff', VEC = C.acc, LV = '#b9b2ff', LB = '#8fc0ff', GEO = C.g, PAR = C.o;

// ---- the sphere ----
const pt = (lat, lon) => { const a = lat * RAD, b = lon * RAD; return [Math.cos(a) * Math.cos(b), Math.cos(a) * Math.sin(b), Math.sin(a)]; };
const east = lon => [-Math.sin(lon * RAD), Math.cos(lon * RAD), 0], north = (lat, lon) => vprod(pt(lat, lon), east(lon));
/** The tangent vector at (lat, lon) in the direction `course`, in degrees from north towards east. */
const dir = (lat, lon, course, l = 1) => add(scl(north(lat, lon), l * Math.cos(course * RAD)), scl(east(lon), l * Math.sin(course * RAD)));
/** A globe with the longitude `mid` in front. */
const earth = (cx, cy, r, mid, el) => globe(cx, cy, r, (-90 - mid) * RAD, el * RAD);
const parallel = (lat, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => pt(lat, lerp(a, b, i / n)));
/** The great circle from P with the unit tangent t: the points between the angles a and b. */
const gc = (P, t, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const s = lerp(a, b, i / n); return add(scl(P, Math.cos(s)), scl(t, Math.sin(s))); });
const vel = (P, t, s) => add(scl(P, -Math.sin(s)), scl(t, Math.cos(s)));
/** An arrow that starts at the course c0 and is carried east along a parallel by dlon degrees: it turns clockwise by dlon sin(lat). */
const carried = (lat, lon0, c0, dlon, l) => dir(lat, lon0 + dlon, c0 + dlon * Math.sin(lat * RAD), l);
const ink = (g, v, s, c, dx, dy, size = 24, a = 'middle') => mth(g.q(v)[0] + dx, g.q(v)[1] + dy, s, c, size, a);
const word = (g, v, s, c, dx, dy, size = 20, a = 'middle') => text(g.q(v)[0] + dx, g.q(v)[1] + dy, s, c, size, a, `paint-order="stroke" stroke="${C.bg}" stroke-width="5"`);
const spot = (g, v, c = WH, r = 9) => dot(PX, ...g.q(v), c, r, `stroke="${C.bg}" stroke-width="3" opacity="${g.front(v) ? 1 : 0.4}"`);
/** The arc from the arrow a to the arrow b at P, turning by w about the outward normal. */
const turnArc = (g, P, a, w, r, c, wd = 3.5) => path(PX, Array.from({ length: 31 }, (_, i) => g.q(add(P, scl(spin(unit(a), P, w * i / 30), r)))), c, wd);

function drawTitle(root, step, u) {
  // a globe turns slowly; an arrow is carried round the 40th parallel, and leaves its earlier places behind
  const mid = -20 + 40 * u, g = earth(640, 372, 420, mid, 34), n = 330 * u + 20; let o = g.ball({ fill: 'none', line: '#343b63', wd: 2, edge: '#343b63' }) + g.path(parallel(40, -100, -100 + n, 90), PAR, 4);
  for (let k = 0; k * 22 < n; k++) o += g.vec(pt(40, -100 + 22 * k), carried(40, -100, 180, 22 * k, 0.24), VEC, 4, 0.45);
  put(root, '.fig', svg(1280, 720, o + g.vec(pt(40, -100 + n), carried(40, -100, 180, n, 0.28), VEC, 8), null));
}

// ---- the aircraft: equal distances s (radians) on the 40th parallel and on the great circle that touches it ----
const S1 = 1.15, P40 = pt(40, 0), E40 = east(0), kE = 180 / Math.PI / Math.cos(40 * RAD);
function drawAir(root, step, u) {
  const g = earth(280, 250, 222, 36, 32), s = step < 1 ? S1 * go(u, 0.62, 0.96) : step < 2 ? S1 : keys(u, [[0, S1], [0.12, 0], [0.2, 0], [0.66, S1]]), lon = s * kE, A = pt(40, lon), B = add(scl(P40, Math.cos(s)), scl(E40, Math.sin(s)));
  const c1 = step > 0 ? 1 : go(u, 0.05, 0.14), c2 = step > 0 ? 1 : go(u, 0.27, 0.36); let o = g.ball({ line: '#323c60' });
  o += grp(c1, g.path(parallel(40, -40, 110), PAR, 3)) + grp(c2, g.path(gc(P40, E40, -0.5, 1.5), GEO, 3)) + grp(c1, word(g, pt(40, -40), '40° N', PAR, 34, -14, 21)) + grp(c2, word(g, gc(P40, E40, 1.42, 1.42, 1)[0], 'great circle', GEO, -62, 8, 21, 'end'));
  o += grp(c2, g.vec(B, vel(P40, E40, s).map(x => 0.34 * x), GEO, 5) + spot(g, B, GEO)) + grp(c1, g.vec(A, dir(40, lon, 90, 0.34), PAR, 5));
  const acc = step < 1 ? 0 : step < 2 ? go(u, 0.04, 0.12) : left(u); o += grp(acc, g.vec(A, dir(40, lon, 0, 0.26), C.r, 5) + ink(g, add(A, dir(40, lon, 0, 0.26)), '/a/', C.r, 2, -12, 27)) + grp(c1, spot(g, A, WH, 10));
  let q = '';
  if (step > 1) {
    const p = plane(568, 330, [-16, 100], [-2, 72]), k = go(u, 0.08, 0.14), cv = Array.from({ length: 61 }, (_, i) => { const t = s * i / 60; return [Math.atan2(Math.sin(t), Math.cos(t) * Math.cos(40 * RAD)) / RAD, Math.asin(Math.cos(t) * Math.sin(40 * RAD)) / RAD]; }), e = cv[60];
    for (let x = 0; x <= 100; x += 20) q += line(p, x, -2, x, 70, C.grid, 1.4); for (let y = 0; y <= 60; y += 20) q += line(p, -20, y, 120, y, C.grid, 1.4) + mth(8, p.Y(y) - 6, `${y}°`, C.ink3, 19, 'start');
    q += text(556, 318, 'longitude', C.ink3, 19, 'end') + text(8, 24, 'latitude', C.ink3, 19, 'start') + (s > 0.01 ? line(p, 0, 40, lon, 40, PAR, 5) + path(p, cv, GEO, 5) : '') + dot(p, lon, 40, WH, 10) + dot(p, ...e, GEO, 9);
    q = grp(k, q); const la = e[1] * RAD, si = Math.sin(40 * RAD), sinc = Math.cos(40 * RAD) / Math.cos(la), cosc = -Math.sqrt(Math.max(0, 1 - sinc * sinc)), K = 1000 / 6371 / RAD;
    say(root, '.r-a', `0.0° and ${(K / Math.cos(40 * RAD)).toFixed(1)}°`); say(root, '.r-b', `${fx(K * cosc, 1)}° and ${fx(K * sinc / Math.cos(la), 1)}°`);
  }
  figs(root, svg(560, 500, o), q ? svg(568, 330, q) : ''); late(root, step, u);
}

// ---- a constant field in polar coordinates ----
const RC = 2, SC = 0.5;   // the circle, and the scale of all arrows
const er = f => [Math.cos(f * RAD), Math.sin(f * RAD)], ef = f => [-RC * Math.sin(f * RAD), RC * Math.cos(f * RAD)];   // the vectors d_r and d_phi at r = 2
function polar(p, rmax = 5, step = 0.5, dphi = 15) { let o = ''; for (let r = step; r <= rmax; r += step) o += `<circle cx="${n2(p.X(0))}" cy="${n2(p.Y(0))}" r="${n2(p.X(r) - p.X(0))}" fill="none" stroke="#303a5e" stroke-width="1.3"/>`; for (let a = 0; a < 360; a += dphi) o += line(p, 0, 0, rmax * Math.cos(a * RAD), rmax * Math.sin(a * RAD), '#303a5e', 1.3); return o; }
function drawPolar(root, step, u) {
  const p = field(560, 500, 150, 60, 440), f = step < 1 ? keys(u, [[0.26, 10], [0.9, 62]]) : step < 2 ? keys(u, [[0, 62], [0.12, 30]]) : keys(u, [[0.3, 30], [0.6, 62], [0.92, 20]]), P = scl(er(f), RC), at = (P, v, c, wd = 5) => arrow(p, ...P, ...add(P, v, SC), c, wd);
  let o = polar(p), fl = ''; for (let x = 0.3; x < 3.3; x += 0.75) for (let y = 0.25; y < 2.9; y += 0.65) fl += grp(clamp((Math.hypot(x + 0.17 - P[0] - 0.5, (y - P[1]) * 1.6) - 0.45) / 0.3), arrow(p, x, y, x + 0.34, y, VEC, 3.5));   // the arrows make room for V
  o += grp(step < 1 ? 0.6 * go(u, 0.12, 0.2) : step < 2 ? 0.6 - 0.25 * go(u, 0, 0.1) : 0.35 + 0.25 * go(u, 0, 0.1), fl) + path(p, Array.from({ length: 61 }, (_, i) => scl(er(i * 1.5), RC)), C.ink3, 2.5);
  const bas = step < 1 ? go(u, 0.6, 0.66) : 1, on = step < 1 ? go(u, 0.24, 0.3) : 1, two = step === 1 ? go(u, 0.2, 0.28) : step > 1 ? left(u) : 0;
  if (two > 0) {   // d_r at two neighbouring points, and their difference
    const w = step > 1 ? 1 : u, Q = scl(er(f + 24), RC), mv = go(w, 0.42, 0.52), M0 = [lerp(P[0], Q[0], mv), lerp(P[1], Q[1], mv)], d = go(w, 0.54, 0.6);
    o += grp(two, at(Q, er(f + 24), C.b) + dot(p, ...Q, WH, 9)) + grp(two * go(w, 0.4, 0.44), at(M0, er(f), '#5d6b8f', 4)) + grp(two * d, arrow(p, ...add(Q, er(f), SC), ...add(Q, er(f + 24), SC), C.o, 5) + text(p.X(Q[0] + SC * Math.cos((f + 12) * RAD)) + 26, p.Y(Q[1] + SC * Math.sin((f + 12) * RAD)) - 12, 'difference', C.o, 21, 'start'));
  }
  const f2 = step === 1 ? 1 - go(u, 0.02, 0.1) : 1, v = step === 1 ? 1 - go(u, 0.02, 0.1) : step > 1 ? go(u, 0.02, 0.1) : 1;
  o += grp(bas, at(P, er(f), C.b) + grp(step > 1 ? v : f2, at(P, ef(f), C.o) + mth(p.X(P[0] + ef(f)[0] * SC) + 20 * Math.cos(f * RAD) + 6, p.Y(P[1] + ef(f)[1] * SC) - 20 * Math.sin(f * RAD) + 2, '∂_{/ϕ/}', C.o, 25, 'start')) + mth(p.X(P[0] + er(f)[0] * SC) + 16, p.Y(P[1] + er(f)[1] * SC) - 6, '∂_{/r/}', LB, 25, 'start'));
  o += grp(on * v, at(P, [1, 0], VEC, 6) + mth(p.X(P[0] + SC) + 14, p.Y(P[1]) + 24, '/V/', LV, 27, 'start')) + grp(on, dot(p, ...P, WH, 10));
  put(root, '.fig', svg(560, 500, o)); const s = Math.sin(f * RAD); say(root, '.r-f', f.toFixed(0) + '°'); say(root, '.r-r', fx(Math.cos(f * RAD))); say(root, '.r-p', fx(-s / RC)); say(root, '.r-1', fx(-s)); say(root, '.r-2', '+' + fx(s)); say(root, '.r-3', '0.00'); late(root, step, u);
}

// ---- the two conditions, and what the symbols are not ----
function gammaFig(root, step, u) {
  if (step < 1) {
    const g = earth(280, 250, 222, 0, 24), P0 = pt(8, -52), t = dir(8, -52, 62), k = vprod(P0, t), w = 1.75 * keys(u, [[0.34, 0], [0.76, 1]]), P = spin(P0, k, w), V = spin(dir(8, -52, 20, 0.44), k, w), Wv = spin(dir(8, -52, 78, 0.36), k, w);
    let o = g.ball({ line: '#323c60' }) + g.path(gc(P0, t, 0, 1.75), C.ink3, 3) + [0, 0.5, 1].map(q => w > 1.75 * q + 0.2 || (q === 0 && w > 0.2) ? grp(0.35, g.vec(spin(P0, k, 1.75 * q), spin(dir(8, -52, 20, 0.44), k, 1.75 * q), VEC, 5) + g.vec(spin(P0, k, 1.75 * q), spin(dir(8, -52, 78, 0.36), k, 1.75 * q), '#6fd3e8', 5)) : '').join('');
    return o + g.vec(P, V, VEC, 6) + g.vec(P, Wv, '#6fd3e8', 6) + turnArc(g, P, Wv, 58 * RAD, 0.17, WH, 3) + spot(g, P) + ink(g, add(P, scl(V, 1.2)), '/V/', LV, 0, 6, 27) + ink(g, add(P, scl(Wv, 1.25)), '/W/', '#6fd3e8', 4, 10, 27);
  }
  const p = field(560, 500, 90, 280, 250), basis = grp(1, [1, 2].map(r => { const f = 28 * RAD, x = r * Math.cos(f), y = r * Math.sin(f), dx = -0.5 * r * Math.sin(f), dy = 0.5 * r * Math.cos(f); return arrow(p, x, y, x + dx, y + dy, C.o, 5) + dot(p, x, y, WH, 9) + mth(p.X(x) + 14, p.Y(y) + 26, `/r/ = ${r}`, C.ink, 23, 'start') + mth(p.X(x + dx) + 12, p.Y(y + dy) - 6, '∂_{/ϕ/}', C.o, 25, 'start'); }).join(''));
  if (step < 2) { const w = go(u, 0.5, 0.58); return (w < 1 ? grp(1 - w, gammaFig(root, 0, 1)) : '') + grp(w, polar(p, 5, 0.5) + `<circle cx="280" cy="250" r="5" fill="${C.ink2}"/>` + basis); }
  const c = go(u, 0.5, 0.58), fr = go(u, 0.64, 0.7); let o = grp((1 - c) * (1 - fr), polar(p, 5, 0.5) + `<circle cx="280" cy="250" r="5" fill="${C.ink2}"/>`) + grp(c * (1 - fr), grid(p, 0.5, '#303a5e')) + grp(left(u), basis) + grp(go(u, 0.02, 0.1) * (1 - fr), text(280, 478, 'the same flat plane', C.ink2, 21, 'middle', `paint-order="stroke" stroke="${C.bg}" stroke-width="8"`));
  if (fr > 0) {   // a freely falling laboratory: the ball inside stays where it is
    const y = 60 + 150 * seg(u, 0.64, 1) ** 2; o += grp(fr, line(PX, 60, 450, 500, 450, C.ink3, 4) + `<rect x="180" y="${n2(y)}" width="200" height="170" rx="10" fill="#1a2032" stroke="${LB}" stroke-width="3.5"/>` + dot(PX, 280, y + 85, GEO, 13) + text(280, y - 14, 'freely falling laboratory', LB, 21) + arrow(PX, 420, y + 50, 420, y + 130, C.ink2, 5) + text(280, 484, 'the ground', C.ink3, 20));
  }
  return o;
}
function drawGamma(root, step, u) {
  put(root, '.fig', svg(560, 500, gammaFig(root, step, u))); const a = step > 1 && u > 0.52, b = step > 1 && u > 0.66;
  say(root, '.r-c', b ? 'free fall, at one event' : a ? 'x and y' : 'polar'); say(root, '.r-g', a ? 'Γ = 0' : 'Γ ≠ 0'); root.querySelector('.r-g').style.color = a ? C.g : C.r; late(root, step, u);
}

// ---- parallel transport: along a parallel, then round the triangle ----
const LAT0 = 28;
function carryFig(root, step, u) {
  if (step < 1) {
    const g = earth(250, 262, 226, 0, 20), c0 = 34, n = 82 * keys(u, [[0.14, 0], [0.46, 1]]), l = 0.42, lon = -62, one = go(u, 0.6, 0.72), cut = go(u, 0.76, 0.88), d2 = 34; let o = g.ball({ line: '#323c60' }) + g.path(parallel(LAT0, lon, lon + 120), C.ink3, 3);
    for (let k = 0; k * 20.5 < n - 4; k++) o += grp(0.3, g.vec(pt(LAT0, lon + 20.5 * k), carried(LAT0, lon, c0, 20.5 * k, l), VEC, 5));
    const P = pt(LAT0, lon + n), V = carried(LAT0, lon, c0, n, l); if (one <= 0) return o + g.vec(P, V, VEC, 6) + spot(g, P);
    // one step that can be seen: the arrow moves parallel to itself, then the part along the normal is taken away
    const Q = pt(LAT0, lon + 82 + d2), dn = dotp(V, Q), T = add(V, Q, -dn), M0 = spin(P, [0, 0, 1], d2 * RAD * one), tipV = g.q(add(M0, V)), tipT = g.q(add(Q, T));
    o += grp(0.45, g.vec(P, V, VEC, 5)) + arrow(PX, ...g.q(M0), ...tipV, '#8a93ad', 5, 1 - 0.55 * cut) + grp(go(u, 0.72, 0.77), arrow(PX, ...tipT, ...tipV, C.r, 5) + text(tipV[0] + 4, tipV[1] - 14, 'sticks out', C.r, 20)) + grp(cut, g.vec(Q, T, VEC, 6.5)) + spot(g, M0);
    return o;
  }
  const g = earth(280, 262, 226, 45, 26), H = Math.PI / 2, a1 = H * keys(u, [[0.2, 0], [0.4, 1]]), a2 = H * keys(u, [[0.42, 0], [0.58, 1]]), a3 = H * keys(u, [[0.6, 0], [0.74, 1]]), N = [0, 0, 1], k1 = east(0), k3 = scl(east(90), -1), l = 0.38;
  const go3 = v => spin(spin(spin(v, k1, a1), N, a2), k3, a3), P = go3(N), V = go3([l, 0, 0]), fin = go(u, 0.88, 0.94);
  let o = g.ball({ line: '#323c60' }) + grp(go(u, 0.02, 0.1), area(PX, [...gc(N, [1, 0, 0], 0, H, 20), ...parallel(0, 0, 90, 20), ...gc([0, 1, 0], N, 0, H, 20)].map(v => g.q(v)), VEC, 'opacity="0.14"') + g.path(gc(N, [1, 0, 0], 0, H), GEO, 3.5) + g.path(parallel(0, 0, 90), GEO, 3.5) + g.path(gc(N, [0, 1, 0], 0, H), GEO, 3.5));
  const gh = (v, x) => g.vec(v, x, VEC, 5, 0.38), st = [[a1, N, [l, 0, 0]], [a2, [1, 0, 0], [0, 0, -l]], [a3, [0, 1, 0], [0, 0, -l]]]; for (let i = 1; i < 3; i++) { const q = H * i / 3; if (a1 > q) o += gh(spin(N, k1, q), spin([l, 0, 0], k1, q)); if (a2 > q) o += gh(spin([1, 0, 0], N, q), [0, 0, -l]); if (a3 > q) o += gh(spin([0, 1, 0], k3, q), spin([0, 0, -l], k3, q)); }
  st.forEach(([a, v, x]) => { if (a > 0.05) o += gh(v, x); });
  o += g.vec(P, V, VEC, 6.5) + spot(g, P, WH, 10) + grp(fin, turnArc(g, N, [1, 0, 0], H, 0.2, C.y, 4) + ink(g, N, '90°', C.y, 0, 66, 26)) + word(g, N, 'north pole', C.ink2, 0, -30, 20) + grp(go(u, 0.44, 0.5), word(g, pt(0, 45), 'equator', C.ink2, 0, 34, 20));
  return swap(u, () => carryFig(root, 0, 1), o);
}
function drawCarry(root, step, u) { put(root, '.fig', svg(560, 500, carryFig(root, step, u))); late(root, step, u); }

/** Once round a parallel: the cap inside, the arrow at its start and after dlon degrees, the ghosts between, the angle at the end. */
function loop(g, lat, dlon, l, { ghosts = true, angle = 0, cap = 0.16, lon0 = 0 } = {}) {
  const P0 = pt(lat, lon0), a0 = dir(lat, lon0, 180, l), w = (360 - 360 * Math.sin(lat * RAD)) * RAD, ringp = parallel(lat, lon0, lon0 + 360, 90); let o = area(PX, ringp.map(v => g.q(v)), PAR, `opacity="${cap}"`) + g.path(ringp, PAR, 3);
  if (ghosts) for (let k = 1; k * 30 < Math.min(dlon, 345); k++) o += g.vec(pt(lat, lon0 + 30 * k), carried(lat, lon0, 180, 30 * k, l), VEC, 4.5, k > 1 ? 0.42 : 0.42 * (1 - angle));   // the first one makes room for the angle
  o += dlon > 6 ? g.vec(P0, a0, '#8a93ad', 5) : ''; if (angle > 0) o += grp(angle, turnArc(g, P0, a0, w, l * 0.5, C.y, 4)); return o + g.vec(pt(lat, lon0 + dlon), carried(lat, lon0, 180, dlon, l), VEC, 6.5) + spot(g, pt(lat, lon0 + dlon), WH, 10);
}
const turn = lat => 360 * (1 - Math.sin(lat * RAD));
function drawLoop(root, step, u) {
  const lat = step < 1 ? 40 : keys(u, [[0.46, 40], [0.66, 84], [0.74, 84], [0.95, 40]]), g = earth(270, 236, 226, 0, 58), l = 0.4 * (step < 1 ? 1 : lerp(1, 0.6, seg(lat, 40, 84))), n = step < 1 ? 360 * keys(u, [[0.36, 0], [0.78, 1]]) : 360, fin = step < 1 ? go(u, 0.84, 0.9) : 1;
  let o = g.ball({ line: '#323c60' }) + loop(g, lat, n, l, { angle: fin, ghosts: lat < 50, cap: step < 1 ? 0.12 : 0.12 + 0.16 * go(u, 0.05, 0.12) });
  if (fin > 0) { const P = pt(lat, 0), b = add(P, scl(spin(dir(lat, 0, 180, 1), P, turn(lat) * RAD / 2), l * 0.5)); o += grp(fin, ink(g, b, turn(lat).toFixed(0) + '°', C.y, 34, 12, 26, 'start')); }
  put(root, '.fig', svg(540, 500, o)); say(root, '.r-n', n.toFixed(0) + '°'); for (const e of root.querySelectorAll('.r-t')) e.textContent = step < 1 && fin < 0.3 ? '–' : turn(lat).toFixed(0) + '°'; say(root, '.r-a', fx(TAU * (1 - Math.sin(lat * RAD))) + ' a²'); late(root, step, u);
}

// ---- geodesics: the equation, solved with the Christoffel symbols of the sphere ----
function shoot(lat, lon, course, S, n = 60) {   // theta'' = sin cos phi'^2, phi'' = -2 cot theta' phi' (unit speed, Runge-Kutta)
  let y = [(90 - lat) * RAD, lon * RAD, -Math.cos(course * RAD), Math.sin(course * RAD) / Math.cos(lat * RAD)]; const h = S / n, F = ([t, , a, b]) => [a, b, Math.sin(t) * Math.cos(t) * b * b, -2 * Math.cos(t) / Math.sin(t) * a * b], q = [], push = () => q.push([Math.sin(y[0]) * Math.cos(y[1]), Math.sin(y[0]) * Math.sin(y[1]), Math.cos(y[0])]);
  push(); for (let i = 0; i < n; i++) { const a = F(y), b = F(add(y, a, h / 2)), c = F(add(y, b, h / 2)), d = F(add(y, c, h)); y = y.map((v, j) => v + h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); push(); } return q;
}
const G0 = [12, -34], MAIN = shoot(...G0, 62, 1.7, 90), FAN = [22, 102, 142, 182, 222, 262, 302, 342].map(c => shoot(...G0, c, 0.62, 30));
const AB = 30, GCa = pt(50, 4), GCb = dir(50, 4, 104), GCn = vprod(GCa, GCb);   // the plane of a great circle: normal, and two directions in it
const onGC = a => add(scl(GCa, Math.cos(a)), scl(GCb, Math.sin(a)));
/** The long way from A to B in a plane that is tilted by t: a smaller circle, points and length. */
function beside(t) {
  const c = Math.cos(AB * RAD), h = Math.sin(AB * RAD), e = add(scl(GCa, Math.cos(t)), scl(GCn, Math.sin(t))), nn = add(scl(GCn, Math.cos(t)), scl(GCa, -Math.sin(t))), d = c * Math.sin(t), M0 = scl(nn, -d * -1), r = Math.sqrt(1 - d * d), m1 = c * Math.cos(t), a0 = Math.atan2(h, m1), ctr = scl(GCa, c), o0 = add(ctr, scl(e, -m1));
  return { pts: Array.from({ length: 91 }, (_, i) => { const a = lerp(a0, TAU - a0, i / 90); return add(o0, add(scl(e, r * Math.cos(a)), scl(GCb, r * Math.sin(a)))); }), len: r * (TAU - 2 * a0) };
}
function geoFig(root, step, u) {
  if (step < 1) {
    const g = earth(280, 250, 222, 0, 26), s = 1.7 * keys(u, [[0.12, 0], [0.55, 1]]), i = clamp(s / 1.7) * 90, k = Math.min(89, Math.floor(i)), P = unit(add(scl(MAIN[k], 1 - i + k), scl(MAIN[k + 1], i - k))), t = unit(add(MAIN[k + 1], MAIN[k], -1)), f = go(u, 0.8, 0.95); let o = g.ball({ line: '#323c60' });
    for (let j = 1; j * 18 < i - 6; j++) o += grp(0.35, g.vec(MAIN[18 * j], scl(unit(add(MAIN[18 * j + 1], MAIN[18 * j], -1)), 0.34), VEC, 4.5));
    if (f > 0) o += FAN.map(q => g.path(q.slice(0, 2 + Math.round(28 * f)), GEO, 3.5, 0.28, 'stroke-opacity="0.75"')).join('');
    return o + (k > 0 ? g.path([...MAIN.slice(0, k + 1), P], GEO, 5) : '') + spot(g, MAIN[0]) + g.vec(P, scl(t, 0.36), VEC, 6) + spot(g, P, WH, 10);
  }
  if (step < 2) {
    const g = earth(280, 250, 222, 36, 34), s = S1 * keys(u, [[0.14, 0], [0.4, 1]]), lon = s * kE, A = pt(40, lon), dim = 1 - 0.72 * go(u, 0.58, 0.64), w = S1 * keys(u, [[0.66, 0], [0.84, 1]]), B = add(scl(P40, Math.cos(w)), scl(E40, Math.sin(w))), g2 = go(u, 0.6, 0.66); let o = g.ball({ line: '#323c60' });
    o += grp(dim, g.path(parallel(40, -40, 110), PAR, 3) + g.vec(A, dir(40, lon, 90, 0.4), PAR, 6) + g.vec(A, carried(40, 0, 90, lon, 0.4), VEC, 6) + spot(g, A, WH, 10) + grp(go(u, 0.42, 0.48), word(g, add(A, dir(40, lon, 90, 0.4)), 'velocity', PAR, 10, -16, 20) + word(g, add(A, carried(40, 0, 90, lon, 0.4)), 'carried', LV, 0, 28, 20)));
    o += grp(g2, g.path(gc(P40, E40, -0.5, 1.5), GEO, 4) + g.vec(B, scl(vel(P40, E40, w), 0.4), GEO, 11) + g.vec(B, scl(vel(P40, E40, w), 0.4), VEC, 5) + spot(g, B, WH, 10));
    return swap(u, () => geoFig(root, 0, 1), o);
  }
  const g = earth(280, 250, 222, -16 + 14 * u, 24), A = onGC(-AB * RAD), B = onGC(AB * RAD), sh = go(u, 0.24, 0.32), lg = go(u, 0.42, 0.58), t = 26 * RAD * keys(u, [[0.62, 0], [0.76, 1]]), arc = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => onGC(lerp(a, b, i / n)));
  let o = g.ball({ line: '#2b3452', back: 0.25 }) + (lg > 0 ? g.path(arc(AB * RAD, AB * RAD + lg * 300 * RAD, 90), GEO, 4.5, 0.55) : '') + (t > 0.002 ? g.path(beside(t).pts, PAR, 4, 0.55) : '') + grp(sh, g.path(arc(-AB * RAD, AB * RAD, 20), WH, 6)) + spot(g, A, WH, 11) + spot(g, B, WH, 11) + ink(g, A, '/A/', C.ink, -10, -20, 27) + ink(g, B, '/B/', C.ink, 12, -20, 27);
  say(root, '.r-s', sh < 0.5 ? '–' : fx(2 * AB * RAD) + ' a'); say(root, '.r-l', lg < 1 ? '–' : fx(300 * RAD) + ' a'); say(root, '.r-b', t < 0.01 ? '–' : fx(beside(t).len) + ' a');
  return swap(u, () => geoFig(root, 1, 1), o);
}
function drawGeo(root, step, u) { put(root, '.fig', svg(560, 500, geoFig(root, step, u))); late(root, step, u); }

// ---- a ball that is thrown upwards: g = 9.8 m/s^2, back after T = 2 s ----
const GR = 9.8, TT = 2, HF = GR * TT * TT / 8, CC = 299792458;
/** Proper time gained over the clock on the ground, in 1e-16 s, along z = 4 h s (1 - s): the integral of g z/c^2 - v^2/2c^2. */
const gain = h => (2 * GR * h * TT / 3 - 8 * h * h / (3 * TT)) / CC / CC * 1e16;
const zt = (h, t) => 4 * h * (t / TT) * (1 - t / TT);
function fallFig(root, step, u) {
  const p = plane(420, 500, [-1.3, 8.6], [-0.28, 2.3]), wl = h => Array.from({ length: 41 }, (_, i) => [zt(h, i * TT / 40), i * TT / 40]);
  let o = ''; for (let x = 0; x <= 8; x += 2) o += line(p, x, -1, x, 3, C.grid, 1.3) + mth(p.X(x), p.Y(0) + 28, `${x}`, C.ink3, 20); for (let y = 0.5; y <= 2; y += 0.5) o += line(p, -2, y, 9, y, C.grid, 1.3);
  o += line(p, -2, 0, 9, 0, '#4a5268', 1.8) + line(p, 0, 0, 0, 3, '#4a5268', 1.8) + text(406, p.Y(0) - 12, 'height in m', C.ink2, 19, 'end') + text(p.X(0) + 12, 28, 'time', C.ink2, 20, 'start') + mth(p.X(0) - 17, p.Y(2) + 8, '2 s', C.ink2, 21, 'end') + mth(p.X(0) - 17, p.Y(1) + 8, '1 s', C.ink2, 21, 'end');
  if (step < 1) {
    const run = 2 * go(u, 0.15, 0.33), h = keys(u, [[0.42, 4.9], [0.5, 7.6], [0.62, 1.2], [0.72, HF]]), on = go(u, 0.4, 0.44), r = wl(HF).filter(z => z[1] <= run); r.push([zt(HF, run), run]);
    o += line(p, 0, 0, 0, 2, C.b, 4) + (on > 0 ? path(p, wl(h), PAR, 4.5, `opacity="${n2(on)}"`) : '') + (run > 0 ? path(p, r, GEO, 5.5) : '') + dot(p, ...r[r.length - 1], GEO, 10) + dot(p, 0, 0, WH, 9) + grp(go(u, 0.31, 0.35), dot(p, 0, 2, WH, 9));
    return [o, h, on];
  }
  const t = step < 2 ? 2 * seg(u, 0.04, 0.96) : 2; o += line(p, 0, 0, 0, 2, C.b, 4) + path(p, wl(HF), GEO, 5) + (step < 2 ? grp(left(u), path(p, wl(HF), PAR, 4.5)) : '') + path(p, wl(HF), GEO, 5) + dot(p, 0, 0, WH, 9) + dot(p, 0, 2, WH, 9) + dot(p, zt(HF, t), t, GEO, 12) + dot(p, 0, t, C.b, 12) + grp(step > 1 ? 1 : go(u, 0.01, 0.07), mth(p.X(5.1), p.Y(1.12), 'ball', GEO, 23, 'start')) + grp(go(u, 0.42, 0.48), mth(p.X(0) + 14, p.Y(0.55), 'you', LB, 23, 'start'));
  return [o, HF, 1];
}
function drawFall(root, step, u) {
  if (step > 1) {   // a heavy and a light ball, thrown together, seen from the side: four throws, slower than real ones
    const p = plane(420, 500, [-1, 5], [-1, 6.14]), z = zt(HF, 2 * ((4 * u) % 1)); let s = line(p, -1, 0, 5, 0, C.ink3, 4) + line(p, -1, HF, 5, HF, C.ink3, 1.8, DASH) + mth(404, p.Y(HF) - 12, '4.9 m', C.ink2, 22, 'end') + line(p, 1.1, 0, 1.1, HF, C.grid, 2) + line(p, 3, 0, 3, HF, C.grid, 2) + dot(p, 1.1, z + 0.38, GEO, 27) + dot(p, 3, z + 0.16, GEO, 11) + text(p.X(1.1), p.Y(0) + 32, 'heavy', C.ink2, 21) + text(p.X(3), p.Y(0) + 32, 'light', C.ink2, 21);
    figs(root, svg(420, 500, swap(u, () => fallFig(root, 1, 1)[0], s)), ''); late(root, step, u); return;
  }
  const [o, h, on] = fallFig(root, step, u); let q = '';
  if (step < 1) {
    const p = plane(708, 250, [-0.9, 8.7], [-0.75, 4.4]); q = line(p, -1, 0, 9, 0, '#4a5268', 1.8) + line(p, 0, -1, 0, 5, '#4a5268', 1.8) + text(694, p.Y(0) + 26, 'greatest height in m', C.ink2, 19, 'end') + text(p.X(0) + 12, 24, 'proper time gained', C.ink2, 19, 'start'); for (let x = 2; x <= 6; x += 2) q += mth(p.X(x), p.Y(0) + 26, `${x}`, C.ink3, 20);
    q += curve(p, gain, 0, 8.6, C.ink3, 4) + line(p, HF, 0, HF, gain(HF), GEO, 2.5, DASH) + dot(p, HF, gain(HF), GEO, 9) + dot(p, h, gain(h), PAR, 11); q = grp(on, q); say(root, '.r-h', fx(h, 1) + ' m'); say(root, '.r-g', fx(gain(h)) + ' × 10⁻¹⁶ s');
  }
  figs(root, svg(420, 500, o), q ? svg(708, 250, q) : ''); late(root, step, u);
}

// ---- symmetry: turning the sphere, and the flight from Beijing to Los Angeles ----
const BJ = pt(40.08, 116.58), LA = pt(33.94, -118.41), RT = unit(add(LA, scl(BJ, dotp(BJ, LA)), -1)), RL = Math.acos(dotp(BJ, LA));   // start, end, first direction, length
const TOP = Math.atan2(RT[2], BJ[2]);   // where the latitude is highest
const lla = v => [Math.asin(v[2]) / RAD, Math.atan2(v[1], v[0]) / RAD];
function symFig(root, step, u) {
  if (step < 1) {
    const a = 70 * keys(u, [[0.16, 0], [0.46, 1]]) * RAD, g = earth(280, 262, 222, 30, 32), tw = v => spin(v, [0, 0, 1], a); let o = `<circle cx="280" cy="262" r="222" fill="#161c2c" stroke="${C.ink3}" stroke-width="2"/>`;
    for (let th = 30; th < 180; th += 30) o += g.path(parallel(90 - th, 0, 360), '#323c60', 1.5, 0.35); for (let b = 0; b < 360; b += 30) o += g.path(gc([0, 0, 1], tw(pt(0, b)), 0, Math.PI, 24), '#323c60', 1.5, 0.35);
    const P = tw(pt(5, -42)), Q = tw(pt(38, -8)), f = go(u, 0.5, 0.58), c = go(u, 0.74, 0.8), P1 = pt(-12, -20), t1 = dir(-12, -20, 48), s = 1.5 * keys(u, [[0.78, 0], [0.99, 1]]), X = add(scl(P1, Math.cos(s)), scl(t1, Math.sin(s)));
    o += line(PX, ...g.q([0, 0, 1]), g.q([0, 0, 1])[0], g.q([0, 0, 1])[1] - 46, C.ink2, 3) + grp(1 - 0.8 * f, g.path(g.great(P, Q), C.ink, 4) + spot(g, P) + spot(g, Q));
    if (f > 0) for (const la of [-30, 0, 30, 60]) for (let lo = -60; lo <= 120; lo += 30) if (dotp(pt(la, lo), g.eye) > 0.12) o += grp(f * (1 - 0.45 * c), g.vec(pt(la, lo), scl(east(lo), 0.24 * Math.cos(la * RAD)), PAR, 4));
    return o + grp(c, g.path(gc(P1, t1, 0, 1.5), GEO, 4.5) + g.vec(X, scl(vel(P1, t1, s), 0.4), VEC, 6) + g.vec(X, scl(east(lla(X)[1]), 0.4 * Math.cos(lla(X)[0] * RAD)), PAR, 6) + spot(g, X, WH, 10));
  }
  const g = earth(280, 270, 222, 178, 46), s = step < 2 ? 0 : keys(u, [[0.1, 0], [0.34, TOP], [0.78, TOP], [0.98, RL]]), X = add(scl(BJ, Math.cos(s)), scl(RT, Math.sin(s))), t = vel(BJ, RT, s), [la, lo] = lla(X), co = Math.atan2(dotp(t, east(lo)), dotp(t, north(la, lo))) / RAD, rt = step < 2 ? go(u, 0.08, 0.28) : 1, ang = step < 2 ? go(u, 0.38, 0.45) : 1;
  let o = g.ball({ line: '#323c60' }) + g.path(gc(BJ, RT, 0, Math.max(0.01, RL * rt)), GEO, 5) + spot(g, BJ, WH, 9) + grp(step < 2 ? go(u, 0.22, 0.28) : 1, spot(g, LA, WH, 9)) + word(g, BJ, 'Beijing', WH, -4, 32, 21, 'middle') + grp(step < 2 ? go(u, 0.22, 0.28) : 1, word(g, LA, 'Los Angeles', WH, -4, 32, 21));
  o += grp(ang, g.vec(X, scl(north(la, lo), 0.34), LB, 4) + g.vec(X, scl(t, 0.36), VEC, 6) + turnArc(g, X, north(la, lo), -co * RAD, 0.2, C.y, 3.5) + spot(g, X, WH, 10) + ink(g, add(X, dir(la, lo, co / 2, 0.3)), '/ψ/', C.y, 0, 8, 26));
  if (step > 1) o += grp(go(u, 0.6, 0.66), g.path(parallel(lla(add(scl(BJ, Math.cos(TOP)), scl(RT, Math.sin(TOP))))[0], 90, 270), C.ink3, 2.5, 0.2, DASH));
  say(root, '.r-la', la.toFixed(1) + '°'); say(root, '.r-co', ang < 0.5 ? '–' : co.toFixed(1) + '°'); say(root, '.r-k', step < 2 && u < 0.86 ? '–' : fx(Math.cos(la * RAD) * Math.sin(co * RAD), 3));
  return step < 2 ? swap(u, () => symFig(root, 0, 1), o) : o;
}
function drawSym(root, step, u) { put(root, '.fig', svg(560, 500, symFig(root, step, u))); late(root, step, u); }

// ---- an orbit in the Schwarzschild geometry: l = 4.2 GM/c, from the turning point r = 20 GM/c^2 inwards ----
const LL = 4.2, ORB = (() => { const q = [], h = RAD; let w = [1 / 20, 0], tau = 0; const F = ([x, y]) => [y, 1 / LL / LL + 3 * x * x - x]; for (let i = 0; i <= 1446; i++) { q.push([1 / w[0], i * h, tau]); const a = F(w), b = F(add(w, a, h / 2)), c = F(add(w, b, h / 2)), d = F(add(w, c, h)), n = w.map((v, j) => v + h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); tau += h * (1 / w[0] ** 2 + 1 / n[0] ** 2) / 2 / LL; w = n; } return q; })();
function drawOrbit(root, step, u) {
  const p = plane(540, 500, [-22.7, 22.7], [-21, 21]), T = ORB[ORB.length - 1][2] * (step < 1 ? 0.55 * seg(u, 0.03, 1) : lerp(0.55, 1, seg(u, 0, 0.97))); let i = ORB.findIndex(z => z[2] >= T); if (i < 0) i = ORB.length - 1; const a = ORB[Math.max(0, i - 1)], b = ORB[i], f = i ? (T - a[2]) / (b[2] - a[2]) : 0, r = lerp(a[0], b[0], f), ph = lerp(a[1], b[1], f), xy = (r, f) => [r * Math.cos(f), r * Math.sin(f)];
  const tr = []; for (let k = 0; k < i; k += 3) tr.push(xy(ORB[k][0], ORB[k][1])); tr.push(xy(r, ph)); let o = '';
  for (const R0 of [5, 10, 15, 20]) o += `<circle cx="${n2(p.X(0))}" cy="${n2(p.Y(0))}" r="${n2(p.X(R0) - p.X(0))}" fill="none" stroke="${C.grid}" stroke-width="1.6"/>`;
  o += `<circle cx="${n2(p.X(0))}" cy="${n2(p.Y(0))}" r="${n2(p.X(2) - p.X(0))}" fill="#05070c" stroke="${C.r}" stroke-width="3"/>` + (tr.length > 1 ? path(p, tr, GEO, 3.5) : '') + line(p, 0, 0, ...xy(r, ph), C.ink3, 1.8, DASH) + dot(p, ...xy(r, ph), WH, 10) + text(530, 464, 'circles at r =', C.ink3, 18, 'end') + text(530, 488, '5, 10, 15, 20 GM/c²', C.ink3, 18, 'end') + mth(p.X(2.5), p.Y(-2.9), '/r/_{s}', C.r, 24);
  put(root, '.fig', svg(540, 500, o)); say(root, '.r-r', r.toFixed(1)); say(root, '.r-w', (LL / r / r).toFixed(4)); say(root, '.r-l', (r * r * (LL / r / r)).toFixed(2)); late(root, step, u);
}

function drawQuestion(root, step, u) {
  const g = earth(270, 240, 222, 0, 66), n = step < 1 ? 0 : 360 * keys(u, [[0.04, 0], [0.5, 1]]); let o = g.ball({ line: '#323c60' }) + loop(g, 30, n, 0.36, { angle: step < 1 ? 0 : go(u, 0.54, 0.6), cap: step < 1 ? 0.12 : 0.12 + 0.12 * go(u, 0.03, 0.1) }) + word(g, pt(30, -14), '30° N', PAR, -44, 26, 21) + dot(PX, ...g.q([0, 0, 1]), C.ink2, 6, '') + text(g.q([0, 0, 1])[0] + 14, g.q([0, 0, 1])[1] - 10, 'pole', C.ink2, 20, 'start');
  put(root, '.fig', svg(540, 490, o)); late(root, step, u);
}

function drawSum(root, step, u) {
  // a globe turns; a geodesic carries its own tangent vector, and an arrow goes round the 40th parallel
  const w = step + u, g = earth(210, 240, 188, -34 + 24 * w, 38), n = 360 * keys(w, [[0.05, 0], [2.36, 1]]), P = pt(8, 0), t = dir(8, 0, 58), s = w * 2.1; let o = g.ball({ line: '#323c60' }) + g.path(gc(P, t, 0, TAU, 90), GEO, 3.5) + loop(g, 40, n, 0.32, { lon0: 0, ghosts: false, cap: 0.1, angle: go(w, 2.36, 2.42) });
  put(root, '.fig', svg(420, 480, o + g.vec(add(scl(P, Math.cos(s)), scl(t, Math.sin(s))), scl(vel(P, t, s), 0.38), GEO, 6) + spot(g, add(scl(P, Math.cos(s)), scl(t, Math.sin(s))), WH, 8))); late(root, step, u);
}

const cv = s => col(LV, s), cb = s => col(LB, s), co = s => col(C.o, s), cg = s => col(C.g, s), GAM = R`\Gamma^\nu{}_{\mu\lambda}`;
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: title(2, 'Covariant derivatives and geodesics', 'What does it mean to go straight ahead?', 'General Relativity', 'Physics Atlas').replace('<h1>', '<h1 style="font-size:60px">'),
    steps: [{ anim: true, say: 'Welcome to this class on geodesics. An aircraft crosses the Pacific along the fortieth parallel. For hours, its course is due east. Is it flying straight ahead? To answer that, we must know what straight means, on a curved surface and in curved spacetime.' }],
  },
  {
    id: 'air', chapter: 'Is it flying straight?', draw: drawAir,
    html: head(1, 'Is it flying straight?') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" ${top_()}>
        <div data-u="2" class="stack tight"><div data-at="0:0.06">${card('The aircraft', `<p style="color:${C.o}">on the 40th parallel, always due east</p>`)}</div><div data-at="0:0.3">${card('A great circle', `<p style="color:${C.g}">the path of an aircraft that never turns</p>`)}</div>
          <div data-at="1:0.5">${M(R`a = \frac{v^2\tan 40^\circ}{r_\text{Earth}} = \frac{250^2 \times 0.839}{6.37\times 10^6} = 8.2\times 10^{-3}\,\frac{\text m}{\text s^2}`, 23)}<p class="center small soft">without the effect of the Earth’s rotation</p></div></div>
        <div data-s="2" data-gone class="stack tight" style="gap:14px"><div class="fig"></div><p class="small center soft" data-at="2:0.2">change of latitude and longitude for each 1000 km</p><div class="readout" data-at="2:0.2">${box('on the parallel', 'r-a', C.o, false, 25)}${box('on the great circle', 'r-b', C.g, false, 25)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is the aircraft on the fortieth parallel. The green curve is a great circle, the path of an aircraft that never turns. Both start due east, but they soon separate.' },
      { anim: true, say: 'So our aircraft turns to the left, all the time. The turn is gentle. At two hundred and fifty metres per second, the acceleration is only eight millimetres per second squared. No passenger can feel it.' },
      { anim: true, say: 'Now look at the map. On the parallel, the latitude stays the same, and the longitude grows at a constant rate. On the great circle, both rates change. So constant components do not mean a constant direction, and changing components do not mean a turn. We need a better derivative.' },
    ],
  },
  {
    id: 'polar', chapter: 'The covariant derivative', draw: drawPolar,
    html: head(2, 'The covariant derivative') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" ${top_()}>
        <div data-u="1" class="stack tight"><div data-at="0:0.02">${card('Flat plane, polar coordinates', M(R`V = ${cb('V^r')}\,\partial_r + ${co(R`V^\phi`)}\,\partial_\phi`), '')}</div><div class="readout" data-at="0:0.4">${box(m('V^r'), 'r-r', LB)}${box(m(R`V^\phi`), 'r-p', C.o)}</div><div data-at="0:0.84">${card('Partial derivative', '<p>It sees only the components.</p>', 'bad')}</div></div>
        <div data-s="1" data-u="2" data-gone class="stack tight"><div data-at="1:0.7">${card('Connection coefficients', M(R`\nabla_\mu\,\partial_\nu = \Gamma^\lambda{}_{\mu\nu}\,\partial_\lambda`, 28), 'thm')}</div><div data-at="1:0.78"><p class="center">Here, with ${m(R`\Gamma^\phi{}_{\phi r} = 1/r`)}:</p>${M(R`\nabla_\phi\,${cb(R`\partial_r`)} = \frac1r\,${co(R`\partial_\phi`)}`, 28)}</div></div>
        <div data-s="2" data-gone class="stack tight" style="gap:14px"><div data-at="2:0.03">${card('Covariant derivative', M(R`\nabla_\mu V^\nu = ${cb(R`\partial_\mu V^\nu`)} + ${co(R`${GAM}\,V^\lambda`)}`, 28), 'thm')}</div><div data-at="2:0.5">${M(R`\nabla_\phi V^r = ${cb(R`\partial_\phi V^r`)} + ${co(R`\Gamma^r{}_{\phi\phi}V^\phi`)}, \qquad \Gamma^r{}_{\phi\phi} = -r`, 23)}</div>
          <div class="readout" data-at="2:0.54">${box(m(R`\partial_\phi V^r = -\sin\phi`), 'r-1', LB)}${box(m(R`-r\,V^\phi = +\sin\phi`), 'r-2', C.o)}</div><div class="readout" data-at="2:0.84">${box(m(R`\phi`), 'r-f')}${box('sum', 'r-3', C.g)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Take a flat plane with polar coordinates, and a field of equal arrows. We walk along a circle. The field is constant, but its components are not. The reason is the basis: the r direction and the phi direction turn as we walk. A partial derivative sees only the components.' },
      { anim: true, say: 'So we must describe the change of the basis. Compare the r direction at two neighbouring points. The difference of the two arrows points along phi. The numbers gamma, the connection coefficients, say how each basis vector changes from one point to the next.' },
      { anim: true, say: 'The covariant derivative adds the two effects. The first term is the change of the components. The second is the change of the basis. For our constant field, the first term here is minus sine phi, and the second is plus sine phi. The sum is zero, as it should be.' },
    ],
  },
  {
    id: 'gamma', chapter: 'Christoffel symbols', draw: drawGamma,
    html: head(2, 'Christoffel symbols') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" ${top_()}>
        <div data-u="1" class="stack tight"><div data-at="0:0.5">${card('1 · Lengths and angles are kept', M(R`\nabla_\rho\,g_{\mu\nu} = 0`))}</div><div data-at="0:0.8">${card('2 · Symmetric: no torsion', M(R`\Gamma^\rho{}_{\mu\nu} = \Gamma^\rho{}_{\nu\mu}`))}</div></div>
        <div data-s="1" data-u="2" data-gone class="stack tight"><div data-at="1:0.12">${card('Exactly one solution', M(R`\Gamma^\rho{}_{\mu\nu} = \tfrac12\,g^{\rho\sigma}\bigl(\partial_\mu g_{\sigma\nu} + \partial_\nu g_{\sigma\mu} - \partial_\sigma g_{\mu\nu}\bigr)`, 23), 'thm')}</div><div data-at="1:0.54">${card('Plane, polar coordinates', M(R`ds^2 = dr^2 + ${co('r^2')}\,d\phi^2`, 26))}</div><div data-at="1:0.75">${M(R`\Gamma^r{}_{\phi\phi} = -\tfrac12\,\partial_r\bigl(${co('r^2')}\bigr) = -r`, 26)}</div></div>
        <div data-s="2" data-gone class="stack tight"><div data-at="2:0.05">${card('Common mistake', `<p>${m(R`\Gamma \neq 0`)} means that there is gravity.</p>`, 'bad')}</div><div class="readout" data-at="2:0.36">${box('coordinates', 'r-c', C.ink, false, 24)}${box('Christoffel symbols', 'r-g')}</div>
          <div data-at="2:0.86">${card('Not a tensor', `<p>${m(R`\Gamma`)} can be zero in one chart and not in another. It describes the chart and gravity together.</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Which numbers gamma are the right ones? We ask for two things. Lengths and angles must stay the same when we carry vectors: the covariant derivative of the metric is zero. And gamma must be symmetric in its two lower indices.' },
      { anim: true, say: 'With these two conditions there is exactly one solution: the Christoffel symbols. They need only the metric and its first derivatives. In polar coordinates, one entry of the metric is r squared. Minus one half of its derivative is minus r, the number that we have just used.' },
      { anim: true, say: 'A common mistake is to read these symbols as the strength of gravity. They are not even a tensor. The flat plane has Christoffel symbols in polar coordinates, and none in x and y. And in a freely falling laboratory they all vanish, at one event. They describe the chart and gravity together.' },
    ],
  },
  {
    id: 'carry', chapter: 'Parallel transport', draw: drawCarry,
    html: head(3, 'Parallel transport') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" ${top_()}>
        <div data-at="0:0.2">${card('Parallel transport', M(R`\frac{D${cv(R`V^\mu`)}}{d\lambda} = \frac{d${cv(R`V^\mu`)}}{d\lambda} + \Gamma^\mu{}_{\nu\sigma}\,\frac{dx^\nu}{d\lambda}\,${cv(R`V^\sigma`)} = 0`, 25), 'thm')}</div>
        <div data-u="1" class="stack tight"><div data-at="0:0.6"><p><b style="color:${LV}">1</b>&ensp;Move the arrow parallel to itself.</p></div><div data-at="0:0.76"><p><b style="color:${LV}">2</b>&ensp;Remove the part that sticks out.</p></div></div>
        <div data-s="1" data-gone class="stack tight"><div data-at="1:0.86">${card('Back at the pole', `<p>The arrow has turned by ${m(R`90^\circ`)}, although it was never turned on the way.</p>`, 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now we can carry a vector along a curve without turning it: its covariant derivative along the curve is zero. This is parallel transport. For a surface in ordinary space, there is a picture. Move the arrow a small step, parallel to itself. Then remove the part that sticks out of the surface. And repeat.' },
      { anim: true, say: 'Try it on a triangle. Start at the north pole, and carry the arrow down to the equator. Go a quarter of the way round the equator. Then go back up to the pole. We never turned the arrow, but it comes back turned by ninety degrees.' },
    ],
  },
  {
    id: 'loop', chapter: 'Once round a parallel', draw: drawLoop,
    html: head(3, 'Once round a parallel') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" ${top_(18)}>
        <div data-u="1" class="stack tight"><div class="readout" data-at="0:0.34">${box('way round', 'r-n')}${box('the arrow has turned by', 'r-t', C.y)}</div><div data-at="0:0.88"><p class="center soft">anticlockwise, seen from outside the sphere</p></div></div>
        <div data-s="1" data-gone class="stack tight"><div data-at="1:0.04">${card('Closed loop on a sphere', M(R`${col(C.y, R`\alpha`)} = \frac{${co(R`\text{area inside}`)}}{a^2}`, 28) + `<p class="center soft small">${m('a')}: radius, ${m(R`\alpha`)} in radians</p>`, 'thm')}</div><div class="readout" data-at="1:0.08">${box('area inside', 'r-a', C.o)}${box('the arrow has turned by', 'r-t', C.y)}</div>
          <div data-at="1:0.26">${M(R`\text{triangle: }\ \tfrac18 \times 4\pi = \frac{\pi}{2} = 90^\circ`, 25)}</div><div data-at="1:0.76"><p class="center">Flat plane: no turning, for any loop.</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'Now take an arrow on the fortieth parallel. It points south, and we carry it once round, towards the east. At each small step, it stays as parallel as the surface allows. But when it comes back, it has turned by one hundred and twenty-nine degrees.' },
      { anim: true, say: 'On a sphere, this angle is the area inside the loop, divided by the radius squared. Our triangle covers one eighth of the sphere, and that gives ninety degrees. Round a small loop, the sphere is nearly flat, and the angle goes to zero. In a flat plane, the arrow never turns. So the turning is a sign of curvature.' },
    ],
  },
  {
    id: 'geo', chapter: 'Geodesics', draw: drawGeo,
    html: head(3, 'Geodesics') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" ${top_()}>
        <div data-at="0:0.3">${card('Geodesic', '<p>A curve that carries its own tangent vector by parallel transport.</p>' + `<div data-at="0:0.42">${M(R`\frac{d^2x^\mu}{d\lambda^2} + \Gamma^\mu{}_{\alpha\beta}\,\frac{dx^\alpha}{d\lambda}\,\frac{dx^\beta}{d\lambda} = 0`)}</div>`, 'thm')}</div>
        <div data-u="1"><p class="center" data-at="0:0.62">One starting point and one starting velocity:<br>exactly one geodesic.</p></div>
        <div data-s="1" data-u="2" data-gone class="stack tight"><div data-at="1:0.5">${card('The 40th parallel', '<p>Not a geodesic: the aircraft turns.</p>', 'bad')}</div><div data-at="1:0.82">${card('Great circles', '<p>The geodesics of the sphere.</p>', 'ok')}</div></div>
        <div data-s="2" data-gone class="stack tight" style="gap:14px"><div class="readout" style="grid-template-columns:repeat(3,1fr)" data-at="2:0.24">${box('short way', 'r-s', WH)}${box('long way', 'r-l', C.g)}${box('beside it', 'r-b', C.o)}</div><div data-at="2:0.8">${card('Straightest', '<p>A geodesic is not always the shortest path.</p>', 'warn')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'So what is a straight line? It is a curve that keeps its direction: it carries its own tangent vector by parallel transport. This is the geodesic equation. A starting point and a starting velocity give exactly one solution. So from one point, geodesics run out in all directions.' },
      { anim: true, say: 'Let us test our aircraft. We carry its first velocity along the parallel. Soon the carried arrow and the new velocity point in different directions. So the fortieth parallel is not a geodesic. On a great circle, the two arrows always agree. The great circles are the geodesics of the sphere.' },
      { anim: true, say: 'A common mistake is to say that a geodesic is always the shortest path. The short way from A to B is. But the long way round the same great circle is just as straight, and a path beside it is shorter. So a geodesic is the straightest path, not always the shortest.' },
    ],
  },
  {
    id: 'fall', chapter: 'Free fall', draw: drawFall,
    html: head(4, 'Free fall') + `<div class="cols"><div class="col" style="width:420px"><div class="fig"></div></div><div class="col grow" ${top_()}>
        <div data-u="1" class="stack tight" style="gap:14px"><div data-at="0:0.4"><div class="fig"></div></div><div class="readout" data-at="0:0.46">${box('greatest height', 'r-h', C.o)}${box('gained over the clock on the ground', 'r-g', C.o, false, 26)}</div><div data-at="0:0.74">${card('Between nearby events', '<p>The proper time of a timelike geodesic is a maximum.</p>', 'thm')}</div></div>
        <div data-s="1" data-u="2" data-gone class="stack tight"><div class="readout"><div data-at="1:0.06"><span>accelerometer of the ball</span><b style="color:${C.g}">0 m/s²</b></div><div data-at="1:0.62"><span>your accelerometer</span><b style="color:${LB}">9.8 m/s²</b></div></div><div data-at="1:0.24">${card('Free fall', M(R`a^\mu = \frac{Du^\mu}{d\tau} = \frac{du^\mu}{d\tau} + \Gamma^\mu{}_{\alpha\beta}\,u^\alpha u^\beta = 0`), 'thm')}</div><div data-at="1:0.82">${card('On the ground', '<p>Not a geodesic: the floor pushes you upwards.</p>', '')}</div></div>
        <div data-s="2" data-gone class="stack tight"><div data-at="2:0.14">${card('Slow motion, weak static field', M(R`g_{00} = -\Bigl(1 + \frac{2\Phi}{c^2}\Bigr)`, 25))}</div><div data-at="2:0.42">${card('Newton', M(R`\frac{d^2x^i}{dt^2} = -c^2\,\Gamma^i{}_{00} = -\partial_i\Phi`, 28), 'thm')}</div><div data-at="2:0.7"><p class="center">No mass in this equation: all bodies fall alike.</p></div></div></div></div>`,
    steps: [
      { anim: true, say: 'In spacetime, free fall follows the straight lines. Throw a ball upwards, and catch it after two seconds. Time runs upwards here. Now try other worldlines between the same two events, with a clock on each. The free ball records the most proper time. Its worldline looks curved in this picture, but it is the straight one, with the longest time.' },
      { anim: true, say: 'An accelerometer on the ball shows zero. In free fall there is no four-acceleration, so gravity is not a force. But you stand on the ground, and your accelerometer shows nine point eight metres per second squared. The floor pushes you away from your geodesic.' },
      { anim: true, say: 'And where is Newton? Take slow motion in a weak field that does not change with time. Then the geodesic equation gives his law: the acceleration is minus the gradient of the potential. The mass of the ball has dropped out. That is why all bodies fall in the same way.' },
    ],
  },
  {
    id: 'sym', chapter: 'Symmetry and a flight', draw: drawSym,
    html: head(4, 'Symmetry gives a constant') + `<div class="cols"><div class="col" style="width:560px"><div class="fig"></div></div><div class="col grow" ${top_()}>
        <div data-at="0:0.52">${card(`Killing vector ${mt(R`\xi`)}`, '<p>A shift along it leaves the metric as it is.</p>' + `<div data-at="0:0.76">${M(R`${co(R`\xi`)}\cdot ${cv('p')} = \text{constant along a geodesic}`, 25)}<p class="center soft small">${m(R`p = dx/d\lambda`)}: the tangent vector of the geodesic equation</p></div>`, 'thm')}</div>
        <div data-s="1" data-gone class="stack tight" style="gap:14px"><div data-at="1:0.52">${M(R`\cos(\text{latitude})\,\sin${col(C.y, R`\psi`)} = \text{constant}`, 26)}</div><div class="readout" style="grid-template-columns:repeat(3,1fr)" data-at="1:0.24">${box('latitude', 'r-la', LB, false, 27)}${box(`course ${m(R`\psi`)}`, 'r-co', C.y, false, 27)}${box('product', 'r-k', C.g, false, 27)}</div>
          <div data-u="2"><div data-at="1:0.84">${M(R`0.765 \times 0.679 = 0.520`, 25)}</div></div>
          <div data-s="2" data-gone><div data-at="2:0.48">${M(R`\cos(\text{latitude}) = 0.520 \;\Rightarrow\; ${cg(R`58.7^\circ\ \text{north}`)}`, 25)}</div></div></div></div></div>`,
    steps: [
      { anim: true, say: 'The geodesic equation is hard to solve in general. Symmetries help. Turn the sphere about its axis, and no distance on it changes. The field of these small shifts is called a Killing vector. Its scalar product with the tangent vector stays constant along each geodesic.' },
      { anim: true, say: 'Here is an example. The great circle from Beijing to Los Angeles starts at forty degrees north, and its course is about forty-three degrees east of north. On the sphere, the constant is the cosine of the latitude, times the sine of the course. It is zero point five two.' },
      { anim: true, say: 'How far north does the flight go? At its northernmost point the course is due east, and the sine is one. So there, the cosine of the latitude is zero point five two. That is almost fifty-nine degrees north. We did not have to solve a differential equation.' },
    ],
  },
  {
    id: 'orbit', chapter: 'Orbits around a star', draw: drawOrbit,
    html: head(4, 'Orbits around a star or a black hole') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" ${top_()}>
        <div data-at="0:0.32">${card(`Metric independent of ${mt('t')} and ${mt(R`\phi`)}`, `<div style="display:flex;justify-content:space-around"><div data-at="0:0.64">${M(R`e = \Bigl(1 - \frac{r_s}{r}\Bigr)\frac{dt}{d\tau}`, 26)}</div><div data-at="0:0.76">${M(R`\ell = r^2\,\frac{d\phi}{d\tau}`, 26)}</div></div><p class="center soft small" data-at="0:0.76">${m('e')}: energy ${m('/\\,mc^2')}, &ensp;${m(R`\ell`)}: angular momentum ${m('/\\,m')},<br>in the plane ${m(R`\theta = \pi/2`)}</p>`, 'thm')}</div>
        <div class="readout" style="grid-template-columns:repeat(3,1fr)" data-at="1:0.03">${box(m('r') + ', in ' + m('GM/c^2'), 'r-r')}${box(m(R`d\phi/d\tau`) + ', in ' + m('c^3/GM'), 'r-w')}${box(m(R`\ell`) + ', in ' + m('GM/c'), 'r-l', C.g)}</div>
        <div data-s="1" data-gone><div data-at="1:0.58">${card('One equation is left', M(R`\Bigl(\frac{dr}{d\tau}\Bigr)^2 = c^2e^2 - \Bigl(1 - \frac{r_s}{r}\Bigr)\Bigl(c^2 + \frac{\ell^2}{r^2}\Bigr)`, 24), 'ok')}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'It is the same around a star or a black hole. The components of the Schwarzschild metric do not depend on t or phi. So a freely falling particle keeps two constants: its energy, and its angular momentum, each for a unit of mass.' },
      { anim: true, say: 'So when the particle comes closer, it goes round faster: at half the radius, four times as fast. And with the two constants, and the fixed length of the four-velocity, four differential equations become one equation, for r. In chapter seven, the same method works for a rotating black hole.' },
    ],
  },
  {
    id: 'question', chapter: 'Try one yourself', draw: drawQuestion,
    html: head(4, 'Try one yourself') + `<div class="cols"><div class="col" style="width:540px"><div class="fig"></div></div><div class="col grow" ${top_(18, 46)}>
        ${card('Question', `<p>An arrow is carried once round the parallel of latitude ${m(R`30^\circ`)} north. By what angle has it turned?</p><p class="soft small" data-at="0:0.62" style="margin-top:8px">area of the cap: ${m(R`2\pi a^2(1 - \cos\theta)`)}, &ensp; ${m(R`\cos 60^\circ = \tfrac12`)}</p>`)}
        <div data-s="1"><div data-at="1:0.05">${M(R`\alpha = \frac{\text{area}}{a^2} = 2\pi\,\bigl(1 - \tfrac12\bigr) = \pi`, 27)}</div></div>
        <div data-s="1"><div data-at="1:0.5">${card('Answer', `<p>By ${m(R`180^\circ`)}: the arrow comes back reversed.</p>`, 'ok')}</div></div>
        <div data-s="1"><div data-at="1:0.72">${M(R`\text{check: }\ \tfrac14 \times 4\pi = \pi`, 25)}</div></div></div></div>`,
    steps: [
      { anim: true, say: 'Here is one for you. Carry an arrow once round the thirtieth parallel north. By what angle has it turned when it comes back? The parallel is sixty degrees from the pole, and the cosine of sixty degrees is one half. Pause the video to try it.' },
      { anim: true, say: 'The area of the cap is two pi, times one minus one half, times the radius squared. So the angle is pi: the arrow comes back reversed. As a check, this cap is a quarter of the sphere, and a quarter of four pi is pi.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary', draw: drawSum,
    html: head(5, 'Summary') + `<div class="cols"><div class="col" style="width:420px"><div class="fig"></div></div><div class="col grow sum" style="gap:18px">
        <div class="card">${M(R`\nabla_\mu V^\nu = \partial_\mu V^\nu + ${GAM}\,V^\lambda`, 26)}<p>The second term is there because the basis vectors change.</p></div>
        <div data-s="1" class="card">${M(R`\frac{d^2x^\mu}{d\lambda^2} + \Gamma^\mu{}_{\alpha\beta}\,\frac{dx^\alpha}{d\lambda}\,\frac{dx^\beta}{d\lambda} = 0, \qquad \xi\cdot p = \text{const}`, 24)}<p>Straightest curves: free fall in spacetime.</p></div>
        <div data-s="2" class="card"><p style="color:${C.ink}">Next: curvature</p><p>What no choice of coordinates can hide.</p></div></div></div>`,
    steps: [
      { anim: true, say: 'Let us sum up. The covariant derivative adds a second term to the partial derivative, because the basis vectors change. With a metric, that term is given by the Christoffel symbols.' },
      { anim: true, say: 'Parallel transport keeps lengths and angles. A geodesic carries its own tangent vector, and a freely falling body moves along a geodesic of spacetime. And a symmetry of the metric gives a constant along each geodesic.' },
      { anim: true, say: 'One thing remains. Round a closed loop, an arrow can come back turned, and no choice of coordinates can hide that. The next class makes a tensor of it: the curvature of spacetime. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;
