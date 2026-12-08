/* School Maths Atlas — figures for young children (ages 5–11).
   numberline, placevalue, fractionbar, clock, array, polygon, angle, chart.
   Keys and defaults: data/widgets.json (merged from data/widgets-local.json by tools/mkatlas.py).
   Every visible string goes through MA.t; the Chinese text is in inc/lang/zh-figures-local.php. */
(function () {
  'use strict';
  const MA = window.MA;
  const el = MA.el;
  const C = MA.cfg;
  const zh = () => window.MA_LANG === 'zh' || /^zh/i.test(document.documentElement.lang || '');
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ------------------------------------------------------------------ shared helpers
  const r2 = (v) => Math.round(v * 100) / 100;
  const minus = (s) => String(s).replace(/-/g, '−');
  const numStr = (v) => minus(String(+(+v).toFixed(6)));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a || 1; };
  /** Smallest fraction n/d (d ≤ maxD) equal to v, or null. */
  function rat(v, maxD = 1000) {
    for (let d = 1; d <= maxD; d++) {
      const n = Math.round(v * d);
      if (Math.abs(n / d - v) < 1e-9 * Math.max(1, Math.abs(v))) return [n, d];
    }
    return null;
  }
  const fracTeX = (n, d) => (n < 0 ? '-' : '') + (d === 1 ? String(Math.abs(n)) : '\\dfrac{' + Math.abs(n) + '}{' + d + '}');
  const cap1 = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
  const sep = () => MA.t(', ');
  /** rough text width: CJK characters are square */
  const tw = (s, size) => Array.from(String(s)).reduce((w, ch) => w + (ch.charCodeAt(0) > 0x2e80 ? size : size * 0.58), 0);

  function css() {
    if (document.getElementById('sw-css')) return;
    document.head.append(el('style', { id: 'sw-css', text: [
      '.sw .w-btn{min-height:42px;padding:8px 15px;font-size:.9rem}',
      '.sw .w-seg{flex-wrap:wrap}',
      '.sw .w-seg button{min-height:42px;padding:8px 12px;font-size:.9rem}',
      '.sw .w-btn:disabled{opacity:.4;cursor:default}',
      '.sw-step{display:inline-flex;align-items:center;gap:6px;font-size:.9rem;color:var(--ink-2)}',
      '.sw-step .nm{font-weight:600;color:var(--ink);margin-right:2px}',
      '.sw-step button{min-width:44px;min-height:44px;border-radius:12px;border:1px solid var(--rule-2);background:var(--paper);color:var(--ink);font-size:1.4rem;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation}',
      '.sw-step button:hover:not(:disabled){background:var(--hover)}',
      '.sw-step button:disabled{opacity:.35;cursor:default}',
      '.sw-step .v{min-width:2.1em;text-align:center;font-size:1.2rem;font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums}',
      '.sw-step.vert{flex-direction:column;gap:4px}',
      '.sw-cols{display:grid;gap:4px;padding:10px 0;border-top:1px solid var(--rule);margin:0 auto;width:100%}',
      '.sw-cols>div{display:flex;justify-content:center}',
      '.sw-grp{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px 12px}',
      '.sw-sw{display:inline-block;width:14px;height:14px;border-radius:4px;background:var(--c)}',
      '.sw-big{font-size:1.35rem;font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums}',
      '.sw-big .katex{font-size:1.1em}',
      '.sw-note{color:var(--accent-ink);font-weight:600}',
      '.sw .w-plot svg text{font-family:var(--font)}',
      '.sw [data-tap]{cursor:pointer}',
      '.sw [data-tap]:focus-visible{outline:none;stroke:var(--accent);stroke-width:3}',
    ].join('\n') }));
  }
  function setup(stage, cfg) {
    css();
    stage.classList.add('sw');
    MA.ui.title(stage, cfg.title);
  }
  function add(g, tag, attrs) { const e = el(tag, attrs); g.append(e); return e; }
  function txt(g, x, y, s, o = {}) {
    let st = 'fill:' + (o.color || 'var(--ink)') + ';font-size:' + (o.size || 16) + 'px;font-weight:' + (o.weight || 600) + ';font-variant-numeric:tabular-nums';
    if (o.halo) st += ';paint-order:stroke;stroke:var(--plot-bg);stroke-width:' + (o.halo === true ? 5 : o.halo) + 'px;stroke-linejoin:round';
    const e = el('text', { x: r2(x), y: r2(y), 'text-anchor': o.anchor || 'middle', style: st, text: s });
    if (o.mid) e.setAttribute('dominant-baseline', 'central');
    g.append(e);
    return e;
  }
  function line(g, x1, y1, x2, y2, color, w, extra) {
    return add(g, 'line', { x1: r2(x1), y1: r2(y1), x2: r2(x2), y2: r2(y2), style: 'stroke:' + color + ';stroke-width:' + (w || 2) + ';stroke-linecap:round' + (extra || '') });
  }
  /** Stacked fraction; y is the fraction bar. Returns its width. */
  function fracText(g, x, y, n, d, o = {}) {
    const size = o.size || 16, color = o.color || 'var(--ink)';
    const w = Math.max(String(n).length, String(d).length) * size * 0.62 + 4;
    txt(g, x, y - size * 0.2, String(n), { size, color, halo: o.halo, weight: o.weight });
    txt(g, x, y + size * 0.95, String(d), { size, color, halo: o.halo, weight: o.weight });
    line(g, x - w / 2, y, x + w / 2, y, color, Math.max(1.3, size / 11));
    return w;
  }
  /** An SVG of fixed width whose height may change (no handles). */
  function rawSvg(stage, W, H, label, maxW) {
    const wrap = el('div', { class: 'w-plot' });
    wrap.style.background = 'var(--plot-bg)';
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': label, preserveAspectRatio: 'xMidYMid meet' });
    svg.style.background = 'var(--plot-bg)';
    if (maxW) { svg.style.maxWidth = maxW + 'px'; svg.style.margin = '0 auto'; }
    wrap.append(svg);
    stage.append(wrap);
    return { wrap, svg, size(w, h) { svg.setAttribute('viewBox', `0 0 ${w} ${h}`); } };
  }
  /** MA.Plot whose data coordinates are viewBox pixels (y down), for draggable handles. */
  function pixPlot(stage, W, H, label, maxW) {
    const P = new MA.Plot(stage, { width: W, height: H, x: [0, W], y: [H, 0], grid: false, axes: false, ticks: false, pad: [0, 0, 0, 0], label });
    P.wrap.style.background = 'var(--plot-bg)';
    if (maxW) { P.svg.style.maxWidth = maxW + 'px'; P.svg.style.margin = '0 auto'; }
    return P;
  }
  function bigHandle(h, r) {
    const hit = h.el.querySelector('circle.hit');
    if (hit) hit.setAttribute('r', r || 26);
    return h;
  }
  /** − value + stepper with large buttons. o: label, value, min, max (numbers or functions), step, fmt, onChange, vertical, aria */
  function stepper(parent, o) {
    const lim = (x, d) => (typeof x === 'function' ? x() : x === undefined ? d : x);
    const step = o.step || 1;
    let v = o.value;
    const wrap = el('div', { class: 'sw-step' + (o.vertical ? ' vert' : '') });
    const nm = o.label ? el('span', { class: 'nm', text: o.label }) : null;
    const name = o.aria || o.label || '';
    const dn = el('button', { type: 'button', 'aria-label': '− ' + name, text: '−' });
    const up = el('button', { type: 'button', 'aria-label': '+ ' + name, text: '+' });
    const val = el('span', { class: 'v' });
    const show = () => {
      val.textContent = o.fmt ? o.fmt(v) : String(v);
      dn.disabled = v - step < lim(o.min, -Infinity) - 1e-9 || (o.canDown ? !o.canDown(v) : false);
      up.disabled = v + step > lim(o.max, Infinity) + 1e-9 || (o.canUp ? !o.canUp(v) : false);
    };
    const set = (nv, fire) => {
      nv = +(+nv).toFixed(9);
      v = clamp(nv, lim(o.min, -Infinity), lim(o.max, Infinity));
      show();
      if (fire && o.onChange) o.onChange(v);
    };
    dn.addEventListener('click', () => (o.onDown ? o.onDown() : set(v - step, true)));
    up.addEventListener('click', () => (o.onUp ? o.onUp() : set(v + step, true)));
    if (o.vertical) wrap.append(up, val, dn); else { if (nm) wrap.append(nm); wrap.append(dn, val, up); }
    if (o.vertical && nm) wrap.prepend(nm);
    parent.append(wrap);
    show();
    return { el: wrap, get: () => v, set, refresh: show };
  }
  function parseFrac(s) {
    const t = String(s).trim();
    let m = /^(\d+)\s*\/\s*(\d+)$/.exec(t);
    if (m) {
      const n = +m[1], d = +m[2];
      if (d < 1 || d > 24) throw new Error('denominators must be 1–24: ' + s);
      return [n, d];
    }
    m = /^(\d+)$/.exec(t);
    if (m) return [+m[1], 1];
    throw new Error('a fraction must look like 3/4: ' + s);
  }

  // ------------------------------------------------------------------ numberline
  MA.widget('numberline', (stage, cfg) => {
    setup(stage, cfg);
    const [a, b] = C.range(cfg.range, [0, 10]);
    const stepSrc = C.str(cfg.step, '1');
    const step = C.num(stepSrc);
    if (!(step > 0)) throw new Error('step must be positive');
    const nT = Math.round((b - a) / step + 1e-9);
    if (nT > 400) throw new Error('too many ticks: use a larger step or a shorter range');
    let mode = C.str(cfg.format, 'auto');
    if (!['auto', 'whole', 'fraction', 'mixed', 'decimal'].includes(mode)) throw new Error('format must be auto, whole, fraction, mixed or decimal');
    const D = (rat(step, 100) || [0, 0])[1];
    if (mode === 'auto') mode = stepSrc.includes('/') ? 'fraction' : (Number.isInteger(step) && Number.isInteger(a)) ? 'whole' : 'decimal';
    if ((mode === 'fraction' || mode === 'mixed') && !D) mode = 'decimal';
    const fracMode = mode === 'fraction' || mode === 'mixed';

    /** label parts of a value: {s} plain, or {neg, w, n, d} fraction / mixed number */
    function parts(v, simplify) {
      if (!fracMode) return { s: numStr(v) };
      const r = rat(v, 1000);
      if (!r) return { s: numStr(v) };
      let [n, d] = r;
      if (!simplify && D && d !== 1 && D % d === 0) { n *= D / d; d = D; }
      if (d === 1) return { s: minus(String(n)) };
      const neg = n < 0;
      n = Math.abs(n);
      if (mode === 'mixed' && n > d) return { neg, w: Math.floor(n / d), n: n % d, d };
      return { neg, n, d };
    }
    function texOf(v) {
      const p = parts(v, true);
      if (p.s !== undefined) return p.s.replace('−', '-');
      return (p.neg ? '-' : '') + (p.w ? p.w : '') + '\\tfrac{' + p.n + '}{' + p.d + '}';
    }
    function plain(v) {
      const p = parts(v, true);
      if (p.s !== undefined) return p.s;
      return (p.neg ? '−' : '') + (p.w ? p.w + ' ' : '') + p.n + '/' + p.d;
    }
    const size = 19;
    function labelWidth(v) {
      const p = parts(v, false);
      if (p.s !== undefined) return p.s.length * size * 0.6;
      return ((p.neg ? 1 : 0) + (p.w ? String(p.w).length : 0)) * size * 0.6 + Math.max(String(p.n).length, String(p.d).length) * size * 0.5 + 6;
    }
    function drawLabel(g, x, yTop, v, o = {}) {
      const p = parts(v, !!o.simplify);
      const color = o.color || 'var(--ink)';
      const sz = o.size || size;
      if (p.s !== undefined) { txt(g, x, yTop + sz * 0.85, p.s, { size: sz, color, halo: true }); return; }
      const fs = sz * 0.78;
      const fw = Math.max(String(p.n).length, String(p.d).length) * fs * 0.62 + 4;
      const pre = (p.neg ? '−' : '') + (p.w ? p.w : '');
      const pw = pre.length * sz * 0.6;
      const tot = pw + (pre ? 2 : 0) + fw;
      const yb = yTop + fs * 1.05;
      if (pre) txt(g, x - tot / 2 + pw / 2, yb + sz * 0.35, pre, { size: sz, color, halo: true });
      fracText(g, x - tot / 2 + (pre ? pw + 2 : 0) + fw / 2, yb, p.n, p.d, { size: fs, color, halo: true });
    }

    const points = C.list(cfg.points).map((s) => C.num(s));
    const jumps = C.list(cfg.jumps).map((s) => C.num(s.replace(/^\+/, '')));
    const start = C.has(cfg.start) ? C.num(cfg.start) : (a <= 0 && b >= 0 ? 0 : a);
    const pos = [start];
    jumps.forEach((j) => pos.push(pos[pos.length - 1] + j));
    if (jumps.length && pos.some((p) => p < a - 1e-9 || p > b + 1e-9)) throw new Error('the hops leave the number line: make the range wider');
    const levels = [];
    jumps.forEach((_, i) => {
      const lo = Math.min(pos[i], pos[i + 1]), hi = Math.max(pos[i], pos[i + 1]);
      let L = 1;
      for (let k = 0; k < i; k++) {
        const lo2 = Math.min(pos[k], pos[k + 1]), hi2 = Math.max(pos[k], pos[k + 1]);
        if (Math.min(hi, hi2) - Math.max(lo, lo2) > 1e-9) L = Math.max(L, levels[k] + 1);
      }
      levels.push(Math.min(L, 4));
    });
    const dragRaw = C.str(cfg.drag, '');
    const dragOn = dragRaw !== '' && !/^(false|no|off|0)$/i.test(dragRaw);
    const snap = C.num(cfg.snap, step);
    if (!(snap > 0)) throw new Error('snap must be positive');
    const snapV = (v) => clamp(+(Math.round(v / snap) * snap).toFixed(9), a, b);
    let dv = dragOn ? (/^(true|yes|on)$/i.test(dragRaw) ? snapV((a + b) / 2) : snapV(C.num(dragRaw))) : null;

    const W = 560, m = 36;
    const X = (v) => m + (v - a) / (b - a) * (W - 2 * m);
    const V = (x) => a + (x - m) / (W - 2 * m) * (b - a);
    const maxL = levels.length ? Math.max.apply(null, levels) : 0;
    const labH = fracMode ? size * 2.3 : size * 1.25;
    const y0 = 22 + (jumps.length ? 30 + maxL * 36 : 0) + (dragOn || points.length ? 40 : 10);
    const H = Math.round(y0 + 18 + labH + 10);
    const P = pixPlot(stage, W, H, MA.t('Number line'));
    let shown = C.bool(cfg.stepwise, false) ? 0 : jumps.length;

    // which ticks get a label: every k-th, k from 1, 2, 5, 10 … so that labels do not touch
    const pitch = (W - 2 * m) / Math.max(1, nT);
    let maxW = 0;
    for (let i = 0; i <= nT; i++) maxW = Math.max(maxW, labelWidth(a + i * step));
    const KS = [1, 2, 4, 5, 10, 20, 25, 50, 100, 200];
    let k = KS.find((q) => q * pitch >= maxW + 8) || 400;
    if (fracMode && k > 1 && D % k !== 0) k = KS.find((q) => q * pitch >= maxW + 8 && D % q === 0) || D;

    let h = null;
    const info = MA.ui.info(stage);
    if (jumps.length) {
      const bar = MA.ui.bar(stage);
      const back = MA.ui.button(bar, { label: '◀ ' + MA.t('Back'), onClick: () => { shown = Math.max(0, shown - 1); draw(); } });
      const next = MA.ui.button(bar, { label: MA.t('Next hop') + ' ▶', primary: true, onClick: () => { shown = Math.min(jumps.length, shown + 1); draw(); } });
      P.hopButtons = [back, next];
    }

    function draw() {
      P.clear();
      const g = P.layers.marks, gl = P.layers.labels;
      const ink = 'var(--ink)';
      const ln = add(g, 'path', { d: `M${m - 22},${y0}H${W - m + 22}`, style: 'stroke:' + ink + ';stroke-width:2.5;fill:none' });
      ln.setAttribute('marker-start', P.marker(ink));
      ln.setAttribute('marker-end', P.marker(ink));
      for (let i = 0; i <= nT; i++) {
        const v = a + i * step;
        const x = X(v);
        const idx = Math.round(v / step);
        const whole = Math.abs(v - Math.round(v)) < 1e-9;
        const big = fracMode ? whole : idx % k === 0;
        line(g, x, y0 - (big ? 11 : 7), x, y0 + (big ? 11 : 7), ink, big ? 2.4 : 1.6);
        if (idx % k === 0) drawLabel(gl, x, y0 + 15, v);
      }
      points.forEach((v) => {
        if (v < a - 1e-9 || v > b + 1e-9) return;
        add(g, 'circle', { cx: X(v), cy: y0, r: 7, style: 'fill:var(--series-4);stroke:var(--plot-bg);stroke-width:2' });
        drawLabel(gl, X(v), y0 - 46, v, { simplify: true, color: 'var(--series-4)', size: 16 });
      });
      for (let i = 0; i < shown; i++) {
        const xa = X(pos[i]), xb = X(pos[i + 1]);
        const up = jumps[i] >= 0;
        const color = up ? 'var(--series-1)' : 'var(--series-2)';
        const hh = 26 + levels[i] * 34 - 34 + Math.min(26, Math.abs(xb - xa) * 0.15);
        const kk = hh / 0.75;
        const arc = add(g, 'path', { d: `M${r2(xa)},${y0 - 3}C${r2(xa)},${r2(y0 - kk)} ${r2(xb)},${r2(y0 - kk)} ${r2(xb)},${y0 - 3}`, style: 'stroke:' + color + ';stroke-width:2.8;fill:none' });
        arc.setAttribute('marker-end', P.marker(color));
        const jv = Math.abs(jumps[i]);
        txt(gl, (xa + xb) / 2, y0 - hh - 7, (up ? '+' : '−') + plain(jv), { size: 17, color, halo: true, weight: 700 });
      }
      if (jumps.length) {
        add(g, 'circle', { cx: X(pos[0]), cy: y0, r: 7, style: 'fill:var(--series-3);stroke:var(--plot-bg);stroke-width:2' });
        if (shown) add(g, 'circle', { cx: X(pos[shown]), cy: y0, r: 7, style: 'fill:var(--series-1);stroke:var(--plot-bg);stroke-width:2' });
      }
      if (dragOn) {
        if (!h) {
          h = bigHandle(P.handle(X(dv), y0, {
            label: MA.t('Point on the number line'), r: 10, color: 'var(--accent)', step: snap * (W - 2 * m) / (b - a),
            constrain: (x) => [X(snapV(V(x))), y0],
            onDrag: (x) => { dv = snapV(V(x)); draw(); },
          }));
        } else h.set(X(dv), y0);
        h.el.setAttribute('aria-valuetext', plain(dv));
        drawLabel(P.layers.top, X(dv), y0 - 46, dv, { simplify: true, color: 'var(--accent)', size: 17 });
      }
      const parts = [];
      if (jumps.length) {
        let tex = texOf(pos[0]);
        for (let i = 0; i < shown; i++) tex += (jumps[i] >= 0 ? ' + ' : ' - ') + texOf(Math.abs(jumps[i]));
        tex += ' = ' + texOf(pos[shown]);
        parts.push(el('span', { class: 'sw-big' }, MA.texEl(tex)));
        if (shown < jumps.length) parts.push(el('span', { class: 'k', text: MA.t('Hop %d of %d', shown, jumps.length) }));
        const [back, next] = P.hopButtons;
        back.disabled = shown === 0;
        next.disabled = shown === jumps.length;
      }
      if (dragOn) {
        const s = el('span');
        s.append(el('span', { class: 'k', text: MA.t('The point is at') + ' ' }), el('b', {}, MA.texEl(texOf(dv))));
        parts.push(s);
      }
      if (parts.length) info.set(...parts); else info.el.hidden = true;
    }
    if (dragOn) P.onClick((x) => { if (h) h.set(x, y0, true); });
    draw();
  });

  // ------------------------------------------------------------------ placevalue
  const PLACES = [
    { name: 'Ones', one: '%d one', many: '%d ones', color: 'var(--series-3)' },
    { name: 'Tens', one: '%d ten', many: '%d tens', color: 'var(--series-1)' },
    { name: 'Hundreds', one: '%d hundred', many: '%d hundreds', color: 'var(--series-2)' },
    { name: 'Thousands', one: '%d thousand', many: '%d thousands', color: 'var(--series-4)' },
  ];
  const UP = ['10 ones → 1 ten', '10 tens → 1 hundred', '10 hundreds → 1 thousand'];
  const DOWN = ['1 ten → 10 ones', '1 hundred → 10 tens', '1 thousand → 10 hundreds'];
  MA.widget('placevalue', (stage, cfg) => {
    setup(stage, cfg);
    const n0 = C.int(cfg.number, 345);
    if (n0 < 0 || n0 > 9999) throw new Error('number must be between 0 and 9999');
    const NP = C.has(cfg.places) ? C.int(cfg.places) : Math.max(2, String(n0).length);
    if (NP < 1 || NP > 4) throw new Error('places must be 1, 2, 3 or 4');
    if (n0 >= Math.pow(10, NP)) throw new Error('the number has more digits than places');
    const regroup = C.bool(cfg.regroup, false);
    const cap = (k) => (regroup && k < NP - 1 ? 19 : 9);
    const pow = (k) => Math.pow(10, k);
    const digitsOf = (v) => Array.from({ length: NP }, (_, k) => Math.floor(v / pow(k)) % 10);
    let counts = digitsOf(n0);
    let notes = [];
    let flash = null;
    const value = () => counts.reduce((s, c, k) => s + c * pow(k), 0);
    const maxV = pow(NP) - 1;

    const colW = 140, W = Math.max(colW * NP, 300), cw = W / NP;
    const R = rawSvg(stage, W, 220, MA.t('Base-ten blocks'), Math.round(W * 1.55));
    const cols = el('div', { class: 'sw-cols', style: { gridTemplateColumns: `repeat(${NP}, 1fr)`, maxWidth: Math.round(W * 1.55) + 'px' } });
    stage.append(cols);
    const steppers = [];
    for (let col = 0; col < NP; col++) {
      const k = NP - 1 - col;
      const cell = el('div');
      cols.append(cell);
      steppers[k] = stepper(cell, {
        vertical: true, value: counts[k], aria: MA.t(PLACES[k].name),
        canUp: () => (regroup ? counts[k] < cap(k) : value() + pow(k) <= maxV),
        canDown: () => (regroup ? counts[k] > 0 : value() - pow(k) >= 0),
        onUp: () => change(k, +1), onDown: () => change(k, -1),
      });
    }
    let xbar = null;
    const xbtn = [];
    if (regroup && NP > 1) {
      xbar = MA.ui.bar(stage);
      for (let k = 0; k < NP - 1; k++) {
        xbtn.push([MA.ui.button(xbar, { label: MA.t(UP[k]), onClick: () => exchange(k, true) }),
          MA.ui.button(xbar, { label: MA.t(DOWN[k]), onClick: () => exchange(k, false) })]);
      }
    }
    const info = MA.ui.info(stage);

    function change(k, s) {
      flash = null;
      notes = [];
      if (regroup) {
        counts[k] = clamp(counts[k] + s, 0, cap(k));
      } else {
        const old = digitsOf(value());
        const nv = value() + s * pow(k);
        if (nv < 0 || nv > maxV) return;
        if (s > 0) for (let i = k; i < NP - 1 && old[i] === 9; i++) notes.push(MA.t(UP[i]));
        else {
          let j = k + 1;
          while (j < NP && old[j - 1] === 0) { j++; }
          if (old[k] === 0) for (let i = j - 1; i > k; i--) notes.push(MA.t(DOWN[i - 1]));
        }
        counts = digitsOf(nv);
      }
      draw();
    }
    function exchange(k, up) {
      notes = [];
      if (up) {
        if (counts[k] < 10 || counts[k + 1] >= cap(k + 1)) return;
        counts[k] -= 10; counts[k + 1] += 1;
        flash = { k: k + 1, i: counts[k + 1] - 1 };
      } else {
        if (counts[k + 1] < 1 || counts[k] > cap(k) - 10) return;
        counts[k + 1] -= 1; counts[k] += 10;
        flash = { k, from: counts[k] - 10 };
      }
      notes.push(MA.t(up ? UP[k] : DOWN[k]));
      draw();
    }
    function layout(k, i) {
      // position of the i-th block in column k (relative to the column's left edge and the body top)
      if (k === 0) { const r = Math.floor(i / 5); return [(cw - 5 * 19 + 3) / 2 + (i % 5) * 19, r * 19 + (r >= 2 ? 6 : 0)]; }
      if (k === 1) { const per = Math.max(1, Math.min(10, Math.floor((cw - 10) / 13))); return [(cw - Math.min(per, 10) * 13 + 3) / 2 + (i % per) * 13, Math.floor(i / per) * 128]; }
      const per = Math.max(1, Math.floor((cw - 8) / 44));
      return [(cw - per * 44 + 4) / 2 + (i % per) * 44, Math.floor(i / per) * 46];
    }
    function colHeight(k, n) {
      if (!n) return 0;
      const [, y] = layout(k, n - 1);
      return y + (k === 0 ? 16 : k === 1 ? 120 : 42);
    }
    function block(g, k, x, y, color, hi) {
      const st = (op) => 'fill:' + color + ';fill-opacity:' + op + ';stroke:' + (hi ? 'var(--accent)' : color) + ';stroke-width:' + (hi ? 3 : 1.3) + ';stroke-linejoin:round';
      if (k === 0) { add(g, 'rect', { x, y, width: 16, height: 16, rx: 2, style: st(0.55) }); return; }
      if (k === 1) {
        add(g, 'rect', { x, y, width: 10, height: 120, rx: 1.5, style: st(0.4) });
        for (let s = 1; s < 10; s++) line(g, x, y + s * 12, x + 10, y + s * 12, color, 1);
        return;
      }
      if (k === 2) {
        add(g, 'rect', { x, y, width: 40, height: 40, style: st(0.3) });
        for (let s = 1; s < 10; s++) { line(g, x + s * 4, y, x + s * 4, y + 40, color, 0.6, ';stroke-opacity:.6'); line(g, x, y + s * 4, x + 40, y + s * 4, color, 0.6, ';stroke-opacity:.6'); }
        return;
      }
      const s = 30, d = 10;
      add(g, 'path', { d: `M${x},${y + d}l${d},${-d}h${s}l${-d},${d}z`, style: st(0.6) });
      add(g, 'path', { d: `M${x + s},${y + d}l${d},${-d}v${s}l${-d},${d}z`, style: st(0.25) });
      add(g, 'rect', { x, y: y + d, width: s, height: s, style: st(0.4) });
      for (let q = 1; q < 3; q++) { line(g, x + q * 10, y + d, x + q * 10, y + d + s, color, 0.6); line(g, x, y + d + q * 10, x + s, y + d + q * 10, color, 0.6); }
    }
    function draw() {
      const svg = R.svg;
      svg.replaceChildren();
      const top = 46;
      let body = 130;
      for (let k = 0; k < NP; k++) body = Math.max(body, colHeight(k, counts[k]));
      const H = top + body + 14;
      R.size(W, H);
      for (let col = 0; col < NP; col++) {
        const k = NP - 1 - col, x0 = col * cw, pl = PLACES[k];
        add(svg, 'rect', { x: x0, y: 0, width: cw, height: H, style: 'fill:' + pl.color + ';fill-opacity:' + (col % 2 ? 0.05 : 0.09) });
        if (col) line(svg, x0, 0, x0, H, 'var(--rule-2)', 1.5);
        txt(svg, x0 + cw / 2, 30, MA.t(pl.name), { size: 22, color: pl.color, weight: 700 });
        for (let i = 0; i < counts[k]; i++) {
          const [dx, dy] = layout(k, i);
          const hi = flash && flash.k === k && (flash.i === i || (flash.from !== undefined && i >= flash.from));
          block(svg, k, x0 + dx, top + dy, pl.color, hi);
        }
      }
      for (let k = 0; k < NP; k++) steppers[k].set(counts[k]);
      let anyX = false;
      xbtn.forEach(([u, d], k) => {
        const okU = counts[k] >= 10 && counts[k + 1] < cap(k + 1), okD = counts[k + 1] >= 1 && counts[k] <= cap(k) - 10;
        u.style.display = okU ? '' : 'none';
        d.style.display = okD ? '' : 'none';
        anyX = anyX || okU || okD;
      });
      if (xbar) xbar.style.display = anyX ? '' : 'none';
      const v = value();
      const terms = [];
      for (let k = NP - 1; k >= 0; k--) if (counts[k]) terms.push(String(counts[k] * pow(k)));
      const over = counts.some((c) => c > 9);
      const expanded = (terms.length ? terms.join(' + ') : '0') + (over || terms.length > 1 ? ' = ' + v : '');
      const words = [];
      for (let k = NP - 1; k >= 0; k--) words.push(MA.t(counts[k] === 1 ? PLACES[k].one : PLACES[k].many, counts[k]));
      const out = [el('span', { class: 'sw-big', text: String(v) }), el('span', { class: 'sw-big', style: { fontWeight: 500 }, text: expanded }), el('span', { text: words.join(sep()) })];
      if (notes.length) out.push(el('span', { class: 'sw-note', text: notes.join(sep()) }));
      info.set(...out);
      R.svg.setAttribute('aria-label', MA.t('Base-ten blocks') + ': ' + words.join(sep()));
    }
    draw();
  });

  // ------------------------------------------------------------------ fractionbar
  MA.widget('fractionbar', (stage, cfg) => {
    setup(stage, cfg);
    const mode = C.str(cfg.mode, 'show');
    if (!['show', 'compare', 'wall'].includes(mode)) throw new Error('mode must be show, compare or wall');
    if (mode === 'wall') return fractionWall(stage, cfg);
    let shape = C.str(cfg.shape, 'bar');
    if (!['bar', 'circle'].includes(shape)) throw new Error('shape must be bar or circle');
    const maxden = clamp(C.int(cfg.maxden, 12), 2, 24);
    let fr = C.list(C.has(cfg.fractions) ? cfg.fractions : (mode === 'compare' ? '1/2; 2/3' : '3/4')).map(parseFrac);
    if (!fr.length) throw new Error('fractions is empty');
    if (mode === 'compare') { while (fr.length < 2) fr.push([1, 2]); fr = fr.slice(0, 2); }
    if (fr.length > 4) throw new Error('at most four fractions');
    const improper = C.bool(cfg.improper, fr.some(([n, d]) => n > d));
    const maxWholes = improper ? clamp(Math.max(2, ...fr.map(([n, d]) => Math.ceil(n / d))), 2, 4) : 1;
    const nmax = (d) => (improper ? maxWholes * d : d);
    fr = fr.map(([n, d]) => [Math.min(n, nmax(d)), d]);

    const W = 560, left = 76, right = 16, gap = 10;
    const R = rawSvg(stage, W, 200, MA.t('Fraction bars'));
    if (C.bool(cfg.toggle, true)) {
      const sbar = MA.ui.bar(stage);
      MA.ui.seg(sbar, { options: [['bar', MA.t('Bars')], ['circle', MA.t('Circles')]], value: shape, onChange: (v) => { shape = v; draw(); } });
    }
    const steps = [];
    if (C.bool(cfg.steppers, true)) {
      const bar = MA.ui.bar(stage);
      fr.forEach((f, i) => {
        const grp = el('div', { class: 'sw-grp' });
        grp.append(el('span', { class: 'sw-sw', style: '--c:' + C.color(i) }));
        const ns = stepper(grp, { label: MA.t('Top'), aria: MA.t('Numerator'), value: f[0], min: 0, max: () => nmax(fr[i][1]), onChange: (v) => { fr[i][0] = v; draw(); } });
        const ds = stepper(grp, { label: MA.t('Bottom'), aria: MA.t('Denominator'), value: f[1], min: 1, max: maxden, onChange: (v) => { fr[i][1] = v; fr[i][0] = Math.min(fr[i][0], nmax(v)); draw(); } });
        steps.push([ns, ds]);
        bar.append(grp);
      });
    }
    const info = MA.ui.info(stage);

    function draw() {
      const svg = R.svg;
      svg.replaceChildren();
      const u = (W - left - right - (maxWholes - 1) * gap) / maxWholes;
      const rad = Math.min(58, (W - left - right - (maxWholes - 1) * 16) / (2 * maxWholes) - 2);
      const rowH = shape === 'bar' ? 76 : 2 * rad + 26;
      const top = 14;
      const H = top + fr.length * rowH + 6;
      R.size(W, H);
      const ends = [];
      fr.forEach(([n, d], i) => {
        const y = top + i * rowH;
        const color = C.color(i);
        const cy = y + (shape === 'bar' ? 26 : rad + 4);
        fracText(svg, left / 2 - 4, cy - 2, n, d, { size: 24, color, weight: 700 });
        const wholes = Math.max(1, Math.ceil(n / d));
        for (let w = 0; w < wholes; w++) {
          if (shape === 'bar') {
            const x0 = left + w * (u + gap);
            for (let j = 0; j < d; j++) {
              const on = w * d + j < n;
              add(svg, 'rect', { x: r2(x0 + j * u / d), y, width: r2(u / d), height: 52,
                style: 'fill:' + (on ? color : 'var(--plot-bg)') + ';fill-opacity:' + (on ? 0.72 : 1) + ';stroke:var(--ink);stroke-width:1.5' });
            }
            add(svg, 'rect', { x: x0, y, width: r2(u), height: 52, rx: 2, style: 'fill:none;stroke:var(--ink);stroke-width:2.6' });
          } else {
            const cx = left + rad + 4 + w * (2 * rad + 16);
            if (d === 1) add(svg, 'circle', { cx, cy, r: rad, style: 'fill:' + (w < n ? color : 'var(--plot-bg)') + ';fill-opacity:' + (w < n ? 0.72 : 1) + ';stroke:var(--ink);stroke-width:2' });
            for (let j = 0; d > 1 && j < d; j++) {
              const on = w * d + j < n;
              const a0 = -Math.PI / 2 + j * 2 * Math.PI / d, a1 = a0 + 2 * Math.PI / d;
              const p = (t) => r2(cx + rad * Math.cos(t)) + ',' + r2(cy + rad * Math.sin(t));
              add(svg, 'path', { d: `M${cx},${cy}L${p(a0)}A${rad},${rad} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}Z`,
                style: 'fill:' + (on ? color : 'var(--plot-bg)') + ';fill-opacity:' + (on ? 0.72 : 1) + ';stroke:var(--ink);stroke-width:1.5;stroke-linejoin:round' });
            }
            add(svg, 'circle', { cx, cy, r: rad, style: 'fill:none;stroke:var(--ink);stroke-width:2.6' });
          }
        }
        const whole = Math.floor(n / d), rest = n / d - whole;
        ends.push(left + whole * (u + gap) + rest * u - (rest === 0 && whole > 0 ? gap : 0));
      });
      if (mode === 'compare' && shape === 'bar') {
        ends.forEach((x, i) => line(svg, x, top - 8, x, top + fr.length * rowH - 16, C.color(i), 2.5, ';stroke-dasharray:6 5'));
      }
      steps.forEach(([ns, ds], i) => { ns.set(fr[i][0]); ds.set(fr[i][1]); });
      const out = [];
      if (mode === 'compare') {
        const [[n1, d1], [n2, d2]] = fr;
        const s = n1 * d2 - n2 * d1;
        out.push(el('span', { class: 'sw-big' }, MA.texEl(fracTeX(n1, d1) + (s > 0 ? ' > ' : s < 0 ? ' < ' : ' = ') + fracTeX(n2, d2))));
        if (d1 !== d2) {
          const L = d1 * d2 / gcd(d1, d2);
          const conv = [[n1, d1], [n2, d2]].filter(([, d]) => d !== L).map(([n, d]) => fracTeX(n, d) + ' = ' + fracTeX(n * L / d, L));
          out.push(el('span', {}, MA.texEl(conv.join(',\\quad '))));
        }
        out.push(el('span', { class: 'k', text: s > 0 ? MA.t('The first fraction is bigger.') : s < 0 ? MA.t('The second fraction is bigger.') : MA.t('The two fractions are equal.') }));
      } else {
        fr.forEach(([n, d], i) => {
          let tex = fracTeX(n, d);
          const g = gcd(n, d);
          if (g > 1 && d > 1) tex += ' = ' + fracTeX(n / g, d / g);
          if (n > d && n % d) tex += ' = ' + Math.floor(n / d) + fracTeX(n % d, d);
          const v = n / d;
          tex += Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-9 ? ' = ' + String(+v.toFixed(3)) : ' \\approx ' + v.toFixed(2);
          const s = el('span', {}, el('span', { class: 'sw-sw', style: '--c:' + C.color(i) + ';margin-right:6px;vertical-align:-1px' }), MA.texEl(tex));
          out.push(s);
          if (fr.length === 1) out.push(el('span', { class: 'k', text: n <= d ? MA.t('%d of %d equal parts are shaded.', n, d) : MA.t('%d parts are shaded; each part is one of %d in a whole.', n, d) }));
        });
      }
      info.set(...out);
    }
    draw();
  });

  function fractionWall(stage, cfg) {
    const dens = C.list(C.has(cfg.rows) ? cfg.rows : '1;2;3;4;5;6;7;8;9;10;11;12').map((s) => C.int(s));
    if (!dens.length || dens.some((d) => d < 1 || d > 24)) throw new Error('rows must be denominators from 1 to 24');
    let sel = C.has(cfg.fractions) ? parseFrac(C.list(cfg.fractions)[0]) : null;
    if (sel && sel[0] > sel[1]) sel = null;
    const W = 540, left = 12, right = 12, rowH = 34, top = 12;
    const avail = W - left - right;
    const H = top + dens.length * rowH + 12;
    const R = rawSvg(stage, W, H, MA.t('Fraction wall'));
    const info = MA.ui.info(stage);
    function draw() {
      const svg = R.svg;
      svg.replaceChildren();
      const sv = sel ? sel[0] / sel[1] : null;
      dens.forEach((d, r) => {
        const y = top + r * rowH, color = C.color(r);
        const pw = avail / d;
        const exact = sv !== null && Math.abs(sv * d - Math.round(sv * d)) < 1e-9;
        for (let j = 0; j < d; j++) {
          const x = left + j * pw;
          const inside = sv !== null && (j + 1) / d <= sv + 1e-9;
          const op = inside ? (exact ? 0.75 : 0.4) : 0.14;
          const rc = add(svg, 'rect', { x: r2(x), y, width: r2(pw), height: rowH - 4, rx: 3, tabindex: 0, role: 'button', 'data-tap': '1', 'aria-label': d === 1 ? '1' : `${j + 1}/${d}`,
            style: 'fill:' + color + ';fill-opacity:' + op + ';stroke:var(--plot-bg);stroke-width:2' });
          const pick = () => { sel = [j + 1, d]; draw(); };
          rc.addEventListener('click', pick);
          rc.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
          const cx = x + pw / 2, cy = y + (rowH - 4) / 2;
          const g = add(svg, 'g', { style: 'pointer-events:none' });
          if (d === 1) txt(g, cx, cy, '1', { size: 16, mid: true, weight: 700 });
          else if (pw >= 30) fracText(g, cx, cy - 1, 1, d, { size: 11.5, weight: 700 });
          else txt(g, cx, cy, '1/' + d, { size: 9.5, mid: true });
        }
      });
      if (sv !== null) {
        const x = left + sv * avail;
        line(svg, x, top - 8, x, top + dens.length * rowH + 4, 'var(--accent)', 3);
        const eq = [];
        dens.forEach((d) => { const n = sv * d; if (Math.abs(n - Math.round(n)) < 1e-9 && !eq.some(([p, q]) => q === d)) eq.push([Math.round(n), d]); });
        info.set(el('span', { class: 'sw-big' }, MA.texEl(eq.map(([n, d]) => fracTeX(n, d)).join(' = '))),
          el('span', { class: 'k', text: MA.t('Pieces that end on the line are equivalent fractions.') }));
      } else info.set(el('span', { class: 'k', text: MA.t('Tap a piece to compare it with the other rows.') }));
    }
    draw();
  }

  // ------------------------------------------------------------------ clock
  const EN_HOURS = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
  const EN_NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const enNum = (n) => (n <= 20 ? EN_NUM[n] : 'twenty' + (n > 20 ? '-' + EN_NUM[n - 20] : ''));
  const CN = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
  const cnNum = (n) => (n <= 10 ? CN[n] : n < 20 ? '十' + CN[n - 10] : CN[Math.floor(n / 10)] + '十' + (n % 10 ? CN[n % 10] : ''));
  function timeWords(t) {
    const H = Math.floor(t / 60) % 24, M = t % 60;
    const h12 = H % 12, nx = (h12 + 1) % 12;
    if (zh()) {
      const hz = (h) => (h === 2 ? '两' : cnNum(h || 12));
      const hh = hz(h12);
      if (M === 0) return hh + '点整';
      if (M === 15) return hh + '点一刻';
      if (M === 30) return hh + '点半';
      if (M === 45) return hh + '点三刻';
      return hh + '点' + (M < 10 ? '零' + CN[M] : cnNum(M)) + '分';
    }
    const ho = EN_HOURS[h12], hn = EN_HOURS[nx];
    if (M === 0) return ho + " o'clock";
    if (M === 15) return 'quarter past ' + ho;
    if (M === 30) return 'half past ' + ho;
    if (M === 45) return 'quarter to ' + hn;
    if (M < 30) return M % 5 === 0 ? enNum(M) + ' past ' + ho : enNum(M) + (M === 1 ? ' minute' : ' minutes') + ' past ' + ho;
    const r = 60 - M;
    return r % 5 === 0 ? enNum(r) + ' to ' + hn : enNum(r) + (r === 1 ? ' minute' : ' minutes') + ' to ' + hn;
  }
  function parseTime(s) {
    const m = /^(\d{1,2})(?:[:.h](\d{1,2}))?\s*(am|pm)?$/i.exec(String(s).trim());
    if (!m) throw new Error('time must look like 3:30 or 15:30');
    let h = +m[1];
    const mi = m[2] ? +m[2] : 0;
    if (m[3]) { if (h < 1 || h > 12) throw new Error('with am/pm the hour must be 1–12'); h = (h % 12) + (m[3].toLowerCase() === 'pm' ? 12 : 0); }
    if (h > 23 || mi > 59) throw new Error('not a time: ' + s);
    return h * 60 + mi;
  }
  MA.widget('clock', (stage, cfg) => {
    setup(stage, cfg);
    let t = parseTime(C.str(cfg.time, '3:00'));
    const snap = clamp(C.int(cfg.snap, 1), 1, 30);
    const drag = C.bool(cfg.drag, true);
    let digital = C.bool(cfg.digital, true);
    let words = C.bool(cfg.words, false);
    const minuteNums = C.bool(cfg.minutes, false);
    const S = 400, c = 200, Rf = 186;
    const P = pixPlot(stage, S, S, MA.t('Clock'), 380);
    const Lm = minuteNums ? 140 : 156, Lh = minuteNums ? 82 : 92;
    const face = P.layers.fill;
    add(face, 'circle', { cx: c, cy: c, r: Rf, style: 'fill:var(--plot-bg);stroke:var(--ink);stroke-width:5' });
    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30, big = i % 5 === 0;
      const r1 = Rf - (big ? 18 : 9);
      line(face, c + r1 * Math.sin(a), c - r1 * Math.cos(a), c + (Rf - 3) * Math.sin(a), c - (Rf - 3) * Math.cos(a), big ? 'var(--ink)' : 'var(--ink-3)', big ? 3.5 : 1.6);
    }
    const rn = minuteNums ? Rf - 72 : Rf - 58;
    for (let hh = 1; hh <= 12; hh++) {
      const a = hh * Math.PI / 6;
      txt(face, c + rn * Math.sin(a), c - rn * Math.cos(a), String(hh), { size: minuteNums ? 28 : 31, weight: 700, mid: true });
      if (minuteNums) {
        const rm = Rf - 27;
        txt(face, c + rm * Math.sin(a), c - rm * Math.cos(a), String((hh * 5) % 60).padStart(2, '0'), { size: 13, color: 'var(--series-1)', mid: true, weight: 700 });
      }
    }
    const handG = P.layers.marks;
    const angM = () => (t % 60) * Math.PI / 30;
    const angH = () => (t % 720) * Math.PI / 360;
    const tip = (ang, L) => [c + L * Math.sin(ang), c - L * Math.cos(ang)];
    const angOf = (x, y) => { let a = Math.atan2(x - c, c - y); if (a < 0) a += 2 * Math.PI; return a; };
    const info = MA.ui.info(stage);
    let hm = null, hh = null;
    if (drag) {
      hh = bigHandle(P.handle(...tip(angH(), Lh), {
        label: MA.t('Hour hand'), color: 'var(--series-2)', r: 11,
        constrain: (x, y) => { const v = Math.round(angOf(x, y) / (2 * Math.PI) * 720 / snap) * snap % 720; return tip(v * Math.PI / 360, Lh); },
        onDrag: (x, y) => {
          const v = Math.round(angOf(x, y) / (2 * Math.PI) * 720 / snap) * snap % 720;
          let d = v - (t % 720);
          if (d > 360) d -= 720; if (d < -360) d += 720;
          t = (((t + d) % 1440) + 1440) % 1440;
          draw('h');
        },
      }));
      hm = bigHandle(P.handle(...tip(angM(), Lm), {
        label: MA.t('Minute hand'), color: 'var(--series-1)', r: 11,
        constrain: (x, y) => { const v = Math.round(angOf(x, y) / (2 * Math.PI) * 60 / snap) * snap % 60; return tip(v * Math.PI / 30, Lm); },
        onDrag: (x, y) => {
          const v = Math.round(angOf(x, y) / (2 * Math.PI) * 60 / snap) * snap % 60;
          let d = v - (t % 60);
          if (d > 30) d -= 60; if (d < -30) d += 60;
          t = (((t + d) % 1440) + 1440) % 1440;
          draw('m');
        },
      }));
    }
    const bar = MA.ui.bar(stage);
    const bump = (d) => { t = (((t + d) % 1440) + 1440) % 1440; draw(); };
    const grp = el('div', { class: 'sw-grp' });
    bar.append(grp);
    const stH = stepper(grp, { label: MA.t('Hours'), aria: MA.t('Hours'), value: 0, onDown: () => bump(-60), onUp: () => bump(60) });
    const stM = stepper(grp, { label: MA.t('Minutes'), aria: MA.t('Minutes'), value: 0, fmt: (v) => String(v).padStart(2, '0'), onDown: () => bump(-Math.max(snap, 5)), onUp: () => bump(Math.max(snap, 5)) });
    const bar2 = MA.ui.bar(stage);
    MA.ui.toggle(bar2, { label: MA.t('Digital time'), value: digital, onChange: (v) => { digital = v; draw(); } });
    MA.ui.toggle(bar2, { label: MA.t('In words'), value: words, onChange: (v) => { words = v; draw(); } });

    function draw(skip) {
      handG.replaceChildren();
      const [hx, hy] = tip(angH(), Lh), [mx, my] = tip(angM(), Lm);
      line(handG, c, c, hx, hy, 'var(--series-2)', 11);
      line(handG, c, c, mx, my, 'var(--series-1)', 6.5);
      add(handG, 'circle', { cx: c, cy: c, r: 9, style: 'fill:var(--ink)' });
      if (hh && skip !== 'h') { hh.x = hx; hh.y = hy; hh.redraw(); }
      if (hm && skip !== 'm') { hm.x = mx; hm.y = my; hm.redraw(); }
      const H = Math.floor(t / 60), M = t % 60;
      const mm = String(M).padStart(2, '0');
      const s12 = ((H % 12) || 12) + ':' + mm;
      const s24 = String(H).padStart(2, '0') + ':' + mm;
      stH.set(H); stM.set(M);
      if (hh) hh.el.setAttribute('aria-valuetext', s24);
      if (hm) hm.el.setAttribute('aria-valuetext', s24);
      const out = [];
      if (digital) {
        out.push(MA.ui.kv(MA.t('12-hour clock'), H < 12 ? MA.t('%s am', s12) : MA.t('%s pm', s12)));
        out.push(MA.ui.kv(MA.t('24-hour clock'), s24));
      }
      if (words) out.push(el('span', { class: 'sw-big', text: cap1(timeWords(t)) }));
      if (!out.length) out.push(el('span', { class: 'k', text: MA.t('What time does the clock show?') }));
      info.set(...out);
    }
    draw();
  });

  // ------------------------------------------------------------------ array
  MA.widget('array', (stage, cfg) => {
    setup(stage, cfg);
    let mode = C.str(cfg.mode, 'multiply');
    if (!['multiply', 'divide'].includes(mode)) throw new Error('mode must be multiply or divide');
    const max = clamp(C.int(cfg.max, 10), 2, 12);
    let rows = clamp(C.int(cfg.rows, 3), 1, max), cols = clamp(C.int(cfg.cols, 4), 1, max);
    let split = clamp(C.int(cfg.split, 0), 0, rows - 1);
    const maxTotal = clamp(C.int(cfg.maxtotal, 60), 4, 100);
    let total = clamp(C.int(cfg.total, 14), 1, maxTotal), group = clamp(C.int(cfg.group, 4), 1, 12);
    let rotated = false; // shown after a rotation: the equation keeps the old order too
    const W = 480, H = 380;
    const R = rawSvg(stage, W, H, MA.t('Array of dots'), 620);
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    let anim = null;
    const st = {};
    if (mode === 'multiply') {
      const grp = el('div', { class: 'sw-grp' });
      bar.append(grp);
      if (C.bool(cfg.steppers, true)) {
        st.r = stepper(grp, { label: MA.t('Rows'), value: rows, min: 1, max, onChange: (v) => { rows = v; split = Math.min(split, rows - 1); rotated = false; draw(); } });
        st.c = stepper(grp, { label: MA.t('Columns'), value: cols, min: 1, max, onChange: (v) => { cols = v; rotated = false; draw(); } });
      }
      if (C.bool(cfg.splitter, true) || split) st.s = stepper(grp, { label: MA.t('Split after row'), value: split, min: 0, max: () => rows - 1, fmt: (v) => (v ? String(v) : '–'), onChange: (v) => { split = v; draw(); } });
      if (C.bool(cfg.rotate, true)) MA.ui.button(bar, { label: '⟳ ' + MA.t('Turn round'), primary: true, onClick: rotate });
    } else {
      const grp = el('div', { class: 'sw-grp' });
      bar.append(grp);
      st.n = stepper(grp, { label: MA.t('Objects'), value: total, min: 1, max: maxTotal, onChange: (v) => { total = v; draw(); } });
      st.k = stepper(grp, { label: MA.t('Group size'), value: group, min: 1, max: 12, onChange: (v) => { group = v; draw(); } });
    }
    function grid(nr, nc) {
      const cell = Math.min(46, (W - 90) / nc, (H - 70) / nr);
      const gw = cell * nc, gh = cell * nr;
      const x0 = 60 + (W - 70 - gw) / 2, y0 = 48 + (H - 58 - gh) / 2;
      return { cell, x0, y0, at: (i, j) => [x0 + (j + 0.5) * cell, y0 + (i + 0.5) * cell + (split && i >= split && nr === rows ? 0 : 0)] };
    }
    function rotate() {
      if (anim) return;
      const A = grid(rows, cols), B = grid(cols, rows);
      const keepSplit = 0;
      const t0 = performance.now(), dur = reduceMotion ? 0 : 700;
      const svg = R.svg;
      const done = () => { anim = null; [rows, cols] = [cols, rows]; split = keepSplit; rotated = !rotated; if (st.r) { st.r.set(rows); st.c.set(cols); } draw(); };
      if (!dur) { done(); return; }
      const dots = Array.from(svg.querySelectorAll('circle[data-i]'));
      svg.querySelectorAll('[data-lbl]').forEach((e) => e.remove());
      const stepF = (now) => {
        const u = Math.min(1, (now - t0) / dur), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        dots.forEach((d) => {
          const i = +d.dataset.i, j = +d.dataset.j;
          const [ax, ay] = A.at(i, j), [bx, by] = B.at(j, i);
          d.setAttribute('cx', r2(ax + (bx - ax) * e)); d.setAttribute('cy', r2(ay + (by - ay) * e));
          d.setAttribute('r', r2((A.cell + (B.cell - A.cell) * e) * 0.34));
        });
        if (u < 1) anim = requestAnimationFrame(stepF); else done();
      };
      anim = requestAnimationFrame(stepF);
    }
    function drawMultiply(svg) {
      const G = grid(rows, cols);
      const r = G.cell * 0.34;
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
        const [x, y] = G.at(i, j);
        const color = split && i >= split ? 'var(--series-2)' : 'var(--series-1)';
        add(svg, 'circle', { cx: r2(x), cy: r2(y), r: r2(r), 'data-i': i, 'data-j': j, style: 'fill:' + color });
      }
      const g = add(svg, 'g', { 'data-lbl': 1 });
      txt(g, G.x0 + G.cell * cols / 2, G.y0 - 14, String(cols), { size: 22, weight: 700, color: 'var(--ink-2)' });
      line(g, G.x0 + 4, G.y0 - 6, G.x0 + G.cell * cols - 4, G.y0 - 6, 'var(--ink-3)', 1.5);
      if (split) {
        const ys = G.y0 + split * G.cell;
        line(g, G.x0 - 18, ys, G.x0 + G.cell * cols + 10, ys, 'var(--accent)', 3, ';stroke-dasharray:8 6');
        txt(g, G.x0 - 16, G.y0 + split * G.cell / 2, String(split), { size: 22, weight: 700, color: 'var(--series-1)', anchor: 'end', mid: true });
        txt(g, G.x0 - 16, ys + (rows - split) * G.cell / 2, String(rows - split), { size: 22, weight: 700, color: 'var(--series-2)', anchor: 'end', mid: true });
      } else {
        txt(g, G.x0 - 16, G.y0 + G.cell * rows / 2, String(rows), { size: 22, weight: 700, color: 'var(--ink-2)', anchor: 'end', mid: true });
      }
      line(g, G.x0 - 8, G.y0 + 4, G.x0 - 8, G.y0 + G.cell * rows - 4, 'var(--ink-3)', 1.5);
      const p = rows * cols;
      const out = [el('span', { class: 'sw-big', text: (rotated ? cols + ' × ' + rows + ' = ' : '') + rows + ' × ' + cols + ' = ' + p })];
      if (split) out.push(el('span', { class: 'sw-big', style: { fontWeight: 500 }, text: `${rows} × ${cols} = ${split} × ${cols} + ${rows - split} × ${cols} = ${split * cols} + ${(rows - split) * cols} = ${p}` }));
      out.push(el('span', { class: 'k', text: MA.t('%d rows of %d', rows, cols) }));
      if (rotated) out.push(el('span', { class: 'sw-note', text: MA.t('Turned round: the same dots, so the same answer.') }));
      info.set(...out);
      if (st.s) st.s.set(split);
    }
    function drawDivide(svg) {
      const q = Math.floor(total / group), rem = total % group;
      const nb = q + (rem ? 1 : 0);
      const per = group <= 5 ? group : Math.ceil(group / Math.ceil(group / 6));
      const inRows = Math.ceil(group / per);
      let best = null;
      for (let cell = 34; cell >= 9; cell -= 1) {
        const bw = per * cell + 12, bh = inRows * cell + 12;
        const perRow = Math.max(1, Math.floor((W - 20 + 10) / (bw + 10)));
        const nrow = Math.ceil(nb / perRow);
        if (nrow * (bh + 10) <= H - 20) { best = { cell, bw, bh, perRow }; break; }
      }
      if (!best) best = { cell: 9, bw: per * 9 + 12, bh: inRows * 9 + 12, perRow: Math.max(1, Math.floor((W - 10) / (per * 9 + 22))) };
      const { cell, bw, bh, perRow } = best;
      const nrow = Math.ceil(nb / perRow);
      const usedW = Math.min(nb, perRow) * (bw + 10) - 10;
      const usedH = nrow * (bh + 10) - 10;
      const H2 = Math.max(150, usedH + 40);
      R.size(W, H2);
      const ox = (W - usedW) / 2, oy = (H2 - usedH) / 2;
      for (let gI = 0; gI < nb; gI++) {
        const isRem = gI === q;
        const n = isRem ? rem : group;
        const bx = ox + (gI % perRow) * (bw + 10), by = oy + Math.floor(gI / perRow) * (bh + 10);
        const color = isRem ? 'var(--series-2)' : 'var(--series-1)';
        add(svg, 'rect', { x: r2(bx), y: r2(by), width: r2(isRem ? bw : bw), height: r2(bh), rx: 10,
          style: 'fill:' + color + ';fill-opacity:.08;stroke:' + color + ';stroke-width:2' + (isRem ? ';stroke-dasharray:6 5' : '') });
        for (let i = 0; i < n; i++) {
          add(svg, 'circle', { cx: r2(bx + 6 + (i % per + 0.5) * cell), cy: r2(by + 6 + (Math.floor(i / per) + 0.5) * cell), r: r2(cell * 0.34), style: 'fill:' + color });
        }
      }
      const eq = rem ? MA.t('%d ÷ %d = %d remainder %d', total, group, q, rem) : `${total} ÷ ${group} = ${q}`;
      const out = [el('span', { class: 'sw-big', text: eq })];
      out.push(el('span', { class: 'k', text: q === 1 ? MA.t('1 group of %d', group) : MA.t('%d groups of %d', q, group) }));
      if (rem) out.push(el('span', { class: 'sw-note', text: MA.t('%d left over', rem) }));
      info.set(...out);
    }
    function draw() {
      const svg = R.svg;
      svg.replaceChildren();
      if (mode === 'multiply') { R.size(W, H); drawMultiply(svg); } else drawDivide(svg);
    }
    draw();
  });

  // ------------------------------------------------------------------ polygon
  const NGON = ['', '', '', 'triangle', 'quadrilateral', 'pentagon', 'hexagon', 'heptagon', 'octagon', 'nonagon', 'decagon', 'hendecagon', 'dodecagon'];
  MA.widget('polygon', (stage, cfg) => {
    setup(stage, cfg);
    const custom = C.points(cfg.points);
    if (custom.length && (custom.length < 3 || custom.length > 12)) throw new Error('points needs 3 to 12 corners');
    let n = custom.length || clamp(C.int(cfg.sides, 5), 3, 12);
    const side = C.num(cfg.size, 4);
    if (!(side > 0)) throw new Error('size must be positive');
    const unit = C.str(cfg.unit, '');
    const grid = C.bool(cfg.grid, custom.length > 0);
    let dragOn = C.bool(cfg.drag, custom.length > 0);
    const show = { sym: C.bool(cfg.symmetry, false), ang: C.bool(cfg.angles, false), len: C.bool(cfg.lengths, false), dia: C.bool(cfg.diagonals, false) };
    const W = 480, H = 420;
    const P = pixPlot(stage, W, H, MA.t('Polygon'), 560);
    let s = 40, ox = W / 2, oy = H / 2;
    let V = [];
    const toPx = ([x, y]) => [ox + x * s, oy - y * s];
    const toU = (px, py) => [(px - ox) / s, (oy - py) / s];
    const snapU = (v) => (grid ? Math.round(v * 2) / 2 : Math.round(v * 10) / 10);
    function regular(k) {
      const Rr = side / (2 * Math.sin(Math.PI / k));
      const out = [];
      for (let i = 0; i < k; i++) { const a = -Math.PI / 2 - Math.PI / k + 2 * Math.PI * i / k; out.push([Rr * Math.cos(a), Rr * Math.sin(a)]); }
      // centre the bounding box vertically (odd polygons sit high otherwise)
      const ys = out.map((p) => p[1]);
      const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
      return out.map(([x, y]) => [x, y - cy]);
    }
    function fit(pts) {
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
      s = Math.min(70, (W - 120) / Math.max(w, 1e-9), (H - 120) / Math.max(h, 1e-9));
      if (grid) s = Math.max(14, Math.floor(s));
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
      ox = W / 2 - cx * s; oy = H / 2 + cy * s;
      if (grid) { ox = Math.round(ox / (s / 2)) * (s / 2); oy = Math.round(oy / (s / 2)) * (s / 2); }
    }
    function reset(k) {
      n = k;
      V = custom.length && k === custom.length && !reset.done ? custom.map((p) => p.slice()) : regular(k);
      reset.done = true;
      fit(V);
      makeHandles();
    }
    let handles = [];
    function makeHandles() {
      handles.forEach((h) => h.el.remove());
      handles = [];
      P.handles = [];
      if (!dragOn) return;
      V.forEach((p, i) => {
        const h = bigHandle(P.handle(...toPx(p), {
          label: MA.t('Corner %d', i + 1), r: 9,
          constrain: (px, py) => { const [x, y] = toU(clamp(px, 14, W - 14), clamp(py, 14, H - 14)); return toPx([snapU(x), snapU(y)]); },
          onDrag: (px, py) => { V[i] = toU(px, py).map((v) => +v.toFixed(6)); draw(); },
        }), 22);
        handles.push(h);
      });
    }
    const bar = MA.ui.bar(stage);
    const grp = el('div', { class: 'sw-grp' });
    bar.append(grp);
    const sides = stepper(grp, { label: MA.t('Sides'), value: n, min: 3, max: 12, onChange: (v) => { reset(v); draw(); } });
    MA.ui.button(grp, { label: MA.t('Regular shape'), onClick: () => { reset(n); draw(); } });
    MA.ui.toggle(grp, { label: MA.t('Move corners'), value: dragOn, onChange: (v) => { dragOn = v; makeHandles(); draw(); } });
    const bar2 = MA.ui.bar(stage);
    MA.ui.toggle(bar2, { label: MA.t('Lines of symmetry'), value: show.sym, onChange: (v) => { show.sym = v; draw(); } });
    MA.ui.toggle(bar2, { label: MA.t('Angles'), value: show.ang, onChange: (v) => { show.ang = v; draw(); } });
    MA.ui.toggle(bar2, { label: MA.t('Side lengths'), value: show.len, onChange: (v) => { show.len = v; draw(); } });
    MA.ui.toggle(bar2, { label: MA.t('Diagonals'), value: show.dia, onChange: (v) => { show.dia = v; draw(); } });
    const info = MA.ui.info(stage);

    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    function analyse() {
      const k = V.length;
      let area2 = 0;
      for (let i = 0; i < k; i++) { const p = V[i], q = V[(i + 1) % k]; area2 += p[0] * q[1] - q[0] * p[1]; }
      const ccw = area2 > 0;
      const angles = V.map((v, i) => {
        const p = V[(i + k - 1) % k], q = V[(i + 1) % k];
        const au = Math.atan2(p[1] - v[1], p[0] - v[0]), aw = Math.atan2(q[1] - v[1], q[0] - v[0]);
        let d = ccw ? au - aw : aw - au;
        d = ((d % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        return { deg: d * 180 / Math.PI, from: ccw ? aw : au, span: d };
      });
      const lens = V.map((p, i) => dist(p, V[(i + 1) % k]));
      const L = Math.max(...lens);
      // the sides must not cross
      const cross = (a, b, c2, d) => {
        const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
        const d1 = o(c2, d, a), d2 = o(c2, d, b), d3 = o(a, b, c2), d4 = o(a, b, d);
        return ((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0)) && Math.abs(d1) > 1e-9 && Math.abs(d2) > 1e-9;
      };
      let simple = Math.abs(area2) > 1e-9;
      for (let i = 0; i < k && simple; i++) for (let j = i + 2; j < k; j++) {
        if (i === 0 && j === k - 1) continue;
        if (cross(V[i], V[(i + 1) % k], V[j], V[(j + 1) % k])) { simple = false; break; }
      }
      // symmetry: an axis goes through the centroid of the corners and a corner or a side's midpoint
      const cx = V.reduce((t, p) => t + p[0], 0) / k, cy = V.reduce((t, p) => t + p[1], 0) / k;
      const tol = 0.02 * Math.max(...V.map((p) => Math.hypot(p[0] - cx, p[1] - cy)));
      const axes = [];
      if (simple) {
        const cands = V.concat(V.map((p, i) => [(p[0] + V[(i + 1) % k][0]) / 2, (p[1] + V[(i + 1) % k][1]) / 2]));
        cands.forEach((q) => {
          const dx = q[0] - cx, dy = q[1] - cy, len = Math.hypot(dx, dy);
          if (len < tol) return;
          const ux = dx / len, uy = dy / len;
          const ang = ((Math.atan2(uy, ux) % Math.PI) + Math.PI) % Math.PI;
          if (axes.some((a) => Math.min(Math.abs(a - ang), Math.PI - Math.abs(a - ang)) < 1e-3)) return;
          const refl = ([x, y]) => { const px = x - cx, py = y - cy, d = px * ux + py * uy; return [cx + 2 * d * ux - px, cy + 2 * d * uy - py]; };
          for (let sh = 0; sh < k; sh++) {
            let ok = true;
            for (let i = 0; i < k && ok; i++) if (dist(refl(V[i]), V[((sh - i) % k + k) % k]) > tol) ok = false;
            if (ok) { axes.push(ang); break; }
          }
        });
      }
      const eqLen = lens.every((l) => Math.abs(l - lens[0]) < 1e-3 * L);
      const eqAng = angles.every((a) => Math.abs(a.deg - angles[0].deg) < 0.5);
      let name = NGON[k];
      if (simple) {
        const right = (a) => Math.abs(a.deg - 90) < 0.5;
        const same = (x, y) => Math.abs(x - y) < 1e-3 * L;
        if (k === 3) {
          if (eqLen) name = 'equilateral triangle';
          else {
            const iso = same(lens[0], lens[1]) || same(lens[1], lens[2]) || same(lens[0], lens[2]);
            name = angles.some(right) ? (iso ? 'right-angled isosceles triangle' : 'right-angled triangle') : iso ? 'isosceles triangle' : 'scalene triangle';
          }
        } else if (k === 4) {
          const convex = angles.every((a) => a.deg < 180 - 1e-6);
          const par = (i) => { const a = V[i], b = V[(i + 1) % 4], c2 = V[(i + 2) % 4], d = V[(i + 3) % 4]; const u = [b[0] - a[0], b[1] - a[1]], w = [c2[0] - d[0], c2[1] - d[1]]; return Math.abs(u[0] * w[1] - u[1] * w[0]) < 1e-3 * L * L; };
          const p0 = par(0), p1 = par(1);
          if (convex) {
            if (p0 && p1) name = eqLen ? (angles.every(right) ? 'square' : 'rhombus') : angles.every(right) ? 'rectangle' : 'parallelogram';
            else if ((same(lens[0], lens[1]) && same(lens[2], lens[3])) || (same(lens[1], lens[2]) && same(lens[3], lens[0]))) name = 'kite';
            else if (p0 || p1) name = 'trapezium';
          }
        } else if (eqLen && eqAng) name = 'regular ' + NGON[k];
      }
      return { angles, lens, simple, axes, name, cx, cy };
    }
    function draw() {
      P.clear();
      const g = P.layers.marks, gf = P.layers.fill, gl = P.layers.labels;
      if (grid) {
        const gg = P.layers.bg;
        gg.replaceChildren();
        for (let x = ox % s; x <= W; x += s) line(gg, x, 0, x, H, 'var(--grid)', 1);
        for (let y = oy % s; y <= H; y += s) line(gg, 0, y, W, y, 'var(--grid)', 1);
      } else P.layers.bg.replaceChildren();
      const A = analyse();
      const px = V.map(toPx);
      const d = px.map((p, i) => (i ? 'L' : 'M') + r2(p[0]) + ',' + r2(p[1])).join('') + 'Z';
      add(gf, 'path', { d, style: 'fill:var(--series-1);fill-opacity:.16;stroke:none' });
      if (show.dia) {
        for (let i = 0; i < V.length; i++) for (let j = i + 2; j < V.length; j++) {
          if (i === 0 && j === V.length - 1) continue;
          line(g, px[i][0], px[i][1], px[j][0], px[j][1], 'var(--series-3)', 2, ';stroke-dasharray:5 5');
        }
      }
      if (show.sym) {
        const ext = Math.max(...V.map((p) => Math.hypot(p[0] - A.cx, p[1] - A.cy))) * 1.25;
        A.axes.forEach((a) => {
          const p1 = toPx([A.cx - ext * Math.cos(a), A.cy - ext * Math.sin(a)]), p2 = toPx([A.cx + ext * Math.cos(a), A.cy + ext * Math.sin(a)]);
          line(g, p1[0], p1[1], p2[0], p2[1], 'var(--series-2)', 2.5, ';stroke-dasharray:10 6');
        });
      }
      add(g, 'path', { d, style: 'fill:none;stroke:var(--ink);stroke-width:3;stroke-linejoin:round' });
      if (show.ang) {
        A.angles.forEach((an, i) => {
          const [vx, vy] = px[i];
          const lp = px[(i + V.length - 1) % V.length], lq = px[(i + 1) % V.length];
          const rr = Math.max(10, Math.min(24, 0.35 * Math.min(Math.hypot(lp[0] - vx, lp[1] - vy), Math.hypot(lq[0] - vx, lq[1] - vy))));
          const at = (t, rad) => [vx + rad * Math.cos(t), vy - rad * Math.sin(t)];
          if (Math.abs(an.deg - 90) < 0.5) {
            const p1 = at(an.from, rr * 0.75), p3 = at(an.from + an.span, rr * 0.75), p2 = at(an.from + an.span / 2, rr * 0.75 * Math.SQRT2);
            add(g, 'path', { d: `M${r2(p1[0])},${r2(p1[1])}L${r2(p2[0])},${r2(p2[1])}L${r2(p3[0])},${r2(p3[1])}`, style: 'fill:none;stroke:var(--accent);stroke-width:2' });
          } else {
            const pts = [];
            for (let q = 0; q <= 24; q++) pts.push(at(an.from + an.span * q / 24, rr));
            add(g, 'path', { d: `M${vx},${vy}` + pts.map((p) => 'L' + r2(p[0]) + ',' + r2(p[1])).join('') + 'Z', style: 'fill:var(--accent);fill-opacity:.18;stroke:var(--accent);stroke-width:2' });
          }
          const lr = rr + (an.deg < 45 ? 26 : 18);
          const [tx, ty] = at(an.from + an.span / 2, lr);
          txt(gl, tx, ty, Math.round(an.deg) + '°', { size: 15, color: 'var(--accent)', halo: true, mid: true, weight: 700 });
        });
      }
      if (show.len) {
        let area2 = 0;
        for (let i = 0; i < V.length; i++) { const p = V[i], q = V[(i + 1) % V.length]; area2 += p[0] * q[1] - q[0] * p[1]; }
        V.forEach((p, i) => {
          const q = V[(i + 1) % V.length];
          const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
          const l = dist(p, q) || 1;
          let nx = (q[1] - p[1]) / l, ny = -(q[0] - p[0]) / l;
          if (area2 < 0) { nx = -nx; ny = -ny; }
          const [tx, ty] = toPx([mx, my]);
          txt(gl, tx + nx * 20, ty - ny * 20, numStr(Math.round(dist(p, q) * 10) / 10) + (unit ? ' ' + unit : ''), { size: 16, halo: true, mid: true, weight: 700, color: 'var(--series-4)' });
        });
      }
      px.forEach(([x, y]) => add(g, 'circle', { cx: r2(x), cy: r2(y), r: 4.5, style: 'fill:var(--ink)' }));
      handles.forEach((h, i) => { [h.x, h.y] = toPx(V[i]); h.redraw(); });
      sides.set(V.length);
      const out = [el('span', { class: 'sw-big', text: cap1(MA.t(A.name)) })];
      if (!A.simple) out.push(el('span', { class: 'sw-note', text: MA.t('The sides cross, so this is not a simple polygon.') }));
      out.push(MA.ui.kv(MA.t('Sides'), String(V.length)));
      if (show.ang && A.simple) out.push(MA.ui.kv(MA.t('Sum of the angles'), `(${V.length} − 2) × 180° = ${(V.length - 2) * 180}°`));
      if (show.sym && A.simple) out.push(MA.ui.kv(MA.t('Lines of symmetry'), String(A.axes.length)));
      if (show.dia) out.push(MA.ui.kv(MA.t('Diagonals'), String(V.length * (V.length - 3) / 2)));
      info.set(...out);
    }
    reset(n);
    draw();
  });

  // ------------------------------------------------------------------ angle
  const ANGLE_TYPES = { zero: 'Zero angle', acute: 'Acute angle', right: 'Right angle', obtuse: 'Obtuse angle', straight: 'Straight angle', reflex: 'Reflex angle', full: 'Full turn' };
  MA.widget('angle', (stage, cfg) => {
    setup(stage, cfg);
    const reflex = C.bool(cfg.reflex, true);
    const snap = clamp(C.num(cfg.snap, 1), 0.5, 45);
    let deg = clamp(C.num(cfg.angle, 50), 0, reflex ? 360 : 180);
    let prot = C.bool(cfg.protractor, true);
    const turn = C.bool(cfg.turn, false);
    const fixed = C.bool(cfg.fixed, false);
    const W = 460, H = reflex ? 440 : 270;
    const cx = W / 2, cy = reflex ? H / 2 : H - 34;
    const Ro = 196, Ri = 132, La = 190;
    const P = pixPlot(stage, W, H, MA.t('Angle'), reflex ? 460 : 620);
    const at = (dg, r) => [cx + r * Math.cos(dg * Math.PI / 180), cy - r * Math.sin(dg * Math.PI / 180)];
    let h = null;
    if (!fixed) {
      h = bigHandle(P.handle(...at(deg, La), {
        label: MA.t('Moving arm'), r: 11,
        constrain: (x, y) => [x, y],
        onDrag: (x, y) => {
          let a = Math.atan2(cy - y, x - cx) * 180 / Math.PI;
          if (a < 0) a += 360;
          let v = Math.round(a / snap) * snap;
          if (!reflex && v > 180) v = a > 270 ? 0 : 180;
          // crossing the fixed arm keeps 0 and 360 apart: stay at the end you came from
          if (reflex && Math.abs(v - deg) > 180) v = deg > 180 ? 360 : 0;
          if (v === 360 && deg < 180) v = 0;
          deg = clamp(v, 0, reflex ? 360 : 180);
          draw();
        },
        onEnd: () => draw(),
      }));
    }
    const bar = MA.ui.bar(stage);
    const grp = el('div', { class: 'sw-grp' });
    bar.append(grp);
    const stA = fixed ? null : stepper(grp, { label: MA.t('Turn'), aria: MA.t('Angle'), value: deg, fmt: (v) => numStr(v) + '°', onDown: () => { deg = clamp(+(deg - snap).toFixed(6), 0, reflex ? 360 : 180); draw(); }, onUp: () => { deg = clamp(+(deg + snap).toFixed(6), 0, reflex ? 360 : 180); draw(); } });
    MA.ui.toggle(grp, { label: MA.t('Protractor'), value: prot, onChange: (v) => { prot = v; draw(); } });
    const info = MA.ui.info(stage);
    function kind(d) {
      const e = 1e-6;
      if (d < e) return 'zero';
      if (d < 90 - e) return 'acute';
      if (d < 90 + e) return 'right';
      if (d < 180 - e) return 'obtuse';
      if (d < 180 + e) return 'straight';
      if (d < 360 - e) return 'reflex';
      return 'full';
    }
    function draw() {
      P.clear();
      const g = P.layers.marks, gf = P.layers.fill, gl = P.layers.labels;
      const full = reflex && deg > 180;
      if (prot) {
        const span = full ? 360 : 180;
        const p = (dg, r) => at(dg, r).map(r2).join(',');
        const band = full
          ? `M${p(0, Ro)}A${Ro},${Ro} 0 1 0 ${p(180, Ro)}A${Ro},${Ro} 0 1 0 ${p(0, Ro)}ZM${p(0, Ri)}A${Ri},${Ri} 0 1 1 ${p(180, Ri)}A${Ri},${Ri} 0 1 1 ${p(0, Ri)}Z`
          : `M${p(0, Ro)}A${Ro},${Ro} 0 0 0 ${p(180, Ro)}L${p(180, Ri)}A${Ri},${Ri} 0 0 1 ${p(0, Ri)}Z`;
        add(gf, 'path', { d: band, style: 'fill:var(--series-1);fill-opacity:.08;stroke:var(--ink-3);stroke-width:1.5;fill-rule:evenodd' });
        for (let a = 0; a <= span; a += 1) {
          if (full && a === 360) break;
          const L = a % 10 === 0 ? 16 : a % 5 === 0 ? 11 : 6;
          const [x1, y1] = at(a, Ro), [x2, y2] = at(a, Ro - L);
          line(gf, x1, y1, x2, y2, 'var(--ink-3)', a % 10 === 0 ? 1.6 : 1);
          if (a % (full ? 30 : 10) === 0) {
            const [tx, ty0] = at(a, Ro - 28);
            const ty = a % 180 === 0 ? ty0 - 9 : ty0;
            txt(gf, tx, ty, String(a), { size: 12.5, color: 'var(--ink-2)', mid: true });
          }
        }
        if (!full) line(gf, cx - Ro, cy, cx + Ro, cy, 'var(--ink-3)', 1.5);
        add(gf, 'circle', { cx, cy, r: 3, style: 'fill:var(--ink-3)' });
      }
      // angle marker
      const rr = 46;
      if (kind(deg) === 'right') {
        const q = rr * 0.62;
        add(g, 'rect', { x: cx, y: cy - q, width: q, height: q, style: 'fill:var(--series-2);fill-opacity:.2' });
        add(g, 'path', { d: `M${cx + q},${cy}L${cx + q},${cy - q}L${cx},${cy - q}`, style: 'fill:none;stroke:var(--series-2);stroke-width:2.5' });
      } else if (deg > 0) {
        const pts = [];
        const N = Math.max(4, Math.ceil(deg / 4));
        for (let i = 0; i <= N; i++) pts.push(at(deg * i / N, rr));
        add(g, 'path', { d: `M${cx},${cy}` + pts.map((p) => 'L' + r2(p[0]) + ',' + r2(p[1])).join('') + 'Z', style: 'fill:var(--series-2);fill-opacity:.2;stroke:var(--series-2);stroke-width:2.5;stroke-linejoin:round' });
      }
      const [ax, ay] = at(0, La), [bx, by] = at(deg, La);
      line(g, cx, cy, ax, ay, 'var(--ink)', 5);
      line(g, cx, cy, bx, by, 'var(--series-1)', 5);
      add(g, 'circle', { cx, cy, r: 6, style: 'fill:var(--ink)' });
      const [lx, ly] = at(deg / 2 || 0, deg < 25 ? rr + 44 : rr + 30);
      txt(gl, lx, ly, numStr(deg) + '°', { size: 22, weight: 700, color: 'var(--series-2)', halo: 6, mid: true });
      if (stA) stA.set(deg);
      if (h) { h.set(bx, by); h.el.setAttribute('aria-valuetext', numStr(deg) + '°'); }
      const out = [el('span', { class: 'sw-big', text: numStr(deg) + '°' }), el('span', { class: 'sw-big', style: { fontWeight: 500 }, text: MA.t(ANGLE_TYPES[kind(deg)]) })];
      if (turn) {
        const r = rat(deg / 360, 720);
        const sp = el('span');
        let tex = r ? fracTeX(r[0], r[1]) : MA.fmt(deg / 360, 3);
        if (r && r[1] > 12) tex += '\\approx ' + MA.fmt(deg / 360, 2);
        sp.append(el('span', { class: 'k', text: MA.t('Fraction of a turn') + ' ' }), MA.texEl(tex));
        out.push(sp);
      }
      info.set(...out);
    }
    draw();
  });

  // ------------------------------------------------------------------ chart
  const CHARTS = [['tally', 'Tally chart'], ['pictogram', 'Pictogram'], ['block', 'Block diagram'], ['bar', 'Bar chart'], ['pie', 'Pie chart']];
  function starPath(x, y, r) {
    let d = '';
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + r2(x + rr * Math.cos(a)) + ',' + r2(y + rr * Math.sin(a)); }
    return d + 'Z';
  }
  let clipN = 0;
  MA.widget('chart', (stage, cfg) => {
    setup(stage, cfg);
    const data = C.list(C.has(cfg.data) ? cfg.data : 'apples=5; pears=3; plums=8').map((q) => {
      const m = /^(.+?)\s*[=:]\s*([-+]?[\d.]+)$/.exec(q);
      if (!m) throw new Error('data must look like apples=5; pears=3 — got ' + q);
      const v = +m[2];
      if (!(v >= 0)) throw new Error('values must be 0 or more: ' + q);
      return { name: m[1].trim(), v };
    });
    if (!data.length || data.length > 8) throw new Error('data needs 1 to 8 items');
    let type = C.str(cfg.type, 'bar');
    if (!CHARTS.some(([k]) => k === type)) throw new Error('type must be tally, pictogram, block, bar or pie');
    const key = Math.max(1, C.int(cfg.key, 1));
    const symbol = C.str(cfg.symbol, 'circle');
    if (!['circle', 'star', 'square'].includes(symbol)) throw new Error('symbol must be circle, star or square');
    let mean = C.bool(cfg.mean, false);
    const ylabel = C.str(cfg.ylabel, MA.t('Number'));
    const xlabel = C.str(cfg.xlabel, '');
    const W = 520;
    const R = rawSvg(stage, W, 300, MA.t('Chart'), 680);
    const uid = 'swc' + (++clipN);
    if (C.bool(cfg.switch, true)) {
      const sbar = MA.ui.bar(stage);
      MA.ui.seg(sbar, { options: CHARTS.map(([k, l]) => [k, MA.t(l)]), value: type, onChange: (v) => { type = v; draw(); } });
    }
    const tbar = MA.ui.bar(stage);
    const meanT = MA.ui.toggle(tbar, { label: MA.t('Mean line'), value: mean, onChange: (v) => { mean = v; draw(); } });
    if (C.bool(cfg.edit, false)) {
      data.forEach((it, i) => {
        stepper(tbar, { label: it.name, value: it.v, min: 0, max: 50, onChange: (v) => { it.v = v; draw(); } });
      });
    }
    const info = MA.ui.info(stage);
    const col = (i) => C.color(i);
    const colOp = (i) => (i >= 4 ? 0.5 : 0.85);
    const nameW = Math.min(170, Math.max(70, Math.max(...data.map((d) => tw(d.name, 17))) + 24));

    function sym(g, x, y, r, i, frac, color) {
      const c = color || col(i);
      const st = 'fill:' + c + ';fill-opacity:' + colOp(i) + ';stroke:' + c + ';stroke-width:1.5';
      let target = g;
      if (frac < 1) {
        const id = uid + '-' + Math.round(x) + '-' + Math.round(y);
        const cp = add(g, 'clipPath', { id });
        add(cp, 'rect', { x: x - r - 2, y: y - r - 2, width: (2 * r + 4) * frac, height: 2 * r + 4 });
        target = add(g, 'g', { 'clip-path': `url(#${id})` });
      }
      if (symbol === 'circle') add(target, 'circle', { cx: r2(x), cy: r2(y), r, style: st });
      else if (symbol === 'square') add(target, 'rect', { x: r2(x - r * 0.88), y: r2(y - r * 0.88), width: r * 1.76, height: r * 1.76, rx: 3, style: st });
      else add(target, 'path', { d: starPath(x, y, r * 1.15), style: st + ';stroke-linejoin:round' });
    }
    function tallyMarks(g, x, y, n, color) {
      // y is the top of the marks; returns the width used
      let cx = x;
      const h = 28;
      const full = Math.floor(n / 5), rest = n % 5;
      if (zh()) {
        // Chinese tallies write the character 正 one stroke at a time
        const strokes = (k) => [[0, 0, 26, 0], [13, 0, 13, h], [13, h / 2, 24, h / 2], [5, h / 2, 5, h], [-1, h, 27, h]].slice(0, k);
        for (let gI = 0; gI < full + (rest ? 1 : 0); gI++) {
          strokes(gI < full ? 5 : rest).forEach(([a, b, c2, d]) => line(g, cx + a, y + b, cx + c2, y + d, color, 3));
          cx += 38;
        }
        return cx - x;
      }
      for (let gI = 0; gI < full + (rest ? 1 : 0); gI++) {
        const k = gI < full ? 4 : rest;
        for (let i = 0; i < k; i++) line(g, cx + i * 8, y, cx + i * 8, y + h, color, 3);
        if (gI < full) line(g, cx - 4, y + h - 4, cx + 28, y + 4, color, 3);
        cx += 46;
      }
      return cx - x;
    }
    function axisY(svg, L, T, B, max, step, label, Wr) {
      for (let v = 0; v <= max + 1e-9; v += step) {
        const y = B - (v / max) * (B - T);
        line(svg, L, y, Wr, y, 'var(--grid)', 1);
        txt(svg, L - 8, y, numStr(v), { size: 14, color: 'var(--ink-2)', anchor: 'end', mid: true, weight: 500 });
      }
      line(svg, L, T - 6, L, B, 'var(--ink)', 2);
      line(svg, L, B, Wr, B, 'var(--ink)', 2);
      if (label) {
        const tl = txt(svg, 16, (T + B) / 2, label, { size: 14, color: 'var(--ink-2)', mid: true });
        tl.setAttribute('transform', `rotate(-90 16 ${r2((T + B) / 2)})`);
      }
    }
    function draw() {
      const svg = R.svg;
      svg.replaceChildren();
      const total = data.reduce((s, d) => s + d.v, 0);
      const avg = total / data.length;
      const maxV = Math.max(...data.map((d) => d.v), 0);
      meanT.el.style.display = type === 'bar' || type === 'block' ? '' : 'none';
      tbar.style.display = tbar.querySelector('.sw-step') || type === 'bar' || type === 'block' ? '' : 'none';
      let H = 300;
      if (type === 'tally' || type === 'pictogram') {
        const rowH = 46, top = (xlabel || type === 'tally') ? 44 : 14;
        const extra = type === 'pictogram' ? 50 : 0;
        H = top + data.length * rowH + extra + 8;
        R.size(W, H);
        txt(svg, 14, 28, xlabel, { size: 15, color: 'var(--ink-2)', anchor: 'start' });
        txt(svg, nameW + 10, 28, type === 'tally' ? MA.t('Tally') : '', { size: 15, color: 'var(--ink-2)', anchor: 'start' });
        if (type === 'tally') txt(svg, W - 20, 28, MA.t('Frequency'), { size: 15, color: 'var(--ink-2)', anchor: 'end' });
        line(svg, 8, top - 4, W - 8, top - 4, 'var(--ink-3)', 1.5);
        data.forEach((d, i) => {
          const y = top + i * rowH;
          if (i) line(svg, 8, y - 4, W - 8, y - 4, 'var(--rule)', 1);
          txt(svg, 14, y + rowH / 2 - 2, d.name, { size: 17, anchor: 'start', mid: true });
          if (type === 'tally') {
            tallyMarks(svg, nameW + 14, y + 6, Math.round(d.v), col(i));
            txt(svg, W - 20, y + rowH / 2 - 2, numStr(d.v), { size: 19, weight: 700, anchor: 'end', mid: true });
          } else {
            const k = d.v / key;
            const room = Math.floor((W - nameW - 30) / 34);
            for (let j = 0; j < Math.min(Math.ceil(k - 1e-9), room); j++) sym(svg, nameW + 28 + j * 34, y + rowH / 2 - 2, 14, i, Math.min(1, k - j));
          }
        });
        line(svg, nameW, top - 4, nameW, top + data.length * rowH - 4, 'var(--ink-3)', 1.5);
        if (type === 'pictogram') {
          const y = top + data.length * rowH + 22;
          const kx = 14 + tw(MA.t('Key:'), 16);
          txt(svg, 14, y, MA.t('Key:'), { size: 16, anchor: 'start', mid: true, color: 'var(--ink-2)' });
          sym(svg, kx + 24, y, 14, 0, 1, 'var(--ink-2)');
          txt(svg, kx + 46, y, MA.t('= %s', key), { size: 16, anchor: 'start', mid: true, weight: 700 });
          if (data.some((d) => (d.v / key) % 1 > 1e-9)) {
            const x0 = kx + 46 + tw(MA.t('= %s', key), 16) + 40;
            sym(svg, x0, y, 14, 0, 0.5, 'var(--ink-2)');
            txt(svg, x0 + 8, y, MA.t('= %s', numStr(key / 2)), { size: 16, anchor: 'start', mid: true, weight: 700 });
          }
        }
      } else if (type === 'pie') {
        H = 320;
        R.size(W, H);
        const cx = 160, cy = 160, r = 140;
        let a0 = -Math.PI / 2;
        if (total <= 0) txt(svg, cx, cy, MA.t('No data'), { size: 16, mid: true });
        data.forEach((d, i) => {
          if (total <= 0 || d.v <= 0) return;
          const frac = d.v / total, a1 = a0 + frac * 2 * Math.PI;
          const st = 'fill:' + col(i) + ';fill-opacity:' + colOp(i) + ';stroke:var(--plot-bg);stroke-width:2.5';
          if (frac > 0.9999) add(svg, 'circle', { cx, cy, r, style: st });
          else add(svg, 'path', { d: `M${cx},${cy}L${r2(cx + r * Math.cos(a0))},${r2(cy + r * Math.sin(a0))}A${r},${r} 0 ${frac > 0.5 ? 1 : 0} 1 ${r2(cx + r * Math.cos(a1))},${r2(cy + r * Math.sin(a1))}Z`, style: st });
          if (frac > 0.06) {
            const am = (a0 + a1) / 2;
            txt(svg, cx + r * 0.62 * Math.cos(am), cy + r * 0.62 * Math.sin(am), numStr(d.v), { size: 18, weight: 700, mid: true, halo: 4 });
          }
          a0 = a1;
        });
        data.forEach((d, i) => {
          const y = 40 + i * 34;
          add(svg, 'rect', { x: 330, y: y - 10, width: 20, height: 20, rx: 4, style: 'fill:' + col(i) + ';fill-opacity:' + colOp(i) });
          txt(svg, 358, y, d.name, { size: 16, anchor: 'start', mid: true });
          txt(svg, W - 10, y, total > 0 ? numStr(Math.round(d.v / total * 3600) / 10) + '°' : '', { size: 14, anchor: 'end', mid: true, color: 'var(--ink-2)', weight: 500 });
        });
      } else {
        H = 320;
        R.size(W, H);
        const L = 62, T = 22, B = H - 46, Wr = W - 12;
        let ymax, ystep;
        if (type === 'block') {
          ymax = Math.max(1, Math.ceil(maxV));
          ystep = ymax > 12 ? (ymax > 30 ? 5 : 2) : 1;
          ymax = Math.ceil(ymax / ystep) * ystep;
        } else {
          const tk = MA.ticks(0, Math.max(1, maxV), 5);
          ystep = Math.max(tk.step, 1);
          ymax = Math.ceil(Math.max(1, maxV) / ystep) * ystep;
        }
        axisY(svg, L, T, B, ymax, ystep, ylabel, Wr);
        const slot = (Wr - L) / data.length;
        const Yv = (v) => B - v / ymax * (B - T);
        data.forEach((d, i) => {
          const x = L + slot * i + slot / 2;
          const bw = Math.min(70, slot * 0.6);
          if (type === 'bar') {
            add(svg, 'rect', { x: r2(x - bw / 2), y: r2(Yv(d.v)), width: r2(bw), height: r2(B - Yv(d.v)), style: 'fill:' + col(i) + ';fill-opacity:' + colOp(i) });
            txt(svg, x, Yv(d.v) - 8, numStr(d.v), { size: 16, weight: 700 });
          } else {
            const u = (B - T) / ymax;
            const bs = Math.min(bw, u * 1.6, 46);
            for (let j = 0; j < Math.round(d.v); j++) add(svg, 'rect', { x: r2(x - bs / 2), y: r2(B - (j + 1) * u), width: r2(bs), height: r2(u), style: 'fill:' + col(i) + ';fill-opacity:' + colOp(i) + ';stroke:var(--plot-bg);stroke-width:2' });
          }
          txt(svg, x, B + 22, d.name, { size: 15 });
        });
        if (xlabel) txt(svg, (L + Wr) / 2, H - 6, xlabel, { size: 14, color: 'var(--ink-2)', weight: 500 });
        if (mean && total > 0) {
          line(svg, L, Yv(avg), Wr, Yv(avg), 'var(--accent)', 2.5, ';stroke-dasharray:9 6');
          txt(svg, Wr - 4, Yv(avg) - 8, MA.t('mean %s', MA.fmt(avg, 3)), { size: 15, anchor: 'end', color: 'var(--accent)', halo: true, weight: 700 });
        }
      }
      R.svg.setAttribute('aria-label', MA.t(CHARTS.find(([k]) => k === type)[1]) + ': ' + data.map((d) => d.name + ' ' + numStr(d.v)).join(sep()));
      const most = data.filter((d) => d.v === maxV && maxV > 0).map((d) => d.name);
      const out = [MA.ui.kv(MA.t('Total'), numStr(total))];
      if (most.length) out.push(MA.ui.kv(MA.t('Most'), most.join(sep())));
      if (mean || type === 'pie') out.push(MA.ui.kv(MA.t('Mean'), MA.fmt(avg, 3)));
      if (type === 'pictogram') out.push(MA.ui.kv(MA.t('Each symbol stands for'), numStr(key)));
      info.set(...out);
    }
    draw();
  });
})();
