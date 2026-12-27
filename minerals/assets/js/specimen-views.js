/* Original SVG studies for the specimen desk. No external art or fonts.
   The same scene is drawn in the viewer and in a downloaded catalogue. */
(() => {
  'use strict';
  const t=(en,zh)=>MA.zh?zh:en;
  const {sin,cos,PI,abs}=Math, rad=PI/180;
  const pale='#e1ebea',gold='#ffd178',teal='#73dfcf',grey='#99aeb2';
  const n=x=>Math.round(x*100)/100;
  const between=([x,y],[u,v],q)=>[x+(u-x)*q,y+(v-y)*q];
  const pct=x=>n(100*x)+'%';
  function random(seed) {
    return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  }
  function pad(prefix) {
    const svg=MA.el('svg',{viewBox:'0 0 480 280',role:'img',xmlns:'http://www.w3.org/2000/svg'});
    const defs=MA.el('defs');svg.append(defs);
    const ref=id=>'url(#'+prefix+'-'+id+')';
    function add(name,params,into=svg) {
      const part=MA.el(name,params);
      into.append(part);
      return part;
    }
    const rect=(x,y,width,height,fill,extra={},into)=>add('rect',{x,y,width,height,fill,...extra},into);
    const line=([x1,y1],[x2,y2],stroke,w=1,extra={},into)=>add('line',{
      x1:n(x1),y1:n(y1),x2:n(x2),y2:n(y2),stroke,'stroke-width':w,...extra
    },into);
    const poly=(points,fill,extra={},into)=>add('polygon',{
      points:points.map(([x,y])=>n(x)+','+n(y)).join(' '),fill,...extra
    },into);
    const circle=(cx,cy,r,fill,extra={},into)=>add('circle',{cx,cy,r,fill,...extra},into);
    const path=(d,fill,extra={},into)=>add('path',{d,fill,...extra},into);
    const text=(x,y,words,fill=pale,size=16,anchor='middle',extra={})=>{
      const label=add('text',{x,y,fill,'text-anchor':anchor,'font-family':'system-ui, sans-serif',
        'font-size':size,'font-weight':550,...extra});
      label.textContent=words;return label;
    };
    function gradient(id,colours,axis={x1:'0%',y1:'0%',x2:'85%',y2:'100%'}) {
      const g=add('linearGradient',{id:prefix+'-'+id,...axis},defs);
      colours.forEach((c,i)=>add('stop',{offset:n(i*100/(colours.length-1))+'%','stop-color':c},g));
      return ref(id);
    }
    const clip=(id,make)=>{
      make(add('clipPath',{id:prefix+'-'+id},defs));
      return add('g',{'clip-path':ref(id)});
    };
    const base=gradient('ground',['#1c3240','#101d2b']);
    rect(0,0,480,280,base);
    const grid=add('pattern',{width:20,height:20,id:prefix+'-grid',patternUnits:'userSpaceOnUse'},defs);
    path('M20 0H0V20','none',{stroke:'#abc8de','stroke-width':.6,opacity:.16},grid);
    rect(0,0,480,280,ref('grid'));
    path('M15 30V15H30M450 15H465V30M465 250V265H450M30 265H15V250','none',
      {stroke:'#64818d','stroke-width':1.25});
    return {svg,defs,ref,add,rect,line,poly,circle,path,text,gradient,clip};
  }

  // Orthographic crystals. Rotate each face with its grooves, then show
  // only faces whose outward normals point towards the observer.
  function cubes(p,v) {
    const rng=random(137);
    p.add('ellipse',{cx:241,cy:222,rx:184,ry:24,fill:'#060f19',opacity:.6});
    const rim=[[47,196],[83,148],[142,130],[201,146],[275,104],[363,141],[423,186],[398,218],
      [318,235],[257,225],[187,243],[93,222]];
    rim.forEach((a,i)=>{
      const b=rim[(i+1)%rim.length],m=[226,185],q=between(b,m,.14+.52*rng());
      p.poly([a,b,q,m],['#46555c','#697579','#4e5d66','#393f48'][i%4]);
      p.poly([a,b,q],['#809298','#647479','#364b56','#5c686a','#273844'][i%5]);
      p.line(a,b,'#abb8b6',.8);
    });
    for(let i=0;i<68;i++){
      const x=80+312*rng(),y=178+35*rng(),d=3+7*rng();
      p.poly([[x,y],[x+d,y-d*.36],[x+d*.2,y-d]],i%2?'#93a49f':'#202c31',{opacity:.56});
    }
    const faces=[
      p.gradient('dark-gold',['#926125','#bd923d','#805421']),
      p.gradient('gold',['#b88732','#efc365','#a07425']),
      p.gradient('gleam',['#efd07e','#ffedac','#d7a94f'])
    ];
    let visible=0;
    function crystal(cx,cy,edge,offset) {
      const a=(29+v+offset)*rad,b=29*rad;
      const view=([x,y,z])=>{
        const u=x*cos(a)-y*sin(a),w=x*sin(a)+y*cos(a);
        return [cx+u*edge,cy-edge*(w*sin(b)+z*cos(b)),-w*cos(b)+z*sin(b)];
      };
      for(let i=0;i<3;i++)for(const s of [-1,1]){
        const face=(m,l)=>{
          const q=[]; q[i]=s*.5;q[(i+1)%3]=m-.5;q[(i+2)%3]=l-.5;return view(q);
        };
        const normal=[0,0,0];normal[i]=s;
        if(view(normal)[2]<1e-5)continue;
        if(offset===0)visible++;
        const pts=[face(0,0),face(1,0),face(1,1),face(0,1)];
        const fill=i===2?faces[2]:(pts[0][0]+pts[1][0]+pts[2][0]+pts[3][0])/4>cx?faces[0]:faces[1];
        p.poly(pts,fill,{stroke:'#ffe7a3','stroke-width':1.35,'stroke-linejoin':'round'});
        const density=Math.round(edge/4.7);
        for(let j=1;j<density;j++){
          const u=j/density;
          p.line(face(u,.04),face(u,.97),j%3===0?'#ffedaf':'#643c19',j%5===0?1.3:.7,
            {opacity:j%3===0?.68:.37});
        }
        p.line(pts[0],pts[1],'#fff3ba',1.1,{opacity:.82});
      }
    }
    crystal(331,134,68,26);crystal(132,153,58,-18);crystal(226,132,115,0);crystal(315,195,51,-8);
    return [[t('Main cube','主晶体'),visible+t(' visible faces',' 个可见面')],[t('Surface','表面'),t('Striated','条纹')]];
  }

  // The second dot is a schematic image separation, not a uniaxial ray trace.
  function prism(p,v) {
    const dx=v*.39,dy=-v*.17;
    const top=[[84,117],[173,51],[381,74],[292,140]];
    const left=[top[0],top[3],[325,232],[117,209]],right=[top[3],top[2],[414,166],left[2]];
    const edge={stroke:'#d9f8ff','stroke-width':1.6,'stroke-linejoin':'round'};
    p.add('ellipse',{cx:248,cy:227,rx:163,ry:20,fill:'#091322',opacity:.65});
    const a=p.gradient('ice',['#d2eff7','#a0ccda','#73a9bf']);
    const b=p.gradient('cyan',['#a8dce3','#d6edf2','#87bdc9']);
    p.poly(right,p.gradient('face',['#468897','#1c4c67','#367b96']),edge);
    p.poly(left,b,edge);p.poly(top,a,edge);
    const inside=p.clip('window',g=>p.poly(left,'white',{},g));
    for(let j=0;j<=6;j++)p.line([98+35*j,122],[131+35*j,212],'#3b7281',1,{opacity:.2},inside);
    for(let j=0;j<4;j++)p.line([85,134+22*j],[340,163+22*j],'#3b7281',1,{opacity:.24},inside);
    p.line([84,117],[117,209],'#effeff',2);
    p.line([173,51],[206,143],'#f3fdff',1.3,{opacity:.52});
    p.line([206,143],[414,166],'#dcf4ff',1.5,{opacity:.35});
    p.line([206,143],[117,209],'#cdeaf0',1.5,{opacity:.4});
    const mark=(x,y)=>{
      p.circle(x,y,7,'#10243a');
      p.circle(x,y,14,'none',{stroke:'#15283d','stroke-width':1.8});
      p.line([x-24,y],[x-9,y],'#15283d',1.9);
      p.line([x+9,y],[x+24,y],'#15283d',1.9);
    };
    mark(193,183);if(v)mark(193+dx,183+dy);
    p.circle(64,183,6.5,pale);p.circle(64,183,14,'none',{stroke:pale,'stroke-width':1.5});
    p.line([40,183],[55,183],pale,1.5);p.line([73,183],[88,183],pale,1.5);
    p.text(65,216,t('Mark','原标记'),pale,14);
    p.text(237,35,t('Optical replay','光学示意'),pale,15);
    return [[t('Ink marks','墨点数'),'1'],[t('Two rays','两束光'),v===0?t('Coincident','像重合'):t('Offset images','像错开')]];
  }

  // Deterministic Voronoi cells. Every sampling point lies within its own
  // polygon. The colour counts therefore correspond to the displayed grid.
  function section(x,y,w,h,nx,ny,seed,spread) {
    const rng=random(seed),pts=Array.from({length:nx*ny},(_,i)=>{
      const a=i%nx+.5,b=Math.floor(i/nx)+.5;
      return {x:x+w*(a+(rng()-.5)*spread)/nx,y:y+h*(b+(rng()-.5)*spread)/ny,
        grid:[x+w*a/nx,y+h*b/ny]};
    });
    return pts.map(point=>{
      let points=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
      for(const q of pts)if(q!==point){
        const tmp=[],a=q.x-point.x,b=q.y-point.y,c=(q.x*q.x+q.y*q.y-point.x*point.x-point.y*point.y)/2;
        const distance=([u,v])=>a*u+b*v-c;
        points.forEach((p,i)=>{
          const z=points[(i+1)%points.length],m=distance(p),l=distance(z);
          if(m<0)tmp.push(p);
          if((m<0)!==(l<0))tmp.push(between(p,z,m/(m-l)));
        });
        points=tmp;
      }
      return {...point,points,angle:Math.floor(90*rng())};
    });
  }
  const grid=section(29,26,228,228,10,10,63,.54);
  const mineralKeys=Array.from({length:100},(_,i)=>i<30?0:i<45?1:i<90?2:3);
  const rng=random(721);
  for(let i=99;i>0;i--){
    const j=Math.floor(rng()*(i+1));
    [mineralKeys[i],mineralKeys[j]]=[mineralKeys[j],mineralKeys[i]];
  }
  function modes(p,v) {
    const colours=['#96bacb','#e49b79','#e7e1cf','#3a4758'];
    const keys=['Q','A','P','D'],counts=[0,0,0,0];
    grid.forEach(({points,grid:[x,y]},i)=>{
      const k=mineralKeys[i];
      p.poly(points,colours[k],{stroke:'#192932','stroke-width':1.35});
      if(i<v){
        counts[k]++;
        p.text(x,y+4,keys[k],k===3?'#f1f6fb':'#112330',12,'middle',{'font-weight':750});
      }else p.circle(x,y,1.65,k===3?'#fafcfb':'#213f4d');
    });
    p.text(284,45,t('Tally','点数'),pale,17,'start');
    const labels=[t('Quartz','石英'),t('Alkali feldspar','碱性长石'),t('Plagioclase','斜长石'),t('Dark','暗色矿物')];
    labels.forEach((label,i)=>{
      const y=82+36*i;
      p.rect(282,y-14,17,17,colours[i],{rx:3});
      p.text(309,y,label,pale,14,'start');
      p.text(450,y,String(counts[i]),gold,17,'end');
    });
    p.line([281,210],[451,210],grey);
    p.text(282,237,t('Counted','已计数'),pale,15,'start');p.text(450,237,v+' / 100',teal,15,'end');
    const [q,a,b]=counts;
    return [['Q / (Q + A + P)',q+a+b?pct(q/(q+a+b)):'—'],['P / (A + P)',a+b?pct(b/(a+b)):'—']];
  }

  // Crossed plane polarisers. Hold the section fixed and turn both axes.
  // Equal retardation factors isolate the angular dependence of extinction.
  const field=section(43,20,240,240,6,6,33,1.04);
  const focus=field.reduce((a,b)=>Math.hypot(b.x-163,b.y-140)<Math.hypot(a.x-163,a.y-140)?b:a);
  function mosaic(p,v){
    const centre=[163,140],radius=112;
    const lens=p.clip('lens',g=>p.circle(...centre,radius,'white',{},g));
    const signal=angle=>sin(2*(angle-v)*rad)**2;
    const tint=s=>'rgb('+[14+222*s,22+219*s,29+204*s].map(Math.round).join(',')+')';
    let dark=0,inside=0;
    for (const q of field) {
      const s=signal(q.angle);
      if(Math.hypot(q.x-centre[0],q.y-centre[1])<radius){
        inside++;if(s<.05)dark++;
      }
      p.poly(q.points,tint(s),{stroke:'#142431','stroke-width':1.5},lens);
      if(q.angle%3===0&&q!==focus){
        const a=q.angle*rad;
        const lamellae=p.add('g',{},lens);
        const mask='g'+q.angle+'-'+field.indexOf(q);
        const layer=p.clip(mask,g=>p.poly(q.points,'white',{},g));
        lamellae.append(layer);
        for(let j=-4;j<=4;j++){
          const x=q.x+6*j*sin(a),y=q.y-6*j*cos(a);
          p.line([x+55*cos(a),y+55*sin(a)],[x-55*cos(a),y-55*sin(a)],tint(signal(q.angle+24)),2.2,{},layer);
        }
      }
    }
    p.circle(...centre,radius+2,'none',{stroke:'#92a7ad','stroke-width':2});
    p.circle(focus.x,focus.y,10,'none',{stroke:'#213848','stroke-width':4});
    p.circle(focus.x,focus.y,10,'none',{stroke:gold,'stroke-width':2});
    p.text(374,50,t('Crossed axes','正交偏振方向'),pale,15);
    p.circle(374,125,51,'none',{stroke:'#637e90','stroke-width':1.4,'stroke-dasharray':'3 3'});
    for(let i=0;i<2;i++){
      const a=(v+i*90)*rad,colour=i?teal:gold;
      const pos=(d,w=0)=>[374+cos(a)*d-sin(a)*w,125-sin(a)*d-cos(a)*w];
      p.line(pos(-41),pos(41),colour,2.1);
      for(const k of [-1,1])p.poly([pos(k*47),pos(k*37,4),pos(k*37,-4)],colour);
    }
    p.text(374,211,t('Marked grain','标记晶粒'),gold,15);
    const s=signal(focus.angle);
    p.rect(312,224,124,9,'#435967',{rx:4.5});
    p.rect(312,224,n(124*s),9,gold,{rx:4.5});
    return [[t('Relative intensity','相对光强'),pct(s)],[t('Main domains below 5%','光强低于5%的主晶域'),dark+' / '+inside]];
  }

  // Exploded cross-section. Offsets change the annotation space only.
  function opal(p,v){
    const gap=v*.44,top=130-gap,bottom=162+gap,left=49,right=314;
    const cap=p.gradient('cap',['#bcd9e0','#e1f8f8','#7496a6','#92bec5']);
    const back=p.gradient('back',['#283440','#131820','#060b14','#263c4c']);
    const band=p.gradient('band',['#1b526b','#274d94','#0c6575','#452d6d']);
    p.add('ellipse',{cx:182,cy:bottom+44,rx:129,ry:8,fill:'#0a1018',opacity:.7});
    p.path('M49 '+bottom+' h265 v7 q-4 36 -49 36 H98 q-45 0 -49 -36 Z',back,
      {stroke:'#7e9ead','stroke-width':1.4});
    p.path('M61 '+(bottom+9)+' q5 20 38 23','none',{stroke:'#7990a0','stroke-width':1.6,opacity:.7});
    p.rect(left,130,265,32,band,{stroke:'#819cc6','stroke-width':1.5});
    const rng=random(815);
    const flicker=p.clip('colour',g=>p.rect(left,130,265,32,'white',{},g));
    const palette=['#39d6a9','#4388fd','#13e4e7','#81e56d','#eb785e','#d2dd37','#8c66da','#22baee'];
    for(let i=0;i<86;i++){
      const x=left+265*rng(),y=130+32*rng(),w=5+22*rng(),h=2+5*rng();
      p.poly([[x-w*.7,y+h],[x-w*.35,y-h*.56],[x+w*.55,y-h],[x+w*.38,y+h*.6]],
        palette[Math.floor(palette.length*rng())],{opacity:n(.45+rng()*.52)},flicker);
    }
    p.path('M49 '+top+' c0 -78 265 -78 265 0 Z',cap,{stroke:'#d7f4fa','stroke-width':1.5});
    p.path('M74 '+(top-20)+' q25 -26 97 -31','none',
      {stroke:'#fff','stroke-width':4.3,opacity:.83,'stroke-linecap':'round'});
    p.line([59,top-4],[303,top-4],'#5c8ea0',1,{opacity:.73});
    if(gap>1){
      for(const x of [left+3,right-3]){
        p.line([x,top],[x,130],grey,1.1,{'stroke-dasharray':'3 4'});
        p.line([x,162],[x,bottom],grey,1.1,{'stroke-dasharray':'3 4'});
      }
    }
    for(const [a,b] of [[top,130],[162,bottom]]){
      for(const y of new Set([a,b]))p.line([left,y],[right,y],gold,1.5);
    }
    const callout=(a,b,target,caption)=>{
      p.path('M315 '+a+' H325 L342 '+target+' H450','none',{stroke:gold,'stroke-width':1.5});
      p.line([315,b],[325,b],gold,1.5);p.line([325,a],[325,b],gold,1.5);
      p.text(395,target-9,caption,gold,14);
    };
    callout(130,top,96,t('B · Upper join','B · 上接合面'));
    callout(162,bottom,213,t('C · Lower join','C · 下接合面'));
    p.text(389,150,t('Colour band','变彩层'),pale,15);
    return [[t('Bonded joins','粘合面'),'2'],[t('Drawing','剖面图'),v?t('Exploded','分解图'):t('Assembled','拼合图')]];
  }

  function lines(p,v){
    const x=d=>34+(d-2.692)/.026*412,observation=2.705,tolerance=v*.001;
    const start=observation-tolerance,end=observation+tolerance;
    p.rect(x(start),108,x(end)-x(start),99,teal,{opacity:.14});
    for(const d of [start,end])p.line([x(d),108],[x(d),207],teal,1,{'stroke-dasharray':'3 4'});
    p.line([34,207],[446,207],pale,1.2);
    for(let i=0;i<=26;i++){
      const d=2.692+i/1000;
      p.line([x(d),207],[x(d),207+(i%5===3?10:5)],pale,1);
      if(i%5===3)p.text(x(d),237,d.toFixed(3),pale,14);
    }
    const pyrite=2.7088,marcasite=2.700;
    const matches=d=>abs(d-observation)<=tolerance+1e-8;
    p.line([x(observation),45],[x(observation),207],gold,3);
    p.text(240,36,t('Observed 2.705 Å','实测 2.705 埃'),gold,17);
    for(const [d,label] of [[pyrite,t('Pyrite','黄铁矿')],[marcasite,t('Marcasite','白铁矿')]]){
      const colour=matches(d)?teal:pale;
      p.line([x(d),108],[x(d),207],colour,2.4);
      p.circle(x(d),108,4,colour);
      p.text(x(d),70,label,colour,15);
      p.text(x(d),91,d.toFixed(d===pyrite?4:3),colour,15);
    }
    p.text(240,263,t('Spacing d (Å)','晶面间距 d（埃）'),grey,14);
    return [[t('Trial interval','试设区间'),'±'+tolerance.toFixed(3)+' Å'],[t('Reference lines inside','区间内的参考线'),
      [pyrite,marcasite].filter(matches).length+' / 2']];
  }

  const drawings={cubes,prism,modes,mosaic,opal,lines};
  MA.specimenView=(c,v,prefix='study')=>{
    const p=pad(prefix);
    p.svg.setAttribute('aria-label',c.alt);
    return {node:p.svg,metrics:drawings[c.view](p,v)};
  };
})();

