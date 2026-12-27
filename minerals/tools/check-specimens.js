#!/usr/bin/env node
/* Browser regression for the virtual specimen desk. Run with the same
   MATHS_BASE, MATHS_TOOLS and CHROME options as labcheck.js. */
'use strict';
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const puppeteer=require(path.join(process.env.MATHS_TOOLS||path.join(os.homedir(),'.cache/maths-tools'),'node_modules/puppeteer-core'));
const base=process.env.MATHS_BASE||'http://f.g77k.com/a/minerals/';
const cases=[
  // id, candidate, statement, insufficient records, accepted records, alternative, unrelated record
  ['M-042',1,1,'AB','AC','BD'],
  ['M-133',0,2,'CD','AB','ABC'],
  ['R-208',2,0,'AB','ABC','AD'],
  ['R-329',1,2,'AC','AB','BC','D'],
  ['G-518',0,1,'AB','BC','BCD'],
  ['A-706',3,0,'AD','AB','ABD','C']
];
function chrome(){
  if(process.env.CHROME)return process.env.CHROME;
  const root=path.join(os.homedir(),'.cache/ms-playwright');
  const build=fs.readdirSync(root).filter(x=>x.startsWith('chromium_headless_shell-')).sort().pop();
  return path.join(root,build,'chrome-headless-shell-linux64/chrome-headless-shell');
}
function watch(page,errors){
  page.on('pageerror',e=>errors.push(String(e)));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status());});
}
async function download(page,selector,dir,file){
  const filename=path.join(dir,file);
  await page.click(selector);
  for(let i=0;i<120;i++){
    if(fs.existsSync(filename)&&fs.statSync(filename).size>0)return filename;
    await new Promise(resolve=>setTimeout(resolve,50));
  }
  throw Error('Expected download '+file);
}
async function inspectFile(browser,filename,notes,lang,expected,width,errors){
  const file=await browser.newPage();watch(file,errors);
  try{
    await file.setViewport({width,height:820});
    await file.setOfflineMode(true);
    await file.goto(pathToFileURL(filename).href,{waitUntil:'load'});
    const info=await file.evaluate(()=>({
      labels:[...document.querySelectorAll('article')].map(a=>[a.dataset.id,a.dataset.checked]),
      notes:[...document.querySelectorAll('.sd-comment')].map(a=>a.textContent),
      lang:document.documentElement.lang,
      noExternalLoad:!document.querySelector('script,iframe,img,object,link,[src]'),
      diagrams:document.querySelectorAll('svg[role="img"]').length,
      broken:[...document.querySelectorAll('[fill^="url"],[clip-path]')].filter(e=>{
        const attr=e.getAttribute('clip-path')||e.getAttribute('fill');
        return !document.getElementById(attr.slice(5,-1));
      }).length,
      overflow:document.documentElement.scrollWidth>innerWidth+1
    }));
    assert.deepEqual(info.labels,expected);
    assert.deepEqual(info.notes,notes);
    assert.equal(info.lang,lang==='zh'?'zh-Hans':'en');
    assert.ok(info.noExternalLoad&&!info.overflow&&!info.broken);
    assert.equal(info.diagrams,expected.length);
  }finally{await file.close();}
}

// This function runs in Chromium. Select controls via the DOM rather than
// calling the workshop renderer or grading functions.
async function walkthrough({cases,lang,note}){
  await document.fonts.ready;
  const $=id=>document.getElementById(id);
  const all=sel=>Array.from(document.querySelectorAll(sel));
  let context='start',states=0;
  function expect(test,message){if(!test)throw Error(context+' · '+message);}
  function fits(){
    expect(document.documentElement.scrollWidth<=innerWidth+1,'page overflow');
    for(const e of all('#desk, #label, .sd-card, #tray button, #records, #feedback, .desk-panel, #metrics')){
      if(e.offsetWidth===0)continue;
      expect(e.scrollWidth<=e.clientWidth+2,'overflow '+(e.id||e.className));
    }
  }
  expect(!$('collection').hidden&&$('save-book').disabled&&$('save-label').disabled,'initial collection');
  expect($('tab-M-042').getAttribute('aria-current')==='true','fall back to first specimen');
  expect((lang==='zh')===MA.isDark(),'theme');
  expect((lang==='zh')===(document.documentElement.lang.startsWith('zh')),'language');
  $('check').click();
  expect(!$('feedback').hidden&&$('feedback').dataset.passed==='false'&&document.querySelectorAll('.desk-advice li').length===3,'blank feedback');
  const set=v=>{$('control').value=v;$('control').dispatchEvent(new Event('input',{bubbles:true}));};
  const pick=(id,i)=>all('#'+id+' input')[i].click();
  function cite(letters){
    all('#records input').forEach((e,i)=>{if(e.checked!==letters.includes('ABCD'[i]))e.click();});
  }
  function check(pass){
    $('check').click();
    const value=String(pass);
    expect(!$('feedback').hidden&&$('feedback').dataset.passed===value,'grade '+value);
    expect(document.querySelector('#label article').dataset.checked===value,'preview status');
    expect($('tab-'+context).dataset.done===value,'collection status');
    expect(document.querySelectorAll('.desk-matrix tbody tr').length===3,'matrix candidate count');
    expect(document.querySelectorAll('.desk-matrix thead th').length===1+all('#records input:checked').length,'matrix citation count');
    expect(pass?!!document.querySelector('.desk-conclusion'):!!document.querySelector('.desk-advice li'),'guided response');
    fits();
  }
  for(const [id,name,statement,weak,primary,alternative,loose] of cases){
    context=id;
    $('tab-'+id).click();
    expect(new URL(location.href).searchParams.get('case')===id,'active accession');
    expect(new URL(document.querySelector('.lang-switch').href).searchParams.get('case')===id,'language preserves accession');
    expect(all('#records input').length===4&&all('#names input').length===4&&all('#claims input').length===3,'choices');
    const lesson=$('reading-link').firstElementChild.href;
    expect(new URL(lesson).searchParams.get('lang')===lang,'lesson language');
    const reply=await fetch(lesson);
    expect(reply.ok&&/class="[^"]*widget/.test(await reply.text()),'lesson link '+lesson);
    expect(all('#references a').length>0&&all('#references a').every(a=>a.protocol==='https:'),'source links');
    const slider=$('control'),initial=slider.valueAsNumber;
    const start=$('specimen').innerHTML;
    const changedHints=new Set();
    for(let n=+slider.min;n<=+slider.max;n+=+slider.step){
      set(n);states++;
      const svg=$('specimen').firstElementChild;
      const readings=all('#metrics strong').map(e=>e.textContent);
      expect(svg&&svg.getAttribute('aria-label')&&readings.length===2,'diagram and two readings');
      expect(!/NaN|undefined|Infinity/.test(svg.outerHTML+readings.join('')),'nonfinite diagram or readings');
      for(const text of svg.querySelectorAll('text')){
        const b=text.getBBox();
        expect(b.x>=0&&b.y>=0&&b.x+b.width<=480&&b.y+b.height<=280,'clipped text '+text.textContent);
      }
      if(id==='M-042')expect(+readings[0][0]===(n===-29?2:3),'cube projection');
      if(id==='R-208'&&n===100)expect(readings.join('/')==='33.33%/75%','QAP denominator');
      if(id==='R-329'&&n===90){
        const end=readings[0];set(0);
        expect($('metrics').querySelector('strong').textContent===end,'quarter-turn extinction period');
      }
      if(id==='A-706')expect(readings[1]===(n<4?0:n===4?1:2)+' / 2','spacing tolerance');
      changedHints.add($('probe').textContent);
    }
    expect(changedHints.size>=2,'interactive observation');
    set(slider.min);
    expect($('specimen').innerHTML!==start,'slider changes diagram');
    $('capture').click();
    expect($('capture').disabled&&!$('unpin').hidden&&!$('save-label').disabled,'pin image');
    const capture=$('label').querySelector('figcaption').textContent;
    set(initial);
    expect($('label').querySelector('figcaption').textContent===capture,'retain pinned image while exploring');
    $('unpin').click();
    expect($('unpin').hidden&&$('save-label').disabled,'unpin image');
    if(id==='A-706')set(4);
    $('capture').click();
    pick('names',name);pick('claims',statement);
    cite(weak);check(false);
    cite(primary);pick('names',(name+1)%4);check(false);
    pick('names',name);pick('claims',(statement+1)%3);check(false);
    pick('claims',statement);
    if(loose){
      cite(primary+loose);check(false);
      expect(document.querySelectorAll('tbody .desk-loose').length===3,'orphan record rejected');
    }
    cite(primary);check(true);
    cite(alternative);
    expect($('feedback').hidden&&document.querySelector('#label article').dataset.checked==='false','editing invalidates review');
    check(true);
    if(id==='M-042'||id==='A-706'){
      $('notes').value=note;
      $('notes').dispatchEvent(new Event('input',{bubbles:true}));
      expect(document.querySelector('.sd-comment').textContent===note,'note preserved literally');
      expect(!document.querySelector('.sd-comment *'),'note is plain text');
      expect(document.querySelector('#label article').dataset.checked==='true','notes outside grade');
    }
    fits();
    const following=cases[cases.findIndex(c=>c[0]===id)+1];
    if(following){
      document.querySelector('#feedback-body button').click();
      expect($('tab-'+following[0]).getAttribute('aria-current')==='true','next unreviewed object');
    }
  }
  expect($('reviewed').textContent.includes('6 / 6')&&!$('save-book').disabled,'complete collection');
  return states;
}


async function independentTabs(browser,dir,errors){
  const context=await browser.createBrowserContext();
  const first='Notes on pyrite.',second='核对长石比例。';
  const prefix='minerals-specimen-desk-v2:';
  const open=async(id,lang)=>{
    const page=await context.newPage();watch(page,errors);
    await page.evaluateOnNewDocument(()=>{
      window.deskWrites=[];
      const write=Storage.prototype.setItem;
      Storage.prototype.setItem=function(k,v){
        if(k.startsWith('minerals-specimen-desk-'))window.deskWrites.push(k);
        return write.call(this,k,v);
      };
      // Reproduce a suspended tab with storage notifications still queued.
      for(const event of ['storage','focus'])window.addEventListener(event,e=>{
        if(window.pauseNotifications)e.stopImmediatePropagation();
      });
    });
    await page.goto(base+'workshop.php?case='+id+'&lang='+lang);
    return page;
  };
  const writes=page=>page.evaluate(()=>Array.from(new Set(window.deskWrites)));
  const note=page=>page.$eval('#notes',e=>e.value);
  const wait=(page,fn)=>page.waitForFunction(fn,{polling:50,timeout:4000});
  try{
    const a=await open('M-042','en'),b=await open('R-208','zh');
    await a.click('#tab-M-133');await a.click('#tab-M-042');
    assert.deepEqual(await writes(a),[]);
    assert.deepEqual(await writes(b),[]);
    await a.type('#notes',first);
    for(const selector of ['#records input[value="0"]','#records input[value="2"]',
      '#names input[value="1"]','#claims input[value="1"]','#check'])await a.click(selector);
    await wait(b,()=>document.querySelector('#tab-M-042').dataset.done==='true');
    assert.equal(await note(b),'');
    await b.type('#notes',second);
    await wait(a,()=>document.querySelector('#tab-R-208 small').textContent==='Draft');
    assert.deepEqual(await writes(a),[prefix+'M-042']);
    assert.deepEqual(await writes(b),[prefix+'R-208']);
    await a.reload();
    assert.equal(await note(a),first);
    assert.equal(await a.$eval('#label article',e=>e.dataset.checked),'true');
    assert.deepEqual(await writes(a),[]);

    // The exported catalogue must use the newest note even when a tab has
    // not yet received that storage event. Active input stays undisturbed.
    await a.evaluate(()=>{window.pauseNotifications=true;});
    const extra=' 45/60';
    await b.type('#notes',extra);
    const cdp=await a.createCDPSession();
    await cdp.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:dir});
    const all=await download(a,'#save-book',dir,'minerals-catalogue-en.html');
    await inspectFile(browser,all,[first,second+extra],'en',[['M-042','true'],['R-208','false']],760,errors);
    await a.evaluate(()=>{window.pauseNotifications=false;});
    await a.click('#tab-R-208');
    assert.equal(await note(a),second+extra);
    assert.deepEqual(await writes(a),[]);
    await b.click('#clear');await b.click('#erase');
    await wait(a,()=>document.querySelector('#notes').value===''&&document.querySelector('#save-label').disabled);
    await b.reload();
    assert.equal(await note(b),'');
    await b.click('#tab-M-042');
    assert.equal(await note(b),first);
    assert.equal(await b.$eval('#label article',e=>e.dataset.checked),'true');

    // Old one-book drafts are read lazily. Reset a legacy record, then
    // reload to verify the old version cannot return or affect a newer one.
    await a.evaluate(()=>localStorage.setItem('minerals-specimen-desk-v1',
      JSON.stringify({'R-329':{note:'Legacy slide'},'M-042':{note:'Superseded'}})));
    await b.click('#tab-R-329');
    assert.equal(await note(b),'Legacy slide');
    assert.deepEqual(await writes(b),[]);
    await b.click('#clear');await b.click('#erase');await b.reload();
    assert.equal(await note(b),'');
    await b.click('#tab-M-042');
    assert.equal(await note(b),first);
    console.log('Two tabs · independent writes, live progress, fresh export, legacy drafts and reset passed');
  }finally{await context.close();}
}

async function storageFallback(browser,dir,errors,readable){
  const context=await browser.createBrowserContext();
  try{
    const page=await context.newPage();watch(page,errors);
    await page.evaluateOnNewDocument(readable=>{
      if(readable){
        localStorage.setItem('minerals-specimen-desk-v2:M-042',JSON.stringify({note:'Previous draft'}));
        Storage.prototype.setItem=()=>{throw new DOMException('Quota full','QuotaExceededError');};
      }else Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage unavailable');}});
    },readable);
    await page.goto(base+'workshop.php?lang=en');
    const note='Keep this unsaved observation.';
    await page.evaluate(note=>{
      const $=id=>document.getElementById(id);
      $('notes').value=note;$('notes').dispatchEvent(new Event('input'));
      $('capture').click();$('tab-M-133').click();$('tab-M-042').click();
      window.dispatchEvent(new Event('focus'));
    },note);
    assert.equal(await page.$eval('#notes',e=>e.value),note);
    assert.ok(await page.evaluate(()=>document.querySelector('#save-state').textContent.includes('Session only')&&
      !document.querySelector('#save-label').disabled&&!document.querySelector('#unpin').hidden));
    const cdp=await page.createCDPSession();
    await cdp.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:dir});
    const file=await download(page,'#save-label',dir,'minerals-M-042-en.html');
    await inspectFile(browser,file,[note],'en',[['M-042','false']],360,errors);
    await page.click('#clear');await page.click('#erase');
    await page.click('#tab-M-133');await page.click('#tab-M-042');
    assert.equal(await page.$eval('#notes',e=>e.value),'');
    assert.equal(await page.$eval('#save-book',e=>e.disabled),true);
  }finally{await context.close();}
}

async function test(browser,lang,dir,errors){
  const zh=lang==='zh',width=zh?360:1280;
  const context=await browser.createBrowserContext();
  try{
    const page=await context.newPage();watch(page,errors);
    await page.setViewport({width,height:860});
    await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:zh?'dark':'light'}]);
    const cdp=await page.createCDPSession();
    await cdp.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:dir});
    for(const route of ['index.php?','course.php?c=museum&','lesson.php?c=museum&l=curator&']){
      await page.goto(base+route+'lang='+lang);
      const href=await page.$eval('.workshop-link',a=>a.href);
      assert.equal(new URL(href).pathname,new URL(base+'workshop.php').pathname);
      assert.equal(new URL(href).searchParams.get('lang')||'en',lang);
    }
    await page.goto(base+'workshop.php?case=missing&lang='+lang);
    const note=(zh?'核对图谱':'Check pattern')+' · 4 < 6 & 6 > 4\n<comparison> '+('A'.repeat(60));
    const states=await page.evaluate(walkthrough,{cases,lang,note});
    await page.emulateMediaType('print');
    assert.ok(await page.evaluate(()=>getComputedStyle(document.documentElement).backgroundColor==='rgb(255, 255, 255)'&&
      document.querySelector('#label').offsetHeight>100&&
      !document.querySelector('#tray').offsetHeight&&!document.querySelector('.site-head').offsetHeight&&
      !document.querySelector('#notes').offsetHeight&&!document.querySelector('#feedback').offsetHeight));
    await page.emulateMediaType('screen');
    // Emulating print resets Chromium's media features in some builds.
    await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:zh?'dark':'light'}]);
    const one=await download(page,'#save-label',dir,'minerals-A-706-'+lang+'.html');
    await inspectFile(browser,one,[note],lang,[['A-706','true']],width,errors);
    // A mixed catalogue must mark drafts, preserve the other five completed
    // cases and never treat an invalidated draft as a checked identification.
    await page.click('#names input[value="0"]');
    const all=await download(page,'#save-book',dir,'minerals-catalogue-'+lang+'.html');
    const expected=cases.map(([id])=>[id,String(id!=='A-706')]);
    await inspectFile(browser,all,[note,note],lang,expected,width,errors);
    await Promise.all([page.waitForNavigation(),page.click('.lang-switch')]);
    const restored=await page.evaluate(()=>({
      lang:MA.lang,active:document.querySelector('#tray [aria-current="true"]').id,
      note:document.getElementById('notes').value,trial:document.getElementById('control').value,
      checked:document.querySelectorAll('#tray [data-done="true"]').length,
      pinned:!document.getElementById('unpin').hidden
    }));
    assert.deepEqual(restored,{lang:zh?'en':'zh',active:'tab-A-706',note,trial:'4',checked:5,pinned:true});
    await page.click('#clear');await page.click('#keep');
    assert.equal(await page.$eval('#notes',e=>e.value),note);
    await page.click('#clear');await page.click('#erase');
    await page.reload();
    assert.ok(await page.evaluate(()=>!document.getElementById('notes').value&&
      document.querySelectorAll('#tray [data-done="true"]').length===5&&document.getElementById('save-label').disabled));
    await page.setViewport({width:320,height:760});
    await page.click('#tab-M-042');
    assert.equal(await page.$eval('#notes',e=>e.value),note);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    assert.equal(await page.evaluate(()=>MA.isDark()),zh);
    await page.click('.theme-toggle');
    assert.equal(await page.evaluate(()=>MA.isDark()),!zh);
    console.log(lang+' · '+states+' slider states · 6 cases · print, offline files, reset and language transfer passed');
  }finally{await context.close();}
}
(async()=>{
  const errors=[];
  const browser=await puppeteer.launch({executablePath:chrome(),headless:'shell',
    args:['--no-sandbox','--host-resolver-rules=MAP f.g77k.com 127.0.0.1']});
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'minerals-desk-'));
  try{
    const subdir=name=>{const d=path.join(dir,name);fs.mkdirSync(d);return d;};
    for(const lang of ['en','zh'])await test(browser,lang,dir,errors);
    await independentTabs(browser,subdir('tabs'),errors);
    await storageFallback(browser,subdir('blocked'),errors,false);
    await storageFallback(browser,subdir('full'),errors,true);
    assert.deepEqual(errors,[]);
    console.log('Blocked storage and full quota · in-memory edits, export and reset passed · no page errors');
  }finally{
    await browser.close();
    fs.rmSync(dir,{recursive:true,force:true});
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
