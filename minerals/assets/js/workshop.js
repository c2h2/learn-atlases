/* Independent of lesson progress. Saved identifiers and choices work in
   either language. Free-text notes always remain in the author's language. */
(() => {
  'use strict';
  const {el,zh,specimenCases:cases,specimenView:view}=MA;
  const t=(en,cn)=>zh?cn:en;
  const $=id=>document.getElementById(id);
  // One key per accession makes writes independent, even when tabs edit
  // simultaneously. Read the former single-book format for untouched cases.
  const oldKey='minerals-specimen-desk-v1';
  const prefix='minerals-specimen-desk-v2:';
  const letters='ABCD';
  const open=t('Leave the name open','暂不定名');
  const draft=t('Draft','草稿');
  const passed=t('Checked','已核对');
  const linked=(c,s)=>s.pins.filter(i=>!c.entries[i].fit.includes('x'));
  const complete=(c,s)=>linked(c,s).length>=2 && linked(c,s).length===s.pins.length &&
    c.routes.some(route=>Array.from(route,l=>letters.indexOf(l)).every(i=>s.pins.includes(i)));
  const valid=(c,s)=>complete(c,s) && c.answer===s.name && c.claims[s.claim]?.length===1;
  const started=s=>s.pins.length || s.name>=0 || s.claim>=0 || s.note.trim().length || s.capture!==null;
  const status=s=>s.checked?passed:started(s)?draft:t('New','待查');
  function normalise(c,obj){
    const s=obj&&typeof obj==='object'?obj:{};
    const [lo,hi,step,initial]=c.slider;
    function allowed(n){
      return Number.isFinite(n)&&n>=lo&&n<=hi&&(n-lo)%step===0;
    }
    const result={
      pins:c.entries.map((e,i)=>i).filter(i=>Array.isArray(s.pins)&&s.pins.includes(i)),
      name:Number.isInteger(s.name)&&s.name>=0&&s.name<=c.names.length?s.name:-1,
      claim:Number.isInteger(s.claim)&&s.claim>=0&&s.claim<c.claims.length?s.claim:-1,
      value:allowed(s.value)?s.value:initial,
      capture:allowed(s.capture)?s.capture:null,
      note:typeof s.note==='string'?s.note.slice(0,480):'',checked:false
    };
    result.checked=s.checked===true&&valid(c,result);
    return result;
  }
  let current,state;
  const book=Object.fromEntries(cases.map(c=>[c.id,normalise(c,{})]));
  // A readable store may still reject writes. Never replace a local draft
  // with its older saved version after a quota or permissions failure.
  const unsaved=new Set();
  function storageNotice(available){
    const text=available&&!unsaved.size?t('Autosave in this browser','本浏览器自动保存'):
      t('Session only · download to keep','只能临时保留，请下载保存');
    if($('save-state').textContent!==text)$('save-state').textContent=text;
  }
  function decode(raw){
    try{return JSON.parse(raw);}catch{return null;}
  }
  function store(){
    try{
      // An explicit empty record after reset also supersedes a legacy draft.
      localStorage.setItem(prefix+current.id,JSON.stringify(state));
      unsaved.delete(current.id);
    }catch{unsaved.add(current.id);}
    storageNotice(!unsaved.size);
  }
  function refresh(render=true){
    let changed=false,active=false;
    try{
      const legacy=decode(localStorage.getItem(oldKey));
      for(const c of cases){
        if(unsaved.has(c.id))continue;
        const raw=localStorage.getItem(prefix+c.id);
        const next=normalise(c,raw===null?legacy?.[c.id]:decode(raw));
        if(JSON.stringify(next)===JSON.stringify(book[c.id]))continue;
        book[c.id]=next;
        changed=true;
        if(c===current){state=next;active=true;}
      }
      storageNotice(true);
    }catch{storageNotice(false);}
    if(!render||!changed)return;
    if(active)showDraft();
    else{
      // Keep the active editor and insertion point intact while the tray,
      // next-case suggestion and catalogue reflect another tab's changes.
      progress();
      if(state.checked)feedback();
    }
  }
  const number=(v,unit)=>String(v).replace(/^-/,'−')+unit;
  const controlValue=(c,v)=>number(v,c.slider[4]);
  function jump(target,heading=target){
    $(heading).focus({preventScroll:true});
    $(target).scrollIntoView({block:'start'});
  }

  // The same print layout is embedded in both the preview and the standalone file.
  const cardStyle=[
    '.sd-card{color:#222f34;background:#fffaf0;border:1px solid #ccbea1;border-radius:5px;',
    'padding:clamp(14px,3vw,25px);font-size:15px;line-height:1.5;overflow-wrap:anywhere;',
    'box-shadow:0 4px 14px #0c132407;print-color-adjust:exact;-webkit-print-color-adjust:exact}',
    '.sd-card header,.sd-card footer{display:flex;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap;',
    'font-size:12px;color:#505649}.sd-card header{padding-bottom:11px;border-bottom:1px solid #c4b695}',
    '.sd-card header span{font:700 14px/1.25 ui-monospace,monospace;letter-spacing:.035em}',
    '.sd-card header b{letter-spacing:.05em;color:#825412;border:1px solid currentColor;padding:3px 8px;border-radius:3px;text-transform:uppercase}',
    '.sd-card[data-checked="true"] header b{color:#176450}',
    '.sd-card h3{font:700 clamp(22px,4vw,31px)/1.14 Georgia,"Songti SC","SimSun",serif;color:#192d31;margin:18px 0 6px}',
    '.sd-card p{margin:0}.sd-card .sd-summary{font-size:16px;color:#414f50}',
    '.sd-card figure{display:flex;align-items:center;gap:14px;margin:18px 0;background:#ece8da;padding:8px;border-radius:5px}',
    '.sd-card svg{display:block;width:45%;max-width:215px;flex:none;border-radius:3px}',
    '.sd-card figcaption{display:grid;gap:3px;min-width:0;font-size:13px;line-height:1.4;color:#343f42}',
    '.sd-card .sd-meta{color:#5a574c;font-size:12px;text-transform:uppercase;letter-spacing:.055em;font-weight:700}',
    '.sd-card section{margin:15px 0}.sd-card section p{margin-top:8px;padding-left:22px;position:relative}',
    '.sd-card section i{font:700 14px/1.55 ui-monospace,monospace;color:#84531b;position:absolute;left:0}',
    '.sd-card .sd-comment{white-space:pre-wrap;margin:.25em 0 1em}',
    '.sd-card footer{border-top:1px dashed #b7ab8f;padding-top:11px}.sd-card a{color:#155a5f}',
    '@media(max-width:480px){.sd-card figure{display:grid}.sd-card svg{width:100%;max-width:100%}}',
    '@media print{.sd-card{break-inside:avoid;box-shadow:none;background:#fff;padding:14pt;font-size:10pt}',
    '.sd-card h3{font-size:20pt}.sd-card a{color:inherit}}'
  ].join('');
  document.head.append(el('style',{text:cardStyle}));
  function noteContent(note){
    return note.trim()?[
      el('div',{class:'sd-meta',text:t('Curator’s note · free text','馆员笔记 · 自由记录')}),
      el('p',{class:'sd-comment',text:note})
    ]:[];
  }
  function card(c,s,exported=false){
    const title=s.name<0?t('Awaiting a name','尚未拟名'):c.names[s.name]||
      (s.checked&&c.openName?c.openName:t('Name open','名称待定'));
    const claim=c.claims[s.claim]?.[0]||t('Choose a statement for the label.','请选择一条展签表述。');
    const article=el('article',{class:'sd-card','data-checked':String(s.checked),'data-id':c.id},
      el('header',{},el('span',{text:c.id}),el('b',{text:s.checked?passed:draft})),
      el('h3',{text:title}),el('p',{class:'sd-summary',text:claim}));
    const standard=c.view==='modes'?100:c.slider[3];
    const v=s.capture??standard;
    const {node,metrics}=view(c,v,(exported?'file-':'label-')+c.id);
    const caption=el('figcaption',{},
      el('b',{text:s.capture===null?t('Illustration','示意图'):t('Pinned view','已附视图')}),
      el('span',{text:c.slider[5]+' · '+controlValue(c,v)}));
    if(s.capture!==null)for(const [label,value] of metrics) caption.append(el('span',{text:label+' · '+value}));
    if(s.capture!==null&&c.view==='lines'&&v!==6)
      caption.append(el('b',{text:t('Archive limit ±0.006 Å','原记录允差为±0.006埃')}));
    if(s.capture!==null&&c.view==='modes'&&v<100)
      caption.append(el('b',{text:t('Partial grid · 100 on file','部分网格 · 存档100点')}));
    article.append(el('figure',{},node,caption));
    const evidence=el('section',{},el('div',{class:'sd-meta',text:t('Cited observations','所引记录')}));
    for(const i of s.pins)evidence.append(el('p',{},el('i',{text:letters[i]}),c.entries[i].body));
    if(!s.pins.length)evidence.append(el('p',{text:t('No citations yet.','尚未引用记录。')}));
    article.append(evidence,el('div',{class:'sd-note'},...noteContent(s.note)));
    if(exported){
      const links=el('p',{});
      for(const [label,url] of c.refs){
        if(links.childNodes.length)links.append(' · ');
        links.append(el('a',{text:label,href:url,rel:'noreferrer'}));
      }
      article.append(el('section',{},el('div',{class:'sd-meta',text:t('Further reading','参考资料')}),links));
    }
    const notice=s.checked?t('Selections checked · notes ungraded','已核对选项 · 笔记未评分'):t('Unverified draft','尚未核对');
    article.append(el('footer',{},el('span',{text:t('Virtual teaching specimen','虚拟教学标本')}),el('span',{text:notice})));
    return article;
  }
  function download(all){
    // A background tab can receive storage events after the export click.
    refresh();
    const items=(all?cases:[current]).filter(c=>started(book[c.id]));
    if(!items.length)return;
    const title=all?t('My specimen catalogue','我的标本目录'):current.id+' · '+t('Museum label','展签');
    const doc=document.implementation.createHTMLDocument(title);
    doc.documentElement.lang=zh?'zh-Hans':'en';
    doc.head.prepend(el('meta',{charset:'utf-8'}));
    doc.head.append(el('meta',{name:'viewport',content:'width=device-width,initial-scale=1'}),
      el('style',{text:'body{margin:20px auto;padding:0 12px;max-width:660px;font:16px/1.5 system-ui,sans-serif;background:#f5f5f1;color:#203035}'+
        'h1{font-size:23px}article{margin:20px auto}.sd-card svg{height:auto}'+
        '@media print{body{background:white;margin:0;padding:0}article{margin:0}article+article{break-before:page}h1,body>p{display:none}}'+cardStyle}));
    doc.body.append(el('h1',{text:title}),el('p',{text:t(
      'Virtual collection from the Minerals, Rocks & Gemstones Atlas. All objects and records are simulated. Checks cover the selected evidence, name and statement. Views and free-text notes are for study.',
      '《矿物、岩石与宝石图谱》虚拟馆藏。标本与记录均为模拟。核对范围包括所选证据、名称和表述。视图与自由笔记仅供学习。')}));
    for(const c of items)doc.body.append(card(c,book[c.id],true));
    const html='<!doctype html>\n'+doc.documentElement.outerHTML;
    const url=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));
    const link=el('a',{href:url,download:'minerals-'+(all?'catalogue':current.id)+'-'+MA.lang+'.html'});
    document.body.append(link);
    link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }


  function progress(){
    const reviewed=cases.filter(c=>book[c.id].checked).length;
    $('reviewed').textContent=reviewed+' / '+cases.length+t(' checked',' 件已核对');
    for(const c of cases){
      const button=$('tab-'+c.id);
      button.setAttribute('aria-current',String(c===current));
      button.dataset.done=String(book[c.id].checked);
      button.querySelector('small').textContent=(book[c.id].checked?'✓ ':'')+status(book[c.id]);
    }
    $('save-book').disabled=!cases.some(c=>started(book[c.id]));
    $('save-label').disabled=$('print').disabled=!started(state);
  }
  function preview(){
    $('pinned').textContent=state.pins.length+t(' cited',' 条已引用');
    $('label').replaceChildren(card(current,state));
    progress();
  }
  function change(){
    state.checked=false;
    $('feedback').hidden=true;
    $('confirm').hidden=true;
    store();preview();
  }
  function updateCapture(){
    const pinned=state.capture;
    $('unpin').hidden=pinned===null;
    $('capture').disabled=pinned===state.value;
    $('capture').textContent=pinned===null?t('Pin this view to label','将此视图附在展签上'):
      pinned===state.value?t('View pinned','已附此图'):t('Replace pinned view','替换附图');
    $('capture-state').textContent=pinned===null?t('Optional illustration · use the records as evidence.',
      '附图可选，证据请引用记录。'):t('Illustration pinned at ','已附视图，参数为')+controlValue(current,pinned);
  }
  function draw(){
    const {node,metrics}=view(current,state.value);
    $('specimen').replaceChildren(node);
    $('reading').value=controlValue(current,state.value);
    $('control').setAttribute('aria-valuetext',$('reading').value);
    $('metrics').replaceChildren(...metrics.map(([label,value])=>el('div',{},el('span',{text:label}),el('strong',{text:value}))));
    $('probe').textContent=current.probe(state.value,metrics);
    updateCapture();
  }
  function chooseCapture(v){
    state.capture=v;updateCapture();preview();store();
  }
  function options(id,items,key){
    $(id).replaceChildren(...items.map((item,i)=>{
      const radio=el('input',{type:'radio',name:key,value:i,checked:state[key]===i,
        onchange:()=>{state[key]=i;change();}});
      return el('label',{class:'desk-option'},radio,el('span',{text:item}));
    }));
  }
  function choices(){
    $('records').replaceChildren(...current.entries.map(({title,body},i)=>{
      const box=el('input',{type:'checkbox',name:'observation',value:i,checked:state.pins.includes(i),
        onchange:()=>{
          state.pins=Array.from($('records').querySelectorAll('input:checked'),n=>Number(n.value));
          change();
        }});
      return el('label',{class:'desk-record'},box,el('span',{},
        el('strong',{},el('span',{class:'desk-letter',text:letters[i]}),title),el('span',{text:body})));
    }));
    options('names',[...current.names,open],'name');
    options('claims',current.claims.map(a=>a[0]),'claim');
    $('notes').value=state.note;
  }
  function references(){
    const [course,lesson,label]=current.lesson;
    $('reading-link').replaceChildren(el('a',{text:label+' →',
      href:'lesson.php?'+new URLSearchParams({c:course,l:lesson,lang:MA.lang})}));
    $('references').replaceChildren();
    for(const [text,href] of current.refs){
      if($('references').childNodes.length)$('references').append(' · ');
      $('references').append(el('a',{text,href,rel:'noreferrer'}));
    }
  }

  const meanings={
    '+':t('Consistent','符合'),'-':t('Conflict','冲突'),'.':t('Inconclusive','无法判别'),'x':t('Unlinked','未关联')
  };
  const symbols={'+':'+','-':'−','.':'·','x':'×'};
  const tones={'+':'support','-':'against','.':'unclear','x':'loose'};
  function matrix(){
    const list=el('div',{class:'desk-reasons'});
    const header=el('tr',{},el('th',{scope:'col',text:t('Candidate','候选名称')}),
      ...state.pins.map(i=>el('th',{scope:'col',text:letters[i]})));
    const body=el('tbody');
    current.names.forEach((name,index)=>{
      const row=el('tr',{},el('th',{scope:'row',class:state.name===index?'desk-proposal':'',text:name}));
      for(const i of state.pins){
        const symbol=current.entries[i].fit[index];
        row.append(el('td',{class:'desk-'+tones[symbol]},
          el('b',{'aria-hidden':'true',text:symbols[symbol]}),el('span',{class:'visually-hidden',text:meanings[symbol]})));
      }
      body.append(row);
    });
    for(const i of state.pins){
      const entry=current.entries[i],letter=letters[i];
      list.append(el('div',{},el('strong',{},el('span',{class:'desk-letter',text:letter}),entry.title),
        el('p',{text:entry.why})));
    }
    const caption=t('How each citation fits','逐条核对记录');
    const table=el('table',{},el('caption',{text:caption}),el('thead',{},header),body);
    const legend=el('div',{class:'desk-key'},...Object.keys(symbols).map(s=>
      el('span',{},el('b',{class:'desk-'+tones[s],text:symbols[s]}),meanings[s])));
    return el('div',{class:'desk-grid desk-matrix'},el('div',{},table,legend,
      el('p',{class:'desk-note',text:t('Agreement may fit several names. A single conflict can outweigh several weak matches.',
        '相符记录可能同时支持多个名称。一条明确冲突就可能比多条弱支持更关键。')})),list);
  }
  function advice(){
    const hints=[];
    const unlinked=state.pins.filter(i=>current.entries[i].fit.includes('x'));
    if(unlinked.length){
      const labels=unlinked.map(i=>letters[i]).join(', ');
      hints.push(t('Set record '+labels+' aside. Its identifier does not establish a link to '+current.id+'.',
        '请先放下记录'+labels+'，其编号无法与'+current.id+'对应。'));
    }
    if(linked(current,state).length<2){
      hints.push(t('Cite at least two observations tied to this object. Look for independent tests of the same idea.',
        '至少引用两项与本件藏品对应的观察，寻找能独立检验同一解释的证据。'));
    }else if(!unlinked.length&&!complete(current,state))hints.push(current.prompt);
    if(state.name<0)hints.push(t('Select a name or choose to leave it open.','请选择一个名称，也可选择暂不定名。'));
    else if(state.name!==current.answer){
      const conflict=state.pins.find(i=>current.entries[i].fit[state.name]==='-');
      if(conflict!==undefined){
        hints.push(t('Record '+letters[conflict]+' conflicts with '+current.names[state.name]+'. Review its explanation below.',
          '记录'+letters[conflict]+'与'+current.names[state.name]+'有冲突。请查看下方说明。'));
      }else if(complete(current,state)){
        hints.push(current.answer===3?t('Two candidates still fit every secure test. Would a less specific label be more defensible?',
          '仍有两个候选符合每项可靠测试。把名称写得更宽泛是否更有依据？'):
          t('One candidate best fits the cited evidence. Check which explanation accounts for the most diagnostic records.',
            '现有引用支持一个最合适的候选。请查看哪个解释能说明最有鉴别力的记录。'));
      }
    }
    if(state.claim<0)hints.push(t('Choose the statement you would publish under the name.','请选择一条愿意印在名称下方的表述。'));
    else if(current.claims[state.claim][1])hints.push(current.claims[state.claim][1]);
    return hints;
  }
  function feedback(){
    const ok=state.checked,aside=$('feedback'),area=$('feedback-body');
    aside.hidden=false;
    aside.dataset.passed=String(ok);
    $('feedback-title').textContent=ok?t('Label checked','展签已核对'):t('Revise the draft','请修改草稿');
    area.replaceChildren();
    if(ok)area.append(el('p',{class:'desk-conclusion',text:current.conclusion}));
    else area.append(el('ul',{class:'desk-advice'},...advice().map(s=>el('li',{text:s}))));
    if(state.pins.length)area.append(matrix());
    area.append(el('p',{class:'desk-note',text:t(
      'The check covers your citations, name and statement. It does not assess your note or the illustration.',
      '核对内容为所引记录、名称与表述。笔记和附图不参与评分。')}));
    if(ok){
      const ordered=cases.slice(cases.indexOf(current)+1).concat(cases);
      const next=ordered.find(c=>!book[c.id].checked);
      area.append(next?el('button',{type:'button',class:'w-btn primary',text:t('Next specimen','下一件标本')+' · '+next.id+' →',
        onclick:()=>select(next,true)}):el('button',{type:'button',class:'w-btn primary',
        text:t('All six checked · download catalogue','六件全部核对完毕 · 下载图文目录')+' ↓',onclick:()=>download(true)}));
    }
  }

  function showDraft(){
    $('control').value=state.value;
    $('confirm').hidden=$('feedback').hidden=true;
    choices();draw();preview();
    if(state.checked)feedback();
  }
  function select(c,focus=false){
    refresh(false);
    current=c;state=book[c.id];
    const [min,max,step,,,label]=c.slider;
    $('accession').textContent=c.id+'  /  '+c.tag;
    $('case-title').textContent=c.title;
    $('case-question').textContent=c.question;
    $('control-label').textContent=label;
    $('control-hint').textContent=c.cue;
    Object.assign($('control'),{min,max,step});
    const url=new URL(location.href);
    url.searchParams.set('case',c.id);
    history.replaceState(null,'',url);
    const lang=document.querySelector('.lang-switch');
    const other=new URL(lang.href);
    other.searchParams.set('case',c.id);
    lang.href=other.href;
    showDraft();references();
    if(focus)jump('current','case-title');
  }
  const icons={
    cubes:'M3 7l9-5 9 5v10l-9 5-9-5Z M3 7l9 5 9-5M12 12v10M6 11v5m3-3.5v5',
    prism:'M3 8l5-5 12 2 2 10-5 5-12-2ZM3 8l12 2 5-5M15 10l2 10M8 13h.2m2.8 1h.2',
    modes:'M3 3h18v18H3ZM9 3v18M15 3v18M3 9h18M3 15h18M5 12h2m10 6h2M11 6h2',
    mosaic:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 2.5L8 9 3 12M8 9l7 4 6-5m-6 5-3 4-8-1m8 1 2 4.5',
    opal:'M2 11C2 2 22 2 22 11ZM2 14h20M2 17l3 3h14l3-3M7 9l2-1',
    lines:'M2 20h20M5 18v-6m5 6V3m5 15V7m4 11v-4'
  };
  for(const c of cases){
    const icon=el('svg',{viewBox:'0 0 24 24','aria-hidden':'true'},el('path',{d:icons[c.view],
      stroke:'currentColor',fill:'none','stroke-linejoin':'round','stroke-width':1.55,'stroke-linecap':'round'}));
    $('tray').append(el('button',{type:'button',id:'tab-'+c.id,onclick:()=>select(c,true)},
      el('span',{class:'desk-line'},el('span',{class:'desk-id',text:c.id}),icon),el('strong',{text:c.title}),el('small')));
  }
  $('control').addEventListener('input',()=>{
    state.value=$('control').valueAsNumber;
    draw();store();
  });
  $('capture').onclick=()=>chooseCapture(state.value);
  $('unpin').onclick=()=>{chooseCapture(null);$('capture').focus();};
  $('notes').oninput=()=>{
    state.note=$('notes').value;
    $('label').querySelector('.sd-note').replaceChildren(...noteContent(state.note));
    progress();store();
  };
  $('check').onclick=()=>{
    state.checked=valid(current,state);
    $('confirm').hidden=true;
    preview();store();feedback();jump('feedback','feedback-title');
  };
  $('revise').onclick=()=>{
    const target=$('records').querySelector('input');
    target.focus({preventScroll:true});
    $('evidence-title').scrollIntoView({block:'start'});
  };
  $('clear').onclick=()=>{$('confirm').hidden=false;$('keep').focus();};
  $('keep').onclick=()=>{$('confirm').hidden=true;$('clear').focus();};
  $('erase').onclick=()=>{
    state=book[current.id]=normalise(current,{});
    store();select(current,true);
  };
  $('print').onclick=()=>window.print();
  $('save-label').onclick=()=>download(false);
  $('save-book').onclick=()=>download(true);
  $('collection').hidden=false;
  const requested=new URL(location.href).searchParams.get('case');
  select(cases.find(c=>c.id===requested)||cases[0]);
  window.addEventListener('storage',event=>{
    if(event.key===null||event.key===oldKey||event.key.startsWith(prefix))refresh();
  });
  window.addEventListener('pageshow',()=>refresh());
  window.addEventListener('focus',()=>refresh());
})();

