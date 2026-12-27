/* Digital Music Creation Atlas · signal chain workshop */
(() => {
  'use strict';
  const lab = MA.toneWorkshop(MA.data('tone-spec'));
  const {el} = MA;
  const tr = (en, zh) => MA.zh ? zh : en;
  const get = name => document.getElementById('tone-' + name);
  const fileStatus = get('file-status'), monitorStatus = get('listen');
  const fileLabel = fileStatus.textContent, idle = monitorStatus.textContent;
  const scope = get('scope'), bars = get('bars');
  const selector = Array.from(document.querySelectorAll('[data-harmonic]'));
  const goals = Array.from(document.querySelectorAll('.tone-goals li'));
  const language = document.querySelector('.lang-switch');
  const preferredMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hash = lab.fromFragment(location.hash);
  let settings = hash || {...lab.defaults};
  let current, zoom = false, selected = 7, cursor;
  let context, voice, animation, fileRequest = 0;

  // Align displayed precision with the goal comparisons, including exact ties.
  function value(x, sign = false) {
    if (!Number.isFinite(x)) return x < 0 ? '−∞' : '+∞';
    const rounded = Math.round(x * 10) / 10;
    return (sign && rounded > 0 ? '+' : '') + rounded.toFixed(1).replace('-', '−');
  }
  function fieldValue(c, x) {
    if (c.id === 'pan') {
      if (x === 0) return tr('Centre', '中央');
      return (x < 0 ? tr('L ', '左 ') : tr('R ', '右 ')) + Math.abs(x) + '%';
    }
    if (c.id === 'gain') return value(x, true) + ' dB';
    return x + (c.unit === '%' ? '' : ' ') + c.unit;
  }
  function setField(c) {
    const slider = get(c.id), x = settings[c.id], label = fieldValue(c, x);
    slider.value = x;
    slider.style.setProperty('--fill', (x-c.min)/(c.max-c.min)*100 + '%');
    slider.setAttribute('aria-valuetext', label);
    get('value-' + c.id).value = c.id === 'gain' ? x.toFixed(1) : x;
    if (c.id === 'pan') {
      const side = x === 0 ? label : x < 0 ? tr('Left','左') : tr('Right','右');
      get('direction').textContent = ' · ' + side;
    }
  }

  function plot(svg) {
    const {width: w, height: h} = svg.getBoundingClientRect();
    const css = getComputedStyle(svg);
    const left = parseFloat(css.getPropertyValue('--graph-inset'));
    const right = w - parseFloat(css.getPropertyValue('--graph-end'));
    svg.setAttribute('viewBox', [0, 0, w, h].join(' '));
    const group = el('g', {});
    const add = (tag, attrs) => {
      const child = el(tag, attrs);
      group.appendChild(child);
      return child;
    };
    return {
      left, right, h, width: right-left,
      line: (x1,y1,x2,y2,cls='grid') => add('line',{x1,y1,x2,y2,class:cls}),
      text: (x,y,text,align='start',fill) => add('text', {
        x, y, text, 'text-anchor':align, fill, class:fill ? 'label' : 'axis'
      }),
      add, finish: () => svg.replaceChildren(group)
    };
  }
  // Each 10 ms bin covers at least one full period, even at 100 Hz. Basing the
  // bin on pixel width would invent slow visual ripples at some window sizes.
  // The two-cycle view draws individual samples in order at 700 ms.
  function trace(data, chart, y, sy) {
    const path = [];
    const point = (x, sample) => x.toFixed(2) + ' ' + (y - sample * sy).toFixed(2);
    if (zoom) {
      const start = lab.rate * .7, length = lab.rate * 2 / settings.frequency;
      for (let i = 0; i <= length; i++) {
        path.push(point(chart.left + chart.width * i / length, data[start+i]));
      }
      return 'M' + path.join('L');
    }
    const n = lab.frames / (lab.rate * .01), lower = [];
    for (let i = 0; i < n; i++) {
      const first = Math.floor(i*data.length/n), end = Math.floor((i+1)*data.length/n);
      const x = chart.left + chart.width * (i+.5) / n;
      let lo = data[first], hi = data[first];
      for (let j = first+1; j < end; j++) {
        lo = Math.min(lo, data[j]);
        hi = Math.max(hi, data[j]);
      }
      path.push(point(x, hi));
      lower.push(point(x, lo));
    }
    return 'M' + path.concat(lower.reverse()).join('L') + 'Z';
  }

  function drawScope() {
    const g = plot(scope), top = 23, bottom = g.h - 24;
    const a = current.input, b = current.output;
    const peak = 10 ** (Math.max(a.peak,b.peak) / 20);
    const scale = peak <= .25 ? .25 : peak <= .5 ? .5 : 1;
    const unit = (bottom-top) / 3, sy = unit * .46 / (32768*scale);
    const pos = n => g.left + n * g.width;
    const {frequency,attack,decay,sustain,release} = settings;
    const view = zoom ? tr('Two cycles at 700 ms.','700 毫秒处的两个周期。') :
      tr('Full waveform.','全程波形。');
    scope.setAttribute('aria-label',view + tr(
      ' A and B at ' + frequency + ' Hz. A centred. B rises for ' + attack + ' ms, decays for ' + decay +
      ' ms to ' + sustain + '% and holds until 800 ms. Release ends at ' + (800+release) + ' ms.',
      'A 和 B 的基频均为 ' + frequency + ' Hz。A 居中。B 起音 ' + attack + ' 毫秒，经 ' + decay +
      ' 毫秒衰减至 ' + sustain + '%，保持到 800 毫秒，在 ' + (800+release) + ' 毫秒时释音结束。'
    ));
    const ticks = zoom ? [0,.5,1] : (g.width < 370
      ? [0,400/1500,800/1500,1] : [0,400/1500,800/1500,1200/1500,1]);
    for (const x of ticks) {
      g.line(pos(x), top, pos(x), bottom);
      const label = zoom ? (700 + 2000*x/settings.frequency).toFixed(2) : String(Math.round(x*1500));
      g.text(pos(x), g.h-4, label + (x === 1 ? ' ms' : ''), x === 1 ? 'end' : x === 0 ? 'start' : 'middle');
    }
    const dry = 'var(--dry)', wet = 'var(--wet)';
    [a.left, b.left, b.right].forEach((data, k) => {
      const y = top + unit * (k+.5), colour = k === 0 ? dry : wet;
      g.line(g.left,y,g.right,y);
      g.text(g.left-6, y+4, ['A', tr('B L','B 左'), tr('B R','B 右')][k], 'end', colour);
      g.add('path', {
        d: trace(data,g,y,sy), fill: zoom ? 'none' : colour, 'fill-opacity': .72,
        class: 'trace', stroke: colour
      });
    });
    g.text(g.left, 13, '±' + scale.toFixed(2) + ' FS');
    if (!zoom) {
      const x = pos(lab.gate/lab.frames);
      g.line(x,top-5,x,bottom,'gate');
      g.text(x,13,tr('Key up','松键'),'middle');
    } else {
      g.text(g.right,13,settings.frequency + ' Hz','end');
    }
    const now = g.line(g.left, top, g.left, bottom, 'cursor');
    now.style.visibility = 'hidden';
    cursor = {now, pos};
    g.finish();
    get('all').setAttribute('aria-pressed', String(!zoom));
    get('detail').setAttribute('aria-pressed', String(zoom));
  }

  function drawHarmonics() {
    const g = plot(bars), floor = -52, top = 10, bottom = g.h-3;
    const y = db => top + (bottom-top) * Math.max(0, Math.min(1, db / floor));
    const band = g.width / 8, bar = Math.min(16, band*.29);
    g.add('rect', {x:g.left + selected*band, y:0, width:band, height:g.h, rx:5,
      fill:'var(--glass-line)', opacity:.65});
    for (const db of [0,-12,-24,-36,-48]) {
      g.line(g.left,y(db),g.right,y(db));
      g.text(g.left-6,y(db)+4,String(db).replace('-','−'),'end');
    }
    [current.input, current.output].forEach((signal, channel) => {
      signal.spectrum.forEach((db,k) => {
        const x = g.left + (k+.5)*band + (channel ? 1.5 : -bar-1.5);
        const edge = y(db);
        g.add('rect', {x, y:edge, width:bar, height:bottom-edge, rx:2,
          fill:channel ? 'var(--wet)' : 'var(--dry)', opacity:k === selected ? 1 : .79});
      });
    });
    g.finish();
    selector.forEach((button,k) => {
      button.setAttribute('aria-pressed',String(k === selected));
      button.setAttribute('aria-label', button.textContent + ', ' + (k+1) * settings.frequency + ' Hz, A ' +
        value(current.input.spectrum[k]) + ' dB, B ' + value(current.output.spectrum[k]) + ' dB');
    });
    get('hertz').textContent = settings.frequency * (selected+1) + ' Hz';
    get('before').textContent = 'A ' + value(current.input.spectrum[selected]) + ' dB';
    get('after').textContent = 'B ' + value(current.output.spectrum[selected]) + ' dB';
    get('diff').textContent = 'Δ ' + value(current.change[selected], true) + ' dB';
  }

  function readings() {
    const {peakL,peakR,rms,balance,peak} = current.output;
    get('source').textContent = value(current.input.peak);
    get('left').textContent = value(peakL);
    get('right').textContent = value(peakR);
    get('rms').textContent = value(rms);
    const colour = value(current.change[7],true) + ' dB';
    const pan = Number.isFinite(balance) ? value(balance,true) + ' dB' :
      (balance < 0 ? tr('Left only','仅左侧') : tr('Right only','仅右侧'));
    get('response-0').textContent = colour;
    get('response-1').textContent = (800 + settings.release) + ' ms';
    get('response-2').textContent = pan;
    get('peak').textContent = value(peak) + ' dBFS';
    const results = [settings.attack + ' / ' + settings.release + ' ms', colour, pan, value(peak) + ' dBFS'];
    const met = lab.targets(settings, current);
    goals.forEach((li,i) => {
      li.toggleAttribute('data-met', met[i]);
      li.querySelector('.tone-check span').textContent = met[i] ? '✓' : '○';
      const status = met[i] ? tr('Met', '已达到') : tr('Adjust', '待调整');
      get('result-'+i).replaceChildren(el('span',{class:'visually-hidden',text:status+' '}),results[i]);
    });
    const n = met.filter(Boolean).length;
    get('progress').textContent = n + tr(' / 4 met',' / 4 达标');
    get('progress').toggleAttribute('data-met',n === 4);
  }

  function draw() {
    drawScope();
    drawHarmonics();
  }
  function update() {
    current = lab.render(settings);
    readings();
    draw();
    // Only the eight numeric values go in the language link and optional fragment.
    if (language) language.hash = lab.fragment(settings);
  }
  function remember() {
    try { history.replaceState(null, '', lab.fragment(settings)); } catch (_) { /* local viewing */ }
  }

  // The context is created inside a play-button handler, never by rendering,
  // opening a file, selecting a harmonic or moving a control.
  function stop(message = idle) {
    const active = voice;
    voice = null;
    cancelAnimationFrame(animation);
    if (cursor) cursor.now.style.visibility = 'hidden';
    if (active) {
      active.button.setAttribute('aria-pressed','false');
      if (active.node) {
        const t = context.currentTime;
        active.gain.gain.setTargetAtTime(0,t,.002);
        active.node.stop(t + .012);
      }
    }
    get('stop').disabled = true;
    monitorStatus.textContent = message;
  }
  function tick(active) {
    if (active !== voice || preferredMotion.matches) return;
    const seconds = context.currentTime - active.started;
    const fraction = zoom ? (seconds-.7) * settings.frequency / 2 : seconds * lab.rate / lab.frames;
    const {now,pos} = cursor;
    now.style.visibility = fraction >= 0 && fraction <= 1 ? 'visible' : 'hidden';
    now.setAttribute('transform', 'translate(' + (pos(fraction)-pos(0)) + ' 0)');
    animation = requestAnimationFrame(() => tick(active));
  }
  async function play(which) {
    const button = get(which), same = voice?.button === button;
    stop();
    if (same || document.hidden) return;
    const active = voice = {button};
    button.setAttribute('aria-pressed','true');
    get('stop').disabled = false;
    monitorStatus.textContent = which === 'input' ? tr('Listening to A','正在试听 A') : tr('Listening to B','正在试听 B');
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) throw new Error('Web Audio');
      if (!context || context.state === 'closed') context = new Audio();
      await context.resume();
      if (voice !== active) return;
      const signal = current[which];
      const buffer = context.createBuffer(2,lab.frames,lab.rate);
      [signal.left, signal.right].forEach((samples, i) => {
        const channel = buffer.getChannelData(i);
        for (let j = 0; j < lab.frames; j++) channel[j] = samples[j] / 32768;
      });
      const node = context.createBufferSource(), gain = context.createGain();
      node.buffer = buffer;
      gain.gain.value = .1;
      node.connect(gain).connect(context.destination);
      node.onended = () => {
        node.disconnect();
        gain.disconnect();
        if (voice === active) {
          active.node = null;
          stop();
        }
      };
      active.started = context.currentTime + .015;
      node.start(active.started);
      active.node = node;
      active.gain = gain;
      tick(active);
    } catch (_) {
      if (active === voice) stop(tr('Audio unavailable. Use the graphs.', '无法试听，仍可使用图形。'));
    }
  }

  function fileMessage(text, error = false) {
    fileStatus.textContent = text;
    fileStatus.toggleAttribute('data-error', error);
  }
  function saveFile(name, type, contents) {
    stop();
    const url = URL.createObjectURL(new Blob([contents], {type}));
    const link = document.createElement('a');
    link.download = name;
    link.href = url;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 15000);
  }
  function loadSettings(next) {
    stop();
    settings = {...next};
    for (const c of lab.controls) setField(c);
    update();
    remember();
  }
  async function readFile(file) {
    if (!file) return;
    stop();
    const id = ++fileRequest;
    try {
      if (file.size > 8192) throw new Error('Settings size');
      const next = lab.restore(await file.text());
      if (id !== fileRequest) return;
      loadSettings(next);
      fileMessage(tr('Settings restored. Ready to compare.', '设置已恢复，可以对比。'));
    } catch (_) {
      if (id === fileRequest) fileMessage(tr('Choose a settings JSON saved here. Your tone is unchanged.',
        '请选择在这里保存的 JSON 设置文件。当前声音未改变。'),true);
    }
  }

  get('wave').addEventListener('click', () => {
    saveFile('atlas-tone-B.wav','audio/wav',lab.waveFile(current.output));
    fileMessage(tr('WAV is 20 dB above preview. Turn down before playing.', 'WAV 电平比试听高 20 dB。播放之前请调低音量。'));
  });
  get('save').addEventListener('click', () => {
    saveFile('atlas-tone-settings.json','application/json',lab.project(settings));
    fileMessage(tr('Settings JSON · Reload with Load settings.', 'JSON 设置文件 · 可通过“载入设置”恢复。'));
  });
  get('open').addEventListener('click', () => {
    stop();
    get('file').click();
  });
  get('file').addEventListener('change', event => {
    const file = event.target.files[0];
    event.target.value = '';
    readFile(file);
  });
  get('reset').addEventListener('click', () => {
    fileRequest++;
    zoom = false;
    selected = 7;
    fileMessage(fileLabel);
    loadSettings(lab.defaults);
  });
  for (const c of lab.controls) {
    setField(c);
    const slider = get(c.id), typed = get('value-' + c.id);
    const change = () => {
      fileRequest++;
      stop();
      fileMessage(fileLabel);
      settings[c.id] = slider.valueAsNumber;
      setField(c);
      update();
    };
    slider.addEventListener('input', change);
    slider.addEventListener('change', remember);
    typed.addEventListener('focus', () => typed.select());
    typed.addEventListener('input', () => { fileRequest++; stop(); });
    typed.addEventListener('change', () => {
      if (Number.isFinite(typed.valueAsNumber)) {
        // Native range inputs clamp and round to their specified step.
        slider.value = typed.value;
        change();
        remember();
      } else setField(c);
    });
    typed.addEventListener('keydown', event => {
      if (event.key === 'Escape') setField(c);
      if (event.key === 'Escape' || event.key === 'Enter') typed.blur();
    });
  }
  for (const side of ['input','output']) get(side).addEventListener('click',() => play(side));
  get('stop').addEventListener('click', () => stop());
  document.addEventListener('keydown', e => { if (e.key === 'Escape') stop(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  window.addEventListener('pagehide', () => stop());
  window.addEventListener('hashchange', () => {
    const next = lab.fromFragment(location.hash);
    if (next) {
      fileRequest++;
      loadSettings(next);
    }
  });
  selector.forEach((button,i) => button.addEventListener('click', () => {
    selected = i;
    drawHarmonics();
  }));
  bars.addEventListener('click',event => {
    const band = selector.find(button => {
      const r = button.getBoundingClientRect();
      return event.clientX >= r.left-2 && event.clientX <= r.right+2;
    });
    if (band) band.click();
  });
  get('all').addEventListener('click', () => { zoom = false; drawScope(); });
  get('detail').addEventListener('click', () => { zoom = true; drawScope(); });
  update();
  if (window.ResizeObserver) new ResizeObserver(draw).observe(scope);
  else window.addEventListener('resize',draw);
  document.querySelectorAll('#tone-lab button, .tone-field input').forEach(b => {
    if (b !== get('stop')) b.disabled = false;
  });
  if (hash) fileMessage(tr('Settings restored from this link.', '已从链接恢复设置。'));
  get('lab').dataset.ready = 'true';
})();
