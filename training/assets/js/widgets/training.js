/* LLM Training Atlas. All estimates are derived from the current controls.
   Only the five Harbour figures use saved data. See harbour/record.py. */
(() => {
  'use strict';
  const D = MA.diagram;
  const {fmt: f, tr, seq, clamp} = D;
  const sum = xs => xs.reduce((a,b) => a+b,0), mean = xs => sum(xs)/xs.length;
  const frac = x => clamp(x,0,1);
  const pc = (x,d=1) => f(x*100,d)+'%';
  const exp = (v,d=2) => v.toExponential(d).replace('e+','e');
  const nfmt = v => Math.abs(v)>0 && (Math.abs(v)<0.0001 || Math.abs(v)>=1e6) ? exp(v) : f(v,4);
  const sig = x => 1/(1+Math.exp(-x));
  const soft = xs => {
    const top = Math.max(...xs), weights = xs.map(a=>Math.exp(a-top)), z=sum(weights);
    return weights.map(v=>v/z);
  };
  // Fixed classroom stream for reproducible shuffle and resampling experiments.
  const random = seed => () => ((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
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
  function row(p,y,heading,items,w=330) {
    const x=450-w, step=w/items.length;
    start(p,15,y+5,heading,p.muted,14);
    items.forEach(([name,c,alpha=0.2],i)=>{
      p.rect(x+step*i+1,y-15,step-2,30,c,3,alpha);
      if (name!==null) p.text(x+step*(i+.5),y+5,name,p.ink,Math.min(15,step/2.5));
    });
  }
  function grid(p,x,y,w,h,m,n,fill,space=1.6) {
    for (let a=0;a<m;a++)for(let b=0;b<n;b++){
      const [c,alpha]=fill(a,b);
      p.rect(x+b*w/n+space/2,y+a*h/m+space/2,Math.max(.1,w/n-space),Math.max(.1,h/m-space),c,1.1,alpha);
    }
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

  // 01 • Design a training run
  D('target',({length:n,pos},p,read)=>{
    const tokens=['BOS','fer','blu','via','S','at','am','P','03','flag','blu','EOS'];
    const ix=i=>22+(i+.5)*436/12;
    start(p,16,24,'Record positions · 0 based|记录位置 · 从 0 开始');
    for(let i=0;i<12;i++){
      p.text(ix(i),51,i+'',i<n?p.ink:p.faint,14);
      p.rect(ix(i)-16,62,32,36,i>=n?p.faint:i<=pos?p.blue:i===pos+1?p.orange:p.faint,4,i>=n?.09:.27);
      if(i<n)p.text(ix(i),85,tokens[i],p.ink,12);
    }
    const ok=pos<n-1;
    if(ok){
      p.path('M'+ix(pos)+' 104v23h36',p.orange,2.4);
      p.arrow(ix(pos+1),127,ix(pos+1),104,p.orange);
    }
    start(p,23,162,'Visible prefix|可见前缀',p.muted);
    end(p,454,162,ok?'Next token|下一词元':'No pair|无有效对',p.muted);
    start(p,23,191,ok?'0 … '+pos:'—',p.blue,18);
    end(p,454,191,ok?(pos+1)+' · '+tokens[pos+1]:'—',p.orange,18);
    read('Training pairs|训练对数',n-1);
    read('Last valid row|末个有效行',n-2);
    read('Selected row|选定行',ok?tr('Scored|计分'):tr('Ignored|忽略'));
  });
  D('baseline',({red,blue,smooth:a},p,read)=>{
    const z=red+blue+3*a, values=[red,blue,0].map(v=>(v+a)/z);
    hist(p,'Three possible flags · smoothed probabilities|三种可能旗色 · 平滑后的概率',
      values.map((v,i)=>[['Red|红','Blue|蓝','Jade|翠绿'][i],v,[p.pink,p.blue,p.green][i],pc(v,2)]),1);
    read('Raw total|原始总数',red+blue);
    read('Adjusted total|调整后总数',f(z));
    read('Jade loss|翠绿损失',f(-Math.log(values[2]),4)+' nat');
  });
  D('holdout',({copies:n,share},p,read)=>{
    const a=share/100, prob=k=>1-(1-a)**(k-1), event=prob(n);
    const plot=chart(p,'Train relative of a held-out row|留出样本在训练集有同族样本的概率','Family size|家族大小',1,10,0,1);
    plot.path(seq(10,i=>[i+1,prob(i+1)]));
    plot.path([[1,0],[10,0]],p.green);
    plot.marker(n); plot.dot(n,event);
    read('Split rows|按行划分',pc(event,2));
    read('Split families|按家族划分','0%');
    read('Family split in two|全族跨集概率',pc(1-a**n-(1-a)**n,2));
  });
  D('pilot',({budget,arms,repeats},p,read)=>{
    const n=arms*repeats;
    start(p,19,25,'Pilot · 75%|试验 · 75%');
    end(p,461,25,'Final · 25%|最终训练 · 25%');
    grid(p,18,42,328,126,arms,repeats,i=>[colours(p)[i],.74],4);
    p.rect(349,44,110,122,p.purple,3,.18);
    p.text(404,110,f(budget/4)+'k',p.ink,17);
    start(p,19,196,tr('Variants × seeds|方案 × 种子')+'   '+arms+' × '+repeats,p.muted);
    read('Trial runs|试验次数',n);
    read('Targets per trial|每次试验目标',Math.floor(750*budget/n));
    read('Trial remainder|试验分配余数',750*budget%n);
    const steps=Math.floor(750*budget/(264*n));
    read('264-target steps per trial|每次试验步数（264 个目标一步）',steps);
    read('Unused after whole steps|按整步计算的总余数',750*budget-264*n*steps);
  });
  D('stop',({patience,delta},p,read)=>{
    const trace=[2.4,2.08,1.95,1.96,1.9,1.88,1.89,1.86,1.865,1.84,1.85,1.86,1.87,1.86,1.89,1.91];
    let best=0,last=trace.length-1;
    for(let i=1;i<trace.length;i++){
      if(trace[best]-trace[i]>delta+1e-12)best=i;
      if(i-best>=patience){last=i;break;}
    }
    const c=chart(p,'Validation loss|验证损失','Check number|检查序号',1,trace.length,1.8,2.45,'nat');
    const points=trace.map((v,i)=>[i+1,v]);
    c.path(points,p.faint); c.path(points.slice(0,last+1));
    c.marker(last+1); c.dot(last+1,trace[last]); c.dot(best+1,trace[best],p.green);
    read('Selected check|选中序号',best+1);
    read('Final check|最后检查',last+1);
    read('Restored loss|恢复损失',f(trace[best],3));
  });

  // 02 • Audit a corpus
  D('ledger',({review,failed,sample},p,read)=>{
    const eligible=1e4*(100-review), good=eligible*(1-failed/100), selected=Math.round(good*sample/100);
    hist(p,'Source ledger · records|来源台账 · 记录数',series(p,[1e6,eligible,good,selected],
      ['Candidate|候选','Cleared|已核准','Passed|通过筛选','Selected|被抽取']).map(([a,b,c])=>[a,b,c,f(b,0)]),1e6);
    read('Under review|待核查',1e6-eligible);
    read('Failed filter|筛选排除',Math.round(eligible-good));
    read('Final share|最终占比',pc(selected/1e6,3));
  });
  D('extract',({minimum,links},p,read)=>{
    const pieces=[['Menu|菜单',18,95,0],['Title|标题',9,0,1],['Lead|导语',34,6,1],['Body|正文',90,10,1],
      ['Quote|引语',24,0,1],['More|推荐',45,85,0],['Footer|页脚',16,40,0]];
    start(p,13,22,'Block|页面块'); end(p,174,22,'Words|词数'); end(p,278,22,'Links|链接'); end(p,459,22,'Decision|决定');
    let yes=0,kept=0,clean=0;
    pieces.forEach(([name,n,l,valid],i)=>{
      const y=49+25*i, ok=n>=minimum && l<=links;
      start(p,13,y,name,p.muted,14); end(p,174,y,n+'',p.ink,14); end(p,278,y,l+'%',p.ink,14);
      p.dot(316,y-5,4,!!valid===ok?p.green:p.orange);
      end(p,459,y,ok?(valid?'Keep|保留':'Noise kept|混入噪声'):(valid?'Text lost|正文丢失':'Drop|排除'),p.ink,14);
      if(valid)yes+=n;
      if(ok){kept+=n;if(valid)clean+=n;}
    });
    read('Kept words|保留词数',kept);
    read('Precision|精确率',kept?pc(clean/kept):'—'); read('Recall|召回率',pc(clean/yes));
  });
  D('duplicate',({width,edits,threshold},p,read)=>{
    const a='the red boat waits at pier two in fog'.split(' '), b=a.slice();
    [1,6,3,8].slice(0,edits).forEach((j,i)=>{b[j]=['tan','six','sits','rain'][i];});
    const bag=arr=>new Set(seq(arr.length-width+1,i=>arr.slice(i,i+width).join(' ')));
    const A=bag(a), B=bag(b), n=Array.from(A).filter(s=>B.has(s)).length, total=new Set([...A,...B]).size;
    for (let j=0;j<2;j++) {
      const y=24+65*j, words=[a,b][j], shingles=[...bag(words)];
      start(p,10,y,j?'B':'A',p.muted);
      words.forEach((word,i)=>p.text(57+47*i,y,word,word===a[i]?p.ink:p.orange,14));
      shingles.forEach((sh,i)=>p.rect(35+47*i,y+8+(i%3)*7,width*47-6,5,A.has(sh)&&B.has(sh)?p.green:p.orange,2,.86));
    }
    p.rect(31,152,418,16,p.faint,4,.4); p.rect(31,152,418*n/total,16,p.green,4,.8);
    p.line(31+4.18*threshold,143,31+4.18*threshold,178,p.ink,2);
    start(p,30,201,'Shared / union|交集 / 并集',p.muted);
    end(p,450,201,n+' / '+total);
    read('Jaccard',f(n/total,4));
    read('Similarity|相似度',pc(n/total));
    read('Review flag|是否复核',n/total>=threshold/100?tr('Yes|是'):tr('No|否'));
  });
  D('filters',({limit,weight},p,read)=>{
    const positive=[96,90,85,80,75,70,60,60,55,50,40,35], noise=[85,65,55,40,35,30,25,10];
    const miss=positive.filter(v=>v<limit).length, bad=noise.filter(v=>v>=limit).length;
    const X=v=>36+4*v;
    [positive,noise].forEach((xs,j)=>{
      const y=74+88*j;
      start(p,16,y-37,j?'Noise|噪声':'Useful|有用内容');
      p.line(36,y,436,y,p.faint,2);
      xs.forEach((v,i)=>p.dot(X(v),y-(xs.indexOf(v)<i?16:0),6,(v>=limit)===!j?p.green:p.orange));
    });
    p.line(X(limit),48,X(limit),181,p.muted,1.5,'4 4');
    start(p,29,203,'0'); p.text(236,203,'Quality score|质量分'); end(p,448,203,'100');
    read('Lost useful|误删有用内容',miss+' / 12');
    read('Retained noise|噪声混入',bad+' / 8');
    read('Cost|总代价',miss*weight+bad);
  });
  D('overlap',({shared,clean,seen},p,read)=>{
    const raw=(shared*seen+(100-shared)*clean)/1e4, h=clean/100;
    hist(p,'Expected accuracy · 100 items|预期准确率 · 100 题',
      [['All items|全部题',raw,p.purple,pc(raw,2)],['Unmatched|未匹配',h,p.green,pc(h)],['Overlap|重叠',seen/100,p.orange,seen+'%']],1);
    read('Unique items|无重叠题数',100-shared);
    read('All items|全体准确率',pc(raw,2));
    read('Gap · points|差距 · 百分点',f((raw-h)*100,2));
  });

  // 03 • Tokenizer engineering
  D('bytes',({sample,budget},p,read)=>{
    const phrase=['bay 港','舟到 pier','cafe\u0301','café'][sample-1];
    const pieces=Array.from(phrase,s=>new TextEncoder().encode(s)), data=new TextEncoder().encode(phrase);
    start(p,18,26,'UTF-8 · '+phrase); end(p,462,26,tr('Budget|预算')+' '+budget+' B',p.muted);
    let n=0, complete=0, used=0;
    pieces.forEach((b,i)=>{
      const x=22+24*n;
      p.rect(x,61,24*b.length-2,42,colours(p)[i%6],4,.2);
      p.text(x+12*b.length-1,87,Array.from(phrase)[i]===' '?'␣':Array.from(phrase)[i],p.ink,15);
      n+=b.length;
      if(n<=budget){complete++;used=n;}
    });
    data.forEach((v,i)=>p.text(33+i*24,135,v.toString(16).padStart(2,'0').toUpperCase(),i<budget?p.ink:p.muted,13));
    p.line(21+24*budget,47,21+24*budget,153,p.orange,2);
    start(p,20,186,used<Math.min(data.length,budget)?'Incomplete code point|截断了码点':'Code point boundary|位于码点边界',p.ink);
    read('Bytes|字节数',data.length);
    read('Code points|码点数',pieces.length);
    read('Complete prefix|完整前缀',complete+' / '+pieces.length);
  });
  D('merges',({rounds,copies},p,read)=>{
    const words=['port','ports','fort','sort'], counts=[2+copies,3,2,1];
    let tokens=words.map(w=>[...w]), last='—', merges=0;
    for(let step=0;step<rounds;step++){
      const pairs=new Map();
      tokens.forEach((list,j)=>list.slice(0,-1).forEach((a,i)=>{
        const key=a+' '+list[i+1]; pairs.set(key,(pairs.get(key)||0)+counts[j]);
      }));
      const best=Array.from(pairs).sort((a,b)=>b[1]-a[1] || (a[0]<b[0]?-1:a[0]>b[0]?1:0))[0];
      if(!best)break;
      merges++;
      last=best[0].replace(' ',' + ');
      tokens=tokens.map(xs=>{
        const out=[];
        for(let i=0;i<xs.length;i++){
          if(xs[i]+' '+xs[i+1]===best[0]){out.push(xs[i]+xs[i+1]);i++;}
          else out.push(xs[i]);
        }
        return out;
      });
    }
    start(p,18,25,'Word counts|单词次数'); end(p,458,25,'Current segmentation|当前切分');
    tokens.forEach((list,i)=>row(p,57+i*40,words[i]+' × '+counts[i],list.map((s,j)=>[s,colours(p)[j]])));
    read('Actual merges|实际合并',merges); read('Last pair|最近合并',last);
    read('Weighted tokens|加权词元数',sum(tokens.map((l,i)=>l.length*counts[i])));
  });
  D('segment',({dock,whole},p,read)=>{
    const paths=[['dockside',whole],['dock + side',dock+3],['do + ck + side',2+2+3],['dock + si + de',dock+2+2],['do + ck + si + de',8]];
    const best=Math.min(...paths.map(x=>x[1]));
    hist(p,'Complete paths · additive costs|完整路径 · 可加代价',
      paths.map(([s,v])=>[s,v,Math.abs(v-best)<1e-8?p.green:p.blue]));
    read('Minimum cost|最低代价',f(best));
    read('Optimal paths|最优路径数',paths.filter(e=>Math.abs(e[1]-best)<1e-8).length);
    read('Best prefix dock|最优前缀 dock',Math.min(dock,4));
  });
  D('fertility',({tokens,nats},p,read)=>{
    const a=80*2/(240*Math.LN2), b=tokens*nats/(240*Math.LN2);
    hist(p,'Same 240 bytes · bits per byte|相同的 240 字节 · 每字节比特数',[['A · 80 × 2',a,p.blue],['B · '+tokens+' × '+f(nats),b,p.orange]]);
    read('B · bytes/token|乙 · 字节/词元',f(240/tokens,3));
    read('B · bits/byte|乙 · 比特/字节',f(b,4));
    read('B · 256-token bytes|乙 · 256 词元字节数','≈ '+f(256*240/tokens,0));
  });
  D('vocab',({size,dim,tie},p,read)=>{
    const count=k=>k*1024*dim*(tie?1:2)/1e6, positions=k=>1e6/(2+0.4*Math.log2(k/4));
    const c=chart(p,'Embedding weights · M|嵌入权重 · 百万个','Vocabulary · Ki|词表规模 · Ki',4,128,0,count(128));
    c.curve(count);c.marker(size);c.dot(size,count(size));
    read('Parameters · M|参数 · 百万',f(count(size),3));
    read('Assumed bytes/token|假定字节/词元',f(1e6/positions(size),3));
    read('Tokens per MB|每 MB 词元数',f(positions(size),0));
  });

  // 04 • Sampling and packing
  D('mixture',({alpha,budget},p,read)=>{
    const a=90**alpha/(90**alpha+10**alpha), big=a*budget, small=budget-big;
    [[90,10],[big,small]].forEach(([x,y],i)=>{
      const h=33+i*91;
      start(p,22,h,i?'Draws · M tokens|抽取量 · 百万词元':'Corpus · M tokens|语料 · 百万词元');
      stack(p,23,h+10,434,23,[[x,p.blue],[y,p.orange]]);
      start(p,23,h+55,'A · '+f(x));end(p,457,h+55,'B · '+f(y));
    });
    read('B share|乙占比',pc(1-a));read('A exposures|甲使用轮数',f(big/90,3)+' ×');
    read('B exposures|乙使用轮数',f(small/10,3)+' ×');
  });
  D('shuffle',({buffer,seed},p,read)=>{
    const rng=random(seed), source=seq(48,i=>Math.floor(i/12)), pool=source.slice(0,buffer);
    let next=buffer;
    const output=seq(48,()=>{
      const j=Math.floor(rng()*pool.length), value=pool[j];
      if(next<source.length)pool[j]=source[next++];
      else pool.splice(j,1);
      return value;
    });
    for(const [i,xs] of [source,output].entries()){
      const y=24+i*100;
      start(p,18,y,i?'After · read across|打乱后 · 逐行读':'Before · four sources|打乱前 · 四个来源');
      grid(p,16,y+10,448,66,2,24,(a,b)=>[colours(p)[xs[a*24+b]],.85]);
    }
    let prev=-1,length=0,run=0,equals=0;
    for(let a of output){if(a===prev){length++;equals++;}else length=1;run=Math.max(run,length);prev=a;}
    read('Same neighbours|同源相邻',equals+' / 47');
    read('Longest run|最长连续段',run);
    read('First six|最前六项',output.slice(0,6).map(v=>'ABCD'[v]).join(''));
  });
  D('packing',({width,sort},p,read)=>{
    const items=[8,5,7,4,6,3,2,9].map((v,i)=>[v,i]), bins=[];
    if(sort)items.sort((a,b)=>b[0]-a[0]);
    for(const [n,id] of items){
      let bin=bins.find(b=>b.length+n<=width);
      if(!bin){bin=[];bins.push(bin);}
      bin.push(...Array(n).fill(id));
    }
    start(p,20,25,'First fit · eight documents|首次适应法 · 八份文档');
    end(p,461,25,tr('Length|块长')+' '+width,p.muted);
    const sw=432/width, sh=158/bins.length;
    bins.forEach((bin,i)=>{
      for(let j=0;j<width;j++){
        const id=bin[j];
        p.rect(24+j*sw,43+sh*i,sw-1.6,sh-4,id==null?p.faint:colours(p)[id%6],2,id==null?.15:.35);
        if(id!==undefined&&id!==bin[j-1])p.text(24+(j+.5)*sw,42+sh*(i+.5)+3,'ABCDEFGH'[id],p.ink,12);
      }
    });
    read('Allocated|分配位置',width*bins.length);
    read('Padding|填充数',width*bins.length-44); read('Valid pairs|有效预测对','36');
  });
  D('segments',({cut,row:r,isolate},p,read)=>{
    const visible=(i,j)=>j<=i&&(!isolate||(i<cut)===(j<cut));
    grid(p,32,18,181,181,12,12,(i,j)=>[visible(i,j)?(j<cut?p.blue:p.orange):p.faint,i===r&&visible(i,j)?1:visible(i,j)?.5:.12]);
    const startY=18+r*181/12;
    p.rect(30,startY-1,185,17,'none',2,1,p.muted,1.5);
    p.arrow(10,startY+7.5,25,startY+7.5);
    start(p,244,44,'Keys →|键 →'); start(p,244,78,'Queries ↓|查询 ↓');
    [[p.blue,'Record A|记录甲'],[p.orange,'Record B|记录乙'],[p.faint,'Masked|已遮蔽']].forEach(([c,name],i)=>{
      p.dot(251,112+34*i,6,c); start(p,270,117+34*i,name,p.muted);
    });
    const n=seq(12,j=>+visible(r,j)).reduce((a,b)=>a+b);
    read('Visible keys|可见键',n);
    read('Across boundary|跨记录键',r>=cut&&!isolate?cut:0);
    read('Last visible|末个可见位置',r);
  });
  D('accumulate',({micro,replicas,steps},p,read)=>{
    const total=micro*steps*replicas;
    start(p,25,24,'One update · replicas ↓ · rounds →|一次更新 · 副本向下 · 轮次向右');
    grid(p,24,42,432,131,replicas,steps,(a,b)=>[colours(p)[a%6],.32+.50*(b+1)/steps],3);
    start(p,26,201,tr('Per cell|每格')+'  '+micro+' × 128');end(p,455,201,'112 / 128 '+tr('scored|计分'));
    read('Sequences|序列数',total);
    read('Capacity|总位置',128*total);
    read('Scored targets|计分目标',112*total);
  });

  // 05 • Decoder mechanics
  D('lookup',({token,first,second},p,read)=>{
    const W=[[1,0],[0,1],[1,1],[-1,0],[.5,-1]], z=W.map(([x,y])=>x*first+y*second);
    hist(p,tr('Row|行')+' '+token+' = ['+W[token].join(', ')+']   ·   '+tr('tied scores|共享分数'),
      z.map((s,i)=>['E'+i+'  ['+W[i].join(', ')+']',s,i===token?p.orange:p.blue]));
    read('Selected score|选中分数',f(z[token],3));
    read('Probability|对应概率',pc(soft(z)[token]));
    read('Weights saved|节省权重数',10);
  });
  D('causal',({row:r,q,divisor},p,read)=>{
    const keys=[1,0,-1,2], values=[2,5,8,1], probs=soft(keys.slice(0,r+1).map(k=>q*k/divisor));
    hist(p,'Attention weights|注意力权重',keys.map((key,i)=>
      ['K'+i+' = '+key+'   V'+i+' = '+values[i],probs[i]||0,p.blue,i>r?tr('Masked|已遮蔽'):pc(probs[i],2)]),1);
    read('Mix of values|值的加权和',f(sum(probs.map((a,j)=>a*values[j])),5));
    read('Sum of weights|权重和',f(sum(probs)));
    read('Visible keys|可见键',probs.length);
  });
  D('rotate',({start:k,gap,step},p,read)=>{
    const theta=step*Math.PI/180;
    p.dot(121,111,82,'none',p.faint,1.5);p.line(29,111,213,111,p.faint,1);p.line(121,20,121,201,p.faint,1);
    for(const [pos,c,r] of [[k,p.blue,80],[k+gap,p.orange,68]]){
      p.arrow(121,111,121+r*Math.cos(theta*pos),111-r*Math.sin(theta*pos),c,3);
    }
    start(p,245,55,'k · '+k,p.blue,18);start(p,245,90,'q · '+(k+gap),p.orange,18);
    start(p,245,140,tr('Relative phase|相对相位')+' '+gap*step+'°');
    start(p,245,177,'cos Δ = '+f(Math.cos(gap*theta),4));
    read('Key angle|键转角',(k*step)%360+'°');
    read('Query angle|查询转角',((k+gap)*step)%360+'°');
    read('Dot product|点积',f(Math.cos(gap*theta),5));
  });
  D('heads',({exponent,width},p,read)=>{
    const kv=2**exponent, d=8*width, group=8/kv;
    start(p,18,23,'Queries|查询头');
    for(let j=0;j<8;j++){
      const x=47+55*j, index=Math.floor(j/group), x2=20+440*(index+.5)/kv;
      p.line(x,68,x2,140,colours(p)[index%6],2);
      p.rect(x-23,35,46,32,p.blue,4,.2);
      p.text(x,56,'Q'+j,p.ink,14);
    }
    for(let i=0;i<kv;i++){
      const x=20+440*(i+.5)/kv;
      p.rect(x-24,140,48,32,colours(p)[i%6],4,.25);
      p.text(x,161,'KV'+i,p.ink,14);
    }
    start(p,18,202,'Shared key and value pairs|共享键值头对');end(p,460,202,'d = '+d);
    read('KV pairs|键值头对数',kv);
    read('K + V weights|键值权重数',2*d*kv*width);
    read('K + V saving|键值节省',pc(1-kv/8));
  });
  D('block',({gain,branch,hidden},p,read)=>{
    const x=[-2,-1,1,2].map(a=>a*gain), rms=Math.sqrt(mean(x.map(a=>a*a))+1e-5);
    const b=x.map(a=>a/rms*branch), y=x.map((a,i)=>a+b[i]);
    for (const [j,arr] of [x,b,y].entries()){
      row(p,38+j*63,['Input|输入','Branch|分支','Sum|求和'][j],arr.map(v=>[f(v,2),v<0?p.orange:p.blue,.12+Math.abs(v)*.035]));
    }
    start(p,16,208,'FFN   256 → '+hidden+' → 256 · '+tr('gated|门控'),p.muted);
    read('RMS with ε|含 ε 的均方根',f(rms,5));
    read('Gated weights|门控网络权重',3*256*hidden);
    read('Plain weights|普通网络权重',2*256*hidden);
  });

  // 06 • Loss and gradients
  D('logsum',({score,other,offset},p,read)=>{
    const scores=[score+offset,other+offset,offset], probs=soft(scores);
    hist(p,'Shifted logits → probabilities|平移分数 → 概率',scores.map((s,i)=>[(i?'B'+i:'A')+' · '+f(s),probs[i],colours(p)[i],pc(probs[i],3)]),1);
    read('Loss · nat|损失 · 纳特',f(-Math.log(probs[0]),6));
    read('Maximum|最大值',f(Math.max(...scores)));
    const direct=sum(scores.map(s=>Math.exp(s)));
    read('Naive sum|直接求指数和',!Number.isFinite(direct)?tr('Overflow|溢出'):direct===0?tr('Underflow|下溢'):nfmt(direct));
  });
  D('maskloss',({prefix,pad},p,read)=>{
    const xs=[2,1,1,2,3,1,2,1,2,4,1,1,3,2,1,2];
    const keep=i=>i>=prefix&&i<16-pad;
    const n=16-prefix-pad,total=sum(xs.filter((_,i)=>keep(i)));
    start(p,17,26,'Per-target loss · nat|每个目标的损失 · 纳特');
    xs.forEach((a,i)=>{
      const x=26+28*i,c=i<prefix?p.orange:keep(i)?p.blue:p.faint;
      p.rect(x-10,156-25*a,20,25*a,c,2,keep(i)?.87:.33);
      p.text(x,146-25*a,''+a,p.ink,13);p.text(x,176,''+i,p.muted,12);
    });
    start(p,16,207,'Prefix|前缀',p.orange);p.text(240,207,'Scored|计分',p.blue);end(p,464,207,'Padding|填充',p.muted);
    read('Targets|目标数',n);read('Divide by targets|除以有效目标',f(total/n,4));read('Divide by 16|除以 16',f(total/16,4));
  });
  D('backward',({score,smoothing},p,read)=>{
    const probs=soft([score,1,0]), target=[1-2*smoothing/3,smoothing/3,smoothing/3];
    const g=probs.map((v,i)=>v-target[i]);
    hist(p,'Logit gradients · p − y|分数梯度 · p − y',g.map((v,i)=>[['A · target|甲 · 目标','B','C'][i],v,v<0?p.orange:p.blue]));
    read('p(A)',f(probs[0],5));read('y(A)',f(target[0],5));read('Gradient sum|梯度和',f(sum(g),8));
  });
  D('gradcheck',({weight:w,power},p,read)=>{
    const loss=x=>Math.log1p(Math.exp(-x)), analytic=sig(w)-1;
    const numeric=n=>{const h=10**(-n);return (loss(w+h)-loss(w-h))/(2*h);};
    const err=n=>Math.abs(numeric(n)-analytic);
    const logerr=n=>Math.log10(Math.max(1e-16,err(n)));
    const c=chart(p,'log₁₀ '+tr('absolute error|绝对误差'),'−log₁₀ h',0,16,-16,1);
    c.path(seq(17,i=>[i,logerr(i)]));c.marker(power);c.dot(power,logerr(power));
    read('Analytic|解析梯度',f(analytic,7));
    read('Numerical|数值梯度',f(numeric(power),7));
    read('Absolute error|绝对误差',exp(err(power),3));
  });
  D('reduce',({count:n,loss},p,read)=>{
    const avg=(1+loss)/2, pooled=(32+n*loss)/(32+n);
    hist(p,'Loss · nat per target|每个目标的损失 · 纳特',series(p,[1,loss,avg,pooled],['A · 32','B · '+n,'Mean of means|均值的平均','Pooled|合并计算']));
    read('All targets|目标总数',32+n);
    read('B weight|乙权重',pc(n/(n+32)));
    read('Mean bias|均值偏差',f(avg-pooled,5));
  });

  // 07 • Optimiser dynamics
  D('descent',({rate,curvature:k,steps},p,read)=>{
    const a=1-rate,b=1-k*rate;
    const xy=seq(steps+1,i=>[a**i,b**i]), mag=Math.max(1,Math.abs(b)**steps);
    const c=chart(p,'Steep component y|陡方向分量 y','Slow component x|缓方向分量 x',0,1,-mag,mag);
    c.path(xy);xy.forEach(([x,y])=>c.dot(x,y,p.blue,3.5));
    const [x,y]=xy.at(-1);c.dot(x,y);
    read('Steep multiplier|陡方向倍率',f(b,3));
    read('Final objective|最终目标值',nfmt((x*x+k*y*y)/2));
    read('Stability limit|稳定上界',f(2/k,5));
  });
  D('moment',({beta,turn,amplitude},p,read)=>{
    let m=0,v=0;
    const history=seq(16,i=>{
      const step=i+1,g=step<turn?1:-amplitude;
      m=beta*m+(1-beta)*g;
      v=.99*v+.01*g*g;
      return [step,g,m/(1-beta**step),v/(1-.99**step)];
    });
    const c=chart(p,'Gradient · first moment|梯度 · 一阶矩','Update|更新',1,16,-amplitude,1);
    c.path(history.map(([s,g])=>[s,g]),p.orange);
    c.path(history.map(([s,g,u])=>[s,u]));c.marker(turn);
    const [,,u,z]=history[turn-1];
    c.dot(turn,u,p.green);
    read('At turn · m̂|变号时一阶矩',f(u,5));read('At turn · v̂|变号时二阶矩',f(z,5));
    read('m̂ / √v̂',f(u/Math.sqrt(z),5));
  });
  D('decay',({rate,lambda,scale},p,read)=>{
    const d=1-rate*lambda, c=1-rate*lambda/scale;
    const g=chart(p,'Weight · no task gradient|权重 · 无任务梯度','Updates|更新次数',0,100,0,1);
    g.path(seq(101,t=>[t,d**t]));g.path(seq(101,t=>[t,c**t]),p.orange);
    read('Decoupled · 100|解耦 · 100 步',f(d**100,6));
    read('Scaled penalty|缩放惩罚',f(c**100,6));
    read('Fixed divisor|固定除数',scale);
  });
  D('warmup',({warm,floor,step},p,read)=>{
    const a=floor/100, schedule=t=>t<=warm?t/warm:a+(1-a)*(.5+.5*Math.cos(Math.PI*(t-warm)/(100-warm)));
    const c=chart(p,'Rate / peak rate|学习率 / 峰值','Update|更新',0,100,0,1);
    c.curve(schedule,p.blue,101);c.marker(step);c.dot(step,schedule(step));
    read('Rate fraction|学习率比例',pc(schedule(step),2));
    read('Peak at|峰值步数',warm);
    read('Next fraction|下一步比例',step===100?'—':pc(schedule(step+1),2));
  });
  D('clip',({x,y,max:r},p,read)=>{
    const norm=Math.hypot(x,y), a=norm?Math.min(1,r/norm):1, u=clamp(x,-r,r),v=clamp(y,-r,r);
    const xy=(a,b)=>[123+11*a,110-11*b];
    p.line(23,110,223,110,p.faint);p.line(123,10,123,210,p.faint);
    p.rect(123-11*r,110-11*r,22*r,22*r,'none',0,1,p.orange,1.5);
    p.dot(123,110,11*r,'none',p.blue,1.5);
    for(const [i,[X,Y,c,name]] of [[x,y,p.muted,'Raw|原始'],[u,v,p.orange,'By component|逐分量'],[x*a,y*a,p.blue,'By norm|按范数']].entries()){
      p.arrow(123,110,...xy(X,Y),c,2.8);
      start(p,251,49+56*i,name,c);start(p,251,72+56*i,'('+f(X)+', '+f(Y)+')');
    }
    read('Raw norm|原始范数',f(norm,4));read('Norm multiplier|范数缩放',f(a,4));read('Component norm|逐分量后范数',f(Math.hypot(u,v),4));
  });

  // 08 • Precision and stability
  function nearestEven(x) {
    const a=Math.floor(x), r=x-a;
    return r===.5 ? a+(a%2) : Math.round(x);
  }
  function rounded(x,bits) {
    if(!x) return 0;
    const step=2**(Math.floor(Math.log2(Math.abs(x)))-bits);
    return Math.sign(x)*nearestEven(Math.abs(x)/step)*step;
  }
  D('spacing',({bits,power,amount},p,read)=>{
    const startVal=2**power, unit=2**(power-bits), shift=amount/1000*startVal;
    const exact=shift/unit, result=nearestEven(exact), origin=Math.max(0,result-2);
    const X=u=>44+98*(u-origin);
    start(p,21,28,'Representable increments in ULPs|可表示的增量 · 以 ULP 为单位');
    p.line(36,117,444,117,p.faint,2);
    for(let j=origin;j<=origin+4;j++){
      p.line(X(j),102,X(j),132,p.muted,2);
      p.text(X(j),158,'+'+j,p.muted,15);
    }
    p.arrow(X(exact),55,X(exact),99,p.orange,3);
    p.dot(X(result),117,7,p.blue);
    start(p,18,199,tr('Requested|请求')+' '+f(exact,3),p.orange);
    end(p,461,199,tr('Stored|存入')+' '+result,p.blue);
    read('Initial weight|初始权重',nfmt(startVal));
    read('Spacing|间距',exp(unit,3));
    read('Actual increment|实际增量',result===0?'0':exp(result*unit,3));
  });
  D('lossscale',({power,small,large},p,read)=>{
    const low=small+power, high=Math.log2(large)+power;
    const X=a=>26+(a+36)/64*428;
    start(p,20,23,'binary16 · log₂ magnitude|binary16 · 幅值的二进制对数');
    p.rect(X(-24),57,X(-14)-X(-24),99,p.amber,1,.22);
    p.rect(X(-14),57,X(16)-X(-14),99,p.green,1,.19);
    for (const v of [-36,-24,-14,0,16,28]){
      p.line(X(v),50,X(v),165,p.faint,1);
      p.text(X(v),181,''+v,p.muted,14);
    }
    for(const [a,c,y] of [[low,p.blue,84],[high,p.orange,130]]){
      p.line(X(a-power),y,X(a),y,c,2.5);p.dot(X(a),y,6,c);p.dot(X(a-power),y,3,c);
    }
    const tooBig=large*2**power>65504;
    start(p,20,207,'Small gradient|小梯度',p.blue);end(p,460,207,'Large gradient|大梯度',p.orange);
    read('Scaled small|缩放后小值',low<-24?'0':low<-14?tr('Subnormal|次正规数'):tr('Normal|正规数'));
    read('Scaled maximum|缩放后最大值',tooBig?tr('Overflow|溢出'):f(large*2**power,0));
    read('Update|更新',tooBig?tr('Skip|跳过'):tr('Check finite|检查有限性'));
  });
  D('sum',({power,count,bits},p,read)=>{
    const inc=2**power;
    let a=1,b=0;
    const one=[[0,1]],two=[[0,1]];
    for(let i=1;i<=count;i++){
      a=rounded(a+inc,bits); b=rounded(b+inc,bits);
      one.push([i,a]); two.push([i,rounded(1+b,bits)]);
    }
    const exact=1+inc*count, upper=Math.max(a,exact,rounded(1+b,bits));
    const c=chart(p,'Running sum|运行和','Additions|加法次数',0,count,1,upper);
    c.path([[0,1],[count,exact]],p.muted,1.5);
    c.path(one);c.path(two,p.orange,2);
    read('Large first|大数在前',f(a,7));
    read('Small first|小数在前',f(rounded(1+b,bits),7));
    read('Exact|精确值',f(exact,7));
  });
  D('online',({cut,shift},p,read)=>{
    const scores=[1,2,0,-1,3,-2,1,0].map((v,i)=>v+(i>=cut?shift:0));
    const a=Math.max(...scores.slice(0,cut)),b=Math.max(...scores.slice(cut)), m=Math.max(a,b);
    const zs=scores.map(s=>Math.exp(s-m)), z=sum(zs);
    row(p,37,'Logits|分数',scores.map((x,i)=>[f(x,1),i<cut?p.blue:p.orange]),365);
    const x=85+365*cut/8;
    p.line(x,13,x,145,p.muted,1,'3 3');
    const pp=zs.map(x=>x/z);
    pp.forEach((v,i)=>p.rect(91+365*i/8,147-v*81,34,v*81,i<cut?p.blue:p.orange,2,.8));
    start(p,16,147,'p');
    p.line(85,147,450,147,p.faint,1);
    start(p,18,189,tr('Old scale|旧块缩放')+'  '+nfmt(Math.exp(a-m)),p.blue);
    end(p,461,189,tr('New scale|新块缩放')+'  '+nfmt(Math.exp(b-m)),p.orange);
    read('Global max|全局最大值',m);read('Shifted sum|平移后总和',f(z,5));read('Mass in tile 1|首块概率',pc(sum(pp.slice(0,cut)),3));
  });
  D('spike',({at,size,mode},p,read)=>{
    const trace=seq(32,i=>[i+1,2-.02*i+.04*Math.sin(2*i)+size*(i+1===at||mode&&i+1>at?1:0)]);
    const c=chart(p,'Training loss|训练损失','Update|更新',1,32,1,6);c.path(trace);c.marker(at);
    c.dot(at,trace[at-1][1]);
    const avg=a=>mean(a.map(x=>x[1]));
    read('Before · 5 steps|前 5 步',f(avg(trace.slice(at-6,at-1)),3));
    read('Event|事件步',f(trace[at-1][1],3));
    read('After · 5 steps|后 5 步',f(avg(trace.slice(at,at+5)),3));
  });

  // 09 • Resource budgets
  D('parameters',({dim:d,layers:L,vocab},p,read)=>{
    const a=vocab*1024*d,b=L*4*d*d,c=L*3*d*(3*d),n=(2*L+1)*d;
    hist(p,'Trainable weights · millions|可训练权重 · 百万个',series(p,[a,b,c,n].map(v=>v/1e6),
      ['Shared table|共享表','Attention|注意力','Gated FFN|门控前馈','RMS gains|归一化增益']));
    read('Total · M|总计 · 百万',f((a+b+c+n)/1e6,4));
    read('FFN width|前馈宽度',3*d);
    read('Embedding share|嵌入占比',pc(a/(a+b+c+n)));
  });
  D('memory',({params,active,capacity},p,read)=>{
    const model=16*params*1e6/2**30, total=model+active+2;
    hist(p,'Device ledger · GiB|设备账目 · GiB',series(p,[model,active,2,total,capacity],
      ['Model state|模型状态','Activations|激活值','Other buffers|其他缓冲','Planned peak|计划峰值','Capacity|容量']));
    read('Per weight|每权重','16 B');
    read('Headroom|余量',f(capacity-total,3)+' GiB');
    read('Fits estimate|按估算能否容纳',total<=capacity?tr('Yes|能'):tr('No|不能'));
  });
  D('flops',({dim:d,length:n,layers:L},p,read)=>{
    const dense=72*L*d*d, attention=12*L*n*d;
    hist(p,'Forward + backward · GFLOP/token|前向与反向 · 每词元十亿次运算',
      series(p,[dense,attention,dense+attention].map(v=>v/1e9),['Projections|投影','Attention pairs|注意力配对','Combined|合计']));
    read('Dense weights|稠密权重',f(dense/6/1e6,2)+' M');
    read('Extra / dense|额外与稠密比',pc(attention/dense));
    read('Per sequence|每序列',f((dense+attention)*n/1e12,3)+' TFLOP');
  });
  D('scaling',({budget,data,ratio},p,read)=>{
    const obj=x=>1/Math.sqrt(x)+data*Math.sqrt(x/budget);
    const opt=Math.sqrt(budget)/data, xmax=Math.max(16,opt);
    const c=chart(p,'Reducible loss|可降低的损失','Model scale|模型规模',.25,xmax,0,Math.max(obj(.25),obj(xmax))*1.05);
    c.curve(obj);c.dot(opt,obj(opt),p.green,6);c.dot(ratio,obj(ratio));
    read('Best model scale|最优模型倍数',f(opt,3));
    read('Chosen data scale|所选数据倍数',f(budget/ratio,3));
    read('Excess loss|额外损失',f(obj(ratio)-obj(opt),5));
  });
  D('throughput',({time,pause,workers},p,read)=>{
    const train=time/10, elapsed=train+pause, rate=workers*2048*100/elapsed;
    start(p,20,25,'100 updates · 2,048 targets per device|100 步 · 每设备每步 2,048 个目标');
    stack(p,22,46,436,31,[[train,p.blue],[pause,p.orange]]);
    start(p,22,103,tr('Train|训练')+' '+f(train)+' s',p.blue);
    end(p,456,103,tr('Pause|暂停')+' '+pause+' s',p.orange);
    const base=workers*204800/train;
    p.rect(22,133,436,21,p.faint,3,.25);p.rect(22,133,436*rate/base,21,p.green,3,.85);
    start(p,21,185,'Useful time fraction|有效时间比例');end(p,460,185,pc(rate/base));
    read('Raw targets/s|原始目标/秒',f(base,0));
    read('Sustained /s|持续目标/秒',f(rate,0));
    read('10M targets|千万个目标','≈ '+f(1e7/rate/3600,3)+' h');
  });

  // 10 • Parallel layouts
  D('ring',({workers:n,size,rate},p,read)=>{
    const xy=(i,r)=>[120+r*Math.sin(i*2*Math.PI/n),110-r*Math.cos(i*2*Math.PI/n)];
    for(let i=0;i<n;i++){
      const [ax,ay]=xy(i,82),[bx,by]=xy(i+1,82),t=18/Math.hypot(bx-ax,by-ay);
      if(n===2){const sign=i===0?1:-1;p.arrow(ax+sign*7,ay+sign*17,bx+sign*7,by-sign*17,p.blue);}
      else p.arrow(ax+(bx-ax)*t,ay+(by-ay)*t,bx+(ax-bx)*t,by+(ay-by)*t,p.blue,2);
      p.dot(ax,ay,15,colours(p)[i%6],'none',1,.24);
      p.text(ax,ay+5,''+i,p.ink,14);
    }
    start(p,244,49,'Reduce-scatter|归约分散');
    start(p,244,80,(n-1)+' × '+f(size/n,3)+' MB',p.blue);
    start(p,244,133,'All-gather|全收集');start(p,244,164,(n-1)+' × '+f(size/n,3)+' MB',p.orange);
    const sent=2*(n-1)*size/n;
    read('Chunks sent|发送块数',2*(n-1));
    read('Sent per worker|每进程发送',f(sent,4)+' MB');
    read('Link floor|传输下界',f(sent/rate,4)+' ms');
  });
  D('shard',({workers:n,stage,size},p,read)=>{
    const parts=[12,2,2].map((a,i)=>a*size/(stage>i?n:1));
    hist(p,'Per worker · decimal GB|每进程 · 十进制 GB',
      series(p,parts,['Adam + master|矩与主副本','Gradient|梯度','Weights|权重']),12*size);
    read('Local state|本地状态',f(sum(parts),4)+' GB');
    read('All workers|所有进程',f(n*sum(parts),3)+' GB');
    read('Local saving|本地节省',pc(1-sum(parts)/(16*size)));
  });
  D('tensor',({power,tokens,mode},p,read)=>{
    const n=2**power;
    for(const [j,label] of ['X','W','Y'].entries()){
      const x=19+j*160;
      p.text(x+61,29,label,p.ink,17);
      const split=mode?j<2:j>0, vertical=!mode||j===0;
      const part=split?n:1;
      grid(p,x,50,122,108,vertical?1:part,vertical?part:1,(a,b)=>[split?colours(p)[(a+b)%6]:p.faint,split?.7:.3],2);
      p.text(x+61,190,j===1?'512 × 1,024':tokens+' × '+(j?'1,024':'512'),p.muted,14);
      if(j<2)p.text(x+141,113,j?'=':'×');
    }
    read('Local W|本地权重数',512*1024/n);
    read('Partial Y per worker|每进程输出元素',tokens*1024/(mode?1:n));
    read('Combine Y|合并输出',n===1?tr('Local|本地'):mode?tr('Sum|求和'):tr('Concatenate|拼接'));
  });
  D('pipeline',({stages:s,batches:m},p,read)=>{
    const time=m+s-1;
    start(p,19,25,'Forward pipeline · equal slots|前向流水线 · 等时槽');
    grid(p,38,42,425,136,s,time,(a,b)=>b<a||b-a>=m?[p.faint,.26]:[colours(p)[(b-a)%6],.83],2);
    seq(s,i=>end(p,30,42+136*(i+.5)/s+4,''+(i+1),p.muted,13));
    start(p,38,203,'1');p.text(248,203,'Time slots|时间槽');end(p,462,203,''+time);
    read('Busy slots|忙碌槽位',m*s);
    read('Idle slots|空闲槽位',s*(s-1));
    read('Utilisation|利用率',pc(m/time));
  });
  D('expert',({hot,capacity},p,read)=>{
    const counts=[hot,...seq(3,i=>Math.floor((64-hot+2-i)/3))];
    const usable=sum(counts.map(n=>Math.min(n,capacity)));
    const X=v=>58+v*7.1;
    start(p,18,23,'64 tokens · first choice only|64 个词元 · 仅用第一选择');
    counts.forEach((n,i)=>{
      const y=52+i*41;
      start(p,16,y+5,'E'+i);
      p.rect(X(0),y-10,capacity*7.1,20,p.faint,2,.4);
      p.rect(X(0),y-10,Math.min(n,capacity)*7.1,20,p.blue,2,.85);
      if(n>capacity)p.rect(X(capacity),y-10,(n-capacity)*7.1,20,p.orange,2,.85);
      end(p,464,y+5,''+n);
    });
    p.line(X(capacity),34,X(capacity),198,p.muted,1.3,'3 3');
    read('Accepted|接收',usable);read('Overflow|溢出',64-usable);read('Unused slots|空闲槽位',4*capacity-usable);
  });

  // 11 • Recovery
  D('snapshot',({step,lag,data},p,read)=>{
    const rows=[step,step-lag,step,step+data];
    const labels=['Weights|权重','Moments|优化器矩','Schedule|学习率计划','Read cursor|读取指针'];
    const X=v=>145+284*v/(step+data);
    rows.forEach((v,i)=>{
      const y=42+i*44;
      start(p,15,y+5,labels[i],p.muted);p.line(X(0),y,X(step+data),y,p.faint,2);
      p.dot(X(v),y,7,v===step?p.blue:p.orange);
      end(p,466,y+5,''+v);
    });
    p.line(X(step),20,X(step),198,p.muted,1.6,'3 4');
    read('State matches|状态同步',lag?tr('No|否'):tr('Yes|是'));
    read('Pending batches|预读未用',data);
    read('Consume cursor|消费指针',step);
  });
  D('replay',({cursor,ahead,workers},p,read)=>{
    start(p,21,24,'Global row IDs · 0–47|全局行号 · 0–47');
    const next=cursor+ahead;
    seq(48,i=>{
      const x=30+i%12*38,y=57+Math.floor(i/12)*36;
      p.rect(x-15,y-14,30,28,i<cursor?p.faint:i<next?p.orange:p.blue,3,i<cursor?.2:.32);
      p.text(x,y+4,''+i,p.ink,13);
    });
    start(p,17,205,'Resume workers at|各进程恢复位置');
    end(p,462,205,seq(workers,i=>cursor+i).join(' / '));
    read('Next global ID|下一全局行号',cursor);
    read('Loader read to|预读指针',next);read('At risk of skipping|可能跳过',ahead);
  });
  D('interval',({cost,hours,minutes},p,read)=>{
    const uptime=3600*hours;
    const overhead=m=>cost/(60*m)+60*m/(2*uptime);
    const optimum=Math.sqrt(2*cost*uptime)/60;
    const endm=Math.max(90,Math.ceil(optimum)), startm=Math.min(2,Math.floor(optimum*2)/2);
    const c=chart(p,'Approximate time lost · %|估计损失时间 · %','Interval · min|间隔 · 分钟',startm,endm,0,
      Math.max(overhead(startm),overhead(endm))*102);
    c.curve(m=>100*overhead(m));c.dot(optimum,100*overhead(optimum),p.green,6);c.dot(minutes,100*overhead(minutes));
    read('Model optimum|模型最优',f(optimum,2)+' min');read('Saving|保存成本',pc(cost/(60*minutes),2));
    read('Rework|返工成本',pc(minutes*30/uptime,2));
  });
  D('stalls',({worker,delay,overlap},p,read)=>{
    const exposed=60-overlap;
    const totals=[];
    start(p,15,22,'Input|输入',p.orange);p.text(235,22,'Compute|计算',p.blue);end(p,462,22,'Communication|通信',p.green);
    for(let i=0;i<6;i++){
      const wait=10+(i===worker?delay:0), duration=wait+100+exposed,y=49+i*29;
      const x=52;
      start(p,12,y+5,'W'+i,p.muted,14);
      stack(p,x,y-9,duration,18,[[wait,p.orange],[100,p.blue],[exposed,p.green]]);
      end(p,463,y+5,duration+' ms',p.ink,14);
      totals.push(duration);
    }
    const max=Math.max(...totals);
    read('Step time|步时',max+' ms');
    read('Mean worker|平均',f(mean(totals),2)+' ms');
    read('Total idle|总等待',f(6*max-sum(totals),0)+' ms');
  });
  D('drift',({step,mode,tolerance},p,read)=>{
    const diff=i=>i<step?0:(mode?.01:1e-8)*2**(i-step);
    const c=chart(p,'log₁₀ absolute difference|绝对差的常用对数','Update|更新',1,20,-10,4);
    c.path(seq(20,i=>[i+1,Math.log10(Math.max(1e-10,diff(i+1)))]));
    c.path([[1,tolerance],[20,tolerance]],p.orange);
    c.marker(step);
    const first=seq(20,i=>i+1).find(i=>diff(i)>10**tolerance*(1+1e-12));
    read('First ID change|首次行号变化',mode?step:'—');
    read('First numeric gap|首次数值变化',step);
    read('Above tolerance|首次超差',first??'—');
  });

  // 12 • Adapting the model
  D('sft',({user,reply,whole},p,read)=>{
    const n=user+reply+2, colour=i=>i===0||i===user+1?p.purple:i<=user?p.orange:p.green;
    start(p,22,28,'Two role markers · input and answer|两个角色标记 · 输入和回答');
    for(let i=0;i<n;i++){
      const x=22+436*i/n;
      p.rect(x,49,436/n-1.5,32,colour(i),2,.85);
      if(i>0)p.rect(x,113,436/n-1.5,32,whole||i>user+1?p.blue:p.faint,2,whole||i>user+1?.8:.3);
    }
    start(p,22,175,'Blue · receives loss|蓝色 · 计入损失',p.blue);
    end(p,457,175,'Position 0 · no prefix|位置 0 · 无前缀',p.muted);
    read('Sequence length|序列长度',n);
    read('Scored|计分目标',whole?n-1:reply);
    read('Answer share|回答占比',pc(reply/(whole?n-1:reply),2));
  });
  D('rehearsal',({share,steps},p,read)=>{
    const s=share/100;
    // Two illustrative response curves. No claim about a measured model.
    const fresh=t=>2-.9*(1-Math.exp(-t*(1-s)/250)), old=t=>1+.6*(1-s)**2*t/1000;
    const c=chart(p,'Illustrative loss|示例损失','Updates|更新',0,1000,1,2);
    c.curve(fresh);c.curve(old,p.orange);c.marker(steps);
    c.dot(steps,fresh(steps),p.blue);c.dot(steps,old(steps));
    read('New domain|新领域',f(fresh(steps),4));
    read('Old domain|旧领域',f(old(steps),4));
    read('Old loss rise|旧损失增量',f(old(steps)-1,4));
  });
  D('lora',({input:i,output:o,rank:r},p,read)=>{
    const a=38+o/2048*86,b=38+i/2048*85,w=6+r/5;
    const mark=(x,h,v,c,label)=>{
      p.rect(x-h/2,103-v/2,h,v,c,3,.32,c,1.5);p.text(x,195,label,p.ink,14);
    };
    mark(87,b,a,p.blue,o+' × '+i);
    p.text(186,107,'=');mark(242,w,a,p.green,o+' × '+r);
    p.text(303,107,'×');mark(387,b,w,p.orange,r+' × '+i);
    start(p,19,21,'Update ΔW|更新 ΔW');end(p,462,21,'B × A');
    read('Dense|稠密',o*i);read('Factors|因子',r*(i+o));
    read('Trainable fraction|参数比例',pc(r*(i+o)/(i*o),2));
  });
  D('quant',({size,power,adapter},p,read)=>{
    const n=size*1e9, group=2**power;
    const codes=n/2,meta=4*Math.ceil(n/group),extra=adapter*1e6*16;
    hist(p,'Persistent bytes · GB|常驻字节 · GB',series(p,[codes,meta,extra].map(x=>x/1e9),
      ['4-bit codes|四位编码','Block scales|分块缩放','Adapter state|适配器状态']));
    read('Block size|块大小',group);
    read('Bits/base weight|每底座权重位数',f(4+8*meta/n,4));
    read('Total|合计',f((codes+meta+extra)/1e9,4)+' GB');
  });
  D('distil',({temperature:T,margin,mix},p,read)=>{
    const teacher=soft([margin,0,-1].map(x=>x/T)),student=soft([0,1,-1].map(x=>x/T));
    const a=mix/100,hard=soft([0,1,-1]);
    const grad=student.map((v,i)=>a*T*(v-teacher[i])+(1-a)*(hard[i]-(i===0?1:0)));
    [teacher,student,grad].forEach((arr,i)=>row(p,43+i*67,['Teacher|教师','Student|学生','Gradient|梯度'][i],
      arr.map(v=>[i===2?f(v,4):pc(v),v<0?p.orange:colours(p)[i]])));
    read('Soft target A|软目标 A',pc(teacher[0],2));
    read('Hard loss share|硬损失占比',pc(1-a));
    read('dL / dz₁',f(grad[0],5));
  });

  // 13 • Preference pairs
  D('pairs',({first,second,ties},p,read)=>{
    const rows=[[first,20-first,0],[second,20-second,0],[first+second,40-first-second,ties]];
    rows.forEach((parts,i)=>{
      const y=26+i*66;
      start(p,25,y,['A shown first|先看甲','A shown second|后看甲','Combined|合并'][i]);
      stack(p,25,y+9,430,21,parts.map((x,k)=>[x,[p.blue,p.orange,p.faint][k]]));
      end(p,455,y,'A / B / '+tr('ties|平')+'   '+parts.join(' / '),p.muted,14);
    });
    read('A decisive wins|非平局甲胜率',pc((first+second)/40));
    read('Order gap · points|顺序差 · 百分点',(first-second)*5);
    read('A half-tie score|平分计甲',pc((first+second+ties/2)/(40+ties),2));
  });
  D('reward',({wins,difference:d,offset},p,read)=>{
    const q=wins/20;
    const loss=x=>Math.log1p(Math.exp(x))-q*x;
    const g=chart(p,'Mean pair loss · nat|平均配对损失 · 纳特','Score difference|分差',-5,5,0,5.1);
    g.curve(loss);g.dot(d,loss(d));
    if(q>0&&q<1){const opt=Math.log(q/(1-q));g.dot(opt,loss(opt),p.green,4);}
    read('Scores A / B|甲乙得分',f(offset+d)+' / '+f(offset));
    read('P(A)',pc(sig(d),2));
    read('Best finite gap|最佳有限分差',q>0&&q<1?f(Math.log(q/(1-q)),4):tr('None|无'));
  });
  D('kl',({base,reward,beta},p,read)=>{
    const ref=base/100, kl=x=>(x>0?x*Math.log(x/ref):0)+(x<1?(1-x)*Math.log((1-x)/(1-ref)):0);
    const val=x=>reward*x-beta*kl(x);
    const opt=sig(Math.log(ref/(1-ref))+reward/beta);
    const g=chart(p,'Regularised objective|正则化目标','Action A share|动作甲概率',0,1,Math.min(val(0),val(1)),val(opt)+.05);
    g.curve(val);g.marker(ref);g.dot(opt,val(opt),p.green,6);
    read('Optimum P(A)|最优甲概率',pc(opt,3));
    read('KL · nat',f(kl(opt),4));
    read('Objective|目标值',f(val(opt),5));
  });
  D('dpo',({policy,base,beta},p,read)=>{
    const loss=t=>Math.log1p(Math.exp(-beta*(t-base)));
    const g=chart(p,'DPO · loss|DPO · 损失','Policy log ratio|策略对数比',-6,6,0,loss(-6)*1.04);
    g.curve(loss);g.marker(base);g.dot(policy,loss(policy));
    read('Scaled margin|缩放分差',f(beta*(policy-base),4));
    read('Loss|损失',f(loss(policy),6));
    read('Derivative|导数',f(-beta*sig(-beta*(policy-base)),6));
  });
  D('proxy',({penalty,step},p,read)=>{
    const score=t=>50+2*t, review=t=>score(t)-penalty*t*t/10;
    const best=seq(21,i=>i).reduce((a,b)=>review(b)>review(a)?b:a,0);
    const g=chart(p,'Illustrative ratings|示例评分','Checkpoint|检查点',0,20,-30,95);
    g.curve(score,p.orange);g.curve(review);g.marker(step);
    g.dot(step,score(step));g.dot(step,review(step),p.blue);g.dot(best,review(best),p.green,4);
    read('Proxy|代理评分',score(step));read('Independent|独立评分',f(review(step)));
    read('Best reviewed|复核最高点',best);
  });

  // 14 • Evaluation
  D('perplexity',({first:a,second:b,gap},p,read)=>{
    const loss=1+gap*b/(a+b), pooled=Math.exp(loss), arithmetic=(a*Math.E+b*Math.exp(1+gap))/(a+b);
    hist(p,'Perplexity|困惑度',series(p,[Math.E,Math.exp(1+gap),pooled,arithmetic],
      ['A','B','Pooled|正确汇总','Mean of PPL|困惑度均值']));
    read('Mean loss|平均损失',f(loss,5));
    read('Pooled PPL|汇总困惑度',f(pooled,4));
    read('Excess|相对高估',pc(arithmetic/pooled-1,2));
  });
  D('slices',({old,newer,gain},p,read)=>{
    const base=40+.5*old, other=40+.5*newer+gain, fixed=40+.5*old+gain;
    hist(p,'Accuracy · %|准确率 · %',series(p,[base,other,fixed],['A','B','B at A weights|乙按甲的权重']),100);
    read('Raw gap · points|原差距 · 百分点',f(other-base));
    read('Mix effect|构成效应',f(other-fixed));
    read('Within slices|组内变化',gain);
  });
  D('calibration',({error,size},p,read)=>{
    const conf=[.2,.45,.7,.95], actual=[.25,.4,.7,.95+error/100], counts=[40,60,40,size];
    const g=chart(p,'Accuracy|实际准确率','Confidence|置信度',0,1,0,1);
    g.path([[0,0],[1,1]],p.faint);
    g.path(conf.map((v,i)=>[v,actual[i]]));
    conf.forEach((v,i)=>g.dot(v,actual[i],p.blue,3+.6*Math.sqrt(counts[i])));
    const e=sum(actual.map((v,i)=>counts[i]*Math.abs(v-conf[i])))/sum(counts);
    read('Samples|样本数',sum(counts));
    read('Last bin accuracy|末组准确率',pc(actual[3]));
    read('ECE',pc(e,3));
  });
  D('paired',({shift,seed},p,read)=>{
    const delta=[-4,-2,-1,0,0,1,1,2,3,5].map(v=>v+shift), rng=random(seed);
    const samples=seq(1000,()=>mean(seq(10,()=>delta[Math.floor(rng()*10)]))).sort((a,b)=>a-b);
    const low=samples[24],high=samples[974], bins=Array(37).fill(0);
    for(const x of samples)bins[clamp(Math.round((x-shift+4)*4),0,36)]++;
    const c=chart(p,'Bootstrap count|自助样本数','Paired gain · points|配对增益 · 分',-9,10,0,Math.max(...bins));
    bins.forEach((n,i)=>{
      const a=shift-4+i/4;
      if(n)p.rect(c.X(a)-2.2,c.Y(n),4.4,c.Y(0)-c.Y(n),a>=low&&a<=high?p.blue:p.faint,1,.85);
    });
    c.marker(0);
    read('Mean gain|平均增益',f(mean(delta),3));
    read('2.5%',f(low,2));read('97.5%',f(high,2));
  });
  D('selection',({arms,noise,seed},p,read)=>{
    const rng=random(seed), draw=()=>70+noise*(2*rng()-1);
    const values=seq(24,()=>[draw(),draw()]).slice(0,arms);
    const winner=values.reduce((best,row,i)=>row[0]>values[best][0]?i:best,0);
    const c=chart(p,'Equal underlying score · 70|相同真实分数 · 70','Candidate|候选',1,Math.max(2,arms),60,80);
    c.path([[1,70],[Math.max(2,arms),70]],p.muted,1.5);
    values.forEach(([a,b],i)=>{c.path([[i+1,a],[i+1,b]],p.faint,2);c.dot(i+1,a,p.blue);c.dot(i+1,b,p.orange,4);});
    c.marker(winner+1);
    read('Winner|获选编号',winner+1);read('Validation|验证',f(values[winner][0],3));read('Independent|独立复测',f(values[winner][1],3));
  });

  // 15 • Harbour. Numerical arrays are produced by the downloadable NumPy script.
  const results = key => MA.data('ma-diagrams')[key].results;
  const flags = ['amber','blue','jade','red'];
  D('reports',({port,post,colour},p,read)=>{
    const type=(a,b)=>Math.max(0,(a+b)%6-3);
    const match=type(port,post), labels=['Train|训练','Validation|验证','Test|测试'];
    grid(p,48,35,168,168,6,6,(a,b)=>[colours(p)[type(a,b)],.75],3);
    seq(6,i=>{p.text(62+i*28,24,''+i,p.muted,13);p.text(28,54+i*28,''+i,p.muted,13);});
    p.rect(48+post*28,35+port*28,28,28,'none',3,1,p.ink,3);
    start(p,246,26,'Port ↓   Post →|港口 ↓   泊位 →');
    labels.forEach((label,i)=>{
      p.dot(250,58+i*33,6,colours(p)[i]);start(p,267,63+i*33,label);
      end(p,455,63+i*33,''+[384,96,96][i]);
    });
    start(p,244,165,'ferry '+flags[colour]+' …',p.ink,16);
    start(p,244,193,'flag '+flags[colour],p.ink,16);
    read('Residue|余数',(port+post)%6);
    read('Split|划分',tr(labels[match]));read('Reports per route|每航线简报数',16);
  });
  D('forward',({head,row:r,colour},p,read)=>{
    const a=results('forward').attention[colour][head], ar=a[r], top=ar.indexOf(Math.max(...ar));
    grid(p,25,19,182,182,11,11,(i,j)=>[j>i?p.faint:p.blue,j>i?.12:.06+.94*Math.sqrt(a[i][j])],1);
    p.rect(23,18+182*r/11,186,18.5,'none',2,1,p.ink,1.5);
    start(p,236,35,tr('Row|行')+' '+r+' · '+['BOS','ferry',flags[colour],'via','south','at','dawn','post','three','flag',flags[colour]][r]);
    ar.forEach((v,j)=>{
      const x=242+j*20;
      p.rect(x-6,163-107*v,12,107*v,j===top?p.orange:p.blue,2,.82);
      p.text(x,184,''+j,j>r?p.faint:p.muted,12);
    });
    p.line(233,163,452,163,p.faint,1);
    read('Strongest key|最强键',top); read('Maximum|最大权重',pc(ar[top],2));read('At colour · 2|颜色位 · 2',pc(ar[2],2));
  });
  D('overfit',({small,step},p,read)=>{
    const series=results('overfit')[small?'small':'full'], sample=series[step/10];
    const c=chart(p,'Measured loss · nat|实测损失 · 纳特','Updates|更新',0,240,0,3.6,small?'12':'384');
    for (const [k,col] of [['train',p.blue],['valid',p.orange]]){
      c.path(series.map(d=>[d.step,d[k].loss]),col);c.dot(step,sample[k].loss,col);
    }
    c.marker(step);
    read('Training|训练',f(sample.train.loss,5)); read('Validation|验证',f(sample.valid.loss,5));
    read('Valid flags|验证旗色',pc(sample.valid.copy,2));
  });
  D('ablate',({before,after,stage},p,read)=>{
    const samples=results('ablate').probabilities[stage];
    const left=samples[before],right=samples[after];
    start(p,17,26,'A · '+flags[before],p.blue);start(p,165,26,'B · '+flags[after],p.orange);
    end(p,459,26,stage?'Trained|训练后':'Initial|初始');
    flags.forEach((colour,i)=>{
      const y=54+41*i;
      start(p,17,y+6,colour);
      for(const [j,vals] of [left,right].entries()){
        p.rect(92,y-9+13*j,253,10,p.faint,2,.24);
        p.rect(92,y-9+13*j,253*vals[i],10,j?p.orange:p.blue,2,.9);
      }
      end(p,459,y+6,pc(right[i],3),p.ink,14);
    });
    read('P(B) before|干预前乙色概率',pc(left[after],3));
    read('P(B) after|干预后乙色概率',pc(right[after],3));
    read('Shift · points|变化 · 百分点',f(100*(right[after]-left[after]),3));
  });
  D('report',({route,baseline},p,read)=>{
    const data=results('report').test, key=baseline?'bigram':'unigram', sel=data[route];
    start(p,17,26,'Correct flag predictions|旗色答对数');end(p,461,26,baseline?'Bigram|二元表':'Unigram|一元表',p.orange);
    data.forEach((r,j)=>{
      const x=52+j*75;
      if(j===route)p.rect(x-32,39,64,168,p.blue,6,.1);
      p.rect(x-21,169-r.model*7,19,r.model*7,p.blue,2,.87);
      p.rect(x+2,169-r[key]*7,19,r[key]*7,p.orange,2,.87);
      p.text(x,193,j+' → '+r.post,p.ink,14);
    });
    p.line(18,169,460,169,p.faint,1.5);
    read('Model|模型',sel.model+' / '+sel.n);
    read('Baseline|基线',sel[key]+' / '+sel.n);
    read('All-route gain|全航线多答对',sum(data.map(r=>r.model-r[key]))+' / 96');
  });
})();
