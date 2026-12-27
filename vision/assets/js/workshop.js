/* Count the parts. All image processing runs locally in tray.js. The six stage
   buttons hold the full-resolution rasters used for comparisons and exports. */
(function (T) {
  'use strict';
  const $ = id => document.getElementById(id);
  const tr = (en, zh) => MA.zh ? zh : en;
  const { width: W, height: H, challenge } = T;
  const pct = (v, places = 1) => v == null ? '—' : (100 * v).toFixed(places) + '%';
  const number = n => n.toLocaleString(MA.zh ? 'zh-CN' : 'en');
  const clamp = (x, hi) => Math.max(0, Math.min(x, hi));
  const names = [tr('Background','背景'), tr('Missed','漏检'), tr('Extra','误检'), tr('Hit','命中')];
  const buttons = Array.from(document.querySelectorAll('button[data-stage]'));
  const legend = Array.from(document.querySelectorAll('button[data-class]'));
  const stages = buttons.map(b => b.dataset.stage);
  const raster = Object.fromEntries(buttons.map(b => [b.dataset.stage, b.querySelector('canvas')]));
  const labels = Object.fromEntries(buttons.map(b => [b.dataset.stage, b.querySelector('span').textContent]));
  const picture = $('picture');
  const language = document.querySelector('.lang-switch');
  const frame = picture.getContext('2d');
  const cursor = { x: 192, y: 120 };
  const goalStart = { ...T.defaults, ...challenge.camera, cut: challenge.cut };
  let state, other, beforeChallenge, stage, compared, trial, seen, urlTimer;
  const settingKeys = Object.keys(T.defaults);

  // Image data never includes the comparison divider, probe or an annotation.
  function paint(canvas, experiment, key) {
    const context = canvas.getContext('2d');
    const image = context.createImageData(W,H);
    const out = image.data;
    const { source, camera, filtered, threshold, mask } = experiment;
    const channel = key === 'filtered' ? filtered : key === 'threshold' ? threshold :
      key === 'truth' ? source.truth : mask;
    const scale = key === 'filtered' ? 1 : 255;
    for (let i = 0, j = 0; i < W * H; i++, j += 4) {
      if (key === 'camera') {
        out[j] = camera.photo[3*i];
        out[j+1] = camera.photo[3*i+1];
        out[j+2] = camera.photo[3*i+2];
      } else if (key === 'errors') {
        const colour = T.colours[T.classAt(mask, source.truth, i)];
        out[j] = colour[0];
        out[j+1] = colour[1];
        out[j+2] = colour[2];
      } else {
        out[j] = out[j+1] = out[j+2] = channel[i] * scale;
      }
      out[j+3] = 255;
    }
    context.putImageData(image, 0, 0);
  }

  function drawHistogram(cut, displayCut) {
    const peak = Math.max(...state.hist);
    const paths = ['', ''];
    for (let x = 0; x < 256; x++) {
      const h = Math.round(400 * Math.sqrt(state.hist[x] / peak)) / 10;
      if (h) paths[Number(x > cut)] += 'M' + x + ' 42v-' + h + 'h1V42Z';
    }
    $('hist-low').setAttribute('d', paths[0]);
    $('hist-high').setAttribute('d', paths[1]);
    $('marker').setAttribute('d', 'M' + Math.min(255.25,Math.floor(cut)+1) + ' 0V42');
    $('marker-note').textContent = (state.local ? tr('Here > ','该点 > ') : tr('Keep > ','保留 > ')) + displayCut;
  }

  function inspect() {
    const { x, y } = cursor, i = y * W + x;
    const type = T.classAt(state.mask, state.source.truth, i);
    const cut = state.local ? state.local[i] + state.settings.margin : state.cut;
    const displayCut = state.local ? cut.toFixed(2) : String(cut);
    const selected = $('probe-mark');
    selected.hidden = false;
    selected.style.setProperty('--x',100 * (x + 0.5) / W + '%');
    selected.style.setProperty('--y',100 * (y + 0.5) / H + '%');
    $('xy').textContent = '(' + x + ', ' + y + ')';
    $('pixel-class').textContent = names[type];
    $('pixel-class').dataset.class = type;
    $('reading').textContent = [
      tr('Grey ', '灰度 ') + state.camera.grey[i],
      tr('Filtered ', '滤波后 ') + state.filtered[i],
      tr('Cutoff ', '阈值 ') + displayCut,
      tr('Initial mask ', '初选 ') + state.threshold[i] + tr(' → final ', ' → 最终 ') + state.mask[i],
      state.labels[i] ? tr('Region size ', '区域像素数 ') + number(state.sizes[state.labels[i]]) : ''
    ].filter(Boolean).join('  ·  ');
    const loupe = $('loupe').getContext('2d');
    loupe.imageSmoothingEnabled = false;
    loupe.fillStyle = '#788197';
    loupe.fillRect(0,0,91,91);
    loupe.drawImage(picture,x-6,y-6,13,13,0,0,91,91);
    loupe.strokeStyle = '#061228';
    loupe.lineWidth = 3;
    loupe.strokeRect(41,41,9,9);
    loupe.strokeStyle = '#fff';
    loupe.lineWidth = 1;
    loupe.strokeRect(41.5,41.5,8,8);
    drawHistogram(cut, displayCut);
  }

  function drawStage() {
    frame.drawImage(raster[stage],0,0);
    if (compared) {
      const split = Math.round(W * Number($('split').value) / 100);
      frame.drawImage(raster.camera,0,0,split,H,0,0,split,H);
      $('divider').style.setProperty('--x',100 * split / W + '%');
    }
    $('divider').hidden = $('split-row').hidden = !compared;
    $('compare').setAttribute('aria-pressed', String(compared));
    $('stage-no').textContent = String(stages.indexOf(stage) + 1).padStart(2,'0');
    $('stage-name').textContent = $('right-name').textContent = labels[stage];
    picture.setAttribute('aria-label', (compared ? tr('Camera on the left, ', '左侧原图，右侧') : '') +
      labels[stage] + ' · ' + tr('Tray ', '托盘 ') + state.settings.seed + ' · 384 × 240');
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.stage === stage)));
    inspect();
  }

  function drawScores() {
    const s = state.scores;
    $('count').textContent = number(s.found) + ' / ' + s.actual;
    $('count').classList.toggle('long',s.found >= 100);
    $('actual').textContent = number(s.actual);
    $('found').textContent = number(s.found);
    for (const [key,n] of Object.entries(s.breakdown)) {
      const sign = key === 'lost' || key === 'joins' ? '− ' : '+ ';
      $(key).textContent = (n ? sign : '') + number(n);
    }
    for (const key of ['iou','precision','recall']) $(key).textContent = pct(s[key]);
    const counts = [s.background, s.missed, s.extra, s.hits];
    for (const b of legend) {
      const n = counts[Number(b.dataset.class)];
      b.querySelector('b').textContent = number(n);
      b.disabled = n === 0;
    }
    $('discarded').textContent = tr('8-connected · Removed ' + number(s.discarded) +
      (s.discarded === 1 ? ' small region.' : ' small regions.'), '八连通 · 已去掉 ' + number(s.discarded) + ' 个小区域。');
    if (trial) {
      $('goal-a').textContent = tr('Tray A', 'A 盘') + ' · ' + pct(s.iou, 2) + ' · ' +
        (T.meetsGoal(s) ? tr('Passed','达标') : tr('Keep tuning','还需调整'));
    }
  }

  function showSettings() {
    const cfg = state.settings;
    for (const key of settingKeys) {
      const value = $(key);
      if (value.value !== String(cfg[key])) value.value = cfg[key];
      const readout = $(key+'-value');
      if (readout) {
        const label = key === 'blur' ? cfg.blur.toFixed(2) + ' px' : key === 'shade' ? cfg.shade+'%' :
          key === 'area' ? cfg.area + tr(' pixels', ' 像素') : String(cfg[key]);
        readout.value = label;
        value.setAttribute('aria-valuetext', label);
      }
    }
    $('cut-control').hidden = cfg.method !== 'manual';
    $('margin-control').hidden = cfg.method !== 'local';
    $('auto-cut').hidden = cfg.method !== 'otsu';
    $('auto-cut').textContent = tr('Otsu selected ' + state.cut + '. Only brighter pixels pass.',
      '大津法选定阈值 ' + state.cut + '。只保留更亮的像素。');
    $('challenge').textContent = trial ? tr('Exit challenge','退出挑战') : tr('Try the two-tray challenge','挑战两盘零件');
    $('challenge').setAttribute('aria-expanded', String(trial));
    $('mission').hidden = $('locked').hidden = $('reveal-bottom').hidden = !trial;
    $('capture').hidden = $('capture').disabled = trial;
  }

  function revealLabel() {
    $('reveal').textContent = $('reveal-bottom').textContent = seen ?
      tr('Practise on tray B','在 B 盘上练习') : tr('Check tray B','测试 B 盘');
  }

  function run(values, continuous = false) {
    const previous = state;
    state = T.analyse(trial ? { ...values, ...challenge.camera } : values, previous);
    // A free exploration can already have exposed the second tray's labels.
    if (!trial && state.settings.seed === challenge.otherSeed &&
        state.settings.tray === challenge.camera.tray) seen = true;
    showSettings();
    for (const key of stages) {
      if (previous && ((key === 'camera' && state.camera === previous.camera) ||
        (key === 'truth' && state.source === previous.source) ||
        (key === 'filtered' && state.filtered === previous.filtered))) continue;
      paint(raster[key],state,key);
    }
    for (const key of ['camera','mask','errors']) $('mini-'+key).getContext('2d').drawImage(raster[key],0,0);
    other = null;
    $('result').hidden = true;
    revealLabel();
    drawScores();
    drawStage();
    remember(continuous);
  }

  function checkOther() {
    const practice = seen;
    seen = true;
    other = T.analyse({ ...state.settings, seed: challenge.otherSeed });
    paint($('other-camera'),other,'camera');
    paint($('other-errors'),other,'errors');
    const a = state.scores, b = other.scores;
    const pass = T.meetsGoal(a) && T.meetsGoal(b);
    const standalone = new URL(link());
    standalone.hash = new URLSearchParams({ v:'1', ...other.settings, view:'errors', split:'50', seen:'1' });
    $('open-other').href = standalone.href;
    $('result').hidden = false;
    $('result').dataset.pass = String(pass);
    $('verdict').textContent = (practice ? tr('Practice · ', '练习 · ') : tr('First check · ', '首次测试 · ')) +
      (pass ? tr('Both trays passed','两盘均达标') : tr('Target missed','尚未达标'));
    $('other-scores').textContent = tr('Tray B', 'B 盘') + ' · ' + tr('Found / true ', '检出数 / 真值 ') +
      number(b.found) + ' / ' + b.actual + ' · IoU ' + pct(b.iou, 2) + ' · ' +
      tr('Precision ', '精确率 ') + pct(b.precision) + ' · ' + tr('Recall ', '召回率 ') + pct(b.recall);
    $('other-note').textContent = pass ?
      tr('Inspect the amber and pink edges on B. Which kind of error still dominates?',
        '再看看 B 盘的琥珀色和粉红色边缘。剩下的误差主要是哪一种？') :
      (!T.meetsGoal(a) ? tr('Start with tray A. Compare the threshold and the final mask to see which step loses metal.',
        '先调好 A 盘。对照阈值分割图和最终掩膜，看看金属区域在哪一步丢失。') :
      b.found > b.actual ? tr('More regions than parts on B. Check for fragments and try a larger minimum size.',
        'B 盘的区域数多于零件数。查看碎片，试着增加最少像素数。') :
      b.missed > b.extra ? tr('Misses dominate on B. Look for broken edges in the shade and lower the cutoff or margin.',
        'B 盘以漏检为主。找出暗部的断边，试着降低阈值或偏移量。') :
        tr('Look for extra pixels joining neighbours on B. Try a higher cutoff or an opening.',
          '看看 B 盘是否有误检像素连起相邻零件。试着提高阈值或做一次开运算。'));
    revealLabel();
    remember();
  }

  // A versioned fragment is sufficient to reproduce every pixel. The second
  // tray stays hidden until requested. A repeat remains a practice check.
  function currentHash() {
    const p = new URLSearchParams({ v: '1', ...state.settings, view: stage });
    if (compared) p.set('split',$('split').value);
    p.set('x',cursor.x);
    p.set('y',cursor.y);
    if (trial) p.set('trial','1');
    if (seen) p.set('seen','1');
    return '#' + p;
  }

  function remember(continuous = false) {
    $('share').hidden = true;
    $('save-note').textContent = '';
    const hash = currentHash();
    if (language) language.hash = hash;
    clearTimeout(urlTimer);
    const oldHash = location.hash;
    const replace = () => {
      if (location.hash !== oldHash || hash === oldHash) return;
      try { history.replaceState(history.state,'',hash); } catch (_) { /* Link export still works. */ }
    };
    // Coalesce drag events but commit discrete changes straight away. A link
    // opened in the same tab must always take precedence over a queued write.
    if (continuous) urlTimer = setTimeout(replace,180);
    else replace();
  }

  function saveExploration() {
    beforeChallenge = { settings: state.settings, stage, compared, split: $('split').value, cursor: { ...cursor } };
  }

  function restore() {
    const p = new URLSearchParams(location.hash.slice(1));
    const raw = p.get('v') === '1' ? Object.fromEntries(p) : {};
    if (!trial && raw.trial === '1' && state) saveExploration();
    trial = raw.trial === '1';
    if (!trial) beforeChallenge = null;
    seen = Boolean(seen) || raw.seen === '1';
    stage = stages.includes(raw.view) ? raw.view : 'camera';
    compared = stage !== 'camera' && Boolean(raw.split);
    $('split').value = raw.split || '50';
    cursor.x = clamp(Math.round(Number(raw.x ?? 192)) || 0,W-1);
    cursor.y = clamp(Math.round(Number(raw.y ?? 120)) || 0,H-1);
    run(trial ? { ...goalStart, ...raw } : raw);
  }

  function resetView() {
    cursor.x = W / 2;
    cursor.y = H / 2;
    stage = trial ? 'errors' : 'camera';
    compared = trial;
    $('split').value = 50;
  }

  $('challenge').addEventListener('click', () => {
    trial = !trial;
    if (trial) {
      saveExploration();
      resetView();
      run(goalStart);
    } else if (beforeChallenge) {
      ({ stage, compared } = beforeChallenge);
      $('split').value = beforeChallenge.split;
      Object.assign(cursor, beforeChallenge.cursor);
      run(beforeChallenge.settings);
      beforeChallenge = null;
    } else {
      resetView();
      run(T.defaults);
    }
  });
  $('reset').addEventListener('click', () => {
    resetView();
    run(trial ? goalStart : T.defaults);
  });
  $('reveal').addEventListener('click', checkOther);
  $('use-solution').addEventListener('click', () => {
    run({ ...goalStart, method:'local', margin:10, filter:'median', clean:'close' });
    checkOther();
    $('solution').open = false;
    $('reveal').focus();
  });
  $('reveal-bottom').addEventListener('click', () => {
    checkOther();
    $('result').scrollIntoView({ block:'center' });
    $('reveal').focus({ preventScroll:true });
  });
  for (const key of settingKeys) {
    const control = $(key);
    control.addEventListener(key === 'seed' ? 'change' : 'input', () => {
      const next = control.value === '' ? state.settings[key] : control.value;
      run({ ...state.settings, [key]:next },control.type === 'range');
    });
    if (control.type === 'range') control.addEventListener('change',() => remember());
  }
  $('seed').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
  $('next-tray').addEventListener('click', () => run({ ...state.settings, seed: state.settings.seed % 9999 + 1 }));
  buttons.forEach(b => b.addEventListener('click', () => {
    stage = b.dataset.stage;
    if (stage === 'camera') compared = false;
    drawStage();
    remember();
  }));
  $('compare').addEventListener('click', () => {
    compared = !compared;
    if (compared && stage === 'camera') stage = 'errors';
    drawStage();
    remember();
  });
  $('split').addEventListener('input', () => { drawStage(); remember(true); });
  $('split').addEventListener('change', () => remember());
  legend.forEach(b => b.addEventListener('click', () => {
    const first = cursor.y * W + cursor.x;
    for (let step = 1; step <= W*H; step++) {
      const i = (first + step) % (W*H);
      if (T.classAt(state.mask,state.source.truth,i) !== Number(b.dataset.class)) continue;
      cursor.x = i % W;
      cursor.y = Math.floor(i / W);
      stage = 'errors';
      compared = false;
      drawStage();
      remember();
      break;
    }
  }));

  function inspectEvent(e) {
    const box = picture.getBoundingClientRect();
    cursor.x = clamp(Math.floor((e.clientX - box.left) * W / box.width),W-1);
    cursor.y = clamp(Math.floor((e.clientY - box.top) * H / box.height),H-1);
    inspect();
    remember(e.type === 'pointermove');
  }
  picture.addEventListener('pointerdown',inspectEvent);
  picture.addEventListener('pointermove',e => { if (e.buttons === 1) inspectEvent(e); });
  picture.addEventListener('keydown', e => {
    const direction = { ArrowLeft:[-1,0], ArrowRight:[1,0], ArrowUp:[0,-1], ArrowDown:[0,1] }[e.key];
    if (!direction || e.ctrlKey || e.altKey || e.metaKey) return;
    e.preventDefault();
    const scale = e.shiftKey ? 10 : 1;
    cursor.x = clamp(cursor.x + direction[0] * scale,W-1);
    cursor.y = clamp(cursor.y + direction[1] * scale,H-1);
    inspect();
    remember(e.repeat);
  });

  function link() {
    const url = new URL(location.href);
    url.hash = currentHash();
    url.searchParams.set('lang',MA.lang);
    return url.href;
  }
  function report() {
    const record = {
      model: 'vision-tray-v1', width: W, height: H,
      settings: state.settings, cutoff: state.cut, scores: state.scores,
      masks: { background:0, metal:255 },
      errorRGB: { background:T.colours[0], missed:T.colours[1], extra:T.colours[2], hits:T.colours[3] },
      rerun: link()
    };
    if (trial) {
      record.targetIoU = challenge.target;
      if (other) record.secondTray = { settings:other.settings, cutoff:other.cut, scores:other.scores };
    }
    return record;
  }
  function download(blob, filename) {
    if (!blob) {
      $('save-note').textContent = tr('Image export failed. Try again.', '图像导出失败，请重试。');
      return;
    }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href),30000);
    $('save-note').textContent = tr('Prepared ', '已生成 ') + filename;
  }
  document.querySelectorAll('button[data-save]').forEach(b => b.addEventListener('click', () => {
    const key = b.dataset.save;
    const base = 'tray-' + state.settings.tray + '-' + state.settings.seed + '-' + key;
    if (key === 'settings') {
      download(new Blob([JSON.stringify(report(),null,2)+'\n'], { type:'application/json' }), base + '.json');
    } else {
      raster[key].toBlob(blob => download(blob,base + '.png'),'image/png');
    }
  }));
  $('copy').addEventListener('click',async () => {
    const url = link();
    try {
      await navigator.clipboard.writeText(url);
      $('save-note').textContent = tr('Experiment link copied.', '已复制实验链接。');
    } catch (_) {
      $('share').hidden = false;
      $('share').value = url;
      $('share').select();
      $('save-note').textContent = tr('Copy the selected link to reproduce this experiment.', '复制选中的链接即可复现实验。');
    }
  });
  window.addEventListener('hashchange', () => { if (location.hash.startsWith('#v=')) restore(); });
  if (window.ResizeObserver) {
    const tray = document.querySelector('.tray');
    const measure = new ResizeObserver(entries => {
      for (const { target } of entries) {
        const name = target.classList.contains('tray-mini') ? '--mini-height' : '--scores-height';
        tray.style.setProperty(name,target.offsetHeight + 'px');
      }
    });
    measure.observe(document.querySelector('.tray-scores'));
    measure.observe(document.querySelector('.tray-mini'));
  }
  restore();
})(window.TrayLab);
