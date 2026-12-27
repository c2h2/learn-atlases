#!/usr/bin/env node
/* From vision/ run node tools/workshop-check.js for the numerical checks.
   Add --browser for the bilingual workshop and PNG/JSON round-trip tests.
   Browser paths and MATHS_BASE follow tools/labcheck.js. */
'use strict';
const assert = require('node:assert/strict');
const T = require('../assets/js/tray.js');
const W = T.width, H = T.height, L = W * H;
const plane = () => new Uint8Array(L);

function operators() {
  assert.equal(W,384);
  assert.equal(H,240);
  assert.deepEqual(T.config({ tray:'bogus', seed:'', filter:'', cut:'x', area:Infinity }),T.defaults);
  const clipped = T.config({ seed:-4, blur:0.62, shade:'92', area:'0', grain:200 });
  assert.deepEqual([clipped.seed,clipped.blur,clipped.shade,clipped.area,clipped.grain],[1,0.5,80,1,48]);

  assert.equal(T.otsu(T.histogram([0,0,255])),0);  // first cut on a plateau
  assert.equal(T.otsu(T.histogram([5,32,33,184,210])),33);
  assert.equal(T.otsu(T.histogram([42,42,42])),42);
  const ramp = Uint8Array.from(plane(),(_,i) => i % W);
  const local = T.localMean(ramp);
  assert.equal(local[0],12.5); // clipped at both edges
  assert.equal(local[L-1],114.5);
  assert.equal(local[26*W + 26],26);

  const middle = 80 * W + 120;
  const impulse = plane();
  impulse[middle] = 255;
  const smoothed = T.filter(impulse,'gaussian');
  assert.equal(smoothed[middle],36);
  assert.equal(smoothed[middle+1],24);
  assert.equal(smoothed[middle+W+1],16);
  assert.equal(smoothed[middle+3],0);
  assert.deepEqual(T.filter(impulse,'median'),plane());
  const constant = plane().fill(37);
  assert.deepEqual(T.filter(constant,'gaussian'),constant);
  assert.deepEqual(T.filter(constant,'median'),constant);
  const square = plane();
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) square[middle+y*W+x] = 1;
  const dot = square.slice(), hole = square.slice();
  dot[3*W+5] = 1;
  hole[middle] = 0;
  assert.deepEqual(T.clean(dot,'open'),square);
  assert.deepEqual(T.clean(hole,'close'),square);
  assert.deepEqual(T.clean(dot,'both'),square);
  const diagonal = plane();
  diagonal[W-1] = diagonal[W] = diagonal[2*W+1] = 1;
  const pieces = T.components(diagonal,2);
  assert.equal(pieces.count,1);
  assert.equal(pieces.discarded,1);
  assert.equal(pieces.mask[W-1],0);
  assert.equal(pieces.labels[W],pieces.labels[2*W+1]);
  assert.deepEqual(pieces.sizes,[0,2]);

  assert.deepEqual(T.score([1,1,0,0],[1,0,1,0]),{
    hits:1,extra:1,missed:1,background:1,iou:1/3,precision:0.5,recall:0.5
  });
  assert.equal(T.score([0],[0]).iou,null);
  assert.equal(T.score([1],[0]).recall,null);
  assert.deepEqual(T.explainCount([1,1,2,0,3,0,2,0],3,[1,2,2,3,0,3,4,0],4),
    { lost:1, fragments:2, joins:1, stray:1 });
  console.log('OK   thresholds, filters, connected regions and overlap accounting');
}

function checkCount(s) {
  const { lost, fragments, joins, stray } = s.breakdown;
  assert.equal(s.actual - lost + fragments - joins + stray,s.found);
  assert.equal(s.hits + s.missed + s.background + s.extra,L);
}

function pipeline() {
  const initial = T.analyse({});
  const repeated = T.analyse(initial.settings);
  assert.deepEqual(initial.camera.photo,repeated.camera.photo);
  assert.deepEqual(initial.source.truth,repeated.source.truth);
  assert.deepEqual(initial.mask,repeated.mask);
  assert.deepEqual(initial.scores.breakdown,{ lost:0, fragments:4, joins:0, stray:0 });
  const s = initial.scores;
  assert.deepEqual([s.actual,s.found,s.hits,s.extra,s.missed],[12,16,12637,55,3477]);
  assert.equal(s.iou,12637/16169);
  assert.equal(initial.hist.reduce((a,b) => a+b),L);
  const adjusted = T.analyse({ method:'otsu' },initial);
  assert.equal(adjusted.cut,91);
  assert.strictEqual(adjusted.filtered,initial.filtered);
  assert.strictEqual(adjusted.camera,initial.camera);
  const clear = T.analyse({ grain:0, blur:0, shade:0 },initial);
  assert.strictEqual(clear.source,initial.source);
  assert.deepEqual(clear.camera.photo,clear.source.paint);
  const empty = T.analyse({ cut:255 },initial);
  assert.equal(empty.scores.precision,null);
  assert.equal(empty.scores.recall,0);
  assert.equal(empty.scores.breakdown.lost,12);
  const merged = T.analyse({ cut:0 },initial);
  assert.equal(merged.scores.found,1);
  assert.equal(merged.scores.breakdown.joins,11);
  const noisy = T.analyse({ grain:48,filter:'none',area:1,cut:67 },initial);
  assert(noisy.scores.breakdown.stray > 3000);
  for (const result of [initial,adjusted,clear,empty,merged,noisy]) checkCount(result.scores);
  for (const tray of ['mixed','rings','nuts']) for (const seed of [1,9999]) {
    const cfg = { tray,seed,shade:80,blur:3,filter:'median',method:'local',margin:3,clean:'both' };
    const result = T.analyse(cfg,initial);
    const truth = result.source.truth;
    assert.equal(T.components(truth,1).count,result.source.pieces.length);
    for (const p of result.source.pieces) assert.equal(truth[Math.floor(p.y)*W + Math.floor(p.x)],0);
    for (let i = 0; i < L; i++) {
      assert.equal(result.threshold[i],Number(result.filtered[i] > result.local[i] + cfg.margin));
      assert.equal(truth[i],Number(result.source.partIds[i] > 0));
    }
    checkCount(result.scores);
  }
  console.log('OK   deterministic scenes, exact holes, detector thresholds, caching and edge cases');
}

function challenge() {
  const cfg = { ...T.challenge.camera, cut:T.challenge.cut };
  const initial = T.analyse(cfg);
  assert.equal(T.meetsGoal(initial.scores),false);
  const otsu = T.analyse({ ...cfg, method:'otsu' },initial);
  assert.equal(otsu.scores.found,otsu.scores.actual);
  assert.equal(otsu.scores.breakdown.lost,1);
  assert.equal(otsu.scores.breakdown.fragments,1);
  assert.equal((100*otsu.scores.iou).toFixed(2),'79.88');
  const solution = { ...cfg, filter:'median', method:'local', margin:10, clean:'close' };
  const first = T.analyse(solution,initial);
  const second = T.analyse({ ...solution, seed:T.challenge.otherSeed },first);
  for (const [result,count,score] of [[first,11,'93.54'],[second,10,'92.28']]) {
    assert.equal(result.scores.found,count);
    assert.equal((100*result.scores.iou).toFixed(2),score);
    assert.equal(T.meetsGoal(result.scores),true);
    checkCount(result.scores);
  }
  assert.equal(T.meetsGoal({found:4,actual:5,iou:1}),false);
  assert.equal(T.meetsGoal({found:4,actual:4,iou:0.91999}),false);
  assert.equal(T.meetsGoal({found:4,actual:4,iou:0.92}),true);
  console.log('OK   locked challenge, equal counts with a split and a miss, 93.54% / 92.28% solution');
}

async function browserTests() {
  const path = require('node:path'), fs = require('node:fs'), os = require('node:os');
  const folder = process.env.MATHS_TOOLS || path.join(os.homedir(),'.cache/maths-tools');
  const puppeteer = require(path.join(folder,'node_modules/puppeteer-core'));
  const base = process.env.MATHS_BASE || 'http://f.g77k.com/a/vision/';
  const chrome = () => {
    if (process.env.CHROME) return process.env.CHROME;
    const dir = path.join(os.homedir(),'.cache/ms-playwright');
    const latest = fs.readdirSync(dir).filter(d => d.startsWith('chromium_headless_shell-')).sort().pop();
    return path.join(dir,latest,'chrome-headless-shell-linux64/chrome-headless-shell');
  };
  const browser = await puppeteer.launch({
    executablePath:chrome(),headless:'shell',args:['--no-sandbox','--disable-gpu','--host-resolver-rules=MAP f.g77k.com 127.0.0.1']
  });
  try {
    for (const [lang,dark,width] of [['en',false,1280],['zh',true,1140],['en',true,320],['zh',false,360]]) {
      const page = await browser.newPage();
      const errors = [];
      page.on('pageerror',e => errors.push(e.message));
      page.on('response',r => { if (r.status() >= 400) errors.push(r.status()+' '+r.url()); });
      await page.setViewport({ width, height:width < 500 ? 760 : 920, hasTouch:width < 500 });
      await page.emulateMediaFeatures([{ name:'prefers-color-scheme', value:dark ? 'dark' : 'light' }]);
      const root = base + 'workshop.php?lang=' + lang;
      const goto = url => page.goto(url,{waitUntil:'domcontentloaded'});
      const read = id => page.$eval('#'+id,e => e.textContent);
      const click = id => page.$eval('#'+id,e => e.click());
      const set = (id,value) => page.$eval('#'+id,(e,v) => {
        e.value = v;
        e.dispatchEvent(new Event(e.id === 'seed' ? 'change' : 'input',{ bubbles:true }));
      },value);
      const layout = async () => {
        const overflow = await page.evaluate(async () => {
          await document.fonts.ready;
          const bad = [];
          if (document.documentElement.scrollWidth > innerWidth+1) bad.push('page width');
          for (const el of document.querySelectorAll('.tray *:not(input)')) {
            if (el.clientWidth && el.scrollWidth > el.clientWidth+2) bad.push(el.localName+'#'+el.id+'.'+el.className);
          }
          if (/NaN|undefined|Infinity/.test(document.querySelector('.tray').textContent)) bad.push('invalid number');
          return bad;
        });
        assert.deepEqual(overflow,[],lang+' '+width+'px '+overflow.join(', '));
      };
      await goto(root);
      assert.equal(await page.evaluate(() => MA.isDark()),dark);
      assert.equal(await page.$eval('h1',e => e.textContent), lang === 'zh' ? '数清盘中的零件' : 'Count the parts');
      assert.equal(await read('count'),'16 / 12');
      assert.equal(await read('iou'),'78.2%');
      assert.equal(await read('fragments'),'+ 4');
      await layout();
      assert.equal(await page.evaluate(() => document.querySelectorAll('button[data-stage]').length),6);
      for (const key of ['filtered','threshold','mask','truth','errors','camera']) {
        await page.$eval('[data-stage="'+key+'"]',b => b.click());
        const matches = await page.evaluate(k => {
          const button = document.querySelector('[data-stage="'+k+'"]');
          return button.getAttribute('aria-pressed') === 'true' &&
            button.querySelector('canvas').toDataURL() === document.getElementById('picture').toDataURL();
        },key);
        assert(matches,key+' raster');
      }
      await click('compare');
      await set('split','25');
      assert(await page.evaluate(() => {
        const bytes = key => document.querySelector(key).getContext('2d').getImageData(0,0,384,240).data;
        const raw = bytes('[data-stage="camera"] canvas'), errors = bytes('[data-stage="errors"] canvas');
        return bytes('#picture').every((v,i) => v === (Math.floor(i/4) % 384 < 96 ? raw[i] : errors[i]));
      }));
      await page.focus('#picture');
      await page.keyboard.press('ArrowRight');
      assert.equal(await read('xy'),'(193, 120)');
      await page.$eval('button[data-class="1"]',e => e.click());
      assert.equal(await page.$eval('#pixel-class',e => e.dataset.class),'1');
      if (width < 500) {
        await page.tap('#picture');
        assert.match(await read('xy'),/^\(19[0-4], 1(19|20|21)\)$/);
      }
      await set('method','otsu');
      assert.equal(await read('count'),'12 / 12');
      assert.match(await read('auto-cut'),/91/);
      await set('method','manual');
      await set('cut',255);
      assert.equal(await read('precision'),'—');
      assert.equal(await read('count'),'0 / 12');
      await set('cut',67);
      await set('filter','none');
      await set('area',1);
      await set('grain',48);
      assert.match(await read('count'),/^3,684/);
      await layout();
      await set('seed',9999);
      await click('next-tray');
      assert.equal(await page.$eval('#seed',e => e.value),'1');
      await click('reset');
      assert.equal(await read('count'),'16 / 12');
      await set('tray','rings');
      await set('seed',82);
      await click('challenge');
      assert.equal(await page.$eval('#capture',e => e.disabled && e.hidden),true);
      assert.equal(await read('count'),'15 / 11');
      if (width < 500) {
        await click('reveal-bottom');
        assert.equal(await page.$eval('#result',e => e.dataset.pass),'false');
        await click('use-solution');
        assert.match(await read('verdict'),/Practice|练习/);
      } else {
        await set('filter','median');
        await set('method','local');
        await set('margin',10);
        await set('clean','close');
        await click('reveal');
        assert.match(await read('verdict'),/First check|首次测试/);
      }
      assert.match(await read('goal-a'),/93\.54%/);
      assert.match(await read('other-scores'),/92\.28%/);
      assert.equal(await page.$eval('#result',e => e.dataset.pass),'true');
      const inspectB = await page.$eval('#open-other',e => e.href);
      await page.evaluate(() => document.querySelectorAll('details').forEach(e => { e.open = true; }));
      await layout();

      // Read real encoded downloads before they reach disk. Compare all decoded
      // pixels, including the area covered by the split preview and cursor.
      const saved = await page.evaluate(async () => {
        const click = HTMLAnchorElement.prototype.click;
        const outputs = {};
        try {
          for (const button of document.querySelectorAll('[data-save]')) {
            const key = button.dataset.save;
            const ready = new Promise(resolve => {
              HTMLAnchorElement.prototype.click = function () { resolve([this.download,this.href]); };
            });
            button.click();
            const [filename,url] = await ready;
            const blob = await (await fetch(url)).blob();
            if (key === 'settings') {
              outputs[key] = JSON.parse(await blob.text());
              continue;
            }
            const bitmap = await createImageBitmap(blob);
            const canvas = document.createElement('canvas');
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(bitmap,0,0);
            bitmap.close();
            const decoded = ctx.getImageData(0,0,384,240).data;
            const raw = document.querySelector('[data-stage="'+key+'"] canvas').getContext('2d').getImageData(0,0,384,240).data;
            const binary = key !== 'mask' && key !== 'truth' || decoded.every(v => v === 0 || v === 255);
            outputs[key] = filename.endsWith('-'+key+'.png') && canvas.width === 384 && canvas.height === 240 &&
              blob.type === 'image/png' && binary && decoded.every((v,i) => raw[i] === v);
          }
        } finally { HTMLAnchorElement.prototype.click = click; }
        return outputs;
      });
      for (const key of ['camera','mask','truth','errors']) assert.equal(saved[key],true,key+' export');
      assert.equal(saved.settings.model,'vision-tray-v1');
      assert.equal(saved.settings.scores.found,11);
      assert.equal(saved.settings.secondTray.scores.found,10);
      assert.equal(saved.settings.settings.margin,10);
      assert.equal(saved.settings.settings.method,'local');
      assert.equal(new URL(saved.settings.rerun).searchParams.get('lang'),lang);
      await set('margin',24);
      assert(await page.$eval('#result',e => e.hidden));
      await click('challenge');
      assert.deepEqual(await page.evaluate(() => ['tray','seed'].map(id => document.getElementById(id).value)),['rings','82']);
      await goto(saved.settings.rerun);
      await page.waitForFunction(() => !document.getElementById('mission').hidden, { timeout:10000 });
      assert.equal(await read('count'),'11 / 11');
      await click('reveal');
      assert.match(await read('verdict'),/Practice|练习/);
      const translated = await page.$eval('.lang-switch',e => e.href);
      await goto(translated);
      assert.equal(await page.evaluate(() => MA.lang),lang === 'en' ? 'zh' : 'en');
      assert.equal(await read('count'),'11 / 11');
      await goto(inspectB);
      assert.equal(await read('count'),'10 / 10');
      assert.equal(await read('iou'),'92.3%');
      assert(await page.$eval('#mission',e => e.hidden));
      await goto(root+'#v=1&view=constructor&seed=-8&filter=oops&cut=900&x=999&y=foo');
      await page.waitForFunction(() => document.getElementById('seed').value === '1',{ timeout:10000 });
      assert.equal(await page.$eval('#seed',e => e.value),'1');
      assert.equal(await page.$eval('#filter',e => e.value),'gaussian');
      assert.equal(await read('xy'),'(383, 0)');
      await layout();
      // Start without a saved challenge flag but with B already visible.
      await goto('about:blank');
      await goto(root+'#v=1&seed='+T.challenge.otherSeed+'&tray='+T.challenge.camera.tray+'&view=errors');
      await click('challenge');
      await click('reveal');
      assert.match(await read('verdict'),/Practice|练习/);
      assert.deepEqual(errors,[]);
      console.log('OK   '+lang+' '+(dark ? 'dark' : 'light')+' '+width+'px · preview, challenge, downloads, link and language switch');
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

(async () => {
  operators();
  pipeline();
  challenge();
  if (process.argv.includes('--browser')) await browserTests();
})().catch(error => { console.error(error); process.exitCode = 1; });
