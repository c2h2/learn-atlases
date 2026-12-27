#!/usr/bin/env node
/* Run from production/ with the local site served at MATHS_BASE. Use --dsp for
 * a Node-only check. The browser test mutes the speaker, exercises real Web
 * Audio buffers and removes its temporary settings and WAV files afterwards.
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {setTimeout: wait} = require('node:timers/promises');
const lab = require('../assets/js/workshop-signal')(require('../data/workshop.json'));
const solved = {...lab.defaults, cutoff:500, attack:100, release:350, pan:30, gain:-2};
const base = new URL(process.env.MATHS_BASE || 'http://127.0.0.1:8822/');
const close = (x,y,tolerance) => assert.ok(Math.abs(x-y) < tolerance,x + ' ≈ ' + y);

function validateWave(bytes, signal) {
  assert.equal(bytes.length, 288044);
  const id = i => bytes.toString('ascii',i,i+4);
  assert.deepEqual([id(0),id(8),id(12),id(36)],['RIFF','WAVE','fmt ','data']);
  assert.deepEqual([4,16,24,28,40].map(i => bytes.readUInt32LE(i)),[288036,16,48000,192000,288000]);
  assert.deepEqual([20,22,32,34].map(i => bytes.readUInt16LE(i)),[1,2,4,16]);
  for (let i = 0; i < 72000; i++) {
    assert.equal(bytes.readInt16LE(44 + 4*i),signal.left[i]);
    assert.equal(bytes.readInt16LE(46 + 4*i),signal.right[i]);
  }
}

function signalCheck() {
  assert.equal(lab.rate,48000);
  assert.equal(lab.frames,72000);
  assert.equal(lab.gate,38400);
  const before = lab.render(lab.defaults), after = lab.render(solved);
  assert.deepEqual(lab.targets(lab.defaults,before),[false,false,false,false]);
  assert.deepEqual(lab.targets(solved,after),[true,true,true,true]);
  assert.deepEqual(before.input.left,before.input.right);
  assert.deepEqual(before.output.left,before.output.right);
  assert.deepEqual(before.input.left,after.input.left);
  close(after.output.peak,-15.505,.01);
  close(after.output.balance,20*Math.log10(Math.tan(1.30*Math.PI/4)),.01);
  close(after.output.rms,-28.445,.03);
  assert.ok(after.output.right[100*48 + 7] !== 0);
  assert.ok(after.output.right.subarray((800+350)*48).every(v => !v));

  // Independently check the spectral ratios against the one-pole transfer
  // magnitude, and the 1/k amplitudes against the measured dry harmonics.
  const cutoffSin = Math.sin(Math.PI*solved.cutoff/lab.rate);
  const response = hz => -10*Math.log10(1 + (Math.sin(Math.PI*hz/lab.rate)/cutoffSin)**2);
  for (let k=1; k<=8; k++) {
    close(after.input.spectrum[k-1],-20*Math.log10(k),.02);
    close(after.change[k-1],response(k*solved.frequency)-response(solved.frequency),.02);
  }
  const centre = lab.render({...solved, pan:0});
  const hardRight = lab.render({...solved, pan:100});
  assert.equal(hardRight.output.peakL,-Infinity);
  close(hardRight.output.rms,centre.output.rms,.004);
  close(hardRight.output.peak-centre.output.peak,10*Math.log10(2),.004);
  const louder = lab.render({...solved, gain:4});
  close(louder.output.peak-after.output.peak,6,.004);
  close(louder.output.rms-after.output.rms,6,.004);
  const changed = lab.render({...solved,frequency:400});
  assert.notDeepEqual(changed.input.left,after.input.left);
  assert.deepEqual(lab.targets({...solved,frequency:400},changed),[true,false,true,true]);
  close(changed.change[7],-14,.05);
  close(changed.output.peak,-17.1,.05);
  const recovered = {...solved,frequency:400,cutoff:1000};
  assert.deepEqual(lab.targets(recovered,lab.render(recovered)),[true,true,true,true]);
  const json = lab.project(solved);
  const restored = lab.restore(json);
  assert.deepEqual(restored,solved);
  assert.deepEqual(lab.fromFragment(lab.fragment(solved)),solved);
  assert.deepEqual(lab.render(restored).output,after.output);
  validateWave(Buffer.from(lab.waveFile(after.output)),after.output);
  for (const invalid of ['{}','null','[]',json.replace('48000','44100'),
    json.replace('500,','501,'),json.replace('tone-v1','tone-v0'),json+' '.repeat(9000)]) {
    assert.throws(() => lab.restore(invalid));
  }
  for (const fragment of ['#tone1=0', '#tone1=200,500,100,140,60,350,-120,-2',
    '#tone1=200,500,100,140,60,350,30,-2,0', '#tone1=200,500,100,140,60,350,30,']) {
    assert.equal(lab.fromFragment(fragment),null);
  }
  assert.throws(() => lab.render({...solved,frequency:Infinity}));
  assert.throws(() => lab.render({...solved,unexpected:1}));
  const combinations = 2 ** lab.controls.length;
  for (let mask = 0; mask < combinations; mask++) {
    const p = Object.fromEntries(lab.controls.map((field,i) => [field.id,mask & (1<<i) ? field.min : field.max]));
    const {output,change} = lab.render(p);
    assert.ok(Number.isFinite(output.rms) && Number.isFinite(output.peak) && output.peak < -1);
    assert.ok(change.every(Number.isFinite));
    assert.ok(!output.left[0] && !output.right[0] && !output.left.at(-1) && !output.right.at(-1));
    assert.equal(output.balance, p.pan < 0 ? -Infinity : Infinity);
  }
  console.log('DSP OK · ' + combinations + ' corners · transfer, pan, RMS, envelope, JSON and all 72,000 PCM frames');
}

function chrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const dir = path.join(os.homedir(),'.cache/ms-playwright');
  const shell = fs.readdirSync(dir).filter(d => d.startsWith('chromium_headless_shell-')).sort().pop();
  return path.join(dir,shell,'chrome-headless-shell-linux64/chrome-headless-shell');
}

// Count real AudioContext instances and inspect the actual buffers sent to the
// source nodes. The app remains unmodified and the browser's speaker is muted.
function instrumentAudio() {
  const events = window.toneEvents = {contexts:0,starts:0,stops:0,ended:0};
  const Native = window.AudioContext;
  window.AudioContext = class extends Native {
    constructor() { super(); events.contexts++; }
    createGain() {
      const gain = super.createGain();
      events.gain = gain;
      return gain;
    }
    createBufferSource() {
      const node = super.createBufferSource();
      const start = node.start.bind(node), stop = node.stop.bind(node);
      node.start = (...args) => {
        events.starts++;
        events.last = node.buffer;
        events.trim = events.gain.gain.value;
        return start(...args);
      };
      node.stop = (...args) => { events.stops++; return stop(...args); };
      node.addEventListener('ended',() => events.ended++);
      return node;
    }
  };
}

function inspectLayout() {
  const errors = [];
  if (document.documentElement.scrollWidth > innerWidth) errors.push('Page overflow');
  document.querySelectorAll('#tone-lab *:not(.visually-hidden)').forEach(n => {
    if (n.clientWidth > 1 && n.scrollWidth > n.clientWidth+2) errors.push('Overflow ' + n.id + '/' + n.className);
  });
  for (const svg of document.querySelectorAll('.tone-graph')) {
    const {width,height} = svg.viewBox.baseVal;
    if (Math.abs(svg.getBoundingClientRect().width-width)>1) errors.push('Stale viewBox');
    const labels = Array.from(svg.querySelectorAll('text'),t => ({val:t.textContent,b:t.getBBox()}));
    for (let j=0; j<labels.length; j++) {
      const {b,val} = labels[j];
      if (b.x<-.5 || b.x+b.width>width+.5 || b.y<-1 || b.y+b.height>height+1) errors.push('Outside ' + val);
      for (const item of labels.slice(j+1)) {
        const c = item.b;
        if (Math.min(b.x+b.width,c.x+c.width)>Math.max(b.x,c.x)+.5 &&
            Math.min(b.y+b.height,c.y+c.height)>Math.max(b.y,c.y)+.5) errors.push('Overlap ' + val + '/' + item.val);
      }
    }
  }
  if (document.querySelectorAll('#tone-scope path.trace').length !== 3 ||
      document.querySelectorAll('#tone-bars rect').length !== 17) errors.push('Missing chart data');
  if (/NaN|Infinity|undefined/.test(document.getElementById('tone-lab').outerHTML)) errors.push('Nonfinite display');
  return errors;
}

async function setControls(page,values) {
  await page.evaluate(fields => {
    for (const [key,value] of Object.entries(fields)) {
      const c = document.getElementById('tone-'+key);
      c.value = value;
      c.dispatchEvent(new Event('input',{bubbles:true}));
      c.dispatchEvent(new Event('change',{bubbles:true}));
    }
  },values);
}
async function download(page, id, file) {
  await page.click('#tone-'+id);
  for (let attempt=0; attempt<150; attempt++) {
    if (fs.existsSync(file) && fs.statSync(file).size > 0) return fs.readFileSync(file);
    await wait(50);
  }
  throw new Error('Missing download ' + file);
}

async function editCheck(page) {
  async function enter(id,str,expected,key='Enter') {
    const field = '#tone-value-'+id;
    await page.click(field,{clickCount:3});
    if (str) await page.keyboard.type(str);
    else await page.keyboard.press('Backspace');
    await page.keyboard.press(key);
    assert.equal(await page.$eval(field,e => e.valueAsNumber),expected);
    assert.equal(await page.$eval('#tone-'+id,e => e.valueAsNumber),expected);
  }
  await enter('cutoff','514',500);
  await enter('cutoff','2200',500,'Escape');
  await enter('pan','-120',-100);
  await enter('pan','30',30);
  await enter('gain','-1.5',-1.5);
  await enter('gain','',-1.5);
  await page.focus('#tone-gain');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.$eval('#tone-value-gain',e=>e.valueAsNumber),-2);
  await enter('attack','100',100);
  await enter('release','350',350);
  assert.equal(await page.$$eval('.tone-goals li[data-met]',li=>li.length),4);
  assert.equal(await page.evaluate(() => location.hash),lab.fragment(solved));
  await page.click('#tone-bars rect:nth-of-type(3)');
  assert.equal(await page.$eval('#tone-hertz',e=>e.textContent),'400 Hz');
  assert.equal(await page.evaluate(() => window.toneEvents.contexts),0);
}

async function fallbackCheck(page) {
  // Stop while a browser is still deciding whether playback can start.
  await page.evaluate(() => {
    window.AudioContext.prototype.resume = () => new Promise(resolve => {window.releaseResume = resolve;});
  });
  await page.click('#tone-output');
  assert.equal(await page.evaluate(() => window.toneEvents.contexts),1);
  await page.click('#tone-stop');
  await page.evaluate(() => window.releaseResume());
  assert.equal(await page.evaluate(() => window.toneEvents.starts),0);
  // All measurements and file actions must still work without Web Audio.
  await page.reload();
  await page.waitForSelector('#tone-lab[data-ready="true"]');
  await page.evaluate(() => {window.AudioContext = window.webkitAudioContext = undefined;});
  await page.click('#tone-input');
  assert.equal(await page.$eval('#tone-stop',e=>e.disabled),true);
  assert.match(await page.$eval('#tone-listen',e=>e.textContent),/无法试听/);
  assert.equal(await page.evaluate(() => window.toneEvents.contexts),0);
  await editCheck(page);
  await page.click('.theme-toggle');
  assert.equal(await page.evaluate(() => MA.isDark()),false);
  assert.deepEqual(await page.evaluate(inspectLayout),[]);
}

async function touchCheck(page) {
  const phone = {isMobile:true,hasTouch:true,deviceScaleFactor:2};
  await page.setViewport({...phone,width:375,height:760});
  await page.goto(new URL('workshop.php?lang=zh',base).href);
  await page.waitForSelector('#tone-lab[data-ready="true"]');
  await page.evaluate(() => document.fonts.ready);
  assert.deepEqual(await page.evaluate(inspectLayout),[]);
  await page.tap('#tone-detail');
  assert.equal(await page.$eval('#tone-detail',b=>b.getAttribute('aria-pressed')),'true');
  await page.tap('[data-harmonic="2"]');
  assert.equal(await page.$eval('#tone-hertz',e=>e.textContent),'400 Hz');
  await page.tap('#tone-attack');
  assert.notEqual(await page.$eval('#tone-attack',el=>el.valueAsNumber),lab.defaults.attack);
  assert.equal(await page.evaluate(() => window.toneEvents.contexts),0);
  await page.tap('#tone-output');
  await page.waitForFunction(() => window.toneEvents.starts===1,{timeout:4000});
  await page.tap('#tone-stop');
  assert.equal(await page.evaluate(() => window.toneEvents.stops),1);
  await page.setViewport({...phone,width:760,height:375,isLandscape:true});
  await page.waitForFunction(() => document.querySelector('#tone-scope').viewBox.baseVal.width > 540);
  assert.deepEqual(await page.evaluate(inspectLayout),[]);
  await page.setJavaScriptEnabled(false);
  await page.goto(new URL('workshop.php?lang=en',base).href);
  assert.ok(await page.$eval('.tone-fallback',p => p.offsetHeight > 0));
  assert.equal(await page.$$eval('#tone-lab button:enabled',a=>a.length),0);
}

async function monitorCheck(page) {
  const played = () => page.evaluate(() => window.toneEvents.starts);
  const idle = () => page.evaluate(() => document.querySelectorAll('.tone-play[aria-pressed="true"]').length === 0 &&
    document.getElementById('tone-stop').disabled);
  assert.ok(await idle());
  async function play(which) {
    const count = await played();
    await page.click('#tone-'+which);
    await page.waitForFunction(n => window.toneEvents.starts > n,{timeout:4000},count);
    assert.equal(await played(),count+1);
    assert.equal(await page.evaluate(side => {
      const {last,trim} = window.toneEvents;
      const api = MA.toneWorkshop(MA.data('tone-spec'));
      const settings = Object.fromEntries(api.controls.map(c => [c.id,document.getElementById('tone-'+c.id).valueAsNumber]));
      const expected = api.render(settings)[side];
      return Math.abs(trim-.1)<1e-6 && last.numberOfChannels===2 && last.sampleRate===48000 && last.length===72000 &&
        last.getChannelData(0).every((v,i) => v===expected.left[i]/32768) &&
        last.getChannelData(1).every((v,i) => v===expected.right[i]/32768);
    },which),true);
  }
  await play('input');
  await play('output');
  assert.equal(await page.evaluate(() => document.querySelectorAll('.tone-play[aria-pressed="true"]').length),1);
  await page.click('#tone-stop');
  assert.ok(await idle());
  await play('output');
  await page.keyboard.press('Escape');
  assert.ok(await idle());
  await play('input');
  await setControls(page,{gain:-3});
  assert.ok(await idle());
  await play('output');
  await page.evaluate(() => {
    Object.defineProperty(document,'hidden',{configurable:true,value:true});
    document.dispatchEvent(new Event('visibilitychange'));
    delete document.hidden;
  });
  assert.ok(await idle());
  await play('input');
  await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  assert.ok(await idle());
  await play('output');
  await page.waitForFunction(() => document.getElementById('tone-stop').disabled,{timeout:5000});
  assert.equal(await page.evaluate(() => window.toneEvents.contexts),1);
  assert.equal(await page.evaluate(() => window.toneEvents.stops),6);
  assert.equal(await page.evaluate(() => window.toneEvents.ended),7);
}

async function browserCheck() {
  const puppeteer = require(path.join(process.env.MATHS_TOOLS || path.join(os.homedir(),'.cache/maths-tools'),
    'node_modules/puppeteer-core'));
  const browser = await puppeteer.launch({executablePath:chrome(),headless:'shell',
    args:['--no-sandbox','--mute-audio','--host-resolver-rules=MAP f.g77k.com 127.0.0.1']});
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'atlas-osc-'));
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', r => {
      if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== base.origin) errors.push('External '+r.url());
    });
    page.on('response', r => { if(r.status() >= 400) errors.push('Request failed '+r.url()); });
    await page.evaluateOnNewDocument(instrumentAudio);
    const cdp = await page.createCDPSession();
    await cdp.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:tmp});
    const open = async (lang, width, theme) => {
      await page.setViewport({width,height:840});
      await page.emulateMediaFeatures([{name:'prefers-color-scheme', value:theme}]);
      await page.goto(new URL('workshop.php?lang='+lang,base).href);
      await page.waitForSelector('#tone-lab[data-ready="true"]');
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => MA.isDark()),theme==='dark');
      assert.equal(await page.evaluate(() => MA.zh),lang==='zh');
      assert.equal(await page.evaluate(() => window.toneEvents.contexts),0);
      assert.equal(await page.$$eval('.tone-goals li[data-met]',li => li.length),0);
      assert.equal(await page.$$eval('.tone-field input[type=range]:enabled',c => c.length),8);
      assert.equal(await page.$$eval('.tone-field input[type=number]:enabled',c => c.length),8);
      assert.equal(await page.$$eval('.tone-lessons a',a => a.length),7);
    };
    for (const lang of ['en','zh']) {
      for (const [width,theme] of [[320,'light'],[390,'dark'],[861,'light'],[1340,'dark']]) {
        await open(lang,width,theme);
        if (width===320) {
          // Check server-rendered links without running unrelated lesson scripts.
          for (const from of ['index.php?', 'course.php?c=synth&', 'lesson.php?c=synth&l=contour&']) {
            const link = await page.evaluate(async url => {
              const r = await fetch(url);
              const doc = new DOMParser().parseFromString(await r.text(),'text/html');
              const a = doc.querySelector('.workshop-link');
              return {text:a.textContent,url:new URL(a.getAttribute('href'),r.url).href};
            },from+'lang='+lang);
            assert.ok(link.text.includes(lang==='en'?'signal chain':'信号链'));
            assert.equal(new URL(link.url).pathname,new URL('workshop.php',base).pathname);
            assert.equal(new URL(link.url).searchParams.get('lang') || 'en',lang);
          }
        }
        assert.deepEqual(await page.evaluate(inspectLayout),[],lang+' '+width+' overview');
        await page.click('#tone-detail');
        assert.deepEqual(await page.evaluate(inspectLayout),[],lang+' '+width+' detail');
        await page.click('[data-harmonic="4"]');
        assert.equal(await page.$eval('#tone-hertz',e=>e.textContent),'800 Hz');
        for (const edge of ['min','max']) {
          await setControls(page,Object.fromEntries(lab.controls.map(c => [c.id,c[edge]])));
          assert.deepEqual(await page.evaluate(inspectLayout),[],lang+' '+width+' '+edge);
          assert.ok(await page.$eval(edge==='min'?'#tone-right':'#tone-left',e => e.textContent==='−∞'));
        }
        await page.click('#tone-reset');
        assert.equal(await page.$eval('#tone-hertz',e=>e.textContent),'1600 Hz');
        await setControls(page,solved);
        assert.equal(await page.$$eval('.tone-goals li[data-met]',li => li.length),4);
        assert.equal(await page.$eval('#tone-right',e=>e.textContent),'−15.5');
        assert.equal(await page.$eval('#tone-response-0',e=>e.textContent),'−9.8 dB');
        assert.equal(await page.$eval('.lang-switch',a=>a.hash),lab.fragment(solved));
        assert.equal(await page.evaluate(() => window.toneEvents.contexts),0);
        assert.deepEqual(await page.evaluate(inspectLayout),[],lang+' '+width+' solved');
        if (width===390) {
          await page.evaluate(() => document.getElementById('tone-gain').scrollIntoView({block:'center'}));
          assert.ok(await page.$eval('#tone-input',b => b.getBoundingClientRect().top < 25));
        }
        console.log(lang, width, theme, 'OK');
      }
    }
    await open('en',1360,'light');
    await editCheck(page);
    const wav = await download(page,'wave',path.join(tmp,'atlas-tone-B.wav'));
    validateWave(wav,lab.render(solved).output);
    const jsonFile = path.join(tmp,'atlas-tone-settings.json');
    const saved = await download(page,'save',jsonFile);
    assert.deepEqual(lab.restore(saved.toString()),solved);
    await page.click('#tone-reset');
    const picker = await page.$('#tone-file');
    await picker.uploadFile(jsonFile);
    await page.waitForSelector('#tone-progress[data-met]');
    const invalid = path.join(tmp,'invalid.json');
    fs.writeFileSync(invalid,'{"format":"foreign"}');
    await picker.uploadFile(invalid);
    await page.waitForSelector('#tone-file-status[data-error]');
    assert.equal(await page.$$eval('.tone-goals li[data-met]',li=>li.length),4);
    assert.equal(await page.evaluate(() => window.toneEvents.contexts),0);
    await monitorCheck(page);
    await setControls(page,solved);
    await Promise.all([page.waitForNavigation(),page.click('.lang-switch')]);
    await page.waitForSelector('#tone-progress[data-met]');
    assert.equal(await page.evaluate(() => MA.zh),true);
    assert.equal(await page.evaluate(() => window.toneEvents.contexts),0);
    await page.setViewport({width:365,height:795});
    await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:'dark'},{name:'prefers-reduced-motion',value:'reduce'}]);
    await monitorCheck(page);
    await open('zh',390,'dark');
    await fallbackCheck(page);
    fs.unlinkSync(path.join(tmp,'atlas-tone-B.wav'));
    validateWave(await download(page,'wave',path.join(tmp,'atlas-tone-B.wav')),lab.render(solved).output);
    await touchCheck(page);
    assert.deepEqual(errors,[]);
    console.log('Browser OK · 8 layouts, touch and rotation, keyboard, links, JSON, WAV, 15 muted auditions and silent fallback');
  } finally {
    await browser.close();
    fs.rmSync(tmp,{recursive:true,force:true});
  }
}

signalCheck();
if (!process.argv.includes('--dsp')) {
  browserCheck().catch(e => { console.error(e); process.exitCode=1; });
}
