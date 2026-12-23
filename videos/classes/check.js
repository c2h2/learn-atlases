// Checks a class before it is published: draws every step into work/<atlas>/<course>/<chapter>/check/, looks for text that leaves its box
// and for shapes that lie on each other, and measures how long the moving steps take to draw (they are drawn live, 60
// times a second, on the reader's machine).
//   node check.js maths/linear-algebra/svd
const path = require('path'), os = require('os'), fs = require('fs');
const TOOLS = process.env.MATHS_TOOLS || path.join(os.homedir(), '.cache/maths-tools');
const pp = require(path.join(TOOLS, 'node_modules/puppeteer-core'));
const base = path.join(os.homedir(), '.cache/ms-playwright'), libs = path.join(TOOLS, 'syslib/usr/lib/x86_64-linux-gnu');
const chrome = process.env.CHROME || path.join(base, fs.readdirSync(base).filter(x => x.startsWith('chromium_headless_shell-')).sort().pop(), 'chrome-headless-shell-linux64/chrome-headless-shell');
const NAME = process.argv[2], work = path.join(__dirname, 'work', NAME);
async function open(b) {
  const env = { ...process.env, ...(fs.existsSync(libs) ? { LD_LIBRARY_PATH: libs } : {}) };
  b = b || await pp.launch({ executablePath: chrome, headless: 'shell', env, args: ['--no-sandbox', '--allow-file-access-from-files', '--force-color-profile=srgb', '--font-render-hinting=none'] });
  const p = await b.newPage();
  p.on('pageerror', e => { console.error('page error: ' + e.message); process.exit(1); });
  await p.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(__dirname, 'preview.html') + '?v=' + NAME, { waitUntil: 'load' });
  await p.evaluate(() => window.ready);
  return [b, p];
}
async function check() {
  const out = path.join(work, 'check'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const [b, p] = await open(), steps = await p.evaluate(() => TL.steps.map(s => [s.start, s.end, s.scene, s.step, SCENES[s.scene].id, !!SCENES[s.scene].steps[s.step].anim]));
  let bad = 0, n = 0;
  const shots = steps.flatMap(([a, e, i, j, id, anim]) => (anim ? [0.35, 0.65, 0.985] : [0.985]).map(q => ({ a, e, j, id, q }))).map((s, k) => ({ ...s, k })), found = [];
  const tabs = [p, ...await Promise.all([1, 2].map(async () => (await open(b))[1]))];
  await Promise.all(tabs.map(async p => { for (let s; (s = shots[n++]);) {
    const { a, e, j, id, q, k } = s, msgs = await p.evaluate(t => {
      seek(t); const s = SCENES.find(x => x.el.style.display !== 'none'), out = [], r = n => n.getBoundingClientRect(), seen = n => { for (let e = n; e && e !== s.el; e = e.parentElement) if (+getComputedStyle(e).opacity < 0.05) return false; return true; };
      if (s.cls === 'title') return out;
      const name = n => (n.className && n.className.baseVal === undefined ? n.className : n.tagName) + ' "' + n.textContent.replace(/\s+/g, ' ').slice(0, 40) + '"';
      const blocks = [...s.el.querySelectorAll('.katex-html, p, .card, .fig, .eyebrow, h3, .readout > div')].filter(n => r(n).width && seen(n));
      blocks.forEach(n => { const q = n.classList.contains('katex-html') ? [...n.querySelectorAll('.base')].map(r) : [r(n)], x0 = Math.min(...q.map(z => z.left)), x1 = Math.max(...q.map(z => z.right)), y0 = Math.min(...q.map(z => z.top)), y1 = Math.max(...q.map(z => z.bottom));
        if (x0 < 55 || x1 > 1225 || y0 < 20 || y1 > 700) out.push(`leaves the picture (${[x0, y0, x1, y1].map(Math.round)}): ${name(n)}`);
        const c = n.closest('.card, .facts > div, .readout > div, .four > div, .col'); if (c && c !== n) { const k = r(c); if (x0 < k.left - 2 || x1 > k.right + 2 || y1 > k.bottom + 6) out.push(`leaves its box by ${Math.round(Math.max(k.left - x0, x1 - k.right, y1 - k.bottom))}: ${name(n)}`); } });
      // anything at all that is wider or higher than the card or column around it
      s.el.querySelectorAll('.card, .col, .stack, .facts > div, .readout > div').forEach(n => { if (!r(n).width || !seen(n)) return; const w = n.scrollWidth - n.clientWidth, h = n.scrollHeight - n.clientHeight; if (w > 3 || (h > 8 && !n.matches('.col, .stack'))) out.push(`contents larger than their box by ${Math.max(0, w)}x${Math.max(0, h)}: ${name(n)}`); });
      // figures and cards that lie on each other
      const solid = [...s.el.querySelectorAll('.card, .fig, .facts > div, .readout > div')].filter(n => r(n).width && r(n).height && seen(n));
      solid.forEach((n, i) => solid.slice(i + 1).forEach(k => { if (n.contains(k) || k.contains(n)) return; const a = r(n), b = r(k), w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 2 && h > 2) out.push(`overlap ${Math.round(w)}x${Math.round(h)}: ${name(n)} / ${name(k)}`); }));
      if (s.el.innerHTML.match(/NaN|undefined|Infinity/)) out.push('NaN or undefined in the drawing');
      return [...new Set(out)];
    }, a + (e - a) * q);
    found[k] = msgs.map(x => `picture ${String(k).padStart(3, '0')}, ${id} step ${j} at ${q}: ${x}`);
    await p.screenshot({ path: path.join(out, String(k).padStart(3, '0') + '.png'), type: 'png' });
  } }));
  found.flat().forEach(x => { bad++; console.log(x); });
  await Promise.all(tabs.slice(1).map(t => t.close()));
  // which step each picture shows
  fs.writeFileSync(path.join(out, 'index.txt'), shots.map(s => `${String(s.k).padStart(3, '0')} ${s.id} step ${s.j} at ${s.q}\n`).join(''));
  const slow = await p.evaluate(() => TL.steps.filter(s => SCENES[s.scene].steps[s.step].anim).map(s => {
    seek(s.start); const t0 = performance.now(), N = 30; let size = 0;
    for (let i = 0; i < N; i++) { seek(s.start + (s.end - s.start) * (i + 0.5) / N); document.body.offsetHeight; size = Math.max(size, SCENES[s.scene].el.querySelectorAll('svg *').length); }
    return { id: SCENES[s.scene].id + ' step ' + s.step, ms: (performance.now() - t0) / N, size };
  }).sort((x, y) => y.ms - x.ms));
  await b.close(); console.log(`${NAME}: ${steps.length} steps, ${shots.length} pictures, ${bad} problems; slowest to draw: ` + slow.slice(0, 3).map(x => `${x.id} ${x.ms.toFixed(1)} ms (${x.size} shapes)`).join(', '));
}
check().catch(e => { console.error(e); process.exit(1); });
