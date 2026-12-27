/* Local enhancements. All text, navigation and drawings also work without JS. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const root = document.querySelector('[data-glp]');
  if (!root) return;
  const n = Number(root.dataset.glp);
  const zh = document.documentElement.lang.startsWith('zh');
  const key = 'peptide-atlas.glp1.section';
  const saved = () => {
    try {
      const entry = JSON.parse(localStorage.getItem(key));
      if (entry && Number.isInteger(entry.chapter) && /^(s\d+|g-intro)$/.test(entry.section)) return entry;
    } catch { /* Storage is optional. */ }
    return null;
  };
  root.querySelectorAll('[data-enhance]').forEach((el) => { el.hidden = false; });
  if (!n) {
    const clean = (s) => s.toLowerCase().normalize('NFKC').replace(/[\s‑‐–\-·]+/g, '');
    const entries = [...root.querySelectorAll('.g-entry')];
    const parts = root.querySelectorAll('.g-part');
    const mark = saved();
    const marked = entries.find((a) => Number(a.dataset.num) === mark?.chapter);
    if (marked) {
      const start = root.querySelector('[data-start]');
      start.href = marked.href + '#' + mark.section;
      start.textContent = (zh ? '继续第' + mark.chapter + '章' : 'Resume chapter ' + mark.chapter) + ' →';
      marked.href = start.href;
    }
    const topics = entries.map((a) => clean(a.textContent + a.dataset.topics));
    const filter = () => {
      const word = clean($('g-filter').value);
      entries.forEach((a, i) => { a.hidden = !topics[i].includes(word); });
      parts.forEach((part) => { part.hidden = !part.querySelector('.g-entry:not([hidden])'); });
      $('g-empty').hidden = entries.some((a) => !a.hidden);
    };
    $('g-filter').addEventListener('input', filter);
    const search = $('g-search');
    const group = $('g-type');
    const groups = root.querySelectorAll('[data-group]');
    const match = () => {
      const word = clean(search.value);
      let total = 0;
      groups.forEach((box) => {
        const allowed = !group.value || box.dataset.group === group.value;
        let count = 0;
        box.querySelectorAll('article').forEach((item) => {
          item.hidden = !allowed || !clean(item.dataset.names).includes(word);
          if (!item.hidden) count++;
        });
        box.hidden = !count;
        total += count;
      });
      $('g-count').textContent = zh ? total + '项' : total + (total === 1 ? ' entry' : ' entries');
      $('g-none').hidden = !!total;
    };
    const clear = () => {
      search.value = '';
      group.value = '';
      match();
    };
    search.addEventListener('input', match);
    group.addEventListener('change', match);
    $('g-clear').addEventListener('click', () => { clear(); search.focus(); });
    const switcher = document.querySelector('.lang-switch');
    const topLink = switcher.href;
    const gallery = $('illustrations');
    const keepAnchor = () => {
      const anchor = location.hash.slice(1);
      if (anchor === gallery.id) gallery.open = true;
      if (anchor === 'names') $('names').open = true;
      if (/^(drug-|group-)/.test(anchor) && $(anchor)?.closest('[hidden]')) {
        clear();
        $(anchor).scrollIntoView();
      }
      const study = $(anchor)?.querySelector(':scope > div > .g-study');
      if (study && !study.open) {
        study.open = true;
        // Expanding an entry close to the page end creates room to align it.
        $(anchor).scrollIntoView();
      }
      switcher.href = topLink + ($(anchor) ? location.hash : '');
    };
    // Keep the gallery open when returning here from a drawing.
    gallery.addEventListener('toggle', () => {
      if (gallery.open === (location.hash === '#illustrations')) return;
      const hash = gallery.open ? '#illustrations' : '';
      history.replaceState(history.state, '', location.pathname + location.search + hash);
      switcher.href = topLink + hash;
    });
    window.addEventListener('hashchange', keepAnchor);
    window.addEventListener('pageshow', () => {
      filter();
      if (location.hash.startsWith('#drug-')) clear();
      else match();
      keepAnchor();
    });
    match();
    keepAnchor();
    return;
  }

  // Plain SVG links remain available to browsers without native modal dialogs.
  const viewer = $('g-viewer');
  const drawings = [...root.querySelectorAll('.g-enlarge')];
  if (viewer.showModal && drawings.length) {
    const pan = $('g-pan');
    const zoom = $('g-zoom');
    let index = 0;
    const magnify = (expanded) => {
      zoom.setAttribute('aria-pressed', String(expanded));
      pan.classList.toggle('g-expanded', expanded);
      pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) / 2;
      pan.scrollTop = (pan.scrollHeight - pan.clientHeight) / 2;
    };
    const show = (i) => {
      index = (i + drawings.length) % drawings.length;
      const figure = drawings[index].closest('figure');
      const art = figure.querySelector('.g-art').cloneNode();
      art.loading = 'eager';
      $('g-slide').textContent = (index + 1) + ' / ' + drawings.length;
      $('g-view-title').textContent = figure.querySelector('h3').textContent;
      $('g-in-text').href = '#' + figure.id;
      pan.replaceChildren(art);
      $('g-legend').replaceChildren(figure.querySelector('.g-key').cloneNode(true));
      viewer.querySelector('figcaption').replaceWith(figure.querySelector('figcaption').cloneNode(true));
      magnify(false);
      viewer.querySelector('.g-view-content').scrollTop = 0;
    };
    drawings.forEach((link, i) => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        show(i);
        viewer.showModal();
      });
    });
    $('g-close').addEventListener('click', () => viewer.close());
    $('g-in-text').addEventListener('click', () => viewer.close());
    $('g-prev').addEventListener('click', () => show(index - 1));
    $('g-next').addEventListener('click', () => show(index + 1));
    zoom.addEventListener('click', () => {
      const expanded = !pan.classList.contains('g-expanded');
      magnify(expanded);
      if (expanded) pan.focus({ preventScroll: true });
    });
    viewer.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || drawings.length < 2) return;
      if (event.target === pan && pan.classList.contains('g-expanded')) return;
      if (event.key === 'ArrowRight') show(index + 1);
      if (event.key === 'ArrowLeft') show(index - 1);
    });
    viewer.addEventListener('click', (event) => {
      if (event.target !== viewer) return;
      const box = viewer.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) viewer.close();
    });
  }

  root.querySelectorAll('[data-model="overlap"]').forEach((model) => {
    const slider = model.querySelector('input');
    const people = model.querySelectorAll('.g-people use');
    const counts = model.querySelectorAll('output');
    const change = () => {
      const both = Number(slider.value);
      const values = [60 - both, both, 25 - both, 15 + both];
      model.querySelector('b').textContent = both;
      counts.forEach((field, i) => { field.textContent = values[i]; });
      people.forEach((person, i) => {
        const type = i < 60 - both ? 'walk' : i < 60 ? 'both' : i < 85 - both ? 'sick' : 'neither';
        person.setAttribute('href', '#g-' + type);
      });
    };
    slider.addEventListener('input', change);
    change();
  });
  const visit = $('g-visit');
  if (visit) {
    const choices = [...visit.querySelectorAll('input')];
    const selected = () => choices.filter((box) => box.checked).map((box) => box.nextElementSibling.textContent);
    const summary = $('g-chosen');
    const area = $('g-copy-area');
    const change = () => {
      const count = selected().length;
      visit.querySelectorAll('button').forEach((el) => { el.disabled = count === 0; });
      summary.textContent = zh ? '已选' + count + '项' : count + ' selected';
      area.hidden = true;
      area.value = '';
    };
    visit.addEventListener('change', change);
    $('g-reset').addEventListener('click', () => {
      choices.forEach((box) => { box.checked = false; });
      change();
      choices[0].focus();
    });
    $('g-copy').addEventListener('click', async () => {
      const list = selected().map((s, i) => (i + 1) + '. ' + s).join('\n');
      try {
        await navigator.clipboard.writeText(list);
        summary.textContent = zh ? '已复制' : 'Questions copied';
      } catch {
        area.value = list;
        area.hidden = false;
        area.focus();
        area.select();
        summary.textContent = zh ? '请复制下方文字' : 'Copy the text below';
      }
    });
    const clearSheet = () => { $('g-question-sheet')?.remove(); };
    $('g-print').addEventListener('click', () => {
      clearSheet();
      const sheet = document.createElement('section');
      sheet.id = 'g-question-sheet';
      const title = document.createElement('h1');
      title.textContent = zh ? 'GLP-1类药物 · 就诊问题' : 'GLP-1 medicines · Questions for my visit';
      const list = document.createElement('ol');
      for (const q of selected()) {
        const item = document.createElement('li');
        item.textContent = q;
        list.append(item);
      }
      const follow = document.createElement('p');
      follow.textContent = zh ? '下一步与复查时间' : 'Next steps and follow-up';
      sheet.append(title, list, follow);
      document.body.append(sheet);
      window.print();
    });
    window.addEventListener('afterprint', clearSheet);
    window.addEventListener('pageshow', change);
    change();
  }
  root.querySelectorAll('[data-model="regain"]').forEach((model) => {
    const slider = model.querySelector('input');
    const format = (n) => (n < 0 ? '−' : n > 0 ? '+' : '') + Math.abs(n) + '%';
    const change = () => {
      const gain = Number(slider.value);
      const height = 1.6 * gain;
      const total = model.querySelector('.g-total');
      total.setAttribute('y', 71 - height);
      total.textContent = 80 + gain;
      model.querySelector('.g-returned').setAttribute('y', 82 - height);
      model.querySelector('.g-returned').setAttribute('height', height);
      model.querySelector('b').textContent = gain;
      const later = format(gain * 1.25);
      const initial = format(gain - 20);
      model.querySelector('output').textContent = zh
        ? '回升量占此前减重的' + gain * 5 + '%，相对80变化' + later + '，相对100变化' + initial + '。'
        : gain * 5 + '% of the loss regained. ' + later + ' from 80. ' + initial + ' from 100.';
    };
    slider.addEventListener('input', change);
    change();
  });
  root.querySelectorAll('[data-model="exposure"]').forEach((model) => {
    const slider = model.querySelector('input');
    const change = () => {
      const span = Number(slider.value);
      const width = 40 * span;
      const peak = 400 / span;
      const x = 58 + width / 3;
      const y = 208 - 1.76 * peak;
      model.querySelector('.g-curve').setAttribute('d',
        'M58 208c' + width / 3 + ' ' + (-1584 / span) + ' ' + 2 * width / 3 + ' 0 ' + width + ' 0');
      model.querySelector('.g-rule').setAttribute('d', 'M' + x + ' ' + y + 'V208');
      model.querySelector('circle').setAttribute('cx', x);
      model.querySelector('circle').setAttribute('cy', y);
      model.querySelector('b').textContent = slider.value;
      const hour = Number((span / 3).toFixed(2));
      const value = Number(peak.toFixed(1));
      model.querySelector('output').textContent = zh
        ? '峰值' + value + '，在第' + hour + '小时出现'
        : 'Peak of ' + value + ' at ' + hour + ' hours';
    };
    slider.addEventListener('input', change);
    change();
  });
  root.querySelectorAll('[data-model="growth"]').forEach((model) => {
    const slider = model.querySelector('input');
    const square = model.querySelector('.g-expanded');
    const change = () => {
      const height = 1 + Number(slider.value) / 100;
      const area = height * height;
      const side = 150 * height;
      const bmi = 100 * (1.02 / area - 1);
      square.setAttribute('height', side);
      square.setAttribute('width', side);
      square.setAttribute('y', 190 - side);
      model.querySelector('b').textContent = slider.value + '%';
      model.querySelector('.g-area').textContent = Number((area * 100).toFixed(2)) + '%';
      const sign = Math.abs(bmi) < .05 ? '' : (bmi < 0 ? '−' : '+');
      model.querySelector('output').textContent = sign + Math.abs(bmi).toFixed(1) + '%';
    };
    slider.addEventListener('input', change);
    change();
  });
  root.querySelectorAll('[data-model="oxygen"]').forEach((model) => {
    const slider = model.querySelector('input');
    const dips = model.querySelectorAll('polygon');
    const change = () => {
      const duration = Number(slider.value);
      const halfWidth = .65 * duration;
      dips.forEach((dip, i) => {
        const x = 126.5 + 117 * i;
        dip.setAttribute('points', (x - halfWidth) + ',28 ' + x + ',148 ' + (x + halfWidth) + ',28');
      });
      model.querySelector('b').textContent = duration + (zh ? ' 秒' : ' s');
      model.querySelector('output').textContent = (duration / 5) + ' %·min';
    };
    slider.addEventListener('input', change);
    change();
  });
  root.querySelectorAll('[data-model="urine"]').forEach((model) => {
    const slider = model.querySelector('input');
    const water = model.querySelector('rect');
    const bars = model.querySelectorAll('.g-concentration');
    const labels = model.querySelectorAll('.g-solute');
    const change = () => {
      const volume = Number(slider.value);
      const albumin = Number((6000 / volume).toFixed(2)) + ' mg/L';
      const creatinine = Number((120 / volume).toFixed(3)) + ' g/L';
      water.setAttribute('height', volume * .8);
      water.setAttribute('y', 190 - volume * .8);
      water.setAttribute('opacity', 44 / volume);
      bars.forEach((bar) => bar.setAttribute('width', 16300 / volume));
      labels[0].textContent = albumin;
      labels[1].textContent = creatinine;
      model.querySelector('b').textContent = volume + ' mL';
      model.querySelector('output').textContent = albumin + ' ÷ ' + creatinine + ' ≈ 50 mg/g';
    };
    slider.addEventListener('input', change);
    change();
  });
  root.querySelectorAll('[data-model="halves"]').forEach((model) => {
    const slider = model.querySelector('input');
    const change = () => {
      const t = Number(slider.value);
      const left = Math.pow(.5, t);
      const x = 54 + t * 80;
      const point = model.querySelector('circle');
      model.querySelector('.g-rule').setAttribute('d', 'M' + x + ' 22V222');
      point.setAttribute('cx', x);
      point.setAttribute('cy', 222 - 200 * left);
      model.querySelector('b').textContent = String(t);
      model.querySelector('output').textContent = Number((left * 100).toFixed(3)) + '%';
    };
    slider.addEventListener('input', change);
    change();
  });
  root.querySelectorAll('[data-model="missing"]').forEach((model) => {
    const slider = model.querySelector('input');
    const missing = model.querySelectorAll('rect');
    const change = () => {
      const count = Number(slider.value);
      missing.forEach((box, i) => box.setAttribute('fill', i < count ? 'var(--accent)' : 'none'));
      model.querySelector('b').textContent = String(count);
      model.querySelector('output').textContent = (48 + count) + '%';
    };
    slider.addEventListener('input', change);
    change();
  });
  root.querySelectorAll('[data-model="risk"]').forEach((model) => {
    const slider = model.querySelector('input');
    const bars = model.querySelectorAll('.g-nrisk');
    const labels = model.querySelectorAll('.g-tally');
    const change = () => {
      const base = Number(slider.value);
      model.querySelector('b').textContent = base + '%';
      const counts = [10 * base, 8 * base];
      counts.forEach((count, i) => {
        bars[i].setAttribute('width', 528 * count / 300);
        labels[i].textContent = count + ' / 1,000';
      });
      model.querySelector('output').textContent = zh
        ? '每1,000人中分别有' + counts[0] + '人和' + counts[1] + '人发生事件，减少' + (2 * base) + '人。'
        : counts[0] + ' versus ' + counts[1] + ' events per 1,000 people. ' + (2 * base) + ' fewer.';
    };
    slider.addEventListener('input', change);
    change();
  });
  const jump = $('g-jump');
  const save = $('g-save');
  const resume = $('g-resume');
  const progress = root.querySelector('progress');
  const headings = [...root.querySelectorAll('.g-heading, #sources')];
  const figures = [...root.querySelectorAll('.g-body > figure')];
  const anchors = [...root.querySelectorAll('.g-rail nav a')];
  const rail = root.querySelector('.g-rail');
  const switcher = document.querySelector('.lang-switch');
  const topLink = switcher.getAttribute('href');
  const readerLanguage = switcher.cloneNode(true);
  readerLanguage.id = 'g-read-lang';
  readerLanguage.className = '';
  $('g-size').after(readerLanguage);
  let current = '';
  const bookmark = () => {
    const entry = saved();
    const own = entry?.chapter === n && $(entry.section);
    const selected = !!own && entry.section === current;
    resume.hidden = !own || selected;
    if (own) {
      resume.href = '#' + entry.section;
      resume.textContent = entry.section === 'g-intro' ? (zh ? '返回引言' : 'Intro ↩') :
        (zh ? '返回第' : 'Go to §') + entry.section.slice(1) + (zh ? '节' : '');
    }
    save.disabled = current === 'sources';
    save.setAttribute('aria-pressed', String(selected));
    save.textContent = selected ? (zh ? '已收藏 ✓' : 'Saved ✓') : (zh ? '收藏本节' : 'Bookmark');
    save.title = zh ? '在本浏览器保存一个章节位置' : 'Keep one place in this browser';
  };
  const track = () => {
    const offset = Math.max(94, root.querySelector('.g-tools').offsetHeight + 38);
    let i = 0;
    while (i + 1 < headings.length && headings[i + 1].getBoundingClientRect().top <= offset) i++;
    const start = headings[0].getBoundingClientRect().top - offset;
    const end = headings[headings.length - 1].getBoundingClientRect().top - offset;
    progress.value = Math.max(0, Math.min(100, -100 * start / Math.max(1, end - start)));
    const figure = figures.find((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top <= offset && rect.bottom > offset;
    });
    const here = figure?.id || (start > 0 ? 'g-intro' : headings[i].id);
    if (jump.value !== here) jump.value = here;
    const link = topLink + (here === 'g-intro' ? '' : '#' + here);
    if (switcher.getAttribute('href') !== link) {
      switcher.setAttribute('href', link);
      readerLanguage.setAttribute('href', link);
    }
    const section = start > 0 ? 'g-intro' : headings[i].id;
    if (current === section) return;
    current = section;
    anchors.forEach((a, index) => {
      if (i === index && current !== 'g-intro') a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    if (rail.clientHeight && rail.scrollHeight > rail.clientHeight) {
      const active = anchors[i].getBoundingClientRect();
      const box = rail.getBoundingClientRect();
      if (active.top < box.top || active.bottom > box.bottom) {
        rail.scrollTop += active.top - box.top - rail.clientHeight / 3;
      }
    }
    bookmark();
  };
  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; track(); });
  };
  jump.addEventListener('change', () => { location.hash = jump.value; });
  save.addEventListener('click', () => {
    try {
      if (save.getAttribute('aria-pressed') === 'true') localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify({ chapter: n, section: current }));
      bookmark();
    } catch {
      save.textContent = zh ? '浏览器无法保存' : 'Storage unavailable';
    }
  });
  $('g-size').addEventListener('click', (e) => {
    const top = root.querySelector('.g-tools').offsetHeight + 14;
    const anchor = [...root.querySelector('.g-body').children].find((el) =>
      el.getBoundingClientRect().bottom > top);
    const before = anchor?.getBoundingClientRect().top;
    const large = root.classList.toggle('g-large');
    e.currentTarget.setAttribute('aria-pressed', String(large));
    e.currentTarget.textContent = large ? 'A−' : 'A+';
    e.currentTarget.setAttribute('aria-label', large
      ? (zh ? 'A− · 恢复正文大小' : 'A− · Restore text size')
      : (zh ? 'A+ · 放大正文' : 'A+ · Larger text'));
    if (anchor && before < innerHeight) window.scrollBy(0, anchor.getBoundingClientRect().top - before);
    schedule();
  });
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('hashchange', track);
  window.addEventListener('resize', schedule);
  window.addEventListener('storage', bookmark);
  window.addEventListener('pageshow', () => { track(); bookmark(); });
  track();
})();
