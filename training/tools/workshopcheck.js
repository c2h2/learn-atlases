#!/usr/bin/env node
/* Run the two training sessions in the browser and check replay and JSON export.
 * MATHS_BASE points at training/ on a local PHP server. */
'use strict';
const assert = require('node:assert/strict');
const {workshop} = require('../../tools/atlas-browser');
const expected = require('../harbour/measurements.json');

workshop('training', async (page, url) => {
  const text = id => page.$eval('#' + id, e => e.textContent);
  const seek = n => page.$eval('#replay', (el, n) => {
    el.value = n;
    el.dispatchEvent(new Event('input'));
  }, n);
  const waitForUpdate = n => page.waitForFunction(n => +document.getElementById('progress').textContent >= n, {}, n);
  const exportRun = async (dataset, winner) => {
    for (const c of ['0','1','2','3']) {
      await page.select('#colour', c);
      const top = await page.$eval('#ablation > div:last-child > span:last-child', el => el.textContent);
      assert.equal(top.split(' ').at(-1), winner);
    }
    await page.click('#export');
    const run = await page.$eval('#export', async el => (await fetch(el.href)).json());
    assert.equal(run.dataset, dataset);
    assert.equal(run.seed, 17);
    assert.equal(run.batch, 24);
    assert.deepEqual(run.muted_heads, [[], [0], [1], [0,1]]);
    assert.equal(run.history.length, 25);
    for (const [i, obs] of run.history.entries()) {
      assert.equal(obs.step, 10 * i);
      for (const split of ['train', 'valid']) {
        const ref = expected[dataset][i][split];
        assert.ok(Math.abs(obs[split].loss - ref.loss) < 1e-6);
        assert.equal(obs[split].position.length, 11);
        ref.position.forEach((v, j) => assert.ok(Math.abs(obs[split].position[j] - v) < 1e-6));
      }
      assert.equal(obs.probes.length, 4);
      for (const {attention, distributions} of obs.probes) {
        assert.equal(attention.length, 2);
        assert.equal(distributions.length, 4);
        for (const row of [...attention, ...distributions]) {
          assert.ok(Math.abs(row.reduce((a, b) => a + b, 0) - 1) < 1e-6);
        }
      }
    }
  };
  for (const [lang, width] of [['en', 1370], ['zh', 375]]) {
    await page.setViewport({width, height: 1040});
    await page.emulateMediaFeatures([{name:'prefers-color-scheme', value:lang === 'zh' ? 'dark' : 'light'}]);
    await page.goto(url(lang));
    await page.waitForSelector('#train:enabled');
    await page.$eval('#export', el => el.addEventListener('click', e => e.preventDefault()));
    assert.equal(await text('validation'), '3.5334');
    await page.click('#step');
    await waitForUpdate(10);
    assert.equal(await text('progress'), '10');
    await page.click('#train');
    await waitForUpdate(20);
    await page.click('#train');
    await page.waitForSelector('#step:enabled');
    const paused = Number(await text('progress'));
    assert.equal(paused % 10, 0);
    await seek(0);
    assert.equal(await text('review'), '0');
    await page.click('#step');
    await waitForUpdate(paused + 10);
    assert.equal(await text('review'), String(paused + 10));
    await page.click('#train');
    await waitForUpdate(240);
    assert.equal(await text('validation'), '0.7878');
    assert.equal(await text('training'), '0.5625');
    assert.equal(await text('accuracy'), '100.0%');
    await page.select('#colour', '3');
    const pred = await page.$eval('.hb-prob.expected', n => n.innerText);
    assert.equal(pred.replace(/\s+/g,''), 'red98.98%');
    await seek(8);
    assert.equal(await text('review'), '80');
    await page.select('#loss-target', '7');
    assert.equal(await text('validation'), '1.8734');
    await page.click('#live');
    assert.equal(await text('review'), '240');
    assert.equal(await text('validation'), '3.9822');
    await page.select('#loss-target', '-1');
    await exportRun('full', 'jade');
    for (const w of [320,375,430,540,755,845,860,1000,1035,1205,1460]) {
      await page.setViewport({width:w,height:1000});
      const overflow = await page.evaluate(() => [...document.querySelectorAll('.hb *')].filter(
        e => e instanceof HTMLElement && e.tagName !== 'SELECT' && e.clientWidth > 0 &&
          e.scrollWidth > e.clientWidth + 1).map(e => e.id || e.className));
      assert.deepEqual(overflow, [], lang + ' ' + w + ' ' + overflow.join(' '));
    }
    await page.setViewport({width, height:1040});
    await page.select('#scope','small');
    await page.waitForSelector('#train:enabled');
    assert.equal(await text('progress'), '0');
    await page.click('#train');
    await waitForUpdate(240);
    assert.equal(await text('validation'), '1.5899');
    assert.equal(await text('training'), '0.2396');
    await exportRun('small', 'amber');
    await page.click('#reset');
    await page.waitForSelector('#train:enabled');
    assert.equal(await text('progress'), '0');
    assert.equal(await page.$eval('#replay', e => e.disabled), true);
    console.log(lang, 'verified two training runs, pause, replay, predictions, head removal, export and reset');
  }
}).catch(error => { console.error(error); process.exitCode = 1; });

