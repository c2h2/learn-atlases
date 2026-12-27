/* Single, isolated test tone. One set of 16-bit samples drives the meters,
 * oscilloscope, optional monitor and file export. This module never plays audio.
 */
(function (makeWorkshop) {
  'use strict';
  if (typeof module !== 'undefined' && module.exports) module.exports = makeWorkshop;
  else window.MA.toneWorkshop = makeWorkshop;
})(function (spec) {
  'use strict';
  const rate = 48000, ms = rate / 1000;
  const frames = 1500 * ms, gate = 800 * ms;
  const tau = Math.PI * 2, partials = 8;
  const controls = spec.groups.flatMap(group => group.controls);
  const defaults = Object.fromEntries(controls.map(field => [field.id, field.default]));
  const db = amplitude => 20 * Math.log10(amplitude);
  const isObject = x => x !== null && typeof x === 'object' && !Array.isArray(x);

  // Refuse partial, out-of-range, fractional-step and foreign project files.
  // Only numeric controls pass into the signal generator.
  function valid(settings) {
    return isObject(settings) && Object.keys(settings).length === controls.length &&
      controls.every(({id, min, max, step}) => {
        const x = settings[id];
        return Number.isFinite(x) && x >= min && x <= max && Number.isInteger((x - min) / step);
      });
  }
  function project(settings) {
    if (!valid(settings)) throw new RangeError('Invalid tone settings');
    return JSON.stringify({
      format: spec.format, sampleRateHz: rate, frames, channels: 2, bitsPerSample: 16,
      gateMs: gate / ms, settings
    }, null, 2) + '\n';
  }
  function restore(text) {
    if (typeof text !== 'string' || text.length > 8192) throw new Error('Invalid project');
    const obj = JSON.parse(text);
    if (!isObject(obj) || obj.format !== spec.format || obj.sampleRateHz !== rate ||
        obj.frames !== frames || obj.gateMs !== gate / ms || obj.channels !== 2 ||
        obj.bitsPerSample !== 16 || !valid(obj.settings)) throw new Error('Invalid project');
    return obj.settings;
  }
  function fragment(settings) {
    return '#tone1=' + controls.map(c => settings[c.id]).join(',');
  }
  function fromFragment(hash) {
    if (!hash || hash.length > 100 || !/^#tone1=-?\d+(?:\.\d+)?(?:,-?\d+(?:\.\d+)?)*$/.test(hash)) return null;
    const parts = hash.slice(7).split(',');
    if (parts.length !== controls.length) return null;
    const settings = Object.fromEntries(controls.map(({id}, i) => [id, Number(parts[i])]));
    return valid(settings) ? settings : null;
  }

  const sample = x => Math.max(-32768, Math.min(32767, Math.round(32768 * x)));
  // Every permitted fundamental completes a whole number of periods in 50 ms.
  // A short wavetable avoids recalculating eight sinusoids per output frame.
  function source(hz) {
    const wave = new Float64Array(50 * ms);
    let norm = 0;
    for (let k = 1; k <= partials; k++) {
      norm += 1 / k;
      for (let i = 0; i < wave.length; i++) wave[i] += Math.sin(tau * k * hz * i / rate) / k;
    }
    for (let i = 0; i < wave.length; i++) wave[i] *= 0.5 / norm;
    const mono = new Int16Array(frames);
    for (let i = 0; i < gate + 20 * ms; i++) {
      const env = Math.min(i / (5 * ms), 1, 1 - (i - gate) / (20 * ms));
      mono[i] = sample(wave[i % wave.length] * env * Math.SQRT1_2);
    }
    return {hz, wave, input: analyse(mono, mono, hz)};
  }

  // Unit DC gain, one real pole, half power exactly at cutoff.
  // Set (1-a)^2 = 2a(1-cos(w)) and choose the stable root.
  function pole(cutoff) {
    const u = 1 - Math.cos(tau * cutoff / rate);
    return 1 + u - Math.sqrt(u * (u + 2));
  }
  function envelope(i, p) {
    const a = ms * p.attack, d = ms * p.decay, s = p.sustain / 100;
    if (i < a) return i / a;
    if (i < a + d) return 1 + (s - 1) * ((i - a) / d);
    if (i < gate) return s;
    return s * Math.max(0, 1 - (i - gate) / (ms * p.release));
  }

  // Phase-coherent projections of the summed channels in a stationary window.
  // The window spans whole periods for every allowed pitch, after the decay and
  // before key-up. With one panned mono source the sum preserves harmonic ratios.
  function spectrum(left, right, hz) {
    const amplitudes = [];
    for (let k = 1; k <= partials; k++) {
      const omega = tau * hz * k / rate;
      let re = 0, im = 0;
      for (let i = 0; i < 100 * ms; i++) {
        const j = i + 650 * ms, sum = left[j] + right[j];
        re += sum * Math.cos(i * omega);
        im -= sum * Math.sin(i * omega);
      }
      amplitudes.push(Math.hypot(re, im));
    }
    return amplitudes.map(v => db(v / amplitudes[0]));
  }
  function analyse(left, right, hz) {
    let l = 0, r = 0, energy = 0;
    for (let i = 0; i < frames; i++) {
      l = Math.max(l, Math.abs(left[i]));
      r = Math.max(r, Math.abs(right[i]));
      energy += left[i] * left[i] + right[i] * right[i];
    }
    return {
      left, right, spectrum: spectrum(left, right, hz),
      peakL: db(l / 32768), peakR: db(r / 32768), peak: db(Math.max(l, r) / 32768),
      balance: db(r / l), rms: db(Math.sqrt(energy / (2 * frames)) / 32768)
    };
  }
  let osc;
  function render(p) {
    if (!valid(p)) throw new RangeError('Invalid tone settings');
    if (!osc || p.frequency !== osc.hz) osc = source(p.frequency);
    const a = pole(p.cutoff), gain = 10 ** (p.gain / 20);
    const angle = (p.pan + 100) * Math.PI / 400;
    const left = new Int16Array(frames), right = new Int16Array(frames);
    const leftGain = gain * Math.cos(angle), rightGain = gain * Math.sin(angle);
    let filtered = 0;
    for (let i = 0; i < frames; i++) {
      filtered = (1 - a) * osc.wave[i % osc.wave.length] + a * filtered;
      const v = filtered * envelope(i, p);
      left[i] = sample(v * leftGain);
      right[i] = sample(v * rightGain);
    }
    const output = analyse(left, right, p.frequency);
    const change = output.spectrum.map((v, k) => v - osc.input.spectrum[k]);
    return {input: osc.input, output, change};
  }
  // Use the displayed precision for challenge boundaries.
  function targets(p, take) {
    const within = (x, lo, hi) => {
      const value = Math.round(x * 10) / 10;
      return value >= lo && value <= hi;
    };
    return [
      within(p.attack, 80, 150) && within(p.release, 300, 400),
      within(take.change[7], -12, -8),
      within(take.output.balance, 3, 6),
      within(take.output.peak, -18, -14)
    ];
  }

  // Classic WAVE, interleaved little-endian integer stereo. No monitor trim.
  function waveFile({left, right}) {
    const bytes = 4 * frames;
    const data = new ArrayBuffer(44 + bytes), view = new DataView(data);
    const word = (i, n) => view.setUint16(i, n, true);
    const long = (i, n) => view.setUint32(i, n, true);
    function id(i, name) {
      for (let j = 0; j < name.length; j++) view.setUint8(i + j, name.charCodeAt(j));
    }
    id(0, 'RIFF');
    long(4, 36 + bytes);
    id(8, 'WAVE');
    id(12, 'fmt ');
    long(16, 16);
    word(20, 1);
    word(22, 2);
    long(24, rate);
    long(28, rate * 4);
    word(32, 4);
    word(34, 16);
    id(36, 'data');
    long(40, bytes);
    for (let i = 0; i < frames; i++) {
      view.setInt16(44 + 4 * i, left[i], true);
      view.setInt16(46 + 4 * i, right[i], true);
    }
    return data;
  }
  return {rate, frames, gate, controls, defaults, valid, project, restore, fragment,
    fromFragment, render, targets, waveFile};
});
