/* School Coding Atlas — figures made for this atlas.
   gridrobot, turtle, binary, pixels, sorter, searcher, gates, tracer, caesar, stackqueue, fsm, knn, packets, flowchart.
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
      '.cw-code,.cw-out,.cw-mono,.cw-tbl td,.cw input{font-variant-ligatures:none}',
      '.cw-tbl td{white-space:nowrap}',
      '.cw-scroll .cw-tbl th{position:sticky;top:0;background:var(--sheet);z-index:1}',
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
      '.cw-frame{border:1px solid var(--rule);border-radius:8px;padding:4px 8px;margin-bottom:6px}',
      '.cw-frame.on{border-color:var(--accent);box-shadow:inset 3px 0 0 var(--accent)}',
      '.cw-frame .fn{font-weight:700;font-size:.85rem}',
      '.cw-frame .fv{font-size:.8rem;white-space:pre-wrap;color:var(--ink-2)}',
      '.cw-frame-more{font-size:.8rem;color:var(--ink-3);margin:0 0 6px 8px}',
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
        // the value runs to the next ; , [ ] or line end; a comma inside ( ) belongs to it: goto(100, 50)
        let j = i, par = 0;
        while (j < s.length && !/[;[\]\n]/.test(s[j]) && !(s[j] === ',' && par === 0)) {
          if (s[j] === '(') par++;
          else if (s[j] === ')') par = Math.max(0, par - 1);
          j++;
        }
        let arg = s.slice(i, j).trim();
        if (/^\(\s*\)$/.test(arg)) arg = '';   // penup() is penup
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
  const TURTLE_ALIAS = { forward: 'forward', fd: 'forward', back: 'back', backward: 'back', bk: 'back', left: 'left', lt: 'left', right: 'right', rt: 'right',
    penup: 'penup', pu: 'penup', up: 'penup', pendown: 'pendown', pd: 'pendown', down: 'pendown',
    color: 'color', colour: 'color', pencolor: 'pencolor', pencolour: 'pencolor', fillcolor: 'fillcolor', fillcolour: 'fillcolor',
    width: 'width', pensize: 'width', circle: 'circle', home: 'home',
    goto: 'goto', setpos: 'goto', setposition: 'goto', setx: 'setx', sety: 'sety', setheading: 'setheading', seth: 'setheading',
    begin_fill: 'begin_fill', beginfill: 'begin_fill', end_fill: 'end_fill', endfill: 'end_fill', set: 'set', add: 'add' };
  const TURTLE_BARE = ['penup', 'pendown', 'home', 'begin_fill', 'end_fill'];
  /** "(a, b)", "a, b" or "a b" -> ['a', 'b']. Between spaces, an operator keeps an expression together: "x + 10 y" -> ['x + 10', 'y']. */
  function splitArgs(arg) {
    let s = String(arg).trim();
    const wrapped = (t) => { let d = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '(') d++; else if (t[i] === ')' && --d === 0) return i === t.length - 1; } return false; };
    if (s[0] === '(' && wrapped(s)) s = s.slice(1, -1).trim();
    const cut = (sep) => {
      const out = [];
      let d = 0, cur = '';
      for (const c of s) {
        if (c === '(') d++; else if (c === ')') d--;
        if (d === 0 && sep(c)) { out.push(cur.trim()); cur = ''; } else cur += c;
      }
      out.push(cur.trim());
      return out;
    };
    const parts = cut((c) => c === ',');
    if (parts.length > 1) return parts;
    const out = [];
    cut((c) => /\s/.test(c)).filter(Boolean).forEach((t) => {
      const last = out[out.length - 1];
      if (last !== undefined && (/[-+*/^(]$/.test(last) || /^[+*/^)]/.test(t) || /^[-+*/^]$/.test(t))) out[out.length - 1] = last + ' ' + t;
      else out.push(t);
    });
    return out;
  }
  /** Parse and check a turtle program. Numbers are expressions in the slider names and the names given values by set. */
  function turtleCompile(src, sliderNames) {
    const prog = parseCommands(src, TURTLE_ALIAS, (k) => (TURTLE_BARE.includes(k) ? 'none' : 'req'));
    const vars = [];
    const walk = (list, fn) => list.forEach((n) => { fn(n); if (n.body) walk(n.body, fn); });
    walk(prog, (n) => {
      if (n.k !== 'set' && n.k !== 'add') return;
      const m = /^([A-Za-z_]\w*)\s*(?:=\s*|\s+)(\S.*)$/.exec(n.arg);
      if (!m) throw new Error(n.k + ' needs a name and a number, like ' + n.k + ' n 5');
      let taken = true;
      try { MA.expr.parse(m[1], { vars: [] }); } catch (e) { taken = /parenthes/.test(e.message); }
      if (taken) throw new Error('“' + m[1] + '” is a maths word, so it cannot be a variable name');
      n.v = m[1];
      n.rest = m[2];
      if (!vars.includes(m[1]) && !sliderNames.includes(m[1])) vars.push(m[1]);
    });
    const names = sliderNames.concat(vars);
    const ex = (s) => C.expr(s, names);
    const count = (n, parts, lo, hi, how) => { if (parts.length < lo || parts.length > hi) throw new Error(n.k + ' ' + n.arg + ': write ' + how); return parts; };
    const oneColour = (n) => colourOf(count(n, splitArgs(n.arg), 1, 1, n.k + ' red')[0]);
    walk(prog, (n) => {
      switch (n.k) {
        case 'set': case 'add': n.f = [ex(n.rest)]; break;
        case 'goto': n.f = count(n, splitArgs(n.arg), 2, 2, 'goto x y (or goto(x, y))').map(ex); break;
        case 'circle': n.f = count(n, splitArgs(n.arg), 1, 3, 'circle radius, circle radius extent or circle radius extent steps').map(ex); break;
        case 'color': n.cols = count(n, splitArgs(n.arg), 1, 2, 'color pen or color pen fill').map((c) => colourOf(c)); break;
        case 'pencolor': n.cols = [oneColour(n)]; break;
        case 'fillcolor': n.cols = [oneColour(n)]; break;
        default: if (n.arg) n.f = [ex(n.arg)];
      }
    });
    return { prog, vars };
  }
  /** Run a compiled program with slider values. segs[i] is one step: {id, seg: [x0, y0, x1, y1, colour, width] | null, fill?: {pts, col, at}};
   *  states[i] is the turtle after i steps. Coordinates and headings as in Python's turtle: (0, 0) in the middle, y up,
   *  heading in degrees anticlockwise from east. A fill is the polygon of every point the turtle moved to between begin_fill
   *  and end_fill (pen up or down), painted below the lines drawn since begin_fill (at = first such step), like Tk. */
  function turtleRun(code, vals, head0) {
    const segs = [], states = [];
    const scope = Object.assign({}, vals);
    const st = { x: 0, y: 0, h: head0, pen: true, col: 'var(--ink)', fcol: 'var(--ink)', w: 3 };
    let fill = null;
    const snap = () => {
      const s = { x: st.x, y: st.y, h: st.h, pen: st.pen };
      if (code.vars.length) s.v = code.vars.map((q) => scope[q]);
      return s;
    };
    states.push(snap());
    const num = (n, i = 0) => {
      const v = n.f[i].f(scope);
      if (!Number.isFinite(v)) {
        const miss = code.vars.find((q) => scope[q] === undefined && new RegExp('\\b' + q + '\\b').test(n.f[i].src));
        throw new Error(miss ? '“' + miss + '” is used before it has a value (set ' + miss + ' …)' : '“' + n.f[i].src + '” is not a number');
      }
      return v;
    };
    const push = (id, seg, extra) => {
      segs.push(Object.assign({ id, seg }, extra));
      states.push(snap());
      if (segs.length > 3000) throw new Error('the drawing has more than 3000 steps');
    };
    const to = (id, x, y) => {
      const x0 = st.x, y0 = st.y;
      st.x = x; st.y = y;
      if (fill) fill.pts.push([x, y]);
      push(id, st.pen ? [x0, y0, x, y, st.col, st.w] : null);
    };
    const move = (id, d) => to(id, st.x + d * Math.cos(st.h * Math.PI / 180), st.y + d * Math.sin(st.h * Math.PI / 180));
    const turned = () => { states[states.length - 1].h = st.h; };
    (function w(list) {
      list.forEach((n) => {
        switch (n.k) {
          case 'repeat': { const t = Math.round(num(n)); if (!(t >= 0 && t <= 360)) throw new Error('repeat count must be 0–360'); for (let i = 0; i < t; i++) w(n.body); break; }
          case 'forward': move(n.id, num(n)); break;
          case 'back': move(n.id, -num(n)); break;
          case 'left': st.h += num(n); push(n.id, null); break;
          case 'right': st.h -= num(n); push(n.id, null); break;
          case 'setheading': st.h = num(n); push(n.id, null); break;
          case 'penup': st.pen = false; push(n.id, null); break;
          case 'pendown': st.pen = true; push(n.id, null); break;
          case 'color': st.col = n.cols[0]; st.fcol = n.cols[n.cols.length - 1]; push(n.id, null); break;
          case 'pencolor': st.col = n.cols[0]; push(n.id, null); break;
          case 'fillcolor': st.fcol = n.cols[0]; push(n.id, null); break;
          case 'width': st.w = clamp(num(n), 0.5, 20); push(n.id, null); break;
          case 'home': st.h = head0; to(n.id, 0, 0); break;
          case 'goto': { const x = num(n, 0), y = num(n, 1); to(n.id, x, y); break; }
          case 'setx': to(n.id, num(n), st.y); break;
          case 'sety': to(n.id, st.x, num(n)); break;
          case 'set': scope[n.v] = num(n); push(n.id, null); break;
          case 'add': {
            if (scope[n.v] === undefined) throw new Error('“' + n.v + '” is used before it has a value (set ' + n.v + ' …)');
            scope[n.v] += num(n); push(n.id, null); break;
          }
          case 'begin_fill':
            if (!fill) fill = { at: segs.length, pts: [] };
            fill.pts = [[st.x, st.y]];
            push(n.id, null);
            break;
          case 'end_fill': {
            const f = fill && fill.pts.length > 2 ? { pts: fill.pts, col: st.fcol, at: fill.at } : null;
            fill = null;
            push(n.id, null, f ? { fill: f } : null);
            break;
          }
          case 'circle': {
            // as Python's turtle: a regular polygon of steps sides, centre radius to the left; extent in degrees
            const r = num(n, 0), ext = n.f.length > 1 ? num(n, 1) : 360;
            const steps = n.f.length > 2 ? Math.round(num(n, 2)) : 1 + Math.floor(Math.min(11 + Math.abs(r) / 6, 59) * Math.abs(ext) / 360);
            if (!(steps >= 1 && steps <= 360)) throw new Error('circle steps must be 1–360');
            let wd = ext / steps, w2 = wd / 2, l = 2 * r * Math.sin(w2 * Math.PI / 180);
            if (r < 0) { l = -l; wd = -wd; w2 = -w2; }
            st.h += w2;
            for (let i = 0; i < steps; i++) { move(n.id, l); st.h += wd; turned(); }
            st.h -= w2;
            turned();
            break;
          }
          default: break;
        }
      });
    })(code.prog);
    return { segs, states };
  }
  MA.widget('turtle', (stage, cfg) => {
    setup(stage, cfg);
    const specs = C.sliders(cfg.sliders);
    const code = turtleCompile(C.str(cfg.program, 'repeat 4 [forward 100; right 90]'), specs.map((s) => s.name));
    const prog = code.prog;
    const size = clamp(C.num(cfg.size, 400), 50, 4000);
    const head0 = C.num(cfg.heading, 90);
    const showGrid = C.bool(cfg.grid, false);
    const showCode = C.bool(cfg.code, true);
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
    function build() { ({ segs, states } = turtleRun(code, vals, head0)); }
    let shown = 0, nodes = [];
    function draw(kk) {
      if (kk < shown) { gInk.replaceChildren(); shown = 0; nodes = []; }
      for (; shown < kk; shown++) {
        const e = segs[shown], s = e.seg;
        let node = null;
        if (s) node = add(gInk, 'line', { x1: X(s[0]), y1: Y(s[1]), x2: X(s[2]), y2: Y(s[3]), style: `stroke:${s[4]};stroke-width:${s[5]}` });
        else if (e.fill) {
          node = add(gInk, 'polygon', { points: e.fill.pts.map(([x, y]) => X(x) + ',' + Y(y)).join(' '), style: `fill:${e.fill.col};stroke:none;fill-rule:evenodd` });
          for (let i = e.fill.at; i < shown; i++) if (nodes[i]) { gInk.insertBefore(node, nodes[i]); break; }
        }
        nodes[shown] = node;
      }
      const st = states[kk];
      tur.setAttribute('transform', `translate(${X(st.x)},${Y(st.y)}) rotate(${r2(-st.h)})`);
      tur.style.opacity = st.pen ? 1 : 0.55;
      if (list) { const id = kk > 0 ? segs[kk - 1].id : -1; list.mark((i) => lines[i].id === id && !lines[i].close); }
      const hd = ((st.h % 360) + 360) % 360;
      const near0 = (v) => (Math.abs(v) < 1e-9 ? 0 : v);
      const parts = [MA.ui.kv(T('Steps'), kk + ' / ' + segs.length), MA.ui.kv('x', MA.fmt(near0(st.x), 4)), MA.ui.kv('y', MA.fmt(near0(st.y), 4)),
        MA.ui.kv(T('Heading'), MA.fmt(near0(hd), 4) + '°'), MA.ui.kv(T('Pen'), st.pen ? T('down') : T('up'))];
      code.vars.forEach((q, i) => parts.push(MA.ui.kv(q + ' =', st.v[i] === undefined ? '–' : MA.fmt(near0(st.v[i]), 4))));
      info.set(...parts);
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
  // ------------------------------------------------------------------ seeded random numbers
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  // ------------------------------------------------------------------ sorter
  const SORTS = ['bubble', 'insertion', 'selection', 'merge', 'quick'];
  const SORT_NAMES = { bubble: 'Bubble sort', insertion: 'Insertion sort', selection: 'Selection sort', merge: 'Merge sort', quick: 'Quicksort' };
  /** All frames of one sort: {a, mark: {i: role}, done: [bool], range, wall, msg, cmp, swp} */
  function sortFrames(alg, input) {
    const a = input.slice(), n = a.length, done = new Array(n).fill(false);
    let cmp = 0, swp = 0;
    const F = [];
    const rec = (msg, mark = {}, extra = {}) => F.push(Object.assign({ a: a.slice(), mark, done: done.slice(), msg, cmp, swp, range: null, wall: null }, extra));
    const sw = (i, j) => { const t = a[i]; a[i] = a[j]; a[j] = t; swp++; };
    rec(T('Press Step to start.'));
    if (alg === 'bubble') {
      for (let p = 0; p < n - 1; p++) {
        let any = false;
        for (let j = 0; j < n - 1 - p; j++) {
          cmp++;
          const big = a[j] > a[j + 1];
          rec(big ? T('Compare %s and %s: %s is bigger, so swap them.', a[j], a[j + 1], a[j]) : T('Compare %s and %s: they are in order.', a[j], a[j + 1]), { [j]: 'cmp', [j + 1]: 'cmp' });
          if (big) { sw(j, j + 1); any = true; rec(T('Swapped.'), { [j]: 'swap', [j + 1]: 'swap' }); }
        }
        done[n - 1 - p] = true;
        if (!any) { done.fill(true); rec(T('No swaps in this pass, so the list is sorted.')); break; }
        rec(T('End of pass %d: %s has bubbled to its place.', p + 1, a[n - 1 - p]));
      }
    } else if (alg === 'insertion') {
      done[0] = true;
      for (let i = 1; i < n; i++) {
        rec(T('Insert %s into the sorted part on the left.', a[i]), { [i]: 'key' }, { wall: i });
        let j = i;
        while (j > 0) {
          cmp++;
          if (a[j - 1] > a[j]) {
            rec(T('Compare %s and %s: %s is bigger, so swap them.', a[j - 1], a[j], a[j - 1]), { [j - 1]: 'cmp', [j]: 'key' }, { wall: i + 1 });
            sw(j - 1, j);
            rec(T('Swapped.'), { [j - 1]: 'key', [j]: 'swap' }, { wall: i + 1 });
            j--;
          } else {
            rec(T('Compare %s and %s: they are in order.', a[j - 1], a[j]), { [j - 1]: 'cmp', [j]: 'key' }, { wall: i + 1 });
            break;
          }
        }
        for (let q = 0; q <= i; q++) done[q] = q <= i;
      }
      done.fill(true);
    } else if (alg === 'selection') {
      for (let i = 0; i < n - 1; i++) {
        let m = i;
        rec(T('Find the smallest item from position %d on.', i + 1), { [i]: 'key' }, { wall: i });
        for (let j = i + 1; j < n; j++) {
          cmp++;
          const smaller = a[j] < a[m];
          rec(smaller ? T('%s is smaller than %s: it is the smallest so far.', a[j], a[m]) : T('%s is not smaller than %s.', a[j], a[m]), { [m]: 'key', [j]: 'cmp' }, { wall: i });
          if (smaller) m = j;
        }
        if (m !== i) { sw(i, m); rec(T('Swap the smallest, %s, into position %d.', a[i], i + 1), { [i]: 'swap', [m]: 'swap' }, { wall: i }); }
        else rec(T('%s is already in position %d.', a[i], i + 1), { [i]: 'swap' }, { wall: i });
        done[i] = true;
      }
      done.fill(true);
    } else if (alg === 'merge') {
      (function ms(lo, hi) {
        if (hi <= lo) return;
        const mid = (lo + hi) >> 1;
        ms(lo, mid);
        ms(mid + 1, hi);
        const L = a.slice(lo, mid + 1), R = a.slice(mid + 1, hi + 1);
        let i = 0, j = 0, k = lo;
        rec(T('Merge the two sorted halves %s and %s.', L.join(' '), R.join(' ')), {}, { range: [lo, hi] });
        const lay = () => { const rest = L.slice(i).concat(R.slice(j)); for (let q = 0; q < rest.length; q++) a[k + q] = rest[q]; };
        while (i < L.length && j < R.length) {
          cmp++;
          const pl = k, pr = k + (L.length - i);
          const takeL = L[i] <= R[j];
          rec(T('Compare %s and %s: take %s.', L[i], R[j], takeL ? L[i] : R[j]), { [pl]: 'cmp', [pr]: 'cmp' }, { range: [lo, hi] });
          const v = takeL ? L[i++] : R[j++];
          a[k++] = v;
          swp++;
          lay();
          rec(T('%s goes next.', v), { [k - 1]: 'swap' }, { range: [lo, hi] });
        }
        swp += (L.length - i) + (R.length - j);
        i = L.length; j = R.length; lay();
        if (lo === 0 && hi === n - 1) done.fill(true);
        rec(T('Merged: %s.', a.slice(lo, hi + 1).join(' ')), {}, { range: [lo, hi] });
      })(0, n - 1);
    } else if (alg === 'quick') {
      (function qs(lo, hi) {
        if (lo > hi) return;
        if (lo === hi) { done[lo] = true; rec(T('%s is on its own, so it is in place.', a[lo]), {}, { range: [lo, hi] }); return; }
        const pv = a[hi];
        rec(T('Pivot: %s (the last item). Smaller items go to its left.', pv), { [hi]: 'pivot' }, { range: [lo, hi] });
        let i = lo;
        for (let j = lo; j < hi; j++) {
          cmp++;
          const small = a[j] < pv;
          rec(small ? T('%s is smaller than the pivot: move it to the left part.', a[j]) : T('%s is not smaller than the pivot: leave it.', a[j]), { [j]: 'cmp', [hi]: 'pivot' }, { range: [lo, hi], wall: i });
          if (small) { if (i !== j) { sw(i, j); rec(T('Swapped.'), { [i]: 'swap', [j]: 'swap', [hi]: 'pivot' }, { range: [lo, hi], wall: i }); } i++; }
        }
        if (i !== hi) sw(i, hi);
        done[i] = true;
        rec(T('Put the pivot %s between the parts: it is now in its final place.', pv), { [i]: 'pivot' }, { range: [lo, hi] });
        qs(lo, i - 1);
        qs(i + 1, hi);
      })(0, n - 1);
      done.fill(true);
    }
    rec(T('Sorted!'), {}, { done: new Array(n).fill(true) });
    return F;
  }
  MA.widget('sorter', (stage, cfg) => {
    setup(stage, cfg);
    let alg = C.str(cfg.algorithm, 'bubble');
    if (!SORTS.includes(alg)) throw new Error('algorithm must be one of ' + SORTS.join(', '));
    const start = C.list(C.str(cfg.list, '5; 2; 8; 1; 9; 3; 7; 4')).map((q) => { const v = C.num(q); if (!(v >= 0 && v <= 999)) throw new Error('list items must be numbers 0–999'); return v; });
    if (start.length < 2 || start.length > 16) throw new Error('the list needs 2–16 items');
    const choose = C.bool(cfg.choose, true);
    const random = rng(C.int(cfg.seed, 1));
    let list = start.slice();
    let frames = [];
    const W = 620, H = 250, pad = 16;
    const box = svgBox(stage, W, H, T('Sorting bars'), 640);
    const msg = el('div', { class: 'cw-panel cw-msg', 'aria-live': 'polite' });
    stage.append(msg);
    const bar = MA.ui.bar(stage);
    const bar2 = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    const COL = { cmp: 'var(--series-2)', swap: 'var(--bad)', key: 'var(--series-4)', pivot: 'var(--series-4)' };
    function draw(k) {
      const f = frames[k];
      box.svg.replaceChildren();
      const n = f.a.length, bw = (W - 2 * pad) / n, mx = Math.max(...f.a, 1);
      if (f.range) add(box.svg, 'rect', { x: pad + f.range[0] * bw - 3, y: 4, width: (f.range[1] - f.range[0] + 1) * bw + 6, height: H - 8, rx: 8, style: 'fill:var(--accent-wash);stroke:none' });
      f.a.forEach((v, i) => {
        const h = 18 + (H - 66) * v / mx, x = pad + i * bw + 3, y = H - 26 - h;
        const role = f.mark[i];
        const out = f.range && (i < f.range[0] || i > f.range[1]);
        const col = role ? COL[role] : f.done[i] ? 'var(--good)' : 'var(--series-1)';
        add(box.svg, 'rect', { x: r2(x), y: r2(y), width: r2(bw - 6), height: r2(h), rx: 4, style: `fill:${col};opacity:${out ? 0.3 : role || f.done[i] ? 1 : 0.75}` });
        txt(box.svg, x + (bw - 6) / 2, y - 10, String(v), { size: n > 12 ? 12 : 15, color: 'var(--ink)', weight: role ? 800 : 600 });
        txt(box.svg, x + (bw - 6) / 2, H - 13, String(i + 1), { size: 11, color: 'var(--ink-3)', weight: 500 });
      });
      if (f.wall !== null && f.wall > 0 && f.wall < n) {
        const x = pad + f.wall * bw;
        add(box.svg, 'line', { x1: x, y1: 10, x2: x, y2: H - 24, style: 'stroke:var(--ink);stroke-width:2;stroke-dasharray:5 4' });
      }
      msg.textContent = f.msg;
      msg.classList.toggle('good', k === frames.length - 1);
      info.set(MA.ui.kv(T('Step@@count'), k + ' / ' + (frames.length - 1)), MA.ui.kv(T('Comparisons'), String(f.cmp)), MA.ui.kv(alg === 'merge' ? T('Moves') : T('Swaps'), String(f.swp)));
    }
    function rebuild() { frames = sortFrames(alg, list); pl.restart(); }
    let spd = clamp(C.num(cfg.speed, 3), 1, 20);
    const pl = player(bar, { count: () => frames.length - 1, show: draw, delay: () => 1000 / spd });
    MA.ui.slider(bar, { label: T('Speed'), min: 1, max: 20, step: 1, value: spd, fmt: (v) => String(v), onInput: (v) => { spd = v; } });
    if (choose) MA.ui.seg(bar2, { options: SORTS.map((s) => [s, T(SORT_NAMES[s])]), value: alg, onChange: (v) => { alg = v; rebuild(); } });
    MA.ui.button(bar2, { label: T('Shuffle'), onClick: () => {
      for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); const t = list[i]; list[i] = list[j]; list[j] = t; }
      rebuild();
    } });
    MA.ui.button(bar2, { label: T('Reversed'), onClick: () => { list = start.slice().sort((x, y) => y - x); rebuild(); } });
    MA.ui.button(bar2, { label: T('Original list'), onClick: () => { list = start.slice(); rebuild(); } });
    MA.ui.legend(stage, [{ label: T('compared'), color: COL.cmp, swatch: true }, { label: alg === 'merge' ? T('moved') : T('swapped'), color: COL.swap, swatch: true },
      { label: T('pivot / item being placed'), color: COL.key, swatch: true }, { label: T('in its final place'), color: 'var(--good)', swatch: true }]);
    rebuild();
  });

  // ------------------------------------------------------------------ searcher
  MA.widget('searcher', (stage, cfg) => {
    setup(stage, cfg);
    const raw = C.list(C.str(cfg.list, '3; 7; 12; 18; 23; 31; 38; 45; 52; 60; 67; 74; 81; 88; 95'));
    if (raw.length < 2 || raw.length > 32) throw new Error('the list needs 2–32 items');
    const numeric = raw.every((q) => /^-?\d+(\.\d+)?$/.test(q));
    const items = numeric ? raw.map(Number) : raw;
    const method = C.str(cfg.method, 'both');
    if (!['both', 'linear', 'binary'].includes(method)) throw new Error('method must be both, linear or binary');
    const sorted = items.every((v, i) => i === 0 || items[i - 1] <= v);
    if (method !== 'linear' && !sorted) throw new Error('binary search needs the list in order (smallest first)');
    const conv = (q) => (numeric ? Number(q) : String(q));
    let target = conv(C.str(cfg.target, String(items[Math.floor(items.length * 0.6)])));
    if (numeric && !Number.isFinite(target)) throw new Error('target must be a number');
    const sayV = (v) => (numeric ? String(v).replace('-', '−') : '“' + v + '”');
    function linear() {
      const F = [{ cur: -1, seen: 0, msg: T('Linear search checks the items one by one from the start.') }];
      for (let i = 0; i < items.length; i++) {
        if (items[i] === target) { F.push({ cur: i, seen: i + 1, found: true, msg: T('Item %d is %s: found after %d checks.', i + 1, sayV(items[i]), i + 1) }); return F; }
        F.push({ cur: i, seen: i + 1, msg: T('Item %d is %s, not %s.', i + 1, sayV(items[i]), sayV(target)) });
      }
      F.push({ cur: -1, seen: items.length, end: true, msg: T('Not in the list: all %d items checked.', items.length) });
      return F;
    }
    function binary() {
      let lo = 0, hi = items.length - 1, c = 0;
      const F = [{ lo, hi, mid: -1, c, msg: T('Binary search looks at the middle item and throws away half the list.') }];
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        c++;
        const v = items[mid];
        if (v === target) { F.push({ lo, hi, mid, c, found: true, msg: T('Middle item %d is %s: found after %d checks.', mid + 1, sayV(v), c) }); return F; }
        if (v < target) { F.push({ lo, hi, mid, c, msg: T('Middle item %d is %s, smaller than %s: keep the right half.', mid + 1, sayV(v), sayV(target)) }); lo = mid + 1; }
        else { F.push({ lo, hi, mid, c, msg: T('Middle item %d is %s, bigger than %s: keep the left half.', mid + 1, sayV(v), sayV(target)) }); hi = mid - 1; }
      }
      F.push({ lo, hi, mid: -1, c, end: true, msg: T('Nothing left to search: not in the list after %d checks.', c) });
      return F;
    }
    const n = items.length;
    const cw = Math.min(56, Math.floor(600 / n)), W = n * cw + 24;
    const showL = method !== 'binary', showB = method !== 'linear';
    const rowsH = 74;
    const H = (showL ? rowsH : 0) + (showB ? rowsH : 0) + 8;
    const box = svgBox(stage, W, H, T('Searching a list'), Math.min(760, W * 1.3));
    const msgs = el('div', { class: 'cw-panel', 'aria-live': 'polite' });
    stage.append(msgs);
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    let LF = [], BF = [];
    const fs = cw < 34 ? (numeric ? 11 : 9) : 15;
    function cellRow(y0, title, paint) {
      txt(box.svg, 12, y0 + 10, title, { anchor: 'start', size: 12, color: 'var(--ink-2)', weight: 700 });
      items.forEach((v, i) => {
        const x = 12 + i * cw, st = paint(i);
        add(box.svg, 'rect', { x: x + 2, y: y0 + 22, width: cw - 4, height: 34, rx: 6, style: `fill:${st.fill};stroke:${st.stroke || 'var(--rule-2)'};stroke-width:${st.stroke ? 2.5 : 1};opacity:${st.dim ? 0.35 : 1}` });
        txt(box.svg, x + cw / 2, y0 + 39, String(v).length * fs * 0.6 > cw - 6 ? String(v).slice(0, Math.max(1, Math.floor((cw - 6) / (fs * 0.6)))) : String(v), { size: fs, color: st.ink || 'var(--ink)', weight: 600 });
        txt(box.svg, x + cw / 2, y0 + 66, String(i + 1), { size: 10, color: 'var(--ink-3)', weight: 500 });
        if (st.tag) txt(box.svg, x + cw / 2, y0 + 15, st.tag, { size: 10, color: 'var(--accent-ink)', weight: 700 });
      });
    }
    function draw(k) {
      box.svg.replaceChildren();
      const parts = [];
      let y = 4;
      msgs.replaceChildren();
      if (showL) {
        const f = LF[Math.min(k, LF.length - 1)];
        cellRow(y, T('Linear search'), (i) => {
          if (i === f.cur) return f.found ? { fill: 'var(--good)', ink: 'var(--plot-bg)', stroke: 'var(--good)' } : { fill: 'var(--series-2)', ink: 'var(--plot-bg)', stroke: 'var(--series-2)' };
          if (i < f.seen) return { fill: 'var(--paper)', dim: true };
          return { fill: 'var(--paper)' };
        });
        y += rowsH;
        parts.push(MA.ui.kv(T('Linear search'), T('%d checks', f.seen)));
        msgs.append(el('div', { class: 'cw-msg' + (f.found ? ' good' : f.end ? ' bad' : '') }, (method === 'both' ? T('Linear') + P(': ') : '') + f.msg));
      }
      if (showB) {
        const f = BF[Math.min(k, BF.length - 1)];
        cellRow(y, T('Binary search'), (i) => {
          if (i === f.mid) return f.found ? { fill: 'var(--good)', ink: 'var(--plot-bg)', stroke: 'var(--good)', tag: T('mid') } : { fill: 'var(--series-2)', ink: 'var(--plot-bg)', stroke: 'var(--series-2)', tag: T('mid') };
          if (i < f.lo || i > f.hi) return { fill: 'var(--paper)', dim: true };
          return { fill: 'var(--accent-wash)', tag: i === f.lo && i === f.hi ? T('low') + '=' + T('high') : i === f.lo ? T('low') : i === f.hi ? T('high') : '' };
        });
        parts.push(MA.ui.kv(T('Binary search'), T('%d checks', f.c)));
        msgs.append(el('div', { class: 'cw-msg' + (f.found ? ' good' : f.end ? ' bad' : '') }, (method === 'both' ? T('Binary@@search') + P(': ') : '') + f.msg));
      }
      info.set(MA.ui.kv(T('Looking for'), numeric ? String(target) : target), ...parts);
    }
    function rebuild() { LF = showL ? linear() : []; BF = showB ? binary() : []; pl.restart(); }
    const pl = player(bar, { count: () => Math.max(LF.length, BF.length) - 1, show: draw, delay: () => 900 });
    const opts = Array.from(new Set(items.concat([target]))).sort((x, y) => (x < y ? -1 : x > y ? 1 : 0));
    MA.ui.select(bar, { label: T('Target'), options: opts.map((v) => [String(v), String(v) + (items.includes(v) ? '' : ' (' + T('not in the list') + ')')]), value: String(target), onChange: (v) => { target = conv(v); rebuild(); } });
    rebuild();
  });

  // ------------------------------------------------------------------ gates
  const GATE_OPS = {
    AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b,
    NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XNOR: (a, b) => 1 - (a ^ b), NOT: (a) => 1 - a,
  };
  const GATE_PRESETS = {
    halfadder: 'S = A XOR B; C = A AND B',
    fulladder: 'X = A XOR B; S = X XOR Cin; Y = A AND B; Z = X AND Cin; Cout = Y OR Z',
  };
  /** Gate outline (left edge at x=0, centre y=0): {d, extra, bubble, out, inset}. */
  function gateShape(op) {
    const AND = 'M0,-20H24A20,20 0 0 1 24,20H0Z';
    const OR = (s) => `M${s},-20Q${s + 28},-20 ${s + 48},0Q${s + 28},20 ${s},20Q${s + 10},0 ${s},-20Z`;
    switch (op) {
      case 'AND': return { d: AND, out: 44, inset: 0 };
      case 'NAND': return { d: AND, bubble: 49, out: 54, inset: 0 };
      case 'OR': return { d: OR(0), out: 48, inset: 4 };
      case 'NOR': return { d: OR(0), bubble: 53, out: 58, inset: 4 };
      case 'XOR': return { d: OR(8), extra: 'M0,-20Q10,0 0,20', out: 56, inset: 4 };
      case 'XNOR': return { d: OR(8), extra: 'M0,-20Q10,0 0,20', bubble: 61, out: 66, inset: 4 };
      default: return { d: 'M0,-17L32,0L0,17Z', bubble: 37, out: 42, inset: 0 };
    }
  }
  MA.widget('gates', (stage, cfg) => {
    setup(stage, cfg);
    let single = C.str(cfg.gate, 'and').toUpperCase();
    const circuitSrc = C.str(cfg.circuit, '');
    const choose = C.bool(cfg.choose, !circuitSrc);
    const showTable = C.bool(cfg.table, true);
    const labels = {};
    C.list(cfg.labels).forEach((q) => { const m = /^([A-Za-z_]\w*)\s*=\s*(.+)$/.exec(q); if (!m) throw new Error('labels must look like A=Switch 1; S=Sum'); labels[m[1]] = m[2].trim(); });
    const on0 = new Set(C.list(cfg.on));
    const nameOf = (x) => labels[x] || x;
    let net, inputs, outputs, vals;
    function parse(src) {
      const gates = [], defined = new Map(), used = [];
      String(src).split(/[;\n]/).map((q) => q.trim()).filter(Boolean).forEach((line) => {
        let m = /^([A-Za-z_]\w*)\s*=\s*(.+)$/.exec(line);
        if (!m) throw new Error('a gate must look like S = A XOR B or N = NOT A: ' + line);
        const out = m[1], rhs = m[2].trim();
        let g;
        if ((m = /^NOT\s+([A-Za-z_]\w*)$/i.exec(rhs))) g = { out, op: 'NOT', args: [m[1]] };
        else if ((m = /^([A-Za-z_]\w*)\s+(AND|OR|XOR|NAND|NOR|XNOR)\s+([A-Za-z_]\w*)$/i.exec(rhs))) g = { out, op: m[2].toUpperCase(), args: [m[1], m[3]] };
        else throw new Error('use one gate per line: X = A AND B (AND, OR, XOR, NAND, NOR, XNOR) or X = NOT A — got ' + line);
        if (defined.has(out)) throw new Error(out + ' is defined twice');
        defined.set(out, g);
        gates.push(g);
        g.args.forEach((a) => used.push(a));
      });
      if (!gates.length) throw new Error('the circuit has no gates');
      const ins = C.list(cfg.inputs).length ? C.list(cfg.inputs) : Array.from(new Set(used.filter((a) => !defined.has(a))));
      if (ins.length > 6) throw new Error('at most 6 inputs');
      used.forEach((a) => { if (!defined.has(a) && !ins.includes(a)) throw new Error('unknown input ' + a); });
      // depth (with cycle check)
      const depth = new Map(ins.map((x) => [x, 0]));
      const visiting = new Set();
      const dep = (x) => {
        if (depth.has(x)) return depth.get(x);
        if (visiting.has(x)) throw new Error('the circuit has a loop at ' + x);
        visiting.add(x);
        const g = defined.get(x);
        const d = 1 + Math.max(...g.args.map(dep));
        depth.set(x, d);
        return d;
      };
      gates.forEach((g) => dep(g.out));
      const outs = C.list(cfg.outputs).length ? C.list(cfg.outputs) : gates.map((g) => g.out).filter((x) => !used.includes(x));
      outs.forEach((o) => { if (!defined.has(o)) throw new Error('output ' + o + ' is not a gate'); });
      const order = gates.slice().sort((p, q) => depth.get(p.out) - depth.get(q.out));
      return { gates: order, defined, ins, outs, depth };
    }
    function evaluate(inv) {
      const v = Object.assign({}, inv);
      net.gates.forEach((g) => { v[g.out] = GATE_OPS[g.op](...g.args.map((a) => v[a])); });
      return v;
    }
    const box = svgBox(stage, 400, 200, T('Logic circuit'), 720);
    const eqs = el('div', { class: 'cw-panel cw-mono', 'aria-live': 'polite', style: 'display:flex;flex-wrap:wrap;gap:4px 24px' });
    stage.append(eqs);
    let tbox = null;
    if (showTable) tbox = panel(stage, T('Truth table'));
    const bar = choose ? MA.ui.bar(stage) : null;
    if (choose) MA.ui.seg(bar, { label: T('Gate'), options: ['AND', 'OR', 'NOT', 'XOR', 'NAND', 'NOR'].map((g) => [g, g]), value: single, onChange: (g) => { single = g; build(); } });
    let pos = {};
    function build() {
      const src = circuitSrc ? (GATE_PRESETS[circuitSrc.toLowerCase()] || circuitSrc) : (single === 'NOT' ? 'Q = NOT A' : 'Q = A ' + single + ' B');
      if (!circuitSrc && !GATE_OPS[single]) throw new Error('gate must be and, or, not, xor, nand, nor or xnor');
      net = parse(src);
      inputs = net.ins;
      outputs = net.outs;
      const keep = vals || {};
      vals = {};
      inputs.forEach((x) => { vals[x] = x in keep ? keep[x] : on0.has(x) ? 1 : 0; });
      // layout
      const maxD = Math.max(...net.gates.map((g) => net.depth.get(g.out)));
      const colW = 130, x0 = 24 + Math.max(...inputs.map((x) => nameOf(x).length)) * 7;
      pos = {};
      const rowH = 78;
      const cols = [];
      for (let d = 1; d <= maxD; d++) cols.push(net.gates.filter((g) => net.depth.get(g.out) === d));
      const tallest = Math.max(inputs.length, ...cols.map((c) => c.length));
      const H = Math.max(150, tallest * rowH + 30);
      inputs.forEach((x, i) => { pos[x] = { x: x0, y: H / 2 + (i - (inputs.length - 1) / 2) * Math.min(rowH, (H - 40) / Math.max(1, inputs.length - 1 || 1)) }; });
      cols.forEach((c, di) => {
        c.forEach((g) => { g._y = g.args.reduce((s, a) => s + pos[a].y, 0) / g.args.length; });
        c.sort((p, q) => p._y - q._y);
        c.forEach((g, i) => { pos[g.out] = { x: x0 + 70 + di * colW, y: c.length === 1 ? g._y : H / 2 + (i - (c.length - 1) / 2) * rowH, g }; });
        // keep gates apart
        for (let i = 1; i < c.length; i++) { const a = pos[c[i - 1].out], b = pos[c[i].out]; if (b.y - a.y < 60) b.y = a.y + 60; }
      });
      const lampX = x0 + 70 + maxD * colW - 20;
      const W = lampX + 40 + Math.max(...outputs.map((o) => nameOf(o).length)) * 8 + 20;
      box.size(W, H);
      box.svg.style.maxWidth = Math.min(760, W * 1.5) + 'px';
      box.lampX = lampX;
      draw();
    }
    function draw() {
      const act = document.activeElement;
      const fk = act && stage.contains(act) ? act.getAttribute('data-fk') : null;
      const v = evaluate(vals);
      const svg = box.svg;
      svg.replaceChildren();
      const gW = add(svg, 'g', {}), gG = add(svg, 'g', {});
      const wire = (x1, y1, x2, y2, on) => {
        const mx = (x1 + x2) / 2;
        add(gW, 'path', { d: `M${r2(x1)},${r2(y1)}C${r2(mx)},${r2(y1)} ${r2(mx)},${r2(y2)} ${r2(x2)},${r2(y2)}`, style: `fill:none;stroke:${on ? 'var(--series-2)' : 'var(--ink-3)'};stroke-width:${on ? 3.5 : 2}` });
      };
      const outPt = (x) => { const p = pos[x]; return p.g ? [p.x + gateShape(p.g.op).out, p.y] : [p.x + 46, p.y]; };
      net.gates.forEach((g) => {
        const p = pos[g.out], sh = gateShape(g.op);
        const args = g.args.slice().sort((a, b) => pos[a].y - pos[b].y);
        args.forEach((a, i) => {
          const py = p.y + (args.length === 1 ? 0 : i ? 11 : -11);
          const [sx, sy] = outPt(a);
          wire(sx, sy, p.x + sh.inset, py, v[a]);
        });
        const gg = add(gG, 'g', { transform: `translate(${r2(p.x)},${r2(p.y)})` });
        add(gg, 'path', { d: sh.d, style: 'fill:var(--paper);stroke:var(--ink);stroke-width:2' });
        if (sh.extra) add(gg, 'path', { d: sh.extra, style: 'fill:none;stroke:var(--ink);stroke-width:2' });
        if (sh.bubble) add(gg, 'circle', { cx: sh.bubble, cy: 0, r: 5, style: 'fill:var(--paper);stroke:var(--ink);stroke-width:2' });
        txt(gg, g.op === 'NOT' ? 12 : (g.op.includes('OR') && g.op !== 'NOR' && g.op !== 'OR') || g.op === 'XNOR' ? 30 : 22, 0, g.op, { size: g.op.length > 3 ? 8.5 : 10, color: 'var(--ink-2)', weight: 700 });
        txt(gg, sh.out + 8, -11, g.out, { size: 11, color: 'var(--ink-3)', anchor: 'start', weight: 600 });
      });
      outputs.forEach((o) => {
        const [sx, sy] = outPt(o);
        const lx = box.lampX + 14;
        add(gW, 'path', { d: `M${r2(sx)},${r2(sy)}H${r2(lx)}`, style: `fill:none;stroke:${v[o] ? 'var(--series-2)' : 'var(--ink-3)'};stroke-width:${v[o] ? 3.5 : 2}` });
        if (v[o]) add(gG, 'circle', { cx: lx, cy: sy, r: 22, style: 'fill:#f5b820;opacity:.25' });
        add(gG, 'circle', { cx: lx, cy: sy, r: 14, style: `fill:${v[o] ? '#f5b820' : 'var(--paper)'};stroke:${v[o] ? '#b07800' : 'var(--ink-3)'};stroke-width:2` });
        txt(gG, lx, sy, String(v[o]), { size: 12, color: v[o] ? '#3a2800' : 'var(--ink-3)', weight: 800 });
        txt(gG, lx + 22, sy, nameOf(o), { size: 14, anchor: 'start', weight: 700 });
      });
      inputs.forEach((x) => {
        const p = pos[x], on = vals[x];
        const g = add(gG, 'g', { transform: `translate(${r2(p.x)},${r2(p.y)})` });
        add(g, 'rect', { class: 'ring', x: 0, y: -14, width: 46, height: 28, rx: 14, style: `fill:${on ? 'var(--series-2)' : 'var(--paper)'};stroke:${on ? 'var(--series-2)' : 'var(--ink-3)'};stroke-width:2` });
        add(g, 'circle', { cx: on ? 32 : 14, cy: 0, r: 10, style: 'fill:' + (on ? 'var(--plot-bg)' : 'var(--ink-3)') });
        txt(g, on ? 13 : 33, 0, String(on), { size: 11, color: on ? 'var(--plot-bg)' : 'var(--ink-3)', weight: 800 });
        txt(g, -8, 0, nameOf(x), { size: 14, anchor: 'end', weight: 700 });
        tappable(g, T('Switch %s', nameOf(x)), () => { vals[x] = 1 - vals[x]; draw(); }, { role: 'switch' });
        g.setAttribute('aria-checked', String(!!on));
        g.setAttribute('data-fk', 'in-' + x);
      });
      // equations
      eqs.replaceChildren(...net.gates.map((g) => el('span', { text: g.out + ' = ' + (g.op === 'NOT' ? 'NOT ' + g.args[0] : g.args[0] + ' ' + g.op + ' ' + g.args[1]) + ' = ' + v[g.out] })));
      if (tbox) {
        const tbl = el('table', { class: 'cw-tbl', style: 'width:auto' });
        tbl.append(el('tr', {}, ...inputs.map((x) => el('th', { text: nameOf(x) })), ...outputs.map((o) => el('th', { text: nameOf(o), style: 'padding-left:14px' }))));
        const n = inputs.length;
        for (let r = 0; r < 2 ** n; r++) {
          const iv = {};
          inputs.forEach((x, i) => { iv[x] = (r >> (n - 1 - i)) & 1; });
          const ov = evaluate(iv);
          const cur = inputs.every((x) => iv[x] === vals[x]);
          const tr = el('tr', { class: cur ? 'on' : null, tabindex: '0', 'data-fk': 'row-' + r, 'aria-label': T('Set the switches to this row') },
            ...inputs.map((x) => el('td', { text: String(iv[x]) })), ...outputs.map((o) => el('td', { text: String(ov[o]), style: 'padding-left:14px;font-weight:700' })));
          const pick = () => { Object.assign(vals, iv); draw(); };
          tr.addEventListener('click', pick);
          tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
          tbl.append(tr);
        }
        const sc = el('div', { class: 'cw-scroll' }, tbl);
        tbox.replaceChildren(el('div', { class: 'cw-h', text: T('Truth table') }), sc);
      }
      if (fk) { const back = stage.querySelector('[data-fk="' + fk + '"]'); if (back) back.focus(); }
    }
    build();
  });
  // ------------------------------------------------------------------ tracer: a tiny interpreter for a small part of Python
  // Supported: assignment (chained, unpacking a, b = b, a, targets x[i] and x[i:j]), += -= *= /= //= %= **=,
  // int / float / str / bool / None / list / tuple / dict values, + - * / // % **, comparisons, and / or / not, in, is,
  // x if c else y, slices, f-strings with format specs, list / dict comprehensions, lambda, if / elif / else, while,
  // for (with unpacking), break, continue, pass, def / return (call stack, local scope, recursion limit), global,
  // del, assert, the common built-in functions and str / list / dict methods. Nothing is passed to eval.
  class PyErr extends Error {}
  class PyF { constructor(v) { this.v = v; } }
  class PyDict { constructor() { this.m = new Map(); } } // key code -> [key, value], in insertion order
  class PyFn { constructor(o) { Object.assign(this, o); } }
  class PyBi { constructor(n, cls) { this.n = n; this.cls = cls; } }
  class PyRet { constructor(v) { this.v = v; } }
  class PyBound { constructor(o, n, cls) { this.o = o; this.n = n; this.cls = cls; } } // obj.method or str.method as a value
  const BREAK = { brk: 1 }, CONT = { cont: 1 };
  const PY_KW = ['if', 'elif', 'else', 'while', 'for', 'in', 'is', 'and', 'or', 'not', 'break', 'continue', 'pass', 'def', 'return', 'import', 'lambda', 'class', 'global', 'del', 'assert', 'from', 'try', 'except', 'with', 'raise', 'yield', 'nonlocal'];
  const PY_CLASSES = ['int', 'float', 'str', 'bool', 'list', 'tuple', 'dict'];
  const pyEsc = (e) => (e === 'n' ? '\n' : e === 't' ? '\t' : e);
  function pyLex(src) {
    const toks = [];
    let i = 0;
    const OPS = ['**=', '//=', '**', '//', '==', '!=', '<=', '>=', '+=', '-=', '*=', '/=', '%=', '+', '-', '*', '/', '%', '<', '>', '=', '(', ')', '[', ']', '{', '}', ',', ':', '.'];
    while (i < src.length) {
      const c = src[i];
      if (c === ' ' || c === '\t') { i++; continue; }
      if (c === '#') break;
      const rest = src.slice(i);
      let m;
      if ((m = /^(\d[\d_]*\.[\d_]*|\.\d[\d_]*|\d[\d_]*)([eE][-+]?\d+)?/.exec(rest))) { const s = m[0].replace(/_/g, ''); toks.push({ t: 'num', v: Number(s), f: /[.eE]/.test(s) }); i += m[0].length; continue; }
      if ((c === 'f' || c === 'F') && (src[i + 1] === '"' || src[i + 1] === "'")) { i = pyLexF(src, i + 1, toks); continue; }
      if ((m = /^[A-Za-z_]\w*/.exec(rest))) { toks.push({ t: 'name', v: m[0] }); i += m[0].length; continue; }
      if (c === '"' || c === "'") {
        let j = i + 1, s = '';
        while (j < src.length && src[j] !== c) {
          if (src[j] === '\\' && j + 1 < src.length) { s += pyEsc(src[j + 1]); j += 2; } else s += src[j++];
        }
        if (j >= src.length) throw new PyErr('SyntaxError: a string is not closed');
        toks.push({ t: 'str', v: s });
        i = j + 1;
        continue;
      }
      const op = OPS.find((o) => rest.startsWith(o));
      if (!op) throw new PyErr('SyntaxError: unexpected “' + c + '”');
      toks.push({ t: 'op', v: op });
      i += op.length;
    }
    return toks;
  }
  /** An f-string starting at the quote src[i0]: push {t:'fstr', parts}, return the index after the closing quote. */
  function pyLexF(src, i0, toks) {
    const q = src[i0], n = src.length, parts = [];
    let j = i0 + 1, lit = '';
    const bad = (m) => { throw new PyErr('SyntaxError: f-string: ' + m); };
    for (;;) {
      if (j >= n) throw new PyErr('SyntaxError: a string is not closed');
      const ch = src[j];
      if (ch === q) break;
      if (ch === '\\' && j + 1 < n) { lit += pyEsc(src[j + 1]); j += 2; continue; }
      if (ch === '}') { if (src[j + 1] === '}') { lit += '}'; j += 2; continue; } bad("single '}' is not allowed"); }
      if (ch !== '{') { lit += ch; j++; continue; }
      if (src[j + 1] === '{') { lit += '{'; j += 2; continue; }
      let k = j + 1, depth = 0, sq = '';
      for (; k < n; k++) {
        const d = src[k];
        if (sq) { if (d === sq) sq = ''; continue; }
        if (d === '"' || d === "'") { if (d === q) bad("expecting '}'"); sq = d; continue; }
        if ('([{'.includes(d)) depth++;
        else if (')]}'.includes(d)) { if (depth === 0) break; depth--; }
        else if (depth === 0 && (d === ':' || (d === '!' && src[k + 1] !== '='))) break;
      }
      let ex = src.slice(j + 1, k), conv = '', spec = '';
      if (!ex.trim()) bad('valid expression required before }');
      if (src[k] === '!') { conv = src[k + 1]; if (!'rsa'.includes(conv || '-')) bad('invalid conversion character'); k += 2; }
      if (src[k] === ':') {
        let e2 = k + 1;
        while (e2 < n && src[e2] !== '}' && src[e2] !== q) { if (src[e2] === '{') bad('nested { } in a format spec is not supported in this figure'); e2++; }
        spec = src.slice(k + 1, e2);
        k = e2;
      }
      if (src[k] !== '}') bad("expecting '}'");
      let dbg = '';
      const dm = /^([\s\S]*?[^=!<>])=(\s*)$/.exec(ex);
      if (dm) { dbg = ex; ex = dm[1]; }
      if (lit) parts.push(lit);
      lit = '';
      parts.push({ src: ex, conv, spec, dbg });
      j = k + 1;
    }
    if (lit) parts.push(lit);
    toks.push({ t: 'fstr', parts });
    return j + 1;
  }
  function pyParseExpr(toks) {
    let p = 0;
    const peek = () => toks[p];
    const isOp = (v) => toks[p] && toks[p].t === 'op' && toks[p].v === v;
    const isKw = (v) => toks[p] && toks[p].t === 'name' && toks[p].v === v;
    const need = (v) => { if (!isOp(v)) throw new PyErr('SyntaxError: expected “' + v + '”'); p++; };
    function top() {
      if (isKw('lambda')) { p++; const params = plist(':'); need(':'); return { t: 'lambda', params, body: top() }; }
      const a = or();
      if (!isKw('if')) return a;
      p++;
      const c = or();
      if (!isKw('else')) throw new PyErr('SyntaxError: expected “else” in a conditional expression');
      p++;
      return { t: 'ifx', a, c, b: top() };
    }
    function plist(stop) {
      const ps = [];
      while (!isOp(stop)) {
        const tk = toks[p++];
        if (!tk || tk.t !== 'name' || PY_KW.includes(tk.v)) throw new PyErr('SyntaxError: expected a parameter name (this figure has no *args)');
        if (ps.some((x) => x.n === tk.v)) throw new PyErr("SyntaxError: duplicate argument '" + tk.v + "' in function definition");
        let d = null;
        if (isOp('=')) { p++; d = top(); } else if (ps.some((x) => x.d)) throw new PyErr('SyntaxError: parameter without a default follows parameter with a default');
        ps.push({ n: tk.v, d });
        if (!isOp(stop)) need(',');
      }
      return ps;
    }
    function target() {
      const one = () => {
        if (isOp('(')) { p++; const t = target(); need(')'); return t; }
        const tk = toks[p++];
        if (!tk || tk.t !== 'name' || PY_KW.includes(tk.v)) throw new PyErr('SyntaxError: write for name in …:');
        return { t: 'name', n: tk.v };
      };
      const items = [one()];
      let comma = false;
      while (isOp(',')) { p++; comma = true; if (isKw('in') || isOp(')') || p >= toks.length) break; items.push(one()); }
      return items.length === 1 && !comma ? items[0] : { t: 'tuple', items };
    }
    function comp(kind, elt, val) {
      const gens = [];
      while (isKw('for')) {
        p++;
        const tg = target();
        if (!isKw('in')) throw new PyErr('SyntaxError: expected “in”');
        p++;
        const it = or(), ifs = [];
        while (isKw('if')) { p++; ifs.push(or()); }
        gens.push({ tg, it, ifs });
      }
      return { t: 'comp', kind, elt, val, gens };
    }
    function or() { let a = and(); while (isKw('or')) { p++; a = { t: 'or', a, b: and() }; } return a; }
    function and() { let a = not(); while (isKw('and')) { p++; a = { t: 'and', a, b: not() }; } return a; }
    function not() { if (isKw('not')) { p++; return { t: 'not', a: not() }; } return cmp(); }
    function cmp() {
      const xs = [sum()], ops = [];
      for (;;) {
        const tk = peek();
        if (tk && tk.t === 'op' && ['==', '!=', '<', '>', '<=', '>='].includes(tk.v)) { p++; ops.push(tk.v); }
        else if (isKw('in')) { p++; ops.push('in'); }
        else if (isKw('not') && toks[p + 1] && toks[p + 1].v === 'in') { p += 2; ops.push('not in'); }
        else if (isKw('is')) { p++; if (isKw('not')) { p++; ops.push('is not'); } else ops.push('is'); }
        else break;
        xs.push(sum());
      }
      return ops.length ? { t: 'cmp', ops, xs } : xs[0];
    }
    function sum() { let a = prod(); while (isOp('+') || isOp('-')) { const op = toks[p++].v; a = { t: 'bin', op, a, b: prod() }; } return a; }
    function prod() { let a = unary(); while (isOp('*') || isOp('/') || isOp('//') || isOp('%')) { const op = toks[p++].v; a = { t: 'bin', op, a, b: unary() }; } return a; }
    function unary() { if (isOp('-') || isOp('+')) { const op = toks[p++].v; return { t: 'un', op, a: unary() }; } return power(); }
    function power() { const a = postfix(); if (isOp('**')) { p++; return { t: 'bin', op: '**', a, b: unary() }; } return a; }
    function postfix() {
      let a = atom();
      for (;;) {
        if (isOp('(')) {
          p++;
          const args = [], kw = {};
          while (!isOp(')')) {
            if (toks[p] && toks[p].t === 'name' && toks[p + 1] && toks[p + 1].t === 'op' && toks[p + 1].v === '=') { const k = toks[p].v; p += 2; kw[k] = top(); }
            else { let x = top(); if (isKw('for')) x = comp('gen', x); args.push(x); }
            if (!isOp(')')) need(',');
          }
          p++;
          a = { t: 'call', f: a, args, kw };
        } else if (isOp('[')) {
          p++;
          let lo = null, hi = null, st = null, sl = false;
          if (!isOp(':')) lo = top();
          if (isOp(':')) { sl = true; p++; if (!isOp(']') && !isOp(':')) hi = top(); if (isOp(':')) { p++; if (!isOp(']')) st = top(); } }
          need(']');
          a = sl ? { t: 'slice', a, lo, hi, st } : { t: 'idx', a, i: lo };
        } else if (isOp('.')) { p++; const tk = toks[p++]; if (!tk || tk.t !== 'name') throw new PyErr('SyntaxError: expected a method name after .'); a = { t: 'attr', a, n: tk.v }; }
        else return a;
      }
    }
    function fstr(tk) { return { t: 'fstr', parts: tk.parts.map((x) => (typeof x === 'string' ? x : { e: (() => { const P2 = pyParseExpr(pyLex(x.src)); const e = P2.list(); P2.end(); return e; })(), conv: x.conv, spec: x.spec, dbg: x.dbg })) }; }
    function atom() {
      const tk = toks[p++];
      if (!tk) throw new PyErr('SyntaxError: the line ends too soon');
      if (tk.t === 'num') return { t: 'num', v: tk.v, f: tk.f };
      if (tk.t === 'str' || tk.t === 'fstr') {
        let e = tk.t === 'str' ? { t: 'str', v: tk.v } : fstr(tk);
        while (toks[p] && (toks[p].t === 'str' || toks[p].t === 'fstr')) { // "a" "b" is one string
          const n2 = toks[p++], b = n2.t === 'str' ? { t: 'fstr', parts: [n2.v] } : fstr(n2);
          e = e.t === 'str' && b.parts.every((x) => typeof x === 'string') ? { t: 'str', v: e.v + b.parts.join('') } : { t: 'fstr', parts: (e.t === 'str' ? [e.v] : e.parts).concat(b.parts) };
        }
        return e;
      }
      if (tk.t === 'name') {
        if (tk.v === 'True') return { t: 'const', v: true };
        if (tk.v === 'False') return { t: 'const', v: false };
        if (tk.v === 'None') return { t: 'const', v: null };
        if (PY_KW.includes(tk.v)) throw new PyErr('SyntaxError: “' + tk.v + '” cannot be used here');
        return { t: 'name', n: tk.v };
      }
      if (tk.v === '(') {
        if (isOp(')')) { p++; return { t: 'tuple', items: [] }; }
        const e = top();
        if (isKw('for')) { const c = comp('gen', e); need(')'); return c; }
        if (isOp(',')) { const items = [e]; while (isOp(',')) { p++; if (isOp(')')) break; items.push(top()); } need(')'); return { t: 'tuple', items }; }
        need(')');
        return e;
      }
      if (tk.v === '[') {
        if (isOp(']')) { p++; return { t: 'list', items: [] }; }
        const first = top();
        if (isKw('for')) { const c = comp('list', first); need(']'); return c; }
        const items = [first];
        while (isOp(',')) { p++; if (isOp(']')) break; items.push(top()); }
        need(']');
        return { t: 'list', items };
      }
      if (tk.v === '{') {
        if (isOp('}')) { p++; return { t: 'dict', items: [] }; }
        const k = top();
        if (!isOp(':')) throw new PyErr('SyntaxError: sets { … } are not supported in this figure: use a list or a dictionary');
        p++;
        const v = top();
        if (isKw('for')) { const c = comp('dict', k, v); need('}'); return c; }
        const items = [[k, v]];
        while (isOp(',')) { p++; if (isOp('}')) break; const k2 = top(); need(':'); items.push([k2, top()]); }
        need('}');
        return { t: 'dict', items };
      }
      throw new PyErr('SyntaxError: unexpected “' + tk.v + '”');
    }
    return {
      list() {
        const items = [top()];
        let comma = false;
        while (isOp(',')) { p++; comma = true; if (p >= toks.length) break; items.push(top()); }
        return items.length === 1 && !comma ? items[0] : { t: 'tuple', items };
      },
      expr: top,
      target,
      params: plist,
      need,
      eat(v) { if (isOp(v)) { p++; return true; } return false; },
      kw(v) { if (!isKw(v)) throw new PyErr('SyntaxError: expected “' + v + '”'); p++; },
      end() { if (p < toks.length) throw new PyErr('SyntaxError: unexpected “' + (toks[p].t === 'fstr' ? 'f-string' : toks[p].v) + '”'); },
      get pos() { return p; },
    };
  }
  /** Names a function body assigns (its locals) and names it declares global; nested def bodies are not entered. */
  function pyScope(body, params) {
    const loc = new Set(params.map((x) => x.n)), gl = new Set();
    const names = (t) => { if (t.t === 'name') loc.add(t.n); else if (t.t === 'tuple' || t.t === 'list') t.items.forEach(names); };
    const walk = (list) => list.forEach((s) => {
      if (s.k === 'assign' || s.k === 'del') s.targets.forEach(names);
      else if (s.k === 'for') names(s.tg);
      else if (s.k === 'def') loc.add(s.name);
      else if (s.k === 'global') s.names.forEach((n) => gl.add(n));
      if (s.k !== 'def' && s.body) walk(s.body);
      for (let o = s.orelse; o; o = o.orelse) if (o.body) walk(o.body);
    });
    walk(body);
    gl.forEach((n) => loc.delete(n));
    return { loc, gl };
  }
  /** Source lines -> statement tree. Each statement: {ln, k, …}. */
  function pyParse(lines) {
    const L = [];
    lines.forEach((text, i) => {
      const body = text.replace(/\s+$/, '');
      if (!body.trim() || body.trim().startsWith('#')) return;
      const ind = /^ */.exec(body)[0].length;
      if (/^\s*\t/.test(body)) throw new Error('line ' + (i + 1) + ': use spaces, not tabs, to indent');
      L.push({ ln: i, ind, text: body.trim() });
    });
    let q = 0;
    const okTarget = (t, aug) => t.t === 'name' || t.t === 'idx' || (!aug && (t.t === 'slice' || ((t.t === 'tuple' || t.t === 'list') && t.items.length && t.items.every((x) => okTarget(x)))));
    function stmt(l, inDef) {
      const err = (e) => { throw new Error('line ' + (l.ln + 1) + ': ' + e.message); };
      try {
        const toks = pyLex(l.text);
        const head = toks[0];
        const kw = head && head.t === 'name' ? head.v : '';
        const last = toks[toks.length - 1];
        const colon = () => { if (!last || last.v !== ':') throw new PyErr('SyntaxError: ' + kw + ' needs a colon at the end'); };
        if (['if', 'elif', 'while'].includes(kw)) {
          colon();
          const P2 = pyParseExpr(toks.slice(1, -1));
          const cond = P2.expr(); P2.end();
          return { ln: l.ln, k: kw, cond, src: l.text.replace(/^\w+\s*/, '').replace(/:\s*(#.*)?$/, '').trim() };
        }
        if (kw === 'else') { if (toks.length !== 2 || toks[1].v !== ':') throw new PyErr('SyntaxError: write else:'); return { ln: l.ln, k: 'else' }; }
        if (kw === 'for') {
          colon();
          const P2 = pyParseExpr(toks.slice(1, -1));
          const tg = P2.target();
          P2.kw('in');
          const it = P2.list(); P2.end();
          return { ln: l.ln, k: 'for', v: tg.t === 'name' ? tg.n : '', tg, it };
        }
        if (kw === 'def') {
          colon();
          if (!toks[1] || toks[1].t !== 'name' || PY_KW.includes(toks[1].v) || !toks[2] || toks[2].v !== '(') throw new PyErr('SyntaxError: write def name(parameters):');
          const P2 = pyParseExpr(toks.slice(3, -1));
          const params = P2.params(')'); P2.need(')'); P2.end();
          return { ln: l.ln, k: 'def', name: toks[1].v, params };
        }
        if (kw === 'return') {
          if (!inDef) throw new PyErr("SyntaxError: 'return' outside function");
          let value = null;
          if (toks.length > 1) { const P2 = pyParseExpr(toks.slice(1)); value = P2.list(); P2.end(); }
          return { ln: l.ln, k: 'return', value };
        }
        if (kw === 'global') {
          const names = [];
          for (let j = 1; j < toks.length; j += 2) {
            if (toks[j].t !== 'name' || PY_KW.includes(toks[j].v) || (toks[j + 1] && toks[j + 1].v !== ',')) throw new PyErr('SyntaxError: write global name, name');
            names.push(toks[j].v);
          }
          if (!names.length) throw new PyErr('SyntaxError: write global name');
          return { ln: l.ln, k: 'global', names };
        }
        if (kw === 'del') {
          const P2 = pyParseExpr(toks.slice(1));
          const t = P2.list(); P2.end();
          const targets = t.t === 'tuple' ? t.items : [t];
          if (!targets.every((x) => ['name', 'idx', 'slice'].includes(x.t))) throw new PyErr('SyntaxError: cannot delete this');
          return { ln: l.ln, k: 'del', targets };
        }
        if (kw === 'assert') {
          const P2 = pyParseExpr(toks.slice(1));
          const cond = P2.expr();
          const msg = P2.eat(',') ? P2.expr() : null;
          P2.end();
          return { ln: l.ln, k: 'assert', cond, msg };
        }
        if (['break', 'continue', 'pass'].includes(kw) && toks.length === 1) return { ln: l.ln, k: kw };
        if (['import', 'class', 'try', 'except', 'finally', 'with', 'from', 'raise', 'yield', 'nonlocal', 'async', 'await'].includes(kw)) throw new PyErr('this figure does not run “' + kw + '”');
        // assignment? the first assignment operator outside brackets decides; a = b = 0 has several targets
        let depth = 0, first = -1, lam = false;
        const eqs = [];
        toks.forEach((tk, j) => {
          if (tk.t === 'name' && tk.v === 'lambda' && depth === 0) lam = true;
          if (tk.t !== 'op' || lam) return;
          if (['(', '[', '{'].includes(tk.v)) depth++;
          else if ([')', ']', '}'].includes(tk.v)) depth--;
          else if (depth === 0 && ['=', '+=', '-=', '*=', '/=', '//=', '%=', '**='].includes(tk.v)) {
            if (first < 0) first = j;
            if (tk.v === '=' && toks[first].v === '=') eqs.push(j);
          }
        });
        if (first === 0) throw new PyErr('SyntaxError: cannot assign to this');
        if (first > 0) {
          const op = toks[first].v;
          const cuts = op === '=' ? eqs : [first];
          const R = pyParseExpr(toks.slice(cuts[cuts.length - 1] + 1));
          const value = R.list(); R.end();
          const targets = cuts.map((c, j) => {
            const Lp = pyParseExpr(toks.slice(j ? cuts[j - 1] + 1 : 0, c));
            const t = Lp.list(); Lp.end();
            if (!okTarget(t, op !== '=')) throw new PyErr('SyntaxError: cannot assign to this');
            return t;
          });
          return { ln: l.ln, k: 'assign', op, target: targets[0], targets, value };
        }
        const P2 = pyParseExpr(toks);
        const e = P2.list(); P2.end();
        return { ln: l.ln, k: 'expr', e };
      } catch (e) { if (e instanceof PyErr) err(e); throw e; }
    }
    function block(ind, inDef) {
      const out = [];
      while (q < L.length) {
        const l = L[q];
        if (l.ind < ind) break;
        if (l.ind > ind) throw new Error('line ' + (l.ln + 1) + ': unexpected indent');
        q++;
        const s = stmt(l, inDef);
        if (['if', 'elif', 'else', 'while', 'for', 'def'].includes(s.k)) {
          if (q >= L.length || L[q].ind <= ind) throw new Error('line ' + (l.ln + 1) + ': the lines inside ' + s.k + ' must be indented');
          s.body = block(L[q].ind, inDef || s.k === 'def');
        }
        if (s.k === 'def') { const sc = pyScope(s.body, s.params); s.locals = sc.loc; s.globals = sc.gl; }
        if (s.k === 'elif' || s.k === 'else') {
          const prev = out[out.length - 1];
          let tail = prev && prev.k === 'if' ? prev : null;
          while (tail && tail.orelse) tail = tail.orelse.k === 'elif' ? tail.orelse : null;
          if (!prev || prev.k !== 'if' || !tail) throw new Error('line ' + (l.ln + 1) + ': ' + s.k + ' without if');
          tail.orelse = s;
          continue;
        }
        out.push(s);
      }
      return out;
    }
    const prog = block(0, false);
    if (q < L.length) throw new Error('line ' + (L[q].ln + 1) + ': unexpected indent');
    return prog;
  }
  function pyFloatRepr(x) {
    if (Number.isNaN(x)) return 'nan';
    if (x === Infinity) return 'inf';
    if (x === -Infinity) return '-inf';
    if (x === 0) return Object.is(x, -0) ? '-0.0' : '0.0';
    const m = /^(-?)(\d)(?:\.(\d+))?e([-+]\d+)$/.exec(x.toExponential());
    const sg = m[1], ds = m[2] + (m[3] || ''), e = +m[4];
    if (e < -4 || e >= 16) return sg + (ds.length > 1 ? ds[0] + '.' + ds.slice(1) : ds) + 'e' + (e < 0 ? '-' : '+') + String(Math.abs(e)).padStart(2, '0');
    if (e < 0) return sg + '0.' + '0'.repeat(-e - 1) + ds;
    if (ds.length <= e + 1) return sg + ds + '0'.repeat(e + 1 - ds.length) + '.0';
    return sg + ds.slice(0, e + 1) + '.' + ds.slice(e + 1);
  }
  function pyStrRepr(s) {
    const q = s.includes("'") && !s.includes('"') ? '"' : "'";
    let r = '';
    for (const ch of s) {
      if (ch === '\\') r += '\\\\';
      else if (ch === q) r += '\\' + q;
      else if (ch === '\n') r += '\\n';
      else if (ch === '\t') r += '\\t';
      else if (ch === '\r') r += '\\r';
      else if (ch < ' ' || ch === '\x7f') r += '\\x' + ch.charCodeAt(0).toString(16).padStart(2, '0');
      else r += ch;
    }
    return q + r + q;
  }
  function pyRepr(v, inner) {
    if (v === null || v === undefined) return 'None';
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (v instanceof PyF) return pyFloatRepr(v.v);
    if (typeof v === 'number') return String(v);
    if (typeof v === 'string') return inner === false ? v : pyStrRepr(v);
    if (Array.isArray(v)) {
      if (v.it) return v.it.startsWith('dict_') ? v.it + '([' + v.map((x) => pyRepr(x)).join(', ') + '])' : '<' + v.it + ' object>';
      return (v.tuple ? '(' : '[') + v.map((x) => pyRepr(x)).join(', ') + (v.tuple ? (v.length === 1 ? ',)' : ')') : ']');
    }
    if (v instanceof PyDict) return '{' + Array.from(v.m.values(), ([k, x]) => pyRepr(k) + ': ' + pyRepr(x)).join(', ') + '}';
    if (v instanceof PyFn) return '<function ' + v.name + '>';
    if (v instanceof PyBi) return v.cls ? "<class '" + v.n + "'>" : '<built-in function ' + v.n + '>';
    if (v instanceof PyBound) return v.cls ? "<method '" + v.n + "' of '" + v.cls + "' objects>" : '<built-in method ' + v.n + ' of ' + pyType(v.o) + ' object>';
    return String(v);
  }
  const pyStr = (v) => (typeof v === 'string' ? v : pyRepr(v));
  function pyType(v) {
    if (v === null || v === undefined) return 'NoneType';
    if (typeof v === 'boolean') return 'bool';
    if (v instanceof PyF) return 'float';
    if (typeof v === 'number') return 'int';
    if (typeof v === 'string') return 'str';
    if (Array.isArray(v)) return v.it || (v.tuple ? 'tuple' : 'list');
    if (v instanceof PyDict) return 'dict';
    if (v instanceof PyFn) return 'function';
    if (v instanceof PyBi) return v.cls ? 'type' : 'builtin_function_or_method';
    if (v instanceof PyBound) return v.cls ? 'method_descriptor' : 'builtin_function_or_method';
    return 'object';
  }
  const isNum = (v) => typeof v === 'number' || typeof v === 'boolean' || v instanceof PyF;
  const nv = (v) => (v instanceof PyF ? v.v : +v);
  const mk = (x, f) => { if (f) return new PyF(x); if (!Number.isSafeInteger(x)) throw new PyErr('OverflowError: the number is too big for this figure'); return x; };
  const isList = (v) => Array.isArray(v) && !v.tuple && !v.it;
  function truthy(v) { if (v instanceof PyF) return v.v !== 0; if (Array.isArray(v) || typeof v === 'string') return v.length > 0; if (v instanceof PyDict) return v.m.size > 0; return !!v; }
  function pyEq(a, b) {
    if (isNum(a) && isNum(b)) return nv(a) === nv(b);
    if (Array.isArray(a) && Array.isArray(b)) {
      if (!!a.tuple !== !!b.tuple || a.it || b.it) return a === b;
      return a.length === b.length && a.every((x, i) => pyEq(x, b[i]));
    }
    if (a instanceof PyDict && b instanceof PyDict) {
      if (a.m.size !== b.m.size) return false;
      for (const [c, [, x]] of a.m) { const e = b.m.get(c); if (!e || !pyEq(x, e[1])) return false; }
      return true;
    }
    return a === b;
  }
  /** Dictionary key code: equal keys (1, 1.0, True) get the same code; lists and dicts are unhashable. */
  function pyKey(k) {
    if (k === null || k === undefined) return 'N';
    if (isNum(k)) return 'n' + nv(k);
    if (typeof k === 'string') return 's' + k;
    if (Array.isArray(k) && k.tuple) return 't' + JSON.stringify(k.map(pyKey));
    if (k instanceof PyFn || k instanceof PyBi || k instanceof PyBound) return k;
    throw new PyErr("TypeError: unhashable type: '" + pyType(k) + "'");
  }
  /** round(|x| * 10^p) half to even on the exact binary value, as a decimal string with p places. */
  function pyFixed(x, p) {
    if (!Number.isFinite(x)) return Number.isNaN(x) ? 'nan' : 'inf';
    const dv = new DataView(new ArrayBuffer(8));
    dv.setFloat64(0, Math.abs(x));
    const bits = dv.getBigUint64(0);
    const ex = Number((bits >> 52n) & 0x7ffn), fr = bits & ((1n << 52n) - 1n);
    const M = ex ? fr | (1n << 52n) : fr, E = ex ? ex - 1075 : -1074;
    let q;
    if (E >= 0) q = (M << BigInt(E)) * 10n ** BigInt(p);
    else {
      const S = M * 5n ** BigInt(-E);
      if (-E <= p) q = S * 10n ** BigInt(p + E);
      else { const d = 10n ** BigInt(-E - p), r = S % d, h = d / 2n; q = S / d; if (r > h || (r === h && (q & 1n))) q += 1n; }
    }
    let s = q.toString();
    if (p > 0) { s = s.padStart(p + 1, '0'); s = s.slice(0, -p) + '.' + s.slice(-p); }
    return s;
  }
  function pyExpo(x, p) {
    if (!Number.isFinite(x)) return Number.isNaN(x) ? 'nan' : 'inf';
    return x.toExponential(p).replace(/e([+-])(\d)$/, 'e$10$2');
  }
  /** format(v, spec) for the common part of Python's format mini-language. */
  function pyFormat(v, spec) {
    if (spec === '') return pyStr(v);
    const m = /^(?:([\s\S])?([<>=^]))?([-+ ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([bcdeEfFgGnosxX%])?$/.exec(spec);
    if (!m) throw new PyErr('ValueError: Invalid format specifier ' + pyStrRepr(spec) + ' for object of type ' + pyStrRepr(pyType(v)));
    let [, fill, align, sign, alt, zero, width, group, prec, type] = m;
    width = width ? +width : 0;
    prec = prec === undefined ? null : +prec;
    if (zero) { if (!fill) fill = '0'; if (!align) align = '='; }
    fill = fill || ' ';
    const bad = (t) => new PyErr("ValueError: Unknown format code '" + t + "' for object of type '" + pyType(v) + "'");
    let body, pre = '';
    const num = isNum(v);
    if (typeof v === 'string') {
      if (type && type !== 's') throw bad(type);
      if (sign) throw new PyErr('ValueError: Sign not allowed in string format specifier');
      if (align === '=') throw new PyErr("ValueError: '=' alignment not allowed in string format specifier");
      body = prec !== null ? v.slice(0, prec) : v;
    } else if (num) {
      const isF = v instanceof PyF, x = nv(v);
      let t = type || (isF ? (prec !== null ? 'r' : '') : 'd');
      if (t === 'n') t = isF ? 'g' : 'd';
      const neg = x < 0 || (isF && Object.is(x, -0)), ax = Math.abs(x);
      if (t && 'bcdoxX'.includes(t)) {
        if (isF) throw bad(t);
        if (prec !== null) throw new PyErr('ValueError: Precision not allowed in integer format specifier');
        body = t === 'c' ? String.fromCodePoint(ax) : ax.toString(t === 'd' ? 10 : t === 'b' ? 2 : t === 'o' ? 8 : 16);
        if (t === 'X') body = body.toUpperCase();
        if (alt && 'boxX'.includes(t)) pre = '0' + t;
      } else if (t === 's') throw bad(t);
      else {
        const P = prec === null ? 6 : prec;
        const gen = (pp, keep) => { // 'g': fixed or exponent, trailing zeros dropped
          if (!Number.isFinite(ax) || ax === 0) return ax === 0 ? (keep ? '0.0' : '0') : pyFixed(ax, 0);
          const pg = pp || 1, e = +/e([-+]\d+)$/.exec(ax.toExponential(pg - 1))[1];
          let s = e >= -4 && e < pg ? pyFixed(ax, pg - 1 - e) : pyExpo(ax, pg - 1);
          if (!alt) s = s.replace(/(\.\d*?)0+(?=e|$)/, '$1').replace(/\.(?=e|$)/, '');
          if (keep && !/[.e]/.test(s)) s += '.0';
          return s;
        };
        if (t === 'f' || t === 'F') body = pyFixed(ax, P);
        else if (t === '%') body = pyFixed(ax * 100, P) + '%';
        else if (t === 'e' || t === 'E') body = pyExpo(ax, P);
        else if (t === 'g' || t === 'G') body = gen(P, false);
        else if (t === 'r') body = gen(prec, true);
        else body = isF ? pyFloatRepr(ax) : String(ax);
        if (t === 'F' || t === 'E' || t === 'G') body = body.toUpperCase();
      }
      if (group && /^\d/.test(body)) {
        const k = body.search(/[^\d]|$/), tail = body.slice(k);
        let ip = body.slice(0, k);
        const grp = () => ip.replace(/\B(?=(\d{3})+(?!\d))/g, group);
        if (fill === '0' && align === '=') while ((pre.length + (neg || sign ? 1 : 0)) + grp().length + tail.length < width) ip = '0' + ip; // 0-padding is grouped too
        body = grp() + tail;
      }
      pre = (neg ? '-' : sign === '+' ? '+' : sign === ' ' ? ' ' : '') + pre;
    } else throw new PyErr('TypeError: unsupported format string passed to ' + pyType(v) + '.__format__');
    const len = (pre + body).length;
    if (len >= width) return pre + body;
    const pad = width - len;
    const a = align || (num ? '>' : '<');
    if (a === '=') return pre + fill.repeat(pad) + body;
    if (a === '<') return pre + body + fill.repeat(pad);
    if (a === '^') return fill.repeat(Math.floor(pad / 2)) + pre + body + fill.repeat(pad - Math.floor(pad / 2));
    return fill.repeat(pad) + pre + body;
  }
  /** env (optional, used by flowchart): { vars: Map } kept between runs; inputs is then a queue shared between runs. */
  function pyRun(prog, inputs, maxSteps, maxDepth, env) {
    maxDepth = maxDepth || 50;
    const G = { name: '', label: null, vars: env ? env.vars : new Map(), locals: null, globals: null, parent: null };
    const stack = [G];
    const cur = () => stack[stack.length - 1];
    let depth = 0;
    const steps = [];
    let out = '';
    const inQ = env ? inputs : inputs.slice();
    let stopped = false;
    const STOP = {};
    const snapF = (f) => { const m = new Map(); f.vars.forEach((v, k) => { if (!(v instanceof PyFn)) m.set(k, pyRepr(v)); }); return m; };
    const snap = () => {
      const st = stack.filter((f) => !f.hidden).map((f) => ({ name: f.name, label: f.label, vars: snapF(f) }));
      return { vars: st[st.length - 1].vars, stack: st };
    };
    const rec = (ln, note, err) => { steps.push(Object.assign({ ln }, snap(), { out, note: note || '', err: err || '' })); if (steps.length >= maxSteps && !err) { stopped = true; throw STOP; } };
    const TE = (m) => new PyErr('TypeError: ' + m);
    const VE = (m) => new PyErr('ValueError: ' + m);
    const BIS = new Map();
    const bi = (n) => { if (!BIS.has(n)) BIS.set(n, new PyBi(n, PY_CLASSES.includes(n) || n === 'NoneType' || !Object.prototype.hasOwnProperty.call(BUILTIN, n))); return BIS.get(n); };
    const tup = (a) => { a.tuple = true; return a; };
    const iterOf = (a, name) => { a.it = name; return a; };
    const big = (n) => { if (n > 10000) throw new PyErr('MemoryError: too long for this figure'); };
    function iter(v) {
      if (typeof v === 'string') return v.split('');
      if (Array.isArray(v)) return v.it && !v.it.startsWith('dict_') ? v.splice(0) : v.slice();
      if (v instanceof PyDict) return Array.from(v.m.values(), (e) => e[0]);
      throw TE("'" + pyType(v) + "' object is not iterable");
    }
    function bin(op, a, b) {
      if (op === '+') {
        if (isNum(a) && isNum(b)) return mk(nv(a) + nv(b), a instanceof PyF || b instanceof PyF);
        if (typeof a === 'string' && typeof b === 'string') { if (a.length + b.length > 10000) throw new PyErr('MemoryError: the string is too long for this figure'); return a + b; }
        if (Array.isArray(a) && Array.isArray(b) && !a.it && !b.it) {
          if (!!a.tuple !== !!b.tuple) throw TE('can only concatenate ' + pyType(a) + ' (not "' + pyType(b) + '") to ' + pyType(a));
          big(a.length + b.length);
          const r = a.concat(b);
          return a.tuple ? tup(r) : r;
        }
        throw TE("can't add " + pyType(a) + ' and ' + pyType(b));
      }
      if (op === '*') {
        if (isNum(a) && isNum(b)) return mk(nv(a) * nv(b), a instanceof PyF || b instanceof PyF);
        const rep = (s, n) => { if (n * s.length > 10000) throw new PyErr('MemoryError: too long for this figure'); return n > 0 ? s : null; };
        if (typeof a === 'string' && typeof b === 'number') return rep(a, b) ? a.repeat(b) : '';
        if (typeof b === 'string' && typeof a === 'number') return rep(b, a) ? b.repeat(a) : '';
        if (typeof b === 'number' && Array.isArray(a) && !a.it) { rep(a, b); let r = []; for (let i = 0; i < b; i++) r = r.concat(a); return a.tuple ? tup(r) : r; }
        if (typeof a === 'number' && Array.isArray(b) && !b.it) return bin('*', b, a);
        throw TE("can't multiply " + pyType(a) + ' by ' + pyType(b));
      }
      if (!isNum(a) || !isNum(b)) throw TE('unsupported operand types for ' + op + ': ' + pyType(a) + ' and ' + pyType(b));
      const x = nv(a), y = nv(b), f = a instanceof PyF || b instanceof PyF;
      switch (op) {
        case '-': return mk(x - y, f);
        case '/': if (y === 0) throw new PyErr('ZeroDivisionError: division by zero'); return new PyF(x / y);
        case '//': if (y === 0) throw new PyErr('ZeroDivisionError: integer division by zero'); return mk(Math.floor(x / y), f);
        case '%': if (y === 0) throw new PyErr('ZeroDivisionError: modulo by zero'); return mk(x - y * Math.floor(x / y), f);
        case '**': if (!f && y >= 0) return mk(Math.pow(x, y), false); if (x === 0 && y < 0) throw new PyErr('ZeroDivisionError: zero to a negative power'); return new PyF(Math.pow(x, y));
        default: throw TE('unknown operator ' + op);
      }
    }
    function compare(op, a, b) {
      switch (op) {
        case '==': return pyEq(a, b);
        case '!=': return !pyEq(a, b);
        case 'is': return a === b || (a == null && b == null);
        case 'is not': return !compare('is', a, b);
        case 'in': case 'not in': {
          let r;
          if (typeof b === 'string') { if (typeof a !== 'string') throw TE("'in <string>' needs a string on the left"); r = b.includes(a); }
          else if (Array.isArray(b)) r = b.some((x) => pyEq(x, a));
          else if (b instanceof PyDict) r = b.m.has(pyKey(a));
          else throw TE("argument of type '" + pyType(b) + "' is not iterable");
          return op === 'in' ? r : !r;
        }
        default: {
          let x, y;
          if (isNum(a) && isNum(b)) { x = nv(a); y = nv(b); }
          else if (typeof a === 'string' && typeof b === 'string') { x = a; y = b; }
          else if (Array.isArray(a) && Array.isArray(b) && !!a.tuple === !!b.tuple && !a.it && !b.it) {
            for (let i = 0; i < Math.min(a.length, b.length); i++) if (!pyEq(a[i], b[i])) return compare(op, a[i], b[i]);
            x = a.length; y = b.length;
          } else throw TE("'" + op + "' not supported between instances of '" + pyType(a) + "' and '" + pyType(b) + "'");
          return op === '<' ? x < y : op === '>' ? x > y : op === '<=' ? x <= y : x >= y;
        }
      }
    }
    const toInt = (v) => { if (!isNum(v)) throw TE('expected a number, got ' + pyType(v)); const x = nv(v); if (x !== Math.floor(x)) throw TE("'float' object cannot be interpreted as an integer"); return x; };
    function index(seq, i, what) {
      if (!(typeof seq === 'string' || Array.isArray(seq)) || seq.it) throw TE("'" + pyType(seq) + "' object is not subscriptable");
      let k = toInt(i);
      if (k < 0) k += seq.length;
      if (k < 0 || k >= seq.length) throw new PyErr('IndexError: ' + (what || (typeof seq === 'string' ? 'string' : pyType(seq)) + ' index') + ' out of range');
      return k;
    }
    function getItem(s, i) {
      if (s instanceof PyDict) { const e = s.m.get(pyKey(i)); if (!e) throw new PyErr('KeyError: ' + pyRepr(i)); return e[1]; }
      return s[index(s, i)];
    }
    function setItem(s, i, v) {
      if (s instanceof PyDict) { const c = pyKey(i), e = s.m.get(c); if (e) e[1] = v; else { big(s.m.size + 1); s.m.set(c, [i, v]); } return; }
      if (!isList(s)) throw TE("'" + pyType(s) + "' object does not support item assignment");
      s[index(s, i, 'list assignment index')] = v;
    }
    /** Indices picked by seq[lo:hi:st], as Python's slice.indices does. */
    function sliceIdx(n, lo, hi, st) {
      const step = st === null ? 1 : toInt(st);
      if (step === 0) throw VE('slice step cannot be zero');
      const adj = (v, dflt) => {
        if (v === null) return dflt;
        let k = toInt(v);
        if (k < 0) { k += n; if (k < 0) k = step < 0 ? -1 : 0; } else if (k >= n) k = step < 0 ? n - 1 : n;
        return k;
      };
      const a = adj(lo, step < 0 ? n - 1 : 0), b = adj(hi, step < 0 ? -1 : n), r = [];
      for (let k = a; step > 0 ? k < b : k > b; k += step) r.push(k);
      return { r, step, a, b };
    }
    function getSlice(s, e) {
      if (!(typeof s === 'string' || Array.isArray(s)) || s.it) throw TE("'" + pyType(s) + "' object is not subscriptable");
      const { r } = sliceIdx(s.length, e.lo && ev(e.lo), e.hi && ev(e.hi), e.st && ev(e.st));
      if (typeof s === 'string') return r.map((k) => s[k]).join('');
      const x = r.map((k) => s[k]);
      return s.tuple ? tup(x) : x;
    }
    function setSlice(s, e, v) {
      if (!isList(s)) throw TE("'" + pyType(s) + "' object does not support item assignment");
      const xs = iter(v), { r, step, a, b } = sliceIdx(s.length, e.lo && ev(e.lo), e.hi && ev(e.hi), e.st && ev(e.st));
      if (step === 1) { big(s.length + xs.length); s.splice(a, Math.max(0, b - a), ...xs); return; }
      if (xs.length !== r.length) throw VE('attempt to assign sequence of size ' + xs.length + ' to extended slice of size ' + r.length);
      r.forEach((k, j) => { s[k] = xs[j]; });
    }
    function range(args) {
      const a = args.map(toInt);
      let [s, e, st] = a.length === 1 ? [0, a[0], 1] : [a[0], a[1], a.length > 2 ? a[2] : 1];
      if (st === 0) throw new PyErr('ValueError: range() step must not be zero');
      const r = [];
      for (let x = s; st > 0 ? x < e : x > e; x += st) { r.push(x); if (r.length > 10000) throw new PyErr('MemoryError: the range is too long for this figure'); }
      return r;
    }
    const keyFn = (kw) => (kw.key !== undefined && kw.key !== null ? (x) => callV(kw.key, [x], {}) : (x) => x);
    function pySort(xs, kw) {
      const key = keyFn(kw), rev = truthy(kw.reverse || false);
      const ks = xs.map((x) => [key(x), x]);
      ks.sort((A, B) => { const c = compare('<', A[0], B[0]) ? -1 : compare('<', B[0], A[0]) ? 1 : 0; return rev ? -c : c; });
      return ks.map((k) => k[1]);
    }
    function minmax(args, kw, op, name) {
      const xs = args.length === 1 ? iter(args[0]) : args;
      if (!xs.length) { if (kw.default !== undefined) return kw.default; throw new PyErr('ValueError: ' + name + '() of an empty list'); }
      const key = keyFn(kw);
      let best = xs[0], bk = key(best);
      for (let i = 1; i < xs.length; i++) { const k = key(xs[i]); if (compare(op, k, bk)) { best = xs[i]; bk = k; } }
      return best;
    }
    function strFormat(t, args, kw) {
      let o = '', auto = 0;
      for (let i = 0; i < t.length; i++) {
        const c = t[i];
        if (c === '}') { if (t[i + 1] !== '}') throw VE("Single '}' encountered in format string"); o += '}'; i++; continue; }
        if (c !== '{') { o += c; continue; }
        if (t[i + 1] === '{') { o += '{'; i++; continue; }
        const j = t.indexOf('}', i);
        if (j < 0) throw VE("Single '{' encountered in format string");
        let f = t.slice(i + 1, j), spec = '', conv = '';
        i = j;
        const ci = f.indexOf(':');
        if (ci >= 0) { spec = f.slice(ci + 1); f = f.slice(0, ci); }
        const bi2 = f.indexOf('!');
        if (bi2 >= 0) { conv = f.slice(bi2 + 1); f = f.slice(0, bi2); }
        let v;
        if (f === '' || /^\d+$/.test(f)) {
          const k = f === '' ? auto++ : +f;
          if (k >= args.length) throw new PyErr('IndexError: Replacement index ' + k + ' out of range for positional args tuple');
          v = args[k];
        } else if (kw[f] !== undefined) v = kw[f];
        else throw new PyErr('KeyError: ' + pyStrRepr(f));
        if (conv === 'r') v = pyRepr(v); else if (conv === 's') v = pyStr(v);
        o += pyFormat(v, spec);
      }
      return o;
    }
    const BUILTIN = Object.assign(Object.create(null), {
      print(args, kw) { const sep = kw.sep !== undefined && kw.sep !== null ? pyStr(kw.sep) : ' ', end = kw.end !== undefined && kw.end !== null ? pyStr(kw.end) : '\n'; out += args.map(pyStr).join(sep) + end; return null; },
      input(args) {
        if (args.length) out += pyStr(args[0]);
        if (!inQ.length) throw new PyErr('EOFError: no more input (the lesson gives no more values)');
        const v = inQ.shift();
        out += v + '\n';
        return v;
      },
      len(args) { const s = args[0]; if (typeof s === 'string' || (Array.isArray(s) && (!s.it || s.it.startsWith('dict_')))) return s.length; if (s instanceof PyDict) return s.m.size; throw TE("object of type '" + pyType(s) + "' has no len()"); },
      str(args) { return args.length ? pyStr(args[0]) : ''; },
      int(args) {
        const v = args[0];
        if (v === undefined) return 0;
        if (typeof v === 'string') {
          const base = args.length > 1 ? toInt(args[1]) : 10, s = v.trim().replace(/_/g, '').toLowerCase();
          const digits = '0123456789abcdefghijklmnopqrstuvwxyz'.slice(0, base);
          const body = s.replace(/^[-+]/, '');
          if (!body || [...body].some((ch) => !digits.includes(ch))) throw new PyErr('ValueError: invalid literal for int()' + (base !== 10 ? ' with base ' + base : '') + ': ' + pyRepr(v));
          return mk(parseInt(s, base), false);
        }
        if (!isNum(v)) throw TE('int() needs a number or a string');
        return Math.trunc(nv(v));
      },
      float(args) {
        const v = args[0];
        if (v === undefined) return new PyF(0);
        if (typeof v === 'string') {
          const t = v.trim().toLowerCase().replace(/^([-+]?)(infinity|inf)$/, '$1Infinity');
          const x = /^[-+]?nan$/.test(t) ? NaN : Number(t);
          if (!t || (Number.isNaN(x) && !/nan$/.test(t)) || /^0[xob]/.test(t.replace(/^[-+]/, ''))) throw new PyErr('ValueError: could not convert string to float: ' + pyRepr(v));
          return new PyF(x);
        }
        if (!isNum(v)) throw TE('float() needs a number or a string');
        return new PyF(nv(v));
      },
      abs(args) { const v = args[0]; if (!isNum(v)) throw TE('bad operand for abs()'); return mk(Math.abs(nv(v)), v instanceof PyF); },
      round(args) {
        const v = args[0], d = args.length > 1 && args[1] !== null ? toInt(args[1]) : null;
        if (!isNum(v)) throw TE('round() needs a number');
        const x = nv(v);
        if (d !== null && d >= 0) { if (!(v instanceof PyF)) return x; if (!Number.isFinite(x)) return v; const r = Number(pyFixed(x, Math.min(d, 400))); return new PyF(x < 0 ? -r : r); } // exact, half to even
        const k = Math.pow(10, d || 0), y = x * k, fl = Math.floor(y), diff = y - fl;
        const r = (diff > 0.5 || (diff === 0.5 && fl % 2 !== 0) ? fl + 1 : fl) / k; // round half to even, like Python
        return d === null ? r : v instanceof PyF ? new PyF(r) : r;
      },
      min(args, kw) { return minmax(args, kw, '<', 'min'); },
      max(args, kw) { return minmax(args, kw, '>', 'max'); },
      sum(args) { return iter(args[0]).reduce((s, x) => bin('+', s, x), args.length > 1 ? args[1] : 0); },
      range(args) { return range(args); },
      list(args) { return args.length ? iter(args[0]) : []; },
      tuple(args) { return tup(args.length ? iter(args[0]) : []); },
      dict(args, kw) {
        const d = new PyDict(), v = args[0];
        if (v instanceof PyDict) v.m.forEach((e, c) => d.m.set(c, [e[0], e[1]]));
        else if (v !== undefined) iter(v).forEach((pr, i) => { const kv = iter(pr); if (kv.length !== 2) throw VE('dictionary update sequence element #' + i + ' has length ' + kv.length + '; 2 is required'); setItem(d, kv[0], kv[1]); });
        Object.keys(kw).forEach((k) => setItem(d, k, kw[k]));
        return d;
      },
      sorted(args, kw) { return pySort(iter(args[0]), kw); },
      reversed(args) { const v = args[0]; if (!(typeof v === 'string' || (Array.isArray(v) && !v.it))) throw TE("'" + pyType(v) + "' object is not reversible"); return iterOf(iter(v).reverse(), 'reversed'); },
      enumerate(args, kw) { const s = args.length > 1 ? toInt(args[1]) : kw.start !== undefined ? toInt(kw.start) : 0; return iterOf(iter(args[0]).map((x, i) => tup([s + i, x])), 'enumerate'); },
      zip(args) { const ls = args.map(iter), n = ls.length ? Math.min(...ls.map((l) => l.length)) : 0, r = []; for (let i = 0; i < n; i++) r.push(tup(ls.map((l) => l[i]))); return iterOf(r, 'zip'); },
      map(args) { const f = args[0], ls = args.slice(1).map(iter), n = ls.length ? Math.min(...ls.map((l) => l.length)) : 0, r = []; for (let i = 0; i < n; i++) r.push(callV(f, ls.map((l) => l[i]), {})); return iterOf(r, 'map'); },
      filter(args) { const f = args[0]; return iterOf(iter(args[1]).filter((x) => truthy(f === null ? x : callV(f, [x], {}))), 'filter'); },
      any(args) { return iter(args[0]).some(truthy); },
      all(args) { return iter(args[0]).every(truthy); },
      divmod(args) { return tup([bin('//', args[0], args[1]), bin('%', args[0], args[1])]); },
      pow(args) { return bin('**', args[0], args[1]); },
      format(args) { return pyFormat(args[0], args.length > 1 ? pyStr(args[1]) : ''); },
      type(args) { return bi(pyType(args[0])); },
      isinstance(args) {
        const v = args[0], ts = Array.isArray(args[1]) && args[1].tuple ? args[1] : [args[1]];
        return ts.some((t) => { if (!(t instanceof PyBi) || !t.cls) throw TE('isinstance() arg 2 must be a type'); return pyType(v) === t.n || (t.n === 'int' && typeof v === 'boolean'); });
      },
      ord(args) { if (typeof args[0] !== 'string' || args[0].length !== 1) throw TE('ord() expected a character'); return args[0].codePointAt(0); },
      chr(args) { const n = toInt(args[0]); if (n < 0 || n > 0x10ffff) throw new PyErr('ValueError: chr() arg not in range'); return String.fromCodePoint(n); },
      bool(args) { return truthy(args[0]); },
      repr(args) { return pyRepr(args[0]); },
    });
    const strArg = (v, m) => { if (typeof v !== 'string') throw TE(m + ' must be str, not ' + pyType(v)); return v; };
    function method(obj, name, args, kw) {
      const a0 = args[0];
      if (isList(obj)) {
        switch (name) {
          case 'append': if (obj.length >= 10000) throw new PyErr('MemoryError: the list is too long for this figure'); obj.push(a0); return null;
          case 'pop': if (!obj.length) throw new PyErr('IndexError: pop from empty list'); if (args.length) { const k = index(obj, a0, 'pop index'); return obj.splice(k, 1)[0]; } return obj.pop();
          case 'insert': { let k = toInt(a0); if (k < 0) k = Math.max(0, k + obj.length); big(obj.length + 1); obj.splice(Math.min(k, obj.length), 0, args[1]); return null; }
          case 'remove': { const k = obj.findIndex((x) => pyEq(x, a0)); if (k < 0) throw VE('list.remove(x): x not in list'); obj.splice(k, 1); return null; }
          case 'extend': { const xs = iter(a0); big(obj.length + xs.length); obj.push(...xs); return null; }
          case 'sort': { const r = pySort(obj, kw); r.forEach((x, i) => { obj[i] = x; }); return null; }
          case 'reverse': obj.reverse(); return null;
          case 'copy': return obj.slice();
          case 'clear': obj.length = 0; return null;
          default: break;
        }
      }
      if (Array.isArray(obj) && !obj.it && (name === 'index' || name === 'count')) {
        const n = obj.filter((x) => pyEq(x, a0)).length;
        if (name === 'count') return n;
        const k = obj.findIndex((x) => pyEq(x, a0));
        if (k < 0) throw VE(pyType(obj) + '.index(x): x not in ' + pyType(obj));
        return k;
      }
      if (obj instanceof PyDict) {
        switch (name) {
          case 'get': { const e = obj.m.get(pyKey(a0)); return e ? e[1] : args.length > 1 ? args[1] : null; }
          case 'keys': return iterOf(Array.from(obj.m.values(), (e) => e[0]), 'dict_keys');
          case 'values': return iterOf(Array.from(obj.m.values(), (e) => e[1]), 'dict_values');
          case 'items': return iterOf(Array.from(obj.m.values(), (e) => tup([e[0], e[1]])), 'dict_items');
          case 'pop': { const c = pyKey(a0), e = obj.m.get(c); if (e) { obj.m.delete(c); return e[1]; } if (args.length > 1) return args[1]; throw new PyErr('KeyError: ' + pyRepr(a0)); }
          case 'setdefault': { const e = obj.m.get(pyKey(a0)); if (e) return e[1]; const v = args.length > 1 ? args[1] : null; setItem(obj, a0, v); return v; }
          case 'update': { const d = BUILTIN.dict(args, kw); d.m.forEach((e) => setItem(obj, e[0], e[1])); return null; }
          case 'copy': return BUILTIN.dict([obj], {});
          case 'clear': obj.m.clear(); return null;
          default: break;
        }
      }
      if (typeof obj === 'string') {
        const s = obj;
        const ws = (c) => (c === undefined || c === null ? null : strArg(c, 'the characters'));
        const stripL = (x, c) => { let i = 0; while (i < x.length && (c === null ? /\s/.test(x[i]) : c.includes(x[i]))) i++; return x.slice(i); };
        const stripR = (x, c) => { let i = x.length; while (i > 0 && (c === null ? /\s/.test(x[i - 1]) : c.includes(x[i - 1]))) i--; return x.slice(0, i); };
        const width = (fill) => { const w = toInt(a0), f = fill === undefined ? ' ' : strArg(fill, 'the fill character'); return [Math.max(0, w - s.length), f]; };
        const cased = /\p{Lu}|\p{Ll}/u.test(s);
        switch (name) {
          case 'upper': return s.toUpperCase();
          case 'lower': return s.toLowerCase();
          case 'strip': return stripR(stripL(s, ws(a0)), ws(a0));
          case 'lstrip': return stripL(s, ws(a0));
          case 'rstrip': return stripR(s, ws(a0));
          case 'split': {
            const sep = a0 === undefined || a0 === null ? (kw.sep !== undefined ? kw.sep : null) : a0;
            let mx = args.length > 1 ? toInt(args[1]) : kw.maxsplit !== undefined ? toInt(kw.maxsplit) : -1;
            if (sep === null) {
              const r = [];
              let rest = s.replace(/^\s+/, '');
              while (rest && (mx < 0 || r.length < mx)) { const m = /\s+/.exec(rest); if (!m) break; r.push(rest.slice(0, m.index)); rest = rest.slice(m.index + m[0].length); }
              if (rest) r.push(mx >= 0 && r.length >= mx ? rest.replace(/\s+$/, '') : rest);
              return r;
            }
            strArg(sep, 'the separator');
            if (sep === '') throw VE('empty separator');
            const parts = s.split(sep);
            if (mx < 0 || parts.length <= mx + 1) return parts;
            return parts.slice(0, mx).concat([parts.slice(mx).join(sep)]);
          }
          case 'join': { const xs = iter(a0); xs.forEach((x, i) => { if (typeof x !== 'string') throw TE('sequence item ' + i + ': expected str instance, ' + pyType(x) + ' found'); }); big(xs.reduce((n, x) => n + x.length + s.length, 0)); return xs.join(s); }
          case 'replace': {
            const o = strArg(a0, 'replace() argument 1'), nw = strArg(args[1], 'replace() argument 2');
            let n = args.length > 2 ? toInt(args[2]) : -1, r = '', i = 0;
            if (o === '') { for (; i <= s.length; i++) { if (n === 0) { r += s.slice(i); break; } r += nw + (i < s.length ? s[i] : ''); n--; } return r; }
            for (;;) { const j = s.indexOf(o, i); if (j < 0 || n === 0) break; r += s.slice(i, j) + nw; i = j + o.length; n--; }
            const res = r + s.slice(i);
            big(res.length);
            return res;
          }
          case 'find': case 'index': case 'rfind': {
            const sub = strArg(a0, 'the substring');
            const st = args.length > 1 ? sliceIdx(s.length, args[1], null, null).a : 0, en = args.length > 2 ? sliceIdx(s.length, null, args[2], null).b : s.length;
            let k = name === 'rfind' ? s.slice(0, en).lastIndexOf(sub) : s.slice(0, en).indexOf(sub, st);
            if (k >= 0 && (k < st || k + sub.length > en)) k = -1;
            if (k < 0 && name === 'index') throw VE('substring not found');
            return k;
          }
          case 'count': { const sub = strArg(a0, 'the substring'); if (sub === '') return s.length + 1; return s.split(sub).length - 1; }
          case 'startswith': case 'endswith': {
            const ps = Array.isArray(a0) && a0.tuple ? a0 : [a0];
            return ps.some((x) => { strArg(x, name + ' first arg'); return name === 'startswith' ? s.startsWith(x) : s.endsWith(x); });
          }
          case 'isdigit': return /^[0-9]+$/.test(s);
          case 'isnumeric': case 'isdecimal': return /^\p{Nd}+$/u.test(s);
          case 'isalpha': return /^\p{L}+$/u.test(s);
          case 'isalnum': return /^[\p{L}\p{Nd}]+$/u.test(s);
          case 'isspace': return /^\s+$/.test(s);
          case 'isupper': return cased && s === s.toUpperCase();
          case 'islower': return cased && s === s.toLowerCase();
          case 'title': return s.toLowerCase().replace(/(^|[^\p{L}])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
          case 'capitalize': return s.slice(0, 1).toUpperCase() + s.slice(1).toLowerCase();
          case 'swapcase': return [...s].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join('');
          case 'ljust': { const [n, f] = width(args[1]); return s + f.repeat(n); }
          case 'rjust': { const [n, f] = width(args[1]); return f.repeat(n) + s; }
          case 'center': { const [n, f] = width(args[1]); const l = Math.floor(n / 2) + (n & toInt(a0) & 1); return f.repeat(l) + s + f.repeat(n - l); }
          case 'zfill': { const n = Math.max(0, toInt(a0) - s.length), sg = /^[-+]/.test(s) ? s[0] : ''; return sg + '0'.repeat(n) + s.slice(sg.length); }
          case 'format': return strFormat(s, args, kw);
          default: break;
        }
      }
      throw new PyErr("AttributeError: '" + pyType(obj) + "' object has no attribute '" + name + "' in this figure");
    }
    function lookup(n) {
      const f = cur();
      for (let fr = f; fr; fr = fr.parent) {
        if (fr.globals && fr.globals.has(n)) { if (G.vars.has(n)) return G.vars.get(n); break; }
        if (fr.vars.has(n)) return fr.vars.get(n);
        if (fr.locals && fr.locals.has(n)) throw new PyErr(fr === f || (f.hidden && fr === f.parent) ? "UnboundLocalError: cannot access local variable '" + n + "' where it is not associated with a value" : "NameError: cannot access free variable '" + n + "' where it is not associated with a value in enclosing scope");
      }
      if (n in BUILTIN) return bi(n);
      throw new PyErr("NameError: name '" + n + "' is not defined");
    }
    function setName(n, v) { const f = cur(); (f.globals && f.globals.has(n) ? G : f).vars.set(n, v); }
    const andList = (xs) => (xs.length < 3 ? xs.join(' and ') : xs.slice(0, -1).join(', ') + ', and ' + xs[xs.length - 1]);
    const short = (s) => (s.length > 24 ? s.slice(0, 22) + '…' : s);
    function callFn(fn, args, kw) {
      const nm = fn.name, ps = fn.params, got = new Map();
      if (args.length > ps.length) {
        const req = ps.filter((x) => !x.d).length;
        throw TE(nm + '() takes ' + (req === ps.length ? ps.length : 'from ' + req + ' to ' + ps.length) + ' positional argument' + (req === ps.length && ps.length === 1 ? '' : 's') + ' but ' + args.length + (args.length === 1 ? ' was' : ' were') + ' given');
      }
      args.forEach((a, i) => got.set(ps[i].n, a));
      Object.keys(kw).forEach((k) => {
        if (!ps.some((x) => x.n === k)) throw TE(nm + "() got an unexpected keyword argument '" + k + "'");
        if (got.has(k)) throw TE(nm + "() got multiple values for argument '" + k + "'");
        got.set(k, kw[k]);
      });
      const miss = [], vars = new Map();
      ps.forEach((x, i) => { if (got.has(x.n)) vars.set(x.n, got.get(x.n)); else if (x.d) vars.set(x.n, fn.defs[i]); else miss.push("'" + x.n + "'"); });
      if (miss.length) throw TE(nm + '() missing ' + miss.length + ' required positional argument' + (miss.length > 1 ? 's' : '') + ': ' + andList(miss));
      if (depth >= maxDepth) throw new PyErr('RecursionError: maximum recursion depth exceeded');
      const label = nm + '(' + Array.from(vars.values(), (v) => short(pyRepr(v))).join(', ') + ')';
      stack.push({ name: nm, label, vars, locals: fn.locals, globals: fn.globals, parent: fn.closure });
      depth++;
      const back = curLn;
      let rv = null;
      if (fn.lambda) rv = ev(fn.body);
      else {
        rec(fn.ln, T('call %s', label));
        try { exec(fn.body); rec(curLn, T('%s returns %s', nm + '()', 'None')); }
        catch (x) {
          if (x instanceof PyRet) rv = x.v;
          else if (x === BREAK || x === CONT) throw new PyErr("SyntaxError: '" + (x === BREAK ? 'break' : 'continue') + "' outside loop");
          else throw x;
        }
      }
      stack.pop();
      depth--;
      curLn = back;
      return rv;
    }
    function callV(f, args, kw) {
      if (f instanceof PyFn) return callFn(f, args, kw);
      if (f instanceof PyBi && Object.prototype.hasOwnProperty.call(BUILTIN, f.n)) return BUILTIN[f.n](args, kw);
      if (f instanceof PyBound) {
        if (!f.cls) return method(f.o, f.n, args, kw);
        if (pyType(args[0]) !== f.cls) throw TE("descriptor '" + f.n + "' for '" + f.cls + "' objects doesn't apply to a '" + pyType(args[0]) + "' object");
        return method(args[0], f.n, args.slice(1), kw);
      }
      throw TE("'" + pyType(f) + "' object is not callable");
    }
    function bind(t, v) {
      if (t.t === 'name') setName(t.n, v);
      else if (t.t === 'idx') setItem(ev(t.a), ev(t.i), v);
      else if (t.t === 'slice') setSlice(ev(t.a), t, v);
      else {
        const xs = iter(v), n = t.items.length;
        if (xs.length > n) throw VE('too many values to unpack (expected ' + n + ', got ' + xs.length + ')');
        if (xs.length < n) throw VE('not enough values to unpack (expected ' + n + ', got ' + xs.length + ')');
        t.items.forEach((x, i) => bind(x, xs[i]));
      }
    }
    const tNames = (t) => (t.t === 'name' ? [t.n] : t.t === 'tuple' || t.t === 'list' ? t.items.flatMap(tNames) : []);
    function ev(e) {
      switch (e.t) {
        case 'num': return e.f ? new PyF(e.v) : e.v;
        case 'str': return e.v;
        case 'const': return e.v;
        case 'name': return lookup(e.n);
        case 'list': return e.items.map(ev);
        case 'tuple': return tup(e.items.map(ev));
        case 'dict': { const d = new PyDict(); e.items.forEach(([k, v]) => { const kk = ev(k); setItem(d, kk, ev(v)); }); return d; }
        case 'un': { const v = ev(e.a); if (!isNum(v)) throw TE('bad operand type for unary ' + e.op + ': ' + pyType(v)); return e.op === '-' ? mk(-nv(v), v instanceof PyF) : mk(nv(v), v instanceof PyF); }
        case 'bin': return bin(e.op, ev(e.a), ev(e.b));
        case 'and': { const a = ev(e.a); return truthy(a) ? ev(e.b) : a; }
        case 'or': { const a = ev(e.a); return truthy(a) ? a : ev(e.b); }
        case 'not': return !truthy(ev(e.a));
        case 'ifx': return truthy(ev(e.c)) ? ev(e.a) : ev(e.b);
        case 'cmp': {
          let a = ev(e.xs[0]);
          for (let i = 0; i < e.ops.length; i++) { const b = ev(e.xs[i + 1]); if (!compare(e.ops[i], a, b)) return false; a = b; }
          return true;
        }
        case 'idx': { const s = ev(e.a); return getItem(s, ev(e.i)); }
        case 'slice': return getSlice(ev(e.a), e);
        case 'fstr': return e.parts.map((x) => {
          if (typeof x === 'string') return x;
          let v = ev(x.e);
          if (x.conv === 'r' || x.conv === 'a' || (x.dbg && !x.conv && !x.spec)) v = pyRepr(v); else if (x.conv === 's') v = pyStr(v);
          return x.dbg + pyFormat(v, x.spec);
        }).join('');
        case 'lambda': return new PyFn({ name: '<lambda>', lambda: true, params: e.params, defs: e.params.map((x) => (x.d ? ev(x.d) : undefined)), body: e.body, locals: new Set(e.params.map((x) => x.n)), globals: null, closure: cur() });
        case 'comp': {
          const res = e.kind === 'dict' ? new PyDict() : [];
          const first = iter(ev(e.gens[0].it));
          stack.push({ name: '<comp>', vars: new Map(), locals: null, globals: null, parent: cur(), hidden: true });
          const loop = (gi, items) => {
            const g = e.gens[gi];
            for (const x of items) {
              bind(g.tg, x);
              if (!g.ifs.every((c) => truthy(ev(c)))) continue;
              if (gi + 1 < e.gens.length) loop(gi + 1, iter(ev(e.gens[gi + 1].it)));
              else if (e.kind === 'dict') setItem(res, ev(e.elt), ev(e.val));
              else { big(res.length + 1); res.push(ev(e.elt)); }
            }
          };
          loop(0, first);
          stack.pop();
          return e.kind === 'gen' ? iterOf(res, 'generator') : res;
        }
        case 'call': {
          const f = e.f.t === 'attr' ? null : ev(e.f);
          const obj = e.f.t === 'attr' ? ev(e.f.a) : null;
          const args = e.args.map(ev), kw = Object.create(null);
          Object.keys(e.kw).forEach((k) => { kw[k] = ev(e.kw[k]); });
          if (e.f.t === 'attr') return method(obj, e.f.n, args, kw);
          return callV(f, args, kw);
        }
        case 'attr': { const o = ev(e.a); return o instanceof PyBi && o.cls ? new PyBound(null, e.n, o.n) : new PyBound(o, e.n, null); }
        default: throw new PyErr('cannot run this expression');
      }
    }
    const condNote = (src, v) => src + ' → ' + pyRepr(v);
    let curLn = -1;
    function exec(list) {
      for (const s of list) {
        curLn = s.ln;
        switch (s.k) {
          case 'assign': {
            let v = ev(s.value);
            if (s.op === '=') s.targets.forEach((t) => bind(t, v));
            else {
              const old = ev(s.target);
              if (s.op === '+=' && isList(old)) { const xs = iter(v); big(old.length + xs.length); old.push(...xs); v = old; } // += changes a list in place
              else v = bin(s.op.slice(0, -1), old, v);
              bind(s.target, v);
            }
            rec(s.ln);
            break;
          }
          case 'expr': ev(s.e); rec(s.ln); break;
          case 'pass': rec(s.ln); break;
          case 'break': rec(s.ln); throw BREAK;
          case 'continue': rec(s.ln); throw CONT;
          case 'global': break;
          case 'def': {
            setName(s.name, new PyFn({ name: s.name, params: s.params, defs: s.params.map((x) => (x.d ? ev(x.d) : undefined)), body: s.body, ln: s.ln, locals: s.locals, globals: s.globals, closure: cur() }));
            rec(s.ln, T('function %s is defined: its body runs only when it is called', s.name + '()'));
            break;
          }
          case 'return': {
            const v = s.value ? ev(s.value) : null;
            rec(s.ln, T('%s returns %s', cur().name + '()', short(pyRepr(v))));
            throw new PyRet(v);
          }
          case 'del': {
            s.targets.forEach((t) => {
              if (t.t === 'name') { const f = cur(), fr = f.globals && f.globals.has(t.n) ? G : f; if (!fr.vars.has(t.n)) throw new PyErr("NameError: name '" + t.n + "' is not defined"); fr.vars.delete(t.n); }
              else if (t.t === 'idx') {
                const o = ev(t.a), k = ev(t.i);
                if (o instanceof PyDict) { const c = pyKey(k); if (!o.m.has(c)) throw new PyErr('KeyError: ' + pyRepr(k)); o.m.delete(c); }
                else if (isList(o)) o.splice(index(o, k, 'list assignment index'), 1);
                else throw TE("'" + pyType(o) + "' object does not support item deletion");
              } else {
                const o = ev(t.a);
                if (!isList(o)) throw TE("'" + pyType(o) + "' object does not support item deletion");
                const { r } = sliceIdx(o.length, t.lo && ev(t.lo), t.hi && ev(t.hi), t.st && ev(t.st));
                r.sort((x, y) => y - x).forEach((k) => o.splice(k, 1));
              }
            });
            rec(s.ln);
            break;
          }
          case 'assert': if (!truthy(ev(s.cond))) throw new PyErr('AssertionError' + (s.msg ? ': ' + pyStr(ev(s.msg)) : '')); rec(s.ln); break;
          case 'if': {
            let b = s;
            for (;;) {
              if (b.k === 'else') { exec(b.body); break; }
              curLn = b.ln;
              const c = truthy(ev(b.cond));
              rec(b.ln, condNote(b.src, c));
              if (c) { exec(b.body); break; }
              if (!b.orelse) break;
              b = b.orelse;
            }
            break;
          }
          case 'while': {
            for (;;) {
              curLn = s.ln;
              const c = truthy(ev(s.cond));
              rec(s.ln, condNote(s.src, c));
              if (!c) break;
              try { exec(s.body); } catch (x) { if (x === BREAK) break; if (x === CONT) continue; throw x; }
            }
            break;
          }
          case 'for': {
            const items = iter(ev(s.it));
            let broke = false;
            for (const x of items) {
              curLn = s.ln;
              bind(s.tg, x);
              rec(s.ln, s.tg.t === 'name' ? s.v + ' = ' + pyRepr(x) : tNames(s.tg).map((n) => n + ' = ' + pyRepr(lookup(n))).join(', '));
              try { exec(s.body); } catch (y) { if (y === BREAK) { broke = true; break; } if (y === CONT) continue; throw y; }
            }
            curLn = s.ln;
            if (!broke) rec(s.ln, T('no more items: the loop ends'));
            break;
          }
          default: break;
        }
      }
    }
    try { exec(prog); }
    catch (e0) {
      let e = e0;
      if (e instanceof RangeError && /call stack/i.test(e.message)) e = new PyErr('RecursionError: maximum recursion depth exceeded');
      if (e === STOP) { /* step limit */ }
      else if (e instanceof PyErr) {
        steps.push(Object.assign({ ln: curLn }, snap(), { out, note: '', err: e.message }));
      } else if (e === BREAK || e === CONT) { steps.push(Object.assign({ ln: -1 }, snap(), { out, note: '', err: 'SyntaxError: break or continue outside a loop' })); }
      else throw e;
    }
    return { steps, stopped };
  }
  /** The code parameter: lines separated by | outside quotes; one space after | is dropped. */
  function tracerLines(src) {
    const lines = [];
    let cur = '', qch = '';
    for (const ch of src) {
      if (qch) { if (ch === qch) qch = ''; cur += ch; } else if (ch === '"' || ch === "'") { qch = ch; cur += ch; } else if (ch === '|') { lines.push(cur); cur = ''; } else cur += ch;
    }
    lines.push(cur);
    const code = lines.map((l, i) => (i > 0 && l.startsWith(' ') ? l.slice(1) : l).replace(/\s+$/, ''));
    while (code.length && !code[code.length - 1].trim()) code.pop();
    return code;
  }

  MA.widget('tracer', (stage, cfg) => {
    setup(stage, cfg);
    const code = tracerLines(C.str(cfg.code, 'total = 0 | for i in range(1, 5): |     total = total + i |     print(i, total) | print("Done")'));
    const prog = pyParse(code);
    const inputs = C.list(cfg.inputs);
    const maxSteps = clamp(C.int(cfg.maxsteps, 200), 10, 2000);
    const maxDepth = clamp(C.int(cfg.maxdepth, 50), 5, 200);
    const tableMode = C.str(cfg.table, 'changes');
    if (!['changes', 'full', 'none'].includes(tableMode)) throw new Error('table must be changes, full or none');
    const run = pyRun(prog, inputs, maxSteps, maxDepth);
    const steps = run.steps;
    const order = [];
    C.list(cfg.vars).forEach((v) => order.push(v));
    if (!order.length) steps.forEach((s) => s.vars.forEach((_, k) => { if (!order.includes(k)) order.push(k); }));
    const hasOut = steps.some((s) => s.out);
    const hasDef = code.some((l) => /^\s*def\s/.test(l)) || steps.some((s) => s.stack.length > 1);

    const split = el('div', { class: 'cw-split' });
    stage.append(split);
    const left = panel(split, T('Program'));
    left.style.flex = '1 1 300px';
    const lb = el('div', { style: 'overflow-x:auto' });
    left.append(lb);
    const list = codeList(lb);
    list.set(code.map((t) => ({ text: t || ' ' })), true);
    const right = panel(split, T('Variables'));
    right.style.flex = '0 1 240px';
    const vHead = right.querySelector('.cw-h');
    const vt = el('table', { class: 'cw-tbl' });
    right.append(vt);
    let stackBox = null;
    if (hasDef) {
      stackBox = el('div', { 'aria-label': T('Call stack') });
      right.append(el('div', { class: 'cw-h', style: 'margin-top:12px', text: T('Call stack') }), stackBox);
    }
    const outBox = el('pre', { class: 'cw-out', 'aria-label': T('Output') });
    if (hasOut) right.append(el('div', { class: 'cw-h', style: 'margin-top:12px', text: T('Output') }), outBox);
    const note = el('div', { class: 'cw-panel cw-msg', 'aria-live': 'polite' });
    stage.append(note);
    const bar = MA.ui.bar(stage);
    let tWrap = null, tt = null;
    if (tableMode !== 'none') {
      const tp = panel(stage, T('Trace table'));
      tWrap = el('div', { class: 'cw-scroll', style: 'overflow-x:auto' });
      tt = el('table', { class: 'cw-tbl' });
      tWrap.append(tt);
      tp.append(tWrap);
    }
    const fnName = (st) => (st.stack.length > 1 ? st.stack[st.stack.length - 1].name + '()' : '');
    function drawStack(s) {
      const frames = (s ? s.stack : [{ label: null, vars: new Map() }]).slice().reverse();
      const MAXF = 6;
      const shown = frames.length > MAXF ? frames.slice(0, MAXF - 1).concat([null, frames[frames.length - 1]]) : frames;
      stackBox.replaceChildren(...shown.map((f, i) => {
        if (!f) return el('div', { class: 'cw-frame-more', text: T('… %d more frames', frames.length - MAXF) });
        const vs = Array.from(f.vars, ([k, v]) => k + ' = ' + (v.length > 40 ? v.slice(0, 38) + '…' : v)).join('\n');
        return el('div', { class: 'cw-frame' + (i === 0 ? ' on' : '') },
          el('div', { class: 'cw-mono fn', text: f.label || T('main program') }),
          vs ? el('div', { class: 'cw-mono fv', text: vs }) : null);
      }));
    }
    function show(k) {
      const s = k > 0 ? steps[k - 1] : null;
      list.mark((i) => !!s && s.ln === i, s && s.err ? 'bad' : 'on');
      const prev = k > 1 ? steps[k - 2].vars : new Map();
      if (s && s.stack.length > 1) { const pr = T('Variables in %s').split('%s'); vHead.replaceChildren(pr[0], el('span', { class: 'cw-mono', style: 'text-transform:none', text: fnName(s) }), pr[1] || ''); }
      else vHead.textContent = T('Variables');
      vt.replaceChildren(el('tr', {}, el('th', { text: T('Name') }), el('th', { text: T('Value') })));
      const vars = s ? s.vars : new Map();
      order.forEach((n) => {
        if (!vars.has(n)) return;
        const ch = prev.get(n) !== vars.get(n);
        vt.append(el('tr', {}, el('td', { text: n }), el('td', { class: ch ? 'ch' : null, text: vars.get(n) })));
      });
      if (!vars.size) vt.append(el('tr', {}, el('td', { colspan: 2, style: 'font-family:var(--font);color:var(--ink-3)', text: T('none yet') })));
      if (stackBox) drawStack(s);
      outBox.textContent = s ? s.out : '';
      note.classList.toggle('bad', !!(s && s.err));
      note.classList.toggle('good', k === steps.length && !(s && s.err));
      if (!s) note.textContent = T('Press Step to run the first line.');
      else if (s.err) note.textContent = (s.ln >= 0 ? T('Line %d', s.ln + 1) + P(': ') : '') + s.err;
      else if (k === steps.length) note.textContent = run.stopped ? T('Stopped after %d steps: does the loop ever end?', steps.length) : (s.note ? T('Line %d', s.ln + 1) + P(': ') + s.note + MA.sep : '') + T('The program has finished.');
      else note.textContent = T('Line %d', s.ln + 1) + (s.note ? P(': ') + s.note : '');
      if (tt) {
        tt.replaceChildren(el('tr', {}, el('th', { text: T('Line') }), hasDef ? el('th', { text: T('Function') }) : null, ...order.map((n) => el('th', { class: 'cw-mono', text: n })), hasOut ? el('th', { text: T('Output') }) : null));
        for (let j = 0; j < k; j++) {
          const st = steps[j], pv = j > 0 ? steps[j - 1] : null;
          const printed = st.out.slice(pv ? pv.out.length : 0).replace(/\n$/, '');
          tt.append(el('tr', { class: j === k - 1 ? 'on' : null }, el('td', { text: st.ln >= 0 ? String(st.ln + 1) : '' }),
            hasDef ? el('td', { text: fnName(st) }) : null,
            ...order.map((n) => {
              const v = st.vars.get(n), was = pv ? pv.vars.get(n) : undefined;
              return el('td', { text: v === undefined ? '' : tableMode === 'changes' && v === was ? '' : v });
            }),
            hasOut ? el('td', { style: 'white-space:pre', text: st.err ? st.err : printed }) : null));
        }
        tWrap.scrollTop = tWrap.scrollHeight;
      }
    }
    player(bar, { count: () => steps.length, show, delay: () => 800 }).go(0);
  });
  // ------------------------------------------------------------------ caesar
  MA.widget('caesar', (stage, cfg) => {
    setup(stage, cfg);
    let text = C.str(cfg.text, 'HELLO WORLD');
    let shift = ((C.int(cfg.shift, 3) % 26) + 26) % 26;
    let mode = C.str(cfg.mode, 'encrypt');
    if (!['encrypt', 'decrypt'].includes(mode)) throw new Error('mode must be encrypt or decrypt');
    let brute = C.bool(cfg.brute, false);
    const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const conv = (s, k) => s.replace(/[A-Za-z]/g, (ch) => {
      const up = ch <= 'Z', b = up ? 65 : 97;
      return String.fromCharCode(b + (((ch.charCodeAt(0) - b + k) % 26) + 26) % 26);
    });
    const split = el('div', { class: 'cw-split' });
    stage.append(split);
    const left = el('div');
    left.style.flex = '0 1 300px';
    split.append(left);
    const box = svgBox(left, 300, 300, T('Cipher wheel'), 320);
    const right = panel(split, '');
    const bar = MA.ui.bar(stage);
    const bar2 = MA.ui.bar(stage);
    let bruteBox = null;
    MA.ui.seg(bar, { options: [['encrypt', T('Encrypt')], ['decrypt', T('Decrypt')]], value: mode, onChange: (v) => { mode = v; draw(); } });
    const sl = MA.ui.slider(bar, { label: T('Shift'), min: 0, max: 25, step: 1, value: shift, fmt: (v) => String(v), onInput: (v) => { shift = v; draw(); } });
    if (C.bool(cfg.input, true)) {
      const t = MA.ui.text(bar2, { label: T('Message'), value: text, width: 260, onChange: (v) => { if (v.length > 200) return T('At most 200 characters.'); text = v; draw(); return null; } });
      t.input.addEventListener('input', () => { if (t.input.value.length <= 200) { text = t.input.value; draw(); } });
    }
    const bt = MA.ui.toggle(bar2, { label: T('Try all shifts'), value: brute, onChange: (v) => { brute = v; draw(); } });
    function wheel() {
      const svg = box.svg;
      svg.replaceChildren();
      const c = 150, R1 = 136, R2 = 104, R3 = 72;
      add(svg, 'circle', { cx: c, cy: c, r: R1 + 10, style: 'fill:var(--paper);stroke:var(--rule-2);stroke-width:1.5' });
      add(svg, 'circle', { cx: c, cy: c, r: (R1 + R2) / 2 - 2, style: 'fill:var(--accent-wash);stroke:var(--rule-2);stroke-width:1.5' });
      add(svg, 'circle', { cx: c, cy: c, r: R3 + 8, style: 'fill:var(--plot-bg);stroke:var(--rule-2);stroke-width:1.5' });
      const k = mode === 'encrypt' ? shift : (26 - shift) % 26;
      const used = new Set(text.toUpperCase().replace(/[^A-Z]/g, '').split(''));
      for (let i = 0; i < 26; i++) {
        const a = (i / 26) * 2 * Math.PI - Math.PI / 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        add(svg, 'line', { x1: r2(c + (R1 + 10) * Math.cos(a + Math.PI / 26)), y1: r2(c + (R1 + 10) * Math.sin(a + Math.PI / 26)), x2: r2(c + (R3 + 8) * Math.cos(a + Math.PI / 26)), y2: r2(c + (R3 + 8) * Math.sin(a + Math.PI / 26)), style: 'stroke:var(--rule);stroke-width:1' });
        const from = AB[i], to = AB[(i + k) % 26];
        const hot = used.has(from);
        txt(svg, c + R1 * ca, c + R1 * sa, from, { size: 14, weight: hot ? 800 : 600, color: hot ? 'var(--series-1)' : 'var(--ink)' });
        txt(svg, c + R2 * ca, c + R2 * sa, to, { size: 14, weight: hot ? 800 : 600, color: hot ? 'var(--series-2)' : 'var(--accent-ink)' });
      }
      txt(svg, c, c - 14, T('outer → inner'), { size: 11, color: 'var(--ink-3)', weight: 600 });
      txt(svg, c, c + 8, (mode === 'encrypt' ? '+' : '−') + shift, { size: 22, color: 'var(--ink)', weight: 800 });
    }
    function draw() {
      wheel();
      const k = mode === 'encrypt' ? shift : -shift;
      const res = conv(text, k);
      right.replaceChildren(
        el('div', { class: 'cw-h', text: mode === 'encrypt' ? T('Plain text') : T('Cipher text') }),
        el('div', { class: 'cw-big cw-mono', style: 'word-break:break-all;margin-bottom:12px', text: text || ' ' }),
        el('div', { class: 'cw-h', text: mode === 'encrypt' ? T('Cipher text') : T('Plain text') }),
        el('div', { class: 'cw-big cw-mono', style: 'word-break:break-all;color:var(--series-2);margin-bottom:12px', 'aria-live': 'polite', text: res || ' ' }),
        el('div', { class: 'cw-mono', style: 'font-size:.8rem;line-height:1.5;color:var(--ink-2);overflow-x:auto;white-space:pre' , text: AB + '\n' + conv(AB, k) }),
      );
      if (bruteBox) bruteBox.remove();
      bruteBox = null;
      if (brute) {
        bruteBox = panel(stage, T('All 25 shifts'));
        const tbl = el('table', { class: 'cw-tbl' });
        for (let s = 1; s < 26; s++) {
          const tr = el('tr', { class: s === shift ? 'on' : null, tabindex: '0', 'aria-label': T('Use shift %d', s) }, el('td', { text: (mode === 'encrypt' ? '+' : '−') + s, style: 'width:3em' }), el('td', { text: conv(text, mode === 'encrypt' ? s : -s) }));
          const pick = () => { shift = s; sl.set(s); draw(); const back = bruteBox && bruteBox.querySelectorAll('tr')[s - 1]; if (back) back.focus(); };
          tr.addEventListener('click', pick);
          tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
          tbl.append(tr);
        }
        bruteBox.append(el('div', { class: 'cw-scroll' }, tbl));
      }
      bt.set(brute);
    }
    draw();
  });
  // ------------------------------------------------------------------ stackqueue
  MA.widget('stackqueue', (stage, cfg) => {
    setup(stage, cfg);
    const kind = C.str(cfg.kind, 'both');
    if (!['stack', 'queue', 'both'].includes(kind)) throw new Error('kind must be stack, queue or both');
    const cap = clamp(C.int(cfg.capacity, 6), 1, 10);
    const init = C.list(cfg.items);
    if (init.length > cap) throw new Error('more items than the capacity');
    const pool = C.list(C.str(cfg.values, 'A; B; C; D; E; F; G; H'));
    if (!pool.length) throw new Error('values needs at least one item');
    const script = C.list(cfg.ops).map((q) => {
      const m = /^(push|pop|enqueue|dequeue|add|remove|peek)(?:\s+(.+))?$/i.exec(q);
      if (!m) throw new Error('ops are push X, pop, enqueue X, dequeue, peek — got ' + q);
      return { op: m[1].toLowerCase(), v: m[2] ? m[2].trim() : null };
    });
    const showS = kind !== 'queue', showQ = kind !== 'stack';
    let st, qu, next, outS, outQ, msg, peekS, peekQ;
    const reset = () => { st = init.slice(); qu = init.slice(); next = 0; outS = []; outQ = []; msg = ''; peekS = peekQ = false; };
    const nextVal = () => pool[next++ % pool.length];
    function apply(op, v) {
      peekS = peekQ = false;
      const adding = ['push', 'enqueue', 'add'].includes(op), removing = ['pop', 'dequeue', 'remove'].includes(op);
      const toS = showS && (op === 'push' || (kind === 'both' && (op === 'add' || op === 'enqueue'))) || (kind === 'stack' && op === 'add');
      const toQ = showQ && (op === 'enqueue' || (kind === 'both' && (op === 'add' || op === 'push'))) || (kind === 'queue' && op === 'add');
      const fromS = showS && (op === 'pop' || (kind === 'both' && (op === 'remove' || op === 'dequeue'))) || (kind === 'stack' && op === 'remove');
      const fromQ = showQ && (op === 'dequeue' || (kind === 'both' && (op === 'remove' || op === 'pop'))) || (kind === 'queue' && op === 'remove');
      const parts = [];
      if (adding) {
        const x = v || nextVal();
        if (toS) { if (st.length >= cap) parts.push(T('Stack overflow: the stack is full.')); else { st.push(x); parts.push(T('Push %s onto the top of the stack.', x)); } }
        if (toQ) { if (qu.length >= cap) parts.push(T('The queue is full.')); else { qu.push(x); parts.push(T('Enqueue %s at the back of the queue.', x)); } }
      } else if (removing) {
        if (fromS) { if (!st.length) parts.push(T('Stack underflow: the stack is empty.')); else { const x = st.pop(); outS.push(x); parts.push(T('Pop %s off the top of the stack.', x)); } }
        if (fromQ) { if (!qu.length) parts.push(T('The queue is empty.')); else { const x = qu.shift(); outQ.push(x); parts.push(T('Dequeue %s from the front of the queue.', x)); } }
      } else if (op === 'peek') {
        if (showS) { peekS = true; parts.push(st.length ? T('Peek: %s is on top of the stack.', st[st.length - 1]) : T('Stack underflow: the stack is empty.')); }
        if (showQ) { peekQ = true; parts.push(qu.length ? T('Peek: %s is at the front of the queue.', qu[0]) : T('The queue is empty.')); }
      }
      msg = parts.join(MA.sep);
    }
    const W = (showS ? 170 : 0) + (showQ ? 70 + cap * 58 : 0) + 20, H = 70 + cap * 40;
    const box = svgBox(stage, W, H, kind === 'stack' ? T('A stack') : kind === 'queue' ? T('A queue') : T('A stack and a queue'), Math.min(720, W * 1.3));
    const note = el('div', { class: 'cw-panel cw-msg', 'aria-live': 'polite' });
    stage.append(note);
    const bar = MA.ui.bar(stage);
    function draw() {
      const svg = box.svg;
      svg.replaceChildren();
      let x0 = 20;
      if (showS) {
        const bw = 110, bx = x0 + 10, by = H - 20;
        txt(svg, bx + bw / 2, 16, T('Stack'), { size: 14, weight: 800 });
        add(svg, 'path', { d: `M${bx - 6},${by - cap * 40 - 4}V${by + 4}H${bx + bw + 6}V${by - cap * 40 - 4}`, style: 'fill:none;stroke:var(--ink-3);stroke-width:2.5' });
        st.forEach((v, i) => {
          const y = by - (i + 1) * 40 + 3, top = i === st.length - 1;
          add(svg, 'rect', { x: bx, y, width: bw, height: 34, rx: 6, style: `fill:${top ? (peekS ? 'var(--series-2)' : 'var(--series-1)') : 'var(--accent-wash)'};stroke:var(--rule-2)` });
          txt(svg, bx + bw / 2, y + 17, v, { size: 15, color: top ? 'var(--plot-bg)' : 'var(--ink)', weight: 700 });
          if (top) txt(svg, bx + bw + 14, y + 17, '← ' + T('top'), { size: 12, anchor: 'start', color: 'var(--ink-2)' });
        });
        if (outS.length) txt(svg, bx + bw / 2, 36, T('out: %s', outS.join(' ')), { size: 11, color: 'var(--ink-3)', weight: 600 });
        x0 += 170;
      }
      if (showQ) {
        const cw = 58, qx = x0 + 40, qy = H / 2 - 17 + 10;
        txt(svg, qx + cap * cw / 2, 16, T('Queue'), { size: 14, weight: 800 });
        add(svg, 'path', { d: `M${qx - 4},${qy - 6}H${qx + cap * cw + 4}M${qx - 4},${qy + 40}H${qx + cap * cw + 4}`, style: 'fill:none;stroke:var(--ink-3);stroke-width:2.5' });
        qu.forEach((v, i) => {
          const x = qx + i * cw + 3, front = i === 0;
          add(svg, 'rect', { x, y: qy, width: cw - 6, height: 34, rx: 6, style: `fill:${front ? (peekQ ? 'var(--series-2)' : 'var(--series-3)') : 'var(--accent-wash)'};stroke:var(--rule-2)` });
          txt(svg, x + (cw - 6) / 2, qy + 17, v, { size: 15, color: front ? 'var(--plot-bg)' : 'var(--ink)', weight: 700 });
        });
        txt(svg, qx - 10, qy + 17, '←', { size: 18, anchor: 'end', color: 'var(--ink-3)' });
        txt(svg, qx + 6, qy + 58, T('front'), { size: 12, anchor: 'start', color: 'var(--ink-2)' });
        if (qu.length) txt(svg, qx + qu.length * cw - 6, qy + 58, T('back'), { size: 12, anchor: 'end', color: 'var(--ink-2)' });
        if (outQ.length) txt(svg, qx + cap * cw / 2, 36, T('out: %s', outQ.join(' ')), { size: 11, color: 'var(--ink-3)', weight: 600 });
      }
      note.textContent = msg || (script.length ? T('Press Step to run the next operation.') : T('Add and remove items to see the order they come out.'));
    }
    reset();
    if (script.length) {
      const list = codeList(el('div'));
      const frames = [];
      reset();
      frames.push({ st: st.slice(), qu: qu.slice(), outS: [], outQ: [], msg: '', peekS: false, peekQ: false, next });
      script.forEach((s) => { apply(s.op, s.v); frames.push({ st: st.slice(), qu: qu.slice(), outS: outS.slice(), outQ: outQ.slice(), msg, peekS, peekQ, next }); });
      const ops = panel(stage, T('Operations'));
      ops.append(list.el);
      list.set(script.map((s) => ({ text: s.op + (s.v ? ' ' + s.v : '') })), true);
      player(bar, { count: () => frames.length - 1, show: (k) => { const f = frames[k]; st = f.st.slice(); qu = f.qu.slice(); outS = f.outS.slice(); outQ = f.outQ.slice(); msg = f.msg; peekS = f.peekS; peekQ = f.peekQ; list.mark((i) => i === k - 1); draw(); }, delay: () => 1000 }).go(0);
    } else {
      const b = (label, op) => MA.ui.button(bar, { label, onClick: () => { apply(op); draw(); } });
      if (kind === 'stack') { b(T('Push'), 'push'); b(T('Pop'), 'pop'); }
      else if (kind === 'queue') { b(T('Enqueue'), 'enqueue'); b(T('Dequeue'), 'dequeue'); }
      else { b(T('Add (push / enqueue)'), 'add'); b(T('Remove (pop / dequeue)'), 'remove'); }
      b(T('Peek'), 'peek');
      MA.ui.button(bar, { label: T('Reset'), onClick: () => { reset(); draw(); } });
      draw();
    }
  });

  // ------------------------------------------------------------------ fsm
  MA.widget('fsm', (stage, cfg) => {
    setup(stage, cfg);
    const states = [], label = {};
    C.list(C.str(cfg.states, 'Locked; Unlocked')).forEach((q) => {
      const m = /^([^=]+?)\s*(?:=\s*(.+))?$/.exec(q);
      states.push(m[1]);
      label[m[1]] = m[2] ? m[2].trim() : m[1];
    });
    if (states.length < 1 || states.length > 8) throw new Error('1–8 states');
    const start = C.str(cfg.start, states[0]);
    if (!states.includes(start)) throw new Error('start must be one of the states');
    const accept = new Set(C.list(cfg.accept));
    accept.forEach((a) => { if (!states.includes(a)) throw new Error('accept: unknown state ' + a); });
    const delta = new Map(), symbols = [];
    C.list(C.str(cfg.transitions, 'Locked,coin,Unlocked; Locked,push,Locked; Unlocked,push,Locked; Unlocked,coin,Unlocked')).forEach((q) => {
      const p = q.split(',').map((x) => x.trim());
      if (p.length !== 3) throw new Error('a transition must be from,symbol,to — got ' + q);
      if (!states.includes(p[0]) || !states.includes(p[2])) throw new Error('unknown state in ' + q);
      if (delta.has(p[0] + '\u0000' + p[1])) throw new Error('two transitions from ' + p[0] + ' on ' + p[1]);
      delta.set(p[0] + '\u0000' + p[1], p[2]);
      if (!symbols.includes(p[1])) symbols.push(p[1]);
    });
    const inSrc = C.str(cfg.input, '');
    const splitIn = (s) => (/[\s;,]/.test(s.trim()) ? s.split(/[\s;,]+/).filter(Boolean) : s.trim().split(''));
    const script = inSrc ? splitIn(inSrc) : [];
    const buttons = C.bool(cfg.buttons, true);
    let cur, fed, last, stuck;
    const reset = () => { cur = start; fed = []; last = null; stuck = false; };
    function feed(sym) {
      if (stuck) return;
      const to = delta.get(cur + '\u0000' + sym);
      fed.push(sym);
      if (to === undefined) { stuck = true; last = null; return; }
      last = { from: cur, sym, to };
      cur = to;
    }
    // layout: states on a circle (or a row for 2–3)
    const W = 560, H = states.length <= 3 ? 230 : 360, R = 30;
    const pos = {};
    states.forEach((s, i) => {
      if (states.length <= 3) pos[s] = [W / 2 + (i - (states.length - 1) / 2) * 200, H / 2 + 10];
      else { const a = -Math.PI / 2 + i * 2 * Math.PI / states.length - (states.length % 2 ? 0 : Math.PI / states.length); pos[s] = [W / 2 + 200 * Math.cos(a), H / 2 + 125 * Math.sin(a)]; }
    });
    const edges = new Map();
    delta.forEach((to, k) => { const [from, sym] = k.split('\u0000'); const key = from + '\u0000' + to; if (!edges.has(key)) edges.set(key, { from, to, syms: [] }); edges.get(key).syms.push(sym); });
    const box = svgBox(stage, W, H, T('State machine'), 640);
    const tape = el('div', { class: 'cw-panel cw-mono', 'aria-live': 'polite', style: 'font-size:1rem' });
    stage.append(tape);
    const bar = MA.ui.bar(stage);
    let bar2 = null;
    const info = MA.ui.info(stage);
    function arrowHead(g, x, y, ang, col) {
      const a = 9, b = 5;
      add(g, 'path', { d: `M${r2(x)},${r2(y)}L${r2(x - a * Math.cos(ang) + b * Math.sin(ang))},${r2(y - a * Math.sin(ang) - b * Math.cos(ang))}L${r2(x - a * Math.cos(ang) - b * Math.sin(ang))},${r2(y - a * Math.sin(ang) + b * Math.cos(ang))}Z`, style: 'fill:' + col });
    }
    function draw() {
      const svg = box.svg;
      svg.replaceChildren();
      const gE = add(svg, 'g', {}), gS = add(svg, 'g', {});
      edges.forEach((e) => {
        const hot = last && last.from === e.from && last.to === e.to;
        const col = hot ? 'var(--series-2)' : 'var(--ink-3)', sw = hot ? 3 : 1.8;
        const [x1, y1] = pos[e.from], [x2, y2] = pos[e.to];
        const lab = e.syms.join(', ');
        if (e.from === e.to) {
          const up = y1 <= H / 2 + 20 ? -1 : 1;
          const d = `M${r2(x1 - 14)},${r2(y1 + up * (R - 6))}C${r2(x1 - 40)},${r2(y1 + up * (R + 50))} ${r2(x1 + 40)},${r2(y1 + up * (R + 50))} ${r2(x1 + 14)},${r2(y1 + up * (R - 2))}`;
          add(gE, 'path', { d, style: `fill:none;stroke:${col};stroke-width:${sw}` });
          arrowHead(gE, x1 + 14, y1 + up * (R - 2), up < 0 ? Math.PI / 2 + 0.5 : -Math.PI / 2 - 0.5, col);
          txt(gE, x1, y1 + up * (R + 46), lab, { size: 13, color: hot ? 'var(--series-2)' : 'var(--ink)', halo: true });
          return;
        }
        const both = edges.has(e.to + '\u0000' + e.from);
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
        const off = both ? 28 : 0;
        const cx = (x1 + x2) / 2 + nx * off, cy = (y1 + y2) / 2 + ny * off;
        const a1 = Math.atan2(cy - y1, cx - x1), a2 = Math.atan2(y2 - cy, x2 - cx);
        const sx = x1 + R * Math.cos(a1), sy = y1 + R * Math.sin(a1), ex = x2 - R * Math.cos(a2), ey = y2 - R * Math.sin(a2);
        add(gE, 'path', { d: `M${r2(sx)},${r2(sy)}Q${r2(cx)},${r2(cy)} ${r2(ex)},${r2(ey)}`, style: `fill:none;stroke:${col};stroke-width:${sw}` });
        arrowHead(gE, ex, ey, a2, col);
        const mx = 0.25 * sx + 0.5 * cx + 0.25 * ex, my = 0.25 * sy + 0.5 * cy + 0.25 * ey;
        txt(gE, mx + nx * 12 * (both ? 1 : 0.8), my + ny * 12 * (both ? 1 : 0.8), lab, { size: 13, color: hot ? 'var(--series-2)' : 'var(--ink)', halo: true });
      });
      // start arrow
      const [sx0, sy0] = pos[start];
      add(gE, 'path', { d: `M${r2(sx0 - R - 34)},${r2(sy0)}H${r2(sx0 - R - 2)}`, style: 'stroke:var(--ink);stroke-width:2' });
      arrowHead(gE, sx0 - R - 1, sy0, 0, 'var(--ink)');
      txt(gE, sx0 - R - 38, sy0 - 12, T('start'), { size: 11, anchor: 'start', color: 'var(--ink-3)' });
      states.forEach((s) => {
        const [x, y] = pos[s], on = s === cur && !stuck;
        add(gS, 'circle', { cx: r2(x), cy: r2(y), r: R, style: `fill:${on ? 'var(--accent)' : 'var(--paper)'};stroke:${on ? 'var(--accent)' : 'var(--ink)'};stroke-width:2` });
        if (accept.has(s)) add(gS, 'circle', { cx: r2(x), cy: r2(y), r: R - 5, style: `fill:none;stroke:${on ? 'var(--plot-bg)' : 'var(--ink)'};stroke-width:1.5` });
        const t = label[s];
        txt(gS, x, y, t.length > 9 ? t.slice(0, 9) + '…' : t, { size: t.length > 6 ? 10 : 13, color: on ? 'var(--plot-bg)' : 'var(--ink)', weight: 700 });
      });
      // tape
      tape.replaceChildren();
      const seq = script.length ? script : fed;
      if (!seq.length) tape.append(el('span', { class: 'muted', style: 'font-family:var(--font)', text: T('Input: none yet') }));
      else seq.forEach((sym, i) => tape.append(el('span', { style: `display:inline-block;padding:2px 8px;margin:2px;border-radius:6px;border:1px solid var(--rule-2);${i < fed.length ? 'background:var(--accent-wash);' : ''}${i === fed.length - 1 ? 'outline:2px solid var(--series-2);' : ''}`, text: sym })));
      const parts = [MA.ui.kv(T('State'), stuck ? T('stuck') : label[cur])];
      if (stuck) parts.push(el('span', { class: 'cw-msg bad', text: T('No arrow for “%s” from here, so the machine stops and rejects.', fed[fed.length - 1]) }));
      else if (last) parts.push(el('span', { text: T('Read “%s”: %s → %s', last.sym, label[last.from], label[last.to]) }));
      if (accept.size && (fed.length || script.length)) {
        const done = !script.length || fed.length >= script.length;
        if (done || stuck) parts.push(el('span', { class: 'cw-msg ' + (!stuck && accept.has(cur) ? 'good' : 'bad'), text: !stuck && accept.has(cur) ? T('Accepted: it ends in an accepting state.') : T('Rejected.') }));
      }
      info.set(...parts);
    }
    reset();
    if (script.length) {
      const frames = [];
      reset();
      frames.push({ cur, fed: [], last, stuck });
      script.forEach((s) => { feed(s); frames.push({ cur, fed: fed.slice(), last, stuck }); });
      player(bar, { count: () => frames.length - 1, show: (k) => { const f = frames[k]; cur = f.cur; fed = f.fed.slice(); last = f.last; stuck = f.stuck; draw(); }, delay: () => 900 }).go(0);
    }
    if (buttons && !script.length) {
      bar2 = bar;
      bar2.append(el('span', { class: 'cw-h', style: 'margin:0', text: T('Input') }));
      symbols.forEach((sym) => MA.ui.button(bar2, { label: sym, onClick: () => { feed(sym); draw(); } }));
      MA.ui.button(bar2, { label: T('Reset'), onClick: () => { reset(); draw(); } });
    }
    draw();
  });

  // ------------------------------------------------------------------ knn
  MA.widget('knn', (stage, cfg) => {
    setup(stage, cfg);
    const names = C.list(C.str(cfg.labels, ''));
    let pts = C.list(cfg.points).map((q) => {
      const p = q.split(',').map((x) => x.trim());
      if (p.length !== 3) throw new Error('a point must be x,y,class — got ' + q);
      const x = C.num(p[0]), y = C.num(p[1]);
      if (!(x >= 0 && x <= 10 && y >= 0 && y <= 10)) throw new Error('points must be between 0 and 10: ' + q);
      if (!names.includes(p[2])) names.push(p[2]);
      return { x, y, c: names.indexOf(p[2]) };
    });
    if (!pts.length) {
      const nc = clamp(C.int(cfg.classes, 2), 2, 3), n = clamp(C.int(cfg.n, 8), 2, 30);
      const rand = rng(C.int(cfg.seed, 7));
      const centres = [[3, 3.2], [7, 6.8], [7.2, 2.6]];
      for (let c = 0; c < nc; c++) {
        if (!names[c]) names[c] = T('Group %s', 'ABC'[c]);
        for (let i = 0; i < n; i++) {
          const r = 2.1 * Math.sqrt(rand()), a = rand() * 2 * Math.PI;
          pts.push({ x: clamp(centres[c][0] + r * Math.cos(a), 0.3, 9.7), y: clamp(centres[c][1] + r * Math.sin(a), 0.3, 9.7), c });
        }
      }
    }
    if (names.length > 3) throw new Error('at most 3 classes');
    let k = clamp(C.int(cfg.k, 3), 1, pts.length);
    let region = C.bool(cfg.region, false);
    const q0 = C.has(cfg.query) ? C.str(cfg.query).split(',').map((x) => C.num(x)) : [5, 5];
    const COLS = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)'];
    const Pl = new MA.Plot(stage, { width: 520, height: 520, x: [0, 10], y: [0, 10], equal: true, grid: true, axes: false, ticks: false, pad: [10, 10, 24, 30], label: T('Nearest neighbours'),
      xLabel: C.str(cfg.xlabel, ''), yLabel: C.str(cfg.ylabel, '') });
    Pl.svg.style.maxWidth = '520px';
    Pl.svg.style.margin = '0 auto';
    if (C.has(cfg.xlabel)) Pl.text(5, 0, C.str(cfg.xlabel), { anchor: 'middle', dy: 18, color: 'var(--ink-2)' });
    if (C.has(cfg.ylabel)) Pl.text(0, 10, C.str(cfg.ylabel), { dx: 4, dy: 12, color: 'var(--ink-2)' });
    const bar = MA.ui.bar(stage);
    const info = MA.ui.info(stage);
    function vote(x, y) {
      const ds = pts.map((p) => ({ p, d: Math.hypot(p.x - x, p.y - y) })).sort((a, b) => a.d - b.d || a.p.c - b.p.c);
      const near = ds.slice(0, k);
      const cnt = names.map(() => 0);
      near.forEach((n) => { cnt[n.p.c]++; });
      const best = Math.max(...cnt);
      const top = cnt.map((v, i) => (v === best ? i : -1)).filter((i) => i >= 0);
      const win = top.length === 1 ? top[0] : near.find((n) => top.includes(n.p.c)).p.c; // tie: the nearest of the tied classes
      return { near, cnt, win, tie: top.length > 1 };
    }
    function shape(c, x, y, r, o = {}) {
      const X = Pl.X(x), Y = Pl.Y(y), col = COLS[c];
      const st = `fill:${o.hollow ? 'var(--plot-bg)' : col};stroke:${o.hollow ? col : 'var(--plot-bg)'};stroke-width:${o.hollow ? 2.5 : 1.5}`;
      let e;
      if (c === 0) e = el('circle', { cx: X, cy: Y, r, style: st });
      else if (c === 1) e = el('rect', { x: X - r, y: Y - r, width: 2 * r, height: 2 * r, style: st });
      else e = el('path', { d: `M${X},${Y - r * 1.2}L${X + r * 1.1},${Y + r * 0.8}L${X - r * 1.1},${Y + r * 0.8}Z`, style: st });
      Pl.layers.marks.append(e);
    }
    let h;
    function draw() {
      Pl.clear('fill', 'marks', 'curves');
      if (region) {
        const N = 40;
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
          const x = (i + 0.5) * 10 / N, y = (j + 0.5) * 10 / N;
          Pl.rect(i * 10 / N, j * 10 / N, 10 / N, 10 / N, { fill: COLS[vote(x, y).win], fillOpacity: 0.13, width: 0 });
        }
      }
      const v = vote(h.x, h.y);
      const rr = v.near[v.near.length - 1].d;
      Pl.circle(h.x, h.y, rr, { color: 'var(--ink-3)', width: 1.2, dash: true, layer: 'curves' });
      v.near.forEach((n) => Pl.line(h.x, h.y, n.p.x, n.p.y, { color: COLS[n.p.c], width: 2, layer: 'curves' }));
      pts.forEach((p) => shape(p.c, p.x, p.y, v.near.some((n) => n.p === p) ? 8 : 6));
      shape(v.win, h.x, h.y, 11, { hollow: true });
      info.set(MA.ui.kv('k', String(k)), ...names.map((nm, i) => MA.ui.kv(nm, String(v.cnt[i]))),
        el('span', { class: 'cw-msg', text: T('Prediction: %s', names[v.win]) + (v.tie ? ' (' + T('a tie, decided by the nearest point') + ')' : '') }));
    }
    h = Pl.handle(q0[0], q0[1], { color: 'var(--ink)', label: T('New point'), constrain: (x, y) => [clamp(x, 0, 10), clamp(y, 0, 10)], onDrag: () => draw(), step: 0.2 });
    Pl.onClick((x, y) => { h.set(clamp(x, 0, 10), clamp(y, 0, 10)); draw(); });
    MA.ui.slider(bar, { label: 'k', min: 1, max: Math.min(15, pts.length), step: 1, value: k, fmt: (x) => String(x), onInput: (x) => { k = x; draw(); } });
    MA.ui.toggle(bar, { label: T('Show regions'), value: region, onChange: (x) => { region = x; draw(); } });
    MA.ui.legend(stage, names.map((nm, i) => ({ label: nm, color: COLS[i], swatch: true })));
    draw();
  });
  // ------------------------------------------------------------------ packets
  MA.widget('packets', (stage, cfg) => {
    setup(stage, cfg);
    const message = C.str(cfg.message, 'MEET ME AT THE PARK');
    if (message.length > 80) throw new Error('message: at most 80 characters');
    const size = clamp(C.int(cfg.size, 4), 1, 20);
    const lose = C.int(cfg.lose, 0);
    const rand = rng(C.int(cfg.seed, 3));
    const chunks = [];
    for (let i = 0; i < message.length; i += size) chunks.push(message.slice(i, i + size));
    if (chunks.length > 12) throw new Error('too many packets: use a bigger size or a shorter message');
    if (lose < 0 || lose > chunks.length) throw new Error('lose must be 0 (none) or a packet number');
    const N = { S: [50, 150], A: [190, 60], B: [190, 240], C: [350, 60], D: [350, 240], E: [270, 150], R: [490, 150] };
    const LINKS = ['S-A', 'S-B', 'A-C', 'A-E', 'B-E', 'B-D', 'E-C', 'E-D', 'C-R', 'D-R'];
    const delay = {};
    LINKS.forEach((l) => { const d = 1 + Math.floor(rand() * 3); delay[l] = d; delay[l.split('-').reverse().join('-')] = d; });
    const ROUTES = [['S', 'A', 'C', 'R'], ['S', 'B', 'D', 'R'], ['S', 'A', 'E', 'D', 'R'], ['S', 'B', 'E', 'C', 'R'], ['S', 'A', 'E', 'C', 'R'], ['S', 'B', 'E', 'D', 'R']];
    const travel = (route) => route.slice(1).reduce((s, n, i) => s + delay[route[i] + '-' + n], 0);
    const fastest = ROUTES.reduce((b, r) => (travel(r) < travel(b) ? r : b), ROUTES[0]);
    // each packet: route, departure tick, lost at hop
    const pk = chunks.map((data, i) => ({ n: i + 1, data, route: ROUTES[Math.floor(rand() * ROUTES.length)], dep: i, lostHop: i + 1 === lose ? 1 : -1 }));
    pk.forEach((p) => {
      p.arr = p.lostHop >= 0 ? Infinity : p.dep + travel(p.route);
      if (p.lostHop >= 0) p.lostAt = p.dep + travel(p.route.slice(0, p.lostHop + 1)) + Math.ceil(delay[p.route[p.lostHop] + '-' + p.route[p.lostHop + 1]] / 2);
    });
    if (lose) {
      const others = Math.max(...pk.filter((p) => p.n !== lose).map((p) => p.arr), chunks.length);
      const re = { n: lose, data: chunks[lose - 1], route: fastest, dep: others + 1, lostHop: -1, resend: true };
      re.arr = re.dep + travel(re.route);
      pk.push(re);
    }
    const end = Math.max(...pk.filter((p) => p.arr !== Infinity).map((p) => p.arr)) + 1;
    /** where packet p is at tick t: null (not sent / arrived / lost) or [x, y] */
    function where(p, t) {
      if (t < p.dep || t >= p.arr) return null;
      let tt = p.dep;
      for (let h = 0; h < p.route.length - 1; h++) {
        const a = p.route[h], b = p.route[h + 1], d = delay[a + '-' + b];
        if (p.lostHop === h && t >= tt + Math.ceil(d / 2)) return t === tt + Math.ceil(d / 2) ? { lost: true, at: lerp(N[a], N[b], 0.7) } : null;
        if (t < tt + d) return { at: lerp(N[a], N[b], (t - tt) / d) };
        tt += d;
      }
      return null;
    }
    const lerp = (a, b, f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    const W = 540, H = 300;
    const box = svgBox(stage, W, H, T('Packets crossing a network'), 620);
    const recv = el('div', { class: 'cw-panel', 'aria-live': 'polite' });
    stage.append(recv);
    const bar = MA.ui.bar(stage);
    const COLS = ['var(--series-1)', 'var(--series-2)', 'var(--series-3)', 'var(--series-4)'];
    const names = { S: T('Sender'), R: T('Receiver') };
    function draw(t) {
      const svg = box.svg;
      svg.replaceChildren();
      LINKS.forEach((l) => {
        const [a, b] = l.split('-');
        add(svg, 'line', { x1: N[a][0], y1: N[a][1], x2: N[b][0], y2: N[b][1], style: 'stroke:var(--rule-2);stroke-width:3' });
        const m = lerp(N[a], N[b], 0.5);
        add(svg, 'circle', { cx: r2(m[0]), cy: r2(m[1]), r: 8, style: 'fill:var(--plot-bg);stroke:var(--rule-2);stroke-width:1.5' });
        txt(svg, m[0], m[1], String(delay[l]), { size: 10, color: 'var(--ink-2)', weight: 700 });
      });
      Object.keys(N).forEach((k) => {
        const [x, y] = N[k], big = k === 'S' || k === 'R';
        add(svg, 'rect', { x: x - (big ? 30 : 18), y: y - 18, width: big ? 60 : 36, height: 36, rx: big ? 8 : 18, style: `fill:${big ? 'var(--accent-wash)' : 'var(--paper)'};stroke:var(--ink-3);stroke-width:1.5` });
        txt(svg, x, y, big ? names[k] : k, { size: big ? 11 : 13, weight: 700 });
      });
      pk.forEach((p) => {
        const w = where(p, t);
        if (!w) return;
        const x = w.at[0], y = w.at[1] - (Object.values(N).some((q) => Math.hypot(q[0] - w.at[0], q[1] - w.at[1]) < 1) ? 30 : 0);
        if (w.lost) { txt(svg, x, y, '✕', { size: 26, color: 'var(--bad)', weight: 800 }); return; }
        add(svg, 'rect', { x: x - 13, y: y - 11, width: 26, height: 22, rx: 5, style: `fill:${COLS[(p.n - 1) % 4]};stroke:var(--plot-bg);stroke-width:1.5` });
        txt(svg, x, y, String(p.n), { size: 12, color: 'var(--plot-bg)', weight: 800 });
      });
      txt(svg, 10, H - 12, T('Time %d', t), { size: 12, anchor: 'start', color: 'var(--ink-2)' });
      // receiver
      const got = pk.filter((p) => p.arr <= t).sort((a, b) => a.arr - b.arr || a.n - b.n);
      const have = new Set(got.map((p) => p.n));
      const chip = (p) => el('span', { class: 'cw-mono', style: `display:inline-block;margin:2px 4px 2px 0;padding:2px 6px;border-radius:6px;border:1.5px solid ${COLS[(p.n - 1) % 4]}`, text: '#' + p.n + ' “' + p.data + '”' });
      const slots = chunks.map((c, i) => (have.has(i + 1) ? c : '_'.repeat(c.length))).join('');
      const kids = [el('div', { class: 'cw-h', text: T('Arrived, in order of arrival') }), el('div', {}, ...(got.length ? got.map(chip) : [el('span', { class: 'muted', text: T('nothing yet') })])),
        el('div', { class: 'cw-h', style: 'margin-top:10px', text: T('Put back in order by packet number') }), el('div', { class: 'cw-big cw-mono', style: 'white-space:pre-wrap', text: slots })];
      const lostP = pk.find((p) => p.lostHop >= 0);
      const re = pk.find((p) => p.resend);
      if (lostP && t >= lostP.lostAt && !(re && t >= re.dep)) kids.push(el('div', { class: 'cw-msg bad', text: T('Packet %d was lost on the way.', lostP.n) }));
      if (re && t >= re.dep && t < re.arr) kids.push(el('div', { class: 'cw-msg', text: T('Packet %d never arrived, so the receiver asked for it again.', re.n) }));
      if (have.size === chunks.length) kids.push(el('div', { class: 'cw-msg good', text: T('All %d packets have arrived and the message is complete.', chunks.length) }));
      recv.replaceChildren(...kids);
    }
    player(bar, { count: () => end, show: draw, delay: () => 800 }).go(0);
    info(stage);
    function info(st) {
      const i = MA.ui.info(st);
      i.set(MA.ui.kv(T('Packets'), String(chunks.length)), MA.ui.kv(T('Characters per packet'), String(size)), T('The number on a link is the time it takes to cross it.'));
    }
  });

  // ------------------------------------------------------------------ flowchart
  const FC_KINDS = { start: 'term', stop: 'term', end: 'term', terminator: 'term', process: 'process', io: 'io', input: 'io', output: 'io', decision: 'decision', subroutine: 'sub' };
  const FC_YES = /^(yes|y|true|t|是|对|真|✓)$/i, FC_NO = /^(no|n|false|f|否|不|不是|假|✗)$/i;
  /** Text width estimate for a 14px label (CJK characters are wider). */
  function fcWidth(s) { let w = 0; for (const ch of s) w += ch.codePointAt(0) >= 0x2e80 ? 14.2 : /[A-Z0-9mw]/.test(ch) ? 9 : /[il.,:;'|! ]/.test(ch) ? 4.2 : 7.6; return w; }
  function fcWrap(s, maxW) {
    const lines = [];
    let cur = '';
    const pieces = s.match(/[⺀-￿]|[^\s⺀-￿]+|\s+/g) || [];
    pieces.forEach((pc) => {
      if (/^\s+$/.test(pc)) { if (cur) cur += ' '; return; }
      const tryS = cur + pc;
      if (cur && fcWidth(tryS.trim()) > maxW) { lines.push(cur.trim()); cur = pc; } else cur = tryS;
    });
    if (cur.trim()) lines.push(cur.trim());
    return lines.length ? lines : [''];
  }
  /** Pseudocode and Chinese punctuation to the Python the tracer runs; string literals are left alone. */
  function fcPy(src, cond) {
    let out = '', q = '';
    let seg = '';
    const flush = () => {
      let t = seg.replace(/←/g, '=').replace(/≥/g, '>=').replace(/≤/g, '<=').replace(/≠/g, '!=').replace(/×/g, '*').replace(/÷/g, '/')
        .replace(/（/g, '(').replace(/）/g, ')').replace(/，/g, ',').replace(/：/g, ':')
        .replace(/\bAND\b/g, 'and').replace(/\bOR\b/g, 'or').replace(/\bNOT\b/g, 'not').replace(/\bTRUE\b/g, 'True').replace(/\bFALSE\b/g, 'False')
        .replace(/\bMOD\b/g, '%').replace(/\bDIV\b/g, '//');
      if (cond) t = t.replace(/(^|[^=<>!])=(?!=)/g, '$1==');
      out += t; seg = '';
    };
    for (const ch0 of src) {
      const ch = ch0 === '“' || ch0 === '”' ? '"' : ch0 === '‘' || ch0 === '’' ? "'" : ch0;
      if (q) { out += ch; if (ch === q) q = ''; } else if (ch === '"' || ch === "'") { flush(); q = ch; out += ch; } else seg += ch;
    }
    flush();
    return out.trim();
  }
  MA.widget('flowchart', (stage, cfg) => {
    setup(stage, cfg);
    // ---- parse
    const nodes = [], byId = new Map();
    C.list(C.str(cfg.nodes, 's,start,Start; a,io,Input age; d,decision,age >= 12?; y,io,Output "You can ride"; n,io,Output "Too young"; e,stop,Stop')).forEach((q) => {
      const m = /^\s*([A-Za-z0-9_]+)\s*,\s*([A-Za-z]+)\s*,(.*)$/.exec(q);
      if (!m) throw new Error('a box must be id,kind,label — got ' + q);
      const kind = FC_KINDS[m[2].toLowerCase()];
      if (!kind) throw new Error('unknown kind ' + m[2] + ' (start, stop, process, io, decision, subroutine)');
      if (byId.has(m[1])) throw new Error('two boxes with id ' + m[1]);
      const bar = m[3].indexOf('|');
      const label = (bar >= 0 ? m[3].slice(0, bar) : m[3]).trim();
      const code = bar >= 0 ? m[3].slice(bar + 1).trim() : null;
      byId.set(m[1], nodes.length);
      nodes.push({ i: nodes.length, id: m[1], kind, label, code, ins: [], outs: [] });
    });
    if (nodes.length < 1 || nodes.length > 30) throw new Error('1–30 boxes');
    const edges = [];
    const addEdge = (a, b, lab) => {
      if (!byId.has(a)) throw new Error('edges: unknown box ' + a);
      if (!byId.has(b)) throw new Error('edges: unknown box ' + b);
      const e = { i: edges.length, from: byId.get(a), to: byId.get(b), label: lab };
      edges.push(e);
      nodes[e.from].outs.push(e);
      nodes[e.to].ins.push(e);
    };
    const eSrc = C.list(cfg.edges);
    if (eSrc.length) eSrc.forEach((q) => {
      const c = q.indexOf(',');
      const chain = (c >= 0 ? q.slice(0, c) : q).split(/-?>/).map((x) => x.trim());
      const lab = c >= 0 ? q.slice(c + 1).trim() : '';
      if (chain.length < 2 || chain.some((x) => !x)) throw new Error('an arrow must be from>to or from>to,label — got ' + q);
      for (let j = 0; j + 1 < chain.length; j++) addEdge(chain[j], chain[j + 1], lab);
    });
    else for (let j = 0; j + 1 < nodes.length; j++) addEdge(nodes[j].id, nodes[j + 1].id, '');
    nodes.forEach((n) => {
      if (n.kind === 'decision' ? n.outs.length > 2 : n.outs.length > 1) throw new Error('box ' + n.id + ': ' + (n.kind === 'decision' ? 'a decision has at most two arrows out' : 'only a decision may have more than one arrow out'));
    });
    const root = Math.max(0, nodes.findIndex((n) => n.kind === 'term'));

    // ---- layout: depth-first search finds the loops (arrows back up); the rest is layered top to bottom
    const state = new Array(nodes.length).fill(0), pre = new Array(nodes.length).fill(-1), parentE = new Array(nodes.length).fill(null), post = [];
    let preN = 0;
    function dfs(u) {
      state[u] = 1; pre[u] = preN++;
      nodes[u].outs.forEach((e) => {
        if (state[e.to] === 1) e.back = true;
        else if (state[e.to] === 0) { parentE[e.to] = e; dfs(e.to); }
      });
      state[u] = 2; post.push(u);
    }
    dfs(root);
    nodes.forEach((n) => { if (!state[n.i]) dfs(n.i); });
    const layer = new Array(nodes.length).fill(0);
    post.slice().reverse().forEach((u) => nodes[u].outs.forEach((e) => { if (!e.back) layer[e.to] = Math.max(layer[e.to], layer[u] + 1); }));
    const nL = Math.max(...layer) + 1;
    // boxes: size from the wrapped label
    const LH = 18, SL = 14;
    nodes.forEach((n) => {
      n.lines = fcWrap(n.label, n.kind === 'decision' ? 130 : 170);
      const tw = Math.max(...n.lines.map(fcWidth)), th = n.lines.length * LH;
      if (n.kind === 'decision') {
        const b = th / 2 + 20, a = (tw / 2 + 8) / (1 - th / 2 / b);
        n.w = Math.max(2 * a, 96); n.h = 2 * b;
      } else {
        n.h = th + 24;
        n.w = Math.max(tw + 30 + (n.kind === 'io' ? 2 * SL : 0) + (n.kind === 'sub' ? 16 : 0), n.kind === 'term' ? 84 : 96);
      }
      n.side = n.kind === 'io' ? n.w / 2 - SL / 2 : n.w / 2; // half-width at the middle height
      n.layer = layer[n.i];
    });
    // long arrows pass through invisible points, one per layer they cross
    const items = nodes.slice(); // real boxes and the invisible points
    edges.forEach((e) => {
      e.path = [nodes[e.from]];
      if (!e.back) for (let l = layer[e.from] + 1; l < layer[e.to]; l++) {
        const d = { dummy: true, w: 12, h: 0, side: 6, layer: l, edge: e, key: pre[e.to] };
        items.push(d); e.path.push(d);
      }
      e.path.push(nodes[e.to]);
    });
    nodes.forEach((n) => { n.key = pre[n.i]; });
    const anchor = (it) => {
      if (it.dummy) { const p = it.edge.path; return p[p.indexOf(it) - 1]; }
      const pe = parentE[it.i];
      if (!pe || pe.back) return null;
      return pe.path[pe.path.length - 2];
    };
    const rows = [];
    for (let l = 0; l < nL; l++) rows.push(items.filter((it) => it.layer === l));
    const GAPX = 34, GAPY = 46;
    rows.forEach((row) => {
      row.forEach((it) => { const a = anchor(it); it.want = a ? a.x : 0; });
      row.sort((p, q) => p.want - q.want || p.key - q.key);
      let prev = null;
      row.forEach((it) => { it.x = prev ? Math.max(it.want, prev.x + prev.w / 2 + it.w / 2 + (prev.dummy || it.dummy ? GAPX / 2 : GAPX)) : it.want; prev = it; });
    });
    let yTop = 0;
    const rowTop = [], rowBot = [];
    rows.forEach((row, l) => {
      const h = Math.max(30, ...row.map((it) => it.h));
      rowTop[l] = yTop; rowBot[l] = yTop + h;
      row.forEach((it) => { it.y = yTop + h / 2; });
      yTop += h + GAPY;
    });
    // ports: which side an arrow leaves from
    const used = nodes.map(() => ({ L: false, R: false }));
    nodes.forEach((n) => {
      const fw = n.outs.filter((e) => !e.back).map((e) => ({ e, dx: e.path[1].x - n.x }));
      fw.sort((p, q) => Math.abs(p.dx) - Math.abs(q.dx));
      fw.forEach((f, j) => {
        if (j === 0 || Math.abs(f.dx) < n.side + 4) f.e.port = 'B';
        else { f.e.port = f.dx < 0 ? 'L' : 'R'; used[n.i][f.e.port] = true; }
      });
    });
    const backs = edges.filter((e) => e.back).sort((p, q) => (layer[p.from] - layer[p.to]) - (layer[q.from] - layer[q.to]));
    const lanes = { L: [], R: [] };
    backs.forEach((e) => {
      const u = nodes[e.from], v = nodes[e.to];
      const cnt = (sd) => [u, v].reduce((s, n) => s + rows[n.layer].filter((it) => it !== n && (sd === 'L' ? it.x < n.x : it.x > n.x)).length, 0);
      const free = (sd) => !used[u.i][sd] && !used[v.i][sd];
      let sd = cnt('L') <= cnt('R') ? 'L' : 'R';
      if (!free(sd) && free(sd === 'L' ? 'R' : 'L')) sd = sd === 'L' ? 'R' : 'L';
      e.port = sd;
      const span = items.filter((it) => it.layer >= v.layer && it.layer <= u.layer);
      const room = 26 + (e.label ? fcWidth(e.label) * 0.86 + 8 : 0);
      let x = sd === 'L' ? Math.min(...span.map((it) => it.x - it.side)) - room : Math.max(...span.map((it) => it.x + it.side)) + room;
      lanes[sd].forEach((o) => { if (!(o.lo > u.layer || o.hi < v.layer)) x = sd === 'L' ? Math.min(x, o.x - 14) : Math.max(x, o.x + 14); });
      lanes[sd].push({ lo: v.layer, hi: u.layer, x });
      e.lane = x;
    });
    // arrow routes
    edges.forEach((e) => {
      const u = nodes[e.from], v = nodes[e.to], pts = [];
      const sgn = e.port === 'L' ? -1 : 1;
      if (e.back) {
        if (u === v) pts.push([u.x + sgn * u.side, u.y], [e.lane, u.y], [e.lane, u.y - u.h / 2 - 14], [u.x, u.y - u.h / 2 - 14], [u.x, u.y - u.h / 2]); // back into the top
        else pts.push([u.x + sgn * u.side, u.y], [e.lane, u.y], [e.lane, v.y], [v.x + sgn * v.side, v.y]);
        e.labAt = [u.x + sgn * (u.side + 6), u.y - 10, sgn < 0 ? 'end' : 'start'];
      } else {
        const p = e.path;
        if (e.port === 'B') { pts.push([u.x, u.y + u.h / 2]); e.labAt = [u.x + 6, u.y + u.h / 2 + 11, 'start']; }
        else { pts.push([u.x + sgn * u.side, u.y], [p[1].x, u.y]); e.labAt = [u.x + sgn * (u.side + 6), u.y - 10, sgn < 0 ? 'end' : 'start']; }
        for (let j = 1; j < p.length; j++) {
          const a = pts[pts.length - 1], b = p[j], l = b.layer;
          const top = b.dummy ? rowTop[l] : b.y - b.h / 2;
          if (Math.abs(a[0] - b.x) > 0.5) { const my = rowTop[l] - GAPY / 2; pts.push([a[0], my], [b.x, my]); }
          pts.push([b.x, top]);
          if (b.dummy) pts.push([b.x, rowBot[l]]);
        }
      }
      e.pts = pts.filter((q, j) => j === 0 || Math.abs(q[0] - pts[j - 1][0]) + Math.abs(q[1] - pts[j - 1][1]) > 0.1);
    });
    // bounds
    let x0 = Infinity, x1 = -Infinity;
    items.forEach((it) => { x0 = Math.min(x0, it.x - it.w / 2); x1 = Math.max(x1, it.x + it.w / 2); });
    edges.forEach((e) => {
      e.pts.forEach((q) => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); });
      if (e.label) { const lw = fcWidth(e.label) * 0.86 + 4; if (e.labAt[2] === 'end') x0 = Math.min(x0, e.labAt[0] - lw); else x1 = Math.max(x1, e.labAt[0] + lw); }
    });
    const M = 14, W = Math.ceil(x1 - x0 + 2 * M), H = Math.ceil(yTop - GAPY + 2 * M), dx = M - x0;
    const describe = T('Flowchart') + P(': ') + nodes.map((n) => n.label).join(P(', '));

    // ---- run mode: step through, with a small Python subset (the tracer's interpreter)
    const runMode = C.bool(cfg.run, C.has(cfg.inputs) || C.has(cfg.vars));
    const inputs = C.list(cfg.inputs);
    let frames = null, stopped = false;
    if (runMode) {
      const compile = (src, n) => {
        try { return pyParse([src]); } catch (x) { throw new Error('box ' + n.id + ': cannot run “' + src + '” — ' + String(x.message).replace(/^line 1: /, '') + ' (put the code after |)'); }
      };
      const IN = /^(?:input|read|enter|get|输入|读入)\s*(.*)$/i, OUT = /^(?:output|print|display|show|write|say|输出|打印|显示)\s*(.*)$/i;
      nodes.forEach((n) => {
        if (n.kind === 'term') return;
        let src = n.code !== null ? n.code : n.label;
        if (n.kind === 'decision') {
          if (n.outs.length !== 2) throw new Error('box ' + n.id + ': a decision needs two arrows out to run');
          if (n.code === null) src = src.replace(/\s*[?？]\s*$/, '').replace(/\s*吗$/, '').replace(/^(?:is|if|does)\s+/i, '').replace(/^是否\s*/, '');
          n.prog = compile('__fc__ = (' + fcPy(src, true) + ')', n);
          n.src = fcPy(src, true);
          const y = n.outs.findIndex((e) => FC_YES.test(e.label)), no = n.outs.findIndex((e) => FC_NO.test(e.label));
          n.yes = y >= 0 ? n.outs[y] : no >= 0 ? n.outs[1 - no] : n.outs[0];
          n.no = n.outs[n.outs[0] === n.yes ? 1 : 0];
          return;
        }
        const im = IN.exec(src.trim()), om = OUT.exec(src.trim());
        if (im && !/[=(]/.test(im[1])) {
          n.reads = im[1].split(/[,，]|\s+and\s+/).map((x) => x.trim()).filter(Boolean);
          if (!n.reads.length || n.reads.some((x) => !/^[A-Za-z_]\w*$/.test(x))) throw new Error('box ' + n.id + ': “' + src + '” must name the variables to read, e.g. Input age (or put the code after |)');
        } else if (om && om[1]) {
          n.src = fcPy(om[1]);
          n.prog = compile('print(' + n.src + ')', n);
          n.prints = true;
        } else {
          n.src = fcPy(src);
          n.prog = compile(n.src, n);
        }
      });
      const env = { vars: new Map() };
      const queue = inputs.slice();
      let out = '';
      const snapV = () => { const m = new Map(); env.vars.forEach((v, k) => { if (!k.startsWith('__') && !(v instanceof PyFn) && !(v instanceof PyBi)) m.set(k, pyRepr(v)); }); return m; };
      const exec1 = (prog) => {
        const r = pyRun(prog, queue, 1000, 50, env);
        const last = r.steps[r.steps.length - 1];
        if (last) out += last.out;
        if (last && last.err) throw new PyErr(last.err);
      };
      const toVal = (s) => {
        if (/^[-+]?\d+$/.test(s) && Number.isSafeInteger(+s)) return +s;
        if (/^[-+]?(\d+\.\d*|\.\d+|\d+)(e[-+]?\d+)?$/i.test(s)) return new PyF(+s);
        const q = /^(["'])(.*)\1$/.exec(s);
        return q ? q[2] : s;
      };
      C.list(cfg.vars).forEach((src) => {
        try { exec1(pyParse([fcPy(src)])); } catch (x) { throw new Error('vars: cannot run “' + src + '” — ' + String(x.message).replace(/^line 1: /, '')); }
      });
      const maxSteps = clamp(C.int(cfg.maxsteps, 200), 10, 1000);
      frames = [{ node: -1, edge: -1, vars: snapV(), out: '', used: 0, note: '' }];
      let cur = root, via = -1;
      for (;;) {
        if (frames.length > maxSteps) { stopped = true; break; }
        const n = nodes[cur];
        const before = snapV();
        let note = '', err = '', next = null;
        try {
          if (n.kind === 'term') note = n.outs.length ? T('%s: the flowchart begins here.', n.label) : T('%s: the flowchart has finished.', n.label);
          else if (n.reads) {
            const got = n.reads.map((v) => {
              if (!queue.length) throw new PyErr(T('No more input: the lesson gives no more values.'));
              const val = toVal(queue.shift());
              env.vars.set(v, val);
              return v + ' = ' + pyRepr(val);
            });
            note = T('Input: %s', got.join(', '));
          } else if (n.kind === 'decision') {
            exec1(n.prog);
            const v = truthy(env.vars.get('__fc__'));
            env.vars.delete('__fc__');
            next = v ? n.yes : n.no;
            note = T('%s is %s, so follow the “%s” arrow.', n.src, v ? 'True' : 'False', next.label || (v ? T('Yes') : T('No')));
          } else {
            const o0 = out.length;
            exec1(n.prog);
            if (n.prints) note = T('Output: %s', out.slice(o0).replace(/\n$/, ''));
            else {
              const now = snapV(), ch = [];
              now.forEach((v, k) => { if (before.get(k) !== v) ch.push(k + ' = ' + v); });
              note = n.src + (ch.length && ch.join(', ') !== n.src ? ' → ' + ch.join(', ') : '');
            }
          }
        } catch (x) {
          if (!(x instanceof PyErr)) throw x;
          err = x.message;
        }
        if (!err && !next && n.outs.length) next = n.outs[0];
        if (!err && !next && n.kind !== 'term') note += (note ? MA.sep : '') + T('No arrow leads out of this box, so the run stops.');
        frames.push({ node: cur, edge: via, vars: snapV(), out, used: inputs.length - queue.length, note, err, end: !next || !!err });
        if (err || !next) break;
        cur = next.to; via = next.i;
      }
    }

    // ---- draw
    let svgParent = stage, side = null;
    if (runMode) {
      const split = el('div', { class: 'cw-split' });
      stage.append(split);
      svgParent = el('div', { style: `flex:1 1 ${clamp(W, 300, 620)}px;min-width:0` });
      split.append(svgParent);
      side = panel(split, T('Variables'));
      side.style.flex = '0 1 230px';
    }
    const box = svgBox(svgParent, W, H, describe, W);
    const shape = (g, n, on, bad) => {
      const x = n.x + dx, y = n.y + M, w = n.w, h = n.h;
      const st = `fill:${bad ? 'var(--bad-wash)' : on ? 'var(--accent-wash)' : 'var(--paper)'};stroke:${bad ? 'var(--bad)' : on ? 'var(--accent)' : 'var(--ink)'};stroke-width:${on || bad ? 3 : 1.6};stroke-linejoin:round`;
      if (n.kind === 'decision') add(g, 'path', { d: `M${r2(x)},${r2(y - h / 2)}L${r2(x + w / 2)},${r2(y)}L${r2(x)},${r2(y + h / 2)}L${r2(x - w / 2)},${r2(y)}Z`, style: st });
      else if (n.kind === 'io') add(g, 'path', { d: `M${r2(x - w / 2 + SL)},${r2(y - h / 2)}H${r2(x + w / 2)}L${r2(x + w / 2 - SL)},${r2(y + h / 2)}H${r2(x - w / 2)}Z`, style: st });
      else {
        add(g, 'rect', { x: r2(x - w / 2), y: r2(y - h / 2), width: r2(w), height: r2(h), rx: n.kind === 'term' ? r2(h / 2) : 3, style: st });
        if (n.kind === 'sub') [-1, 1].forEach((s) => add(g, 'path', { d: `M${r2(x + s * (w / 2 - 8))},${r2(y - h / 2)}V${r2(y + h / 2)}`, style: 'stroke:var(--ink);stroke-width:1.4' }));
      }
      n.lines.forEach((ln, j) => txt(g, x, y + (j - (n.lines.length - 1) / 2) * LH, ln, { size: 14, weight: n.kind === 'term' ? 700 : 600 }));
    };
    const arrow = (g, e, hot) => {
      const col = hot ? 'var(--accent)' : 'var(--ink-2)';
      const pts = e.pts.map((q) => [q[0] + dx, q[1] + M]);
      const [ax, ay] = pts[pts.length - 2] || pts[0], [bx, by] = pts[pts.length - 1];
      const ang = Math.atan2(by - ay, bx - ax), A = 9, B = 4.5;
      const end = [bx - 6 * Math.cos(ang), by - 6 * Math.sin(ang)];
      add(g, 'path', { d: 'M' + pts.slice(0, -1).concat([end]).map((q) => r2(q[0]) + ',' + r2(q[1])).join('L'), style: `fill:none;stroke:${col};stroke-width:${hot ? 3 : 1.6};stroke-linejoin:round` });
      add(g, 'path', { d: `M${r2(bx)},${r2(by)}L${r2(bx - A * Math.cos(ang) + B * Math.sin(ang))},${r2(by - A * Math.sin(ang) - B * Math.cos(ang))}L${r2(bx - A * Math.cos(ang) - B * Math.sin(ang))},${r2(by - A * Math.sin(ang) + B * Math.cos(ang))}Z`, style: 'fill:' + col });
      if (e.label) txt(g, e.labAt[0] + dx, e.labAt[1] + M, e.label, { size: 12, anchor: e.labAt[2], color: hot ? 'var(--accent-ink)' : 'var(--ink-2)', weight: 700, halo: true });
    };
    function draw(f) {
      const svg = box.svg;
      svg.replaceChildren();
      const gE = add(svg, 'g', {}), gH = add(svg, 'g', {}), gN = add(svg, 'g', {});
      edges.forEach((e) => arrow(f && f.edge === e.i ? gH : gE, e, f && f.edge === e.i));
      nodes.forEach((n) => shape(gN, n, f && f.node === n.i, f && f.node === n.i && !!f.err));
    }
    if (!runMode) { draw(null); return; }

    const vt = el('table', { class: 'cw-tbl' });
    side.append(vt);
    let inRow = null;
    if (inputs.length) { inRow = el('div', { class: 'cw-mono' }); side.append(el('div', { class: 'cw-h', style: 'margin-top:12px', text: T('Input') }), inRow); }
    const outBox = el('pre', { class: 'cw-out', 'aria-label': T('Output') });
    side.append(el('div', { class: 'cw-h', style: 'margin-top:12px', text: T('Output') }), outBox);
    const note = el('div', { class: 'cw-panel cw-msg', 'aria-live': 'polite' });
    stage.append(note);
    const bar = MA.ui.bar(stage);
    const order = [];
    frames.forEach((f) => f.vars.forEach((_, k) => { if (!order.includes(k)) order.push(k); }));
    const speed = clamp(C.num(cfg.speed, 1.5), 0.5, 10);
    function show(k) {
      const f = frames[k], prev = k > 0 ? frames[k - 1].vars : f.vars;
      draw(k > 0 ? f : null);
      vt.replaceChildren(el('tr', {}, el('th', { text: T('Name') }), el('th', { text: T('Value') })));
      order.forEach((nm) => { if (f.vars.has(nm)) vt.append(el('tr', {}, el('td', { text: nm }), el('td', { class: prev.get(nm) !== f.vars.get(nm) ? 'ch' : null, text: f.vars.get(nm) }))); });
      if (!f.vars.size) vt.append(el('tr', {}, el('td', { colspan: 2, style: 'font-family:var(--font);color:var(--ink-3)', text: T('none yet') })));
      if (inRow) inRow.replaceChildren(...inputs.map((v, j) => el('span', { style: `display:inline-block;padding:1px 8px;margin:2px;border-radius:6px;border:1px solid var(--rule-2);${j < f.used ? 'background:var(--accent-wash);color:var(--ink-3)' : ''}`, text: v })));
      outBox.textContent = f.out;
      const last = k === frames.length - 1;
      note.classList.toggle('bad', !!f.err);
      note.classList.toggle('good', last && !f.err && !stopped);
      if (k === 0) note.textContent = T('Press Step to start at the first box.');
      else if (f.err) note.textContent = T('Box “%s”: %s', nodes[f.node].label, f.err);
      else if (last && stopped) note.textContent = f.note + MA.sep + T('Stopped after %d steps: does the loop ever end?', k);
      else note.textContent = f.note;
    }
    player(bar, { count: () => frames.length - 1, show, delay: () => 1000 / speed }).go(0);
  });
})();
