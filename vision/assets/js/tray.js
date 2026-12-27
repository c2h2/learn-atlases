/* Count the parts — deterministic image formation and segmentation.
   The same functions run in the browser and in the Node regression tests. */
(function (root) {
  'use strict';
  const width = 384, height = 240, length = width * height;
  const { sin, cos, PI, floor, abs, min, max, round, sqrt } = Math;
  const clamp = (x, lo, hi) => min(hi, max(lo, x));
  const byte = x => clamp(round(x), 0, 255);
  const plane = () => new Uint8Array(length);
  const rgb = () => new Uint8Array(3 * length);
  const defaults = Object.freeze({
    tray: 'mixed', seed: 42, blur: 0.75, grain: 12, shade: 35,
    filter: 'gaussian', method: 'manual', cut: 116, margin: 16, clean: 'none', area: 40
  });
  const challenge = Object.freeze({
    camera: Object.freeze({ tray: 'mixed', seed: 47, blur: 0.75, grain: 12, shade: 60 }),
    cut: 120, otherSeed: 83, target: 0.92
  });
  function meetsGoal(scores) {
    return scores.found === scores.actual && scores.iou >= challenge.target;
  }
  const options = {
    tray: ['mixed', 'rings', 'nuts'],
    filter: ['none', 'median', 'gaussian'],
    method: ['manual', 'otsu', 'local'],
    clean: ['none', 'open', 'close', 'both']
  };
  const ranges = {
    seed: [1, 9999, 1], blur: [0, 3, 0.25], grain: [0, 48, 1], shade: [0, 80, 5],
    cut: [0, 255, 1], margin: [0, 70, 1], area: [1, 600, 1]
  };
  function config(raw = {}) {
    const cfg = { ...defaults };
    for (const [k, vals] of Object.entries(options)) {
      if (vals.includes(raw[k])) cfg[k] = raw[k];
    }
    for (const [k, [lo, hi, step]] of Object.entries(ranges)) {
      const v = raw[k];
      if (v !== '' && v != null && Number.isFinite(Number(v))) {
        cfg[k] = clamp(round(Number(v) / step) * step, lo, hi);
      }
    }
    return cfg;
  }

  // Each random stream has one purpose. Changing noise amplitude does not
  // re-roll the parts, the machining marks or the underlying noise field.
  function stream(seed) {
    let s = seed >>> 0;
    return () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return (s + 0.5) / 4294967296;
    };
  }
  function kernel(sigma) {
    const r = Math.ceil(3 * sigma), a = [];
    let total = 0;
    for (let i = -r; i <= r; i++) {
      const v = Math.exp(-0.5 * (i / sigma) ** 2);
      total += v;
      a.push(v);
    }
    return a.map(v => v / total);
  }

  // Normalised separable convolution. Extend each end sample by repetition.
  function smooth(src, weights, channels = 1) {
    const r = weights.length >> 1, stride = width * channels;
    const tmp = new Float32Array(src.length), out = new Float32Array(src.length);
    for (let y = 0; y < height; y++) {
      const row = y * stride;
      for (let x = 0; x < width; x++) {
        for (let c = 0; c < channels; c++) {
          let v = 0;
          for (let dx = -r; dx <= r; dx++) {
            v += weights[dx + r] * src[row + clamp(x + dx, 0, width - 1) * channels + c];
          }
          tmp[row + x * channels + c] = v;
        }
      }
    }
    for (let y = 0; y < height; y++) {
      const row = y * stride;
      for (let dy = -r; dy <= r; dy++) {
        const offset = clamp(y + dy, 0, height - 1) * stride, w = weights[dy + r];
        for (let j = 0; j < stride; j++) out[row + j] += w * tmp[offset + j];
      }
    }
    return out;
  }

  function layout(tray, seed) {
    const next = stream(seed * 613 + 13);
    const cols = tray === 'nuts' ? 6 : tray === 'rings' ? 5 : 4;
    const rows = tray === 'nuts' ? 4 : 3;
    const cw = width / cols, ch = height / rows;
    const count = rows * cols - floor(next() * (cols - 1));
    const cells = Array.from({ length: cols * rows }, (_, i) => i);
    const pieces = [];
    while (pieces.length < count) {
      const cell = cells.splice(floor(next() * cells.length), 1)[0];
      const kind = tray === 'nuts' ? 'nut' : tray === 'rings' ? 'ring' :
        ['ring', 'gear', 'nut', 'ring', 'nut', 'gear'][pieces.length % 6];
      const size = min(cw, ch) * (0.26 + 0.11 * next());
      const hole = size * (kind === 'nut' ? 0.35 : kind === 'gear' ? 0.28 :
        (tray === 'rings' ? 0.69 : 0.44) + 0.12 * next());
      // A part stays strictly inside its own padded cell even under jitter.
      const centre = (side, i) => (i + 0.5) * side + (side / 2 - size - 4) * (next() * 2 - 1);
      pieces.push({
        x: centre(cw, cell % cols), y: centre(ch, floor(cell / cols)), size, hole, kind,
        rotation: next() * PI, finish: floor(3 * next()), teeth: 10 + floor(next() * 5)
      });
    }
    return pieces;
  }

  function scene(tray, seed) {
    const pieces = layout(tray, seed);
    const truth = plane(), partIds = plane(), paint = rgb(), noise = new Float32Array(length);
    const finish = [[225, 213, 172], [200, 217, 226], [230, 157, 99]];
    const texture = stream(seed + 17), normal = stream(seed + 923);
    const sixth = PI / 3;
    for (const [index, part] of pieces.entries()) {
      const { x: cx, y: cy, size, hole, kind, rotation, teeth } = part;
      const metal = finish[part.finish];
      for (let y = floor(cy - size); y <= cy + size; y++) {
        for (let x = floor(cx - size); x <= cx + size; x++) {
          const dx = x + 0.5 - cx, dy = y + 0.5 - cy;
          const r = sqrt(dx * dx + dy * dy);
          if (r > size || r < hole) continue;
          const theta = Math.atan2(dy, dx), a = theta - rotation;
          let rim = size;
          if (kind === 'nut') {
            const normalAngle = a - round(a / sixth) * sixth;
            rim = size * cos(sixth / 2) / cos(normalAngle);
          } else if (kind === 'gear') {
            rim = size * (0.82 + 0.18 * clamp(0.5 + 1.65 * cos(teeth * a), 0, 1));
          }
          if (r > rim) continue;
          const i = y * width + x;
          truth[i] = 1;
          partIds[i] = index + 1;
          const edge = min(rim - r, r - hole);
          const light = -0.58 * dx / r - 0.81 * dy / r;
          const bevel = max(0, 1 - edge / (kind === 'nut' ? 3.4 : 2.1));
          const grain = 5 * sin(4.7 * r) + (texture() - 0.5) * 10;
          const polish = 0.86 + 0.08 * sin(2 * a) + 0.10 * cos(4 * a);
          const relief = (rim - r < r - hole ? light : -light) * bevel * 0.41;
          const groove = abs(r - hole - 2.4) < 0.5 ? -17 : 0;
          for (let c = 0; c < 3; c++) {
            paint[3 * i + c] = byte(metal[c] * (polish + relief) + grain + groove);
          }
        }
      }
    }

    const shadow = smooth(truth, kernel(2.2));
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = y * width + x;
        noise[i] = sqrt(-2 * Math.log(normal())) * cos(2 * PI * normal());
        if (truth[i]) continue;
        const depth = shadow[max(0, y - 4) * width + max(0, x - 3)];
        const grid = x % 48 === 0 || y % 48 === 0 ? 15 : x % 12 === 0 || y % 12 === 0 ? 6 : 0;
        const tick = (y < 5 && x % 12 === 0) || (x < 5 && y % 12 === 0);
        const base = (grid + 6 * texture() + 4 * x / width + (tick ? 35 : 0));
        const dim = 1 - 0.58 * depth;
        paint[3 * i] = byte((19 + base) * dim);
        paint[3 * i + 1] = byte((47 + base) * dim);
        paint[3 * i + 2] = byte((58 + base) * dim);
      }
    }
    // Tiny reflective specks belong to the tray, outside the labelled metal.
    const dust = stream(seed + 377);
    for (let spot = 0; spot < 48; spot++) {
      const ox = 2 + floor(dust() * (width - 4)), oy = 2 + floor(dust() * (height - 4));
      const radius = 0.2 + dust() * 1.65;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const i = (oy + dy) * width + ox + dx;
        if (truth[i] || dx * dx + dy * dy > radius * radius) continue;
        paint[3 * i] = 218;
        paint[3 * i + 1] = 199;
        paint[3 * i + 2] = 152;
      }
    }
    return { tray, seed, pieces, truth, partIds, paint, noise };
  }

  function capture(source, cfg) {
    const lit = rgb();
    for (let x = 0; x < width; x++) {
      const gain = 1 - cfg.shade * 0.01 * x / (width - 1);
      for (let i = x; i < length; i += width) {
        for (let c = 0; c < 3; c++) lit[3 * i + c] = byte(source.paint[3 * i + c] * gain);
      }
    }
    const optical = cfg.blur > 0 ? smooth(lit, kernel(cfg.blur), 3) : lit;
    const photo = rgb(), grey = plane();
    for (let i = 0; i < length; i++) {
      const z = cfg.grain * source.noise[i], j = 3 * i;
      for (let c = 0; c < 3; c++) photo[j + c] = byte(optical[j + c] + z);
      grey[i] = byte((photo[j] + 2 * photo[j + 1] + photo[j + 2]) / 4);
    }
    return { photo, grey };
  }

  function median(image) {
    const out = plane(), box = new Uint8Array(9);
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      let n = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const row = clamp(y + dy, 0, height - 1) * width;
        for (let dx = -1; dx <= 1; dx++) box[n++] = image[row + clamp(x + dx, 0, width - 1)];
      }
      box.sort();
      out[y * width + x] = box[4];
    }
    return out;
  }

  function filter(grey, method) {
    if (method === 'median') return median(grey);
    if (method === 'gaussian') {
      return Uint8Array.from(smooth(grey, [1, 4, 6, 4, 1].map(v => v / 16)), byte);
    }
    return grey;
  }

  function histogram(image) {
    const hist = new Uint32Array(256);
    for (const value of image) hist[value]++;
    return hist;
  }

  // Maximise between-class variance. On a tie keep the smallest cut.
  // A uniform image has no split. Its single code is the fallback threshold.
  function otsu(hist) {
    let n = 0, total = 0, count = 0, partial = 0, best = -1, cut = 0;
    for (let j = 0; j < 256; j++) {
      n += hist[j];
      total += j * hist[j];
    }
    for (let j = 0; j < 256; j++) {
      count += hist[j];
      partial += j * hist[j];
      if (!count) continue;
      if (count === n) return best < 0 ? j : cut;
      const score = (partial * n - total * count) ** 2 / (count * (n - count));
      if (score > best) { best = score; cut = j; }
    }
    return cut;
  }

  // A summed-area table gives a constant-time local mean even at a clipped edge.
  function localMean(image) {
    const stride = width + 1;
    const sum = new Uint32Array((height + 1) * stride), result = new Float64Array(length);
    for (let y = 0; y < height; y++) {
      let row = 0;
      for (let x = 0; x < width; x++) {
        row += image[y * width + x];
        sum[(y + 1) * stride + x + 1] = sum[y * stride + x + 1] + row;
      }
    }
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const x0 = max(0, x - 25), x1 = min(width, x + 26), y0 = max(0, y - 25), y1 = min(height, y + 26);
      const v = sum[y1 * stride + x1] - sum[y0 * stride + x1] - sum[y1 * stride + x0] + sum[y0 * stride + x0];
      result[y * width + x] = v / ((x1 - x0) * (y1 - y0));
    }
    return result;
  }

  function morph(mask, dilate) {
    // Square 3 × 3 footprint, with zero outside the frame for both operations.
    const out = plane(), hit = dilate ? 1 : 0;
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      let v = 1 - hit;
      if (!dilate && (y === 0 || y === height - 1 || x === 0 || x === width - 1)) v = 0;
      else {
        scan: for (let row = max(0, y - 1); row <= min(y + 1, height - 1); row++) {
          for (let col = max(0, x - 1); col <= min(x + 1, width - 1); col++) {
            if (mask[row * width + col] === hit) { v = hit; break scan; }
          }
        }
      }
      out[y * width + x] = v;
    }
    return out;
  }

  function clean(mask, method) {
    let result = mask;
    if (method === 'open' || method === 'both') result = morph(morph(result, false), true);
    if (method === 'close' || method === 'both') result = morph(morph(result, true), false);
    return result;
  }

  // Each pixel enters the queue at most once. Only accepted components are copied.
  function components(mask, minimum) {
    const seen = plane(), output = plane(), queue = new Uint32Array(length);
    // At most one distinct 8-connected label can occupy any 2 × 2 block.
    const labels = new Uint16Array(length), sizes = [0];
    let count = 0, discarded = 0;
    for (let i = 0; i < length; i++) {
      if (!mask[i] || seen[i]) continue;
      let tail = 1;
      queue[0] = i;
      seen[i] = 1;
      for (let head = 0; head < tail; head++) {
        const pixel = queue[head], x = pixel % width, y = floor(pixel / width);
        for (let dy = max(0, y - 1); dy <= min(height - 1, y + 1); dy++) {
          for (let dx = max(0, x - 1); dx <= min(width - 1, x + 1); dx++) {
            const j = dy * width + dx;
            if (mask[j] && !seen[j]) { seen[j] = 1; queue[tail++] = j; }
          }
        }
      }
      if (tail < minimum) { discarded++; continue; }
      count++;
      sizes.push(tail);
      for (let j = 0; j < tail; j++) {
        output[queue[j]] = 1;
        labels[queue[j]] = count;
      }
    }
    return { count, discarded, mask: output, labels, sizes };
  }

  // Explain the count using a bipartite graph. One shared pixel is sufficient
  // for a link. Count links from each side and equate the two totals.
  function explainCount(partIds, actual, labels, found) {
    const links = Array.from({ length: actual + 1 }, () => new Set());
    const degree = new Uint16Array(found + 1);
    for (let i = 0; i < labels.length; i++) {
      const part = partIds[i], region = labels[i];
      if (!part || !region || links[part].has(region)) continue;
      links[part].add(region);
      degree[region]++;
    }
    let lost = 0, fragments = 0, joins = 0, stray = 0;
    for (let i = 1; i <= actual; i++) {
      const n = links[i].size;
      if (!n) lost++;
      else fragments += n - 1;
    }
    for (let i = 1; i <= found; i++) {
      if (!degree[i]) stray++;
      else joins += degree[i] - 1;
    }
    return { lost, fragments, joins, stray };
  }

  function score(mask, truth) {
    let hits = 0, extra = 0, missed = 0;
    for (let i = 0; i < mask.length; i++) {
      if (mask[i]) {
        if (truth[i]) hits++;
        else extra++;
      } else if (truth[i]) missed++;
    }
    const union = hits + extra + missed;
    return {
      hits, extra, missed, background: mask.length - union,
      iou: union ? hits / union : null,
      precision: hits + extra ? hits / (hits + extra) : null,
      recall: hits + missed ? hits / (hits + missed) : null
    };
  }

  const colours = [
    [13, 23, 38],   // background
    [255, 179, 57], // missed part
    [242, 91, 139], // extra detection
    [44, 205, 185]  // overlap
  ];
  function classAt(mask, truth, i) { return 2 * mask[i] + truth[i]; }

  // Keep the current capture fixed as segmentation controls change. No ground
  // truth reaches the detector. It is first consulted by the scoring step.
  function analyse(raw, previous = null) {
    const cfg = config(raw), was = previous && previous.settings;
    const sameScene = was && was.tray === cfg.tray && was.seed === cfg.seed;
    const sameCapture = sameScene && was.blur === cfg.blur && was.grain === cfg.grain && was.shade === cfg.shade;
    const sameFilter = sameCapture && was.filter === cfg.filter;
    const source = sameScene ? previous.source : scene(cfg.tray, cfg.seed);
    const camera = sameCapture ? previous.camera : capture(source, cfg);
    const filtered = sameFilter ? previous.filtered : filter(camera.grey, cfg.filter);
    const hist = sameFilter ? previous.hist : histogram(filtered);
    const cut = cfg.method === 'otsu' ? otsu(hist) : cfg.method === 'manual' ? cfg.cut : null;
    const local = cfg.method === 'local' ? (sameFilter && previous.local) || localMean(filtered) : null;
    const threshold = plane();
    for (let i = 0; i < length; i++) threshold[i] = filtered[i] > (local ? local[i] + cfg.margin : cut) ? 1 : 0;
    const regions = components(clean(threshold, cfg.clean), cfg.area);
    const scores = { found: regions.count, actual: source.pieces.length, discarded: regions.discarded,
      breakdown: explainCount(source.partIds,source.pieces.length,regions.labels,regions.count),
      ...score(regions.mask, source.truth) };
    return { settings: cfg, source, camera, filtered, hist, local, cut, threshold, mask: regions.mask,
      labels: regions.labels, sizes: regions.sizes, scores };
  }

  const tray = { width, height, defaults, challenge, meetsGoal, config, analyse, score, colours, classAt, components, explainCount,
    otsu, histogram, localMean, clean, filter };
  if (typeof module === 'object' && module.exports) module.exports = tray;
  else root.TrayLab = tray;
})(globalThis);
