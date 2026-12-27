/* Shared SVG experiments. The Lab catalogue is the source of the parameter ranges, values
   and translations. Each subject supplies the drawing and the quantities to measure. */
(() => {
  'use strict';
  const { el, zh } = MA;
  let nextControl = 0;
  const tr = s => String(s).split('|')[zh ? 1 : 0] ?? String(s);
  const palette = {
    ink: 'var(--ink)', muted: 'var(--ink-2)', faint: 'var(--rule-2)', paper: 'var(--sheet)',
    blue: 'var(--series-1)', orange: 'var(--series-2)', green: 'var(--series-3)',
    purple: 'var(--series-4)', pink: 'var(--a-discrete)', amber: 'var(--a-applied)',
  };
  const fmt = (n, digits = 2) => (Number(n.toFixed(digits)) || 0).toLocaleString(zh ? 'zh-CN' : 'en-GB',
    { maximumFractionDigits: digits, useGrouping: false });
  const seq = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
  function pen(svg) {
    const { ink, faint } = palette;
    function add(tag, attrs) {
      const shape = el(tag, attrs);
      svg.append(shape);
      return shape;
    }
    const line = (x1, y1, x2, y2, stroke = ink, width = 2, dash = null) =>
      add('line', { x1, y1, x2, y2, stroke, 'stroke-width': width, 'stroke-dasharray': dash });
    const dot = (cx, cy, r, fill = ink, stroke = 'none', width = 2, opacity = 1) =>
      add('circle', { cx, cy, r, fill, stroke, 'stroke-width': width, 'fill-opacity': opacity });
    const rect = (x, y, width, height, fill, rx = 0, opacity = 1, stroke = 'none', sw = 2) =>
      add('rect', { x, y, width, height, fill, rx, 'fill-opacity': opacity, stroke, 'stroke-width': sw });
    const path = (d, stroke = ink, width = 2, fill = 'none', opacity = 1) =>
      add('path', { d, stroke, 'stroke-width': width, fill, 'fill-opacity': opacity });
    const curve = (points, stroke, width = 2.5, fill, opacity) =>
      path('M' + points.map(p => p.join(',')).join('L'), stroke, width, fill, opacity);
    const text = (x, y, s, fill = ink, size = 16, anchor = 'middle') =>
      add('text', { x, y, text: tr(s), 'text-anchor': anchor, 'font-size': size, fill });
    const arrow = (x1, y1, x2, y2, stroke = ink, w = 2.5) => {
      const a = Math.atan2(y2 - y1, x2 - x1), len = Math.min(7 + w, Math.hypot(y2 - y1, x2 - x1) * .42);
      line(x1, y1, x2, y2, stroke, w);
      for (const b of [a - .52, a + .52]) line(x2, y2, x2 - len * Math.cos(b), y2 - len * Math.sin(b), stroke, w);
    };
    // Plot in normalised coordinates, screen-independent. Y increases upwards.
    const chart = (xlabel, ylabel, x = 42, y = 44, width = 396, height = 132) => {
      const X = a => x + a * width, Y = b => y + (1 - b) * height;
      for (let j = 0; j <= 4; j++) line(x, Y(j / 4), X(1), Y(j / 4), faint, 1, j ? '3 5' : null);
      line(x, y, x, Y(0), faint);
      text(x, y - 17, ylabel, ink, 15, 'start');
      text(X(1), Y(0) + 28, xlabel, ink, 15, 'end');
      return { X, Y, plot: (f, c, w = 3) => curve(seq(141, i => [X(i / 140), Y(f(i / 140))]), c, w) };
    };
    return { add, line, dot, rect, path, text, curve, arrow, chart, ...palette };
  }

  MA.diagram = (type, draw, motion = false) => MA.widget(type, (stage, cfg) => {
    const spec = MA.data('ma-diagrams')[type];
    const label = zh ? spec.zh : spec.title;
    const head = el('div', { class: 'dg-head' }, el('b', { text: label }));
    const controls = el('div', { class: 'dg-controls' });
    const svg = el('svg', { class: 'dg-scene', viewBox: '0 0 480 220', role: 'img', 'aria-label': label });
    const live = el('div', { class: 'dg-measures', role: 'status', 'aria-atomic': 'true' });
    const baseline = el('div', { class: 'dg-saved', hidden: true });
    const values = {}, inputs = [], brush = pen(svg);
    const editor = document.getElementById('cfg');
    const nextLink = editor ? document.querySelector('a.lang-switch') : stage.closest('figure')?.querySelector('a.open-lab');
    const originalUrl = nextLink?.href;
    const settings = () => Object.entries(values).map(([k, v]) => k + ': ' + v).join('\n');
    let lastText = editor?.value, startingValues;
    function carrySettings() {
      const current = settings();
      // Respect any handwritten settings waiting to be submitted with Redraw.
      if (editor && editor.value === lastText) editor.value = lastText = current;
      if (nextLink) {
        const destination = new URL(originalUrl);
        if (current !== startingValues) destination.searchParams.set('cfg', current);
        nextLink.href = destination.href;
      }
    }
    let frame = 0, seconds = 0, last = 0, visible = true, playing = false;
    const button = (label, onclick) => el('button', { class: 'w-btn', type: 'button', text: tr(label), onclick });
    const reset = button('Reset|复原', () => {
      for (const set of inputs) set();
      if (motion) pause();
      seconds = 0;
      baseline.hidden = true;
      baseline.replaceChildren();
      save.textContent = tr('Compare|对比');
      save.setAttribute('aria-pressed', 'false');
      carrySettings();
      update();
    });
    const save = button('Compare|对比', () => {
      baseline.hidden = !baseline.hidden;
      save.setAttribute('aria-pressed', String(!baseline.hidden));
      save.textContent = baseline.hidden ? tr('Compare|对比') : tr('Clear comparison|清除对比');
      if (!baseline.hidden) {
        const caption = tr('Saved values|已保存的读数') + ' · ' + Array.from(controls.querySelectorAll('[data-reading]'))
          .map(n => n.dataset.reading).join(' · ');
        baseline.replaceChildren(el('div', { text: caption }), ...Array.from(live.children, n => n.cloneNode(true)));
      }
    });
    save.setAttribute('aria-pressed', 'false');
    const play = button('Play|播放', () => {
      if (playing) return pause();
      playing = true;
      play.textContent = tr('Pause|暂停');
      last = 0;
      frame = requestAnimationFrame(tick);
    });
    function pause() {
      cancelAnimationFrame(frame);
      playing = false;
      play.textContent = tr('Play|播放');
    }
    function tick(now) {
      if (!visible || !playing) return;
      if (!last || now - last >= 32) {
        if (last) seconds += Math.min(0.08, (now - last) / 1000);
        last = now;
        update();
      }
      frame = requestAnimationFrame(tick);
    }
    if (motion) {
      head.append(play);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
          visible = entries[0].isIntersecting;
          cancelAnimationFrame(frame);
          if (visible && playing) { last = 0; frame = requestAnimationFrame(tick); }
        }).observe(stage);
      }
    }
    head.append(save, reset);
    for (const [key, p] of Object.entries(spec.params)) {
      const name = zh ? p.zh_label : p.label;
      const unit = (zh ? p.zh_unit : null) ?? p.unit ?? '';
      const bounds = { min: p.min, max: p.max, step: p.step };
      const id = 'dg-range-' + (++nextControl);
      const input = el('input', { id, type: 'range', ...bounds, 'aria-label': name });
      // A 14-bit controller or a frame number cannot be set precisely with a
      // short slider on touch screens. Both controls share the slider grid.
      const title = name + (unit ? ' (' + unit + ')' : '') + ' · ' + p.min + ' – ' + p.max +
        tr(' · step | · 步长 ') + p.step;
      const places = Math.max(...[p.min, p.step].map(v => (String(v).split('.')[1] || '').length));
      const digits = Math.max(3, ...[p.min, p.max].map(v => Number(v).toFixed(places).length));
      const number = el('input', { type: 'number', ...bounds, class: 'dg-number',
        'aria-label': name + tr(' · exact value| · 输入数值') + (unit ? ' · ' + unit : ''), title,
        inputmode: p.min < 0 ? null : places ? 'decimal' : 'numeric', style: {width: (digits + 1.6) + 'ch'} });
      const out = el('span', { class: 'dg-value' }, number, unit ? ' ' + unit : '');
      const field = el('div', { class: 'dg-field' }, el('label', { for: id, text: name }), out, input);
      let initial = p.default;
      try { initial = clamp(MA.cfg.num(cfg[key], p.default), p.min, p.max); } catch { /* default remains usable */ }
      const sync = (typing = false) => {
        values[key] = input.valueAsNumber;
        const reading = fmt(values[key], 6) + (unit ? ' ' + unit : '');
        input.setAttribute('aria-valuetext', reading);
        if (!typing) number.value = input.value;
        field.dataset.reading = name + ' ' + reading;
      };
      inputs.push(() => { input.value = initial; sync(); });
      inputs[inputs.length - 1]();
      input.addEventListener('input', () => { sync(); carrySettings(); update(); });
      number.addEventListener('input', () => {
        if (Number.isFinite(number.valueAsNumber) && number.validity.valid) {
          input.value = number.value;
          sync(true);
          carrySettings();
          update();
        }
      });
      let original;
      number.addEventListener('focus', () => {
        original = input.value;
        number.select();
      });
      number.addEventListener('blur', () => {
        // Allow partially typed signs and decimal points until the field closes.
        const previous = input.value;
        if (Number.isFinite(number.valueAsNumber)) input.value = number.value;
        sync();
        if (input.value !== previous) { carrySettings(); update(); }
      });
      number.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === 'Escape') {
          e.preventDefault();
          if (e.key === 'Escape') number.value = original;
          number.blur();
        }
      });
      controls.append(field);
    }
    startingValues = settings();
    stage.append(head, svg, controls, live, baseline);
    function update() {
      svg.replaceChildren();
      const readings = [];
      function read(name, value) { readings.push([tr(name), value]); }
      draw(values, brush, read, seconds);
      // Purely visual animation does not disturb a screen reader or the keyboard focus.
      const description = label + '. ' + readings.map(([k, v]) => k + ' ' + v).join(' · ');
      if (svg.getAttribute('aria-label') === description) return;
      svg.setAttribute('aria-label', description);
      live.replaceChildren(...readings.map(([k, v]) => el('div', null,
        el('span', { text: k }), el('strong', { text: v }))));
    }
    update();
  });
  Object.assign(MA.diagram, { fmt, seq, clamp, tr });
})();
