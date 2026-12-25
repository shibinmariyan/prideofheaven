/* About 1: how a puppy comes home, as four sheets. Each one slides over the last and leaves its title showing,
   so at the end all four steps can be read together. The stacking is plain CSS; this file adds the
   movement of the photographs and the paw prints. The earlier version with the lead is About 5. */
(()=>{
const {$,$$,pic,esc,S,go,paw}=POH,id=k=>POH.places.find(p=>p.key===k)?.id||k,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
S.about[5]=S.about[1];S.about[5].name='How a puppy comes home, on a lead';
const parents=()=>{const l=POH.current[0],ds=POH.dogs,two=l?[['Father',l.sirePhoto],['Mother',l.damPhoto]]:ds.slice(0,2).map(d=>[d.name,d.photo]);
 return`<div class="st-2">${two.map(([t,p])=>`<figure>${pic(p,{alt:l?`${t} of the ${l.name}`:`${t}, a European Doberman`,sizes:'(min-width:900px) 32vw,50vw'})}<figcaption class="disp">${esc(t)}</figcaption></figure>`).join('')}</div>`};
const now=()=>{const n=POH.current.length,a=POH.current.reduce((s,l)=>s+POH.avail(l),0);return!n?'There is no litter at the moment. Ask Kiran about the next one.':a?`${a} ${a===1?'puppy is':'puppies are'} available now.`:'No puppies are available now. Ask Kiran about the next litter.'};
const steps=()=>[
 ['Meet the parents','Start with the father and the mother. Every star dog has its own page with photos, age and coat colour.',`<a class="lnk" href="${go('dogs')}">See the star dogs</a>`,parents()],
 ['Choose a litter',`Each litter shows both parents, how many puppies are available and when they can go home. <b>${now()}</b>`,`<a class="lnk" href="${go(id('puppies'))}">View available puppies</a>`,pic('pup-stand',{alt:'A Doberman puppy standing in the grass',sizes:'(min-width:900px) 60vw,100vw'})],
 ['Talk to Kiran','Ask anything by phone. If you would like to see the dogs, agree a time to come to the kennel in Trivandrum.',`<a class="act" href="${POH.tel}">Call us</a>`,`<div class="st-k"><a class="disp" href="${POH.tel}" aria-label="Call ${POH.telText}">86067 83843</a><div><img src="../round-6/assets/owner.webp" width="335" height="283" alt="Kiran Kumar with one of his Dobermans" loading="lazy" draggable="false"><p><b>Kiran Kumar</b><br>Owner and breeder</p></div></div>`],
 ['Bring your puppy home','Collect your puppy from the kennel, or ask Kiran about delivery.',`<a class="lnk" href="${go(id('visit'))}">Planning a visit</a>`,pic('pup-leash',{alt:'A Doberman puppy on a green lead',sizes:'(min-width:900px) 60vw,100vw',pos:'56% 42%'})]];
const edge=k=>{let p='M0 24';for(let i=0;i<=40;i++)p+=`L${i*30} ${(11+7*Math.sin(i*.33+k*1.9)+3*Math.sin(i*.81+k)).toFixed(1)}`;return`<svg class="st-e" viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden="true"><path d="${p}L1200 24Z"/></svg>`};
/* Tracks across each sheet, always towards the photograph: two grown dogs; a litter; a person and a dog; a person taking a puppy home.
   One row per walker: height in the free space, sway, bends, phase, size, kind, late start in ms */
const shoe='<svg class="paw" viewBox="0 0 32 32"><path d="M16 1.5c4.4 0 6.6 4 6.4 8.8-.2 4-1.6 6.2-2.2 8.7h-8.4c-.6-2.5-2-4.7-2.2-8.7C9.4 5.5 11.6 1.5 16 1.5zM11.9 21.5h8.2c.7 5-.8 9-4.1 9s-4.8-4-4.1-9z"/></svg>';
const TR=[[[.68,.1,1,.2,1.05,paw,0],[.3,.09,1,.7,.86,paw,260]],
 [[.2,.1,2.1,0,.52,paw,0],[.5,.13,1.7,1.9,.52,paw,380],[.8,.1,2.4,3.4,.52,paw,160]],
 [[.3,.05,1,.4,1.1,shoe,0],[.74,.08,1.2,1.2,.92,paw,240]],
 [[.3,.05,1,.4,1.1,shoe,0],[.74,.12,2.3,.5,.56,paw,320]]];
const walk=(box,tr)=>{let P=[],st=0,end=0;
 const build=()=>{const w=box.clientWidth,h=box.clientHeight;box.textContent='';P=[];if(w<120||h<70)return;const u=Math.min(46,Math.max(26,w*.058),h*.24);
  tr.forEach(([y,sw,f,ph,z,art,late])=>{const s=u*z,dx=s*(art===shoe?1.55:1.35),n=Math.floor((w-s*1.6)/dx),X=k=>s*.8+k*dx,Y=x=>h*(y+sw*Math.sin(x/w*Math.PI*2*f+ph));
   for(let k=0;k<=n;k++){const x=X(k),a=Math.atan2(Y(x+4)-Y(x-4),8),o=(k%2?1:-1)*s*.4,el=document.createElement('i');el.innerHTML=art;
    const px=x-Math.sin(a)*o,py=Math.min(h-s*.6,Math.max(s*.6,Y(x)+Math.cos(a)*o));el.style.cssText=`left:${(px-s/2).toFixed(1)}px;top:${(py-s/2).toFixed(1)}px;width:${s.toFixed(1)}px;height:${s.toFixed(1)}px`;el.firstChild.style.rotate=(a*180/Math.PI+90).toFixed(1)+'deg';
    box.append(el);P.push({el,t:late+k/n*3100,hop:0})}})};
 build();if('ResizeObserver'in window){let last=box.clientWidth+'/'+box.clientHeight;new ResizeObserver(()=>{const k=box.clientWidth+'/'+box.clientHeight;if(k!==last){last=k;build()}}).observe(box)}
 return{go(){if(st)return;st=1;box.classList.add('walked');end=performance.now()+4500;
   P.forEach(p=>{p.el.animate([{opacity:0,scale:1.9,translate:'-10px -16px',easing:'cubic-bezier(.5,0,.9,.6)'},{opacity:.85,scale:.84,translate:'0 0',offset:.2},{opacity:.8,scale:1.1,offset:.36},{opacity:.72,scale:1,offset:.52},{opacity:.34,scale:1}],{duration:1150,delay:p.t,fill:'backwards'});
    p.el.animate([{opacity:0,scale:.5},{opacity:.6,scale:.6,offset:.2},{opacity:0,scale:1.9}],{duration:800,delay:p.t+130,pseudoElement:'::after'})})},
  reset(){if(!st)return;st=0;box.classList.remove('walked');P.forEach(p=>p.el.getAnimations({subtree:true}).forEach(a=>a.cancel()))},
  /* once the walk is over, the prints near the pointer hop */
  near(x,y){const now=performance.now();if(!st||now<end)return;const b=box.getBoundingClientRect();if(x<b.left-40||x>b.right+40||y<b.top-40||y>b.bottom+40)return;
   P.forEach(p=>{const e=p.el,d=Math.hypot(b.left+e.offsetLeft+e.offsetWidth/2-x,b.top+e.offsetTop+e.offsetHeight/2-y);if(d<64&&now>p.hop){p.hop=now+900;e.animate([{},{translate:'0 -13px',scale:1.24,rotate:'9deg',opacity:.95,offset:.32},{translate:'0 0',scale:.9,opacity:.8,offset:.6},{}],{duration:720,easing:'cubic-bezier(.3,.7,.3,1)'})}})}}};
POH.shoe=shoe;
const C=[['fawn','ink'],['brown','cream'],['rust','card'],['blue','card']];
S.about[1]={name:'How a puppy comes home',end:'var(--blue)',html:()=>`<div class="st"><h2 class="disp" data-h>How a puppy <span>comes home</span></h2><ol>${steps().map(([t,p,a,m],i)=>`<li class="${i?'on-rust ':''}s${i+1}" style="--i:${i};--bg:var(--${C[i][0]});--fg:var(--${C[i][1]});--ac:currentColor">${edge(i)}<div class="st-t"><h3 class="disp">${t}</h3><div class="st-x"><p>${p}</p><p>${a}</p></div><div class="st-p" aria-hidden="true"></div></div><div class="st-m">${m}</div></li>`).join('')}</ol></div>`,
 init:root=>{const h=$('.st',root),L=$$('li',h),W=L.map((l,i)=>walk($('.st-p',l),TR[i]));if(POH.calm||document.body.classList.contains('map'))return;h.classList.add('go');let on=false,raf=0;
  const draw=()=>{raf=0;const R=L.map(l=>l.getBoundingClientRect()),v=innerHeight;
   L.forEach((l,i)=>{const r=R[i],c=R[i+1]?clamp((r.bottom-R[i+1].top)/(r.height*.82)):0,e=clamp((v-r.top)/r.height);l.style.setProperty('--c',c.toFixed(3));l.style.setProperty('--e',e.toFixed(3));if(e>.62&&c<.6)W[i].go();else if(e<.2)W[i].reset()})};
  const kick=()=>{if(on&&!raf)raf=requestAnimationFrame(draw)};new IntersectionObserver(([e])=>{on=e.isIntersecting;kick()},{rootMargin:'20%'}).observe(h);addEventListener('scroll',kick,{passive:true});addEventListener('resize',kick);
  L.forEach((l,i)=>l.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')W[i].near(e.clientX,e.clientY)}));draw()}};
})();
