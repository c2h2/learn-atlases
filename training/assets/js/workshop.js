(() => {
  'use strict';
  const {el, zh} = MA;
  const tr = (en, z) => zh ? z : en;
  const node = id => document.getElementById(id);
  const session = MA.data('harbour-session');
  const scope = node('scope'), start = node('train'), step = node('step'), state = node('run-state');
  const picker = node('colour'), svg = node('history'), download = node('export');
  const metric = node('loss-target'), replay = node('replay'), jump = node('live');
  let latest = null, worker = null, ready = false, running = false, epoch = 0, saved = null;
  let history = [], inspected = null, pausing = false;
  const pct = n => (100*n).toFixed(1)+'%';
  const loss = value => metric.value === '-1' ? value.loss : value.position[Number(metric.value)];
  function plot() {
    if (!inspected) return;
    svg.replaceChildren();
    const train = loss(inspected.train).toFixed(4), valid = loss(inspected.valid).toFixed(4);
    node('training').textContent = train;
    node('validation').textContent = valid;
    const top = Math.max(4, Math.ceil(Math.max(...history.flatMap(h=>[loss(h.train),loss(h.valid)]))/4)*4);
    const x = n => 32+422*n/session.steps, y = n => 214-192*n/top;
    const draw = (tag, a) => svg.append(el(tag,a));
    for (let i=0;i<=4;i++) {
      const level = i*top/4;
      draw('line',{x1:32,y1:y(level),x2:454,y2:y(level),stroke:'var(--rule-2)','stroke-dasharray':i?'3 4':null});
      draw('text',{x:25,y:y(level)+5,fill:'currentColor','font-size':16,'text-anchor':'end',text:level});
    }
    for (let i=0;i<=240;i+=40) {
      draw('text',{x:x(i),y:237,'text-anchor':'middle','font-size':15,fill:'currentColor',text:i});
    }
    const cursor = x(inspected.step);
    draw('line',{x1:cursor,x2:cursor,y1:12,y2:214,stroke:'currentColor','stroke-dasharray':'2 5'});
    for (const [k,col] of [['train','var(--series-1)'],['valid','var(--series-2)']]) {
      const path = history.map(h=>x(h.step)+','+y(loss(h[k]))).join(' ');
      draw('polyline',{points:path,stroke:col,'stroke-width':3,'stroke-dasharray':k==='valid'?'7 4':null,
        fill:'none','stroke-linejoin':'round'});
      draw('circle',{cx:cursor,cy:y(loss(inspected[k])),r:k==='train'?5:3.7,fill:col});
    }
    svg.setAttribute('aria-label', metric.selectedOptions[0].textContent + ' · ' + tr('Update ', '更新 ') +
      inspected.step + tr(' · Loss in nats per target. Training ',' · 每个目标的损失，单位为纳特。训练集 ') +
      train+tr(', validation ', '，验证集 ')+valid);
  }

  function probe() {
    if (!inspected) return;
    const c = +picker.value;
    const {ids,prob,att,variants} = inspected.probes[c];
    const words = ids.slice(0,10).map(id=>session.words[id]);
    node('prompt').replaceChildren(words[1]+' ',el('strong',{text:words[2]}),' '+words.slice(3).join(' ')+' ',el('strong',{text:'?'}));
    const bars = [];
    let rest = 1;
    for (let i=0;i<=4;i++) {
      const value = i===4 ? Math.max(0,rest) : prob[7+i];
      if (i<4) rest -= value;
      const name = i===4 ? tr('other','其他') : session.words[7+i];
      bars.push(el('div',{class:'hb-prob'+(i===4?' other':i===c?' expected':'')},
        el('span',{text:name}),el('div',{class:'track'},el('span',{class:'fill',style:{width:pct(value)}})),
        el('span',{text:(value*100).toFixed(2)+'%'})));
    }
    node('prediction').replaceChildren(...bars);
    const cues = words.map((word,index)=>{
      const values = att.map((head,h)=>{
        const p = head[index];
        const s = el('span',{text:pct(p),title:tr('Head ','头 ')+h+' · '+p.toFixed(5),
          'aria-label':tr('Head ','头 ')+h+' '+pct(p)});
        s.style.setProperty('--heat',(4+47*Math.sqrt(p))+'%');
        return s;
      });
      return el('div',{class:'hb-cue'},el('i',{text:index}),el('strong',{text:word}),...values);
    });
    node('attend').replaceChildren(...cues);
    node('colour-name').textContent = words[2];
    const titles = [tr('Both heads','保留双头'),tr('Remove head 0','去掉头 0'),
      tr('Remove head 1','去掉头 1'),tr('Remove both','去掉双头')];
    node('ablation').replaceChildren(...variants.map((distribution,i) => {
      const top = distribution.indexOf(Math.max(...distribution));
      const probability = distribution[ids[2]];
      return el('div',{class:top === ids[2] ? 'hb-hit' : 'hb-miss'},
        el('span',{text:titles[i]}), el('b',{text:(100*probability).toFixed(2)+'%'}),
        el('span',{text:tr('Top word · ','首选词 · ')+session.words[top]}));
    }));
  }

  function inspect(index) {
    inspected = history[index];
    if (!inspected) return;
    replay.value = index;
    replay.setAttribute('aria-valuetext',tr('Update ', '更新 ') + inspected.step);
    jump.disabled = running || inspected === latest;
    node('review').textContent = inspected.step;
    node('accuracy').textContent = pct(inspected.valid.copy);
    plot();
    probe();
  }

  function refreshControls() {
    const end = latest?.step === session.steps;
    start.disabled = !ready || end || pausing;
    step.disabled = start.disabled || running;
    replay.disabled = !ready || running || history.length < 2;
    jump.disabled = !ready || running || inspected === latest;
    start.textContent = pausing ? tr('Pausing…','正在暂停…') : running ? tr('Pause','暂停') : end ? tr('Complete','已完成') :
      latest?.step ? tr('Resume','继续') : tr('Train','训练');
    if (ready) state.textContent = pausing ? tr('Finishing this block of 10 updates…','正在完成这一组 10 次更新…') :
      running ? tr('Training on this device…','正在本机训练…') : end ?
      tr('Complete. Reset to repeat.','已完成，可复原后再试。') : latest?.step ?
      tr('Paused after an update','已在完成更新后暂停') : tr('Ready · initial weights','已就绪 · 初始权重');
  }

  function record(data) {
    if (data.epoch!==epoch) return;
    latest = data;
    ready = true;
    running = data.running;
    if (!running) pausing = false;
    if (history.at(-1)?.step !== data.step) history.push(data);
    else history[history.length-1] = data;
    replay.max = history.length-1;
    node('progress').textContent = data.step;
    inspect(history.length-1);
    refreshControls();
    download.hidden = false;
  }

  function failed() {
    ready = running = pausing = false;
    refreshControls();
    state.textContent = tr('The browser worker stopped. Try Reset or download the Python kit.',
      '浏览器后台计算已停止，请尝试复原或下载 Python 实验包。');
  }
  function reset() {
    worker?.terminate();
    ready = running = pausing = false;
    epoch++;
    latest = inspected = null;
    history = [];
    replay.value = replay.max = '0';
    replay.removeAttribute('aria-valuetext');
    node('review').textContent = '0';
    refreshControls();
    state.textContent = tr('Preparing the CPU worker…','正在准备后台计算…');
    download.hidden = true;
    for (const id of ['prompt','prediction','attend','history','ablation','colour-name']) node(id).replaceChildren();
    for (const id of ['training','validation','accuracy']) node(id).textContent='—';
    node('progress').textContent='0';
    try {
      worker = new Worker(node('harbour').dataset.worker);
      worker.onmessage = ({data})=>record(data);
      worker.onerror = failed;
      worker.postMessage({session,action:'init',small:scope.value==='small',epoch});
    } catch { failed(); }
  }

  download.addEventListener('click',()=>{
    if (saved) URL.revokeObjectURL(saved);
    const record = {dataset:scope.value, batch:session.batch, rate:session.rate, seed:17,
      words:session.words, muted_heads:[[],[0],[1],[0,1]],
      history:history.map(({step,train,valid,probes})=>({step,train,valid,
        probes:probes.map(({ids,att,variants})=>({ids,attention:att.map(h=>Array.from(h)),
          distributions:variants.map(v=>Array.from(v))}))}))};
    const blob = new Blob([JSON.stringify(record,null,2)+'\n'],{type:'application/json'});
    download.href = saved = URL.createObjectURL(blob);
  });
  picker.addEventListener('change',probe);
  metric.addEventListener('change',plot);
  replay.addEventListener('input',()=>inspect(Number(replay.value)));
  jump.addEventListener('click',()=>inspect(history.length-1));
  start.addEventListener('click',()=>{
    if (!ready || pausing) return;
    if (!running) inspect(history.length-1);
    worker.postMessage({action:running?'pause':'train',epoch});
    // The worker may still post a completed block before acknowledging a pause.
    // Keep the step button and replay locked until its final report arrives.
    pausing = running;
    running = true;
    refreshControls();
  });
  step.addEventListener('click',()=>{
    if (!ready || running) return;
    inspect(history.length-1);
    step.disabled = true;
    start.disabled = true;
    worker.postMessage({action:'advance',epoch});
  });
  node('reset').addEventListener('click',reset);
  scope.addEventListener('change',reset);
  window.addEventListener('pagehide',()=>{
    if (saved) URL.revokeObjectURL(saved);
    if (worker && running) worker.postMessage({action:'pause',epoch});
  });
  reset();
})();
