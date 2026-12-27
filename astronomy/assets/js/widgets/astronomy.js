/* Astronomy & Astrophysics Atlas — the thirty observing experiments.
   The models use the same illustrative constants as the lessons. All angular
   functions use radians internally. The observer-facing angles use degrees. */
(function () {
  'use strict';
  const { MA } = window;
  const { sin, cos, tan, asin, acos, atan, exp, log10, sqrt, hypot, abs, max, min, PI } = Math;
  const tau = 2 * PI;
  const rad = PI / 180;
  const arc = rad / 3600;
  const ink = 'var(--ink)';
  const soft = 'var(--ink-2)';
  const grid = 'var(--rule)';
  const paper = 'var(--plot-bg)';
  const [blue, orange, green, purple] = [0, 1, 2, 3].map(MA.cfg.color);
  const gold = '#f5b337';
  const txt = (en, zh) => MA.zh ? zh : en;
  const fmt = (v, n = 4) => MA.fmt(abs(v) < 1e-13 ? 0 : v, n);
  const kv = (en, zh, v) => MA.ui.kv(txt(en, zh), v);
  const clamp = (x, a = -1, b = 1) => min(b, max(a, x));
  const seq = (start, end, n, f) => Array.from({length: n + 1}, (_, i) => f(start + (end - start) * i / n));
  const nice = (x) => {
    const p = 10 ** Math.floor(log10(x));
    return Math.ceil(x / p * 2) * p / 2;
  };
  // Drawing primitives operate in a 520 × 280 viewBox. Text is outside the
  // data rectangle, so axes remain readable at the extremes of a slider.
  class View {
    constructor(svg) { this.svg = svg; }
    add(tag, props) { this.svg.append(MA.el(tag, props)); }
    line(x1, y1, x2, y2, stroke = soft, width = 1.5, dash = '') {
      this.add('line', {x1, y1, x2, y2, stroke, 'stroke-width':width, 'stroke-dasharray':dash || null});
    }
    path(points, stroke = blue, width = 2.5, fill = 'none', dash = '', opacity = 1) {
      this.add('polyline', {points:points.map(p => p.join(',')).join(' '), fill, stroke, opacity,
        'stroke-width':width, 'stroke-linejoin':'round', 'stroke-linecap':'round', 'stroke-dasharray':dash || null});
    }
    dot(cx, cy, r = 5, fill = orange, stroke = paper, width = 1.5) {
      this.add('circle', {cx, cy, r, fill, stroke, 'stroke-width':width});
    }
    rect(x,y,width,height,fill,opacity=1,stroke='none') { this.add('rect',{x,y,width,height,fill,opacity,stroke}); }
    label(x, y, text, anchor='middle', fill=soft, size=15) {
      this.add('text',{x,y,text,fill,'text-anchor':anchor,'font-size':size,'font-weight':500});
    }
    // The optional box leaves space for an orbital view beside a chart.
    axes(x0,x1,y0,y1,xLabel,yLabel,box = [70,36,492,212], nx = 5, ny = 4) {
      const [l,t,r,b] = box;
      const x = v => l + (v - x0) * (r - l) / (x1 - x0);
      const y = v => b + (v - y0) * (t - b) / (y1 - y0);
      const ticks = (a, z, n) => MA.ticks(min(a,z), max(a,z), n).values;
      ticks(x0,x1,nx).forEach(v => {
        this.line(x(v),t,x(v),b,grid,1);
        this.label(x(v),b+28,fmt(v,4));
      });
      ticks(y0,y1,ny).forEach(v => {
        this.line(l,y(v),r,y(v),v===0 ? 'var(--axis)' : grid,1);
        this.label(l-9,y(v)+5,fmt(v,4),'end');
      });
      this.line(l,t,l,b,soft,1.2); this.line(l,b,r,b,soft,1.2);
      this.label(l,t-13,yLabel,'start',ink,16);
      this.label((l+r)/2,b+55,xLabel,'middle',ink,16);
      const point = (a,b) => [x(a),y(b)];
      const trace = (f,color=blue,width=2.6,dash='',n=320) => {
        // Split off-plot runs so they are never drawn over the axis titles.
        let run = [];
        const flush = () => { if (run.length > 1) this.path(run,color,width,'none',dash); run=[]; };
        seq(x0,x1,n,v => {
          const yy=y(f(v));
          if (yy >= t - 0.01 && yy <= b + 0.01) run.push([x(v),yy]); else flush();
        });
        flush();
      };
      const marker = (a,b,r=5,color=orange) => this.dot(x(a),y(b),r,color);
      const guide = (a,color=orange) => this.line(x(a),t,x(a),b,color,1.5,'4 4');
      return {x,y,point,trace,marker,guide};
    }
  }

  // Each slider is [key, English label, Chinese label, min, max, step, default, unit].
  // Reading back the actual range input also respects browser step rounding.
  function experiment(type, options, render, legend = []) {
    MA.widget(type, (stage,cfg) => {
      const title = cfg.title || document.querySelector('h1')?.textContent || type;
      MA.ui.title(stage, cfg.title);
      const svg = MA.el('svg', {viewBox:'0 0 520 280',role:'img','aria-label':title,style:{touchAction:'pan-y',background:paper}});
      stage.append(MA.el('div',{class:'w-plot'},svg));
      if (legend.length) MA.ui.legend(stage,legend.map(([color,en,zh]) => ({color,label:txt(en,zh)})));
      const bar = MA.ui.bar(stage);
      const output = MA.ui.info(stage);
      const plot = new View(svg);
      const controls = options.map(([key,en,zh,lo,hi,step,def,unit='']) => {
        const value = clamp(MA.cfg.num(cfg[key],def),lo,hi);
        const slider = MA.ui.slider(bar,{label:txt(en,zh),min:lo,max:hi,step,value,fmt:v=>fmt(v,6)+unit,onInput:draw});
        slider.el.style.flexBasis='278px';
        slider.el.style.maxWidth='100%';
        slider.input.style.minWidth='40px';
        slider.input.style.width='80px';
        slider.input.setAttribute('aria-label',txt(en,zh)+(unit ? ' ('+unit.trim()+')' : ''));
        return {key,slider,value};
      });
      function draw() {
        svg.replaceChildren();
        const settings = Object.fromEntries(controls.map(c => [c.key,c.slider.get()]));
        output.set(...render(plot,settings));
      }
      MA.ui.button(bar,{label:txt('Reset','重置'),onClick:()=>{
        controls.forEach(c=>c.slider.set(c.value)); draw();
      }});
      draw();
    });
  }

  // The local sky. Geometric horizon, no refraction, fixed declination.
  const altitude = (lat,dec,h) => asin(clamp(sin(rad*lat)*sin(rad*dec)+cos(rad*lat)*cos(rad*dec)*cos(h*15*rad)))/rad;
  const above = (lat,dec,limit) => 24*acos(clamp((sin(rad*limit)-sin(rad*lat)*sin(rad*dec))/(cos(rad*lat)*cos(rad*dec))))/PI;
  experiment('altitude', [
    ['latitude','Latitude','纬度',-85,85,1,35,'°'],
    ['declination','Declination','赤纬',-85,85,1,20,'°'],
    ['hour','Hour angle','时角',-12,12,0.1,3,' h']
  ],(g,{latitude,declination,hour})=>{
    const f = h=>altitude(latitude,declination,h);
    const p=g.axes(-12,12,-90,90,txt('Hour angle (sidereal h)','时角（小时）'),txt('Altitude (°)','高度（°）'));
    g.rect(p.x(-12),p.y(0),p.x(12)-p.x(-12),p.y(-90)-p.y(0),soft,0.08);
    g.line(p.x(-12),p.y(30),p.x(12),p.y(30),green,1.7,'6 4');
    p.trace(f); p.guide(hour); p.marker(hour,f(hour));
    return [kv('Altitude','高度',fmt(f(hour))+'°'),kv('Above 30°','高于30°',fmt(above(latitude,declination,30))+' h'),
      kv('Above horizon','地平线以上',fmt(above(latitude,declination,0))+' h')];
  },[[blue,'Star track','恒星轨迹'],[green,'30° roofline','30°屋顶线']]);

  experiment('moon',[['angle','Orbital angle','轨道转角',0,360,1,60,'°']],(g,{angle})=>{
    const a=angle*rad, x=121+83*cos(a), y=133-83*sin(a);
    const fraction=(1-cos(a))/2;
    g.dot(121,133,83,'none','var(--rule-2)');
    for (const h of [82,133,184]) g.path([[267,h],[222,h],[230,h-5],[222,h],[230,h+5]],gold,2);
    g.dot(121,133,15,blue,paper);
    g.label(121,169,txt('Earth','地球'));
    g.line(121,133,x,y,soft,1.3,'4 3');
    g.dot(x,y,10,'#2f374d',soft,0.6);
    g.path(seq(-PI/2,PI/2,64,t=>[x+10*cos(t),y+10*sin(t)]),'none',0,gold);
    g.label(245,55,txt('Sunlight','阳光'));
    // The terminator projects as half an ellipse with horizontal radius
    // |cos a| times the disc radius. Reverse the lit side after full Moon.
    g.dot(397,133,84,'#2f374d','var(--ink-3)',1);
    const side=angle<=180 ? 1 : -1;
    const half=(r,sign)=>seq(-PI/2,PI/2,128,t=>[397+side*r*83.5*cos(t),133+sign*83.5*sin(t)]);
    g.path([...half(1,1),...half(cos(a),-1)],'none',0,'#f8d99c');
    g.label(121,254,txt('Orbit from above','轨道俯视图'),'middle',ink,17);
    g.label(397,254,txt('From Earth','在地球上看'),'middle',ink,17);
    const phase = angle===0 || angle===360 ? txt('New Moon','朔') : angle===180 ? txt('Full Moon','望') :
      angle<180 ? txt('Waxing','渐盈') : txt('Waning','渐亏');
    return [phase,kv('Illuminated disc','亮区占比',fmt(100*fraction)+'%'),kv('Mean age','平均月龄',fmt(29.53*angle/360)+' d')];
  });

  experiment('daylight',[
    ['latitude','Latitude','纬度',-89,89,1,52,'°'],
    ['tilt','Sun declination','太阳赤纬',-23.4,23.4,0.1,23.4,'°']
  ],(g,{latitude,tilt})=>{
    const f=h=>altitude(latitude,tilt,h-12);
    const d=above(latitude,tilt,0);
    const p=g.axes(0,24,-90,90,txt('Local solar time (h)','地方真太阳时（小时）'),txt('Sun altitude (°)','太阳高度（°）'));
    g.rect(p.x(12-d/2),p.y(90),p.x(12+d/2)-p.x(12-d/2),p.y(-90)-p.y(90),gold,0.19);
    p.trace(f,orange); p.marker(12,f(12),7,gold);
    if (d>0 && d<24) { p.marker(12-d/2,0);p.marker(12+d/2,0); }
    return [kv('Daylight','白昼',fmt(d)+' h'),kv('Noon altitude','正午高度',fmt(f(12))+'°'),
      d===0 ? txt('Polar night','极夜') : d===24 ? txt('Polar day','极昼') : kv('Sunrise','日出',fmt(12-d/2)+' h')];
  });

  // Imaging. Plate scale is local, while the full field uses an arctangent.
  experiment('plate-scale',[
    ['focal','Focal length','焦距',250,3000,25,1000,' mm'],
    ['pitch','Pitch','像元间距',2,10,0.5,5,' µm'],
    ['width','Width','宽度',512,4096,256,2048,' px']
  ],(g,{focal,pitch,width})=>{
    const scale=pitch/1000/focal/arc;
    const field=2*atan(width*pitch/2000/focal)/rad*60;
    const factor=220/max(33,field);
    const size=field*factor;
    const moon=30*factor;
    g.dot(260,126,moon/2,gold,paper);
    g.rect(260-size/2,126-size/2,size,size,'none',1,blue);
    g.line(260-size/2,126-size/2,260+size/2,126-size/2,blue,3);
    g.line(260-size/2,126+size/2,260+size/2,126+size/2,blue,3);
    g.label(260,264,txt('30′ disc and square field','30′圆面和正方形视场'),'middle',ink,17);
    return [kv('Pixel scale','像元尺度',fmt(scale)+'″/px'),kv('Field width','视场宽度',fmt(field)+'′'),
      kv('Disc diameter','圆面直径',fmt(2000*focal*tan(rad/4)/pitch)+' px')];
  });

  // Airy intensity [2 J1(x)/x]^2. Simpson quadrature of the integral
  // representation of J1 remains stable even in the outer rings.
  function airy(u) {
    const x=PI*abs(u);
    if(x<1e-6) return 1;
    const n=96;
    let s=0;
    for(let k=1;k<n;k++){
      const a=PI*k/n;
      s+=(k%2 ? 4 : 2)*cos(a-x*sin(a));
    }
    return (2*s/(3*n*x))**2;  // endpoint contributions cancel
  }
  experiment('diffraction',[
    ['diameter','Aperture','口径',60,500,5,200,' mm'],
    ['wave','Wavelength','波长',400,900,5,550,' nm'],
    ['separation','Separation','角距离',0,3,0.05,0.7,'″']
  ],(g,{diameter,wave,separation})=>{
    const unit=wave*1e-6/diameter/arc;
    const lim=nice(separation/2+2.2*unit);
    const p=g.axes(-lim,lim,0,2.05,txt('Angle (arcsec)','角度（角秒）'),txt('Intensity (one peak = 1)','强度（单星峰值为1）'));
    const left=x=>airy((x+separation/2)/unit), right=x=>airy((x-separation/2)/unit);
    p.trace(left,purple,1.6,'5 3'); p.trace(right,orange,1.6,'5 3'); p.trace(x=>left(x)+right(x));
    return [kv('Rayleigh angle','瑞利角',fmt(unit*1.22)+'″'),kv('Separation / limit','间隔／极限',fmt(separation/(unit*1.22)))];
  },[[purple,'Star A','甲星'],[orange,'Star B','乙星'],[blue,'Sum','合计']]);

  experiment('exposure',[
    ['rate','Source','目标',1,80,1,4,' e⁻/s'], ['sky','Sky','天光',0,80,1,12,' e⁻/s'],
    ['time','Time','曝光时长',10,1200,10,120,' s'],['frames','Frames','张数',1,30,1,4]
  ],(g,{rate,sky,time,frames})=>{
    // Effective read noise over the entire extraction aperture is 10 e− per frame.
    const sn=(t,n)=>rate*t/sqrt((rate+sky)*t+100*n);
    const end=nice(1.25*time), high=nice(sn(end,1));
    const p=g.axes(0,end,0,high,txt('Integration time (s)','总曝光时间（秒）'),txt('Signal / noise','信噪比'));
    p.trace(t=>sn(t,1),green,2,'5 4'); p.trace(t=>sn(t,frames)); p.guide(time); p.marker(time,sn(time,frames));
    return [kv('Signal','信号',fmt(rate*time)+' e⁻'),kv('Noise','噪声',fmt(sqrt((rate+sky)*time+100*frames))+' e⁻'),
      kv('S/N','信噪比',fmt(sn(time,frames))),txt('Read noise per frame 10 e⁻','每张读出噪声为10 e⁻')];
  },[[blue,'Selected frame count','当前张数'],[green,'Single exposure','单次曝光']]);

  // Spectra and flux. Normalise in wavelength space, not frequency space.
  experiment('blackbody',[
    ['temperature','Temperature','温度',2000,15000,100,5800,' K'],['probe','Probe','取样波长',100,2000,5,550,' nm']
  ],(g,{temperature,probe})=>{
    const peak=2897772/temperature;
    const planck=w=>(peak/w)**5*Math.expm1(14387769/(peak*temperature))/Math.expm1(14387769/(w*temperature));
    const p=g.axes(0,2000,0,1.1,txt('Wavelength (nm)','波长（纳米）'),txt('Relative radiance per nm','每纳米的相对辐亮度'));
    g.rect(p.x(400),p.y(1.1),p.x(700)-p.x(400),p.y(0)-p.y(1.1),green,0.16);
    p.trace(w=>w===0?0:planck(w)); p.guide(probe); p.marker(probe,planck(probe)); p.marker(peak,1,5,blue);
    return [kv('Peak','峰值波长',fmt(peak)+' nm'),kv('Fraction of peak','与峰值之比',fmt(planck(probe))),
      txt('Shading marks 400–700 nm','色带标记400至700纳米')];
  });

  experiment('doppler',[
    ['velocity','Velocity','视向速度',-300,300,5,90,' km/s'],['sigma','Line σ','谱线宽度σ',0.02,0.22,0.01,0.08,' nm']
  ],(g,{velocity,sigma})=>{
    const rest=656.3, line=rest*(1+velocity/300000);
    const profile=(x,c)=>1-0.72*exp(-0.5*((x-c)/sigma)**2);
    const p=g.axes(655,657.6,0,1.1,txt('Wavelength (nm)','波长（纳米）'),txt('Continuum-normalised flux','连续谱归一化流量'));
    p.trace(x=>profile(x,rest),soft,1.8,'5 4'); p.trace(x=>profile(x,line));
    p.marker(line,profile(line,line));
    return [kv('Observed centre','观测中心波长',fmt(line,6)+' nm'),kv('Shift','位移',fmt(line-rest)+' nm'),
      velocity===0?txt('At rest','静止'):velocity>0?txt('Receding','远离'):txt('Approaching','接近')];
  },[[soft,'At rest','静止时'],[blue,'Observed','观测值']]);

  experiment('magnitudes',[
    ['first','Star A','甲星',0,10,0.1,5,' mag'],['second','Star B','乙星',0,10,0.1,6,' mag']
  ],(g,{first,second})=>{
    const a=10**(-0.4*first),b=10**(-0.4*second),ab=a+b;
    const mag=-2.5*log10(ab);
    const f=x=>337*x/ab;
    [[a,blue,'A'],[b,orange,'B'],[ab,purple,'A + B']].forEach(([v,color,name],i)=>{
      const y=55+i*75;
      g.label(78,y+6,name,'end',ink,17); g.rect(95,y-14,337,28,grid);
      g.rect(95,y-14,f(v),28,color);
      g.label(508,y+5,fmt(100*v/ab,3)+'%','end',ink);
    });
    g.label(260,258,txt('Fraction of total flux','总流量中的占比'),'middle',soft,17);
    return [kv('Flux A / B','甲乙流量比',fmt(a/b)),kv('Combined magnitude','合星等',fmt(mag,5)+' mag')];
  });

  // Orbital mechanics. Solve Kepler’s equation for eccentric anomaly in a
  // bounded elliptic orbit. Equal intervals on this path are equal times.
  function keplerPoint(f,e) {
    const m=tau*f;
    let E=m;
    for(let i=0;i<10;i++) E-=(E-e*sin(E)-m)/(1-e*cos(E));
    return [cos(E)-e,-sqrt(1-e*e)*sin(E)];
  }
  experiment('kepler',[
    ['axis','Semimajor axis','半长轴',0.5,8,0.1,1,' au'],['eccentricity','Eccentricity','偏心率',0,0.9,0.01,0.5],
    ['mass','Mass','总质量',0.5,4,0.1,1,' M☉'],['phase','Elapsed','已过周期',0,100,1,15,'%']
  ],(g,{axis,eccentricity:e,mass,phase})=>{
    const t=phase/100, scale=114;
    const focus=[260+scale*e,134];
    const pos=f=>{
      const [x,y]=keplerPoint(f,e);
      return [focus[0]+scale*x,focus[1]+scale*y];
    };
    g.path([focus,...seq(t,t+0.1,60,pos),focus],green,1.7,green,'',0.3);
    g.path(seq(0,1,480,pos),blue);
    for(let i=0;i<20;i++) g.dot(...pos(i/20),3.4,blue,paper,0.9);
    g.line(...focus,...pos(t),soft,1.5,'5 3');
    g.dot(...focus,9,gold); g.dot(...pos(t),6,orange);
    g.label(260,271,txt('20 equal time steps per orbit','每圈等分为20个时间间隔'));
    return [kv('Period','周期',fmt(sqrt(axis**3/mass))+' yr'),kv('Separation','间距',fmt(axis*hypot(...keplerPoint(t,e)))+' au'),
      txt('Fixed drawing scale in units of the semimajor axis','图以半长轴为长度单位')];
  },[[gold,'Focus','焦点'],[orange,'Orbiting body','绕行天体'],[green,'Next tenth of a period','下一个十分之一周期']]);

  // Overlap of two circular discs divided by the area of the unit stellar disc.
  function covered(z,k) {
    if(z>=1+k) return 0;
    if(z<=1-k) return k*k;
    const a=acos(clamp((z*z+1-k*k)/(2*z)));
    const b=acos(clamp((z*z+k*k-1)/(2*z*k)));
    return (a+k*k*b-z*sin(a))/PI;
  }
  experiment('transit',[
    ['radius','Radius ratio','半径比',0.03,0.35,0.01,0.1],
    ['impact','Impact b','冲击参数',0,1.4,0.01,0.45],['position','Position x','位置',-1.5,1.5,0.01,-0.4]
  ],(g,{radius:k,impact:b,position:x})=>{
    const f=u=>100*(1-covered(hypot(b,u),k));
    g.dot(100,138,51,gold,paper);
    g.line(21,138-b*51,179,138-b*51,soft,1.5,'5 4');
    g.dot(100+x*51,138-b*51,51*k,'#293451',paper,0.5);
    g.label(100,221,txt('Sky view','天球投影'));
    const p=g.axes(-1.5,1.5,100-118*k*k,100+12*k*k,txt('x (stellar radii)','位置（恒星半径）'),txt('Flux (%)','流量（%）'),[262,36,496,212],4,4);
    p.trace(f); p.guide(x); p.marker(x,f(x));
    return [kv('Depth now','此刻深度',fmt(100-f(x))+'%'),kv('Maximum depth','最大深度',fmt(100-f(0))+'%'),
      b>=1+k ? txt('No transit','没有凌星') : b>1-k ? txt('Grazing transit','擦边凌星') : txt('Fully inside at midpoint','中点时完全进入星面')];
  });

  experiment('wobble',[
    ['planet','Planet mass','行星质量',0.1,5,0.1,1,' M♃'],['period','Period','周期',1,730,1,365,' d'],
    ['inclination','Inclination','倾角',0,90,1,60,'°']
  ],(g,{planet,period,inclination})=>{
    const k=28.4*planet*(365/period)**(1/3);
    const projection=sin(rad*inclination), lim=nice(k);
    const p=g.axes(0,period,-lim,lim,txt('Time (d)','时间（天）'),txt('Star velocity (m/s)','恒星视向速度（米每秒）'));
    const f=t=>k*sin(tau*t/period);
    p.trace(f,soft,1.6,'6 4'); p.trace(t=>projection*f(t)); p.marker(period/4,k*projection);
    return [kv('Semi-amplitude','半振幅',fmt(k*projection)+' m/s'),kv('Minimum mass','质量下限',fmt(planet*projection)+' M♃'),
      txt('Sun-mass star, circular orbit','太阳质量恒星，圆轨道')];
  },[[soft,'Edge-on','侧视'],[blue,'Selected tilt','当前倾角']]);

  // The distance ladder. Drift plus a single annual parallax component.
  experiment('parallax',[
    ['distance','Distance','距离',5,200,1,25,' pc'],['motion','Drift','自行',-60,60,1,15,' mas/yr'],['month','Elapsed','月数',0,24,0.5,8,' mo']
  ],(g,{distance,motion,month})=>{
    const a=1000/distance, drift=m=>m*motion/12, f=m=>drift(m)+a*cos(tau*m/12);
    const lim=nice(a*1.1);
    const p=g.axes(0,24,min(0,2*motion)-lim,max(0,2*motion)+lim,txt('Time (months)','时间（月）'),txt('Position (mas)','位置（毫角秒）'));
    p.trace(drift,soft,1.6,'6 4'); p.trace(f); p.guide(month); p.marker(month,f(month));
    return [kv('Parallax','视差',fmt(a)+' mas'),kv('Position','位置',fmt(f(month))+' mas'),
      kv('After drift removal','扣除自行后',fmt(f(month)-drift(month))+' mas')];
  },[[soft,'Proper motion alone','仅有自行'],[blue,'Motion and parallax','自行与视差叠加']]);

  experiment('modulus',[
    ['apparent','Apparent m','视星等',5,25,0.1,14,' mag'],['absolute','Absolute M','绝对星等',-6,10,0.1,4,' mag'],
    ['extinction','Extinction','消光',0,5,0.1,0,' mag']
  ],(g,{apparent:m,absolute:M,extinction:A})=>{
    const mu=m-M-A, x=1+mu/5;
    const low=Math.floor(x)-1, high=low+3;
    const p=g.axes(low,high,M-5+5*low-1,M-5+5*high+6,txt('log₁₀ (distance / pc)','距离（秒差距）的常用对数'),txt('Apparent magnitude','视星等'));
    p.trace(v=>M-5+5*v,soft,1.6,'6 4'); p.trace(v=>M-5+5*v+A); p.guide(x);
    g.line(p.x(x),p.y(m),p.x(x+A/5),p.y(m),orange,2);
    p.marker(x+A/5,m,5,soft); p.marker(x,m);
    return [kv('True modulus','真距离模数',fmt(mu)+' mag'),kv('Distance','距离',fmt(10**x)+' pc'),
      kv('Ignoring dust','忽略尘埃',fmt(10**(x+A/5))+' pc')];
  },[[soft,'Clear sightline','无消光'],[blue,'With dust','含尘埃']]);

  experiment('cepheids',[
    ['period','Trial period','试探周期',4,20,0.1,8,' d'], ['span','Span','时长',15,100,1,40,' d']
  ],(g,{period,span})=>{
    const p=g.axes(0,1,16.75,15.25,txt('Phase within trial period','试探周期内的相位'),txt('Apparent magnitude (mag)','视星等'));
    // A deterministic synthetic time series. A repeatable offset in the
    // observing cadence keeps the trial-period comparison fair.
    const brightness=t=>16-0.45*cos(tau*t/10)-0.13*sin(2*tau*t/10);
    for(let i=0;i<=span;i++) {
      const t=i+0.17*sin(i*1.3);
      if(t>span) break;
      p.marker((t/period)%1,brightness(t),4.7,t<span/2?blue:orange);
    }
    const M=-4-3*log10(period/10);
    return [kv('Trial absolute magnitude','试算绝对星等',fmt(M)+' mag'),
      kv('Trial distance for m = 16','取视星等16所得距离',fmt(10**((16-M)/5-2))+' kpc'),
      txt('Illustrative calibration. Check the fold first.','采用示例定标，请先检查相位折叠。')];
  },[[blue,'First half of run','前半段观测'],[orange,'Second half','后半段观测']]);

  // Stellar structure. The temperature axis conventionally decreases rightwards.
  experiment('hr',[
    ['temperature','Temperature','温度',2800,30000,100,5800,' K'],
    ['logradius','log₁₀ R/R☉','半径对数',-2,2,0.05,0]
  ],(g,{temperature,logradius})=>{
    const lum=(t,r)=>2*r+4*log10(t/5800);
    const p=g.axes(31000,2000,-5.5,7.2,txt('Temperature (K)','有效温度（开尔文）'),txt('log₁₀ (L / L☉)','光度的常用对数（太阳单位）'));
    for(const r of [-2,-1,0,1,2]) {
      p.trace(t=>lum(t,r),soft,1.3,'4 4');
      g.label(p.x(22000),p.y(lum(22000,r))-6,fmt(10**r)+' R☉','start');
    }
    p.trace(t=>lum(t,logradius)); p.marker(temperature,lum(temperature,logradius),7,orange);
    return [kv('Radius','半径',fmt(10**logradius)+' R☉'),kv('Luminosity','光度',fmt(10**lum(temperature,logradius))+' L☉'),
      txt('Reference temperature 5800 K','参考温度为5800 K')];
  });

  experiment('binaries',[
    ['axis','Separation','间距',1,10,0.1,4,' au'],['period','Period','周期',1,20,0.5,4,' yr'],
    ['ratio','Mass B / A','质量比乙／甲',0.1,2,0.05,0.5],
    ['phase','Phase','相位角',0,360,1,35,'°']
  ],(g,{axis,period,ratio,phase})=>{
    const total=axis**3/period**2, angle=phase*rad;
    const a=axis*ratio/(1+ratio), b=axis/(1+ratio);
    const scale=110/max(a,b);
    const position=r=>[260+scale*r*cos(angle),132-scale*r*sin(angle)];
    g.dot(260,132,a*scale,'none',blue,1.8); g.dot(260,132,b*scale,'none',orange,1.8);
    g.line(...position(-a),...position(b),soft,1.6,'4 3');
    g.dot(...position(-a),9,blue); g.dot(...position(b),9,orange);
    g.line(252,132,268,132,ink,2.5); g.line(260,124,260,140,ink,2.5);
    g.label(260,267,txt('Face-on orbit · cross marks the barycentre','正视轨道，十字标出质心'));
    return [kv('Mass A','甲星质量',fmt(total/(1+ratio))+' M☉'),kv('Mass B','乙星质量',fmt(total*ratio/(1+ratio))+' M☉'),
      kv('Orbit A','甲星轨道半径',fmt(a)+' au'),kv('Orbit B','乙星轨道半径',fmt(b)+' au')];
  },[[blue,'Star A','甲星'],[orange,'Star B','乙星']]);

  experiment('lifetimes',[
    ['age','Cluster age','星团年龄',0.5,13,0.1,2,' Gyr'], ['slope','Exponent','指数',3,4.5,0.1,3.5]
  ],(g,{age,slope})=>{
    const turn=(10/age)**(1/(slope-1));
    const p=g.axes(0.5,5,0,15,txt('Initial mass (M☉)','初始质量（太阳质量）'),txt('Main-sequence lifetime (Gyr)','主序寿命（十亿年）'));
    g.rect(p.x(0.5),p.y(15),p.x(turn)-p.x(0.5),p.y(0)-p.y(15),green,0.13);
    const lifetime=m=>10*m**(1-slope);
    p.trace(lifetime); g.line(p.x(0.5),p.y(age),p.x(5),p.y(age),orange,2);
    p.guide(turn); p.marker(turn,age);
    for(let i=0;i<28;i++){
      const m=0.6+i*0.16;
      p.marker(m,0.18,3,m<=turn?green:soft);
    }
    return [kv('Turnoff mass','转折质量',fmt(turn)+' M☉'),kv('Turnoff luminosity','转折光度',fmt(turn**slope)+' L☉'),
      txt('Shading marks stars still on the main sequence.','色带表示仍处于主序阶段的恒星。')];
  },[[blue,'Lifetime','寿命'],[orange,'Cluster age','星团年龄']]);

  // Stellar remnants. Schwarzschild redshift applies only to a stationary
  // emitter in the exterior of a nonrotating, spherically symmetric object.
  experiment('compactness',[
    ['mass','Mass','质量',0.5,10,0.1,1.4,' M☉'],['radius','Radius','半径',3,60,0.1,12,' km']
  ],(g,{mass,radius})=>{
    const rs=2.953*mass, scale=109/max(rs,radius);
    g.dot(260,133,radius*scale,'none',blue,2.5);
    g.dot(260,133,rs*scale,'none',orange,2.5);
    g.line(260,133,260+radius*scale,133,blue,2);
    g.line(260,133,260,133-rs*scale,orange,2);
    g.label(260,267,txt('Length comparison · circles share a scale','长度对比，两个圆使用同一比例尺'));
    return [kv('Schwarzschild radius','史瓦西半径',fmt(rs)+' km'),kv('rₛ / R','半径比',fmt(rs/radius)),
      radius>rs ? kv('Surface redshift','表面红移',fmt(1/sqrt(1-rs/radius)-1)) :
        txt('No stationary surface at or below this radius.','史瓦西半径处及以内无法保持表面静止。')];
  },[[blue,'Trial surface','试设表面'],[orange,'Schwarzschild radius','史瓦西半径']]);

  experiment('pulsars',[
    ['offset','Period error','周期误差',-2,2,0.1,1,' µs'],['drift','Period derivative','周期变化率',0,5,0.1,2,' ×10⁻¹²'],
    ['days','Span','观测时长',5,60,1,20,' d']
  ],(g,{offset,drift,days})=>{
    const linear=d=>86400*d*offset*1e-6;
    const f=d=>linear(d)+0.5*drift*1e-12*(86400*d)**2;
    const lo=min(linear(days),0), hi=max(f(days),0);
    const margin=max(0.1,0.1*(hi-lo));
    const p=g.axes(0,days,lo-margin,hi+margin,txt('Elapsed time (d)','经过时间（天）'),txt('Arrival residual (s)','到达时间残差（秒）'));
    p.trace(linear,soft,1.6,'5 3'); p.trace(f); p.marker(days,f(days));
    return [kv('Model period','模型周期','1 s'),kv('Final delay','末次延迟',fmt(f(days))+' s'),
      kv('Spin-down part','自转减慢贡献',fmt(f(days)-linear(days))+' s')];
  },[[soft,'Period offset alone','仅有周期误差'],[blue,'Offset and drift','周期误差与变化率']]);

  experiment('chirp',[
    ['mass','Chirp mass','啁啾质量',1,15,0.1,8,' M☉'],['frequency','Frequency','频率',20,60,1,40,' Hz']
  ],(g,{mass,frequency})=>{
    // Leading order, circular, no spins. Stop at the supplied frequency.
    const rate=m=>96/5*PI**(8/3)*(4.92549e-6*m)**(5/3)*frequency**(11/3);
    const scale=m=>3*frequency/(8*rate(m));
    const f=(t,m)=>frequency*(1-t/scale(m))**(-3/8);
    const p=g.axes(-nice(5*scale(8)),0,0,nice(1.02*frequency),txt('Time relative to sample (s)','相对取样时刻的时间（秒）'),txt('Wave frequency (Hz)','引力波频率（赫兹）'));
    p.trace(t=>f(t,8),soft,1.7,'6 4'); p.trace(t=>f(t,mass)); p.marker(0,frequency);
    return [kv('Sweep rate','扫频速率',fmt(rate(mass))+' Hz/s'),kv('Leading-order time scale','最低阶时间尺度',fmt(scale(mass))+' s')];
  },[[soft,'8 M☉ reference','8倍太阳质量参考曲线'],[blue,'Trial chirp mass','试设啁啾质量']]);

  // Dust screens, galaxy dynamics and light deflection.
  experiment('dust',[
    ['extinction','V extinction','V波段消光',0,5,0.05,1.55,' mag'],['ratio','Rᵥ','总选择消光比',2,5.5,0.1,3.1]
  ],(g,{extinction:A,ratio:R})=>{
    const excess=A/R;
    [[A+excess,'B',blue],[A,'V',green]].forEach(([mag,band,color],i)=>{
      const y=72+i*102, t=10**(-0.4*mag);
      g.label(39,y+7,band,'end',ink,19);
      g.rect(55,y-17,340,34,grid); g.rect(55,y-17,340*t,34,color);
      g.label(498,y+6,fmt(100*t)+'%','end',ink,17);
    });
    g.label(260,249,txt('Flux transmitted relative to each original band','透射流量占各波段原流量的百分比'),'middle',soft,17);
    return [kv('B extinction','B波段消光',fmt(A+excess)+' mag'),kv('Colour excess','色余',fmt(excess)+' mag')];
  });

  experiment('rotation',[
    ['radius','Radius','轨道半径',1,30,0.5,15,' kpc'],['halo','Halo speed','晕速度',0,250,5,180,' km/s']
  ],(g,{radius,halo})=>{
    const G=4.301e-6; // kpc (km/s)^2 per solar mass
    const central=r=>sqrt(G*5e10*r*r/(r*r+4)**1.5);
    const extended=r=>halo*r/hypot(r,4);
    const total=r=>hypot(central(r),extended(r));
    const p=g.axes(0,30,0,320,txt('Radius (kpc)','半径（千秒差距）'),txt('Circular speed (km/s)','圆周速度（千米每秒）'));
    p.trace(central,orange,1.8,'6 4'); p.trace(extended,green,1.8,'4 4'); p.trace(total);
    p.guide(radius); p.marker(radius,total(radius));
    return [kv('Speed','速度',fmt(total(radius))+' km/s'),kv('Enclosed mass','半径以内的质量',fmt(radius*total(radius)**2/G)+' M☉')];
  },[[orange,'Central component','中心成分'],[green,'Halo','晕'],[blue,'Total','合计']]);

  experiment('lensing',[
    ['mass','Mass','质量',0.1,5,0.1,1,' ×10¹¹ M☉'],['offset','Source offset','源偏角',-2,2,0.01,0.4,'″']
  ],(g,{mass,offset:u})=>{
    // D_ls / (D_l D_s) = 0.5 Gpc^-1. Distances are angular-diameter distances.
    const theta=sqrt(5906*1e11*mass*0.5/3.08568e25)/arc;
    const pos=(u+hypot(u,2*theta))/2, neg=(u-hypot(u,2*theta))/2;
    const scale=81;
    g.line(22,129,498,129,grid);
    for(let a=-2;a<=2;a++) {
      g.line(260+scale*a,124,260+scale*a,134,soft,1);
      g.label(260+scale*a,270,fmt(a)+'″');
    }
    g.dot(260,129,theta*scale,'none',u===0?blue:'var(--rule-2)',u===0?5:1.5);
    g.dot(260,129,7,soft);
    g.dot(260+scale*u,129,5,orange);
    if (u!==0) for(const a of [pos,neg]) g.dot(260+scale*a,129,6,blue);
    return [kv('Einstein radius','爱因斯坦半径',fmt(theta)+'″'),
      u===0?txt('Complete ring for perfect alignment','完全对准时成完整的环'):
        kv('Images','像的位置',fmt(neg)+'″, '+fmt(pos)+'″'),txt('Dₗₛ / (Dₗ Dₛ) = 0.5 Gpc⁻¹','距离因子为0.5 Gpc⁻¹')];
  },[[soft,'Lens','透镜'],[orange,'Unlensed source','未偏折的源'],[blue,'Image','像']]);

  // Cosmological redshift, a synthetic nearby sample and a flat expansion model.
  experiment('redshift',[['redshift','Redshift z','红移',0,4,0.01,1]],(g,{redshift:z})=>{
    const rest=[434.0,486.1,656.3];
    const x=w=>45+440*(w-350)/3100;
    [1,1+z].forEach((factor,k)=>{
      const y=57+k*104;
      g.label(45,y-16,k?txt('Observed','观测波长'):txt('Laboratory','实验室波长'),'start',ink,17);
      g.rect(45,y,440,24,grid);
      rest.forEach((w,i)=>{
        g.rect(x(w*factor)-2,y,4,24,[purple,blue,orange][i]);
        if(!k) g.line(x(w),y+24,x(w*(1+z)),y+77,[purple,blue,orange][i],1.7,'5 4');
      });
    });
    g.line(45,207,485,207,soft);
    for(let v=500;v<=3000;v+=500) {
      g.line(x(v),207,x(v),214,soft);
      g.label(x(v),234,v);
    }
    g.label(260,264,txt('Wavelength (nm)','波长（纳米）'),'middle',ink,16);
    return [kv('Scale at emission','发射时标度因子',fmt(1/(1+z))),
      kv('Observed lines','观测谱线',rest.map(w=>fmt(w*(1+z),5)).join(MA.zh?'、':', ')+' nm')];
  });

  experiment('hubble',[
    ['slope','Trial H₀','试探膨胀率',40,100,0.5,65],['bias','Distance bias','距离偏差',-25,25,1,0,'%']
  ],(g,{slope,bias})=>{
    const data=[[10,850],[20,1250],[30,2300],[40,2650],[50,3530]].map(([d,v])=>[d*(1+bias/100),v]);
    const fit=data.reduce((s,[d,v])=>s+d*v,0)/data.reduce((s,[d])=>s+d*d,0);
    const rms=sqrt(data.reduce((s,[d,v])=>s+(v-slope*d)**2,0)/data.length);
    const p=g.axes(0,65,0,4800,txt('Inferred distance (Mpc)','推断距离（兆秒差距）'),txt('Recession estimate (km/s)','估算退行速度（千米每秒）'));
    p.trace(d=>fit*d,soft,1.6,'5 3'); p.trace(d=>slope*d);
    data.forEach(([d,v])=>{
      g.line(p.x(d),p.y(v),p.x(d),p.y(min(4800,slope*d)),orange,1.8);
      p.marker(d,v);
    });
    return [kv('Best fit','最佳拟合',fmt(fit)+' km/s/Mpc'),kv('Trial RMS','试探值的均方根残差',fmt(rms)+' km/s')];
  },[[soft,'Best fit','最佳拟合'],[blue,'Trial slope','试探斜率'],[orange,'Synthetic galaxies','模拟星系']]);

  experiment('lookback',[
    ['redshift','Redshift z','红移',0,6,0.05,2],['matter','Ωₘ','物质密度参数',0.1,1,0.01,0.3]
  ],(g,{redshift:z,matter})=>{
    // Integrate in dz with fixed 0.005 steps. All curves use Gpc: the
    // lookback time curve is c times the time interval, in the same units.
    const p=g.axes(0,6,0,13,txt('Redshift z','红移'),txt('Distance (Gpc)','距离（吉秒差距）'));
    const dc=[],da=[],ct=[];
    let D=0,C=0,result;
    for(let i=0;i<=1200;i++){
      const x=i/200;
      if(i){
        const a=1+x-0.0025;
        const d=4.28275*0.005/sqrt(matter*a**3+1-matter);
        D+=d; C+=d/a;
      }
      if(i%4===0) {
        dc.push(p.point(x,D)); da.push(p.point(x,D/(1+x))); ct.push(p.point(x,C));
      }
      if(i===Math.round(z*200)) result=[D,D/(1+x),C];
    }
    g.path(dc,blue); g.path(da,green); g.path(ct,purple);
    p.guide(z); result.forEach((v,i)=>p.marker(z,v,4.5,[blue,green,purple][i]));
    return [kv('Comoving','共动距离',fmt(result[0])+' Gpc'),kv('Angular diameter','角直径距离',fmt(result[1])+' Gpc'),
      kv('Lookback','回望时间',fmt(result[2]*3.26156)+' Gyr'),txt('H₀ = 70 km/s/Mpc','H₀取70 km/s/Mpc')];
  },[[blue,'Comoving','共动距离'],[green,'Angular diameter','角直径距离'],[purple,'c × lookback time','光速乘回望时间']]);

  // The early universe. Quantities are per wavelength or per frequency
  // as indicated. Both spectral peaks are shown on one wavelength axis.
  experiment('thermal',[['factor','log₁₀(1 + z)','红移加1的对数',0,4,0.01,3]],(g,{factor})=>{
    const T=2.725*10**factor, lambda=2897.772/T, fromNu=5099.44/T;
    const p=g.axes(-2,5,0,1.08,txt('log₁₀ (wavelength / µm)','波长的常用对数（微米）'),txt('Each spectrum scaled to its own peak','两个谱分别以各自峰值归一化'));
    const profile=(w,peak,n)=>(peak/w)**n*Math.expm1(14387.77/(T*peak))/Math.expm1(14387.77/(T*w));
    p.trace(l=>profile(10**l,lambda,5),blue);
    p.trace(l=>profile(10**l,fromNu,3),orange,2.3,'6 3');
    p.marker(log10(lambda),1,4,blue); p.marker(log10(fromNu),1,4,orange);
    return [kv('Temperature','温度',fmt(T,5)+' K'),kv('λ peak','波长谱峰',fmt(lambda)+' µm'),
      kv('c / ν peak','频率谱峰对应波长',fmt(fromNu)+' µm')];
  },[[blue,'Per wavelength','按单位波长'],[orange,'Per frequency','按单位频率']]);

  experiment('equality',[
    ['matter','Ωₘ','物质密度参数',0.1,0.5,0.01,0.3],['radiation','10⁵ Ωᵣ','辐射参数乘10⁵',3,15,0.1,9],
    ['factor','log₁₀(1 + z)','红移加1的对数',0,5,0.01,3]
  ],(g,{matter,radiation,factor})=>{
    const r=radiation*1e-5, eq=matter/r;
    const p=g.axes(0,5,-5,17,txt('log₁₀ (1 + z)','红移加1的常用对数'),txt('log₁₀ (ρ / ρcrit,0)','相对今天临界密度之比的常用对数'));
    const m=x=>log10(matter)+3*x, f=x=>log10(r)+4*x;
    p.trace(m);p.trace(f,orange);p.guide(factor,soft);
    p.marker(log10(eq),m(log10(eq)),5,green);
    p.marker(factor,m(factor),4,blue); p.marker(factor,f(factor),4,orange);
    return [kv('Equality redshift','等密度红移',fmt(eq-1,5)),kv('Radiation / matter','辐射与物质之比',fmt(10**factor/eq))];
  },[[blue,'Matter','物质'],[orange,'Radiation','辐射'],[green,'Equality','密度相等']]);

  experiment('acoustic',[
    ['ruler','Sound horizon','声视界',110,180,1,144,' Mpc'],['distance','Distance','共动距离',10000,18000,50,13900,' Mpc']
  ],(g,{ruler,distance})=>{
    const angle=ruler/distance;
    // Plot with a common distance scale but an exaggerated transverse axis.
    const x=39+distance*440/18000;
    const h=0.45*ruler;
    const fixed=39+13900*440/18000;
    g.path([[fixed,131-64.8],[39,131],[fixed,131+64.8]],soft,1.6,'none','5 4');
    g.path([[x,131-h],[39,131],[x,131+h]],blue,2);
    g.line(x,131-h,x,131+h,orange,4);
    g.dot(39,131,6,blue);
    g.label(22,162,txt('Observer','观测者'),'start');
    g.label(x,131-h-14,fmt(ruler)+' Mpc');
    g.label((39+x)/2,226,fmt(distance,5)+' Mpc');
    g.label(260,262,txt('Transverse scale exaggerated','横向尺寸已放大'));
    return [kv('Angle','角度',fmt(angle/rad)+'°'),kv('Acoustic scale ℓₐ','声学尺度ℓₐ',fmt(PI/angle)),
      kv('100 θ','100倍弧度值',fmt(100*angle))];
  },[[soft,'144 Mpc at 13,900 Mpc','距离13900 Mpc处的144 Mpc标尺'],[orange,'Trial ruler','试设标尺']]);
})();
