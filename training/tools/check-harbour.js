#!/usr/bin/env node
/* Cross-check the browser worker against every saved NumPy measurement. */
'use strict';
const path = require('node:path');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const measure = JSON.parse(read('harbour/measurements.json'));
const session = JSON.parse(read('harbour/session.json'));
let latest;
// Declare the same two message endpoints as the worker. Run synchronous ten-step
// advances to make mismatches reproducible without a browser or a network.
const make = new Function('postMessage', 'let onmessage;\n' + read('assets/js/harbour-worker.js') + '\nreturn onmessage;');
const dispatch = make(msg => { latest = msg; });
const send = (action, payload = {}) => dispatch({data: {action, epoch: 1, ...payload}});
let worst = 0;
function close(a, b, tolerance = 1e-6) {
  const error = Math.abs(a - b);
  assert.ok(error <= tolerance, [a, b, error].join(' / '));
  worst = Math.max(worst,error);
}
for (const small of [false,true]) {
  send('init', {small,session});
  for (const obs of small ? measure.small : measure.full) {
    if (obs.step) send('advance');
    assert.equal(obs.step,latest.step);
    for (const k of ['train','valid']) {
      close(latest[k].loss, obs[k].loss);
      close(latest[k].copy, obs[k].copy);
      close(latest[k].flag_loss, obs[k].flag_loss);
      assert.equal(latest[k].position.length, 11);
      obs[k].position.forEach((v,j) => close(latest[k].position[j], v));
    }
    for (const p of latest.probes) {
      assert.equal(p.variants.length, 4);
      for (const v of p.variants) close(v.reduce((a,b) => a+b), 1);
      p.variants[3].forEach((v,i) => close(v, latest.probes[0].variants[3][i], 1e-12));
    }
  }
  if (!small) latest.probes.forEach((probe, c) => {
    measure.probabilities[1][c].forEach((p,i) => close(probe.prob[7+i],p));
    measure.head_probes.forEach((probes,j) =>
      probes[c].forEach((v,i) => close(probe.variants[j][i], v)));
    for (let h = 0; h < 2; h++) measure.attention[c][h][9].forEach((p,i) => close(probe.att[h][i],p));
  });
}
console.log('Verified 50 checkpoints, 1,100 per-position losses, attention and 16 head interventions. Maximum difference',worst);
