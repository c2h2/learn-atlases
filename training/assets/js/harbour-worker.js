/* A complete CPU training run in a dedicated worker. All arrays are row-major
   float64. The input IDs, initial weights and sample order match harbour.py.
   No inference service or telemetry. */
'use strict';
const T = 11, D = 16, K = 8, H = 2, V = 27;
const buf = size => new Float64Array(size);
const row = (width = D) => buf(T * width);
const inverse = 1 / Math.sqrt(K);
const x = row(), a = row(), q = row(), k = row(), v = row(), att = buf(H*T*T);
const ctx = row(), r = row(), b = row(), mid = row(2*D), last = row(), y = row(), prob = row(V);
const dl = row(V), dy = row(), df = row(), dmid = row(2*D), db = row(), dr = row();
const dc = row(), dq = row(), dk = row(), dv = row(), dweights = buf(T), da = row(), dx = row();
let session, dataset, batches, w, grad, m, variance, step, names, running = false, epoch = 0;
let nextBlock;

function linear(out, input, weights, width = D, units = D) {
  out.fill(0);
  for (let t = 0; t < T; t++) {
    const base = t * units;
    for (let i = 0; i < width; i++) {
      const val = input[t*width+i];
      for (let j = 0; j < units; j++) out[base+j] += val * weights[i*units+j];
    }
  }
}

function linearGrad(dInput, dOut, input, key, width = D, units = D) {
  const matrix = w[key], dw = grad[key];
  for (let t = 0; t < T; t++) {
    for (let i = 0; i < width; i++) {
      const val = input[t*width+i];
      let delta = 0;
      for (let j = 0; j < units; j++) {
        const g = dOut[t*units+j];
        delta += g * matrix[i*units+j];
        dw[i*units+j] += val * g;
      }
      dInput[t*width+i] += delta;
    }
  }
}

function invRms(input, start) {
  let sum = 0;
  for (let i = start; i < start+D; i++) sum += input[i]*input[i];
  return 1 / Math.sqrt(sum/D + 1e-5);
}
function norm(out, input, gain) {
  for (let t = 0; t < T*D; t += D) {
    const factor = invRms(input, t);
    for (let i = 0; i < D; i++) out[t+i] = input[t+i]*factor*gain[i];
  }
}
function normGrad(dInput, dOut, input, name) {
  const gain = w[name], dg = grad[name];
  for (let t = 0; t < T*D; t += D) {
    const factor = invRms(input, t);
    let cross = 0;
    for (let i = 0; i < D; i++) {
      const z = input[t+i]*factor;
      dg[i] += dOut[t+i]*z;
      cross += z*dOut[t+i]*gain[i];
    }
    for (let i = 0; i < D; i++) {
      dInput[t+i] = factor * (gain[i]*dOut[t+i] - input[t+i]*factor*cross/D);
    }
  }
}

function softmax(arr, begin, count) {
  let max = -Infinity, sum = 0;
  for (let i = begin; i < begin+count; i++) max = Math.max(max, arr[i]);
  for (let i = begin; i < begin+count; i++) {
    arr[i] = Math.exp(arr[i]-max);
    sum += arr[i];
  }
  for (let i = begin; i < begin+count; i++) arr[i] /= sum;
}

function forward(ids, muted = 0) {
  for (let t = 0; t < T; t++) {
    for (let i = 0; i < D; i++) x[t*D+i] = w.embed[ids[t]*D+i] + w.position[t*D+i];
  }
  norm(a, x, w.n1);
  linear(q, a, w.q);
  linear(k, a, w.k);
  linear(v, a, w.v);
  ctx.fill(0);
  for (let h = 0; h < H; h++) {
    // The probe can zero one eight-channel output before the join. Training
    // always takes the unmodified path. Inputs and model arrays stay intact.
    if ((muted >> h) & 1) continue;
    for (let t = 0; t < T; t++) {
      const qi = t*D + h*K, base = (h*T+t)*T;
      for (let s = 0; s <= t; s++) {
        const ki = s*D + h*K;
        let dot = 0;
        for (let i = 0; i < K; i++) dot += q[qi+i]*k[ki+i];
        att[base+s] = dot*inverse;
      }
      softmax(att, base, t+1);
      for (let s = 0; s <= t; s++) {
        const vi = s*D + h*K;
        for (let i = 0; i < K; i++) ctx[qi+i] += att[base+s]*v[vi+i];
      }
    }
  }
  linear(r, ctx, w.out);
  for (let i = 0; i < T*D; i++) r[i] += x[i];
  norm(b, r, w.n2);
  linear(mid, b, w.up, D, 2*D);
  for (let i = 0; i < mid.length; i++) mid[i] = Math.tanh(mid[i]);
  linear(last, mid, w.down, 2*D, D);
  for (let i = 0; i < T*D; i++) last[i] += r[i];
  norm(y, last, w.n3);
  linear(prob, y, w.readout, D, V);
  for (let t = 0; t < T; t++) softmax(prob, t*V, V);
}

function backward(ids) {
  const factor = 1/(session.batch*T);
  for (let t = 0; t < T; t++) {
    for (let i = 0; i < V; i++) dl[t*V+i] = (prob[t*V+i] - Number(i === ids[t+1])) * factor;
  }
  dy.fill(0);
  linearGrad(dy, dl, y, 'readout', D, V);
  normGrad(df, dy, last, 'n3');
  dmid.fill(0);
  linearGrad(dmid, df, mid, 'down', 2*D, D);
  for (let i = 0; i < dmid.length; i++) dmid[i] *= 1-mid[i]*mid[i];
  db.fill(0);
  linearGrad(db, dmid, b, 'up', D, 2*D);
  normGrad(dr, db, r, 'n2');
  for (let i = 0; i < dr.length; i++) dr[i] += df[i];
  dc.fill(0);
  linearGrad(dc, dr, ctx, 'out');
  dq.fill(0);
  dk.fill(0);
  dv.fill(0);
  for (let h = 0; h < H; h++) {
    for (let t = 0; t < T; t++) {
      const qi = t*D+h*K, base = (h*T+t)*T;
      let total = 0;
      for (let s = 0; s <= t; s++) {
        let dot = 0;
        const vi = s*D+h*K;
        for (let i = 0; i < K; i++) {
          dot += dc[qi+i]*v[vi+i];
          dv[vi+i] += att[base+s]*dc[qi+i];
        }
        dweights[s] = dot;
        total += dot*att[base+s];
      }
      for (let s = 0; s <= t; s++) {
        const ki = s*D+h*K, diff = att[base+s]*(dweights[s]-total)*inverse;
        for (let i = 0; i < K; i++) {
          dq[qi+i] += diff*k[ki+i];
          dk[ki+i] += diff*q[qi+i];
        }
      }
    }
  }
  da.fill(0);
  linearGrad(da, dq, a, 'q');
  linearGrad(da, dk, a, 'k');
  linearGrad(da, dv, a, 'v');
  normGrad(dx, da, x, 'n1');
  for (let t = 0; t < T; t++) {
    for (let i = 0; i < D; i++) {
      const g = dx[t*D+i] + dr[t*D+i];
      grad.position[t*D+i] += g;
      grad.embed[ids[t]*D+i] += g;
    }
  }
}

function trainOne() {
  for (const key of names) grad[key].fill(0);
  for (const j of batches[step]) {
    forward(dataset[j]);
    backward(dataset[j]);
  }
  step++;
  const b1 = 0.9, b2 = 0.98, d1 = 1-b1**step, d2 = 1-b2**step;
  for (const key of names) {
    const first = m[key], second = variance[key], weight = w[key], g = grad[key];
    for (let i = 0; i < g.length; i++) {
      first[i] = b1*first[i] + (1-b1)*g[i];
      second[i] = b2*second[i] + (1-b2)*g[i]*g[i];
      weight[i] -= session.rate*(first[i]/d1)/(Math.sqrt(second[i]/d2)+1e-8);
    }
  }
}
function metrics(rows) {
  let nll = 0, hit = 0;
  const losses = buf(T);
  for (const ids of rows) {
    forward(ids);
    for (let t = 0; t < T; t++) {
      const value = -Math.log(prob[t*V+ids[t+1]]);
      nll += value;
      losses[t] += value;
    }
    let best = 0;
    for (let i = 1; i < V; i++) if (prob[9*V+i] > prob[9*V+best]) best = i;
    if (best === ids[10]) hit++;
  }
  const position = Array.from(losses, v => v/rows.length);
  return {loss: nll/(T*rows.length), copy: hit/rows.length, position, flag_loss: position[9]};
}
function send() {
  const probes = [];
  for (let i = 0; i < 4; i++) {
    const ids = session.valid.find(z => z[4] === 13 && z[8] === 23 && z[10] === 7+i && z[6] === 17);
    forward(ids);
    const attention = [att.slice(9*T,10*T), att.slice(20*T,21*T)];
    const variants = [prob.slice(9*V,10*V)];
    for (const mask of [1,2,3]) {
      forward(ids, mask);
      variants.push(prob.slice(9*V,10*V));
    }
    probes.push({ids, prob: variants[0], att: attention, variants});
  }
  postMessage({epoch, step, train: metrics(dataset), valid: metrics(session.valid), probes, running});
}
function initialise(data) {
  clearTimeout(nextBlock);
  running = false;
  epoch = data.epoch;
  session = data.session;
  step = 0;
  dataset = data.small ? session.small : session.train;
  batches = data.small ? session.small_batches : session.full_batches;
  names = Object.keys(session.initial);
  const arrays = init => Object.fromEntries(names.map(n => [n, init(session.initial[n])]));
  w = arrays(a => Float64Array.from(a));
  const zero = a => buf(a.length);
  grad = arrays(zero);
  m = arrays(zero);
  variance = arrays(zero);
  send();
}
function tick(id) {
  if (!running || id !== epoch) return;
  // Pause and manual advances share the ten-update grid with the reference
  // measurements. A pause must never remove step 80 from the replay.
  const next = Math.min(session.steps, step+10);
  while (step < next) trainOne();
  if (step === session.steps) running = false;
  send();
  if (running) nextBlock = setTimeout(() => tick(id), 5);
}
onmessage = ({data}) => {
  if (data.action === 'init') return initialise(data);
  if (data.epoch !== epoch) return;
  if (data.action === 'pause') {
    clearTimeout(nextBlock);
    running = false;
    send();
  } else if (data.action === 'advance' && !running) {
    const target = Math.min(step+10, session.steps);
    while (step < target) trainOne();
    send();
  } else if (data.action === 'train' && !running && step < session.steps) {
    running = true;
    tick(epoch);
  }
};
