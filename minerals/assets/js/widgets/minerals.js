/* Minerals, Rocks & Gemstones Atlas.
   Geometry is in teaching units unless the figure gives a scale. All measured
   scenarios use synthetic records. Controls, defaults and translations live
   in data/widgets-local.json. SVG helpers and comparison are in diagrams.js. */
(() => {
  'use strict';
  const D = MA.diagram, {fmt:f, tr, seq, clamp} = D;
  const {abs, min, max, sin, cos, sqrt, atan, asin, acos, hypot, tan, round, floor, exp, log} = Math;
  const pi=Math.PI, rad=pi/180, tau=2*pi;
  const unit=(v,u,n=2)=>f(v,n)+(u?' '+u:'');
  const percent=(v,n=1)=>f(v*100,n)+'%';
  const angle=(v,n=1)=>f(v,n)+'°';
  const pair=(en,zh)=>MA.zh?zh:en;
  const sum=xs=>xs.reduce((acc,x)=>acc+x,0);
  const mix=(a,b,s)=>a+(b-a)*s;
  const poly=(p,pts,c,edge=p.paper,w=1,alpha=1)=>
    p.path('M'+pts.map(q=>q.slice(0,2).join(',')).join('L')+'Z',edge,w,c,alpha);
  const ellipse=(p,x,y,rx,ry,c,edge='none',w=1,spin=0,alpha=1)=>p.add('ellipse',{
    cx:x,cy:y,rx,ry,fill:c,'fill-opacity':alpha,stroke:edge,'stroke-width':w,
    transform:'rotate('+spin+' '+x+' '+y+')'
  });
  const caption=(p,x,y,label,size=15,c=p.muted)=>p.text(x,y,label,c,size);
  const strong=(p,x,y,label,size=18,c=p.ink)=>p.text(x,y,label,c,size);
  function key(p,x,y,c,label,size=14){
    p.rect(x,y-10,12,12,c,2);
    p.text(x+18,y,label,p.ink,size,'start');
  }
  function scale(p,x,y,width,label){
    p.line(x,y,x+width,y,p.ink,2);
    for(const xx of [x,x+width])p.line(xx,y-4,xx,y+4,p.ink,2);
    caption(p,x+width/2,y+17,label,14,p.ink);
  }
  function rng(seed){
    let s=seed>>>0;
    return ()=>{s=Math.imul(s,1664525)+1013904223>>>0;return s/4294967296;};
  }
  const prism=(n=6,r=1,h=1,tip=0,phase=0)=>{
    const ring=z=>seq(n,i=>[r*cos(tau*i/n+phase),r*sin(tau*i/n+phase),z]);
    const lo=ring(-h/2),hi=ring(h/2),top=[0,0,h/2+tip];
    // Keep the outward winding of every face, including the lower cap.
    const faces=[lo.slice().reverse()];
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      faces.push([lo[i],lo[j],hi[j],hi[i]]);
      if(tip)faces.push([hi[i],hi[j],top]);
    }
    if(!tip)faces.push(hi);
    return faces;
  };
  function transform(mesh,fn){return mesh.map(face=>face.map(q=>fn(...q)));}
  const cube=()=>prism(4,Math.SQRT2,2,0,pi/4);
  const oct=()=>{
    const q=seq(4,i=>[cos(pi*i/2),sin(pi*i/2),0]);
    return [-1,1].flatMap(z=>seq(4,i=>[q[i],q[(i+z+4)%4],[0,0,z]]));
  };
  // Orthographic rotation around the specimen axis followed by a view from
  // above the horizontal. Depth increases towards the observer.
  function view(x,y,size,azimuth=25,tilt=24){
    const a=azimuth*rad,b=tilt*rad;
    return q=>{
      const u=q[0]*cos(a)+q[1]*sin(a),v=-q[0]*sin(a)+q[1]*cos(a);
      return [x+size*u,y-size*(v*sin(b)+q[2]*cos(b)),q[2]*sin(b)-v*cos(b)];
    };
  }
  function solid(p,mesh,project,base,wire=false){
    const projected=mesh.map((face,i)=>{
      const pts=face.map(project);
      const depth=sum(pts.map(q=>q[2]))/pts.length;
      return {pts,i,depth};
    }).sort((a,b)=>a.depth-b.depth);
    for(const {pts,i} of projected){
      // These meshes are convex. The camera looks down the depth axis and
      // screen y increases downward, so visible polygons have negative area.
      // A skew rhombohedron can have a hidden face nearer than a visible one.
      const area2=sum(pts.map(([x,y],j)=>{
        const [u,v]=pts[(j+1)%pts.length];
        return x*v-y*u;
      }));
      if(!wire && area2>=-1e-7)continue;
      const color=Array.isArray(base)?base[i%base.length]:base;
      poly(p,pts,color,p.paper,1.2,wire?.095:1);
      if(!wire){
        const k=(i*7+3)%13;
        poly(p,pts,k<6?'#14283a':'#f7f9ff',p.paper,1.15,.06+.036*abs(k-6));
      }
    }
  }
  // Convex clipping constructs stable grain maps. No redraw changes the
  // random sequence, so only the selected experimental parameters change.
  function clip(points,a,b,c){
    const result=[];
    for(let i=0;i<points.length;i++){
      const A=points[i],B=points[(i+1)%points.length];
      const u=a*A[0]+b*A[1]-c, v=a*B[0]+b*B[1]-c;
      if(u<=0)result.push(A);
      if((u>0)!==(v>0))result.push([mix(A[0],B[0],u/(u-v)),mix(A[1],B[1],u/(u-v))]);
    }
    return result;
  }
  function grains(x,y,w,h,cols,rows,seed=37){
    const rnd=rng(seed);
    const points=seq(cols*rows,i=>[x+(i%cols+.1+.8*rnd())*w/cols,y+(floor(i/cols)+.1+.8*rnd())*h/rows]);
    return points.map(([a,b],i)=>{
      let shape=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
      for(const [u,v] of points)if(u!==a||v!==b)shape=clip(shape,u-a,v-b,(u*u+v*v-a*a-b*b)/2);
      return {shape,x:a,y:b,i};
    });
  }
  const tones={quartz:'#c7d4da',feldspar:'#d9a488',mica:'#3e5154',olivine:'#88a84c',pyroxene:'#355f50',
    calcite:'#e4d7bd',pyrite:'#b39838',garnet:'#993e4a',clay:'#96785c',amber:'#d49a41',jade:'#338c6c'};
  const mohs=['Talc|滑石','Gypsum|石膏','Calcite|方解石','Fluorite|萤石','Apatite|磷灰石',
    'Orthoclase|正长石','Quartz|石英','Topaz|黄玉','Corundum|刚玉','Diamond|金刚石'];


  // Hand specimen records -------------------------------------------------
  D('grain',({field,span},p,read)=>{
    const map=grains(22,23,240,152,8,5,924);
    const cols=[tones.quartz,tones.feldspar,tones.mica,'#ede4cd','#bd8978'];
    for(const g of map)poly(p,g.shape,cols[(g.i*17+floor(g.i/3)+g.i*g.i)%5],'#374046',.8);
    const left=61,right=left+span;
    p.line(left,103,right,103,p.ink,6);
    p.line(left,103,right,103,'#ffee68',2);
    for(const x of [left,right]){
      p.dot(x,103,4.6,'#ffee68','#29222a',1.8);
      p.line(x,109,x,171,'#fff',1.3,'4 4');
    }
    scale(p,22,187,60,unit(field/4,'mm'));
    caption(p,198,204,'240 px');
    caption(p,371,38,'Image width|图像宽度');strong(p,371,65,unit(field,'mm'));
    caption(p,371,112,'Between marks|两点间距');
    strong(p,371,145,unit(field*span/240,'mm',3),23,p.blue);
    caption(p,371,183,unit(span,'px'));
    read('Calibration|标定',unit(field/240,'mm/px',4));
    read('Span|标记距离',unit(field*span/240,'mm',3));
    read('Field fraction|占视域宽度',percent(span/240));
  });
  D('streak',({card,reveal},p,read)=>{
    const names=['Hematite|赤铁矿','Hematite|赤铁矿','Magnetite|磁铁矿','Pyrite|黄铁矿'];
    const lustre=['Metallic|金属光泽','Earthy|土状光泽','Metallic|金属光泽','Metallic|金属光泽'];
    const powder=['Red-brown|红褐色','Red-brown|红褐色','Black|黑色','Greenish black|绿黑色'];
    const i=card-1,r=rng(1337+card);
    caption(p,124,24,tr('Card |标本卡 ')+card);
    ellipse(p,121,173,83,10,'#546473','none',0,0,.17);
    if(card===1)for(let j=0;j<10;j++){
      solid(p,prism(6,.94,.18),view(124+39*cos(1.86*j),123+23*sin(1.86*j),45,53*j,24+6*(j%6)),['#7d8391','#3e4454','#b1b9c0','#606873']);
    }
    if(card===2)for(let j=0;j<240;j++){
      const a=tau*r(),v=sqrt(r()),x=122+70*v*cos(a),y=115+47*v*sin(a);
      p.dot(x,y,3+r()*12,['#753b2a','#924333','#a44d35','#b46147'][j%4]);
    }
    if(card===3)solid(p,oct(),view(123,111,76,36,29),['#30363f','#2c3340','#161f2a','#4b535a']);
    if(card===4)solid(p,cube(),view(123,108,46,29,27),['#b7a04b','#d4c260','#987737','#9c8a45']);
    p.line(239,35,239,183,p.faint);
    caption(p,357,47,'Streak record|条痕记录');
    p.rect(266,69,181,83,'#f8f5ee',8,1,'#b8b9b4',1.4);
    if(reveal)for(let j=0;j<60;j++){
      const y=99+r()*24;
      p.line(282+r()*43,y,430-r()*35,y+r()*7-5,['#8c3e2c','#94432d','#2a2c33','#354134'][i],.3+r()*1.3);
    }
    else p.text(357,119,'?','#6b6e74',25);
    caption(p,357,184,reveal?powder[i]:'Not shown|未揭示');
    read('Lustre|光泽',tr(lustre[i]));
    read('Powder|粉末',reveal?tr(powder[i]):'—');
    read('Label|标签',reveal===2?tr(names[i]):'?');
  });
  D('hardness',({lower,upper},p,read)=>{
    const eligible=seq(10,i=>i+1).filter(i=>i>lower&&i<upper);
    for(let i=1;i<=10;i++){
      const x=18+(i-1)%5*91,y=14+floor((i-1)/5)*78;
      const on=eligible.includes(i),bound=i===lower||i===upper;
      const c=on?p.green:bound?p.orange:p.muted;
      p.rect(x,y,80,64,c,6,on?.2:.06,c,on||bound?2:1);
      p.text(x+40,y+25,i===lower?'>'+i:i===upper?'<'+i:i,c,19);
      p.text(x+40,y+49,mohs[i-1],p.ink,13.5);
    }
    const status=upper<=lower?'Conflicting records|记录矛盾':!eligible.length?'Between adjacent ranks|相邻等级之间':'Possible reference ranks|可选标准等级';
    caption(p,240,185,status,16);
    strong(p,240,209,upper<=lower?'∅':lower+' < H < '+upper,16);
    read('Open interval|开区间',upper>lower?'('+lower+', '+upper+')':'∅');
    read('Reference matches|符合的标准数',eligible.length);
    read('Consistent order|次序相容',tr(upper>lower?'Yes|是':'No|否'));
  });
  D('cleavage',({kind,turn,tilt},p,read)=>{
    const i=kind-1, proj=view(126,105,48,turn,tilt);
    // Calcite cleavage approximated by rhombohedral faces, with equal
    // edge lengths and 78° face angles. Interfacial angles are different.
    if(kind===1)solid(p,cube(),proj,'#81a6c5');
    if(kind===2){
      const a=cos(78*rad),b=sin(78*rad),d=(a-a*a)/b;
      const rhomb=transform(cube(),(x,y,z)=>[x+a*(y+z),b*y+d*z,z*sqrt(1-a*a-d*d)]);
      solid(p,rhomb,view(126,105,43,turn,tilt),'#ccab75');
    }
    if(kind===3)for(let j=-2;j<=2;j++){
      const sheet=transform(cube(),(x,y,z)=>[1.22*x,.88*y,z*.041+j*.205]);
      solid(p,sheet,proj,['#7c725e','#b59b74','#dac5a6']);
    }
    if(kind===4)solid(p,oct(),view(126,105,87,turn,tilt),'#9179ad');
    const labels=['Halite|石盐','Calcite|方解石','Mica|云母','Fluorite|萤石'];
    const forms=['Cubic|立方体','Rhombohedral|菱面体','Sheets|薄片','Octahedral|八面体'];
    const count=[3,3,1,4][i];
    strong(p,355,43,labels[i]);
    caption(p,355,71,forms[i]);
    for(let j=0;j<count;j++){
      const x=355+(j-(count-1)/2)*40;
      const a=(j-(count-1)/2)*pi/count, u=cos(a), v=sin(a);
      for(let n=-1;n<=1;n++){
        const cx=x-8*n*v,cy=107+8*n*u;
        p.line(cx-10*u,cy-10*v,cx+10*u,cy+10*v,p.blue,2.6);
      }
    }
    caption(p,355,151,'Parallel sets|平行面组');
    strong(p,355,184,count,21);
    read('Mineral|矿物',tr(labels[i]));
    read('Directions|解理方向数',count);
    read('Intersection|相交关系',tr(['Right angles|直交','Oblique|斜交','One set|一组','Oblique|斜交'][i]));
  });
  D('density',({air,wet},p,read)=>{
    const delta=air-wet, ok=delta>0;
    for(const [x,value,c,label] of [[108,air,p.purple,'In air|空气中'],[309,wet,p.blue,'Immersed|浸没']]){
      p.line(x,53,x,115,p.muted,1.5);
      p.rect(x-70,18,140,36,c,6,.12,c,1.6);
      strong(p,x,42,unit(value,'g'));
      if(x>200){
        p.rect(x-68,87,136,88,p.blue,0,.17);
        p.path('M'+(x-68)+' 74v101h136V74',p.muted,2);
        p.line(x-68,87,x+68,87,p.blue,1.8);
      }
      solid(p,prism(6,1,1,.36),view(x,136,29,23,20),'#8ea7aa');
      caption(p,x,201,label);
    }
    p.arrow(413,159,413,159-max(0,delta)*1.7,ok?p.green:p.orange,3);
    if(!ok)strong(p,412,120,'?',21,p.orange);
    read('Difference|差值',unit(delta,'g'));
    read('Volume|体积',ok?unit(delta,'cm³'):'—');
    read('Relative density|相对密度',ok?f(air/delta,3):tr('Check inputs|核对示值'));
  });

  // Ideal shapes, lattices and domains -----------------------------------
  D('habit',({sides,aspect,turn},p,read)=>{
    const n=sides===1?4:6, height=aspect*2;
    const size=min(59,168/(height*cos(16*rad)+2*sin(16*rad)));
    const crystal=prism(n,1,height);
    const project=view(118,108,size,turn,16);
    solid(p,crystal,project,sides===1?'#cfaa4e':'#9b9ace');
    // End-on view of the prism, with a fixed line of sight.
    const face=crystal[0].map(([x,y])=>[x*cos(turn*rad)+y*sin(turn*rad),-x*sin(turn*rad)+y*cos(turn*rad)]);
    const xs=face.map(v=>v[0]),width=(max(...xs)-min(...xs))/2;
    const X=349,Y=100,R=62;
    poly(p,face.map(([x,y])=>[X+R*x,Y-R*y]),'#84afc1',p.blue,2,.5);
    const ends=face.filter(v=>abs(abs(v[0])-width)<1e-6);
    for(const [sx,sy] of ends)p.line(X+R*sx,Y-R*sy,X+R*sx,175,p.muted,1.5,'3 3');
    scale(p,X-R*width,175,2*R*width,percent(width));
    caption(p,X,23,'End view|端面视图');caption(p,118,212,'Side view, tilted|斜侧视图');
    read('Sides|边数',n); read('Interior angle|内角',angle(180-360/n));
    read('Width / diameter|宽度占直径',percent(width));
  });
  D('symmetry',({pattern,turn},p,read)=>{
    const n=[4,4,6,6][pattern-1],alt=pattern===1||pattern===3;
    const order=n/(alt?2:1), step=360/order, match=turn%step===0;
    for(const [x,rotation,label] of [[119,0,'Reference|原图'],[355,turn,'Turned|旋转后']]){
      const pts=seq(n,i=>{
        const a=rad*(i*360/n+rotation-90);
        return [x+76*cos(a),106+76*sin(a)];
      });
      p.line(x,14,x,196,p.muted,1,'2 4');
      poly(p,pts,'#92abc0',p.muted,1.7,.24);
      for(let j=0;j<n;j++){
        const [u,v]=pts[j], dark=alt&&j%2;
        p.line(x,106,u,v,p.muted,1);
        if(dark)p.dot(u,v,6.5,p.paper,p.orange,4);
        else p.dot(u,v,8,p.blue);
      }
      p.dot(x,106,4,p.ink);
      caption(p,x,211,label);
    }
    read('Same pattern?|图案重合？',tr(match?'Yes|是':'No|否'));
    read('Smallest turn|最小正转角',angle(step));read('Order|次数',order);
  });
  // Vertices of the unit cube, in binary order x + 2y + 4z.
  const corners=seq(8,i=>[i%2,(i>>1)%2,i>>2]);
  function wireframe(p,project,color=p.muted){
    for(let i=0;i<8;i++)for(const m of [1,2,4])if(!(i&m)){
      const [x,y]=project(corners[i]),[u,v]=project(corners[i+m]);
      p.line(x,y,u,v,color,1.6,i&2?'4 2':'');
    }
  }
  const cellView=(x,y,size,a,t)=>{
    const project=view(x,y,size,a,t);
    return q=>project(q.map(v=>v-.5));
  };
  D('cell',({kind,turn,tilt},p,read)=>{
    const project=cellView(131,109,111,turn,tilt);
    wireframe(p,project);
    const pts=corners.map(q=>[...project(q),p.blue]);
    if(kind===2)pts.push([...project([.5,.5,.5]),p.orange]);
    if(kind===3)for(const k of [0,1,2])for(const side of [0,1]){
      const q=[.5,.5,.5];q[k]=side;pts.push([...project(q),p.green]);
    }
    for(const [x,y,depth,c] of pts.sort((a,b)=>a[2]-b[2])){
      p.dot(x,y,7+2*depth,c,p.paper,1.7);
      p.dot(x-2,y-2,1.7,'#ffffff');
    }
    const name=['Primitive P|简单立方 P','Body-centred I|体心立方 I','Face-centred F|面心立方 F'][kind-1];
    strong(p,355,36,name);
    for(const [j,c,label,value] of [[0,p.blue,'Corners|顶角','8 × ⅛'],[1,p.orange,'Inside|内部',kind===2?'1':'0'],[2,p.green,'Faces|面心',kind===3?'6 × ½':'0']]){
      key(p,279,76+j*33,c,label,15);strong(p,407,76+j*33,value,16);
    }
    strong(p,356,190,'Σ = '+[1,2,4][kind-1],22);
    read('Symbol|符号',['P','I','F'][kind-1]);
    read('Drawn points|绘制格点数',pts.length);read('Per cell|每晶胞格点数',[1,2,4][kind-1]);
  });
  D('planes',({h,k,l,turn},p,read)=>{
    const co=[h,k,l],idx=co.map((v,i)=>v?i:-1).filter(i=>i>=0),zero=[0,1,2].filter(i=>!co[i]);
    const project=cellView(132,108,103,turn,25);
    wireframe(p,project);
    let pts=idx.map(i=>co.map((v,j)=>i===j?1/v:0));
    // Extrude the triangle's lower-dimensional equivalents along zero axes.
    for(const i of zero)pts.push(...pts.slice().reverse().map(q=>q.map((v,j)=>i===j?1:v)));
    const face=pts.map(project);
    poly(p,face,p.orange,p.orange,2,.62);
    for(const [x,y] of face)p.dot(x,y,4,p.orange,p.paper,1.2);
    const [x,y]=project([0,0,0]);
    const colors=[p.blue,p.green,p.purple];
    for(const [i,c] of colors.entries()){
      const [u,v]=project([0,1,2].map(j=>i===j?1:0));
      p.line(x,y,u,v,c,3.2);
      const [a,b]=project([0,1,2].map(j=>i===j?1.18:0));
      strong(p,a,b+4,'xyz'[i],16,c);
    }
    p.dot(x,y,4.7,p.ink,p.paper,1);
    strong(p,359,29,'h x + k y + l z = 1',17);
    caption(p,359,61,'Intercepts|截距');
    const itc=co.map(v=>!v?'∞':v===1?'1':'1/'+v);
    for(const [i,c] of colors.entries())strong(p,358,91+29*i,'xyz'[i]+'  →  '+itc[i],18,c);
    caption(p,357,193,tr('Corners|顶点数')+'  '+pts.length);
    const gcd=(a,b)=>b?gcd(b,a%b):a;
    const d=gcd(gcd(h,k),l);
    read('Orientation|取向','('+co.map(v=>v/d).join(' ')+')');
    read('Distance / a|距离 / a',f(1/hypot(h,k,l),3));
    read('Intercepts|截距',itc.join(', '));
  });
  D('twins',({domains,incline},p,read)=>{
    const a=rad*incline,W=278,H=138,X=16,Y=41,w=W/domains;
    // Parallel traces are clipped to each lamella. Neighbouring domains
    // are mirror images. At 0° or 90° the trace alone cannot distinguish them.
    for(let i=0;i<domains;i++){
      const odd=i%2,x=X+i*w,sgn=odd?-1:1,c=odd?p.orange:p.blue;
      p.rect(x,Y,w,H,c,0,.1);
      const nx=-sin(a),ny=cos(a);
      for(let j=-17;j<=17;j++){
        const mid=j*17;
        const ends=[];
        const test=(u,v)=>{
          if(abs(u)<=w/2+1e-7&&abs(v)<=H/2+1e-7)ends.push([x+w/2+sgn*u,Y+H/2-v]);
        };
        if(abs(ny)>.00001)for(const u of [-w/2,w/2])test(u,(mid-nx*u)/ny);
        if(abs(nx)>.00001)for(const v of [-H/2,H/2])test((mid-ny*v)/nx,v);
        if(ends.length>=2){
          const [u,v]=ends[0],[r,s]=ends.find(q=>hypot(q[0]-u,q[1]-v)>.01)||ends[0];
          p.line(u,v,r,s,c,2.3);
        }
      }
      if(i)p.line(x,Y,x,Y+H,p.ink,1.6);
      strong(p,x+w/2,29,odd?'B':'A',15,c);
    }
    p.rect(X,Y,W,H,'none',0,1,p.muted,1.2);
    caption(p,156,206,'Section through bands|条带切面');
    const x=389,y=109,R=62;
    p.line(x-R,y,x+R,y,p.muted,1.5,'4 3');
    for(const d of domains===1?[1]:[-1,1]){
      p.line(x-R*cos(a),y+d*R*sin(a),x+R*cos(a),y-d*R*sin(a),d===1?p.blue:p.orange,3.2);
    }
    p.dot(x,y,4,p.ink);
    caption(p,x,28,'Traces|迹线');
    const acute=min(incline*2,180-incline*2);
    strong(p,x,206,domains===1?'—':angle(acute),18);
    read('Boundaries|界面',domains-1);read('Domains of A|A 单体数',Math.ceil(domains/2));
    read('Smaller angle|较小夹角',domains===1?'—':angle(acute));
  });

  // Crystal chemistry -----------------------------------------------------
  const tetraCorners=[[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(q=>q.map(v=>v/sqrt(3)));
  const octCorners=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
  const cubeCorners=corners.map(q=>q.map(v=>(2*v-1)/sqrt(3)));
  function neighbours(p,points,project,c,centre=p.orange,edges=true){
    const edge=hypot(...points[0].map((v,i)=>v-points.at(-1)[i]));
    const origin=project([0,0,0]),pts=points.map(project);
    if(edges)for(let i=0;i<pts.length;i++)for(let j=0;j<i;j++){
      const length=hypot(...points[i].map((v,k)=>v-points[j][k]));
      if(abs(length-(points.length===8?2/sqrt(3):edge))<.0001)p.line(pts[i][0],pts[i][1],pts[j][0],pts[j][1],p.muted,1.2);
    }
    const dot=([x,y,z],color,r=9)=>{
      p.dot(x,y,r+z*1.8,color,p.paper,1.6);p.dot(x-2.5,y-2.6,2.2,'#fff');
    };
    const branch=q=>{p.line(q[0],q[1],origin[0],origin[1],c,3.4);dot(q,c);};
    pts.sort((a,b)=>a[2]-b[2]);
    pts.filter(q=>q[2]<0).forEach(branch);dot(origin,centre,11);
    pts.filter(q=>q[2]>=0).forEach(branch);
  }
  D('coordination',({shape,ratio,turn},p,read)=>{
    const pts=[tetraCorners,octCorners,cubeCorners][shape-1];
    const threshold=[sqrt(1.5)-1,sqrt(2)-1,sqrt(3)-1][shape-1], gap=threshold-ratio;
    neighbours(p,pts,view(118,100,76,turn,22),p.blue);
    caption(p,118,208,['Tetrahedron|四面体','Octahedron|八面体','Cube|立方体'][shape-1]);
    // A radius strip, not a section through every outer sphere.
    const R=50,x=312,y=99,C=x+R*(1+threshold);
    p.dot(C,y,R,p.blue);p.dot(x,y,ratio*R,p.orange);
    ellipse(p,x,y,R*threshold,R*threshold,'none',p.ink,1.5);
    p.line(x,y,C,y,p.ink,1.7);
    for(const u of [x,C])p.dot(u,y,3,p.ink);
    caption(p,358,28,'One neighbour|一个近邻');
    key(p,270,176,p.orange,'Trial sphere|待测球',15);
    key(p,270,201,p.ink,'Cavity limit|空隙边界',15);
    read('Coordination|配位数',pts.length);read('Cavity / R|空隙半径 / R',f(threshold,4));
    read('Gap / R|间隙 / R',f(gap,4));read('Fixed shell|固定外层',tr(gap>0?'Gap|有间隙':'Overlap|重叠'));
  });
  const signed=x=>(x>0?'+':'')+x;
  const ion=(p,x,y,c,symbol)=>{
    p.dot(x,y,13,c,p.paper,1);strong(p,x,y+4,symbol,13,'#fff');
  };
  D('charge',({mg,al,oxygen},p,read)=>{
    const pos=mg*2+al*3,neg=oxygen*2,n=pos-neg;
    for(const [i,label,color,q,name] of [[0,'Mg²⁺','#2d6b9b',mg,'Mg'],[1,'Al³⁺','#735a9f',al,'Al'],[2,'O²⁻','#a44c23',oxygen,'O']]){
      const y=28+i*41;strong(p,48,y+5,label,16);
      for(let j=0;j<q;j++)ion(p,94+32*j,y,color,name);
    }
    for(const [j,val,c,s] of [[0,pos,p.blue,'+'],[1,neg,p.orange,'−']]){
      const y=145+35*j;strong(p,29,y+16,s,22,c);
      for(let k=0;k<val;k++)p.rect(52+14*k,y,12,16,c,1);
      strong(p,448,y+15,val,17,c);
    }
    const name=n!==0?'Check charge|核对电荷':al===0?'MgO':mg===0?'Al₂O₃':al===mg*2?'MgAl₂O₄':'Balanced|电荷平衡';
    read('Positive|正电荷',pos);read('Negative|负电荷',-neg);read('Net|净电荷',signed(n));read('Test|检验',tr(name));
  });
  D('solution',({fo,order},p,read)=>{
    const k=round(fo/5),mg=k/10,fe=2-mg,M=mg*24.31+fe*55.85+28.09+4*16;
    const slots=seq(20,i=>i);
    if(order===1)slots.sort((a,b)=>(a*7%20)-(b*7%20));
    if(order===3)slots.reverse();
    caption(p,240,26,'Ten formula units · twenty sites|十个化学式单位 · 二十个位点');
    for(let i=0;i<20;i++){
      const Mg=slots.indexOf(i)<k;
      ion(p,55+41*(i%10),62+43*floor(i/10),Mg?'#26707b':'#a4442e',Mg?'Mg':'Fe');
    }
    const elements=[['Mg',mg*24.31,'#26707b'],['Fe',fe*55.85,'#a4442e'],['Si',28.09,'#9172b2'],['O',64,'#bd9045']];
    let x=36;
    for(const [label,m,c] of elements){
      const w=m/M*408;
      p.rect(x,151,w,23,c,0);x+=w;
    }
    for(const [i,[label,m,c]] of elements.entries())key(p,60+i*101,203,c,label+' '+percent(m/M,0),14);
    read('Mg',f(mg));read('Fe',f(fe));read('M|摩尔质量',unit(M,'g/mol',2));
    read('Fe mass|铁质量分数',percent(fe*55.85/M,2));
  });
  D('coupled',({calcium,aluminium},p,read)=>{
    const n=calcium-aluminium;
    const rows=[['Na','#2d6b9b'],['Ca','#a96a30'],['Al','#735a9f'],['Si','#2d806d']];
    for(const [i,[letter,color]] of rows.entries())key(p,54+104*i,26,color,letter,16);
    for(let j=0;j<10;j++){
      const x=59+40*j;
      for(let i=0;i<5;i++){
        const m=i===0?Number(j<calcium):i===1||i===2&&j<aluminium?2:3;
        const [name,c]=rows[m];ion(p,x,i===0?59:69+30*i,c,name);
      }
    }
    p.line(28,79,452,79,p.muted,1,'4 3');
    read('Na / Ca',f(1-calcium/10)+' / '+f(calcium/10));
    read('Al / Si',f(1+aluminium/10)+' / '+f(3-aluminium/10));
    read('Net ×10|十份净电荷',signed(n));
    read('An',n?'—':percent(calcium/10,0));
  });
  D('polymorph',({mass,turn,tilt},p,read)=>{
    const plane=seq(3,i=>[cos(i*tau/3),sin(i*tau/3),0]);
    const rows=[[123,tetraCorners,p.blue,3.51,'Diamond|金刚石'],[357,plane,p.purple,2.26,'Graphite|石墨']];
    for(const [x,ps,c,rho,name] of rows){
      neighbours(p,ps,view(x,101,59,turn,tilt),c,p.ink,false);
      strong(p,x,21,name,16);
      p.rect(x-90,184,180,9,c,2,.14);p.rect(x-90,184,180*mass/50*2.26/rho,9,c,2);
      caption(p,x,213,unit(mass/rho,'cm³'));
    }
    read('Neighbours|近邻数','4 / 3');read('Density|密度','3.51 / 2.26 g/cm³');
    read('Volume ratio G/D|体积比 石墨/金刚石',f(3.51/2.26,3));
  });

  // Silicate minerals -----------------------------------------------------
  D('tetra',({bridges,turn},p,read)=>{
    const project=view(123,112,74,turn,65);
    const q=tetraCorners.map((v,i)=>[...project(v),i]);
    const centre=project([0,0,0]);
    for(let j=0;j<4;j++)for(let k=0;k<j;k++)p.line(q[j][0],q[j][1],q[k][0],q[k][1],p.muted,1.2);
    for(const [x,y,z,i] of q.sort((a,b)=>a[2]-b[2])){
      p.line(x,y,centre[0],centre[1],p.muted,4);
      const c=i<bridges?p.orange:p.blue;
      p.dot(x,y,11+z,c,p.paper,1.2);
    }
    ion(p,centre[0],centre[1],'#64577d','Si');
    key(p,246,35,p.orange,'Bridging O|桥氧',15);
    key(p,246,67,p.blue,'Terminal O|非桥氧',15);
    for(let i=0;i<4;i++){
      const x=270+i*52;
      p.rect(x-19,95,38,52,p.muted,2,.12);
      const half=i<bridges;
      p.rect(x-19,half?121:95,38,half?26:52,half?p.orange:p.blue,2,.85);
      strong(p,x,168,half?'½':'1',16);
    }
    const oxygen=4-bridges/2;
    strong(p,350,202,'O / Si = '+f(oxygen));
    read('O / Si',f(oxygen));read('Charge / Si|每个硅对应电荷',signed(4-oxygen*2));
    read('Example|示例',tr(['Olivine|橄榄石','Pairs|双四面体','Chains or rings|链或环','Sheets|层','Quartz|石英'][bridges]));
  });
  D('chains',({kind,turn,tilt},p,read)=>{
    // An orthographic view of a flat section normal to the chain direction.
    const acute=kind===1?87:56;
    const u=cos(tilt*rad),R=89,ref=kind===1?p.green:p.purple;
    const vectors=[-1,1].map(s=>{const a=rad*(turn+s*acute/2);return [cos(a),-u*sin(a)];});
    const dotprod=sum(vectors[0].map((v,i)=>v*vectors[1][i]));
    const shown=acos(clamp(abs(dotprod)/(hypot(...vectors[0])*hypot(...vectors[1])),0,1))/rad;
    const x=127,y=109;
    ellipse(p,x,y,R,R*u,ref,p.muted,1.3,0,.2);
    const draw=(dx,dy,c)=>{
      // Parallel chords clipped to the unit disc before projection.
      for(const a of [-.68,-.34,0,.34,.68]){
        const m=sqrt(1-a*a),ox=x+a*R*dy/u,oy=y-a*R*dx*u;
        p.line(ox-R*m*dx,oy-R*m*dy,ox+R*m*dx,oy+R*m*dy,c,a===0?3.6:1.45);
      }
    };
    draw(...vectors[0],p.blue);draw(...vectors[1],p.orange);
    p.dot(x,y,3,p.ink);strong(p,347,36,kind===1?'Pyroxene|辉石':'Amphibole|角闪石');
    caption(p,347,61,kind===1?'Single chain|单链':'Double chain|双链');
    caption(p,347,103,'True pair|真实夹角');strong(p,347,127,angle(acute)+' / '+angle(180-acute));
    caption(p,347,165,'Projected pair|投影夹角');strong(p,347,191,angle(shown)+' / '+angle(180-shown));
    read('True acute|真实锐角',angle(acute));read('Projected|投影锐角',angle(shown));
    read('Difference|差值',angle(shown-acute));
  });
  D('sheets',({kind,hydration,count},p,read)=>{
    // Values (nm) define three ideal stacking records. Drawings simplify
    // sheet thicknesses and hydration, preserving repeat-length ratios.
    const d=kind===1?.72:kind===2?1:1+hydration*.25;
    const Y=190,H=28,top=Y-d*H*count,X=64,W=205;
    for(let j=0;j<count;j++){
      const y=Y-j*d*H;
      for(let i=0;i<10;i++){
        const x=X+20*i;
        poly(p,[[x,y],[x+20,y],[x+10,y-8]],'#3a85aa',p.paper,.45);
        if(kind!==1)poly(p,[[x,y-20],[x+20,y-20],[x+10,y-12]],'#3a85aa',p.paper,.45);
      }
      p.rect(X,y-12,W-5,5,'#a36d3d');
      if(kind!==1)for(let i=0;i<8;i++)p.dot(X+12+25*i,y-24,3,p.purple);
      if(kind===3)for(let i=0;i<hydration;i++)p.rect(X,y-28-7*(i+1),W-5,6,p.blue,1,.25);
    }
    for(let j=0;j<=count;j++)p.line(X-13,Y-d*H*j,X-1,Y-d*H*j,p.ink,1.4);
    p.line(X-7,Y,X-7,Y-d*H,p.ink,1.7);strong(p,36,Y-d*H/2+5,'d',16);
    p.line(X+W+4,Y,X+W+4,top,p.muted,1.7);
    for(const y of [Y,top])p.line(X+W,y,X+W+9,y,p.muted,1.7);
    const name=['Kaolinite|高岭石','Mica|云母','Smectite|蒙皂石'][kind-1];
    strong(p,378,31,name);
    caption(p,378,58,kind===1?'1 : 1   T–O':'2 : 1   T–O–T');
    key(p,311,93,'#3a85aa','Tetrahedral|四面体片');
    key(p,311,119,'#a36d3d','Octahedral|八面体片');
    if(kind!==1)key(p,311,145,p.purple,'Interlayer ion|层间离子');
    if(kind===3)key(p,311,171,p.blue,'Water layer|水层');
    strong(p,378,205,'d = '+unit(d,'nm'),16);
    read('Repeat|间距',unit(d,'nm'));read('Stack|叠层高度',unit(d*count,'nm'));
    read('Expansion|膨胀率',percent(kind===3?d-1:0,0));
  });
  D('framework',({card,stage},p,read)=>{
    const i=card-1,base=['#c2cfd2','#d3d7d2','#ddb097','#d3d7d2'][i];
    // Synthetic grain outlines with three local surface clues.
    const outer=[[44,62],[111,21],[182,39],[213,107],[187,156],[88,171],[30,124]];
    poly(p,outer,base,p.muted,1.8);
    if(stage>0){
      if(i===0){
        for(const s of [0,1,2,3,4])p.path('M'+(68+s*7)+' 145 Q'+(59+s*7)+' '+(23+s*9)+' 177 '+(62+s*9),'#758991',1.7);
      }else{
        poly(p,[[44,62],[111,21],[182,39],[155,78],[77,98]],'#fff',p.paper,1,.44);
        poly(p,[[77,98],[155,78],[187,156],[88,171]],'#746c64',p.paper,1,.27);
        p.line(77,98,155,78,'#fff',2.2);
        if(i===1)for(let j=0;j<8;j++){
          const t=(j+.5)/8;
          p.line(mix(80,155,t),mix(100,81,t),mix(92,185,t),mix(168,155,t),'#6c7075',1.6);
        }
      }
    }
    scale(p,48,190,55,'1 mm');
    const body=['Grey|灰色','White|白色','Salmon pink|肉红色','White|白色'][i],
          surface=['Curved break|弧形断口','Flat, striped|平直，有细纹','Flat, smooth|平直，光滑','Flat, smooth|平直，光滑'][i],
          extra=['No cleavage|无解理','Two cleavages|两组解理','Two cleavages|两组解理','Two cleavages|两组解理'][i],
          record=['Si + O|硅和氧','Na + Ca rich|富钠、钙','K rich|富钾','No analysis|无分析记录'][i],
          result=['Quartz|石英','Plagioclase|斜长石','K-feldspar|钾长石','Feldspar group|长石族'][i];
    caption(p,348,31,'Colour|颜色');strong(p,348,54,body);
    caption(p,348,88,'Surface|表面');strong(p,348,112,stage?surface:'—');
    if(stage>1)strong(p,348,143,extra,16);
    caption(p,348,175,'Chemistry|成分');strong(p,348,201,stage===3?record:'—',17);
    read('Grain|矿粒',card);read('Evidence|证据',stage);
    read('Card label|卡片标签',stage===3?tr(result):'—');
  });
  function ternary(p,values,labels,colors){
    const A=[[141,33],[38,193],[244,193]];
    poly(p,A,p.paper,p.muted,1.5);
    const centre=values=>[0,1].map(j=>sum(A.map((q,i)=>q[j]*values[i])));
    for(const [i,c] of colors.entries()){
      const seg=(frac,w,color)=>{
        const ends=[1,2].map(offset=>centre(A.map((_,k)=>k===i?frac:k===(i+offset)%3?1-frac:0)));
        p.line(...ends[0],...ends[1],color,w);
      };
      for(let j=1;j<5;j++)seg(j*.2,.6,p.muted);
      seg(values[i],2.5,c);
      key(p,284,53+i*56,c,labels[i],15);
      strong(p,373,76+56*i,percent(values[i],2),17,c);
      strong(p,[141,30,247][i],[21,214,214][i],String.fromCharCode(65+i),16,c);
    }
    const xy=centre(values);
    p.dot(...xy,6,p.ink,p.paper,1.8);
  }
  D('garnets',({mg,iron},p,read)=>{
    const py=mg/100,alm=(1-py)*iron/100,sp=(1-py)*(1-iron/100);
    ternary(p,[py,alm,sp],['A  Pyrope|A  镁铝榴石','B  Almandine|B  铁铝榴石','C  Spessartine|C  锰铝榴石'],[p.purple,p.blue,p.orange]);
    read('Mg',f(3*py,4));read('Fe²⁺',f(3*alm,4));read('Mn',f(3*sp,4));
  });

  // Carbonates, sulphates, halides and apatite -----------------------------
  D('carbonate',({calcite,dolomite},p,read)=>{
    const n=calcite+dolomite,g=n+dolomite;
    for(const [j,name,count,c] of [[0,'CaCO₃',calcite,'#77a6bf'],[1,'CaMg(CO₃)₂',dolomite,'#a58066']]){
      const y=27+87*j;
      strong(p,96,y+5,name,17);
      for(let i=0;i<count;i++){
        const x=198+26*i;
        poly(p,[[x,y-9],[x+19,y-9],[x+13,y+8],[x-6,y+8]],c,p.muted,.75);
      }
      caption(p,96,y+35,'Cations|阳离子',14);
      for(let i=0;i<count;i++){
        const x=203+26*i;
        p.dot(x,y+30,8.8,p.blue);
        if(j)p.dot(x,y+50,8.8,p.orange);
      }
    }
    key(p,74,205,p.blue,'Ca  '+n,16);key(p,185,205,p.orange,'Mg  '+dolomite,16);
    strong(p,359,205,'CO₃  '+g,16);
    read('Dolomite|白云石摩尔分数',n?percent(dolomite/n,2):'—');
    read('Mg / Ca',n?f(dolomite/n,3):'—');
    read('Mg / (Ca + Mg)',g?percent(dolomite/g,2):'—');
  });
  D('sulphate',({kind,mass},p,read)=>{
    const i=kind-1,water=[2,.5,0,0][i],cation=kind===4?137.33:40.08,M=cation+96.06+water*18.02;
    const rows=[[cation,'#5075a7',kind===4?'Ba':'Ca'],[96.06,'#a58045','SO₄'],[water*18.02,'#488579','H₂O']];
    const hw=water*18.02/M;
    strong(p,239,25,['Gypsum|石膏','Bassanite|半水石膏','Anhydrite|硬石膏','Baryte|重晶石'][i]);
    strong(p,240,54,['CaSO₄ · 2H₂O','CaSO₄ · ½H₂O','CaSO₄','BaSO₄'][i],17);
    let x=30;
    for(const [j,[m,c,name]] of rows.entries()){
      const w=m/M*420;
      p.rect(x,73,w,29,c);x+=w;key(p,43+j*140,133,c,name,16);
      strong(p,95+j*140,158,unit(m/M*mass,'g',2),16);
    }
    p.rect(30,188,420,12,'#488579',3,.2);
    p.rect(30,188,420*mass*hw/21,12,'#488579',3);
    caption(p,240,183,'Water mass · 0–21 g|水质量 · 0 至 21 克',13);
    read('M|摩尔质量',unit(M,'g/mol',2));read('Water|水含量',percent(hw,2));
    read('Water mass|水质量',unit(mass*hw,'g',3));
  });
  D('halides',({kind,turn,tilt},p,read)=>{
    const rock=kind===1;
    const pts=rock?[octCorners,octCorners]:[cubeCorners,tetraCorners];
    for(const [j,group] of pts.entries()){
      const x=j?357:122,c=j?p.blue:p.orange,centre=j?p.orange:p.blue;
      const name=rock?['Na⁺','Cl⁻']:['Ca²⁺','F⁻'];
      neighbours(p,group,view(x,108,72,turn,tilt),c,centre);
      strong(p,x,19,tr('Centre|中心')+'  '+name[j],16,centre);
      strong(p,x,211,group.length+' × '+name[1-j],16,c);
    }
    read('Mineral|矿物',tr(rock?'Halite|石盐':'Fluorite|萤石'));
    read('Neighbours|配位数',rock?'6 / 6':'8 / 4');
    read('Formula|化学式',rock?'NaCl':'CaF₂');
  });
  D('phosphate',({fluorine,chlorine},p,read)=>{
    const hydroxyl=10-fluorine-chlorine,ok=hydroxyl>=0;
    const colors=['#336c9a','#805ea5','#2e7a68'];
    caption(p,239,25,'Channel positions|通道位点');
    for(let i=0;i<10;i++){
      const x=49+42*i,k=i<fluorine?0:i<fluorine+chlorine?1:2;
      ellipse(p,x,60,17,17,'none',p.muted,.9);
      ion(p,x,60,colors[k],['F','Cl','OH'][k]);
    }
    for(const [j,val] of [fluorine,chlorine,max(hydroxyl,0)].entries()){
      const y=99+j*34;
      key(p,26,y+6,colors[j],['F⁻','Cl⁻','OH⁻'][j],16);
      p.rect(110,y-7,278,15,p.muted,2,.1);
      p.rect(110,y-7,278*val/10,15,colors[j],2);
      strong(p,426,y+6,!ok&&j===2?'—':f(val/10),16);
    }
    const vals=[fluorine,chlorine,hydroxyl],large=max(...vals);
    const status=!ok?'Overfilled|位点超额':vals.filter(q=>q===large).length>1?'Tie|并列最高':['F⁻','Cl⁻','OH⁻'][vals.indexOf(large)];
    strong(p,240,210,ok?'Ca₅(PO₄)₃ X':tr('Excess|超出')+'  '+(-hydroxyl),17,ok?p.ink:p.orange);
    read('OH⁻',ok?hydroxyl:'—');read('Leading ion|含量最高离子',tr(status));
    read('Filled / 10|占用 / 10',max(10,fluorine+chlorine)+' / 10');
  });
  D('copper',({batches,step},p,read)=>{
    const ok=step<=batches,k=min(step,batches),az=2*(batches-k),ma=3*k;
    const blue='#215da4',green='#27845f';
    // Equal groups each carry six Cu. Colours indicate copper allocations
    // alone, never a prediction of volume or replacement-front kinetics.
    for(let i=0;i<batches;i++){
      const x=21+(i%5)*42,y=46+floor(i/5)*71,done=i<k;
      const n=done?3:2;
      for(let j=0;j<n;j++){
        p.rect(x,y+j*55/n,36,55/n-2,done?green:blue,3);
        for(let m=0;m<6/n;m++)p.dot(x+18+(m-(6/n-1)/2)*9,y+j*55/n+26/n,2.6,'#f2ddbd');
      }
    }
    caption(p,124,26,'Six Cu per group|每组含六个铜');
    key(p,265,46,blue,'Azurite|蓝铜矿',16);
    key(p,265,84,green,'Malachite|孔雀石',16);
    strong(p,430,46,ok?az:'—');strong(p,430,84,ok?ma:'—');
    for(const [j,name,value] of [[0,'H₂O →',k],[1,'→ CO₂',k]]){
      strong(p,311,130+j*36,name,16);strong(p,430,130+j*36,ok?value:'—',16);
    }
    caption(p,240,204,ok?'2 Az + H₂O  →  3 Mal + CO₂':'Too many pairs · check counts|交代对数超出起始对数',16,ok?p.ink:p.orange);
    read('Cu',ok?6*batches:'—');read('Solid C|固相碳',ok?4*batches-k:'—');
    read('Cu in Mal|孔雀石中的铜占比',ok?percent(k/batches):'—');
  });

  // Metals and ore minerals ----------------------------------------------
  function massbar(p,x,y,w,h,values,colors){
    let u=x;
    for(let i=0;i<values.length;i++){
      const width=w*values[i];
      if(width>0)p.rect(u,y,width,h,colors[i]);
      u+=width;
    }
  }
  D('alloy',({gold,mass},p,read)=>{
    const a=gold/100,m=a*196.97/(a*196.97+(1-a)*107.87);
    const c=['#bd8d20','#8799ad'];
    for(let i=0;i<20;i++){
      const x=50+(i%10)*42,y=35+40*floor(i/10),k=(i*13%20)<round(gold/5)?0:1;
      p.dot(x,y,15,c[k],p.paper,1.5);
      strong(p,x,y+4,k?'Ag':'Au',13,'#111722');
    }
    for(const [j,val,name] of [[0,a,'Atom count|原子数'],[1,m,'Mass|质量']]){
      const y=114+j*41;
      p.text(20,y+15,name,p.ink,15,'start');
      massbar(p,118,y,245,20,[val,1-val],c);strong(p,414,y+15,percent(val,2),16);
    }
    key(p,65,207,c[0],'Au  '+unit(mass*m,'g',3),15);key(p,274,207,c[1],'Ag  '+unit(mass*(1-m),'g',3),15);
    read('Au by mass|金的质量分数',percent(m,2));read('Au / 1000|金的质量千分数',f(m*1000,1));read('Au',unit(mass*m,'g',3));
  });
  D('pyrite',({streak,hardness,shape},p,read)=>{
    const candidates=[
      ['Gold|自然金',1,1,1],['Chalcopyrite|黄铜矿',2,2,2],['Pyrite|黄铁矿',2,3,2]
    ];
    const filters=[streak,hardness,shape];
    let remaining=0;
    for(const [j,[name,...vals]] of candidates.entries()){
      const x=85+155*j;
      if(j===0)poly(p,[[48,45],[60,27],[80,28],[96,18],[113,31],[123,52],[102,68],[61,62]],'#d5a127','#916d24',1.5);
      if(j===1)solid(p,transform(oct(),(x,y,z)=>[x,y,z*.75]),view(x,43,39,17,25),['#b5862c','#907753','#995770']);
      if(j===2)solid(p,cube(),view(x,43,21,20,18),'#b9a14a');
      strong(p,x,98,name,16);
      const ok=filters.every((v,i)=>!v||v===vals[i]);
      if(ok)remaining++;
      for(let k=0;k<3;k++){
        const q=x-34+34*k,c=filters[k]===0?p.muted:filters[k]===vals[k]?p.green:p.orange;
        p.dot(q,126,13,c,p.paper,1);
        strong(p,q,131,filters[k]===0?'·':filters[k]===vals[k]?'✓':'×',16,p.paper);
      }
      strong(p,x,163,ok?'Possible|保留':'Excluded|排除',16,ok?p.green:p.muted);
    }
    caption(p,240,202,'Streak   ·   Hardness   ·   Deformation|条痕   ·   硬度   ·   变形',15);
    read('Streak|条痕',tr(['—','Yellow|黄色','Dark|深色'][streak]));
    read('Mohs|摩氏硬度',['—','2.5–3','3.5–4','6–6.5'][hardness]);
    read('Response|变形',tr(['—','Malleable|可锻','Brittle|脆性'][shape]));
    read('Possible|候选数',remaining);
  });
  D('sulphides',({lead,zinc,mass},p,read)=>{
    const g=lead/100,s=zinc/100,w=(100-lead-zinc)/100,ok=w>=0;
    const pb=g*207.2/239.26,zn=s*65.38/97.44,su=g+s-pb-zn;
    const cols=['#63748a','#a76c34','#869f87'],sul='#c09234';
    caption(p,240,23,'Minerals|矿物');
    massbar(p,24,35,432,21,[min(g,1),min(s,1-g),max(0,w)],cols);
    key(p,25,84,cols[0],'Galena|方铅矿');key(p,166,84,cols[1],'Sphalerite|闪锌矿');key(p,342,84,cols[2],'Gangue|脉石');
    if(ok){
      caption(p,240,120,'Element inventory + gangue|元素质量与脉石');
      massbar(p,24,133,432,21,[pb,zn,su,w],[cols[0],cols[1],sul,cols[2]]);
      for(const [j,name] of ['Pb','Zn','S','Gangue|脉石'].entries()){
        strong(p,75+j*110,179,name,15);
        caption(p,75+j*110,202,unit([pb,zn,su,w][j]*mass,'g',2),14);
      }
    }else strong(p,240,153,tr('Excess|超额')+'  '+percent(-w),18,p.orange);
    read('Pb',ok?unit(pb*mass,'g',2):'—');read('Zn',ok?unit(zn*mass,'g',2):'—');
    read('S',ok?unit(su*mass,'g',2):'—');read('Gangue|脉石',ok?percent(w):'—');
  });
  D('oxides',({magnetite,scale:n},p,read)=>{
    const a=2*magnetite,b=3*(2-magnetite),ox=4*a+3*b,ferrous=a,totalFe=12;
    for(let j=0;j<2;j++){
      const mag=j<magnetite,x=125+j*230;
      strong(p,x,28,mag?'2 Fe₃O₄':'3 Fe₂O₃',17);
      for(let i=0;i<6;i++){
        const lower=mag&&i%3===0;
        ion(p,x-85+i*34,63,lower?'#41638b':'#ab4637',lower?'2+':'3+');
      }
      for(let i=0;i<(mag?8:9);i++)p.dot(x+23*(i-(mag?3.5:4)),106,9.7,p.green,p.paper,1);
      strong(p,x,143,mag?'Magnetite|磁铁矿':'Hematite|赤铁矿',16);
    }
    key(p,47,181,'#41638b','Fe²⁺');key(p,150,181,'#ab4637','Fe³⁺');key(p,253,181,p.green,'O²⁻');
    strong(p,398,181,'× '+n);
    caption(p,240,211,'One twelve-iron block|一份含十二个铁的组合',14);
    read('Fe²⁺',ferrous*n);read('Fe³⁺',(totalFe-ferrous)*n);read('O²⁻',ox*n);
    read('Mean Fe|铁平均价',f(2*ox/totalFe,3));
  });
  D('gossan',({front,erosion,depth},p,read)=>{
    // The central vertical record is referenced to the former surface.
    // Before erosion the lens spans 20–80 m along the central line.
    const y=d=>23+1.67*d,left=32,right=266,x=149;
    const oxide='#ac5f30',sulphide='#635b64',host='#abb7aa';
    p.rect(left,y(erosion),right-left,y(100)-y(erosion),host,0,.7);
    for(const d of [0,20,40,60,80,100]){
      p.line(left-3,y(d),right,y(d),p.muted,.6,'2 4');
      p.text(left-7,y(d)+4,String(d),p.muted,11,'end');
    }
    // Polygon segments follow the same ellipse above and below the front.
    for(const [lo,hi,c] of [[max(20,erosion),min(front,80),oxide],[max(20,front,erosion),80,sulphide]]){
      if(hi<=lo)continue;
      const edge=seq(33,i=>{const d=mix(lo,hi,i/32);return[94*sqrt(max(0,1-((d-50)/30)**2)),y(d)];});
      poly(p,[...edge.map(([a,b])=>[x-a,b]),...edge.slice().reverse().map(([a,b])=>[x+a,b])],c,c,1.1);
    }
    p.line(left,y(erosion),right,y(erosion),p.ink,2.3);
    if(front>=erosion)p.line(left,y(front),right,y(front),p.orange,2,'6 3');
    p.line(x,y(0),x,y(100),p.blue,1.8,'4 4');p.dot(x,y(depth),5.3,p.blue,p.paper,1.6);
    caption(p,x,210,'Depth (m)|深度（米）',14);
    key(p,293,28,host,'Host rock|围岩');key(p,293,54,oxide,'Iron cap|铁帽');key(p,293,80,sulphide,'Sulphides|硫化物');
    key(p,293,106,p.orange,'Front|氧化界面');
    key(p,293,132,p.ink,'Surface|现地表');caption(p,376,165,'At the mark|标记位置');
    const zone=depth<erosion?'Removed|已剥蚀':depth===erosion?'Surface|地表':depth<20||depth>80?'Host rock|围岩':depth===20||depth===80?'Contact|接触面':depth===front?'Front|氧化界面':depth<front?'Iron cap|铁帽':'Sulphides|硫化物';
    strong(p,376,193,zone,17);
    read('Iron cap|铁帽厚度',unit(max(0,min(front,80)-max(20,erosion)),'m'));
    read('Sulphides|硫化物厚度',unit(max(0,80-max(20,front,erosion)),'m'));
    read('Below surface|现地表以下',depth<erosion?'—':unit(depth-erosion,'m'));
  });

  // Optical mineralogy and diffraction -----------------------------------
  const rgb=values=>'rgb('+values.map(v=>round(clamp(v,0,1)*255)).join(',')+')';
  function axis(p,x,y,r,a,c,w=2.3,dash=null){
    const dx=r*cos(a*rad),dy=-r*sin(a*rad);
    p.line(x-dx,y-dy,x+dx,y+dy,c,w,dash);
  }
  function traceplot(p,low,high,steps,x=45,y=42,w=396,h=125){
    const X=v=>x+w*(v-low)/(high-low),Y=v=>y+(1-v)*h;
    for(let j=0;j<5;j++)p.line(x,Y(j/4),x+w,Y(j/4),j?p.faint:p.muted,j?.8:1.5);
    p.line(x,y,x,y+h,p.muted,1.4);
    for(let t of steps){
      p.line(X(t),y+h,X(t),y+h+5,p.muted,1.2);
      caption(p,X(t),y+h+19,f(t),13);
    }
    for(const v of [0,1])p.text(x-6,Y(v)+4,''+v,p.muted,12,'end');
    const plot=(fn,c,n=160,s=2.4)=>p.curve(seq(n+1,i=>{
      const t=mix(low,high,i/n);
      return [X(t),Y(fn(t))];
    }),c,s);
    const mark=(v,fn,c=p.orange)=>{
      p.line(X(v),y,X(v),y+h,c,1.6,'3 3');
      p.dot(X(v),Y(fn(v)),5,c,p.paper,1.4);
    };
    return {X,Y,plot,mark};
  }
  D('relief',({grain,medium,focus},p,read)=>{
    // The line offset is deliberately exaggerated. Only its side and
    // reversal on through-focus are meaningful in this qualitative model.
    const dn=grain-medium,delta=abs(dn)<1e-8?0:dn,into=delta*focus;
    p.rect(15,13,229,187,'#99a8ad',8);
    const c=clamp(abs(delta)*10,0,1);
    const radius=62-Math.sign(into)*abs(focus)*4;
    p.dot(129,106,62,'#99a8ad',rgb([.58-c*.45,.64-c*.45,.67-c*.39]),1+c*3);
    if(into)for(const [w,q] of [[8,.20],[5,.4],[2.3,1]]){
      ellipse(p,129,106,radius,radius,'none',rgb([.64+c*q,.69+c*q,.72+c*q]),w);
    }
    strong(p,129,112,'G',20,'#29313d');
    strong(p,38,43,'M',17,'#29313d');
    caption(p,359,33,'Refractive index|折射率');
    for(const [i,name,v,color] of [[0,'G',grain,p.purple],[1,'M',medium,p.blue]]){
      const y=68+37*i;
      strong(p,278,y+5,name,15,color);
      p.line(300,y,448,y,p.muted,1.5);p.dot(300+(v-1.45)/.35*148,y,5.5,color,p.paper,1);
    }
    caption(p,300,133,'1.45',13);caption(p,448,133,'1.80',13);
    caption(p,364,167,'Bright line|亮线');
    const side=into>0?'In grain|矿粒内':into<0?'In medium|介质内':delta?'At focus|正焦':'No contrast|无反差';
    strong(p,363,194,side,16);
    read('G − M',f(delta,3));read('Distance|间距',tr(focus>0?'Longer|增大':focus<0?'Shorter|减小':'Focus|正焦'));
    read('Line|亮线',tr(side));
  });
  D('extinction',({stage,offset,mode},p,read)=>{
    const aniso=mode===1;
    const T=t=>aniso?sin(2*(t+offset)*rad)**2:0;
    const t=T(stage),x=104,y=104;
    p.dot(x,y,82,'#16212b',p.muted,1);
    const outline=seq(7,i=>{
      const a=stage*rad+i*tau/7,d=i%2===0?68:58;
      return [x+d*cos(a),y-d*sin(a)];
    });
    poly(p,outline,rgb([t,t*.92,t*.68]),'#455362',1.2);
    for(const a of [0,90])axis(p,x,y,81,a,'#7d8495',1.2);
    axis(p,x,y,62,stage,p.orange,3);
    if(aniso)axis(p,x,y,52,stage+offset,p.blue,3,'5 3');
    key(p,19,210,p.orange,'Trace|迹线');key(p,104,210,p.blue,aniso?'Vibration|振动方向':'—');
    const {plot,mark}=traceplot(p,0,360,[0,90,180,270,360],241,52,215,119);
    plot(T,p.blue);mark(stage,T);
    strong(p,347,29,aniso?'Anisotropic|非均质':'Isotropic|均质',16);
    caption(p,350,212,'Stage angle (°)|载物台角度（°）',14);
    read('I / I₀',percent(t));read('Period|周期',aniso?'90°':'—');
    read('First dark|首次消光',aniso?angle((90-offset)%90):tr('Always|始终'));
  });
  D('retardation',({thickness,biref,wave},p,read)=>{
    // A non-absorbing plate between crossed polars, vibration axes at
    // 45 degrees. Transmittances are monochromatic and relative to input
    // after the first polariser. No white-light colour calibration.
    const gamma=1000*thickness*biref;
    const T=lambda=>sin(pi*gamma/lambda)**2;
    const {plot,mark}=traceplot(p,400,700,[400,450,500,550,600,650,700],48,42,390,124);
    plot(T,p.purple,300);mark(wave,T);
    strong(p,168,24,tr('Transmission|透射率')+'  '+percent(T(wave)),16);
    strong(p,368,24,'Γ = '+unit(gamma,'nm'),16);
    caption(p,243,209,'Wavelength (nm)|波长（纳米）');
    read('Γ',unit(gamma,'nm'));read('Γ / λ',f(gamma/wave,3));
    read('Phase|相位差',angle(360*gamma/wave));read('I / I₀',percent(T(wave),2));
  });
  D('pleochroism',({stage,thickness,kind},p,read)=>{
    // A and B are supplied linear intensity transmissions at 30 μm.
    // The swatches use an approximate display gamma, not a colour standard.
    const A=[[.76,.55,.24],[.67,.36,.19],[.75,.75,.75]][kind-1];
    const B=[[.19,.11,.05],[.13,.50,.43],[.75,.75,.75]][kind-1];
    const v=A.map((q,j)=>q**(thickness/30)*cos(stage*rad)**2+B[j]**(thickness/30)*sin(stage*rad)**2);
    const x=103,y=105;
    p.dot(x,y,81,'#d6dce4',p.muted,1);
    const pts=seq(7,i=>[x+69*cos(stage*rad+i*tau/7),y-69*sin(stage*rad+i*tau/7)]);
    poly(p,pts,rgb(v.map(t=>t**(1/2.2))),'#4e493e',1.5);
    axis(p,x,y,80,0,'#29303c',1.8,'4 3');axis(p,x,y,59,stage,'#fff',2.6);
    strong(p,x+55*cos(stage*rad),y-55*sin(stage*rad)+4,'A',14,'#172033');
    caption(p,x,210,'Single polariser|单偏光');
    caption(p,335,31,'Transmission|透射率');
    for(const [j,c] of ['#b04042','#37855a','#3a6ba9'].entries()){
      const yy=58+44*j;
      strong(p,222,yy+11,'RGB'[j],15);
      p.rect(243,yy,148,14,p.muted,1,.13);p.rect(243,yy,v[j]*148,14,c,1);
      strong(p,433,yy+12,percent(v[j],1),14);
      for(const [k,a] of [A[j],B[j]].entries()){
        const xx=243+148*a**(thickness/30);
        p.line(xx,yy-5+16*k,xx,yy+3+16*k,p.ink,1.6);
      }
    }
    caption(p,339,199,'Upper tick A · lower B|上刻度 A · 下刻度 B',14);
    read('R',percent(v[0]));read('G',percent(v[1]));read('B',percent(v[2]));
    read('A weight|A 权重',percent(cos(stage*rad)**2));
  });
  D('diffraction',({angle2,quartz,width},p,read)=>{
    // Selected d values in angstroms from Handbook of Mineralogy.
    // Peak heights are schematic. The two weights scale signals only.
    const L=1.5406,q=quartz/100;
    const quartzD=[[4.257,.22],[3.342,1],[2.457,.15],[2.282,.10]];
    const calciteD=[[3.86,.16],[3.035,1],[2.495,.2],[2.285,.25]];
    const line=(set,wt)=>t=>wt*sum(set.map(([d,h])=>h*exp(-4*log(2)*((t-2*asin(L/(2*d))/rad)/width)**2)));
    const Q=line(quartzD,q),C=line(calciteD,1-q),T=t=>Q(t)+C(t);
    const {plot,mark}=traceplot(p,17,41,[18,21,24,27,30,33,36,39],42,43,408,123);
    plot(T,p.ink,480,3);plot(Q,p.blue,480,1.55);plot(C,p.orange,480,1.55);mark(angle2,T,p.purple);
    key(p,55,25,p.blue,'Quartz|石英');key(p,194,25,p.orange,'Calcite|方解石');key(p,330,25,p.ink,'Total|合计');
    caption(p,244,210,'2θ (°)');
    read('d',unit(L/(2*sin(angle2*rad/2)),'Å',3));read('Quartz|石英',f(Q(angle2),3));read('Calcite|方解石',f(C(angle2),3));read('Total|合计',f(T(angle2),3));
  });

  // Igneous rocks ---------------------------------------------------------
  D('texture',({late,earlyrate,laterate},p,read)=>{
    // Free growth at constant radial rates in two equal-scale windows.
    const a=earlyrate*10,b=laterate*(10-late);
    for(const [j,label] of ['Early|早期','Later|晚期'].entries()){
      strong(p,120+240*j,20,label,16);
      p.rect(15+240*j,30,210,145,'#3b4450',4);
    }
    const draw=(x,y,turn,r,c)=>{
      const shape=seq(6,i=>[x+r*.13*cos(turn+i*tau/6),y+r*.13*sin(turn+i*tau/6)]);
      poly(p,shape,c,'#f4eadd',.8);
      for(const pt of [shape[0],shape[2],shape[4]])p.line(x,y,...pt,'#28444c',.65);
    };
    draw(120,101,.3,a,'#d99264');
    for(const [i,[x,y]] of [[305,66],[415,66],[305,139],[415,139]].entries())draw(x,y,i*.8,b,'#9fc1c0');
    scale(p,43,187,52,'400 μm');
    for(const [j,t,c] of [[0,0,'#d99264'],[1,late,'#77a8a6']]){
      const y=190+12*j;
      p.line(190,y,424,y,p.faint,5);p.line(190+23.4*t,y,424,y,c,5);
    }
    caption(p,169,200,'0 h',13);caption(p,450,200,'10 h',13);
    read('Early diameter|早期直径',unit(2*a,'μm'));read('Later diameter|晚期直径',unit(2*b,'μm'));
    read('Ratio|直径比',f(a/b,2));
  });
  const parea=pts=>abs(sum(pts.map(([x,y],i)=>x*pts[(i+1)%pts.length][1]-y*pts[(i+1)%pts.length][0])))/2;
  D('modes',({grid,xshift,yshift},p,read)=>{
    const X=14,Y=15,W=238,H=185;
    const field=grains(X,Y,W,H,7,6,928);
    const colors=['#c7d4da','#cf9076','#354f50'];
    const totals=[0,0,0],hits=[0,0,0];
    for(const cell of field){
      const k=(11*cell.i+floor(cell.i/5))%17;
      cell.phase=k<6?0:k<14?1:2;
      poly(p,cell.shape,colors[cell.phase],'#374046',.9);
      totals[cell.phase]+=parea(cell.shape)/(W*H);
    }
    for(let j=0;j<grid;j++)for(let k=0;k<grid;k++){
      const x=X+W*(j+xshift/100)/grid,y=Y+H*(k+yshift/100)/grid;
      let dist=Infinity,phase=0;
      for(const cell of field){
        const d=(x-cell.x)**2+(y-cell.y)**2;
        if(d<dist){dist=d;phase=cell.phase;}
      }
      hits[phase]++;p.dot(x,y,2.95,'#ffed65','#142329',1.3);
    }
    for(const [i,name] of ['Quartz|石英','Feldspar|长石','Mica|云母'].entries()){
      const y=60+i*55;
      key(p,289,y,colors[i],tr(name)+'   '+hits[i],15);
      strong(p,321,y+23,percent(hits[i]/grid**2),15,p.blue);strong(p,417,y+23,percent(totals[i]),15);
    }
    caption(p,321,25,'Points|点数占比',14);caption(p,417,25,'Area|面积占比',14);
    read('Total points|总点数',grid**2);read('Q',hits[0]);read('Feldspar|长石',hits[1]);read('Mica|云母',hits[2]);
  });
  D('qap',({quartz,alkali,plag},p,read)=>{
    // Only the Q 20–60 band of the plutonic QAPF diagram is classified.
    const n=quartz+alkali+plag,F=alkali+plag,q=n?quartz/n:0,u=F?plag/F:0;
    const xy=(h,r)=>[142+(r-.5)*242*(1-h),193-164*h];
    poly(p,[xy(0,0),xy(0,1),xy(1,0)],p.paper,p.muted,1.7);
    const cuts=[0,.1,.35,.65,.9,1],cs=['#b8b3d7','#8bb4db','#75b9aa','#c3ad7e','#da9577'];
    for(let j=0;j<5;j++){
      const a=cuts[j],b=cuts[j+1];
      poly(p,[xy(.2,a),xy(.2,b),xy(.6,b),xy(.6,a)],cs[j],p.paper,1.3);
    }
    for(const h of [.2,.6]){
      const [x,y]=xy(h,1);
      p.line(x,y,x+10,y,p.muted,1.2);p.text(x+14,y+4,percent(h,0),p.muted,12,'start');
    }
    if(n){
      const [x,y]=xy(q,u);
      if(F)p.line(142,29,...xy(0,u),p.ink,1.2,'4 4');
      p.line(...xy(q,0),...xy(q,1),p.ink,1.2,'4 4');p.dot(x,y,5,p.ink,p.paper,1.6);
    }
    for(const [x,y,label] of [[142,19,'Q'],[20,212,'A'],[263,212,'P']])strong(p,x,y,label,15);
    const names=['Alkali feldspar granite|碱性长石花岗岩','Syenogranite|正长花岗岩','Monzogranite|二长花岗岩','Granodiorite|花岗闪长岩','Tonalite|英云闪长岩'];
    for(const [j,name] of names.entries())key(p,292,35+j*38,cs[j],name,13.5);
    const field=!n?'No counts|无计数':q<.2||q>.6?'Outside band|区带外':q===.2||q===.6||cuts.slice(1,-1).includes(u)?'Boundary|边界':names[cuts.findIndex(t=>u<t)-1]||names[4];
    read('Q / Σ',n?percent(q,2):'—');read('P / (A + P)',F?percent(u,2):'—');read('Field|区带',tr(field));
  });
  D('vesicles',({radius,offset},p,read)=>{
    const r=sqrt(max(0,radius**2-offset**2)),s=15,a=pi*r*r/100,b=4*pi*radius**3/3000;
    for(const [i,x] of [123,357].entries()){
      p.rect(x-75,33,150,150,'#684d42',3);
      if(!i||r)p.dot(x,108,(i?r:radius)*s,'#e4d4bf');
      if(!i){
        const y=108-s*offset;
        p.line(x,108,x,y,'#162e46',1.5,'3 2');
        p.line(x-84,y,x+84,y,'#74dcff',2.2);
        p.line(x-s*r,y,x+s*r,y,'#005677',3.4);
      }
      caption(p,x,21,i?'Cut face|切面':'Side view|侧视图',15);
    }
    scale(p,48,193,s*2,'2 mm');
    strong(p,359,208,'r = '+unit(r,'mm'),15);
    read('Cut area|截面面积比',percent(a,2));read('Pore volume|气孔体积比',percent(b,2));
    read('Bulk density|整体密度',unit(2.7*(1-b),'g/cm³',3));
  });
  D('fractionation',({initial,solid,removed},p,read)=>{
    const lost=solid*removed/100,remain=initial-lost,liquid=100-removed,ok=remain>=0&&remain<=liquid;
    const melt=remain/liquid;
    const cs=['#73a38a','#c46b42'];
    caption(p,236,24,'Whole mass · 100 g|全样质量 · 100 克');
    massbar(p,37,38,406,35,[removed/100,liquid/100],cs);
    if(ok){
      p.rect(37,38,4.06*lost,35,'#243f40',0,.65);
      p.rect(37+4.06*removed,38,4.06*remain,35,'#243f40',0,.65);
    }
    key(p,49,101,cs[0],tr('Solids|固体')+' '+unit(removed,'g'),15);
    key(p,264,101,cs[1],tr('Liquid|液体')+' '+unit(liquid,'g'),15);
    caption(p,240,137,tr('MgO budget|MgO 总量')+'  '+unit(initial,'g'));
    if(ok){
      massbar(p,37,151,406,20,[lost/initial,remain/initial],cs);
      key(p,49,199,cs[0],tr('Solids|固体')+' '+unit(lost,'g'),15);key(p,264,199,cs[1],tr('Liquid|液体')+' '+unit(remain,'g'),15);
    }else strong(p,240,178,remain<0?'Too much MgO removed|移去的 MgO 过多':'Too little liquid|液体质量不足',17,p.orange);
    read('Solid MgO|固体 MgO',unit(lost,'g'));
    read('Liquid MgO|液相 MgO',ok?unit(remain,'g'):'—');read('In melt|熔体中含量',ok?percent(melt,2):'—');
  });

  // Sedimentary textures -------------------------------------------------
  D('sorting',({centre,space,middle},p,read)=>{
    const X=phi=>240+(phi-2)*40;
    const ms=[(100-middle)/2,middle,(100-middle)/2],xs=[centre-space,centre,centre+space];
    const cs=['#bf774e','#548b74','#6b91bb'];
    for(const m of [0,50,100]){
      p.line(21,143-m,459,143-m,p.faint,1.3);
    }
    for(let j=-3;j<=7;j++){
      p.line(X(j),144,X(j),149,p.muted,1);
      caption(p,X(j),164,j,13);
    }
    for(const [i,t] of xs.entries()){
      p.rect(X(t)-15,143-ms[i],30,ms[i],cs[i]);
      strong(p,X(t),136-ms[i],ms[i]+'%',13);
      key(p,25+152*i,204,cs[i],unit(2**-t,'mm',5),14);
    }
    caption(p,240,19,'Mass by class · φ|分级质量 · φ',15);
    read('Mean φ|平均 φ',centre);
    read('Spread σ|标准差 σ',unit(space*sqrt(1-middle/100),'φ',3));
    read('Geometric mean|几何平均粒径',unit(2**-centre,'mm',4));
  });
  D('roundness',({elongation,corners},p,read)=>{
    const L=2*elongation,W=2,r=corners/100,A=L*W-(4-pi)*r*r,P=2*(L+W)-(8-2*pi)*r;
    const s=43,x=160-s*L/2,y=61;
    p.rect(x,y,L*s,W*s,'#bb8557',s*r,.85,p.ink,1.5);
    const X=x+s*r,Y=y+s*r;
    p.dot(X,Y,2.5,'#123849');
    if(r)p.line(X,Y,X-s*r/Math.SQRT2,Y-s*r/Math.SQRT2,'#123849',2.2);
    p.line(x,y-4,x+L*s,y-4,p.muted,1.2,'4 3');
    p.line(x-5,y,x-5,y+W*s,p.muted,1.2,'4 3');
    strong(p,160,39,'L = '+unit(L,'mm'),16);
    caption(p,160,172,'W = 2 mm',15);
    scale(p,160-s/2,190,s,'1 mm');
    key(p,338,50,'#bb8557','Outline|轮廓',15);
    strong(p,390,88,'r = '+unit(r,'mm'),16);
    caption(p,391,132,'4πA / P²',16);
    strong(p,391,160,f(4*pi*A/(P*P),3),20,p.blue);
    read('Area|面积',unit(A,'mm²',3));read('Perimeter|周长',unit(P,'mm',3));
    read('Circularity|圆形度',f(4*pi*A/(P*P),3));
  });
  D('qfl',({cluster,qshare,rule},p,read)=>{
    // Fixed 100 points. Composite hits switch from lithics to sand-sized minerals.
    const n=cluster*qshare/100,Q=40+n,F=20+cluster-n,L=40-cluster;
    const xy=(q,a,b)=>[26+1.04*q+2.08*b,193-1.60*q];
    const a=xy(100,0,0),b=xy(0,100,0),c=xy(0,0,100);
    poly(p,[a,b,c],p.paper,p.muted,1.4);
    for(let t=20;t<100;t+=20){
      for(const [q,g] of [[xy(t,0,100-t),xy(t,100-t,0)],[xy(0,t,100-t),xy(100-t,t,0)],[xy(0,100-t,t),xy(100-t,0,t)]])
        p.line(...q,...g,p.faint,1.1);
    }
    for(const [q,k] of [[a,'Q'],[b,'F'],[c,'L']])strong(p,q[0],q[1]+(k==='Q'?-11:20),k,16);
    const one=xy(40,20,40),two=xy(Q,F,L);
    p.line(...one,...two,p.muted,1.7,'4 3');
    for(const [i,pt] of [[1,one],[2,two]])if(i!==rule)p.dot(...pt,5,p.paper,p.muted,1.8);
    p.dot(...(rule===1?one:two),5.6,p.orange,p.paper,1);
    strong(p,350,28,rule===1?'1 · Whole fragments|1 · 整块岩屑':'2 · Mineral hits|2 · 矿物命中点',15);
    caption(p,350,61,'Composite hits|复合岩屑命中点',15);
    for(let i=0;i<40;i++){
      const color=i>=cluster?p.faint:i<n?'#7098b8':'#ce8965';
      p.rect(267+(i%10)*17,77+floor(i/10)*20,14,16,color,2);
    }
    key(p,267,183,'#7098b8','Q  '+n,15);
    key(p,365,183,'#ce8965','F  '+(cluster-n),15);
    read('Q',(rule===1?40:Q)+'%');read('F',(rule===1?20:F)+'%');read('L',(rule===1?40:L)+'%');
  });
  D('limestone',({fabric,fill},p,read)=>{
    const names=['Mudstone|泥晶灰岩','Wackestone|粒泥灰岩','Packstone|泥粒灰岩','Grainstone|颗粒灰岩','Boundstone|黏结灰岩'];
    const support=['Mud support · 5% grains|泥支撑 · 5% 颗粒','Mud support · 25% grains|泥支撑 · 25% 颗粒','Grain support + mud|颗粒支撑，有灰泥','Grain support, no mud|颗粒支撑，无灰泥','Bound during deposition|沉积时黏结'];
    const mud='#836650',pore='#4c8fb3',cement='#efe8cc',grain='#c5a371',ink='#52392a';
    p.rect(16,31,210,150,fabric===4?'#425769':mud);
    const drop=(x,y,r)=>{
      p.dot(x,y,r,grain,ink,.9);
      p.dot(x,y,.72*r,'none','#e4d6b2',1.4);
      p.dot(x,y,.34*r,'#936444');
    };
    if(fabric<3){
      for(let i=0;i<(fabric===1?4:20);i++){
        drop(37+(i*3%5)*42+sin(i*43)*5,49+(i%4)*37+cos(i*19)*4,11.195);
      }
    }else if(fabric<5){
      for(let i=0;i<35;i++)drop(31+i%7*30,46+floor(i/7)*30,15);
    }else{
      for(let i=0;i<6;i++){
        const x=38+32*i;
        const pts=[[x,177],[x+7,135],[x-6,92],[x,57+i%2*13]];
        for(const [w,c] of [[18,ink],[15,grain],[4,cement]])p.curve(pts,c,w);
        if(i<5)for(const [w,c] of [[14,ink],[11,grain]])p.line(x-5,94,x+32,65+i%2*10,c,w);
      }
    }
    caption(p,121,22,'Original fabric|原始组构',15);
    strong(p,121,205,support[fabric-1],15);
    caption(p,353,22,'Ten later pore sites|后期十处孔隙',15);
    for(let i=0;i<10;i++){
      const x=271+41*(i%5),y=61+floor(i/5)*42;
      const done=i<fill/10;
      poly(p,seq(6,j=>[x+18*cos(j*tau/6),y+18*sin(j*tau/6)]),done?cement:pore,p.muted,.85);
      if(done)for(const t of [0,2,4])p.line(x,y,x+18*cos(t*tau/6),y+18*sin(t*tau/6),ink,1.2);
    }
    key(p,268,151,pore,'Open|未充填');key(p,363,151,cement,'Cement|胶结物');
    strong(p,354,198,names[fabric-1],17,p.blue);
    read('Texture|结构',tr(names[fabric-1]));read('Pores filled|已充填孔',fill/10+' / 10');read('Open|未充填',10-fill/10);
  });
  D('cement',({original,collapse,fill},p,read)=>{
    const solid=100-original,after=original*(1-collapse/100),cement=after*fill/100,total=solid+after,remaining=after-cement;
    const cs=['#b78b5c','#96ad78','#5d95c1'];
    for(const [i,label] of ['Deposited|沉积后','Compacted|压实后','Cemented|胶结后'].entries()){
      const y=50+i*54;
      p.text(13,y+4,label,p.ink,14,'start');
      const values=[[solid,0,original],[solid,0,after],[solid,cement,remaining]][i];
      p.rect(101,y-14,284,28,p.faint);
      massbar(p,101,y-14,284,28,values.map(v=>v/100),cs);
      strong(p,430,y+4,percent(values[2]/sum(values)),15);
    }
    caption(p,236,19,'Volume · 100 cm³|体积 · 100 立方厘米',14);caption(p,430,19,'Porosity|孔隙度',14);
    for(const [i,k] of ['Grains|颗粒','Cement|胶结物','Pore space|孔隙'].entries())key(p,54+i*137,205,cs[i],k,15);
    read('Final volume|终体积',unit(total,'cm³'));read('Cement|胶结物',unit(cement,'cm³',3));
    read('Open pores|空余孔隙',unit(remaining,'cm³',3));read('Porosity|孔隙度',percent(remaining/total,2));
  });

  // Metamorphism ----------------------------------------------------------
  const spoke=(x,y,a,r)=>[x+r*cos(a*rad),y-r*sin(a*rad)];
  const axial=a=>((a%180)+180)%180;
  const acute=a=>min(axial(a),180-axial(a));
  D('foliation',({trend,spread,second},p,read)=>{
    // Eight pairs of opposite deviations, stratified across a half-circle.
    const orientations=[];
    p.rect(16,27,208,184,'#d6cbb3',4);
    for(let i=0;i<16;i++){
      const k=i%8,j=(i*7)%16;
      const angle=trend+(i<8?1:-1)*(2*k+1)*spread/16+(k<second?90:0);
      orientations.push(angle);
      const x=42+j%4*52,y=50+floor(j/4)*46;
      ellipse(p,x,y,20,4,k<second?'#994d40':'#315856','#183839',.7,-angle);
      p.line(...spoke(x,y,angle,-17),...spoke(x,y,angle,17),'#f1dfbb',1.2);
    }
    const u=sum(orientations.map(a=>cos(2*a*rad)))/16,v=sum(orientations.map(a=>sin(2*a*rad)))/16;
    const R=hypot(u,v),avg=R<1e-8?null:axial(Math.atan2(v,u)/rad/2);
    caption(p,120,18,'Mica traces|云母迹线',14);caption(p,354,18,'Doubled angles|二倍角',14);
    const x=354,y=119,r=67;
    p.dot(x,y,r,p.paper,p.muted,1.2);
    for(let i=0;i<4;i++){
      p.line(x,y,...spoke(x,y,90*i,r),p.faint,1.1);
      strong(p,...spoke(x,124,90*i,83),angle(90*i,0),12);
    }
    for(const a of orientations){
      const end=spoke(x,y,2*a,r);
      p.line(x,y,...end,p.muted,.7);p.dot(...end,3,p.blue,p.paper,.6);
    }
    if(R>.03)p.arrow(x,y,x+r*u,y-r*v,p.orange,3.5);
    else p.dot(x+r*u,y-r*v,3.5,p.orange);
    read('Number|条数',16);read('Strength R|强度 R',f(R,3));
    read('Mean axis|平均轴向',avg===null?'—':angle(avg>=179.95?0:avg,1));
  });
  D('zones',({step,start,gap},p,read)=>{
    // Equal-width zones are synthetic. Treat quartzite as uninformative.
    const X=x=>30+14*x,lo=10-gap/2,hi=10+gap/2;
    const names=['Chl|绿泥石','Bt|黑云母','Grt|石榴子石','St|十字石','Ky|蓝晶石','Sil|矽线石'];
    const cols=['#bbcd98','#b8b586','#db9b8a','#c2a4ae','#8eacc8','#b9afd7'];
    for(let i=0;i<6;i++){
      p.rect(X(5*i),27,70,30,cols[i]);strong(p,X(5*i+2.5),47,names[i],14,'#202632');
    }
    caption(p,240,17,'Reference zones · increasing grade →|参考变质带 · 变质程度增高 →',14);
    p.rect(30,60,420,34,'#a77d66');
    if(gap)p.rect(X(lo),60,14*gap,34,'#bfcbd1');
    for(let i=0;i<=30;i+=5){
      p.line(X(i),94,X(i),101,p.ink,1);
      caption(p,X(i),117,i+'',13);
    }
    let neg=null,pos=null,n=0;
    for(let a=start;a<=30;a+=step){
      const missing=a>=lo&&a<hi;
      if(!missing){
        if(a<10)neg=a;else if(pos===null)pos=a;
        n++;
      }
      p.dot(X(a),77,5.2,missing?'#bfcbd1':a>=10?'#8d1c34':'#e7dda9','#302429',1);
      if(missing)for(const s of [-1,1])p.line(X(a)-4,77-4*s,X(a)+4,77+4*s,'#302429',1);
    }
    if(neg!==null&&pos!==null){
      p.line(X(neg),133,X(pos),133,p.blue,3);
      for(const a of [neg,pos])p.line(X(a),125,X(a),141,p.blue,2.5);
    }
    strong(p,238,163,'km',14);
    key(p,24,193,'#e7dda9','No garnet|无石榴子石',14);key(p,166,193,'#8d1c34','Garnet|石榴子石',14);
    key(p,301,193,'#bfcbd1','Quartzite ×|石英岩 ×',14);
    read('Comparable sites|可比测站',n);
    read('Last absent|末次未见',neg===null?'—':unit(neg,'km'));
    read('First present|首次见到',pos===null?'—':unit(pos,'km'));
    read('Bracket|区间宽度',neg===null||pos===null?'—':unit(pos-neg,'km'));
  });
  D('alumina',({heat,load},p,read)=>{
    // Round-number lines for reasoning, not fitted thermodynamic calibration.
    const X=t=>51+(t-300)*.758,Y=q=>187-q*16;
    const xy=(t,q)=>[X(t),Y(q)];
    const phase=(arr,c)=>poly(p,arr.map(q=>xy(...q)),c,p.ink,1.1);
    phase([[300,0],[300,1.5],[550,4.5],[800,.75],[800,0]],'#dcb078');
    phase([[300,1.5],[550,4.5],[800,9.5],[800,10],[300,10]],'#8eb7d6');
    phase([[550,4.5],[800,9.5],[800,.75]],'#b5c898');
    const names=['Andalusite|红柱石','Kyanite|蓝晶石','Sillimanite|矽线石'];
    for(const [i,[t,q]] of [[495,1.45],[424,7.25],[726,5.2]].entries())strong(p,X(t),Y(q)+5,names[i],15,'#203443');
    for(let q=0;q<=10;q+=2)caption(p,34,Y(q)+4,q+'',13);
    for(let t=300;t<=800;t+=100)caption(p,X(t),206,t+'',13);
    caption(p,49,18,'kbar',14);caption(p,457,205,'°C',14);
    p.dot(...xy(550,4.5),3.4,p.ink);
    p.line(X(300),Y(load),X(heat),Y(load),'#23394f',1,'4 3');
    p.line(X(heat),Y(load),X(heat),Y(0),'#23394f',1,'4 3');
    p.dot(...xy(heat,load),5.7,'#9e3042','#fff',1.5);
    const ky=4.5+(heat-550)*(heat<550?.012:.02),sil=4.5-(heat-550)*.015;
    const field=heat===550&&load===4.5?'Triple point|三相点':
      abs(load-ky)<1e-8||(heat>550&&abs(load-sil)<1e-8)?'Boundary|边界':names[load>ky?1:heat<550||load<sil?0:2];
    read('Phase|稳定相',tr(field));read('Pressure|压力',unit(load*100,'MPa'));
    read('ΔT',unit(heat-550,'°C'));
  });
  D('trails',({turn,spin,matrix},p,read)=>{
    // Cubic angular interpolation gives the radial and tangent directions
    // the same limit on the outer shell, so the edge angle is unambiguous.
    const X=118,Y=111,R=91;
    p.rect(10,7,218,208,'#b4b2a8',4);
    for(let j=-9;j<=9;j++){
      const a=matrix*rad;
      let line=[[-165,15*j],[165,15*j]].map(([x,y])=>[X+cos(a)*x+sin(a)*y,Y-sin(a)*x+cos(a)*y]);
      for(const [d,lo,hi] of [[0,11,227],[1,8,214]])for(const x of [lo,hi]){
        if((line[0][d]-x)*(line[1][d]-x)<0){
          const t=(x-line[0][d])/(line[1][d]-line[0][d]);
          const q=[mix(line[0][0],line[1][0],t),mix(line[0][1],line[1][1],t)];
          line[(line[0][d]<x)===(x===lo)?0:1]=q;
        }
      }
      if(line.every(([x,y])=>x>=10.99&&x<=227.01&&y>=7.99&&y<=214.01))p.line(...line[0],...line[1],'#3c5553',2.6);
    }
    for(let i=3;i>0;i--)p.dot(X,Y,R*i/3,['','#9b5360','#ad6970','#c48c83'][i],'#6d4643',1.2);
    const at=h=>spoke(X,Y,spin+turn*(3*h*h-2*abs(h)**3),R*h);
    p.curve(seq(121,i=>at((i-60)/60)),'#603231',1.4);
    for(let i=-13;i<=13;i++)p.dot(...at(i/13),2.8,'#fff2cf','#462c2a',.9);
    for(const [i,[label,a,c]] of [['Core|核部',spin,p.purple],['Rim|边部',spin+turn,p.orange],['Matrix|基质',matrix,p.blue]].entries()){
      const y=46+i*64;
      p.line(...spoke(279,y,a,-24),...spoke(279,y,a,24),c,3);
      p.text(317,y+5,label,p.ink,16,'start');strong(p,433,y+5,angle(axial(a),0),16,c);
    }
    read('Core to matrix|核部与基质夹角',angle(acute(spin-matrix)));
    read('Rim to matrix|边部与基质夹角',angle(acute(spin+turn-matrix)));
  });
  // Complementary error function for a semi-infinite constant-contact model.
  // Composite Simpson quadrature, with arguments past six rounded to zero.
  function erfc(z){
    if(z>=6)return 0;
    const h=z/128;
    let s=1+exp(-z*z);
    for(let i=1;i<128;i++)s+=(i%2?4:2)*exp(-((i*h)**2));
    return max(0,1-2*h*s/(3*sqrt(pi)));
  }
  D('aureole',({contact,duration,distance},p,read)=>{
    const l=sqrt(.0315576*duration);
    const T=x=>200+(contact-200)*erfc(x/(2*l));
    const X=x=>78+91*x,Y=t=>184-.21*(t-200);
    let a=0,b=5;
    for(let i=0;i<32;i++){
      const m=(a+b)/2;
      if(T(m)>400)a=m;else b=m;
    }
    const cross=(a+b)/2;
    p.rect(61,31,17,153,'#b95038');p.rect(78,31,364,153,'#b18c70',0,.15);
    for(const t of [200,400,600,800]){
      p.line(X(0),Y(t),X(4),Y(t),t===400?p.blue:p.faint,1.3,t===400?'5 3':null);
      caption(p,40,Y(t)+4,t+'',13);
    }
    for(let i=0;i<=4;i++)caption(p,X(i),204,i+'',14);
    caption(p,43,22,'°C',14);caption(p,464,204,'km',13);
    p.curve(seq(131,i=>[X(i/130*4),Y(T(i/130*4))]),p.orange,2.8);
    p.line(X(cross),Y(400),X(cross),Y(200),p.blue,1.8,'4 3');
    p.dot(X(cross),Y(400),4.5,p.blue);
    p.line(X(distance),Y(200),X(distance),Y(T(distance)),p.ink,1.5);
    p.dot(X(distance),Y(T(distance)),5.6,p.ink,p.paper,1.6);
    key(p,157,20,p.blue,'400 °C');key(p,285,20,p.ink,'Site|测点');
    read('At site|测点温度',unit(T(distance),'°C',1));
    read('√(κt)',unit(l,'km',3));read('400 °C',unit(cross,'km',3));
  });

  // Gem optics and geometry -----------------------------------------------
  D('depth',({index,outside,depth},p,read)=>{
    const i=outside*rad,r=asin(sin(i)/index);
    const a=outside?depth*tan(r)/tan(i):depth/index;
    const x=86,y=80,s=12,X=x+s*depth*tan(r);
    p.rect(10,y,293,131,'#629daf',3,.33);
    p.line(10,y,303,y,p.muted,1.4);
    p.line(x,16,x,y+s*depth,p.muted,1.3,'3 3');
    p.line(X,15,X,205,p.muted,1.1,'3 4');
    p.arrow(x,y+s*depth,X,y,p.blue,2.7);
    const reach=min(61/max(.001,cos(i)),(299-X)/max(.001,sin(i)));
    p.arrow(X,y,X+sin(i)*reach,y-cos(i)*reach,p.blue,2.7);
    p.line(X,y,x,y+s*a,p.orange,2,'4 2');
    p.dot(x,y+s*a,4.7,p.orange,p.paper,1.3);p.dot(x,y+s*depth,4.4,p.blue,p.paper,1.2);
    p.dot(X,y,3.3,p.ink,p.paper,1.1);
    caption(p,43,45,'Air|空气',14);caption(p,43,145,'Gem|宝石',14);
    key(p,320,43,p.blue,'Inclusion|包裹体',15);
    strong(p,387,69,unit(depth,'mm'),16);
    key(p,320,111,p.orange,'Apparent|视位置',15);
    strong(p,387,136,unit(a,'mm',3),16);
    caption(p,389,182,'sin i = n sin r',16);
    read('Inside angle|内部角',angle(r/rad,2));read('Apparent depth|视深度',unit(a,'mm',3));
    read('Depth ratio|深度比',f(a/depth,3));
  });
  const exitAngle=(n,m,i)=>{
    const t=n*sin(i*rad)/m;
    return t>1+1e-9?null:abs(t-1)<1e-9?90:asin(t)/rad;
  };
  D('pavilion',({slope,gem,medium},p,read)=>{
    const a=slope*rad,c=gem>medium?asin(medium/gem)/rad:null,b=exitAngle(gem,medium,slope);
    const x=137,y=110,N=slope-90,v=[sin(a),cos(a)];
    const field=[[14,8],[260,8],[260,212],[14,212]];
    poly(p,clip(field,...v,x*v[0]+y*v[1]),'#659ebb','none',0,.36);
    const len=min(122/max(.001,cos(a)),101/max(.001,sin(a)));
    p.line(...spoke(x,y,slope,-len),...spoke(x,y,slope,len),p.ink,2.6);
    p.line(...spoke(x,y,N,-97),...spoke(x,y,N,95),p.muted,1.5,'5 3');
    p.arrow(x,18,x,y,p.blue,2.8);
    if(b===null||abs(gem-medium)>1e-8){
      const to=spoke(x,y,90+2*slope,89);
      if(b===null)p.arrow(x,y,...to,p.orange,3.1);
      else p.line(x,y,...to,p.orange,1.7,'4 3');
    }
    if(b!==null)p.arrow(x,y,...spoke(x,y,N-b,96),p.green,3);
    p.dot(x,y,3.8,p.ink,p.paper,.8);
    const outcome=b===null?'Total reflection|全反射':b===90?'Grazing|掠射':gem===medium?'Matched indices|折射率相同':'Transmission|透射';
    strong(p,368,29,outcome,16);
    for(const [i,[label,color]] of [['Incident|入射',p.blue],['Normal|法线',p.muted],['Reflected|反射',p.orange],['Emergent|出射',p.green]].entries())
      key(p,299,65+i*30,color,label,15);
    caption(p,368,198,'n₁ / n₂ = '+f(gem/medium,3),15);
    read('Incidence|入射角',angle(slope));read('Critical angle|临界角',c===null?'—':angle(c,2));
    read('Emergence|出射角',b===null?'—':angle(b,2));read('Result|结果',tr(outcome));
  });
  D('dispersion',({apex,red,difference},p,read)=>{
    const x=141,y=101,a=apex*rad;
    const rs=exitAngle(red,1,apex),bs=exitAngle(red+difference,1,apex);
    const colors=['#db604a','#378bcb'];
    poly(p,[[27,12],[x-89*tan(a),12],[x+100*tan(a),201],[27,201]],'#7bb4bc',p.muted,1.5,.32);
    p.line(...spoke(x,y,apex,-84),...spoke(x,y,apex,103),p.muted,1.2,'4 3');
    p.arrow(5,y,x,y,p.ink,2.4);
    for(const [i,t] of [rs,bs].entries()){
      const q=t===null?180+2*apex:apex-t;
      const to=spoke(x,y,q,t===null?89:107);
      p.line(x,y,...to,colors[i],i?2.2:4.6,i?'6 3':null);
      p.dot(...to,i?2.3:4,colors[i]);
      key(p,294,46+i*80,colors[i],(i?tr('Blue|蓝光'):tr('Red|红光'))+'  n = '+f(i?red+difference:red,3),15);
      strong(p,365,76+i*80,t===null?tr('Reflected|全反射'):angle(t,2),17);
    }
    p.dot(x,y,3.8,p.ink,p.paper,1);
    caption(p,364,199,'Exit angles|出射角',14);
    read('Red|红光',rs===null?'—':angle(rs,2));read('Blue|蓝光',bs===null?'—':angle(bs,2));
    read('Separation|分离角',rs===null||bs===null?'—':angle(bs-rs,3));
  });
  D('carat',({width,depth,density},p,read)=>{
    const R=width/2,t=.55*R,H=.15*width,h=(depth/100-.15)*width;
    const volume=pi*(H*(R**2+R*t+t**2)+h*R*R)/3;
    const mg=volume*density,ct=mg/200;
    const x=131,y=53,s=18,r=s*R,b=s*t,y1=y-H*s,y2=y+h*s;
    poly(p,[[x-r,y],[x+r,y],[x,y2]],'#6996b5',p.ink,1.3);
    poly(p,[[x-r,y],[x-b,y1],[x+b,y1],[x+r,y]],'#a7c8d7',p.ink,1.3);
    p.line(x,y1-6,x,y2+5,p.ink,1,'5 3');
    p.line(x-r,193,x+r,193,p.muted,1.5);
    for(const q of [x-r,x+r])p.line(q,189,q,197,p.muted,1.4);
    caption(p,x,212,'D = '+unit(width,'mm'),14);
    for(const [i,[name,v]] of [['Table|台面宽',2*t],['Crown|冠高',H],['Pavilion|亭深',h],['Depth|全深',H+h]].entries()){
      const yy=37+i*45;
      p.text(263,yy,name,p.ink,15,'start');p.text(460,yy,unit(v,'mm',3),p.muted,15,'end');
    }
    read('Volume|体积',unit(volume,'mm³',2));read('Mass|质量',unit(mg,'mg',2));read('Carats|克拉',unit(ct,'ct',3));
  });
  const chord=(x,y,R,a,d)=>{
    const [u,v]=spoke(x,y,a+90,d),w=sqrt(max(0,R*R-d*d));
    return [spoke(u,v,a,-w),spoke(u,v,a,w)];
  };
  D('cabochon',({families,tilt,lamp},p,read)=>{
    const steps=families===2?90:60,x=118,y=111,r=83,X=356;
    p.dot(x,y,r,'#453640',p.muted,1);
    const cs=['#f2d29f','#88c2ce','#d6a5c1'];
    for(let j=0;j<families;j++){
      for(let h=-5;h<=5;h++){
        const [u,v]=chord(x,y,r-2,tilt+j*steps,h*14);
        p.line(...u,...v,cs[j],1.6);
      }
    }
    p.dot(X,y,r,'#312d4b','#493b48',1.2);
    const q=sin(lamp*rad/2);
    for(let j=0;j<30;j++)p.dot(X+q*j*1.5,y-j*.28,r-2.3*j,'#a85b70','none',0,.056);
    for(let j=0;j<families;j++){
      const a=tilt+j*steps+90,d=-q*r*sin(a*rad);
      const [u,v]=chord(X,y,r-4,a,d);
      for(const [w,c] of [[8,'#e7c2ab'],[4,'#ffecc6'],[1.8,'#fffff8']])p.line(...u,...v,c,w);
    }
    p.dot(X+q*r,y,3.8,'#fffff8');
    caption(p,x,19,'Needles|针状包裹体',15);caption(p,X,19,'Dome|弧面',15);
    caption(p,x,213,'α = '+angle(axial(tilt)),14);
    caption(p,X,213,'x / R = '+f(q,3),14);
    read('Bands|光带',families);read('First band|第一条光带',angle(axial(tilt+90)));
    read('Centre x / R|中心 x / R',f(q,3));
  });

  // Gem families ----------------------------------------------------------
  D('diamond',({paired,single,boron},p,read)=>{
    // Illustrative marker scores. The named bands are examples within larger
    // spectral patterns. The grey zone and cut-off have no diagnostic status.
    const scores=[paired,single,boron],labels=['Aggregated N|聚集氮','Isolated N|孤立氮','Boron|硼'];
    const ids=[1282,1344,2803],cs=[p.blue,p.orange,p.purple];
    const count=scores.filter(a=>a>=4).length,tentative=scores.some(a=>a===2||a===3);
    const type=tentative?'Review|需复核':count>1?'Mixed|混合':paired>=4?'Ia':single>=4?'Ib':boron>=4?'IIb':'IIa';
    const X=v=>151+29*v;
    p.rect(X(1.5),26,X(3.5)-X(1.5),153,'#cc9241',0,.18);
    for(const [i,s] of scores.entries()){
      const y=53+i*49;
      p.text(13,y,labels[i],p.ink,14,'start');p.text(13,y+17,ids[i]+' cm⁻¹',p.muted,13,'start');
      p.line(X(0),y,X(10),y,p.faint,2);
      p.rect(X(0),y-7,29*s,14,cs[i],2);
      p.dot(X(s),y,5,cs[i],p.paper,1.4);
    }
    for(let j=0;j<=10;j++)caption(p,X(j),20,j+'',13);
    p.line(X(4),27,X(4),177,p.ink,1.3,'4 3');
    for(const [i,l] of ['0–1 · below|0–1 · 未检出','2–3 · review|2–3 · 复核','4–10 · clear|4–10 · 明确'].entries())caption(p,83+i*155,204,l,14,p.ink);
    read('Clear markers|明确标志',count);read('Uncertain|不确定',scores.filter(a=>a===2||a===3).length);
    read('Model type|模拟类型',tr(type));
  });
  const bell=(u,centre,w)=>exp(-.5*((u-centre)/w)**2);
  D('corundum',({chrome,pairing,path},p,read)=>{
    const K=x=>chrome*(bell(x,410,39)+.8*bell(x,550,42))+pairing*bell(x,580,79);
    const T=x=>exp(-path*K(x));
    const points=[650,535,450],sample=points.map(T);
    const {plot,mark}=traceplot(p,380,740,[400,500,600,700],33,42,260,129);
    plot(T,p.muted);
    for(const [i,w] of points.entries())mark(w,T,['#bd433d','#3a9665','#4081bf'][i]);
    caption(p,161,24,'Transmission|透射比',15);
    caption(p,161,211,'nm',14);caption(p,388,24,'Three samples|三处取样',15);
    poly(p,seq(8,i=>[388+58*cos(tau*i/8+pi/8),101+58*sin(tau*i/8+pi/8)]),rgb(sample),p.muted,1.3);
    for(const [i,k] of ['R','G','B'].entries())strong(p,339+i*48,184,k,14,['#d35852','#3a9665','#4081bf'][i]);
    for(const w of points)read(w+' nm',percent(T(w),2));
  });
  D('beryl',({tilt,ordinary,split},p,read)=>{
    const n=ordinary,e=n-split;
    const effective=t=>1/hypot(cos(t*rad)/n,sin(t*rad)/e);
    const value=effective(tilt);
    const body=prism(6,.95,2.55,0,pi/6);
    solid(p,body,view(109,111,49,12,12),['#5c957e','#71a48c','#588e78','#81af93']);
    axis(p,109,111,85,90,'#1c3834',2.2,'4 3');
    p.arrow(...spoke(109,111,90-tilt,-87),...spoke(109,111,90-tilt,87),p.orange,2.7);
    strong(p,109,18,'c',15);caption(p,109,211,'θ = '+angle(tilt,0),14);
    const {mark,plot}=traceplot(p,0,90,[0,30,60,90],256,42,188,126);
    const diff=t=>max(0,(n-effective(t))/.01);
    plot(diff,p.blue);mark(tilt,diff);
    caption(p,348,24,'Δn / 0.010',15);caption(p,348,209,'θ (°)',14);
    read('nₒ',f(n,5));read('nₑ(θ)',f(value,5));read('Δn',f(max(0,n-value),5));
  });
  D('jade',({material,volume,voids},p,read)=>{
    const granular=material===1,n=granular?3.34:2.95,b=n*(1-voids/100);
    const colors=['#4e8761','#6aa580','#7b9865','#366553','#377563','#9ab98e'];
    if(granular){
      for(const c of grains(14,23,212,164,8,6,419))poly(p,c.shape,colors[(c.i*5+floor(c.i/5))%6],'#27483c',.85);
    }else{
      const r=rng(146);
      p.rect(14,23,212,164,'#336c53');
      for(let j=0;j<55;j++){
        const x=46+r()*148,y=54+r()*102,a=pi*r();
        for(let k=-4;k<=4;k++){
          const dx=cos(a),dy=sin(a),h=2*k,o=4*r(),c=colors[floor(r()*6)];
          p.curve(seq(7,i=>{const m=(i-3)*8,z=h+o*sin(m/17);return [x+dx*m+dy*z,y+dy*m-dx*z]}),c,1.6);
        }
      }
    }
    strong(p,119,209,granular?'Granular|粒状交织':'Felted|纤维交织',15);
    caption(p,349,26,'Volume shares|体积份额',15);
    massbar(p,249,43,201,31,[1-voids/100,voids/100],['#619974','#9ab7d5']);
    key(p,249,96,'#619974','Solid|固体');key(p,359,96,'#9ab7d5','Void|空隙');
    caption(p,348,125,'g/cm³',14);
    const X=v=>253+(v-2.5)*206;
    p.line(X(2.5),155,X(3.5),155,p.muted,1.5);
    for(const [x,k] of [[3.34,'Jadeite|硬玉'],[2.95,'Nephrite|软玉']]){
      p.line(X(x),148,X(x),162,p.muted,1.3);
      caption(p,X(x),182,k,14);
    }
    p.dot(X(b),155,6,p.orange,p.paper,1.4);
    read('Solid density|固体密度',unit(n,'g/cm³'));
    read('Bulk density|整体密度',unit(b,'g/cm³',4));
    read('Mass|质量',unit(b*volume,'g',4));
  });
  // A coarse colour key. Hue is illustrative, with no calibrated intensity.
  const spectral=w=>w<380||w>750?null:w<440?'#8a5aca':w<490?'#4679d1':w<510?'#3da9ad':
    w<565?'#65a95a':w<590?'#e1bb3a':w<625?'#df8938':'#c85642';
  D('opal',({diameter,tilt,effective},p,read)=>{
    const gap=sqrt(2/3)*diameter,beta=asin(sin(tilt*rad)/effective);
    const wave=2*effective*gap*cos(beta),col=spectral(wave);
    const scaleD=diameter*.109,dy=gap*.109,x=131,y=113;
    p.rect(12,101,238,106,'#596773',4);
    for(let j=0;j<6;j++){
      const cy=y+j*dy;
      if(cy>201)continue;
      for(let i=-8;i<=8;i++){
        const cx=x+(i+(j%2)/sqrt(3))*scaleD;
        if(cx<20||cx>241)continue;
        p.dot(cx,cy,.425*scaleD,'#b9d4d8','#405568',1);
        p.dot(cx-.12*scaleD,cy-.12*scaleD,.093*scaleD,'#ecf6fa');
      }
    }
    for(const q of [y,y+dy])p.line(12,q,250,q,'#182736',1.2,'5 3');
    p.line(x,15,x,205,p.muted,1.4,'4 4');
    const shift=(y-101)*tan(beta);
    const entry=[x-shift,101],exit=[x+shift,101];
    p.arrow(...spoke(...entry,90+tilt,76),...entry,p.ink,2.2);
    p.curve([entry,[x,y],exit],col||p.ink,2.3);
    p.arrow(...exit,...spoke(...exit,90-tilt,76),col||p.muted,2.7);
    caption(p,365,26,'Reflected band|反射波段',15);
    p.rect(278,40,174,44,col||p.faint,6);
    strong(p,365,109,col?unit(wave,'nm',0):wave<380?'Ultraviolet|紫外':'Infrared|红外',17);
    const X=w=>279+(w-380)/370*174;
    const gaps=[380,440,490,510,565,590,625,750];
    for(const [i,v] of gaps.slice(0,-1).entries())p.rect(X(v),136,X(gaps[i+1])-X(v)+.1,18,spectral(v));
    if(col)p.line(X(wave),126,X(wave),161,p.ink,2);
    caption(p,292,179,'380',13);caption(p,437,179,'750',13);caption(p,365,199,'nm',14);
    read('Layer spacing|层间距',unit(gap,'nm',2));read('Internal angle|内部角',angle(beta/rad,2));read('Peak|峰值',unit(wave,'nm',2));
  });

  // Interpretative records, with deliberately synthetic data.
  D('simulants',({card,view,blur},p,read)=>{
    const names=['Diamond|钻石','Synthetic moissanite|合成碳硅石','Cubic zirconia|合成立方氧化锆'];
    const sep=card===2?12*sin(rad*view)**2:0;
    const intensity=x=>(bell(x,-sep/2,blur)+bell(x,sep/2,blur))/2;
    strong(p,115,24,names[card-1],15);
    for(let j=0;j<144;j++){
      const value=intensity((j-71.5)/4.5);
      p.rect(43+j,39,2.1,129,rgb([.12+.85*value,.17+.81*value,.22+.72*value]));
    }
    caption(p,115,193,'Edge image|棱像',14);
    const {plot}=traceplot(p,-16,16,[-16,-8,0,8,16],246,39,207,129);
    plot(intensity,p.blue);
    caption(p,348,24,'Line profile|线剖面',15);caption(p,348,208,'px',14);
    read('Gap d|间距 d',unit(sep,'px',2));read('2σ',unit(2*blur,'px'));
    read('Peaks|峰数',sep>2*blur+1e-9?2:1);read('Thermal response|热响应',tr(card===3?'Low|低':'High|高'));
  });
  D('growth',({pattern,height,window},p,read)=>{
    // Traces only. Isolated tangencies and crossings at endpoints excluded.
    const names=['Nested fronts|嵌套生长前缘','Sectors|扇区','Layers|层带'];
    const x=119,y=111,s=1.51;
    const colors=['#476e97','#9a849e','#4a9597','#66b4a2'];
    p.rect(x-s*60,y-s*60,s*120,s*120,'#22405b',2);
    const q=(u,v)=>[x+u*s,y-v*s];
    let cross=[];
    if(pattern===1){
      for(let r=105;r>=15;r-=15){
        let pts=[[r,0],[0,r],[-r,0],[0,-r]];
        for(const [a,b] of [[1,0],[0,1],[-1,0],[0,-1]])pts=clip(pts,a,b,60);
        poly(p,pts.map(v=>q(...v)),colors[r/15%4],'#203549',1);
        if(r>abs(height))cross.push(r-abs(height),abs(height)-r);
      }
    }else if(pattern===2){
      const corners=[[-60,-60],[60,-60],[60,60],[-60,60]];
      for(let j=0;j<4;j++)poly(p,[q(...corners[j]),q(...corners[(j+1)%4]),q(0,0)],colors[j],'#203549',1);
      cross=height?[height,-height]:[0];
    }else{
      for(let j=0;j<7;j++){
        const a=max(-60,20*j-70),b=min(60,20*j-50);
        p.rect(x+s*a,y-s*60,s*(b-a),s*120,colors[j%4]);
        if(j>0)cross.push(a);
      }
    }
    const marks=cross.filter(v=>abs(v)<60),hits=marks.filter(v=>abs(v)<window/2);
    const w=window/2;
    p.line(...q(-60,height),...q(60,height),'#ccdae0',1.8,'5 3');
    p.line(...q(-w,height),...q(w,height),'#ffdfa3',3.1);
    for(const sign of [-1,1])p.line(...q(w*sign,height-5),...q(w*sign,height+5),'#ffdfa3',2);
    for(const m of marks)p.dot(...q(m,height),3.1,hits.includes(m)?'#fffbce':'#8daaad','#17334b',1.2);
    strong(p,346,37,names[pattern-1],17);
    caption(p,346,72,'Full traverse|整条测线',14);caption(p,346,149,'Inside window|窗口内部',14);
    for(const [z,row] of [[98,marks],[176,hits]]){
      const l=z===98?60:w;
      p.line(239,z,453,z,p.muted,1.2);
      for(const u of row)p.line(346+u*107/l,z-12,346+u*107/l,z+12,p.orange,2.7);
      caption(p,246,z+26,-l+'',13);caption(p,446,z+26,'+'+l,13);
    }
    read('Full count|整线计数',marks.length);read('Window count|窗内计数',hits.length);
    read('Width fraction|宽度比',percent(window/120));
  });
  D('filling',({host,filler,portion},p,read)=>{
    const refl=n=>((host-n)/(host+n))**2,air=refl(1),wet=refl(filler),a=portion/100;
    const value=air*(1-a)+a*wet;
    p.rect(18,31,182,152,'#195f4a',5);
    const color=r=>rgb([.1+.87*sqrt(r/.085),.373+.60*sqrt(r/.085),.29+.64*sqrt(r/.085)]);
    // Twenty equal illustrated tiles. Trace runs diagonally across a polished window.
    for(let j=0;j<20;j++){
      const y=45+6.2*j,x=49+5*j+8*cos(j*.91);
      const u=49+5*(j+1)+8*cos((j+1)*.91);
      p.line(x,y,u,y+6.2,color(j<portion/5?wet:air),4);
      const c=j<portion/5?'#76ab92':'#dcd6c9';
      p.rect(19+9*j,190,8.5,11,c);
    }
    caption(p,109,22,'Fissure|裂隙',14);
    const {X,Y}=traceplot(p,1,1.8,[1,1.2,1.4,1.6,1.8],248,43,200,117);
    p.curve(seq(101,j=>[X(1+.008*j),Y(refl(1+.008*j)/air)]),p.blue,2.4);
    p.line(X(host),43,X(host),160,p.muted,1.3,'4 3');
    p.dot(X(filler),Y(wet/air),4.7,p.orange,p.paper,1.3);
    caption(p,345,24,'R / R(air)|R / R(空气)',15);caption(p,345,204,'Filler index|充填物折射率',14);
    read('Empty R|空置 R',percent(air,4));read('Filled R|充填 R',percent(wet,4));
    read('Mean R|平均 R',percent(value,4));read('Relative|相对值',percent(value/air,3));
  });
  D('layers',({cap,opal,back},p,read)=>{
    // Planar centre column, index values specified only for transparent layers.
    const n=1+(cap>0)+(back>0),s=17;
    const colours=['#86b7d3','#63a277','#4d495a'];
    const upper=cap/1.54,lower=upper+opal/1.45;
    const label=['One piece|单层','Doublet|二层拼合','Triplet|三层拼合'][n-1];
    for(const [x,vals,name] of [[20,[cap,opal,back],'Section|截面'],[263,[upper,lower-upper],'Near-normal view|近法向视深度']]){
      let y=40;
      for(const [i,d] of vals.entries()){
        if(!d)continue;
        p.rect(x,y,191,d*s,colours[i]);
        if(i===1&&d*s>4){
          for(let j=0;j<12;j++){
            const shade=['#edd180','#bfdf9a','#8ac7be','#ca8f70'][j%4];
            const k=x+j*15.7;
            poly(p,[[k+1,y+d*s*.83],[k+7,y+d*s*.15],[k+15,y+d*s*.41]],shade,'none',0);
          }
        }
        p.line(x,y,x+191,y,p.muted,1.2);y+=d*s;
      }
      p.line(x,y,x+191,y,p.muted,1.2);
      caption(p,x+95,24,name,15);
    }
    p.line(211,40+s*cap,263,40+s*upper,p.orange,1.3,'4 3');
    p.line(211,40+s*(cap+opal),263,40+s*lower,p.blue,1.3,'4 3');
    strong(p,355,145,label,16,p.ink);
    for(const [i,k] of ['Cap|顶层','Opal|欧泊','Backing|底衬'].entries())key(p,49+145*i,212,colours[i],k,15);
    read('Interfaces|内界面数',n-1);read('True total|真实全厚',unit(cap+opal+back,'mm'));
    read('Opal top|欧泊视顶深',unit(upper,'mm',3));read('Opal base|欧泊视底深',unit(lower,'mm',3));
  });
  D('pearl',({radius,band,offset},p,read)=>{
    // Project through a 10 mm sphere with a lower-attenuation annulus.
    const L=(R,x)=>2*sqrt(max(0,R*R-x*x)),ring=x=>L(radius,x)-L(radius-band,x);
    const intensity=x=>exp(-.12*L(5,x)+.10*ring(x));
    const s=16,x=107,y=109;
    p.dot(x,y,5*s,'#d6c4a8','#776952',1.2);
    if(band>0){
      p.dot(x,y,radius*s,'#415563');
      p.dot(x,y,(radius-band)*s,'#d6c4a8');
    }
    p.line(x,y,x+offset*s,y,'#726240',1.3,'3 3');
    p.arrow(x+s*offset,21,x+s*offset,197,'#235f92',2.1);
    if(band&&offset<radius){
      for(const m of [-1,1])p.line(x+s*offset,y+m*L(radius,offset)*s/2,x+s*offset,y+m*L(radius-band,offset)*s/2,'#de732f',3);
    }
    const {X,Y,mark}=traceplot(p,-5,5,[-5,0,5],243,40,212,132);
    const pts=seq(241,i=>(i-120)/24);
    for(const r of [radius,radius-band])for(const t of [.005,.01,0])pts.push(r-t,-r+t);
    p.curve(pts.sort((a,b)=>a-b).map(v=>[X(v),Y(intensity(v))]),p.blue,2.3);
    mark(offset,intensity);
    caption(p,x,17,'Section|截面',14);caption(p,350,22,'Transmitted fraction|透射分数',14);
    caption(p,350,209,'Offset (mm)|偏移（毫米）',13);
    read('Full chord|总弦长',unit(L(5,offset),'mm',3));read('Band path|内层路径',unit(ring(offset),'mm',3));
    read('I / I₀',percent(intensity(offset),2));
  });

  // Outcrop and locality records ------------------------------------------
  D('contacts',({history,stage,throwm},p,read)=>{
    // Fixed observation window. A vertical fault lowers the right block.
    const fault=stage>=(history===1?3:2),dyke=stage>=(history===1?2:3),cover=stage===4;
    const dy=fault?throwm*1.15:0,F=151;
    const ages=['Beds A–C|岩层 A–C',...((history===1)?['Dyke|岩脉','Fault|断层']:['Fault|断层','Dyke|岩脉']),'Erosion + D|侵蚀与 D 层'];
    const body=(x,w,y,z,c)=>p.rect(x,y,w,z-y,c);
    const trace=(x1,x2,d)=>{
      const y=x=>.42*(x-151)+100+d;
      poly(p,clip([[x1,y(x1)-6],[x2,y(x2)-6],[x2,y(x2)+6],[x1,y(x1)+6]],0,1,182),'#644e63','#3e2e3d',.9);
    };
    for(const [x,d] of [[13,0],[F,dy]]){
      const W=138;
      body(x,W,17,77+d,'#9db4ad');
      body(x,W,77+d,120+d,'#dca474');
      body(x,W,120+d,182,'#b48768');
      for(let j=0;j<4;j++)p.line(x,84+d+j*9,x+W,84+d+j*9,'#ae7546',.7);
      for(let j=0;j<6;j++)for(let i=0;i<3;i++)p.dot(x+8+j*24,128+d+i*8,1,'#604638');
    }
    const split=()=>p.line(F,17,F,182,'#382e29',2.7);
    if(fault&&history===2)split();
    if(dyke){
      if(history===1){trace(13,F,0);trace(F,F+138,dy);}
      else trace(13,F+138,0);
    }
    if(fault&&history===1)split();
    if(cover){
      const edge=seq(61,j=>[13+j*4.6,56+3*sin(j*.72)]);
      poly(p,[[12,15],[290,15],[290,51],...edge.slice().reverse(),[12,51]],'#e2d3ae','none',0);
      p.curve(edge,'#615443',1.6);
      strong(p,32,40,'D',15,'#392c1f');
    }
    for(const [i,n] of ['C','B','A'].entries())strong(p,30,[71,105,161][i],n,15,'#31261d');
    scale(p,21,193,46,'40 m');
    for(let j=0;j<4;j++){
      const c=j<stage?p.ink:p.muted;
      p.dot(312,38+j*44,10,j<stage?p.blue:p.faint);
      strong(p,312,42+j*44,''+(j+1),12,j<stage?p.paper:c);
      p.text(332,43+j*44,ages[j],c,14,'start');
    }
    read('Current|当前',tr(ages[stage-1]));read('Offset|错距',unit(dy/1.15,'m',0));
    read('Dyke|岩脉',tr(!dyke?'—':history===1&&fault?'Displaced|错断':cover?'Truncated|被削截':'Continuous|连续'));
  });
  const azimuth=v=>((v%360)+360)%360;
  D('strike',({bearing,dip,target},p,read)=>{
    const dir=azimuth(bearing+90),a=90-bearing,d=90-dir;
    const x=119,y=111,r=84,s=r/60;
    const interval=20/tan(dip*rad);
    p.dot(x,y,r,'#698f90',p.ink,1.2,.13);
    const n=floor(60/interval);
    for(let j=-n;j<=n;j++){
      const [u,v]=chord(x,y,r,a,-s*j*interval);
      p.line(...u,...v,j<0?p.orange:j>0?p.blue:p.muted,j===0?1.9:1.1);
    }
    for(const [i,l] of ['N','E','S','W'].entries())strong(p,...spoke(x,y+5,90-90*i,99),l,14);
    p.arrow(x,y,...spoke(x,y,a,69),p.ink,3.2);p.arrow(x,y,...spoke(x,y,d,35),p.blue,3.2);
    const point=spoke(x,y,90-target,s*40);
    p.line(x,y,...point,p.purple,1.6,'4 2');
    p.dot(...point,5,p.purple,p.paper,1.3);p.dot(x,y,4,p.ink,p.paper,1.2);
    const down=40*cos((target-dir)*rad),h=100-down*tan(dip*rad);
    for(const [i,[c,label]] of [[p.ink,'Strike|走向'],[p.blue,'Down dip|下倾'],[p.purple,'Target · 40 m|目标 · 40 米']].entries())key(p,266,41+30*i,c,label,15);
    caption(p,349,144,'Contour step · 20 m|等高距 · 20 米',15);
    caption(p,349,177,'Centre · 100 m|中心 · 100 米',15);
    read('Dip azimuth|倾向',angle(dir));read('Down dip|下倾距离',unit(down,'m'));
    read('Elevation|目标高程',unit(h,'m'));read('Spacing|等高线间距',unit(interval,'m'));
  });
  D('width',({length,oblique,dip},p,read)=>{
    const W=length*sin(oblique*rad),T=W*sin(dip*rad);
    const x=28,y=184,s=.84,X=278,Y=64;
    const end=spoke(x,y,90-oblique,length*s);
    p.rect(x,40,W*s,144,'#b28760',0,.31);
    for(const xx of [x,x+W*s])p.line(xx,39,xx,192,p.muted,1.5);
    p.line(...end,x+W*s,y,p.muted,1.2,'3 3');
    p.line(x,y,...end,p.blue,3);
    p.line(x,y+9,x+W*s,y+9,p.orange,3);
    p.dot(...end,4,p.blue);p.dot(x,y,3,p.ink);
    const front=spoke(X,Y,-dip,250),back=spoke(X+W*s,Y,-dip,250);
    const cut=pts=>clip(clip(pts,1,0,462),0,1,190);
    const stratum=cut([[X,Y],[X+W*s,Y],back,front]);
    if(stratum.length)poly(p,stratum,'#b28760','none',0,.31);
    for(const a of [X,X+W*s]){
      const distance=min(126/max(.001,sin(dip*rad)),(462-a)/max(.001,cos(dip*rad)));
      p.line(a,Y,...spoke(a,Y,-dip,distance),p.muted,1.5);
    }
    p.line(X,Y,X+W*s,Y,p.orange,3);
    const to=spoke(X+W*s,Y,-90-dip,T*s);
    p.line(X+W*s,Y,...to,p.purple,3);
    p.dot(...to,3.5,p.purple);
    strong(p,103,22,'Map · strike ↑|平面图 · 走向 ↑',15);
    strong(p,360,22,'Dip section|倾向剖面',15);
    for(const [i,[c,k]] of [[p.blue,'L'],[p.orange,'W'],[p.purple,'T']].entries())key(p,224,66+i*46,c,k,15);
    read('L',unit(length,'m'));read('W',unit(W,'m'));read('T',T>0?unit(T,'m'):tr('No crossing|无法穿越'));
  });
  D('confluence',({first,second,trap},p,read)=>{
    const a=.8*first,b=.2*second,Q=a+b,held=Q*trap/100,N=first+second,seen=N-held;
    const apparent=(Q-held)/seen;
    const bands=['#9ab9cf','#837763'];
    for(const [i,q] of [first,second].entries()){
      const x=47+126*i,w=5+q*.13;
      p.line(x,47,110,111,'#87adbf',w);
      p.dot(x,47,w/2,'#87adbf');
      strong(p,x,28,(i?'B  ':'A  ')+unit(q,'kg'),14);
      p.arrow(mix(x,110,.28),65,mix(x,110,.78),97,'#16405a',2);
    }
    p.line(110,111,110,176,'#87adbf',5+N*.13);
    p.arrow(110,115,110,175,'#16405a',2);
    if(held){
      p.line(114,135,174,135,'#ad704a',3);
      p.dot(177,135,3+sqrt(held),'#ad704a');
    }
    strong(p,110,202,unit(seen,'kg'),15);
    for(const [i,[label,t,v]] of [['Before|截留前',N,Q],['After|截留后',seen,Q-held]].entries()){
      const y=40+i*66;
      p.text(236,y,label,p.muted,14,'start');
      p.text(454,y,percent(v/t),p.ink,15,'end');
      p.rect(236,y+9,218,26,p.faint);
      massbar(p,236,y+9,218,26,[v/N,(t-v)/N],bands);
    }
    key(p,238,175,bands[0],'Quartz|石英',14);key(p,354,175,bands[1],'Other|其他',14);
    caption(p,345,204,tr('Held · |截留 · ')+unit(held,'kg'),14);
    read('A share|A 占比',percent(first/N,2));read('Quartz downstream|下游石英',unit(Q-held,'kg',2));
    read('Quartz share|石英占比',percent(apparent,2));
    read('Inferred A|推算 A',percent((apparent-.2)/.6,2));
  });
  D('locality',({denom,width,error},p,read)=>{
    const w=width*denom/1000,h=2*denom/1000,d=hypot(w,h)/2,R=d+error;
    const x=121,y=110,S=88/R;
    p.dot(x,y,R*S,'#6e9d96',p.green,2,.13);
    const t=Math.asin(h/(2*d));
    const u=x+w*S/2,v=y-h*S/2;
    p.rect(x-w*S/2,v,w*S,h*S,'#c49b62',0,.44,p.orange,1.4);
    p.line(x,y,u,v,p.ink,2.3);p.dot(u,v,3.4,p.ink);
    const end=[x+cos(t)*S*R,y-sin(t)*S*R];
    p.line(u,v,...end,p.purple,3.1);
    if(error)p.dot(u,v,error*S,'none',p.purple,1.1);
    p.dot(x,y,3.5,p.ink,p.paper,.9);
    strong(p,350,34,'1 ∶ '+denom,17);
    for(const [i,[k,c]] of [['Footprint|产地范围',p.orange],['Corner distance|角点距离',p.ink],['Position error|位置误差',p.purple],['Enclosing circle|外包圆',p.green]].entries())
      key(p,263,70+i*30,c,k,14);
    caption(p,352,199,tr('Diameter · |直径 · ')+unit(2*R,'m',1),15);
    read('Width|宽度',unit(w,'m'));read('Height|高度',unit(h,'m'));
    read('Corner|角点距离',unit(d,'m'));read('Radius|半径',unit(R,'m'));
  });

  // Fictional registers, interval means, CT averages and referral rates.
  // The records are exercises in inference, not assessments of real objects.
  D('catalogue',({record,fields,inverted},p,read)=>{
    const rows=[['17','M','A','a'],['17','M','A','b'],['17','R','A','a'],
                ['17','M','B','a'],['71','M','A','a'],['71','M','B','a']];
    const slip=rows[record-1].slice();
    if(inverted)slip[0]=slip[0].split('').reverse().join('');
    const hits=rows.map(row=>row.slice(0,fields).every((v,i)=>v===slip[i]));
    const X=[105,205,305,406];
    strong(p,35,21,'Row|行',14);
    ['Number|编号','Set|馆藏','Archive|档案馆','Part|部分'].forEach((h,i)=>{
      strong(p,X[i],21,h,14,i<fields?p.blue:p.muted);
    });
    p.rect(7,30,456,26,p.blue,5,.11);
    caption(p,35,48,'Slip|单据',14,p.blue);
    slip.forEach((v,i)=>strong(p,X[i],48,i<fields?v:'—',16,i<fields?p.blue:p.muted));
    rows.forEach((row,i)=>{
      const y=77+25*i;
      if(hits[i])p.rect(7,y-17,456,23,p.green,4,.13);
      if(record===i+1)p.rect(8,y-17,50,23,'none',5,1,p.purple,1.8);
      strong(p,33,y,String(i+1),14);
      row.forEach((v,j)=>{
        const used=j<fields;
        strong(p,X[j],y,v,16,used?(v===slip[j]?p.ink:p.orange):p.muted);
      });
      if(hits[i])p.path('M438 '+(y-5)+'l5 5l9 -10',p.green,2.5);
    });
    const n=hits.filter(Boolean).length;
    read('Used key|检索键',slip.slice(0,fields).join('·'));
    read('Matches|匹配数',String(n));
    read('Source kept|保留来源',tr(hits[record-1]?'Yes|是':'No|否'));
    read('Other hits|其他匹配',String(n-Number(hits[record-1])));
  });

  D('storage',({profile,limit,missing},p,read)=>{
    const levels=seq(24,i=>profile===1?(i>=10&&i<14?68:44):(i>=6&&i<18?56:40));
    const X=i=>44+17.3*i,Y=r=>174-3.15*(r-30);
    key(p,43,22,p.blue,'Read|读数');
    key(p,149,22,p.orange,'Above|超出');
    key(p,269,22,p.muted,'Gap|空缺');
    strong(p,429,22,'RH (%)',14);
    for(let k=30;k<=70;k+=10){
      caption(p,24,Y(k)+5,String(k),14);
      p.line(X(0),Y(k),X(24),Y(k),p.faint,1);
    }
    let n=0;
    levels.forEach((v,i)=>{
      const x=X(i)+1;
      if(i>=10&&i<10+missing){
        p.rect(x,Y(70),15.3,126,p.muted,1,.14);
        caption(p,x+7.5,164,'?',15,p.ink);
      }else{
        p.rect(x,Y(v),15.3,Y(30)-Y(v),v>limit?p.orange:p.blue,1,.79);
        if(v>limit)n++;
      }
    });
    p.line(X(0),Y(limit),X(24),Y(limit),p.ink,1.8,'5 3');
    for(let i=0;i<=24;i+=4)caption(p,X(i),196,String(i));
    caption(p,249,215,'Hour of day|小时',14);
    read('Observed|记录时长',unit(24-missing,'h'));
    read('At or below|未超出',unit(24-missing-n,'h'));
    read('Lower bound|下界',unit(n,'h'));read('Upper bound|上界',unit(n+missing,'h'));
  });

  D('imaging',({width,pitch,offset},p,read)=>{
    // Vein runs normal to the row and through the entire slice depth.
    const centre=5.5+offset/100,lo=centre-width/pitch/2,hi=centre+width/pitch/2;
    const bins=seq(11,i=>max(0,min(i+1,hi)-max(i,lo)));
    const X=i=>47+35*i;
    strong(p,240,19,'Vein and sampling grid|细脉与采样网格',15);
    p.rect(X(0),29,385,48,'#75818d');
    p.rect(X(lo),29,X(hi)-X(lo),48,'#eae1b6');
    for(let i=0;i<=11;i++)p.line(X(i),29,X(i),77,p.paper,1);
    strong(p,240,97,'Voxel averages|体素平均值',15);
    bins.forEach((q,i)=>{
      const x=X(i);
      p.rect(x,106,35,30,'#75818d',0,1,p.paper,1);
      p.rect(x+.5,106.5,34,29,'#eae1b6',0,q);
      if(q>1e-10)p.rect(x+4,191-46*q,27,46*q,p.purple,2);
    });
    p.line(X(0),191,X(11),191,p.muted,1);
    p.line(X(0),145,X(11),145,p.muted,1,'2 4');
    caption(p,28,150,'1',14);caption(p,28,196,'0',14);
    caption(p,240,212,tr('Relative signal · pitch |相对信号 · 间距 ')+unit(pitch,'μm'),14);
    read('Shift|偏移',unit(offset*pitch/100,'μm'));
    read('Peak|峰值',percent(max(...bins),2));
    read('Signal sum|信号和',f(sum(bins),3));
    read('Integral|积分宽度',unit(sum(bins)*pitch,'μm'));
  });

  D('meteorites',({prior,recall,falsepos},p,read)=>{
    const real=100*prior,other=10000-real,T=real*recall/100,F=other*falsepos/100,total=T+F;
    strong(p,225,23,'Refer|送复核',15);
    strong(p,324,23,'Pass over|未送复核',15);
    strong(p,426,23,'All|总数',15);
    const table=[
      ['Meteorite|陨石',T,real-T,real,p.blue],
      ['Other|其他',F,other-F,other,p.orange],
      ['All|总数',total,10000-total,10000,p.ink]
    ];
    table.forEach(([label,a,b,c,col],i)=>{
      const y=50+32*i;
      p.text(25,y,label,col,15,'start');
      p.rect(183,y-19,84,26,col,3,.11);
      [a,b,c].forEach((n,j)=>strong(p,225+j*100,y,String(n),16,j===0?col:p.ink));
    });
    p.line(20,128,460,128,p.muted,1);
    strong(p,240,149,'Of the referred records|送复核的记录',15);
    const part=426*T/total;
    p.rect(27,160,part,23,p.blue,1);
    p.rect(27+part,160,426-part,23,p.orange,1);
    key(p,36,207,p.blue,'Meteorite|陨石');
    key(p,308,207,p.orange,'Other|其他');
    read('Referred|送复核',String(total));read('True|真阳性',String(T));
    read('False|假阳性',String(F));read('True share|真阳性占比',percent(T/total,2));
  });

  D('curator',({card,span,tolerance},p,read)=>{
    // Selected d spacings in angstroms, Handbook of Mineralogy entries.
    // The analysis slips are invented. A single matched line never proves a phase.
    const ref=[[1.6332,2.2118,2.4281,2.7088,3.128],[1.755,2.32,2.41,2.70,3.43]];
    const slip=[
      [1.635,2.210,2.430,2.709,3.130],
      [1.757,2.320,2.410,2.704,3.430],
      [1.635,1.757,2.210,2.320,2.705,3.130,3.430]
    ][card-1];
    const [lo,hi]=[[2.55,2.9],[2,3.5],[1.5,3.5]][span-1];
    const inview=d=>d>=lo&&d<=hi;
    const close=(d,q)=>abs(d-q)<=tolerance*.001+1e-8;
    const values=slip.filter(inview);
    const hits=values.map(d=>ref.map(lines=>lines.some(q=>close(d,q))));
    const X=d=>107+(d-lo)/(hi-lo)*350;
    const ticks=span===1?[2.55,2.65,2.75,2.85]:seq(span===2?4:5,i=>lo+i*.5);
    const title=tr('Slip |分析单 ')+card;
    for(const d of ticks){
      p.line(X(d),30,X(d),177,p.faint,1);
      caption(p,X(d),195,f(d),14);
    }
    for(const [i,label,list,colour] of [[0,title,values,p.purple],[1,'Pyrite|黄铁矿',ref[0],p.blue],[2,'Marcasite|白铁矿',ref[1],p.orange]]){
      const y=61+55*i;
      p.text(94,y-7,label,colour,15,'end');
      p.line(107,y,457,y,p.muted,1);
      for(const d of list.filter(inview)){
        let matched=i?values.some(q=>close(d,q)):hits[values.indexOf(d)].some(Boolean);
        if(!i)p.rect(X(d-tolerance*.001),y-29,700*tolerance*.001/(hi-lo),142,p.purple,0,.10);
        p.line(X(d),y,X(d),y-27,colour,2.5);
        if(matched)p.dot(X(d),y-28,3.6,colour);
      }
    }
    caption(p,275,20,'● Match within tolerance|● 允差内匹配',14);
    caption(p,280,215,'d (Å)',15);
    read('Slip lines|单上谱线',String(values.length));
    read('Pyrite hits|黄铁矿匹配',String(hits.filter(h=>h[0]).length));
    read('Marcasite hits|白铁矿匹配',String(hits.filter(h=>h[1]).length));
    read('Shared|共同匹配',String(hits.filter(h=>h[0]&&h[1]).length));
  });

})();
