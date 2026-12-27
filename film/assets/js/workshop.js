(() => {
  'use strict';
  const {el,zh} = MA, {durations,draw,locate} = window.LastLamp;
  const tr = (en,z) => zh?z:en, get = id => document.getElementById(id);
  const data = MA.data('lamp-data');
  const canvas = get('picture'), spans=[...durations], names='ABCDEF';
  const sum = a=>a.reduce((acc,n)=>acc+n,0);
  const secs = frames=>(frames/24).toFixed(2)+' s';
  const tc = n=>[Math.floor(n/86400),Math.floor(n/1440)%60,Math.floor(n/24)%60,n%24].map(j=>String(j).padStart(2,'0')).join(':');
  let cursor=0, playing=false, tick=0, startTime=0, from=0, selected=-1, download=null;
  let editPhase=null;
  const thumbnails=[], nodes=[];
  const pick = i=>{
    pause();
    show(sum(spans.slice(0,i)));
  };
  const colours = ['#2b6385','#cc7e3d','#6b6798','#44796b','#cb6259','#344a72'];
  for(let i=0;i<6;i++) {
    const poster = el('canvas',{width:368,height:207,'aria-hidden':'true'});
    draw(poster,i,durations[i]*[.57,.58,.66,.72,.44,.82][i]);
    const button=el('button',{type:'button',class:'lamp-shot',onclick:()=>pick(i)},
      poster,el('div',null,el('strong',{text:names[i]}),el('span')));
    get('strip').append(button);
    thumbnails.push(button);
    const block=el('span',{style:{background:colours[i]}});
    get('blocks').append(block);
    nodes.push(block);
  }
  function layout() {
    const total=sum(spans);
    get('seek').max=total-1;
    get('total').textContent=total+tr(' frames',' 帧')+' · '+secs(total);
    for(let i=0;i<6;i++){
      const description=names[i]+' · '+data[i][0]+' · '+spans[i]+tr(' frames',' 帧');
      const btn=thumbnails[i];
      btn.querySelector('span').textContent=spans[i]+tr(' f',' 帧');
      btn.setAttribute('aria-label',description);
      btn.title=description;
      nodes[i].style.flex=spans[i]+' 0 0';
    }
  }
  function show(n,force=false,phase=null) {
    // Retain the unrounded shot position through consecutive duration edits.
    // A seek, frame advance or playback chooses a new position.
    editPhase=phase;
    cursor=Math.max(0,Math.min(sum(spans)-1,n));
    const {index:i,start,offset}=locate(cursor,spans);
    draw(canvas,i,offset,spans[i]);
    get('seek').value=cursor;
    get('seek').setAttribute('aria-valuetext',tc(cursor)+' · '+names[i]+' '+data[i][0]);
    get('tc').textContent=tc(cursor);
    get('which').textContent=names[i]+' · '+tr('Frame ','帧号 ')+cursor;
    get('needle').style.left=100*(cursor+.5)/sum(spans)+'%';
    if(force||i!==selected){
      selected=i;
      get('code').textContent=names[i];
      get('code').style.background=colours[i];
      get('shot-name').textContent=data[i][0];
      get('shot-notes').textContent=data[i][1];
      canvas.setAttribute('aria-label',names[i]+' · '+data[i].join('. '));
      get('duration').value=spans[i];
      get('length').value=spans[i];
      get('duration-s').textContent=secs(spans[i]);
      get('speed').textContent=+(100*durations[i]/spans[i]).toFixed(1)+'%';
      get('range').textContent=start+' / '+(start+spans[i]);
      thumbnails.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)));
      get('restore').disabled=spans[i]===durations[i];
    }
  }
  function pause() {
    playing=false;
    cancelAnimationFrame(tick);
    get('play').textContent=tr('Play','播放');
    get('play').setAttribute('aria-pressed','false');
  }
  function update(now) {
    if(!playing) return;
    let n=from+Math.floor(Math.max(0,now-startTime)*24/1000);
    if(get('loop').checked){
      const start=sum(spans.slice(0,selected));
      n=start+(n-start)%spans[selected];
    }else if(n>=sum(spans)){
      show(sum(spans)-1);pause();return;
    }
    if(n!==cursor)show(n);
    tick=requestAnimationFrame(update);
  }
  function toggle(){
    if(playing){pause();return;}
    if(cursor>=sum(spans)-1&&!get('loop').checked)show(0);
    from=cursor;
    playing=true;
    startTime=performance.now();
    get('play').textContent=tr('Pause','暂停');
    get('play').setAttribute('aria-pressed','true');
    tick=requestAnimationFrame(update);
  }
  function nudge(n) { pause();show(cursor+n); }
  function retime(len) {
    pause();
    const i=selected, {start,offset}=locate(cursor,spans);
    const phase=editPhase ?? offset/spans[i];
    spans[i]=Math.min(240,Math.max(12,Math.round(len)));
    layout();
    show(start+Math.min(spans[i]-1,Math.round(phase*spans[i])),true,phase);
    get('notice').textContent='';
  }
  function apply(list) {
    pause();
    spans.splice(0,6,...list);
    layout();
    show(0,true);
  }
  get('seek').addEventListener('input',e=>{pause();show(e.target.valueAsNumber);});
  get('prev').addEventListener('click',()=>nudge(-1));
  get('next').addEventListener('click',()=>nudge(1));
  get('play').addEventListener('click',toggle);
  get('loop').addEventListener('change',()=>{from=cursor;startTime=performance.now();});
  get('guides').addEventListener('change',e=>get('thirds').toggleAttribute('hidden',!e.target.checked));
  get('duration').addEventListener('focus',pause);
  get('duration').addEventListener('change',e=>retime(Number.isFinite(e.target.valueAsNumber)?e.target.valueAsNumber:spans[selected]));
  get('duration').addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur();});
  get('length').addEventListener('pointerdown',pause);
  get('length').addEventListener('input',e=>retime(e.target.valueAsNumber));
  get('restore').addEventListener('click',()=>retime(durations[selected]));
  get('reset').addEventListener('click',()=>{apply(durations);get('notice').textContent='';});
  get('save').addEventListener('click',()=>{
    const cut={title:'The Last Lamp',version:1,fps:24,frames:sum(spans),
      shots:spans.map((frames,i)=>({id:names[i],frames,inclusiveIn:sum(spans.slice(0,i)),exclusiveOut:sum(spans.slice(0,i+1))}))};
    if(download)URL.revokeObjectURL(download);
    download=URL.createObjectURL(new Blob([JSON.stringify(cut,null,2)+'\n'],{type:'application/json'}));
    get('save').href=download;
  });
  get('load').addEventListener('click',()=>{pause();get('import').click();});
  get('import').addEventListener('change',async e=>{
    const file=e.target.files[0];
    if(!file)return;
    try{
      if(file.size>16384)throw new Error('size');
      const data=JSON.parse(await file.text());
      if(data.fps!==24||data.version!==1||!Array.isArray(data.shots)||data.shots.length!==6||
          data.shots.some((s,i)=>s.id!==names[i]||!Number.isInteger(s.frames)||s.frames<12||s.frames>240))
        throw new Error('format');
      apply(data.shots.map(x=>x.frames));
      get('notice').textContent=tr('Loaded six shots.','已加载六个镜头。');
    }catch{
      get('notice').textContent=tr('Choose a Last Lamp edit list with six valid shots.','请选择包含六个有效镜头的《最后一盏灯》剪辑表。');
    }finally{e.target.value='';}
  });
  canvas.tabIndex=0;
  canvas.addEventListener('click',()=>{canvas.focus({preventScroll:true});toggle();});
  document.querySelector('.lamp-view').addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey||e.target.matches('input'))return;
    if(e.code==='Space'&&e.target===canvas)toggle();
    else if(e.key==='ArrowLeft')nudge(-1);
    else if(e.key==='ArrowRight')nudge(1);
    else return;
    e.preventDefault();
  });
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();});
  window.addEventListener('pagehide',()=>{pause();if(download)URL.revokeObjectURL(download);});
  layout();show(0);
})();
