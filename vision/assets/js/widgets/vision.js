/* Computer Vision & Image Processing Atlas. Every scene is generated locally.
   Intensities are byte-scale unless a colour operation explicitly uses linear [0,1].
   Diagram registration, bilingual controls and snapshots live in diagrams.js. */
(() => {
  'use strict';
  const D = MA.diagram, { fmt: f, tr, seq, clamp } = D;
  const { round, floor, ceil, abs, sqrt, sin, cos, exp, PI, hypot, min, max } = Math;
  const tau = PI * 2, rad = PI / 180, sq = x => x * x, unit = v => clamp(v, 0, 1);
  const sum = a => a.reduce((s, x) => s + x, 0), mean = a => sum(a) / a.length;
  const dot = (a, b) => sum(a.map((v, i) => v * b[i]));
  const zip = (a, b, fn) => a.map((v, i) => fn(v, b[i]));
  const add = (a, b) => zip(a, b, (u, v) => u + v);
  const sub = (a, b) => zip(a, b, (u, v) => u - v);
  const scale = (a, k) => a.map(x => k * x);
  const lerp = (a, b, t) => (1 - t) * a + t * b;
  const best = a => a.indexOf(max(...a)), normalise = a => scale(a, 1 / sum(a));
  const softmax = a => normalise(a.map(v => exp(v - max(...a))));
  const pct = (v, places = 1) => f(100 * v, places) + '%';
  const list = (a, n = 2) => a.map(v => f(v, n)).join(', ');
  const point = (a, n) => '(' + list(a, n) + ')';
  const density = (x, s) => exp(-sq(x / s) / 2);
  const byte = x => round(clamp(x, 0, 255));
  const rgb = a => 'rgb(' + a.map(byte).join(',') + ')', grey = v => rgb([v, v, v]);
  const lin = b => (b <= 0.04045 ? b / 12.92 : ((b + .055) / 1.055) ** 2.4);
  const srgb = l => (l <= .0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - .055);
  const encode = a => a.map(l => 255 * srgb(unit(l)));
  const mod = (a, n) => ((a % n) + n) % n;
  const mat = (w, h, fn) => seq(h, y => seq(w, x => fn(x, y)));
  const at = (a, x, y, repeat = true) => repeat
    ? a[clamp(y, 0, a.length - 1)][clamp(x, 0, a[0].length - 1)] : a[y]?.[x] ?? 0;
  const each = (a, fn) => mat(a[0].length, a.length, (x, y) => fn(a[y][x], x, y));
  const windowOf = (a, x, y, r) => mat(2*r+1, 2*r+1, (u, v) => at(a, x+u-r, y+v-r));
  const mae = (a, b) => mean(sub(a.flat(), b.flat()).map(abs));
  function random(seed) {
    // Identical patterns at every redraw make A/B comparisons meaningful.
    let s = seed;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) + .5) / 4294967296;
  }
  const normal = rand => sqrt(-2 * Math.log(rand())) * cos(tau * rand());
  const kernel = (radius, sigma) => normalise(seq(radius*2+1, i => density(i-radius, sigma)));
  const smooth = (a, k) => {
    const r = floor(k.length/2);
    const horizontal = each(a, (_, x, y) => sum(k.map((v, i) => v * at(a, x+i-r, y))));
    return each(a, (_, x, y) => sum(k.map((v, i) => v * at(horizontal, x, y+i-r))));
  };
  function target(w = 64, h = 48) {
    return mat(w, h, (x, y) => {
      const u = x / w, v = y / h;
      if (hypot(u-.30, (v-.43)*h/w) < .17) return 215;
      if (u > .50 && u < .89 && v > .18 && v < .77) return x % 4 < 2 ? 50 : 175;
      return 28 + 115*v + 20*u;
    });
  }
  MA.el.svg.add('image');
  function pixels(p, a, x, y, w, h) {
    const canvas = document.createElement('canvas');
    canvas.width = a[0].length;
    canvas.height = a.length;
    const ctx = canvas.getContext('2d'), raw = ctx.createImageData(canvas.width, canvas.height);
    let i = 0;
    for (const row of a) for (const v of row) {
      const [r,g,b] = Array.isArray(v) ? v : [v,v,v];
      raw.data[i++] = r;
      raw.data[i++] = g;
      raw.data[i++] = b;
      raw.data[i++] = 255;
    }
    ctx.putImageData(raw, 0, 0);
    p.add('image', { x, y, width:w, height:h, href:canvas.toDataURL(), preserveAspectRatio:'none',
      style:{ imageRendering:'pixelated' } });
  }
  function gallery(p, arrays, labels, y = 39, height = 148) {
    const span = 468 / arrays.length;
    arrays.forEach((a, i) => {
      const s = min((span-9) / a[0].length, height / a.length);
      const cx = 6+span*(i+.5), w = s*a[0].length, h = s*a.length;
      pixels(p, a, cx-w/2, y+(height-h)/2, w, h);
      p.text(cx, y+height+20, labels[i], p.ink, 14);
    });
  }
  function grid(p, a, x, y, size, fill, label = null, ink = p.ink) {
    a.forEach((row, j) => row.forEach((v, i) => {
      p.rect(x+i*size, y+j*size, size-1, size-1, fill(v,i,j), 1);
      if (label) p.text(x+(i+.5)*size, y+(j+.63)*size, label(v,i,j), ink, min(size*.49, 16));
    }));
  }
  function bars(p, a, x, y, width, height, colour, top = max(...a), labels = []) {
    const w = width / a.length;
    p.line(x,y,x+width,y,p.muted,1);
    a.forEach((v,i) => {
      const h = v/max(top,1e-9)*height;
      p.rect(x+(i+.08)*w, y-h, .84*w, h, typeof colour==='function' ? colour(i) : colour, 1);
      if (labels[i] != null) p.text(x+(i+.5)*w,y+18,labels[i],p.muted,13);
    });
  }
  function trace(p, a, x, y, w, h, lo, hi, colour, width = 2.5) {
    p.curve(a.map((v,i) => [x+w*i/(a.length-1), y+h*(hi-v)/(hi-lo)]), colour, width);
  }
  function key(p, x, y, colour, label) {
    p.line(x,y-4,x+17,y-4,colour,4);
    p.text(x+22,y,label,p.ink,14,'start');
  }

  // 01 · Pixels and sampling
  D('raster', ({x,y,channel},p,read) => {
    const a = mat(8,5,(u,v) => [32*u+16,48*v+24,24*(u+v)%256]);
    grid(p,a,42,35,31,rgb);
    seq(8,i => p.text(57+31*i,24,i,p.muted,14));
    seq(5,i => p.text(24,55+31*i,i,p.muted,14));
    p.rect(42+31*x,35+31*y,30,30,'none',0,1,'#111',5);
    p.rect(42+31*x,35+31*y,30,30,'none',0,1,'#fff',2);
    const c = a[y][x], colors = ['#da624a','#2ba878','#4886d1'];
    bars(p,c,317,174,137,124,i => colors[i],255,['R','G','B']);
    p.text(386,27,'Byte value|字节值',p.ink,15);
    p.dot(317+137*(channel+.5)/3,163-124*c[channel]/255,4,p.ink);
    read('Centre|中心',point([x+.5,y+.5]));
    read('Array index|数组索引','['+list([y,x,channel])+']');
    read('Byte offset|字节偏移量',(y*8+x)*3+channel);
    read('RGB','RGB'[channel]+' = '+c[channel]);
  });
  D('quantise', ({bits,level},p,read) => {
    const k = 2**bits-1, q = x => round(x*k)/k, u = level/255;
    pixels(p,[seq(256,i=>i),seq(256,i=>255*q(i/255))],24,12,432,54);
    p.line(24,193,456,86,p.muted,1.5,'5 4');
    const steps = [[24,193]];
    seq(k,i => {
      const x = 24+432*(i+.5)/k;
      steps.push([x,193-107*i/k],[x,193-107*(i+1)/k]);
    });
    p.curve([...steps,[456,86]],p.blue,2);
    p.line(24+432*u,10,24+432*u,198,p.orange,2);
    p.dot(24+432*u,193-107*q(u),5,p.orange,p.paper);
    p.text(24,211,'0',p.muted,13);
    p.text(456,211,'255',p.muted,13);
    read('Levels|灰度级数',k+1);
    read('Index|量化索引',round(u*k));
    read('Reconstruction|重建灰度',f(255*q(u),3));
    read('Signed error|有符号误差',f(255*q(u)-level,3));
  });
  D('aliasing', ({cycles,samples,phase},p,read) => {
    const alias = cycles-round(cycles/samples)*samples;
    const wave = (n,t) => cos(tau*n*t+rad*phase);
    const samplesAt = t => wave(cycles, floor(t*samples)/samples);
    pixels(p, [t=>wave(cycles,t), samplesAt, t=>wave(alias,t)].map(fn =>
      seq(480,i=>127.5*(1+fn(i/480)))),20,8,440,72);
    const X = t=>20+440*t, Y=v=>139-45*v;
    [cycles,alias].forEach((n,i) => p.curve(seq(481,j=>[X(j/480),Y(wave(n,j/480))]),i?p.orange:p.blue,2));
    seq(samples,j => p.dot(X(j/samples),Y(wave(cycles,j/samples)),3.4,p.ink,p.paper,1));
    key(p,20,207,p.blue,'Original|原信号');
    key(p,181,207,p.ink,'Samples|采样点');
    key(p,330,207,p.orange,'Folded|折叠后');
    read('Cycles per sample|每个样本的周期数',f(cycles/samples,4));
    read('Nyquist limit|奈奎斯特极限',f(samples/2));
    read('Signed alias|折叠频率',alias);
  });
  D('sensor', ({electrons:e,read:r,frames:n},p,read) => {
    const rand = random(714);
    function photo() {
      const stop = exp(-e);
      let count = 0, product = rand();
      while (product > stop) { ++count; product *= rand(); }
      return count + r*normal(rand);
    }
    // Draw a full sequence per pixel so changes to frame count preserve all earlier samples.
    const stacks = mat(32,24,() => seq(16,photo)), display = t => 128*t/e;
    const one = each(stacks,v=>display(v[0])), avg = each(stacks,v=>display(mean(v.slice(0,n))));
    p.text(240,26,'Same display gain for both patches|两个区域使用相同显示增益',p.muted,15);
    gallery(p,[one,avg],['Single frame|单帧','Average|多帧平均'],36,151);
    const sd = sqrt((e+r*r)/n);
    read('Shot σ, one frame|单帧散粒噪声 σ',f(sqrt(e))+' e⁻');
    read('Average σ|平均值的标准差',f(sd,3)+' e⁻');
    read('Signal / noise|信噪比',f(e/sd,3));
  });
  D('linear', ({dark,light,share},p,read) => {
    const a = share/100, code = lerp(dark,light,a), L = lerp(lin(dark/255),lin(light/255),a);
    const correct = 255*srgb(L);
    const mix = mat(40,12,(u,v)=>mod(u*9+v*7,20)<share/5 ? light : dark);
    pixels(p,mix,26,14,428,63);
    [code,correct].forEach((v,i) => {
      p.rect(26+i*222,99,206,76,grey(v));
      p.text(129+i*222,200,i?'Linear average|线性光平均':'Code average|编码平均',p.ink,15);
    });
    read('Code mean|平均编码',f(code));
    read('Linear mean|平均线性光强',f(L,4));
    read('Encoded mean light|平均光强的编码',f(correct));
    read('Light after code mean|平均编码对应光强',f(lin(code/255),4));
  });

  // 02 · Tone and colour
  D('histogram', ({count,high,step},p,read) => {
    const a = mat(8,8,(x,y) => mod((x+8*y)*(2*step+1),64) < count ? high : 32);
    const v = a.flat(), m = mean(v);
    const edges = sum(a.flatMap((row,j)=>row.map((u,i) =>
      abs(u-at(a,i+1,j))+abs(u-at(a,i,j+1)))));
    grid(p,a,21,19,23,grey);
    const X = k => 246+199*k/255;
    p.line(X(0),178,X(255),178,p.muted);
    p.text(348,26,'Pixel count|像素数',p.ink,15);
    [32,high].forEach((k,i) => {
      const h = 1.8*(i ? count : 64-count);
      p.rect(X(k)-6,178-h,12,h,i ? p.orange : p.blue);
      p.text(X(k),198,k,p.muted,13);
    });
    read('Mean|均值',f(m));
    read('Variance|方差',f(mean(v.map(x=>sq(x-m)))));
    read('Sum of neighbour differences|相邻绝对差之和',edges);
  });
  D('stretch', ({black,white,power},p,read) => {
    const a = each(target(),v=>round(30+.75*v));
    const to = v => 255*unit((v-black)/(white-black))**power;
    const b = each(a,v=>byte(to(v)));
    pixels(p,a,16,12,160,90);
    pixels(p,b,16,117,160,90);
    const g = p.chart('Input|输入','Output|输出',224,44,229,132);
    g.plot(t=>t,p.muted,1);
    g.plot(t=>to(255*t)/255,p.blue);
    [black,white].forEach(v=>p.line(g.X(v/255),44,g.X(v/255),176,p.orange,1.5,'4 3'));
    const v = a.flat();
    read('At black|映射到黑点',pct(v.filter(x=>x<=black).length/v.length));
    read('At white|映射到白点',pct(v.filter(x=>x>=white).length/v.length));
    read('Distinct byte values|输出灰度种数',new Set(b.flat()).size);
  });
  D('equalise', ({middle,bins},p,read) => {
    const n = [3,9,middle,4,2], total = sum(n);
    const map = n.map((_,i)=>round((bins-1)*sum(n.slice(0,i+1))/total));
    const out = seq(bins,()=>0);
    n.forEach((v,i)=>out[map[i]]+=v);
    const h = max(...out);
    bars(p,n,19,172,179,102,p.blue,h,seq(5,i=>i));
    bars(p,out,248,172,212,102,p.orange,h,seq(bins,i=>i));
    p.text(109,28,'Input counts|输入频数',p.ink,15);
    p.text(353,28,'Output counts|输出频数',p.ink,15);
    p.arrow(206,122,239,122,p.muted);
    read('Mapping|映射',list(map));
    read('Empty bins|空灰度级',bins-new Set(map).size);
    read('Largest count|最高频数',h);
  });
  D('balance', ({red,blue,share},p,read) => {
    const light = [red,1,blue], warm = [.60,.4,.20], cool = [.20,.4,.60];
    const avg = zip(cool,warm,(v,u)=>lerp(v,u,share/100));
    const gains = [light.map(()=>1),light.map(v=>1/v),light.map((v,i)=>.4/(v*avg[i]))];
    const tiles = mat(4,5,(u,v)=>4*v+u<share/5 ? warm : cool);
    gains.forEach((g,i)=>{
      const render = a=>encode(a.map((v,j)=>v*light[j]*g[j]));
      pixels(p,each(tiles,render),19+154*i,12,134,120);
      p.rect(19+i*154,141,134,34,rgb(render([.4,.4,.4])));
      p.text(86+i*154,201,['Observed|观测','Neutral|中性块','Grey world|灰度世界'][i],p.ink,14);
    });
    read('Neutral gains|中性块增益',list(gains[1],3));
    read('Grey-world gains|灰度世界增益',list(gains[2],3));
    read('Grey tile after grey world|灰度世界校正后灰块',list(light.map((l,i)=>.4*l*gains[2][i]),3));
  });
  D('alpha', ({front,back,reverse},p,read) => {
    const orange = [1,.25,0], blue = [.02,.28,1];
    const [a,b] = (reverse?[back,front]:[front,back]).map(x=>x/100);
    const [F,B] = reverse?[blue,orange]:[orange,blue];
    const coverage = a+(1-a)*b, mix = (s,t)=>add(scale(F,s),scale(B,(1-s)*t));
    const combined = mix(a,b);
    const render = wrong => mat(80,60,(x,y)=>{
      const alphaO = x>7&&x<=50&&y>6&&y<=42?front/100:0;
      const alphaB = x>29&&x<=72&&y>17&&y<=53?back/100:0;
      const [s,t] = reverse ? [alphaB,alphaO] : [alphaO,alphaB];
      const bg = (floor(x/8)+floor(y/8))%2?.8:.5;
      const premult = wrong ? add(scale(F,s*s),scale(B,(1-s)*t*t)) : mix(s,t);
      return encode(premult.map(v=>v+bg*(1-s)*(1-t)));
    });
    gallery(p,[render(false),render(true)],['Source over|上层覆盖下层','Alpha applied twice|透明度重复乘入'],10,176);
    read('Overlap opacity|重叠区不透明度',f(coverage,3));
    read('Premultiplied RGB|预乘 RGB',list(combined,3));
    read('Straight RGB|直通 RGB',coverage? list(scale(combined,1/coverage),3):tr('Undefined|无定义'));
  });

  // 03 · Spatial filters
  D('kernel', ({x,y,border,flip},p,read) => {
    const a = mat(7,5,(u,v)=>u*4+v*3+(u>=4?12:0));
    const row = [-1,0,1].map((_,i)=>at(a,x+i-1,y,border));
    const k = flip?[1,0,-1]:[-1,0,1], prod = zip(row,k,(u,v)=>u*v);
    grid(p,a,16,28,33,(v,i,j)=>j===y&&abs(i-x)<=1?p.faint:'none',v=>v);
    p.rect(16+x*33,28+y*33,32,32,'none',0,1,p.orange);
    p.text(362,32,'Row × weights|逐项相乘',p.ink,15);
    [row,k,prod].forEach((a,j) => a.forEach((v,i)=>p.text(302+60*i,72+48*j,v,j===0?p.ink:j===1?p.blue:p.orange,17)));
    p.line(276,140,448,140,p.muted);
    read('Row|输入行',list(row)); read('Products|各项乘积',list(prod)); read('Response|响应',sum(prod));
  });
  D('gaussian', ({sigma,radius},p,read) => {
    const k = kernel(radius,sigma), n = k.length, a = target(), b = smooth(a,k);
    pixels(p,a,19,15,174,128);
    pixels(p,b,211,15,174,128);
    pixels(p,mat(n,n,(x,y)=>255*k[x]*k[y]/sq(k[radius])),398,38,70,70);
    bars(p,k,21,208,362,48,p.blue);
    p.text(433,130,'2D|二维',p.ink,14);
    read('Centre weight, 2D|二维中心权重',f(sq(k[radius]),4));
    read('Effective σ|实际标准差',f(sqrt(sum(k.map((v,i)=>v*sq(i-radius)))),3)+' px');
    read('Products per pixel|每像素乘法次数',n*n+' → '+2*n);
  });
  D('median', ({noise,radius},p,read) => {
    const rand = random(95), a = mat(48,48,(x,y)=>x===11||hypot(x-30,y-24)<12 ? 215 : 44);
    const b = each(a,v=>{ const u=rand(),t=rand(); return 100*u<noise ? t<.5?0:255 : v; });
    const avg = each(b,(_,x,y)=>mean(windowOf(b,x,y,radius).flat()));
    const median = each(b,(_,x,y)=>{
      const v = windowOf(b,x,y,radius).flat().sort((u,v)=>u-v);
      return v[floor(v.length/2)];
    });
    gallery(p,[b,avg,median],['Noisy|含噪','Mean|均值','Median|中值'],17,160);
    read('Corrupted pixels|受损像素',b.flat().filter(v=>v===0||v===255).length);
    read('Mean filter MAE|均值滤波绝对误差均值',f(mae(avg,a)));
    read('Median filter MAE|中值滤波绝对误差均值',f(mae(median,a)));
  });
  D('bilateral', ({space,range,contrast},p,read) => {
    const a = [3,-4,8,-7,2,5,-5,4,-2,1,0].map((v,i)=>50+v+(i>5?contrast:0));
    const spatial = a.map((_,i)=>density(i-5,space));
    const k = normalise(a.map((v,i)=>spatial[i]*density(v-a[5],range)));
    grid(p,[a],14,22,41,grey);
    a.forEach((v,i)=>p.text(34+41*i,83,v,i===5?p.orange:p.ink,13));
    bars(p,k,14,181,451,80,i=>i<=5?p.blue:p.orange);
    key(p,54,207,p.blue,'Same side|同侧');
    key(p,277,207,p.orange,'Across edge|异侧');
    read('Spatial only|仅空间加权',f(dot(a,normalise(spatial))));
    read('Bilateral|双边滤波',f(dot(a,k)));
    read('Weight across edge|异侧权重之和',pct(sum(k.slice(6)),3));
  });
  D('sharpen', ({gain,sigma,noise},p,read) => {
    const rand = random(316), a = seq(72,i=>(i>=36?187:68)+noise*(rand()*2-1));
    const b = smooth([a],kernel(ceil(3*sigma),sigma))[0];
    const c = zip(a,b,(v,w)=>v+gain*(v-w)), lo = min(-30,...c), hi = max(285,...c);
    pixels(p,[a,c],17,9,446,52);
    [0,255].forEach(v => {
      const y = 72+112*(hi-v)/(hi-lo);
      p.line(17,y,463,y,p.muted,1,'5 4');
    });
    [c,a,b].forEach((s,i)=>trace(p,s,17,72,446,112,lo,hi,[p.orange,p.ink,p.blue][i],i===0?2.5:1.7));
    key(p,22,209,p.ink,'Input|输入'); key(p,159,209,p.blue,'Blur|模糊');
    key(p,295,209,p.orange,'Sharpened|锐化后');
    read('Minimum|最小值',f(min(...c))); read('Maximum|最大值',f(max(...c)));
    read('Outside byte range|超出字节范围',c.filter(v=>v<0||v>255).length);
  });

  // 04 · The finite Fourier and cosine transforms
  function dft(row) {
    const n = row.length;
    return seq(n,k=>[cos,sin].map(fn=>sum(row.map((v,j)=>v*fn(-tau*j*k/n)))));
  }
  function idft(spec) {
    const n = spec.length;
    return seq(n,j=>mean(spec.map(([a,b],k)=>a*cos(tau*j*k/n)-b*sin(tau*j*k/n))));
  }
  D('spectrum', ({freq,bin,phase},p,read) => {
    const n = 32, input = seq(n,t=>cos(tau*freq*t/n+phase*rad)), F = dft(input);
    const amps = F.slice(0,17).map(z=>hypot(...z)/n);
    const base = seq(n,t=>cos(tau*bin*t/n));
    trace(p,base,24,29,432,54,-1,1,p.muted,1.5);
    trace(p,input,24,29,432,54,-1,1,p.blue);
    input.forEach((v,i)=>p.dot(24+432*i/31,56-27*v,2.8,p.blue));
    key(p,24,17,p.blue,'Row|输入行'); key(p,216,17,p.muted,'Cosine basis|余弦基');
    p.rect(19+bin*26,97,26,92,p.faint);
    bars(p,amps,19,188,442,82,i=>i===bin?p.orange:p.blue,.5,seq(17,i=>i));
    read('Real / N|实部 / N',f(F[bin][0]/n,4));
    read('Imaginary / N|虚部 / N',f(F[bin][1]/n,4));
    read('Magnitude / N|幅度 / N',f(amps[bin],4));
    read('Phase|相位',amps[bin]<1e-8?'—':f(Math.atan2(F[bin][1],F[bin][0])/rad)+'°');
  });
  D('phase', ({kx,ky,dx,dy},p,read) => {
    const wave = (x,y)=>128+100*cos(tau*(kx*x+ky*y)/32);
    const a = mat(32,32,wave), b = mat(32,32,(x,y)=>wave(x-dx,y-dy));
    const phi = -tau*(kx*dx+ky*dy)/32;
    gallery(p,[a,b],['Original|原图','Circular shift|循环移动'],4,154);
    p.dot(240,83,36,'none',p.muted,1);
    p.arrow(240,83,276,83,p.ink,2);
    p.arrow(240,83,240+36*cos(phi),83-36*sin(phi),p.orange,3.5);
    p.text(240,145,'Phase|相位',p.ink,14);
    p.text(240,209,'F('+list([kx,ky])+') / 1024 = '+point([50*cos(phi),50*sin(phi)]),p.ink,15);
    read('Phase shift|相移',f(mod(phi/rad+180,360)-180)+'°');
    read('Magnitude / N|幅度 / N',50);
    read('RMS intensity change|灰度变化均方根',f(sqrt(mean(sub(a.flat(),b.flat()).map(sq)))));
  });
  D('ringing', ({cut,taper},p,read) => {
    const n = 800, ks = seq((cut+1)/2,i=>2*i+1);
    const a = seq(n+1,i=>i>n/4&&i<3*n/4?1:0);
    const b = seq(n+1,i=>.5+sum(ks.map(k=>{
      const w = taper?.5+.5*cos(PI*k/(cut+1)):1;
      return w*2*sin(PI*k/2)*cos(tau*k*(i/n-.5))/(PI*k);
    })));
    pixels(p,[a.map(v=>255*v),b.map(v=>255*v)],20,8,440,58);
    trace(p,a,20,76,440,106,-.2,1.2,p.muted,1.5);
    trace(p,b,20,76,440,106,-.2,1.2,p.blue);
    key(p,27,207,p.muted,'Pulse|脉冲'); key(p,238,207,p.blue,'Reconstruction|重建');
    read('Harmonics|谐波数',ks.length);
    read('Overshoot|上过冲',pct(max(0,max(...b)-1),3));
    read('At jump|间断点',f(b[200]));
    read('Near edge|边缘内侧',f(b[208],3));
  });
  D('restore', ({blur,noise,penalty},p,read) => {
    const n = 64, rand = random(456), lambda = 10**penalty;
    const a = seq(n,i=>i>10&&i<36?185:70+28*cos(tau*i*10/n));
    const h = seq(n,k=>exp(-.5*sq(tau*blur*min(k,n-k)/n)));
    const gain = h.map(v=>v/(v*v+lambda));
    const b = idft(dft(a).map((z,k)=>scale(z,h[k]))).map(v=>v+noise*normal(rand));
    const c = idft(dft(b).map((z,k)=>scale(z,gain[k])));
    const lo = min(...c,0), hi = max(...c,255);
    pixels(p,[a,b,c],16,10,448,59);
    [a,b,c].forEach((row,i)=>trace(p,row,16,81,448,98,lo,hi,[p.ink,p.blue,p.orange][i],2));
    key(p,18,207,p.ink,'Target|真值'); key(p,154,207,p.blue,'Observed|观测');
    key(p,309,207,p.orange,'Restored|恢复');
    read('Penalty λ|正则系数 λ',f(lambda,7));
    read('Peak gain|最大增益',f(max(...gain)));
    read('RMS before → after|均方根误差变化',[b,c].map(v=>f(sqrt(mean(sub(v,a).map(sq))))).join(' → '));
  });
  D('cosines', ({step,keep},p,read) => {
    const a = mat(8,8,(x,y)=>x+y<6 ? 192 : 48+7*y);
    const basis = mat(8,8,(j,k)=>k===0?1/sqrt(8):.5*cos(PI*(2*j+1)*k/16));
    const transform = (m,T) => mat(8,8,(u,v)=>sum(m.map((row,j)=>T[v][j]*dot(row,T[u]))));
    const c = transform(each(a,x=>x-128),basis);
    const order = mat(8,8,(x,y)=>({x,y})).flat().sort((a,b)=>
      a.x+a.y-b.x-b.y || ((a.x+a.y)%2 ? a.y-b.y : a.x-b.x));
    const q = mat(8,8,()=>0);
    for (const {x,y} of order.slice(0,keep)) q[y][x]=step*round(c[y][x]/step);
    const b = each(transform(q,mat(8,8,(x,y)=>basis[x][y])),v=>byte(v+128));
    const map = each(q,v=>v>0?[min(255,86+abs(v)),128,34]:v<0?[30,112,min(255,86+abs(v))]:[26,27,34]);
    gallery(p,[a,map,b],['Block|原图块','Signed DCT|量化后正负系数','Decoded|解码图块'],10,164);
    read('Nonzero|非零系数数目',q.flat().filter(v=>v!==0).length);
    read('DC before → after|直流系数量化前后',f(c[0][0])+' → '+f(q[0][0]));
    read('Byte RMSE|字节均方根误差',f(sqrt(mean(sub(a.flat(),b.flat()).map(sq)))));
  });

  // 05 · Binary images and regions
  const maskImage = a => each(a,v=>v?225:30);
  const dirs = [[1,0],[-1,0],[0,1],[0,-1]], eight = [...dirs,[1,1],[1,-1],[-1,1],[-1,-1]];
  D('threshold', ({cut,level},p,read) => {
    const n = [8,23,12,level,2,8,18,9], total = sum(n);
    const cost = seq(7,t=>{
      const left = n.slice(0,t+1), right = n.slice(t+1);
      const loc = (a,start)=>sum(a.map((v,i)=>v*(start+i)))/sum(a);
      return sum(left)*sum(right)*sq(loc(left,0)-loc(right,t+1))/sq(total);
    });
    const t = best(cost);
    bars(p,n,22,92,436,75,i=>i<=cut?p.blue:p.orange,max(...n),seq(8,i=>i));
    p.line(22+436*(cut+1)/8,12,22+436*(cut+1)/8,96,p.ink,2,'3 2');
    bars(p,cost,22,192,436,59,i=>i===t?p.green:i===cut?p.orange:p.muted,max(...cost),seq(7,i=>'t='+i));
    read('Lower class|低灰度类占比',pct(sum(n.slice(0,cut+1))/total));
    read('Between-class variance|类间方差',f(cost[cut],4));
    read('Best cut|最佳阈值',t); read('Maximum|最大值',f(cost[t],4));
  });
  D('morphology', ({op,radius:r,cross},p,read) => {
    const a = mat(35,27,(x,y)=>Number(
      ((x>=5&&x<=14&&y>=6&&y<=20) && (abs(x-10)+abs(y-13)>1)) ||
      (x>=20&&x<=29&&y>=8&&y<=19)||(y===13&&x>=14&&x<=20)||(y===4&&x===25)));
    const offsets = mat(2*r+1,2*r+1,(u,v)=>[u-r,v-r]).flat().filter(([u,v])=>!cross||abs(u)+abs(v)<=r);
    const pass = (src,dilate)=>each(src,(_,x,y)=>Number(offsets[dilate?'some':'every'](([u,v])=>at(src,x+u,y+v,false))));
    const steps = [[0],[1],[0,1],[1,0]][op], b = steps.reduce(pass,a);
    const title = ['Erosion|腐蚀','Dilation|膨胀','Opening|开运算','Closing|闭运算'][op];
    gallery(p,[maskImage(a),maskImage(b)],['Mask|原掩膜',title],15,165);
    read('Footprint|结构元素像素数',offsets.length);
    read('Foreground|前景像素数',sum(a.flat())+' → '+sum(b.flat()));
    read('Changed|变化像素数',sum(sub(a.flat(),b.flat()).map(abs)));
  });
  function regions(a,diagonal) {
    const seen = each(a,()=>false), parts = [];
    each(a,(v,x,y)=>{
      if (!v||seen[y][x]) return;
      const queue = [[x,y]];
      seen[y][x]=true;
      for (const [u,w] of queue) for (const [dx,dy] of diagonal?eight:dirs) {
        const x=u+dx, y=w+dy;
        if (at(a,x,y,false)&&!seen[y][x]) { queue.push([x,y]); seen[y][x]=true; }
      }
      parts.push(queue);
    });
    return parts.sort((a,b)=>b.length-a.length);
  }
  D('components', ({diagonal,gap,size},p,read) => {
    const a = mat(23,16,(x,y)=>Number((x>=2&&x<=7&&y>=2&&y<=6) ||
      (x>=7+gap&&x<=12+gap&&y>=6+gap&&y<=10+gap) ||
      (x>=18&&x<=19&&y>=3&&y<=4)||(x===3&&y===12)));
    const parts = regions(a,diagonal), keep = parts.filter(v=>v.length>=size);
    const colours = [[55,153,220],[238,152,60],[124,189,96],[168,109,180]];
    const out = each(a,()=>[29,34,43]);
    const centres = keep.map((part,i)=>{
      part.forEach(([x,y])=>{out[y][x]=colours[i];});
      return scale(part.reduce(add,[0,0]),1/part.length);
    });
    pixels(p,maskImage(a),9,26,224,156);
    pixels(p,out,247,26,224,156);
    centres.forEach(([x,y])=>p.dot(247+(x+.5)*224/23,26+(y+.5)*156/16,3.5,'#fff','#111',1));
    p.text(121,204,'Input|输入掩膜',p.ink,15); p.text(359,204,'Kept regions|保留区域',p.ink,15);
    read('Count|分量数',parts.length+' → '+keep.length);
    read('Areas|面积',list(keep.map(v=>v.length)));
    read('Largest centroid|最大区域质心',point(centres[0]));
  });
  function distances(a,metric=0) {
    const bg = [];
    each(a,(v,x,y)=>{if (!v) bg.push([x,y]);});
    return each(a,(v,x,y)=>{
      if (!v) return 0;
      return min(...bg.map(([u,w])=>{
        const dx=abs(x-u), dy=abs(y-w);
        return metric===0?sqrt(dx*dx+dy*dy):metric===1?dx+dy:max(dx,dy);
      }));
    });
  }
  function heat(t) { return t<=0 ? [21,27,36] : [35+218*t,98+120*t,196-124*t]; }
  D('distance', ({metric,x,y},p,read) => {
    const mask = mat(21,15,(u,v)=>hypot(u-8,v-7)<=6||hypot(u-14,v-8)<=4);
    const d = distances(mask,metric), top = max(...d.flat());
    const candidates = [];
    each(mask,(s,i,j)=>{
      if (s) return;
      const u = abs(i-x), v = abs(j-y);
      if ((metric===0?hypot(u,v):metric===1?u+v:max(u,v))-d[y][x]<1e-6) candidates.push([i,j]);
    });
    const X = i=>17+(i+.5)*13, Y = j=>12+(j+.5)*13;
    pixels(p,each(d,v=>heat(v/top)),17,12,273,195);
    candidates.forEach(([u,v])=>p.line(X(x),Y(y),X(u),Y(v),'#fff',1.7));
    p.dot(X(x),Y(y),5,'#ffe156','#151414',2);
    const name = ['Euclidean|欧氏距离','City block|街区距离','Chessboard|棋盘距离'][metric];
    p.text(385,62,name,p.ink,15);
    p.text(385,116,f(d[y][x],3),p.blue,33);
    p.text(385,154,'pixels|像素',p.muted,15);
    read('Distance|距离',f(d[y][x],4)); read('Nearest pixels|最近背景像素数',candidates.length);
    read('Maximum|最大距离',f(top,4));
  });
  D('watershed', ({spread,second,depth},p,read) => {
    const u = 17-floor(spread/2), v = u+spread;
    const a = mat(35,19,(x,y)=>min(hypot(x-u,y-9),hypot(x-v,y-9))<=7);
    const d = distances(a), z = each(d,s=>8-s);
    // Flood elevation is a minimax path cost. On a plateau compare path lengths.
    const flood = seed => {
      const cost = each(a,()=>[1e3,1e3]), queue = [[seed,9]];
      cost[9][seed]=[z[9][seed],0];
      for (const [x,y] of queue) for (const [dx,dy] of dirs) {
        const nx=x+dx, ny=y+dy;
        if (!a[ny][nx]) continue;
        const [e,l] = cost[y][x], h=max(e,z[ny][nx]);
        const [old,len]=cost[ny][nx];
        if (h<old||h===old&&l+1<len) {cost[ny][nx]=[h,l+1]; queue.push([nx,ny]);}
      }
      return cost;
    };
    const left=flood(u), right=flood(v), counts=[0,0,0,0];
    const b = each(a,(s,x,y)=>{
      if (!s) return 21;
      const [h,l]=left[y][x], [j,k]=second?right[y][x]:[1e3,1e3];
      const sign = h-j || l-k;
      const i = min(h,j)>depth ? 0 : sign<0 ? 1 : sign>0 ? 2 : 3;
      counts[i]++;
      return [[75,78,85],[70,148,227],[232,145,52],[245,245,236]][i];
    });
    pixels(p,b,65,8,350,190);
    (second?[u,v]:[u]).forEach(x=>p.dot(70+10*x,103,4,'#fff','#111',1.5));
    read('Left|左侧区域',counts[1]); read('Right|右侧区域',counts[2]);
    read('Tie|等距分界',counts[3]); read('Dry|未淹没',counts[0]);
  });

  // 06 · Local features
  function lineInBox(p, x0, y0, dx, dy, [x,y,w,h], colour, width=2, dash=null) {
    const points = [];
    if (dx) for (const u of [x,x+w]) {
      const v=y0+(u-x0)*dy/dx;
      if (v>=y-1e-6&&v<=y+h+1e-6) points.push([u,v]);
    }
    if (dy) for (const v of [y,y+h]) {
      const u=x0+(v-y0)*dx/dy;
      if (u>=x-1e-6&&u<=x+w+1e-6) points.push([u,v]);
    }
    const a = points[0], b = points.find(b=>hypot(...sub(a,b))>1e-6);
    if (b) p.line(...a,...b,colour,width,dash);
  }
  D('gradient', ({dx,dy},p,read) => {
    const a = mat(3,3,(x,y)=>128+(x-1)*dx+(y-1)*dy);
    const k = [-1,0,1], s = [1,2,1];
    const gx=sum(a.map((row,j)=>s[j]*dot(row,k)))/8;
    const gy=sum(a.map((row,j)=>k[j]*dot(row,s)))/8;
    grid(p,a,22,22,59,grey);
    a.forEach((row,j)=>row.forEach((v,i)=>p.text(51+59*i,56+59*j,v,v>=117?'#000':'#fff',17)));
    const n=hypot(gx,gy);
    p.dot(342,110,87,'none',p.faint);
    p.line(245,110,439,110,p.faint); p.line(342,14,342,206,p.faint);
    if (n) {
      const x=gy*82/n, y=gx*82/n;
      p.line(342-x,110+y,342+x,110-y,p.muted,2,'5 4');
      p.arrow(342,110,342+1.34*gx,110+1.34*gy,p.orange,4);
    }
    p.dot(342,110,3,p.ink);
    read('Sobel / 8|索贝尔响应 / 8',point([gx,gy]));
    read('Magnitude|幅值',f(n));
    read('Image angle|图像方向角',n?f(Math.atan2(gy,gx)/rad)+'°':'—');
  });
  D('canny', ({low,high,gap},p,read) => {
    // Magnitudes following a horizontal gradient direction. Non-maximum suppression
    // compares left and right neighbours, then eight-connected hysteresis links peaks.
    const a = mat(32,36,(x,y)=>{
      const ridge = y<10?116:y>=14&&y<14+gap?0:y<22?47:58;
      return ridge*density(x-9-.12*y,1.35) + (y>6&&y<32?51*density(x-24,1.1):0);
    });
    const thin = each(a,(v,x,y)=> v>=at(a,x-1,y)&&v>at(a,x+1,y)?v:0);
    const groups = regions(each(thin,v=>v>=low),true);
    const linked = each(a,()=>0);
    const kept = groups.filter(g=>g.some(([x,y])=>thin[y][x]>=high));
    for (const g of kept) for (const [x,y] of g) linked[y][x]=thin[y][x]>=high?[244,158,55]:[74,171,238];
    const display = a=>each(a,v=>2*v);
    gallery(p,[display(a),display(thin),linked],['Strength|幅值','Thin peaks|细化后','Linked|连接后'],3,184);
    read('Seeds|强边缘种子',thin.flat().filter(v=>v>=high).length);
    read('Candidates|候选点',thin.flat().filter(v=>v>=low).length);
    read('Kept|保留点',sum(kept.map(g=>g.length)));
  });
  D('hough', ({angle,rho,noise},p,read) => {
    const rand = random(6329);
    const pts = [...seq(15,i=>[i,14-i]),...seq(noise,()=>[14*rand(),14*rand()])];
    const bin = ([x,y],t)=>round(x*cos(t*rad)+y*sin(t*rad));
    const a = mat(36,36,()=>0);
    pts.forEach(pt=>seq(36,i=>++a[bin(pt,i*5)+15][i]));
    const top = max(...a.flat()), i = a.flat().indexOf(top);
    p.rect(25,10,180,180,'none',1,1,p.faint);
    const c=cos(angle*rad),s=sin(angle*rad);
    lineInBox(p,25+12*rho*c,10+12*rho*s,-s,c,[25,10,180,180],p.orange,2.5);
    for (const pt of pts) p.dot(25+12*pt[0],10+12*pt[1],3.8,bin(pt,angle)===rho?p.orange:p.blue,p.paper,1);
    pixels(p,each(a,v=>heat(sqrt(v/top))),267,10,180,180);
    p.rect(267+angle,10+(rho+15)*5,5,5,'none',0,1,'#fff',1.5);
    p.text(115,210,'Edge points|边缘点',p.ink,14);
    p.text(357,210,'θ →   ρ ↓',p.ink,15);
    read('Votes|票数',a[rho+15][angle/5]);
    read('Peak votes|最高票数',top);
    read('Peak (θ, ρ)|峰值 (θ, ρ)',i%36*5+'°, '+(floor(i/36)-15));
  });
  D('corner', ({gx,gy,k},p,read) => {
    const a=gx*gx, b=gy*gy, response=a*b-k*sq(a+b);
    const patch = mat(35,35,(x,y)=>36+(x>=17?gx*8:0)+(y>=17?gy*8:0));
    pixels(p,patch,28,15,177,177);
    p.arrow(115,89,115+6*gx,89,'#ff9638',4);
    p.arrow(89,102,89,102+6*gy,'#34c3ff',4);
    p.line(253,104,443,104,p.faint); p.line(348,9,348,199,p.faint);
    p.curve(seq(181,i=>{
      const t=tau*i/180, v=(a*sq(cos(t))+b*sq(sin(t)))/144;
      return [348+84*v*cos(t),104+84*v*sin(t)];
    }),p.blue);
    p.text(116,211,'Two samples|两处采样',p.ink,14);
    p.text(348,211,'Directional energy|方向能量',p.ink,14);
    read('Eigenvalues|特征值',list([max(a,b),min(a,b)]));
    read('Harris R|哈里斯响应',f(response,3));
    read('Weakest direction|最弱方向能量',min(a,b));
  });
  D('scale', ({radius:r,sigma:s},p,read) => {
    const response=t=>2*sq(r*t)/sq(r*r+t*t);
    const blob=mat(49,49,(x,y)=>240*density(hypot(x-24,y-24),r));
    pixels(p,blob,19,25,170,170);
    p.dot(104,110,s*170/49,'none','#ffb338',2);
    const g=p.chart('σ (px)','−σ² ∇²L',231,41,223,135);
    g.plot(x=>2*response(12*x),p.blue);
    p.line(g.X(r/12),g.Y(0),g.X(r/12),g.Y(1),p.muted,1,'4 4');
    p.dot(g.X(s/12),g.Y(2*response(s)),5,p.orange);
    read('Magnitude|归一化幅值',f(response(s),4));
    read('Peak scale|峰值尺度',r+' px');
    read('After smoothing|平滑后宽度',f(hypot(r,s))+' px');
  });

  // 07 · Matching and consensus
  D('patch', ({shift,gain,offset},p,read) => {
    const strip = [42,88,130,91,41,40,52,86,132,112,46,95,127,102,60,49,120];
    const template=strip.slice(6,11), obs=strip.map(v=>gain*v+offset);
    const centred = a=>a.map(v=>v-mean(a));
    const score = j=>{
      const b=obs.slice(j,j+5), u=centred(template), v=centred(b);
      return [sum(sub(template,b).map(sq)), dot(u,v)/(hypot(...u)*hypot(...v))];
    };
    const costs=seq(13,j=>score(j)[0]), corr=seq(13,j=>score(j)[1]);
    grid(p,[obs],19,15,26,grey);
    grid(p,[template],19+shift*26,51,26,grey);
    p.rect(19+shift*26,15,129,25,'none',0,1,p.orange);
    bars(p,costs,19,176,442,76,i=>i===shift?p.orange:p.faint);
    trace(p,corr,36,100,408,76,-1,1,p.blue);
    p.dot(36+34*shift,138-38*corr[shift],4,p.orange);
    key(p,20,202,p.blue,'Correlation|相关系数'); key(p,226,202,p.muted,'Bars = SSD|柱高为平方差和');
    read('SSD|平方差和',f(costs[shift]));
    read('ZNCC|零均值归一化相关',f(corr[shift],4));
    read('Best offsets|最优偏移量','SSD '+costs.indexOf(min(...costs))+' · ZNCC '+best(corr));
  });
  D('orientations', ({angle,magnitude,gain},p,read) => {
    const h=[2,0,4,0,0,0], u=angle/30, j=floor(u), a=u-j;
    h[j%6]+=magnitude*(1-a); h[(j+1)%6]+=magnitude*a;
    const raw=scale(h,gain), norm=scale(raw,1/hypot(...raw));
    p.dot(111,108,84,'none',p.faint);
    seq(6,i=>p.line(111-84*cos(i*PI/6),108+84*sin(i*PI/6),111+84*cos(i*PI/6),108-84*sin(i*PI/6),p.faint));
    p.arrow(111,108,111+4*magnitude*cos(angle*rad),108-4*magnitude*sin(angle*rad),p.orange,4);
    bars(p,norm,221,173,243,122,i=>i===j%6||i===(j+1)%6?p.orange:p.blue,1,seq(6,i=>i*30+'°'));
    p.text(346,26,'Unit descriptor|单位化描述子',p.ink,15);
    read('Raw bins|原始投票',list(raw)); read('L² norm|二范数',f(hypot(...raw),3));
    read('Normalised|归一化后',list(norm,3));
  });
  D('comparisons', ({noise,offset,pair},p,read) => {
    const a=mat(7,7,(x,y)=>34+9*x+13*y+(x>=3?39:0));
    const rand=random(89), b=each(a,v=>v+offset+noise*(rand()*2-1));
    const pairs=[[0,8],[2,4],[24,17],[15,16],[32,11],[40,2],[14,31],[39,27]];
    const bits=v=>pairs.map(([i,j])=>Number(v.flat()[i]<v.flat()[j]));
    const [i,j]=pairs[pair], diff=v=>v.flat()[j]-v.flat()[i];
    [a,b].forEach((row,t)=>{
      const X=k=>39+237*t+26*(k%7)+13,Y=k=>12+26*floor(k/7)+13;
      grid(p,row,39+237*t,12,26,grey);
      p.arrow(X(i),Y(i),X(j),Y(j),'#f38620',3);
      p.dot(X(i),Y(i),4,'#fff','#151515',1);
      p.text(130+237*t,212,bits(row).join(' '),p.ink,16);
    });
    read('Pair difference|测试差值',f(diff(a))+' → '+f(diff(b)));
    read('Bit|比特值',bits(a)[pair]+' → '+bits(b)[pair]);
    read('Hamming distance|汉明距离',sum(sub(bits(a),bits(b)).map(abs)));
  });
  D('ratio', ({x,y,ratio},p,read) => {
    const points=[[1,1],[2.5,4],[4,3],[5,7],[7,4],[7.6,4.1],[9,1.2],[9.5,7.5]];
    // Grid positions use tenths, the threshold uses twentieths. Compare squared
    // distances in these units so exact ties always fail the strict test.
    const near = points.map(v=>{
      const d2=sq(round(10*(v[0]-x)))+sq(round(10*(v[1]-y)));
      return {v,d2,d:sqrt(d2)/10};
    }).sort((a,b)=>a.d2-b.d2);
    const [a,b]=near, pass=400*a.d2<sq(round(20*ratio))*b.d2, X=t=>38+24*t,Y=t=>206-24*t;
    p.rect(38,14,240,192,'none',1,1,p.faint);
    for (const pt of points) p.dot(X(pt[0]),Y(pt[1]),5,p.muted);
    [b,a].forEach(({v:[u,w]},i)=>{
      p.line(X(x),Y(y),X(u),Y(w),i?p.blue:p.muted,2.5,i?null:'5 3');
    });
    p.dot(X(x),Y(y),5,p.orange,p.paper);
    const g = p.chart('d₁ / d₂','',311,75,134,65);
    p.rect(g.X(0),75,ratio*134,65,p.green,0,.18);
    p.line(g.X(ratio),72,g.X(ratio),143,p.green,2);
    p.dot(g.X(a.d/b.d),108,5,pass?p.green:p.orange);
    p.text(378,49,pass?'Accept|接受':'Reject|拒绝',p.ink,18);
    read('Closest|最近距离',f(a.d,3)); read('Runner-up|次近距离',f(b.d,3));
    read('Ratio|比值',f(a.d/b.d,4)); read('Pass|通过',tr(pass?'Yes|是':'No|否'));
  });
  D('consensus', ({first,second,tolerance},p,read) => {
    const pts=[1.2,1.6,2.1,6.7,2.9,3.6,7.9,4.4,5,1.3,5.9,6.1,2.6,7.2];
    const m=(pts[second]-pts[first])/(second-first), b=pts[first]-m*first;
    const X=t=>37+31*t,Y=t=>192-21*t;
    const inlier=pts.map((v,i)=>abs(v-m*i-b)<=tolerance+1e-9), n=inlier.filter(Boolean).length;
    for (const d of [-tolerance,0,tolerance]) lineInBox(p,X(0),Y(b+d),31,-21*m,[23,9,434,183],d?p.faint:p.blue,2,d?'5 3':null);
    pts.forEach((v,i)=>{
      p.dot(X(i),Y(v),5,inlier[i]?p.blue:p.orange,p.paper,1);
      if (i===first||i===second) p.dot(X(i),Y(v),9,'none',p.ink);
      p.text(X(i),211,i,p.muted,13);
    });
    const prob=n*(n-1)/(14*13);
    read('Slope|斜率',f(m,3)); read('Consensus|一致集大小',n+' / 14');
    read('All-inlier pair|两点均为内点',pct(prob));
    read('99% trials|99% 所需次数',prob===1?1:ceil(Math.log(.01)/Math.log1p(-prob)));
  });

  // 08 · Camera models and image warps
  D('pinhole', ({x,z,focal},p,read) => {
    const u=320+focal*x/z, v=320*x/z, X=t=>21+32*t, Y=t=>107-72*t;
    p.line(21,107,295,107,p.faint,2,'4 3');
    p.line(X(focal/1000),Y(.32),X(focal/1000),Y(-.32),p.purple,5);
    p.line(X(0),Y(0),X(z),Y(x),p.blue);
    p.dot(X(0),Y(0),5,p.ink);
    p.dot(X(z),Y(x),6,p.blue);
    p.dot(X(focal/1000),Y((u-320)/1000),4,p.orange);
    p.rect(330,22,112,168,p.faint,3,.5);
    p.line(386,22,386,190,p.muted,1.5);
    p.line(330,106,442,106,p.muted,1.5,'4 3');
    if (u>=0&&u<640) p.dot(386,190-u*168/640,6,p.orange);
    else {
      const sign=u>320?-1:1;
      p.arrow(386,106+61*sign,386,106+81*sign,p.orange,3);
    }
    p.text(150,209,'Ray in plan view|俯视图中的光线',p.ink,15);
    p.text(386,209,'0 … 640 px',p.ink,14);
    read('X / Z',f(v/320,4)); read('Column u|列坐标 u',f(u,3)+' px');
    read('Scale|比例',f(focal/z,2)+' px/m'); read('In frame|画面内',tr(u>=0&&u<640?'Yes|是':'No|否'));
  });
  D('extrinsics', ({cx,cz,yaw},p,read) => {
    const s=sin(yaw*rad), c=cos(yaw*rad);
    const X=x=>145+27*x, Z=z=>164-27*z;
    const dx=2-cx, dz=4-cz, x=c*dx-s*dz, z=s*dx+c*dz;
    const front=z>1e-8, visible=front&&abs(x)<=z+1e-8;
    for (let u=-4;u<=4;u++) p.line(X(u),Z(-1.5),X(u),Z(5.5),p.faint,1);
    for (let v=-1;v<=5;v++) p.line(X(-4.5),Z(v),X(4.5),Z(v),p.faint,1);
    const [x0,z0]=[X(cx),Z(cz)];
    p.line(x0,z0,X(2),Z(4),p.muted,2,'4 4');
    for(const sign of [-1,1]) {
      const dx=s+sign*c,dz=-c+sign*s;
      const m=min(200,dx===0?200:dx>0?(289-x0)/dx:(4-x0)/dx,dz===0?200:dz>0?(213-z0)/dz:(7-z0)/dz);
      p.line(x0,z0,x0+abs(m)*dx,z0+abs(m)*dz,p.faint);
    }
    p.arrow(x0,z0,x0+s*21,z0-c*21,p.blue,3);
    p.arrow(x0,z0,x0+c*21,z0+s*21,p.orange,3);
    p.dot(x0,z0,4,p.ink);
    p.dot(X(2),Z(4),6,visible?p.green:p.purple,p.paper,1);
    key(p,302,53,p.blue,'Forward z|前向 z');
    key(p,302,92,p.orange,'Right x|右向 x');
    key(p,302,131,visible?p.green:p.purple,'Point (2, 4)|固定点 (2, 4)');
    p.text(375,176,'90° field|90° 视场',p.muted,15);
    read('Camera (x, z)|相机坐标 (x, z)',point([x,z],3)+' m');
    read('x / z',front?f(x/z,3):'—');
    read('Inside view|位于视场内',tr(visible?'Yes|是':'No|否'));
  });
  D('calibration', ({actual,guess,radius},p,read) => {
    const project = (x,y,k)=>{
      const s=radius/sqrt(2), v=s*(1+k*sq(s)*(x*x+y*y));
      return [123+108*v*x,110+108*v*y];
    };
    const coords=seq(7,i=>(i-3)/3);
    for(const a of coords) for(const [k,c] of [[actual,p.orange],[guess,p.blue]]) {
      for(const flip of [0,1]) p.curve(seq(51,i=>{
        const b=i/25-1;
        return flip?project(a,b,k):project(b,a,k);
      }),c,k===guess?1.5:2.8);
    }
    const error=k=>sqrt(mean(coords.flatMap(x=>coords.map(y=>
      sq(400*(k-actual)*(hypot(x,y)*radius/sqrt(2))**3)))));
    const g=p.chart('k','RMSE (px)',270,53,187,120), hi=max(error(-.25),error(.25));
    g.plot(t=>error(.5*t-.25)/hi,p.blue);
    p.dot(g.X(.5+2*guess),g.Y(error(guess)/hi),5,p.orange);
    key(p,30,207,p.orange,'Data|观测'); key(p,138,207,p.blue,'Fit|拟合');
    read('Reprojection RMS|重投影均方根误差',f(error(guess),4)+' px');
    read('Corner error|角点误差',f(400*abs(actual-guess)*radius**3,4)+' px');
    read('Coefficient error|系数差',f(guess-actual));
  });
  D('homography', ({perspective:q,shear:s,row},p,read) => {
    const warp=(x,y)=>[(x+s*y)/(1+q*y),y/(1+q*y)];
    const vp=q?[s/q,1/q]:null, X=x=>240+101*x, Y=y=>187-79*y;
    const pt=(x,y)=>[X(x),Y(y)], show=(x,y)=>pt(...warp(x,y));
    for(let j=0;j<=8;j++) {
      const u=j/8-.5, v=j/8;
      const a=show(u,0), b=show(u,1);
      if(j===0||j===8) lineInBox(p,...a,...sub(b,a),[12,5,456,188],p.muted,1,'4 4');
      p.line(...a,...b,p.blue,1.7);
      p.line(...show(-.5,v),...show(.5,v),j===row?p.orange:p.blue,j===row?4:1.7);
    }
    if(vp&&abs(X(vp[0])-240)<222&&Y(vp[1])>6&&Y(vp[1])<188) p.dot(...pt(...vp),5,p.green);
    p.text(240,211,'Grid coordinates|网格坐标',p.ink,15);
    read('Denominator|齐次分母',f(1+q*row/8,4));
    read('Row midpoint|行中点',point(warp(0,row/8),3));
    read('Vanishing point|消失点',vp?point(vp,3):tr('At infinity|无穷远'));
  });
  function interpolate(a,x,y,nearest=false) {
    // The classroom grid rounds exact half pixels upward. Compensate for the
    // last few bits lost when rotating a corner by 45 degrees.
    if(nearest) return at(a,round(x+1e-12),round(y+1e-12),false);
    const i=floor(x), j=floor(y), t=x-i, u=y-j;
    const row = k=>lerp(at(a,i,k,false),at(a,i+1,k,false),t);
    return lerp(row(j),row(j+1),u);
  }
  D('resample', ({angle,x,y},p,read) => {
    const c=cos(angle*rad),s=sin(angle*rad);
    const a=mat(32,32,(i,j)=>mod(floor(i/4)+floor(j/4),2)?200:40);
    a[15][15]=20; a[15][16]=100; a[16][15]=160; a[16][16]=240;
    const render=nearest=>mat(32,32,(u,v)=>interpolate(a,
      15+x+c*(u-16)+s*(v-16),15+y-s*(u-16)+c*(v-16),nearest));
    const b=render(true), d=render(false);
    gallery(p,[a,b,d],['Source|原图','Nearest|最近邻','Bilinear|双线性'],14,159);
    [15+x,16,16].forEach((u,i)=>p.dot(84+156*i+(u-15.5)*147/32,93.5+((i?16:15+y)-15.5)*147/32,3,'#ff8732','#111',1));
    read('Source (x, y)|源坐标 (x, y)',point([15+x,15+y]));
    read('Nearest|最近邻',b[16][16]); read('Bilinear|双线性',f(d[16][16],3));
    read('Mean difference|两图平均绝对差',f(mae(b,d)));
  });

  // 09 · Two-view geometry
  D('epipolar', ({row,slope,dx,error},p,read) => {
    const s=slope, offset=error/(1+s*s);
    const [x,y]=[-dx,row-dx*s+error];
    const lx=132,rx=380;
    for(const X of [lx,rx]) {
      p.rect(X-106,10,195,179,p.faint,3,.4);
      p.line(X,10,X,189,p.faint);
      p.line(X-106,100,X+89,100,p.faint);
    }
    p.dot(lx,100+row,5,p.blue);
    p.line(lx,100+row,rx,100+row,p.muted,1,'4 5');
    lineInBox(p,rx,100+row,1,s,[rx-106,10,195,179],p.blue,2.3);
    p.line(rx+x,100+y,rx+x+s*offset,100+y-offset,p.orange,3);
    p.dot(rx+x+s*offset,100+y-offset,4,p.blue);
    p.dot(rx+x,100+y,5,p.orange);
    p.text(lx,211,'First view|第一视图',p.ink,15);
    p.text(rx,211,'Second view|第二视图',p.ink,15);
    read('Predicted row|预测行号',f(row-dx*s)+' px');
    read('Candidate|候选点',point([x,y]));
    read('Line distance|点线距离',f(abs(error)/hypot(1,s),3)+' px');
  });
  D('disparity', ({baseline,focal,depth},p,read) => {
    const b=baseline/100,d=focal*b/depth;
    const z=175-depth*13;
    for (const sign of [-1,1]) {
      const x=115+sign*b*244, cx=sign===-1?289:410;
      p.line(x,175,115,z,p.blue);
      p.dot(x,175,5,p.ink);
      p.rect(cx-55,50,110,102,p.faint,2,.5);
      p.line(cx,50,cx,152,p.muted,1,'4 5');
      p.line(cx-55,101,cx+55,101,p.muted,1);
      p.dot(cx-sign*d*.16,101,5,p.orange);
      p.text(cx,177,sign===-1?'Left|左图':'Right|右图',p.ink,14);
    }
    p.dot(115,z,6,p.orange);
    p.line(115-b*244,189,115+b*244,189,p.muted,2);
    p.text(115,209,f(baseline)+' cm',p.ink,14);
    p.text(349,31,'Centred crops|中心区域',p.ink,15);
    read('Left column|左列坐标',f(320+d/2)+' px'); read('Right column|右列坐标',f(320-d/2)+' px');
    read('Disparity|视差',f(d,3)+' px'); read('Recovered Z|恢复深度',f(focal*b/d,3)+' m');
  });
  D('costs', ({x,radius:r,d},p,read) => {
    const left = seq(48,i=>i===18?242:[55,125,173,80][i%4]);
    const right = seq(48,i=>left[(i+4)%48]);
    const cost = j=>sum(seq(2*r+1,i=>abs(left[x+i-r]-right[mod(x-j+i-r,48)])));
    const scores=seq(9,cost), top=max(...scores), low=min(...scores);
    pixels(p,[left,right],24,14,432,56);
    for(const [i,y] of [[x,14],[x-d,42]]) {
      const start=mod(i-r,48), n=2*r+1, inRow=min(n,48-start);
      p.rect(24+9*start,y,9*inRow,28,'none',0,1,'#ff8f32',2);
      if (inRow<n) p.rect(24,y,9*(n-inRow),28,'none',0,1,'#ff8f32',2);
    }
    bars(p,scores,24,182,432,84,i=>i===d?p.orange:p.blue,top,seq(9,i=>i));
    scores.forEach((v,i)=>{if(v===low) p.dot(48+i*48,176-84*v/top,4,p.green);});
    read('Cost|绝对差之和',scores[d]); read('Minimum|最小代价',low);
    read('Best disparities|最优视差',list(scores.map((v,i)=>v===low?i:null).filter(i=>i!==null)));
  });
  D('occlusion', ({x,front,threshold},p,read) => {
    const left = i=>i>=20&&i<34?front:2, right = i=>left(i+front)===front?front:2;
    const X=i=>16+8*(i+.5), j=x-left(x), back=j+right(j);
    const shade=(v,i)=>v===front?[219,133,50]:[34+3*i,84+2*i,185];
    const a=seq(56,i=>shade(left(i),i)),b=seq(56,i=>shade(right(i),i+right(i)));
    pixels(p,[a],16,27,448,32);
    pixels(p,[b],16,148,448,32);
    for(let i=0;i<56;i++) if (left(i)!==right(i-left(i))) p.rect(16+8*i,19,8,5,p.orange);
    p.arrow(X(x),59,X(j),148,p.blue,3);
    p.arrow(X(j),148,X(back),59,p.orange,2);
    p.dot(X(x),43,4,'#fff','#111',1); p.dot(X(back),43,2,'#111');
    key(p,31,205,p.blue,'Left → right|左到右'); key(p,248,205,p.orange,'Right → left|右到左');
    read('Right column|右图列号',j); read('Return|返回列号',back);
    read('Error|误差',abs(back-x)+' px');
    read('Check|检验',tr(abs(back-x)<=threshold?'Pass|通过':'Fail|未通过'));
  });
  D('uncertainty', ({d,error:e,baseline},p,read) => {
    const k=600*baseline/100, z=k/d, upper=d>e?k/(d-e):null, lower=k/(d+e);
    const g=p.chart('Disparity (px)|视差 (px)','Depth (m)|深度 (m)');
    const scale=3*z, span=d*2+e;
    g.plot(t=>min(1,k/(max(.001,t*span)*scale)),p.blue);
    p.rect(g.X(max(0,d-e)/span),44,396*(min(d,e)+e)/span,132,p.orange,0,.18);
    p.line(g.X(0),g.Y(.333),g.X(d/span),g.Y(.333),p.muted,1,'5 4');
    p.dot(g.X(d/span),g.Y(1/3),5,p.orange);
    const high=min(1,upper===null?1:upper/scale);
    p.line(460,g.Y(lower/scale),460,g.Y(high),p.orange,4);
    if (upper===null || upper>scale+1e-10) p.arrow(460,51,460,30,p.orange,2.5);
    read('Estimate|深度估计',f(z,3)+' m');
    read('Near bound|近端界限',f(lower,3)+' m');
    read('Far bound|远端界限',upper!==null?f(upper,3)+' m':tr('Unbounded|无上界'));
    read('Linearised ±|线性近似 ±',f(z*e/d,3)+' m');
  });

  // 10 · Motion from synthetic frames and one-dimensional state estimation
  D('difference', ({shift,light,threshold},p,read) => {
    const frame=d=>mat(32,32,(x,y)=>x>=4+d&&x<14+d&&y>=9&&y<23?200:60);
    const a=frame(0), b=each(frame(shift),v=>v+light);
    const m=each(b,(v,x,y)=>Number(abs(v-a[y][x])>threshold));
    const truth=each(b,(v,x,y)=>Number(v-light!==a[y][x]));
    const tp=dot(m.flat(),truth.flat());
    gallery(p,[a,b,maskImage(m)],['First|第一帧','Second|第二帧','Change mask|变化掩膜'],12,167);
    read('True changes|实际变化',sum(truth.flat())); read('Detected|检出',sum(m.flat()));
    read('False alarms|误报',sum(m.flat())-tp); read('Misses|漏报',sum(truth.flat())-tp);
  });
  D('flow', ({angle,speed,tangent},p,read) => {
    const n=[cos(angle*rad),sin(angle*rad)], t=[-n[1],n[0]], v=add(scale(n,speed),scale(t,tangent));
    const image=mat(61,61,(x,y)=>127+90*Math.tanh(((x-30)*n[0]+(y-30)*n[1])/3));
    pixels(p,image,13,15,190,190);
    p.arrow(108,110,108+65*n[0],110+65*n[1],'#ff9b30',3);
    const pt=([x,y])=>[354+21*x,110+21*y];
    p.line(255,110,453,110,p.faint); p.line(354,11,354,209,p.faint);
    const foot=pt(scale(n,speed));
    lineInBox(p,...foot,...t,[254,10,200,200],p.muted,2,'5 4');
    p.arrow(354,110,...foot,p.orange,4);
    p.line(...foot,...pt(v),p.blue,2);
    p.dot(...pt(v),5,p.blue);
    read('Velocity (u, v)|速度 (u, v)',point(v,3)); read('Normal component|法向分量',f(dot(n,v),3));
    read('Speed|速率',f(hypot(...v),3));
  });
  D('lucas-kanade', ({angle,error},p,read) => {
    const c=cos(angle*rad),s=sin(angle*rad), second=c+s+error;
    const v=angle?1+error/s:null, lim=max(2.4,abs(v)*1.15);
    const X=t=>145+98*t/lim,Y=t=>110-98*t/lim;
    p.line(42,110,248,110,p.faint); p.line(145,8,145,212,p.faint);
    p.line(X(1),12,X(1),208,p.blue);
    lineInBox(p,X(c*second),Y(s*second),s,c,[47,12,196,196],p.orange);
    p.dot(X(1),Y(1),6,'none',p.muted,2);
    if(angle) p.dot(X(1),Y(v),4,p.ink);
    key(p,281,57,p.blue,'First constraint|第一个约束');
    key(p,281,99,p.orange,'Second constraint|第二个约束');
    key(p,281,141,p.muted,'True (1, 1)|真值 (1, 1)');
    p.text(357,181,'±'+f(lim,2)+' px',p.muted,14);
    read('det(GᵀG)',f(s*s,5));
    read('Estimate|估计值',angle?point([1,v],3):tr('No unique fit|非唯一解'));
    read('Error gain|误差放大倍数',angle?f(1/s,4):'—');
  });
  D('pyramid', ({shift,levels,radius},p,read) => {
    const rows = [];
    let est=0;
    for(let j=levels-1;j>=0;j--) {
      const factor=2**j, target=shift/factor, start=2*est;
      est=clamp(round(target),start-radius,start+radius);
      rows.push({factor,target,start,est});
    }
    const hi=max(shift+5,...rows.map(r=>r.start+radius)), X=t=>84+367*(t+radius)/(hi+radius);
    rows.forEach((r,i)=>{
      const y=20+159*(i+.5)/levels;
      p.text(39,y+5,'1 / '+r.factor,p.ink,14);
      p.line(84,y,451,y,p.faint);
      p.line(X(r.start-radius),y,X(r.start+radius),y,p.blue,8);
      p.dot(X(r.target),y,7,'none',p.orange,2.5);
      p.dot(X(r.est),y,3.5,p.ink);
    });
    key(p,26,205,p.blue,'Search|搜索区'); key(p,189,205,p.orange,'Truth|真值'); key(p,336,205,p.ink,'Fit|估计');
    read('Level estimates|各层估计',list(rows.map(r=>r.est)));
    read('Residual|残差',shift-est+' px'); read('Reach|最大可达位移',radius*(2**levels-1)+' px');
  });
  D('tracking', ({prior,noise,measured},p,read) => {
    const gain=prior*prior/(prior*prior+noise*noise), post=4+gain*(measured-4), sigma=prior*sqrt(1-gain);
    const X=t=>21+43.8*t;
    [[4,prior,p.blue],[measured,noise,p.orange],[post,sigma,p.green]].forEach(([u,s,c])=>{
      p.curve(seq(601,i=>[X(i/60),162-117*density(i/60-u,s)*sigma/s]),c,2.6);
      p.line(X(u),162,X(u),162-117*sigma/s,c,1.5,'4 4');
    });
    p.line(21,164,459,164,p.muted);
    seq(11,i=>p.text(X(i),185,i,p.muted,13));
    p.rect(X(post)-14,23,28,10,p.green,2);
    [-8,8].forEach(dx=>p.dot(X(post)+dx,36,4,p.ink));
    key(p,20,208,p.blue,'Prior|预测'); key(p,159,208,p.orange,'Measured|观测'); key(p,321,208,p.green,'Updated|更新');
    read('Gain|增益',f(gain,4)); read('Posterior mean|后验均值',f(post,4)+' m');
    read('Posterior σ|后验标准差',f(sigma,4)+' m');
  });

  // 11 · Learning compact models
  D('linear-score', ({w1,w2,bias},p,read) => {
    const data=[[2,4],[3,8],[5,7],[8,9],[7,2],[6,4],[9,1],[4,3]];
    const score=([x,y])=>(w1*x+w2*y+10*bias)/10;
    const classify=v=>score(v)>=0;
    const X=x=>53+18*x,Y=y=>192-18*y;
    pixels(p,mat(80,80,(x,y)=>classify([(x+.5)/8,10-(y+.5)/8])?[65,125,189]:[183,92,35]),53,12,180,180);
    if(w1||w2) {
      const d=w1*w1+w2*w2;
      lineInBox(p,X(-10*bias*w1/d),Y(-10*bias*w2/d),w2,w1,[53,12,180,180],'white',2);
    }
    data.forEach(([x,y],i)=>{
      p.dot(X(x),Y(y),6,i<4?'#f4ae68':'#a2ceff','#182233',1.5);
      const u=274+i%4*48,v=27+85*floor(i/4);
      p.rect(u,v,42,42,p.faint,2);
      p.rect(21+u-2*x,21+v-2*y,4*x,4*y,i<4?p.orange:p.blue);
      if(classify([x,y])!==(i>=4)) p.rect(u,v,42,42,'none',2,1,p.ink);
    });
    p.text(143,211,'Width →|宽度 →',p.ink,14);
    p.text(370,187,'Outlined = error|描边表示错误',p.muted,14);
    read('Classified wide|判成宽图形',data.filter(classify).length);
    read('Errors|错误数',data.filter((v,i)=>classify(v)!==(i>=4)).length);
    read('Last score|末项得分',f(score(data.at(-1)),4));
  });
  D('softmax', ({a,b,temp},p,read) => {
    const z=[a,b,0], probs=softmax(scale(z,1/temp));
    p.line(16,104,203,104,p.muted,1);
    z.forEach((v,i)=>p.rect(24+60*i,min(104,104-17*v),50,17*abs(v),p.muted,2));
    bars(p,probs,253,178,208,138,i=>i===0?p.orange:p.blue,1,['A','B','C']);
    p.text(109,21,'Scores|分数',p.ink,15);
    p.text(357,21,'Probability|概率',p.ink,15);
    ['A','B','C'].forEach((v,i)=>p.text(49+60*i,196,v,p.muted,13));
    read('p(A, B, C)',list(probs,4));
    read('Loss, A true|甲类为真时的损失',f(-Math.log(probs[0]),5));
    read('Top label|最高分类别','ABC'[best(probs)]);
  });
  D('descent', ({step,iterations,start},p,read) => {
    const loss=w=>7*sq(w-1)/3, values=[start];
    for(let i=0;i<iterations;i++){
      const w=values.at(-1);
      values.push(w-step*(14/3)*(w-1));
    }
    const span=max(2.2,...values.map(w=>abs(w-1)))*1.08;
    const g=p.chart('Weight|权重','Loss|损失');
    g.plot(t=>sq(2*t-1),p.blue);
    const pts=values.map(w=>[g.X(.5+(w-1)/(2*span)),g.Y(sq((w-1)/span))]);
    if(pts.length>1) p.curve(pts,p.muted,1.5);
    pts.forEach((pt,i)=>p.dot(...pt,i===0?6:4,i===iterations?p.orange:p.ink,p.paper,1));
    const w=values.at(-1);
    read('Final weight|最终权重',f(w,5)); read('Loss|损失',f(loss(w),5));
    read('Gradient|梯度',f(14/3*(w-1),4)); read('Error factor|误差乘数',f(1-step*14/3,4));
  });
  D('regularise', ({similarity:r,penalty:l,error:e},p,read) => {
    // Centred, unit-length features represented in an orthonormal contrast basis.
    const s=sqrt(1-r*r), D=sq(1+l)-r*r;
    const w1=D?(1+l-r*(r+s*e))/D:.5, w2=D?((1+l)*(r+s*e)-r)/D:.5;
    const x=w1+r*w2, y=s*w2;
    p.line(44,172,192,172,p.faint); p.line(44,172,44,23,p.faint);
    p.arrow(44,172,190,172,p.blue,3);
    p.arrow(44,172,44+146*r,172-146*s,p.orange,3);
    p.dot(190,172-146*e,5,p.ink);
    p.dot(44+146*x,172-146*y,5,p.green,p.paper);
    p.text(119,208,'Feature directions|特征方向',p.ink,14);
    p.line(240,110,457,110,p.muted,1);
    [w1,w2].forEach((w,i)=>{
      p.rect(264+i*100,min(110,110-w*50),60,abs(w)*50,i?p.orange:p.blue,2);
      p.text(294+i*100,204,'w'+(i?'₂':'₁'),p.ink,15);
    });
    read('Coefficients|回归系数',point([w1,w2],4));
    read('Residual norm|残差范数',f(hypot(x-1,y-e),5));
    read('Weight norm|权重范数',f(hypot(w1,w2),4));
    read('Rank|设计矩阵秩',r===1?1:2);
  });
  D('augment', ({flip,left,sync},p,read) => {
    const a=mat(32,20,(x,y)=>x>=3&&x<11&&y>=5&&y<15?211:38);
    const start=flip?21:3, label=sync?start-left:3, real=start-left;
    const b=mat(20,20,(x,y)=>a[y][flip?31-left-x:left+x]);
    const clip=s=>[clamp(s,0,20),clamp(s+8,0,20)];
    const [x0,x1]=clip(real), [u0,u1]=clip(label), both=max(0,min(x1,u1)-max(x0,u0));
    const union=x1-x0+u1-u0-both;
    pixels(p,a,15,34,256,160); pixels(p,b,299,34,160,160);
    p.rect(39,74,64,80,'none',0,1,p.orange,3);
    p.rect(15+8*(flip?12-left:left),34,160,160,'none',0,1,p.blue,3);
    if(u1-u0) p.rect(299+8*u0,74,(u1-u0)*8,80,'none',0,1,p.orange,3);
    p.text(143,23,'Crop in source|原图中的裁剪框',p.ink,14);
    p.text(379,23,'Label|变换后标注',p.ink,14);
    read('Object retained|目标保留比例',pct((x1-x0)/8));
    read('Label x interval|标注横向区间',u0===u1?'∅':'['+u0+', '+u1+')');
    read('IoU|交并比',union?f(both/union,3):'—');
  });

  // 12 · Convolutional networks
  D('conv-layer', ({stride:s,pad:p0,index},p,read) => {
    const a=mat(9,9,(x,y)=>(x>=3?5:1)+(y>4?2:0));
    const n=1+floor((9+2*p0-3)/s), u=index%n,v=floor(index/n);
    const k=[-1,0,1,-2,0,2,-1,0,1];
    const patch=(x,y)=>mat(3,3,(i,j)=>at(a,x*s+i-p0,y*s+j-p0,false));
    const b=mat(n,n,(x,y)=>1+dot(k,patch(x,y).flat()));
    const padded=mat(9+2*p0,9+2*p0,(x,y)=>at(a,x-p0,y-p0,false)), r=172/padded.length;
    grid(p,padded,15,12,r,t=>t?grey(26+30*t):p.faint);
    p.rect(15+u*s*r,12+v*s*r,3*r,3*r,'none',1,1,p.orange,3);
    const scale=172/n;
    grid(p,b,292,12,scale,t=>t<0?'#b05436':rgb(heat(t/21)));
    p.rect(292+u*scale,12+v*scale,scale,scale,'none',0,1,p.orange,3);
    grid(p,mat(3,3,(x,y)=>k[3*y+x]),201,71,26,()=>p.faint,t=>t);
    p.text(102,205,'Input|输入',p.ink,15); p.text(377,205,'Output|输出',p.ink,15);
    read('Output shape|输出尺寸',n+' × '+n);
    read('Parameters|参数量',10); read('At (x, y)|位置 (x, y)',point([u,v]));
    read('Score|得分',b[v][u]);
  });
  D('pool', ({shift,bias,mean:avg},p,read) => {
    const a=[-2,1,5,0,-2,3,2,-1], b=a.map((_,i)=>a[mod(i-shift,8)]+bias);
    const c=b.map(x=>max(0,x)), pool=x=>seq(4,i=>{
      const cell=x.slice(2*i,2*i+2);
      return avg?mean(cell):max(...cell);
    });
    const d=pool(c), base=pool(a.map(x=>max(0,x+bias)));
    [b,c,d].forEach((row,i)=>{
      const width=390/row.length, y=18+68*i;
      row.forEach((v,j)=>{
        p.rect(76+width*j,y,width-3,43,p.faint,2);
        p.rect(76+width*j,y+39,(width-3)*abs(v)/8,4,v<0?p.orange:p.blue,1);
        p.text(75+width*(j+.5),y+26,f(v),p.ink,16);
      });
    });
    ['Input|输入','ReLU','Pool|池化'].forEach((label,i)=>p.text(37,45+i*68,label,p.ink,14));
    read('Unshifted|未平移结果',list(base)); read('Shifted|平移后结果',list(d));
    read('L¹ change|一范数差',sum(sub(d,base).map(abs)));
  });
  D('receptive', ({stride,dilation,layers},p,read) => {
    const sets=[[0]], links=[];
    for(let j=layers;j>0;j--) {
      const jump=j===1?stride:1, gap=j===2?dilation:1, positions=new Set(), layer=[];
      for (const x of sets.at(-1)) for(const k of [-1,0,1]) {
        const pos=x*jump+k*gap;
        layer.push([x,pos]); positions.add(pos);
      }
      sets.push([...positions]); links.push(layer);
    }
    const input=sets.at(-1), extent=max(...input), dx=211/extent;
    const X=(a,j)=>240+dx*a*(j===layers?1:stride),Y=j=>25+159*j/layers;
    links.forEach((row,j)=>row.forEach(([a,b])=>p.line(X(a,j),Y(j),X(b,j+1),Y(j+1),p.faint,1.25)));
    seq(2*extent+1,i=>p.dot(X(i-extent,layers),Y(layers),min(3,dx*.4),p.muted));
    sets.forEach((row,j)=>row.forEach(x=>p.dot(X(x,j),Y(j),j===layers?min(5,.42*dx):5,j===layers?p.orange:p.blue)));
    p.text(240,211,'Input sites|输入位置',p.ink,14);
    read('Span|跨度',2*extent+1+' px'); read('Sampled|实际采样点',input.length);
    read('Gaps|空缺数',2*extent+1-input.length); read('Paths|路径数',3**layers);
  });
  D('residual', ({weight:w,depth:n},p,read) => {
    const a=seq(n+1,j=>w**j), b=seq(n+1,j=>(1+w)**j), top=max(...a.map(abs),...b.map(abs));
    const g=p.chart('Block|层号','Derivative|导数');
    p.line(42,g.Y(.5),438,g.Y(.5),p.muted,1);
    [a,b].forEach((arr,k)=>{
      const c=k?p.orange:p.blue;
      const pts=arr.map((v,j)=>[g.X(j/n),g.Y(.5+.47*v/top)]);
      p.curve(pts,c,2); pts.forEach(pt=>p.dot(...pt,3.2,c));
    });
    key(p,209,25,p.blue,'Plain|普通'); key(p,319,25,p.orange,'Residual|残差');
    const render=v=>v&&abs(v)<1e-5?v.toExponential(3):f(v,6);
    read('Plain derivative|普通网络导数',render(a[n]));
    read('Residual derivative|残差网络导数',render(b[n]));
    read('Axis range|纵轴范围','±'+f(top/.94,3));
  });
  D('upsample', ({stride:s,size:k,gap},p,read) => {
    const a=mat(5,5,(x,y)=>1+Number(gap&&x===2&&y===2));
    const n=4*s+k, b=mat(n,n,()=>0), counts=mat(n,n,()=>0);
    each(a,(v,x,y)=>{
      for(let j=0;j<k;j++)for(let i=0;i<k;i++){
        b[y*s+j][x*s+i]+=v; counts[y*s+j][x*s+i]++;
      }
    });
    const top=max(...b.flat()), out=each(b,v=>heat(v/top));
    const overlap=each(counts,v=>heat(v/top));
    gallery(p,[each(a,v=>92*v),overlap,out],['Input|输入','Overlap|重叠次数','Output|输出'],12,165);
    read('Output size|输出尺寸',n+' × '+n);
    read('Max overlap|最大重叠次数',max(...counts.flat()));
    read('Uncovered|未覆盖位置',counts.flat().filter(v=>!v).length);
    read('Peak response|峰值响应',top);
  });

  // 13 · Detection and segmentation
  const overlap = ([a,b,c,d],[e,f,g,h])=>max(0,min(c,g)-max(a,e))*max(0,min(d,h)-max(b,f));
  const area = ([x,y,u,v])=>(u-x)*(v-y);
  const iou = (a,b)=>overlap(a,b)/(area(a)+area(b)-overlap(a,b));
  D('boxes', ({dx,dy,width},p,read) => {
    const a=[-30,-20,30,20], b=[dx-width/2,dy-20,dx+width/2,dy+20];
    const X=x=>240+1.8*x,Y=y=>113+1.8*y;
    [a,b].forEach(([x,y,u,v],i)=>{
      const c=i?p.orange:p.blue;
      p.rect(X(x),Y(y),1.8*(u-x),1.8*(v-y),c,0,.18,c,2.5);
      p.dot(X(.5*(x+u)),Y(.5*(y+v)),4,c);
    });
    p.line(240,113,X(dx),Y(dy),p.muted,1.5,'4 3');
    p.text(23,28,'Truth|真值',p.blue,14,'start'); p.text(458,28,'Box|预测',p.orange,14,'end');
    read('Centre error|中心误差',f(hypot(dx,dy))+' px');
    read('Intersection|交集面积',overlap(a,b)+' px²');
    read('Union|并集面积',area(a)+area(b)-overlap(a,b)+' px²');
    read('IoU|交并比',f(iou(a,b),4));
  });
  D('suppression', ({threshold,score,distance},p,read) => {
    const boxes=[.9,score,.72].map((v,i)=>({name:'ABC'[i],v,b:[(i-1)*distance,0,(i-1)*distance+80,45]}));
    const ranked=[...boxes].sort((a,b)=>b.v-a.v),keep=[],removed=[];
    for(const x of ranked) {
      const hit=keep.find(k=>iou(k.b,x.b)>threshold+1e-10);
      if(hit) removed.push(hit.name+' → '+x.name); else keep.push(x);
    }
    for (const x of boxes) {
      const u=240+2*(x.b[0]-40), included=keep.includes(x);
      const index=boxes.indexOf(x), c=included?[p.blue,p.green,p.orange][index]:p.muted;
      p.rect(u,57,160,90,c,0,included?.07:0,c,2.5).setAttribute('stroke-dasharray',included?'none':'4 5');
      p.line(u+80,57,80+160*index,24,c,1.5);
      p.text(80+160*index,20,x.name+' · '+f(x.v),c,15);
      p.text(80+160*index,186,included?'Keep|保留':'Suppress|抑制',c,15);
    }
    read('Order|排序',ranked.map(b=>b.name).join(' → '));
    read('IoU AB',f(iou(boxes[0].b,boxes[1].b),4));
    read('IoU AC',f(iou(boxes[0].b,boxes[2].b),4));
    read('Suppression|抑制关系',removed.join(', ')||'—');
  });
  D('instances', ({distance,order,radius},p,read) => {
    const x0=18-floor(distance/2), x1=x0+distance;
    const a=mat(37,21,(x,y)=>Number(hypot(x-x0,y-10)<=radius));
    const b=mat(37,21,(x,y)=>Number(hypot(x-x1,y-10)<=radius));
    const m=each(a,(v,x,y)=>order?v?1:b[y][x]*2:b[y][x]?2:v);
    const semantic=each(m,v=>Number(v>0)), rgb=[[29,34,43],[64,150,216],[217,128,49]];
    gallery(p,[maskImage(semantic),each(m,v=>rgb[v])],['Class map|类别图','Visible instances|可见实例'],18,156);
    read('Components|连通分量数',regions(semantic,true).length);
    read('A visible|甲可见面积',m.flat().filter(v=>v===1).length);
    read('B visible|乙可见面积',m.flat().filter(v=>v===2).length);
    read('Hidden|被遮挡面积',dot(a.flat(),b.flat()));
  });
  D('mask-loss', ({count:n,hit:h,falsep:q},p,read) => {
    const a=mat(10,10,(x,y)=>Number(x+10*y<n)), b=each(a,v=>v?h:q);
    const loss=-(n*Math.log(h)+(100-n)*Math.log1p(-q))/100, dice=2*h*n/(sum(b.flat())+n);
    grid(p,a,34,12,18,v=>grey(25+198*v));
    grid(p,b,266,12,18,v=>grey(25+198*v));
    p.text(124,210,'Target|真值',p.ink,15); p.text(356,210,'Probability|概率',p.ink,15);
    read('Predicted mass|前景概率总和',f(sum(b.flat()),3));
    read('Cross-entropy|交叉熵',f(loss,4)); read('Soft Dice|软 Dice 系数',f(dice,4));
    read('Dice loss|Dice 损失',f(1-dice,4));
  });
  D('average-precision', ({threshold,rank,swap},p,read) => {
    // Each candidate overlaps only the one indicated ground truth.
    const rows=[['A',.85],['B',.6],['A',.73],['C',.4],['C',.8],['B',.92]];
    if(swap) [rows[1],rows[2]]=[rows[2],rows[1]];
    const used=new Set(), series=[], g=p.chart('Recall|召回率','Precision|精确率',260,40,189,136);
    let area=0;
    rows.forEach(([k,q],i)=>{
      const ok=q+1e-9>=threshold&&!used.has(k), active=i<rank, c=active?(ok?p.green:p.orange):p.muted;
      p.text(21,27+33*i,(i+1)+'   '+k+'    '+f(q,2),c,15,'start');
      p.text(146,27+33*i,active?ok?'Hit|命中':'False|误检':'—',c,14);
      if(ok) used.add(k);
      const y=used.size/(i+1), x=used.size/3;
      if(active) {
        if(ok) {
          area+=y/3;
          p.rect(g.X(x-1/3),g.Y(y),63,136*y,p.blue,0,.16);
        }
        series.push([x,y]);
      }
    });
    const pts=series.map(([x,y])=>[g.X(x),g.Y(y)]);
    if(pts.length>1) p.curve(pts,p.muted,1.8);
    pts.forEach((pt,i)=>p.dot(...pt,i+1===rank?5:3,i+1===rank?p.orange:p.blue));
    const [x,y]=series.at(-1);
    read('Precision|精确率',f(y,4)); read('Recall|召回率',f(x,4));
    read('AP so far|已累积平均精度',f(area,4));
  });

  // 14 · Patch tokens, attention and shared embedding spaces
  D('tokens', ({power,patch},p,read) => {
    const a=target(64,64), s=2**power, n=64/s, u=patch%n, v=floor(patch/n);
    const b=mat(s,s,(x,y)=>a[v*s+y][u*s+x]);
    pixels(p,a,15,12,192,192);
    for(let i=1;i<n;i++){
      p.line(15+3*s*i,12,15+3*s*i,204,'#555',.6);
      p.line(15,12+3*s*i,207,12+3*s*i,'#555',.6);
    }
    p.rect(15+3*s*u,12+3*s*v,3*s,3*s,'none',0,1,'#ff9122',2.5);
    pixels(p,b,283,10,131,131);
    pixels(p,[b.flat()],239,163,223,20);
    p.text(350,207,'Row-major order|逐行展平',p.ink,14);
    read('Patch length|图块向量长度',s*s);
    read('Tokens|词元数',n*n); read('Scores per head|每头分数个数',n**4);
    read('Patch mean|图块均值',f(mean(b.flat())));
  });
  D('attention-map', ({x,y,temp},p,read) => {
    const keys=[[1,0],[0,1],[-1,0],[0,-1]], values=[.2,.9,.45,.7];
    const z=keys.map(k=>dot(k,[x,y])/(sqrt(2)*temp)), weights=softmax(z);
    p.line(16,109,206,109,p.faint);
    p.line(111,14,111,204,p.faint);
    keys.forEach(([u,v],i)=>{
      p.dot(111+64*u,109-64*v,8+22*weights[i],grey(255*values[i]),p.blue,2);
      p.text(111+64*u,114-64*v,'ABCD'[i],values[i]>.5?'#111':'#fff',13);
    });
    p.arrow(111,109,111+30*x,109-30*y,p.orange,3);
    bars(p,weights,238,175,220,133,p.blue,1,['A','B','C','D']);
    p.text(348,23,'Weight|注意力权重',p.ink,15);
    read('Logits|打分',list(z,3)); read('Weights|权重',list(weights,3));
    read('Output|输出',f(dot(weights,values),4));
  });
  D('position', ({query,shift,strength},p,read) => {
    const a=[.1,.5,.8,.2,.95,.65,.35,.15], b=a.map((_,i)=>a[mod(i-shift,8)]);
    const scores=(arr,q,l)=>softmax(arr.map((v,i)=>2*arr[q]*v-l*abs(q-i)));
    const moved=mod(query+shift,8);
    const weights=[scores(a,query,strength),scores(b,moved,strength)];
    [a,b].forEach((arr,j)=>{
      const y=9+106*j;
      grid(p,[arr],28,y,53,v=>grey(255*v));
      p.rect(28+53*(j?moved:query),y,52,52,'none',1,1,'#f58124',3);
      bars(p,weights[j],28,y+93,424,34,p.blue,max(...weights.flat()));
    });
    read('Content only|仅内容',f(dot(scores(a,query,0),a),4));
    read('Before shift|平移前',f(dot(weights[0],a),4));
    read('After shift|平移后',f(dot(weights[1],b),4));
  });
  D('contrastive', ({positive,negative,temp},p,read) => {
    const t=positive*rad, s=negative*rad;
    const cosines=[cos(t),cos(s)], probs=softmax(scale(cosines,1/temp));
    p.dot(116,110,86,'none',p.faint);
    [0,t,-s].forEach((z,j)=>{
      const c=[p.ink,p.blue,p.orange][j];
      p.arrow(116,110,116+86*cos(z),110-86*sin(z),c,3.2);
    });
    bars(p,probs,246,175,213,121,i=>i?p.orange:p.blue,1,['Positive|正样本','Rival|竞争样本']);
    p.text(349,29,'Probability|概率',p.ink,15);
    read('Cosines|余弦相似度',list(cosines,4)); read('P(+) ',f(probs[0],5));
    read('Log loss|对数损失',f(-Math.log(probs[0]),6));
  });
  D('alignment', ({image,word,temp},p,read) => {
    const images=[image,65,130], words=[word,80,145];
    const sim=images.map(i=>words.map(t=>cos((i-t)*rad)));
    const pText=softmax(scale(sim[0],1/temp)), pImage=softmax(scale(sim.map(v=>v[0]),1/temp));
    const shade=v=>v>0?rgb([234-162*v,243-114*v,255-55*v]):rgb([245,239+140*v,232+170*v]);
    grid(p,sim,43,40,54,shade,v=>f(v,2),'#000');
    seq(3,i=>{
      p.text(70+54*i,25,'T'+i,p.ink,15);
      p.text(23,71+54*i,'I'+i,p.ink,15);
    });
    bars(p,pText,252,79,202,55,p.blue,1,['T0','T1','T2']);
    bars(p,pImage,252,178,202,55,p.orange,1,['I0','I1','I2']);
    read('Top text for I0|与 I0 最匹配的文本','T'+best(pText));
    read('Top image for T0|与 T0 最匹配的图像','I'+best(pImage));
    read('Paired row loss|配对行损失',f(-Math.log(pText[0]),4));
    read('Paired column loss|配对列损失',f(-Math.log(pImage[0]),4));
  });

  // 15 · Evaluation across independent scenes
  D('splits', ({views,fraction,seed},p,read) => {
    const rand=random(seed*3971), q=fraction/100;
    const independent=mat(10,views,()=>rand()<q);
    const grouped=seq(10,()=>rand()<q), overlap=seq(10,i=>new Set(independent.map(v=>v[i])).size===2);
    const shade=v=>v?p.orange:p.blue;
    grid(p,independent,17,36,21,shade);
    grid(p,mat(10,views,x=>grouped[x]),251,36,21,shade);
    overlap.forEach((v,i)=>{ if(v) p.line(17+21*i,30,37+21*i,30,p.ink,3); });
    p.text(122,19,'By image|按图像',p.ink,15); p.text(356,19,'By scene|按场景',p.ink,15);
    read('Shared scenes|共用场景',overlap.filter(Boolean).length+' → 0');
    read('Test views|测试视图数',independent.flat().filter(Boolean).length+' → '+views*grouped.filter(Boolean).length);
    read('P(shared), by image|按图共用概率',pct(1-q**views-(1-q)**views));
  });
  D('confusion', ({threshold:t,miss},p,read) => {
    const scores=[.92,.84,.78,.7,.65,.61,.54,.48,.41,.35,.23,.12], y=[1,1,0,1,1,0,1,0,1,0,0,0];
    const counts=[[0,0],[0,0]];
    scores.forEach((s,i)=>counts[1-y[i]][s>=t?0:1]++);
    const [[tp,fn],[fp,tn]]=counts;
    const X=s=>22+222*s;
    p.line(22,110,244,110,p.faint,2);
    scores.forEach((s,i)=>p.dot(X(s),y[i]?79:141,6,y[i]?p.blue:p.orange,p.paper,1));
    p.line(X(t),53,X(t),166,p.ink,2,'4 4');
    p.text(22,29,'0',p.muted,13); p.text(244,29,'1',p.muted,13);
    ['TP','FN','FP','TN'].forEach((v,i)=>{
      const x=288+83*(i%2), y=29+82*floor(i/2);
      p.rect(x,y,78,77,i===0||i===3?p.blue:p.orange,2,.15);
      p.text(x+39,y+22,v,p.muted,14); p.text(x+39,y+55,counts.flat()[i],p.ink,22);
    });
    key(p,25,199,p.blue,'Positive|正类'); key(p,154,199,p.orange,'Negative|负类');
    read('Precision|精确率',tp+fp?pct(tp/(tp+fp)):'—'); read('Recall|召回率',pct(tp/(tp+fn)));
    read('Correct|正确个数',tp+tn); read('Total cost|总代价',miss*fn+fp);
  });
  D('reliability', ({temp,bins},p,read) => {
    const n=[4,4,4,4,4,4,4,4,4,4], yes=[1,0,1,1,2,2,3,2,3,3];
    const buckets=seq(bins,()=>[]);
    for(let i=0;i<n.length;i++) {
      const base=(i+.5)/10, prob=1/(1+((1-base)/base)**(1/temp));
      seq(n[i],j=>buckets[floor(prob*bins)].push([prob,Number(j<yes[i])]));
    }
    let ece=0;
    const g=p.chart('Predicted|预测概率','Observed|实际频率',42,36,178,150);
    g.plot(v=>v,p.muted,1.5);
    for(const group of buckets.filter(v=>v.length)) {
      const x=mean(group.map(v=>v[0])),y=mean(group.map(v=>v[1]));
      p.line(g.X(x),g.Y(x),g.X(x),g.Y(y),p.orange,2);
      p.dot(g.X(x),g.Y(y),3+.34*group.length,p.blue,p.paper,1);
      ece+=group.length*abs(x-y)/40;
    }
    const sizes=buckets.map(g=>g.length);
    bars(p,sizes,265,186,190,135,p.blue);
    p.text(360,24,'Counts by bin|分组计数',p.ink,15);
    read('Occupied bins|非空组数',sizes.filter(Boolean).length); read('ECE',f(ece,5));
    read('Brier|布里尔评分',f(mean(buckets.flat().map(([x,y])=>sq(x-y))),5));
  });
  D('shift', ({fraction,bright,dim},p,read) => {
    const q=fraction/100, a=bright/100, b=dim/100;
    const values=[q*a,q*(1-a),(1-q)*b,(1-q)*(1-b)];
    p.rect(21,21,438,148,p.faint,2);
    p.rect(21,21,438*q,148,p.blue,2,.23);
    p.rect(21+438*q,21,438*(1-q),148,p.orange,2,.23);
    p.rect(21,169-148*a,438*q,148*a,p.blue);
    p.rect(21+438*q,169-148*b,438*(1-q),148*b,p.orange);
    p.line(21+438*q,20,21+438*q,170,p.paper,2);
    key(p,38,201,p.blue,'Bright, correct|明亮且正确');
    key(p,267,201,p.orange,'Dim, correct|昏暗且正确');
    read('Aggregate|总体准确率',pct(values[0]+values[2],2));
    read('Equal mix|等比例平均',pct((a+b)/2,2));
    read('Group gap|组间差距',f(bright-dim)+' '+tr('pp|百分点'));
  });
  D('bootstrap', ({count:n,gain,seed},p,read) => {
    const diff=[4,-3,6,-5,-1,7,-2,2,6,-2,-6,3].slice(0,n).map(d=>d+gain);
    const rand=random(seed*329), B=2000, stat=mean(diff);
    const boot=seq(B,()=>mean(seq(n,()=>diff[floor(n*rand())]))).sort((a,b)=>a-b);
    const lo=boot[49],hi=boot[1949], N=40;
    const left=min(0,min(...diff))-1,right=max(0,max(...diff))+1;
    const unit=x=>(x-left)/(right-left), X=x=>24+432*unit(x);
    const hist=seq(N,()=>0);
    for(const x of boot) ++hist[floor(N*unit(x))];
    bars(p,hist,24,164,432,119,p.blue);
    p.line(X(0),25,X(0),192,p.ink,2,'4 3');
    p.line(X(stat),23,X(stat),163,p.orange,2);
    p.line(X(lo),182,X(hi),182,p.orange,4);
    for(const x of [lo,hi]) p.dot(X(x),182,5,p.orange);
    p.text(240,210,'Mean difference (pp)|平均差值（百分点）',p.ink,14);
    read('Observed|观测差值',f(stat,3));
    read('95% interval|95% 区间','['+list([lo,hi],3)+']');
    read('Replicates ≤ 0|不大于零的重复比例',pct(boot.filter(x=>x<=0).length/B,2));
  });
})();
