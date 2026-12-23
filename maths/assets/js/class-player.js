/* The class player: a narrated class drawn live on the lesson page. No film: the scenes are SVG and HTML, drawn again
   for every frame while the narration plays, so they are sharp at every size.
   A class is video/<lang>/<course>/<chapter>.js (scenes, times of the steps, captions) and .mp3 (the voice), both made
   by /videos/maths-linear-algebra/build.py. The <audio> element of the page is the clock; lesson.js drives it from the
   chapter buttons. Everything visible lives in a shadow root, so the styles of the page and of the class do not meet. */
(() => {
  'use strict';
  const MA = (window.MA = window.MA || {});
  const FADE = 0.55, W = 1280, H = 720;
  const smooth = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

  /** Draws the scenes into `stage` (1280 x 720). seek(t) shows the moment t; it depends on nothing but t. */
  MA.classStage = (stage, scenes, steps) => {
    const starts = scenes.map((_, i) => steps.find((s) => s.scene === i).start);
    const at = (t) => { const k = steps.findIndex((s) => t < s.end); return steps[k < 0 ? steps.length - 1 : k]; };
    const num = (v, none) => (v === undefined ? none : +v);
    const build = (i) => {
      const sc = scenes[i];
      if (sc.el) return sc;
      const el = document.createElement('section');
      el.className = 'scene ' + (sc.cls || '');
      el.innerHTML = sc.html;
      el.style.display = 'none';
      stage.appendChild(el);
      el.querySelectorAll('.m, .M').forEach((n) => window.katex.render(n.textContent, n, { displayMode: n.classList.contains('M'), throwOnError: true, trust: true }));
      sc.fx = [...el.querySelectorAll('[data-s], [data-u], [data-hl]')].map((n) => ({
        n, from: num(n.dataset.s, -1), until: num(n.dataset.u, 1e9), gone: n.dataset.gone !== undefined, hl: (n.dataset.hl || '').split(',').filter(Boolean).map(Number),
      }));
      sc.el = el;
      return sc;
    };
    let on = null, last = '';
    const seek = (t) => {
      const st = at(t), sc = build(st.scene), tl = t - st.start, u = Math.max(0, Math.min(1, tl / (st.end - st.start)));
      if (on !== sc) { if (on) on.el.style.display = 'none'; sc.el.style.display = ''; on = sc; }
      sc.el.style.opacity = st.scene === 0 ? 1 : smooth((t - starts[st.scene]) / 0.45);
      sc.fx.forEach((f) => {
        const hidden = st.step >= f.until || st.step < f.from;
        const op = hidden ? 0 : st.step === f.from ? smooth(tl / FADE) : 1;
        f.n.style.opacity = op;
        f.n.style.transform = op > 0 && op < 1 ? `translateY(${((1 - op) * 16).toFixed(2)}px)` : '';
        f.n.style.display = st.step >= f.until || (f.gone && hidden) ? 'none' : '';
        if (f.hl.length) f.n.classList.toggle('hl', f.hl.includes(st.step));
      });
      const anim = !!sc.steps[st.step].anim, key = st.scene + ':' + st.step;
      if (sc.draw && (anim || last !== key)) sc.draw(sc.el, st.step, anim ? u : 1);
      last = key;
    };
    return { seek, build, sceneAt: (t) => at(t).scene };
  };

  // ---------- the player on a lesson page ----------
  const ICON = {
    play: '<path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/>',
    pause: '<path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor"/>',
    again: '<path d="M12 5a7 7 0 1 1-6.6 4.7M5 4v6h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    cc: '<rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 10.6a2.2 2.2 0 1 0 0 2.8M17.4 10.6a2.2 2.2 0 1 0 0 2.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
    sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.5 6.5a7.8 7.8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    mute: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
  const clockText = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  const script = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });
  const pref = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private window */ } } };

  function mount(host) {
    const audio = host.querySelector('audio'), d = host.dataset, root = host.attachShadow({ mode: 'open' }), total = +d.duration;
    audio.controls = false;
    root.innerHTML = `<link rel="stylesheet" href="${d.katexCss}"><link rel="stylesheet" href="${d.css}">
      <div class="p-player">
        <div class="p-screen"><div class="stage"></div><button type="button" class="p-big"></button><p class="p-msg" hidden></p></div>
        <p class="p-cc" hidden></p>
        <div class="p-bar"><button type="button" class="p-play"></button><span class="p-time"></span>
          <input type="range" class="p-seek" min="0" max="${total}" step="0.1" value="0">
          <select class="p-rate">${[0.75, 1, 1.25, 1.5, 1.75, 2].map((r) => `<option value="${r}"${r === 1 ? ' selected' : ''}>${r}×</option>`).join('')}</select>
          <button type="button" class="p-ccb">${svg('cc')}</button><button type="button" class="p-mute"></button><button type="button" class="p-full">${svg('full')}</button></div>
      </div>`;
    const $ = (s) => root.querySelector(s);
    const screen = $('.p-screen'), stageEl = $('.stage'), big = $('.p-big'), play = $('.p-play'), bar = $('.p-seek'), time = $('.p-time'), cc = $('.p-cc'), ccb = $('.p-ccb'), mute = $('.p-mute'), full = $('.p-full'), rate = $('.p-rate'), msg = $('.p-msg');
    const name = (b, s) => { b.setAttribute('aria-label', s); b.title = s; };
    name(bar, MA.t('Position in the class')); name(rate, MA.t('Speed')); name(ccb, MA.t('Captions')); name(full, MA.t('Full screen'));

    let film = null, stage = null, asked = null, shownCue = null;
    const fail = () => { msg.hidden = false; msg.textContent = MA.t('The class could not be loaded. Reload the page to try again.'); };
    // the scenes come with the page, for the opening picture; KaTeX is fetched when somebody shows interest
    const loaded = script(d.src).then(() => { film = window.MA_CLASS[d.key]; stage = MA.classStage(stageEl, film.scenes, film.steps); });
    const formulas = () => (asked = asked || (window.katex ? Promise.resolve() : script(d.katex)).then(() => {
      document.fonts.forEach((f) => { if (/KaTeX_(Main|Math|AMS|Size)/.test(f.family)) f.load().catch(() => 0); });
    }));
    ['pointerenter', 'focusin'].forEach((e) => host.addEventListener(e, () => formulas().catch(() => 0), { once: true }));

    const idle = window.requestIdleCallback ? (f) => window.requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 200);
    let ahead = -1, wanted = 0;
    const show = (t) => {
      wanted = t;
      if (!stage) return;
      const i = stage.sceneAt(t);
      if (i > 0 && !window.katex) { formulas().then(() => show(wanted)).catch(fail); return; }
      stage.seek(t);
      if (window.katex && ahead !== i) { ahead = i; if (i + 1 < film.scenes.length) idle(() => stage.build(i + 1)); }   // the next scene is typeset before it is needed
      if (!cc.hidden) {
        const cue = film.cues.find((c) => t >= c[0] && t < c[1]) || null;
        if (cue !== shownCue) { shownCue = cue; cc.textContent = cue ? cue[2] : ''; }
      }
    };
    const opening = Math.min(4, total / 2);   // the title scene, well under way
    const panel = () => {
      const t = audio.currentTime;
      if (root.activeElement !== bar || !audio.paused) bar.value = t;
      bar.style.setProperty('--p', (100 * t / total).toFixed(2) + '%');
      bar.setAttribute('aria-valuetext', clockText(t));
      time.textContent = `${clockText(t)} / ${clockText(total)}`;
    };
    // the audio clock moves in small jumps in some browsers: run on between them, and stay close to it
    let now = 0, stamp = 0, raf = 0;
    const tick = (ms) => {
      const dt = Math.min(0.25, (ms - stamp) / 1000), off = audio.currentTime - now - dt * audio.playbackRate;
      now = audio.seeking || audio.readyState < 3 || Math.abs(off) > 0.15 ? audio.currentTime : now + dt * audio.playbackRate + off * 0.1;
      stamp = ms;
      show(Math.min(now, total - 0.01));
      raf = requestAnimationFrame(tick);
    };
    const started = () => audio.currentTime > 0 || !audio.paused;
    big.innerHTML = svg('play'); name(big, MA.t('Play'));
    const label = { play: MA.t('Play'), pause: MA.t('Pause'), again: MA.t('Play again'), mute: MA.t('Mute'), sound: MA.t('Sound on') };
    const state = () => {
      const p = !audio.paused && !audio.ended, k = audio.ended ? 'again' : p ? 'pause' : 'play';
      play.innerHTML = svg(k); name(play, label[k]);
      big.hidden = p || started();   // only on the opening picture: later it would cover what one stopped to read
      mute.innerHTML = svg(audio.muted ? 'mute' : 'sound'); name(mute, audio.muted ? label.sound : label.mute);
      ccb.setAttribute('aria-pressed', String(!cc.hidden));
    };
    const toggle = () => { if (audio.paused || audio.ended) audio.play().catch(fail); else audio.pause(); };
    const jump = (t) => { audio.currentTime = Math.max(0, Math.min(total - 0.05, t)); };

    audio.addEventListener('play', () => { formulas().catch(fail); msg.hidden = true; cancelAnimationFrame(raf); now = audio.currentTime; stamp = performance.now(); raf = requestAnimationFrame(tick); state(); });
    ['pause', 'ended'].forEach((e) => audio.addEventListener(e, () => { cancelAnimationFrame(raf); show(Math.min(audio.currentTime, total - 0.01)); panel(); state(); }));
    audio.addEventListener('timeupdate', panel);
    audio.addEventListener('seeked', () => { if (audio.paused) show(Math.min(audio.currentTime, total - 0.01)); panel(); state(); });
    audio.addEventListener('error', fail);
    play.addEventListener('click', toggle); big.addEventListener('click', toggle); stageEl.addEventListener('click', toggle);
    bar.addEventListener('input', () => { const t = +bar.value; now = t; jump(t); show(Math.min(t, total - 0.01)); });
    rate.addEventListener('change', () => { audio.playbackRate = +rate.value; });
    mute.addEventListener('click', () => { audio.muted = !audio.muted; state(); });
    const captions = (on) => { cc.hidden = !on; shownCue = undefined; pref.set('ma-class-captions', on ? '1' : '0'); state(); show(wanted); };
    ccb.addEventListener('click', () => captions(cc.hidden));
    // full screen; an iPhone allows it for films only, so there the player covers the page instead
    const fullscreen = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (host.requestFullscreen) host.requestFullscreen().catch(() => host.classList.toggle('is-over'));
      else host.classList.toggle('is-over');
    };
    full.addEventListener('click', fullscreen);
    host.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = root.activeElement, k = e.key.toLowerCase();
      if (el === rate) return;
      if (k === ' ' ? !(el && el.tagName === 'BUTTON') : k === 'k') toggle();
      else if (k === 'arrowleft' || k === 'arrowright') jump(audio.currentTime + (k === 'arrowleft' ? -5 : 5));
      else if (k === 'c') captions(cc.hidden);
      else if (k === 'f') fullscreen();
      else if (k === 'm') mute.click();
      else if (k === 'escape' && host.classList.contains('is-over')) host.classList.remove('is-over');
      else return;
      e.preventDefault();
    });

    const fit = () => { const s = Math.min(screen.clientWidth / W, screen.clientHeight / H); stageEl.style.transform = `translate(${(screen.clientWidth - W * s) / 2}px, ${(screen.clientHeight - H * s) / 2}px) scale(${s})`; };
    new ResizeObserver(fit).observe(screen);
    if (pref.get('ma-class-captions') === '1') cc.hidden = false;
    panel(); state();
    const styled = Promise.all([...root.querySelectorAll('link')].map((l) => new Promise((ok) => { l.onload = l.onerror = ok; })));
    Promise.all([loaded, styled]).then(() => { host.dataset.ready = ''; fit(); show(started() ? audio.currentTime : opening); }).catch(fail);
  }
  document.querySelectorAll('.class-player').forEach(mount);
})();
