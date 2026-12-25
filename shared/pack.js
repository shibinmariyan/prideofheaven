/* Home heroes for a kennel with several star dogs. Every dog gets the same size and the same link,
   and the order is new on each visit, so no dog is the lead dog. Works from 1 dog upwards.
   Also two About sections: how a puppy comes home, and the questions people ask first. */
(()=>{
const {$,$$,pic,esc,S,go}=POH,D=document,id=k=>POH.places.find(p=>p.key===k)?.id||k;
/* cut-outs, all scaled by the head: width, height, head width, head centre, share above the wall.
   A dog without a cut-out still joins the pack, as a framed photograph. */
const CUT={"star":[551,660,0.7992,0.5646,0.7005],"portrait":[465,631,0.9471,0.4747,0.6866],"resting":[481,574,0.7838,0.4459,0.7056],"lawn":[297,457,1.0,0.5,0.709],"standing":[553,757,0.93,0.4277,0.7477],"profile":[679,594,0.6482,0.3432,0.6667]};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const intro='European Dobermans, bred in Trivandrum by Kiran Kumar.';
const acts=()=>`<p class="acts"><a class="act down" href="${go(id('dogs'))}">Meet our star dogs</a><a class="lnk" href="${go(id('puppies'))}">View available puppies</a></p>`;
const url=d=>POH.rec('dog',{id:d.id});
const jag=(k=0)=>{let p='M0 12';for(let i=0;i<=60;i++){const v=3+2.4*Math.sin(i*1.7+k)+1.8*Math.sin(i*.63+k*2)+(i%13===5?2.5:0);p+=`L${i*20} ${v.toFixed(1)}`}return`<svg class="jag" viewBox="0 0 1200 12" preserveAspectRatio="none" aria-hidden="true"><path d="${p}L1200 12Z"/></svg>`};
/* earlier heroes showed one dog only; kept for comparison */
const old=S.hero;S.hero={};for(const k in old){old[k].old=true;old[k].name='Earlier, one dog: '+old[k].name;S.hero[+k+3]=old[k]}

/* rows of a group photograph: back rows are filled last and stand between the heads in front */
const stand=(n,per)=>{const r=Math.ceil(n/per),out=[];let left=n;for(let k=0;k<r;k++){const c=Math.ceil(left/(r-k));left-=c;const sh=k%2&&c===Math.ceil(n/r)?.25:k&&c===Math.ceil(n/r)?-.25:0;for(let i=0;i<c;i++)out.push([i-(c-1)/2+sh,k])}return{at:out,rows:r,most:Math.ceil(n/r)}};
S.hero[1]={name:'The whole pack',ground:'on-rust',html:()=>{const ds=mix(POH.dogs),n=ds.length,w=stand(n,n<=6?n:Math.min(7,Math.ceil(n/2))),m=stand(n,n<=2?n:n===4?2:3);
 const strips=(o,c)=>Array.from({length:o.rows-1},(_,i)=>`<i class="hp-b ${c}" style="--r:${i+1};z-index:${11-2*(i+1)}">${jag(i+2)}</i>`).join('');
 return`<div class="hp${w.rows>1?' many':''}" style="--k:${w.most};--rw:${w.rows};--km:${m.most};--rm:${m.rows}" data-k="${w.most}" data-km="${m.most}">
 <div class="hp-sky" aria-hidden="true">${strips(w,'w')}${strips(m,'m')}${ds.map((d,i)=>{const c=CUT[d.photo],s=`--x:${w.at[i][0].toFixed(3)};--r:${w.at[i][1]};--xm:${m.at[i][0].toFixed(3)};--q:${m.at[i][1]};--z:${10-2*w.at[i][1]};--zm:${10-2*m.at[i][1]}`;
  return c?`<a class="hp-d" tabindex="-1" href="${url(d)}" data-i="${i}" style="${s};--w:${(1/c[2]).toFixed(4)};--hx:${c[3]};--dn:${((1-c[4])*c[1]/c[0]/c[2]).toFixed(4)}"><img src="../shared/pack/${d.photo}.webp" width="${c[0]}" height="${c[1]}" alt="" draggable="false" ${i<4?'fetchpriority="high"':''}></a>`
   :`<a class="hp-d hp-f" tabindex="-1" href="${url(d)}" data-i="${i}" style="${s};--w:.92;--hx:.5;--dn:.12"><img src="${POH.P(d.photo)}" alt="" draggable="false" style="object-position:${POH.POS[d.photo]}"></a>`}).join('')}</div>
 <div class="hp-w on-rust">${jag()}<ul class="hp-n" aria-label="Our star dogs">${ds.map((d,i)=>`<li><a href="${url(d)}" data-i="${i}">${esc(d.name)}</a></li>`).join('')}</ul><h1 class="disp">Pride of Heaven</h1><div class="hp-t"><p>${intro}</p>${acts()}</div></div></div>`},
 init:root=>{const h=$('.hp',root),A=$$('.hp-d',h),N=$$('.hp-n a',h),im=A.map(a=>a.firstElementChild);
  const show=(i,on)=>{A[i].classList.toggle('on',on);N[i].classList.toggle('on',on)};
  [...A,...N].forEach(a=>{const i=+a.dataset.i;for(const[t,v]of[['pointerenter',1],['focus',1],['pointerleave',0],['blur',0]])a.addEventListener(t,()=>show(i,!!v))});
  /* a cut-out that will not load is replaced by the dog's framed photograph */
  im.forEach((m,i)=>{const bad=()=>{const f=m.src.match(/pack\/([\w-]+)\.webp/);if(!f)return;A[i].classList.add('hp-f');A[i].style.cssText+=';--w:.92;--hx:.5;--dn:.12';m.src=POH.P(f[1]);m.style.objectPosition=POH.POS[f[1]]};m.complete&&!m.naturalWidth?bad():m.addEventListener('error',bad,{once:true})});
  if(POH.calm||!D.documentElement.animate)return;
  h.classList.add('live');
  /* they pop up one after another, in the order they stand */
  const go=()=>{h.classList.add('up');[...A].map((a,i)=>[a.getBoundingClientRect().left,i]).sort((a,b)=>a[0]-b[0]).forEach(([,i],k)=>{
    im[i].animate([{transform:'translateY(100%) rotate(5deg)'},{transform:'translateY(-7%) rotate(-1.5deg)',offset:.62,easing:'ease-in-out'},{transform:'none'}],{duration:820,delay:180+k*Math.min(130,900/A.length),easing:'cubic-bezier(.2,.75,.3,1)',fill:'backwards'});
    N[i].animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,delay:620+k*Math.min(130,900/A.length),easing:'ease-out',fill:'backwards'})})};
  Promise.all(im.map(i=>i.decode().catch(()=>{}))).then(go);
  /* they look towards the mouse, and duck behind the wall as you scroll on */
  let mx=null,raf=0,seen=true;const st=A.map(()=>({l:0,d:0}));
  const tick=()=>{raf=0;const r=h.getBoundingClientRect(),map=D.body.classList.contains('map'),sc=map?0:clamp((-r.top/r.height-.1)/.5);let busy=false;
   A.forEach((a,i)=>{const b=a.getBoundingClientRect(),to=mx===null?0:clamp((mx-b.left)/(innerWidth*.5),-1,1)*3.2,dn=clamp(sc*(1+.6*(A.length-1)/A.length)-i/A.length*.6)*105,s=st[i];s.l+=(to-s.l)*.09;s.d+=(dn-s.d)*.22;if(Math.abs(to-s.l)>.02||Math.abs(dn-s.d)>.1)busy=true;a.style.setProperty('--l',s.l.toFixed(2)+'deg');a.style.setProperty('--d',s.d.toFixed(1)+'%')});
   if(busy&&seen)raf=requestAnimationFrame(tick)};
  const kick=()=>{raf=raf||requestAnimationFrame(tick)};
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;kick()}).observe(h);
  addEventListener('scroll',()=>seen&&kick(),{passive:true});
  h.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;kick()}});h.addEventListener('pointerleave',()=>{mx=null;kick()})}};

S.hero[2]={name:'The kennel doors',html:()=>{const ds=mix(POH.dogs),n=ds.length,t=n>7?2:1,per=Math.ceil(n/t);
 return`<div class="hd" data-n="${n>7?'many':n}"><div class="hd-t"><h1 class="disp">Pride of Heaven</h1><div><p>${intro}</p>${acts()}</div></div>
 <div class="hd-r" style="--t:${t}">${Array.from({length:t},(_,k)=>`<ul>${ds.slice(k*per,k*per+per).map((d,i)=>`<li style="--i:${k*per+i};--c:var(--${['rust','brown','blue','ink'][(k*per+i)%4]})"><a href="${url(d)}">${pic(d.photo,{sizes:'(min-width:900px) 40vw,100vw',eager:i<4&&!k})}<b class="disp">${esc(d.name)}</b></a></li>`).join('')}</ul>`).join('')}</div></div>`}};

S.hero[3]={name:'Every name, one size',html:()=>{const ds=mix(POH.dogs);
 return`<div class="hn"><div class="hn-t"><h1 class="disp h3">Pride of Heaven</h1><p>${intro}</p></div><ul class="hn-l disp">${ds.map((d,i)=>`<li><a href="${url(d)}" style="--im:url(${POH.P(d.photo,1)});--ps:${POH.POS[d.photo]};--c:var(--${['rust','brown','blue','rustd'][i%4]})"><span>${esc(d.name)}</span></a></li>`).join('')}</ul>${acts()}</div>`},
 init:root=>{const h=$('.hn',root),l=$('.hn-l',h),A=$$('a',l);
  /* one size for all: the largest at which every name fits the space */
  const fit=()=>{const w=l.clientWidth,room=Math.max(230,Math.min(innerHeight*(innerWidth<760?.5:.6),w*.62));let a=24,b=Math.min(420,room);for(let i=0;i<11;i++){const m=(a+b)/2;l.style.fontSize=m+'px';(l.scrollHeight<=room+2&&A.every(x=>x.offsetWidth<=w+1))?a=m:b=m}l.style.fontSize=Math.floor(a)+'px'};
  const again=()=>{l.style.fontSize='';fit()};D.fonts.ready.then(again);let pw=0;new ResizeObserver(()=>{if(Math.abs(l.clientWidth-pw)>1){pw=l.clientWidth;again()}}).observe(l);
  if(POH.calm||!D.documentElement.animate)return;
  A.forEach((a,i)=>a.firstElementChild.animate([{transform:'translateY(105%)'},{transform:'none'}],{duration:900,delay:120+i*Math.min(120,900/A.length),easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
  h.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;h.style.setProperty('--sx',((e.clientX/innerWidth-.5)*-9).toFixed(2)+'%')})}};

/* ================= ABOUT ================= */
const steps=()=>[
 ['Meet the dogs','Start with the parents. Every star dog has a page with photos, age and coat colour.',['See the star dogs',go(id('dogs'))],pic('portrait',{alt:'A European Doberman on the lawn',sizes:'(min-width:900px) 24vw,60vw'})],
 ['Choose a litter','Each litter is shown with its father and mother, how many puppies are available, and when they can go home.',['View available puppies',go(id('puppies'))],pic('pup-sit',{alt:'A Doberman puppy sitting on the grass',sizes:'(min-width:900px) 24vw,60vw'})],
 ['Talk to Kiran','Ask anything by phone. If you would like to see the dogs, agree a time to come to the kennel in Trivandrum.',['Call us',POH.tel],'<img src="../round-6/assets/owner.webp" width="335" height="283" alt="Kiran Kumar with one of his Dobermans" loading="lazy" draggable="false">'],
 ['Bring your puppy home','Collect your puppy from the kennel, or ask Kiran about delivery.',['Planning a visit',go(id('visit'))],pic('pup-leash',{alt:'A Doberman puppy on a green lead',sizes:'(min-width:900px) 24vw,60vw'})]];
S.about[1]={name:'How a puppy comes home',html:()=>`<div class="aw"><h2 class="disp h2" data-h>How a puppy comes home</h2><div class="aw-g"><svg class="aw-l" aria-hidden="true"><path/><path/></svg><ol>${steps().map(([t,p,[l,h],im],i)=>`<li style="--i:${i}"><div class="aw-p"><i></i>${im}</div><div><h3 class="disp h3">${t}</h3><p>${p}</p><p><a class="lnk" href="${h}">${l}</a></p></div></li>`).join('')}</ol></div></div>`,
 /* the lead is measured from the real clips, so it always meets the photographs, at any width */
 init:root=>{const g=$('.aw-g',root),svg=$('.aw-l',g),[base,run]=$$('path',svg),pins=$$('.aw-p i',g),li=$$('li',g);let len=1,marks=[];
  const lay=()=>{let ax=0,ay=0;const at=e=>{let x=e.offsetWidth/2,y=e.offsetHeight/2;for(let n=e;n&&n!==g;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}return[x,y]};
   const W=g.offsetWidth,H=g.offsetHeight,P=pins.map(at),side=P.every(p=>Math.abs(p[0]-P[0][0])<4);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
   let d;if(side)d=`M${P[0][0]} 0`+P.map(p=>`L${p[0]} ${p[1]}`).join('')+`L${P[0][0]} ${H}`;
   else{const X=[[-W*.08,P[0][1]-30],...P,[W*1.08,P.at(-1)[1]-20]];d=`M${X[0]}`;for(let i=1;i<X.length;i++){const[a,b]=X[i-1],[c,e]=X[i],s=Math.max(34,(c-a)*.16);d+=`C${a+(c-a)*.35} ${b+s} ${a+(c-a)*.65} ${e+s} ${c} ${e}`}}
   base.setAttribute('d',d);run.setAttribute('d',d);len=run.getTotalLength();
   marks=P.map(p=>{let bd=1e9,bl=0;for(let l=0;l<=len;l+=len/160){const q=run.getPointAtLength(l),v=Math.hypot(q.x-p[0],q.y-p[1]);if(v<bd){bd=v;bl=l}}return bl/len});run.style.strokeDasharray=len;draw()};
  const draw=()=>{const map=D.body.classList.contains('map'),r=g.getBoundingClientRect(),v=innerHeight,p=POH.calm||map?1:clamp((v*.86-r.top)/(Math.min(r.height,v*1.6)*.62+v*.1));run.style.strokeDashoffset=len*(1-p);li.forEach((l,i)=>l.classList.toggle('on',p>=marks[i]-.01))};
  D.fonts.ready.then(lay);new ResizeObserver(lay).observe(g);if(!POH.calm){g.classList.add('live');addEventListener('scroll',draw,{passive:true})}}};
const qa=()=>[
 ['Can I see both parents?',`Yes. Every litter is shown with its father and its mother, side by side. <a class="lnk" href="${go(id('puppies'))}">See the current litter</a>`],
 ['Can I visit the kennel?',`Yes, in Trivandrum. Call first so we can agree a time. <a class="lnk" href="${POH.rec('visit')}">What to ask on a visit</a>`],
 ['When can a puppy go home?','Each litter page gives the date its puppies were born and the date they are expected to go home.'],
 ['Is the kennel registered?',`Yes, with the Kennel Club of India (KCI). <a class="lnk" href="${go(id('breeder'))}">Meet the breeder</a>`],
 ['What does a puppy cost?',`We do not put prices on the site. <a class="lnk" href="${POH.tel}">Call us</a> and ask about the litter you like.`]];
S.about[4]={name:'The questions people ask first',html:()=>`<div class="aq"><div class="aq-l"><h2 class="disp h2" data-h>What people ask Kiran first</h2><img src="../round-6/assets/owner.webp" width="335" height="283" alt="Kiran Kumar, owner and breeder, with one of his Dobermans" loading="lazy" draggable="false"><p class="acts"><a class="act" href="${POH.tel}">Ask your own</a></p></div><div class="aq-r">${qa().map(([q,a],i)=>`<details name="aq"${i?'':' open'}><summary class="disp"><span>${q}</span></summary><p>${a}</p></details>`).join('')}</div></div>`};
})();
