/* Class video for maths/linear-algebra/eigenvalues: the scenes, their narration and their drawings.
 *
 * A scene is one screen. Its `steps` are the narration, one piece of speech each; an element with data-s="k"
 * appears at step k, one with data-u="k" leaves at step k, and one with data-hl="k" is highlighted during
 * step k only. `draw(root, step, u)` redraws the scene's figure for step `step` at fraction u (0..1) of that
 * step; a step marked anim: true is redrawn on every frame, the others once.
 * Loaded by video.html (the page that is filmed) and by build.py through node (for the narration).
 */
const R = String.raw;
const C = { ink: '#edeff5', ink2: '#b7bcca', ink3: '#7d8496', rule: '#2a3040', grid: '#222838', acc: '#8a7ff0', g: '#2ac48d', o: '#f0834d', b: '#4b97f0', y: '#e3b341', r: '#ef6a8f' };

// ---- small drawing kit (SVG strings) -------------------------------------------------------------------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, s) => a + (b - a) * s;
const seg = (u, a, b) => clamp((u - a) / (b - a));
const f1 = x => (Math.round(x * 10) / 10).toFixed(1);
function plane(w, h, xr, yr) {
  const sx = w / (xr[1] - xr[0]), sy = h / (yr[1] - yr[0]);
  return { w, h, xr, yr, X: x => (x - xr[0]) * sx, Y: y => h - (y - yr[0]) * sy };
}
function svg(w, h, body) { return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`; }
function line(p, x0, y0, x1, y1, col, wd = 1, extra = '') {
  return `<line x1="${p.X(x0).toFixed(2)}" y1="${p.Y(y0).toFixed(2)}" x2="${p.X(x1).toFixed(2)}" y2="${p.Y(y1).toFixed(2)}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" ${extra}/>`;
}
function grid(p, step = 1, col = C.grid) {
  let s = `<rect width="${p.w}" height="${p.h}" rx="14" fill="#131722"/>`;
  for (let x = Math.ceil(p.xr[0] / step) * step; x <= p.xr[1] + 1e-9; x += step) s += line(p, x, p.yr[0], x, p.yr[1], col, 1);
  for (let y = Math.ceil(p.yr[0] / step) * step; y <= p.yr[1] + 1e-9; y += step) s += line(p, p.xr[0], y, p.xr[1], y, col, 1);
  return s + line(p, p.xr[0], 0, p.xr[1], 0, '#4a5268', 1.6) + line(p, 0, p.yr[0], 0, p.yr[1], '#4a5268', 1.6);
}
function arrow(p, x0, y0, x1, y1, col, wd = 4, op = 1) {
  const ax = p.X(x0), ay = p.Y(y0), bx = p.X(x1), by = p.Y(y1), L = Math.hypot(bx - ax, by - ay);
  if (L < 0.5) return '';
  const ux = (bx - ax) / L, uy = (by - ay) / L, hl = Math.min(wd * 4.2, L * 0.6), hw = hl * 0.42;
  const mx = bx - ux * hl, my = by - uy * hl;
  return `<g opacity="${op}"><line x1="${ax.toFixed(2)}" y1="${ay.toFixed(2)}" x2="${(bx - ux * hl * 0.8).toFixed(2)}" y2="${(by - uy * hl * 0.8).toFixed(2)}" stroke="${col}" stroke-width="${wd}" stroke-linecap="round"/>`
    + `<polygon points="${bx.toFixed(2)},${by.toFixed(2)} ${(mx - uy * hw).toFixed(2)},${(my + ux * hw).toFixed(2)} ${(mx + uy * hw).toFixed(2)},${(my - ux * hw).toFixed(2)}" fill="${col}"/></g>`;
}
function text(x, y, s, col = C.ink, size = 20, anchor = 'middle', extra = '') {
  return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${col}" font-size="${size}" text-anchor="${anchor}" font-family="Archivo, sans-serif" ${extra}>${s}</text>`;
}
function path(p, pts, col, wd = 3, extra = '') {
  return `<polyline points="${pts.map(q => p.X(q[0]).toFixed(2) + ',' + p.Y(q[1]).toFixed(2)).join(' ')}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
}
const mul = (M, v) => [M[0][0] * v[0] + M[0][1] * v[1], M[1][0] * v[0] + M[1][1] * v[1]];
const mix = (M, N, s) => [[lerp(M[0][0], N[0][0], s), lerp(M[0][1], N[0][1], s)], [lerp(M[1][0], N[1][0], s), lerp(M[1][1], N[1][1], s)]];
const I2 = [[1, 0], [0, 1]];
const head = (n, title) => `<div class="eyebrow"><b>${n}</b>${title}</div>`;
const m = s => `<span class="m">${s}</span>`;      // inline formula
const M = s => `<div class="M">${s}</div>`;        // display formula
const col = (c, s) => R`\textcolor{${c}}{${s}}`;

// ---- figures ---------------------------------------------------------------------------------------------
function drawTitle(root, step, u) {
  const p = plane(1280, 720, [-8, 8], [-4.5, 4.5]), A = [[1.5, 0.5], [0.5, 1.5]];
  const s = 0.5 - 0.5 * Math.cos(u * Math.PI * 2 * 1.5), T = mix(I2, A, ease(s));
  let o = '';
  for (let k = -14; k <= 14; k++) {
    const a = mul(T, [k, -14]), b = mul(T, [k, 14]), c = mul(T, [-14, k]), d = mul(T, [14, k]);
    o += line(p, a[0], a[1], b[0], b[1], '#232a3d', 1.4) + line(p, c[0], c[1], d[0], d[1], '#232a3d', 1.4);
  }
  o += line(p, -8, -8, 8, 8, C.g, 2.5, 'opacity="0.55"') + line(p, -8, 8, 8, -8, C.o, 2.5, 'opacity="0.55"');
  const e1 = mul(T, [1.2, 1.2]), e2 = mul(T, [-1.2, 1.2]), w = mul(T, [1.7, 0]);
  o += arrow(p, 0, 0, w[0], w[1], '#5d6680', 4) + arrow(p, 0, 0, e1[0], e1[1], C.g, 5) + arrow(p, 0, 0, e2[0], e2[1], C.o, 5);
  root.querySelector('.fig').innerHTML = svg(1280, 720, o);
}

function drawTowns(root, step, u) {
  // the two towns and the flows between them
  let o = '';
  const node = (x, name, c) => `<circle cx="${x}" cy="105" r="58" fill="#161b29" stroke="${c}" stroke-width="4"/>` + text(x, 99, 'Town', C.ink2, 19) + text(x, 128, name, c, 30, 'middle', 'font-weight="700"');
  o += node(120, 'A', C.b) + node(400, 'B', C.y);
  o += `<path d="M178 82 Q260 40 342 82" fill="none" stroke="${C.ink2}" stroke-width="3"/><polygon points="342,82 326,82 334,68" fill="${C.ink2}"/>` + text(260, 44, '20% move', C.ink, 21);
  o += `<path d="M342 128 Q260 170 178 128" fill="none" stroke="${C.ink2}" stroke-width="3"/><polygon points="178,128 194,128 186,142" fill="${C.ink2}"/>` + text(260, 186, '30% move', C.ink, 21);
  o += text(120, 196, '80% stay', C.ink3, 18) + text(400, 196, '70% stay', C.ink3, 18);
  root.querySelector('.towns').innerHTML = svg(520, 210, o);
  // populations year by year, from (1000, 0)
  const el = root.querySelector('.bars');
  if (step < 2) { el.innerHTML = ''; return; }
  const yrs = step > 2 ? 10 : 10 * seg(u, 0.1, 0.9), k = Math.floor(yrs), fr = ease(yrs - k);
  const pop = j => [600 + 400 * Math.pow(0.5, j), 400 - 400 * Math.pow(0.5, j)];
  const a = pop(k), b = pop(Math.min(10, k + 1)), v = [lerp(a[0], b[0], fr), lerp(a[1], b[1], fr)];
  const H = 190, base = 232, bar = (x, val, c, name) => {
    const h = val / 1000 * H;
    return `<rect x="${x}" y="${(base - h).toFixed(1)}" width="120" height="${h.toFixed(1)}" rx="6" fill="${c}"/>` + text(x + 60, base - h - 10, Math.round(val), C.ink, 24, 'middle', 'font-weight="600"') + text(x + 60, base + 28, name, C.ink2, 20);
  };
  let s = `<line x1="40" y1="${base}" x2="480" y2="${base}" stroke="#4a5268" stroke-width="2"/>`;
  s += `<line x1="70" y1="${base - 0.6 * H}" x2="230" y2="${base - 0.6 * H}" stroke="${C.ink3}" stroke-width="1.5" stroke-dasharray="6 6"/>` + `<line x1="250" y1="${base - 0.4 * H}" x2="410" y2="${base - 0.4 * H}" stroke="${C.ink3}" stroke-width="1.5" stroke-dasharray="6 6"/>`;
  s += bar(90, v[0], C.b, 'Town A') + bar(270, v[1], C.y, 'Town B');
  s += text(470, 60, 'year', C.ink3, 18, 'middle') + text(470, 100, Math.round(yrs), C.ink, 40, 'middle', 'font-weight="700"');
  el.innerHTML = svg(520, 270, s);
}

function drawSweep(root, step, u) {
  // x goes round the unit circle; A x is drawn beside it. A = (4 1; 2 3), eigen-directions (1,1) and (1,-2).
  const A = [[4, 1], [2, 3]], p = plane(560, 560, [-6, 6], [-6, 6]), d2r = Math.PI / 180;
  const a1 = 45, a2 = -Math.atan(2) / d2r;
  let ang = 110, lines = 0, hold = 0;
  if (step === 2) ang = 110 - 360 * ease(seg(u, 0.12, 0.95));
  if (step >= 3) {
    lines = step > 3 ? 1 : ease(seg(u, 0, 0.1));
    if (step > 3) { ang = a2; hold = 2; }
    else if (u < 0.52) { ang = lerp(110, a1, ease(seg(u, 0.06, 0.26))); hold = u > 0.26 ? 1 : 0; }
    else { ang = lerp(a1, a2, ease(seg(u, 0.52, 0.7))); hold = u > 0.7 ? 2 : 0; }
  }
  const x = [Math.cos(ang * d2r), Math.sin(ang * d2r)], y = mul(A, x);
  let o = grid(p, 1);
  if (step < 2) { root.querySelector('.fig').innerHTML = svg(560, 560, o); return; }
  if (lines) o += line(p, -6, -6, 6, 6, C.g, 3, `opacity="${0.75 * lines}"`) + line(p, -3, 6, 3, -6, C.o, 3, `opacity="${0.75 * lines}"`);
  const el = []; for (let k = 0; k <= 120; k++) { const t = k / 120 * 2 * Math.PI; el.push(mul(A, [Math.cos(t), Math.sin(t)])); }
  o += path(p, el, C.acc, 1.5, 'opacity="0.35" stroke-dasharray="5 6"');
  o += `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${p.X(1) - p.X(0)}" fill="none" stroke="${C.ink3}" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.7"/>`;
  const cy = hold === 1 ? C.g : hold === 2 ? C.o : C.acc;
  o += arrow(p, 0, 0, y[0], y[1], cy, 5) + arrow(p, 0, 0, x[0], x[1], '#ffffff', 5);
  const lab = (v, s, c, k) => { const L = Math.hypot(v[0], v[1]); return text(p.X(v[0] + v[0] / L * k), p.Y(v[1] + v[1] / L * k) + 8, s, c, 26, 'middle', 'font-weight="700" font-style="italic" paint-order="stroke" stroke="#131722" stroke-width="6"'); };
  o += lab(y, 'Ax', cy, 0.75) + lab(x, 'x', '#ffffff', 0.55);
  root.querySelector('.fig').innerHTML = svg(560, 560, o);
}

function drawFour(root, step, u) {
  // four maps of the plane, each shown acting on a grid and on a fan of vectors
  const rot = a => [[Math.cos(a), -Math.sin(a)], [Math.sin(a), Math.cos(a)]];
  const defs = [
    { M: s => mix(I2, [[1, 0], [0, 0]], s), e: [[1, 0, C.g], [0, 1, C.o]] },
    { M: s => mix(I2, [[1, 0], [0, -1]], s), e: [[1, 0, C.g], [0, 1, C.o]] },
    { M: s => mix(I2, [[1, 1], [0, 1]], s), e: [[1, 0, C.g]] },
    { M: s => rot(s * Math.PI / 2), e: [] },
  ];
  const cyc = (u * 2.6) % 1, s = ease(seg(cyc, 0.12, 0.6)) * (1 - ease(seg(cyc, 0.88, 1)));
  root.querySelectorAll('.mini').forEach((el, i) => {
    const d = defs[i], T = d.M(s), p = plane(250, 250, [-2.6, 2.6], [-2.6, 2.6]);
    let o = `<rect width="250" height="250" rx="12" fill="#131722"/>`;
    for (let k = -6; k <= 6; k++) {
      const a = mul(T, [k * 0.65, -6]), b = mul(T, [k * 0.65, 6]), c = mul(T, [-6, k * 0.65]), e = mul(T, [6, k * 0.65]);
      o += line(p, a[0], a[1], b[0], b[1], '#283047', 1.2) + line(p, c[0], c[1], e[0], e[1], '#283047', 1.2);
    }
    d.e.forEach(q => { o += line(p, -4 * q[0], -4 * q[1], 4 * q[0], 4 * q[1], q[2], 2.5, 'opacity="0.8"'); });
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4 + 0.32, v = mul(T, [1.7 * Math.cos(a), 1.7 * Math.sin(a)]);
      o += arrow(p, 0, 0, v[0], v[1], C.ink2, 2.6, 0.9);
    }
    el.innerHTML = `<svg viewBox="0 0 250 250" width="250" height="250"><defs><clipPath id="cl${i}"><rect width="250" height="250" rx="12"/></clipPath></defs><g clip-path="url(#cl${i})">${o}</g></svg>`;
  });
}

function drawParabola(root, step, u) {
  const p = plane(640, 520, [-1, 8], [-5, 11]);
  let d = 10;
  if (step === 1) d = u < 0.5 ? lerp(10, 12.25, ease(seg(u, 0.1, 0.42))) : lerp(12.25, 16, ease(seg(u, 0.56, 0.9)));
  if (step > 1) d = 16;
  let o = grid(p, 1);
  const pts = []; for (let x = -1; x <= 8.001; x += 0.05) pts.push([x, x * x - 7 * x + d]);
  o += `<clipPath id="pc"><rect width="640" height="520" rx="14"/></clipPath><g clip-path="url(#pc)">` + path(p, pts, C.acc, 4) + '</g>';
  const disc = 49 - 4 * d;
  if (disc >= -1e-9) {
    const q = Math.sqrt(Math.max(0, disc)) / 2;
    [3.5 - q, 3.5 + q].forEach((x, i) => { o += `<circle cx="${p.X(x)}" cy="${p.Y(0)}" r="9" fill="${i ? C.g : C.o}" stroke="#131722" stroke-width="3"/>`; });
  } else {
    o += `<circle cx="${p.X(3.5)}" cy="${p.Y(d - 12.25)}" r="6" fill="${C.ink2}"/>`;
  }
  for (let x = 0; x <= 7; x++) if (x) o += text(p.X(x), p.Y(0) + 24, x, C.ink3, 16);
  o += text(p.X(7.75), p.Y(0) - 10, 'λ', C.ink2, 22, 'middle', 'font-style="italic"');
  root.querySelector('.fig').innerHTML = svg(640, 520, o);
  const q = Math.sqrt(Math.abs(disc)) / 2;
  root.querySelector('.rd-d').textContent = d.toFixed(2);
  root.querySelector('.rd-r').innerHTML = disc > 1e-6 ? `<b style="color:${C.o}">${(3.5 - q).toFixed(2)}</b> and <b style="color:${C.g}">${(3.5 + q).toFixed(2)}</b>`
    : Math.abs(disc) <= 1e-6 ? `<b style="color:${C.y}">3.50</b>, repeated` : `<b style="color:${C.r}">3.50 ± ${q.toFixed(2)} i</b>`;
  root.querySelector('.rd-k').textContent = disc > 1e-6 ? 'two real eigenvalues' : Math.abs(disc) <= 1e-6 ? 'one repeated eigenvalue' : 'a complex conjugate pair';
}

function drawGrowth(root, step, u) {
  const el = root.querySelector('.fig');
  if (step < 1) { el.innerHTML = ''; return; }
  const p = plane(560, 300, [0, 10], [0, 4.6]), kmax = step > 1 ? 10 : 10 * ease(seg(u, 0.08, 0.8));
  let o = grid(p, 1);
  [[0.6, C.b, '|λ| < 1'], [1, C.ink2, '|λ| = 1'], [1.15, C.o, '|λ| > 1']].forEach(([l, c, name]) => {
    const pts = []; for (let k = 0; k <= kmax + 1e-9; k += 0.1) pts.push([k, Math.pow(l, k)]);
    pts.push([kmax, Math.pow(l, kmax)]);
    o += path(p, pts, c, 4);
    for (let k = 0; k <= kmax + 1e-9; k++) o += `<circle cx="${p.X(k)}" cy="${p.Y(Math.pow(l, k))}" r="5" fill="${c}"/>`;
    if (kmax >= 9.99) o += text(p.X(9.8), p.Y(Math.pow(l, 10)) - 14, name, c, 20, 'end', 'font-weight="600" paint-order="stroke" stroke="#131722" stroke-width="5"');
  });
  el.innerHTML = svg(560, 300, o);
}

function drawMarkov(root, step, u) {
  const el = root.querySelector('.fig');
  if (step < 1) { el.innerHTML = ''; return; }
  const p = plane(540, 300, [0, 10], [0.5, 1.08]), kmax = step > 1 ? 10 : 10 * ease(seg(u, 0.05, 0.85));
  let o = `<rect width="540" height="300" rx="14" fill="#131722"/>`;
  for (let k = 0; k <= 10; k++) o += line(p, k, 0.5, k, 1.08, C.grid, 1);
  [0.6, 0.7, 0.8, 0.9, 1].forEach(y => { o += line(p, 0, y, 10, y, C.grid, 1) + text(p.X(0) + 8, p.Y(y) - 6, y.toFixed(1), C.ink3, 15, 'start'); });
  o += line(p, 0, 0.6, 10, 0.6, C.g, 2.5, 'stroke-dasharray="8 7"') + text(p.X(9.9), p.Y(0.6) + 24, 'steady state 0.6', C.g, 19, 'end', 'font-weight="600"');
  const f = k => 0.6 + 0.4 * Math.pow(0.5, k), pts = [];
  for (let k = 0; k <= Math.floor(kmax + 1e-9); k++) pts.push([k, f(k)]);
  const kf = Math.floor(kmax + 1e-9); if (kmax > kf && kf < 10) pts.push([kmax, lerp(f(kf), f(kf + 1), kmax - kf)]);
  o += path(p, pts, C.b, 4);
  for (let k = 0; k <= kf; k++) o += `<circle cx="${p.X(k)}" cy="${p.Y(f(k))}" r="6" fill="${C.b}"/>`;
  o += text(p.X(2.2), p.Y(0.97), 'share of people in town A', C.b, 19, 'start', 'font-weight="600"') + text(p.X(9.8), p.Y(0.5) - 10, 'year', C.ink3, 17, 'end');
  el.innerHTML = svg(540, 300, o);
}

function drawRank(root) {
  // PageRank of a small web, by the power method (damping 0.85), drawn as discs whose area is the rank
  const pos = [[110, 70], [330, 60], [430, 190], [250, 250], [70, 210], [240, 140]];
  const links = [[0, 1], [0, 5], [1, 2], [1, 5], [2, 3], [2, 5], [3, 5], [3, 4], [4, 0], [4, 5], [5, 1]];
  const n = pos.length, out = Array(n).fill(0); links.forEach(l => out[l[0]]++);
  let r = Array(n).fill(1 / n);
  for (let it = 0; it < 100; it++) { const q = Array(n).fill(0.15 / n); links.forEach(l => { q[l[1]] += 0.85 * r[l[0]] / out[l[0]]; }); r = q; }
  let o = '';
  const rad = i => 12 + 95 * Math.sqrt(r[i]) * 0.72;
  links.forEach(([a, b]) => {
    const dx = pos[b][0] - pos[a][0], dy = pos[b][1] - pos[a][1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const x0 = pos[a][0] + ux * (rad(a) + 3), y0 = pos[a][1] + uy * (rad(a) + 3), x1 = pos[b][0] - ux * (rad(b) + 5), y1 = pos[b][1] - uy * (rad(b) + 5);
    o += `<line x1="${x0}" y1="${y0}" x2="${x1 - ux * 8}" y2="${y1 - uy * 8}" stroke="#5d6680" stroke-width="2.2"/><polygon points="${x1},${y1} ${x1 - ux * 12 - uy * 5.5},${y1 - uy * 12 + ux * 5.5} ${x1 - ux * 12 + uy * 5.5},${y1 - uy * 12 - ux * 5.5}" fill="#5d6680"/>`;
  });
  pos.forEach((q, i) => { o += `<circle cx="${q[0]}" cy="${q[1]}" r="${rad(i).toFixed(1)}" fill="${i === 5 ? C.acc : '#2b3350'}" stroke="${i === 5 ? '#b9b2ff' : '#5d6680'}" stroke-width="2"/>` + text(q[0], q[1] + 6, (r[i] * 100).toFixed(0) + '%', '#fff', 17, 'middle', 'font-weight="600"'); });
  root.querySelector('.rank').innerHTML = svg(500, 310, o);
}

function drawSpiral(root, step, u) {
  // A = (1 -2; 1 3) = P (2 -1; 1 2) P^-1: real powers A^s are r^s times a rotation by s*theta in the coordinates of P
  const el = root.querySelector('.fig');
  if (step < 2) { el.innerHTML = ''; return; }
  const Pm = [[-1, -1], [1, 0]], Pi = [[0, 1], [-1, -1]], r = Math.sqrt(5), th = Math.atan(0.5), x0 = [0.9, 0.3];
  const pw = s => { const c = mul(Pi, x0), k = Math.pow(r, s), a = s * th; return mul(Pm, [k * (Math.cos(a) * c[0] - Math.sin(a) * c[1]), k * (Math.sin(a) * c[0] + Math.cos(a) * c[1])]); };
  // the points move out by a factor of root 5 a step, so distances are drawn on a logarithmic scale
  const S = step > 2 ? 14 : 14 * seg(u, 0.05, 0.93), far = 12.6;
  const lg = q => { const L = Math.hypot(q[0], q[1]), k = Math.log(1 + L) / (L || 1); return [q[0] * k, q[1] * k]; };
  const cur = lg(pw(S)), p = plane(560, 560, [-far, far], [-far, far]);
  let o = `<rect width="560" height="560" rx="14" fill="#131722"/>` + line(p, -far, 0, far, 0, '#4a5268', 1.6) + line(p, 0, -far, 0, far, '#4a5268', 1.6);
  ['10', '10²', '10³', '10⁴', '10⁵'].forEach((name, i) => { const rr = Math.log(1 + Math.pow(10, i + 1));
    o += `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="${(p.X(rr) - p.X(0)).toFixed(1)}" fill="none" stroke="#2a3144" stroke-width="1.3"/>` + text(p.X(rr * 0.7071) + 4, p.Y(-rr * 0.7071) + 16, name, C.ink3, 15, 'start'); });
  const pts = []; for (let q = 0; q <= S + 1e-9; q += 0.02) pts.push(lg(pw(q))); pts.push(cur);
  o += path(p, pts, C.acc, 3, 'opacity="0.85"');
  const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join(''), kf = Math.floor(S + 1e-9);
  for (let k = 0; k <= kf; k++) {
    const q = lg(pw(k)), big = k === kf || k === 0;
    o += `<circle cx="${p.X(q[0])}" cy="${p.Y(q[1])}" r="${k === kf ? 8 : 5.5}" fill="${C.o}"/>`;
    if (big) { const L = Math.hypot(q[0], q[1]), lx = p.X(q[0] * (1 + 1.25 / L)), ly = p.Y(q[1] * (1 + 1.25 / L)) + 8;
      o += text(lx, ly, k === 0 ? 'x' : 'A' + (k > 1 ? sup(k) : '') + 'x', C.ink, 23, 'middle', 'font-weight="600" font-style="italic" paint-order="stroke" stroke="#131722" stroke-width="6"'); }
  }
  o += `<circle cx="${p.X(cur[0])}" cy="${p.Y(cur[1])}" r="5" fill="#fff"/>` + text(548, 548, 'distance from 0 on a logarithmic scale', C.ink3, 15, 'end');
  el.innerHTML = `<svg viewBox="0 0 560 560" width="560" height="560"><defs><clipPath id="sc"><rect width="560" height="560" rx="14"/></clipPath></defs><g clip-path="url(#sc)">${o}</g></svg>`;
}

// ---- the scenes -------------------------------------------------------------------------------------------
const SCENES = [
  {
    id: 'title', chapter: 'Introduction', cls: 'title', draw: drawTitle,
    html: `<div class="fig bg"></div><div class="shade"></div>
      <div class="ttl"><div class="kicker">Maths Atlas · Linear Algebra · Chapter 7</div><h1>Eigenvalues and<br>eigenvectors</h1>
      <p>The directions a matrix does not turn</p></div>`,
    steps: [{ anim: true, say: 'Welcome to this class on eigenvalues and eigenvectors. A matrix can turn, stretch and shear space in complicated ways. But most matrices have a few special directions that they do not turn at all. Finding those directions makes hard problems easy.' }],
  },
  {
    id: 'towns', chapter: 'Two towns', draw: drawTowns,
    html: head(1, 'A motivating example') + `<div class="cols"><div class="col" style="width:500px">
        <div class="towns"></div><div class="bars" data-s="2"></div></div>
      <div class="col grow">
        <div data-s="1">${M(R`\mathbf{x}_{k+1} = A\mathbf{x}_k, \quad A = \begin{pmatrix}0.8&0.3\\0.2&0.7\end{pmatrix}, \quad \mathbf{x}_k = A^k\mathbf{x}_0`)}</div>
        <div data-s="3" class="card">${M(R`A\begin{pmatrix}3\\2\end{pmatrix} = ${col(C.g, '1')}\begin{pmatrix}3\\2\end{pmatrix}, \qquad A\begin{pmatrix}1\\-1\end{pmatrix} = ${col(C.o, '0.5')}\begin{pmatrix}1\\-1\end{pmatrix}`)}</div>
        <div data-s="4">${M(R`\mathbf{x}_k = c_1\begin{pmatrix}3\\2\end{pmatrix} + c_2\,(${col(C.o, '0.5')})^k\begin{pmatrix}1\\-1\end{pmatrix} \;\longrightarrow\; c_1\begin{pmatrix}3\\2\end{pmatrix}`)}</div>
        <p data-s="5" class="note"><b style="color:${C.acc}">Eigenvectors</b> ${m('(3,2)')}, ${m('(1,-1)')} &nbsp;·&nbsp; <b style="color:${C.acc}">eigenvalues</b> ${m(col(C.g, '1'))}, ${m(col(C.o, '0.5'))}</p>
      </div></div>`,
    steps: [
      { say: 'Let us start with a story. Two towns exchange residents every year. Twenty percent of the people in town A move to town B, and thirty percent of the people in town B move to town A.' },
      { say: 'Write the two populations as a vector. Then one year is one multiplication by a matrix, and after k years the populations are A to the power k, times the starting vector.' },
      { anim: true, say: 'Watch what happens if a thousand people all start in town A. The numbers move quickly at first, and then they settle: six hundred in town A, and four hundred in town B.' },
      { say: 'Why? Two vectors behave very simply under this matrix. The vector three, two is left unchanged. And the vector one, minus one is just halved.' },
      { say: 'Any starting vector is a combination of these two. Each year the first part stays, and the second part is halved. So the second part dies away, and whatever the start, the populations settle in the ratio three to two.' },
      { say: 'The vectors three, two, and one, minus one, are called eigenvectors of the matrix. The numbers one and one half are their eigenvalues.' },
    ],
  },
  {
    id: 'definition', chapter: 'The definition', draw: drawSweep,
    html: head(2, 'Eigenvalues and eigenvectors') + `<div class="cols"><div class="col grow">
        <div class="card def"><div class="tag">Definition</div>
          <p>${m(R`\lambda`)} is an <b>eigenvalue</b> of ${m('A')} if there is a <b>non-zero</b> vector ${m(R`\mathbf{v}`)} with</p>
          ${M(R`A\mathbf{v} = \lambda\mathbf{v}.`)}
          <p>Such a ${m(R`\mathbf{v}`)} is an <b>eigenvector</b> for ${m(R`\lambda`)}.</p></div>
        <p data-s="1" class="note">Eigenspace: ${m(R`E_\lambda = \operatorname{Nul}(A - \lambda I)`)}, a subspace</p>
        <p data-s="2" class="note" style="margin-top:26px">${m(R`A = \begin{pmatrix}4&1\\2&3\end{pmatrix}`)} &nbsp; acting on a vector ${m(R`\mathbf{x}`)} of length 1</p>
        <p data-s="3" class="note"><span style="color:${C.g}">along ${m('(1,1)')}: &nbsp;${m(R`A\mathbf{x} = 5\mathbf{x}`)}</span><br><span style="color:${C.o}">along ${m('(1,-2)')}: &nbsp;${m(R`A\mathbf{x} = 2\mathbf{x}`)}</span></p>
      </div><div class="col" style="width:560px"><div class="fig" data-s="2" style="height:560px"></div></div></div>`,
    steps: [
      { say: 'Here is the definition. A number lambda is an eigenvalue of the matrix A if there is a non-zero vector v with A v equal to lambda v. Such a v is an eigenvector for lambda.' },
      { say: 'The zero vector is excluded, because it would satisfy the equation for every lambda. All the eigenvectors for one lambda, together with zero, form a subspace called the eigenspace.' },
      { anim: true, say: 'Geometrically, an eigenvector is a direction that the matrix does not turn. Here the white vector x sweeps round a circle, and the purple vector is A x. In most directions, the two point different ways.' },
      { anim: true, say: 'Only along two lines are they parallel. Along the direction one, one, the vector is stretched by five. Along one, minus two, it is stretched by two. Those are the eigenvectors, and five and two are the eigenvalues.' },
    ],
  },
  {
    id: 'geometry', chapter: 'Examples from geometry', draw: drawFour,
    html: head(2, 'Examples from geometry') + `<div class="four">
      <div><div class="mini"></div><h3>Projection onto a line</h3><p>${m(R`\lambda = ${col(C.g, '1')}`)} on the line, ${m(R`\lambda = ${col(C.o, '0')}`)} across it</p></div>
      <div><div class="mini"></div><h3>Reflection in a line</h3><p>${m(R`\lambda = ${col(C.g, '1')}`)} on the line, ${m(R`\lambda = ${col(C.o, '-1')}`)} across it</p></div>
      <div data-s="1"><div class="mini"></div><h3>Shear</h3><p>only ${m(R`\lambda = ${col(C.g, '1')}`)}, one line of eigenvectors</p></div>
      <div data-s="1"><div class="mini"></div><h3>Rotation by 90°</h3><p>every vector turns: no real eigenvalues</p></div></div>`,
    steps: [
      { anim: true, say: 'Geometry gives more examples. A projection onto a line keeps the vectors on the line, so it has the eigenvalue one. It sends perpendicular vectors to zero, so it also has the eigenvalue zero. A reflection has the eigenvalues one and minus one.' },
      { anim: true, say: 'A shear has only one eigenvalue, one, and only one line of eigenvectors. And a rotation by ninety degrees turns every vector, so it has no real eigenvalues at all.' },
    ],
  },
  {
    id: 'finding', chapter: 'The characteristic equation',
    html: head(3, 'How to find them') + `<div class="stack">
        <div>${M(R`A\mathbf{v} = \lambda\mathbf{v} \;\iff\; (A - \lambda I)\mathbf{v} = \mathbf{0} \quad\text{with } \mathbf{v}\neq\mathbf{0} \;\iff\; A - \lambda I \text{ is singular}`)}</div>
        <div data-s="1" class="card thm"><div class="tag">Theorem · the characteristic equation</div><p>${m(R`\lambda`)} is an eigenvalue of ${m('A')} if and only if</p>${M(R`\det(A - \lambda I) = 0.`)}</div>
        <div data-s="2">${M(R`p_A(\lambda) = \begin{vmatrix}a - \lambda & b\\ c & d-\lambda\end{vmatrix} = \lambda^2 - (\operatorname{tr} A)\,\lambda + \det A`)}</div>
        <div data-s="3" class="recipe"><div><b>1</b>Eigenvalues: the roots of ${m(R`\det(A - \lambda I)`)}</div><div><b>2</b>Eigenvectors: solve ${m(R`(A - \lambda I)\mathbf{v} = \mathbf{0}`)}</div></div>
      </div>`,
    steps: [
      { say: 'How do we find eigenvalues? Rewrite A v equals lambda v as: A minus lambda I, times v, equals zero. We need a non-zero solution v, and that happens exactly when the matrix A minus lambda I is singular.' },
      { say: 'Determinants detect exactly that. So lambda is an eigenvalue if and only if the determinant of A minus lambda I is zero. This is the characteristic equation.' },
      { say: 'The determinant is a polynomial in lambda, of degree n, called the characteristic polynomial. For a two by two matrix it is lambda squared, minus the trace times lambda, plus the determinant.' },
      { say: 'So the recipe has two stages. First, find the eigenvalues as the roots of the characteristic polynomial. Then, for each eigenvalue, find its eigenvectors by solving A minus lambda I, times v, equals zero.' },
    ],
  },
  {
    id: 'example', chapter: 'A worked example',
    html: head(3, 'A worked example') + `<div class="stack tight" style="gap:14px">
        <div>${M(R`A = \begin{pmatrix}4&1\\2&3\end{pmatrix}: \qquad p_A(\lambda) = \lambda^2 - 7\lambda + 10 = (\lambda - ${col(C.o, '2')})(\lambda - ${col(C.g, '5')})`)}</div>
        <div data-s="1" data-hl="1" class="row">${M(R`${col(C.g, R`\lambda = 5`)}: \quad A - 5I = \begin{pmatrix}-1&1\\2&-2\end{pmatrix} \;\Rightarrow\; v_1 = v_2 \;\Rightarrow\; \mathbf{v} = \begin{pmatrix}1\\1\end{pmatrix}`)}</div>
        <div data-s="2" data-hl="2" class="row">${M(R`${col(C.o, R`\lambda = 2`)}: \quad A - 2I = \begin{pmatrix}2&1\\2&1\end{pmatrix} \;\Rightarrow\; 2v_1 + v_2 = 0 \;\Rightarrow\; \mathbf{v} = \begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
        <div data-s="3" data-u="4" class="card"><div class="tag">Check</div>${M(R`A\begin{pmatrix}1\\1\end{pmatrix} = \begin{pmatrix}5\\5\end{pmatrix}, \quad A\begin{pmatrix}1\\-2\end{pmatrix} = \begin{pmatrix}2\\-4\end{pmatrix}; \qquad 2 + 5 = 7 = \operatorname{tr}A, \quad 2\cdot 5 = 10 = \det A`)}</div>
        <div data-s="4" data-gone class="card warn"><div class="tag">Warning</div><p>Row reduction changes eigenvalues: ${m(R`\begin{pmatrix}4&1\\2&3\end{pmatrix}`)} has ${m(R`2,\ 5`)}; its echelon form ${m(R`\begin{pmatrix}4&1\\0&5/2\end{pmatrix}`)} has ${m(R`4,\ \tfrac52`)}.</p></div>
      </div>`,
    steps: [
      { say: 'Let us try it on the matrix with rows four, one, and two, three. The trace is seven and the determinant is ten, so the characteristic polynomial is lambda squared, minus seven lambda, plus ten. It factors, and the eigenvalues are two and five.' },
      { say: 'For lambda equals five, subtract five from the diagonal. Both rows say the same thing: v one equals v two. So the eigenvectors are the multiples of one, one.' },
      { say: 'For lambda equals two, subtract two from the diagonal. Now two v one plus v two is zero, so the eigenvectors are the multiples of one, minus two.' },
      { say: 'Always check. A times one, one is five, five. And A times one, minus two is two, minus four. Notice also that the eigenvalues add up to the trace, seven, and multiply to the determinant, ten. That is true for every matrix.' },
      { say: 'One warning. Row reduction does not preserve eigenvalues. Find the eigenvalues from the determinant first, and use elimination only afterwards, on A minus lambda I.' },
    ],
  },
  {
    id: 'parabola', chapter: 'Real, repeated or complex', draw: drawParabola,
    html: head(3, 'The characteristic polynomial of a 2 × 2 matrix') + `<div class="cols"><div class="col" style="width:640px"><div class="fig"></div></div>
      <div class="col grow">
        ${M(R`p(\lambda) = \lambda^2 - t\,\lambda + d`)}
        <div class="readout"><div><span>trace ${m('t')}</span><b>7.00</b></div><div><span>determinant ${m('d')}</span><b class="rd-d">10.00</b></div>
        <div class="wide"><span>eigenvalues</span><em class="rd-r"></em></div></div>
        <p class="note rd-k" style="color:${C.ink2}"></p>
        <p class="note" data-s="1">The roots meet when ${m(R`d = t^2/4 = 12.25`)}.</p>
      </div></div>`,
    steps: [
      { say: 'Here is the characteristic polynomial of a two by two matrix with trace seven and determinant ten. It crosses the axis at the eigenvalues, two and five.' },
      { anim: true, say: 'Now keep the trace, and raise the determinant. The roots move together, and at twelve and a quarter they meet: a repeated eigenvalue. Beyond that, the parabola lifts off the axis, and the eigenvalues become a complex conjugate pair.' },
    ],
  },
  {
    id: 'multiplicity', chapter: 'Multiplicities',
    html: head(4, 'Multiplicities') + `<div class="stack">
        <div class="two"><div class="card"><div class="tag">Algebraic multiplicity</div><p>how many times ${m(R`\lambda`)} is a root of the characteristic polynomial</p></div>
        <div class="card"><div class="tag">Geometric multiplicity</div><p>${m(R`\dim E_\lambda`)}: the number of independent eigenvectors for ${m(R`\lambda`)}</p></div></div>
        <div data-s="1">${M(R`\text{Shear } \begin{pmatrix}1&1\\0&1\end{pmatrix}: \qquad p(t) = (1 - t)^{${col(C.acc, '2')}}, \qquad E_1 = \operatorname{Nul}\begin{pmatrix}0&1\\0&0\end{pmatrix} = \text{the } x\text{-axis}, \quad \dim E_1 = ${col(C.o, '1')}`)}</div>
        <div data-s="2" class="card thm"><div class="tag">Theorem</div>${M(R`1 \;\le\; \text{geometric multiplicity} \;\le\; \text{algebraic multiplicity}`)}</div>
      </div>`,
    steps: [
      { say: 'An eigenvalue can be repeated in two senses. Its algebraic multiplicity is how many times it is a root of the characteristic polynomial. Its geometric multiplicity is the dimension of its eigenspace: the number of independent eigenvectors.' },
      { say: 'Take the shear. Its characteristic polynomial is one minus t, squared, so the eigenvalue one has algebraic multiplicity two. But its eigenspace is only the x axis, so the geometric multiplicity is one.' },
      { say: 'In general, the geometric multiplicity is at least one, and never more than the algebraic multiplicity.' },
    ],
  },
  {
    id: 'diagonalisation', chapter: 'Diagonalisation',
    html: head(5, 'Diagonalisation') + `<div class="stack tight">
        <div>${M(R`P = \begin{pmatrix}|&&|\\ \mathbf{v}_1&\cdots&\mathbf{v}_n\\ |&&|\end{pmatrix}, \qquad D = \begin{pmatrix}\lambda_1&&\\&\ddots&\\&&\lambda_n\end{pmatrix}`)}</div>
        <div data-s="1">${M(R`AP = PD \quad\bigl(\text{column } j:\; A\mathbf{v}_j = \lambda_j\mathbf{v}_j\bigr) \qquad\Longrightarrow\qquad ${col(C.acc, R`A = PDP^{-1}`)}`)}</div>
        <div data-s="2" data-u="4" class="card thm"><div class="tag">Diagonalisation theorem</div><p>An ${m(R`n\times n`)} matrix is diagonalisable if and only if it has ${m('n')} linearly independent eigenvectors.</p></div>
        <div data-s="3" data-u="4" class="card"><div class="tag">Distinct eigenvalues</div><p>Eigenvectors for distinct eigenvalues are independent, so ${m('n')} distinct eigenvalues ${m(R`\Rightarrow`)} diagonalisable.</p></div>
        <div data-s="4" data-gone class="card thm"><div class="tag">Criterion</div><p>${m('A')} is diagonalisable if and only if</p>
          <p class="li"><b>1</b>${m(R`p_A(t) = (\lambda_1 - t)^{m_1}\cdots(\lambda_r - t)^{m_r}`)} splits into linear factors, and</p>
          <p class="li"><b>2</b>${m(R`\dim E_{\lambda_i} = m_i`)} for every eigenvalue: geometric = algebraic.</p></div>
      </div>`,
    steps: [
      { say: 'The ideal situation is the one we saw with the two towns: enough eigenvectors to form a basis. Put n independent eigenvectors into the columns of a matrix P, and their eigenvalues on the diagonal of a matrix D.' },
      { say: 'Then A times P equals P times D, column by column, because that is just A v equals lambda v, n times over. Since P is invertible, A equals P D P inverse. We say that A is diagonalisable.' },
      { say: 'The diagonalisation theorem says this is the only way. A matrix is diagonalisable exactly when it has n independent eigenvectors.' },
      { say: 'Where do independent eigenvectors come from? Eigenvectors with different eigenvalues are automatically independent. So an n by n matrix with n distinct eigenvalues is always diagonalisable.' },
      { say: 'With repeated eigenvalues, we must count. The matrix is diagonalisable exactly when the characteristic polynomial splits into linear factors, and for each eigenvalue the geometric multiplicity equals the algebraic multiplicity.' },
    ],
  },
  {
    id: 'defective', chapter: 'Diagonalisable or defective',
    html: head(5, 'Same polynomial, opposite outcomes') + `<div class="stack tight">
        <div>${M(R`A = \begin{pmatrix}2&1&-1\\0&0&2\\0&-1&3\end{pmatrix}, \qquad B = \begin{pmatrix}0&1&2\\0&2&0\\-1&1&3\end{pmatrix}, \qquad p_A(t) = p_B(t) = (2 - t)^2(1 - t)`)}</div>
        <div class="two">
          <div data-s="1" class="card ok"><div class="tag">A is diagonalisable</div>${M(R`E_2 = \operatorname{span}\bigl((1,0,0),\,(0,1,1)\bigr), \quad \dim E_2 = 2`)}${M(R`P = \begin{pmatrix}1&0&-1\\0&1&2\\0&1&1\end{pmatrix}, \quad D = \begin{pmatrix}2&0&0\\0&2&0\\0&0&1\end{pmatrix}`)}</div>
          <div data-s="2" class="card bad"><div class="tag">B is defective</div>${M(R`E_2 = \operatorname{span}\bigl((1,0,1)\bigr), \quad \dim E_2 = 1 < 2`)}<p style="margin-top:22px">Its eigenvectors, ${m('(1,0,1)')} and ${m('(2,0,1)')}, span only a plane: no basis of eigenvectors.</p></div>
        </div></div>`,
    steps: [
      { say: 'Two examples show the difference. These matrices A and B have the same characteristic polynomial: two minus t, squared, times one minus t. So both have the eigenvalue two, twice, and the eigenvalue one, once.' },
      { say: 'For A, the eigenspace of two is a plane: it has dimension two. The multiplicities agree, so A is diagonalisable, with this P and this D.' },
      { say: 'For B, the eigenspace of two is only a line. One eigenvector is missing, so B cannot be diagonalised. Such a matrix is called defective.' },
    ],
  },
  {
    id: 'powers', chapter: 'Powers of a matrix', draw: drawGrowth,
    html: head(6, 'Powers of a matrix') + `<div class="stack tight">
        <div>${M(R`A^k = (PD\,${col(C.ink3, R`P^{-1})(P`)}\,D\,${col(C.ink3, R`P^{-1})(P`)}\,D\cdots DP^{-1}) = ${col(C.acc, R`PD^kP^{-1}`)}, \qquad D^k = \begin{pmatrix}\lambda_1^k&&\\&\ddots&\\&&\lambda_n^k\end{pmatrix}`)}</div>
        <div class="cols" data-s="1" style="margin-top:8px"><div class="col" style="width:560px"><div class="fig" style="height:300px"></div></div>
          <div class="col grow"><p class="note">In the eigenvector basis, ${m('A^k')} multiplies each coordinate by ${m(R`\lambda^k`)}.</p>
          <p class="note"><span style="color:${C.b}">${m(R`|\lambda| < 1`)}: dies out</span><br><span style="color:${C.o}">${m(R`|\lambda| > 1`)}: grows</span><br>the largest ${m(R`|\lambda|`)} dominates</p></div></div>
      </div>`,
    steps: [
      { say: 'Why do we care? Because powers become easy. In a product of k copies of P D P inverse, the inner factors cancel in pairs, leaving P, D to the k, P inverse. And a power of a diagonal matrix just raises each diagonal entry to that power.' },
      { anim: true, say: 'So in the eigenvector basis, A to the k multiplies each coordinate by lambda to the k. Parts where the absolute value of lambda is less than one die out. Parts where it is greater than one grow. And the largest eigenvalue eventually dominates.' },
    ],
  },
  {
    id: 'fibonacci', chapter: 'Fibonacci numbers',
    html: head(6, 'Fibonacci numbers') + `<div class="stack tight" style="gap:9px">
        <div class="fib">${[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89].map(x => `<span>${x}</span>`).join('')}<span class="dots">…</span></div>
        <div>${M(R`\begin{pmatrix}F_{k+1}\\F_k\end{pmatrix} = \begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_k\\F_{k-1}\end{pmatrix}`)}</div>
        <div data-s="1">${M(R`p_A(\lambda) = \lambda^2 - \lambda - 1: \qquad ${col(C.g, R`\varphi = \tfrac{1 + \sqrt5}{2} \approx 1.618`)}, \qquad ${col(C.o, R`\psi = \tfrac{1 - \sqrt5}{2} \approx -0.618`)}`)}</div>
        <div data-s="2" class="card thm" style="padding:8px 24px 4px"><div class="tag">Binet's formula</div>${M(R`F_k = \frac{${col(C.g, R`\varphi^k`)} - ${col(C.o, R`\psi^k`)}}{\sqrt5}`)}</div>
        <div data-s="3">${M(R`|\psi| < 1 \;\Rightarrow\; \psi^k \to 0: \qquad F_k \approx \frac{\varphi^k}{\sqrt5}, \qquad \frac{F_{k+1}}{F_k} \to \varphi \qquad \Bigl(\tfrac{89}{55} = 1.6181\ldots\Bigr)`)}</div>
      </div>`,
    steps: [
      { say: 'A famous example is the Fibonacci numbers, where each number is the sum of the two before it. Put two consecutive Fibonacci numbers in a vector. Then one step is a multiplication by the matrix with rows one, one, and one, zero.' },
      { say: 'Its characteristic polynomial is lambda squared, minus lambda, minus one. The roots are the golden ratio phi, about one point six one eight, and a second number psi, about minus zero point six one eight.' },
      { say: 'Writing the starting vector in terms of the two eigenvectors gives Binet\'s formula. The k-th Fibonacci number is phi to the k, minus psi to the k, all divided by the square root of five.' },
      { say: 'Because psi is smaller than one in size, its powers vanish. So each Fibonacci number is the nearest whole number to phi to the k over root five, and the ratio of neighbouring numbers tends to the golden ratio.' },
    ],
  },
  {
    id: 'markov', chapter: 'Markov chains and PageRank', draw(root, step, u) { drawMarkov(root, step, u); drawRank(root); },
    html: head(6, 'Markov chains and PageRank') + `<div class="cols"><div class="col grow" style="flex:0 0 560px">
        ${M(R`A = \begin{pmatrix}0.8&0.3\\0.2&0.7\end{pmatrix}, \qquad A\begin{pmatrix}0.6\\0.4\end{pmatrix} = ${col(C.g, '1')}\begin{pmatrix}0.6\\0.4\end{pmatrix}`)}
        <p class="note">Columns ≥ 0 that sum to 1 ${m(R`\Rightarrow`)} eigenvalue ${m(col(C.g, '1'))}; its eigenvector is the <b>steady state</b>.</p>
        <div class="fig" data-s="1" style="height:300px"></div></div>
      <div class="col grow" data-s="2"><div class="rank"></div>
        <p class="note" style="text-align:center"><b style="color:${C.acc}">PageRank</b>: the steady state of a random surfer, an eigenvector for ${m(R`\lambda = 1`)}</p></div></div>`,
    steps: [
      { say: 'Back to the two towns. That matrix is a Markov matrix: its columns are non-negative and add up to one. Such a matrix always has the eigenvalue one, and an eigenvector for it, scaled so that its entries add up to one, is a steady state. For the towns it is zero point six, zero point four.' },
      { anim: true, say: 'The other eigenvalue, one half, sets the speed. The distance from the steady state halves every year.' },
      { say: 'The same idea ranks web pages. A random surfer follows links for ever, and the long-run share of time spent on each page is the steady state of a gigantic Markov chain: an eigenvector for the eigenvalue one. This was the original idea behind Google\'s PageRank.' },
    ],
  },
  {
    id: 'complex', chapter: 'Complex eigenvalues', draw: drawSpiral,
    html: head(7, 'Complex eigenvalues') + `<div class="cols"><div class="col grow">
        ${M(R`A = \begin{pmatrix}1&-2\\1&3\end{pmatrix}, \qquad p_A(\lambda) = \lambda^2 - 4\lambda + 5`)}
        ${M(R`\lambda = ${col(C.r, R`2 \pm i`)}`)}
        <div data-s="1" class="card">${M(R`P^{-1}AP = \begin{pmatrix}2&-1\\1&2\end{pmatrix} = ${col(C.o, R`\sqrt5`)}\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}`)}
          <p style="text-align:center">scaling by ${m(R`|\lambda| = ${col(C.o, R`\sqrt5`)}`)}, &nbsp; rotation by ${m(R`\theta \approx 26.6^\circ`)}</p></div>
        <p data-s="2" class="note">${m(R`|\lambda| > 1`)}: spiral out &nbsp;·&nbsp; ${m(R`|\lambda| < 1`)}: spiral in to ${m(R`\mathbf{0}`)}</p>
      </div><div class="col" style="width:560px"><div class="fig" data-s="2" style="height:560px"></div></div></div>`,
    steps: [
      { say: 'A real matrix can have complex eigenvalues, and they come in conjugate pairs. Take the matrix with rows one, minus two, and one, three. Its characteristic polynomial is lambda squared, minus four lambda, plus five, with roots two plus i, and two minus i.' },
      { say: 'There is no real eigenvector, so no direction is left unturned. Instead, in suitable coordinates, the matrix is a rotation combined with a scaling. The scaling factor is the absolute value of lambda, here root five, and the angle is about twenty-six point six degrees.' },
      { anim: true, say: 'So the points x, A x, A squared x, and so on, spiral outwards. If the absolute value of lambda were less than one, they would spiral in towards zero.' },
    ],
  },
  {
    id: 'beyond', chapter: 'Where this leads',
    html: head(8, 'Where this leads') + `<div class="stack">
        <div>${M(R`\mathbf{x}'(t) = A\mathbf{x}(t), \qquad A\mathbf{v} = \lambda\mathbf{v} \quad\Longrightarrow\quad \mathbf{x}(t) = e^{\lambda t}\mathbf{v} \;\text{ is a solution}`)}</div>
        <div class="chips"><span>stability of equilibria</span><span>vibration modes</span><span>quantum energy levels</span><span>Markov chains</span><span>linear recurrences</span><span>the spectral theorem</span><span>singular value decomposition</span><span>Jordan form</span></div>
      </div>`,
    steps: [
      { say: 'Eigenvalues appear far beyond powers. In a system of linear differential equations, each eigenvector gives a solution that grows or decays like e to the lambda t, and the signs of the eigenvalues decide whether the system is stable. The same numbers describe vibration modes, quantum energy levels, and the structure of data.' },
    ],
  },
  {
    id: 'summary', chapter: 'Summary',
    html: head(9, 'Summary') + `<div class="stack tight sum">
        <div class="card">${M(R`A\mathbf{v} = \lambda\mathbf{v}, \quad \mathbf{v}\neq\mathbf{0}`)}<p>Eigenvalues are the roots of ${m(R`\det(A - \lambda I)`)}. &nbsp; Their sum is ${m(R`\operatorname{tr}A`)}, their product is ${m(R`\det A`)}.</p></div>
        <div data-s="1" class="card">${M(R`A = PDP^{-1} \iff n \text{ independent eigenvectors}`)}<p>Distinct eigenvalues are enough. In general: geometric multiplicity = algebraic multiplicity.</p></div>
        <div data-s="2" class="card">${M(R`A^k = PD^kP^{-1}`)}<p>Powers, recurrences and Markov chains become arithmetic with the eigenvalues.</p></div>
      </div>`,
    steps: [
      { say: 'Let us sum up. An eigenvector is a non-zero vector that the matrix only scales, and the scale factor is its eigenvalue. The eigenvalues are the roots of the characteristic polynomial. Their sum is the trace, and their product is the determinant.' },
      { say: 'A matrix is diagonalisable exactly when it has n independent eigenvectors. Distinct eigenvalues guarantee that. In general, each geometric multiplicity must equal the algebraic one.' },
      { say: 'And diagonalising turns powers, recurrences and Markov chains into simple arithmetic with the eigenvalues. Now try the exercises below the video. Thank you for watching.' },
    ],
  },
];
if (typeof module !== 'undefined') module.exports = SCENES;
