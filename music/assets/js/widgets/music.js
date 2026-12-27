/* Music Theory & Acoustics Atlas
 * Diagrams are scaled from a 520 × 232 drawing surface. Numbers below the drawing
 * give a text equivalent of the changing state. Audio is opt-in, brief and local.
 */
(() => {
  'use strict';

  const {el, ui, zh} = window.MA;
  const tr = (en, cn) => zh ? cn : en;
  const ink = 'var(--ink)', dim = 'var(--ink-2)', rule = 'var(--rule-2)', grid = 'var(--grid)';
  const blue = 'var(--series-1)', red = 'var(--series-2)', green = 'var(--series-3)', violet = 'var(--series-4)';
  const tau = 2 * Math.PI;
  const fmt = (v, d = 2) => String(+v.toFixed(d)).replace(/^-/, '−');
  const sign = (x, digits) => (x > 0 ? '+' : '') + fmt(x, digits);
  const times = (n, fn) => Array.from({length: n}, (_, i) => fn(i));
  const mtof = m => 440 * 2 ** ((m - 69) / 12);
  const logCents = r => 1200 * Math.log2(r);
  const cent = v => fmt(v) + tr(' cents', ' 音分');
  const hz = v => fmt(v) + ' Hz';
  const ms = v => fmt(v, 3) + ' ms';
  const note = v => String(v).replace(/b/g, '♭');
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  const field = (key, label, min, max, step, value, format) => ({key, label, min, max, step, value, format});
  const menu = (key, label, ids, names, value) => ({key, label, value, options: ids.map((id, i) => [id, names ? names[i] : note(id)])});
  const val = (en, cn, v) => ui.kv(tr(en, cn), v);

  // A single gain stage for a single user-selected sound. No microphone, autoplay,
  // background audio, score sequences or remote files. Normalise the worst-case sum.
  let context, active, pending, ticket = 0;
  function quiet() {
    ticket++;
    if (pending) { pending(); pending = null; }
    if (!active) return;
    const {bus, sources, done} = active;
    active = null;
    const t = context.currentTime;
    bus.gain.cancelScheduledValues(t);
    bus.gain.setTargetAtTime(0, t, 0.004);
    sources.forEach(src => { try { src.stop(t + 0.025); } catch (_) { /* already ended */ } });
    done();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) quiet(); });
  window.addEventListener('pagehide', quiet);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') quiet(); });
  async function listen(sound, done) {
    quiet();
    const id = ticket;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw new Error('audio');
    if (!context || context.state === 'closed') context = new AC();
    // The browser can defer the first activation. Stop or a second button
    // must restore the old control even while its promise is still pending.
    pending = done;
    try { await context.resume(); }
    finally { if (id === ticket) pending = null; }
    if (id !== ticket) return;
    const {tones, attack = 0.015, sustain = 1.35, release = 0.06, gain = 1} = sound;
    const bus = context.createGain();
    bus.connect(context.destination);
    const t = context.currentTime + 0.01;
    const end = t + sustain + release;
    const sources = [];
    const total = tones.reduce((s, x) => s + (x[1] ?? 1), 0);
    bus.gain.value = 0.08 * gain / Math.max(1, total);
    for (const [f, a = 1, phase = 0] of tones) {
      if (!a || f < 20 || f > 8000 || f >= context.sampleRate / 2) continue;
      const src = context.createOscillator();
      const env = context.createGain();
      src.frequency.value = f;
      if (phase) src.setPeriodicWave(context.createPeriodicWave(
        new Float32Array([0, Math.sin(phase)]), new Float32Array([0, Math.cos(phase)]),
        {disableNormalization: true}));
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(a, t + attack);
      env.gain.setValueAtTime(a, t + sustain);
      env.gain.linearRampToValueAtTime(0, end);
      src.connect(env).connect(bus);
      src.start(t);
      src.stop(end + 0.01);
      sources.push(src);
    }
    if (!sources.length) { bus.disconnect(); done(); return; }
    active = {bus, sources, done};
    sources[0].onended = () => {
      bus.disconnect();
      if (active && active.bus === bus) { active = null; done(); }
    };
  }

  function drawing(svg) {
    const add = (tag, attrs) => svg.append(el(tag, attrs));
    const line = (x1, y1, x2, y2, stroke = rule, width = 1.6, dash) =>
      add('line', {x1, y1, x2, y2, stroke, 'stroke-width':width, 'stroke-dasharray':dash, 'stroke-linecap':'round'});
    const rect = (x, y, width, height, fill, radius = 4, opacity = 1) =>
      add('rect', {x, y, width, height, fill, rx:radius, opacity});
    const dot = (cx, cy, r, fill = blue) => add('circle', {cx, cy, r, fill});
    const text = (x, y, label, fill = ink, size = 16, anchor = 'middle') => add('text', {
      x, y, fill, text:label, 'text-anchor':anchor, 'font-size':size, 'font-weight':600, 'dominant-baseline':'middle'
    });
    const path = (d, stroke = blue, width = 2.6, fill = 'none', dash) => add('path', {
      d, fill, stroke, 'stroke-width':width, 'stroke-linejoin':'round', 'stroke-linecap':'round', 'stroke-dasharray':dash
    });
    function curve(fn, x1 = 30, x2 = 490, color = blue, width = 2.6, n = 500, dash) {
      const points = times(n+1, i => ((x2-x1)*i/n+x1).toFixed(2) + ',' + fn(i/n).toFixed(2));
      path('M'+points.join(' L'), color, width, 'none', dash);
    }
    function measure(x1, x2, y, label, color = dim) {
      line(x1, y-5, x1, y+5, color);
      line(x2, y-5, x2, y+5, color);
      line(x1, y, x2, y, color);
      text((x1+x2)/2, y-15, label, color);
    }
    function ticks(count, labels, top = 48, bottom = 184, x1 = 30, x2 = 490) {
      times(count+1, i => {
        const x = x1 + (x2-x1)*i/count;
        line(x, top, x, bottom, grid);
        text(x, bottom+22, labels(i), dim, 15);
      });
    }
    function title(left, right) {
      text(24, 24, left, ink, 17, 'start');
      if (right) text(496, 24, right, dim, 16, 'end');
    }
    return {add, line, rect, dot, text, path, curve, measure, ticks, title};
  }

  // Keep control values within each model's domain even when the Lab editor
  // supplies unexpected settings. Reset always returns to the embedded example.
  function lab(type, fields, render) {
    MA.widget(type, (stage, cfg) => {
      const svg = el('svg', {viewBox:'0 0 520 232', role:'img', style:{display:'block',width:'100%',height:'auto'}});
      if (cfg.title) ui.title(stage, cfg.title);
      stage.append(svg);
      const controls = ui.bar(stage), actions = ui.bar(stage), info = ui.info(stage);
      const d = drawing(svg), inputs = [], state = {};
      let sounds = [];
      const audioButtons = [];
      function redraw() {
        quiet();
        // The cross-rhythm grid is the LCM of both pulse counts.
        if (type === 'cross-rhythm') {
          const cursor = inputs.find(([key]) => key === 'cursor')[1];
          cursor.input.max = state.top*state.bottom/gcd(state.top,state.bottom)-1;
          cursor.set(Math.min(cursor.get(), Number(cursor.input.max)));
          state.cursor = cursor.get();
        }
        svg.replaceChildren();
        const result = render(d, state);
        info.set(...result.readings);
        svg.setAttribute('aria-label', Array.from(info.el.children, s => s.textContent).join(' · '));
        sounds = result.sounds || [];
        if (audioButtons.length !== sounds.length) {
          audioButtons.length = 0;
          actions.replaceChildren();
          sounds.forEach((s, i) => {
            const btn = ui.button(actions, {label:s.label, primary:true, onClick:async () => {
              if (btn.getAttribute('aria-pressed') === 'true') { quiet(); return; }
              const done = () => { btn.setAttribute('aria-pressed','false'); btn.textContent = sounds[i].label; };
              btn.textContent = tr('Stop', '停止');
              btn.setAttribute('aria-pressed','true');
              try {
                await listen(sounds[i], done);
              } catch (_) {
                done();
                notice.textContent = tr('Audio unavailable. The diagram still works.', '无法播放声音，图形仍可操作。');
              }
            }});
            btn.setAttribute('aria-pressed','false');
            audioButtons.push(btn);
          });
          const notice = el('span', {class:'small muted', role:'status', text:tr('Start with low volume.', '请先调低音量。')});
          actions.append(notice);
          actions.append(reset);
        }
        audioButtons.forEach((btn, i) => {
          btn.textContent = sounds[i].label;
          btn.setAttribute('aria-pressed','false');
        });
      }
      fields.forEach(f => {
        const commit = v => { state[f.key] = v; redraw(); };
        let ctrl;
        if (f.options) {
          const v = f.options.some(([id]) => id === cfg[f.key]) ? cfg[f.key] : f.value;
          ctrl = ui.select(controls, {label:f.label, value:v, options:f.options, onChange:commit});
          ctrl.el.style.flexWrap = 'wrap';
          ctrl.el.querySelector('select').style.maxWidth = '100%';
        } else {
          let number;
          try { number = MA.cfg.num(cfg[f.key], f.value); }
          catch (_) { number = f.value; }
          const v = Math.max(f.min, Math.min(f.max, Number.isFinite(number) ? number : f.value));
          ctrl = ui.slider(controls, {label:f.label, min:f.min, max:f.max, step:f.step, value:v, fmt:f.format, onInput:commit});
          ctrl.input.style.minWidth = '40px';
        }
        state[f.key] = ctrl.get();
        inputs.push([f.key, ctrl, state[f.key]]);
      });
      const reset = ui.button(actions, {label:tr('Reset','复位'), onClick:() => {
        inputs.forEach(([key, ctrl, v]) => {
          if (key === 'cursor') ctrl.input.max = 29;
          state[key] = v;
          ctrl.set(v);
        });
        redraw();
      }});
      reset.style.marginLeft = 'auto';
      redraw();
    });
  }

  const sound = (frequencies, label = tr('Listen', '试听')) => ({label, tones:frequencies.map(f => [f])});
  const frequency = field('hz', tr('Frequency','频率'), 100, 880, 1, 440, hz);
  lab('cycles', [frequency, field('phase', tr('Phase','初相位'), 0, 360, 5, 0, x=>x+'°')], (d, v) => {
    const phase = v.phase/360;
    const y = u => 127 - 57*Math.sin(tau*(phase+v.hz*u/100));
    d.title(tr('Relative pressure','相对声压'), tr('Time in ms','时间 / 毫秒'));
    d.ticks(5, n => n*2, 54, 190);
    d.line(30,127,490,127);
    d.curve(y);
    const end = 100/v.hz;
    d.measure(30,30+460*end,64,'T',violet);
    [0,end].forEach(x => {d.line(30+x*460,64,30+x*460,y(x), violet,1.3,'4 4'); d.dot(30+x*460,y(x),5,violet);});
    return {
      readings:[val('Period','周期',ms(1000/v.hz)),val('Cycles in 10 ms','10 毫秒内的周期数',fmt(v.hz/100))],
      sounds:[{label:tr('Hear tone','听纯音'), tones:[[v.hz,1,phase*tau]]}]
    };
  });
  lab('levels', [field('db',tr('Change','声级差'),-36,0,0.5,-6,x=>fmt(x)+' dB')], (d, v) => {
    const a = 10**(v.db/20);
    d.title(tr('Peak pressure','声压峰值'),tr('Same frequency','同一频率'));
    [1,a].forEach((amp,i) => {
      const y = 83 + i*89, c = i ? red : blue;
      d.text(28,y,i?'B':'A',dim,18);
      d.line(58,y,490,y);
      d.curve(x=>y-36*amp*Math.sin(tau*x*3),58,490,c);
    });
    return {
      readings:[val('Pressure B/A','声压比 B/A',fmt(a,4)),val('Intensity B/A','声强比 B/A',fmt(a*a,5))],
      sounds:[sound([330],tr('Reference A','参考音 A')), {...sound([330],tr('Compare B','对比音 B')),gain:a}]
    };
  });
  lab('beats',[frequency,field('gap',tr('Difference','频率差'),0,12,0.5,2,hz)], (d,v) => {
    d.title(tr('Envelope magnitude','包络幅度'),tr('Time in seconds','时间 / 秒'));
    d.ticks(4,x=>x/2);
    d.line(30,184,490,184);
    const env = x => 184 - 123*Math.abs(Math.cos(Math.PI*v.gap*x*2));
    d.curve(env,30,490,blue,3,900);
    if (v.gap) times(Math.floor(v.gap*2)+1,i => d.dot(30+230*i/v.gap,61,4.5,red));
    return {
      readings:[val('Frequencies','频率',hz(v.hz)+' + '+hz(v.hz+v.gap)),val('Beats per second','每秒拍数',v.gap),
        val('Peak spacing','峰间隔',v.gap ? fmt(1/v.gap,3)+' s':'—')],
      sounds:[{...sound([v.hz,v.hz+v.gap],tr('Hear both','同时试听')),sustain:4}]
    };
  });

  // The letter index runs C D E F G A B, independent of chromatic distance.
  const letters = 'CDEFGAB';
  const naturals = [0,2,4,5,7,9,11];
  const sharpNames = ['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B','C'];
  const flatNames = ['C','D♭','D','E♭','E','F','G♭','G','A♭','A','B♭','B','C'];
  function staff(d, bottom, gap, clef, x1 = 53, x2 = 468) {
    times(5,i => d.line(x1,bottom-i*gap,x2,bottom-i*gap,dim,1.5));
    const x = x1 + 37, y = bottom - (clef==='treble'?1:3)*gap;
    const g = 'translate('+x+' '+y+') scale('+gap/20+')';
    if (clef==='treble') {
      // The inner swirl encloses the G line.
      d.add('path',{transform:g,d:'M-7 10 C-27 -10 5 -34 15 -9 C29 26 -25 31 -27 2 C-29 -28 27 -52 10 -82 C-9 -66 -5 -39 0 -15 L10 32 C15 59 -16 62 -16 43',
        fill:'none',stroke:ink,'stroke-linecap':'round','stroke-width':4.4});
      d.add('circle',{transform:g,cx:-15,cy:43,r:6.5,fill:ink});
    } else {
      d.add('path',{transform:g,d:'M-20 2 C-21 -23 15 -27 14 -1 C14 22 -7 33 -25 43 Q5 25 6 2 C8 -19 -14 -21 -17 -3Z',fill:ink,stroke:ink,'stroke-width':1.5});
      [[-14,2,7],[25,10,3.3],[25,-10,3.3]].forEach(([cx,cy,r])=>d.add('circle',{transform:g,cx,cy,r,fill:ink}));
    }
  }
  function noteHead(d,x,pos,bottom,gap,colour,stem = false) {
    const y = bottom-pos*gap/2;
    for (let i=-2; i>=pos; i-=2) d.line(x-gap,bottom-i*gap/2,x+gap,bottom-i*gap/2,dim);
    for (let i=10; i<=pos; i+=2) d.line(x-gap,bottom-i*gap/2,x+gap,bottom-i*gap/2,dim);
    d.add('ellipse',{cx:x,cy:y,rx:gap*0.64,ry:gap*0.45,fill:colour,transform:'rotate(-21 '+x+' '+y+')'});
    if (stem) {
      const direction = pos < 4 ? 1 : -1;
      const xx = x+direction*gap*0.57;
      d.line(xx,y,xx,y-direction*gap*3.4,colour,2.2);
    }
  }
  lab('staff',[menu('clef',tr('Clef','谱号'),['treble','bass'],[tr('Treble','高音谱号'),tr('Bass','低音谱号')],'treble'),
    field('position',tr('Staff steps','线间级数'),-4,12,1,-2,x=>sign(x,0))], (d,v) => {
    const high = v.clef==='treble';
    const absolute = (high?30:18) + v.position;
    const name = letters[absolute%7]+Math.floor(absolute/7);
    const freq = mtof(12*(1+Math.floor(absolute/7))+naturals[absolute%7]);
    const ref = high ? 2 : 6;
    d.title(tr('Reference line','基准线')+'  '+(high?'G4':'F3'), name);
    staff(d,154,20,v.clef);
    d.line(131,154-10*ref,467,154-10*ref,violet,2.6);
    noteHead(d,292,v.position,154,20,blue,true);
    const location = v.position%2===0 ? tr('Line','线') : tr('Space','间');
    return {readings:[val('Position','位置',location),val('Steps from reference','相对基准线的级数',sign(v.position-ref,0)),
      val('Pitch','音高',name+' · '+hz(freq))],sounds:[sound([freq])]};
  });

  function keyboard(d,active,spellings) {
    const whites = [...naturals,12];
    const keyWidth = 58;
    whites.forEach((n,i)=>{
      const x = 28 + keyWidth*i;
      const hot = active.includes(n);
      d.rect(x,45,keyWidth-2,148,hot?'#b8daff':'#f6f7fa',4);
      d.add('rect',{x,y:45,width:keyWidth-2,height:148,rx:4,fill:'none',stroke:hot?blue:'#818a99','stroke-width':hot?2:1});
      d.text(x+28,171,spellings[n],'#15192b',17);
      if (hot) d.dot(x+28,147,6,'#2a56a0');
    });
    [1,3,6,8,10].forEach(n=>{
      const x = 27 + keyWidth*(whites.indexOf(n-1)+1);
      const hot = active.includes(n);
      d.rect(x-19,45,38,92,hot?'#4a3aa7':'#1e2230',3);
      d.text(x,105,spellings[n],'#ffffff',15);
      if (hot) d.dot(x,72,6,'#ffffff');
    });
    d.text(56,214,'C4',dim);
    d.text(462,214,'C5',dim);
  }
  lab('keyboard',[field('step',tr('Semitones','半音数'),0,12,1,1),
    menu('names',tr('Spelling','书写'),['sharp','flat'],[tr('Sharps','用升号'),tr('Flats','用降号')],'sharp')], (d,v) => {
    const spellings = v.names==='sharp' ? sharpNames : flatNames;
    const name = spellings[v.step]+(v.step===12?'5':'4');
    const freq = mtof(60+v.step);
    d.title(tr('Equal temperament','十二平均律'),name+' · '+hz(freq));
    keyboard(d,[v.step],spellings);
    return {readings:[val('Selected','所选音',name),val('Half steps above C4','高于 C4 的半音数',v.step)],
      sounds:[sound([freq]),sound([mtof(60)],tr('Middle C','中央 C'))]};
  });
  lab('interval',[menu('letter',tr('Letter','基本音名'),'DEFGABC'.split(''),null,'E'),
    field('alter',tr('Accidental','变音记号'),-1,1,1,0,v=>['♭','♮','♯'][v+1])], (d,v) => {
    const index = 'CDEFGABC'.lastIndexOf(v.letter);
    const semis = (index===7 ? 12 : naturals[index])+v.alter;
    const perfect = [3,4,7].includes(index);
    const quality = (perfect ? ['d','P','A'] : ['m','M','A'])[v.alter+1];
    const names = zh ? {P:'纯',A:'增',d:'减',m:'小',M:'大'} : {P:'perfect',A:'augmented',d:'diminished',m:'minor',M:'major'};
    const full = zh ? names[quality]+'一二三四五六七八'[index]+'度' : names[quality]+' '+['unison','second','third','fourth','fifth','sixth','seventh','octave'][index];
    const pair = 'C4 – '+v.letter+['♭','','♯'][v.alter+1]+(index===7?5:4);
    d.title(pair, full);
    staff(d,142,19,'treble');
    noteHead(d,194,-2,142,19,violet,true);
    noteHead(d,355,index-2,142,19,blue,true);
    if (v.alter) d.text(329,142-(index-2)*9.5,v.alter===1?'♯':'♭',ink,24);
    times(14,i => {
      const x = 38+34*i;
      if (i<13) d.line(x,205,x+34,205,i<semis?blue:rule,3);
      d.dot(x,205,i===0 || i===semis ? 6 : 3.5,i<=semis?blue:rule);
    });
    return {readings:[val('Letters','音名字母数',index+1),val('Semitones','半音数',semis),val('Interval','音程',full+' ('+quality+(index+1)+')')],
      sounds:[sound([mtof(60),mtof(60+semis)],tr('Hear interval','听音程'))]};
  });

  // Rhythm diagrams use geometric lengths. No recorded or sequenced music.
  lab('duration',[menu('value',tr('Note','时值'),['1','2','4','8','16'],['1','1/2','1/4','1/8','1/16'],'4'),
    field('dots',tr('Dots','附点'),0,2,1,1),field('bpm',tr('Quarters/min','四分音符/分'),40,180,1,90)], (d,v) => {
    const unit = 4/Number(v.value);
    const length = unit*(2-2**(-v.dots));
    const span = Math.max(2,Math.ceil(length));
    const width = 454/span;
    d.title(tr('Note and dots','音符与附点'),tr('Unit = quarter','单位为四分音符'));
    times(span+1,i=>{
      const x=33+i*width;
      d.line(x,52,x,179,grid);
      d.text(x,202,i,dim);
      if (i<span) d.rect(x+1,137,width-2,39,violet,3,0.85);
    });
    let x = 33;
    times(v.dots+1,i=>{
      const w=width*unit/(2**i);
      d.rect(x,65,Math.max(2,w-1),49,[blue,red,green][i],3);
      x+=w;
    });
    d.line(x,51,x,183,ink,1.6,'4 3');
    return {readings:[val('Quarters','四分音符数',fmt(length,4)),val('Time','时长',ms(length*60000/v.bpm)),
      val('Dot multiplier','附点倍率',fmt(length/unit))]};
  });
  lab('metre',[menu('metre',tr('Metre','拍号'),['2/4','3/4','4/4','6/8','9/8','12/8'],null,'6/8'),
    field('eighths',tr('Eighths/min','八分音符/分'),90,360,1,240)], (d,v) => {
    const [num,den] = v.metre.split('/').map(Number);
    const n = num*8/den, k = den===8?3:2, beats = n/k;
    const w = 466/n;
    d.title(v.metre, tr('Each dot = one eighth','每个点代表一个八分音符'));
    times(beats,j => {
      const x = 27+w*k*j;
      d.rect(x+2,55,w*k-4,124,j%2 ? violet : blue,9,0.12);
      d.text(x+w*k/2,84,j+1);
      d.line(x+12,108,x+w*k-12,108,j%2 ? violet : blue,2.4);
      times(k,i => d.dot(x+(i+0.5)*w,143,i ? 7 : 12,j%2?violet:blue));
      d.text(x+w*k/2,205,fmt(k*60/v.eighths)+' s',dim,15);
    });
    return {readings:[val('Beats per bar','每小节拍数',beats),val('Eighths per beat','每拍八分音符数',k),
      val('Beats/min','每分钟拍数',fmt(v.eighths/k)),val('Bar','小节时长',fmt(n*60/v.eighths)+' s')]};
  });
  lab('cross-rhythm',[field('top',tr('Top','上排'),2,6,1,3),field('bottom',tr('Bottom','下排'),2,6,1,2),
    field('cursor',tr('Cursor','游标'),0,29,1,0)], (d,v) => {
    const common = gcd(v.top,v.bottom), n = v.top*v.bottom/common;
    const index = v.cursor % n;
    d.title(tr('One repeating span','一个循环周期'),tr('Grid','等分格数')+' × '+n);
    const x = i => 34+452*i/n;
    const hits = [];
    times(n+1,i=>d.line(x(i),60,x(i),171,grid));
    [v.top,v.bottom].forEach((k,j)=>{
      const y = 85+j*66, colour = j?red:blue;
      d.line(34,y,486,y,rule);
      times(k,i=>d.dot(x(n*i/k),y,10,colour));
      d.add('circle',{cx:486,cy:y,r:9,fill:'none',stroke:colour,'stroke-width':2.2});
      if (index%(n/k)===0) hits.push(j?tr('bottom','下排'):tr('top','上排'));
    });
    d.line(x(index),48,x(index),182,ink,2.2,'4 3');
    d.text(x(index),207,index,ink,17);
    return {readings:[val('Cell','格号',index),val('Onsets','起拍位置',hits.join(' + ')||tr('neither','均无')),
      val('Joint onsets per span','每周期重合次数',common),val('Steps','间隔格数',n/v.top+' / '+n/v.bottom)]};
  });

  // Spell by both letter and semitone. Keeping the two counts separate ensures
  // that the fifth of B-flat is F and its fourth is E-flat rather than D-sharp.
  const majorSteps = [0,2,4,5,7,9,11,12];
  function spell(root, degree, semitones) {
    const base = letters.indexOf(root[0]);
    const n = base+degree;
    const offset = naturals[base]-(root[1]==='b'?1:0)+semitones - naturals[n%7]-12*Math.floor(n/7);
    return letters[n%7]+['♭♭','♭','','♯','♯♯'][offset+2];
  }
  function staircase(d,names,steps,caption,emphasis = [],numbers = []) {
    d.title(caption,tr('Gaps in semitones','相邻音的半音数'));
    const x = i => 39+i*442/(steps.length-1);
    const y = i => 172 - steps[i]*8.8;
    times(steps.length-1,i=>d.line(x(i),y(i),x(i+1),y(i+1),rule,2.6));
    steps.forEach((s,i)=>{
      const c = i===0 || i===steps.length-1 ? violet : emphasis.includes(i)?red:blue;
      if (i>0) {
        d.text((x(i-1)+x(i))/2,(y(i-1)+y(i))/2-22,s-steps[i-1],dim,15);
      }
      d.line(x(i),y(i)+18,x(i),193,grid);
      d.dot(x(i),y(i),17,c);
      d.text(x(i),y(i)+1,names[i],'#ffffff',16);
      d.text(x(i),209,numbers[i] || (i+1),dim,16);
    });
    return {readings:[val('Notes','音列',names.join(' ')),val('Steps','间隔',steps.slice(1).map((s,i)=>s-steps[i]).join(' · '))]};
  }
  lab('major',[menu('key',tr('Tonic','主音'),['C','G','D','A','E','F','Bb','Eb','Ab'],null,'G')], (d,v) => {
    const names=majorSteps.map((s,i)=>spell(v.key,i,s));
    const data=staircase(d,names,majorSteps,note(v.key)+tr(' major',' 大调'),[2,6]);
    const signature = ['F♯','C♯','G♯','D♯'].filter(n=>names.includes(n))
      .concat(['B♭','E♭','A♭','D♭'].filter(n=>names.includes(n)));
    data.readings.push(val('Key signature','调号',signature.join(' ')||tr('none','无升降号')));
    return data;
  });
  const forms = [tr('Natural','自然小调'),tr('Harmonic','和声小调'),tr('Melodic ↑','旋律小调上行')];
  lab('minor',[menu('key',tr('Tonic','主音'),['A','E','D','G','C'],null,'A'),
    menu('form',tr('Form','形式'),['natural','harmonic','melodic'],forms,'natural')], (d,v) => {
    const raised=v.form==='natural'?[]:v.form==='harmonic'?[6]:[5,6];
    const steps=[0,2,3,5,7,8,10,12].map((s,i)=>s+Number(raised.includes(i)));
    const names=steps.map((s,i)=>spell(v.key,i,s));
    return staircase(d,names,steps,note(v.key)+tr(' minor',' 小调'),raised);
  });
  const centres = ['gong','shang','jue','zhi','yu'];
  const cnNames = ['宫','商','角','徵','羽'];
  lab('pentatonic',[menu('centre',tr('Centre','主音'),centres,
    centres.map((n,i)=>'CDEGA'[i]+' · '+tr(n+' '+cnNames[i],cnNames[i])),'gong')], (d,v) => {
    const start=centres.indexOf(v.centre), base=[0,2,4,7,9];
    const steps=times(6,i=>base[(start+i)%5]-base[start]+12*Math.floor((start+i)/5));
    const names=times(6,i=>'CDEGA'[(start+i)%5]);
    const numbers=times(6,i=>tr(centres[(start+i)%5],cnNames[(start+i)%5]));
    return staircase(d,names,steps,tr('C as gong','C 为宫音'),[],numbers);
  });

  // Triads are labelled by their spelling even when their order changes.
  const rootField = menu('root',tr('Root','根音'),['C','F','G','A'],null,'C');
  const qualityField = menu('quality',tr('Quality','性质'),['major','minor','diminished','augmented'],
    [tr('Major','大三和弦'),tr('Minor','小三和弦'),tr('Diminished','减三和弦'),tr('Augmented','增三和弦')],'major');
  function triad(d,v) {
    const steps={major:[0,4,7],minor:[0,3,7],diminished:[0,3,6],augmented:[0,4,8]}[v.quality];
    const base=naturals[letters.indexOf(v.root[0])]+48;
    const names=steps.map((s,i)=>spell(v.root,i*2,s));
    const turn = v.turn || 0;
    const order = times(3,i=>(i+turn)%3);
    const height = order.map(i=>steps[i]+(i<turn?12:0));
    const start = height[0];
    const x=226, y=i=>184-(height[i]-start)*10.5;
    d.title(tr('Low to high ↑','由低到高 ↑'),tr('Gaps in semitones','相邻音的半音数'));
    const members = [tr('Root','根音'),tr('Third','三音'),tr('Fifth','五音')];
    times(3,i=>{
      const index=order[i], c=[violet,blue,'var(--a-geometry)'][index];
      d.line(x-56,y(i),x+82,y(i),rule);
      d.dot(x,y(i),15,c);
      d.text(x,y(i)+1,names[index],'#fff',15);
      d.text(x-74,y(i),members[index],dim,16,'end');
      if (i) {
        d.line(289,y(i-1),289,y(i),dim);
        d.text(314,(y(i-1)+y(i))/2,height[i]-height[i-1],ink);
      }
    });
    const reading = v.turn===undefined ? val('Outer span','外侧半音数',steps[2]) :
      val('Position','位置',[tr('Root position','原位'),tr('First inversion','第一转位'),tr('Second inversion','第二转位')][turn]);
    return {readings:[val('Root','根音',v.root),val('Bass','低音',names[turn]),reading,
      val('Low to high','由低至高',order.map(n=>names[n]).join(' · '))],
      sounds:[sound(height.map(x=>mtof(base+x)),tr('Hear chord','听和弦'))]};
  }
  lab('triad',[rootField,qualityField],triad);
  lab('inversion',[rootField,qualityField,field('turn',tr('Lift','上移音数'),0,2,1,1)],triad);
  const cadences = {
    perfect: ['V','I',[43,50,55,59],[48,52,55,60]],
    imperfect: ['V','I',[43,47,55,62],[36,48,55,64]],
    half: ['IV','V',[41,48,57,65],[43,47,55,62]],
    deceptive: ['V','vi',[43,50,55,59],[45,48,52,60]]
  };
  lab('cadence',[menu('ending',tr('Ending','结尾'),Object.keys(cadences),
    [tr('Perfect authentic','完全正格终止'),tr('Imperfect authentic','不完全正格终止'),tr('Half','半终止'),tr('Deceptive','阻碍终止')],'perfect')], (d,v)=>{
    const [first,second,a,b]=cadences[v.ending];
    const tone=m=>sharpNames[m%12]+(Math.floor(m/12)-1);
    // Separate the four voices on the left. The slope of each connector
    // encodes directed semitone motion. Absolute pitch is printed at both ends.
    const left=i=>198-42*i, right=i=>left(i)-1.5*(b[i]-a[i]);
    d.title(tr('C major','C 大调'),tr('Four voices','四声部'));
    d.text(137,25,first); d.text(383,25,second);
    const parts=zh?['低音','次中音','中音','高音']:['Bass','Tenor','Alto','Soprano'];
    times(4,i=>{
      const c=[violet,blue,green,red][i];
      d.text(103,left(i),parts[i],dim,15,'end');
      d.line(158,left(i),360,right(i),c,3);
      d.text(137,left(i),tone(a[i]));
      d.text(383,right(i),tone(b[i]));
      d.text(448,right(i),sign(b[i]-a[i],0),dim);
    });
    return {readings:[val('Chords','和弦',first+' → '+second),val('Soprano','高音',tone(a[3])+' → '+tone(b[3])),
      val('Motion in semitones, low to high','各声部移动的半音数，从低到高',a.map((m,i)=>sign(b[i]-m,0)).join(' · '))],
      sounds:[sound(a.map(mtof),tr('First chord','前一和弦')),sound(b.map(mtof),tr('Last chord','后一和弦'))]};
  });

  lab('ratio',[menu('ratio',tr('Ratio','频率比'),['2:1','3:2','4:3','5:4','6:5','9:8'],null,'3:2')], (d,v)=>{
    const [p,q]=v.ratio.split(':').map(Number);
    d.title(tr('One joint cycle','共同周期'),ms(q*1000/220));
    [p,q].forEach((k,i)=>{
      const y=86+88*i, c=i?blue:violet;
      d.line(36,y,484,y);
      d.curve(u=>y-32*Math.sin(tau*u*k),36,484,c);
      times(k+1,j=>d.dot(36+448*j/k,y,4,c));
    });
    [36,484].forEach(x=>d.line(x,42,x,217,dim,1.6,'4 4'));
    return {readings:[val('High','高音',hz(220*p/q)+' · '+p+tr(' cycles',' 个周期')),val('Low','低音','220 Hz · '+q+tr(' cycles',' 个周期')),
      val('Distance','音程',cent(logCents(p/q)))],sounds:[sound([220,220*p/q],tr('Hear ratio','听音程'))]};
  });
  lab('cents',[menu('steps',tr('Interval','音程'),['3','4','5','7','12'],['m3','M3','P4','P5','P8'],'7'),
    field('offset',tr('Cents','音分'),-30,30,0.1,0)],(d,v)=>{
    const ratio={3:[6,5],4:[5,4],5:[4,3],7:[3,2],12:[2,1]}[v.steps];
    const target=logCents(ratio[0]/ratio[1])-100*Number(v.steps);
    const f=220*2**((100*Number(v.steps)+v.offset)/1200);
    d.title(tr('From equal temperament','相对十二平均律'),cent(v.offset));
    const x=t=>44+(t+30)*7.2;
    d.ticks(6,i=>sign(-30+10*i),52,179,44,476);
    d.line(44,115,476,115,dim);
    d.line(x(target),76,x(target),115,violet,3);
    d.text(x(target),60,ratio.join(' : '),ink);
    d.line(x(v.offset),115,x(v.offset),147,blue,3);
    d.dot(x(v.offset),115,6,blue);
    d.text(Math.max(50,Math.min(470,x(v.offset))),161,hz(f),ink,14);
    return {readings:[val('Above 220 Hz','与 220 Hz 的音程',cent(100*Number(v.steps)+v.offset)),
      val('Pure offset','纯律偏差',cent(target)),val('From pure','与纯律之差',cent(v.offset-target))],
      sounds:[sound([220,f],tr('Adjusted','微调后')),sound([220,220*ratio[0]/ratio[1]],tr('Pure ratio','简单频率比'))]};
  });
  lab('fifths',[field('count',tr('Fifths','五度数'),0,12,1,12)],(d,v)=>{
    const n=v.count;
    const offset=n*(logCents(1.5)-700);
    const names=['C','G','D','A','E','B','F♯','C♯','G♯','D♯','A♯','E♯','B♯'];
    const point=(i,r)=>[134+Math.sin(i*tau/12)*r,116-Math.cos(i*tau/12)*r];
    d.add('circle',{cx:134,cy:116,r:75,fill:'none',stroke:rule,'stroke-width':2});
    times(12,i=>{
      const [x,y]=point(i,75);
      const [tx,ty]=point(i,97);
      if (i<n) d.line(x,y,...point(i+1,75),blue,3);
      d.dot(x,y,i===n%12?7:4.5,i===n%12?red:i<n?blue:rule);
      d.text(tx,ty,i===0&&n===12?'B♯':names[i],ink,16);
    });
    d.text(134,113,'× '+n,ink,26);
    d.text(134,140,tr('Fifths','五度'),dim,15);
    d.text(374,35,tr('Pure minus equal','纯律与平均律之差'));
    d.line(276,179,471,179);
    d.line(276,52,276,179);
    times(n+1,i=>d.dot(276+i*16,179-i*9.6,4.2,blue));
    d.text(374,206,'+'+cent(offset),ink);
    return {readings:[val('Equal','平均律',cent(700*n)),val('Pure','纯五度叠加',cent(logCents(1.5)*n)),
      val('Difference','差值',cent(offset))]};
  });

  // One pitch period of the harmonic grid beside its spectral lines. Audio is
  // normalised by the sum of magnitudes, just as the sketch on the left is.
  function harmonicMix(d,base,amplitudes) {
    const tones=amplitudes.map((a,i)=>[base*(i+1),a]);
    const total=amplitudes.reduce((s,a)=>s+a,0);
    const divisor=amplitudes.reduce((g,a,i)=>a?gcd(g,i+1):g,0);
    d.title(tr('Pressure','声压'),tr('Partial amplitudes','各分音振幅'));
    d.line(24,116,282,116);
    d.line(24,48,24,181);
    d.line(282,48,282,181);
    d.curve(u=>116-62*tones.reduce((s,[f,a])=>s+a*Math.sin(tau*u*f/base),0)/total,24,282);
    d.text(153,208,ms(1000/base),dim);
    d.line(316,181,500,181);
    amplitudes.forEach((a,i)=>{
      const x = 338+i*46;
      d.rect(x-10,181-a*119,20,119*a,i?violet:red,2);
      d.text(x,181-a*119-14,fmt(a),dim,14);
      d.text(x,208,'H'+(i+1),ink);
    });
    return {
      readings:[val('Present','频率分量',tones.filter(t=>t[1]).map(t=>t[0]).join(' · ')+' Hz'),
        val('Shortest repeat','最短重复时间',ms(1000/(base*divisor)))],
      sounds:[{label:tr('Hear mixture','听合成音'),tones},sound([base],tr('Reference','参考音'))]
    };
  }
  lab('partials',['two','three','four'].map((name,i)=>field(name,'H'+(i+2),0,100,5,[50,25,0][i],v=>v+'%')),
    (d,v)=>harmonicMix(d,220,[1,v.two/100,v.three/100,v.four/100]));
  lab('pitch-cue',[menu('set',tr('Partials','分音'),['all','missing','even'],['1, 2, 3, 4','2, 3, 4','2, 4'],'missing'),
    field('base',tr('Base','基准'),100,300,5,150,hz)], (d,v)=>harmonicMix(d,v.base,[v.set==='all'?1:0,1,v.set==='even'?0:1,1]));
  lab('envelope',[field('attack',tr('Attack','起音'),10,600,10,50,ms),field('release',tr('Release','释音'),20,1000,10,350,ms)], (d,v)=>{
    const a=v.attack/1000, r=v.release/1000;
    d.title(tr('Amplitude','振幅'),tr('Time in seconds','时间 / 秒'));
    d.ticks(4,i=>i*0.5);
    const y=t=>184-116*Math.max(0,Math.min(t/a,1,(1+r-t)/r));
    d.path('M30 184 L'+(30+230*a)+' 68 H260 L'+(260+230*r)+' 184 H490',blue,3.5);
    d.line(260,48,260,184,red,2,'5 5');
    d.dot(30+230*a,y(a),6,violet);
    d.dot(260,y(1),6,red);
    d.text(260,49,tr('Key up','松键'));
    return {readings:[val('Hold after attack','起音后保持时间',ms(1000-v.attack)),
      val('Total','总时长',ms(1000+v.release))],
      sounds:[{label:tr('Hear envelope','试听包络效果'),tones:[[330]],attack:a,sustain:1,release:r}]};
  });

  const lengthField=field('length',tr('Length','长度'),20,100,1,65,x=>x+' cm');
  const modeField=field('mode',tr('Mode','模式序号'),1,5,1,1);
  lab('string',[lengthField,field('tension',tr('Tension','张力'),16,144,1,64,x=>x+' N'),modeField], (d,v)=>{
    const speed=Math.sqrt(v.tension/0.001), lambda=2*v.length/(100*v.mode);
    const f=speed/lambda, w=v.length*4.5;
    d.title(tr('Displacement','位移'),tr('Mass per length = 1 g/m','线密度为 1 克/米'));
    d.line(34,118,34+w,118);
    d.curve(u=>118+52*Math.sin(v.mode*Math.PI*u),34,34+w,rule,2,240,'5 5');
    d.curve(u=>118-52*Math.sin(v.mode*Math.PI*u),34,34+w,blue);
    [34,34+w].forEach(x=>d.rect(x-4,91,8,54,dim,2));
    times(v.mode+1,i=>d.dot(34+i*w/v.mode,118,5,red));
    d.measure(34,34+w,213,v.length+' cm');
    return {readings:[val('Nodes','波节数',v.mode+1),val('Speed','波速',fmt(speed)+' m/s'),
      val('Wavelength','波长',fmt(lambda,3)+' m'),val('Frequency','频率',hz(f))],
      sounds:[sound([f],tr('Hear mode','听此模式')),sound([f/v.mode],tr('Lowest mode','听最低模式'))]};
  });
  lab('pipe',[lengthField,menu('ends',tr('Left end','左端'),['open','closed'],[tr('Open','开放'),tr('Closed','封闭')],'closed'),modeField], (d,v)=>{
    const closed=v.ends==='closed';
    const multiple=closed?2*v.mode-1:v.mode;
    const kL=multiple*Math.PI/(closed?2:1);
    const lambda=(closed?4:2)*v.length/(100*multiple);
    const f=343/lambda;
    d.title(tr('Pressure','声压'),tr('Relative mode shapes','归一化振型'));
    [76,176].forEach((y,i)=>{
      const wave=(i===0)===closed ? Math.cos : Math.sin;
      const c=i?violet:blue;
      d.line(31,y,489,y,grid);
      d.line(31,y-32,489,y-32,dim,3);
      d.line(31,y+32,489,y+32,dim,3);
      if (closed) d.line(31,y-32,31,y+32,dim,3);
      d.curve(u=>y-26*wave(kL*u),31,489,c);
      times(2*multiple+1,j=>{
        const u=j/(2*multiple);
        if (Math.abs(wave(kL*u))<1e-7) d.dot(31+458*u,y,4,red);
      });
    });
    d.text(24,126,tr('Air displacement','空气位移'),ink,17,'start');
    d.text(496,126,tr('Dots = nodes','圆点为波节'),dim,16,'end');
    return {readings:[val('Harmonic','谐波序号',multiple),val('Wavelength','波长',fmt(lambda,3)+' m'),val('Frequency','频率',hz(f))],
      sounds:[sound([f],tr('Hear mode','听此模式')),sound([f/multiple],tr('Lowest mode','听最低模式'))]};
  });
  lab('resonance',[field('q',tr('Quality Q','品质因数 Q'),1,20,1,5),field('hz',tr('Drive','驱动频率'),100,800,1,400,hz)], (d,v)=>{
    const centre=400, delta=1/(2*v.q), mid=Math.sqrt(1+delta*delta);
    const lo=centre*(mid-delta), hi=centre*(mid+delta);
    const h=f=>f===0 ? 0 : 1/Math.hypot(1,v.q*(f/centre-centre/f));
    const x=f=>40+440*f/800, y=g=>184-130*g;
    d.title(tr('Relative amplitude','相对振幅'),tr('Frequency in Hz','频率 / Hz'));
    d.ticks(4,i=>200*i,48,184,40,480);
    d.line(40,184,480,184);
    d.line(40,y(Math.SQRT1_2),480,y(Math.SQRT1_2),dim,1.2,'5 4');
    d.curve(u=>y(h(u*800)),40,480);
    [lo,hi].forEach(f=>d.dot(x(f),y(Math.SQRT1_2),5,violet));
    d.line(x(v.hz),y(h(v.hz)),x(v.hz),184,red,2);
    d.dot(x(v.hz),y(h(v.hz)),6,red);
    return {readings:[val('Gain','振幅增益',fmt(h(v.hz),3)),val('Half power','半功率点',hz(lo)+' · '+hz(hi)),
      val('Bandwidth','带宽',hz(hi-lo))],
      sounds:[{...sound([v.hz],tr('Filtered','滤波后')),gain:h(v.hz)},sound([v.hz],tr('Input','输入音'))]};
  });

  lab('distance',[field('metres',tr('Distance','距离'),1,10,0.1,2,v=>fmt(v)+' m')], (d,v)=>{
    const r=v.metres;
    d.title(tr('Point source','点声源'),tr('Free field','自由场'));
    const x=t=>43+43*t;
    times(10,i=>{
      const radius=(i+1)*43;
      const a=Math.min(0.85,70/radius);
      const xx=43+radius*Math.cos(a), yy=radius*Math.sin(a);
      d.path('M'+xx+' '+(121-yy)+' A'+radius+' '+radius+' 0 0 1 '+xx+' '+(121+yy),rule,1.8);
      d.text(x(i+1),207,i+1,dim,15);
    });
    d.line(43,121,473,121);
    d.line(43,121,x(r),121,blue,2.8);
    d.dot(43,121,9,violet);
    d.dot(x(r),121,7,red);
    d.text(x(r),91,fmt(r)+' m',ink);
    return {readings:[val('Pressure ratio','声压比',fmt(1/r,4)),val('Intensity ratio','声强比',fmt(1/(r*r),4)),
      val('Relative to 1 m','相对一米处',fmt(-20*Math.log10(r))+' dB')]};
  });
  lab('reflection',[field('gap',tr('Separation','间距'),1,12,0.5,4,x=>fmt(x)+' m'),
    field('wall',tr('To wall','到墙面'),0.5,8,0.5,3,x=>fmt(x)+' m')],(d,v)=>{
    const r=Math.hypot(v.gap,2*v.wall);
    const scale=Math.min(370/v.gap,125/v.wall);
    const half=scale*v.gap/2, y=54+scale*v.wall;
    d.title(tr('One reflection','一次反射'),tr('Wall','墙面'));
    d.rect(28,43,464,11,dim,1);
    d.line(260-half,y,260+half,y,violet,3);
    d.line(260-half,y,260,54,blue,3);
    d.line(260,54,260+half,y,blue,3);
    d.line(260,54,260,y,dim,1.4,'4 4');
    d.dot(260,54,5,red);
    [260-half,260+half].forEach((x,i)=>{
      d.dot(x,y,6,i?red:violet);
      d.text(x+(i?12:-12),y+25,i?'R':'S',ink,17);
    });
    return {readings:[val('Direct','直达声',ms(1000*v.gap/343)),val('Reflected','反射声',ms(1000*r/343)),
      val('Extra path','路程差',fmt(r-v.gap,3)+' m'),val('Delay','延迟',ms(1000*(r-v.gap)/343)),
      val('First dip','第一处相消',hz(343/(2*(r-v.gap))))]};
  });
  const rooms={studio:[6,5,3],hall:[20,12,8],theatre:[35,24,12]};
  lab('decay',[menu('size',tr('Room','房间'),Object.keys(rooms),[tr('Studio','录音室'),tr('Hall','小厅'),tr('Theatre','剧院')],'studio'),
    field('absorption',tr('Absorption','吸声系数'),0.05,0.35,0.01,0.15)], (d,v)=>{
    const [l,w,h]=rooms[v.size];
    const area=2*(l*w+w*h+l*h);
    const eq=area*v.absorption;
    const rt=0.161*l*w*h/eq;
    const span=2**Math.ceil(Math.log2(rt*1.1));
    const x=t=>64+421*t/span;
    d.title(tr('Level in dB','声级 / dB'),tr('Time in seconds','时间 / 秒'));
    d.ticks(4,i=>fmt(span*i/4,3),51,183,64,485);
    times(4,i=>{
      d.line(64,51+44*i,485,51+44*i,grid);
      d.text(49,51+44*i,fmt(-20*i),dim,15,'end');
    });
    d.line(64,51,x(rt),183,blue,3);
    d.dot(x(rt),183,6,red);
    d.text(x(rt)+7,164,fmt(rt)+' s',ink,15,'start');
    return {readings:[val('Room','房间尺寸',rooms[v.size].join(' × ')+' m'),val('Volume','体积',l*w*h+' m³'),
      val('Surface','表面积',area+' m²'),val('Equivalent absorption','等效吸声面积',fmt(eq)+' m²'),val('RT60','混响时间',fmt(rt,3)+' s')]};
  });

  lab('sampling',[field('hz',tr('Input','输入'),0,1500,10,700,hz),field('rate',tr('Rate','采样率'),500,3000,100,1000,hz)], (d,v)=>{
    const alias=Math.abs(v.hz-v.rate*Math.round(v.hz/v.rate));
    const y=(f,t)=>116-58*Math.cos(tau*f*t);
    d.title(tr('Cosine samples','余弦波采样'),tr('Time in ms','时间 / 毫秒'));
    d.ticks(4,i=>2*i);
    d.line(30,116,490,116);
    d.curve(u=>y(v.hz,u*0.008));
    if (alias!==v.hz) d.curve(u=>y(alias,u*0.008),30,490,red,2.7,400,'6 4');
    times(Math.floor(v.rate*0.008)+1,i=>d.dot(30+460*i/(v.rate*0.008),y(v.hz,i/v.rate),4.8,violet));
    return {readings:[val('Half rate','采样率的一半',hz(v.rate/2)),val('Folded frequency','折叠后频率',hz(alias)),
      v.hz===v.rate/2 ? tr('Boundary case','恰在边界上') : v.hz===alias ? tr('Below half rate','低于采样率的一半') : tr('Dashed curve fits the same samples.','虚线也经过同一组采样点。')]};
  });
  lab('bits',[field('bits',tr('Bits','位数'),1,8,1,3),field('value',tr('Input','输入'),-1,1,0.01,0.3)], (d,v)=>{
    const levels=2**v.bits, step=2/levels;
    const index=Math.min(levels-1,Math.floor((v.value+1)/step)), value=(index+0.5)*step-1;
    const x=q=>260+215*q, y=q=>116-70*q;
    d.title(tr('Output','输出'),tr('Input →','输入 →'));
    d.line(x(-1),y(0),x(1),y(0));
    d.line(x(0),y(-1),x(0),y(1));
    d.line(x(-1),y(-1),x(1),y(1),dim,1.4,'4 4');
    const stair=times(levels,i=>'H'+x((i+1)*step-1)+(i<levels-1?' V'+y((i+1.5)*step-1):'')).join(' ');
    d.path('M'+x(-1)+' '+y(step/2-1)+' '+stair,blue,2.3);
    d.line(x(v.value),y(value),x(v.value),191,red,1.6,'3 4');
    d.dot(x(v.value),y(value),5.5,red);
    [-1,0,1].forEach(t=>d.text(x(t),209,fmt(t),dim,15));
    return {readings:[val('Levels','电平数',levels),val('Step','量化步长',fmt(step,8)),val('Code','编码',index.toString(2).padStart(v.bits,'0')),
      val('Output','输出',fmt(value,8)),val('Output − input','输出减输入',fmt(value-v.value,8))]};
  });
  lab('spectrum',[field('hz',tr('Input','输入'),80,144,0.5,100,hz),
    menu('samples',tr('Samples','样本数'),['64','128','256','512'],null,'128'),
    menu('window',tr('Window','窗函数'),['rect','hann'],[tr('Rectangular','矩形窗'),tr('Hann','汉恩窗')],'rect')], (d,v)=>{
    const fs=1024, n=Number(v.samples);
    const window=times(n,i=>v.window==='rect'?1:0.5-0.5*Math.cos(tau*i/n));
    const weight=window.reduce((a,b)=>a+b);
    // Project the windowed cosine onto the DFT basis. Plot only 0–224 Hz,
    // and double the positive-frequency amplitudes except for the DC bin.
    const samples=window.map((w,i)=>w*Math.cos(tau*v.hz*i/fs));
    const amps=times(1+224*n/fs,k=>{
      let re=0,im=0;
      samples.forEach((v,i)=>{re+=v*Math.cos(tau*i*k/n);im-=v*Math.sin(tau*i*k/n);});
      return Math.hypot(re,im)*(k===0?1:2)/weight;
    });
    const peak=amps.indexOf(Math.max(...amps));
    d.title(tr('Amplitude','振幅'),tr('Frequency in Hz','频率 / Hz'));
    d.ticks(4,i=>i*56,45,184,35,485);
    const x=f=>35+450*f/224;
    d.line(x(v.hz),45,x(v.hz),184,red,2.4,'4 4');
    d.line(35,184,485,184);
    amps.forEach((a,i)=>{
      const xx=x(i*fs/n);
      d.line(xx,184,xx,184-128*a,blue,Math.min(6,260/amps.length));
    });
    return {readings:[val('Span','时长',ms(1000*n/fs)),val('Bin spacing','频点间隔',hz(fs/n)),val('Tallest bin','最高谱线',hz(peak*fs/n)),
      val('Peak amplitude','峰值振幅',fmt(amps[peak],3))]};
  });
})();
