#!/usr/bin/env node
/* Run from production/ with the same environment as tools/labcheck.js.
 * Pass experiment keys to limit the check, e.g. node tools/interactioncheck.js bell pan.
 * This script visits one page at a time and saves no files or audio.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const puppeteer = require(path.join(process.env.MATHS_TOOLS ||
  path.join(os.homedir(), '.cache/maths-tools'), 'node_modules/puppeteer-core'));
const lab = new URL('lab.php', process.env.MATHS_BASE || 'http://f.g77k.com/a/production/');
const catalogue = require('../data/widgets.json').types;
const args = process.argv.slice(2);
const keys = args.length ? args : Object.keys(catalogue);

function chromium() {
  if (process.env.CHROME) return process.env.CHROME;
  const directory = path.join(os.homedir(), '.cache/ms-playwright');
  const shells = fs.readdirSync(directory).filter(d => d.startsWith('chromium_headless_shell-')).sort();
  return path.join(directory, shells[shells.length - 1],
    'chrome-headless-shell-linux64/chrome-headless-shell');
}

// This function runs inside a real Lab page. Retain one comparison across the
// entire sweep and require Reset to restore both the controls and readings.
function inspect(type, params) {
  const fig = document.querySelector('figure.widget');
  if (!fig || fig.dataset.widget !== type) return ['Incorrect or absent figure'];
  window.MA.startWidget(fig);
  fig.scrollIntoView({block: 'center'});
  const svg = fig.querySelector('svg');
  const live = fig.querySelector('.dg-measures');
  const saved = fig.querySelector('.dg-saved');
  if (!svg || !live || !saved) return ['Missing graph or readouts'];
  const controls = Array.from(fig.querySelectorAll('input[type=range]'));
  const [compare, reset] = fig.querySelector('.dg-head').querySelectorAll('button');
  if (controls.length !== Object.keys(params).length || !compare || !reset) return ['Missing controls'];
  const initial = controls.map(c => c.value);
  const first = live.textContent;
  const errors = new Set();
  function check() {
    if (!live.textContent || /NaN|Infinity|undefined/.test(live.textContent + svg.outerHTML))
      errors.add('Invalid values or axes');
    const boxes = Array.from(svg.querySelectorAll('text'), t => ({b: t.getBBox(), text: t.textContent}));
    boxes.forEach(({b, text}, i) => {
      if (b.x < -0.5 || b.y < -0.5 || b.x + b.width > 480.5 || b.y + b.height > 220.5)
        errors.add('Label outside view ' + text);
      for (const {b: c, text: other} of boxes.slice(i + 1)) {
        if (Math.min(b.x + b.width, c.x + c.width) - Math.max(b.x, c.x) > 0.5 &&
            Math.min(b.y + b.height, c.y + c.height) - Math.max(b.y, c.y) > 1)
          errors.add('Overlap between ' + text + ' and ' + other);
      }
    });
    if (document.documentElement.scrollWidth > innerWidth + 1 || fig.scrollWidth > fig.clientWidth + 1)
      errors.add('Horizontal overflow');
  }
  function set(control, value) {
    control.value = value;
    control.dispatchEvent(new Event('input'));
  }
  check();
  compare.click();
  if (saved.hidden || !saved.textContent.includes(first)) errors.add('No initial comparison');
  controls.forEach((control, i) => {
    for (const value of [control.min, control.max, (Number(control.min) + Number(control.max)) / 2]) {
      set(control, value);
      check();
    }
    set(control, initial[i]);
  });
  for (let mask = 0; mask < 2 ** controls.length; mask++) {
    controls.forEach((c, i) => set(c, (mask >> i) % 2 ? c.min : c.max));
    check();
  }
  if (!saved.textContent.includes(first)) errors.add('Lost comparison');
  reset.click();
  check();
  if (!saved.hidden || live.textContent !== first || controls.some((c, i) => c.value !== initial[i]))
    errors.add('Reset failed');
  return [...errors];
}

(async () => {
  const browser = await puppeteer.launch({executablePath: chromium(), headless: 'shell',
    args: ['--no-sandbox', '--mute-audio', '--host-resolver-rules=MAP f.g77k.com 127.0.0.1']});
  let pages = 0, labsWithSound = 0, buttonsTested = 0, failures = 0;
  try {
    const page = await browser.newPage();
    const jsErrors = [];
    page.on('pageerror', e => jsErrors.push(e.message));
    for (const lang of ['en', 'zh']) {
      await page.setViewport({width: lang === 'en' ? 365 : 389, height: 810});
      await page.emulateMediaFeatures([{name: 'prefers-color-scheme', value: lang === 'en' ? 'light' : 'dark'}]);
      for (const key of keys) {
        if (!Object.hasOwn(catalogue, key)) throw new Error('Unknown experiment ' + key);
        lab.searchParams.set('w', key);
        lab.searchParams.set('lang', lang);
        await page.goto(lab.href);
        const issues = await page.evaluate(inspect, key, catalogue[key].params);
        const buttons = await page.$$('figure.widget button.primary');
        if (buttons.length) labsWithSound++;
        for (const button of buttons) {
          await button.click();
          await new Promise(resolve => setTimeout(resolve, 35));
          if (await button.evaluate(b => b.getAttribute('aria-pressed') !== 'true')) issues.push('Sound start');
          await button.click();
          if (await button.evaluate(b => b.getAttribute('aria-pressed') !== 'false')) issues.push('Sound stop');
          buttonsTested++;
        }
        issues.push(...jsErrors.splice(0));
        if (issues.length) {
          failures++;
          console.error(lang, key, issues);
        }
        pages++;
      }
    }
  } finally {
    await browser.close();
  }
  console.log({pages, labsWithSound, buttonsTested, failures});
  if (failures) process.exitCode = 1;
})().catch(e => {console.error(e); process.exitCode = 2;});
