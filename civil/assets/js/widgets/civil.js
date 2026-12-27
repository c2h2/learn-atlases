/* Civil Engineering & Architecture Atlas. Each drawing uses SI units or a stated
 * schematic scale. The controls mirror the defaults in data/widgets-local.json.
 * No part of a user-supplied Lab configuration is parsed as SVG or HTML. */
(() => {
  'use strict';
  const { MA } = window;
  const { el, ui } = MA;
  const lang = (en, zh) => MA.zh ? zh : en;
  const ink = 'var(--ink)', muted = 'var(--ink-2)', grid = 'var(--grid)', axis = 'var(--axis)';
  const blue = 'var(--series-1)', coral = 'var(--series-2)', green = 'var(--series-3)';
  const violet = 'var(--series-4)', gold = 'var(--a-applied)', paper = 'var(--sheet)';
  const num = (x, places = 2) => String(+x.toFixed(places)).replace(/^-/, '−');
  const unit = (x, label, places = 2) => num(x, places) + (label ? ' ' + label : '');
  const value = (en, zh, v, suffix, places) => ui.kv(lang(en, zh), typeof v === 'number' ? unit(v, suffix, places) : v);
  const clamp = (x, a, b) => Math.max(a, Math.min(x, b));
  const range = (n) => Array.from({ length: n }, (_, i) => i);

  // A common drawing sheet with dimension ticks and arrows. Coordinates are local
  // to its viewBox. Text is added as text nodes, including labels in Chinese.
  function sheet(svg) {
    function add(tag, attrs, content) {
      svg.append(el(tag, attrs, content));
    }
    const d = {
      line(x1, y1, x2, y2, stroke = ink, width = 2, dash = '') {
        add('line', { x1, y1, x2, y2, stroke, 'stroke-width': width, 'stroke-dasharray': dash || null });
      },
      path(path, stroke = ink, width = 2, fill = 'none', opacity = 1, dash = '') {
        add('path', { d: path, stroke, 'stroke-width': width, fill, 'fill-opacity': opacity,
          'stroke-linejoin': 'round', 'stroke-dasharray': dash || null });
      },
      box(x, y, w, h, fill = blue, opacity = 0.16, stroke = fill, width = 1.6) {
        add('rect', { x, y, width: w, height: h, fill, 'fill-opacity': opacity, stroke, 'stroke-width': width });
      },
      dot(cx, cy, r = 4, fill = ink, stroke = 'none') {
        add('circle', { cx, cy, r, fill, stroke, 'stroke-width': 2 });
      },
      text(x, y, s, anchor = 'middle', size = 16, fill = ink, weight = 600) {
        add('text', { x, y, fill, 'text-anchor': anchor, 'font-family': 'var(--font)',
          'font-weight': weight, 'font-size': size, 'dominant-baseline': 'middle',
          stroke: paper, 'stroke-width': 3.4, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }, s);
      },
      arrow(x, y, X, Y, c = coral, w = 2.5) {
        const len = Math.hypot(X - x, Y - y);
        if (len < 0.1) return;
        const s = Math.min(len, 10) / len, dx = (X - x) * s, dy = (Y - y) * s;
        d.line(x, y, X - dx * 0.5, Y - dy * 0.5, c, w);
        add('polygon', { points: [[X, Y], [X - dx + dy / 2, Y - dy - dx / 2],
          [X - dx - dy / 2, Y - dy + dx / 2]].join(' '), fill: c });
      },
      dim(a, b, y, label) {
        d.line(a, y, b, y, muted, 1);
        for (const x of [a, b]) d.line(x - 3.5, y + 5, x + 3.5, y - 5, muted, 1.3);
        d.text((a + b) / 2, y + 15, label, 'middle', 15, muted);
      },
      support(x, y, roller = false) {
        d.path('M' + x + ' ' + y + 'l-11 16h22Z', ink, 1.8, paper);
        if (roller) for (const i of [-6, 6]) d.dot(x + i, y + 19, 2.7, paper, ink);
        const base = y + (roller ? 24 : 18);
        d.line(x - 15, base, x + 15, base, muted);
      },
      header(a, b) {
        d.text(18, 21, a, 'start', 15, muted);
        d.text(482, 21, b, 'end', 15, muted);
      }
    };
    return d;
  }

  // Round editable settings to the same step as the native, labelled range input.
  function model(key, en, zh, controls, draw) {
    MA.widget(key, (stage, cfg) => {
      const label = lang(en, zh);
      ui.title(stage, cfg.title || label);
      const svg = el('svg', { viewBox: '0 0 500 258', role: 'img', 'aria-label': label,
        style: { display: 'block', width: '100%', maxWidth: '720px', height: 'auto', margin: 'auto' } });
      stage.append(svg);
      const out = ui.info(stage);
      const bar = ui.bar(stage);
      const cells = {};
      const state = {};
      const update = () => {
        svg.replaceChildren();
        out.set(...draw(sheet(svg), state));
        svg.setAttribute('aria-label', label + ' — ' + Array.from(out.el.children, e => e.textContent).join(' · '));
      };
      for (const [name, min, max, step, start, units, e, z] of controls) {
        const input = clamp(MA.cfg.num(cfg[name], start), min, max);
        const v = +(min + Math.round((input - min) / step) * step).toFixed(6);
        const suffix = MA.zh && units === 'wk' ? '周' : units;
        const fmt = x => name === 'bridge'
          ? (x ? lang('Yes', '是') : lang('No', '否')) : unit(x, suffix);
        const cell = ui.slider(bar, { label: lang(e, z), min, max, step, value: v, fmt,
          onInput: x => { state[name] = x; cell.input.setAttribute('aria-valuetext', fmt(x)); update(); } });
        cell.el.style.flexBasis = '290px';
        cell.input.style.minWidth = '36px';
        cell.input.setAttribute('aria-label', lang(e, z));
        cell.input.setAttribute('aria-valuetext', fmt(v));
        state[name] = v;
        cells[name] = { cell, v, fmt };
      }
      ui.button(bar, { label: lang('Reset', '复位'), onClick() {
        for (const [k, { cell, v, fmt }] of Object.entries(cells)) {
          state[k] = v;
          cell.set(v, false);
          cell.input.setAttribute('aria-valuetext', fmt(v));
        }
        update();
      } });
      update();
    });
  }

  // Measured drawings --------------------------------------------------------
  model('scale', 'The shrinking sheet', '图纸缩印', [
    ['length', 3, 12, 1, 8, 'm', 'Wall', '墙长'],
    ['ratio', 50, 200, 25, 100, '', 'Denominator', '比例尺分母'],
    ['print', 50, 125, 5, 80, '%', 'Print size', '打印比例']
  ], (d, { length, ratio, print }) => {
    const factor = print / 100;
    const scaled = 1000 * length / ratio;
    const mm = scaled * factor;
    const px = Math.min(3.3, 408 / Math.max(scaled, mm));
    d.header(lang('Original', '原图') + '  1 ∶ ' + ratio, unit(scaled, 'mm'));
    // In both views the bar represents two metres at the same printing factor as the wall.
    for (const [y, scaleFactor, c] of [[48, 1, muted], [162, factor, blue]]) {
      const w = scaled * px * scaleFactor, step = 1000 * px * scaleFactor / ratio;
      d.box(45, y, w, 38 * scaleFactor, c, 0.14, c, 2);
      for (let i = 1; i < length; i++) d.line(45 + i * step, y, 45 + i * step, y + 38 * scaleFactor, c, 1);
      for (let i = 0; i < 2; i++) d.box(45 + i * step, y + 57, step, 6, i ? paper : c, 1, c, 1);
      d.text(54 + 2 * step, y + 60, '2 m', 'start', 15);
    }
    d.text(18, 139, lang('Copy', '副本') + '  ' + print + '%', 'start', 15, muted);
    d.text(482, 139, unit(mm, 'mm'), 'end', 15, muted);
    return [value('Effective scale', '实际比例尺', '1 ∶ ' + num(ratio / factor)),
      value('Using old label', '套用原标注', mm * ratio / 1000, 'm'), value('Using bar', '用图示比例尺', length, 'm')];
  });

  model('grade', 'Contours and rise', '等高线与高差', [
    ['rise', -3, 3, 0.25, 2, 'm', 'Rise', '高差'],
    ['run', 12, 40, 2, 20, 'm', 'Run', '水平距离']
  ], (d, { rise, run }) => {
    const s = 10, a = 250 - run * s / 2, b = 500 - a, start = 164 + rise * 25, end = 164 - rise * 25;
    d.header(lang('Plan · 0.5 m contours', '平面 · 等高距 0.5 m'), lang('Profile · vertical ×5', '纵断面 · 竖向 ×5'));
    d.box(a, 40, b - a, 40, green, 0.11, muted, 1);
    d.line(a, 60, b, 60, ink, 1.5, '6 4');
    if (rise !== 0) {
      for (let j = 1; j <= Math.floor(Math.abs(rise) / 0.5); j++) {
        const f = j * 0.5 / Math.abs(rise), x = a + f * (b - a);
        d.line(x, 40, x, 80, green, 2.5);
        d.line(x, 80, x, start + f * (end - start), axis, 1, '4 4');
      }
    } else d.text(250, 60, lang('Level', '水平'));
    d.line(a, start, b, start, muted, 1.4, '6 4');
    d.line(b, start, b, end, coral, 2.5);
    d.line(a, start, b, end, green, 3);
    for (const [x, y, t] of [[a, start, 'A'], [b, end, 'B']]) {
      d.text(x === a ? a - 9 : b + 9, 60, t);
      d.dot(x, y, 4, ink);
      d.text(x + (x === a ? -11 : 11), y, t);
    }
    d.text(250, 164, unit(run, 'm') + '  →  ' + unit(rise, 'm'), 'middle', 16, muted);
    return [value('Grade A to B', '从 A 到 B 的坡度', 100 * rise / run, '%'),
      value('Sloping length', '坡面长度', Math.hypot(run, rise), 'm'),
      value('Contour spacing', '等高线间距', rise ? unit(0.5 * run / Math.abs(rise), 'm') : '—')];
  });

  model('section', 'Cut a pitched roof', '剖切坡屋顶', [
    ['cut', 0.5, 11.5, 0.5, 3, 'm', 'Cut position', '剖切位置'],
    ['rise', 0, 3, 0.25, 1.5, 'm', 'Roof rise', '屋顶升高']
  ], (d, { cut, rise }) => {
    // The plan shows side openings 2–4 m and 9–11 m, a height change at 7 m.
    const x = 25 + cut * 17, high = cut < 7, h = high ? 4 : 3;
    const door = cut > 2 && cut < 4, window = cut > 9 && cut < 11;
    d.header(lang('Plan', '平面'), lang('Section · looking east', '剖面 · 向东看'));
    d.box(25, 74, 204, 102, blue, 0.05, ink, 4);
    d.line(144, 74, 144, 176, ink, 2);
    d.line(25, 125, 229, 125, axis, 1.5, '5 3');
    for (const x0 of [59, 178]) d.line(x0, 176, x0 + 34, 176, paper, 6);
    d.line(178, 176, 212, 176, blue, 2);
    d.line(59, 176, 59, 142, muted, 1.5);
    d.path('M93 176A34 34 0 0 0 59 142', axis, 1);
    d.line(x, 51, x, 199, coral, 2.5, '8 3');
    for (const y of [51, 199]) d.arrow(x, y, x + 17, y, coral, 1.6);
    d.dim(25, 229, 218, '12 m');
    const left = 295, right = 457, top = 202 - 27 * h;
    d.line(277, 202, 475, 202, ink, 4);
    d.line(left, 202, left, top, ink, 4);
    d.line(right, top, right, 202 - (door ? 59.4 : window ? 54 : 0), ink, 4);
    if (window) {
      d.line(right, 175, right, 202, ink, 4);
      d.line(right, 148, right, 175, blue, 2);
    }
    d.path('M295 ' + top + ' L376 ' + (top - rise * 27) + ' L457 ' + top, ink, 5);
    d.line(295, top, 457, top, axis, 1, '5 4');
    d.text(376, 167, unit(h, 'm'));
    d.dim(295, 457, 218, '6 m');
    return [value('Eaves', '檐高', h, 'm'), value('Ridge', '脊高', h + rise, 'm'),
      lang('Right wall · ', '右墙 · ') + (door ? lang('door', '门洞') : window ? lang('window', '窗洞') : lang('solid', '实墙'))];
  });

  // Built precedents ---------------------------------------------------------
  model('court', 'Rooms around a court', '庭院与周围房间', [
    ['depth', 1, 5, 0.5, 3, 'm', 'Wing depth', '厢房进深'],
    ['width', 16, 28, 1, 20, 'm', 'Frontage', '面宽']
  ], (d, { depth, width }) => {
    const x = 250 - 7 * width, outer = width * 14, innerW = width - 2 * depth, innerH = 14 - 2 * depth;
    const inner = innerW * innerH, band = depth * 14;
    d.header(lang('Court plan', '庭院平面'), unit(width, 'm') + ' × 14 m');
    d.box(x, 35, width * 14, 196, violet, 0.14, ink, 2.5);
    d.box(x + band, 35 + band, 14 * innerW, 14 * innerH, paper, 1, ink, 2.5);
    d.box(x + band, 35 + band, 14 * innerW, 14 * innerH, green, 0.10, 'none');
    for (const v of [x + band, x + width * 14 - band]) {
      d.line(v, 35, v, 35 + band, ink);
      d.line(v, 231 - band, v, 231, ink);
    }
    d.line(250, 29, 250, 243, coral, 1.8, '6 4');
    d.text(250, 122, num(innerW) + ' × ' + num(innerH), 'middle', 16);
    d.text(250, 145, unit(inner, 'm²'), 'middle', 17);
    return [value('Open court', '庭院面积', inner, 'm²'), value('Room band', '四周房间', outer - inner, 'm²'),
      value('Open share', '庭院占比', inner / outer * 100, '%')];
  });

  model('arcade', 'An arcade over a valley', '跨谷拱廊', [
    ['bays', 2, 8, 1, 5, '', 'Openings', '孔数'],
    ['span', 3, 9, 1, 5, 'm', 'Clear span', '净跨'],
    ['pier', 1, 3, 0.5, 1.5, 'm', 'Pier', '墩宽']
  ], (d, { bays, span, pier }) => {
    const length = bays * span + (bays + 1) * pier;
    const s = Math.min(440 / length, 137 / (span / 2 + 4)), r = span * s / 2;
    const x = 250 - length * s / 2, y = 201 - (4 + span / 2) * s, spring = 201 - 3 * s;
    d.header(lang('Semicircular openings', '半圆拱洞'), lang('Elevation', '立面'));
    d.box(x, y, length * s, 201 - y, violet, 0.21, ink, 2);
    d.line(x, y + 0.44 * s, 500 - x, y + 0.44 * s, blue, 2.5);
    for (const i of range(bays)) {
      const x0 = x + s * (pier + i * (span + pier));
      d.path('M' + x0 + ' 202 V' + spring + ' a' + r + ' ' + r + ' 0 0 1 ' + (2 * r) + ' 0 V202', ink, 2, paper);
    }
    d.line(x - 10, 202, 510 - x, 202, muted, 2);
    d.dim(x, 500 - x, 219, unit(length, 'm'));
    return [value('Piers incl. ends', '含端墩', bays + 1), value('Rise', '矢高', span / 2, 'm'),
      value('Clear fraction', '净跨占比', bays * span * 100 / length, '%')];
  });

  model('bays', 'A hall assembled in bays', '开间组合的大厅', [
    ['rows', 2, 6, 1, 3, '', 'Rows', '行数'],
    ['cols', 3, 10, 1, 6, '', 'Bays', '列数'],
    ['pitch', 2, 6, 0.5, 4, 'm', 'Grid step', '柱距']
  ], (d, { rows, cols, pitch }) => {
    const s = Math.min(420 / cols, 166 / rows), a = 250 - s * cols / 2, y = 118 - rows * s / 2;
    d.header(lang('Roof grid', '屋盖网格'), unit(cols * pitch, 'm') + ' × ' + unit(rows * pitch, 'm'));
    for (const i of range(rows)) for (const j of range(cols)) {
      const x0 = a + j * s, y0 = y + i * s;
      d.box(x0, y0, s, s, (i + j) % 2 ? blue : violet, 0.09, muted, 1.5);
      d.line(x0, y0, x0 + s, y0 + s, axis, 1);
    }
    for (const i of range(rows + 1)) for (const j of range(cols + 1)) {
      d.dot(a + j * s, y + i * s, 4, i && j && i < rows && j < cols ? coral : ink);
    }
    d.dim(a, 500 - a, 217, num(cols) + ' × ' + unit(pitch, 'm'));
    return [value('Panels', '板块', rows * cols), value('Posts', '柱', (rows + 1) * (cols + 1)),
      value('Interior posts', '内柱', (rows - 1) * (cols - 1)), value('Plan area', '平面面积', rows * cols * pitch ** 2, 'm²')];
  });

  // Planning rooms -----------------------------------------------------------
  model('schedule', 'A brief within a shell', '外壳内的面积分配', [
    ['strip', 1, 4, 0.5, 2, 'm', 'Shared strip', '共用带宽'],
    ['rooms', 2, 8, 1, 5, '', 'Workrooms', '工作室数'],
    ['size', 12, 30, 1, 24, 'm²', 'Each room', '单间面积']
  ], (d, { strip, rooms, size }) => {
    const service = 24, free = 240 - service - strip * 20;
    const roomDemand = rooms * size, remain = free - roomDemand;
    // Area-equivalent strips let the graphic show a deficit without silently
    // shrinking the requested rooms to fit. Walls have zero drawing thickness.
    const h = 12 - strip, extent = Math.max(20, (roomDemand + service) / h);
    const s = Math.min(15, 440 / extent), a = 250 - s * extent / 2, base = 128 - 6 * s, cut = base + s * h;
    const end = a + 20 * s, bottom = base + 12 * s;
    const sw = s * service / h, w = s * size / h;
    d.header(lang('20 × 12 m shell', '20 × 12 m 建筑'), lang('Area study', '面积推演'));
    d.box(a, base, 20 * s, 12 * s, green, 0.09, 'none');
    d.box(a, base, sw, s * h, muted, 0.25, muted, 1);
    d.text(a + sw / 2, base + s * h / 2, 'S', 'middle', 15);
    for (const i of range(rooms)) {
      const x = a + sw + i * w;
      d.box(x, base, w, s * h, x + w > end + 1e-6 ? coral : blue, 0.14, muted, 1);
      d.text(x + w / 2, base + s * h / 2, i + 1, 'middle', 14);
    }
    d.box(a, cut, 20 * s, s * strip, gold, 0.3, muted, 1);
    d.text(a + 10 * s, (cut + bottom) / 2, lang('Shared', '共用'), 'middle', 14);
    d.box(a, base, 20 * s, 12 * s, 'none', 1, ink, 3);
    d.text(250, 237, lang('S · services 24 m²', 'S · 设备间 24 m²'), 'middle', 15, muted);
    return [value('Rooms', '工作室', roomDemand, 'm²'), value('Available', '可用', free, 'm²'),
      value(remain < 0 ? 'Shortfall' : 'Spare', remain < 0 ? '缺少' : '剩余', Math.abs(remain), 'm²')];
  });

  model('route', 'Where to put the desk', '服务台放在哪里', [
    ['desk', 0, 30, 1, 12, 'm', 'Desk from A', '距甲端'],
    ['left', 1, 20, 1, 8, '', 'Trips to A', '去甲端次数'],
    ['right', 1, 20, 1, 4, '', 'Trips to B', '去乙端次数']
  ], (d, { desk, left, right }) => {
    const p = x => 49 + x * 13.4, dist = x => left * x + right * (30 - x), scale = 88 / Math.max(dist(0), dist(30));
    const y = x => 223 - dist(x) * scale;
    d.header(lang('One-way trips', '单程次数'), lang('Distance per trip', '单程距离'));
    d.box(49, 48, 402, 26, axis, 0.13, muted, 1);
    d.line(49, 55, p(desk), 55, blue, 4);
    d.line(p(desk), 67, 451, 67, coral, 4);
    d.text(30, 61, lang('A', '甲')); d.text(470, 61, lang('B', '乙'));
    d.dot(p(desk), 61, 7, violet, paper);
    d.line(p(desk), 75, p(desk), 220, axis, 1.4, '5 4');
    d.text(49, 97, num(left) + ' × ' + unit(desk, 'm'), 'start');
    d.text(451, 97, num(right) + ' × ' + unit(30 - desk, 'm'), 'end');
    d.line(49, 119, 49, 223, axis); d.line(49, 223, 451, 223, axis);
    d.line(49, y(0), 451, y(30), violet, 3);
    d.dot(p(desk), y(desk), 6, violet, paper);
    d.text(250, 241, lang('Total travel against desk position', '总路程随服务台位置的变化'), 'middle', 14, muted);
    return [value('Total', '总路程', dist(desk), 'm'), value('Per trip', '平均每次', dist(desk) / (left + right), 'm'),
      value('Minimum', '最短总路程', Math.min(dist(0), dist(30)), 'm')];
  });

  model('sight', 'What the doorway reveals', '从门洞能看见什么', [
    ['eye', -4, 4, 0.25, 1, 'm', 'Eye offset', '观察点偏移'],
    ['opening', 1, 4, 0.25, 2, 'm', 'Door width', '门洞宽'],
    ['distance', 2, 6, 1, 3, 'm', 'Eye to door', '眼到门距离']
  ], (d, { eye, opening, distance }) => {
    const projected = edge => eye + (edge - eye) * (distance + 4) / distance;
    const left = projected(-opening / 2), right = projected(opening / 2);
    const x = offset => 250 + 16 * offset, y = 126 + 16 * distance;
    d.header(lang('Display wall · 10 m', '展墙 · 10 m'), lang('Plan', '平面'));
    d.path('M' + x(eye) + ' ' + y + 'L' + x(left) + ' 62H' + x(right) + 'Z', gold, 1.4, gold, 0.13);
    d.line(x(-5), 62, x(5), 62, muted, 7);
    if (left < 5 && right > -5) d.line(x(Math.max(-5, left)), 62, x(Math.min(5, right)), 62, green, 8);
    for (const t of [-1, 1]) {
      d.line(x(7 * t), 126, x(t * opening / 2), 126, ink, 6);
      d.dot(x(t * opening / 2), 126, 3.6, coral);
    }
    d.text(250, 104, unit(opening, 'm'), 'middle', 15, muted);
    d.dot(x(eye), y, 6, blue);
    d.text(x(eye), y + 18, lang('Eye', '观察点'), 'middle', 15);
    return [value('Projected width', '投影宽度', right - left, 'm'),
      value('Visible display', '可见展墙', Math.max(0, Math.min(5, right) - Math.max(-5, left)), 'm')];
  });

  // Load paths ---------------------------------------------------------------
  model('strip', 'From floor to line load', '楼面荷载如何分给梁', [
    ['left', 2, 6, 0.5, 4, 'm', 'Left bay', '左跨'],
    ['right', 2, 6, 0.5, 6, 'm', 'Right bay', '右跨'],
    ['pressure', 1, 8, 0.5, 3, 'kPa', 'Area load', '面荷载']
  ], (d, { left, right, pressure }) => {
    const w = (left + right) / 2, s = 30, x = 250 + s * (left - right) / 2;
    const a = x - s * left, b = x + s * right;
    d.header(lang('Floor plan', '楼面平面'), lang('Beam length 5 m', '梁长 5 m'));
    d.box(a, 45, b - a, 150, axis, 0.09, muted);
    d.box(x - s * left / 2, 45, s * w, 150, blue, 0.18, 'none');
    for (const X of [a, x, b]) {
      d.line(X, 45, X, 195, X === x ? blue : ink, 5);
      for (const y of [45, 195]) d.dot(X, y, 5);
    }
    for (const X of [(a + x) / 2, (x + b) / 2]) {
      d.line(X, 40, X, 202, muted, 1.5, '5 4');
      for (const y of [75, 120, 165]) d.arrow(X, y, x - Math.sign(x - X) * 6, y, blue, 1.6);
    }
    d.dim(a, x, 215, unit(left, 'm')); d.dim(x, b, 215, unit(right, 'm'));
    return [value('Tributary width', '分担宽度', w, 'm'), value('Line load', '线荷载', pressure * w, 'kN/m'),
      value('Middle beam', '中梁总荷载', pressure * w * 5, 'kN')];
  });

  model('reaction', 'A moving point load', '移动集中力', [
    ['span', 4, 12, 1, 8, 'm', 'Span', '跨度'],
    ['load', 2, 24, 1, 12, 'kN', 'Point load', '集中力'],
    ['position', 0, 100, 5, 25, '%', 'From left', '距左端占比']
  ], (d, { span, load, position }) => {
    const f = position / 100, x = 60 + f * 380;
    const a = load * (1 - f), b = load * f, max = a * f * span;
    d.header(lang('Point load', '集中力') + '  ' + unit(load, 'kN'), lang('Span', '跨度') + '  ' + unit(span, 'm'));
    d.line(60, 80, 440, 80, ink, 5);
    d.arrow(x, 32, x, 76);
    for (const [X, r] of [[60, a], [440, b]]) {
      d.support(X, 83, X === 440);
      d.arrow(X, 109 + 1.8 * r, X, 109, blue);
      d.text(X + (X === 60 ? 22 : -22), 123, unit(r, 'kN'), X === 60 ? 'start' : 'end');
    }
    const y = 225 - max * 0.88;
    d.line(60, 225, 440, 225, axis, 1.4);
    d.line(x, 83, x, y, axis, 1, '4 5');
    d.path('M60 225L' + x + ' ' + y + 'L440 225', violet, 2.5, violet, 0.12);
    d.text(250, 242, lang('Bending moment', '弯矩图') + ' · ' + unit(max, 'kN·m'), 'middle', 15);
    return [value('Left', '左端', a, 'kN'), value('Right', '右端', b, 'kN'),
      value('Peak moment', '最大弯矩', max, 'kN·m')];
  });

  model('truss', 'A shallow triangle', '低矮的三角桁架', [
    ['rise', 0.5, 5, 0.25, 3, 'm', 'Rise', '矢高'],
    ['load', 2, 30, 1, 12, 'kN', 'Apex load', '顶点荷载']
  ], (d, { rise, load }) => {
    const h = 199 - rise * 29, axial = load * Math.hypot(4, rise) / (2 * rise), tie = load * 2 / rise;
    d.header(lang('Compression', '受压') + ' · ' + unit(axial, 'kN'), lang('Tension', '受拉') + ' · ' + unit(tie, 'kN'));
    d.line(134, 199, 366, 199, blue, 5);
    d.path('M134 199L250 ' + h + 'L366 199', coral, 4.5);
    d.arrow(250, Math.max(26, h - 40), 250, h - 6);
    d.text(269, Math.max(43, h - 25), unit(load, 'kN'), 'start', 15);
    for (const x of [134, 366]) {
      d.support(x, 200, x === 366);
      d.dot(x, 199, 4.3, paper, ink);
      d.arrow(x + (x - 250) * 0.2, 225, x + (x - 250) * 0.2, 201, green);
    }
    d.dot(250, h, 4.3, paper, ink);
    d.line(380, h, 380, 199, muted, 1.2);
    d.line(259, h, 385, h, axis, 1, '4 4');
    d.text(388, (h + 199) / 2, unit(rise, 'm'), 'start');
    d.dim(134, 366, 226, '8 m');
    return [value('Each rafter', '每根上弦', axial, 'kN'), value('Tie', '下弦', tie, 'kN'),
      value('Each reaction', '每端反力', load / 2, 'kN')];
  });

  // Structural members ------------------------------------------------------
  model('tension', 'A stretching tie', '拉杆伸长', [
    ['load', 5, 60, 5, 20, 'kN', 'Pull', '拉力'],
    ['length', 1, 5, 0.5, 3, 'm', 'Length', '长度'],
    ['area', 200, 1000, 50, 500, 'mm²', 'Area', '截面积']
  ], (d, { load, length, area }) => {
    const sigma = 1000 * load / area, strain = sigma / 200000, extension = strain * length * 1000;
    const w = 52 * length, t = Math.sqrt(area), shift = 52 * extension * 0.2;
    d.header('E = 200 GPa', lang('Extension ×200', '伸长放大 200 倍'));
    d.box(52, 48, 12, 146, muted, 0.28, ink);
    for (const y of [83, 158]) {
      const a = y === 83 ? 0 : shift;
      d.box(64, y - t / 2, w + a, t, a ? blue : muted, 0.2, a ? blue : ink, 2);
      for (const i of range(4)) d.line(64 + i * (w + a) / 4, y - t / 2, 64 + i * (w + a) / 4, y + t / 2, muted, 1);
    }
    d.line(64 + w, 53, 64 + w, 193, axis, 1.5, '5 4');
    d.arrow(64 + w + shift, 158, 64 + w + shift + 46, 158);
    d.text(64 + w + shift + 25, 128, unit(load, 'kN'), 'middle', 15);
    d.dim(64, 64 + w, 215, unit(length, 'm'));
    return [value('Stress', '应力', sigma, 'MPa'), value('Strain', '应变', strain * 1e6, 'με'), value('Extension', '伸长', extension, 'mm', 4)];
  });

  model('bending', 'A rectangle in bending', '矩形截面受弯', [
    ['width', 80, 240, 10, 120, 'mm', 'Breadth', '宽度'],
    ['depth', 100, 400, 10, 240, 'mm', 'Depth', '高度'],
    ['moment', 1, 12, 1, 6, 'kN·m', 'Moment', '弯矩']
  ], (d, { width, depth, moment }) => {
    const I = width * depth ** 3 / 12, stress = moment * 1e6 * depth / (2 * I);
    const w = width * 0.49, h = depth * 0.49, a = 137 - w / 2, y = 136 - h / 2;
    d.header(lang('Section', '截面') + ' · mm', lang('Edge stresses', '边缘应力') + ' · MPa');
    d.box(a, y, w, h / 2, coral, 0.2, coral, 1);
    d.box(a, 136, w, h / 2, blue, 0.2, blue, 1);
    d.box(a, y, w, h, 'none', 1, ink, 2);
    d.line(42, 136, 455, 136, muted, 1.5, '5 4');
    d.text(137, 136, num(width) + ' × ' + num(depth), 'middle', 15);
    const x = 348, edge = 92 * stress / (stress + 5);
    d.line(x, y, x, y + h, ink, 2);
    d.path('M348 136L' + (x - edge) + ' ' + y + 'H348Z', coral, 2, coral, 0.2);
    d.path('M348 136L' + (x + edge) + ' ' + (y + h) + 'H348Z', blue, 2, blue, 0.2);
    d.text(358, y + 6, num(-stress), 'start');
    d.text(338, y + h - 6, '+' + num(stress), 'end');
    return [value('I', '截面惯性矩', num(I / 1e6, 3) + ' × 10⁶ mm⁴'),
      value('Compression', '受压', -stress, 'MPa'), value('Tension', '受拉', stress, 'MPa')];
  });

  model('sag', 'How far does the beam sag?', '梁会下挠多少', [
    ['span', 3, 9, 0.5, 6, 'm', 'Span', '跨度'],
    ['load', 5, 30, 5, 15, 'kN', 'Centre load', '跨中荷载'],
    ['ei', 5, 30, 1, 15, 'MN·m²', 'Stiffness EI', '抗弯刚度']
  ], (d, { span, load, ei }) => {
    const deflection = L => load * L ** 3 / (48 * ei);
    const k = 44, delta = deflection(span);
    const magnification = Math.max(1, Math.min(50, Math.floor(600 / delta)));
    const y = t => 90 + delta / 1000 * magnification * k * t * (3 - 4 * t ** 2);
    const a = 250 - span * k / 2, b = 500 - a;
    d.header(lang('Deflection ×', '挠度放大 ×') + magnification, unit(load, 'kN'));
    d.line(a, 90, b, 90, axis, 2, '6 5');
    d.arrow(250, 39, 250, 85);
    d.path(range(61).map(i => (i ? ' L' : 'M') + (a + (b - a) * i / 60) + ' ' + y(Math.min(i, 60 - i) / 60)).join(''), blue, 3.6);
    d.support(a, 92); d.support(b, 92, true);
    d.dim(a, b, 123, unit(span, 'm'));
    const ref = deflection(6), s = 298 / Math.max(ref, delta);
    for (const [y0, v, l, col] of [[180, delta, unit(span, 'm'), blue], [218, ref, '6 m', muted]]) {
      d.text(77, y0, l, 'end', 15);
      d.box(88, y0 - 9, v * s, 18, col, 0.56, col, 1);
      d.text(99 + v * s, y0, unit(v, 'mm', 3), 'start', 14);
    }
    return [value('Midspan', '跨中', delta, 'mm', 3), value('Relative to 6 m', '与 6 m 梁比', delta / ref, '×', 3)];
  });

  // Ground and foundations --------------------------------------------------
  model('overburden', 'Water in the soil', '土中的水', [
    ['depth', 1, 10, 0.5, 6, 'm', 'Point depth', '测点深度'],
    ['table', 0, 10, 0.5, 2, 'm', 'Water depth', '水位埋深']
  ], (d, { depth, table }) => {
    // Teaching values in kN/m³. Ignore suction in the unsaturated layer.
    const total = z => 18 * Math.min(z, table) + 20 * Math.max(0, z - table);
    const water = z => 10 * Math.max(0, z - table), effective = z => total(z) - water(z);
    const y = z => 45 + 17 * z, x = p => 205 + 1.24 * p;
    d.header(lang('Depth', '深度') + ' · m', lang('Stress', '应力') + ' · kPa');
    d.box(46, 45, 119, 170, gold, 0.12, muted, 1);
    d.box(46, y(table), 119, y(10) - y(table), blue, 0.21, 'none');
    d.line(46, y(table), 165, y(table), blue, 2.5);
    d.line(46, 45, 165, 45, ink, 3);
    for (const z of [0, 2, 4, 6, 8, 10]) {
      d.text(36, y(z), num(z), 'end', 14, muted);
      d.line(x(0), y(z), x(200), y(z), grid, 1.2);
    }
    for (const p of [0, 100, 200]) {
      d.line(x(p), y(0), x(p), y(10), axis, 1.2, '4 4');
      d.text(x(p), 232, num(p), 'middle', 14, muted);
    }
    d.line(46, y(depth), 455, y(depth), ink, 1.6, '6 3');
    d.dot(106, y(depth), 5, ink);
    for (const [f, c] of [[total, muted], [water, blue], [effective, coral]]) {
      d.path([0, table, 10].map((z, i) => (i ? 'L' : 'M') + x(f(z)) + ' ' + y(z)).join(' '), c, 2.6);
      d.dot(x(f(depth)), y(depth), 5, c, paper);
    }
    d.text(82, 233, 'γ = 18 / 20', 'middle', 14, muted);
    return [value('Total σ', '总应力 σ', total(depth), 'kPa'), value('Water u', '孔压 u', water(depth), 'kPa'),
      value('Effective σ′', '有效应力 σ′', effective(depth), 'kPa')];
  });

  model('footing', 'Load across a footing', '基础底面的荷载', [
    ['width', 2, 5, 0.5, 3, 'm', 'Base width', '基底宽'],
    ['force', 300, 900, 50, 600, 'kN', 'Resultant', '合力'],
    ['ecc', -1, 1, 0.1, 0, '', 'Offset ÷ (B/6)', '偏心距比值']
  ], (d, { width, force, ecc }) => {
    const mean = force / (width * 2), left = mean * (1 - ecc), right = mean * (1 + ecc);
    const a = 250 - width * 39, b = 500 - a, x = 250 + ecc * (b - a) / 6;
    const y = q => 130 + 0.19 * q;
    d.header(lang('Base length 2 m', '基底长 2 m'), 'e = ' + unit(ecc * width / 6, 'm', 3));
    d.line(250, 40, 250, 225, axis, 1.5, '4 4');
    d.box(a, 91, b - a, 24, muted, 0.18, ink, 2.4);
    d.box(250 - (b - a) / 6, 91, (b - a) / 3, 24, green, 0.35, green);
    d.arrow(x, 39, x, 88);
    d.text(x + 13, 58, unit(force, 'kN'), 'start', 15);
    d.path('M' + a + ' 130L' + a + ' ' + y(left) + 'L' + b + ' ' + y(right) + 'V130Z', blue, 2, blue, 0.14);
    for (const i of range(7)) {
      const X = a + (b - a) * i / 6;
      d.line(X, 130, X, y(left + (right - left) * i / 6), blue, 1.1);
    }
    d.text(a, y(left) + 15, unit(left, 'kPa'), 'middle', 14);
    d.text(b, y(right) + 15, unit(right, 'kPa'), 'middle', 14);
    d.dim(a, b, 226, 'B = ' + unit(width, 'm'));
    return [value('Left edge', '左缘', left, 'kPa'), value('Mean', '平均', mean, 'kPa'), value('Right edge', '右缘', right, 'kPa')];
  });

  model('settlement', 'Two compressible layers', '两个可压缩土层', [
    ['stress', 10, 80, 5, 40, 'kPa', 'Added stress', '附加应力'],
    ['thick', 1, 5, 0.5, 2, 'm', 'Upper layer', '上层厚度'],
    ['modulus', 4, 20, 1, 8, 'MPa', 'Upper modulus', '上层压缩模量']
  ], (d, { stress, thick, modulus }) => {
    // Total compression is measured at the surface relative to a fixed base.
    const upper = stress * thick / modulus, lower = stress * 3 / 12;
    const y = 227 - 3 * 19, initial = y - thick * 19;
    const changed = initial + (upper + lower) * 19 / 100;
    d.header(lang('Before loading', '加载前'), lang('Compression ×10', '压缩放大 10 倍'));
    for (const [a, top, mid] of [[63, initial, y], [291, changed, y + lower * 19 / 100]]) {
      d.box(a, top, 146, mid - top, gold, 0.27, muted);
      d.box(a, mid, 146, 227 - mid, violet, 0.19, muted);
      d.text(a + 73, (mid + top) / 2, a < 100 ? unit(thick, 'm') : unit(upper, 'mm', 3), 'middle', 15);
      d.text(a + 73, (mid + 227) / 2, a < 100 ? '3 m' : unit(lower, 'mm', 3), 'middle', 15);
    }
    d.line(45, 228, 455, 228, ink, 4);
    for (const level of [initial, y]) d.line(209, level, 450, level, muted, 1.3, '4 4');
    for (const i of range(5)) d.arrow(305 + i * 29, changed - 36, 305 + i * 29, changed - 3);
    return [value('Upper', '上层', upper, 'mm', 3), value('Lower', '下层', lower, 'mm', 3),
      value('Settlement', '总沉降', upper + lower, 'mm', 3)];
  });

  // Urban water --------------------------------------------------------------
  model('runoff', 'A storm over a block', '街区上空的一场雨', [
    ['rain', 5, 80, 5, 30, 'mm', 'Rain depth', '降雨量'],
    ['roof', 0, 100, 5, 60, '%', 'Roof share', '屋面占比']
  ], (d, { rain, roof }) => {
    const hard = roof / 100, roofFlow = rain * hard * 0.9, gardenFlow = rain * (1 - hard) * 0.3;
    const total = roofFlow + gardenFlow, x = 46 + 408 * hard;
    d.header(lang('1,000 m² block', '地块 1000 m²'), unit(rain, 'mm'));
    for (const i of range(17)) d.line(55 + 24 * i, 45, 61 + 24 * i, 50 + 0.31 * rain, blue, 1.8);
    d.box(46, 84, x - 46, 67, violet, 0.16, ink);
    d.box(x, 84, 454 - x, 67, green, 0.19, ink);
    if (hard >= 0.2) d.text((46 + x) / 2, 117, lang('Roof', '屋顶'), 'middle', 15);
    if (hard <= 0.8) d.text((454 + x) / 2, 117, lang('Garden', '绿地'), 'middle', 15);
    d.text(46, 179, lang('Runoff', '径流') + '  ' + unit(total, 'm³'), 'start', 15);
    d.text(454, 179, lang('Remainder', '余量') + '  ' + unit(rain - total, 'm³'), 'end', 15);
    d.box(46, 197, 408, 28, muted, 0.06, axis);
    d.box(46, 197, 408 * roofFlow / rain, 28, violet, 0.78, 'none');
    d.box(46 + 408 * roofFlow / rain, 197, 408 * gardenFlow / rain, 28, green, 0.78, 'none');
    return [value('From roof', '屋顶径流', roofFlow, 'm³'), value('From garden', '绿地径流', gardenFlow, 'm³'),
      value('Total runoff', '总径流', total, 'm³'), value('Fraction', '径流占比', 100 * total / rain, '%')];
  });

  model('continuity', 'One flow, two pipes', '同一流量，两种管径', [
    ['flow', 5, 50, 5, 20, 'L/s', 'Flow', '流量'],
    ['d1', 100, 300, 10, 200, 'mm', 'Diameter A', '甲管直径'],
    ['d2', 100, 300, 10, 100, 'mm', 'Diameter B', '乙管直径']
  ], (d, { flow, d1, d2 }) => {
    const velocity = D => 4000 * flow / (Math.PI * D * D), R = D => D * 0.225;
    const a = R(d1), b = R(d2), u = velocity(d1), v = velocity(d2);
    d.header(lang('A · ', '甲 · ') + unit(d1, 'mm'), lang('B · ', '乙 · ') + unit(d2, 'mm'));
    const edge = s => 'M26 ' + (125 + a * s) + 'H210L290 ' + (125 + b * s) + 'H474';
    d.path(edge(-1) + 'V' + (125 + b) + 'H290L210 ' + (125 + a) + 'H26Z', 'none', 0, blue, 0.13);
    for (const side of [-1, 1]) d.path(edge(side), ink, 3);
    for (const [x, speed, r] of [[111, u, a], [382, v, b]]) {
      const len = speed * 138 / Math.max(u, v);
      for (const sign of [-0.56, 0, 0.56]) d.arrow(x - len / 2, 125 + r * sign, x + len / 2, 125 + r * sign, blue);
      d.text(x, 217, unit(speed, 'm/s', 3));
    }
    d.text(250, 240, lang('Relative mean velocities', '平均流速的相对大小'), 'middle', 14, muted);
    return [value('Mean A', '甲管流速', u, 'm/s', 3), value('Mean B', '乙管流速', v, 'm/s', 3),
      value('B / A', '乙 / 甲', v / u, '×', 3)];
  });

  model('storage', 'The storm tank ledger', '调蓄池的水量账', [
    ['capacity', 5, 40, 1, 20, 'm³', 'Capacity', '容量'],
    ['release', 0, 10, 1, 4, 'm³', 'Per step', '每步可排量'],
    ['step', 0, 6, 1, 4, '', 'Interval', '时段']
  ], (d, { capacity, release, step }) => {
    const inflows = [3, 9, 15, 12, 6, 0];
    let store = 0, spill = 0, drained = 0;
    d.header(lang('Inflow · m³ per interval', '入流 · 每时段 m³'), lang('Tank', '水池') + ' · ' + unit(capacity, 'm³'));
    inflows.forEach((q, i) => {
      if (i < step) {
        const available = store + q;
        const sent = Math.min(release, available);
        drained += sent;
        spill += Math.max(available - sent - capacity, 0);
        store = Math.min(capacity, available - sent);
      }
      const x = 32 + i * 41, h = q * 8;
      d.box(x, 198 - h, 29, h, i < step ? blue : muted, i < step ? 0.52 : 0.1, i + 1 === step ? ink : axis);
      d.text(x + 14.5, 183 - h, num(q), 'middle', 14);
      d.text(x + 14.5, 215, i + 1, 'middle', 14, muted);
    });
    d.line(25, 198, 275, 198, muted);
    d.box(326, 198 - store * 3.7, 126, store * 3.7, blue, 0.45, blue, 1);
    d.path('M326 ' + (198 - capacity * 3.7) + 'V198H452V' + (198 - capacity * 3.7), ink, 3);
    d.line(313, 198 - capacity * 3.7, 465, 198 - capacity * 3.7, coral, 1.8, '4 4');
    d.text(389, 218, unit(store, 'm³'));
    return [value('Elapsed', '时间', step * 10, 'min'), value('Stored', '池中蓄水', store, 'm³'),
      value('Released', '累计排放', drained, 'm³'), value('Spilled', '累计溢流', spill, 'm³')];
  });

  // Building envelope -------------------------------------------------------
  model('shade', 'A sunshade in section', '挑檐遮阳剖面', [
    ['angle', 10, 80, 5, 45, '°', 'Sun altitude', '太阳高度角'],
    ['depth', 0, 2, 0.1, 1, 'm', 'Projection', '挑出长度'],
    ['gap', 0, 1, 0.1, 0.2, 'm', 'Gap to head', '距窗顶']
  ], (d, { angle, depth, gap }) => {
    const slope = Math.tan(angle * Math.PI / 180);
    const shadow = clamp(depth * slope - gap, 0, 2), tip = 310 - 74 * depth, y = 102 - gap * 74;
    const hit = y + 74 * depth * slope;
    const endX = Math.min(310, tip + (250 - y) / slope), startX = Math.max(16, tip - (y - 12) / slope);
    d.box(310, 18, 30, 84, muted, 0.16, ink, 2);
    d.box(310, 102, 6, 148, gold, 0.42, gold, 1.5);
    if (shadow > 0) d.box(310, 102, 6, 74 * shadow, blue, 0.85, blue, 1.5);
    d.path('M' + tip + ' ' + y + 'H310V' + Math.min(250, hit) + 'H' + endX + 'Z', 'none', 0, blue, 0.09);
    d.line(tip, y, 310, y, ink, 6);
    d.line(startX, y - (tip - startX) * slope, endX, Math.min(250, hit), gold, 2.5);
    d.dot(tip, y, 4.5, ink);
    if (hit <= 250) d.dot(310, hit, 4.5, coral);
    d.text(24, 181, lang('Sun altitude', '太阳高度角'), 'start', 15, muted);
    d.line(27, 229, 111, 229, muted, 1.6);
    const r = 51, a = angle * Math.PI / 180;
    d.line(27, 229, 27 + r * Math.cos(a), 229 - r * Math.sin(a), gold, 3);
    d.text(117, 220, angle + '°', 'start', 15);
    d.text(349, 128, lang('Shade', '遮蔽'), 'start', 15, muted);
    d.text(349, 150, unit(shadow, 'm'), 'start');
    d.text(349, 193, lang('Direct sun', '直射'), 'start', 15, muted);
    d.text(349, 215, unit(2 - shadow, 'm'), 'start');
    return [value('Fall to wall', '到墙面时下降', depth * slope, 'm'),
      value('Shaded height', '遮蔽高度', shadow, 'm'), value('Shaded share', '遮蔽率', shadow * 50, '%')];
  });

  model('sky', 'A slice of visible sky', '一线天空', [
    ['distance', 1, 6, 0.5, 3, 'm', 'From window', '距窗'],
    ['height', 2, 12, 0.5, 5, 'm', 'Neighbour', '对面楼高'],
    ['street', 4, 14, 1, 9, 'm', 'Street', '街宽']
  ], (d, { distance, height, street }) => {
    const slope = 2 / distance, roofSlope = (height - 1) / (distance + street);
    const toDegrees = 180 / Math.PI;
    const angle = Math.atan(slope) * toDegrees, horizon = Math.atan(roofSlope) * toDegrees;
    const eye = 41, base = 224, y = base - 16, wall = eye + 16 * distance, next = wall + 16 * street;
    const roof = base - 16 * height, top = Math.max(16, roof);
    const ray = (m, stroke, dash) => {
      const end = Math.min(next, eye + (y - 12) / m);
      d.line(eye, y, end, y - (end - eye) * m, stroke, 2, dash);
    };
    d.line(18, base, 482, base, ink, 3);
    d.box(next, top, 67, base - top, muted, 0.2, ink);
    d.line(wall, 40, wall, base - 48, ink, 6);
    d.line(wall, base - 16, wall, base, ink, 6);
    d.line(wall, base - 48, wall, base - 16, blue, 2);
    if (horizon < angle) {
      const reach = Math.min(next - eye, (y - 12) / slope);
      d.path('M' + eye + ' ' + y + 'l' + reach + ' ' + (-slope * reach) +
        'V' + (y - reach * roofSlope) + 'Z', 'none', 0, gold, 0.24);
    }
    ray(slope, blue, ''); ray(roofSlope, coral, '6 4');
    d.dot(eye, y, 5); d.dot(next, roof, 4, coral);
    d.text(476, 25, lang('Window head 3 m', '窗顶 3 m'), 'end', 15, muted);
    d.text(476, 48, lang('Eye 1 m', '观察点高 1 m'), 'end', 15, muted);
    d.text((wall + next) / 2, 240, unit(street, 'm'), 'middle', 15);
    return [value('Window head', '窗顶仰角', angle, '°'), value('Roof', '屋面仰角', horizon, '°'),
      value('Visible sky', '可见天空夹角', Math.max(0, angle - horizon), '°')];
  });

  model('wall', 'A temperature section', '墙体温度剖面', [
    ['thick', 0, 160, 10, 80, 'mm', 'Insulation', '保温层厚度'],
    ['outside', -5, 15, 1, 5, '°C', 'Outside', '室外温度'],
    ['area', 5, 30, 1, 12, 'm²', 'Wall area', '墙面积']
  ], (d, { thick, outside, area }) => {
    // From inside to outside. Surface heat transfer is represented by two film
    // resistances in m² K/W. The two solid layers are drawn to a common scale.
    const R = [0.13, 0.2 / 0.8, thick / 1000 / 0.04, 0.04];
    const total = R.reduce((a, v) => a + v, 0), flux = (20 - outside) / total;
    const x = [36, 86, 266, 266 + 0.9 * thick, 316 + 0.9 * thick];
    const y = T => 50 + 6 * (20 - T);
    d.header(lang('Inside · 20 °C', '室内 · 20 °C'), lang('Outside · ', '室外 · ') + unit(outside, '°C'));
    d.box(x[1], 38, 180, 176, muted, 0.14, axis);
    if (thick) d.box(x[2], 38, 0.9 * thick, 176, gold, 0.17, axis);
    let T = 20;
    for (const [i, r] of R.entries()) {
      const t = T - flux * r;
      d.line(x[i], y(T), x[i + 1], y(t), i === 0 || i === 3 ? muted : coral, 2.8, i === 0 || i === 3 ? '5 4' : '');
      d.dot(x[i], y(T), 4, ink);
      T = t;
    }
    d.dot(x[4], y(T), 4, ink);
    const interfaceT = 20 - flux * (R[0] + R[1]);
    d.text(x[2] - 8, y(interfaceT) + 18, unit(interfaceT, '°C'), 'end', 15);
    d.text(176, 236, lang('Masonry', '砌体') + ' 200 mm', 'middle', 15);
    if (thick) d.text(Math.max(330, (x[2] + x[3]) / 2), 236, unit(thick, 'mm'), 'middle', 15);
    return [value('Total R', '总热阻', total, 'm²·K/W'), value('Heat flux', '热流密度', flux, 'W/m²', 3),
      value('Heat transfer', '传热率', flux * area, 'W'), value('Interface', '交界温度', interfaceT, '°C')];
  });

  // Streets and transit -----------------------------------------------------
  model('street', 'Sharing the street', '街道空间分配', [
    ['walk', 2, 5, 0.5, 3, 'm', 'Each footway', '单侧人行道'],
    ['plant', 0, 3, 0.5, 2, 'm', 'Each verge', '单侧绿化带'],
    ['lanes', 2, 4, 1, 3, '', 'Lanes', '车道数']
  ], (d, { walk, plant, lanes }) => {
    const side = walk + plant, width = 24 - 2 * side, lane = width / lanes;
    const X = m => 34 + 18 * m;
    d.header(lang('Cross-section', '横断面'), lang('24 m boundary to boundary', '红线宽 24 m'));
    d.box(X(0), 172, 432, 20, axis, 0.17, ink);
    d.box(X(side), 165, 18 * width, 15, muted, 0.25, ink);
    for (const i of [0, 1]) {
      const a = i ? 24 - walk : 0, b = i ? 24 - side : walk;
      d.box(X(a), 160, 18 * walk, 20, blue, 0.17, blue);
      d.line(X(a + walk / 2), 160, X(a + walk / 2), 136, muted, 2.6);
      d.dot(X(a + walk / 2), 131, 4, muted);
      if (plant) {
        d.box(X(b), 160, 18 * plant, 20, green, 0.25, green);
        d.line(X(b + plant / 2), 160, X(b + plant / 2), 93, ink, 4);
        d.dot(X(b + plant / 2), 89, 22, green, paper);
      }
    }
    for (const i of range(lanes)) {
      const a = side + i * lane;
      d.line(X(a), 156, X(a), 173, ink, 2);
      d.dim(X(a), X(a + lane), 199, num(lane));
    }
    d.line(X(24 - side), 156, X(24 - side), 173, ink, 2);
    d.text(250, 240, lang('Lane widths · m', '车道宽度 · m'), 'middle', 14, muted);
    return [value('Footways', '人行道', 2 * walk, 'm'), value('Planting', '绿化带', 2 * plant, 'm'),
      value('Carriageway', '车行道', width, 'm'), value('Each lane', '每车道', lane, 'm')];
  });

  model('headway', 'The cost of an uneven timetable', '发车不均的代价', [
    ['first', 1, 19, 1, 6, 'min', 'First gap', '首段间隔'],
    ['minute', 0, 19, 1, 3, 'min', 'Arrival', '到站时刻']
  ], (d, { first, minute }) => {
    const second = 20 - first, expected = (first ** 2 + second ** 2) / 40;
    const wait = minute === 0 || minute === first ? 0 : minute < first ? first - minute : 20 - minute;
    const x = t => 46 + t * 20.4, y = t => 200 - 8 * t;
    d.header(lang('Wait · min', '等待 · 分钟'), lang('Arrival time →', '到站时刻 →'));
    for (const i of [5, 10, 15]) {
      d.line(x(0), y(i), x(20), y(i), grid, 1.3);
      d.text(36, y(i), i, 'end', 14, muted);
    }
    for (const [a, b, c] of [[0, first, blue], [first, 20, violet]]) {
      d.path('M' + x(a) + ' 200V' + y(b - a) + 'L' + x(b) + ' 200Z', c, 2, c, 0.13);
      d.dot(x(a), y(b - a), 3.4, paper, c);
    }
    for (const t of [0, first, 20]) {
      d.dot(x(t), 200, 4, ink);
      d.text(x(t), t === first ? 235 : 219, t, 'middle', 15);
    }
    d.line(46, y(expected), 454, y(expected), green, 2, '5 4');
    d.line(x(minute), 200, x(minute), y(wait), coral, 2.6);
    d.dot(x(minute), y(wait), 5.5, coral, paper);
    return [value('Gaps', '间隔', num(first) + ' + ' + unit(second, 'min')), value('Your wait', '本次等待', wait, 'min'),
      value('Mean wait', '平均等待', expected, 'min'), value('Extra over regular', '较均匀发车多等', expected - 5, 'min')];
  });

  model('walk', 'How far along the grid?', '沿路网能走多远', [
    ['budget', 2, 10, 1, 5, 'min', 'Time', '时间'],
    ['speed', 50, 100, 10, 80, 'm/min', 'Speed', '步速'],
    ['bridge', 0, 1, 1, 0, '', 'Extra bridge', '增设桥梁']
  ], (d, { budget, speed, bridge }) => {
    // Nine columns and five rows at 100 m centres. The river runs between
    // columns 3 and 4. In an unweighted grid a breadth-first search is exact.
    const xs = range(9), ys = range(5), X = col => 83 + 42 * col, Y = row => 55 + 42 * row;
    const neighbours = (col, row, second) => [[col - 1, row], [col + 1, row], [col, row - 1], [col, row + 1]]
      .filter(([i, j]) => i >= 0 && i < 9 && j >= 0 && j < 5 &&
        !(Math.min(i, col) === 3 && i !== col && row !== 0 && !(second && row === 3)));
    function reachable(second) {
      const steps = new Map([['2,3', 0]]), q = [[2, 3]];
      for (let k = 0; k < q.length; k++) {
        const [col, row] = q[k], n = steps.get(q[k].join(',')) + 1;
        if (n * 100 > speed * budget) continue;
        for (const pair of neighbours(col, row, second)) {
          const key = pair.join(',');
          if (!steps.has(key)) { steps.set(key, n); q.push(pair); }
        }
      }
      return steps;
    }
    const before = reachable(false), after = bridge ? reachable(true) : before;
    d.header(lang('100 m per block', '每段 100 m'), lang('S · station', 'S · 车站'));
    d.box(X(3) + 10, 30, 22, 218, blue, 0.19, 'none');
    for (const col of xs) for (const row of ys) {
      const k = [col, row].join(',');
      for (const [i, j] of neighbours(col, row, bridge)) {
        if (i < col || j < row) continue;
        const on = after.has(k) && after.has([i, j].join(','));
        d.line(X(col), Y(row), X(i), Y(j), on ? green : axis, i === 4 && col === 3 ? 6 : 2.4);
      }
    }
    for (const col of xs) for (const row of ys) {
      const k = [col, row].join(',');
      d.dot(X(col), Y(row), after.has(k) ? 6 : 4, before.has(k) ? green : after.has(k) ? coral : paper,
        after.has(k) ? paper : axis);
    }
    d.text(X(2), Y(3), 'S', 'middle', 20);
    return [value('Reach', '路程上限', speed * budget, 'm'), value('Junctions incl. S', '含车站的路口数', after.size),
      value('Added by bridge', '桥带来的新增数', after.size - before.size)];
  });

  // Market hall studio ------------------------------------------------------
  model('mass', 'A market and an annex', '市场与附楼', [
    ['width', 4, 12, 1, 8, 'm', 'Wing width', '附楼宽度'],
    ['floors', 1, 4, 1, 2, '', 'Storeys', '层数']
  ], (d, { width, floors }) => {
    // 40 × 25 m site. Hall 20 × 12 m. Annex width × 10 m per storey.
    const cover = 240 + width * 10, floor = 240 + width * 10 * floors;
    d.header(lang('Site plan · 1,000 m²', '场地平面 · 1000 m²'), lang('Annex section', '附楼剖面'));
    d.box(23, 45, 280, 175, green, 0.09, muted, 1.6);
    d.box(44, 87, 140, 84, violet, 0.15, violet, 2);
    d.text(114, 119, lang('Hall', '大厅'));
    d.text(114, 140, '20 × 12 m', 'middle', 14);
    d.box(205, 94, width * 7, 70, blue, 0.21, blue, 2);
    d.dim(205, 205 + width * 7, 178, unit(width, 'm'));
    d.line(329, 220, 481, 220, ink, 2.4);
    for (const i of range(floors)) {
      d.box(405 - width * 5, 185 - 35 * i, width * 10, 35, blue, 0.16, blue, 2);
      d.text(405, 202 - i * 35, i + 1, 'middle', 15);
    }
    d.dim(23, 303, 229, '40 m');
    return [value('Footprint', '基底面积', cover, 'm²'), value('Coverage', '建筑密度', cover / 10, '%'),
      value('Floor area', '总建筑面积', floor, 'm²'), value('FAR', '容积率', floor / 1000), value('Open', '余地', 1000 - cover, 'm²')];
  });

  model('carbon', 'Reusing the shell', '利用既有外壳', [
    ['retain', 0, 100, 5, 75, '%', 'Hall retained', '大厅保留率'],
    ['repair', 50, 500, 10, 150, 'kg/m²', 'Repair factor', '修缮因子'],
    ['newbuild', 250, 600, 10, 400, 'kg/m²', 'New factor', '新建因子']
  ], (d, { retain, repair, newbuild }) => {
    const kept = 2.4 * retain;
    const repairs = kept * repair / 1000, extension = (400 - kept) * newbuild / 1000;
    const renewal = 400 * newbuild / 1000, partial = repairs + extension;
    const scale = 389 / Math.max(renewal, partial);
    d.header(lang('Same 400 m² outcome', '同为 400 m²'), 't CO₂e');
    for (const [y, factor, add, name] of [[78, renewal, 0, lang('All new', '全部新建')], [166, extension, repairs, lang('Retain and add', '保留并增建')]]) {
      d.text(40, y - 18, name, 'start', 15, muted);
      d.text(455, y - 18, num(factor + add, 3), 'end');
      d.box(40, y, scale * factor, 27, violet, 0.68, 'none');
      if (add) d.box(40 + scale * factor, y, scale * add, 27, green, 0.7, 'none');
    }
    for (const [x, c, t] of [[59, violet, lang('New work', '新建')], [276, green, lang('Repairs', '修缮')]]) {
      d.box(x, 221, 16, 12, c, 0.68, 'none');
      d.text(x + 25, 228, t, 'start', 15, muted);
    }
    return [value('Kept', '保留', kept, 'm²'), value('Repair + new', '修缮与新建', partial, 't CO₂e', 3),
      value('Avoided', '减排量', renewal - partial, 't CO₂e', 3)];
  });

  model('phasing', 'When can the hall open?', '大厅何时开放', [
    ['survey', 1, 5, 1, 2, 'wk', 'Survey', '调查'],
    ['shell', 2, 12, 1, 8, 'wk', 'Hall', '大厅'],
    ['wing', 2, 12, 1, 6, 'wk', 'Annex', '附楼']
  ], (d, { survey, shell, wing }) => {
    const branch = Math.max(shell, wing);
    const finish = survey + branch + 2, X = t => 127 + 18 * t;
    const rows = [
      [lang('Survey', '调查'), 0, survey, true], [lang('Hall', '大厅'), survey, shell, shell >= wing],
      [lang('Annex', '附楼'), survey, wing, wing >= shell], [lang('Handover', '交付'), survey + branch, 2, true]
    ];
    d.header(lang('Earliest start', '最早开始'), lang('Time · weeks', '时间 · 周'));
    for (const i of range(10)) {
      d.line(X(2 * i), 40, X(2 * i), 217, grid, 1.3);
      d.text(X(2 * i), 234, 2 * i, 'middle', 14, muted);
    }
    for (const [i, [label, start, len, critical]] of rows.entries()) {
      const y = 47 + 46 * i;
      d.text(107, y + 12, label, 'end', 15);
      d.box(X(start), y, len * 18, 24, critical ? coral : blue, 0.29, critical ? coral : blue, 2);
      d.text(X(start + len / 2), y + 12, len, 'middle', 14);
      if (!critical) d.line(X(start + len), y + 12, X(start + branch), y + 12, muted, 2, '4 3');
    }
    d.line(X(finish), 35, X(finish), 216, ink, 1.4, '3 4');
    return [value('Completion', '完工', finish, lang('wk', '周')), value('Hall float', '大厅时差', branch - shell, lang('wk', '周')),
      value('Annex float', '附楼时差', branch - wing, lang('wk', '周'))];
  });
})();
