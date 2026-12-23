/* Physics Atlas — interactive figures for general relativity.
 *
 *   grorbit     effective potential and orbit around a Schwarzschild black hole, particle or light
 *   transport   parallel transport round a loop on a sphere, and the same loop on a flat sheet
 *   deviation   neighbouring geodesics on a surface of constant curvature
 *   lightcones  radial light rays and light cones of a black hole in four coordinate systems
 *   kerr        horizons, ergosphere and special orbits of a rotating black hole
 *   gwring      a ring of free masses as a gravitational wave passes
 *   expansion   the scale factor of a Friedmann universe and the plane of its densities
 *
 * Lengths are in units of GM/c² and times in GM/c³ (black holes), times in 1/H0 (cosmology).
 * The physics is in plain functions, collected in MA.relativity, so that it can be tested without a page.
 */
(function () {
  'use strict';
  const MA = window.MA;
  const el = MA.el;
  const C = MA.cfg;
  const PI = Math.PI;
  const DEG = 180 / PI;
  const { sin, cos, tan, sqrt, abs, max, min, hypot, atan2, log, exp } = Math;
  const clamp = (v, a, b) => max(a, min(b, v));
  const fin = Number.isFinite;

  // ================================================================== physics

  /** Carlson's symmetric integral R_F(x, y, z). */
  function RF(x, y, z) {
    if ((x <= 0) + (y <= 0) + (z <= 0) > 1) return Infinity;
    for (let i = 0; i < 100; i++) {
      const l = sqrt(x * y) + sqrt(y * z) + sqrt(z * x);
      x = (x + l) / 4; y = (y + l) / 4; z = (z + l) / 4;
      const m = (x + y + z) / 3;
      const X = 1 - x / m, Y = 1 - y / m, Z = -X - Y;
      if (max(abs(X), abs(Y), abs(Z)) < 1e-3) {
        const e2 = X * Y - Z * Z, e3 = X * Y * Z;
        return (1 - e2 / 10 + e3 / 14 + e2 * e2 / 24 - 3 * e2 * e3 / 44) / sqrt(m);
      }
    }
    return NaN;
  }
  /** Elliptic integrals of the first kind, k2 = k². */
  const ellK = (k2) => RF(0, 1 - k2, 1);
  const ellF = (phi, k2) => { const s = sin(phi), c = cos(phi); return s * RF(c * c, 1 - k2 * s * s, 1); };

  const B_CRIT = 3 * sqrt(3);
  const veff = (r, L) => -1 / r + L * L / (2 * r * r) - L * L / (r * r * r);
  const wlight = (r) => (1 - 2 / r) / (r * r);

  /**
   * Orbit between turning points. With (du/dφ)² = 2(u − u1)(u − u2)(u − u3), u = 1/r, put
   * u = u1 + (u2 − u1) sin²ψ; then dψ/dφ = √((u3 − u)/2), smooth through every turning point.
   * RK4 in φ from ψ0 to ψ1; the time (proper time, or affine parameter of light) is ∫dφ/(L u²).
   */
  function traceTurning(u1, u2, u3, L, psi0, psi1, phi0, maxTurns) {
    const uOf = (p) => { const s = sin(p); return u1 + (u2 - u1) * s * s; };
    const rate = (p) => sqrt(max(0, u3 - uOf(p)) / 2);
    const h = 0.025;
    const path = [[1 / uOf(psi0), phi0, 0]];
    let p = psi0, t = 0, phi = 0;
    for (let i = 0; i < 40000 && phi < maxTurns * 2 * PI; i++) {
      const k1 = rate(p), k2 = rate(p + h * k1 / 2), k3 = rate(p + h * k2 / 2), k4 = rate(p + h * k3);
      let dp = h * (k1 + 2 * k2 + 2 * k3 + k4) / 6, dh = h;
      if (dp < 1e-13) break; // creeping up to an unstable circular orbit
      let last = false;
      if (p + dp >= psi1) { dh = h * (psi1 - p) / dp; dp = psi1 - p; last = true; }
      const ua = uOf(p), um = uOf(p + dp / 2), ub = uOf(p + dp);
      t += dh / 6 * (1 / (ua * ua) + 4 / (um * um) + 1 / (ub * ub)) / L;
      p += dp; phi += dh;
      path.push([1 / ub, phi0 + phi, t]);
      if (last) break;
    }
    return path;
  }

  /** Radial equation in proper time (s = 1) or affine parameter (s = 0), RK4, until r = rStop. */
  function tracePlunge(L, r, v, phi, s, rStop) {
    const L2 = L * L;
    const acc = (q) => (-s + L2 / q - 3 * L2 / (q * q)) / (q * q);
    const path = [[r, phi, 0]];
    let t = 0;
    const phi0 = phi;
    for (let i = 0; i < 60000; i++) {
      const h = 0.02 * min(Math.pow(r, 1.5), r * r / (L + 1e-12), r / (abs(v) + 1e-12));
      const a1 = acc(r), r2 = r + h * v / 2, v2 = v + h * a1 / 2;
      const a2 = acc(r2), r3 = r + h * v2 / 2, v3 = v + h * a2 / 2;
      const a3 = acc(r3), r4 = r + h * v3, v4 = v + h * a3;
      const rn = r + h * (v + 2 * v2 + 2 * v3 + v4) / 6;
      const vn = v + h * (a1 + 2 * a2 + 2 * a3 + acc(r4)) / 6;
      const pn = phi + h * L * (1 / (r * r) + 2 / (r2 * r2) + 2 / (r3 * r3) + 1 / (r4 * r4)) / 6;
      if (!(rn > rStop)) {
        const f = fin(rn) ? clamp((r - rStop) / (r - rn), 0, 1) : 1;
        path.push([rStop, phi + f * (fin(pn) ? pn - phi : 0), t + f * h]);
        return path;
      }
      r = rn; v = vn; phi = pn; t += h;
      path.push([r, phi, t]);
      if (abs(phi - phi0) > 14 * PI) return path;
    }
    return path;
  }

  /** Particle of angular momentum L with a turning point at r0. */
  function particleOrbit(L, r0) {
    const u0 = 1 / r0, L2 = L * L;
    const eps = veff(r0, L);
    const pull = 1 - L2 / r0 + 3 * L2 / (r0 * r0); // r² V'(r); positive: starts inwards
    const o = { eps, e: sqrt(max(0, 1 + 2 * eps)), rp: null, ra: null, advance: null, first: null };
    if (abs(pull) < 1e-9) {
      o.kind = r0 > 6 + 1e-6 ? 'stable' : r0 < 6 - 1e-6 ? 'unstable' : 'isco';
      o.rp = o.ra = r0;
      if (o.kind === 'stable') { o.advance = 2 * PI / sqrt(1 - 6 / r0) - 2 * PI; o.first = 6 * PI / r0; }
      const n = 360, w = L / (r0 * r0);
      o.path = Array.from({ length: n + 1 }, (_, i) => { const a = 2 * PI * i / n; return [r0, a, a / w]; });
      o.period = 2 * PI / w;
      return o;
    }
    // the other two roots of the cubic in u = 1/r
    const disc = L2 > 0 ? (0.5 - u0) ** 2 - 4 * (1 / L2 + u0 * (u0 - 0.5)) : -1;
    if (disc >= 0) {
      const ua = (0.5 - u0 - sqrt(disc)) / 2, ub = (0.5 - u0 + sqrt(disc)) / 2;
      const [u1, u2, u3] = [u0, ua, ub].sort((p, q) => p - q);
      if (!(u0 === u3 && pull > 0)) {
        const startLow = pull > 0; // falling inwards from the outer turning point
        if (u1 > 1e-12) {
          const k2 = (u2 - u1) / (u3 - u1);
          const dphi = 2 * sqrt(2 / (u3 - u1)) * ellK(k2);
          o.kind = 'bound';
          o.rp = 1 / u2; o.ra = 1 / u1;
          o.advance = dphi - 2 * PI;
          o.first = 3 * PI * (u1 + u2);
          const n = clamp(Math.round(20 * PI / dphi), 2, 9);
          const psi0 = startLow ? 0 : PI / 2;
          o.path = traceTurning(u1, u2, u3, L, psi0, psi0 + n * PI, 0, 14);
          if (n * dphi < 28 * PI) o.period = o.path[o.path.length - 1][2] / n;
          return o;
        }
        o.kind = 'escape';
        o.rp = 1 / u2;
        o.vinf = o.e > 1 ? sqrt(1 - 1 / (o.e * o.e)) : 0;
        const uEnd = 1 / max(6 * r0, 60);
        const psiEnd = PI - Math.asin(sqrt(clamp((uEnd - u1) / (u2 - u1), 0, 1)));
        o.path = traceTurning(u1, u2, u3, L, PI / 2, psiEnd, 0, 8);
        return o;
      }
    }
    o.kind = 'plunge';
    o.path = tracePlunge(L, r0, 0, 0, 1, 2);
    const end = o.path[o.path.length - 1];
    o.tau = end[2]; o.turns = end[1] / (2 * PI);
    return o;
  }

  /** Light from infinity with impact parameter b, followed from r = R. It comes in from the left, moving right at height b. */
  function lightRay(b, R) {
    const o = { b };
    if (b > B_CRIT * (1 - 1e-12)) {
      const ro = 2 * b / sqrt(3) * cos(Math.acos(clamp(-B_CRIT / b, -1, 1)) / 3);
      const u2 = 1 / ro;
      const s = 0.5 - u2, p = -1 / (2 * b * b * u2), d = sqrt(max(0, s * s - 4 * p));
      const u1 = (s - d) / 2, u3 = max(u2, (s + d) / 2);
      const k2 = clamp((u2 - u1) / (u3 - u1), 0, 1);
      const c = sqrt(2 / (u3 - u1));
      const psiInf = Math.asin(sqrt(clamp(-u1 / (u2 - u1), 0, 1)));
      const dphi = 2 * c * (ellK(k2) - ellF(psiInf, k2));
      o.rmin = ro;
      R = max(R, 1.01 * ro);
      const psi0 = Math.asin(sqrt(clamp((1 / R - u1) / (u2 - u1), 0, 1)));
      const swept = c * (ellF(psi0, k2) - ellF(psiInf, k2));
      if (b < B_CRIT * (1 + 1e-9) || !fin(dphi)) {
        o.kind = 'whirl'; o.deflection = Infinity;
      } else {
        o.kind = 'deflected'; o.deflection = dphi - PI;
      }
      o.path = traceTurning(u1, u2, u3, 1 / b, psi0, PI - psi0, swept, 6).map(([r, f, t]) => [r, PI - f, t / (b * b)]);
      return o;
    }
    // captured: angle swept from infinity to R, then the radial equation inwards
    const swept = b > 0 ? MA.num.integrate((u) => b / sqrt(max(1e-12, 1 - b * b * u * u * (1 - 2 * u))), 0, 1 / R, 1e-9) : 0;
    o.kind = 'captured';
    o.path = tracePlunge(b, R, -sqrt(max(0, 1 - b * b * wlight(R))), swept, 0, 2).map(([r, f, t]) => [r, PI - f, t]);
    o.turns = (PI - o.path[o.path.length - 1][1]) / (2 * PI);
    return o;
  }

  // ------------------------------------------------------------------ parallel transport on the unit sphere
  const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const lin3 = (a, s, b, t) => [a[0] * s + b[0] * t, a[1] * s + b[1] * t, a[2] * s + b[2] * t];
  const sph = (th, ph) => [sin(th) * cos(ph), sin(th) * sin(ph), cos(th)];

  /** Segments of a closed loop, each {len, n(t), d(t)}: unit normal and its derivative for t in [0, 1]. */
  function sphereLoop(kind, theta, phi) {
    if (kind === 'triangle') {
      const q = PI / 2;
      return {
        solid: phi,
        segs: [
          { len: q, n: (t) => sph(q * t, 0), d: (t) => [q * cos(q * t), 0, -q * sin(q * t)] },
          { len: phi, n: (t) => sph(q, phi * t), d: (t) => [-phi * sin(phi * t), phi * cos(phi * t), 0] },
          { len: q, n: (t) => sph(q * (1 - t), phi), d: (t) => { const a = q * (1 - t); return [-q * cos(a) * cos(phi), -q * cos(a) * sin(phi), q * sin(a)]; } },
        ],
      };
    }
    const w = 2 * PI;
    return {
      solid: 2 * PI * (1 - cos(theta)),
      segs: [{ len: w * sin(theta), n: (t) => sph(theta, w * t), d: (t) => [-w * sin(theta) * sin(w * t), w * sin(theta) * cos(w * t), 0] }],
    };
  }
  /** Carry V round the loop: V' = −(V·n′)n (RK4). Returns samples {s, n, V, T} and the angle turned, in [0, 2π). */
  function transportRound(loop, V0, N = 240) {
    const total = loop.segs.reduce((a, g) => a + g.len, 0);
    const out = [];
    let V = V0.slice(), done = 0;
    loop.segs.forEach((g, k) => {
      const rate = (t, v) => { const c = -dot3(v, g.d(t)); return g.n(t).map((q) => c * q); };
      for (let i = 0; i <= N; i++) {
        const t = i / N, h = 1 / N;
        const d = g.d(t), l = hypot(...d) || 1;
        out.push({ s: (done + g.len * t) / total, seg: k, n: g.n(t), V: V.slice(), T: d.map((q) => q / l) });
        if (i === N) break;
        const k1 = rate(t, V), k2 = rate(t + h / 2, lin3(V, 1, k1, h / 2)), k3 = rate(t + h / 2, lin3(V, 1, k2, h / 2)), k4 = rate(t + h, lin3(V, 1, k3, h));
        V = V.map((q, j) => q + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
      }
      done += g.len;
    });
    const n0 = out[0].n, side = cross3(n0, V0);
    let turn = atan2(dot3(V, side), dot3(V, V0));
    if (turn < -1e-9) turn += 2 * PI;
    return { samples: out, turn: max(0, turn), total };
  }

  // ------------------------------------------------------------------ constant curvature
  const separation = (K, s) => (abs(K) < 1e-9 ? 1 : K > 0 ? cos(sqrt(K) * s) : Math.cosh(sqrt(-K) * s));
  /** Normal coordinates about O of the point at distance s along the geodesic that leaves the base line at offset b. */
  function normalPoint(K, b, s) {
    if (abs(K) < 1e-7) return [s, b];
    const q = sqrt(abs(K));
    const Y = K > 0 ? cos(q * s) * sin(q * b) : Math.cosh(q * s) * Math.sinh(q * b);
    const Z = K > 0 ? sin(q * s) : Math.sinh(q * s);
    const h = hypot(Y, Z);
    if (h < 1e-12) return [0, 0];
    const rho = (K > 0 ? atan2(h, cos(q * s) * cos(q * b)) : Math.asinh(h)) / q;
    return [rho * Z / h, rho * Y / h];
  }

  // ------------------------------------------------------------------ Schwarzschild in several coordinates
  const rstar = (r) => r + 2 * log(abs(r / 2 - 1));
  /** Kruskal null coordinates U = T − X, V = T + X with UV = (1 − r/2) e^{r/2} and V = e^{v/4}. */
  const kruskalU = (r, V) => (1 - r / 2) * exp(r / 2) / V;
  function radiusOf(UV) {
    if (!(UV < 1)) return 0;
    let a = 0, b = 2;
    while ((1 - b / 2) * exp(b / 2) > UV && b < 1400) b *= 1.5;
    for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if ((1 - m / 2) * exp(m / 2) > UV) a = m; else b = m; }
    return (a + b) / 2;
  }
  /** Ingoing coordinate v along a radial fall from rest at infinity, zero at r = 0; proper time left is (√2/3) r^{3/2}. */
  const rainV = (r) => r - sqrt(2) / 3 * Math.pow(r, 1.5) - 2 * sqrt(2 * r) + 4 * log(1 + sqrt(r / 2));
  const rainR = (tau) => Math.pow(3 * tau / sqrt(2), 2 / 3);

  // ------------------------------------------------------------------ Kerr
  function kerr(chi) {
    const c = clamp(chi, 0, 1);
    const root = sqrt(max(0, 1 - c * c));
    const z1 = 1 + Math.cbrt(1 - c * c) * (Math.cbrt(1 + c) + Math.cbrt(1 - c));
    const z2 = sqrt(3 * c * c + z1 * z1);
    const q = sqrt(max(0, (3 - z1) * (3 + z1 + 2 * z2)));
    const eff = (r) => 1 - sqrt(1 - 2 / (3 * r));
    const pro = 3 + z2 - q, retro = 3 + z2 + q;
    return {
      rp: 1 + root, rm: 1 - root,
      rE: (th) => 1 + sqrt(max(0, 1 - c * c * cos(th) ** 2)),
      isco: [pro, retro],
      photon: [2 * (1 + cos(2 / 3 * Math.acos(-c))), 2 * (1 + cos(2 / 3 * Math.acos(c)))],
      eff: [eff(pro), eff(retro)],
      omegaH: c / (2 * (1 + root)),
      omega: (r, sgn) => sgn / (Math.pow(r, 1.5) + sgn * c),
    };
  }

  // ------------------------------------------------------------------ Friedmann
  function friedmann(Om, OL, Or) {
    const Ok = 1 - Om - OL - Or;
    const q = (a) => ((OL * a * a + Ok) * a + Om) * a + Or; // a² (da/dt)², t in 1/H0
    const acc = (a) => -Om / (2 * a * a) - Or / (a * a * a) + OL * a;
    // turning points: nearest zeros of q on each side of today, on a logarithmic grid
    const zero = (dir) => {
      let a0 = 1;
      for (let i = 1; i <= 3000; i++) {
        const a1 = exp(dir * i * 0.005);
        if (q(a1) <= 0) return MA.num.bisect(q, min(a0, a1), max(a0, a1), 1e-13);
        a0 = a1;
      }
      return null;
    };
    const m = { Om, OL, Or, Ok, q0: Om / 2 + Or - OL, amax: zero(1), amin: zero(-1) };
    if (m.amin !== null && m.amin < 1e-5) m.amin = null;
    const empty = Om <= 1e-12 && Or <= 1e-12;
    if (m.amin !== null) m.start = 'bounce';
    else if (empty && abs(Ok) < 1e-9) m.start = 'eternal';
    else m.start = 'bang';
    m.age = m.start === 'bang' ? MA.num.integrate((x) => (x <= 0 ? 0 : 2 * x * x * x / sqrt(max(1e-14, q(x * x)))), 0, 1, 1e-9) : Infinity;
    m.fate = m.amax !== null ? 'recollapse' : OL > 1e-9 ? 'accelerating' : Ok > 1e-9 ? 'coasting' : 'slowing';
    // time from today to the Big Crunch: twice the way to a_max, a = a_max − y², and once the age
    m.crunch = m.amax === null ? null : 2 * MA.num.integrate((y) => {
      const u = max(y, 1e-6), a = m.amax - u * u;
      return 2 * u * a / sqrt(max(1e-300, q(a)));
    }, 0, sqrt(m.amax - 1), 1e-8 * m.amax) + m.age;
    // where gravity gives way to repulsion: OL a⁴ = Om a/2 + Or
    if (OL > 1e-9 && !empty) {
      let a = 1e-4, b = 1e4;
      for (let i = 0; i < 100; i++) { const c = sqrt(a * b); if (acc(c) < 0) a = c; else b = c; }
      m.aAcc = sqrt(a * b);
    } else m.aAcc = null;
    /** Integrate a″ from today, dir = ±1, until t = tEnd, a > aTop or a → 0. */
    m.run = (dir, tEnd, aTop) => {
      let a = 1, v = dir, t = 0;
      const pts = [[0, 1]];
      for (let i = 0; i < 20000 && t < tEnd; i++) {
        const h = 0.01 * min(1, a / (abs(v) + 1e-9), sqrt(a / (abs(acc(a)) + 1e-9)));
        const k1 = acc(a), a2 = a + h * v / 2, v2 = v + h * k1 / 2, k2 = acc(a2);
        const a3 = a + h * v2 / 2, v3 = v + h * k2 / 2, k3 = acc(a3), a4 = a + h * v3, v4 = v + h * k3;
        const an = a + h * (v + 2 * v2 + 2 * v3 + v4) / 6, vn = v + h * (k1 + 2 * k2 + 2 * k3 + acc(a4)) / 6;
        if (!(an > 2e-3)) { // straight on to a = 0
          pts.push([dir * (t + min(h, a / (abs(v) + 1e-9))), 0]);
          break;
        }
        if (v * vn < 0) { const f = t + h * v / (v - vn); if (m.tTurn === undefined || dir > 0) m[dir > 0 ? 'tTurn' : 'tBounce'] = dir * f; }
        a = an; v = vn; t += h;
        pts.push([dir * t, a]);
        if (a > aTop) break;
      }
      return pts;
    };
    return m;
  }
  /** Boundaries in the plane of densities: below lo(Om) the universe recollapses, above hi(Om) there was no big bang. */
  function densityLimits(Om, Or) {
    const g = (a) => Om * (1 / a - 1) + Or * (1 / (a * a) - 1) + 1;
    let lo = 0, hi = Infinity;
    for (let i = 1; i <= 700; i++) {
      const up = exp(i * 0.012), dn = exp(-i * 0.012);
      lo = max(lo, -g(up) / (up * up - 1));
      hi = min(hi, g(dn) / (1 - dn * dn));
    }
    return [lo, hi];
  }

  MA.relativity = { RF, ellK, ellF, B_CRIT, veff, wlight, particleOrbit, lightRay, sphereLoop, transportRound, separation, normalPoint, rstar, kruskalU, radiusOf, rainV, rainR, kerr, friedmann, densityLimits };

  // ================================================================== drawing helpers

  const INK = 'var(--ink)', INK2 = 'var(--ink-2)', INK3 = 'var(--ink-3)', RULE = 'var(--rule-2)', ACC = 'var(--accent)';
  const S1 = 'var(--series-1)', S2 = 'var(--series-2)', S3 = 'var(--series-3)', S4 = 'var(--series-4)';
  /** The black disc of the hole: ink on a light page, darker than the page on a dark one. */
  const hole = () => (MA.isDark() ? { fill: 'color-mix(in srgb, var(--paper) 30%, black)', color: INK2, fillOpacity: 1, width: 1.4 } : { fill: INK, color: INK, fillOpacity: 1, width: 1 });
  const onTheme = (f) => window.addEventListener('ma:theme', f);
  const COMMA = MA.zh ? '，' : ', ';
  const deg = (rad, d = 1) => MA.fixed(rad * DEG, d) + '°';

  /** SVG text with light markup: *x* italic letter, _{sub}, ^{sup}. */
  function rich(node, str) {
    let shift = 0;
    for (const m of String(str).matchAll(/\*([^*]+)\*|_\{([^}]*)\}|\^\{([^}]*)\}|[^*_^]+/g)) {
      const t = el('tspan');
      let dy = -shift;
      if (m[1] !== undefined) {
        t.textContent = m[1];
        t.setAttribute('style', 'font-family:KaTeX_Math,"Times New Roman",serif;font-style:italic;font-weight:500;font-size:1.14em');
        shift = 0;
      } else if (m[2] !== undefined || m[3] !== undefined) {
        const d = m[2] !== undefined ? 3.5 : -4.5;
        t.textContent = m[2] !== undefined ? m[2] : m[3];
        t.setAttribute('style', 'font-size:.8em');
        dy += d; shift = d;
      } else { t.textContent = m[0]; shift = 0; }
      if (dy) t.setAttribute('dy', dy);
      node.append(t);
    }
    return node;
  }

  /** MA.Plot drawn at one unit per CSS pixel, with ticks on the frame and axis titles outside the curves. */
  class Frame extends MA.Plot {
    constructor(parent, o) {
      super(parent, Object.assign({ grid: false, axes: false, ticks: false, pad: o.bare ? [6, 6, 6, 6] : [26, 14, 38, 44] }, o));
    }
    resize(W, H) {
      this.W = max(120, W); this.H = max(100, H);
      this.svg.setAttribute('viewBox', `0 0 ${this.W} ${this.H}`);
    }
    view(x, y) { this.setView(x, y); (this.handles || []).forEach((h) => h.redraw()); }
    drawFrame() {
      const g = this.layers.grid, ax = this.layers.axes;
      g.replaceChildren(); ax.replaceChildren();
      if (this.o.bare) return;
      const L = this.pl, R = this.W - this.pr, T = this.pt, B = this.H - this.pb;
      const xt = MA.ticks(this.x0, this.x1, max(3, Math.round((R - L) / 62)));
      const yt = MA.ticks(this.y0, this.y1, max(3, Math.round((B - T) / 48)));
      const grid = el('g', { class: 'grid' }), axis = el('g', { class: 'axis' }), tick = el('g', { class: 'tick' });
      const lab = (v, step) => (abs(v) < 1e-12 ? '0' : MA.fmt(+v.toFixed(max(0, -Math.floor(Math.log10(step)) + 1)), 6));
      xt.values.forEach((v) => {
        const x = this.X(v);
        if (x < L - 0.5 || x > R + 0.5) return;
        grid.append(el('line', { x1: x, x2: x, y1: T, y2: B }));
        tick.append(el('text', { x, y: B + 15, 'text-anchor': 'middle', text: lab(v, xt.step) }));
      });
      yt.values.forEach((v) => {
        const y = this.Y(v);
        if (y < T - 0.5 || y > B + 0.5) return;
        grid.append(el('line', { x1: L, x2: R, y1: y, y2: y }));
        tick.append(el('text', { x: L - 7, y: y + 4, 'text-anchor': 'end', text: lab(v, yt.step) }));
      });
      axis.append(el('line', { x1: L, x2: R, y1: B, y2: B }), el('line', { x1: L, x2: L, y1: T, y2: B }));
      if (this.y0 < 0 && this.y1 > 0 && !this.o.noZero) axis.append(el('line', { x1: L, x2: R, y1: this.Y(0), y2: this.Y(0) }));
      if (this.x0 < 0 && this.x1 > 0 && !this.o.noZero) axis.append(el('line', { x1: this.X(0), x2: this.X(0), y1: T, y2: B }));
      g.append(grid);
      ax.append(axis, tick);
      const title = (x, y, anchor, s) => ax.append(rich(el('text', { class: 'lbl', x, y, 'text-anchor': anchor, style: 'fill:var(--ink-2)' }), s));
      if (this.o.xTitle) title(R, this.H - 6, 'end', this.o.xTitle);
      if (this.o.yTitle) title(8, 15, 'start', this.o.yTitle);
    }
    /** Label with markup at a data point. */
    say(x, y, str, o = {}) {
      const e = el('text', { class: 'lbl', x: this.X(x) + (o.dx || 0), y: this.Y(y) + (o.dy || 0), 'text-anchor': o.anchor || 'start',
        style: 'fill:' + (o.color || INK2) + (o.size ? ';font-size:' + o.size + 'px' : '') });
      rich(e, str);
      this.layers[o.layer || 'labels'].append(e);
      return e;
    }
    /** Path given in pixels. */
    raw(d, style, layer = 'curves') {
      const e = el('path', { d, style });
      this.layers[layer].append(e);
      return e;
    }
    px(p) { return [this.X(p[0]), this.Y(p[1])]; }
    /** Horizontal scale bar in the lower left corner. */
    scale(len, label) {
      const x = 14, y = this.H - 14, w = len * this.sx;
      this.raw(`M${x},${y - 4}V${y}H${x + w}V${y - 4}`, 'fill:none;stroke:var(--ink-3);stroke-width:1.4', 'labels');
      this.layers.labels.append(rich(el('text', { class: 'lbl', x: x + w + 7, y: y + 1, style: 'fill:var(--ink-3);font-size:11px' }), label));
    }
  }

  const polyline = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(2) + ',' + p[1].toFixed(2)).join('');

  /** A zigzag (the usual sign for a singularity) along a line of data points. */
  function zigzag(P, pts, o = {}) {
    const q = pts.filter((p) => p && fin(p[0]) && fin(p[1])).map((p) => P.px(p));
    if (q.length < 2) return;
    const step = o.step || 5, amp = o.amp || 3.2;
    const out = [q[0]];
    let need = step, side = 1;
    for (let i = 1; i < q.length; i++) {
      let [x, y] = q[i - 1];
      let dx = q[i][0] - x, dy = q[i][1] - y, l = hypot(dx, dy);
      if (!(l > 0) || l > 1e4) continue;
      dx /= l; dy /= l;
      while (l >= need) {
        x += dx * need; y += dy * need; l -= need; need = step;
        out.push([x - dy * amp * side, y + dx * amp * side]);
        side = -side;
      }
      need -= l;
    }
    out.push(q[q.length - 1]);
    P.raw(polyline(out), `fill:none;stroke:${o.color || INK};stroke-width:${o.width || 1.6};stroke-linejoin:round`, o.layer || 'marks');
  }

  /**
   * Panels next to each other, or stacked when the figure is narrow. defs: [{title, plot, height(w, stacked), share}].
   * Each plot is redrawn at the true pixel size, so text keeps its size on every screen.
   */
  function panels(stage, defs, redraw, breakAt = 540) {
    const box = el('div', { style: { display: 'grid' } });
    stage.append(box);
    const cells = defs.map((d) => {
      const cell = el('div', { style: { minWidth: '0', background: 'var(--plot-bg)' } });
      const head = el('div', { text: d.title || '', style: { padding: '11px 14px 3px', fontSize: '0.8125rem', fontWeight: '600', color: 'var(--ink-2)', lineHeight: '1.35' } });
      if (d.title !== undefined) cell.append(head);
      box.append(cell);
      return { cell, head, P: new Frame(cell, d.plot) };
    });
    const sum = defs.reduce((a, d) => a + (d.share || 1), 0);
    let last = 0;
    const fit = () => {
      const w = Math.round(box.clientWidth || stage.clientWidth || last || 640);
      const stacked = defs.length > 1 && w < breakAt;
      box.style.gridTemplateColumns = stacked ? 'minmax(0,1fr)' : defs.map((d) => `minmax(0,${d.share || 1}fr)`).join(' ');
      cells.forEach((c, i) => {
        const cw = stacked ? w : Math.floor(w * (defs[i].share || 1) / sum);
        c.P.resize(cw, Math.round(defs[i].height(cw, stacked, w)));
        c.cell.style.borderLeft = !stacked && i ? '1px solid var(--rule)' : '0';
        c.cell.style.borderTop = stacked && i ? '1px solid var(--rule)' : '0';
      });
      last = w;
    };
    fit();
    if ('ResizeObserver' in window) {
      new ResizeObserver(() => { const w = Math.round(box.clientWidth); if (w > 0 && w !== last) { fit(); redraw(); } }).observe(box);
    }
    return { plots: cells.map((c) => c.P), heads: cells.map((c) => c.head), fit };
  }
  const evenHeight = (lo = 270, hi = 380, ratio = 0.86) => (w) => clamp(w * ratio, lo, hi);

  /** Legend in its own box; items may have dash: true or zig: true. */
  function legendBox(stage) {
    const box = el('div');
    stage.append(box);
    return (items) => {
      box.replaceChildren();
      const lg = MA.ui.legend(box, items);
      lg.style.paddingBottom = '8px';
      Array.from(lg.children).forEach((k, i) => {
        const ln = k.querySelector('.ln');
        if (!ln) return;
        const it = items[i];
        if (it.dash) { ln.style.background = `repeating-linear-gradient(90deg, ${it.color} 0 5px, transparent 5px 8px)`; ln.style.width = '21px'; }
        if (it.dot) { ln.style.width = ln.style.height = '9px'; ln.style.borderRadius = '50%'; if (it.dot === 'hollow') { ln.style.background = 'transparent'; ln.style.boxShadow = `inset 0 0 0 2px ${it.color}`; } }
        if (it.zig) {
          ln.style.height = '8px'; ln.style.width = '22px';
          ln.style.background = `linear-gradient(135deg, transparent 45%, ${it.color} 45% 60%, transparent 60%) 0 0/8px 8px, linear-gradient(45deg, transparent 45%, ${it.color} 45% 60%, transparent 60%) 4px 0/8px 8px`;
        }
      });
    };
  }

  /** Play/pause button. step(dt) returns false when the motion has ended. Stops when the figure leaves the screen. */
  function player(stage, bar, info, step) {
    let on = false;
    const anim = MA.anim((dt) => { if (step(dt) === false) { set(false); return false; } return true; });
    const b = MA.ui.button(bar, { label: MA.t('Play'), primary: true, onClick: () => set(!on) });
    function set(v) {
      if (v === on) return;
      on = v;
      b.textContent = on ? MA.t('Pause') : MA.t('Play');
      if (info) info.el.setAttribute('aria-live', on ? 'off' : 'polite');
      if (on) anim.play(); else anim.stop();
    }
    if ('IntersectionObserver' in window) new IntersectionObserver((en) => { if (on && !en[en.length - 1].isIntersecting) set(false); }).observe(stage);
    return { stop: () => set(false), play: () => set(true), get on() { return on; }, el: b };
  }
  const show = (ctl, v) => { (ctl.el || ctl).style.display = v ? '' : 'none'; };

  // ================================================================== grorbit
  MA.widget('grorbit', (stage, cfg) => {
    MA.ui.title(stage, cfg.title);
    let mode = C.str(cfg.mode, 'particle').toLowerCase() === 'light' ? 'light' : 'particle';
    let L = clamp(abs(C.num(cfg.L, 4.2)), 0, 200);
    let r0 = clamp(abs(C.num(cfg.r, 14)), 2.1, 1e4);
    let b = clamp(abs(C.num(cfg.b, 5.6)), 0, 1e4);
    let orbit = null, clock = 0, k = 0;

    const ui = panels(stage, [
      { title: MA.t('Effective potential'), height: evenHeight(), plot: { x: [0, 1], y: [0, 1], xTitle: '*r* / (*GM*/*c*²)', yTitle: ' ', label: MA.t('Effective potential against radius') } },
      { title: MA.t('The orbit seen from above'), height: evenHeight(), plot: { bare: true, equal: true, x: [-1, 1], y: [-1, 1], label: MA.t('Orbit around the black hole') } },
    ], () => draw());
    const [V, O] = ui.plots;
    const legend = legendBox(stage);
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);

    MA.ui.seg(bar, { label: '', options: [['particle', MA.t('Particle')], ['light', MA.t('Light')]], value: mode, onChange: (v) => { mode = v; restart(); } });
    const sL = MA.ui.slider(bar, { label: 'L', tex: true, min: 0, max: max(8, Math.ceil(L)), step: 0.01, value: L, fmt: (v) => v.toFixed(2), onInput: (v) => { L = v; restart(); } });
    const sR = MA.ui.slider(bar, { label: 'r', tex: true, min: 2.1, max: max(40, Math.ceil(r0)), step: 0.1, value: r0, fmt: (v) => v.toFixed(1), onInput: (v) => { r0 = v; restart(); } });
    const sB = MA.ui.slider(bar, { label: 'b', tex: true, min: 0, max: max(12, Math.ceil(b)), step: 0.01, value: b, fmt: (v) => v.toFixed(2), onInput: (v) => { b = v; restart(); } });
    const play = player(stage, bar, info, (dt) => {
      const end = orbit.path[orbit.path.length - 1][2];
      clock += dt * (orbit.period ? orbit.period / 4.5 : end / 5);
      if (clock > end) clock = orbit.period ? clock % orbit.period : 0;
      mark();
    });
    let dragging = false;
    const grab = V.handle(1, 1, {
      color: S2, label: MA.t('Starting radius'), step: 0.1,
      constrain: (x) => { const r = clamp(x, 2.1, V.x1); return [r, clamp(veff(r, L), V.y0, V.y1)]; },
      onDrag: (x) => { r0 = x; sR.set(min(x, +sR.input.max)); dragging = true; restart(); dragging = false; },
    });

    function restart() { clock = 0; k = 0; draw(); }

    function drawPotential() {
      const light = mode === 'light';
      const f = light ? wlight : (r) => veff(r, L);
      const level = light ? 1 / (b * b) : orbit.eps;
      if (!dragging) {
        let x1, y0, y1;
        if (light) {
          x1 = max(12, 1.5 * (orbit.rmin || 0));
          y0 = -0.004; y1 = min(0.12, 1.3 * max(1 / 27, level));
        } else {
          x1 = min(max(20, 1.25 * r0, orbit.kind === 'bound' ? 1.15 * orbit.ra : 0), max(60, 6 * r0));
          const rt = L * L > 12 ? L * L / 2 * (1 + sqrt(1 - 12 / (L * L))) : null;
          const ri = L * L > 12 ? L * L / 2 * (1 - sqrt(1 - 12 / (L * L))) : null;
          const low = min(orbit.eps, rt !== null && rt < x1 ? veff(rt, L) : veff(x1, L), -0.02);
          y0 = 1.7 * low;
          y1 = max(0.03, 1.35 * orbit.eps, ri !== null ? min(1.3 * veff(ri, L), -5 * y0) : 0);
        }
        V.o.yTitle = light ? '(1 − 2/*r*)/*r*²' : '*V*_{eff} / *c*²';
        V.view([0, x1], [y0, y1]);
      }
      V.clear();
      V.rect(V.x0, V.y0, 2 - V.x0, V.y1 - V.y0, { fill: INK, fillOpacity: 0.1, stroke: 'none' });
      V.line(2, V.y0, 2, V.y1, { color: INK, width: 1.6 });
      V.line(3, V.y0, 3, V.y1, { color: S4, width: 1.3, dash: '4 4' });
      if (!light) V.line(6, V.y0, 6, V.y1, { color: S3, width: 1.3, dash: '4 4' });
      const pts = [];
      for (let i = 0; i <= 500; i++) { const r = 1.6 * Math.pow(V.x1 / 1.6, i / 500); pts.push([r, clamp(f(r), V.y0 - 1, V.y1 + 1)]); }
      V.path(pts, { color: S1, width: 2.4 });
      // the energy, solid where the motion is allowed
      const lo = light ? (orbit.kind === 'captured' ? 2 : orbit.rmin) : orbit.kind === 'plunge' ? 2 : orbit.rp;
      const hi = light ? V.x1 : orbit.kind === 'plunge' ? r0 : orbit.kind === 'escape' ? V.x1 : orbit.ra;
      if (level < V.y1) {
        V.line(V.x0, level, V.x1, level, { color: S2, width: 1.2, dash: '3 4', opacity: 0.8 });
        V.line(lo, level, hi, level, { color: S2, width: 2.6 });
        if (light && orbit.rmin) V.dot(orbit.rmin, level, { color: S2, hollow: true, r: 4.5 });
        if (!light && orbit.kind === 'bound') V.dot(abs(orbit.ra - r0) < abs(orbit.rp - r0) ? orbit.rp : orbit.ra, level, { color: S2, hollow: true, r: 4.5 });
        const above = f(0.88 * V.x1) > level;
        V.say(V.x1, level, light ? '1/*b*²' : MA.t('energy'), { anchor: 'end', dx: -4, dy: above ? 16 : -7, color: S2 });
      } else {
        V.say((V.x0 + V.x1) / 2, V.y1, light ? '1/*b*² = ' + (b > 0 ? MA.fmt(level, 3) : '∞') + ' ↑' : MA.t('energy') + ' ↑', { anchor: 'middle', dy: 16, color: S2 });
      }
      grab.el.style.display = light ? 'none' : '';
      if (!light) grab.set(r0, clamp(orbit.eps, V.y0, V.y1));
    }

    function drawOrbit() {
      const light = mode === 'light';
      let R;
      if (light) R = max(11, 1.55 * b, 1.4 * (orbit.rmin || 0));
      else if (orbit.kind === 'escape') R = max(16, 3 * r0);
      else if (orbit.kind === 'bound') R = min(1.12 * orbit.ra, max(12 * orbit.rp, 60));
      else R = max(8, 1.15 * r0);
      O.view([-R, R], [-R, R]);
      O.clear();
      if (light) {
        O.line(-9 * R, b, 9 * R, b, { color: INK3, width: 1.2, dash: '4 5' });
        // everything between the two critical rays, which wind on to the photon sphere, is captured
        const edge = [];
        for (const [r, f] of lightRay(B_CRIT, 1.5 * R).path) { if (f < PI / 2) break; edge.push([r * cos(f), r * sin(f)]); }
        O.poly(edge.concat(edge.slice().reverse().map(([x, y]) => [x, -y])), { fill: S2, fillOpacity: 0.12 });
      }
      O.circle(0, 0, 3, { color: S4, width: 1.3, dash: '4 4' });
      if (!light) O.circle(0, 0, 6, { color: S3, width: 1.3, dash: '4 4' });
      O.path(orbit.path.map(([r, f]) => [r * cos(f), r * sin(f)]), { color: S1, width: orbit.kind === 'bound' ? 1.7 : 2.2 });
      if (orbit.kind === 'bound') {
        for (let i = 1; i < orbit.path.length - 1; i++) {
          const [r, f] = orbit.path[i];
          if (r < orbit.path[i - 1][0] && r <= orbit.path[i + 1][0] && orbit.ra > 1.02 * orbit.rp) O.dot(r * cos(f), r * sin(f), { color: S1, hollow: true, r: 3 });
        }
      }
      O.circle(0, 0, 2, hole());
      const u = MA.niceStep(R / 3);
      O.scale(u, MA.fmt(u, 3) + ' *GM*/*c*²');
    }

    /** The moving point in both pictures. */
    function mark() {
      const P = orbit.path;
      if (P[k][2] > clock) k = 0;
      while (k < P.length - 2 && P[k + 1][2] < clock) k++;
      const p = P[k], q = P[min(k + 1, P.length - 1)];
      const f = q[2] > p[2] ? clamp((clock - p[2]) / (q[2] - p[2]), 0, 1) : 0;
      const r = p[0] + f * (q[0] - p[0]), a = p[1] + f * (q[1] - p[1]);
      V.clear('top'); O.clear('top');
      const level = mode === 'light' ? 1 / (b * b) : orbit.eps;
      if (level < V.y1) V.dot(r, level, { color: S2, r: 5, layer: 'top' });
      O.dot(r * cos(a), r * sin(a), { color: S2, r: 6, layer: 'top' });
    }

    function report() {
      const kv = MA.ui.kv, len = (v) => MA.fmt(v, 4) + ' GM/c²';
      if (mode === 'light') {
        const what = { deflected: MA.t('Deflected'), captured: MA.t('Captured by the black hole'), whirl: MA.t('Winds for ever on to the photon sphere') }[orbit.kind];
        info.set(el('b', { text: what }), kv('b =', len(b), true), kv('b_c = 3\\sqrt3 =', '5.196 GM/c²'),
          orbit.rmin ? kv('r_{\\min} =', len(orbit.rmin)) : null,
          orbit.kind === 'deflected' ? kv(MA.t('deflection'), deg(orbit.deflection, orbit.deflection < 0.1 ? 3 : 1)) : null,
          orbit.kind === 'deflected' ? kv('4GM/(c^2b) =', deg(4 / b, 4 / b < 0.1 ? 3 : 1)) : null);
        return;
      }
      const what = {
        bound: MA.t('Bound orbit'), plunge: MA.t('Falls into the black hole'), escape: MA.t('Escapes to infinity'),
        stable: MA.t('Stable circular orbit'), unstable: MA.t('Unstable circular orbit'), isco: MA.t('Innermost stable circular orbit'),
      }[orbit.kind];
      const parts = [el('b', { text: what }), kv('e =', MA.fmt(orbit.e, 5), true)];
      if (orbit.kind === 'bound') {
        parts.push(kv('r_{\\min} =', len(orbit.rp)), kv('r_{\\max} =', len(orbit.ra)),
          kv(MA.t('periapsis advance per orbit'), deg(orbit.advance)), kv('6\\pi GM/(c^2p) =', deg(orbit.first)));
      } else if (orbit.kind === 'stable') {
        parts.push(kv(MA.t('periapsis advance of a small disturbance'), deg(orbit.advance)));
      } else if (orbit.kind === 'plunge') {
        parts.push(kv(MA.t('proper time to the horizon'), MA.fmt(orbit.tau, 4) + ' GM/c³'), kv(MA.t('turns'), MA.fmt(orbit.turns, 3)));
      } else if (orbit.kind === 'escape') {
        parts.push(kv('r_{\\min} =', len(orbit.rp)), kv('v_\\infty/c =', MA.fmt(orbit.vinf, 3)));
      }
      info.set(...parts);
    }

    function draw() {
      const light = mode === 'light';
      orbit = light ? lightRay(b, 1.45 * max(11, 1.55 * b)) : particleOrbit(L, r0);
      show(sL, !light); show(sR, !light); show(sB, light);
      ui.heads[0].textContent = light ? MA.t('Potential barrier for light') : MA.t('Effective potential');
      ui.heads[1].textContent = light ? MA.t('The path of the light ray') : MA.t('The orbit seen from above');
      legend([
        { label: MA.t('horizon') + COMMA + '$r = 2$', color: INK },
        { label: MA.t('photon sphere') + COMMA + '$r = 3$', color: S4, dash: true },
        light ? { label: MA.t('undeflected path'), color: INK3, dash: true } : { label: MA.t('innermost stable circular orbit') + COMMA + '$r = 6$', color: S3, dash: true },
        light ? { label: MA.t('captured if') + ' $b < 3\\sqrt3$', color: S2, swatch: true } : null,
      ].filter(Boolean));
      drawPotential(); drawOrbit(); mark(); report();
    }
    onTheme(draw);
    draw();
  });

  // ================================================================== transport
  MA.widget('transport', (stage, cfg) => {
    MA.ui.title(stage, cfg.title);
    let kind = C.str(cfg.loop, 'latitude').toLowerCase() === 'triangle' ? 'triangle' : 'latitude';
    let theta = clamp(C.num(cfg.theta, 50), 1, 179), phi = clamp(C.num(cfg.phi, 90), 1, 359);
    let at = 0.35;
    let az = 0.7, elev = 0.55, D = null;

    const ui = panels(stage, [
      { title: MA.t('On the sphere (drag to turn it)'), height: evenHeight(270, 390, 0.9), plot: { bare: true, equal: true, x: [-1.2, 1.2], y: [-1.2, 1.2], label: MA.t('Sphere with a loop and a transported vector') } },
      { title: MA.t('The same loop rolled out on a flat sheet'), height: evenHeight(270, 390, 0.9), plot: { bare: true, equal: true, pad: [20, 20, 20, 20], x: [-1, 1], y: [-1, 1], label: MA.t('The loop developed on a plane') } },
    ], () => draw());
    const [P, F] = ui.plots;
    const legend = legendBox(stage);
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    MA.ui.seg(bar, { label: '', options: [['latitude', MA.t('Circle of latitude')], ['triangle', MA.t('Triangle')]], value: kind, onChange: (v) => { kind = v; compute(); face(); draw(); } });
    const sT = MA.ui.slider(bar, { label: 'θ', min: 1, max: 179, step: 1, value: theta, fmt: (v) => Math.round(v) + '°', onInput: (v) => { theta = v; compute(); draw(); } });
    const sP = MA.ui.slider(bar, { label: 'φ', min: 1, max: 359, step: 1, value: phi, fmt: (v) => Math.round(v) + '°', onInput: (v) => { phi = v; compute(); draw(); } });
    const sA = MA.ui.slider(bar, { label: MA.t('along the loop'), min: 0, max: 1, step: 0.002, value: at, fmt: (v) => Math.round(v * 100) + '%', onInput: (v) => { at = v; draw(); } });
    sA.el.style.flexBasis = '260px'; // keeps the value clear of the button on a phone
    player(stage, bar, info, (dt) => { at += dt / 7; if (at > 1) at = 0; sA.set(at); draw(); });

    function face() { az = kind === 'triangle' ? min(phi, 180) / 2 / DEG : 0.7; elev = kind === 'triangle' ? 0.6 : 0.55; }
    function compute() {
      const loop = sphereLoop(kind, theta / DEG, phi / DEG);
      const first = loop.segs[0];
      const d = first.d(0), T = d.map((q) => q / hypot(...d)), left = cross3(first.n(0), T);
      // start pointing north on the circle, and at 30° to the path on the triangle
      const V0 = kind === 'latitude' ? left : lin3(T, cos(PI / 6), left, -sin(PI / 6));
      D = transportRound(loop, V0);
      D.solid = loop.solid;
      // the track on a flat sheet: same length, same bending to the left; corners turn by 90°
      let head = kind === 'latitude' ? 0 : PI / 2, x = 0, y = 0;
      D.sheet = D.samples.map((q, i) => {
        const prev = D.samples[i - 1];
        if (prev) {
          const ds = (q.s - prev.s) * D.total;
          if (q.seg !== prev.seg) head += PI / 2;
          const bend = kind === 'latitude' ? ds / tan(theta / DEG) : 0;
          x += ds * cos(head + bend / 2); y += ds * sin(head + bend / 2);
          head += bend;
        }
        const lft = cross3(q.n, q.T);
        return { x, y, dir: head + atan2(dot3(q.V, lft), dot3(q.V, q.T)) };
      });
    }

    const cam = () => {
      const d = [cos(elev) * cos(az), cos(elev) * sin(az), sin(elev)];
      const right = [-sin(az), cos(az), 0];
      const up = cross3(d, right);
      return (p) => [dot3(p, right), dot3(p, up), dot3(p, d)];
    };
    /** Curve on the sphere, front part solid, back part faint. */
    function onSphere(pts, o) {
      const front = [], back = [];
      pts.forEach((p) => { const f = p[2] >= -1e-6; front.push(f ? p : null); back.push(f ? null : p); });
      P.path(front, o);
      P.path(back, Object.assign({}, o, { opacity: (o.opacity || 1) * 0.35, dash: o.dash || '3 4' }));
    }
    function arrow(proj, n, v, o) {
      const l = o.len || 0.36;
      const a = proj(n), b = proj(lin3(n, 1, v, l));
      const back = a[2] < -0.02;
      if (hypot(b[0] - a[0], b[1] - a[1]) < 0.02) return;
      P.arrow(a[0], a[1], b[0], b[1], { color: o.color, width: o.width || 1.8, dash: o.dash, opacity: (o.opacity || 1) * (back ? 0.3 : 1), layer: o.layer || 'marks' });
    }

    function drawSphere() {
      const proj = cam();
      P.view([-1.24, 1.24], [-1.24, 1.24]);
      P.clear();
      const shade = document.createElementNS('http://www.w3.org/2000/svg', 'radialGradient');
      shade.setAttribute('id', P.uid + '-ball'); shade.setAttribute('cx', '38%'); shade.setAttribute('cy', '32%'); shade.setAttribute('r', '75%');
      (MA.isDark() ? [[0, 0.17], [0.55, 0.06], [1, 0]] : [[0, 0], [0.55, 0.05], [1, 0.2]]).forEach(([at0, op]) => shade.append(el('stop', { offset: at0, style: 'stop-color:var(--ink);stop-opacity:' + op })));
      const old = P.defs.querySelector('radialGradient');
      if (old) old.replaceWith(shade); else P.defs.append(shade);
      P.circle(0, 0, 1, { color: INK3, width: 1.4, layer: 'fill', fill: `url(#${P.uid}-ball)`, fillOpacity: 1 });
      // enclosed region: cells facing us, as one path so that no seams show
      const cells = [];
      const limb = (p) => { if (p[2] >= 0) return p; const h = hypot(p[0], p[1]) || 1; return [p[0] / h, p[1] / h, 0]; };
      const th1 = kind === 'latitude' ? theta / DEG : PI / 2, ph1 = kind === 'latitude' ? 2 * PI : phi / DEG;
      const na = max(2, Math.ceil(th1 * DEG / 5)), nb = max(2, Math.ceil(ph1 * DEG / 5));
      for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) {
        const q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([s, t]) => proj(sph(th1 * s / na, ph1 * t / nb)));
        if (q.every((p) => p[2] < 0)) continue;
        cells.push(polyline(q.map((p) => P.px(limb(p)))) + 'Z');
      }
      P.raw(cells.join(''), 'fill:var(--series-1);fill-opacity:.2;stroke:none', 'fill');
      const arc = (f, n) => Array.from({ length: n + 1 }, (_, i) => proj(f(i / n)));
      for (let i = 0; i < 6; i++) onSphere(arc((t) => sph(2 * PI * t, PI * i / 6), 72), { color: RULE, width: 0.8 });
      for (let i = 1; i < 6; i++) onSphere(arc((t) => sph(PI * i / 6, 2 * PI * t), 72), { color: RULE, width: 0.8 });
      onSphere(D.samples.map((q) => proj(q.n)), { color: INK, width: 2 });

      const S = D.samples, last = S[S.length - 1];
      stations().forEach((i) => arrow(proj, S[i].n, S[i].V, { color: S1, width: 1.5, opacity: 0.75, len: 0.3 }));
      arrow(proj, S[0].n, S[0].V, { color: S3, width: 2.6 });
      arrow(proj, last.n, last.V, { color: S2, width: 2.6 });
      if (D.turn > 0.03 && D.turn < 2 * PI - 0.03) {
        const side = cross3(S[0].n, S[0].V);
        const pts = Array.from({ length: 41 }, (_, i) => { const a = D.turn * i / 40; return proj(lin3(S[0].n, 1, lin3(S[0].V, cos(a), side, sin(a)), 0.17)); });
        P.path(pts, { color: S2, width: 1.6, layer: 'marks', opacity: pts[0][2] < 0 ? 0.3 : 1 });
      }
      const m = S[index(at)], c = proj(m.n);
      arrow(proj, m.n, m.V, { color: ACC, width: 3, layer: 'top' });
      const dot = P.dot(c[0], c[1], { color: ACC, r: 5, layer: 'top' });
      if (c[2] < 0) dot.style.opacity = 0.35;
    }
    const index = (s) => { let a = 0, b = D.samples.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (D.samples[m].s < s) a = m; else b = m; } return s >= 1 ? D.samples.length - 1 : a; };
    function stations() {
      const n = kind === 'latitude' ? 12 : 10;
      return Array.from({ length: n - 1 }, (_, i) => index((i + 1) / n));
    }

    function drawSheet() {
      const T = D.sheet, xs = T.map((q) => q.x), ys = T.map((q) => q.y);
      const span0 = max(max(...xs) - min(...xs), max(...ys) - min(...ys), 1e-6);
      const len = 0.17 * span0;
      const lo = [min(...xs) - len, min(...ys) - len], hi = [max(...xs) + len, max(...ys) + len];
      F.view([lo[0], hi[0]], [lo[1], hi[1]]);
      F.clear();
      const tip = (q, a, l, o) => F.arrow(q.x, q.y, q.x + l * cos(a), q.y + l * sin(a), o);
      F.path(T.map((q) => [q.x, q.y]), { color: INK, width: 2 });
      stations().forEach((i) => tip(T[i], T[i].dir, len * 0.8, { color: S1, width: 1.5, opacity: 0.75 }));
      const a = T[0], z = T[T.length - 1];
      tip(a, a.dir, len, { color: S3, width: 2.6 });
      tip(z, z.dir - D.turn, len, { color: S3, width: 2, dash: '4 3' });
      tip(z, z.dir, len, { color: S2, width: 2.6 });
      if (D.turn > 0.03) F.path(Array.from({ length: 41 }, (_, i) => { const f = z.dir - D.turn + D.turn * i / 40; return [z.x + 0.5 * len * cos(f), z.y + 0.5 * len * sin(f)]; }), { color: S2, width: 1.6, layer: 'marks' });
      const m = T[index(at)];
      tip(m, m.dir, len, { color: ACC, width: 3, layer: 'top' });
      F.dot(m.x, m.y, { color: ACC, r: 5, layer: 'top' });
    }

    function draw() {
      show(sT, kind === 'latitude'); show(sP, kind === 'triangle');
      drawSphere(); drawSheet();
      const solid = D.solid * DEG, over = solid >= 360 - 1e-9;
      info.set(
        MA.ui.kv(MA.t('turned by'), MA.fixed(D.turn * DEG, 1) + '°'),
        MA.ui.kv(MA.t('solid angle enclosed'), MA.fixed(solid, 1) + '°' + (over ? ' = 360° + ' + MA.fixed(solid - 360, 1) + '°' : '') + ' = ' + MA.fmt(D.solid, 4) + ' sr'),
        { tex: kind === 'latitude' ? '\\Omega = 2\\pi(1 - \\cos\\theta)' : '\\Omega = \\phi' });
    }
    legend([
      { label: MA.t('at the start'), color: S3 },
      { label: MA.t('on the way'), color: S1 },
      { label: MA.t('after one round'), color: S2 },
      { label: MA.t('movable point'), color: ACC, dot: true },
    ]);
    // turn the sphere by dragging or with the arrow keys
    let grab = null;
    P.svg.style.cursor = 'grab';
    P.svg.setAttribute('tabindex', '0');
    P.svg.addEventListener('pointerdown', (e) => { P.svg.style.outline = 'none'; grab = [e.clientX, e.clientY]; P.svg.setPointerCapture(e.pointerId); P.svg.style.cursor = 'grabbing'; });
    P.svg.addEventListener('pointermove', (e) => {
      if (!grab) return;
      az -= (e.clientX - grab[0]) * 0.009; elev = clamp(elev + (e.clientY - grab[1]) * 0.009, -1.55, 1.55);
      grab = [e.clientX, e.clientY];
      drawSphere();
    });
    const drop = () => { grab = null; P.svg.style.cursor = 'grab'; };
    P.svg.addEventListener('pointerup', drop); P.svg.addEventListener('pointercancel', drop);
    P.svg.addEventListener('keydown', (e) => {
      const d = { ArrowLeft: [0.1, 0], ArrowRight: [-0.1, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.key];
      if (!d) return;
      e.preventDefault();
      P.svg.style.outline = '';
      az += d[0]; elev = clamp(elev + d[1], -1.55, 1.55);
      drawSphere();
    });
    onTheme(drawSphere);
    compute(); face(); draw();
  });

  // ================================================================== deviation
  MA.widget('deviation', (stage, cfg) => {
    MA.ui.title(stage, cfg.title);
    let K = clamp(C.num(cfg.K, 0.5), -9, 9);
    const S = 4;
    let s = 1.5;
    const KM = max(1, abs(K));
    const ui = panels(stage, [
      { title: MA.t('The geodesics on a map (distances from O are true)'), height: evenHeight(270, 380, 0.86), plot: { bare: true, equal: true, x: [-0.4, S], y: [-1, 1], label: MA.t('Neighbouring geodesics leaving a line at right angles') } },
      { title: MA.t('Separation of two neighbours'), height: evenHeight(270, 380, 0.86), plot: { x: [0, S], y: [-1.2, 3.2], xTitle: '*s*', yTitle: 'ξ(*s*) / ξ(0)', label: MA.t('Separation against distance') } },
    ], () => draw());
    const [M, G] = ui.plots;
    const legend = legendBox(stage);
    const bar = MA.ui.bar(stage);
    MA.ui.slider(bar, { label: 'K', tex: true, min: -KM, max: KM, step: 0.01, value: K, fmt: (v) => MA.fixed(v, 2), onInput: (v) => { K = v; draw(); } });
    MA.ui.slider(bar, { label: 's', tex: true, min: 0, max: S, step: 0.01, value: s, fmt: (v) => v.toFixed(2), onInput: (v) => { s = v; draw(); } });
    const info = MA.ui.info(stage);
    legend([
      { label: MA.t('a pair of neighbours'), color: S1 },
      { label: MA.t('other geodesics'), color: INK3 },
      { label: MA.t('their separation'), color: S2 },
      { label: MA.t('where they cross'), color: S2, dot: 'hollow' },
      { label: MA.t('flat space') + COMMA + '$K = 0$', color: INK3, dash: true },
    ]);

    /** Small picture of the surface near O: z = −(κ₁x² + κ₂y²)/2 with κ₁κ₂ = K. */
    function glyph() {
      const q = clamp(sqrt(abs(K)), 0, 1.6), sg = Math.sign(K) || 0;
      const cx = 56, cy = 44, u = 27;
      const at = (x, y) => { const z = -0.42 * q * (sg * x * x + y * y); return [cx + u * (x * 0.86 - y * 0.62), cy + u * (x * 0.3 + y * 0.36) - u * (z + 0.2 * q * (1 + sg))]; };
      let d = '';
      for (let i = -3; i <= 3; i++) {
        const a = [], b = [];
        for (let j = -12; j <= 12; j++) { a.push(at(i / 3, j / 12)); b.push(at(j / 12, i / 3)); }
        d += polyline(a) + polyline(b);
      }
      const rim = [];
      for (let j = -12; j <= 12; j++) rim.push(at(-1, j / 12));
      for (let j = -12; j <= 12; j++) rim.push(at(j / 12, 1));
      for (let j = 12; j >= -12; j--) rim.push(at(1, j / 12));
      for (let j = 12; j >= -12; j--) rim.push(at(j / 12, -1));
      M.raw(polyline(rim) + 'Z', 'fill:var(--series-1);fill-opacity:.12;stroke:none', 'fill');
      M.raw(d, 'fill:none;stroke:var(--series-1);stroke-width:.9;stroke-opacity:.75', 'fill');
    }

    function draw() {
      const q = sqrt(abs(K));
      const cross = K > 1e-9 ? PI / (2 * q) : null;
      const reach = K > 0 ? min(S, 0.78 * PI / q) : S; // stop before the far side of the sphere
      // map
      const far = K > 1 ? S / q : S, w = far * 1.0875, half = w * (M.H - 12) / (M.W - 12) / 2;
      M.view([-0.0875 * far, far], [-half, half]);
      M.clear();
      const line = (b, o) => { const pts = []; for (let i = 0; i <= 140; i++) pts.push(normalPoint(K, b, reach * i / 140)); M.path(pts, o); };
      const gap = 0.3;
      for (let e = 0.5; e <= reach + 1e-9; e += 0.5) {
        const pts = []; for (let i = -24; i <= 24; i++) pts.push(normalPoint(K, 0.9 * i / 24, e));
        M.path(pts, { color: RULE, width: 0.9 });
      }
      M.path(Array.from({ length: 49 }, (_, i) => normalPoint(K, -0.9 + 1.8 * i / 48, 0)), { color: INK2, width: 2 });
      [-0.75, -0.45, 0.45, 0.75].forEach((b) => line(b, { color: INK3, width: 1.3 }));
      [-0.15, 0.15].forEach((b) => line(b, { color: S1, width: 2.6 }));
      M.dot(0, 0, { color: INK, r: 3 });
      M.say(0, 0, 'O', { anchor: 'end', dx: -7, dy: 4, color: INK });
      if (s <= reach + 1e-9) {
        const pts = []; for (let i = 0; i <= 12; i++) pts.push(normalPoint(K, -gap / 2 + gap * i / 12, s));
        M.path(pts, { color: S2, width: 3.4, layer: 'marks' });
        if (s > 0.25) {
          const e = normalPoint(K, 0, s);
          M.path([[0, 0], e], { color: S2, width: 1, dash: '3 4', layer: 'marks' });
        }
      }
      if (cross !== null && cross <= reach) M.dot(cross, 0, { color: S2, hollow: true, r: 6 });
      glyph();
      // graph
      G.view([0, S], [-1.25, 3.25]);
      G.clear();
      G.line(0, 1, S, 1, { color: INK3, width: 1.4, dash: '4 4', layer: 'curves' });
      const pts = [];
      for (let i = 0; i <= 300; i++) { const v = separation(K, S * i / 300); pts.push([S * i / 300, v]); if (v > 60) break; }
      G.path(pts, { color: S1, width: 2.6 });
      const xi = separation(K, s);
      if (cross !== null) for (let c = cross; c <= S; c += 2 * cross) G.dot(c, 0, { color: S2, hollow: true, r: 6 });
      if (xi <= G.y1) {
        G.line(s, 0, s, xi, { color: S2, width: 3 });
        G.dot(s, xi, { color: S2, r: 5.5, layer: 'top' });
      } else {
        G.arrow(s, 0, s, G.y1 - 0.05, { color: S2, width: 3 });
        G.say(s, G.y1, 'ξ = ' + MA.fmt(xi, 3), { dy: 14, dx: s > S / 2 ? -9 : 9, anchor: s > S / 2 ? 'end' : 'start', color: S2 });
      }
      const f = K > 1e-9 ? '\\xi = \\xi_0\\cos(\\sqrt{K}\\,s)' : K < -1e-9 ? '\\xi = \\xi_0\\cosh(\\sqrt{-K}\\,s)' : '\\xi = \\xi_0';
      const word = K > 1e-9 ? MA.t('Positive curvature: they converge') : K < -1e-9 ? MA.t('Negative curvature: they spread') : MA.t('Zero curvature: they stay parallel');
      info.set(el('b', { text: word }), { tex: f }, MA.ui.kv('\\xi(s)/\\xi_0 =', MA.fmt(xi, 4)),
        cross !== null ? MA.ui.kv(MA.t('they cross at s ='), MA.fmt(cross, 4)) : null);
    }
    draw();
  });

  // ================================================================== lightcones
  MA.widget('lightcones', (stage, cfg) => {
    MA.ui.title(stage, cfg.title);
    const KINDS = ['schwarzschild', 'eddington', 'kruskal', 'penrose'];
    let kind = C.str(cfg.coords, 'eddington').toLowerCase();
    if (!KINDS.includes(kind)) kind = 'eddington';
    let r = clamp(abs(C.num(cfg.r, 3)), 0.1, 100);
    let tt = 0.4;       // vertical coordinate of the movable event in the first two charts
    let V0 = 1.5;       // its Kruskal V in the last two
    const flat = () => kind === 'kruskal' || kind === 'penrose';
    const RMAX = clamp(Math.ceil(r), 8, 10);
    r = min(r, RMAX);
    const VC = 3.4;     // the falling observer crosses the horizon at v = VC

    const ui = panels(stage, [{
      title: '',
      height: (w) => (kind === 'penrose' ? clamp((w - 24) * 0.56, 190, 460) : kind === 'kruskal' ? clamp(w * 0.66, 330, 470) : clamp(w * 0.6, 390, 460)),
      plot: { x: [0, 8], y: [-3, 5], noZero: true, label: MA.t('Spacetime diagram of a black hole with light cones') },
    }], () => draw());
    const P = ui.plots[0];
    const legend = legendBox(stage);
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    MA.ui.select(bar, { label: MA.t('Coordinates'), options: [['schwarzschild', MA.t('Schwarzschild')], ['eddington', MA.t('Eddington–Finkelstein')], ['kruskal', MA.t('Kruskal')], ['penrose', MA.t('Penrose diagram')]], value: kind,
      onChange: (v) => { kind = v; ui.fit(); draw(); } });
    const sR = MA.ui.slider(bar, { label: 'r', tex: true, min: 0.1, max: RMAX, step: 0.01, value: r, fmt: (v) => v.toFixed(2), onInput: (v) => { r = v; draw(); } });

    /** Position of the event (r, v) and of a Kruskal pair (U, V) in the current chart. */
    const fromUV = (U, V) => (kind === 'kruskal' ? [(V - U) / 2, (V + U) / 2] : [Math.atan(V) - Math.atan(U), Math.atan(V) + Math.atan(U)]);
    const place = (q, v) => (kind === 'schwarzschild' ? [q, v - rstar(q)] : kind === 'eddington' ? [q, v - q] : fromUV(kruskalU(q, exp(v / 4)), exp(v / 4)));
    const here = () => (flat() ? fromUV(kruskalU(r, V0), V0) : [r, tt]);

    const grab = P.handle(3, 0, {
      color: ACC, label: MA.t('Movable light cone'), step: 0.06,
      constrain: (x, y) => constrain(x, y),
      onDrag: (x, y) => { read(x, y); sR.set(r); draw(); },
    });
    function limits(x, y) { // keep the event inside the drawing
      const mx = 0.02 * (P.x1 - P.x0), my = 0.03 * (P.y1 - P.y0);
      return [clamp(x, P.x0 + mx, P.x1 - mx), clamp(y, P.y0 + my, P.y1 - my)];
    }
    function toUV(x, y) {
      if (kind === 'kruskal') return [y - x, y + x];
      const p = clamp((x + y) / 2, 0.02, PI / 2 - 0.004), q = clamp((y - x) / 2, -PI / 2 + 0.004, PI / 2 - 0.02);
      return [tan(q), tan(p)];
    }
    function constrain(x, y) {
      [x, y] = limits(x, y);
      if (!flat()) return [clamp(x, 0.1, RMAX), y];
      let [U, V] = toUV(x, y);
      V = max(V, 0.03);
      if (U * V > 0.97) U = 0.97 / V;
      return fromUV(U, V);
    }
    function read(x, y) {
      if (!flat()) { r = x; tt = y; return; }
      const [U, V] = toUV(x, y);
      V0 = V; r = clamp(radiusOf(U * V), 0.05, 1000);
    }

    /** Future directions (unit) of the outgoing and the ingoing ray at radius q. */
    function edges(q) {
      const unit = (x, y) => { const l = hypot(x, y); return [x / l, y / l]; };
      if (flat()) return [unit(1, 1), unit(-1, 1)];
      const f = 1 - 2 / q;
      if (kind === 'eddington') return [unit(q - 2, q + 2), unit(-1, 1)];
      return f > 0 ? [unit(f, 1), unit(-f, 1)] : [unit(f, 1), unit(f, -1)];
    }
    function cone(x, y, q, len, o) {
      const [a, b] = edges(q), [px, py] = P.px([x, y]);
      const A = [px + a[0] * len, py - a[1] * len], B = [px + b[0] * len, py - b[1] * len];
      P.raw(polyline([[px, py], A, B]) + 'Z', `fill:${o.color};fill-opacity:${o.fill};stroke:none`, o.layer || 'marks');
      P.raw(polyline([A, [px, py], B]), `fill:none;stroke:${o.color};stroke-width:${o.width};stroke-linejoin:round`, o.layer || 'marks');
    }
    const radii = (a, b, n = 160) => { // samples of (a, b), crowded towards the horizon
      const out = [], near = 1e-7;
      const side = a >= 2 ? 1 : -1;
      const da = log(max(near, abs(a - 2))), db = log(max(near, abs(b - 2)));
      for (let i = 0; i <= n; i++) out.push(2 + side * exp(da + (db - da) * i / n));
      return out;
    };

    function drawCharts() {
      const [pt, pr, pb, pl] = P.o.pad, W = P.W - pl - pr, H = P.H - pt - pb;
      const span = W < 420 ? RMAX + 0.2 : 11, sc = W / span, th = H / sc;
      P.view([0, span], [1.1 - th / 2, 1.1 + th / 2]);
      const [y0, y1] = [P.y0, P.y1], x1 = P.x1;
      const EF = kind === 'eddington';
      P.rect(0, y0, 2, y1 - y0, { fill: INK, fillOpacity: 0.09, stroke: 'none' });
      const inn = { color: S1, width: 1.1, opacity: 0.62 }, out = { color: S2, width: 1.1, opacity: 0.62 };
      const step = W < 420 ? 2.7 : 1.8;
      const outside = radii(2 + 1e-7, x1 + 0.2, 200), inside = radii(2 - 1e-7, 0.0001, 160).map((q) => max(0, q));
      const curve = (side, sgn, c) => side.map((q) => [q, sgn > 0 ? (EF ? q + 4 * log(max(1e-12, abs(q / 2 - 1))) : rstar(q)) + c : (EF ? -q : -rstar(q)) + c]);
      for (let c = -40; c <= 40; c += step) {
        P.path(curve(outside, 1, c), out); P.path(curve(inside, 1, c), out);
        if (EF) P.path([[0, c], [x1, c - x1]], inn);
        else { P.path(curve(outside, -1, c), inn); P.path(curve(inside, -1, c), inn); }
      }
      P.line(2, y0, 2, y1, { color: INK, width: 2.2, layer: 'curves' });
      zigzag(P, [[0, y0], [0, y1]], { width: 2 });
      // the falling observer, with a dot at equal steps of proper time
      const time = (q) => VC + rainV(q) - rainV(2) - (EF ? q : rstar(q));
      if (EF) P.path(Array.from({ length: 161 }, (_, i) => { const q = x1 * i / 160; return [q, time(q)]; }), { color: S3, width: 2.6 });
      else { P.path(outside.map((q) => [q, time(q)]), { color: S3, width: 2.6 }); P.path(inside.map((q) => [q, time(q)]), { color: S3, width: 2.6 }); }
      for (let n = 0; n <= 12; n++) { const q = rainR(n), t = time(q); if (q <= x1 && t > y0 && t < y1) P.dot(q, t, { color: S3, r: 3.4 }); }
      const rows = [y0 + 0.16 * (y1 - y0), y0 + 0.82 * (y1 - y0)];
      [0.55, 1.35, 2.35, 3.2, 4.8, 6.6, 8.6, 10.2].filter((q) => q < x1 - 0.6).forEach((q) => rows.forEach((y) => cone(q, y, q, 19, { color: INK2, fill: 0.24, width: 1.3 })));
      P.say(1, y1, MA.t('inside'), { anchor: 'middle', dy: 16, size: 11.5 });
      P.say(2, y1, MA.t('outside'), { dx: 10, dy: 16, size: 11.5 });
      // the two future rays of the movable event
      const v0 = tt + (EF ? r : rstar(abs(r - 2) < 1e-6 ? 2 + 1e-6 : r));
      const thick = (c) => ({ color: c, width: 3 });
      const t0 = (q) => (EF ? q + 4 * log(max(1e-12, abs(q / 2 - 1))) : rstar(q));
      if (abs(r - 2) < 0.004) P.line(2, tt, 2, y1 + 1, Object.assign({ layer: 'curves' }, thick(S2)));
      else {
        const far = r > 2 ? x1 + 0.2 : 0.0001;
        const qs = r > 2 ? radii(r, max(far, r + 0.01), 120) : radii(r, far, 120);
        P.path(qs.map((q) => [q, tt + t0(q) - t0(r)]), thick(S2));
      }
      if (EF) P.path([[r, tt], [0, tt + r]], thick(S1));
      else if (r > 2) P.path(radii(r, 2 + 1e-9, 160).map((q) => [q, v0 - rstar(q)]), thick(S1));
      else P.path(radii(min(r, 2 - 1e-6), 0.0001, 120).map((q) => [q, v0 - rstar(q)]), thick(S1));
    }

    function drawFlat() {
      const kr = kind === 'kruskal';
      const [pt, pr, pb, pl] = P.o.pad, W = P.W - pl - pr, H = P.H - pt - pb;
      if (kr) {
        const hx = W < 420 ? 2.15 : 3, hy = hx * H / W;
        P.view([-hx, hx], [-hy, hy]);
        // the slider stops where the event would leave the drawing
        const cap = radiusOf(max(V0 - 2 * hx + 0.2, -V0 - 2 * hy + 0.2) * V0);
        sR.input.max = Math.floor(cap * 100) / 100;
        if (r > cap) { r = cap; sR.set(r); }
      }
      else { const hx = 3.4, hy = hx * H / W; P.view([-hx, hx], [-hy, hy]); }
      const big = 1e9, at = fromUV;
      const X = P.x1, Y = P.y1;
      // the singularities and the regions
      const sing = (sg) => Array.from({ length: 241 }, (_, i) => { const l = -7 + 14 * i / 240, V = exp(l); return at(sg / V, sg * V); });
      const cut = (pts) => pts.filter((p) => abs(p[0]) < 3 * X && abs(p[1]) < 3 * X);
      const fut = cut(sing(1)), past = cut(sing(-1));
      const O = [0, 0];
      const far = 3 * X;
      if (kr) {
        P.poly([O, [-far, far], ...fut.filter((p) => abs(p[0]) < far), [far, far]], { fill: INK, fillOpacity: 0.1 });
        P.poly([O, [-far, -far], ...past.slice().reverse(), [far, -far]], { fill: INK, fillOpacity: 0.05 });
      } else {
        const h = PI / 2;
        P.poly([O, [h, h], [-h, h]], { fill: INK, fillOpacity: 0.1 });
        P.poly([O, [h, -h], [-h, -h]], { fill: INK, fillOpacity: 0.05 });
        [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => P.line(a * h, b * h, a * PI, 0, { color: INK2, width: 1.8, layer: 'curves' }));
      }
      // surfaces of constant r and of constant t
      const thin = { color: INK3, width: 0.9, dash: '2 4', opacity: 0.75 };
      [1, 1.6, 2.4, 3, 4, 6].forEach((q) => {
        const w = (1 - q / 2) * exp(q / 2);
        [1, -1].forEach((sg) => {
          const pts = []; for (let i = 0; i <= 160; i++) { const V = exp(-9 + 18 * i / 160); pts.push(q < 2 ? at(sg * w / V, sg * V) : at(sg * w / V, sg * V)); }
          P.path(pts, thin);
        });
      });
      // radial light: U = const (outgoing) and V = const (ingoing), ending on the singularities
      const inn = { color: S1, width: 1.05, opacity: 0.6 }, out = { color: S2, width: 1.05, opacity: 0.6 };
      const values = kr ? [-4, -3.2, -2.4, -1.6, -0.8, 0.8, 1.6, 2.4, 3.2, 4] : (W < 420 ? [-4.5, -3, -1.5, 1.5, 3, 4.5] : [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]).map((i) => tan(i * PI / 12));
      values.forEach((c) => {
        const a = c < 0 ? 1 / c : -big, z = c < 0 ? big : 1 / c;
        P.path([at(c, a), at(c, z)], out);
        P.path([at(a, c), at(z, c)], inn);
      });
      const h2 = kr ? far : PI / 2;
      P.line(-h2, -h2, h2, h2, { color: INK, width: 2.2, layer: 'curves' });
      P.line(-h2, h2, h2, -h2, { color: INK, width: 2.2, layer: 'curves' });
      zigzag(P, fut, { width: 2 }); zigzag(P, past, { width: 2 });
      // the falling observer
      const world = [];
      for (let i = 0; i <= 260; i++) { const q = 60 * Math.pow(i / 260, 3); world.push(place(q, VC + rainV(q) - rainV(2))); }
      if (!kr) world.push([PI / 2, -PI / 2]);
      P.path(world, { color: S3, width: 2.6 });
      for (let n = 0; n <= 5; n++) { const q = rainR(n); P.dot(...place(q, VC + rainV(q) - rainV(2)), { color: S3, r: 3.4 }); }
      // small cones, all alike
      const spots = kr ? [[1.9, 0.75], [2.5, -0.55], [0.55, -0.95], [-0.42, 0.72], [-1.5, 0.25], [-2.5, -0.6], [-0.5, -1.05]] : [[2.62, 0.2], [1.1, 0.35], [-0.55, 0.95], [-1.9, 0.35], [-2.3, -0.45], [0, -1.05]];
      spots.filter((q) => abs(q[0]) < X - 0.2 && abs(q[1]) < Y - 0.2).forEach((q) => cone(q[0], q[1], 3, 16, { color: INK2, fill: 0.24, width: 1.3 }));
      // the two future rays of the movable event
      const U0 = kruskalU(r, V0);
      P.path([at(U0, V0), at(U0, U0 > 0 ? 1 / U0 : big)], { color: S2, width: 3 });
      P.path([at(U0, V0), at(1 / V0, V0)], { color: S1, width: 3 });
      // names
      const big1 = { size: 15, color: INK, anchor: 'middle' }, small = { size: 11.5, anchor: 'middle' };
      const nar = P.W < 460;
      const name = (x, y, n, t) => { P.say(x, y, n, big1); P.say(x, y, t, Object.assign({ dy: 14 }, small)); };
      if (kr) {
        const hx = P.x1;
        nar ? name(1.36, -0.66, 'I', MA.t('outside')) : name(0.8 * hx, 0.13, 'I', MA.t('outside')); name(0, 0.68, 'II', MA.t('black hole'));
        name(-0.8 * hx, -0.02, 'III', nar ? '' : MA.t('another outside')); name(0, -0.62, 'IV', MA.t('white hole'));
      } else {
        name(1.4, -0.52, 'I', MA.t('outside')); name(0, 0.62, 'II', MA.t('black hole'));
        name(-PI / 2, -0.12, 'III', nar ? '' : MA.t('another outside')); name(0, -0.72, 'IV', MA.t('white hole'));
        const h = PI / 2, s = { color: INK, size: 13 };
        P.say(h, h, '*i*^{+}', Object.assign({ dx: 5, dy: -4 }, s)); P.say(h, -h, '*i*^{−}', Object.assign({ dx: 5, dy: 14 }, s)); P.say(PI, 0, '*i*^{0}', Object.assign({ dx: 5, dy: 4 }, s));
        P.say(3 * PI / 4, PI / 4, 'ℐ^{+}', Object.assign({ dx: 7, dy: -5 }, s)); P.say(3 * PI / 4, -PI / 4, 'ℐ^{−}', Object.assign({ dx: 7, dy: 14 }, s));
      }
    }

    function draw() {
      P.o.bare = flat();
      P.o.pad = kind === 'penrose' ? [10, 6, 10, 6] : kind === 'kruskal' ? [4, 4, 4, 4] : [26, 14, 38, 44];
      P.o.xTitle = '*r* / (*GM*/*c*²)';
      P.o.yTitle = kind === 'eddington' ? '(*v* − *r*) / (*GM*/*c*²)' : '*ct* / (*GM*/*c*²)';
      ui.heads[0].textContent = {
        schwarzschild: MA.t('Schwarzschild coordinates: time t of a distant clock'),
        eddington: MA.t('Ingoing Eddington–Finkelstein coordinates: ingoing light at 45°'),
        kruskal: MA.t('Kruskal coordinates: all radial light at 45°'),
        penrose: MA.t('Penrose diagram: infinity brought to a finite distance'),
      }[kind];
      P.clear();
      sR.input.max = RMAX;
      if (flat()) drawFlat(); else drawCharts();
      sR.set(r);
      const h = here(), c = limits(h[0], h[1]);
      const visible = abs(c[0] - h[0]) < 0.3 * (P.x1 - P.x0) / 10 || !flat();
      grab.el.style.display = visible ? '' : 'none';
      if (visible) { cone(h[0], h[1], r, 30, { color: ACC, fill: 0.3, width: 2, layer: 'top' }); grab.x = h[0]; grab.y = h[1]; grab.redraw(); }
      legend([
        { label: MA.t('ingoing light'), color: S1 }, { label: MA.t('outgoing light'), color: S2 },
        { label: MA.t('observer falling from rest far away, a dot every GM/c³ of proper time'), color: S3 },
        { label: MA.t('horizon'), color: INK }, { label: MA.t('singularity'), color: INK, zig: true },
      ]);
      const state = abs(r - 2) < 0.004 ? MA.t('On the horizon: outgoing light stays at r = 2.')
        : r > 2 ? MA.t('Outside: outgoing light escapes, ingoing light falls in.') : MA.t('Inside: both future rays end at the singularity.');
      const parts = [MA.ui.kv('r =', MA.fmt(r, 3) + ' GM/c²', true), el('b', { text: state })];
      if (kind === 'schwarzschild') parts.push(MA.ui.kv('\\mathrm dr/\\mathrm d(ct) =', '±' + MA.fmt(abs(1 - 2 / r), 3)));
      if (kind === 'eddington') parts.push(MA.ui.kv('\\mathrm dr/\\mathrm d(v-r) =', MA.t('%s outgoing, %s ingoing', MA.fmt((r - 2) / (r + 2), 3), '−1')));
      info.set(...parts);
    }
    draw();
  });

  // ================================================================== kerr
  MA.widget('kerr', (stage, cfg) => {
    MA.ui.title(stage, cfg.title);
    let a = clamp(abs(C.num(cfg.a, 0.9)), 0, 1);
    let view = C.str(cfg.view, 'axis').toLowerCase().startsWith('eq') ? 'equator' : 'axis';
    let t = 0;
    const ui = panels(stage, [
      { title: '', height: evenHeight(280, 400, 0.92), plot: { bare: true, equal: true, x: [-2.6, 2.6], y: [-2.6, 2.6], label: MA.t('Section through a rotating black hole') } },
      { title: MA.t('Radii against spin'), height: evenHeight(280, 400, 0.92), plot: { x: [0, 1], y: [0, 9.6], xTitle: 'χ', yTitle: '*r* / (*GM*/*c*²)', label: MA.t('Special radii against the spin') } },
    ], () => draw());
    const [P, G] = ui.plots;
    const legend = legendBox(stage);
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    MA.ui.seg(bar, { label: '', options: [['axis', MA.t('Section with the axis')], ['equator', MA.t('Equatorial plane')]], value: view, onChange: (v) => { view = v; if (v === 'axis') play.stop(); draw(); } });
    MA.ui.slider(bar, { label: '\\chi', tex: true, min: 0, max: 1, step: 0.002, value: a, fmt: (v) => v.toFixed(3), onInput: (v) => { a = v; draw(); } });
    const play = player(stage, bar, info, (dt) => { t += dt * 9; moving(); });
    const ring = (f, n = 180) => Array.from({ length: n + 1 }, (_, i) => { const h = 2 * PI * i / n, r = f(h); return [r * sin(h), r * cos(h)]; });

    function drawAxis(k) {
      P.view([-2.45, 2.45], [-2.45, 2.45]);
      P.clear();
      P.line(0, -2.4, 0, 2.4, { color: INK3, width: 1.2, dash: '4 4', layer: 'curves' });
      const E = ring((h) => k.rE(h)), Hz = ring(() => k.rp);
      // ergosphere: between the two surfaces
      P.raw(polyline(E.map((p) => P.px(p))) + 'Z' + polyline(Hz.map((p) => P.px(p))) + 'Z', 'fill:var(--series-2);fill-opacity:.22;fill-rule:evenodd;stroke:none', 'fill');
      P.poly(Hz, { fill: INK, fillOpacity: 0.12 });
      P.path(E, { color: S2, width: 2.2 });
      P.path(Hz, { color: INK, width: 2.6 });
      if (k.rm > 0.004) P.path(ring(() => k.rm), { color: INK2, width: 1.6, dash: '5 4' });
      P.dot(0, 0, { color: INK, r: 3 });
      if (a > 0.004) { // sense of rotation, seen a little from above
        const [cx, cy] = P.px([0, 2.2]), w = 17, h = 5;
        P.raw(`M${cx - w * 0.6},${cy - h * 0.8}A${w},${h} 0 1 0 ${cx + w * 0.75},${cy - h * 0.62}`, 'fill:none;stroke:var(--ink-2);stroke-width:1.7', 'marks').setAttribute('marker-end', P.marker(INK2));
      }
      if (a > 0.3) P.say(1.72, -1.42, MA.t('ergosphere'), { anchor: 'middle', dy: 10, size: 12, color: S2 });
      P.say(0, 0, MA.t('singularity'), { anchor: 'middle', dy: k.rm > 0.35 ? 17 : 20, size: 11 });
      P.scale(1, '*GM*/*c*²');
    }

    function drawEquator(k) {
      const R = 10.4;
      P.view([-R, R], [-R, R]);
      P.clear();
      P.raw(polyline(ring(() => 2).map((p) => P.px(p))) + 'Z' + polyline(ring(() => k.rp).map((p) => P.px(p))) + 'Z', 'fill:var(--series-2);fill-opacity:.3;fill-rule:evenodd;stroke:none', 'fill');
      P.circle(0, 0, 2, { color: S2, width: 1.4 });
      P.circle(0, 0, k.rp, hole());
      const orbit = (r, color, dash, w) => P.circle(0, 0, r, { color, width: w, dash, layer: 'curves' });
      orbit(k.isco[1], S4, null, 2.2); orbit(k.photon[1], S4, '5 4', 1.6);
      orbit(k.isco[0], S1, null, 2.2); orbit(k.photon[0], S1, '5 4', 1.6);
      P.scale(3, '3 *GM*/*c*²');
    }
    /** Bodies on the special orbits, at the rates a distant clock measures. */
    function moving() {
      P.clear('top');
      if (view !== 'equator') return;
      const k = kerr(a);
      const body = (r, w, color, size) => { const f = w * t + (w < 0 ? 0.5 : -0.4); P.dot(r * cos(f), r * sin(f), { color, r: size, layer: 'top' });
        const n = Math.sign(w), g = f + n * min(0.55, 2.2 / r); // short arrow ahead of the body
        const q = Array.from({ length: 9 }, (_, i) => { const h = f + (g - f) * i / 8; return [(r + 0.55) * cos(h), (r + 0.55) * sin(h)]; });
        P.path(q, { color, width: 1.6, arrow: true, layer: 'top' }); };
      body(k.isco[1], k.omega(k.isco[1], -1), S4, 5.5);
      body(k.isco[0], k.omega(k.isco[0], 1), S1, 5.5);
      const f = k.omegaH * t + 0.9; // a mark carried round with the horizon
      P.line(0, 0, k.rp * cos(f), k.rp * sin(f), { color: MA.isDark() ? INK2 : 'var(--plot-bg)', width: 2, layer: 'top' });
    }

    function drawRadii(k) {
      G.view([0, 1], [0, 9.6]);
      G.clear();
      const N = 240, xs = Array.from({ length: N + 1 }, (_, i) => 1 - Math.pow(1 - i / N, 3)), ks = xs.map(kerr);
      const line = (f, o) => G.path(ks.map((q, i) => [xs[i], f(q)]), o);
      G.poly(ks.map((q, i) => [xs[i], q.rp]).concat([[1, 2], [0, 2]]), { fill: S2, fillOpacity: 0.22 });
      G.line(0, 2, 1, 2, { color: S2, width: 1.6, layer: 'curves' });
      line((q) => q.rm, { color: INK2, width: 1.5, dash: '5 4' });
      line((q) => q.rp, { color: INK, width: 2.6 });
      line((q) => q.isco[1], { color: S4, width: 2.4 }); line((q) => q.photon[1], { color: S4, width: 1.6, dash: '5 4' });
      line((q) => q.isco[0], { color: S1, width: 2.4 }); line((q) => q.photon[0], { color: S1, width: 1.6, dash: '5 4' });
      G.line(a, 0, a, 9.6, { color: ACC, width: 1.4 });
      [[k.isco[1], S4], [k.photon[1], S4], [k.isco[0], S1], [k.photon[0], S1], [k.rp, INK]].forEach(([r, c]) => G.dot(a, r, { color: c, r: 4.2 }));
    }

    function draw() {
      const k = kerr(a);
      ui.heads[0].textContent = view === 'axis' ? MA.t('Section with the axis: r and θ as polar coordinates') : MA.t('The equatorial plane from above');
      if (view === 'axis') drawAxis(k); else drawEquator(k);
      drawRadii(k); moving();
      show(play, view === 'equator');
      legend([
        { label: MA.t('outer horizon') + ' $r_+$', color: INK }, { label: MA.t('inner horizon') + ' $r_-$', color: INK2, dash: true },
        { label: MA.t('edge of the ergosphere') + ' $r_{\\mathrm E}$', color: S2 },
        { label: MA.t('ISCO, with the rotation'), color: S1 }, { label: MA.t('photon orbit, with the rotation'), color: S1, dash: true },
        { label: MA.t('ISCO, against it'), color: S4 }, { label: MA.t('photon orbit, against it'), color: S4, dash: true },
      ]);
      const f = (v) => MA.fixed(v, 3), pc = (v) => MA.fixed(100 * v, 1) + '%', two = (q, g) => g(q[0]) + ' / ' + g(q[1]);
      info.set(MA.ui.kv('r_+ =', f(k.rp)), MA.ui.kv('r_- =', f(k.rm)),
        MA.ui.kv('r_{\\mathrm{ISCO}} =', two(k.isco, f)),
        MA.ui.kv('r_{\\mathrm{ph}} =', two(k.photon, f)),
        MA.ui.kv(MA.t('efficiency of accretion'), two(k.eff, pc)),
        MA.ui.kv('\\Omega_{\\mathrm H} =', f(k.omegaH) + ' c³/(GM)'),
        el('span', { class: 'k', text: MA.t('Radii in GM/c². Pairs: with / against the rotation.') }));
    }
    onTheme(draw);
    draw();
  });

  // ================================================================== gwring
  MA.widget('gwring', (stage, cfg) => {
    MA.ui.title(stage, cfg.title);
    let pol = C.str(cfg.pol, 'plus').toLowerCase();
    if (!['plus', 'cross', 'circular'].includes(pol)) pol = 'plus';
    let h = clamp(abs(C.num(cfg.h, 0.4)), 0, 1);
    let phase = 0; // ωt, from 0 to 4π
    const ui = panels(stage, [
      { title: MA.t('The ring, with the wave coming out of the page'), height: evenHeight(280, 390, 0.92), plot: { bare: true, equal: true, x: [-1.65, 1.65], y: [-1.65, 1.65], label: MA.t('Ring of free masses') } },
      { title: MA.t('The strain of the wave'), height: evenHeight(280, 390, 0.92), plot: { x: [0, 2], y: [-1.1, 1.1], xTitle: MA.t('time, in periods'), yTitle: '*h*', label: MA.t('Strain against time') } },
    ], () => draw());
    const [P, G] = ui.plots;
    const legend = legendBox(stage);
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    MA.ui.seg(bar, { label: '', options: [['plus', MA.t('Plus')], ['cross', MA.t('Cross')], ['circular', MA.t('Circular')]], value: pol, onChange: (v) => { pol = v; draw(); } });
    MA.ui.slider(bar, { label: 'h_0', tex: true, min: 0, max: 1, step: 0.01, value: h, fmt: (v) => v.toFixed(2), onInput: (v) => { h = v; draw(); } });
    const sT = MA.ui.slider(bar, { label: MA.t('time'), min: 0, max: 2, step: 0.005, value: 0, fmt: (v) => v.toFixed(2), onInput: (v) => { phase = 2 * PI * v; moving(); report(); } });
    player(stage, bar, info, (dt) => { phase = (phase + dt * 2.4) % (4 * PI); sT.set(phase / (2 * PI)); moving(); report(); });
    /** (h₊, h×) at phase w; a free mass at x moves by δxⁱ = ½ h_ij xʲ. */
    const strain = (w) => (pol === 'plus' ? [h * cos(w), 0] : pol === 'cross' ? [0, h * cos(w)] : [h * cos(w), h * sin(w)]);
    const moved = (x, y, [p, c]) => [x + (p * x + c * y) / 2, y + (c * x - p * y) / 2];
    const N = 24, ringAt = (i, n) => [cos(2 * PI * i / n), sin(2 * PI * i / n)];

    function draw() {
      P.view([-1.62, 1.62], [-1.62, 1.62]);
      P.clear();
      P.line(-1.6, 0, 1.6, 0, { color: RULE, width: 1, layer: 'fill' }); P.line(0, -1.6, 0, 1.6, { color: RULE, width: 1, layer: 'fill' });
      P.circle(0, 0, 1, { color: INK3, width: 1.2, dash: '3 5', layer: 'fill' });
      for (let i = 0; i < N; i++) { // the track of each mass over one period
        const [x, y] = ringAt(i, N);
        P.path(Array.from({ length: 41 }, (_, j) => moved(x, y, strain(2 * PI * j / 40))), { color: S1, width: 1.1, opacity: 0.55 });
      }
      P.say(1.6, 0, '*x*', { anchor: 'end', dy: -6 }); P.say(0, 1.6, '*y*', { dx: 7, dy: 12 });
      G.view([0, 2], [-1.1, 1.1]);
      G.clear();
      const f = (i) => (w) => strain(2 * PI * w)[i];
      if (pol !== 'cross') G.fn(f(0), { color: S2, width: 2.4 });
      if (pol !== 'plus') G.fn(f(1), { color: S3, width: 2.4 });
      legend([pol !== 'cross' ? { label: '$h_+$', color: S2 } : null, pol !== 'plus' ? { label: '$h_\\times$', color: S3 } : null,
        { label: MA.t('masses'), color: S1, dot: true }, { label: MA.t('where they are without a wave'), color: INK3, dash: true }].filter(Boolean));
      moving(); report();
    }
    function moving() {
      const s = strain(phase);
      P.clear('marks', 'top'); G.clear('top');
      P.path(Array.from({ length: 97 }, (_, i) => moved(...ringAt(i, 96), s)), { color: S1, width: 1.4, layer: 'marks', opacity: 0.8 });
      const e = [moved(1, 0, s), moved(0, 1, s)];
      e.forEach((q) => P.line(-q[0], -q[1], q[0], q[1], { color: INK2, width: 1.4, layer: 'marks' }));
      for (let i = 0; i < N; i++) P.dot(...moved(...ringAt(i, N), s), { color: S1, r: i % 6 ? 4.4 : 6, layer: 'top' });
      P.dot(0, 0, { color: INK, r: 3.5, layer: 'top' });
      const w = phase / (2 * PI);
      G.line(w, -1.1, w, 1.1, { color: ACC, width: 1.3, layer: 'top' });
      if (pol !== 'cross') G.dot(w, s[0], { color: S2, r: 5, layer: 'top' });
      if (pol !== 'plus') G.dot(w, s[1], { color: S3, r: 5, layer: 'top' });
    }
    function report() {
      const s = strain(phase), sg = (v) => (v > 0.0005 ? '+' : '') + MA.fixed(abs(v) < 0.0005 ? 0 : v, 3);
      info.set(pol !== 'cross' ? MA.ui.kv('h_+ =', sg(s[0])) : null, pol !== 'plus' ? MA.ui.kv('h_\\times =', sg(s[1])) : null,
        MA.ui.kv('\\delta L_x/L =', sg(s[0] / 2)), MA.ui.kv('\\delta L_y/L =', sg(-s[0] / 2)), pol !== 'plus' ? MA.ui.kv(MA.t('δL/L at 45°'), sg(s[1] / 2)) : null);
    }
    draw();
  });

  // ================================================================== expansion
  MA.widget('expansion', (stage, cfg) => {
    MA.ui.title(stage, cfg.title);
    const H0 = C.num(cfg.H0, 67.7) > 0 ? C.num(cfg.H0, 67.7) : 67.7;
    const GYR = 977.792 / H0; // 1/H0 in Gyr for H0 in km/s/Mpc
    let Om = clamp(C.num(cfg.Om, 0.31), 0, 10), OL = clamp(C.num(cfg.OL, 0.69), -5, 10), Or = clamp(C.num(cfg.Or, 0), 0, 5);
    const top = { m: max(2.5, Om), lo: min(-1, OL), hi: max(2.5, OL), r: max(1, Or) };
    let limits = null;
    const ui = panels(stage, [
      { title: MA.t('The scale factor'), height: evenHeight(290, 400, 0.88), plot: { x: [-1.6, 2.2], y: [0, 3], noZero: true, xTitle: '*H*_{0} (*t* − *t*_{0})', yTitle: '*a*', label: MA.t('Scale factor against time') } },
      { title: MA.t('Which universe? (drag the point)'), height: evenHeight(290, 400, 0.88), plot: { x: [0, 2.5], y: [-1, 2.5], xTitle: 'Ω_{m}', yTitle: 'Ω_{Λ}', label: MA.t('Plane of matter density and cosmological constant') } },
    ], () => draw());
    const [P, G] = ui.plots;
    const legend = legendBox(stage);
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    const fmt = (v) => MA.fixed(v, 2);
    const sM = MA.ui.slider(bar, { label: '\\Omega_{\\mathrm m}', tex: true, min: 0, max: top.m, step: 0.01, value: Om, fmt, onInput: (v) => { Om = v; draw(); } });
    const sL = MA.ui.slider(bar, { label: '\\Omega_\\Lambda', tex: true, min: top.lo, max: top.hi, step: 0.01, value: OL, fmt, onInput: (v) => { OL = v; draw(); } });
    MA.ui.slider(bar, { label: '\\Omega_{\\mathrm r}', tex: true, min: 0, max: top.r, step: Or > 0 && Or < 0.01 ? 'any' : 0.01, value: Or, fmt: (v) => (v > 0 && v < 0.01 ? MA.fmt(v, 2) : fmt(v)), onInput: (v) => { Or = v; limits = null; draw(); } });
    const grab = G.handle(Om, OL, {
      label: MA.t('Densities of matter and cosmological constant'), step: 0.02,
      constrain: (x, y) => [clamp(Math.round(x * 100) / 100, 0, top.m), clamp(Math.round(y * 100) / 100, top.lo, top.hi)],
      onDrag: (x, y) => { Om = x; OL = y; sM.set(x); sL.set(y); draw(); },
    });

    function drawPlane(m) {
      G.view([0, top.m], [top.lo, top.hi]);
      G.clear();
      if (!limits) limits = Array.from({ length: 61 }, (_, i) => { const x = top.m * i / 60; return [x, ...densityLimits(x, Or)]; });
      const y0 = top.lo, y1 = top.hi;
      G.poly([[0, y0], ...limits.map((q) => [q[0], min(q[1], y1)]), [top.m, y0]], { fill: S2, fillOpacity: 0.17 });
      G.path(limits.map((q) => [q[0], q[1]]), { color: S2, width: 1.8 });
      G.poly([[0, y1], ...limits.map((q) => [q[0], min(q[2], y1)]), [top.m, y1]], { fill: S4, fillOpacity: 0.17 });
      G.path(limits.map((q) => [q[0], q[2]]), { color: S4, width: 1.8 });
      G.path([[0, 1 - Or], [top.m, 1 - Or - top.m]], { color: INK, width: 1.6 });
      G.path([[0, Or], [top.m, Or + top.m / 2]], { color: S3, width: 1.6, dash: '6 4' });
      const at = (x, y, s, o) => G.say(x, y, s, Object.assign({ size: 11.5, anchor: 'middle' }, o));
      at(0.78 * top.m, 0.36 * y0, MA.t('recollapses'), { color: INK });
      if (limits[4][2] < y1 - 0.5) at(0.02 * top.m, y1, MA.t('no Big Bang'), { color: INK, anchor: 'start', dy: 17 });
      at(0.78 * top.m, (0.2 * top.m + max(0, limits[47][1])) / 2 + 0.05, MA.t('expands for ever'), { color: INK });
      const yf = y0 + 0.07 * (y1 - y0), xf = clamp(1 - Or - yf, 0, 0.85 * top.m);
      at(xf, 1 - Or - xf, MA.t('flat'), { anchor: 'start', dx: 8, dy: -2, color: INK });
      grab.set(Om, OL);
    }

    function drawHistory(m) {
      const back = m.run(-1, 4, 6), fwd = m.run(1, 16, 6);
      const crunch = m.amax !== null && fwd[fwd.length - 1][1] === 0 ? fwd[fwd.length - 1][0] : null;
      const x0 = m.start === 'bang' ? -clamp(1.12 * m.age, 1.15, 3) : -1.7;
      const x1 = crunch !== null ? clamp(1.08 * crunch, 1.6, 7) : 2.2;
      const y1 = m.amax !== null ? clamp(1.2 * m.amax, 1.5, 3) : 3;
      P.view([x0, x1], [0, y1]);
      P.clear();
      P.line(0, 0, 0, y1, { color: INK3, width: 1.1, dash: '3 4', layer: 'curves' });
      P.path([[-1, 0], [9, 10]], { color: INK3, width: 1.6, dash: '6 5' });
      const past = back.slice().reverse();
      if (m.start === 'bang' && past[0][1] === 0) past[0] = [-m.age, 0];
      P.path(past.concat(fwd.slice(1)), { color: S1, width: 2.8 });
      if (m.start === 'bang' && -m.age > x0) { P.dot(-m.age, 0, { color: S1, r: 5, layer: 'labels' }); P.say(-m.age, 0, MA.t('Big Bang'), { dx: 9, dy: -9, color: INK }); }
      if (m.start === 'bounce' && m.tBounce > x0) { P.dot(m.tBounce, m.amin, { color: S4, r: 5, layer: 'top' }); P.say(m.tBounce, m.amin, MA.t('bounce'), { dy: 20, anchor: 'middle', color: INK }); }
      if (crunch !== null && crunch < x1) { P.dot(crunch, 0, { color: S2, r: 5, layer: 'labels' }); P.say(crunch, 0, MA.t('Big Crunch'), { dx: -9, dy: -9, anchor: 'end', color: INK }); }
      if (m.aAcc !== null && m.aAcc < y1) {
        const all = past.concat(fwd.slice(1));
        for (let i = 1; i < all.length; i++) {
          if (all[i - 1][1] < m.aAcc && all[i][1] >= m.aAcc) { P.dot(all[i][0], m.aAcc, { color: S3, hollow: true, r: 4.5, layer: 'top' }); break; }
        }
      }
      P.dot(0, 1, { color: ACC, r: 5.5, layer: 'top' });
      P.say(0, 1, MA.t('today'), { dx: 10, dy: 14, color: INK });
    }

    function draw() {
      const m = friedmann(Om, OL, Or);
      drawHistory(m);
      drawPlane(m);
      const kv = MA.ui.kv, gyr = (v) => MA.fmt(v * GYR, 3) + ' Gyr';
      const shape = abs(m.Ok) < 5e-4 ? MA.t('flat') : m.Ok < 0 ? MA.t('closed (positive curvature)') : MA.t('open (negative curvature)');
      const fate = { recollapse: MA.t('recollapses'), accelerating: MA.t('expands for ever, accelerating'), coasting: MA.t('expands for ever, coasting'), slowing: MA.t('expands for ever, ever more slowly') }[m.fate];
      const parts = [];
      if (m.start === 'bang') parts.push(kv(MA.t('age'), gyr(m.age)), kv('H_0t_0 =', MA.fmt(m.age, 4)));
      else if (m.start === 'bounce') parts.push(el('b', { text: MA.t('No Big Bang: smallest a = %s', MA.fmt(m.amin, 3)) }));
      else parts.push(el('b', { text: MA.t('No Big Bang: it has always expanded') }));
      parts.push(kv(MA.t('space'), shape), kv('\\Omega_k =', MA.fixed(abs(m.Ok) < 5e-4 ? 0 : m.Ok, 2)), kv(MA.t('future'), fate));
      if (m.amax !== null) parts.push(kv('a_{\\max} =', MA.fmt(m.amax, 3)));
      if (m.crunch !== null) parts.push(kv(MA.t('Big Crunch in'), gyr(m.crunch)));
      parts.push(kv('q_0 =', MA.fixed(m.q0, 2)));
      info.set(...parts.filter((p) => p));
    }
    legend([
      { label: MA.t('this universe'), color: S1 }, { label: MA.t('empty universe'), color: INK3, dash: true },
      { label: MA.t('acceleration begins'), color: S3, dot: 'hollow' },
      { label: MA.t('flat space') + COMMA + '$\\Omega_k = 0$', color: INK }, { label: MA.t('no acceleration today') + COMMA + '$q_0 = 0$', color: S3, dash: true },
    ]);
    draw();
  });
})();
