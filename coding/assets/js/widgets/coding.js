/* School Coding Atlas — figures made for this atlas.
   gridrobot, turtle, binary, pixels, sorter, searcher, gates, tracer, caesar, stackqueue, fsm.
   Keys and defaults: data/widgets.json (merged from data/widgets-local.json by tools/mkatlas.py).
   Every visible string goes through MA.t; the Chinese text is in inc/lang/zh-figures-local.php.
   No network, no eval: programs in parameters are parsed and run by the small interpreters below. */
(function () {
  'use strict';
  const MA = window.MA;
  const el = MA.el;
  const C = MA.cfg;
  const T = MA.t;
  const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ------------------------------------------------------------------ shared helpers
  const r2 = (v) => Math.round(v * 100) / 100;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const P = (s) => MA.p(s);

  function css() {
    if (document.getElementById('cw-css')) return;
    document.head.append(el('style', { id: 'cw-css', text: [
      '.cw .w-btn{min-height:40px}',
      '.cw .w-btn:disabled{opacity:.4;cursor:default}',
      '.cw .w-plot svg text{font-family:var(--font)}',
      '.cw-mono{font-family:var(--mono);font-variant-numeric:tabular-nums}',
      '.cw-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.cw-split{display:flex;flex-wrap:wrap;gap:0;border-top:1px solid var(--rule)}',
      '.cw-split>*{flex:1 1 260px;min-width:0}',
      '.cw-panel{padding:10px 16px;border-top:1px solid var(--rule);font-size:.9rem}',
      '.cw-split>.cw-panel{border-top:0}',
      '.cw-split>.cw-panel+.cw-panel{border-left:1px solid var(--rule)}',
      '.cw-h{font-size:.75rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--ink-3);margin:0 0 6px}',
      '.cw-code{font-family:var(--mono);font-size:.85rem;line-height:1.55;margin:0;padding:0;list-style:none;counter-reset:ln}',
      '.cw-code li{display:flex;gap:10px;padding:0 6px;border-radius:5px;white-space:pre}',
      '.cw-code li .n{color:var(--ink-3);min-width:1.6em;text-align:right;user-select:none}',
      '.cw-code li.on{background:var(--accent-wash);box-shadow:inset 3px 0 0 var(--accent)}',
      '.cw-code li.bad{background:var(--bad-wash);box-shadow:inset 3px 0 0 var(--bad)}',
      '.cw-out{font-family:var(--mono);font-size:.85rem;white-space:pre-wrap;background:var(--paper);border:1px solid var(--rule);border-radius:8px;padding:8px 10px;min-height:2.4em;max-height:12em;overflow:auto;color:var(--ink)}',
      '.cw-tbl{border-collapse:collapse;font-size:.85rem;width:100%}',
      '.cw-tbl th{text-align:left;font-weight:600;color:var(--ink-3);padding:4px 10px 4px 0;border-bottom:1.5px solid var(--ink)}',
      '.cw-tbl td{padding:4px 10px 4px 0;border-bottom:1px solid var(--rule);font-family:var(--mono);font-variant-numeric:tabular-nums;vertical-align:top}',
      '.cw-tbl tr.on td{background:var(--accent-wash)}',
      '.cw-tbl td.ch{color:var(--accent-ink);font-weight:700}',
      '.cw-tbl tr[tabindex]{cursor:pointer}',
      '.cw-tbl tr[tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}',
      '.cw-scroll{max-height:16em;overflow:auto}',
      '.cw-msg{font-weight:600}',
      '.cw-msg.good{color:var(--good)}',
      '.cw-msg.bad{color:var(--bad)}',
      '.cw [tabindex]:focus-visible{outline:2px solid var(--accent);outline-offset:2px}',
      '.cw svg [data-key]{cursor:pointer}',
      '.cw svg [data-key]:focus{outline:none}',
      '.cw svg [data-key]:focus-visible .ring{stroke:var(--accent);stroke-width:3}',
      '.cw-bits{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:16px}',
      '.cw-bit{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:46px}',
      '.cw-bit .pv{font-size:.78rem;color:var(--ink-3);font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.cw-bit button{width:46px;height:62px;border-radius:10px;border:1.5px solid var(--rule-2);background:var(--paper);color:var(--ink-3);font:700 1.6rem var(--mono);cursor:pointer}',
      '.cw-bit button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:var(--plot-bg)}',
      '.cw-bit button:focus-visible{outline:3px solid var(--series-2);outline-offset:2px}',
      '.cw-big{font-size:1.15rem;font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums}',
      '.cw-sw{display:inline-block;width:28px;height:28px;border-radius:6px;border:2px solid var(--rule-2);vertical-align:middle}',
      '.cw-pal button{min-width:40px;min-height:40px;padding:4px;border-radius:8px;border:2px solid transparent;background:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;color:var(--ink);font-size:.85rem}',
      '.cw-pal button[aria-pressed=true]{border-color:var(--accent)}',
    ].join('\n') }));
  }
  function setup(stage, cfg) {
    css();
    stage.classList.add('cw');
    MA.ui.title(stage, cfg.title);
  }
  function add(g, tag, attrs) { const e = el(tag, attrs); g.append(e); return e; }
  function txt(g, x, y, s, o = {}) {
    let st = 'fill:' + (o.color || 'var(--ink)') + ';font-size:' + (o.size || 14) + 'px;font-weight:' + (o.weight || 600);
    if (o.mono) st += ';font-family:var(--mono)';
    if (o.halo) st += ';paint-order:stroke;stroke:var(--plot-bg);stroke-width:4px;stroke-linejoin:round';
    const e = el('text', { x: r2(x), y: r2(y), 'text-anchor': o.anchor || 'middle', 'dominant-baseline': 'central', style: st, text: s });
    g.append(e);
    return e;
  }
  /** An SVG in a .w-plot box; size(w, h) changes the view box. */
  function svgBox(parent, W, H, label, maxW) {
    const wrap = el('div', { class: 'w-plot' });
    wrap.style.background = 'var(--plot-bg)';
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': label, preserveAspectRatio: 'xMidYMid meet' });
    if (maxW) { svg.style.maxWidth = maxW + 'px'; svg.style.margin = '0 auto'; }
    wrap.append(svg);
    parent.append(wrap);
    return { wrap, svg, size(w, h) { svg.setAttribute('viewBox', `0 0 ${w} ${h}`); } };
  }
  /** Make an SVG element keyboard- and click-activatable. */
  function tappable(node, label, fn, extra) {
    node.setAttribute('tabindex', '0');
    node.setAttribute('role', (extra && extra.role) || 'button');
    node.setAttribute('aria-label', label);
    node.setAttribute('data-key', '1');
    node.addEventListener('click', fn);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
    return node;
  }
  function panel(parent, heading) {
    const p = el('div', { class: 'cw-panel' });
    if (heading) p.append(el('div', { class: 'cw-h', text: heading }));
    parent.append(p);
    return p;
  }
  /** Step player: frames 0..n; buttons Step back / Step / Run / Reset. show(k) draws frame k. */
  function player(bar, o) {
    let k = 0, timer = null;
    const n = () => o.count();
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } run.textContent = T('Run'); run.setAttribute('aria-pressed', 'false'); };
    const go = (j) => { k = clamp(j, 0, n()); o.show(k); sync(); };
    const reset = MA.ui.button(bar, { label: T('Reset'), onClick: () => { stop(); go(0); } });
    const back = o.back === false ? null : MA.ui.button(bar, { label: T('Step back'), onClick: () => { stop(); go(k - 1); } });
    const step = MA.ui.button(bar, { label: T('Step'), primary: true, onClick: () => { stop(); go(k + 1); } });
    const run = MA.ui.button(bar, { label: T('Run'), onClick: () => {
      if (timer) { stop(); return; }
      if (k >= n()) go(0);
      run.textContent = T('Pause');
      run.setAttribute('aria-pressed', 'true');
      timer = setInterval(() => { if (k >= n()) { stop(); sync(); return; } go(k + 1); }, o.delay ? o.delay() : 600);
    } });
    run.setAttribute('aria-pressed', 'false');
    function sync() {
      if (back) back.disabled = k <= 0;
      step.disabled = k >= n();
      reset.disabled = k <= 0 && !timer;
      if (k >= n() && timer) stop();
    }
    return { go, stop, get k() { return k; }, sync, restart() { stop(); go(0); } };
  }

  // ------------------------------------------------------------------ command lists (gridrobot, turtle)
  /** Parse "forward 2; right; repeat 4 [forward; left]" into nodes {k, arg, id, depth, body?}.
   *  alias maps lower-case words to command names; argKind(name) is 'none' | 'opt' | 'req'. */
  function parseCommands(src, alias, argKind) {
    const s = String(src || '');
    let i = 0, nid = 0;
    const skip = () => { while (i < s.length && /[\s;,]/.test(s[i])) i++; };
    function block(depth, inner) {
      const out = [];
      for (;;) {
        skip();
        if (i >= s.length) { if (inner) throw new Error('a repeat is missing its closing ]'); return out; }
        if (s[i] === ']') { if (!inner) throw new Error('there is a ] without a repeat'); i++; return out; }
        const m = /^[A-Za-z_一-鿿]+/.exec(s.slice(i));
        if (!m) throw new Error('cannot read the commands at “' + s.slice(i, i + 12) + '”');
        i += m[0].length;
        const word = m[0].toLowerCase();
        let j = i;
        while (j < s.length && !/[;,[\]\n]/.test(s[j])) j++;
        const arg = s.slice(i, j).trim();
        i = j;
        if (word === 'repeat' || word === '重复') {
          if (!arg) throw new Error('repeat needs a number: repeat 4 [ … ]');
          if (s[i] !== '[') throw new Error('repeat ' + arg + ' needs its commands in [ … ]');
          i++;
          const node = { k: 'repeat', arg, id: nid++, depth };
          node.body = block(depth + 1, true);
          out.push(node);
          continue;
        }
        const k = alias[word];
        if (!k) throw new Error('unknown command “' + m[0] + '”');
        const kind = argKind(k);
        if (kind === 'none' && arg) throw new Error(k + ' takes no number');
        if (kind === 'req' && !arg) throw new Error(k + ' needs a value');
        out.push({ k, arg, id: nid++, depth });
      }
    }
    const nodes = block(0, false);
    return nodes;
  }
  /** Lines for showing a command list: [{id, depth, text, close?}] */
  function commandLines(nodes, word) {
    const out = [];
    (function walk(list) {
      list.forEach((n) => {
        if (n.k === 'repeat') {
          out.push({ id: n.id, depth: n.depth, text: word('repeat') + ' ' + n.arg + ' [' });
          walk(n.body);
          out.push({ id: n.id, depth: n.depth, text: ']', close: true });
        } else out.push({ id: n.id, depth: n.depth, text: word(n.k) + (n.arg ? ' ' + n.arg : '') });
      });
    })(nodes);
    return out;
  }
  function codeList(parent) {
    const ol = el('ol', { class: 'cw-code' });
    parent.append(ol);
    let items = [];
    return {
      el: ol,
      set(lines, numbers) {
        ol.replaceChildren();
        items = lines.map((l, i) => {
          const li = el('li', {}, numbers ? el('span', { class: 'n', text: String(i + 1) }) : null, el('span', { text: '  '.repeat(l.depth || 0) + l.text }));
          ol.append(li);
          return li;
        });
      },
      mark(pred, cls = 'on') {
        let first = null;
        items.forEach((li, i) => {
          const on = pred(i);
          li.classList.toggle('on', on && cls === 'on');
          li.classList.toggle('bad', on && cls === 'bad');
          if (on && !first) first = li;
        });
        if (first && ol.parentElement && ol.parentElement.classList.contains('cw-scroll')) first.scrollIntoView({ block: 'nearest' });
      },
    };
  }

  // ------------------------------------------------------------------ gridrobot
  const DIRS = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };
  const DORDER = ['N', 'E', 'S', 'W'];
  function cell(s, what) {
    const p = String(s).split(',').map((q) => q.trim());
    if (p.length < 2) throw new Error(what + ' must be "column, row": ' + s);
    const c = parseInt(p[0], 10), r = parseInt(p[1], 10);
    if (!Number.isInteger(c) || !Number.isInteger(r)) throw new Error(what + ' must be "column, row": ' + s);
    return [c, r, p[2]];
  }
  MA.widget('gridrobot', (stage, cfg) => {
    setup(stage, cfg);
    const cols = clamp(C.int(cfg.cols, 6), 2, 12), rows = clamp(C.int(cfg.rows, 5), 2, 10);
    const [sc, sr, sd] = cell(C.str(cfg.start, '1, ' + rows + ', E'), 'start');
    const dirWord = { n: 'N', north: 'N', up: 'N', e: 'E', east: 'E', right: 'E', s: 'S', south: 'S', down: 'S', w: 'W', west: 'W', left: 'W' };
    const sdir = sd ? dirWord[sd.toLowerCase()] : 'E';
    if (!sdir) throw new Error('start direction must be N, E, S or W');
    const inside = (c, r) => c >= 1 && c <= cols && r >= 1 && r <= rows;
    if (!inside(sc, sr)) throw new Error('start is outside the grid');
    const goal = C.has(cfg.goal) ? cell(cfg.goal, 'goal') : null;
    if (goal && !inside(goal[0], goal[1])) throw new Error('goal is outside the grid');
    const key = (c, r) => c + ',' + r;
    const walls = new Set(C.list(cfg.walls).map((w) => { const [c, r] = cell(w, 'wall'); if (!inside(c, r)) throw new Error('wall outside the grid: ' + w); return key(c, r); }));
    const items = C.list(cfg.items).map((w) => { const [c, r] = cell(w, 'item'); if (!inside(c, r)) throw new Error('item outside the grid: ' + w); return key(c, r); });
    if (walls.has(key(sc, sr))) throw new Error('the robot starts on a wall');
    const alias = { forward: 'forward', fd: 'forward', f: 'forward', back: 'back', backward: 'back', bk: 'back', b: 'back',
      left: 'left', lt: 'left', l: 'left', right: 'right', rt: 'right', r: 'right' };
    const argKind = (k) => (k === 'forward' || k === 'back' ? 'opt' : 'none');
    let prog = parseCommands(C.str(cfg.program, ''), alias, argKind);
    const editor = C.bool(cfg.editor, !C.has(cfg.program));
    const word = (k) => T(k + '@@robot');
    const ICON = { forward: '↑', back: '↓', left: '↶', right: '↷', repeat: '⟳' };
    const speed = clamp(C.int(cfg.speed, 2), 1, 10);

    const S = 56, pad = 14, W = cols * S + 2 * pad, H = rows * S + 2 * pad;
    const split = el('div', { class: 'cw-split' });
    stage.append(split);
    const left = el('div');
    split.append(left);
    const box = svgBox(left, W, H, T('Robot on a grid'), 560);
    box.svg.style.overflow = 'visible';
    const right = panel(split, T('Program'));
    right.style.flex = '0 1 220px';
    const listBox = el('div', { class: 'cw-scroll' });
    right.append(listBox);
    const list = codeList(listBox);
    const empty = el('div', { class: 'muted', style: 'font-size:.85rem', text: T('No commands yet. Use the buttons to add some.') });
    right.append(empty);
    const bar = MA.ui.bar(stage);
    let ebar = null;
    if (editor) {
      ebar = MA.ui.bar(stage);
      ebar.append(el('span', { class: 'cw-h', style: 'margin:0', text: T('Add a command') }));
      ['forward', 'back', 'left', 'right'].forEach((k) => {
        const b = MA.ui.button(ebar, { label: ICON[k] + ' ' + word(k), onClick: () => { prog.push({ k, arg: '', id: nextId(), depth: 0 }); rebuild(); } });
        b.setAttribute('aria-label', T('Add %s', word(k)));
      });
      MA.ui.button(ebar, { label: '⌫ ' + T('Undo'), onClick: () => { prog.pop(); rebuild(); } });
      MA.ui.button(ebar, { label: T('Clear'), onClick: () => { prog = []; rebuild(); } });
    }
    const info = MA.ui.info(stage);
    function nextId() { let m = -1; (function w(l) { l.forEach((n) => { m = Math.max(m, n.id); if (n.body) w(n.body); }); })(prog); return m + 1; }

    // static layer
    const gBoard = add(box.svg, 'g', {});
    const gTrail = add(box.svg, 'g', {});
    const gItems = add(box.svg, 'g', {});
    const gBot = add(box.svg, 'g', {});
    const cx = (c) => pad + (c - 0.5) * S, cy = (r) => pad + (r - 0.5) * S;
    for (let r = 1; r <= rows; r++) for (let c = 1; c <= cols; c++) {
      const wall = walls.has(key(c, r));
      add(gBoard, 'rect', { x: pad + (c - 1) * S + 1, y: pad + (r - 1) * S + 1, width: S - 2, height: S - 2, rx: 6,
        style: wall ? 'fill:var(--ink-3);stroke:none' : 'fill:var(--paper);stroke:var(--rule-2);stroke-width:1' });
      if (wall) { const x = pad + (c - 1) * S, y = pad + (r - 1) * S; add(gBoard, 'path', { d: `M${x + 12},${y + 20}h${S - 24}M${x + 12},${y + 36}h${S - 24}M${x + 22},${y + 8}v12M${x + 34},${y + 20}v16M${x + 22},${y + 36}v12`, style: 'stroke:var(--plot-bg);stroke-width:2;opacity:.6' }); }
    }
    if (goal) {
      const x = cx(goal[0]), y = cy(goal[1]);
      add(gBoard, 'rect', { x: x - S / 2 + 4, y: y - S / 2 + 4, width: S - 8, height: S - 8, rx: 6, style: 'fill:var(--good-wash);stroke:var(--good);stroke-width:2;stroke-dasharray:5 4' });
      add(gBoard, 'path', { d: `M${x - 9},${y + 16}V${y - 16}`, style: 'stroke:var(--good);stroke-width:3;stroke-linecap:round' });
      add(gBoard, 'path', { d: `M${x - 8},${y - 16}L${x + 13},${y - 9}L${x - 8},${y - 2}Z`, style: 'fill:var(--good)' });
    }
    const bot = add(gBot, 'g', {});
    add(bot, 'rect', { x: -19, y: -19, width: 38, height: 38, rx: 10, style: 'fill:var(--series-1);stroke:var(--plot-bg);stroke-width:2' });
    add(bot, 'path', { d: 'M-11,4L0,-13L11,4Z', style: 'fill:var(--plot-bg)' });
    add(bot, 'circle', { cx: -8, cy: 11, r: 3, style: 'fill:var(--plot-bg)' });
    add(bot, 'circle', { cx: 8, cy: 11, r: 3, style: 'fill:var(--plot-bg)' });
    if (!reduceMotion) bot.style.transition = 'transform .3s ease';

    // run state
    let steps = [];   // primitive moves: {k, id}
    let lines = [];
    let frames = [];  // state after each step
    function expand() {
      steps = [];
      (function w(list) {
        list.forEach((n) => {
          if (n.k === 'repeat') {
            const t = C.int(n.arg);
            if (!(t >= 0 && t <= 50)) throw new Error('repeat count must be 0–50');
            for (let i = 0; i < t; i++) w(n.body);
          } else {
            const times = n.arg ? C.int(n.arg) : 1;
            if (!(times >= 1 && times <= 20)) throw new Error(n.k + ' count must be 1–20');
            for (let i = 0; i < (n.k === 'forward' || n.k === 'back' ? times : 1); i++) steps.push({ k: n.k, id: n.id });
          }
          if (steps.length > 400) throw new Error('the program is too long (more than 400 moves)');
        });
      })(prog);
      // simulate
      let st = { c: sc, r: sr, d: sdir, got: new Set(), trail: [[sc, sr]], crash: null, turns: 0 };
      const snap = (s) => ({ c: s.c, r: s.r, d: s.d, got: new Set(s.got), trail: s.trail.slice(), crash: s.crash, turns: s.turns });
      frames = [snap(st)];
      for (const s of steps) {
        if (st.crash) break;
        if (s.k === 'left') { st.d = DORDER[(DORDER.indexOf(st.d) + 3) % 4]; st.turns -= 1; }
        else if (s.k === 'right') { st.d = DORDER[(DORDER.indexOf(st.d) + 1) % 4]; st.turns += 1; }
        else {
          const [dx, dy] = DIRS[st.d];
          const sg = s.k === 'forward' ? 1 : -1;
          const nc = st.c + sg * dx, nr = st.r + sg * dy;
          if (!inside(nc, nr)) st.crash = 'edge';
          else if (walls.has(key(nc, nr))) st.crash = 'wall';
          else { st.c = nc; st.r = nr; st.trail.push([nc, nr]); if (items.includes(key(nc, nr))) st.got.add(key(nc, nr)); }
        }
        frames.push(snap(st));
      }
    }
    function rebuild() {
      lines = commandLines(prog, (k) => (ICON[k] ? ICON[k] + ' ' : '') + word(k));
      list.set(lines, false);
      empty.style.display = prog.length ? 'none' : '';
      try { expand(); } catch (e) { steps = []; frames = [frames[0] || { c: sc, r: sr, d: sdir, got: new Set(), trail: [[sc, sr]], crash: null, turns: 0 }]; info.set(el('span', { class: 'cw-msg bad', text: e.message })); }
      pl.restart();
    }
    function draw(k) {
      const f = frames[Math.min(k, frames.length - 1)];
      gTrail.replaceChildren();
      if (f.trail.length > 1) add(gTrail, 'polyline', { points: f.trail.map(([c, r]) => cx(c) + ',' + cy(r)).join(' '), style: 'fill:none;stroke:var(--series-1);stroke-width:5;stroke-linecap:round;stroke-linejoin:round;opacity:.35' });
      gItems.replaceChildren();
      items.forEach((it) => {
        if (f.got.has(it)) return;
        const [c, r] = it.split(',').map(Number);
        const x = cx(c), y = cy(r), pts = [];
        for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 6 : 14; pts.push(r2(x + rr * Math.cos(a)) + ',' + r2(y + rr * Math.sin(a))); }
        add(gItems, 'polygon', { points: pts.join(' '), style: 'fill:#f5b820;stroke:#b07800;stroke-width:1.5' });
      });
      bot.style.transform = `translate(${cx(f.c)}px, ${cy(f.r)}px) rotate(${{ N: 0, E: 90, S: 180, W: 270 }[sdir] + f.turns * 90}deg)`;
      bot.querySelector('rect').style.fill = f.crash ? 'var(--bad)' : 'var(--series-1)';
      const s = k > 0 ? steps[Math.min(k, frames.length - 1) - 1] : null;
      list.mark((i) => !!s && lines[i].id === s.id && !lines[i].close, f.crash && k === frames.length - 1 ? 'bad' : 'on');
      const parts = [MA.ui.kv(T('Moves'), String(Math.min(k, frames.length - 1)) + ' / ' + steps.length)];
      if (items.length) parts.push(MA.ui.kv(T('Stars'), f.got.size + ' / ' + items.length));
      let msg = null;
      if (f.crash) msg = el('span', { class: 'cw-msg bad', text: f.crash === 'wall' ? T('Bump! A wall is in the way.') : T('Bump! That would go off the grid.') });
      else if (k >= frames.length - 1 && k > 0) {
        const atGoal = goal && f.c === goal[0] && f.r === goal[1];
        const allItems = f.got.size === items.length;
        if (goal && atGoal && allItems) msg = el('span', { class: 'cw-msg good', text: T('Goal reached!') });
        else if (goal && atGoal) msg = el('span', { class: 'cw-msg bad', text: T('At the goal, but some stars are left.') });
        else if (goal) msg = el('span', { class: 'cw-msg bad', text: T('The program ended away from the goal.') });
        else if (items.length && allItems) msg = el('span', { class: 'cw-msg good', text: T('All stars collected!') });
        else msg = el('span', { class: 'cw-msg', text: T('The program has finished.') });
      }
      parts.push(msg);
      info.set(...parts);
    }
    const pl = player(bar, { count: () => frames.length - 1, show: draw, delay: () => 900 / speed + 100 });
    rebuild();
  });

  // ------------------------------------------------------------------ turtle
  const COLOURS = { red: '#e5484d', orange: '#f76b15', yellow: '#e2a400', green: '#30a46c', blue: '#0b84e0', purple: '#8e4ec6',
    pink: '#d6409f', brown: '#a0703c', grey: '#8b8d98', gray: '#8b8d98', black: 'var(--ink)', white: '#ffffff', teal: '#12a594' };
  /** Colour name or #rrggbb; black follows the theme's ink unless literal (pixel images). */
  function colourOf(s, literal) {
    const t = String(s).trim().toLowerCase().replace(/^["']|["']$/g, '');
    if (literal && t === 'black') return '#111111';
    if (COLOURS[t]) return COLOURS[t];
    if (/^#[0-9a-f]{3}([0-9a-f]{3})?$/.test(t)) return t;
    throw new Error('unknown colour “' + s + '” (use red, orange, yellow, green, blue, purple, pink, brown, grey, black, white, teal or #rrggbb)');
  }
  MA.widget('turtle', (stage, cfg) => {
    setup(stage, cfg);
    const alias = { forward: 'forward', fd: 'forward', back: 'back', backward: 'back', bk: 'back', left: 'left', lt: 'left', right: 'right', rt: 'right',
      penup: 'penup', pu: 'penup', up: 'penup', pendown: 'pendown', pd: 'pendown', down: 'pendown',
      color: 'color', colour: 'color', pencolor: 'color', pencolour: 'color', width: 'width', pensize: 'width', circle: 'circle', home: 'home' };
    const argKind = (k) => (['penup', 'pendown', 'home'].includes(k) ? 'none' : 'req');
    const prog = parseCommands(C.str(cfg.program, 'repeat 4 [forward 100; right 90]'), alias, argKind);
    const specs = C.sliders(cfg.sliders);
    const names = specs.map((s) => s.name);
    const size = clamp(C.num(cfg.size, 400), 50, 4000);
    const head0 = C.num(cfg.heading, 90);
    const showGrid = C.bool(cfg.grid, false);
    const showCode = C.bool(cfg.code, true);
    const compiled = new Map();
    (function w(list) {
      list.forEach((n) => {
        if (n.k !== 'color' && n.arg) compiled.set(n.id, C.expr(n.arg, names));
        if (n.k === 'color') colourOf(n.arg);
        if (n.body) w(n.body);
      });
    })(prog);
    const vals = {};
    specs.forEach((s) => { vals[s.name] = s.value; });

    const split = el('div', { class: 'cw-split' });
    stage.append(split);
    const left = el('div');
    split.append(left);
    const W = 440, half = size / 2, k = W / size;
    const box = svgBox(left, W, W, T('Turtle drawing'), 520);
    let list = null, lines = [];
    if (showCode) {
      const right = panel(split, T('Program'));
      right.style.flex = '0 1 230px';
      const sb = el('div', { class: 'cw-scroll' });
      right.append(sb);
      list = codeList(sb);
      lines = commandLines(prog, (k2) => k2);
      list.set(lines, false);
    }
    const X = (x) => r2(W / 2 + x * k), Y = (y) => r2(W / 2 - y * k);
    if (showGrid) {
      const g = add(box.svg, 'g', {});
      const st = MA.niceStep(size / 8);
      for (let v = -Math.floor(half / st) * st; v <= half; v += st) {
        add(g, 'line', { x1: X(v), y1: 0, x2: X(v), y2: W, style: 'stroke:var(--grid);stroke-width:1' + (Math.abs(v) < 1e-9 ? ';stroke:var(--axis)' : '') });
        add(g, 'line', { x1: 0, y1: Y(v), x2: W, y2: Y(v), style: 'stroke:var(--grid);stroke-width:1' + (Math.abs(v) < 1e-9 ? ';stroke:var(--axis)' : '') });
      }
    }
    const gInk = add(box.svg, 'g', { style: 'stroke-linecap:round;stroke-linejoin:round' });
    const tur = add(box.svg, 'g', {});
    add(tur, 'path', { d: 'M12,0L-8,-8L-4,0L-8,8Z', style: 'fill:var(--series-3);stroke:var(--plot-bg);stroke-width:1.5' });
    const bar = MA.ui.bar(stage);
    const sbar = specs.length ? MA.ui.bar(stage) : null;
    const info = MA.ui.info(stage);

    let segs = [], states = [];
    function build() {
      segs = [];
      let st = { x: 0, y: 0, h: head0, pen: true, col: 'var(--ink)', w: 3 };
      states = [Object.assign({}, st)];
      const val = (n) => { const v = compiled.get(n.id).f(vals); if (!Number.isFinite(v)) throw new Error('“' + n.arg + '” is not a number'); return v; };
      const push = (id, seg) => { segs.push({ id, seg }); states.push(Object.assign({}, st)); if (segs.length > 3000) throw new Error('the drawing has more than 3000 steps'); };
      const move = (id, d) => {
        const x0 = st.x, y0 = st.y;
        st.x += d * Math.cos(st.h * Math.PI / 180);
        st.y += d * Math.sin(st.h * Math.PI / 180);
        push(id, st.pen ? [x0, y0, st.x, st.y, st.col, st.w] : null);
      };
      (function w(list2) {
        list2.forEach((n) => {
          switch (n.k) {
            case 'repeat': { const t = Math.round(val(n)); if (!(t >= 0 && t <= 360)) throw new Error('repeat count must be 0–360'); for (let i = 0; i < t; i++) w(n.body); break; }
            case 'forward': move(n.id, val(n)); break;
            case 'back': move(n.id, -val(n)); break;
            case 'left': st.h += val(n); push(n.id, null); break;
            case 'right': st.h -= val(n); push(n.id, null); break;
            case 'penup': st.pen = false; push(n.id, null); break;
            case 'pendown': st.pen = true; push(n.id, null); break;
            case 'color': st.col = colourOf(n.arg); push(n.id, null); break;
            case 'width': st.w = clamp(val(n), 0.5, 20); push(n.id, null); break;
            case 'home': { const x0 = st.x, y0 = st.y; st.x = 0; st.y = 0; st.h = head0; push(n.id, st.pen ? [x0, y0, 0, 0, st.col, st.w] : null); break; }
            case 'circle': {
              const r = val(n), nseg = 36, len = 2 * Math.PI * Math.abs(r) / nseg, turn = (r >= 0 ? 1 : -1) * 360 / nseg;
              for (let i = 0; i < nseg; i++) { st.h += turn / 2; move(n.id, len); st.h += turn / 2; states[states.length - 1].h = st.h; }
              break;
            }
            default: break;
          }
        });
      })(prog);
    }
    let shown = 0;
    function draw(kk) {
      if (kk < shown) { gInk.replaceChildren(); shown = 0; }
      for (; shown < kk; shown++) {
        const s = segs[shown].seg;
        if (s) add(gInk, 'line', { x1: X(s[0]), y1: Y(s[1]), x2: X(s[2]), y2: Y(s[3]), style: `stroke:${s[4]};stroke-width:${s[5]}` });
      }
      const st = states[kk];
      tur.setAttribute('transform', `translate(${X(st.x)},${Y(st.y)}) rotate(${r2(-st.h)})`);
      tur.style.opacity = st.pen ? 1 : 0.55;
      if (list) { const id = kk > 0 ? segs[kk - 1].id : -1; list.mark((i) => lines[i].id === id && !lines[i].close); }
      const hd = ((st.h % 360) + 360) % 360;
      info.set(MA.ui.kv(T('Steps'), kk + ' / ' + segs.length), MA.ui.kv('x', MA.fmt(Math.abs(st.x) < 1e-9 ? 0 : st.x, 4)), MA.ui.kv('y', MA.fmt(Math.abs(st.y) < 1e-9 ? 0 : st.y, 4)),
        MA.ui.kv(T('Heading'), MA.fmt(hd, 4) + '°'), MA.ui.kv(T('Pen'), st.pen ? T('down') : T('up')));
    }
    let spd = clamp(C.num(cfg.speed, 8), 1, 60);
    const pl = player(bar, { count: () => segs.length, show: draw, delay: () => 1000 / spd, back: false });
    MA.ui.button(bar, { label: T('Show all'), onClick: () => { pl.stop(); pl.go(segs.length); } });
    MA.ui.slider(bar, { label: T('Speed'), min: 1, max: 60, step: 1, value: spd, fmt: (v) => String(v), onInput: (v) => { spd = v; } });
    if (sbar) MA.ui.sliders(sbar, specs, () => { build(); pl.stop(); pl.go(segs.length); });
    build();
    pl.go(C.bool(cfg.drawn, false) ? segs.length : 0);
  });

  // ------------------------------------------------------------------ binary
  MA.widget('binary', (stage, cfg) => {
    setup(stage, cfg);
    const n = clamp(C.int(cfg.bits, 8), 1, 16);
    const signed = C.str(cfg.mode, 'unsigned') === 'signed';
    if (!['unsigned', 'signed'].includes(C.str(cfg.mode, 'unsigned'))) throw new Error('mode must be unsigned or signed');
    const showHex = C.bool(cfg.hex, true);
    const showChar = C.bool(cfg.ascii, false);
    const shifts = C.bool(cfg.shifts, false);
    const M = 2 ** n;
    let start = C.int(cfg.value, 0);
    if (signed ? (start < -M / 2 || start >= M / 2) : (start < 0 || start >= M)) throw new Error('value does not fit in ' + n + ' bits');
    start = ((start % M) + M) % M;
    let raw = start;
    let note = '';
    const row = el('div', { class: 'cw-bits', role: 'group', 'aria-label': T('Bits') });
    stage.append(row);
    const btns = [];
    for (let i = n - 1; i >= 0; i--) {
      const w = (signed && i === n - 1) ? -(2 ** i) : 2 ** i;
      const b = el('button', { type: 'button', 'aria-pressed': 'false', 'aria-label': T('Bit worth %s', String(w).replace('-', '−')) });
      b.addEventListener('click', () => { raw ^= 2 ** i; note = ''; draw(); });
      const col = el('div', { class: 'cw-bit' }, el('span', { class: 'pv', text: String(w).replace('-', '−') }), b);
      row.append(col);
      btns[i] = b;
    }
    const out = el('div', { class: 'cw-panel cw-row', style: 'justify-content:center;gap:10px 28px', 'aria-live': 'polite' });
    stage.append(out);
    const bar = MA.ui.bar(stage);
    const set = (v, why) => { const nv = ((v % M) + M) % M; note = why || ''; raw = nv; draw(); };
    MA.ui.button(bar, { label: '+1', onClick: () => set(raw + 1, raw + 1 >= M ? T('Overflow: the answer needs more bits, so it wrapped round.') : (signed && raw + 1 === M / 2 ? T('Overflow: the sign bit changed.') : '')) });
    MA.ui.button(bar, { label: '−1', onClick: () => set(raw - 1, raw - 1 < 0 ? T('Underflow: it wrapped round.') : (signed && raw === M / 2 ? T('Overflow: the sign bit changed.') : '')) });
    if (shifts) {
      MA.ui.button(bar, { label: T('Shift left'), onClick: () => set(raw * 2, raw * 2 >= M ? T('A 1 fell off the left end.') : T('Shifting left doubles the number.')) });
      MA.ui.button(bar, { label: T('Shift right'), onClick: () => set(Math.floor(raw / 2), raw % 2 ? T('A 1 fell off the right end, so the answer is rounded down.') : T('Shifting right halves the number.')) });
    }
    MA.ui.button(bar, { label: T('All off'), onClick: () => set(0) });
    MA.ui.button(bar, { label: T('Reset'), onClick: () => set(start) });
    function draw() {
      for (let i = 0; i < n; i++) { const on = !!(raw & (2 ** i)); btns[i].setAttribute('aria-pressed', String(on)); btns[i].textContent = on ? '1' : '0'; }
      const val = signed && raw >= M / 2 ? raw - M : raw;
      const bin = raw.toString(2).padStart(n, '0');
      const kids = [
        el('span', {}, el('span', { class: 'muted', text: T('Binary') + ' ' }), el('span', { class: 'cw-big cw-mono', text: bin.replace(/(?=(\d{4})+$)/g, ' ').trim() })),
        el('span', {}, el('span', { class: 'muted', text: T('Denary') + ' ' }), el('span', { class: 'cw-big', text: String(val).replace('-', '−') })),
      ];
      if (showHex) kids.push(el('span', {}, el('span', { class: 'muted', text: T('Hex') + ' ' }), el('span', { class: 'cw-big cw-mono', text: raw.toString(16).toUpperCase().padStart(Math.ceil(n / 4), '0') })));
      if (showChar) {
        const ch = raw >= 32 && raw <= 126 ? (raw === 32 ? T('space') : String.fromCharCode(raw)) : null;
        kids.push(el('span', {}, el('span', { class: 'muted', text: T('Character') + ' ' }), el('span', { class: 'cw-big cw-mono', text: ch === null ? '–' : ch })));
      }
      out.replaceChildren(...kids);
      if (signed) out.append(el('span', { class: 'muted', style: 'flex-basis:100%;text-align:center', text: T('Two’s complement: the left bit is worth %s.', String(-(M / 2)).replace('-', '−')) }));
      if (note) out.append(el('span', { class: 'cw-msg', style: 'flex-basis:100%;text-align:center', text: note }));
      else if (showChar && !(raw >= 32 && raw <= 126)) out.append(el('span', { class: 'muted', style: 'flex-basis:100%;text-align:center', text: T('ASCII characters 32–126 can be printed; the others are control codes or not ASCII.') }));
    }
    draw();
  });

  // ------------------------------------------------------------------ pixels
  MA.widget('pixels', (stage, cfg) => {
    setup(stage, cfg);
    const pal = C.list(C.str(cfg.palette, 'white; black')).map((q) => colourOf(q, true));
    if (pal.length < 2 || pal.length > 16) throw new Error('palette needs 2–16 colours');
    const names = C.list(C.str(cfg.palette, 'white; black'));
    const bpp = Math.max(1, Math.ceil(Math.log2(pal.length)));
    const imgRows = C.list(cfg.image).map((r) => r.replace(/\s+/g, ''));
    const w = clamp(C.int(cfg.width, imgRows.length ? imgRows[0].length : 8), 1, 24);
    const h = clamp(C.int(cfg.height, imgRows.length || 8), 1, 24);
    const start = [];
    for (let r = 0; r < h; r++) {
      start.push([]);
      for (let c = 0; c < w; c++) {
        const ch = imgRows[r] ? imgRows[r][c] : undefined;
        const v = ch === undefined ? 0 : parseInt(ch, 16);
        if (!(v >= 0 && v < pal.length)) throw new Error('image: “' + ch + '” is not a palette number (0–' + (pal.length - 1).toString(16) + ')');
        start[r].push(v);
      }
    }
    let img = start.map((r) => r.slice());
    const editable = C.bool(cfg.edit, true);
    let view = C.str(cfg.view, 'bits');
    if (!['bits', 'runs', 'none'].includes(view)) throw new Error('view must be bits, runs or none');
    let cur = pal.length === 2 ? -1 : 1; // -1: toggle
    let cr = 0, cc = 0;

    const S = Math.max(14, Math.min(40, Math.floor(380 / Math.max(w, h))));
    const fs = Math.max(10, Math.min(15, S * 0.5));
    const H = h * S + 20;
    const W0 = w * S + 20;
    const box = svgBox(stage, W0, H, T('Pixel grid'));
    const gGrid = add(box.svg, 'g', { transform: 'translate(10,10)', tabindex: editable ? '0' : null, role: editable ? 'grid' : null,
      'aria-label': editable ? T('Pixel grid: arrow keys move, space paints') : null });
    const gCode = add(box.svg, 'g', {});
    const cells = [];
    for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
      const rc = add(gGrid, 'rect', { x: c * S, y: r * S, width: S, height: S, style: 'stroke:var(--rule-2);stroke-width:1' });
      if (editable) { rc.style.cursor = 'pointer'; rc.addEventListener('click', () => { cr = r; cc = c; paint(); }); }
      cells.push(rc);
    }
    const cursor = add(gGrid, 'rect', { width: S, height: S, style: 'fill:none;stroke:var(--accent);stroke-width:3;display:none;pointer-events:none' });
    gGrid.addEventListener('focus', () => { cursor.style.display = ''; place(); });
    gGrid.addEventListener('blur', () => { cursor.style.display = 'none'; });
    gGrid.addEventListener('keydown', (e) => {
      const mv = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key];
      if (mv) { e.preventDefault(); cr = clamp(cr + mv[0], 0, h - 1); cc = clamp(cc + mv[1], 0, w - 1); place(); }
      else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); paint(); }
    });
    function place() { cursor.setAttribute('x', cc * S); cursor.setAttribute('y', cr * S); gGrid.setAttribute('aria-label', T('Pixel grid: arrow keys move, space paints') + P('.') + MA.sep + T('Row %d, column %d', cr + 1, cc + 1)); }
    function paint() { img[cr][cc] = cur < 0 ? (img[cr][cc] + 1) % pal.length : cur; place(); draw(); }

    let palBar = null;
    if (editable && pal.length > 2) {
      palBar = MA.ui.bar(stage);
      const g = el('div', { class: 'cw-pal cw-row', role: 'group', 'aria-label': T('Paint colour') });
      palBar.append(el('span', { class: 'cw-h', style: 'margin:0', text: T('Paint colour') }), g);
      pal.forEach((col, i) => {
        const b = el('button', { type: 'button', 'aria-pressed': String(i === cur), 'aria-label': T(names[i].toLowerCase()) + ' (' + i.toString(2).padStart(bpp, '0') + ')' },
          el('span', { class: 'cw-sw', style: 'background:' + col }), el('span', { class: 'cw-mono', text: i.toString(2).padStart(bpp, '0') }));
        b.addEventListener('click', () => { cur = i; g.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', String(j === cur))); });
        g.append(b);
      });
    }
    const bar = MA.ui.bar(stage);
    if (view !== 'none') MA.ui.seg(bar, { label: T('Show'), options: [['bits', T('Bits')], ['runs', T('Run lengths')]], value: view, onChange: (v) => { view = v; draw(); } });
    if (editable) {
      MA.ui.button(bar, { label: T('Clear'), onClick: () => { img = img.map((r) => r.map(() => 0)); draw(); } });
      MA.ui.button(bar, { label: T('Reset'), onClick: () => { img = start.map((r) => r.slice()); draw(); } });
    }
    const info = MA.ui.info(stage);
    function runs(row) {
      const out = [];
      row.forEach((v) => { if (out.length && out[out.length - 1][1] === v) out[out.length - 1][0]++; else out.push([1, v]); });
      return out;
    }
    function draw() {
      img.forEach((row, r) => row.forEach((v, c) => { cells[r * w + c].style.fill = pal[v]; }));
      gCode.replaceChildren();
      const x0 = 10 + w * S + 24;
      let nRuns = 0;
      let longest = 0;
      img.forEach((row, r) => {
        const rr = runs(row);
        nRuns += rr.length;
        if (view === 'none') return;
        const s = view === 'bits' ? row.map((v) => v.toString(2).padStart(bpp, '0')).join(bpp === 1 ? '' : ' ')
          : rr.map(([n, v]) => n + '×' + (bpp === 1 ? v : v.toString(2).padStart(bpp, '0'))).join(' ');
        longest = Math.max(longest, s.length);
        txt(gCode, x0, 10 + (r + 0.5) * S, s, { anchor: 'start', mono: true, size: fs, weight: 500, color: 'var(--ink)' });
      });
      const W = view === 'none' ? W0 : Math.max(W0 + 24 + longest * fs * 0.62 + 10, W0 + 24 + w * fs * 0.62 + 10);
      box.size(W, H);
      box.svg.style.maxWidth = Math.min(1000, W * 1.25) + 'px';
      box.svg.style.margin = '0 auto';
      const bits = w * h * bpp;
      const parts = [MA.ui.kv(T('Size'), T('%d × %d pixels', w, h)), MA.ui.kv(T('Bits per pixel'), String(bpp)),
        MA.ui.kv(T('Image data'), T('%d bits', bits) + (bits % 8 === 0 ? ' = ' + T('%d bytes', bits / 8) : ''))];
      if (view === 'runs') parts.push(MA.ui.kv(T('Runs'), String(nRuns)));
      info.set(...parts);
    }
    draw();
  });
})();
