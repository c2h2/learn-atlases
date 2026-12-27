/* Film & Animation Production Atlas. Classroom projections, shot timings
   and independent experiments for The Last Lamp. */
(() => {
  'use strict';
  const D = MA.diagram;
  const {fmt: f, tr, seq, clamp} = D;
  const sum = xs => xs.reduce((a,b) => a+b,0), mean = xs => sum(xs)/xs.length;
  const frac = x => clamp(x,0,1);
  const pc = (x,d=1) => f(x*100,d)+'%';
  const exp = (v,d=2) => v.toExponential(d).replace('e+','e');
  const nfmt = v => Math.abs(v)>0 && (Math.abs(v)<0.0001 || Math.abs(v)>=1e6) ? exp(v) : f(v,4);
  const colours = p => [p.blue,p.orange,p.green,p.purple,p.pink,p.amber];
  const start = (p,x,y,text,c=p.ink,s=15) => p.text(x,y,text,c,s,'start');
  const end = (p,x,y,text,c=p.ink,s=15) => p.text(x,y,text,c,s,'end');
  function hist(p,title,items,capacity) {
    const vals=items.map(r=>r[1]), top=capacity ?? Math.max(1e-10,...vals,0);
    const lo=Math.min(0,...vals);
    const x=v=>155+205*(v-lo)/(top-lo);
    const step=174/items.length;
    start(p,16,24,title);
    p.line(x(0),39,x(0),209,p.faint,1);
    items.forEach(([name,val,colour,label],i)=>{
      const y=38+step*(i+.5), h=Math.min(23,step*.56);
      start(p,16,y+5,name,p.muted,14);
      p.rect(155,y-h/2,205,h,p.faint,3,.23);
      p.rect(Math.min(x(val),x(0)),y-h/2,Math.abs(x(val)-x(0)),h,colour,3,.85);
      end(p,465,y+5,label??nfmt(val),p.ink,14);
    });
  }
  // Plot series in their own numerical domains, including signed/logarithmic axes.
  function chart(p,title,label,x0,x1,y0,y1,annot='') {
    const X=x=>76+(x-x0)/(x1-x0)*376, Y=y=>174-(y-y0)/(y1-y0)*129;
    start(p,17,23,title);
    if (annot) end(p,460,23,annot,p.muted,14);
    for(let j=0;j<5;j++){
      const v=y0+(y1-y0)*j/4;
      p.line(76,Y(v),452,Y(v),p.faint,1,'4 5');
      if(j%2===0)end(p,68,Y(v)+5,nfmt(v),p.muted,13);
    }
    if(y0<=0&&y1>=0)p.line(76,Y(0),452,Y(0),p.muted,1);
    start(p,76,200,nfmt(x0),p.muted,14);
    p.text(262,200,label,p.ink,14);
    end(p,452,200,nfmt(x1),p.muted,14);
    const path=(xy,c=p.blue,width=2.7)=>p.curve(xy.map(([x,y])=>[X(x),Y(y)]),c,width);
    const curve=(fn,c=p.blue,n=151)=>path(seq(n,i=>{const x=x0+(x1-x0)*i/(n-1);return [x,fn(x)];}),c);
    const dot=(x,y,c=p.orange,r=5)=>p.dot(X(x),Y(y),r,c,p.paper,1.5);
    const marker=x=>p.line(X(x),45,X(x),174,p.muted,1.4,'4 4');
    return {X,Y,path,curve,dot,marker};
  }
  function stack(p,x,y,w,h,parts) {
    const total=sum(parts.map(([v])=>v));
    for(const [v,c] of parts) {
      const piece=total ? v/total*w : 0;
      if(piece) p.rect(x,y,piece,h,c,1.5,.85);
      x+=piece;
    }
  }
  const series = (p,values,labels) => values.map((v,i)=>[labels[i],v,colours(p)[i]]);

  const pi=Math.PI,rad=pi/180,{cos,sin,tan,hypot,abs,log2,log10}=Math;
  const mix=(a,b,u)=>a+(b-a)*u, ease=u=>frac(u)**2*(3-2*frac(u));
  const signed=(v,d=2)=>(v>0?'+':'')+f(v,d);
  const frames=x=>f(x)+tr(' frames| 帧'), seconds=x=>f(x,3)+' s';
  const caption=(p,y,labels)=>labels.forEach(([s,c],i)=>{
    const x=18+(i+.5)*444/labels.length;
    p.line(x-22,y-19,x+22,y-19,c,4);
    p.text(x,y,s,p.ink,14);
  });
  const ruler=(p,y,marks,max,now=0,h=14)=>{
    let left=0;
    for (const [duration,colour] of marks) {
      p.rect(19+442*left/max,y,442*duration/max,h,1===marks.length?p.faint:colour,1,.86);
      left+=duration;
    }
    const x=19+442*now/max;
    p.line(x,y-6,x,y+h+5,p.ink,2);
    p.dot(x,y-6,3,p.ink);
  };
  // Nested viewports crop the drawing at the film gate.
  function clip(p,x,y,w,h,draw) {
    const node=p.add('svg',{x,y,width:w,height:h,viewBox:[x,y,w,h].join(' '),overflow:'hidden'});
    draw();
    while(node.nextSibling) node.appendChild(node.nextSibling);
  }
  function polygon(p,pts,fill,alpha=1,stroke='none',sw=1.5) {
    return p.path('M'+pts.map(pt=>pt.join(' ')).join('L')+'Z',stroke,sw,fill,alpha);
  }
  function ring(p,x,y,r,c,w=1.6) { p.dot(x,y,r,'none',c,w); }
  function glow(p,x,y,r,strength=1) {
    for(const [scale,o] of [[2.6,.1],[1.75,.24],[1,.95]]) p.dot(x,y,r*scale,'#ffc05c','none',0,strength*o);
    p.dot(x,y,r*.54,'#fff1a4','none',0,strength);
  }
  function cart(p,x,base,h,lit=true,lean=0,c='#cd8648') {
    const X=x+lean*h, Y=base-.65*h;
    for(const u of [-.47,.47]){
      p.dot(x+u*h,base-.17*h,.17*h,'#132338');
      p.dot(x+u*h,base-.17*h,.075*h,c);
    }
    p.line(x,base-.35*h,X,Y,'#73432c',.25*h);
    p.rect(x-.825*h,base-.43*h,1.65*h,.24*h,c,.08*h);
    p.rect(x-.75*h,base-.38*h,1.5*h,.08*h,'#492d32',.04*h);
    p.dot(X,Y,.35*h,c); p.dot(X,Y,.27*h,'#192435');
    if(lit)glow(p,X,Y,.2*h);
    else ring(p,X,Y,.15*h,'#638097',.035*h);
  }
  function tower(p,x,y,h,lit,shade='#fae3c6'){
    polygon(p,[[x-.2*h,y],[x-.105*h,y-h*.72],[x+.105*h,y-h*.72],[x+.2*h,y]],shade);
    polygon(p,[[x-.15*h,y-.43*h],[x-.126*h,y-.59*h],[x+.126*h,y-.59*h],[x+.15*h,y-.43*h]],'#b95441');
    p.rect(x-.14*h,y-.88*h,.28*h,.21*h,'#172c46',1);
    polygon(p,[[x-.205*h,y-.88*h],[x,y-h],[x+.205*h,y-.88*h]],'#cf5b41');
    if(lit)glow(p,x,y-.77*h,.115*h);
    else ring(p,x,y-.77*h,.07*h,'#6b8ea5',Math.max(1,.014*h));
  }
  function ferry(p,x,y,w){
    p.rect(x-.31*w,y-.35*w,.58*w,.18*w,'#f6d7ab',.04*w);
    for(let i=0;i<4;i++)p.rect(x+(-.25+i*.13)*w,y-.31*w,.085*w,.085*w,'#1a384f');
    polygon(p,[[x-w/2,y-.185*w],[x+w/2,y-.185*w],[x+.3*w,y],[x-.36*w,y]],'#122237');
    p.line(x-.41*w,y-.08*w,x+.38*w,y-.08*w,'#e09851',.036*w);
  }
  function pier(p,x,y,w,h,horizon=.55){
    const hy=y+h*horizon;
    p.rect(x,y,w,h,'#344f78');
    p.rect(x,hy-.18*h,w,.18*h,'#d8998b',0,.56);
    p.dot(x+w*.35,hy-.14*h,.092*h,'#ffdf9c');
    polygon(p,seq(18,i=>[x+w*i/17,hy-h*(.09+.04*sin(i*1.7)+.04*cos(i*1.43))]).concat([[x+w,hy],[x,hy]]),'#5a5169');
    p.rect(x,hy,w,(1-horizon)*h,'#25506a');
    for(let i=0;i<12;i++){
      const X=x+w*((i*.621)%1),Y=hy+(h+y-hy)*(.05+.055*i);
      p.rect(X,Y,w*.07,1,'#b0c2c8',.5,.42);
    }
    p.rect(x,y+h*.85,w,h*.15,'#142434');
    p.line(x,y+h*.85,x+w,y+h*.85,'#a6795e',1.5);
  }
  function panel(p,x,y,w,h,idx,phase=.5) {
    clip(p,x,y,w,h,()=>{
      pier(p,x,y,w,h);
      const base=y+h*.85;
      if(idx===0||idx===2||idx===5) {
        tower(p,x+.82*w,base,.73*h,idx===5);
        ferry(p,x+w*(.35+phase*.31),y+h*.67,h*.34);
        cart(p,x+w*(idx===0?.05+.32*phase:.19),base,h*(idx===2?.48:.28),idx!==5);
      } else if (idx===1) {
        cart(p,x+.48*w,base+h*.48,h*1.25,true);
        p.rect(x+.48*w+h*.295,base-.45*h,h*.16,h*.12,'#ffe5b3',2);
      } else if(idx===3) cart(p,x+w*.46,base,h*.65,true,-.12*sin(2*pi*phase));
      else {
        const X=x+w*.77, H=.63*h;
        tower(p,X,base,H,phase>=.8);
        const cx=x+.22*w, ch=.35*h;
        cart(p,cx,base,ch,phase<.2);
        if(phase>=.2&&phase<.8){
          const q=(phase-.2)/.6;
          glow(p,mix(cx,X,q),mix(base-.65*ch,base-.77*H,q)-h*.36*4*q*(1-q),.065*h);
        }
      }
    });
  }
  function triptych(p,indices,active,phase=0) {
    indices.forEach((v,i)=>{
      const x=16+152*i;
      panel(p,x,47,144,81,v,i===active?phase:.5);
      if(i===active)p.rect(x-2,45,148,85,'none',2,1,p.orange,3);
    });
  }
  // 01 • Story
  D('premise',({approach,pause,payoff},p,read,t)=>{
    const total=approach+pause+payoff, u=t%total;
    const i=u<approach?0:u<approach+pause?1:2;
    const lengths=[approach,pause,payoff],cols=colours(p);
    start(p,16,25,'Action, choice, result|行动、选择与结果');
    end(p,464,25,seconds(total));
    triptych(p,[0,3,5],i,(u-[0,approach,approach+pause][i])/lengths[i]);
    ['Arrive|抵达','Decide|抉择','Give light|赠光'].forEach((label,j)=>p.text(88+152*j,155,tr(label)+' · '+seconds(lengths[j]),p.ink,14));
    ruler(p,181,lengths.map((n,j)=>[n,cols[j]]),total,u);
    read('Three actions|三段总时长',seconds(total));
    read('Decision share|抉择占比',pc(pause/total));
    read('Room in 24 s|距 24 秒余额',signed(24-total)+' s');
  },true);
  D('beats',({intro,reveal,choice},p,read)=>{
    const rest=24-intro-reveal-choice, a=[intro,reveal,choice,rest],c=colours(p);
    start(p,16,23,'One cut · four changes|一版剪辑 · 四次转折');end(p,464,23,'24 s');
    const labels=['Setup|铺垫','Discover|发现','Choose|选择','Consequence|后果'];
    let elapsed=0;
    for(let i=0;i<4;i++) {
      const y=45+i*35;
      start(p,16,y+14,labels[i],p.ink,14);
      p.rect(127,y,262,16,p.faint,2,.24);
      p.rect(127+elapsed*262/24,y,a[i]*262/24,16,c[i],2);
      end(p,462,y+14,seconds(a[i]),p.muted,14);
      elapsed+=a[i];
    }
    for(let j=0;j<=4;j++)p.text(127+j*262/4,202,6*j+' s',p.muted,13);
    read('Discovery starts|发现开始',seconds(intro));
    read('Choice ends|抉择结束',frames((24-rest)*24));
    read('Result available|结果可用',frames(rest*24));
  });
  D('reveal',({viewer,hero},p,read)=>{
    const X=v=>105+v*17,delta=hero-viewer;
    start(p,16,25,'First evidence of a dark tower|信标熄灭的首个证据');end(p,463,25,tr('Seconds|秒'));
    for(let j=0;j<=4;j++) {
      p.line(X(j*5),49,X(j*5),166,p.faint,1.1,'4 5');
      p.text(X(j*5),192,5*j+'',p.muted,14);
    }
    for(const [n,name,y,c] of [[viewer,'Audience|观众',74,p.orange],[hero,'Cart|小车',137,p.blue]]){
      start(p,15,y+5,name,p.ink,14);
      p.line(X(0),y,X(n),y,p.muted,2,'3 5');p.line(X(n),y,X(20),y,c,9);
      p.dot(X(n),y,7,p.paper,c,3);
    }
    p.rect(X(Math.min(viewer,hero)),86,abs(delta)*17,39,p.amber,1,.23);
    if(delta)p.arrow(X(viewer),106,X(hero),106,p.amber);
    read('First to know|先发现者',tr(delta===0?'Together|同时':delta>0?'Audience|观众':'Cart|小车'));
    read('Cart minus audience|小车减观众',signed(delta)+' s');
    read('Unequal knowledge|信息不对称',frames(abs(delta)*24));
  });
  D('script',({move,look,overlap},p,read,t)=>{
    const total=move+look-overlap,frame=t*24%total,X=v=>125+v*329/total;
    start(p,16,25,'Move and look · 24 fps|移动与观察 · 每秒 24 帧');end(p,463,25,frames(total));
    const at=move-overlap;
    p.rect(X(at),44,X(move)-X(at),108,p.amber,1,.22);
    for(const [caption,a,b,y,c] of [['Move|移动',0,move,60,p.blue],['Look|观察',at,total,113,p.orange]]){
      start(p,16,y+16,caption);p.rect(X(a),y,X(b)-X(a),23,c,4);
    }
    p.line(X(frame),44,X(frame),158,p.ink,2.5);
    start(p,125,193,'0',p.muted);end(p,454,193,frames(total),p.muted);
    p.text(290,193,tr('Overlap|重叠')+' '+f(overlap),p.ink,14);
    read('Look starts|观察起点',frames(at));
    read('Elapsed|经过时间',seconds(total/24));read('Saved|节省',seconds(overlap/24));
  },true);
  D('motif',({plant,return:back,hold},p,read)=>{
    const X=v=>23+432*v/29;
    start(p,16,24,'Return of the light|灯光重现'); end(p,465,24,tr('24 s target|目标 24 秒'));
    triptych(p,[1,4,5],-1);
    p.line(X(0),159,X(29),159,p.faint,4);
    p.line(X(plant),159,X(back),159,p.amber,2.2,'4 4');p.line(X(back),159,X(back+hold),159,p.orange,11);
    for(const n of [plant,back])p.dot(X(n),159,6,p.amber,p.ink,1.3);
    p.line(X(24),138,X(24),180,p.ink,2);
    p.text(X(plant),197,seconds(plant),p.ink,14);p.text(X(24),197,'24 s',p.muted,14);
    read('Plant to return|埋设到重现',seconds(back-plant));
    read('End of hold|停留结束',seconds(back+hold));
    read('Room to target|目标余额',signed(24-back-hold)+' s');
  });

  // 02 • Boards and animatics
  D('aspect',({ratio,height},p,read)=>{
    const h=156, w=h*ratio/100, x=240-w/2, y=32;
    start(p,16,21,'Fixed height|固定画高'); end(p,464,21,f(ratio/100)+':1');
    clip(p,x,y,w,h,()=>{
      pier(p,45,y,390,h,height/100);
      tower(p,355,165,118,false);
      ferry(p,264,y+h*height/100+10,64);
      cart(p,126,165,50);
    });
    p.rect(x,y,w,h,'none',0,1,p.ink,1.4);
    for(const side of [-1,1])p.line(240+side*h*8/9,y-2,240+side*h*8/9,190,p.orange,2,'5 4');
    p.text(240,211,'Dashed · 16:9|虚线 · 16:9',p.muted,14);
    read('Width at height 100|高 100 时的宽',f(ratio));
    read('Width versus 16:9|与 16:9 的宽度比',pc(ratio/100*9/16));
    read('Horizon row|地平线行',f(height)+'%');
  });
  D('scale',({size,x},p,read)=>{
    const h=162,w=288,X=96+x*w/100,H=h*size/100,sw=H*1.65;
    const left=X-sw/2,right=X+sw/2,loss=Math.max(0,96-left)+Math.max(0,right-384);
    start(p,16,21,'Subject outline|主体轮廓');end(p,464,21,'16:9');
    clip(p,96,31,w,h,()=>{
      pier(p,96,31,w,h);
      cart(p,X,112+H/2,H);
      p.rect(left,112-H/2,sw,H,'none',0,1,'#fff4d2',1);
    });
    for(const [a,b] of [[left,96],[384,right]])if(a<b)p.rect(a,112-H/2,b-a,H,p.orange,1,.25,p.orange,1.2);
    p.line(X,31,X,193,'#fff',1,'3 4');
    p.text(240,212,'Orange · cropped box|橙色 · 裁掉的部分',p.muted,14);
    read('Subject width / frame|主体宽占画幅',pc(sw/w));
    read('Cropped / subject|被裁部分占主体',pc(loss/sw));
    read('Visible / subject|可见部分占主体',pc(1-loss/sw));
  });
  D('direction',({one,two},p,read)=>{
    const arrow=a=>sin(a*rad);
    const status=one*two===0?'Head-on|正对轴线':one*two>0?'Preserved|方向保持':'Reversed|方向反转';
    start(p,16,23,'Plan view|俯视图');end(p,464,23,'Screen travel|银幕移动');
    p.arrow(14,119,224,119,p.muted,2);
    p.line(122,40,122,200,p.faint,1,'4 4');
    cart(p,118,121,19);
    for(const [a,y,c,name,r] of [[one,75,p.blue,'A',79],[two,162,p.orange,'B',61]]){
      const x=122+r*cos(a*rad),yc=119+r*sin(a*rad);
      p.line(x,yc,122,119,c,1.5);
      p.dot(x,yc,6,c,p.paper);
      p.rect(255,y-33,205,66,c,5,.07,c,1.3);
      p.text(273,y+5,name,p.ink);
      p.line(374,y-23,374,y+23,p.faint,1,'5 5');
      p.arrow(374-81*arrow(a),y,374+81*arrow(a),y,c,4);
      if(a===0)ring(p,374,y,9,c,3);
    }
    read('A · projection|甲 · 投影幅度',pc(abs(arrow(one))));
    read('B · projection|乙 · 投影幅度',pc(abs(arrow(two))));read('Cut|剪接',tr(status));
  });
  D('gaze',({eye,target,turn},p,read)=>{
    const pred=eye+50*16/9*tan(turn*rad),y=65,h=117,w=208;
    const Y=row=>y+row*h/100,ax=19+w*.25,bx=19+w*.75,cx=253+w*.75;
    for(const [x,name] of [[19,'Look|视线'],[253,'Reverse|反打']]){
      p.text(x+w/2,37,name);
      clip(p,x,y,w,h,()=>{
        pier(p,x,y,w,h);
        if(x===19) {
          cart(p,ax,Y(eye)+.65*48,48);
          p.arrow(ax,Y(eye),bx,Y(pred),'#ffda8b',2.7);
        }else{
          ring(p,cx,Y(target),10,'white',2);
          p.dot(cx,Y(target),6,p.blue);
        }
        p.line(x,Y(pred),x+w,Y(pred),'#ffe995',1.8,'6 4');
        if(x===253)p.line(cx,Y(pred),cx,Y(target),'#fff',1.7);
      });
    }
    p.text(240,209,tr(pred<0||pred>100?'Predicted row outside the frame|预测行在画外':'Dashed · predicted row|虚线 · 预测行'),p.muted,14);
    read('Expected row|预测行',f(pred,1)+'%');
    read('Actual row|实际行',f(target)+'%');
    read('Error / height|偏差占画高',signed(target-pred,1)+'%');
  });
  D('animatic',({a,b,c},p,read,t)=>{
    const n=a+b+c,F=Math.floor(24*t)%n,i=F<a?0:F<a+b?1:2;
    const d=[a,b,c],col=colours(p);
    start(p,16,23,'Three-panel reel|三格动态分镜');
    end(p,464,23,tr('Frame |帧号 ')+F);
    triptych(p,[0,3,1],i,(F-[0,a,a+b][i])/d[i]);
    d.forEach((length,j)=>p.text(88+152*j,155,frames(length),p.ink,14));
    ruler(p,180,d.map((v,j)=>[v,col[j]]),n,F);
    read('Cut 1|剪点一',seconds(a/24));read('Cut 2|剪点二',seconds((a+b)/24));read('Total|总时长',seconds(n/24));
  },true);

  // 03 • Production planning
  D('breakdown',({shots,reused,takes},p,read)=>{
    const shared=Math.min(shots-1,reused),setups=shots-shared;
    const needs=[[1,1,1,1,1,1,0,1],[0,1,0,1,1,0,1,0],[1,0,1,0,1,1,1,1]];
    const col=colours(p);
    start(p,16,21,'Rehearsal strip|排练镜头表');end(p,464,21,tr('Columns · shots|列为镜头'),p.muted,14);
    ['Cart|小车','Latch|搭扣','Pier|栈桥','Setup|机位'].forEach((label,r)=>start(p,16,86+r*36,label,p.ink,14));
    let count=0;
    for(let i=0;i<shots;i++){
      const x=119+338*(i+.5)/shots;
      p.text(x,53,String.fromCharCode(65+i),p.ink,15);
      for(let r=0;r<3;r++) {
        const required=needs[r][i];count+=required;
        p.rect(x-14,70+r*36,28,23,required?col[r]:p.faint,3,required?.9:.22);
      }
      p.text(x,195,''+(i%setups+1),p.ink,14);
    }
    read('Asset uses|素材使用次数',f(count));
    read('Distinct setups|独立机位',f(setups));
    read('Effective reuses|实际复用',f(shared));read('All takes|拍摄条数',f(shots*takes));
  });
  D('schedule',({setup,take,reset},p,read)=>{
    const story=[6*setup,12*take,6*reset],batch=[3*setup,12*take,9*reset];
    const mx=Math.max(sum(story),sum(batch));
    const col=[p.blue,p.green,p.orange];
    start(p,16,22,'Six shots · two takes each|六镜 · 每镜两条');
    [['Story order|故事顺序',story,'ABCDEF'],['Group setups|机位分组',batch,'AFBDCE']].forEach(([name,tt,order],i)=>{
      const y=52+65*i;
      start(p,16,y,name,p.ink,14);
      p.text(245,y,order.split('').join(' · '),p.muted,13);
      end(p,464,y,f(sum(tt))+' min',p.ink,14);
      let x=16;
      tt.forEach((v,j)=>{const w=v*448/mx;if(w)p.rect(x,y+10,w,19,col[j],1.5,.85);x+=w;});
    });
    caption(p,207,[['Setups|机位',p.blue],['Takes|拍摄',p.green],['Resets|还原',p.orange]]);
    read('Story|按故事拍',f(sum(story))+' min');read('Grouped|按组拍',f(sum(batch))+' min');
    read('Time saved|节省时间',signed(sum(story)-sum(batch))+' min');
  });
  D('budget',({days,rate,reserve},p,read)=>{
    const wages=days*rate,gear=days*150,once=200,base=wages+gear+once,cont=base*reserve/100;
    hist(p,'Budget · local currency units|费用预算 · 本地货币单位',[
      ['Crew|人工',wages,p.blue],['Equipment|器材',gear,p.green],['One-off costs|一次性费用',once,p.amber],['Reserve|预备金',cont,p.orange]
    ]);
    read('Base|基础费用',f(base));read('Reserve|预备金',f(cont));
    read('Total|总额',f(base+cont));read('One more day|多一天增量',f((rate+150)*(1+reserve/100)));
  });
  D('assets',({approved,latest,shift},p,read)=>{
    const n=6;let fit=0,stale=0;
    start(p,16,23,'Which files can enter the cut?|哪些文件能进入剪辑？');
    for(const [j,label] of ['Approved|已授权','Current|当前版本','Both|两项均满足'].entries())start(p,16,92+j*48,label);
    for(let j=0;j<n;j++){
      const clear=j<approved,current=(j-shift+n)%n<latest;
      if(clear&&current)fit++;
      if(clear&&!current)stale++;
      const x=138+j*57;
      p.text(x,54,String.fromCharCode(65+j),p.ink,15);
      for(const [i,test] of [clear,current,clear&&current].entries()){
        const y=87+48*i,c=[p.blue,p.orange,p.green][i];
        p.rect(x-21,y-16,42,32,test?c:p.faint,4,test?.19:.2);
        if(test)p.curve([[x-9,y],[x-2,y+6],[x+9,y-7]],c,3.6);
        else p.line(x-6,y,x+6,y,p.muted,1.8);
      }
    }
    read('Ready|可用',fit+' / 6');read('Approved but old|已授权旧版',f(stale));
    read('Current but pending|当前版待授权',f(latest-fit));read('Neither|两项均缺',f(n-approved-latest+fit));
  });
  D('dailies',({take,start:a,length},p,read)=>{
    const b=a+length,ranges=[[12,78],[8,132],[36,152],[16,160]],[lo,hi]=ranges[take-1];
    const X=n=>106+347*n/168;
    start(p,16,22,'Clean spans · source frames|干净区间 · 源帧');
    end(p,464,22,'['+a+', '+b+')');
    for(let i=0;i<4;i++){
      const y=54+38*i,[l,r]=ranges[i],selected=i===take-1;
      start(p,16,y+5,'E / 0'+(i+1),selected?p.ink:p.muted,14);
      p.rect(106,y-7,347,14,p.faint,2,.35);
      p.rect(X(l),y-7,X(r)-X(l),14,selected?p.green:p.blue,2,selected?1:.58);
      if(selected)p.rect(X(a),y-13,X(b)-X(a),26,'none',3,1,p.orange,3);
    }
    for(let i=0;i<=7;i++)p.text(X(i*24),204,24*i+'',p.muted,13);
    const ok=a>=lo&&b<=hi;
    read('Take|条次','E / 0'+take);
    read('Clean range|干净区间','['+lo+', '+hi+')');
    read('Outside clean span|超出干净区间',frames(length-Math.max(0,Math.min(hi,b)-Math.max(lo,a))));
    read('Head / tail handles|前后余量',ok?(a-lo)+' / '+(hi-b):tr('Revise cut|调整剪点'));
  });

  // 04 • Camera and lens
  D('view',({width,focal,distance},p,read)=>{
    const field=2*Math.atan(width/(2*focal)),coverage=distance*width/focal;
    const k=Math.min(358/distance,152/coverage),x=66+k*distance,h=coverage*k/2;
    start(p,16,23,'Plan · rectilinear field|俯视 · 直线投影视场');
    end(p,464,23,f(field/rad,1)+'°');
    p.rect(27,107,22,28,p.muted,3);polygon(p,[[49,116],[63,110],[63,132],[49,126]],p.ink);
    polygon(p,[[66,121],[x,121-h],[x,121+h]],p.blue,.13,p.blue,1.6);
    p.line(66,121,x,121,p.ink,1,'4 5');
    p.line(x,121-h,x,121+h,p.orange,5);
    p.text((x+66)/2,211,f(distance)+' m',p.muted,14);
    read('Horizontal angle|水平视场角',f(field/rad,2)+'°');read('Width at mark|标记处宽度',f(coverage,3)+' m');
    read('Width / distance|宽距比',f(width/focal,3));
  });
  D('perspective',({distance,gap},p,read)=>{
    const ratio=distance/(distance+gap),W=208,H=117;
    for(const [i,d,label] of [[0,1,'Reference · 1 m|参照 · 1 米'],[1,distance,'Selected view|所选视图']]){
      const x=19+234*i,r=d/(d+gap);
      p.text(x+W/2,35,label);
      clip(p,x,49,W,H,()=>{
        pier(p,x,49,W,H);
        tower(p,x+W*.5+W*.36*r,49+H*(.51+.32*r),H*1.08*r,false);
        cart(p,x+W*.36,49+H*.85,H*.38);
      });
      p.text(x+W/2,195,f(15*d)+' mm',p.muted,15);
    }
    read('Focal length|焦距',f(distance*15)+' mm');
    read('Foreground width|前景覆盖宽度','2.4 m');
    read('Equal-size rear / front|同高物后前像高比',pc(ratio));
  });
  D('focus',({focus,lens,stop},p,read)=>{
    const s=focus*1000,blur=u=>lens*lens*abs(s-u)/(stop*u*(s-lens)),a=blur(3000),b=blur(10000);
    const x=n=>26+n*35;
    start(p,16,23,'Focus plane and blur discs|焦平面与弥散斑');
    p.line(x(0),63,x(12),63,p.muted,1.7);
    for(const d of [0,3,6,9,12]){
      p.line(x(d),59,x(d),67,p.muted,1.6);
      p.text(x(d),87,f(d)+' m',p.muted,13);
    }
    p.line(x(focus),37,x(focus),70,p.ink,3);
    p.dot(x(3),63,5,p.blue);p.dot(x(10),63,5,p.orange);
    const k=39/Math.max(.15,a,b);
    for(const [X,disc,c,name] of [[130,a,p.blue,'Cart · 3 m|小车 · 3 米'],[350,b,p.orange,'Beacon · 10 m|信标 · 10 米']]){
      ring(p,X,146,40,p.faint,1.2);
      if(disc>0)p.dot(X,146,disc*k,c,'none',1,.54);
      p.dot(X,146,2.5,c);
      p.text(X,208,name,p.ink,14);
    }
    read('Cart diameter|小车弥散斑直径',f(a,4)+' mm');read('Tower diameter|塔身弥散斑直径',f(b,4)+' mm');
    read('Outer ring diameter|外圈代表直径',f(40/k,3)+' mm');
  });
  D('shutter',({angle,fps,speed},p,read)=>{
    const open=angle/360,duration=open/fps,d=speed*duration,max=speed/fps;
    start(p,16,23,'Open arc|开口角度');end(p,464,23,'Motion over one frame|一帧内的运动');
    p.dot(108,113,69,p.faint,'none',0,.43);
    polygon(p,[[108,113],...seq(81,i=>[108+69*sin(angle*rad*i/80),113-69*cos(angle*rad*i/80)])],p.blue,.87);
    p.dot(108,113,10,p.paper);ring(p,108,113,69,p.muted,1.4);
    p.text(108,209,f(angle)+'°',p.muted,14);
    const x=v=>224+v*5.7;
    p.rect(224,76,228,74,p.faint,3,.26);
    p.rect(224,76,d*5.7,74,p.orange,1,.45);
    p.line(x(max),65,x(max),159,p.ink,2,'4 3');
    p.arrow(224,113,x(d),113,p.orange,3);
    start(p,224,180,'0 px',p.muted,14);end(p,452,180,'40 px',p.muted,14);
    read('Open time|曝光时间',f(1000*duration,3)+' ms');
    read('Exposed travel|曝光内移动',f(d,3)+' px');read('Frame step|帧间位移',f(max,3)+' px');
  });
  D('exposure',({ap,time,nd},p,read)=>{
    const net=ap+time-nd,items=[ap,time,-nd,net];
    hist(p,'Change from reference · stops|相对基准的变化 · 档',items.map((v,i)=>[
      ['Aperture|光圈','Time|时间','Filter|减光镜','Net|净变化'][i],v,colours(p)[i],signed(v)
    ]));
    read('Net stops|净档数',signed(net));
    read('Relative light|相对光量',nfmt(2**net)+'×');
    read('Compensation|补偿档数',signed(-net));
  });

  // 05 • Lighting
  D('falloff',({near,gap},p,read)=>{
    const a=400/near**2,b=400/(near+gap)**2;
    const graph=chart(p,'Illuminance · lx|照度 · 勒克斯','Distance · m|距离 · 米',near,near+Math.max(1,gap)*1.15,0,a*1.05);
    graph.curve(x=>400/x**2,p.blue);
    graph.dot(near,a,p.orange,7);graph.dot(near+gap,b,p.green,gap?6:3.8);
    read('Cart|小车',f(a)+' lx');read('Wall|墙面',f(b)+' lx');
    read('Cart / wall|车墙照度比',f(a/b)+'×');read('Falloff · stops|衰减档数',f(log2(a/b)));
  });
  D('soft',({width,distance,gap},p,read)=>{
    const spread=width*gap/distance,k=144/Math.max(width,spread,25),edge=44+382*distance/(distance+gap);
    start(p,16,24,'Flag and penumbra|遮光板与半影');end(p,462,24,f(spread)+' cm');
    const half=spread*k/2;
    p.rect(426,49,25,72-half,p.faint,0,.2);
    p.rect(426,121+half,25,72-half,p.ink,0,.83);
    for(let i=0;i<28;i++)p.rect(426,121-half+2*half*i/28,25,2*half/28+.2,p.ink,0,.12+.71*(i+.5)/28);
    polygon(p,[[edge,121],[426,121-half],[426,121+half]],p.orange,.18);
    for(const s of [-1,1])p.line(44,121+s*width*k/2,426,121-s*half,p.orange,1.6);
    p.line(44,121-width*k/2,44,121+width*k/2,p.amber,8);
    p.line(edge,121,edge,194,p.ink,5);
    p.dot(edge,121,4,p.ink);
    start(p,21,212,'Source|光源',p.muted,13);end(p,460,212,'Wall|墙面',p.muted,13);
    read('Spread / source|半影与光源宽度比',f(gap/distance,3)+'×');
    read('Full penumbra|半影全宽',f(spread,2)+' cm');
  });
  D('contrast',({key,fill},p,read)=>{
    const ratio=(key+fill)/fill;
    start(p,16,23,'Two sides · one fill|两侧共享一盏补光灯');end(p,462,23,'lx');
    const c=304/(key+fill);
    for(const [j,light,name] of [[0,key+fill,'Bright|亮侧'],[1,fill,'Shade|暗侧']]){
      const y=54+j*60;
      start(p,16,y+19,name,p.ink,14);
      p.rect(101,y,304,30,p.faint,2,.2);
      p.rect(101,y,fill*c,30,p.blue,2);
      if(j===0)p.rect(101+fill*c,y,key*c,30,p.amber,2);
      end(p,463,y+20,f(light),p.ink,14);
    }
    caption(p,203,[['Fill|补光',p.blue],['Key|主光',p.amber]]);
    read('Key : fill|主光与补光',f(key/fill)+':1');
    read('Bright : shade|亮侧与暗侧',f(ratio)+':1');read('Stops|相差档数',f(log2(ratio)));
  });
  D('balance',({source,white},p,read)=>{
    const m=1e6/source,w=1e6/white,dx=m-w,X=v=>37+(v-125)*406/275;
    start(p,16,23,'Reciprocal temperature|倒色温');end(p,464,23,'mired');
    for(let i=0;i<92;i++){
      const u=i/91;
      p.rect(37+406*i/92,86,406/92+.5,38,'rgb('+[mix(119,245,u),mix(178,162,u),mix(250,80,u)].map(Math.round).join(',')+')');
    }
    p.line(X(m),65,X(m),113,p.ink,2.3);p.dot(X(m),65,5,p.orange);
    p.line(X(w),108,X(w),151,p.ink,2.3);p.dot(X(w),151,5,p.blue);
    p.text(X(m),51,'S',p.ink,14);p.text(X(w),174,'W',p.ink,14);
    start(p,19,206,'Cool · 125|冷 · 125',p.muted,14);end(p,461,206,'Warm · 400|暖 · 400',p.muted,14);
    read('Source S|光源 S',f(m,1));read('White W|白平衡 W',f(w,1));
    read('S − W',signed(dx,1)+' mired');
    read('Source|光源观感',tr(dx>0?'Warmer|较暖':dx<0?'Cooler|较冷':'Matched|匹配'));
  });
  D('practical',({seen,hidden,level},p,read)=>{
    const ax=a=>sin(a*rad),ay=a=>-cos(a*rad),x=240,y=171;
    start(p,16,22,'Top view · source direction|俯视 · 来光方向');end(p,464,22,f(level)+'%');
    p.line(x,33,x,y,p.faint,1.1,'5 4');
    p.curve(seq(81,i=>[x+131*ax(2*i-80),y+131*ay(2*i-80)]),p.faint,1.2);
    const sx=x+131*ax(seen),sy=y+131*ay(seen),hx=x+94*ax(hidden),hy=y+94*ay(hidden);
    p.line(sx,sy,x,y,p.amber,2,'4 5');ring(p,sx,sy,9,p.amber,2);glow(p,sx,sy,6);
    p.arrow(hx,hy,x,y,p.blue,1+4*level/100);p.rect(hx-7,hy-7,14,14,p.blue,2);
    p.dot(x,y,11,p.muted);
    p.text(128,210,'Circle · visible lamp|圆形 · 画内灯',p.muted,14);
    p.text(355,210,'Square · hidden light|方形 · 隐藏灯',p.muted,14);
    read('Angle error|角度误差',f(abs(hidden-seen))+'°');read('Signed shift|有向差',signed(hidden-seen)+'°');
    read('Level vs 50%|相对 50% 亮度',f(level/50)+'×');
  });

  // 06 • Blocking and movement
  D('blocking',({left,right,width},p,read)=>{
    const a=left-width/2,b=left+width/2,u=right-9,v=right+9;
    const x0=Math.max(0,a,u),x1=Math.min(100,b,v),over=Math.max(0,x1-x0),X=q=>28+4.24*q;
    start(p,16,23,'Shared horizontal space|水平重叠区');end(p,464,23,pc(over/width));
    clip(p,28,35,424,146,()=>{
      pier(p,28,35,424,146);
      const H=width*4.24/1.65;
      cart(p,X(left),159,H,true,0,'#68b3ec');
      p.rect(X(u),51,4.24*18,108,'#ea9866',10,.9);
      p.rect(X(u)+7,62,4.24*18-14,75,'#442e37',6);
      glow(p,X(right),100,15);
      if(over)p.rect(X(x0),38,4.24*over,140,'#feed8f',0,.32,'#ffde7c',1);
    });
    for(const [a0,b0,c,y] of [[a,b,p.blue,191],[u,v,p.orange,203]])p.line(X(a0),y,X(b0),y,c,5);
    read('Intersection / frame|重叠占画宽',f(over,1)+'%');
    read('Hidden cart width|车宽遮挡比例',pc(over/width));read('Visible cart width|车宽可见比例',pc(1-over/width));
  });
  D('track',({subject,camera,seconds:d},p,read,t)=>{
    const v=subject-camera,travel=v*d,n=t%d;
    start(p,16,22,'Camera view · 4 m|摄影视野 · 4 米');end(p,463,22,seconds(n));
    clip(p,104,33,272,153,()=>{
      pier(p,104,33,272,153);
      for(let i=0;i<6;i++){
        const x=104+i*68-(camera*n%1)*68;
        p.line(x,132,x,164,'#192532',4);
      }
      p.line(240,33,240,186,'#fff',1,'4 5');
      cart(p,240+68*v*n,163,40);
    });
    p.rect(104,33,272,153,'none',1,1,p.muted,1.4);
    ruler(p,201,[[d,p.faint]],d,n,6);
    read('Relative speed|相对速度',signed(v)+' m/s');
    read('Final shift|最终偏移',signed(travel)+' m');
    read('Centre at end|最终中心位置',tr(abs(abs(travel)-2)<1e-8?'On edge|边缘':abs(travel)>2?'Outside|画外':'Inside|画内'));
    read('Time to edge|到边缘时间',v===0?'—':seconds(2/abs(v)));
  },true);
  D('pan',({sweep,seconds:d,field},p,read,t)=>{
    const angle=sweep/(24*d),focal=960/tan(field*rad/2),delta=focal*tan(angle*rad);
    const n=Math.floor(24*(t%d)),yaw=(n/(24*d)-.5)*sweep;
    start(p,16,23,'Pan · 24 fps|摇摄 · 每秒 24 帧');end(p,464,23,tr('Frame |帧号 ')+n);
    clip(p,105,32,270,151.875,()=>{
      pier(p,105,32,270,151.875);
      for(let a=-100;a<=100;a+=20){
        const rel=a-yaw;if(abs(rel)>field/2+15)continue;
        const x=240+270/1920*focal*tan(rel*rad);
        const scale=focal/(960/Math.tan(30*rad));
        tower(p,x,108+53*scale,(a===0?118:60)*scale,Math.abs(a)%60===0);
      }
      p.line(240,33,240,183,'white',1.3,'4 4');
    });
    // Enlarge the one-frame shift relative to the 270-unit preview. Include
    // the multiplier since the longest and shortest moves differ by >400x.
    const zoom=delta<=72?20:delta<=285?5:2;
    p.arrow(364,201,364-zoom*delta*270/1920,201,p.orange,2.6);
    start(p,16,207,tr('Centre drift|中心偏移')+' ×'+zoom,p.muted,14);
    end(p,462,207,f(delta,1)+' px',p.muted,14);
    read('Pan speed|摇摄速度',f(sweep/d)+'°/s');read('Frame step|每帧转角',f(angle,4)+'°');
    read('Centre shift|中心位移',f(delta,2)+' px');
  },true);
  D('parallax',({travel,near,far},p,read,t)=>{
    const a=800*travel/near,b=800*travel/far,phase=.5-.5*cos(pi*t/2);
    start(p,16,23,'Camera right · layers left|相机向右 · 景层向左');
    end(p,464,23,'f = 800 px');
    clip(p,24,38,432,147,()=>{
      pier(p,24,38,432,147);
      for(let i=0;i<4;i++)tower(p,96+153*i-b*.45*phase,142,93,false);
      for(let i=0;i<5;i++)cart(p,84+205*i-a*.45*phase,163,46,true);
    });
    ruler(p,200,[[1,p.faint]],1,phase,6);
    read('Front travel|前层位移',f(a)+' px');read('Rear travel|后层位移',f(b)+' px');
    read('Differential|相对位移',f(a-b)+' px');
  },true);
  D('coverage',({end:master,start:a,reaction},p,read)=>{
    const ranges=[[0,master],[a,Math.min(144,a+36)],[reaction,144]];
    const n=seq(144,i=>ranges.filter(([x,y])=>x<=i&&i<y).length);
    const X=v=>112+345*v/144;
    start(p,16,22,'Coverage · 144 frames|镜头覆盖 · 144 帧');
    for(let j=0;j<4;j++){
      const y=47+37*j;
      start(p,16,y+14,['Master|主镜头','Insert|插入','Reaction|反应','Union|并集'][j],p.ink,14);
      p.rect(112,y,345,18,p.faint,1,.21);
      if(j<3)p.rect(X(ranges[j][0]),y,X(ranges[j][1])-X(ranges[j][0]),18,colours(p)[j],2,.86);
      else n.forEach((count,i)=>p.rect(X(i),y,345/144+.18,18,[p.pink,p.blue,p.green,p.purple][count],0,count===1?.53:.92));
    }
    for(let i=0;i<7;i++)p.text(X(24*i),205,24*i+'',p.muted,13);
    read('Covered|已覆盖',frames(n.filter(Boolean).length));read('Gaps|空缺',frames(n.filter(a=>!a).length));
    read('Multiple choices|可选多镜',frames(n.filter(a=>a>=2).length));
  });

  // 07 • Production sound. These are silent cue and level diagrams.
  D('mic',({distance,room},p,read)=>{
    const level=x=>70-20*log10(x),s=level(distance),delta=s-room;
    const g=chart(p,'Level · dB SPL|声级 · 分贝','Mic distance · m|话筒距离 · 米',.25,4,10,90);
    g.curve(level,p.blue);g.path([[.25,room],[4,room]],p.orange);
    g.marker(distance);g.dot(distance,s,p.blue);g.dot(distance,room,p.orange);
    read('Direct|直达声',f(s,2)+' dB');read('Room|室内底噪',f(room)+' dB');
    read('Direct above room|直达声减底噪',signed(delta,2)+' dB');
  });
  D('slate',({frame,ms},p,read)=>{
    const click=1000*frame/24,delta=ms-click,X=m=>29+m*420/2800;
    start(p,16,23,'Picture · 24 fps|画面 · 每秒 24 帧');end(p,464,23,'48 kHz');
    const xs=X(click),xa=X(ms);
    for(let i=0;i<=66;i++){
      const x=X(i*1000/24);
      p.rect(x,46,5.3,24,i===frame?p.orange:p.faint,1,i===frame?1:.45);
    }
    p.line(xs,37,xs,163,p.orange,2.6,'4 3');p.line(xa,77,xa,171,p.blue,1.6,'4 3');
    const samples=seq(501,i=>i*5.6).concat(ms).sort((a,b)=>a-b);
    p.curve(samples.map(m=>{
      const z=m-ms;
      return [X(m),138-34*cos(.15*z)*Math.exp(-abs(z)/53)];
    }),p.blue,1.8);
    if(delta)p.arrow(xs,89,xa,89,p.ink,2);
    start(p,22,206,'0 ms',p.muted,14);end(p,458,206,'2800 ms',p.muted,14);
    read('Clap frame start|合板帧起点',f(click,3)+' ms');
    read('Audio minus picture|声音减画面',signed(delta,3)+' ms');
    read('Shift audio · samples|声音移动采样数',signed(Math.round(-48*delta)));
  });
  D('drift',({ppm,minutes,offset},p,read)=>{
    const error=t=>offset+.06*t*ppm,v=error(minutes),m=Math.max(45,abs(offset),abs(v))*1.15;
    const g=chart(p,'Audio offset · ms|音频偏移 · 毫秒','Elapsed · min|经过时间 · 分钟',0,minutes,-m,m);
    g.path([[0,offset],[minutes,offset]],p.orange,1.6);
    g.path([[0,offset],[minutes,v]],p.blue,3.4);
    g.dot(0,offset,p.orange);g.dot(minutes,v,p.blue);
    read('Clock contribution|时钟贡献',signed(v-offset)+' ms');
    read('Final delay|最终延迟',signed(v)+' ms');read('In frames|折合帧数',signed(v*24/1000,3));
  });
  D('roomtone',({mix:w,corr},p,read)=>{
    const power=(a,b)=>a*a+b*b+2*corr*a*b;
    const linear=x=>power(1-x,x),curve=x=>power(cos(x*pi/2),sin(x*pi/2)),u=w/100;
    const g=chart(p,'Relative power|相对功率','Fade · %|淡化进度 · %',0,100,0,2);
    g.path([[0,1],[100,1]],p.muted,1);
    g.curve(x=>linear(x/100),p.blue);g.curve(x=>curve(x/100),p.orange);
    g.marker(w);g.dot(w,linear(u),p.blue,6);g.dot(w,curve(u),p.orange,4);
    read('Linear · power|线性 · 功率',f(linear(u),3)+'×');read('Linear · dB|线性 · 分贝',signed(10*log10(linear(u)),2));
    read('Equal power · ratio|等功率 · 功率比',f(curve(u),3)+'×');read('Equal power · dB|等功率 · 分贝',signed(10*log10(curve(u)),2));
  });
  D('foley',({distance,offset},p,read)=>{
    const delay=distance*24/343,X=v=>181+v*11;
    start(p,16,22,'Offsets from each picture cue|相对各画面提示的偏移');
    p.line(X(0),36,X(0),179,p.ink,1.8,'5 4');
    for(const [i,n] of [0,delay,offset].entries()){
      const y=58+49*i,c=colours(p)[i];
      start(p,16,y+4,['Wheel|车轮','Horn|汽笛','Latch|搭扣'][i],p.ink,14);
      p.line(X(-6),y,X(24),y,p.faint,1.4);
      if(n)p.arrow(X(0),y,X(n),y,c,3);
      p.dot(X(n),y,5,c);
    }
    for(let v=-6;v<=24;v+=6)p.text(X(v),203,signed(v),p.muted,14);
    start(p,16,203,'Frames|帧',p.muted,13);
    read('Horn delay|汽笛延迟',f(delay*1000/24,1)+' ms');
    read('Horn · frames|汽笛 · 帧',f(delay));read('Latch · frames|搭扣 · 帧',signed(offset));
  });

  // 08 • Editing
  D('trim',({trim,length},p,read)=>{
    const sets=[[48,length,48],[48+trim,length,48],[48+trim,length-trim,48]];
    const long=Math.max(...sets.map(sum)),X=n=>100+315*n/long;
    start(p,16,23,'Cut positions|剪点位置');end(p,464,23,'Total frames|总帧数');
    for(let j=0;j<3;j++){
      const y=46+j*57;
      start(p,15,y+20,['Original|原始','Ripple|波纹','Roll|滚动'][j],p.ink,14);
      end(p,465,y+20,f(sum(sets[j])),p.muted,14);
      stack(p,100,y,X(sum(sets[j]))-100,32,sets[j].map((v,i)=>[v,colours(p)[i]]));
    }
    for(const n of [48,48+length])p.line(X(n),34,X(n),205,p.ink,1.3,'3 3');
    read('New A|新 A',frames(48+trim));read('Rolled B|滚动后 B',frames(length-trim));
    read('Ripple C starts|波纹后 C 起点',frames(48+length+trim));read('Roll C starts|滚动后 C 起点',frames(48+length));
  });
  D('match',({cut,shift,speed},p,read)=>{
    const endAngle=cut*speed,expected=endAngle+speed,given=(cut+1+shift)*speed;
    const norm=d=>((d%360)+360)%360,delta=norm(given-expected+180)-180;
    start(p,16,22,'Spoke · clockwise from top|轮辐 · 从顶部顺时针');
    [endAngle,expected,given].forEach((a,i)=>{
      const x=86+i*154,y=106,c=colours(p)[i];
      ring(p,x,y,58,p.faint,9);ring(p,x,y,49,p.muted,1.5);
      for(let j=0;j<6;j++){
        const b=(a+60*j)*rad;
        p.line(x,y,x+49*sin(b),y-49*cos(b),j===0?c:p.faint,j===0?5:2);
      }
      p.dot(x+58*sin(rad*a),y-58*cos(rad*a),7,c);
      p.dot(x,y,8,p.paper,p.muted);
      p.text(x,198,['Outgoing|前镜','Expected|预期','Incoming|后镜'][i],p.ink,14);
    });
    read('Outgoing|前镜角度',f(norm(endAngle))+'°');read('Expected|预期角度',f(norm(expected))+'°');
    read('Incoming|后镜角度',f(norm(given))+'°');read('Wrapped error|折返后误差',signed(delta)+'°');
  });
  D('jcut',({picture,sound},p,read,t)=>{
    const gap=sound-picture,X=n=>105+350*n/120,now=t*24%120;
    start(p,16,23,'Two tracks · 120 frames|双轨 · 120 帧');
    end(p,464,23,tr(gap===0?'Straight cut|同步剪辑':gap<0?'J cut|声音先入':'L cut|声音延后'));
    for(const [i,v] of [picture,sound].entries()){
      const y=53+i*70;
      start(p,18,y+22,i?'Sound|声音':'Picture|画面');
      stack(p,105,y,350,35,[[v,p.blue],[120-v,p.orange]]);
      p.line(X(v),y-4,X(v),y+39,p.ink,1.9);
    }
    if(gap)p.arrow(X(picture),105,X(sound),105,p.muted,2.5);
    p.line(X(now),38,X(now),176,p.ink,2.5);
    for(let i=0;i<=5;i++)p.text(X(i*24),201,i+' s',p.muted,13);
    read('Sound − picture|声音减画面',signed(gap)+tr(' frames| 帧'));
    read('Time difference|时间差',signed(gap/24,3)+' s');
    read('Overlap across cut|跨剪点区间',frames(abs(gap)));
  },true);
  D('pace',({spread,group},p,read,t)=>{
    const list=seq(6,i=>48+((group?i<3:i%2===0)?-spread:spread));
    const pos=24*t%288,i=list.findIndex((_,j)=>pos<sum(list.slice(0,j+1)));
    start(p,16,25,'Six shots · fixed total|六镜 · 总长固定');end(p,464,25,'12 s');
    panel(p,139,36,202,113.625,i,(pos-sum(list.slice(0,i)))/list[i]);
    ruler(p,171,list.map((n,j)=>[n,colours(p)[j]]),288,pos,16);
    p.text(240,211,list.join('  ·  '),p.muted,14);
    read('Mean length|平均时长',frames(48));
    read('First three|前三镜',seconds(sum(list.slice(0,3))/24));
    read('Adjacent changes|相邻时长变化次数',f(list.slice(1).filter((n,j)=>n!==list[j]).length));
  },true);
  D('retime',({rate,source,length},p,read)=>{
    const k=rate*source/2400,idx=seq(length,j=>Math.floor(j*k+.5));
    const diff=idx.slice(1).map((n,j)=>n-idx[j]);
    const g=chart(p,'Source index|源帧号','Output index|输出帧号',0,length-1,0,Math.max(1,Math.ceil(k*(length-1))));
    g.path([[0,0],[length-1,k*(length-1)]],p.faint,1.5);
    for(let j=0;j<length;j++)g.dot(j,idx[j],idx[j]===idx[j-1]?p.orange:p.blue,4.2);
    read('Source step|源帧步长',f(k,4));read('Repeats|重复帧',f(diff.filter(d=>d===0).length));
    read('Skipped inside|内部跳帧',f(sum(diff.map(d=>Math.max(0,d-1)))));read('Last source|末源帧',f(idx.at(-1)));
  });

  // 09 • Animation timing
  D('spacing',({frames:N,ease:e},p,read,t)=>{
    const u=q=>mix(q,ease(q),e/100),j=Math.floor(24*t)%(N+1);
    start(p,16,23,'Start to end · 240 px|起点到终点 · 240 像素');end(p,464,23,tr('Pose |姿势 ')+j);
    for(const [r,name,fn,c] of [[0,'Linear|匀速',a=>a,p.blue],[1,'Edited|调整后',u,p.orange]]){
      const y=76+r*83;
      start(p,16,y+4,name,p.ink,14);
      p.line(98,y,447,y,p.faint,1.5);
      for(let a=0;a<=N;a++)p.dot(98+349*fn(a/N),y,Math.min(5,96/N),c);
      const x=98+349*fn(j/N);
      p.line(x,y-14,x,y+14,c,2);
      cart(p,x,y-8,26,true);
    }
    const ds=seq(N,i=>240*(u((i+1)/N)-u(i/N)));
    read('First step|首步',f(ds[0])+' px');read('Largest step|最大步长',f(Math.max(...ds))+' px');
    read('Elapsed to end pose|到末姿势用时',seconds(N/24));read('Sampled poses|姿势采样数',f(N+1));
  },true);
  D('holds',({frames:N,step,hold},p,read,t)=>{
    const M=N-hold,k=Math.ceil(M/step),j=Math.floor(24*t)%N;
    const which=i=>Math.min(k-1,Math.floor(i/step)),X=i=>20+i*440/N;
    start(p,16,24,'Exposure sheet · 24 fps|摄影表 · 每秒 24 帧');end(p,464,24,tr('Drawing |画稿 ')+(1+which(j)));
    p.line(20,110,460,110,p.faint,2.5);
    cart(p,69+342*which(j)/Math.max(1,k-1),110,56);
    for(let i=0;i<N;i++)p.rect(X(i),137,440/N-.8,28,which(i)%2?p.green:p.blue,1,i>=M?.45:.95);
    if(hold)p.rect(X(M),133,X(N)-X(M),36,'none',2,1,p.orange,2);
    p.line(X(j+.5),129,X(j+.5),177,p.ink,2.3);
    start(p,20,204,'Per-frame strip|逐帧表',p.muted,14);
    end(p,460,204,'Outline · added hold|描边 · 附加停格',p.muted,14);
    read('Drawings|画稿数',f(k));read('Repeated frames|重复帧',f(N-k));
    read('Last exposure|末张总曝光',frames(N-(k-1)*step));
  },true);
  D('arcs',({speed,rise},p,read,t)=>{
    const g=9.81,T=2*rise/g,H=rise**2/(2*g),L=speed*T;
    const scale=Math.min(398/L,132/H),X=u=>240+(u-.5)*L*scale,Y=u=>178-4*H*scale*u*(1-u);
    const n=Math.floor(t*24)%(Math.floor(T*24)+13),u=frac(n/24/T);
    start(p,16,24,'Equal scales · no drag|等比例 · 忽略阻力'); end(p,465,24,'g = 9.81 m/s²');
    p.line(25,178,455,178,p.muted,2);
    p.curve(seq(101,i=>[X(i/100),Y(i/100)]),p.blue,1.8);
    for(let j=0;j<=T*24;j++)p.dot(X(j/(T*24)),Y(j/(T*24)),3.2,p.blue);
    p.dot(X(u),Y(u),8,p.orange,p.paper,1.4);
    p.text(240,206,f(L,3)+' m',p.muted,14);
    read('Flight|飞行时间',seconds(T));read('Rise|最高点',f(H,3)+' m');read('Range|射程',f(L,3)+' m');
    read('Contact at frame|触地帧时刻',f(T*24,3));
  },true);
  D('anticipation',({wind,depth,settle},p,read,t)=>{
    const N=36,launch=N-settle,n=Math.floor(24*t)%(N+1);
    const pos=q=>q<=wind?-depth*ease(q/wind):q<=launch?mix(-depth,216,ease((q-wind)/(launch-wind))):mix(216,204,ease((q-launch)/settle));
    start(p,16,24,'36 intervals · push to the right|36 个间隔 · 向右发力');
    const x=q=>120+1.34*pos(q);
    p.line(26,122,454,122,p.muted,2.5);
    for(const j of [0,wind,launch,N])p.line(x(j),53,x(j),126,p.faint,1.7,'4 3');
    cart(p,x(n),122,54,true);
    ruler(p,153,[[wind,p.blue],[launch-wind,p.orange],[settle,p.green]],N,n,13);
    p.text(240,203,'Prepare  ·  Release  ·  Settle|预备  ·  释放  ·  落定',p.muted,14);
    read('Release|释放',frames(launch-wind));
    read('Travel to overshoot|至过冲点距离',f(216+depth)+' px');
    read('Mean release step|释放平均步长',f((216+depth)/(launch-wind))+' px');
    read('Final position|最终位置','204 px');
  },true);
  D('overlap',({lag,decay},p,read,t)=>{
    const body=q=>ease(q/16),shade=q=>{
      const z=q-lag-16;
      return z<=0?body(q-lag):1+.24*Math.exp(-z/decay)*sin(z*pi/6);
    };
    const q=24*t%48;
    const g=chart(p,'Travel / body distance|位移与车身路程之比','Frame|帧号',0,48,0,1.3);
    g.curve(body,p.blue);g.curve(shade,p.orange,241);
    g.marker(q);g.dot(q,body(q),p.blue,5);g.dot(q,shade(q),p.orange,3.8);
    read('First reaches 1|灯罩首次到达 1',frames(16+lag));
    read('Cycle|振荡周期',frames(12));
    read('Envelope at 48|第 48 帧包络幅度',pc(.24*Math.exp(-(32-lag)/decay),3));
    read('Envelope ≤ 2%|包络降至 2%',frames(Math.ceil(16+lag+decay*Math.log(12))));
  },true);

  // 10 • Drawn and physical animation
  D('poses',({x,y},p,read,t)=>{
    const h=x/100,q=t%2/2;
    const pos=u=>u<h?[100*u/h,y*u/h]:[100+100*(u-h)/(1-h),y*(1-u)/(1-h)];
    const xy=u=>{const [dx,dy]=pos(u);return [99+1.4*dx,186-1.4*dy];};
    start(p,16,24,'Three poses · straight in-betweens|三个姿势 · 直线过渡');
    p.line(80,186,400,186,p.faint,2);
    p.curve([xy(0),xy(h),xy(1)],p.blue,1.8);
    for(let i=0;i<=20;i++)p.dot(...xy(i/20),3,p.blue);
    for(const u of [0,h,1])ring(p,...xy(u),8,p.orange,2.7);
    p.dot(...xy(q),6,p.green);
    p.text(240,212,'200 px',p.muted,14);
    read('Before · x / y per %|前段 · 每 1% 的横纵位移',f(100/x)+' / '+f(y/x)+' px');
    read('After · x / y per %|后段 · 每 1% 的横纵位移',f(100/(100-x))+' / '+f(-y/(100-x))+' px');
    read('Speed after / before|后前速率比',f(x/(100-x),3)+'×');
  },true);
  D('squash',({height,radius:r},p,read)=>{
    const a=height/100,b=1/a,c=1/Math.sqrt(a);
    for(const [x,sx,sy,title,col] of [[83,1,1,'Rest|原状',p.muted],[242,b,a,'Area fixed|面积不变',p.orange],[399,c,a,'Volume fixed|体积不变',p.blue]]){
      p.text(x,25,title,p.ink,14);
      ring(p,x,114,r*.86,p.faint,1.3);
      p.add('ellipse',{cx:x,cy:114,rx:.86*r*sx,ry:.86*r*sy,fill:col,'fill-opacity':.25,stroke:col,'stroke-width':2.4});
      p.line(x-.86*r*sx,114,x+.86*r*sx,114,col,1.4,'3 3');
      p.text(x,203,f(2*r*sx,2)+' px',p.muted,14);
    }
    read('Area model width|等面积宽度比',pc(b));read('Volume model width|等体积宽度比',pc(c));
    read('Volume projection area|等体积投影面积比',pc(a*c));
  });
  D('loop',({radius:r,frames:N,step},p,read,t)=>{
    const C=2*pi*r,d=step*N,n=Math.floor(24*t)%N,phi=n*2*pi/N;
    const k=Math.min(1,327/Math.max(C,d)),x=53+n*step*k,R=r*k;
    start(p,16,24,'One turn · repeated seam excluded|一圈 · 不重复接缝帧');
    end(p,464,24,n+' / '+(N-1));
    p.line(24,121,454,121,p.muted,2);
    ring(p,x,121-R,R,p.blue,3);
    for(let j=0;j<6;j++){
      const a=phi+j*pi/3;p.line(x,121-R,x-R*sin(a),121-R+R*cos(a),j?p.blue:p.orange,j?1.6:3);
    }
    p.dot(x-R*sin(phi),121-R+R*cos(phi),4,p.orange);
    for(const [i,val,name,c] of [[0,C,'2πr',p.blue],[1,d,'N × Δx',p.orange]]){
      const y=152+39*i;p.line(53,y,53+k*val,y,c,5);
      p.dot(53+k*val,y,4,c);
      end(p,461,y+5,name,p.ink,14);
    }
    read('Travel|路程',f(d)+' px');read('Circumference|周长',f(C,2)+' px');
    read('Slip|滑移',signed(d-C,2)+' px');read('Step for rolling|纯滚动步长',f(C/N,3)+' px');
  },true);
  D('layers',({move,middle,back},p,read,t)=>{
    const travel=[move,move*middle/100,move*back/100],phase=.5-.5*cos(pi*t/2);
    const w=seq(3,i=>1920+Math.ceil(travel[i]));
    start(p,16,22,'Layer widths · 1920 px gate|图层宽度 · 1920 像素画框');
    const k=398/2100;
    for(let j=0;j<3;j++){
      const y=42+j*56,x=40-travel[j]*phase*k;
      p.rect(x,y,w[j]*k,39,colours(p)[j],3,.2);
      for(let i=0;i<8;i++){
        const u=x+22+i*46;
        if(!j)cart(p,u,y+32,25);
        if(j===1)ferry(p,u,y+27,41);
        if(j===2)tower(p,u,y+36,32,false);
      }
      p.rect(40,y-2,1920*k,43,'none',1,1,colours(p)[j],1.6);
    }
    read('Front required|前层需宽',w[0]+' px');read('Middle required|中层需宽',w[1]+' px');read('Rear required|后层需宽',w[2]+' px');
  },true);
  D('puppet',({distance,frames:N,error},p,read)=>{
    const d=distance/N,k=391/(2*Math.max(error,d)+d),X=v=>44+k*(v+Math.max(error,d));
    start(p,16,23,'Placement window · magnified|摆放范围 · 局部放大');
    p.line(27,123,453,123,p.muted,1.5);
    p.rect(X(d-error),62,2*error*k,106,p.orange,2,.2);
    p.line(X(0),72,X(0),167,p.ink,1.4);
    p.line(X(d),51,X(d),167,p.blue,2,'4 4');
    for(const pos of [d-error,d+error])ring(p,X(pos),123,6,p.orange,2);
    p.dot(X(d),123,5,p.blue);
    caption(p,209,[['Prior mark|上次标记',p.ink],['Target|目标',p.blue],['Tolerance|容差',p.orange]]);
    read('Step|每步',f(d,3)+' mm');read('Image step|画面步长',f(4*d,3)+' px');
    read('One placement|单次摆放误差','±'+f(4*error)+' px');read('Error / step|误差占步长',pc(error/d));
  });

  // 11 • 3D animation and rigs
  D('pivot',({pivot,angle},p,read)=>{
    const a=angle*rad,px=q=>pivot+(q-pivot)*cos(a),py=q=>(q-pivot)*sin(a);
    const xy=q=>[195+px(q)*.86,117-py(q)*.86];
    start(p,16,21,'100-unit bar · y up|长 100 单位 · 向上为正');
    end(p,463,21,signed(angle)+'°');
    p.line(195,117,281,117,p.faint,6);
    const wanted=[195+86*cos(a),117-86*sin(a)];
    p.line(195,117,...wanted,p.muted,2.5,'5 4');
    p.line(...xy(0),...xy(100),p.blue,7);
    p.dot(...xy(pivot),5.5,p.orange,p.paper,1);
    ring(p,...wanted,7,p.muted,1.8);
    p.dot(...xy(100),4,p.green);
    start(p,16,203,'Orange · pivot|橙色 · 枢轴',p.muted,13);
    end(p,464,203,'Ring · fixed hinge|圆环 · 固定铰点的结果',p.muted,13);
    read('End x|端点横坐标',f(px(100)));read('End y|端点纵坐标',f(py(100)));
    read('Hinge error|铰点方案偏差',f(hypot(px(100)-100*cos(a),py(100)-100*sin(a))));
  });
  function chain(p,a,b,secondary=false) {
    const x=240+55*cos(a),y=118-55*sin(a),u=x+35*cos(a+b),v=y-35*sin(a+b);
    const c=secondary?p.faint:p.blue,d=secondary?p.muted:p.orange;
    p.line(240,118,x,y,c,secondary?4:7);p.line(x,y,u,v,d,secondary?3:7);
    for(const [X,Y] of [[240,118],[x,y],[u,v]])p.dot(X,Y,secondary?3.6:5,p.paper,d,2);
    return [u-240,118-v];
  }
  function rigPlot(p,label){
    start(p,16,21,label);end(p,464,21,'55 + 35');
    p.line(126,118,354,118,p.faint,1.3);p.line(240,24,240,213,p.faint,1.3);
    for(const r of [20,90])ring(p,240,118,r,p.faint,1);
  }
  D('fk',({first,second},p,read)=>{
    rigPlot(p,'Local joint angles|局部关节角');
    const [x,y]=chain(p,rad*first,rad*second);
    read('World angle 2|第二杆全局角',signed(first+second)+'°');
    read('Tip x|末端横坐标',f(x));read('Tip y|末端纵坐标',f(y));
    read('Reach|伸展距离',f(hypot(x,y)));
  });
  D('ik',({x,y,bend},p,read)=>{
    rigPlot(p,'Inverse solutions|逆运动学解');
    const R=hypot(x,y),r=clamp(R,20,90),dir=R===0?0:Math.atan2(y,x);
    const b=(bend?-1:1)*Math.acos(clamp((r*r-55*55-35*35)/(2*55*35),-1,1));
    const shoulder=v=>dir-Math.atan2(35*sin(v),55+35*cos(v));
    chain(p,shoulder(-b),-b,true);
    p.line(240+x,118-y,240+r*cos(dir),118-r*sin(dir),p.pink,2,'4 4');
    chain(p,shoulder(b),b);
    ring(p,240+x,118-y,8,p.pink,2.4);
    read('Shoulder|肩关节',f(shoulder(b)/rad)+'°');read('Relative elbow|相对肘角',signed(b/rad)+'°');
    read('Target miss|目标误差',f(abs(R-r)));read('Reachable|可达',tr(R===r?'Yes|是':'No|否'));
  });
  D('skin',({angle,weight},p,read)=>{
    const w=weight/100,a=angle*rad,x=60*mix(1,cos(a),w),y=60*w*sin(a);
    const X=u=>240+u*1.25,Y=v=>151-v*1.25,r=hypot(x,y);
    start(p,16,22,'Point blend · radius 60|点混合 · 半径 60');end(p,464,22,pc(w));
    p.curve(seq(121,i=>[X(60*cos(a*i/120)),Y(60*sin(a*i/120))]),p.green,2.6);
    for(const v of [0,a])p.line(X(0),Y(0),X(60*cos(v)),Y(60*sin(v)),p.faint,2);
    p.line(X(60),Y(0),X(60*cos(a)),Y(60*sin(a)),p.muted,2,'4 3');
    p.line(X(0),Y(0),X(x),Y(y),p.blue,3.6);
    p.dot(X(0),Y(0),5,p.ink);p.dot(X(x),Y(y),6,p.orange);
    p.dot(X(60*cos(a*w)),Y(60*sin(a*w)),4,p.green);
    caption(p,211,[['Blend|混合后',p.orange],['Rigid rotation|刚体旋转',p.green]]);
    read('Radius|半径',f(r,3));read('Lost radius|损失半径',f(60-r,3));read('Contraction|收缩比例',pc(1-r/60));
  });
  D('curves',({start:a,end:b},p,read,t)=>{
    const y=u=>a*u+(3-2*a-b)*u**2+(a+b-2)*u**3,ys=seq(201,i=>y(i/200));
    const lo=Math.min(...ys),hi=Math.max(...ys);
    const g=chart(p,'Position|位置','Time fraction|时间比例',0,1,lo-.06,hi+.06);
    for(const h of [0,1])g.path([[0,h],[1,h]],p.muted,1.3);
    g.curve(y,p.blue,201);g.dot(t%2/2,y(t%2/2));
    read('Sample minimum|采样最小值',f(lo,4));read('Sample maximum|采样最大值',f(hi,4));
    read('Undershoot|下冲量',pc(-lo,2));read('Overshoot|上冲量',pc(hi-1,2));
  },true);

  // 12 • Compositing
  const gray=(x,power=1)=>'rgb('+Array(3).fill(Math.round(255*frac(x)**(1/power))).join(',')+')';
  function patches(p,title,items) {
    start(p,16,24,title);
    const w=448/items.length;
    items.forEach(([name,c,unit],i)=>{
      const x=16+i*w;
      p.rect(x+4,45,w-8,100,c,5,1,p.faint,1.4);
      p.text(x+w/2,169,name,p.ink,14);
      p.text(x+w/2,198,unit,p.muted,14);
    });
  }
  D('alpha',({alpha,front,back},p,read)=>{
    const a=alpha/100,F=front/100,B=back/100,over=a*F+(1-a)*B,doubled=a*a*F+(1-a)*B;
    patches(p,'Over an opaque background|前景覆盖不透明背景',[
      ['Front|前景',gray(F),pc(F)],['Back|背景',gray(B),pc(B)],
      ['Correct|正确',gray(over),pc(over,2)],['Double α|重复乘 α',gray(doubled),pc(doubled,2)]
    ]);
    read('Stored αF|存入的 αF',f(a*F,4));read('Correct|正确值',f(over,4));read('Double|重复相乘',f(doubled,4));
    read('Lost light|损失量',f(over-doubled,4));
  });
  D('matte',({edge,width,probe},p,read)=>{
    const X=v=>25+v*4.3,Y=v=>184-75*v,m=x=>frac(.5+(edge-x)/width);
    start(p,16,24,'White · covered|白色 · 被覆盖');end(p,464,24,'α = '+f(m(probe),3));
    for(let i=0;i<215;i++)p.rect(25+i*2,47,2.4,42,gray(m((i+.5)/2.15)));
    p.rect(25,47,430,42,'none',1,1,p.faint,1.4);
    for(const v of [edge-width/2,edge+width/2])p.line(X(v),40,X(v),191,p.muted,1,'4 3');
    p.curve([0,edge-width/2,edge+width/2,100].map(v=>[X(v),Y(m(v))]),p.blue,3);
    p.line(X(probe),36,X(probe),195,p.orange,2);
    p.dot(X(probe),Y(m(probe)),6,p.orange,p.paper,1.3);
    p.text(240,212,'Sample position · %|采样位置 · %',p.muted,14);
    read('Fade starts|过渡开始',f(edge-width/2)+'%');read('Fade ends|过渡结束',f(edge+width/2)+'%');read('Sample α|样本覆盖率',f(m(probe),4));
  });
  D('key',({green,threshold,width},p,read)=>{
    const excess=green-30,alpha=1-frac((excess-threshold)/width),despill=Math.min(30,green);
    const rgb=g=>'rgb(30% '+g+'% 20%)';
    patches(p,'Key from green excess|由绿色超量提取遮罩',[
      ['Source|原像素',rgb(green),'G = '+f(green)+'%'],['Matte|遮罩',gray(alpha),'α = '+f(alpha,3)],
      ['Despill|去溢色',rgb(despill),'G = '+f(despill)+'%']
    ]);
    read('Excess|绿色超量',signed(excess)+'%');read('Opacity|不透明度',pc(alpha,2));read('Green removed|去掉的绿色',f(green-despill)+'%');
  });
  D('trackfit',({dx,dy,bias},p,read)=>{
    const fit=dx+bias/3;
    start(p,16,23,'Translation · three fit points|平移 · 三个拟合点');
    end(p,464,23,'1 px : 1 px');
    const refs=[[90,80],[201,138],[290,76],[385,140]];
    refs.forEach(([x,y],i)=>{
      const tx=x+dx+(i===1?bias:0),ty=y+dy;
      p.dot(x,y,4,p.muted);
      p.line(x,y,tx,ty,p.faint,2.3);
      p.dot(tx,ty,5,i===3?p.green:p.orange);
      ring(p,x+fit,ty,8,p.blue,2.1);
      if(i===3)p.rect(324,105,122,69,'none',4,1,p.green,1.4);
    });
    caption(p,209,[['Prediction|预测',p.blue],['Observed|观测',p.orange],['Check|检验',p.green]]);
    read('Estimated x|估计水平量',signed(fit)+' px');read('Estimated y|估计垂直量',signed(dy)+' px');
    read('Check miss|检验误差',f(abs(bias/3),3)+' px');
  });
  D('render',({diffuse,spec,glow:emission},p,read)=>{
    const parts=[diffuse,spec,emission].map(n=>n/100),v=sum(parts),mx=Math.max(v,1.5);
    start(p,16,24,'Additive passes|可相加的分层');end(p,464,24,'1.0 = '+tr('preview limit|预览上限'));
    const x=106,w=342/mx;
    start(p,16,79,'Scene|场景');start(p,16,134,'Display|显示');
    for(const y of [57,112])p.rect(x,y,342,31,p.faint,2,.18);
    stack(p,x,57,v*w,31,parts.map((a,i)=>[a,colours(p)[i]]));
    p.rect(x,112,Math.min(1,v)*w,31,p.purple,2,.83);
    p.line(x+w,42,x+w,157,p.ink,2,'4 3');
    caption(p,204,[['Diffuse|漫反射',p.blue],['Specular|镜面反射',p.orange],['Emission|自发光',p.green]]);
    read('Scene|场景值',f(v));read('Preview|预览值',f(Math.min(v,1)));read('Clipped away|截去量',f(Math.max(v-1,0)));
  });

  // 13 • Colour
  D('linear',({dark,light,power},p,read)=>{
    const a=dark/100,b=light/100,mid=(a+b)/2,w=((a**(1/power)+b**(1/power))/2)**power;
    patches(p,'Halfway blends · labels in linear light|等量混合 · 标示线性光量',[
      ['Dark|暗块',gray(a,power),pc(a)],['Linear|线性混合',gray(mid,power),pc(mid,2)],
      ['Encoded|编码混合',gray(w,power),pc(w,2)],['Light|亮块',gray(b,power),pc(b)]
    ]);
    read('Linear mean|线性平均',f(mid,4));read('Decoded result|解码结果',f(w,4));read('Difference|差值',f(mid-w,4));
  });
  D('stops',({offset,white},p,read)=>{
    const v=.18*2**offset,room=log2(white/v),cap=log2(white/.18),X=q=>30+(q+4)*42;
    start(p,16,22,'Exposure ladder · 0 = 0.18|曝光阶梯 · 0 对应 0.18');
    for(let i=-4;i<=6;i++){
      p.rect(X(i)-18,68,36,70,gray(.18*2**i/white,2.2),2,1,p.faint,1);
      p.text(X(i),159,signed(i),p.muted,13);
    }
    p.line(X(cap),45,X(cap),143,p.orange,2.8,'4 3');
    p.arrow(X(offset),39,X(offset),68,p.blue,3.5);
    caption(p,210,[['Exposure|曝光',p.blue],['White limit|白端上限',p.orange]]);
    read('Scene grey|场景灰',f(v,5));read('Headroom · stops|余量档数',signed(room,3));
    read('Limit at|上限曝光',signed(cap,3)+tr(' stops| 档'));
  });
  D('scopes',({sky,pier:deck,patch},p,read)=>{
    start(p,16,23,'Luma chart|亮度图');end(p,464,23,'Waveform · %|波形 · %');
    const X=v=>263+1.9*v,Y=v=>173-v*1.2;
    p.rect(20,53,190,78,gray(sky/100));p.rect(20,131,190,42,gray(deck/100));
    p.rect(20+1.9*(patch-3),82,11.4,32,gray(.9));
    p.rect(20,53,190,120,'none',1,1,p.faint,1.2);
    p.line(20+1.9*patch,47,20+1.9*patch,179,p.orange,1,'3 3');
    for(const n of [0,50,100]){
      p.line(X(0),Y(n),X(100),Y(n),p.faint,1);
      end(p,256,Y(n)+4,f(n),p.muted,13);
    }
    p.line(X(0),Y(sky),X(100),Y(sky),p.blue,3.8);
    p.line(X(0),Y(deck),X(100),Y(deck),p.green,2.6);
    p.line(X(patch-3),Y(90),X(patch+3),Y(90),p.orange,5);
    p.text(240,207,'Horizontal position is shared|左右两图横坐标相同',p.muted,14);
    read('Sky|天空',f(sky)+'%');read('Pier|栈桥',f(deck)+'%');read('Patch|色块',tr('90% at |90%，位于 ')+f(patch)+'%');
  });
  D('matching',({red,blue},p,read)=>{
    const rgb=[40*red,50,62.5*blue];
    const swatch=values=>'rgb('+values.map(v=>Math.round(255*(v/100)**(1/2.2))).join(',')+')';
    const triplet=v=>v.map(x=>f(x,1)).join(' · ');
    const neutral=[50,50,50],sample=[40,50,62.5];
    patches(p,'Linear RGB · %|线性红绿蓝 · %',[
      ['Reference|参照',swatch(neutral),triplet(neutral)],['Sample|样本',swatch(sample),triplet(sample)],['Corrected|校正后',swatch(rgb),triplet(rgb)]
    ]);
    read('Red error|红通道误差',signed(rgb[0]-50,3));read('Blue error|蓝通道误差',signed(rgb[2]-50,3));
    read('Max error|最大误差',f(Math.max(...rgb.map(v=>abs(v-50))),3));
  });
  D('look',({knee,compression},p,read)=>{
    const k=knee/100,m=1-compression/100,y=x=>x<=k?x:k+(x-k)*m;
    const g=chart(p,'Output|输出','Scene input|场景输入',0,1.5,0,1.5);
    g.path([[0,0],[1.5,1.5]],p.faint,2);
    g.path([[0,1],[1.5,1]],p.muted,1);
    g.curve(y,p.blue);g.curve(x=>Math.min(1,y(x)),p.orange,201);
    g.dot(k,k,p.green);
    read('Upper slope|上段斜率',f(m,3));read('At 1.5|输入 1.5 时',f(y(1.5),3));
    read('Preview|预览值',f(Math.min(1,y(1.5)),3));read('First reaches 1|首次达到 1',m===0?'—':f(k+(1-k)/m,3));
  });

  // 14 • Delivery
  D('conform',({start:a,count,handle:h},p,read)=>{
    const b=a+count,x=n=>54+(n+24)*(396/264),used=(i,j)=>Math.max(0,Math.min(j,192)-Math.max(i,0));
    const missing=count-used(a,b),lost=2*h-used(a-h,a)-used(b,b+h);
    start(p,16,23,'Master [0, 192)|母版 [0, 192)');end(p,464,23,'['+a+', '+b+')');
    p.rect(x(0),55,x(192)-x(0),32,p.faint,2,.55);
    for(const bound of [0,192])p.line(x(bound),46,x(bound),148,p.ink,1.8,'4 3');
    for(const [left,right,c] of [[a-h,a,p.orange],[a,b,p.blue],[b,b+h,p.orange]]){
      if(left===right)continue;
      p.rect(x(left),99,x(right)-x(left),32,c,1,.86);
      if(left<0)p.rect(x(left),99,x(0)-x(left),32,p.pink);
      if(right>192)p.rect(x(Math.max(192,left)),99,x(right)-x(Math.max(192,left)),32,p.pink);
    }
    for(const bound of [0,48,96,144,192,240])p.text(x(bound),158,bound+'',p.muted,14);
    caption(p,207,[['Visible|可见',p.blue],['Handles|剪辑余量',p.orange],['Missing|缺失',p.pink]]);
    read('Missing picture|缺少画面',frames(missing));read('Missing handles|缺少余量',frames(lost));
    read('Requested|请求总数',frames(count+2*h));read('Available|可用帧',frames(used(a-h,b+h)));
  });
  D('codec',({width,rate,seconds:d},p,read)=>{
    const h=width*9/16,raw=width*h*3*24*d/1e6,enc=rate*d/8;
    const X=n=>46+390*log10(n)/5;
    start(p,16,22,'Decimal MB · logarithmic ruler|十进制兆字节 · 对数尺');
    for(let j=0;j<=5;j++){
      p.line(X(10**j),47,X(10**j),172,p.faint,1.5,'3 4');
      p.text(X(10**j),197,'1'+'0'.repeat(j),p.muted,13);
    }
    for(const [y,n,name,c] of [[86,raw,'RGB|未压缩',p.blue],[153,enc,'Encoded|编码后',p.orange]]){
      start(p,30,y-15,name,p.ink,14);
      p.line(X(1),y,X(n),y,c,5);
      p.dot(X(n),y,6,c);
    }
    read('Frame size|画幅',width+' × '+h);read('Raw|原始',f(raw,2)+' MB');read('Encoded|编码后',f(enc,2)+' MB');
    read('Size ratio|大小比',f(raw/enc,1)+':1');
  });
  D('captions',({chars,start:a,duration:n},p,read)=>{
    const b=a+n,cuts=[48,96].filter(c=>a<c&&c<b),X=v=>24+v*2.4;
    start(p,16,23,'Picture cuts at 48 and 96|画面剪点在第 48、96 帧');
    [0,48,96].forEach((at,i)=>{
      const w=[48,48,84][i]*2.4;
      panel(p,X(at),43,w,64.8,[0,3,5][i]);
    });
    p.rect(X(a),126,X(b)-X(a),29,p.purple,4,.7);
    for(let j=0;j<chars;j++)p.line(X(a)+2+j*(X(b)-X(a)-4)/chars,133,X(a)+2+j*(X(b)-X(a)-4)/chars,148,p.paper,.8);
    for(const at of [48,96])p.line(X(at),36,X(at),174,p.orange,2,'4 3');
    for(const at of [0,48,96,144,180])p.text(X(at),196,at+'',p.muted,14);
    read('Visible|显示时长',seconds(n/24));read('Characters / s|每秒字符',f(chars*24/n,2));
    read('Cuts inside|跨越剪点数',f(cuts.length));read('Exclusive out|不含出点',f(b));
  });
  D('mix',({loud,target,peak},p,read)=>{
    const change=target-loud,result=peak+change,X=q=>33+(q+30)*8.3;
    start(p,16,22,'True peak · dBTP|真峰值 · dBTP');end(p,464,22,'−1 dBTP');
    for(const v of [-30,-20,-10,0,10,20]){
      p.line(X(v),43,X(v),169,p.faint,1,'4 4');p.text(X(v),198,signed(v),p.muted,14);
    }
    for(const [v,label,y,c] of [[peak,'Before|调整前',84,p.blue],[result,'After gain|增益后',144,result>-1?p.pink:p.green]]){
      start(p,24,y-14,label,p.ink,14);
      p.line(X(-30),y,X(v),y,c,8);
      p.dot(X(v),y,5,c);
    }
    p.line(X(-1),37,X(-1),174,p.orange,2.5,'4 3');
    read('Gain|增益',signed(change)+' dB');read('Predicted|预计真峰值',signed(result)+' dBTP');
    read('Room to −1|至 −1 的余量',signed(-1-result)+' dB');
  });
  D('qc',({every,offset,defect},p,read)=>{
    const chosen=j=>j>=offset&&(j-offset)%every===0;
    let count=0;
    start(p,16,22,'576 frames · 48 per row|576 帧 · 每行 48 帧');end(p,464,22,'0 – 575');
    for(let j=0;j<576;j++){
      const x=24+9.04*(j%48),y=40+11.7*Math.floor(j/48);
      if(chosen(j))count++;
      p.rect(x,y,7.6,10,chosen(j)?p.blue:p.faint,1,chosen(j)?.93:.32);
      if(j===defect)ring(p,x+3.8,y+5,7,p.orange,2.3);
    }
    p.text(240,207,'Blue · checked    /    Ring · defect|蓝色 · 已检查    /    圆圈 · 缺陷',p.muted,14);
    read('Checked|检查数',frames(count));read('Share|覆盖率',pc(count/576));
    read('Outcome|结果',tr(chosen(defect)?'Found|检出':'Missed|漏检'));
  });

  // 15 • The Last Lamp
  const original=[96,72,96,96,96,120];
  D('brief',({early,middle,late},p,read)=>{
    const proposed=[early,middle,late],n=sum(proposed),w=427/Math.max(n,24);
    start(p,16,23,'Pairs AB · CD · EF|镜头组 AB · CD · EF');
    for(const [i,values,label] of [[0,[7,8,9],'Approved|定剪'],[1,proposed,'Proposal|提案']]){
      const y=52+73*i;
      start(p,24,y,label,p.ink,14);
      end(p,454,y,frames(sum(values)*24),p.muted,14);
      stack(p,24,y+10,sum(values)*w,32,values.map((v,j)=>[v,colours(p)[j]]));
    }
    p.line(24+24*w,57,24+24*w,178,p.ink,2,'5 5');
    p.text(240,205,'Dashed · 576 frames|虚线 · 576 帧',p.muted,14);
    read('Planned|计划片长',seconds(n));read('Total|总帧数',frames(n*24));
    read('Remaining|剩余帧数',signed((24-n)*24));
  });
  D('layouts',({exit,entry,gap},p,read)=>{
    const dx=entry-exit;
    for(const [j,v] of [exit,entry].entries()){
      const x=19+j*233,y=50,w=208,h=117;
      p.text(x+104,30,j?'Next view|后一视图':'Last view|前一视图');
      clip(p,x,y,w,h,()=>{
        pier(p,x,y,w,h);
        cart(p,x+w*v/100,y+.85*h,j?58:34,true);
        if(j===1)p.line(x+w*exit/100,y,x+w*exit/100,y+h,'white',1.5,'4 4');
        p.line(x+w*v/100,y,x+w*v/100,y+h,'#ffc760',1.4);
      });
      if(j===1)p.arrow(x+w*exit/100,184,x+w*v/100,184,p.orange,2);
    }
    p.text(240,209,'Dashed · previous centre|虚线 · 前镜主体中心',p.muted,14);
    read('Change / width|偏移占画宽',signed(dx)+'%');read('At 1920 px|画宽 1920 时',signed(dx*19.2)+' px');
    read('Gap|间隔',seconds(gap/24));
  });
  D('transfer',({leave,flight,fade},p,read,t)=>{
    const arrive=leave+flight,n=Math.floor(t*24)%96,q=frac((n-leave)/flight);
    const point=u=>[96+286*u,118-36*u-53*4*u*(1-u)];
    start(p,16,22,'Shot E · 96 frames|镜头 E · 96 帧');end(p,463,22,tr('Frame |帧号 ')+n);
    clip(p,18,33,444,145,()=>{
      pier(p,18,33,444,145);
      cart(p,96,156,58,n<leave);
      tower(p,382,156,96,n>=arrive);
      p.curve(seq(61,j=>point(j/60)),'#eaca9e',1.1);
      if(n>=leave&&n<arrive)glow(p,...point(q),10);
      if(n>=arrive&&n<arrive+fade)glow(p,382,82,20,1-(n-arrive)/fade);
    });
    ruler(p,194,[[leave,p.blue],[Math.min(flight,96-leave),p.orange],[Math.max(0,Math.min(fade,96-arrive)),p.green]],96,n,10);
    read('Arrival index|到达帧号',f(arrive));read('Frames from arrival|从到达到出点',signed(96-arrive));
    read('Afterglow out|余辉出点',f(arrive+fade));read('Past cut|超出剪点',frames(Math.max(0,arrive+fade-96)));
  },true);
  D('review',({a,b},p,read)=>{
    const z=1.96,n=20,X=u=>56+386*u;
    const interval=k=>{
      const p=k/n,z2=z*z,den=1+z2/n,mid=(p+z2/(2*n))/den;
      const h=z*Math.sqrt(p*(1-p)/n+z2/(4*n*n))/den;
      return [frac(mid-h),frac(mid+h)];
    };
    start(p,16,23,'Wilson intervals · 95%|威尔逊区间 · 95%');end(p,464,23,'n = 20 + 20');
    for(const [j,k] of [a,b].entries()){
      const y=67+68*j,c=colours(p)[j],[lo,hi]=interval(k);
      start(p,19,y+5,j?'B':'A');
      p.line(X(0),y,X(1),y,p.faint,1.5);
      p.line(X(lo),y,X(hi),y,c,3);
      for(const u of [lo,hi])p.line(X(u),y-8,X(u),y+8,c,2.8);
      p.dot(X(k/n),y,6,c,p.paper,1.3);
      read((j?'B':'A')+' · 95%',pc(lo)+' – '+pc(hi));
    }
    for(let v=0;v<=4;v++)p.text(X(v/4),191,pc(v/4),p.muted,14);
    read('B − A',signed(100*(b-a)/n)+tr(' pp| 个百分点'));
  });
  D('master',({last,rate},p,read)=>{
    const cut=[...original.slice(0,5),last],total=sum(cut),duration=total/rate;
    start(p,16,23,'Six-shot delivery|六镜头交付');end(p,464,23,f(rate)+' fps');
    const w=429/Math.max(24,duration);
    for(const [i,list,r,label] of [[0,original,24,'Approved|获批版本'],[1,cut,rate,'Delivered|送检版本']]){
      const y=53+74*i;
      start(p,24,y,label,p.ink,14);end(p,455,y,seconds(sum(list)/r),p.muted,14);
      stack(p,24,y+10,w*sum(list)/r,31,list.map((v,j)=>[v,colours(p)[j]]));
    }
    p.line(24+24*w,58,24+24*w,173,p.ink,2,'5 4');
    p.text(240,207,'Dashed · 24 s|虚线 · 24 秒',p.muted,14);
    read('Frame count|帧数',f(total));read('Final hold|尾镜时长',seconds(last/rate));
    read('Time error|时长偏差',signed(duration-24,3)+' s');
    read('Counts and rate|帧数与帧率',tr(last===120&&rate===24?'Match|一致':'Review|复核'));
  });
})();
