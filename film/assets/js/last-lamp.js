/* The Last Lamp. An original, frame-addressable cut-paper film.
   World space is a 1280 × 720 gate. Each shot is deterministic and can
   be drawn on any canvas, both by the editor and the offline renderer. */
(() => {
  'use strict';
  const durations = [96,72,96,96,96,120];
  const origin = [0,4,7,11,15,19];
  const tau = 2*Math.PI, {sin,cos,abs} = Math;
  const clamp = n => Math.max(0,Math.min(1,n));
  const smooth = t => (t=clamp(t),t*t*(3-2*t));
  const at = (x,a,b) => smooth((x-a)/(b-a));
  const mix = (a,b,u) => a+(b-a)*u;
  const hash = n => {const t=sin(n*71.19+1.32)*43758.54;return t-Math.floor(t);};
  const water = Array.from({length:280},(_,i)=>[hash(i+501),hash(i+17),hash(2*i+700),hash(i+135)]);
  const stars = Array.from({length:106},(_,i)=>[hash(i+32),hash(i+267),hash(i+143)]);
  const dark='#0c1b2b',navy='#102638',teal='#195366',ink='#081321',brass='#d68b49',edge='#ffe19a';
  let c,t;
  const group = (x,y,scale,fn,angle=0) => {
    c.save();c.translate(x,y);c.scale(scale,scale);if(angle)c.rotate(angle);fn();c.restore();
  };
  function gradient(x,y,u,v,...stops) {
    const g=c.createLinearGradient(x,y,u,v);
    stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));
    return g;
  }
  function box(x,y,w,h,fill,r=0) {
    c.fillStyle=fill;
    if(r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
    else c.fillRect(x,y,w,h);
  }
  function disk(x,y,r,fill,ry=r) {
    c.fillStyle=fill;c.beginPath();c.ellipse(x,y,r,ry,0,0,tau);c.fill();
  }
  function ring(x,y,r,colour,width,a=0,b=tau) {
    c.strokeStyle=colour;c.lineWidth=width;c.beginPath();c.arc(x,y,r,a,b);c.stroke();
  }
  function shape(points,fill,stroke,width=1) {
    c.beginPath();c.moveTo(points[0],points[1]);
    for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
    if(fill){c.closePath();c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  }
  const line = (x,y,u,v,colour,width=2)=>shape([x,y,u,v],null,colour,width);
  function wire(x,y,u,v,sag,colour,width=3) {
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+u)/2,sag+(y+v)/2,u,v);
    c.strokeStyle=colour;c.lineWidth=width;c.stroke();
  }
  function glow(x,y,r,power=1,rgb='255,163,53') {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    for(const [v,a] of [[0,.94],[.18,.57],[.42,.21],[.7,.073],[1,0]])
      g.addColorStop(v,'rgba('+rgb+','+clamp(a*power)+')');
    box(x-r,y-r,2*r,2*r,g);
  }
  function cloud(x,y,width,colour) {
    shape([x,y,x+width*.18,y-3,x+width*.31,y-12,x+width*.55,y-11,
      x+width*.64,y-6,x+width*.81,y-5,x+width,y,x+width*.58,y+3],colour);
    box(x+width*.29,y+8,width*.62,1.7,colour);
  }
  function sky(pan,horizon,moonX,moonY) {
    const evening=at(t,0,23);
    box(0,0,1280,720,gradient(0,0,0,horizon,'#0e1f3b','#234365','#49738a','#c38582','#ffc283'));
    box(0,0,1280,720,'rgba(15,29,65,'+evening*.23+')');
    for(let i=0;i<stars.length;i++){
      const [u,v,sz]=stars[i],x=(u*1500+pan*.06+1500)%1500-85,y=v*horizon*.69;
      const intensity=.3+.13*sin(t*.8+i*3)+.35*sz;
      disk(x,y,sz*1.24+.35,'rgba(255,245,205,'+intensity+')');
      if(i%22===0){line(x-4,y,x+4,y,'#ffeec882',.9);line(x,y-6,x,y+6,'#ffeec882',.9);}
    }
    const moon=moonX+pan*.08;
    glow(moon,moonY,203,.65,'255,189,127');
    disk(moon,moonY,51,gradient(0,moonY-51,0,moonY+51,'#fff1c9','#ffc082'));
    for(let j=0;j<11;j++){
      const x=(hash(j+18)*1750+pan*.18+t*(2+j%4)+1750)%1750-320;
      cloud(x,75+hash(j+77)*(horizon-93),170+hash(j)*246,j%2?'#f7bd9a38':'#10264229');
    }
    cloud(moon-110+t*1.2,moonY+25,242,'#d28f827c');
    for(let band=0;band<3;band++){
      const points=[-40,horizon+10];
      for(let i=-1;i<=41;i++){
        const x=i*32, u=x-pan*(.12+band*.11),d=band*1.7;
        points.push(x,horizon-12-((2-band)*32+10)*(.84+.38*sin(u/94+d)+.33*cos(u/55-d)+.21*sin(u/30+d*2))-(2-band)*5);
      }
      points.push(1320,horizon+10);
      shape(points,['#796b81','#4b5a76','#273f5a'][band]);
    }
    for(let i=0;i<85;i++){
      const x=(i*16.71+pan*.36+1420)%1420-65, height=10+32*hash(i*7);
      const onLeft=x<360||x>1090;
      if(onLeft)box(x,horizon-height,12+hash(i)*14,height+2,'#2a4055');
      if(onLeft&&i%3===1)box(x+3,horizon-height+4,3,3,'#ffd695');
      if(i%3)disk(x,horizon-4-hash(i+13)*8,1.6,'#ffd69f');
    }
    // The distant end of a working harbour.
    for(let i=0;i<3;i++){
      const x=70+pan*.4+i*99,y=horizon-i*5;
      group(x,y,1-i*.12,()=>{
        shape([-12,0,0,-85,11,0],null,'#23394e',5);
        line(-24,-62,83,-75,'#23394e',5);line(0,-86,76,-74,'#23394e',2);
        line(49,-70,49,-37,'#23394e',1.7);
        box(45,-40,8,8,'#23394e');box(-25,-64,17,13,'#23394e');
        disk(0,-85,2,'#ffbc79');
      });
    }
    // Elliptical tracks of a small flock. Wingbeats are offset.
    for(let i=0;i<6;i++){
      const x=890+pan*.19-t*24+i*25,y=horizon*.5+12*sin(i*1.7)+i*6-4*sin(.7*t+i);
      const dy=-6*cos(5.7*t+.75*i)-1;
      wire(x-9,y+dy,x,y,-3,'#1e314c',1.8);
      wire(x,y,x+9,y+dy,-3,'#1e314c',1.8);
    }
    box(0,horizon,1280,720-horizon,gradient(0,horizon,0,720,'#3e6579','#235064','#112e44','#0c1f31'));
    line(0,horizon,1280,horizon,'#fcc99080',2.4);
    for(const [u,v,w,s] of water){
      const y=horizon+v*v*(735-horizon), phase=t*(.8+v*1.2)+s*28;
      const x=(u*1550+pan*(.42+v*.3)+sin(phase)*(5+v*9)+1550)%1550-112;
      const weight=1-abs(x-moon)/(25+160*v);
      const col=weight>.1?'rgba(255,198,130,'+Math.min(.8,weight*(.52+w))+')':
        s>.61?'#9cd3d343':'#0d284154';
      disk(x,y+2*sin(phase),4+w*(11+26*v),col,.8+v*v*1.6);
    }
  }
  function vessel(x,y,size) {
    for(let j=0;j<15;j++){
      const a=cos(j*3+t*1.6);
      disk(x+size*(a*69+30),y+size*(j*2.9),size*(14+abs(a)*18),j%3?'#ffd57a70':'#102b3c9e',size*1.9);
    }
    group(x,y+size*2.3*sin(t*1.7),size,()=>{
      for(let i=0;i<4;i++)disk(112+i*21,3+i*5,51,'#9adae076',1.3);
      shape([-139,-37,142,-31,126,-2,100,5,-100,5,-126,-14],dark);
      shape([-127,-15,134,-13,123,0,-107,1],'#b45b46');
      line(-132,-33,140,-27,'#fbc57c',4);
      box(-85,-62,197,25,'#ced1b7',4);
      shape([-49,-64,-34,-90,55,-90,74,-62],'#ebd0a1');
      box(-40,-93,99,6,navy,2);
      box(69,-104,23,42,teal);box(68,-105,25,8,'#c15f49');
      line(-7,-89,-7,-134,navy,3);
      line(-25,-112,10,-112,navy,2);
      wire(-7,-131,72,-90,18,navy,1.2);
      line(-93,-65,-93,-42,navy,3);
      for(let i=0;i<13;i++)box(-76+14*i,-57,9,11,i%4?'#ffc269':teal,2);
      for(let i=0;i<6;i++)box(-31+13*i,-83,9,13,teal,1.3);
      glow(-7,-134,19,.9);disk(-7,-134,3,edge);
      glow(-105,-48,32,1);disk(-105,-48,4,'#ffdf8e');
      for(let i=0;i<5;i++)disk(90+i*15+sin(t+i)*6,-114-i*9,7+i*3,'#49708855',4+i*1.5);
    },-.012*sin(t*1.31));
  }
  function bridge(dx,y) {
    // Plank seams slide with the deck. The rail stays horizontal.
    box(-10,y+53,1300,720-y,gradient(0,y+53,0,720,'#0e2334','#060e19'));
    const phase=((dx%124)+124)%124;
    for(let x=phase-170;x<1450;x+=124) {
      const base=x-53, perspective=(x-620)*.038;
      shape([x,y-21,x+121,y-21,x+124+perspective,y+52,x+perspective,y+52],'#3b4450');
      line(x+2,y-14,x+117,y-14,'#f0b27766',1.6);
      box(base,y+54,119,20,'#223746',3);
      disk(base+18,y+62,3,dark);disk(base+99,y+62,3,dark);
      if(x<1240)line(base,y+83,base+55,y+176,'#162c3b',16);
    }
    box(0,y+12,1280,7,'#151e2d');box(0,y+10,1280,2.5,'#d5a274');
    box(0,y+28,1280,1.5,'#dfbd8c55');
    box(0,y+45,1280,7,'#1d2c3c');
  }
  function posts(dx,y,gap,size,colour) {
    const phase=((dx%gap)+gap)%gap;
    for(let x=phase-gap;x<=1280+gap;x+=gap){
      wire(x,y-74*size,x+gap,y-74*size,61*size,colour,5*size);
      box(x-12*size,y-97*size,24*size,107*size,colour,4);
      box(x-17*size,y-96*size,34*size,11*size,colour,3);
      box(x-9*size,y-98*size,21*size,2*size,'#feb57666');
    }
  }
  function core(x,y,size,power=1) {
    if(size<.01||power<.005)return;
    group(x,y,size,()=>{
      const a=1+.03*sin(2.3*t);
      glow(0,0,155,a*power);
      const spark=gradient(0,-31,0,31,'#fffed7','#ffcf63','#ff9032');
      shape([0,-34,24,-11,19,16,0,33,-19,16,-24,-11],spark,'#ffe191',2);
      shape([0,-34,-10,-7,0,33,11,-7],'#fffbd4');
      shape([-24,-11,-10,-7,0,33,-19,16],'#ffd369');
      line(-20,-10,18,-13,'#fffedd',2);
      glow(0,-4,64,.72*power,'255,226,119');
      disk(-5,-5,4,'#ffffee');
    });
  }
  function bolt(x,y,r=4) {
    disk(x,y,r+1,'#283640');disk(x-1,y-1,r,brass);
    line(x-.65*r,y,x+.4*r,y-.25*r,'#674732',r*.38);
  }

  function wheel(x,y,spin) {
    group(x,y,1,()=>{
      disk(0,0,35,ink);
      ring(0,0,29,'#887256',5);
      ring(0,0,24,'#284957',4);
      for(let i=0;i<6;i++)line(0,0,22*cos(i*tau/6),22*sin(i*tau/6),'#ba7746',4);
      disk(0,0,12,'#825339');disk(0,0,8,brass);bolt(0,0,4);
    },spin);
    ring(x,y,33,'#b99b68',1.8,3.4,5.2);
  }
  function lantern(baseY,lit,tilt,latch,blink) {
    group(0,baseY,1,()=>{
      box(-95,-13,187,25,'#0d2434',6);
      box(-94,-13,184,4,brass,2);
      // A brass safety arch on a central pivot.
      ring(0,0,74,'#173443',16,2.88,6.56);
      ring(0,0,75,'#ca8a54',5,3.14,5.9);
      box(-25,-91,50,12,'#122c3e',4);
      box(-15,-99,30,12,brass,5);
      disk(0,0,71,'#0d2437');
      disk(0,0,66,gradient(-52,-42,56,48,'#fbd785','#9b5634','#ae6a3a','#864432'));
      disk(0,0,58,'#142837');
      ring(0,0,55,'#ffcf77',2);
      disk(0,0,49,gradient(0,-48,0,48,'#306371','#153d50','#162736'));
      ring(0,0,42,'#0b1829',6);
      ring(0,0,35,'#729996',1.8,3.45,5.98);
      if(lit>0)core(0,0,.93,lit);
      else {
        shape([0,-29,20,-9,16,14,0,28,-16,14,-20,-9],ink,'#779293',2.1);
        line(-12,16,14,-8,'#1e3b4b',2);
      }
      for(let i=0;i<8;i++){
        const a=(i+.5)*tau/8;
        bolt(62*cos(a),62*sin(a),2.6);
      }
      c.save();
      c.beginPath();c.arc(0,0,51,0,tau);c.clip();
      const drop=7+blink*45;
      for(const j of [-1,1]){
        box(-56,j===-1?-63:-drop+56,112,drop+7,'#215164');
        line(-52,j*(56-drop),52,j*(56-drop),'#e1ac61',3);
      }
      c.restore();
      // A spring latch moves independently of the fixed outer ring.
      group(60,29,1,()=>{
        box(-7,-57,14,63,'#743923',5);
        box(-5,-56,10,57,'#df7941',4);
        box(-10,-62,20,20,'#f59e50',5);
        line(-5,-59,5,-59,edge,2);
      },latch*.9);
      bolt(60,29,6);
      ring(0,0,48,'#fff5bdce',3.2,3.62,4.36);
      ring(0,0,43,'#e1e8d8a8',1.8,3.78,4.09);
    },tilt);
  }
  function trolley(x,y,s,{spin=0,lit=1,tilt=0,lift=0,latch=0,blink=0,beam=0}={}) {
    group(x,y,s,()=>{
      disk(0,4,166,'#030c18ab',11);
      if(lit) {
        glow(0,-85,216,.35*lit);
        disk(-8,3,148,'rgba(255,169,58,'+lit*.16+')',8);
      }
      // Small bogie, vent slots and wheel axles.
      box(-99,-78,198,57,navy,15);
      for(let i=0;i<5;i++)box(-43+i*19,-46,10,24,'#385764',3);
      box(-111,-91,222,44,gradient(0,-91,0,-47,'#3b8790','#1e5e6a','#163949'),9);
      box(-126,-65,252,14,'#7d4a35',3);
      box(-125,-66,250,4,'#ecac61',2);
      for(let i=0;i<4;i++)box(-95+12*i,-83,6,13,'#102838',2);
      box(33,-85,60,13,'#142536',5);
      for(let i=0;i<4;i++)box(39+i*12,-82,8,7,lit?'#ffc867':'#395964',1.6);
      for(const v of [-1,1]) {
        box(v<0?-139:117,-61,22,30,dark,4);
        box(v<0?-138:119,-58,19,5,brass,1.5);
        wheel(78*v,-31,spin);
        box(78*v-10,-106,20,19,'#b67d4f',4);
        bolt(78*v,-95,5);
      }
      const headY=-180-lift;
      // Telescoping lift and two return springs.
      for(const v of [-1,1]){
        const x=44*v;
        line(x,-91,x,headY+10,navy,19);
        line(x-3,-91,x-3,headY+12,brass,7);
        const pts=[];
        for(let i=0;i<11;i++)pts.push(x+11*(i%2?1:-1),mix(-100,headY+48,i/10));
        shape(pts,null,'#ecd092',3);
      }
      box(-59,-106,118,14,'#132c39',4);
      box(-51,-105,102,3,brass);
      lantern(headY,lit,tilt,latch,blink);
      if(lit)glow(1,headY,153,.55*lit);
      if(beam>0){
        glow(-10,headY,190,.55*beam,'255,204,123');
        ring(0,headY,75,'rgba(255,226,143,'+beam+')',3,3.19,5.8);
      }
    });
  }
  function tower(x,y,s,lit=0,angle=0,seated=false) {
    group(x,y,s,()=>{
      const windowY=-344;
      if(lit>0){
        group(0,windowY,1,()=>{
          const a=lit*clamp(.6+.25*cos(angle));
          shape([0,-6,1410,-118,1410,99,0,16],
            gradient(0,0,1400,0,'rgba(255,235,164,'+a+')','rgba(255,216,143,'+.54*a+')','#ffde9200'));
          line(0,-6,1300,-106,'rgba(255,247,194,'+.17*lit+')',1.8);
        },angle);
      }
      // The tower uses a darker right-hand plane to read against the sunset.
      shape([-88,0,-54,-270,54,-270,88,0],gradient(-75,0,75,0,'#e5b57e','#9d8473','#325367','#172d42'));
      shape([-75,-101,-68,-151,68,-151,75,-101],gradient(-74,0,74,0,'#d06743','#953e37','#582f3c'));
      shape([-61,-201,-55,-248,55,-248,61,-201],gradient(-61,0,61,0,'#d06743','#953e37','#582f3c'));
      box(-102,-22,204,26,dark,5);
      box(-92,-30,184,12,teal,3);
      box(-19,-85,38,64,navy,10);box(-15,-60,30,38,navy);
      box(-10,-65,20,13,lit>.2?edge:'#45616b',3);
      for(let i=0;i<3;i++){
        const a=-78+i*8;
        box(-34,-185+i*17,13,9,'#193645',3);
        line(a,-58,a+21,-58,'#243b4e51',2);
      }
      box(-8,-232,22,28,navy,3);
      box(-6,-229,11,23,lit>.2?'#efa856':'#384f59',2);
      box(-82,-276,164,16,'#273c4d',2);box(-95,-285,190,11,navy,2);
      for(let i=-3;i<=3;i++)line(i*30,-285,i*30,-316,navy,3);
      line(-91,-316,91,-316,navy,4);
      box(-42,-391,84,107,gradient(0,-391,0,-280,'#123346','#243c51','#182e45'));
      box(-35,-379,70,83,'#0b1829',5);
      for(const j of [-1,1])box(j*39-4,-392,8,108,brass,1);
      ring(0,windowY,31,'#7a8d8e',4);ring(0,windowY,23,'#293e50',2);
      shape([0,windowY-17,13,windowY-5,10,windowY+8,0,windowY+16,-10,windowY+8,-13,windowY-5],dark,'#607980',1.8);
      // The core stays in the socket across the cut, including the first
      // frame of F when the rotating beam is still at zero intensity.
      if(seated)core(0,windowY,.79);
      box(-55,-394,110,14,'#142839',3);
      shape([-62,-392,0,-442,61,-392],gradient(-55,0,55,0,'#c4663d','#743440','#2d2a3d'));
      line(-62,-392,-3,-441,'#fbba72',3);
      line(0,-439,0,-472,dark,5);disk(0,-473,5,brass);
      if(lit>0)glow(0,windowY,260,lit,'255,183,72');
    });
  }
  function emberTrail(ax,ay,bx,by,u,height) {
    const point=z=>[mix(ax,bx,z),mix(ay,by,z)-4*height*z*(1-z)];
    for(let i=17;i>=1;i--){
      const b=clamp(u-i*.014);
      if(!b)continue;
      const [x,y]=point(b);
      disk(x+i*hash(i),y+21*(hash(i+58)-.5),2+2.5*hash(i+24),'rgba(255,205,114,'+((18-i)/22)+')');
    }
    const [x,y]=point(u);
    core(x,y,mix(1,.72,u));
  }
  function grading() {
    const v=c.createRadialGradient(650,310,220,642,350,810);
    v.addColorStop(0,'#0c102000');v.addColorStop(.62,'#08132a09');v.addColorStop(1,'#030f20a0');
    box(0,0,1280,720,v);
    for(let i=0;i<90;i++){
      const a=hash(i+147);
      disk((hash(i+68)*1500+t*(a*13-7)+1500)%1500-115,
        (hash(i+180)*760-7*t+820)%760-20,.45+1.7*a,'rgba(255,225,156,'+(.045+a*.16)+')');
    }
  }
  function shotA(u) {
    const dx=-150*u, cartX=90+508*u;
    sky(dx,397,337,187);vessel(1215-35*u,408,.43);
    posts(dx+100,547,280,.76,'#162d40');
    tower(1185+dx,557,.81);
    bridge(dx,557);
    trolley(cartX,565,.70,{spin:(cartX-dx)/24.5,lift:3*sin(u*37),tilt:.04*sin(19*u)});
    posts(dx*1.7-15,728,395,1.13,'#06111d');
  }
  function shotB(u) {
    sky(-355-u*210,345,145,165);vessel(996-48*u,354,.57);
    posts(-u*300,605,450,2,'#172b40');bridge(-u*430,773);
    const s=2.52+.53*at(u,.07,.98);
    const y=340+180*s;
    trolley(573+45*u,y,s,{spin:1+8*u,lift:3*sin(u*11),tilt:-.05+.11*sin(u*5),
      latch:.13*at(u,.51,.66)-.13*at(u,.71,.84)});
    glow(560,340,298,.28+.22*sin(u*5));
  }
  function shotC(u) {
    const pan=-92*at(u,0,.92);
    sky(-1010+pan,414,-90,112);
    vessel(947+pan*.21-204*u,430,.95);
    tower(1123+pan,625,1.19);
    bridge(150+pan,613);posts(20+pan,600,374,.94,'#13293a');
    trolley(136+70*u,831,1.8,{tilt:-.2*at(u,.15,.45),lift:7*at(u,.06,.4),spin:4+u*1.65});
  }
  function shotD(u) {
    sky(-580,350,1083,183);
    vessel(1120-72*u,358,.5);
    posts(-130,607,440,1.3,'#152c40'); bridge(-75,611);
    const pause=at(u,.48,.78), ease=1-(1-clamp(u/.34))**3;
    trolley(438+97*ease-16*pause,619,1.58,{
      spin:1+97*ease/(35*1.58)-.28*pause,tilt:-.22-.25*at(u,.08,.31)+.22*pause+.17*at(u,.75,1),
      blink:at(u,.27,.323)-at(u,.333,.41),lift:13*at(u,.14,.32)-27*pause,
      latch:at(u,.67,.94)
    });
  }
  function shotE(u) {
    sky(-778,389,182,115);
    vessel(747-u*109,396,.61);
    posts(17,556,300,.75,'#183447');bridge(10,570);
    const cartX=349,ground=578, towerX=939, towerS=1.05, towerY=572;
    const fly=clamp((u-.25)/.375);
    const lift=-14+42*at(u,.19,.25)-35*at(u,.25,.38)+8*at(u,.4,.53);
    const ignition=at(u,.624,.72), stored=u<.25;
    tower(towerX,towerY,towerS,0);
    trolley(cartX,ground,1,{lit:stored?1:0,latch:1-.75*at(u,.32,.67),tilt:-.08-.27*at(u,.18,.25)+.45*at(u,.28,.6),lift});
    if(!stored&&fly<1)emberTrail(cartX,ground-208,towerX,towerY-towerS*344,fly,170);
    if(fly>=1){
      const xx=towerX,yy=towerY-towerS*344;
      core(xx,yy,.72+ignition*.11);
      glow(xx,yy,186,.58*ignition);
      for(let i=0;i<17;i++){
        const age=(u-.625)/.375, r=40+120*age*hash(i+13), theta=tau*i/17;
        disk(xx+r*cos(theta),yy+r*sin(theta)+68*age*age,1.4+hash(i)*2.2,
          'rgba(255,218,134,'+clamp(1-age)+')');
      }
    }
    posts(-86,750,467,1.26,'#091827');
  }
  function shotF(u) {
    const rise=at(u,.0,.12), angle=Math.PI-.22*at(u,.1,.68)-.115*at(u,.69,.94);
    sky(-298,369,305,132);
    vessel(784-392*u,391,.86);
    posts(56,533,317,.63,'#1b3747');bridge(50,544);
    const cartX=357,y=552, s=.58;
    const hit=at(u,.60,.87);
    tower(963,544,.9,rise,angle,true);
    if(rise){
      for(let i=0;i<23;i++){
        const yy=394+i*6;
        disk(691-236*u+sin(i*7+t)*77,yy,23+cos(i*46)*12,'rgba(255,209,109,'+(.035+.11*hit)+')',1.8);
      }
    }
    trolley(cartX,y,s,{lit:0,lift:6+7*hit,tilt:.09-.25*hit,beam:hit,latch:.3});
    if(hit)glow(cartX,449,165,.58*hit,'255,201,118');
    posts(-81,746,363,1.14,'#071321');
  }
  const shots=[shotA,shotB,shotC,shotD,shotE,shotF];
  function draw(canvas,index,frame,span=durations[index]) {
    c=canvas.getContext('2d',{alpha:false});
    const u=clamp(frame/span);
    t=origin[index]+durations[index]*u/24;
    c.save();c.setTransform(canvas.width/1280,0,0,canvas.height/720,0,0);
    c.lineCap='round';c.lineJoin='round';
    shots[index](u);grading();c.restore();
  }
  function locate(frame,spans=durations) {
    let start=0;
    for(let i=0;i<spans.length;i++){
      if(frame<start+spans[i]||i===spans.length-1)return {index:i,start,offset:Math.min(spans[i]-1,Math.max(0,frame-start))};
      start+=spans[i];
    }
  }
  window.LastLamp = {durations:Object.freeze(durations), draw, locate};
})();
