#!/usr/bin/env node
/* Test the English and Chinese editor, then repeat using the actual offline kit.
 * Needs unzip. MATHS_BASE points at film/ on a local PHP server. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {pathToFileURL} = require('node:url');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const {workshop} = require('../../tools/atlas-browser');

workshop('film', async (page, url) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lamp-editor-'));
  const file = name => path.join(tmp, name);
  const get = id => page.$eval('#' + id, el => el.textContent);
  const seek = (n, id = 'seek', action = 'input') => page.$eval('#' + id, (el, n, action) => {
    el.value = n;
    el.dispatchEvent(new Event(action));
  }, n, action);
  const frame = () => page.$eval('#seek', e => e.valueAsNumber);
  const cut = (n) => page.click('#strip button:nth-child(' + n + ')');
  const waitForFrame = n => page.waitForFunction(n => +document.getElementById('seek').value >= n, {}, n);
  try {
    execFileSync('unzip', ['-q', path.join(__dirname, '../assets/video/last-lamp-kit.zip'), '-d', tmp]);
    for (const name of ['last-lamp.js', 'workshop.js']) {
      assert.deepEqual(fs.readFileSync(file(name)), fs.readFileSync(path.join(__dirname, '../assets/js', name)));
    }
    const approved = JSON.parse(fs.readFileSync(file('approved.json'), 'utf8'));
    for (const [lang, width, offline] of [['en',1370,false], ['zh',375,false], ['en',320,true], ['zh',1000,true]]) {
      await page.setViewport({width,height:980});
      await page.emulateMediaFeatures([{name:'prefers-color-scheme',value:lang === 'zh' ? 'dark' : 'light'}]);
      await page.goto(offline ? pathToFileURL(file(lang === 'zh' ? 'zh.html' : 'index.html')).href : url(lang));
      assert.equal(await get('tc'), '00:00:00:00');
      assert.equal(await get('code'), 'A');
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert.equal(await page.$$eval('.lamp-shot', els => els.length), 6);
      await page.$eval('#save', el => el.addEventListener('click', e => e.preventDefault()));
      const save = async () => {
        await page.click('#save');
        return page.$eval('#save', async e => (await fetch(e.href)).json());
      };
      assert.deepEqual(await save(), approved);
      await page.click('#play');
      await waitForFrame(6);
      await page.click('#play');
      await seek(95);
      await page.click('#next');
      assert.equal(await get('tc'), '00:00:04:00');
      assert.equal(await get('code'), 'B');
      await page.click('#prev');
      assert.equal(await get('code'), 'A');
      await page.click('#guides');
      assert.equal(await page.$eval('#thirds', e => getComputedStyle(e).display), 'block');
      await page.click('#guides');
      assert.equal(await page.$eval('#thirds', e => getComputedStyle(e).display), 'none');

      // The core stays lit across the E/F cut, even before the beam rises.
      for (const n of [455,456,457]) {
        await seek(n);
        const colour = await page.$eval('#picture', (canvas, n) => Array.from(canvas.getContext('2d')
          .getImageData(n === 455 ? 939 : 963, n === 455 ? 211 : 234, 1, 1).data), n);
        assert.ok(colour[0] > 200 && colour[1] > 160, 'lamp missing at frame ' + n);
      }
      // One arrow event per frame used to accumulate rounding error.
      await seek(384);
      await page.focus('#length');
      for (let i = 0; i < 48; i++) await page.keyboard.press('ArrowLeft');
      assert.equal(await frame(), 372);
      await page.click('#restore');
      assert.equal(await frame(), 384);
      await seek(402);
      await seek(48, 'duration', 'change');
      assert.equal(await frame(), 381);
      await page.click('#reset');
      await cut(4);
      assert.equal(await frame(), 264);
      await seek(48, 'length');
      assert.equal(await get('range'), '264 / 312');
      assert.equal(await get('speed'), '200%');
      await cut(6);
      assert.equal(await frame(), 408);
      await seek(168, 'duration', 'change');
      assert.equal(await get('range'), '408 / 576');
      assert.match(await get('total'), /576.*24\.00/);
      await seek(575);
      await page.click('#loop');
      await page.click('#play');
      await page.waitForFunction(() => +document.getElementById('seek').value < 575);
      await page.click('#play');
      assert.ok((await frame()) >= 408 && (await frame()) < 575);
      const list = await save();
      assert.equal(list.frames, 576);
      assert.deepEqual(list.shots.map(s => s.frames), [96,72,96,48,96,168]);
      fs.writeFileSync(file('recut.json'), JSON.stringify(list));
      await page.click('#reset');
      await cut(4);
      assert.equal(await get('range'), '264 / 360');
      const input = await page.$('#import');
      await input.uploadFile(file('recut.json'));
      await page.waitForFunction(() => /Loaded|已加载/.test(document.getElementById('notice').textContent));
      await cut(4);
      assert.equal(await get('range'), '264 / 312');
      await page.click('#restore');
      assert.equal(await get('range'), '264 / 360');
      await input.uploadFile(file('README.md'));
      await page.waitForFunction(() => /Choose|请选择/.test(document.getElementById('notice').textContent));
      await page.click('#reset');
      assert.equal(await frame(), 0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      console.log(lang, width, offline ? 'offline' : 'online', 'playback, continuity, retiming and edit list verified');
    }
  } finally {
    fs.rmSync(tmp, {force:true, recursive:true});
  }
}).catch(error => { console.error(error); process.exitCode = 1; });

