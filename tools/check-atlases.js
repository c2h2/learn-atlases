#!/usr/bin/env node
/* End-to-end checks for complete, bilingual course atlases.
 * Run node tools/check-atlases.js [subject ...] or omit names to check all ten.
 * Add --narrow to inspect the chapter text at 320px in both languages.
 * Set ATLAS_BASE to a local server root with trailing slash, CHROME to your browser.
 * Uses the same puppeteer-core installation as each atlas's tools/labcheck.js.
 */
'use strict';
const path = require('node:path');
const fs = require('node:fs');
const {base, launch} = require('./atlas-browser');
const narrow = process.argv.includes('--narrow');
const names = process.argv.slice(2).filter(arg => arg !== '--narrow');
const projects = ['vision', 'training', 'film', 'production', 'minerals'];
const subjects = names.length ? names : narrow ? projects :
  ['astronomy', 'music', 'civil', 'food', 'things', ...projects];

function pages(subject) {
  const root = path.join(__dirname, '..', subject);
  const load = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
  const widgets = Object.keys(load('data/widgets.json').types);
  const spec = path.join(__dirname, 'atlas-specs', subject + '.json');
  const {workshop, exact_checks: exact, python_examples: archive} =
    fs.existsSync(spec) ? JSON.parse(fs.readFileSync(spec, 'utf8')) : {};
  const tests = ['index', 'map', 'timeline', 'theorems', 'about', 'practice'].map(kind => ({kind}));
  if (workshop) tests.push({kind: 'workshop'});
  tests.push({kind: 'lab', count: widgets.length});
  for (const c of fs.readdirSync(path.join(root, 'content/en'))) {
    if (c.startsWith('_') || !fs.existsSync(path.join(root, 'content/en', c, 'course.json'))) continue;
    const {chapters} = load('content/en/' + c + '/course.json');
    tests.push({kind: 'course', c, count: chapters.length}, {kind: 'practice', c});
    for (const lesson of chapters) tests.push({kind: 'lesson', c, l: lesson.slug});
  }
  for (const w of widgets) tests.push({kind: 'lab', w});
  return {tests, workshop, exact, archive};
}

// Runs in a fresh browser context. Clicks only affect that context's local storage.
async function exercisePage({kind, count, c, l, w, lang, workshop, exact, archive, narrow}) {
  const all = selector => Array.from(document.querySelectorAll(selector));
  const problems = [];
  const expect = (pass, message) => { if (!pass) problems.push(message); };
  const other = lang === 'en' ? 'zh' : 'en';
  expect(document.documentElement.lang.startsWith(lang), 'wrong language');
  const link = document.querySelector('a.lang-switch');
  expect(link && new URL(link.href).searchParams.get('lang') === other, 'language switch');
  expect(document.querySelector('h1') && document.querySelector('footer'), 'incomplete page');
  expect(!document.querySelector('.katex-error, .ref-missing'), 'math or link error');
  expect(!/Fatal error|still to be written|中文版尚未完成|本章尚待撰写/.test(document.body.innerText), 'incomplete content');
  if (workshop && ['index', 'course', 'lesson'].includes(kind)) {
    const links = all('a.workshop-link');
    const show = kind === 'index' || c === workshop[0];
    expect(links.length === Number(show), 'workshop link count');
    if (show && links.length) {
      const dest = new URL(links[0].href);
      expect(dest.pathname === new URL('workshop.php', location.href).pathname, 'workshop destination');
      expect((dest.searchParams.get('lang') || 'en') === lang, 'workshop language');
      expect(links[0].innerText.includes(workshop[lang === 'en' ? 1 : 2]), 'workshop translation');
    }
  }
  if (kind === 'workshop') {
    expect(all('link[rel="stylesheet"]').some(s => s.sheet && new URL(s.href).pathname.endsWith('/workshop.css')), 'workshop stylesheet');
    expect(all('main button, main input').length > 0, 'workshop controls');
    expect(all('main a[href]').some(a => new URL(a.href).searchParams.get('c') === workshop[0]), 'workshop return link');
  }
  const figures = all('figure.widget');
  figures.forEach(f => window.MA.startWidget(f));
  if (kind === 'index') {
    const rows = all('.course-row');
    const search = document.querySelector('input[data-filter="q"]');
    search.value = rows[0].querySelector('.nm').innerText;
    search.dispatchEvent(new Event('input'));
    expect(!rows[0].hidden && rows.slice(1).some(row => row.hidden), 'search courses');
    search.value = '';
    search.dispatchEvent(new Event('input'));
    expect(rows.every(row => !row.hidden), 'clear course filter');
  }
  if (kind === 'lab' && w) {
    expect(figures.some(f => f.dataset.widget === w), 'wrong Lab figure');
    const lesson = document.querySelector('a.lab-lesson');
    expect(lesson && new URL(lesson.href).searchParams.get('l') === w, 'Lab to chapter');
    expect(lesson?.querySelector('svg')?.getBoundingClientRect().width < 32, 'oversized chapter icon');
  }
  if (kind === 'lab' && !w) expect(all('a.lab-card').length === count, 'Lab listing');
  if (kind === 'course') {
    const start = document.querySelector('.course-go');
    expect(start && JSON.parse(start.dataset.chapters).length === count, 'incomplete course navigation');
  }
  const quizzes = all('.blk-quiz');
  const checks = all('.check[data-check]');
  const exercises = all('.blk-exercise');
  if (kind === 'practice') expect(exercises.length > 0, 'empty practice');
  if (kind === 'lesson') {
    const article = document.querySelector('article.lesson-body');
    expect(article && article.lang.startsWith(lang) && article.dataset.current === c + '/' + l, 'wrong chapter');
    if (archive) {
      const example = article.querySelector('.py-example');
      const sample = window.MA.data('ma-python')?.sample;
      expect(example && sample?.file.endsWith('-' + c + '-' + l + '.py'), 'example file');
      expect(example?.querySelector('code')?.textContent.trim() === sample?.source.trim(), 'displayed Python');
      expect(example?.querySelector('.py-output')?.textContent === sample?.output, 'measured output');
      expect(example?.querySelector('a[download]')?.href.includes(archive), 'notebook link');
      const toggle = example?.querySelector('button[aria-pressed]');
      const old = toggle?.getAttribute('aria-pressed');
      toggle?.click();
      expect(toggle && toggle.getAttribute('aria-pressed') !== old, 'code wrapping');
      toggle?.click();
      if (example?.querySelector('details')) example.querySelector('details').open = true;
    }
    expect(figures.length && quizzes.length && exercises.length, 'missing figure, quiz or exercise');
    const experiment = document.querySelector('a.open-lab');
    expect(experiment && new URL(experiment.href).searchParams.get('w') === l, 'chapter to Lab');
    const button = document.querySelector('.done-toggle');
    if (button) {
      const old = button.getAttribute('aria-pressed');
      button.click();
      expect(button.getAttribute('aria-pressed') !== old && window.MA.progress.has(button.dataset.done) === (old !== 'true'), 'mark read');
      button.click();
      expect(button.getAttribute('aria-pressed') === old, 'restore progress');
    } else problems.push('no progress button');
  }
  for (const quiz of quizzes) {
    quiz.querySelectorAll('.quiz-opt[data-ok="1"]').forEach(btn => btn.click());
    if (quiz.dataset.multi === '1') quiz.querySelector('button.primary')?.click();
    expect(quiz.querySelector('.quiz-verdict') && !quiz.querySelector('.quiz-expl').hidden, 'quiz feedback');
  }
  for (const ex of exercises) {
    const details = ex.querySelector('.blk-solution');
    if (!details) problems.push('missing solution');
    else details.open = true;
  }
  for (const box of checks) {
    const input = box.querySelector('input');
    if (exact) {
      const target = window.MA.expr.value(box.dataset.check);
      input.value = String(target + (Math.abs(target) >= 1000000 ? 1 : 0.0001));
      box.querySelector('button').click();
      expect(box.querySelector('.verdict.no'), 'accepted a different number for ' + box.dataset.check);
    }
    input.value = box.dataset.check;
    box.querySelector('button').click();
    expect(box.querySelector('.verdict.ok'), 'answer checker rejected ' + box.dataset.check);
  }
  if (narrow) all('details').forEach(node => { node.open = true; });
  await document.fonts.ready;
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  for (const fig of figures) {
    const stage = fig.querySelector('.widget-stage');
    expect(stage?.childElementCount && !stage.querySelector('.w-err, .widget-msg'), 'failed figure ' + fig.dataset.widget);
    expect(!/\b(NaN|Infinity|undefined)\b/.test(stage.innerText), 'invalid figure reading');
    const fields = Array.from(stage.querySelectorAll('.dg-field'));
    if (!fields.length || !['lesson', 'lab'].includes(kind)) continue;
    const link = kind === 'lesson' ? fig.querySelector('.open-lab') : document.querySelector('a.lang-switch');
    const original = link.href;
    const inputs = fields.map(f => [f.querySelector('input[type=range]'), f.querySelector('input[type=number]')]);
    const defaults = inputs.map(([r]) => r.value);
    for (const [range, number] of inputs) {
      expect(number.value === range.value && number.validity.valid, 'bad starting value ' + number.title);
      number.value = number.value === number.min ? number.max : number.min;
      number.dispatchEvent(new Event('input'));
      expect(range.value === number.value && Number.isFinite(range.valueAsNumber), 'typed value ' + number.title);
      expect(number.scrollWidth <= number.clientWidth + 1, 'clipped number ' + number.title);
    }
    const cfg = new URL(link.href).searchParams.get('cfg');
    expect(cfg && cfg.split('\n').length === fields.length, 'settings link');
    if (kind === 'lab') expect(document.getElementById('cfg').value === cfg, 'settings panel');
    const controls = stage.querySelector('.dg-head');
    controls.querySelector('button:last-child').click();
    expect(inputs.every(([r, n], i) => n.value === defaults[i] && r.value === defaults[i]), 'reset controls');
    expect(link.href === original, 'restore link');
  }
  const overflow = document.documentElement.scrollWidth - innerWidth;
  expect(overflow < 2, 'horizontal overflow by ' + overflow + 'px');
  if (narrow) {
    for (const node of all('.math-body, pre.code, .py-output, .dg-field, .dg-value')) {
      const diff = node.scrollWidth - node.clientWidth;
      expect(diff < 2, node.className + ' scrolls by ' + diff + 'px');
    }
    for (const node of all('.lesson-body .katex')) {
      if (node.closest('.math-body, table')) continue;
      const rect = node.getBoundingClientRect();
      expect(rect.left >= -1 && rect.right <= innerWidth + 1, 'inline formula outside viewport');
    }
  }
  const nav = document.querySelector('.site-nav');
  expect(nav && nav.scrollWidth <= nav.clientWidth + 1, 'navigation clipped');
  return {problems, figures: figures.length, exercises: exercises.length, quizzes: quizzes.length, checks: checks.length};
}

async function sweep(browser, subject, lang) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  const dark = lang === 'zh';
  await page.setViewport({width: narrow ? 320 : dark ? 375 : 1280, height: narrow || dark ? 840 : 960});
  if (dark) await page.emulateMediaFeatures([{name: 'prefers-color-scheme', value: 'dark'}]);
  const totals = {pages: 0, figures: 0, exercises: 0, quizzes: 0, checks: 0};
  const errors = new Set();
  page.on('pageerror', e => errors.add(page.url() + ' ' + e.message));
  page.on('console', e => { if (e.type() === 'error') errors.add(page.url() + ' ' + e.text().slice(0, 200)); });
  page.on('response', r => { if (r.status() >= 400) errors.add(r.status() + ' ' + r.url()); });
  const {tests, workshop, exact, archive} = pages(subject);
  for (const test of tests) {
    if (narrow && test.kind !== 'lesson') continue;
    const {kind, count, ...params} = test;
    const url = new URL(subject + '/' + kind + '.php', base);
    url.search = new URLSearchParams({...params, lang, ...(kind === 'practice' ? {seed: '325'} : {})});
    try {
      await page.goto(url.href, {waitUntil: 'load'});
      const {problems, ...stats} = await page.evaluate(exercisePage, {...test, lang, workshop, exact, archive, narrow});
      for (const message of problems) errors.add(url.href + ' ' + message);
      totals.pages++;
      for (const key of Object.keys(stats)) totals[key] += stats[key];
    } catch (error) {
      errors.add(url.href + ' ' + error.message);
    }
  }
  await context.close();
  console.log(subject, lang, JSON.stringify(totals), errors.size, 'errors');
  for (const error of errors) console.error(error);
  if (errors.size) process.exitCode = 1;
}

(async () => {
  const browser = await launch();
  try {
    for (const subject of subjects) {
      for (const lang of ['en', 'zh']) await sweep(browser, subject, lang);
    }
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
