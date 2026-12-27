/* How Things Work. Quantitative readings use the assumptions in each chapter.
   Animations slow down rapid processes. Each one stays still until Play is pressed. */
(() => {
  'use strict';
  const D = MA.diagram;
  const {fmt:f, tr, seq, clamp} = D;
  const pi = Math.PI, tau = 2*pi, rad = pi/180;
  const {sin, cos, sqrt, abs, hypot} = Math;
  const metres = m => f(m)+' m', secs = t => f(t)+' s', deg = a => f(a,1)+'°';
  const watts = n => f(n)+' W', pct = n => f(n*100,1)+'%';
  const metal = 'var(--deemph)';
  function wheel(p,x,y,r,a,c,n=6) {
    p.dot(x,y,r,p.paper,c,3);
    seq(n,i=>{
      const t = a + i*tau/n;
      p.line(x,y,x+r*cos(t),y+r*sin(t),i ? metal : c,2.5);
    });
    p.dot(x,y,4,c);
  }
  function rays(p, x,y,r,a,n,c) {
    seq(n,i=>{
      const th = a + tau*i/n;
      p.line(x+r*cos(th),y+r*sin(th),x+(r+4)*cos(th),y+(r+4)*sin(th),c,2.3);
    });
  }
  const chainRun = (p,a,b,c,angle) => {
    const line=p.line(...a,...b,c,5,'3 7');
    line.setAttribute('stroke-dashoffset',angle);
  };
  D('bicycle',({front,rear,rpm},p,read,t)=>{
    const ratio=front/rear,a=tau*rpm*t/180,R=.96*front,r=.96*rear;
    const x=119, y=108, z=357, alpha=Math.asin((R-r)/(z-x));
    wheel(p,z,y,76,a*ratio,metal,10);
    wheel(p,z,y,r,a*ratio,p.orange,5);
    wheel(p,x,y,R,a,p.blue,5);
    rays(p,x,y,R,a,front,p.blue);
    rays(p,z,y,r,a*ratio,rear,p.orange);
    for(const side of [-1,1]) {
      chainRun(p,[x+R*sin(alpha),y+side*R*cos(alpha)],[z+r*sin(alpha),y+side*r*cos(alpha)],p.muted,(side*a*R)%10);
    }
    const pedal=[x+73*cos(a), y+73*sin(a)];
    p.line(x,y,...pedal,p.ink,5);
    p.rect(pedal[0]-13,pedal[1]-4,26,8,p.muted,3);
    p.text(x,204,front+tr(' teeth| 齿'));
    p.text(z,204,rear+tr(' teeth| 齿'));
    read('Wheel turns / crank turn|每圈脚踏带动后轮', f(ratio,3));
    read('Travel per turn|每圈行程',metres(2.1*ratio));
    read('Speed|速度',f(2.1*ratio*rpm*.06)+' km/h');
    read('Rear / crank torque|后轮与曲柄转矩比',f(1/ratio,3));
  },true);
  D('pulley',({pairs,load,rise},p,read)=>{
    const y=140-28*rise,x=190-40*pairs;
    // The anchored strand is stationary. Each moving sheave adds twice the
    // block's travel to the rope passing the next fixed sheave.
    const turn=28*rise/20;
    p.line(x-17,16,x+80*pairs+17,16,p.muted,5);
    const rope=p.blue;
    for(let i=0;i<pairs;i++){
      const a=x+80*i;
      p.line(a,i?39:16,a,y,rope,3);
      wheel(p,a+20,y,19,-(2*i+1)*turn,p.green,4);
      p.path('M'+a+','+y+'a20 20 0 0 0 40 0V39',rope,3);
      wheel(p,a+60,39,19,2*(i+1)*turn,p.orange,4);
      p.line(a+60,16,a+60,39,p.muted,3);
      p.path('M'+(a+40)+',39a20 20 0 0 1 40 0',rope,3);
      p.line(a+20,y,a+20,y+28,p.muted,3);
    }
    const end=x+80*pairs;
    p.line(end,39,end,109,p.blue,3);
    p.arrow(end,108,end,146,p.blue,3);
    p.rect(x+7,y+28,pairs*80-54,10,p.muted,4);
    const mid=190-20;
    p.rect(mid-50,y+36,100,38,p.purple,6,.17,p.purple);
    p.text(mid,y+61,load+' N');
    p.text(405,98,'Pull|拉力',p.muted);
    p.text(405,120,f(load/(pairs*2))+' N');
    read('Supporting strands|承重绳段',2*pairs);
    read('Pull|拉力',f(load/(pairs*2))+' N');
    read('Rope hauled|拉绳长度',metres(2*pairs*rise));
    read('Work|做功',f(load*rise)+' J');
  });
  D('lift',({cargo,offset,height},p,read)=>{
    const x=215,y=140-3*height, z=50+3*height;
    wheel(p,x,43,32,3*height/32,p.purple);
    p.path('M183 '+y+'V43a32 32 0 0 1 64 0V'+z,p.muted,3);
    p.rect(143,y,80,59,p.blue,4,.14,p.blue);
    p.rect(149,y+51-42*cargo/800,68,42*cargo/800,p.blue,2,.74);
    p.rect(231,z,32,56,p.orange,3,.5,p.orange);
    p.line(114,30,114,205,metal,1.5);
    p.line(297,30,297,205,metal,1.5);
    p.text(56,y+24,'Car|轿厢',p.muted,15);
    p.text(56,y+46,(1000+cargo)+' kg');
    p.text(380,z+24,'Counterweight|配重',p.muted,15);
    p.text(380,z+46,(1000+offset)+' kg');
    p.arrow(100,125,100,63,p.blue);
    p.arrow(314,63,314,125,p.orange);
    const diff=cargo-offset;
    read('Mass imbalance|质量差',diff+' kg');
    read('Net gain in potential energy|势能净增量',f(9.81*diff*height/1000)+' kJ');
    read('Drive|驱动',tr(!height || !diff?'No net work|净功为零':diff>0?'Adds energy|输入能量':'Absorbs energy|吸收能量'));
  });
  D('tap',({hot,cool},p,read,t)=>{
    const total=hot+cool;
    const T=total?(45*hot+15*cool)/total:null;
    p.path('M54 61H426M240 61V180',metal,42);
    p.path('M54 61H426M240 61V180',p.paper,35);
    for(const [x,q,c,label,sign] of [[54,hot,p.orange,'45 °C',-1],[426,cool,p.blue,'15 °C',1]]){
      if(q){
        p.line(x,61,240,61,c,q*3.8);
        seq(7,i=>p.dot(240+sign*(186-((t*70+i*26.57)%186)),61,1.7,p.paper));
      }
      p.text(x,23,label);
      p.text(x,113,f(q)+' L/min');
    }
    if(total) {
      const mix='hsl('+f(216-196*hot/total)+' 69% 51%)';
      p.line(240,61,240,183,mix,total*1.9);
      seq(6,i=>p.dot(240,64+(t*73+i*20)%118,1.7,p.paper));
      p.text(240,211,f(T,1)+' °C');
    } else p.text(240,211,'Off|关闭');
    read('Flow rate|出水流量',f(total)+' L/min');
    read('Warm share|温水占比',total?pct(hot/total):'—');
    read('Outlet|出口温度',total?f(T,1)+' °C':'—');
  },true);
  D('jack',({ratio,force,stroke},p,read)=>{
    const y1=59+stroke*.5, y2=118-stroke*.5/ratio**2;
    p.line(103,157,336,157,p.muted,23);
    p.line(103,157,336,157,p.blue,17);
    for (const [x,w,y,dir,c] of [[103,38,y1,1,p.blue],[336,38*ratio,y2,-1,p.orange]]){
      p.rect(x-w/2,y,w,159-y,p.blue,0,.35);
      p.path('M'+(x-w/2)+' 34V166H'+(x+w/2)+'V34',p.muted,2.5);
      p.rect(x-w/2,y-7,w,9,c,1);
      p.arrow(x,dir===1?y-51:y-13,x,dir===1?y-13:y-51,c,3);
      p.text(x,196, f(dir===1?stroke:stroke/ratio**2)+' mm');
    }
    read('Area gain|面积比',f(ratio**2)+' ×');
    read('Output force|输出力',f(force*ratio**2)+' N');
    read('Output movement|输出位移',f(stroke/ratio**2)+' mm');
    read('Work|做功',f(force*stroke/1000)+' J');
  });
  D('siphon',({drop,crest},p,read,t)=>{
    // Both heads use 50 px per metre. Draw a thinner pipe and lower lip
    // for a very low crest so the pipe still clears the vessel.
    const y=93-50*crest, out=93+drop*50;
    const rim=93-Math.min(28,17*crest), bore=Math.min(21,43*crest);
    p.rect(34,93,169,98,p.blue,2,.24);
    p.path('M34 '+rim+'V191H203V'+rim,p.muted,Math.min(3,16*crest));
    const bend=Math.min(18,out-y);
    const route='M132 160V'+(y+18)+'q0 -18 18 -18H'+(310-bend)+'q'+bend+' 0 '+bend+' '+bend+'V'+out;
    p.path(route,p.muted,bore);
    p.path(route,p.blue,bore*2/3);
    const mark=p.path(route,p.paper,Math.min(3,bore*.22));
    mark.setAttribute('stroke-dasharray','3 14');
    mark.setAttribute('stroke-dashoffset',(-30*t*sqrt(2*9.81*drop))%17);
    p.line(36,93,434,93,p.blue,1.5,'4 4');
    p.line(311,y,350,y,p.muted,1.5,'3 3');
    p.arrow(344,92,344,y,p.green,2);
    p.text(365,Math.min(82,(93+y)/2+5),metres(crest),p.muted,15,'start');
    if(drop>.14)p.arrow(344,94,344,out,p.orange,2);
    p.text(365,Math.max(114,(out+93)/2+5),metres(drop),p.muted,15,'start');
    p.text(117,213,'Reservoir|水槽');
    read('Driving head|驱动水头',metres(drop));
    read('Ideal exit speed|理想流速',f(sqrt(2*9.81*drop))+' m/s');
    read('Crest pressure deficit|管顶低于大气压',f(9.81*(drop+crest))+' kPa');
  },true);
  D('kettle',({amount,watts:w,eff},p,read,t)=>{
    const q=amount*4.18*80, seconds=q*1000/(w*eff/100);
    p.path('M120 52H206L217 167Q217 179 203 179H77Q63 179 63 165L77 82L40 48L81 57L87 52Z',p.muted,3);
    p.path('M211 70C271 53 280 154 219 159',p.muted,11);
    const h=95*amount/2;
    p.rect(80,164-h,120,h,p.blue,3,.3);
    p.path('M85 157H192V147H85V137H192',p.orange,4);
    p.rect(74,180,136,13,p.muted,5);
    p.rect(91,41,109,7,p.purple,3);
    p.line(130,32,155,32,p.purple,9);
    p.path('M65 62C132 74 187 28 231 74',p.blue,2).setAttribute('stroke-dasharray','4 4');
    p.rect(224,71,30,14,p.green,3);
    seq(4,i=>p.dot(78+(i*47)%112,114-63*((i*.4+t*.31)%1),2.7,p.blue));
    p.text(283,60,'Steam switch|蒸汽开关',p.muted,15,'start');
    p.arrow(285,69,259,76,p.muted,1.6);
    p.text(283,117,'20 °C → 100 °C',p.ink,16,'start');
    p.text(283,155,watts(w*eff/100),p.orange,19,'start');
    p.text(283,178,'to water|传给水',p.muted,14,'start');
    read('Water heat gain|水吸收的热量',f(q)+' kJ');
    read('Energy drawn|耗电量',f(q/36/eff,4)+' kWh');
    read('Time|时间',secs(seconds));
  },true);
  D('fridge',({cool,work},p,read,t)=>{
    p.rect(22,34,142,157,p.blue,12,.11,p.faint);
    p.rect(314,34,144,157,p.orange,12,.1,p.faint);
    p.text(92,23,'Cold space|箱内');
    p.text(387,23,'Room|室内');
    const coil='M267 51H343V76H418V105H343V133H418V165H244H137V137H62V108H137V79H62V51Z';
    p.path(coil,p.muted,4);
    const moving=p.path(coil,p.paper,2.3);
    moving.setAttribute('stroke-dasharray','2 12');
    moving.setAttribute('stroke-dashoffset',-t*29%14);
    p.rect(210,35,60,32,p.purple,6,.95);
    p.text(240,25,'Compressor|压缩机',p.ink,14);
    p.text(240,57,watts(work),'#fff',14);
    p.arrow(5,116,47,116,p.blue,3);
    p.arrow(425,116,469,116,p.orange,3);
    p.text(93,211,watts(cool),p.ink,16);
    p.text(385,211,watts(cool+work),p.ink,16);
    p.path('M223 152L257 178V152L223 178Z',p.purple,2,p.purple);
    p.text(240,201,'Expansion|节流',p.muted,14);
    p.text(176,109,'Vapour|蒸气',p.muted,13,'start');
    p.text(302,109,'Liquid|液体',p.muted,13,'end');
    read('To room|向室内放热',watts(cool+work));
    read('Cooling COP|制冷系数',f(cool/work));
    read('Net with door open|开门时净加热功率',watts(work));
  },true);
  D('thermostat',({centre,band,outside},p,read)=>{
    const low=centre-band/2,high=centre+band/2;
    const {X,Y}=p.chart('60 min','Room temperature|室温',52,46,389,129);
    const y=T=>Y((T-15)/12);
    const series=[];
    let T=low, heat=false, count=0, on=0;
    for(const b of [high,low]) {
      p.line(X(0),y(b),X(1),y(b),p.faint,1.2,'4 4');
    }
    p.text(X(1),25,f(low)+'–'+f(high)+' °C',p.muted,15,'end');
    for(let i=0;i<=600;i++) {
      if (!heat && T<=low) { heat=true;if(i<600)count++; }
      if (heat && T>=high) heat=false;
      series.push([X(i/600),y(T)]);
      if(i===600)break;
      if(heat){
        on++;
        p.rect(X(i/600),46,.85,129,p.orange,0,.16);
      }
      T+=.1*((heat ? .7 : 0)-.02*(T-outside));
    }
    p.curve(series,p.blue,2.7);
    p.rect(52,191,15,12,p.orange,2,.4);
    p.text(77,202,'Heating|加热中',p.muted,14,'start');
    read('Heater starts|启动次数',count);
    read('Time heating|开启时长',f(on/10,1)+' min');
    read('End temperature|最终室温',f(T,2)+' °C');
  });
  D('battery',({capacity,level,power},p,read)=>{
    const total=3.8*capacity/1000, rem=total*level/100;
    p.rect(46,32,370,77,'none',10,1,p.muted,4);
    p.rect(418,51,15,39,p.muted,4);
    p.rect(54,40,354*level/100,61,level>20?p.green:p.orange,4,.79);
    for(let i=1;i<10;i++)p.line(54+35.4*i,40,54+35.4*i,101,p.paper,2);
    p.text(230,140,level+'%  ·  '+f(rem)+' Wh',p.ink,19);
    const n=rem/power;
    const hPerBox=n>24?2:1;
    const boxes=Math.ceil(n/hPerBox);
    for (let i=0; i<24;i++){
      p.rect(44+16*i,158,13,17,p.faint,2,.44);
      if (i<boxes)p.rect(44+16*i,158,13*clamp(n/hPerBox-i,0,1),17,p.blue,2);
    }
    p.text(235,203,tr('One block|每格')+' = '+hPerBox+' h',p.muted,15);
    read('Full capacity|满电能量',f(total)+' Wh');
    read('Remaining energy|剩余能量',f(rem)+' Wh');
    read('Ideal runtime|理想续航',f(n,2)+' h');
  });
  D('dimmer',({duty,freq},p,read)=>{
    const period=1000/freq, dp=duty/100;
    p.dot(92,102,56,p.amber,p.muted,2,dp);
    p.path('M67 101q0 -30 25 -30t25 30Q118 123 107 132H77Q67 123 67 101Z',p.muted,3,p.amber,dp);
    p.rect(77,136,30,17,p.muted,3);
    p.text(92,193,duty+'%');
    const { X, Y }=p.chart('10 ms','Drive|驱动',182,49,256,114);
    const points=[];
    for(let i=0;i<10/period-1e-6;i++){
      const l=X(i*period/10),r=X(Math.min(1,(i+dp)*period/10));
      p.rect(l,49,r-l,114,p.blue,0,.18);
      if(dp>0)points.push([l,Y(.9)],[r,Y(.9)]);
      if(dp<1 && r<X(1))points.push([r,Y(0)],[X((i+1)*period/10),Y(0)]);
    }
    // A non-integral number of periods may fit in the 10 ms window.
    p.curve(points.map(([x,y])=>[Math.min(X(1),x),y]),p.blue,2.6);
    read('Period|周期',f(period,3)+' ms');
    read('Pulse width|脉宽',f(dp*period,3)+' ms');
    read('Mean current at 20 mA peak|峰值 20 毫安的平均电流',f(20*dp)+' mA');
  });
  D('motor',({supply,speed},p,read,t)=>{
    // Permanent-magnet motor with k_e = k_t = 0.03 SI, R = 2 ohms.
    const voltage=speed*.03,current=(supply-voltage)/2;
    const a=t*speed/75;
    for(const [x,c,s] of [[17,p.orange,'N'],[184,p.blue,'S']]){
      p.rect(x,57,40,104,c,4,.85);
      p.text(x+20,113,s,p.paper,21);
    }
    for(let j=0;j<5;j++)p.arrow(63,73+18*j,175,73+18*j,p.faint,1.3);
    p.dot(120,109,56,p.paper,p.muted,2,.82);
    const r=p.rect(78,95,84,28,'none',8,1,p.purple,5);
    r.setAttribute('transform','rotate('+a/rad+' 120 109)');
    p.dot(120,109,9,p.muted);
    p.dot(120+38*cos(a),109+38*sin(a),5,p.green);
    p.text(120,196,speed+' rad/s');
    for(const [y,c,v,name] of [[57,p.blue,supply,'Applied|外加电压'],[124,p.orange,voltage,'Back EMF|反电动势']]){
      p.text(252,y-12,name,p.ink,15,'start');
      p.text(455,y-12,f(v)+' V',p.muted,15,'end');
      p.rect(252,y,204,20,p.faint,3,.3);
      p.rect(252,y,17*v,20,c,3);
    }
    p.text(354,195,current<0?'Generating|发电':current>0?'Motoring|电动':'Balanced|平衡');
    read('Current|电流',f(current,3)+' A');
    read('Torque|转矩',f(current*30,2)+' mN·m');
    read('Copper loss|铜损',watts(2*current**2));
  },true);
  D('lens',({object:u,focal:F,sensor:s},p,read)=>{
    const v=F*u/(u-F), h=40, m=v/u, x=254, y=102;
    // Different object and image side scales would bend the centre ray. Fit both with one scale.
    const scale=Math.min(222/u,187/Math.max(v,s,2*F)), X=mm=>x+mm*scale;
    p.line(17,y,464,y,metal,1.6);
    p.path('M254 29Q226 102 254 178Q282 102 254 29Z',p.blue,2,p.blue,.12);
    p.arrow(X(-u),y,X(-u),y-h,p.muted,3.6);
    p.line(X(s),30,X(s),178,p.green,3,'4 4');
    for (const sign of [-1,1])p.dot(X(sign*F),y,3.5,p.muted);
    const a=X(v);
    p.curve([[X(-u),y-h],[x,y-h],[a,y+m*h]],p.orange,2.3);
    p.line(X(-u),y-h,a,y+m*h,p.blue,2.2);
    p.arrow(a,y,a,y+m*h,p.purple,3);
    p.dot(a,y+m*h,4,p.purple);
    p.text(25,25,'Object|物体',p.muted,15,'start');
    p.text(254,20,'Lens|透镜',p.muted,15);
    p.text(453,22,'Sensor|传感器',p.green,15,'end');
    p.text(244,208,tr('Focus distance behind lens|像距')+' '+f(v)+' mm');
    read('Image distance|像距',f(v,2)+' mm');
    read('Magnification|放大率',f(-m,3)+' ×');
    read('Sensor offset|离焦量',f(s-v,2)+' mm');
  });
  D('aperture',({fstop:N,duration:t},p,read)=>{
    for(const [x,n,ms] of [[116,4,8],[361,N,t]]){
      const R=126/n;
      p.dot(x,95,70,p.ink,p.faint,2,.84);
      p.dot(x,95,R,p.paper);
      for(let j=0;j<8;j++) {
        const a=tau*j/8;
        p.line(x+R*cos(a),95+R*sin(a),x+69*cos(a+.38),95+69*sin(a+.38),p.faint,1.8);
      }
      p.dot(x,95,R,p.amber,'none',0,Math.min(1,ms/40));
      p.text(x,196,'f/'+f(n)+'   ·   '+ms+' ms');
    }
    const rel=(4/N)**2*t/8;
    read('Opening at 50 mm|焦距 50 毫米时的孔径',f(50/N)+' mm');
    read('Relative exposure|相对曝光量',f(rel,3)+' ×');
    read('Exposure difference|曝光差',f(Math.log2(rel))+' EV');
  });
  D('shutter',({rpm,scan,angle},p,read,t)=>{
    // In each row intersect the three rotating triangular blades with a horizontal scan line.
    const base=angle*rad+rpm/60*tau*t/45, delta=tau*rpm/60*scan/1000;
    for(const [cx,turn,title] of [[119,0,'One instant|同一时刻'],[361,delta,'Row by row|逐行读出']]){
      p.dot(cx,96,85,p.blue,p.faint,2,.08);
      const paths=['','',''];
      for(let row=-81;row<=81;row++){
        for(let j=0;j<3;j++){
          const a=base+turn*(row+81)/162+j*tau/3;
          const poly=[[0,0],[75,-22],[79,10],[24,12]].map(([x,y])=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]);
          const hits=[];
          poly.forEach(([x1,y1],i)=>{
            const [x2,y2]=poly[(i+1)%poly.length];
            if((y1<=row && y2>row)||(y2<=row&&y1>row))hits.push(x1+(x2-x1)*(row-y1)/(y2-y1));
          });
          if(hits.length===2)paths[j]+='M'+(cx+hits[0]).toFixed(2)+' '+(96+row)+'H'+(cx+hits[1]).toFixed(2);
        }
      }
      paths.forEach((s,i)=>p.path(s,[p.blue,p.orange,p.purple][i],1.45));
      p.dot(cx,96,12,p.muted,p.paper,3);
      p.text(cx,209,title);
    }
    read('Turn during scan|扫描期间转过',deg(delta/rad));
    read('Revolutions / s|每秒转数',f(rpm/60));
    read('Readout span|读出时长',f(scan)+' ms');
  },true);
  D('speaker',({freq,amplitude},p,read,t)=>{
    const phase=tau*t*freq/420, A=amplitude/100;
    const move=8*A*cos(phase);
    p.rect(24,82,53,48,p.purple,4,.9);
    p.path('M'+(91+move)+' 84L131 36V176L'+(91+move)+' 128Z',p.muted,2.5,p.blue,.27);
    p.rect(52+move,90,40,32,p.orange,3,.8);
    p.line(131,34,131,178,p.muted,5);
    const lambda=340/freq;
    for(let i=0;i<29;i++)for(let j=0;j<8;j++){
      const dx=8*A*cos(phase-tau*(i/28)/lambda);
      p.dot(153+10.65*i+dx,50+16*j,i===11?3.6:2.3,i===11?p.orange:p.blue);
    }
    p.arrow(149,24,449,24,p.muted,2);
    p.text(69,200,'Cone|纸盆',p.ink,15);
    p.text(305,200,'Air over 1 m|一米范围内的空气',p.muted,15);
    read('Wavelength|波长',metres(lambda));
    read('Period|周期',f(1000/freq,3)+' ms');
    read('Sound speed|声速','340 m/s');
  },true);
  D('sampling',({tone,rate},p,read)=>{
    const alias=tone-Math.round(tone/rate)*rate, span=.005;
    const {X,Y,plot}=p.chart('5 ms','Signal and samples|信号与采样点',30,43,420,132);
    const wave=(x,hz)=>.5+.44*sin(tau*hz*x*span);
    plot(x=>wave(x,tone),p.blue,2.5);
    if(alias!==tone)plot(x=>wave(x,alias),p.orange,2.6).setAttribute('stroke-dasharray','4 4');
    for(let i=0;i<=rate*span;i++){
      const x=i/(rate*span);
      p.dot(X(x),Y(wave(x,tone)),4.7,p.ink,p.paper,1.2);
    }
    p.text(31,203,alias===tone?'Below Nyquist|低于奈奎斯特频率':tone*2%rate===0?'Zero samples at this phase|此相位的采样值全为零':'Dashed · folded tone|虚线为折叠后的波形',p.muted,14,'start');
    read('Nyquist frequency|奈奎斯特频率',f(rate/2)+' Hz');
    read('Folded frequency|折叠后频率',f(abs(alias))+' Hz');
    read('Interval|采样间隔',f(1000/rate,3)+' ms');
  });
  D('quiet',({gain,delay,freq},p,read,t)=>{
    const a=gain/100, phi=tau*freq*delay/1000;
    const residual=hypot(1-a*cos(phi),a*sin(phi));
    const u=x=>tau*(freq*.004*x-.6*t);
    for(const [y,name,fn,c] of [[44,'Noise|噪声',x=>sin(u(x)),p.blue],[104,'Anti-noise|抵消声',x=>-a*sin(u(x)-phi),p.orange],[174,'Sum|合成声',x=>sin(u(x))-a*sin(u(x)-phi),p.green]]){
      p.line(109,y,453,y,p.faint,1);
      p.text(17,y+5,name,p.ink,15,'start');
      p.curve(seq(221,i=>[109+344*i/220,y-15*fn(i/220)]),c,2.6);
    }
    read('Phase error|相位误差',deg((phi/rad)%360));
    read('Residual amplitude|剩余振幅',pct(residual));
    read('Level change|声压级变化',residual<1e-9?tr('Ideal null|理想抵消'):f(20*Math.log10(residual),1)+' dB');
  },true);
  D('touch',({x,y,size},p,read)=>{
    const X=i=>93+37*i,Y=j=>37+30*j;
    let total=0,sx=0,sy=0;
    for (let i=0;i<=8;i++) {
      p.line(X(i),25,X(i),199,p.faint,1.5);
      p.text(X(i),17,i,p.muted,12);
    }
    for(let j=0;j<=5;j++){
      p.line(74,Y(j),405,Y(j),p.faint,1.5);
      p.text(59,Y(j)+4,j,p.muted,13);
      for(let i=0;i<=8;i++) {
        const q=Math.exp(-((i-x)**2+(j-y)**2)/(2*size**2));
        total+=q; sx+=i*q; sy+=j*q;
        p.dot(X(i),Y(j),4+10*sqrt(q),p.blue,'none',0,.18+.82*q);
      }
    }
    const a=sx/total,b=sy/total;
    p.dot(X(x),Y(y),19,p.orange,p.orange,2,.15);
    p.line(X(a)-8,Y(b),X(a)+8,Y(b),p.ink,2.5);
    p.line(X(a),Y(b)-8,X(a),Y(b)+8,p.ink,2.5);
    read('Finger|指尖',f(x)+', '+f(y));
    read('Weighted centre|加权中心',f(a)+', '+f(b));
    read('Error in grid units|误差（格）',f(hypot(a-x,b-y),3));
  });
  D('pixel',({red,green,blue},p,read)=>{
    const channels=[red,green,blue], rgb='rgb('+channels.join(',')+')';
    const decode=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
    const light=channels.map(c=>decode(c/255));
    const luminance=light[0]*.2126+light[1]*.7152+light[2]*.0722;
    p.rect(33,31,175,143,'#05070a',10);
    channels.forEach((q,i)=>{
      const sub='rgb('+channels.map((n,k)=>i===k?n:0).join(',')+')';
      p.rect(45+54*i,42,44,121,sub,5);
      p.text(67+54*i,198,'RGB'[i]+' '+q,p.ink,14);
    });
    p.arrow(222,103,258,103,p.muted);
    p.rect(273,31,175,143,rgb,10,1,p.faint,1.5);
    p.text(360,198,'Perceived blend|混合色');
    read('sRGB','#'+channels.map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase());
    read('Relative luminance|相对亮度',pct(luminance));
    read('Linear red|红通道线性值',f(light[0],3));
  });
  D('tilt',({angle,push},p,read)=>{
    const a=angle*rad, u=sin(a)+push,v=cos(a),rot=Math.atan2(u,v);
    p.rect(68,33,89,155,p.blue,14,.1,p.blue,3).setAttribute('transform','rotate('+angle+' 112 110)');
    p.dot(112-62*sin(a),110+62*cos(a),4,p.blue);
    p.arrow(112,110,112,203,p.muted);
    p.text(112,19,'Phone|手机',p.muted,15);
    p.line(209,110,460,110,metal,1.3);
    p.line(335,28,335,200,metal,1.3);
    p.path('M275 110a60 60 0 0 1 120 0',p.faint,1.3);
    p.arrow(335,110,335+60*sin(a),110-60*v,p.blue,4);
    p.arrow(335,110,335+60*u,110-60*v,p.orange,2.6);
    if (push!==0) p.line(335+60*sin(a),110-60*v,335+60*u,110-60*v,p.purple,2,'3 4');
    p.text(335,22,'Sensor axes|传感器坐标系',p.muted,15);
    p.text(335,211, tr('Indicated|测得')+' '+deg(rot/rad));
    read('Along x|横轴',f(u,3)+' g');
    read('Along y|纵轴',f(v,3)+' g');
    read('Indicated tilt|估计倾角',deg(rot/rad));
    read('Angle error|角度误差',deg(rot/rad-angle));
  });
  D('echo',({gap,speed},p,read,t)=>{
    const end=79+118*gap, duration=2*gap/speed;
    p.rect(19,65,58,93,p.muted,9);
    p.rect(59,79,25,22,p.blue,5);
    p.rect(59,121,25,22,p.orange,5);
    p.rect(end,28,14,158,p.faint,2,1,p.muted,1.5);
    for(let j=0;j<7;j++)p.line(end,42+j*21,end+14,31+j*21,p.muted,1);
    p.arrow(87,90,end-3,90,p.blue,2.4);
    p.arrow(end-3,132,87,132,p.orange,2.4);
    const fraction=(t/duration/90)%1;
    const x=83+2*Math.min(fraction,1-fraction)*(end-83);
    p.dot(x,fraction<.5?90:132,6,p.ink,p.paper,2);
    p.line(79,193,end,193,p.muted,1.5);
    p.text(239,211,metres(gap));
    read('Total path|总路程',metres(2*gap));
    read('Round trip|往返时间',f(duration*1000,3)+' ms');
    read('Half-time|单程时间',f(duration*500,3)+' ms');
  },true);
  D('quartz',({error,days},p,read)=>{
    const drift=days*86400*error/1e6, actual=32768*(1+error/1e6);
    for(const [x,t,c,k] of [[118,0,p.blue,'Reference|基准钟'],[359,drift,p.orange,'Watch|手表']]){
      p.dot(x,96,78,p.paper,p.muted,2.5);
      seq(60,i=>{
        const u=i*tau/60;
        const r=i%5===0?65:70;
        p.line(x+r*cos(u),96+r*sin(u),x+74*cos(u),96+74*sin(u),i%5===0?p.ink:p.faint,1.5);
      });
      const a=t*tau/60,b=t*tau/3600;
      p.line(x,96,x+45*sin(b),96-45*cos(b),p.muted,6);
      p.arrow(x,96,x+61*sin(a),96-61*cos(a),c,2.5);
      p.dot(x,96,4,c);
      p.text(x,205,k);
    }
    read('Crystal frequency|晶振频率',f(actual,4)+' Hz');
    read('Daily error|每天误差',f(error*.0864,4)+' s');
    read('Total offset|累计时差',f(drift,3)+' s');
  });
  D('gps',({bias,fix},p,read)=>{
    const error=(bias-fix)*.299792458;
    const x=233,y=106;
    for(const [dx,dy,c,k] of [[-32,-24,p.blue,'A'],[32,-24,p.orange,'B'],[0,40,p.green,'C']]){
      const r=hypot(dx,dy)+10*error;
      p.dot(x+dx,y+dy,r,c,c,2,.05);
      p.line(x+dx,y+dy,x,y,p.muted,1.4,'3 4');
      p.dot(x+dx,y+dy,5,c);
      p.text(x+dx+8,y+dy-6,k,p.ink,13,'start');
    }
    p.dot(x,y,4,p.ink,p.paper,1.6);
    p.text(16,46,'True range|真实距离',p.muted,14,'start');
    p.text(16,70,'4 km',p.ink,17,'start');
    p.text(459,132,'Adjusted|校正距离',p.muted,14,'end');
    p.text(459,157,f(4+error,3)+' km',p.ink,17,'end');
    read('Residual clock bias|剩余钟差',f(bias-fix)+' µs');
    read('Range error|距离误差',f(error*1000,1)+' m');
    read('Match at receiver|接收点吻合',tr(abs(error)<1e-7?'Yes|是':'No|否'));
  });
  D('stopping',({speed,wait,decel},p,read,t)=>{
    const v=speed/3.6, first=wait*v, brake=v*v/(2*decel), k=400/(brake+first), split=40+k*first;
    const u=t%(wait+v/decel+1), b=clamp(u-wait,0,v/decel);
    const x=40+k*(Math.min(u,wait)*v+v*b-.5*decel*b*b);
    p.rect(13,94,454,45,p.faint,5,.42);
    p.line(18,116,462,116,p.paper,2,'10 8');
    p.line(40,151,split,151,p.blue,8);
    p.line(split,151,440,151,p.orange,8);
    p.rect(x-24,78,48,18,p.purple,4);
    p.path('M'+(x-16)+' 79l7 -13h15l9 13Z',p.purple,2,p.blue,.3);
    for(const d of [-14,14])p.dot(x+d,95,7,p.ink,p.paper,2);
    p.line(split,106,split,167,p.muted,1.5,'3 3');
    p.text(41,35,'Delay|反应阶段',p.blue,17,'start');
    p.text(438,35,'Braking|制动阶段',p.orange,17,'end');
    p.text(240,197,metres(first+brake),p.ink,19);
    read('Before braking|制动前',metres(first));
    read('Under braking|制动中',metres(brake));
    read('Total distance|总距离',metres(first+brake));
    read('Total time|总时间',secs(wait+v/decel));
  },true);
  D('abs',({speed,slip},p,read,t)=>{
    const s=slip/100,v=speed*(1-s),rot=t*v/5;
    const grip=x=>x<.16?.9*(2*x/.16-(x/.16)**2):.9-.32*(x-.16)/.84;
    wheel(p,104,113,62,rot,p.muted,8);
    p.line(30,177,178,177,p.muted,3);
    const road=p.line(30,187,178,187,p.faint,3,'6 9');
    road.setAttribute('stroke-dashoffset',t*speed*62/5%15);
    p.arrow(36,26,165,26,p.blue);
    p.text(104,210,f(v)+' m/s');
    const {X,Y,plot}=p.chart('','Illustrative grip|附着力示意',218,49,222,128);
    p.text(327,202,'Slip|滑移率');
    plot(grip,p.purple);
    p.dot(X(s),Y(grip(s)),6,p.orange);
    p.text(218,202,'0%',p.muted,14);
    p.text(440,202,'100%',p.muted,14,'end');
    read('Tread speed|轮缘线速度',f(v)+' m/s');
    read('Sliding speed|相对滑动速度',f(speed-v)+' m/s');
    read('Model grip coefficient|模型附着系数',f(grip(s),3));
  },true);
  D('regen',({speed,seconds,limit},p,read)=>{
    const energy=.5*1500*(speed/3.6)**2/1000;
    const peak=2*.8*energy/seconds, fraction=Math.min(1,limit/peak);
    const stored=energy*.8*(2*fraction-fraction**2), max=Math.max(limit,peak,5)*1.1;
    const {X,Y}=p.chart(secs(seconds),'Power (kW)|功率（千瓦）',48,49,387,127);
    const y=k=>Y(k/max);
    p.path('M48 '+y(0)+'V'+y(peak)+'L435 '+y(0)+'Z',p.orange,2,p.orange,.13);
    p.curve([[48,y(0)],[48,y(Math.min(limit,peak))],[X(1-fraction),y(Math.min(limit,peak))],[435,y(0)]],p.green,2.2,p.green,.37);
    p.line(48,y(limit),435,y(limit),p.muted,1.6,'5 3');
    p.text(434,23,tr('Limit|上限')+' '+limit+' kW',p.muted,15,'end');
    p.text(48,204,'Green · stored|绿色为回收能量',p.green,15,'start');
    read('Kinetic energy|动能',f(energy,1)+' kJ');
    read('Stored|回收',f(stored,2)+' kJ');
    read('Stored fraction|回收率',pct(stored/energy));
    read('Remainder|未回收',f(energy-stored,1)+' kJ');
  });
  D('queue',({arrivals,service},p,read)=>{
    const rho=arrivals/service,stable=rho<1;
    const {X,Y,plot}=p.chart('Utilisation|利用率','Mean time in system|平均逗留时间',42,48,395,129);
    // Height uses W/(W + 10 min) so long finite waits stay visible.
    const y=r=>60/(60+10*(1-r)*service);
    plot(y,p.blue);
    p.line(437,48,437,177,p.orange,2,'4 4');
    p.text(42,204,'0%',p.muted,14);
    p.text(437,32,'ρ = 1',p.orange,14,'end');
    if(stable) {
      p.dot(X(rho),Y(y(rho)),6,p.purple);
      p.text(58,82,f(60/(service-arrivals))+' min',p.ink,17,'start');
    } else p.text(56,85,'No steady mean|无稳态均值',p.orange,17,'start');
    p.text(57,110,'Compressed scale|纵轴压缩显示',p.muted,13,'start');
    read('Demand / capacity|需求与能力之比',pct(rho));
    read('In queue|平均排队时间',stable?f(60*rho/(service-arrivals))+' min':'—');
    read('Including service|含服务时间',stable?f(60/(service-arrivals))+' min':'—');
  });
  D('buses',({delay,arrivals,hold},p,read)=>{
    // Two complementary gaps. Passenger boarding takes three seconds per rider.
    const gap=[delay],gain=1+2*arrivals*3/60-hold/100;
    for(let j=1;j<=8;j++)gap.push(Math.min(10,gap.at(-1)*gain));
    const {X,Y}=p.chart('','Headway (min)|车头时距（分）',52,45,382,128);
    for(const sign of [1,-1]){
      const c=sign===1?p.orange:p.blue;
      const coords=gap.map((e,i)=>[X(i/8),Y(.5+sign*e/20)]);
      p.curve(coords,c,2.5);
      for(const xy of coords)p.dot(...xy,3.6,c);
    }
    for(const n of [0,10,20])p.text(41,Y(n/20)+4,n,p.muted,14,'end');
    for(let i=0;i<9;i++)p.text(X(i/8),188,i,p.muted,13);
    p.text(243,208,'Stops|站次',p.muted,15);
    const end=gap.at(-1);
    read('Short gap|短间隔',f(10-end)+' min');
    read('Long gap|长间隔',f(10+end)+' min');
    read('Deviation multiplier|偏差倍率',f(gain,3)+' ×');
    read('Mean wait|平均候车',f(5+end**2/20)+' min');
  });
  D('signals',({speed,offset,depart},p,read)=>{
    const travel=200/(speed/3.6), events=[], waits=[];
    let arrive=depart;
    for(let i=0;i<3;i++){
      const phase=Math.round(((arrive-i*offset)%60+60)%60*1e9)/1e9;
      const wait=phase>=25?60-phase:0;
      events.push([arrive,i],[arrive+wait,i]);
      waits.push(wait);
      arrive+=wait+travel;
    }
    const limit=Math.max(150,Math.ceil(events.at(-1)[0]/30)*30+15);
    const X=t=>69+t/limit*380,Y=i=>161-i*60;
    for(let i=0;i<3;i++){
      p.text(60,Y(i)+5,i*200+' m',p.muted,14,'end');
      p.line(69,Y(i),449,Y(i),p.pink,6);
      for(let n=-2;n<=6;n++){
        const left=i*offset+60*n;
        if(left<limit&&left+25>0)p.line(X(Math.max(left,0)),Y(i),X(Math.min(limit,left+25)),Y(i),p.green,8);
      }
    }
    p.curve(events.map(([t,i])=>[X(t),Y(i)]),p.ink,2);
    events.forEach(([t,i],index)=>p.dot(X(t),Y(i),index%2?4.4:3,p.ink,p.paper,1.2));
    for(let n=0;n<=limit;n+=60)p.text(X(n),188,n+' s',p.muted,13);
    p.text(241,213,'Green segment · 25 seconds|绿色段为 25 秒绿灯',p.muted,14);
    read('One block|每段行程',secs(travel));
    read('Waiting|等候',secs(waits.reduce((a,b)=>a+b,0)));
    read('Total travel time|总用时',secs(events.at(-1)[0]-depart));
  });
})();
