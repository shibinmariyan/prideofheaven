/* Home heroes made from whole photographs. Loaded after pack.js. Every dog gets the same size and the same
   time, the order is new on each visit, and all three work from 1 dog upwards.
   1 The kennel doors: full screen, one equal door per dog. Scrolling opens them one after another, and dust
     gathers into the dog's name between the photograph and the dog.
   2 The cover: each dog fills the screen in turn, with the name standing behind the dog in its own photograph.
   3 The ring: every photograph on the inside of a ring that has no first and no last place.
   Files: shared/cover/<photo>-w.webp and -t.webp (wide and tall), plus the same frame with only the dog (-dog).
   A dog without a cut-out still works: its name then stands in front of the photograph. */
(()=>{
const {$,$$,esc,S,go}=POH,D=document,id=k=>POH.places.find(p=>p.key===k)?.id||k;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),url=d=>POH.rec('dog',{id:d.id});
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const old=S.hero;S.hero={};[1,3,4,5,6].forEach((k,i)=>{if(!old[k].old)old[k].name='Earlier: '+old[k].name;old[k].old=true;S.hero[i+4]=old[k]})
const h1='European Dobermans, bred in Trivandrum';
const acts=()=>`<p class="acts"><a class="act down" href="${go(id('dogs'))}">Meet our star dogs</a><a class="lnk" href="${go(id('puppies'))}">View available puppies</a></p>`;
const moves=!POH.calm&&!!D.documentElement.animate;
const isMap=()=>D.body.classList.contains('map');
/* no movement while off screen, in a hidden tab, behind a dialog or with reduced motion */
const clock=(root,h)=>{const c={seen:true,get run(){return moves&&c.seen&&!D.hidden&&!D.querySelector('dialog[open]')}};
 new IntersectionObserver(([e])=>{c.seen=e.isIntersecting;c.wake&&c.wake()}).observe(h);return c};

const C=n=>`../shared/cover/${n}`;
const layer=(d,x,first)=>`<picture><source media="(max-width:820px)" srcset="${C(d.photo)}-t${x}.webp"><img class="${x?'cut':'bg'}" src="${C(d.photo)}-w${x}.webp" alt="${x?'':esc(d.name+', a European Doberman')}" draggable="false" ${first?'fetchpriority="high"':''}></picture>`;

/* ================= 1 the kennel doors ================= */
/* centre of the face in each cover photograph: wide x, y, then tall x, y, as shares of the picture */
const FACE={star:[.572,.463,.592,.46],portrait:[.373,.49,.469,.524],resting:[.508,.39,.493,.432],profile:[.43,.62,.45,.66],standing:[.5,.55,.533,.51],lawn:[.472,.35,.493,.4]};
const SIZE=[[1800,1125],[900,1300]],smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
S.hero[1]={name:'The kennel doors',dark:true,html:()=>{const ds=mix(POH.dogs),n=ds.length;
 return`<div class="hd2" data-n="${n>6?'many':n}"><div class="hd2-s"><div class="hd2-t"><h1 class="disp">Pride of Heaven</h1><div><p>European Dobermans, bred in Trivandrum by Kiran Kumar.</p><div class="hc-a">${acts()}</div></div></div><ul>${ds.map((d,i)=>`<li style="--i:${i};--c:var(--${['rust','brown','blue','ink'][i%4]})"><a href="${url(d)}" data-i="${i}" draggable="false"><span class="hd2-i">${layer(d,'',i<4).replace('alt="'+esc(d.name+', a European Doberman')+'"','alt=""')}<canvas aria-hidden="true"></canvas>${layer(d,'-dog',0)}</span><b class="disp"><span>${esc(d.name)}</span><small>Open profile</small></b></a></li>`).join('')}</ul><canvas class="hd2-d" aria-hidden="true"></canvas>
</div></div>`},
 init:root=>{const h=$('.hd2',root),s=$('.hd2-s',h),t=$('.hd2-t',h),L=$$('li',h),A=$$('li>a',h),n=L.length,ds=A.map(a=>POH.dogs.find(d=>d.name===$('b span',a).textContent)),map=isMap()||POH.round==='5'&&D.querySelector('#world')&&matchMedia('(min-width:1100px) and (min-height:600px)').matches;
  const I=A.map((a,i)=>({in:$('.hd2-i',a),cv:$('canvas',a),o:0,face:FACE[ds[i].photo],pts:null,flat:false}));
  $$('.hd2-i',h).forEach((e,i)=>{const[bg,cut]=$$('img',e);cut.loading='eager';
   const noCut=()=>{I[i].flat=true;$$('picture',e)[1]?.remove();I[i].pts=null};cut.addEventListener('error',noCut,{once:true});if(cut.complete&&!cut.naturalWidth)noCut();
   const noBg=()=>{noCut();$('picture',e).innerHTML=`<img class="bg" src="${POH.P(ds[i].photo,1)}" alt="" style="object-position:${POH.POS[ds[i].photo]}">`};bg.addEventListener('error',noBg,{once:true});if(bg.complete&&!bg.naturalWidth)noBg();
   const tone=()=>{try{const c=D.createElement('canvas');c.width=16;c.height=20;const g=c.getContext('2d');g.drawImage($('.bg',e),0,0,16,20);const p=g.getImageData(0,0,16,5).data;let l=0;for(let k=0;k<p.length;k+=4)l+=.3*p[k]+.59*p[k+1]+.11*p[k+2];l/=80;let r=0,b=0;for(let k=0;k<p.length;k+=4){r+=p[k+1];b+=p[k+2]}const grey=Math.abs(r-b)/80<26;I[i].ink=l>206?'#A9491F':l>160&&grey?'#4E271C':'#FFF8EE';I[i].pts=null;kick()}catch{}};bg.complete&&bg.naturalWidth?tone():bg.addEventListener('load',tone)});
  /* ---- sizes. Every door has the same share; the open one takes room from all the others equally ---- */
  let W=0,H=0,cols=1,rows=1,SC=1,SR=1,cut=0,travel=0,full=0,foot=0,wide=true,stack=false;
  const lay=()=>{W=s.clientWidth;full=s.clientHeight;H=full;wide=W>=760;foot=t.offsetHeight+(wide?18:10);stack=n>1&&(!wide||n>6);h.classList.toggle('stack',stack);s.style.setProperty('--foot',(stack?0:foot)+'px');
   if(wide){rows=n>6?2:1;cols=Math.ceil(n/rows)}else{cols=n>6?2:1;rows=Math.ceil(n/cols)}
   SC=cols>1?Math.max(.5,1-(cols-1)*(wide?118:78)/W):1;SR=rows>1?Math.max(.5,1-(rows-1)*(wide?150:64)/H):1;
   travel=moves&&!map&&n>1?Math.min(3,n*.62)*innerHeight:0;h.style.height=map?'':full+travel+'px';I.forEach(d=>d.pts=null);kick()};
  const share=(k,m,sz,o)=>{/* o: openness per track */let v=0,sum=0;for(let i=0;i<m;i++){sum+=o[i];v+=o[i]*(i===k?sz:(1-sz)/Math.max(1,m-1))}return v+(1-sum)/m};
  /* ---- the dog's name, built from dust between the photograph and the dog ---- */
  const fam=getComputedStyle(D.documentElement).getPropertyValue('--disp'),cap=POH.round==='5'?.71:.87;
  const points=(d,i,w,hh)=>{const c=d.cv,q=wide?1:Math.min(2,devicePixelRatio||1);c.width=Math.round(w*q);c.height=Math.round(hh*q);d.q=q;const g=c.getContext('2d',{willReadFrequently:false}),nm=POH.round==='5'?ds[i].name:ds[i].name.toUpperCase();
   const bw=w*.93,bh=hh*(d.flat?.2:wide?.5:.34),top=hh*(d.flat?.62:wide?.1:.07);g.font=`${POH.round==='5'?500:400} 200px ${fam}`;const m=g.measureText(nm).width/200;let f=bh/cap,x=bw/(m*f);if(x<.74){f*=x/.74;x=.74}x=Math.min(x,1.3);
   d.txt=G=>{G.setTransform(q*x,0,0,q,q*w/2,q*(top+f*cap));G.font=`${POH.round==='5'?500:400} ${f}px ${fam}`;G.textAlign='center';G.fillText(nm,0,0);G.setTransform(q,0,0,q,0,0)};
   const o=D.createElement('canvas'),st=wide?8:5;o.width=Math.ceil(w/st);o.height=Math.ceil(hh/st);const G=o.getContext('2d');G.scale(1/st/q,1/st/q);const k=G.getTransform();G.setTransform(x/st,0,0,1/st,w/2/st,(top+f*cap)/st);G.font=`${POH.round==='5'?500:400} ${f}px ${fam}`;G.textAlign='center';G.fillText(nm,0,0);
   const p=G.getImageData(0,0,o.width,o.height).data,P=[];for(let y=0;y<o.height;y++)for(let X=0;X<o.width;X++)if(p[(y*o.width+X)*4+3]>120){const r=Math.random(),a=Math.random()*6.28,l=(.12+.5*Math.random())*w*.5;P.push(X*st,y*st,Math.cos(a)*l,Math.abs(Math.sin(a))*l+hh*.12,r*.45+.2*X/o.width,Math.random()*6.28)}
   d.pts=P;d.st=st;d.w=w;d.h=hh;d.last=-1};
  const dots={},disc=c=>{const k=D.createElement('canvas');k.width=k.height=24;const g=k.getContext('2d');g.fillStyle=c;g.arc(12,12,11.5,0,7);g.fill();return k};
  const write=(d,o)=>{if(Math.abs(o-d.last)<.002)return;d.last=o;const g=d.cv.getContext('2d'),P=d.pts,st=d.st;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,d.cv.width,d.cv.height);if(o<.03)return;g.setTransform(d.q,0,0,d.q,0,0);const ik=d.flat?'#FFF8EE':d.ink||'#FFF8EE',dot=dots[ik]=dots[ik]||disc(ik);g.fillStyle=ik;
   const solid=smooth((o-.74)/.18);if(solid<1){g.globalAlpha=1-solid*solid;for(let i=0;i<P.length;i+=6){const e=clamp((o*1.18-P[i+4])/.52),b=1-Math.pow(1-e,3),k=1-b;if(e<=0)continue;const z=3+(st*1.55-3)*b*b,sw=Math.sin(e*5+P[i+5])*26*k;g.drawImage(dot,P[i]+P[i+2]*k+sw-z/2+st/2,P[i+1]+P[i+3]*k-z/2+st/2,z,z)}}
   if(solid>0){g.globalAlpha=solid;d.txt(g)}g.globalAlpha=1};
  /* ---- dust in the light, over everything. It is pushed by the mouse, by scrolling and by a door that opens ---- */
  const dc=$('.hd2-d',h),dg=dc.getContext('2d');let M=[],mx=-999,my=-999,gust=0;
  const spr=['255,236,205','232,150,86','255,255,255'].map(c=>{const k=D.createElement('canvas');k.width=k.height=32;const g=k.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,`rgba(${c},1)`);r.addColorStop(.3,`rgba(${c},.75)`);r.addColorStop(1,`rgba(${c},0)`);g.fillStyle=r;g.fillRect(0,0,32,32);return k});
  const dust=()=>{dc.width=W;dc.height=full;M=Array.from({length:Math.round(clamp(W*full/11000,34,130))},()=>({x:Math.random()*W,y:Math.random()*full,z:.35+Math.random()*Math.random()*1.5,a:Math.random()*6.28,u:0,v:0,c:Math.random()*3|0}))};
  const puff=(x,y,w,hh)=>{for(let k=0;k<(wide?26:12);k++){const m=M[Math.random()*M.length|0],r=Math.random()>.5;m.x=x+(r?w:0);m.y=y+Math.random()*hh;m.u=(r?1:-1)*(1+Math.random()*3.5);m.v=-Math.random()*1.6}};
  const drift=(dt,tm)=>{dg.clearRect(0,0,dc.width,dc.height);const k=dt/16;gust*=Math.pow(.92,k);for(const m of M){const dx=m.x-mx,dy=m.y-my,q=dx*dx+dy*dy;if(q<19000){const f=(1-q/19000)*.55*k,l=Math.sqrt(q)+1;m.u+=dx/l*f;m.v+=dy/l*f}
    m.u*=Math.pow(.95,k);m.v*=Math.pow(.95,k);m.x+=(m.u+Math.sin(tm*.0004+m.a)*.24*m.z)*k;m.y+=(m.v-.2*m.z-gust*m.z)*k;if(m.y<-20){m.y=full+15;m.x=Math.random()*W}if(m.y>full+20)m.y=-15;if(m.x<-20)m.x=W+15;if(m.x>W+20)m.x=-15;
    const r=5+m.z*7;dg.globalAlpha=.4+.45*Math.abs(Math.sin(tm*.0009*m.z+m.a));dg.drawImage(spr[m.c],m.x-r/2,m.y-r/2,r,r)}dg.globalAlpha=1};
  /* ---- one picture per moment: which door is open, and how far ---- */
  let hover=-1,p=0,raf=0,last=0,e=0,born=0,was=-1;const ck=clock(root,h);
  const draw=(dt)=>{const k=moves?1-Math.pow(.86,dt/16):1;let busy=false;
   if(map){if(ck.run&&hover<0)born+=Math.min(dt,50);p=clamp((born-3500)/(n*2600))}else p=travel?clamp(-h.getBoundingClientRect().top/travel):0;
   const u=p*(n+.75)-.45,ge=n===1?1:map&&p>=1||hover>=0&&p<.001?0:smooth(p*(n+.75)/.4);e+=(ge-e)*k;if(Math.abs(ge-e)>.002)busy=true;
   const near=n===1?0:hover>=0?hover:-1,O=I.map((d,i)=>{const to=n===1?(moves?1:0):near>=0?(near===i?.42+.58*e:0):map&&p>=1?0:smooth((Math.min(u-i+.2,i+1.2-u))/.4);d.o+=(to-d.o)*k;if(Math.abs(to-d.o)<.0015)d.o=to;else busy=true;return d.o});
   s.style.setProperty('--e',e.toFixed(4));t.style.visibility=e>.97&&n>1?'hidden':'';
   const cO=Array.from({length:rows},()=>Array(cols).fill(0)),rO=Array(rows).fill(0);O.forEach((o,i)=>{const r=i/cols|0;cO[r][i%cols]+=o;rO[r]+=o});
   H=!stack?full:full-(full-Math.max(full*.34,full-foot))*(1-e);let y=0;const oW=W*SC,oH=full*SR,tall=oW/oH<1.05,[iw,ih]=SIZE[+tall],sc=Math.max(oW/iw,oH/ih);
   for(let r=0;r<rows;r++){const hh=H*share(r,rows,SR,rO),m=Math.min(cols,n-r*cols);let x=0;for(let c=0;c<m;c++){const i=r*cols+c,d=I[i],w=m===1?W:W*share(c,m,m===cols?SC:Math.max(.5,1-(m-1)*(wide?118:78)/W),cO[r]),l=L[i].style;
     l.left=x.toFixed(1)+'px';l.top=y.toFixed(1)+'px';l.width=(w+.6).toFixed(1)+'px';l.height=(hh+.6).toFixed(1)+'px';
     const fw=Math.max(oW,m===1?W:0),f=d.face||[.5,.4,.5,.4],s2=Math.max(fw/iw,oH/ih),fx=(fw-iw*s2)/2+f[tall?2:0]*iw*s2,fy=(oH-ih*s2)*.38+f[tall?3:1]*ih*s2,ix=clamp(w/2-fx,Math.min(0,w-fw),0),iy=clamp(hh*(wide&&rows===1?.42:.5)-fy,Math.min(0,hh-oH),0);
     const q=d.in.style;if(d.fw!==fw||d.fh!==oH){q.width=fw+'px';q.height=oH+'px';d.fw=fw;d.fh=oH;d.pts=null}q.transform=`translate3d(${ix.toFixed(1)}px,${iy.toFixed(1)}px,0)`;
     const nm=n===1?0:d.o*e;if(nm>.02){if(!d.pts)points(d,i,fw,oH);write(d,nm)}else if(d.pts&&d.last>.02)write(d,0);
     const op=d.o>.36;if(op!==d.op){d.op=op;L[i].classList.toggle('open',op);if(op&&moves&&was!==i){was=i;puff(x,y,w,hh)}}x+=w}y+=hh}
   return busy};
  const tick=nw=>{raf=0;const dt=Math.min(50,nw-last||16);last=nw;const b=draw(dt),amb=ck.run;if(amb)drift(dt,nw);if(ck.seen&&(b||amb))raf=requestAnimationFrame(tick)};
  function kick(){if(!raf&&W){last=performance.now()-16;raf=requestAnimationFrame(tick)}}ck.wake=kick;
  h.classList.add('live');D.fonts.ready.then(()=>{I.forEach(d=>d.pts=null);kick()});lay();dust();
  let pw=0,ph=0;new ResizeObserver(()=>{if(Math.abs(s.clientWidth-pw)>1||Math.abs(s.clientHeight-ph)>90){pw=s.clientWidth;ph=s.clientHeight;lay();dust()}}).observe(s);
  let sy=scrollY;addEventListener('scroll',()=>{const d=scrollY-sy;sy=scrollY;if(!ck.seen)return;gust=clamp(gust+d*.02,-7,7);if(Math.abs(d)>2&&!map&&!A.some(a=>a.matches(':focus-visible')))hover=-1;kick()},{passive:true});
  /* mouse and keyboard open a door directly; a first tap opens it, a second tap follows the link */
  s.addEventListener('pointermove',ev=>{if(ev.pointerType!=='mouse')return;const r=s.getBoundingClientRect(),z=r.width/W||1;mx=(ev.clientX-r.left)/z;my=(ev.clientY-r.top)/z;const a=ev.target.closest('li>a');if(Math.abs(ev.movementX)+Math.abs(ev.movementY)>0)hover=a&&(e>.5||my<full-t.offsetHeight*.94)?+a.dataset.i:-1;kick()});
  s.addEventListener('pointerleave',()=>{hover=-1;mx=my=-999;kick()});
  A.forEach((a,i)=>{let touch=false;a.addEventListener('pointerdown',ev=>touch=ev.pointerType==='touch');a.addEventListener('click',ev=>{if(touch&&n>1&&I[i].o<.36){ev.preventDefault();hover=i;kick()}touch=false});
   a.addEventListener('focus',()=>{if(a.matches(':focus-visible')){hover=i;kick()}});a.addEventListener('blur',()=>{if(hover===i){hover=-1;kick()}})})}};

/* ================= 2 the cover ================= */
S.hero[2]={name:'The cover',html:()=>{const ds=mix(POH.dogs),n=ds.length;
 return`<div class="hc" data-n="${n>6?'many':n}"><div class="hc-v">${ds.map((d,i)=>`<div class="hc-s" data-i="${i}" ${i?'hidden':''}><div class="hc-z">${i?'':layer(d,'',1)}<b class="hc-n disp" aria-hidden="true"><span>${[...d.name].map((c,k)=>`<i style="--k:${k}">${c===' '?'&nbsp;':esc(c)}</i>`).join('')}</span></b>${i?'':layer(d,'-dog',1)}</div></div>`).join('')}</div>
 <div class="hc-b"><h1 class="disp">${h1}</h1><div class="hc-r">${n>1?`<div class="hc-l" role="group" aria-label="Show a star dog">${ds.map((d,i)=>`<button type="button" class="disp" data-i="${i}" aria-pressed="${!i}"><span>${esc(d.name)}</span><i></i></button>`).join('')}</div>`:''}<div class="hc-a">${acts()}<a class="lnk hc-o" href="${url(ds[0])}">Open ${esc(ds[0].name)}’s page</a></div></div></div></div>`},
 init:root=>{const h=$('.hc',root),v=$('.hc-v',h),A=$$('.hc-s',h),B=$$('.hc-l button',h),o=$('.hc-o',h),ds=A.map((a,i)=>POH.dogs.find(d=>d.name===(B[i]?.textContent.trim()||POH.dogs[0].name)));
  const T=6200;let at=0,z=1,t=0,last=0,busy=false;
  const build=i=>{const s=A[i],b=$('.hc-z',s);if(!$('.bg',s)){b.insertAdjacentHTML('afterbegin',layer(ds[i],''));b.insertAdjacentHTML('beforeend',layer(ds[i],'-dog'))}
   if(!s.ready){const[bg,cut]=['.bg','.cut'].map(c=>$(c,s)),ok=m=>m.decode().then(()=>1,()=>0);
    s.ready=Promise.all([ok(bg),ok(cut)]).then(([a,c])=>{if(!a){bg.closest('picture').innerHTML=`<img class="bg" src="${POH.P(ds[i].photo,1)}" alt="${esc(ds[i].name)}, a European Doberman" style="object-position:${POH.POS[ds[i].photo]}">`}
     if(!c||!a){$('.cut',s)?.remove();s.classList.add('flat')}else tone(s,bg);fit(s)})}return s.ready};
  /* rust letters on a pale photograph, cream letters on a darker one */
  const tone=(s,m)=>{try{const c=D.createElement('canvas');c.width=16;c.height=10;const g=c.getContext('2d');g.drawImage(m,0,0,16,10);const p=g.getImageData(0,0,16,3).data;let l=0;for(let i=0;i<p.length;i+=4)l+=.3*p[i]+.59*p[i+1]+.11*p[i+2];s.classList.toggle('pale',l/(p.length/4)>200)}catch{}};
  /* every name fills the same box, whatever its length */
  const cap=POH.round==='5'?.71:.87;
  const fit=s=>{const n=$('.hc-n',s),sp=n.firstElementChild;if(s.hidden)return;const W=n.clientWidth,H=n.clientHeight;if(!W)return;sp.style.cssText='font-size:200px;transform:none';const w=sp.offsetWidth/200;let f=H/cap,x=W/(w*f);if(x<.74){f*=x/.74;x=.74}x=Math.min(x,1.32);sp.style.cssText=`font-size:${f.toFixed(1)}px;transform:scaleX(${x.toFixed(3)});--cap:${(f*cap).toFixed(1)}px`};
  const wave=(y,ph)=>{const p=[];for(let i=0;i<=24;i++)p.push(`${(i/24*100).toFixed(2)}% ${(y+5*Math.sin(i/24*6.6+ph)).toFixed(2)}%`);return`polygon(${p.join()},100% 125%,0% 125%)`};
  const show=async i=>{if(i===at||busy)return;busy=true;const s=A[i],was=A[at];await Promise.race([build(i),new Promise(r=>setTimeout(r,4000))]);
   s.hidden=false;s.style.zIndex=++z;fit(s);at=i;t=0;B.forEach((b,k)=>{b.setAttribute('aria-pressed',k===i);b.style.setProperty('--p',0)});o.href=url(ds[i]);o.textContent=`Open ${ds[i].name}’s page`;
   if(moves){const w=s.animate([{clipPath:wave(108,0)},{clipPath:wave(48,2.4),offset:.45},{clipPath:wave(-10,5)}],{duration:1150,easing:'cubic-bezier(.65,0,.2,1)'});enter(s,260);
    was.firstElementChild.animate([{translate:'0 0'},{translate:'0 -9%'}],{duration:1150,easing:'cubic-bezier(.65,0,.2,1)'});await w.finished.catch(()=>{})}
   was.hidden=true;busy=false;build((i+1)%A.length)};
  const enter=(s,d)=>{$$('.hc-n i',s).forEach((c,k)=>c.animate([{transform:'translateY(112%)'},{transform:'translateY(-3%)',offset:.7},{transform:'none'}],{duration:950,delay:d+k*75,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'}));
   s.firstElementChild.animate([{scale:'1.12'},{scale:'1.03'}],{duration:2200,easing:'cubic-bezier(.16,.8,.24,1)'})};
  B.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
  new ResizeObserver(()=>A.forEach(fit)).observe(v);
  build(0).then(async()=>{await D.fonts.ready;fit(A[0]);if(moves)enter(A[0],120);h.classList.add('up');setTimeout(()=>A[1]&&build(1),900)});
  D.fonts.ready.then(()=>A.forEach(fit));
  if(!moves)return;
  const ck=clock(root,h);let mx=0,my=0,x=0,y=0,raf=0;
  h.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}});h.addEventListener('pointerleave',()=>{mx=my=0});
  /* reading or choosing stops the clock: focus in the strip, or the mouse over the names */
  const still=()=>h.querySelector('.hc-b :focus-visible')||h.querySelector('.hc-l:hover');
  const tick=n=>{raf=0;const dt=Math.min(60,n-last);last=n;if(!ck.seen)return;
   x+=(mx-x)*.06;y+=(my-y)*.06;const r=v.getBoundingClientRect(),s=isMap()?0:clamp(-r.top/r.height);
   v.style.setProperty('--x',x.toFixed(4));v.style.setProperty('--y',y.toFixed(4));v.style.setProperty('--s',s.toFixed(4));
   if(A.length>1&&ck.run&&!busy&&!still()){t+=dt;B[at].style.setProperty('--p',clamp(t/T).toFixed(4));if(t>=T)show((at+1)%A.length)}
   raf=requestAnimationFrame(tick)};
  ck.wake=()=>{if(ck.seen&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}};ck.wake()}};

/* ================= 3 the ring ================= */
S.hero[3]={name:'The ring',html:()=>{const ds=mix(POH.dogs),n=ds.length,m=n>=9?n:n*Math.ceil(9/n),K=6;
 return`<div class="hr" style="--m:${m}"><div class="hr-v"><div class="hr-c">${Array.from({length:m},(_,i)=>{const d=ds[i%n],dup=i>=n;return`<a class="hr-p" href="${url(d)}" data-i="${i}" draggable="false" ${dup?'tabindex="-1" aria-hidden="true"':`aria-label="${esc(d.name)}"`} style="--i:${i}">${Array.from({length:K},(_,k)=>`<i style="--k:${k}"><img src="${POH.P(d.photo,1)}" alt="" draggable="false" style="object-position:${POH.POS[d.photo]}"></i>`).join('')}<b class="disp">${esc(d.name)}</b></a>`}).join('')}</div></div>
 <div class="hr-b"><h1 class="disp">${h1}</h1><div class="hc-a">${acts()}</div></div></div>`},
 init:root=>{const h=$('.hr',root),v=$('.hr-v',h),c=$('.hr-c',h),P=$$('.hr-p',h),m=P.length,st=360/m,ck=clock(root,h);let a=moves?-150:0,to=0,vel=0,drag=null,moved=0,raf=0,last=0,t0=0,intro=moves;
  const put=()=>{c.style.setProperty('--a',a.toFixed(3)+'deg');P.forEach((p,i)=>{const q=(((i*st+a)%360)+540)%360-180;p.style.visibility=Math.abs(q)<78?'visible':'hidden'})};
  const tick=n=>{raf=0;const dt=Math.min(60,n-last||16);last=n;if(!ck.seen)return;
   if(intro){t0=t0||n;const p=clamp((n-t0)/2100),e=1-Math.pow(1-p,4);a=-150*(1-e);if(p>=1)intro=false}
   else if(!drag){vel*=Math.pow(.94,dt/16);a+=vel*dt;if(ck.run&&!h.querySelector('.hr-p:focus-visible')&&!h.querySelector('.hr-p:hover'))a-=.0042*dt}
   put();if(moves||drag||Math.abs(vel)>.001)raf=requestAnimationFrame(tick)};
  const wake=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}};ck.wake=()=>ck.seen&&moves&&wake();
  v.addEventListener('pointerdown',e=>{if(e.button)return;e.stopPropagation();intro=false;drag={x:e.clientX,a,t:performance.now()};moved=0;vel=0;wake()});
  addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x,n=performance.now(),k=st/(v.clientWidth*.36);moved=Math.max(moved,Math.abs(d));const na=drag.a+d*k;vel=clamp((na-a)/Math.max(8,n-drag.t),-.25,.25);drag.t=n;a=na;wake()});
  const end=()=>{drag=null;wake()};addEventListener('pointerup',end);addEventListener('pointercancel',end);
  h.addEventListener('click',e=>{if(moved>8&&e.target.closest('.hr-p')){e.preventDefault();moved=0}},true);
  /* the keyboard brings each dog round to the front */
  P.forEach((p,i)=>p.addEventListener('focus',()=>{if(p.matches(':focus-visible')){intro=false;vel=0;a=-i*st;put()}}));put();ck.wake()}};

})();
