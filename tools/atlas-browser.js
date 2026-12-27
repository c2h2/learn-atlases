/* Browser settings for the catalogue and workshop checks. No browser profile
 * is shared with a reader. ATLAS_BASE is the parent of the subject folders.
 * MATHS_BASE overrides it for tests of a single subject. */
'use strict';
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const cache = path.join(os.homedir(), '.cache');
const puppeteer = require(path.join(process.env.MATHS_TOOLS || path.join(cache, 'maths-tools'), 'node_modules/puppeteer-core'));
const base = process.env.ATLAS_BASE || 'http://f.g77k.com/a/';

function chrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const root = path.join(cache, 'ms-playwright');
  const shell = fs.readdirSync(root).filter(name => name.startsWith('chromium_headless_shell-')).sort().pop();
  if (!shell) throw new Error('Set CHROME to the full path of a Chromium executable.');
  return path.join(root, shell, 'chrome-headless-shell-linux64/chrome-headless-shell');
}
function launch() {
  return puppeteer.launch({executablePath: chrome(), headless: 'shell',
    args: ['--no-sandbox', '--host-resolver-rules=MAP f.g77k.com 127.0.0.1']});
}

async function workshop(subject, test) {
  const root = process.env.MATHS_BASE || new URL(subject + '/', base);
  const browser = await launch();
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.toString()));
    page.on('console', e => { if (e.type() === 'error') errors.push(e.text()); });
    page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
    const url = lang => new URL('workshop.php?lang=' + lang, root).href;
    await test(page, url);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

module.exports = {base, launch, workshop};

