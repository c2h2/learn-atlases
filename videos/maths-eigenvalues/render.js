// Films video.html: one PNG for each frame of work/timeline.json, 2560 x 1440, into work/frames/.
// A frame at rest (seek() returns true twice running within one step) is a hard link to the frame before.
const path = require('path'), os = require('os'), fs = require('fs');
const pp = require(path.join(os.homedir(), '.cache/maths-tools/node_modules/puppeteer-core'));
const base = path.join(os.homedir(), '.cache/ms-playwright');
const chrome = path.join(base, fs.readdirSync(base).filter(x => x.startsWith('chromium_headless_shell-')).sort().pop(), 'chrome-headless-shell-linux64/chrome-headless-shell');
const TL = JSON.parse(fs.readFileSync(path.join(__dirname, 'work/timeline.json'), 'utf8'));
const out = path.join(__dirname, 'work/frames'), N = Math.round(TL.duration * TL.fps), W = +(process.env.WORKERS || 28);
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const name = f => path.join(out, String(f).padStart(6, '0') + '.png');
const stepOf = t => { const k = TL.steps.findIndex(s => t < s.end); return k < 0 ? TL.steps.length - 1 : k; };
(async () => {
  let shot = 0, done = 0;
  async function worker(from, to) {
    // a browser for each worker: pages of one browser take their pictures one after another
    const b = await pp.launch({ executablePath: chrome, headless: 'shell', args: ['--no-sandbox', '--allow-file-access-from-files', '--force-color-profile=srgb', '--font-render-hinting=none'] });
    const p = await b.newPage();
    p.on('pageerror', e => { console.error('page error: ' + e.message); process.exit(1); });
    await p.setViewport({ width: 1280, height: 720, deviceScaleFactor: 2 });
    await p.goto('file://' + path.join(__dirname, 'video.html'), { waitUntil: 'load' });
    await p.evaluate(() => window.ready);
    let rest = false, step = -1;
    for (let f = from; f < to; f++) {
      const t = f / TL.fps, k = stepOf(t), still = await p.evaluate(x => seek(x), t);
      if (still && rest && k === step) fs.linkSync(name(f - 1), name(f));
      else { await p.screenshot({ path: name(f), type: 'png', optimizeForSpeed: true, captureBeyondViewport: false }); shot++; }
      rest = still; step = k; done++;
    }
    await b.close();
  }
  const tick = setInterval(() => process.stderr.write(`\r${done}/${N} frames, ${shot} drawn `), 2000), jobs = [];
  for (let i = 0; i < W; i++) jobs.push(worker(Math.floor(N * i / W), Math.floor(N * (i + 1) / W)));
  await Promise.all(jobs); clearInterval(tick);
  console.error(`\r${N} frames, ${shot} drawn`);
})();
