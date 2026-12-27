#!/usr/bin/env node
/* Render the original six-shot animation, or an edit list saved by the workshop.
   Requires Node.js, puppeteer-core, Chromium and FFmpeg with libx264.
   node render-lamp.js output.mp4 [last-lamp.json] */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {spawn} = require('node:child_process');
const {once} = require('node:events');
const cache = path.join(os.homedir(), '.cache');
const moduleBase = process.env.MATHS_TOOLS || path.join(cache, 'maths-tools');
let puppeteer;
try { puppeteer = require('puppeteer-core'); }
catch { puppeteer = require(path.join(moduleBase, 'node_modules/puppeteer-core')); }

function chrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const local = [
    '/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    path.join(process.env.PROGRAMFILES || 'C:/Program Files','Google/Chrome/Application/chrome.exe'),
  ].find(p=>fs.existsSync(p));
  if(local) return local;
  const root = path.join(cache, 'ms-playwright');
  const latest = fs.existsSync(root) && fs.readdirSync(root).filter(n => n.startsWith('chromium_headless_shell-')).sort().pop();
  if(!latest) throw new Error('Set CHROME to your Chromium or Google Chrome executable.');
  return path.join(root, latest, 'chrome-headless-shell-linux64/chrome-headless-shell');
}

function getEdit(file) {
  if (!file) return null;
  const data = JSON.parse(fs.readFileSync(file,'utf8'));
  if (data.version !== 1 || data.fps !== 24 || !Array.isArray(data.shots) || data.shots.length !== 6)
    throw new Error('Expected six shots at 24 frames per second.');
  return data.shots.map(({id,frames}, i)=>{
    if (id !== 'ABCDEF'[i] || !Number.isInteger(frames) || frames < 12 || frames > 240)
      throw new Error('Expected shots A to F with 12 to 240 whole frames in each.');
    return frames;
  });
}

(async()=>{
  const [dest,edit] = process.argv.slice(2);
  if (!dest || !dest.endsWith('.mp4') || fs.existsSync(dest)) throw new Error('Choose a new .mp4 filename.');
  const local = path.join(__dirname, 'last-lamp.js');
  const script = fs.existsSync(local) ? local : path.join(__dirname, '../assets/js/last-lamp.js');
  const spans = getEdit(edit);
  const args = process.env.LAMP_CHROME_NO_SANDBOX === '1' ? ['--no-sandbox'] : [];
  const browser = await puppeteer.launch({executablePath:chrome(), headless:true,args});
  let encoder;
  try {
    const page = await browser.newPage();
    await page.setContent('<canvas width="1920" height="1080"></canvas>');
    await page.addScriptTag({path:script});
    const count = await page.evaluate(edit=>{
      const canvas = document.querySelector('canvas');
      const spans = edit || window.LastLamp.durations;
      window.renderFrame = n=>{
        const s = window.LastLamp.locate(n, spans);
        window.LastLamp.draw(canvas,s.index,s.offset,spans[s.index]);
        return canvas.toDataURL('image/png').split(',')[1];
      };
      return spans.reduce((a,b)=>a+b);
    },spans);
    encoder=spawn('ffmpeg',['-nostdin','-hide_banner','-loglevel','error','-n',
      '-f','image2pipe','-framerate','24','-vcodec','png','-i','pipe:0',
      // The drawing is sRGB. Map to limited-range YUV using 709 coefficients,
      // preserving the transfer of the web artwork and signalling it on frames.
      '-an','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,'+
        'setparams=range=limited:color_primaries=bt709:color_trc=iec61966-2-1:colorspace=bt709',
      '-c:v','libx264','-threads','6','-crf','16','-preset','medium','-movflags','+faststart',
      '-color_primaries','bt709','-color_trc','iec61966-2-1','-colorspace','bt709',
      '-metadata','title=The Last Lamp',path.resolve(dest)], {stdio:['pipe','inherit','inherit']});
    let encoderError;
    const finished = once(encoder,'close').catch(e=>{encoderError=e;return [1];});
    encoder.stdin.on('error', e=>{encoderError ||= e;});
    for(let n=0;n<count;n++){
      const png = await page.evaluate(idx=>window.renderFrame(idx),n);
      if(encoderError) throw encoderError;
      if(encoder.exitCode!==null) throw new Error('FFmpeg stopped during encoding.');
      if (!encoder.stdin.write(Buffer.from(png,'base64'))) await once(encoder.stdin,'drain');
      if ((n+1)%48===0) console.log((n+1)+'/'+count+' frames');
    }
    encoder.stdin.end();
    const [code]=await finished;
    if(encoderError) throw encoderError;
    if (code!==0) throw new Error('FFmpeg exited with code '+code);
    console.log(dest,count+' frames, 24 fps, silent');
  } finally {
    if(encoder && encoder.exitCode===null) encoder.kill();
    await browser.close();
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
