/* Digital Music Creation Atlas
 * The local catalogue supplies ranges, bilingual labels and initial values.
 * Every experiment has a silent visual path. Optional audio renders one short
 * synthetic test signal, only after a button press. No media or device input.
 */
(() => {
  'use strict';
  const D = MA.diagram;
  const {tr, fmt:f, seq, clamp} = D;
  const {el} = MA;
  const {sin,cos,abs,exp,sqrt,round,min,max,pow,log2,log10,hypot,floor,ceil,PI} = Math;
  const tau = 2*PI;
  const amp = db => 10**(db/20);
  const db = v => v < 1e-9 ? -Infinity : 20*log10(v);
  const level = (v,u=' dB') => (Number.isFinite(v) ? f(v,2) : '−∞')+u;
  const ratio = v => f(v,3)+' ×';
  const hz = v => f(v)+' Hz';
  const ms = v => f(v,3)+' ms';
  const sec = v => f(v,3)+' s';
  const pct = v => f(v*100,1)+'%';
  const signed = v => (v>0?'+':'')+f(v);
  const note = n => 440*2**((n-69)/12);
  const gcd = (a,b) => b?gcd(b,a%b):a;
  const lim = n => clamp(n,0,1);
  const sum = xs => xs.reduce((t,n)=>t+n,0);
  const sine = (hz,t,phase=0) => sin(tau*hz*t+phase);
  const line = (a,b,u) => a+(b-a)*u;
  const linear = (a,b,x1=38,x2=442) => v => line(x1,x2,(v-a)/(b-a));
  const steps = (n,fn) => seq(n+1,i=>fn(i/n,i));

  // A single bus for all audition buttons. Cancel a pending context resume
  // as well as an active buffer when the page or any slider changes.
  let context, playing, serial=0;
  const panels = new WeakMap();
  function stop() {
    serial++;
    const cur=playing;
    playing=null;
    if (!cur) return;
    cur.button.textContent=cur.label;
    cur.button.setAttribute('aria-pressed','false');
    if (!cur.node) return;
    const now=context.currentTime;
    cur.gain.gain.setTargetAtTime(0,now,0.004);
    cur.node.stop(now+0.025);
  }
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) stop(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') stop(); });
  window.addEventListener('pagehide',stop);
  const signal = (name,duration,wave,stereo=false) => ({name,duration,wave,stereo});
  const pure = (freq,gain=1,duration=1.35,label='Hear tone|听纯音') =>
    signal(label,duration,t=>gain*sine(freq,t));
  const one = (wave,duration=1.4) => [signal('Listen|试听',duration,wave)];
  const compare = (a,b,duration=1.4) => [signal('Before|处理前',duration,a),signal('After|处理后',duration,b)];
  async function play(button,sound,status) {
    const same=playing?.button===button;
    stop();
    if(same) return;
    const id=serial;
    const cur=playing={button,label:button.textContent};
    button.textContent=tr('Stop|停止');
    button.setAttribute('aria-pressed','true');
    try {
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC) throw new Error('audio');
      if(!context || context.state==='closed') context=new AC();
      await context.resume();
      if(serial!==id) return;
      const rate=context.sampleRate, length=round(rate*sound.duration);
      const buffer=context.createBuffer(sound.stereo?2:1,length,rate);
      // Short ramps avoid introducing edge clicks. All test functions use
      // known level bounds. Leave comparisons at their relative gains.
      for(let ch=0;ch<buffer.numberOfChannels;ch++) {
        const data=buffer.getChannelData(ch);
        for(let i=0;i<length;i++) {
          const y=sound.wave(i/rate,ch,i,rate);
          const ramp=lim(min(i/(rate*.004),(length-1-i)/(rate*.012)));
          data[i]=Number.isFinite(y)?clamp(y,-1,1)*ramp:0;
        }
      }
      const node=cur.node=context.createBufferSource(), gain=cur.gain=context.createGain();
      node.buffer=buffer;
      gain.gain.value=.075;
      node.connect(gain).connect(context.destination);
      node.onended=()=>{
        gain.disconnect();node.disconnect();
        if(playing===cur) {cur.node=null;stop();}
      };
      node.start();
    } catch(_) {
      if(serial!==id) return;
      cur.node=null;
      stop();
      status.textContent=tr('Sound unavailable. Use the diagram.|无法试听，仍可操作图形。');
    }
  }
  function listen(p,sounds) {
    const svg=p.add('g',{}).ownerSVGElement;
    let panel=panels.get(svg);
    if(!panel) {
      const wrap=el('div',{class:'dg-head'});
      const status=el('span',{class:'small muted',role:'status',text:tr('Start at low volume.|请先调低音量。')});
      panel={wrap,status,sounds,buttons:[]};
      panels.set(svg,panel);
      sounds.forEach((sound,i)=>{
        const b=el('button',{class:'w-btn primary',type:'button','aria-pressed':'false',
          onclick:()=>play(b,panel.sounds[i],status)});
        panel.buttons.push(b);wrap.append(b);
      });
      wrap.append(status);svg.after(wrap);
    }
    panel.sounds=sounds;
    panel.buttons.forEach((b,i)=>{b.textContent=tr(sounds[i].name);});
  }
  function lab(name,render) {
    D(name,(v,p,read)=>{
      if(playing) stop();
      const sounds=render(v,p,read);
      if(sounds?.length) listen(p,sounds);
    });
  }

  // Drawing conventions. Time runs left to right, and upward means larger.
  function title(p,left,right) {
    p.text(22,25,left,p.ink,16,'start');
    if(right)p.text(458,25,right,p.muted,15,'end');
  }
  function ticks(p,n,labels,x1=38,x2=442,y1=45,y2=182) {
    steps(n,(u,i)=>{
      const x=line(x1,x2,u);p.line(x,y1,x,y2,p.faint,1);
      if(labels)p.text(x,y2+22,labels(i),p.muted,14);
    });
  }
  function pin(p,x,y1,y2,c=p.orange) {
    p.line(x,y1,x,y2,c,2,'4 4');p.dot(x,y1,4,c);
  }
  function plot(p,fn,colour=p.blue,x1=38,x2=442,n=400,w=2.4) {
    p.curve(steps(n,u=>[line(x1,x2,u),fn(u)]),colour,w);
  }
  function scope(p,fn,mid,amp,colour=p.blue,x1=38,x2=442,n=400) {
    p.line(x1,mid,x2,mid,p.faint,1.5);
    plot(p,u=>mid-amp*fn(u),colour,x1,x2,n,2);
  }
  function region(p,a,b,y,h,c,label,alpha=.22) {
    p.rect(a,y,max(.1,b-a),h,c,3,alpha,c,1.2);
    if(label!==undefined)p.text((a+b)/2,y+h/2+5,label,p.ink,15);
  }
  function row(p,name,value,y,c,amount,x=135,w=216) {
    p.text(20,y+5,name,p.muted,14,'start');
    p.rect(x,y-7,w,14,p.faint,3,.5);
    p.rect(x,y-7,w*lim(amount),14,c,3,.92);
    p.text(458,y+5,value,p.ink,15,'end');
  }
  function meter(p,name,v,y,c,lo=-60,hi=12) {
    row(p,name,level(v),y,c,(v-lo)/(hi-lo));
    p.line(135-216*lo/(hi-lo),y-12,135-216*lo/(hi-lo),y+12,p.ink,1.5);
  }
  function lobe(p,x,y,w,h,colour,phase=0) {
    const points=steps(74,(u,i)=>[x+u*w,y-h*(.22+.78*abs(sin(61*u+phase)*cos(23*u)))*sin(PI*u)**.35]);
    p.curve([...points,...points.slice().reverse().map(([x,z])=>[x,2*y-z])],colour,1.1,colour,.35);
  }
  // An integer-indexed, repeatable source for comparisons and displays.
  const noise = i => {
    const x=sin((i+14)*127.1)*43758.5453123;
    return 2*(x-floor(x))-1;
  };
  const envelope=(t,total) => (t<0||t>=total)?0:lim(t/.005)*exp(-4*t/total)*lim((total-t)/.02);
  const tapTone = (t,freq=330,total=.12) => envelope(t,total)*sine(freq,t);
  // Studio. The example instrument maps velocity linearly to peak amplitude.
  lab('signal',({velocity,level:gain,mute},p,read)=>{
    const source=velocity/254, out=mute?0:source*amp(gain);
    title(p,'MIDI → audio|MIDI → 音频','A4 · 440 Hz');
    const names=['Note|音符','Instrument|乐器','Fader|推子','Out|输出'];
    [68,182,296,410].forEach((x,i)=>{
      const c=[p.purple,p.blue,p.green,p.orange][i];
      region(p,x-44,x+44,50,38,c,names[i]);
      if(i<3)p.arrow(x+47,69,x+67,69,p.muted,2);
      const k=[velocity/127,source,source*amp(gain),out][i];
      if(i===0)p.rect(x-37,135-36*k,74,36*k,c,2,.85);
      else scope(p,t=>sin(tau*3*t)*k,136,34,c,x-41,x+41,108);
      p.text(x,191,[velocity,level(db(source)),signed(gain)+' dB',mute?'Mute|静音':level(db(out))][i],p.ink,14);
    });
    read('Instrument peak|乐器峰值',level(db(source),' dBFS'));
    read('Output peak|输出峰值',level(db(out),' dBFS'));
    read('First silence|首个静音点',tr(!velocity?'No note-on|无音符开启':mute?'Output mute|输出静音':'None|无'));
    return [pure(440,out,1.1,'Hear output|试听输出')];
  });
  lab('ruler',({tempo,bar,beat},p,read)=>{
    const n=(bar-1)*4+beat-1,x=linear(0,32),seconds=n*60/tempo;
    title(p,'4/4 · Bars|4/4 · 小节',bar+' · '+beat);
    seq(8,i=>{
      region(p,x(4*i)+1,x(4*i+4)-1,52,35,i%2?p.blue:p.purple,i+1);
      seq(4,j=>p.line(x(4*i+j),91,x(4*i+j),j?99:111,p.muted,1.5));
    });
    p.line(x(0),160,x(32),160,p.muted,2);
    steps(4,(u,i)=>{p.line(x(8*i),149,x(8*i),169,p.muted,1.8);p.text(x(8*i),193,sec(i*480/tempo),p.muted,13);});
    pin(p,x(n),40,168);
    read('Elapsed beats|已过拍数',n);
    read('Cue time|提示点时间',sec(seconds));
    read('One bar|一小节',sec(240/tempo));
    read('Eight bars|八小节',sec(1920/tempo));
  });
  lab('format',({rate,bits,tracks,minutes},p,read)=>{
    const frames=round(rate*60000*minutes),bytes=frames*tracks*bits/8;
    title(p,'One sample frame|一个采样帧',tracks+' × '+bits+' bit');
    const w=410/tracks;
    seq(tracks,i=>{
      seq(bits/8,j=>p.rect(35+i*w+1,48+j*18,w-2,15,i%2?p.purple:p.blue,1.5,.9-j*.13));
    });
    p.text(240,140,tr('Bytes per frame|每帧字节数')+' · '+tracks*bits/8,p.ink,15);
    const duration=minutes*60;
    p.rect(35,157,410,17,p.faint,2,.5);p.rect(35,157,410*duration/1800,17,p.green,2);
    p.text(35,200,'0 min',p.muted,14,'start');p.text(445,200,'30 min',p.muted,14,'end');
    read('Sample frames|采样帧数',frames);
    read('Data rate|数据速率',f(rate*tracks*bits/8000,4)+' MB/s');
    read('PCM size|PCM 数据量',f(bytes/1e6,3)+' MB');
  });
  lab('buffer',({size,cost,extra},p,read)=>{
    const t=size/48,total=2*t+extra;
    title(p,'At 48 kHz|采样率 48 kHz',tr(cost<=t?'Within one buffer|未超时':'Missed deadline|超时'));
    const x=linear(0,max(12,total),35,445);
    const ends=[0,t,2*t,total];
    const parts=['In|输入','Out|输出','Other|其他'];
    [p.blue,p.purple,p.green].forEach((c,i)=>{
      const w=x(ends[i+1])-x(ends[i]);
      if(w>0) region(p,x(ends[i]),x(ends[i+1]),52,37,c,w>44?parts[i]:undefined,.38);
    });
    p.text(35,122,'Processing|处理时间',p.ink,15,'start');
    p.text(445,122,tr('Deadline|时限')+' · '+ms(t),p.muted,14,'end');
    p.rect(35,139,x(cost)-35,22,cost>t?p.orange:p.blue,2,.85);
    pin(p,x(t),130,172,p.purple);
    p.text(35,198,'0 ms',p.muted,14,'start');p.text(445,198,ms(max(12,total)),p.muted,14,'end');
    read('One buffer|单个缓冲区',ms(t));
    read('Time left|剩余时间',ms(t-cost));
    read('Round trip|往返时间',ms(total));
  });
  lab('collect',({outside,copied,reuse},p,read)=>{
    const moved=min(outside,copied),broken=outside-moved;
    title(p,'Files → regions|文件 → 片段','4 '+tr('local sources|个本地文件'));
    seq(4+outside,i=>{
      const x=32+i%8*53,y=44+floor(i/8)*74,c=i<4?p.blue:i<4+moved?p.green:p.orange;
      region(p,x,x+43,y,31,c,(i<4?'L':'E')+(i<4?i+1:i-3));
      seq(reuse,j=>p.rect(x+j*7,y+37,5,12,c,1));
    });
    p.text(33,200,'Local|本地',p.blue,15,'start');p.text(237,200,'Collected|已收集',p.green,15);p.text(445,200,'External|外部',p.orange,15,'end');
    read('Distinct files|独立文件',4+outside);
    read('Portable files|可移植文件',4+moved);
    read('External links|外部链接',broken);
    read('Affected regions|受影响片段',broken*reuse);
  });
  // Pulse. The lane shows edit decisions, with no sequenced audio playback.
  lab('grid',({tempo,parts,step},p,read)=>{
    const dt=60000/tempo/parts,n=parts*4,x=linear(0,n,28,452);
    title(p,'4/4 · Beat|4/4 · 拍号',tr('Step|步号')+' '+step);
    seq(4,i=>{
      p.text(x((i+.5)*parts),63,i+1);
      region(p,x(i*parts)+1,x((i+1)*parts)-1,75,90,i%2?p.purple:p.blue,undefined,.1);
    });
    seq(n,i=>{
      const c=i===step-1?p.orange:i%parts?p.muted:p.blue;
      p.rect(x(i)+2,92,424/n-4,50,c,2,i===step-1?.96:.36);
      p.dot(x(i)+212/n,151,i%parts?2.5:4,c);
    });
    p.text(28,195,'0 ms',p.muted,14,'start');p.text(452,195,ms(n*dt),p.muted,14,'end');
    read('Grid cells|网格数',n);
    read('One step|一步时长',ms(dt));
    read('Step begins|该步起点',ms(dt*(step-1)));
    read('Bar length|小节时长',ms(dt*n));
  });
  lab('swing',({tempo,share},p,read)=>{
    const t=60000/tempo,u=share/100;
    title(p,'Two eighths per beat|每拍两个八分音符',tempo+' BPM');
    [0.5,u].forEach((s,i)=>{
      const m=30+420*s,y=65+i*84;
      region(p,30,m,y,39,p.blue,ms(t*s));
      region(p,m,450,y,39,p.purple,ms(t*(1-s)));
      p.text(30,y-9,i?'Swung|摇摆':'Straight|均分',p.muted,14,'start');
      pin(p,m,y-5,y+47);
    });
    read('Long gap|长间隔',ms(t*u));
    read('Short gap|短间隔',ms(t*(1-u)));
    read('Second onset shift|第二次起音偏移',ms(t*(u-.5)));
    read('Long / short|长短比',f(u/(1-u),3)+' : 1');
  });
  lab('quantise',({error,strength,passes},p,read)=>{
    const x=linear(-60,60),d=i=>error*(1-strength/100)**i;
    title(p,'Offset from grid|相对网格偏移','ms');
    ticks(p,4,i=>signed(i*30-60));
    p.line(240,41,240,179,p.green,2);
    steps(passes,(u,i)=>{
      const y=53+115*u;
      if(i)p.line(x(d(i-1)),y-115/passes,x(d(i)),y,p.purple,2);
      p.dot(x(d(i)),y,5,i===passes?p.orange:p.blue);
    });
    read('After one pass|一次后',ms(d(1)));
    read('Final offset|最终偏移',ms(d(passes)));
    read('Total move|总移动量',ms(d(passes)-error));
  });
  lab('offset',({delay,spread,move},p,read)=>{
    const errors=[-spread,0,spread].map(d=>delay+move+d);
    title(p,'Before / after|移动前与移动后','ms');
    seq(3,i=>{
      const x=90+i*150;
      p.line(x,46,x,174,p.green,2,'4 3');
      p.text(x,202,signed(errors[i]),p.ink,16);
      const a=x+.65*(errors[i]-move),b=x+.65*errors[i];
      p.line(a,78,b,141,p.muted,1.4);
      p.rect(a-4,54,8,46,p.purple,2);
      p.rect(b-4,123,8,46,p.blue,2);
    });
    read('Mean offset|平均偏移',ms(delay+move));
    read('Late − early|最晚与最早之差',ms(2*spread));
    read('Range|偏移范围',signed(errors[0])+' … '+signed(errors[2])+' ms');
  });
  lab('cycles',({a,b,cursor},p,read)=>{
    const span=a*b/gcd(a,b);
    title(p,'Local positions|循环内位置',tr('Step zero = start|从第 0 步开始'));
    [a,b].forEach((n,i)=>{
      const x=133+i*214, y=116,c=i?p.purple:p.blue;
      const at=j=>[x+59*sin(tau*j/n),y-59*cos(tau*j/n)];
      p.add('circle',{cx:x,cy:y,r:59,fill:'none',stroke:p.faint,'stroke-width':2});
      seq(n,j=>p.dot(...at(j),j===cursor%n?8:4,j===cursor%n?p.orange:c));
      p.line(x,y,...at(cursor%n),c,2.5);
      p.text(x,y+5,cursor%n,p.ink,19);
      p.text(x,204,(i?'B':'A')+' · '+n,c,16);
    });
    read('Joint repeat|共同周期',span+tr(' steps| 步'));
    read('Repeat in 4/4|4/4 下的长度',f(span/16,4)+tr(' bars| 小节'));
    read('Next joint start|下一共同起点',span*(floor(cursor/span)+1));
  });
  // MIDI. These deliberately simple synth mappings are stated in the lessons.
  lab('notes',({key,gate,tail},p,read)=>{
    const x=linear(0,1800),freq=note(key);
    title(p,'Key gate and audio|按键与声音',hz(freq));
    ticks(p,3,i=>i*600+' ms');
    seq(7,i=>p.line(38,45+12*i,442,45+12*i,p.faint,1));
    p.rect(38,48+1.7*(84-key),x(gate)-38,9,p.purple,2);
    p.path('M38 176 V136 H'+x(gate)+' L'+x(gate+tail)+' 176 Z',p.blue,2,p.blue,.24);
    pin(p,x(gate),42,178);
    read('Key down|按键',ms(gate));
    read('Sound ends|尾音结束',ms(gate+tail));
    read('Equal temperament|十二平均律',hz(freq));
    return one(t=>sine(freq,t)*(t<gate/1000?1:lim(1-(t*1000-gate)/max(1,tail))),(gate+tail)/1000+.03);
  });
  lab('velocity',({strike,curve},p,read)=>{
    const u=strike/127,y=u**curve;
    title(p,'Linear amplitude|线性振幅','MIDI');
    ticks(p,4,i=>round(127*i/4));
    p.line(38,182,442,47,p.muted,1.5,'4 4');
    plot(p,t=>182-135*t**curve);
    p.dot(38+404*u,182-135*y,6,p.orange);
    read('Linear mapping|线性映射',pct(u));
    read('Shaped gain|曲线增益',pct(y));
    read('From maximum|相对最大值',level(db(y)));
    return [pure(330,u,1.05,'Linear|线性'),pure(330,y,1.05,'Shaped|曲线')];
  });
  function harmonic(f0,weights,divisor) {
    const normal=divisor??max(1,sum(weights.map(abs)));
    return (t)=>{let v=0;for(let i=0;i<weights.length;i++)v+=weights[i]*sine(f0*(i+1),t);return v/normal;};
  }
  const filter=(f,cutoff,stages=1)=> (1+(f/cutoff)**2)**(-stages/2);
  lab('modwheel',({cc,low,span},p,read)=>{
    const u=cc/127,hi=low*2**span,cut=low*2**(span*u),y=linear(low,hi,182,45);
    title(p,'Filter cutoff|滤波器截止频率',hz(hi));
    ticks(p,4,i=>round(127*i/4));
    p.line(38,182,442,45,p.muted,1.6,'4 4');
    plot(p,t=>y(low*2**(span*t)));
    p.dot(38+404*u,y(cut),6,p.orange);
    read('Normalised wheel|归一化位置',pct(u));
    read('Exponential|指数映射',hz(cut));
    read('Linear|线性映射',hz(line(low,hi,u)));
    return one(harmonic(220,seq(16,i=>filter(220*(i+1),cut,2)/(i+1))));
  });
  lab('bend',({value,range},p,read)=>{
    const pos=(value-8192)/(value<8192?8192:8191),shift=range*pos,freq=440*2**(shift/12);
    title(p,'Pitch wheel|弯音轮','A4 · 440 Hz');
    const x=linear(-1,1), y=linear(-12,12,177,47);
    p.line(38,112,442,112,p.muted,1.5);
    p.line(240,42,240,181,p.muted,1.5,'4 4');
    p.line(38,y(-range),442,y(range),p.blue,3);
    p.dot(x(pos),y(shift),7,p.orange);
    [0,8192,16383].forEach((n,i)=>p.text(x(i-1),202,n,p.muted,14));
    read('Wheel travel|轮位',pct(pos));
    read('Bend|弯音',signed(shift)+tr(' st| 半音'));
    read('Frequency|频率',hz(freq));
    return [pure(440,1,1,'Centre|中心'),pure(freq,1,1,'Bent|弯音后')];
  });
  lab('pedal',({keyoff,cc,up},p,read)=>{
    const sustain=cc>=64,end=sustain?max(keyoff,up):keyoff;
    title(p,'Hold pedal|延音踏板','CC 64 · '+cc);
    [keyoff,up,end].forEach((t,i)=>{
      const y=51+i*49;
      p.text(24,y+18,['Key|按键','Pedal|踏板','Gate|门控'][i],p.muted,15,'start');
      region(p,102,450,y,24,p.muted,undefined,.04);
      p.rect(102,y,348*t/1500,24,[p.blue,p.purple,p.green][i],2,i===1&&!sustain?.18:.85);
    });
    pin(p,102+348*keyoff/1500,42,181);
    p.text(102,203,'0 ms',p.muted,14);p.text(450,203,'1500 ms',p.muted,14);
    read('Pedal active|踏板生效',tr(sustain?'Yes|是':'No|否'));
    read('Release starts|释音开始',ms(end));
    read('Extra hold|额外延长',ms(end-keyoff));
    return one(t=>sine(330,t)*lim(1-(t*1000-end)/120),end/1000+.12);
  });
  // Recording and monitoring.
  lab('trim',({peak,gain,extra},p,read)=>{
    const a=peak+gain,b=a+extra;
    title(p,'Input converter|输入转换器',b>0?'Overload|过载':'0 dBFS');
    meter(p,'Rehearsal|排练',a,61,p.blue,-48,30);
    meter(p,'Louder take|较响一遍',b,98,b>0?p.orange:p.green,-48,30);
    const wave=t=>clamp(sin(t)*amp(b),-1,1);
    [129,197].forEach(y=>p.line(38,y,442,y,p.faint,1));
    scope(p,u=>wave(5*tau*u),163,34,b>0?p.orange:p.blue);
    read('Before clip|限幅前',level(b,' dBFS'));
    read('Peak recorded|记录峰值',level(min(b,0),' dBFS'));
    read('Remaining margin|剩余余量',level(-b));
    return one(t=>wave(tau*330*t),1);
  });
  lab('pattern',({angle,distance,spill},p,read)=>{
    const point=(a,r)=>[131+r*sin(a*PI/180),120-r*cos(a*PI/180)];
    const g=a=>(1+cos(a*PI/180))/2;
    const target=g(angle)*100/distance,leak=g(spill-angle);
    p.add('circle',{cx:131,cy:120,r:82,fill:'none',stroke:p.faint,'stroke-width':1.6});
    p.curve(steps(200,u=>point(u*360,82*g(u*360-angle))),p.purple,2.3,p.purple,.12);
    p.arrow(131,120,...point(angle,70),p.purple,2.2);
    p.dot(131,120,6,p.ink);
    p.dot(...point(0,96),6,p.blue);p.dot(...point(spill,96),6,p.orange);
    p.text(254,55,'Target · 0°|目标 · 0°',p.blue,15,'start');
    p.text(254,81,level(db(target)),p.ink,17,'start');
    p.text(254,124,tr('Spill|串音')+' · '+spill+'°',p.orange,15,'start');
    p.text(254,150,level(db(leak)),p.ink,17,'start');
    p.text(254,194,'Cardioid|心形指向',p.muted,15,'start');
    read('Target at mic|目标振幅',ratio(target));
    read('Spill at mic|串音振幅',ratio(leak));
    read('Target over spill|目标相对串音',leak<1e-9?tr('Spill null|串音零点'):level(db(target/leak)));
  });
  lab('pair',({path,freq,flip},p,read)=>{
    const t=path/34300,phase=flip*PI-tau*freq*t;
    const b=u=>sine(3,u,phase),mixed=u=>(sine(3,u)+b(u))/2;
    title(p,'Two mics|两支话筒',tr('Mean|平均值')+' · '+level(db(abs(cos(phase/2)))));
    scope(p,u=>sine(3,u),74,25,p.blue);
    plot(p,u=>74-25*b(u),p.purple);
    scope(p,mixed,163,32,p.green);
    read('Arrival gap|到达时差',ms(t*1000));
    read('Path lag|声程引起的滞后',f(freq*t*360)+'°');
    read('Mean amplitude|平均振幅',pct(abs(cos(phase/2))));
    return [pure(freq,1,1,'Mic A|话筒 A'),signal('Mono mean|单声道平均',1,x=>mixed(x*freq/3))];
  });
  lab('cue',({direct,software,delay},p,read)=>{
    title(p,'Monitor paths|监听通路','0–180 ms');
    const wave=t=>(direct*tapTone(t,180)+software*tapTone(t-delay*.001,180))/200;
    const x=t=>116+335*t/180;
    [direct,software].forEach((v,i)=>{
      const y=59+i*45;
      p.text(22,y+5,i?'DAW':'Direct|直接',p.muted,14,'start');
      region(p,x(i*delay),x(120+i*delay),y-12,24,i?p.purple:p.blue,f(v)+'%',.1+v*.006);
    });
    scope(p,u=>wave(u*.18),170,42,p.green,116,451,660);
    read('Active paths|有效通路',Number(direct>0)+Number(software>0));
    read('Onset gap|起音间隔',direct&&software?ms(delay):'—');
    read('Recorded inputs|录音输入',1);
    return one(wave,.24);
  });
  lab('comp',({left,right,offset},p,read)=>{
    const x=linear(0,4), active=t=>t>=left&&t<right;
    title(p,'Comp lane|选编轨','A → B → A');
    ticks(p,4,i=>i+' s');
    const groups=[[.65,1.35,2.55,3.35],[.65,1.35,2.55,3.35].map(t=>(round(t*1000)+offset)/1000)];
    let count=0;
    groups.forEach((times,i)=>{
      const c=i?p.purple:p.blue,y=66+44*i;
      p.text(15,y+4,i?'B':'A',c,14);
      times.forEach(t=>{
        const selected=active(t)===!!i;
        lobe(p,x(t),y,26,13,c,i);
        if(selected){lobe(p,x(t),159,26,14,c,i);count++;}
      });
    });
    [[0,left],[left,right],[right,4]].forEach(([a,b],i)=>p.rect(x(a),137,x(b)-x(a),44,i===1?p.purple:p.blue,2,.13));
    [left,right].forEach(t=>pin(p,x(t),45,182));
    read('Using B|选用 B',sec(right-left));
    read('Attacks from B|来自 B 的起音',groups[1].filter(active).length);
    read('Total attacks|总起音数',count);
  });
  // Editing. All positions are relative to an explicit time origin.
  lab('handles',({start,offset,length},p,read)=>{
    title(p,'Source|源文件','10 s');
    const x=linear(0,10);
    ticks(p,5,i=>2*i+' s');
    // Draw the very same section of a fixed synthetic waveform on both rulers.
    const contour=t=>sin(PI*(t-floor(t)))**.44*(.45+.55*abs(sin(4.3*t+1)));
    const wave=t=>contour(t)*(.8*sin(49*t)+.2*sin(131*t));
    scope(p,u=>wave(10*u),63,17,p.muted,38,442,1200);
    region(p,x(offset),x(offset+length),43,40,p.purple);
    p.text(22,116,'Timeline|时间轴',p.ink,15,'start');
    [0,length].forEach(t=>p.line(x(offset+t),84,x(start+t),133,p.purple,1.8,'3 3'));
    region(p,x(start),x(start+length),134,42,p.blue);
    scope(p,u=>wave(offset+u*length),155,17,p.blue,x(start),x(start+length),round(120*length));
    read('Source out|源文件出点',sec(offset+length));
    read('Timeline end|时间轴终点',sec(start+length));
    read('Left handle|左余量',sec(offset));
    read('Right handle|右余量',sec(10-offset-length));
  });
  lab('ripple',({cut,lanes},p,read)=>{
    title(p,'Delete from 3 s|从第 3 秒删除','A · B · C');
    const x=linear(0,9);
    ticks(p,3,i=>3*i+' s');
    seq(3,i=>{
      const y=51+46*i, c=[p.blue,p.purple,p.green][i], shift=i<lanes?cut:0;
      p.text(16,y+20,'ABC'[i],c,15);
      region(p,x(0),x(3),y,30,c);
      region(p,x(3+cut-shift),x(9-shift),y,30,c);
      p.line(x(8-shift),y,x(8-shift),y+31,c,3);
      if(i>=lanes)region(p,x(3),x(3+cut),y,30,p.orange,undefined,.09);
    });
    read('Marker A|A 标记',sec(8-(lanes?cut:0)));
    read('Marker C|C 标记',sec(8-(lanes===3?cut:0)));
    read('Lane offset|轨间时差',sec(lanes&&lanes!==3?cut:0));
  });
  const fades=(u,law)=>law?[cos(u*PI/2),sin(u*PI/2)]:[1-u,u];
  lab('splice',({position,corr,law},p,read)=>{
    title(p,'Gains and RMS|增益与均方根',law?'Equal power|等功率':'Linear|线性');
    const u=position/100,[a,b]=fades(u,law);
    const mix=t=>{const [x,y]=fades(t,law);return sqrt(max(0,x*x+y*y+2*corr*x*y));};
    ticks(p,4,i=>i*25+'%');
    [0,1].forEach(i=>plot(p,t=>181-92*fades(t,law)[i],i?p.purple:p.blue));
    plot(p,t=>181-92*mix(t),p.green);
    pin(p,38+404*u,46,181);
    p.dot(38+404*u,181-92*mix(u),5,p.green);
    read('Outgoing|淡出',pct(a));read('Incoming|淡入',pct(b));read('RMS shift|均方根变化',level(db(mix(u))));
    return [signal('At cursor|试听游标处',1.2,t=>.68*(a*sine(330,t)+b*sine(330,t,Math.acos(corr))))];
  });
  lab('warp',({source,target},p,read)=>{
    title(p,'Two fixed anchors|两个固定锚点','0–2 s');
    const x=linear(0,2000);
    [source,target].forEach((v,i)=>{
      const y=i?145:48,c=i?p.green:p.blue;
      region(p,38,x(v),y,37,c,ms(v));
      region(p,x(v),442,y,37,p.purple,ms(2000-v));
      p.dot(x(v),y+18,5,p.orange);
    });
    p.arrow(x(source),88,x(target),142,p.orange,2.2);
    read('Left stretch|左段伸缩',ratio(target/source));
    read('Right stretch|右段伸缩',ratio((2000-target)/(2000-source)));
    read('Attack shift|起音移动',ms(target-source));
  });
  lab('varispeed',({shift,length,link},p,read)=>{
    const speed=2**(shift/12),out=link?length/speed:length,span=max(length,out);
    title(p,'Playback|回放',link?'Linked|联动':'Pitch only|只改音高');
    [length,out].forEach((t,i)=>{
      const x=38+404*t/span,y=78+85*i,c=i?p.purple:p.blue;
      region(p,38,x,y-33,66,c,undefined,.1);
      scope(p,u=>sine(i?(link?5:5*speed):5,u),y,23,c,38,x);
    });
    read('Frequency|频率',hz(220*speed));
    read('New length|新时长',sec(out));
    read('Time ratio|时长比',ratio(out/length));
    return [pure(220,1,length,'Source|原音'),pure(220*speed,1,out,'Result|结果')];
  });
  // Sampler. A root key fixes playback speed, and zones choose the source.
  lab('loop',({turns,phase},p,read)=>{
    const phi=phase*PI/180,at=t=>sine(turns,t,phi),der=t=>cos(tau*turns*t+phi);
    title(p,'Loop join|循环接缝',f(turns,2)+tr(' cycles| 个周期'));
    [38,240].forEach(x=>scope(p,at,116,51,p.blue,x,x+202,300));
    pin(p,240,44,178);
    [0,1].forEach((t,i)=>p.dot(240,116-51*at(t),i?5:3,i?p.orange:p.green));
    p.text(240,203,'End → start|终点 → 起点',p.muted,14);
    read('Value jump|数值跳变',f(at(0)-at(1),3));
    read('Relative slope jump|相对斜率跳变',f(der(0)-der(1),3));
    read('Cycle rate at 220 Hz|220 Hz 时循环速率',hz(220/turns));
    return one(t=>at((t*220/turns)%1),1.1);
  });
  lab('zones',({key,split,root},p,read)=>{
    const source=key>=split?72:root,speed=2**((key-source)/12),x=linear(48,85,22,458);
    title(p,'Key zones|键区','MIDI · '+key);
    region(p,x(48),x(split),54,36,p.blue,'A · '+root);
    region(p,x(split),x(85),54,36,p.purple,'B · 72');
    seq(37,i=>{
      const k=i+48,black=[1,3,6,8,10].includes(k%12);
      p.rect(x(k),100,10,black?45:66,key===k?p.orange:black?p.muted:p.faint,1);
      if(!(k%12))p.text(x(k)+5,193,k,p.ink,14);
    });
    read('Root key|根键',source);read('Speed|速度',ratio(speed));read('1 s source becomes|原长一秒变为',sec(1/speed));
    return one(harmonic(note(key),key>=split?[1,.45,.2]:[1,.15]),1/speed);
  });
  lab('layers',({value,centre,width},p,read)=>{
    const hot=v=>width?lim((v-centre)/width+.5):Number(v>=centre);
    const x=linear(1,127),u=hot(value);
    title(p,'Strike velocity|敲击力度','A → B');
    ticks(p,3,i=>1+42*i);
    if(width)p.rect(x(centre-width/2),45,x(centre+width/2)-x(centre-width/2),137,p.purple,1,.09);
    plot(p,t=>50+127*hot(1+126*t),p.blue);
    plot(p,t=>177-127*hot(1+126*t),p.purple);
    pin(p,x(value),44,182);
    read('Soft source A|轻击层 A',pct(1-u));read('Hard source B|重击层 B',pct(u));
    read('Blend edges|混合边界',(centre-width/2)+' – '+(centre+width/2));
    return one(t=>envelope(t,.9)*((1-u)*sine(290,t)+u*(.57*sine(290,t)+.43*sine(1740,t))),.9);
  });
  lab('choke',({decay,gap,group},p,read)=>{
    const end=group?min(decay,gap):decay,x=linear(0,1600);
    title(p,'Triggered tails|触发与尾音',group?'Shared group|同一互斥组':'Independent|独立分组');
    ticks(p,4,i=>i*400+' ms');
    const fade=(start,length,show,y,c)=>{
      const pts=steps(120,u=>[x(start+u*show),y-54*(1-u*show/length)**2]);
      p.curve([[x(start),y],...pts,[x(start+show),y]],c,2,c,.25);
    };
    fade(0,decay,end,103,p.blue);fade(gap,500,500,172,p.purple);
    pin(p,x(gap),45,178);
    read('First tail ends|首个尾音结束',ms(end));
    read('Trimmed off|截短',ms(decay-end));
    read('Overlap|重叠',ms(clamp(end-gap,0,500)));
    return one(t=>.52*envelope(t,decay/1000)*sine(420,t)*lim((end-1000*t)/4)+.46*tapTone(t-gap/1000,820,.5),1.6);
  });
  lab('grains',({length,rate,scan},p,read)=>{
    const hop=1000/rate,density=length/hop,x=linear(0,300);
    title(p,'Grain windows|颗粒窗','0–300 ms');
    ticks(p,3,i=>100*i+' ms');
    seq(ceil(300/hop),i=>{
      const start=i*hop,end=min(start+length,300);
      plot(p,u=>176-115*sin(PI*u*(end-start)/length)**2,[p.blue,p.purple,p.green][i%3],x(start),x(end),60,2);
    });
    read('Output hop|输出步长',ms(hop));read('Source hop|源文件步长',ms(hop*scan/100));
    read('Mean overlap|平均重叠数',f(density,2));
    return one(t=>{
      let v=0;
      for(let i=floor(t*rate);i>=0&&t*1000-i*hop<length;i--){
        const u=(t*1000-i*hop)/length;
        v+=sin(PI*u)**2*sine(270,(i*hop*scan/100+u*length)/1000);
      }
      return v/max(1,ceil(density*.5));
    },1.5);
  });
  // Synth. Fundamental and partial amplitudes are explicit, so the small
  // additive models remain band-limited at ordinary audio sample rates.
  function partials(p,weights,highlight=0) {
    const n=weights.length, w=187/n;
    scope(p,harmonic(1,weights),122,71,p.blue,23,235,480);
    p.line(264,173,454,173,p.muted);
    weights.forEach((v,i)=>{
      const x=265+i*w;
      p.rect(x+1,173-117*v,w-3,117*v,highlight===i+1?p.orange:p.purple,1.5);
    });
    p.text(129,205,'One cycle|一个周期',p.muted,14);
    p.text(357,205,'Partial levels|分音振幅',p.muted,14);
  }
  lab('oscillator',({base,count,odd},p,read)=>{
    const weights=seq(12,i=>i>=count||(odd&&i%2)?0:1/(i+1));
    const highest=count-(odd&&count%2===0?1:0);
    title(p,hz(base),odd?'Odd harmonics|奇次谐波':'All harmonics|全部谐波');
    partials(p,weights);
    read('Components|分量数',weights.filter(Boolean).length);
    read('Top frequency|最高频率',hz(base*highest));
    read('Period|周期',ms(1000/base));
    // Equal whole-cycle RMS in the two audition buffers before the edge ramps.
    const norm=hypot(...weights)/.35;
    return [pure(base,.35,1.4,'Sine|正弦波'),signal('Stack|合成波',1.4,harmonic(base,weights,norm))];
  });
  lab('detune',({base,cents},p,read)=>{
    const second=base*2**(cents/1200),gap=abs(second-base);
    title(p,'Pair envelope|双振荡器包络','0–2 s');
    ticks(p,4,i=>sec(i/2));
    plot(p,u=>182-131*abs(cos(2*PI*gap*u)),p.blue,38,442,960);
    read('Second pitch|第二个音高',hz(second));
    read('Beat rate|拍音频率',hz(gap));
    read('Peak spacing|峰间隔',gap>0?sec(1/gap):'—');
    return one(t=>(sine(base,t)+sine(second,t))/2,3);
  });
  lab('lowpass',({cut,stages,partial},p,read)=>{
    const weights=seq(10,i=>filter(220*(i+1),cut,stages)/(i+1));
    const g=filter(220*partial,cut,stages);
    title(p,'220 Hz · 1/n','H'+partial+' · '+hz(220*partial));
    partials(p,weights,partial);
    read('Selected gain|选中谐波增益',level(db(g)));
    read('At cutoff|截止处增益',level(db(filter(cut,cut,stages))));
    read('Far slope|远端斜率',f(-6.0206*stages,1)+' dB/oct');
    // Retain the attenuation rather than normalising away the filter response.
    const dry=seq(10,i=>1/(i+1));
    return compare(harmonic(220,dry),harmonic(220,weights,sum(dry)));
  });
  lab('contour',({attack:a,decay:d,held:h,release:r},p,read)=>{
    const key=t=>t<a?t/a:1-.6*lim((t-a)/d);
    const shape=t=>t<h?key(t):key(h)*lim(1-(t-h)/r);
    const span=h+r,x=linear(0,span);
    title(p,'ADSR · 40% sustain|ADSR · 持续 40%',ms(span));
    ticks(p,4,i=>f(span*i/4,1));
    plot(p,t=>181-126*shape(t*span));
    pin(p,x(h),48,181);
    p.dot(x(h),181-126*key(h),6,p.orange);
    read('At key-up|松键时',pct(key(h)));
    read('Stage at key-up|松键时所处阶段',tr(h<a?'Attack|起音':h<a+d?'Decay|衰减':'Sustain|持续'));
    read('Sound ends|声音结束',ms(span));
    return one(t=>sine(330,t)*shape(t*1000),span/1000);
  });
  lab('lfo',({rate,depth,delay},p,read)=>{
    const shift=t=>t*1000<delay?0:depth*sin(tau*rate*(t-delay/1000));
    const pitch=t=>330*2**(shift(t)/1200);
    title(p,'Vibrato around 330 Hz|以 330 Hz 为中心的颤音','±'+depth+tr(' cents| 音分'));
    ticks(p,4,i=>sec(i*.5));p.line(38,113,442,113,p.muted,1.4);
    plot(p,u=>113-.8*shift(u*2),p.blue,38,442,700);
    pin(p,38+404*delay/2000,47,178);
    read('LFO period|调制周期',ms(1000/rate));
    read('Minimum|最低频率',hz(330*2**(-depth/1200)));
    read('Maximum|最高频率',hz(330*2**(depth/1200)));
    let phase=0;
    return [signal('Vibrato|试听颤音',2,(t,ch,i,sr)=>{if(!i)phase=0;const v=sin(phase);phase+=tau*pitch(t)/sr;return v;})];
  });
  // Sound design. Short source studies, not sequences.
  lab('transient',({base,drop,body},p,read)=>{
    p.text(24,25,'Level|振幅',p.blue,16,'start');
    p.text(135,25,'Pitch excess|超出基频的部分',p.orange,16,'start');
    p.text(457,25,'0–600 ms',p.muted,15,'end');
    ticks(p,3,i=>200*i+' ms');
    plot(p,u=>182-130*exp(-u*600/body),p.blue);
    plot(p,u=>182-130*exp(-u*600/drop),p.orange);
    read('Initial pitch|起始音高',hz(3*base));read('Pitch at 100 ms|100 毫秒音高',hz(base*(1+2*exp(-100/drop))));
    read('Level at 100 ms|100 毫秒振幅',pct(exp(-100/body)));
    return one(t=>sine(base,t+2*drop/1000*(1-exp(-1000*t/drop)))*exp(-1000*t/body),1.5);
  });
  lab('noise',({amount,length,start},p,read)=>{
    const mix=amount/100,N=t=>mix*envelope(t,length*.001);
    const tone=t=>(1-mix)*envelope(t-start*.001,.8);
    title(p,'Noise and body|噪声与主体','0–500 ms');
    ticks(p,4,i=>125*i+' ms');
    scope(p,u=>N(.5*u)*noise(round(u*700)),87,43,p.orange,38,442,700);
    scope(p,u=>tone(.5*u)*sine(32,u),151,36,p.blue,38,442,500);
    read('Noise end|噪声结束',ms(length));read('Body starts|主体开始',ms(start));
    read('Overlap|重叠',ms(max(0,length-start)));
    return one((t,ch,i)=>N(t)*noise(i)+tone(t)*sine(270,t-start/1000),1);
  });
  lab('fm',({ratio:r,index},p,read)=>{
    const fc=440,fm=fc*r,phase=t=>sin(tau*fc*t+index*sin(tau*fm*t));
    title(p,'Carrier and sidebands|载波与边带',tr('Order|阶数')+' −3 … +3');
    const x=linear(0,2500);
    ticks(p,5,i=>hz(500*i));
    // A numerical Fourier coefficient of exp(i I sin t) yields J_n(I).
    // Fold coincident real-sine lines with sign before taking the magnitude.
    const lines=new Map();
    for(let n=-3;n<=3;n++){
      const weight=sum(seq(160,i=>cos(index*sin(tau*i/160)-n*tau*i/160)))/160;
      const freq=round(fc+n*fm),key=abs(freq);
      lines.set(key,(lines.get(key)||0)+Math.sign(freq)*weight);
    }
    for(const [freq,a] of lines){
      const c=freq===fc?p.orange:p.blue;
      p.line(x(freq),181,x(freq),181-122*abs(a),c,4);
    }
    read('Modulator|调制频率',hz(fm));
    read('First pair (folded)|第一对（折回）',hz(abs(fc-fm))+' · '+hz(fc+fm));
    read('Peak deviation|最大频偏',hz(index*fm));
    return one(phase);
  });
  lab('stack',({count,spread,width},p,read)=>{
    const voices=seq(count,i=>{
      const a=count===1?0:2*i/(count-1)-1;
      return {freq:220*2**(a*spread/1200),pan:a*width/100};
    });
    title(p,'Unison voices|齐奏声部','220 Hz');
    p.line(38,113,442,113,p.faint);
    p.line(240,44,240,178,p.faint,1.5,'3 4');
    voices.forEach(({freq,pan},i)=>{
      const x=240+185*pan,y=113-22*(freq-220);
      p.line(x,113,x,y,p.muted,1.4);
      p.dot(x,y,7,i%2?p.purple:p.blue);
    });
    p.text(40,198,'L',p.ink);p.text(240,198,'Centre|中央',p.muted,14);p.text(440,198,'R',p.ink);
    read('Pitch span|音高跨度',hz(voices.at(-1).freq-voices[0].freq));
    read('Outer pan|两侧声像',count===1?'0%':'±'+width+'%');
    read('Per voice|每声部增益',level(db(1/count)));
    const chan=(t,ch)=>sum(voices.map(v=>sine(v.freq,t)*cos(PI*(v.pan+(ch?-1:1))/4)))/count;
    return [signal('Stereo|立体声',2,chan,true),signal('Mono|单声道',2,t=>(chan(t,0)+chan(t,1))/2)];
  });
  lab('macro',({position,depth,trim},p,read)=>{
    const u=position/100,a=320-300*u,cut=250*2**(u*depth),gain=trim*u;
    title(p,'One gesture|一个动作',position+'%');
    row(p,'Cutoff|截止频率',hz(cut),64,p.blue,cut/4000);
    row(p,'Attack|起音',ms(a),119,p.purple,a/320);
    row(p,'Trim|增益',level(gain),174,p.green,amp(gain));
    read('Cutoff|截止频率',hz(cut));read('Attack|起音',ms(a));read('Gain|增益',level(gain));
    const wave=harmonic(220,seq(14,i=>filter(220*(i+1),cut,2)/(i+1)));
    return one(t=>wave(t)*amp(gain)*lim(t*1000/a));
  });
  // Arrangement markers and role lanes.
  lab('sections',({bars,repeats,tempo},p,read)=>{
    const blocks=[1,repeats,1,2],total=bars*sum(blocks),x=linear(0,total,22,458);
    title(p,'Four sections|四个段落','4/4');
    let a=0;
    blocks.forEach((n,i)=>{
      const c=[p.green,p.blue,p.orange,p.blue][i];
      region(p,x(a)+1,x(a+bars*n)-1,54,48,c,['In|引','A','B','A′'][i]);
      for(let j=0;j<n;j++){lobe(p,x(a)+1,142,x(bars)-24,21,c,i);a+=bars;}
    });
    steps(sum(blocks),(u,i)=>p.text(x(u*total),193,i*bars,p.muted,14));
    read('Total bars|总小节数',total);read('B begins at bar|B 起始小节',bars*(1+repeats)+1);
    read('Duration|总时长',sec(total*240/tempo));
  });
  lab('density',({bed,accent,breakat},p,read)=>{
    const counts=seq(8,i=>Number(i+1>=bed)+Number(i+1>=accent)+Number(i+1<=breakat));
    title(p,'Active layers|活动层数','8 '+tr('bars|小节'));
    ['Rhythm|节奏','Bed|铺底','Accent|重音'].forEach((label,i)=>{
      p.text(16,66+36*i,label,p.muted,14,'start');
      seq(8,n=>{
        const c=[p.blue,p.purple,p.orange][i],on=[n+1<=breakat,n+1>=bed,n+1>=accent][i];
        p.rect(99+n*45,46+i*36,41,28,c,2,on?.83:.06);
      });
    });
    counts.forEach((n,i)=>{p.text(119+i*45,175,n,p.ink,16);p.text(119+i*45,204,i+1,p.muted,13);});
    read('Max layers|最多层数',max(...counts));read('First maximum|首次达到最大小节',counts.indexOf(max(...counts))+1);
    read('Empty bars|空白小节数',counts.filter(n=>!n).length);
  });
  lab('contrast',({drop,back,share},p,read)=>{
    const low=1-share/100;
    title(p,'Relative power|相对功率','8 '+tr('bars|小节'));
    seq(8,i=>{
      const x=31+i*53;
      p.rect(x,179-125*low,46,125*low,p.blue,1,.8);
      if(i+1<drop||i+1>=back)p.rect(x,54,46,125*(1-low),p.purple,1,.8);
      p.text(x+23,202,i+1,p.muted,15);
    });
    read('Absent for|退出时长',(back-drop)+tr(' bars| 小节'));
    read('Power left|剩余功率',pct(low));
    read('Return increase|回归增幅',level(-10*log10(low)));
  });
  lab('pickup',({tempo,beats,space},p,read)=>{
    const span=beats*60000/tempo,x=linear(-max(span,space,1000),0,35,432);
    title(p,'Time before downbeat|强拍前时长','ms');
    p.rect(x(-space),54,432-x(-space),55,p.green,2,.25);
    p.path('M'+x(-span)+' 168 L432 82 V168 Z',p.purple,2,p.purple,.25);
    pin(p,432,44,178);
    p.text(432,201,'0',p.muted,14);
    p.text(35,201,'−'+ms(max(span,space,1000)),p.muted,14,'start');
    read('Start before beat|提前开始',ms(span));
    read('Overlap|与前段重叠',ms(max(0,span-space)));
    read('Unused gap|空余',ms(max(0,space-span)));
  });
  lab('automation',({start,end,lift,cursor},p,read)=>{
    const x=linear(0,8),y=linear(-12,6,175,54),at=t=>lim((t-start)/(end-start))*lift;
    title(p,'Gain lane|增益自动化',tr('Unit|单位')+' · dB');
    ticks(p,8,i=>i);p.line(38,y(0),442,y(0),p.muted,1,'3 3');
    const pts=[0,start,end,8].map(t=>[x(t),y(at(t))]);
    p.curve(pts,p.blue,3);
    pts.forEach(pt=>p.dot(...pt,5,p.blue));
    pin(p,x(cursor),42,181);p.dot(x(cursor),y(at(cursor)),5,p.orange);
    read('Slope|斜率',f(lift/(end-start),3)+tr(' dB/beat| dB/拍'));
    read('Gain here|当前增益',level(at(cursor)));
    read('Amplitude|振幅',pct(amp(at(cursor))));
  });
  // Mixer. Show the intermediate levels as well as the output meter.
  lab('gain',({input,trim,fader},p,read)=>{
    const pre=input+trim,post=min(pre,0),out=post+fader;
    title(p,'Hard clip insert|硬削波插入效果','0 dBFS');
    ['Source|音源','Insert in|插入前','Insert out|插入后','Fader out|推子后'].forEach((label,i)=>{
      const v=[input,pre,post,out][i];
      meter(p,label,v,57+44*i,v>0?p.orange:i>1?p.purple:p.blue,-66,18);
    });
    read('Insert peak|插入前峰值',level(pre,' dBFS'));
    read('Beyond clip|超出限幅',level(max(0,pre)));
    read('Output peak|推子后峰值',level(out,' dBFS'));
    return compare(t=>sine(330,t)*amp(input)/2,t=>clamp(sine(330,t)*amp(pre),-1,1)*amp(fader)/2,1.1);
  });
  lab('subgroup',({count,level:v,corr},p,read)=>{
    const power=count+count*(count-1)*corr,gain=10*log10(power),total=v+gain;
    title(p,'Common group bus|公共编组总线',count+' '+tr('inputs|路输入'));
    const step=254/count;
    seq(count,i=>{
      const x=28+step*(i+.5);
      p.rect(x-min(9,step*.35),49,min(18,step*.7),58,p.blue,2,.5);
      p.line(x,110,x,142,p.muted,1.5);
    });
    p.line(28,142,301,142,p.purple,3);p.arrow(300,142,334,142,p.purple);
    region(p,341,452,112,60,total>0?p.orange:p.green,level(total));
    p.text(155,181,level(v,' dBFS')+' RMS',p.muted,14);
    read('Power ratio|功率比',ratio(power));read('RMS rise|均方根增幅',level(gain));read('Bus RMS|总线均方根',level(total,' dBFS'));
  });
  lab('sends',({fader,send,post},p,read)=>{
    const input=-12,out=input+fader,ret=input+send+(post?fader:0);
    title(p,'Tap point|分接位置',post?'After fader|推子后':'Before fader|推子前');
    region(p,21,105,61,42,p.blue,'−12 dB');
    region(p,193,280,61,42,p.purple,'Fader|推子');
    region(p,363,455,61,42,p.green,'Dry|干声');
    p.arrow(110,82,189,82);p.arrow(283,82,360,82);
    const x=post?320:150;
    p.line(x,82,x,166,p.orange,3);p.dot(x,82,5,p.orange);p.arrow(x,166,360,166,p.orange,3);
    region(p,363,455,144,42,p.orange,'Send|发送');
    p.text(21,175,level(send),p.muted,15,'start');
    read('Dry peak|干声峰值',level(out,' dBFS'));read('Send peak|发送峰值',level(ret,' dBFS'));
    read('Send over dry|发送相对干声',level(ret-out));
  });
  const panPair=(v,equal)=>equal?[cos(v*PI/2),sin(v*PI/2)]:[1-v,v];
  lab('pan',({position,law},p,read)=>{
    const u=position/100,[l,r]=panPair(u,law);
    title(p,'Stereo pan|立体声声像',law?'Equal power|等功率':'Linear|线性');
    ticks(p,4,i=>['L','25%','C','75%','R'][i]);
    [0,1].forEach(i=>{
      const c=i?p.purple:p.blue;
      plot(p,t=>179-128*panPair(t,law)[i],c);
      p.dot(38+u*404,179-128*(i?r:l),6,c);
    });
    read('Left|左',level(db(l)));read('Right|右',level(db(r)));read('Total power|总功率',pct(l*l+r*r));
    return [signal('Stereo test|立体声测试',1.45,(t,ch)=>sine(330,t)*(ch?r:l),true)];
  });
  lab('mono',({phase,gain},p,read)=>{
    const g=gain/100,a=PI*phase/180,l=t=>sine(3,t),r=t=>g*sine(3,t,a);
    title(p,'L + R|左右叠加','(L + R) / 2');
    scope(p,l,74,31,p.blue);plot(p,t=>74-31*r(t),p.purple);
    scope(p,t=>(l(t)+r(t))/2,160,34,p.green);
    const mid=hypot(1+g*cos(a),g*sin(a))/2,side=hypot(1-g*cos(a),g*sin(a))/2;
    read('Mid amplitude|中间振幅',pct(mid));read('Side amplitude|侧向振幅',pct(side));read('Mono vs L|单声道相对左轨',level(db(mid)));
    return [signal('Stereo|立体声',1.3,(t,ch)=>ch?r(110*t):l(110*t),true),signal('Mono|单声道',1.3,t=>(r(110*t)+l(110*t))/2)];
  });
  // Equalisation. Display specified magnitude models rather than claiming
  // the phase or filter law of a particular commercial processor.
  function response(p,gain,points,lo=-18,hi=12) {
    const y=linear(lo,hi,181,46),x=v=>38+404*log10(v/20)/3;
    ticks(p,3,i=>['20 Hz','200 Hz','2 kHz','20 kHz'][i]);
    p.line(38,y(0),442,y(0),p.muted,1.4);
    plot(p,t=>y(clamp(gain(20*1000**t),lo,hi)),p.blue);
    points.forEach((v,i)=>{
      const yy=y(clamp(gain(v),lo,hi));
      p.line(x(v),yy,x(v),181,i?p.purple:p.orange,1.4,'4 4');
      p.dot(x(v),yy,5,i?p.purple:p.orange);
    });
  }
  function audition(freq,gain) {
    const vals=freq.map(x=>amp(gain(x))),scale=max(freq.length,sum(vals));
    return compare(t=>sum(freq.map(x=>sine(x,t)))/scale,t=>sum(freq.map((x,i)=>vals[i]*sine(x,t)))/scale);
  }
  lab('highpass',({cut,stages,target},p,read)=>{
    const value=v=>-10*stages*log10(1+(cut/v)**2);
    title(p,'30 Hz + '+hz(target),tr('Floor|下限')+' · −48 dB');
    response(p,value,[30,target],-48,3);
    read('30 Hz',level(value(30)));read('Note|基频',level(value(target)));read('Separation gain|相对改善',level(value(target)-value(30)));
    return audition([30,target],value);
  });
  lab('bell',({centre,depth,q},p,read)=>{
    const v=freq=>-depth/(1+(q*(freq/centre-centre/freq))**2);
    const d=1/(2*q),s=sqrt(1+d*d),low=centre*(s-d),high=centre*(s+d);
    title(p,'Bell cut|钟形衰减',level(-depth));
    response(p,v,[centre,low,high],-16,2);
    read('Lower edge|下边缘',hz(low));read('Upper edge|上边缘',hz(high));read('Width|宽度',hz(high-low));
    return audition([centre*.75,centre,centre*1.5],v);
  });
  lab('shelf',({pivot,gain,steep},p,read)=>{
    const v=freq=>gain/(1+(pivot/freq)**steep);
    title(p,'High shelf|高频搁架',level(gain));
    response(p,v,[pivot,1000,8000],-13,13);
    read('1 kHz',level(v(1000)));read('Midpoint|中点',level(v(pivot)));read('8 kHz',level(v(8000)));
    return audition([500,1000,4000,8000],v);
  });
  lab('masking',({target,other,cut},p,read)=>{
    title(p,'One shared band|共享频带','dBFS');
    meter(p,'Target|目标',target,62,p.blue);
    meter(p,'Competing|竞争声部',other,117,p.purple);
    meter(p,'After cut|衰减后',other-cut,172,p.green);
    read('Initial margin|初始差值',level(target-other));read('New margin|新差值',level(target-other+cut));
    read('Target unchanged|目标保持',level(target,' dBFS'));
    const wave=g=>t=>amp(target+5)*sine(466,t)+amp(other+5-g)*sine(430,t);
    return compare(wave(0),wave(cut));
  });
  lab('match',({low,high,trim},p,read)=>{
    const powers=[.5,.3,.2],change=[low,0,high];
    const g=10*log10(sum(powers.map((v,i)=>v*amp(change[i])**2)));
    title(p,'Independent bands|独立频带',tr('Power|功率')+' · 50/30/20');
    powers.forEach((n,i)=>{
      const x=50+i*145,a=120*sqrt(n)/amp(max(0,low,high)),b=a*amp(change[i]);
      p.rect(x,170-a,39,a,p.muted,2,.6);p.rect(x+45,170-b,39,b,p.blue,2,.85);
      p.text(x+42,200,['Low|低频','Mid|中频','High|高频'][i],p.muted,15);
    });
    read('EQ only|单独均衡',f(g,3)+' dB');read('Match trim|匹配增益',f(-g,3)+' dB');read('With trim|含补偿',f(g+trim,3)+' dB');
    const freq=[165,660,2640],before=powers.map(sqrt),after=before.map((v,i)=>v*amp(change[i]+trim));
    const scale=max(sum(before),sum(after));
    const wave=arr=>t=>sum(freq.map((v,i)=>arr[i]*sine(v,t)))/scale;
    return compare(wave(before),wave(after));
  });
  // Dynamics. Gain reduction is positive and is subtracted from level.
  const reduction=(input,threshold,ratio)=>max(0,input-threshold)*(1-1/ratio);
  lab('threshold',({input,threshold,ratio},p,read)=>{
    const x=linear(-48,0),y=linear(-48,0,182,45),out=i=>i-reduction(i,threshold,ratio);
    title(p,'Output vs input|输出与输入','dBFS');
    ticks(p,4,i=>i*12-48);
    p.line(38,182,442,45,p.muted,1.5,'4 3');
    p.curve([[-48,-48],[threshold,threshold],[0,out(0)]].map(([a,b])=>[x(a),y(b)]),p.blue,3);
    pin(p,x(input),45,182);
    p.dot(x(input),y(out(input)),6,p.orange);
    read('Above threshold|超过阈值',level(max(0,input-threshold)));
    read('Reduction|增益衰减',level(input-out(input)));read('Output|输出',level(out(input),' dBFS'));
    return compare(t=>amp(input)*sine(330,t),t=>amp(out(input))*sine(330,t));
  });
  lab('attack',({attack,release,length},p,read)=>{
    const end=12*(1-exp(-length/attack));
    const gr=t=>t<length?12*(1-exp(-t/attack)):end*exp(-(t-length)/release);
    title(p,'Reduction|增益衰减','12 dB · 0–500 ms');
    ticks(p,5,i=>i*100);
    const x=38+404*length/500;
    p.path('M38 53 H'+x+' V181 H442',p.muted,1.4,'none');
    plot(p,u=>181-128*gr(u*500)/12,p.blue);
    p.dot(x,181-128*end/12,5,p.orange);
    read('At step end|高电平结束时',level(end));
    read('100 ms later|再过 100 毫秒',level(gr(length+100)));
    read('At 500 ms|500 毫秒时',level(gr(500)));
    const sound=t=>sine(330,t)*(t*1000<length?.85:.24);
    return compare(sound,t=>sound(t)*amp(-gr(t*1000)),.9);
  });
  const phrase=[-59,-48,-31,-24,-33,-39,-35,-42,-33,-29,-45,-49,-35,-23,-31,-44,-52,-58,-65,-65];
  lab('gate',({open,gap,hold},p,read)=>{
    let on=false,below=0,starts=0;
    const x=linear(0,20),y=linear(-68,-18,153,48);
    title(p,'Gate decisions|噪声门状态','50 ms × 20');
    const mask=phrase.map((v,i)=>{
      if(!on&&v>=open){on=true;starts++;}
      if(v>=open-gap)below=0;
      if(on&&v<open-gap){if(below>=hold)on=false;below+=50;}
      p.rect(x(i)+1,y(v),18,153-y(v),on?p.blue:p.muted,1,.7);
      p.rect(x(i)+1,174,18,13,on?p.green:p.faint,1);
      return on;
    });
    [open,open-gap].forEach((v,i)=>p.line(38,y(v),442,y(v),i?p.orange:p.purple,1.9,'3 2'));
    read('Close below|关门阈值',level(open-gap,' dBFS'));
    read('Starts|开启次数',starts);read('Open time|开启总时长',ms(mask.filter(Boolean).length*50));
    const sound=t=>amp(phrase[min(19,floor(t*20))]+22)*sine(250,t);
    return compare(sound,t=>mask[min(19,floor(t*20))]?sound(t):0,1);
  });
  lab('duck',({key,threshold,release},p,read)=>{
    const full=reduction(key,threshold,4),g=t=>t<100?0:full*exp(-max(0,t-200)/release);
    title(p,'Key / audible layer|触发与发声层','0–800 ms');
    ticks(p,4,i=>200*i);
    p.rect(88.5,85-(key+36),50.5,key+36,p.purple,2);
    p.line(38,85,442,85,p.faint);
    plot(p,u=>103+74*g(800*u)/27,p.blue);
    read('Maximum duck|最大衰减',level(full));
    read('At 400 ms|400 毫秒时',level(g(400)));
    read('At 800 ms|800 毫秒时',level(g(800)));
    return one(t=>sine(270,t)*amp(-g(t*1000)),1);
  });
  lab('parallel',({mix,ratio,makeup},p,read)=>{
    const a=mix/100,wet=v=>v-reduction(v,-24,ratio)+makeup;
    const out=v=>db((1-a)*amp(v)+a*amp(wet(v)));
    title(p,'Aligned blend|对齐混合','dBFS');
    const y=linear(-48,16,180,46);
    ticks(p,4,i=>12*i-48);
    [v=>v,wet,out].forEach((fn,i)=>plot(p,t=>y(fn(48*t-48)),[p.muted,p.purple,p.blue][i],38,442,140,i===2?3:1.7));
    read('Quiet (−36)|弱段（−36）',level(out(-36),' dBFS'));read('Peak (−6)|峰值（−6）',level(out(-6),' dBFS'));read('Difference|动态差',level(out(-6)-out(-36)));
  });
  // Spatial effects. The repeat tests use an isolated, locally generated tap.
  lab('echo',({tempo,steps,gap},p,read)=>{
    const delay=steps*15000/tempo,x=linear(0,max(1600,delay+250));
    title(p,'Source and first repeat|原音与首次回响',tempo+' BPM');
    region(p,38,x(gap),46,124,p.green,undefined,.12);
    lobe(p,38,82,25,34,p.blue);
    lobe(p,x(delay),139,25,24,p.purple);
    pin(p,x(gap),43,182);
    p.text(38,204,'0 ms',p.muted,14,'start');p.text(442,204,ms(max(1600,delay+250)),p.muted,14,'end');
    read('Delay|延迟',ms(delay));read('Time left in gap|空隙剩余',ms(gap-delay));
    read('Beat fraction|拍长比例',f(steps/4)+tr(' beats| 拍'));
    return one(t=>.65*tapTone(t)+.35*tapTone(t-delay/1000),delay/1000+.25);
  });
  lab('feedback',({gain,delay,floor:limit},p,read)=>{
    const r=gain/100,fall=db(r),last=r?floor(limit/fall+1e-10):0;
    title(p,'Repeated levels|重复电平',tr('Count down to|计数至')+' '+level(limit));
    const n=max(8,last+2),w=400/n,y=linear(-72,0,176,50);
    seq(n,i=>{
      const v=i===0?0:i*fall;
      if(v>=-72)p.rect(39+i*w,y(v),w*.74,176-y(v),i===0?p.blue:v>=limit?p.purple:p.muted,1);
    });
    p.line(36,y(limit),444,y(limit),p.orange,2,'3 2');
    p.text(38,202,'0 s',p.muted,14,'start');p.text(442,202,sec((n-1)*delay/1000),p.muted,14,'end');
    read('Per pass|每次变化',level(fall));read('Repeats counted|计入的回响数',last);
    read('Last counted onset|最后计入的起点',ms(last*delay));
    return [signal('First 3 s|试听前 3 秒',3,t=>{
      const i=floor(t*1000/delay);return r**i*tapTone(t-i*delay/1000,420,.048);
    })];
  });
  lab('pingpong',({delay,width,gain},p,read)=>{
    const g=gain/100,u=width/100,weight=(i,ch)=>(1+(i%2===ch?1:-1)*u)/2;
    title(p,'Alternating taps|左右交替',ms(delay));
    [0,1].forEach(ch=>{
      const y=ch?171:98;
      p.text(17,y,ch?'R':'L');
      p.line(36,y,450,y,p.muted,1.4);
      seq(7,i=>p.rect(42+i*60,y-53*g**i*weight(i,ch),32,53*g**i*weight(i,ch),ch?p.purple:p.blue,2));
    });
    p.text(44,199,'0 s',p.muted,14);p.text(442,199,sec(delay*.006),p.muted,14,'end');
    read('Tap 1 left|首声左侧',pct(weight(0,0)));read('Tap 1 right|首声右侧',pct(weight(0,1)));
    read('Tap 2 mono mean|第二声单声道平均',pct(g/2));
    const voice=(t,ch)=>{const i=floor(t*1000/delay);return i>6?0:weight(i,ch)*g**i*tapTone(t-i*delay/1000,420,.055);};
    return [signal('Stereo|立体声',delay*.006+.12,voice,true),signal('Mono|单声道',delay*.006+.12,t=>(voice(t,0)+voice(t,1))/2)];
  });
  lab('predelay',({pre,rt,next},p,read)=>{
    const end=pre+1000*rt,x=linear(0,max(next,end)),tail=t=>-60*(t-pre)/(1000*rt);
    title(p,'Tail in dB|混响尾音电平',tr('Next attack|下次起音')+' · '+ms(next));
    seq(4,i=>{p.line(38,48+i*44,442,48+i*44,p.faint);p.text(32,53+i*44,-20*i,p.muted,13,'end');});
    p.line(x(pre),48,x(end),180,p.blue,3);
    pin(p,x(next),42,181);
    p.text(38,204,'0 s',p.muted,14);p.text(442,204,ms(max(next,end)),p.muted,14,'end');
    read('−60 dB at|到达 −60 dB',ms(end));read('At next attack|下次起音时',next>=pre?level(tail(next)):tr('Before tail|尾音未开始'));
    return one((t,ch,i,sr)=>.65*tapTone(t,330,.065)+(t*1000<pre?0:.30*amp(tail(t*1000))*noise(i-round(sr*pre/1000))),end/1000+.2);
  });
  lab('chorus',({base,depth,rate},p,read)=>{
    const delay=t=>base+depth*sin(tau*rate*t),k=tau*rate*depth/1000;
    title(p,'Delay in ms|延迟毫秒数',hz(rate));
    ticks(p,4,i=>sec(i));
    p.line(38,181-3.7*base,442,181-3.7*base,p.muted,1.4,'4 4');
    plot(p,t=>181-3.7*delay(4*t));
    read('Delay|延迟',f(base-depth)+'–'+ms(base+depth));read('Slowest|最低频率',hz(330*(1-k)));read('Fastest|最高频率',hz(330*(1+k)));
    const wet=t=>sine(330,t-delay(t)/1000);
    return [signal('Moving voice|调制声部',2.6,wet),signal('With dry|加入干声',2.6,t=>.60*sine(330,t)+.40*wet(t))];
  });
  // Mastering. An arithmetic illustration of loudness gating accepts block
  // values as inputs. It does not attempt to be a compliant programme meter.
  lab('meters',({peak,duty},p,read)=>{
    const r=duty/100,rms=peak+10*log10(r/2);
    title(p,'Sine with silence|间歇正弦波',pct(r));
    scope(p,t=>t<=r?amp(peak)*sin(tau*20*t):0,82,40);
    meter(p,'Peak|峰值',peak,145,p.purple);
    meter(p,'RMS|均方根',rms,187,p.blue);
    read('Peak|峰值',level(peak,' dBFS'));read('RMS|均方根',level(rms,' dBFS'));read('Crest factor|峰均比',level(peak-rms));
    return one(t=>t<r?amp(peak)*sine(400,t):0,1);
  });
  const averageLevel=arr=>10*log10(sum(arr.map(x=>10**(x/10)))/arr.length);
  lab('loudness',({main,quiet,count},p,read)=>{
    const blocks=[main,main,main,main,...Array(count).fill(quiet)],a=blocks.filter(v=>v>-70),rel=averageLevel(a)-10;
    const kept=a.filter(v=>v>rel),x=linear(0,blocks.length),y=linear(-80,0,180,40);
    title(p,'Measured blocks|测量块','LUFS');
    blocks.forEach((v,i)=>p.rect(x(i)+2,y(v),404/blocks.length-4,180-y(v),v>-70&&v>rel?p.blue:p.muted,2,.76));
    [-70,rel].forEach((v,i)=>p.line(33,y(v),447,y(v),i?p.orange:p.purple,2,'4 4'));
    p.text(38,205,'−70 LUFS',p.purple,14,'start');p.text(442,205,level(rel,' LUFS'),p.orange,14,'end');
    read('Above absolute|过绝对门限',a.length);read('Above both|过双门限',kept.length);
    read('Ungated|无门限',level(averageLevel(blocks),' LUFS'));read('Gated|有门限',level(averageLevel(kept),' LUFS'));
  });
  lab('truepeak',({phase,peak},p,read)=>{
    const wave=t=>amp(peak)*sin(phase*PI/180+tau*t/4),sample=max(...seq(4,i=>abs(wave(i))));
    title(p,'48 kHz · 12 kHz sine|48 kHz · 12 kHz 正弦波','±1');
    [55,175].forEach(y=>p.line(38,y,442,y,p.muted,1.3,'4 3'));
    scope(p,u=>wave(u*8),115,60);
    steps(8,(u,i)=>{p.dot(38+404*u,115-60*wave(i),5,p.orange);p.text(38+404*u,209,i,p.muted,13);});
    read('Sample peak|样本峰值',level(db(sample),' dBFS'));
    read('Sine peak|正弦峰值',level(peak,' dBTP'));read('Gap|差值',level(peak-db(sample)));
  });
  lab('ceiling',({drive,ceiling,release},p,read)=>{
    const positions=[0,140,420],peaks=[-8,-3,-6].map(v=>v+drive);
    const gr=t=>max(0,...positions.map((v,i)=>v>t?0:(peaks[i]-ceiling)*exp(-(t-v)/release)));
    const x=linear(0,600),y=linear(-19,12,180,41);
    title(p,'Input and limited peaks|输入与限幅后峰值',level(ceiling,' dBFS'));
    ticks(p,3,i=>ms(i*200));
    p.line(32,y(ceiling),449,y(ceiling),p.muted,1.3,'4 3');
    positions.forEach((t,i)=>{
      const m=x(t),v=peaks[i],a=v-gr(t);
      p.rect(m,y(v),12,180-y(v),p.orange,2);
      p.rect(m+14,y(a),12,180-y(a),p.blue,2);
    });
    plot(p,u=>179-5*gr(u*600),p.purple,38,442,600);
    read('Largest cut|最大衰减',level(gr(140)));
    read('Third cut|第三次衰减',level(gr(420)));read('Third output|第三次输出',level(peaks[2]-gr(420),' dBFS'));
  });
  lab('reference',({a,b,trim},p,read)=>{
    const r=b+trim-a;
    title(p,'Matched excerpts|对应选段','LUFS');
    [a,b,b+trim].forEach((v,i)=>row(p,['A','B','B + trim|B 调整后'][i],level(v,' LUFS'),63+i*56,[p.blue,p.muted,p.purple][i],(v+40)/46));
    read('Match B|匹配 B 所需',level(a-b));read('Remaining gap|剩余差值',level(r,' LU'));
    read('B adjusted|B 调整后',level(b+trim,' LUFS'));
  });
  // Delivery. Endpoint conventions and byte counts exclude file headers.
  lab('range',({lead,tail,pad},p,read)=>{
    const start=lead/1000,body=8,end=start+body,x=linear(0,14);
    title(p,'Body · 8 s|主体 · 8 秒','0–14 s');ticks(p,7,i=>2*i);
    region(p,x(start),x(end),65,62,p.blue,'8 s');
    if(tail)p.path('M'+x(end)+' 65 L'+x(end+tail)+' 127 H'+x(end)+' Z',p.purple,2,p.purple,.26);
    region(p,x(0),x(end+pad),144,26,p.green);
    pin(p,x(end+pad),43,178);
    read('Rendered|导出时长',sec(end+pad));read('Tail lost|截断尾音',sec(max(0,tail-pad)));
    read('Extra end silence|额外尾部留白',sec(max(0,pad-tail)));
  });
  lab('resample',({rate,freq,filter},p,read)=>{
    const limit=rate/2,fold=abs(freq-rate*round(freq/rate)),drop=filter&&freq>=limit;
    const x=linear(0,48);
    title(p,'96 kHz → '+rate+' kHz',tr('Half rate|半采样率')+' · '+f(limit)+' kHz');
    ticks(p,4,i=>i*12);
    p.rect(38,45,x(limit)-38,137,p.green,1,.12);
    pin(p,x(limit),44,182,p.muted);
    p.line(x(freq),111,x(freq),55,p.orange,6);
    p.line(38,111,442,111,p.muted);
    if(!drop)p.line(x(fold),173,x(fold),119,p.blue,6);
    if(freq!==fold&&!drop)p.arrow(x(freq),105,x(fold),133,p.purple,2);
    read('Input|输入',freq+' kHz');read('Unfiltered fold|未滤波时折回',f(fold)+' kHz');
    read('Output|输出',drop?tr('Removed|已滤除'):f(fold)+' kHz');
  });
  lab('wordlength',({bits,level:v,noise:on},p,read)=>{
    const step=2**(1-bits),a=amp(v);
    const source=i=>a*sine(3,i/96),error=i=>round(source(i)/step+on*.5*(noise(i*2)-noise(i*2+1)))-source(i)/step;
    title(p,'Error in LSB|误差（LSB）',on?'TPDF':'Round|舍入');
    p.line(38,116,442,116,p.muted);
    [56,176].forEach(y=>p.line(38,y,442,y,p.faint,1.2,'4 4'));
    const values=seq(96,error);
    values.forEach((v,i)=>p.line(40+i*4.2,116,40+i*4.2,116-v*48,i%2?p.purple:p.blue,2.5));
    p.text(240,204,'96 samples|96 个样本',p.muted,14);
    read('Step|步长',f(step,8));read('Signal peak|信号峰值',f(a/step,3)+' LSB');
    read('RMS error|均方根误差',f(sqrt(sum(values.map(n=>n*n))/96),3)+' LSB');
  });
  lab('stems',({trim,shift,include},p,read)=>{
    const part=t=>.30*sine(500,t),ret=t=>.12*sine(1500,t);
    const residue=t=>part(t)-amp(trim)*part(t-shift/48000)+(1-include)*ret(t);
    const rms=sqrt(sum(seq(96,i=>residue(i/48000)**2))/96);
    title(p,'Residual after subtraction|相减后的残余','48 kHz');
    scope(p,u=>part(.006*u)+ret(.006*u),77,75,p.muted);
    scope(p,u=>residue(.006*u),163,47,p.blue);
    read('Shift|时移',ms(shift/48));read('Residual RMS|残余均方根',level(db(rms),' dBFS'));
    read('Null|抵消',tr(rms<1e-9?'Complete|完全抵消':'Residual|仍有残余'));
    return [signal('Residual|试听残余',1.2,residue)];
  });
  lab('handoff',({bars,tempo,stems,tail},p,read)=>{
    const t=240*bars/tempo+tail,frames=round(t*48000),bytes=frames*6;
    title(p,'48 kHz · 24-bit stereo|48 kHz · 24 位立体声',tr('Master + stems|母带与分组分轨'));
    const h=123/(stems+1);
    seq(stems+1,i=>{
      const x=429*tail/t;
      p.rect(25,48+i*h,429-x,h-2,i?p.blue:p.purple,2,.74);
      if(x)p.rect(454-x,48+i*h,x,h-2,p.green,2);
    });
    p.text(25,200,'0 s',p.muted,14,'start');p.text(454,200,sec(t),p.muted,14,'end');
    read('Files|文件数',stems+1);read('Frames per file|每文件采样帧数',frames);
    read('One file|单文件',f(bytes/1e6,3)+' MB');read('PCM total|总数据量',f(bytes*(stems+1)/1e6,3)+' MB');
  });
})();
