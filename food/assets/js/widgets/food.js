/* Food Science & Cooking. Diagrams are schematic. Numerical readings use the assumptions
   in the linked chapter. Temperatures and times are model outputs, never safety limits. */
(() => {
  'use strict';
  const D = MA.diagram;
  const { fmt: f, tr, seq, clamp } = D;
  const pi = Math.PI;
  const g = x => f(x) + ' g', C = x => f(x, 1) + ' °C', pct = x => f(100 * x, 2) + '%';
  const ml = x => f(x) + ' mL';
  const metal = 'var(--deemph)';
  function vessel(p, x, width, fill, colour, label, level = 168, height = 112) {
    const top = level - height;
    p.rect(x + 2, level - fill * height, width - 4, fill * height, colour, 3, .33);
    p.line(x + 2, level - fill * height, x + width - 2, level - fill * height, colour, 2.5);
    p.path('M' + x + ',' + top + 'v' + (height - 6) + 'q0 6 6 6h' + (width - 12) + 'q6 0 6 -6V' + top, p.muted, 2.5);
    seq(4, i => p.line(x, level - height * (i + 1) / 5, x + 7, level - height * (i + 1) / 5, p.muted, 1.5));
    if (label) p.text(x + width / 2, level + 26, label);
  }
  function stack(p, x, y, width, parts, height = 36) {
    const sum = parts.reduce((a, b) => a + b[0], 0);
    for (const [n, colour] of parts) {
      const w = width * n / sum;
      p.rect(x, y, w, height, colour, 1, .88);
      x += w;
    }
  }
  function heatLines(p, x, y, w, t = 0) {
    seq(5, i => {
      const a = x + w * (i + .5) / 5;
      p.path('M' + a + ',' + (y - 2 * Math.sin(2 * t + i)) + 'q-8 -8 0 -16t0 -16', p.orange, 2.5);
    });
  }
  // A 40 g serving of sesame dressing is 20 g sesame paste, 15 g water and 5 g vinegar.
  D('batch', ({bowls, loss}, p, read) => {
    const total = bowls * 40 + loss;
    const { blue, amber, green, muted } = p;
    p.text(240, 28, tr('Mix|调制') + ' ' + g(total));
    stack(p, 40, 44, 400, [[4, amber], [3, blue], [1, green]], 24);
    p.text(140, 90, tr('Sesame|芝麻酱') + ' ' + g(total / 2), muted);
    p.text(315, 90, tr('Water|水') + ' ' + g(total * 3 / 8), muted);
    p.text(418, 90, tr('Vinegar|醋'), muted, 14);
    seq(bowls, i => {
      const x = 26 + (i % 6) * 57, y = 112 + Math.floor(i / 6) * 42;
      p.path('M' + x + ',' + y + 'q21 43 42 0Z', muted, 2.5, amber, .34);
      p.line(x + 1, y + 1, x + 41, y + 1, amber, 3.5);
    });
    p.line(365, 109, 365, 183, p.faint);
    p.text(413, 133, tr('Left|剩余'), muted);
    p.text(413, 162, g(loss));
    p.text(187, 205, bowls + ' × 40 g');
    read('Sesame paste|芝麻酱', g(total / 2));
    read('Water|水', g(total * 3 / 8));
    read('Vinegar|醋', g(total / 8));
    read('Served|实际分装', g(bowls * 40));
  });
  D('dilute', ({salt, extra}, p, read) => {
    const final = 400 + extra;
    p.text(240, 25, tr('Salt in each pot|每锅含盐') + ' ' + g(salt));
    for (const [x, m] of [[46, 400], [300, final]]) {
      vessel(p, x, 134, m / 1000, p.blue, g(m));
      seq(salt * 2, i => p.dot(x + 14 + (i * 43 % 109), 160 - (i * 19 % 97) / 100 * (112 * m / 1000 - 12), 3.3, p.orange));
    }
    p.arrow(195, 122, 285, 122, p.muted);
    p.text(240, 101, '+ ' + g(extra));
    read('Before|稀释前', pct(salt / 400));
    read('After|稀释后', pct(salt / final));
    read('Salt removed|移除的盐', '0 g');
  });
  D('tin', ({diameter, volume}, p, read) => {
    const depth = (d, v) => 4 * v / (pi * d * d);
    for (const [x, d, v, c] of [[117, 20, 1000, p.blue], [359, diameter, volume, p.orange]]) {
      const r = d * 1.55, h = depth(d, v) * 2.15;
      p.dot(x, 66, r, c, p.muted, 2, .24);
      p.line(x - r, 66, x + r, 66, p.muted, 1, '3 4');
      p.text(x, 132, 'Ø ' + d + ' cm');
      p.rect(x - r, 190 - h, 2 * r, h, c, 1, .67);
      p.path('M' + (x-r-2) + ',140V190H' + (x+r+2) + 'V140', p.muted);
      p.text(x, 211, f(depth(d, v)) + ' cm');
    }
    p.line(240, 20, 240, 195, p.faint, 1.5, '3 5');
    read('New depth|新深度', f(depth(diameter, volume)) + ' cm');
    read('To match old depth|等深所需面糊', ml(1000 * (diameter / 20) ** 2));
    read('Area factor|面积倍数', f((diameter / 20) ** 2, 3) + ' ×');
  });
  D('warm', ({mass, power, rise}, p, read, t) => {
    const q = 4.18 * mass * rise, s = 1000 * q / power;
    const y = 140 - 91 * mass / 3;
    vessel(p, 40, 148, mass / 3, p.orange, '', 140, 91);
    for (const x of [26, 188]) p.rect(x, 50, 14, 9, p.muted, 3);
    p.text(114, y - 12, f(mass) + ' kg');
    heatLines(p, 45, 184, 138, t);
    p.text(114, 209, power + ' W');
    const { X, Y, plot } = p.chart(tr('Time|时间') + ' ' + f(s, 1) + ' s', 'ΔT (°C)', 248, 46, 199, 129);
    plot(a => a * rise / 70, p.orange);
    p.dot(X(1), Y(rise/70), 5, p.orange);
    p.text(X(.97), Y(rise/70) - 9, '+' + rise + '°', p.ink, 15, 'end');
    p.text(X(0), Y(0) + 28, '0 s', p.muted, 15, 'start');
    read('Energy in soup|汤吸收的热', f(q) + ' kJ');
    read('Heating time|加热时间', f(s, 1) + ' s');
    read('Rate|升温速率', f(60 * rise / s) + ' °C/min');
  }, true);
  D('pan', ({metal: m, food}, p, read) => {
    const a = m * 500, b = food * 4, end = (a * 95 + b * 15) / (a + b);
    const { X, Y } = p.chart('Equilibrium|平衡', '°C', 210, 45, 230, 127);
    for (const [c, init] of [[p.orange, 95], [p.blue, 15]]) {
      const y = (init - 10) / 90;
      p.line(X(0), Y(y), X(1), Y((end - 10) / 90), c, 3);
      p.text(X(.03), Y(y) - 9, C(init), p.ink, 14, 'start');
    }
    p.dot(X(1), Y((end - 10) / 90), 5, p.green);
    p.text(X(1), Y((end - 10) / 90) - 12, C(end), p.ink, 16, 'end');
    p.path('M24 92L40 145H156L172 92', p.orange, 3 + 2 * m);
    p.rect(44, 140 - food / 17, 107, food / 17, p.blue, 5, .55);
    p.text(98, 66, g(food));
    p.text(98, 183, f(m) + ' kg');
    read('Pan cools by|锅的降温', C(95 - end));
    read('Final temperature|平衡温度', C(end));
    read('Heat exchanged|传递的热', f(a * (95 - end) / 1000) + ' kJ');
  });
  D('centre', ({thick, time}, p, read) => {
    // Slab initially at 20 °C. Both surfaces suddenly held at 90 °C. Alpha = 0.14 mm²/s.
    const temp = (x, width) => {
      if (x === 0 || x === 1) return 90;
      if (time === 0) return 20;
      let sum = 0;
      for (let n = 1; n < 101; n += 2) {
        const damp = Math.exp(-.14 * time * (n * pi / width) ** 2);
        if (damp < 1e-10) break;
        sum += Math.sin(n * pi * x) * damp / n;
      }
      return 90 - 280 / pi * sum;
    };
    const { X, Y, plot } = p.chart('Face → centre → face|表面 → 中心 → 表面', 'Temperature|温度', 55, 50, 382, 121);
    p.text(41, Y(0) + 5, '20°', p.muted, 14);
    p.text(41, Y(1) + 5, '90°', p.muted, 14);
    p.line(246, 44, 246, 174, p.faint, 1.5, '4 4');
    for (const [d, colour, x] of [[10, p.orange, 243], [thick, p.blue, 358]]) {
      const fun = u => (temp(u, d) - 20) / 70;
      plot(fun, colour, d === 10 && x === 243 ? 5 : 2.7);
      p.dot(X(.5), Y(fun(.5)), 4, colour);
      p.line(x - 18, 26, x + 3, 26, colour, 3);
      p.text(x + 11, 31, d + ' mm', p.ink, 15, 'start');
    }
    read('10 mm centre|10 毫米中心', C(temp(.5, 10)));
    read('Selected centre|所选厚度的中心', C(temp(.5, thick)));
    read('Relative time scale|相对时间尺度', f((thick / 10) ** 2) + ' ×');
  });
  D('reduce', ({evap, back}, p, read, t) => {
    const returned = evap * back / 100, loss = evap - returned, mass = 500 - loss;
    vessel(p, 102, 230, mass / 500, p.orange, tr('Sauce|酱汁') + ' ' + g(mass), 176, 78);
    p.rect(97, 62, 240, 6, p.muted, 3);
    p.rect(198, 52, 38, 13, p.muted, 3);
    const y = 176 - 78 * mass / 500;
    if (evap > 0) seq(13, i => {
      const h = (i * .19 + t * .8) % 1;
      p.dot(112 + i * 10, y - 4 - h * (y - 79), 2 + 5 * h, p.blue, 'none', 0, .2 + .65 * h);
    });
    if (returned > 0) p.arrow(289, 77, 289, y - 5, p.blue, 1.5 + 4 * returned / 400);
    if (loss > 0) p.arrow(101, 94, 46, 44, p.muted, 1.5 + 4 * loss / 400);
    p.text(47, 27, g(loss));
    p.text(222, 31, tr('Vapour|蒸汽') + ' ' + g(evap));
    p.text(403, 89, 'Returns|回流', p.muted);
    p.text(403, 117, g(returned));
    read('Net loss|净损失', g(loss));
    read('Solids|固形物', '50 g');
    read('Concentration|固形物比例', pct(50 / mass));
  }, true);
  D('boil', ({pressure, temp}, p, read) => {
    // Constant latent-heat approximation to Clausius–Clapeyron near 100 °C.
    const vapour = t => 101.325 * Math.exp(4890 * (1 / 373.15 - 1 / (273.15 + t)));
    const tb = 1 / (1 / 373.15 - Math.log(pressure / 101.325) / 4890) - 273.15;
    const { X, Y, plot } = p.chart('Water temperature|水温', 'Pressure|压强', 68, 43, 368, 126);
    const u = t => (t - 70) / 32, v = k => (k - 25) / 90;
    plot(x => v(vapour(70 + 32 * x)), p.orange);
    p.line(68, Y(v(pressure)), 436, Y(v(pressure)), p.blue, 2, '5 4');
    p.text(59, Y(v(pressure)) + 4, f(pressure), p.muted, 14, 'end');
    p.dot(X(u(tb)), Y(v(pressure)), 7, p.green);
    p.line(X(u(temp)), Y(0), X(u(temp)), Y(v(vapour(temp))), p.ink, 1.5);
    p.dot(X(u(temp)), Y(v(vapour(temp))), 4.5);
    p.text(68, 195, '70 °C', p.muted, 15, 'start');
    p.text(434, 24, '● ' + C(tb), p.green, 16, 'end');
    read('Boiling point|沸点', C(tb));
    read('Vapour pressure|饱和蒸气压', f(vapour(temp), 1) + ' kPa');
    read('At selected temperature|所选温度下', tr(temp < tb ? 'Below boiling|未沸腾' : 'Boiling possible|可沸腾'));
  });
  D('ice', ({tea, ice}, p, read) => {
    const energy = 250 * 4.18 * tea, melt = Math.min(ice, energy / 334);
    const left = ice - melt, temp = Math.max(0, (energy - ice * 334) / ((250 + ice) * 4.18));
    vessel(p, 52, 138, (250 + ice) / 510, p.amber, C(temp), 170, 133);
    const y = 170 - (250 + ice) * 133 / 510;
    if (left > 0) seq(4, i => p.rect(65 + i * 30, y - 3, 25, .28 * left, p.blue, 4, .55, p.blue, 1));
    p.text(224, 56, 'Tea to 0 °C|茶降到零度', p.ink, 16, 'start');
    p.rect(224, 72, energy / 85000 * 225, 22, p.amber, 3);
    p.text(224, 127, 'Melt all ice|冰全部融化', p.ink, 16, 'start');
    p.rect(224, 143, ice * 334 / 85000 * 225, 22, p.blue, 3);
    p.text(224, 193, '0', p.muted, 14, 'start');
    p.text(449, 193, '85 kJ', p.muted, 14, 'end');
    read('Final temperature|最终温度', C(temp));
    read('Ice melted|融化的冰', g(melt));
    read('Ice left|余冰', g(left));
  });
  D('rice', ({added, lost}, p, read) => {
    // Hypothetical measured capacity of this batch, not a recommended water ratio.
    const retained = Math.min(220, added - lost), pooled = added - lost - retained;
    p.text(26, 29, 'Water budget|水量收支', p.ink, 17, 'start');
    stack(p, 26, 47, 426, [[retained, p.green], [pooled, p.blue], [lost, metal]], 23);
    p.text(26, 97, tr('In grains|米粒中') + ' ' + g(retained), p.ink, 15, 'start');
    p.text(243, 97, tr('Free|游离水') + ' ' + g(pooled), p.ink, 15);
    p.text(453, 97, tr('Lost|散失') + ' ' + g(lost), p.muted, 15, 'end');
    const fill = (150 + retained + pooled) / 540;
    vessel(p, 96, 288, fill, p.blue, '', 197, 74);
    const s = 5 + 4 * retained / 220;
    seq(65, i => {
      const x = 110 + (i % 13) * 21, y = 189 - Math.floor(i / 13) * (3.1 + .03 * retained);
      p.add('ellipse', { cx: x, cy: y, rx: s, ry: .46*s, fill: p.green, transform: 'rotate(' + (i % 5 * 8 - 16) + ' ' + x + ' ' + y + ')' });
    });
    read('Drained rice|沥水后的米饭', g(150 + retained));
    read('Free liquid|游离水', g(pooled));
    read('Total in pot|锅中总量', g(150 + added - lost));
  });
  D('slurry', ({starch, water, swell}, p, read) => {
    const count = starch * 2, volume = swell ** 3;
    for (const [x, r, name, c] of [[123, 4, 'Dispersed|分散', p.blue], [352, 4 * swell, 'Swollen|膨胀', p.orange]]) {
      p.rect(x - 82, 33, 164, 143, c, 12, .09, p.faint);
      seq(count, i => {
        // Multiplication by 13 permutes the grid, spreading the first few granules.
        const j = i * 13 % 42;
        p.dot(x - 66 + j % 7 * 22, 49 + Math.floor(j / 7) * 22, r, c, c, 1.4, .35);
      });
      p.text(x, 200, name);
    }
    p.arrow(218, 103, 256, 103, p.muted);
    read('Starch in 300 g base + slurry|成品淀粉占比', pct(starch / (300 + water + starch)));
    read('One granule’s volume|单颗粒体积比', f(volume) + ' ×');
  });
  D('noodle', ({uptake, loss, film}, p, read) => {
    const core = 100 - loss + uptake;
    for (let i = 0; i < 5; i++) {
      const y = 56 + i * 27;
      const length = 185 + .72 * uptake;
      const pts = seq(81, k => [76 + k / 80 * length, y + 7 * Math.sin(.36 * k + i * .3)]);
      if (film) p.curve(pts, p.blue, 7 + uptake / 20 + film / 5);
      p.curve(pts, p.amber, 7 + uptake / 20);
    }
    p.text(240, 24, tr('Drained mass|沥水后质量') + ' ' + g(core + film));
    stack(p, 63, 191, 354, [[100 - loss, p.amber], [uptake, p.green], [film, p.blue]], 13);
    read('Dry matter|干物质', g(100 - loss));
    read('Absorbed|吸水', g(uptake));
    read('Clinging water|挂水', g(film));
    read('Apparent gain|表观增重', g(core + film - 100));
  });
  D('hydration', ({flour, water}, p, read) => {
    const m = flour * water / 100;
    p.text(34, 33, 'Flour basis|面粉基准', p.ink, 17, 'start');
    p.rect(34, 48, 240, 25, p.amber, 4);
    p.text(287, 68, '100%  ·  ' + g(flour), p.ink, 15, 'start');
    p.rect(34, 83, 240*water/100, 25, p.blue, 4);
    p.text(47 + 240 * water / 100, 103, water + '%  ·  ' + g(m), p.ink, 15, 'start');
    p.text(34, 146, 'Whole dough|面团总重基准', p.ink, 17, 'start');
    stack(p, 34, 157, 412, [[flour, p.amber], [m, p.blue]], 23);
    p.text(34, 204, tr('Flour|面粉') + ' ' + pct(flour / (flour + m)), p.muted, 15, 'start');
    p.text(446, 204, tr('Water|水') + ' ' + pct(m / (flour + m)), p.muted, 15, 'end');
    read('Water to add|加水量', g(m));
    read('Dough|面团', g(flour + m));
    read('Wrappers of 12 g|12 克面皮数量', Math.floor((flour + m + 1e-8) / 12));
  });
  D('crumb', ({volume, mass}, p, read) => {
    const density = mass / volume, voids = 1 - density / 1.2;
    p.path('M80 184L80 79C80 11 289 11 289 79V184Z', p.amber, 8, p.amber, .24);
    seq(51, i => {
      const row = Math.floor(i / 7), col = i % 7;
      const x = 98 + col * 29 + 2.6 * Math.sin(9*i);
      const y = 168 - row * 19;
      if (y < 70 && (col < 1 || col > 5)) return;
      p.add('ellipse', { cx: x, cy: y, rx: (11 + 2 * Math.cos(i * 5)) * Math.sqrt(voids),
        ry: (7.4 + 1.3 * Math.sin(i)) * Math.sqrt(voids), fill: p.paper, stroke: p.amber, 'stroke-width': 1 });
    });
    p.rect(332, 34, 103, 152, p.amber, 5, .85);
    p.rect(332, 34, 103, 152 * voids, p.blue, 4, 1);
    p.text(384, 25, 'Air|气体', p.muted);
    p.text(384, 206, 'Matrix|基质', p.muted);
    read('Bulk density|表观密度', f(density, 3) + ' g/mL');
    read('Pore volume|气孔体积', ml(volume - mass / 1.2));
    read('Air fraction|气孔率', pct(voids));
  });
  D('folds', ({folds, parts, butter}, p, read) => {
    const count = parts ** folds;
    const layers = (x, n, width) => {
      const h = Math.min(n, 32), y = 43, step = 137 / (h + 1);
      p.rect(x, y, width, 137, p.amber, 5, .13, p.muted, 1.5);
      seq(h, i => p.rect(x + 4, y + (i + 1) * step - step * .2, width - 8, .4 * step, p.amber, 1));
      p.text(x + width / 2, 27, n + tr(n === 1 ? ' layer| 层' : ' layers| 层'));
    };
    layers(23, 1, 135);
    p.arrow(180, 112, 268, 112, p.muted);
    p.text(224, 94, '× ' + parts + ' ^ ' + folds, p.ink, 15);
    layers(291, count, 164);
    if (count > 32) p.text(373, 205, '32 shown|示意 32 层', p.muted, 14);
    read('Butter layers|黄油层数', count);
    read('Dough sheets|面皮层数', count + 1);
    read('One butter film|单层黄油厚度', f(butter * 1000 / count, 3) + ' µm');
  });
  D('custard', ({egg, milk, links}, p, read) => {
    const fraction = .125 * egg / (egg + milk);
    const pts = seq(56, i => [54 + (i % 8) * 53 + 9 * Math.sin(19*i), 50 + Math.floor(i/8) * 22 + 5 * Math.cos(51*i)]);
    const size = 2 + fraction * 55;
    for (const [i, a] of pts.entries()) {
      for (const d of [1,8]) {
        if (d === 1 && i % 8 === 7) continue;
        if (pts[i+d] && (i * 67 + d * 41) % 100 < links) p.line(...a, ...pts[i+d], p.orange, 1.8);
      }
    }
    for (const [x,y] of pts) {
      p.path('M' + (x - size) + ',' + y + 'q' + size + ',-' + size*2 + ' ' + size + ',0t' + size + ',0', p.purple, 2.5);
    }
    p.text(240, 22, tr('Egg protein|来自鸡蛋的蛋白质') + ' ' + pct(fraction));
    p.text(240, 206, 'Illustrative links, not a temperature scale|连线仅为示意，不代表温度', p.muted, 15);
    read('Egg protein|蛋液中的蛋白质', g(.125*egg));
    read('Mixture|混合物', g(egg + milk));
    read('Egg protein share|蛋液贡献的蛋白质占比', pct(fraction));
  });
  D('tofu', ({capture, moist}, p, read) => {
    const solids = capture, m = 100 * solids / (100 - moist), water = m - solids;
    const row = (y, name, a, b) => {
      p.text(22, y - 10, name, p.ink, 16, 'start');
      p.text(458, y - 10, g(a + b), p.muted, 16, 'end');
      p.rect(22, y, 436, 20, p.faint, 3, .28);
      p.rect(22, y, .436 * a, 20, p.amber, 2);
      p.rect(22 + .436 * a, y, .436 * b, 20, p.blue, 2, .77);
    };
    row(33, 'Soy milk|豆浆', 100, 900);
    row(96, 'Tofu|豆腐', solids, water);
    row(159, 'Whey and drainage|黄浆水与压出液', 100 - solids, 900 - water);
    p.text(240, 209, 'Gold · solids      Blue · water|金色为固形物，蓝色为水', p.muted, 14);
    read('Tofu|豆腐', g(m));
    read('Solids in tofu|豆腐中固形物', g(solids));
    read('In the liquid|液体中固形物', g(100 - solids));
  });
  D('jelly', ({force, area, modulus}, p, read) => {
    const stress = force * 10 / area, strain = stress / modulus;
    const h = 120 * (1 - strain), w = 33 * Math.sqrt(area);
    for (const [x,y,c,tag] of [[122,120,p.faint,'Unloaded|未加载'],[356,h,p.pink,'Under load|加载后']]) {
      p.rect(x - w/2, 170-y, w, y, c, 9, .38, c);
      p.line(x-90, 170, x+90, 170, p.muted, 3);
      p.text(x, 199, tag);
    }
    p.line(210, 50, 447, 50, p.faint, 1, '4 5');
    p.rect(353 - w/2, 162 - h, w + 6, 8, p.muted, 2);
    if (force > 0) p.arrow(356, 8, 356, 159-h, p.purple, 1.5+force*4);
    p.text(356, 139, f(30*(1-strain)) + ' mm');
    read('Stress|应力', f(stress, 3) + ' kPa');
    read('Strain|应变', pct(strain));
    read('Shortening|压缩量', f(30 * strain, 3) + ' mm');
  });
  D('drops', ({oil, radius}, p, read) => {
    const r = radius * 1e-6, v = oil * 1e-6, area = 3 * v / r;
    const num = v / (4/3 * pi * r**3);
    // A section through a fixed window. The number of circles here is illustrative.
    p.dot(108, 107, 53, p.amber, p.orange, 2, .35);
    p.line(108, 107, 161, 107, p.orange);
    p.text(108, 197, ml(oil));
    p.arrow(178, 107, 241, 107, p.muted);
    const n = Math.min(9, Math.max(1, Math.round(150/radius)));
    p.rect(274, 32, 154, 154, p.blue, 12, .1, p.faint, 1);
    seq(n*n, i => p.dot(280 + (i % n + .5)*142/n, 38 + (Math.floor(i/n)+.5)*142/n, 56/n, p.amber, p.orange, 1.3, .5));
    p.text(351, 21, 'r = ' + radius + ' µm');
    read('Oil volume|油的体积', ml(oil));
    read('Droplet count|油滴数量', num.toExponential(2));
    read('Total interface|界面总面积', f(area, 3) + ' m²');
  });
  D('cream', ({radius, visc, time}, p, read) => {
    const speed = r => 2 * 100 * 9.81 * (r*1e-6)**2 / (9 * visc * 1e-3) * 60000;
    for (const [x,r] of [[113,radius],[361,radius/2]]) {
      const h = speed(r) * time;
      vessel(p, x-64, 128, 1, p.blue, 'r = ' + f(r) + ' µm', 179, 140);
      const y = 165 - 110 * Math.min(1,h/50);
      p.line(x-56,165,x+56,165,p.muted,1,'4 5');
      p.line(x-56,55,x+56,55,p.muted,1,'4 5');
      if (y<161) p.arrow(x+27,165,x+27,y,p.muted,1.8);
      p.dot(x,y,3+r*.27,p.amber,p.orange,1);
      p.text(x,24,h>=50 ? 'At top|已到顶部' : f(h, 2) + ' mm');
    }
    p.text(237,103,'50 mm');
    read('Rise rate|上浮速度', f(speed(radius), 3) + ' mm/min');
    read('Time for 50 mm|上浮 50 毫米', f(50 / speed(radius), 1) + ' min');
    read('Half-radius time|半径减半后', f(50 / speed(radius/2), 1) + ' min');
  });
  D('foam', ({base, air}, p, read) => {
    const final = base + air;
    vessel(p, 48, 137, base / 1050, p.amber, ml(base));
    vessel(p, 293, 137, final / 1050, p.amber, ml(final));
    const h = final * 112 / 1050;
    for (let i = 0; i < Math.round(air / 8); i++) {
      const y = 164 - ((i * 7) % 101) / 100 * (h-8);
      p.dot(306 + i * 37 % 113, y, Math.min(2.5+i%4, h/3), p.paper, p.blue, 1.2);
    }
    p.arrow(196,121,282,121,p.muted);
    p.text(239,101,'+ '+ml(air),p.ink,14);
    p.text(239,43,'Whisking|打发',p.ink,17);
    read('Overrun|膨胀率', pct(air/base));
    read('Air fraction|空气体积分数', pct(air/final));
    read('Relative density|相对原液密度', f(base/final,3));
  });
  D('syrup', ({sugar, water, progress}, p, read) => {
    const max = water * 2, excess = Math.max(0, sugar - max), crystals = excess * progress / 100;
    for (const [x, solid, s] of [[45, crystals, 'Now|当前'], [294, excess, 'Equilibrium|平衡']]) {
      vessel(p, x, 141, .92, p.amber, s);
      seq(Math.round(solid / 4), i => {
        const cx = x + 12 + i % 11 * 11.5, cy = 159 - Math.floor(i / 11)*12;
        p.rect(cx-4, cy-4, 8, 8, p.paper, 1, 1, p.orange, 1.4).setAttribute('transform', 'rotate(32 '+cx+' '+cy+')');
      });
      p.text(x+70, 39, g(solid));
    }
    p.arrow(200, 111, 273, 111, p.muted);
    read('Dissolved|溶解量', g(sugar-crystals));
    read('Solid|晶体', g(crystals));
    read('Dissolved above limit|超出溶解度的糖', g(excess-crystals));
  });
  D('chocolate', ({seeds, solid}, p, read) => {
    const active = .32 * seeds * solid / 100, fraction = active / (200 + seeds);
    p.rect(45, 53, 390, 110, '#8b4a35', 10, .92);
    for (let j=0; j<2; j++) for (let i=0; i<7; i++) {
      p.rect(52 + 54*i, 60 + 51*j, 50, 45, '#673523', 6);
      p.path('M'+(57+54*i)+','+(99+51*j)+'v-34h39', '#be8060', 1.5);
    }
    seq(Math.round(active * 2.5), i => {
      const x = 63+(i*127)%358, y = 70+(i*43)%78;
      p.path('M'+x+','+y+'l4 -6l4 6l-4 4Z', '#ffe6b0', 1, '#ffe6b0');
    });
    p.text(240, 30, tr('Seed fat remaining|保留的晶种脂肪') + ' ' + g(active));
    p.text(240, 193, 'Each diamond represents about 0.4 g|每个菱形约代表 0.4 克', p.muted, 15);
    read('Blend|混合总量', g(200+seeds));
    read('Seed fat added|晶种带入的脂肪', g(.32*seeds));
    read('Surviving seed fat / blend|存留晶种脂肪占比', pct(fraction));
  });
  D('brown', ({water, power, time}, p, read) => {
    const drying = water * 2260 / power, dry = Math.max(time - drying, 0);
    const scale = x => 43 + 390 * x / 180;
    p.text(42, 35, 'Energy used in evaporation|蒸发所耗能量', p.ink, 16, 'start');
    p.rect(43, 52, 390, 40, p.faint, 4, .25);
    p.rect(43, 52, scale(Math.min(time, drying))-43, 40, p.blue, 2);
    if (dry) p.rect(scale(drying), 52, scale(time)-scale(drying), 40, p.orange, 2);
    p.line(scale(time),42,scale(time),105,p.muted,2);
    for (let i = 0; i <= 3; i++) p.text(scale(60*i), 124, 60*i + ' s', p.muted, 14);
    p.rect(43, 156, 14, 14, p.blue, 2);
    p.text(67, 169, 'Evaporation|蒸发', p.ink, 15, 'start');
    p.rect(219, 156, 14, 14, p.orange, 2);
    p.text(243,169,'After drying|蒸干后',p.ink,15,'start');
    p.text(240, 204, 'Model starts at boiling|模型从沸点开始',p.muted,14);
    read('Surface water left|剩余表面水', g(Math.max(0,water - time*power/2260)));
    read('Time to dry|蒸干所需时间', f(drying,1) + ' s');
    read('After drying|干燥后经过时间', f(dry,1) + ' s');
  });
  D('blend', ({fruit,water},p,read) => {
    const a = fruit/100, sugar = 12*a + 6*(1-a), acid = .5*a + 1.5*(1-a), total = 100+water;
    stack(p,26,39,428,[[fruit,p.amber],[100-fruit,p.green],[water,p.blue]],28);
    p.text(27,25,'100 g juice + water|100 克混合果汁加水',p.ink,16,'start');
    const row = (y,label,val,nmax,color) => {
      p.text(28,y,label,p.ink,16,'start');
      p.rect(114,y-13,241,16,p.faint,3,.35);
      p.rect(114,y-13,241*val/nmax,16,color,3);
      p.text(454,y,pct(val),p.ink,16,'end');
    };
    row(113,'Sugar|糖',sugar/total,.12,p.amber);
    row(152,'Acid|酸',acid/total,.015,p.green);
    p.text(240,198,'Different scales · 12% sugar and 1.5% acid|刻度上限不同，糖为 12%，酸为 1.5%',p.muted,14);
    read('Sugar|糖',g(sugar));
    read('Acid|酸',g(acid));
    read('Mass ratio|糖酸质量比', f(sugar/acid) + ' ∶ 1');
  });
  D('aroma', ({oil,affinity,air},p,read) => {
    const water = 100-oil, sum = water + oil*affinity + air*.1;
    const parts = [[water,p.blue],[oil*affinity,p.amber],[air*.1,p.purple]];
    p.rect(57, 24, 105, 170, 'none', 9, 0, p.muted, 2.5);
    const k = 164 / (100 + air);
    let top=191;
    for (const [i,v] of [water,oil,air].entries()) {
      const h = k*v; top-=h;
      p.rect(60,top,99,h,parts[i][1],1,.24);
      const n = Math.round(48 * parts[i][0]/sum);
      seq(n,j=>p.dot(66+(j*47)%85,top + (.06+.88*((j*31)%97)/97)*h,2.3,parts[i][1]));
    }
    p.text(207,44,'Share of aroma|香气物质分配比例',p.ink,16,'start');
    for(const [i,[n,c]] of parts.entries()) {
      p.text(207,85+43*i,['Water|水相','Oil|油相','Air|气相'][i],p.ink,15,'start');
      p.rect(265,72+i*43,180,15,p.faint,3,.3);
      p.rect(265,72+i*43,180*n/sum,15,c,3);
    }
    read('In air|气相占比', pct(.1*air/sum));
    read('Per mL of air|每毫升空气中', f(100/sum,4)+' µg');
    read('In oil|油相占比',pct(oil*affinity/sum));
  });
  D('saltiness', ({base,change}, p, read) => {
    // A deliberately constructed panel. A 2AFC guessing floor and an illustrative response curve.
    const relative = change/base;
    const prob = x => 1 - .5 * Math.exp(-Math.log(2) * (x/.15)**2);
    const {X,Y,plot}=p.chart('','Chance of a correct pick|答对概率',59,48,385,119);
    plot(x=>prob(.5*x/base),p.purple);
    for (const n of [.5,.75,1]) p.text(51,Y(n)+4,pct(n),p.muted,14,'end');
    p.line(X(change*2),Y(0),X(change*2),Y(prob(relative)),p.muted,1.5,'3 3');
    p.dot(X(change*2),Y(prob(relative)),6,p.orange);
    p.text(59,195,'0',p.muted,14);
    p.text(444,195,'0.5',p.muted,14);
    p.text(250,195,'Added salt (percentage points)|增量（百分点）',p.ink,15);
    read('New concentration|新浓度', f(base+change,2)+'%');
    read('Relative increase|相对增量',pct(relative));
    read('Model correct|模型答对率',pct(prob(relative)));
  });
  D('roast', ({cuts,gap},p,read) => {
    const side=6/cuts, span=6+gap*(cuts-1), scale=14.5;
    const sketch = (centre,n,s,g) => {
      const w=(n*s+g*(n-1))*scale,h=s*scale;
      seq(n*n,i=>{
        const x=centre-w/2+i%n*(h+g*scale), y=97-w/2+Math.floor(i/n)*(h+g*scale);
        p.rect(x,y,h,h,p.amber,Math.min(3,h/5),.42,p.orange,1.4);
        p.line(x+3,y+3,x+h-3,y+3,p.paper,1.4);
      });
      p.text(centre,205,f(w/scale,1)+' cm');
    };
    sketch(104,1,6,0);
    p.arrow(177,97,232,97,p.muted);
    sketch(352,cuts,side,gap);
    read('Cubes|方块数',cuts**3);
    read('All six faces|六面总面积',f(216*cuts)+' cm²');
    read('Tray per layer|每层占地',f(span**2)+' cm²');
    read('Layers|层数',cuts);
  });
  D('paired', ({effect,hot,share},p,read) => {
    const gap = effect + (2*share/8-1)*hot;
    p.text(56,34,'Cool|较凉',p.muted,15);
    p.text(56,139,'Warm|较热',p.muted,15);
    for (let i=0;i<8;i++) {
      const bHot=i<share;
      for (const isHot of [false,true]) {
        const b=isHot===bHot;
        const h=2.3*(15+(b?effect:0)+(isHot?hot:0));
        const x=95+i*46,y=isHot?176:89;
        p.rect(x,y-h,34,h,b?p.orange:p.blue,5,.83);
        p.text(x+17,y+18,b?'B':'A',p.ink,14);
      }
    }
    p.line(93,89,455,89,p.muted);
    p.line(93,176,455,176,p.muted);
    read('Mean B − A|乙减甲的平均值',f(gap)+' mm');
    read('Position bias|位置偏差',f(gap-effect)+' mm');
    read('Balanced B − A|平衡后的差值',f(effect)+' mm');
  });
  D('triangle', ({panel,right},p,read) => {
    // Recurrence from P(0) for a binomial with p = 1/3.
    const prob=[(2/3)**panel];
    for(let i=0;i<panel;i++) prob.push(prob[i]*(panel-i)/(i+1)/2);
    const valid=right<=panel;
    const tail=prob.slice(right).reduce((a,b)=>a+b,0);
    const w=410/(panel+1), peak=Math.max(...prob);
    p.text(34,29,'Correct guesses|猜对人数',p.ink,16,'start');
    prob.forEach((q,i)=>{
      const h=120*q/peak;
      p.rect(35+i*w,172-h,w-2,h,i>=right?p.orange:p.blue,1);
      if (i===0 || i===panel || i===right) p.text(35+(i+.5)*w,195,i,p.muted,13);
    });
    p.line(33,172,450,172,p.muted);
    if (!valid) p.text(443,29,'More picks than people|答对人数超过总数',p.orange,14,'end');
    read('Expected by chance|随机猜对的期望人数',f(panel/3));
    read('At least this many|至少答对这么多的概率',valid ? (tail<.0001?tail.toExponential(2):f(tail,5)) : tr('Check counts|请检查人数'));
  });
})();
