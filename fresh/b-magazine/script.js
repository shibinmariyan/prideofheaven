/* Version B: Luxury magazine. Names, sex, litters and videos come from ../shared/content.js, wording from ../shared/copy.js; photos and alt text are local (index.html). */
(function(){
'use strict';
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)'),spread=matchMedia('(min-width:1000px) and (min-height:500px)');
const POH=window.POH,COPY=window.POH_COPY,ids=POH.dogs.map(d=>d.id),dog=id=>POH.dogs.find(d=>d.id===id);
const pages=$$('.page'),names=$$('.index a'),flow=$('.flow'),dogs=$('.dogs'),index=$('.index'),bar=$('.bar'),dock=$('.dock'),profile=$('.profile');
const still=()=>calm.matches,smooth=()=>still()?'instant':'smooth';
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ease:'power3.out'});
ScrollTrigger.config({ignoreMobileResize:true});
let current=ids[0],keep=false;

function mark(id){
  current=id;
  names.forEach(a=>{const on=a.dataset.dog===id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  pages.forEach(p=>p.classList.toggle('on',p.dataset.dog===id));
}
const page=id=>$('#dog-'+id),left=p=>p.offsetLeft-pages[0].offsetLeft;
function goTo(id,behavior){
  const p=page(id);mark(id);
  if(spread.matches){const f=$('.ph',p).getBoundingClientRect();scrollTo({top:scrollY+f.top-Math.max(90,(innerHeight-f.height)/2),behavior})}
  else flow.scrollTo({left:left(p),behavior});
}

/* ---- scroll scenes ---- */
const mm=gsap.matchMedia(),ok='(prefers-reduced-motion:no-preference)';
mm.add(ok,()=>{
  root.classList.add('motion');
  /* cover: the photo opens from its frame to the full screen; type and dog move at different depths */
  const frame=$('.frame'),phone=()=>innerWidth<innerHeight;
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.cover',start:'top top',end:()=>'+='+innerHeight*.68,scrub:.5,invalidateOnRefresh:true}});
  tl.fromTo(frame,{clipPath:()=>{frame.style.clipPath='';return getComputedStyle(frame).clipPath}},{clipPath:'inset(0px 0px 0px 0px)',duration:1,ease:'power1.inOut'},0)
    .to('.dog',{y:0,scale:1,duration:1,ease:'power1.inOut'},0)
    .fromTo('.mist',{scale:1.12},{scale:1,duration:1},0)
    .to('.stage h1',{y:()=>phone()?innerHeight*.012:-innerHeight*.03,duration:1},0)
    .to('.lede',{y:()=>phone()?-50:-innerHeight*.05,duration:1},0)
    .to('.lede',{autoAlpha:()=>phone()?0:1,duration:.3},.06);
  /* the cover drifts back as the next sheet slides over it */
  gsap.fromTo('.stage',{y:0},{y:()=>-innerHeight*.14,ease:'none',scrollTrigger:{trigger:'.dogs',start:'top bottom',end:'top top',scrub:true,invalidateOnRefresh:true}});
  gsap.from('.close h2',{yPercent:30,opacity:0,duration:1.1,scrollTrigger:{trigger:'.close',start:'top 92%'}});
  return()=>root.classList.remove('motion');
});
mm.add(ok+' and (min-width:1000px) and (min-height:500px)',()=>{
  pages.forEach((p,i)=>{
    const ph=$('.ph',p),img=$('img',ph);
    gsap.fromTo(ph,{clipPath:i%2?'inset(0% 100% 0% 0%)':'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.35,ease:'expo.out',clearProps:'clipPath',scrollTrigger:{trigger:p,start:'top 82%'}});
    gsap.fromTo(img,{yPercent:-5},{yPercent:4,ease:'none',scrollTrigger:{trigger:p,start:'top bottom',end:'bottom top',scrub:true}});
  });
});
mm.add(`${ok} and (max-width:999px), ${ok} and (max-height:499px)`,()=>{
  const seen=new Set();let arrived=false;
  const paint=()=>{
    const w=flow.clientWidth,x=flow.scrollLeft;
    pages.forEach(p=>{
      const d=gsap.utils.clamp(-1.2,1.2,(left(p)-x)/w);
      gsap.set($('img',p),{xPercent:d*-6});gsap.set($('h3',p),{x:d*w*.22});
      if(arrived&&d<.95&&!seen.has(p)){seen.add(p);gsap.fromTo($('.ph',p),{clipPath:'inset(0% 0% 100% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.2,ease:'expo.out',clearProps:'clipPath'})}
    });
  };
  pages.forEach(p=>gsap.set($('.ph',p),{clipPath:'inset(0% 0% 100% 0%)'}));
  ScrollTrigger.create({trigger:dogs,start:'top 62%',onEnter:()=>{arrived=true;paint()}});
  flow.addEventListener('scroll',paint,{passive:true});paint();
  return()=>{flow.removeEventListener('scroll',paint);gsap.set(pages.flatMap(p=>[$('.ph',p),$('img',p),$('h3',p)]),{clearProps:'all'})};
});

/* ---- which dog is in front ---- */
function sense(){
  if(keep||profile.open)return;
  let best,bd=1e9;
  if(spread.matches)pages.forEach(p=>{const r=$('.ph',p).getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight/2);if(d<bd){bd=d;best=p}});
  else{const x=flow.scrollLeft;pages.forEach(p=>{const d=Math.abs(left(p)-x);if(d<bd){bd=d;best=p}});if(x>=flow.scrollWidth-flow.clientWidth-4)best=pages[3]}
  if(best.dataset.dog!==current)mark(best.dataset.dog);
}
const family=$('.family'),later=[family,$('.about'),$('.gallery'),$('.voices'),$('.guides'),$('.close')];
let lastY=scrollY,inDogs=false,tick=0,quiet=false,spot=null;
function onScroll(){
  if(tick)return;tick=requestAnimationFrame(()=>{tick=0;
    const y=scrollY,r=dogs.getBoundingClientRect(),c=$('.close').getBoundingClientRect();
    if(!keep)inDogs=r.top<innerHeight*.5&&r.bottom>innerHeight*.5;
    if(spread.matches)sense();
    const down=y>lastY,near=r.top<innerHeight*.12,leaving=!still()&&!near&&r.top<innerHeight*.9,solid=near||(leaving&&y<lastY)||(leaving&&y===lastY&&bar.classList.contains('solid'));
    bar.classList.toggle('solid',solid);
    /* step aside while the cover title passes under it, and on the way down the laptop spread */
    if(leaving){if(y!==lastY)bar.classList.toggle('away',down)}
    else if(!near||r.top>-innerHeight*.3)bar.classList.remove('away');
    else if(Math.abs(y-lastY)>6)bar.classList.toggle('away',spread.matches&&down);
    /* past the star dogs the round buttons step aside while reading down and return on the way up */
    const f=family.getBoundingClientRect(),past=r.bottom<innerHeight*.7;
    if(Math.abs(y-lastY)>3)quiet=down;
    dock.classList.toggle('off',c.top<innerHeight*.92||(past&&quiet));
    /* the puppies part offers a call only */
    root.classList.toggle('no-wa',f.top<innerHeight*.75&&f.bottom>innerHeight*.12);
    if(!keep&&past)for(const e of later){const q=e.getBoundingClientRect();if(q.top<=innerHeight*.4&&q.bottom>innerHeight*.4)spot=[e,(innerHeight*.4-q.top)/q.height]}
    lastY=y;
  });
}
addEventListener('scroll',onScroll,{passive:true});flow.addEventListener('scroll',sense,{passive:true});

/* turning the device keeps the dog you were looking at */
let rt,size=innerWidth;
addEventListener('resize',()=>{
  if(innerWidth===size)return;size=innerWidth;keep=true;
  const id=current,was=inDogs,at=!was&&dogs.getBoundingClientRect().bottom<innerHeight*.7&&spot;clearTimeout(rt);
  rt=setTimeout(()=>{
    ScrollTrigger.refresh();
    if(was&&!spread.matches)scrollTo({top:dogs.getBoundingClientRect().top+scrollY,behavior:'instant'});
    if(was||!spread.matches)goTo(id,'instant');
    if(at){const q=at[0].getBoundingClientRect();scrollTo({top:scrollY+q.top+at[1]*q.height-innerHeight*.4,behavior:'instant'})}
    setTimeout(()=>{keep=false;mark(id);onScroll()},140);
  },220);
});

/* ---- pointing at a name brings its photo forward (laptop) ---- */
const plates=Object.fromEntries($$('.preview>div').map(e=>[e.dataset.dog,e]));let shown=null,z=1;
function show(id){
  if(!spread.matches||shown===id)return;
  if(shown)hide(shown);
  shown=id;flow.classList.toggle('quiet',!!id);
  if(!id){sense();return}
  mark(id);
  const e=plates[id],img=$('img',e);
  gsap.killTweensOf([e,img]);gsap.set(e,{visibility:'visible',zIndex:++z});
  if(still()){gsap.set(e,{clipPath:'inset(0% 0% 0% 0%)'});return}
  gsap.fromTo(e,{clipPath:'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.95,ease:'expo.out'});
  gsap.fromTo(img,{scale:1.12},{scale:1.02,duration:1.3,ease:'expo.out'});
}
function hide(id){const e=plates[id];gsap.killTweensOf(e);gsap.to(e,{clipPath:'inset(0% 0% 0% 100%)',duration:still()?0:.6,ease:'expo.out',onComplete:()=>gsap.set(e,{visibility:'hidden'})})}
let px=-1,py=-1;addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY},{passive:true});addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY},{passive:true});
const fine=e=>e.pointerType==='mouse'||e.pointerType==='pen';
const onScreen=id=>{const r=$('.ph',page(id)).getBoundingClientRect();return r.top<innerHeight*.6&&r.bottom>innerHeight*.4};
names.forEach(a=>{
  /* only a real pointer movement counts, not the page scrolling under a resting pointer */
  a.addEventListener('pointermove',e=>{if(fine(e)&&(e.clientX!==px||e.clientY!==py))show(a.dataset.dog)});
  a.addEventListener('focus',()=>{if(a.matches(':focus-visible')&&!keep)show(a.dataset.dog)});
  a.addEventListener('blur',()=>{if(!profile.open)show(null)});
  a.addEventListener('click',e=>{
    e.preventDefault();const id=a.dataset.dog;
    if(!spread.matches){goTo(id,smooth());return}
    /* touch on a wide tablet: the first tap brings the photo forward, the next opens it */
    if(e.pointerType==='touch'&&!(current===id&&onScreen(id))){goTo(id,smooth());return}
    open(id,shown===id?plates[id]:$('.ph',page(id)),a);
  });
});
$('.index ul').addEventListener('pointerleave',()=>{if(!profile.open)show(null)});
index.addEventListener('pointermove',e=>{
  if(!shown||!fine(e)||still())return;
  gsap.to($('img',plates[shown]),{xPercent:(e.clientX/innerWidth-.2)*-3,yPercent:(e.clientY/innerHeight-.5)*-3,duration:.9,overwrite:'auto'});
});

/* ---- profile ---- */
const photo=$('.p-photo'),nameEl=$('#p-name'),sexEl=$('.p-sex'),dl=$('dl',profile),say=$('[role=status]',profile),shutBtn=$('.shut',profile),pnav=$('.p-nav');
let [front,back]=$$('.lay',profile),pid,opener,busy=false,pushed=false,flight=null;
const step=(id,n)=>ids[(ids.indexOf(id)+n+4)%4];
function lay(el,id){
  if(el.dataset.dog===id)return;el.dataset.dog=id;
  const s=$('.ph img',page(id)),i=$('img',el);i.width=s.getAttribute('width');i.height=s.getAttribute('height');i.alt=s.alt;i.src='img/'+id+'.webp';
}
function words(id){
  const d=dog(id);pid=id;nameEl.textContent=d.name;sexEl.textContent=d.sex;sexEl.hidden=!d.sex;
  dl.replaceChildren(...Object.entries(COPY.dogs.pending).map(([k,v])=>{const r=document.createElement('div'),t=document.createElement('dt'),x=document.createElement('dd');t.textContent=k;x.textContent=v;x.classList.toggle('todo',v[0]==='[');r.append(t,x);return r}));
  [['.prev',-1,'Previous dog: '],['.next',1,'Next dog: ']].forEach(([s,n,l])=>{const b=$(s,profile),nm=dog(step(id,n)).name;$('span',b).textContent=nm;b.setAttribute('aria-label',l+nm)});
}
const lines=()=>[nameEl,sexEl,...dl.children];
const riseIn=delay=>{gsap.killTweensOf(lines());gsap.fromTo(lines(),{yPercent:i=>i?0:100,y:i=>i?16:0,opacity:i=>i?0:1},{yPercent:0,y:0,opacity:1,duration:.85,stagger:.05,delay,ease:'expo.out'})};
function lock(on){
  const w=innerWidth-root.clientWidth;root.classList.toggle('locked',on);
  document.body.style.paddingRight=on&&w?w+'px':'';
}
const box=r=>({left:r.left,top:r.top,width:r.width,height:r.height});
function open(id,from,by){
  if(profile.open||busy)return;
  busy=true;opener=by;mark(id);
  const a=box(from.getBoundingClientRect());
  lay(front,id);lay(back,step(id,1));front.style.zIndex=2;back.style.zIndex=1;
  words(id);lock(true);profile.showModal();nameEl.focus({preventScroll:true});
  history.scrollRestoration='manual';history.pushState({poh:id},'');history.scrollRestoration='manual';pushed=true;
  const done=()=>{busy=false;flight=null;from.style.visibility='';gsap.set(photo,{clearProps:'all'});show(null)};
  if(still()){gsap.set(lines(),{clearProps:'all'});done();return}
  const b=box(photo.getBoundingClientRect());
  if(from.classList.contains('ph'))from.style.visibility='hidden';
  gsap.fromTo(profile,{'--veil':0},{'--veil':1,duration:.6,ease:'power2.out'});
  gsap.fromTo([shutBtn,pnav],{opacity:0},{opacity:1,duration:.5,delay:.6});
  riseIn(.56);
  gsap.set(photo,{position:'fixed',margin:0});
  flight=gsap.fromTo(photo,a,{...b,duration:1,ease:'expo.inOut',onComplete:done});
}
function shut(viaBack){
  if(!profile.open||busy&&!viaBack)return;
  if(flight){flight.progress(1)}busy=true;keep=true;
  if(!viaBack&&pushed){pushed=false;history.scrollRestoration='manual';history.back()}pushed=false;
  goTo(pid,'instant');
  const to=$('.ph',page(pid)),fromPage=opener&&opener.classList.contains('is-open');
  const end=()=>{
    to.style.visibility='';gsap.set([photo,shutBtn,pnav,...lines()],{clearProps:'all'});profile.close();lock(false);profile.style.removeProperty('--veil');busy=false;
    (fromPage?$('.open',page(pid)):names.find(n=>n.dataset.dog===pid)).focus({preventScroll:true});show(null);setTimeout(()=>{keep=false;onScroll()},120);
  };
  if(still()){end();return}
  gsap.killTweensOf(to);gsap.set(to,{clipPath:'none',visibility:'hidden'});
  const a=box(photo.getBoundingClientRect()),b=box(to.getBoundingClientRect());
  gsap.killTweensOf([...lines(),shutBtn,pnav,profile]);
  gsap.to([...lines(),shutBtn,pnav],{opacity:0,duration:.25});
  gsap.to(profile,{'--veil':0,duration:.6,delay:.15});
  gsap.set(photo,{position:'fixed',margin:0});
  gsap.fromTo(photo,a,{...b,duration:.8,ease:'expo.inOut',onComplete:()=>{gsap.set(to,{clearProps:'clipPath'});end()}});
}
/* page turn: the incoming photo is wiped in over the current one; the same function serves drag, buttons and keys */
let dir=0;
function wipe(p){
  back.style.clipPath=dir>0?`inset(0% 0% 0% ${100-p*100}%)`:`inset(0% ${100-p*100}% 0% 0%)`;
  gsap.set($('img',back),{xPercent:dir*(1-p)*18});gsap.set($('img',front),{xPercent:-dir*p*18});
  gsap.set(lines(),{opacity:1-Math.min(1,p*1.6)});
}
function arm(d){gsap.killTweensOf(lines());dir=d;lay(back,step(pid,d));back.style.zIndex=3;front.style.zIndex=2}
function settle(p,go){
  busy=true;const o={p};
  gsap.to(o,{p:go?1:0,duration:still()?0:go?.8*(1-p*.5):.4,ease:go?'power3.out':'power2.out',onUpdate:()=>wipe(o.p),onComplete:()=>{
    if(go){
      [front,back]=[back,front];words(step(pid,dir));mark(pid);history.replaceState({poh:pid},'');say.textContent=dog(pid).name;
      still()?gsap.set(lines(),{clearProps:'all'}):riseIn(0);
    }else gsap.set(lines(),{opacity:1,y:0,yPercent:0});
    front.style.zIndex=2;back.style.zIndex=1;gsap.set([front,back],{clearProps:'clipPath'});gsap.set($$('.lay img',profile),{xPercent:0});
    dir=0;busy=false;
  }});
}
function turn(d){if(busy||drag&&drag.on)return;arm(d);wipe(0);settle(0,true)}
$('.prev',profile).addEventListener('click',()=>turn(-1));$('.next',profile).addEventListener('click',()=>turn(1));
let drag=null;
photo.addEventListener('pointerdown',e=>{if(busy||e.button)return;drag={x:e.clientX,y:e.clientY,t:e.timeStamp,p:0,on:false}});
photo.addEventListener('pointermove',e=>{
  if(!drag)return;const dx=e.clientX-drag.x;
  if(!drag.on){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-drag.y))return;drag.on=true;photo.setPointerCapture(e.pointerId)}
  const d=dx<0?1:-1;if(d!==dir)arm(d);
  drag.p=Math.min(1,Math.abs(dx)/photo.clientWidth);wipe(drag.p);
});
const drop=e=>{if(!drag)return;const g=drag;drag=null;if(!g.on)return;const v=Math.abs(e.clientX-g.x)/Math.max(1,e.timeStamp-g.t);settle(g.p,e.type==='pointerup'&&(g.p>.24||(v>.45&&g.p>.05)))};
photo.addEventListener('pointerup',drop);photo.addEventListener('pointercancel',drop);
pages.forEach(p=>{
  const id=p.dataset.dog,ph=$('.ph',p),b=$('.open',p);
  ph.addEventListener('click',()=>{!spread.matches&&id!==current?goTo(id,smooth()):open(id,ph,b)});
  b.addEventListener('click',()=>open(id,ph,b));
});
shutBtn.addEventListener('click',()=>shut());
profile.addEventListener('cancel',e=>{e.preventDefault();shut()});
profile.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'){e.preventDefault();turn(1)}else if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}
  else if(e.key==='Escape'){e.preventDefault();shut()}
});
addEventListener('popstate',()=>{if(profile.open&&pushed)shut(true)});
/* closing returns to the dog last shown, so the browser must not restore the old scroll position */
ScrollTrigger.clearScrollMemory('manual');
if(history.state&&history.state.poh)history.replaceState(null,'');

/* keep Tab inside whichever dialog is open */
$$('dialog').forEach(d=>d.addEventListener('keydown',e=>{
  if(e.key!=='Tab')return;const f=$$('a[href],button',d).filter(x=>x.offsetParent!==null),a=document.activeElement;
  if(e.shiftKey&&(a===f[0]||!f.includes(a))){e.preventDefault();f[f.length-1].focus()}
  else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}
}));

/* ---- menu ---- */
const menu=$('.menu'),mbtn=$('.menu-btn');let mz=1;
function plate(k,first){
  if(menu.dataset.p===k&&!first)return;menu.dataset.p=k;
  const i=$(`.menu-plate [data-p=${k}]`);gsap.killTweensOf(i);i.style.zIndex=++mz;
  gsap.fromTo(i,{clipPath:'inset(0% 0% 100% 0%)',scale:1.08},{clipPath:'inset(0% 0% 0% 0%)',scale:1,duration:still()?0:1,ease:'expo.out'});
}
mbtn.addEventListener('click',()=>{
  lock(true);menu.showModal();plate('mambo',true);
  if(still())return;
  gsap.fromTo(menu,{clipPath:'inset(0% 0% 100% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.8,ease:'expo.out',clearProps:'clipPath'});
  gsap.fromTo($$('li>*',menu),{y:26,opacity:0},{y:0,opacity:1,duration:.8,stagger:.03,delay:.1,clearProps:'all'});
});
function closeMenu(then){
  const end=()=>{menu.close();gsap.set(menu,{clearProps:'clipPath'});lock(false);mbtn.focus({preventScroll:true});if(then)then()};
  if(still()||then){end();return}
  gsap.to(menu,{clipPath:'inset(0% 0% 100% 0%)',duration:.45,ease:'power3.in',onComplete:end});
}
$('.shut',menu).addEventListener('click',()=>closeMenu());
menu.addEventListener('cancel',e=>{e.preventDefault();closeMenu()});
$$('nav a',menu).forEach(a=>['pointerenter','focus'].forEach(t=>a.addEventListener(t,()=>plate(a.dataset.plate))));

/* in-page links: land on the section's own top edge and move the reading position there */
const land={'#top':null,'#dogs':'#h2','#puppies':'#h-puppies','#about':'#h-about','#gallery':'#h-gallery','#reviews':'#h-reviews','#guides':'#h-guides','#contact':'#h-contact'};
$$('a[href^="#"]').forEach(a=>{
  const h=a.getAttribute('href');if(!(h in land))return;
  a.addEventListener('click',e=>{
    e.preventDefault();
    const go=()=>{
      const el=$(h),top=h==='#top'?0:h==='#contact'?root.scrollHeight:el.getBoundingClientRect().top+scrollY+(h==='#dogs'&&spread.matches?innerHeight*.12:0);
      scrollTo({top,behavior:smooth()});
      const f=land[h]&&$(land[h]);if(f){f.tabIndex=-1;f.focus({preventScroll:true})}
    };
    menu.contains(a)?closeMenu(go):go();
  });
});
let ref;const refresh=(ms=0)=>{clearTimeout(ref);ref=setTimeout(()=>ScrollTrigger.refresh(),ms)};

/* ---- puppies ---- */
const letters=$$('.letters button'),brood=$('.brood'),num=$('.num'),unit=$('.unit'),sexes=$$('.sex button'),openLitter=POH.litters[0],W=COPY.puppies;
function litter(k){
  if(family.dataset.show===k)return;family.dataset.show=k;
  letters.forEach(b=>b.setAttribute('aria-pressed',b.dataset.litter===k));
  const p=$(`[data-panel="${k}"]`);
  if(!still()){
    const kids=[...p.children].filter(e=>!e.matches('.brood,.join'));gsap.killTweensOf(kids);
    gsap.fromTo(kids,{y:22,opacity:0},{y:0,opacity:1,duration:.8,stagger:.06,ease:'expo.out',clearProps:'transform,opacity'});
  }
  refresh(60);
}
letters.forEach(b=>b.addEventListener('click',()=>litter(b.dataset.litter)));
$$('[data-open]').forEach(a=>a.addEventListener('click',e=>{
  e.preventDefault();litter(a.dataset.open);const b=letters[0];b.focus({preventScroll:true});
  scrollTo({top:family.getBoundingClientRect().top+scrollY,behavior:smooth()});
}));
$$('.parent').forEach(p=>{const b=$('button',p);b.addEventListener('click',()=>{
  const on=!p.classList.contains('is-open');p.classList.toggle('is-open',on);b.setAttribute('aria-expanded',on);
  p.parentNode.parentNode.classList.toggle(p.id==='father'?'fo':'mo',on);
})});
/* available = males + females, worked out from the litter's own numbers */
const free={all:openLitter.males+openLitter.females,male:openLitter.males,female:openLitter.females};
function sex(k){
  brood.dataset.sex=k;sexes.forEach(b=>b.setAttribute('aria-pressed',b.dataset.sex===k));
  const n=String(free[k]),u=(k==='all'?'':W[k].toLowerCase()+' ')+W.available,put=()=>{num.textContent=n;unit.textContent=u};
  gsap.killTweensOf([num,unit]);
  if(still()||num.textContent===n&&unit.textContent===u){put();gsap.set([num,unit],{clearProps:'all'});return}
  gsap.to([num,unit],{y:-18,opacity:0,duration:.18,ease:'power2.in',onComplete:()=>{put();gsap.fromTo([num,unit],{y:26,opacity:0},{y:0,opacity:1,duration:.7,stagger:.05,ease:'expo.out',clearProps:'all'})}});
}
sexes.forEach(b=>b.addEventListener('click',()=>sex(b.dataset.sex)));
num.textContent=free.all;$('[data-size]').textContent=openLitter.size;

/* ---- gallery walk ---- */
const walk=$('.walk'),hangs=$$('.hang'),step1=$('.path i'),gPrev=$('.g-prev'),gNext=$('.g-next'),gSay=$('.gallery [role=status]');
let lit=-1,mine=false,held=null,moved=false;
const far=()=>walk.scrollWidth-walk.clientWidth,mid=h=>h.offsetLeft-walk.offsetLeft+h.offsetWidth/2;
/* the point you stand at slides from the left edge to the right edge, so the first and last pictures get their turn too */
function stroll(){
  const M=far(),x=walk.scrollLeft,at=x+walk.clientWidth*(M>0?x/M:0);
  let b=0,d=1e9;hangs.forEach((h,i)=>{const v=Math.abs(mid(h)-at);if(v<d){d=v;b=i}});
  step1.style.left=(M>0?x/M:0)*88+'%';
  if(b!==lit){lit=b;hangs.forEach((h,i)=>h.classList.toggle('lit',i===b));gPrev.setAttribute('aria-disabled',b===0);gNext.setAttribute('aria-disabled',b===hangs.length-1)}
}
const spotFor=i=>mid(hangs[i])/(1+walk.clientWidth/far());
function visit(i,talk){
  i=Math.max(0,Math.min(hangs.length-1,i));mine=true;gsap.killTweensOf(walk);
  walk.scrollTo({left:i===0?0:i===hangs.length-1?far():spotFor(i),behavior:smooth()});
  if(talk)gSay.textContent=$('.mat',hangs[i]).getAttribute('aria-label')+', '+(i+1)+' of '+hangs.length;
}
walk.addEventListener('scroll',stroll,{passive:true});
gPrev.addEventListener('click',()=>visit(lit-1,true));gNext.addEventListener('click',()=>visit(lit+1,true));
walk.addEventListener('keydown',e=>{
  const to={ArrowRight:lit+1,ArrowLeft:lit-1,Home:0,End:hangs.length-1}[e.key];if(to===undefined)return;
  e.preventDefault();visit(to,true);
});
hangs.forEach((h,i)=>$('.mat',h).addEventListener('focus',e=>{if(e.target.matches(':focus-visible'))visit(i)}));
walk.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))mine=true},{passive:true});
walk.addEventListener('touchstart',()=>{mine=true},{passive:true});
/* drag with a mouse; touch uses the browser's own swipe, so the page still scrolls up and down */
walk.addEventListener('pointerdown',e=>{moved=false;if(e.pointerType!=='mouse'||e.button)return;mine=true;gsap.killTweensOf(walk);held={x:e.clientX,s:walk.scrollLeft,v:0,px:e.clientX,t:e.timeStamp}});
addEventListener('pointermove',e=>{
  if(!held)return;const d=e.clientX-held.x;
  if(!moved){if(Math.abs(d)<6)return;moved=true;walk.classList.add('held')}
  const dt=Math.max(1,e.timeStamp-held.t);held.v=.7*held.v+.3*(e.clientX-held.px)/dt;held.px=e.clientX;held.t=e.timeStamp;
  walk.scrollLeft=held.s-d;
});
addEventListener('pointerup',e=>{
  if(!held)return;const v=e.timeStamp-held.t>80?0:held.v;held=null;walk.classList.remove('held');
  if(moved&&!still()&&Math.abs(v)>.05)gsap.to(walk,{scrollLeft:gsap.utils.clamp(0,far(),walk.scrollLeft-v*420),duration:1.1,ease:'power3.out'});
});
walk.addEventListener('dragstart',e=>e.preventDefault());
walk.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);

/* films: nothing is requested until a film is pressed. From a local file, or when offline, the link opens YouTube itself */
let film=null;
function stopFilm(){if(!film)return;clearTimeout(film.t);film.f.remove();film.a.classList.remove('playing');film=null}
function away(h,id){ // "Watch on YouTube" under the picture
  const sm=$('.tag small',h);if(!sm)return;const l=document.createElement('a');
  l.className='fell';l.href='https://www.youtube.com/watch?v='+id;l.target='_blank';l.rel='noopener';l.textContent=COPY.gallery.fallback;sm.replaceWith(l);
}
$$('.hang[data-video]').forEach(h=>{
  const a=$('.mat',h),id=h.dataset.video;
  a.addEventListener('click',e=>{
    if(!/^https?:$/.test(location.protocol)||!navigator.onLine||a.dataset.dead)return;
    e.preventDefault();if(film&&film.a===a)return;stopFilm();
    const i=$('img',a),f=document.createElement('iframe');
    f.title=a.getAttribute('aria-label').replace('Play ','');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
    f.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    f.style.cssText=`left:${i.offsetLeft}px;top:${i.offsetTop}px;width:${i.offsetWidth}px;height:${i.offsetHeight}px`;
    f.addEventListener('load',()=>f.contentWindow.postMessage(JSON.stringify({event:'listening',id}),'https://www.youtube-nocookie.com'));
    a.append(f);a.classList.add('playing');away(h,id);
    film={a,f,id,t:setTimeout(()=>dead(),9000)};
  });
});
function dead(){if(!film)return;const {a}=film;stopFilm();a.dataset.dead=1;gSay.textContent=COPY.gallery.fallback}
addEventListener('message',e=>{
  if(!film||e.origin!=='https://www.youtube-nocookie.com'||e.source!==film.f.contentWindow)return;
  clearTimeout(film.t);let d;try{d=JSON.parse(e.data)}catch(_){return}
  if(d.event==='onError')dead();
});

/* photos open full screen */
const viewer=$('.viewer'),vImg=$('.v-pic img'),vSay=$('.v-bar p'),shots=hangs.filter(h=>h.dataset.photo);let vi=0,vPushed=false,vBusy=false,sw=null;
function hangUp(i,d){
  vi=(i+shots.length)%shots.length;const s=$('img',shots[vi]);
  vImg.width=s.getAttribute('width');vImg.height=s.getAttribute('height');vImg.src=s.getAttribute('src');vImg.alt=s.alt;vSay.textContent=`Placeholder photo ${vi+1} of ${shots.length}`;
  if(d&&!still())gsap.fromTo(vImg,{x:d*60,opacity:0},{x:0,opacity:1,duration:.7,ease:'expo.out',clearProps:'all'});
}
const morph=()=>{const a=$('img',shots[vi]).getBoundingClientRect(),b=vImg.getBoundingClientRect();return{x:a.left+a.width/2-b.left-b.width/2,y:a.top+a.height/2-b.top-b.height/2,scale:a.width/b.width}};
shots.forEach((h,i)=>$('.mat',h).addEventListener('click',e=>{
  e.preventDefault();if(viewer.open)return;hangUp(i);lock(true);viewer.showModal();history.scrollRestoration='manual';history.pushState({view:1},'');vPushed=true;
  if(!still()){gsap.from(vImg,{...morph(),duration:.9,ease:'expo.out',clearProps:'all'});gsap.fromTo(viewer,{backgroundColor:'rgba(243,245,246,0)'},{backgroundColor:'rgba(243,245,246,1)',duration:.5,clearProps:'all'});gsap.from([$('.v-bar'),$('.shut',viewer)],{opacity:0,duration:.5,delay:.3,clearProps:'all'})}
}));
function vShut(back){
  if(!viewer.open||vBusy)return;vBusy=true;if(!back&&vPushed){vPushed=false;history.back()}vPushed=false;
  walk.scrollLeft=spotFor(hangs.indexOf(shots[vi]));mine=true;
  const end=()=>{vBusy=false;gsap.set([vImg,viewer,$('.v-bar'),$('.shut',viewer)],{clearProps:'all'});viewer.close();lock(false);$('.mat',shots[vi]).focus({preventScroll:true})};
  if(still()){end();return}
  gsap.killTweensOf(vImg);gsap.to([$('.v-bar'),$('.shut',viewer)],{opacity:0,duration:.2});gsap.to(viewer,{backgroundColor:'rgba(243,245,246,0)',duration:.5});
  gsap.to(vImg,{...morph(),duration:.55,ease:'power3.inOut',onComplete:end});
}
$('.v-prev').addEventListener('click',()=>hangUp(vi-1,-1));$('.v-next').addEventListener('click',()=>hangUp(vi+1,1));
$('.shut',viewer).addEventListener('click',()=>vShut());
viewer.addEventListener('cancel',e=>{e.preventDefault();vShut()});
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();hangUp(vi+1,1)}else if(e.key==='ArrowLeft'){e.preventDefault();hangUp(vi-1,-1)}else if(e.key==='Escape'){e.preventDefault();vShut()}});
addEventListener('popstate',()=>{if(viewer.open)vShut(true)});
const vp=$('.v-pic');
vp.addEventListener('pointerdown',e=>{sw=e.isPrimary?{x:e.clientX,y:e.clientY}:null});
vp.addEventListener('pointerup',e=>{if(!sw)return;const dx=e.clientX-sw.x,dy=e.clientY-sw.y;sw=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)hangUp(vi+(dx<0?1:-1),dx<0?1:-1)});
vp.addEventListener('pointercancel',()=>{sw=null});

/* ---- customer feedback: the chosen words trade places with the large ones ---- */
const voices=$$('.quotes li');let vv=false;
function speak(li){
  if(li.classList.contains('big')||vv)return;const old=$('.quotes .big');
  const swap=()=>{voices.forEach(v=>{const on=v===li;v.classList.toggle('big',on);$('button',v).setAttribute('aria-pressed',on)})};
  if(still()){swap();return}
  vv=true;
  gsap.to([$('.q',old),$('.q',li)],{opacity:0,y:-14,duration:.28,ease:'power2.in',onComplete:()=>{
    swap();gsap.set([$('.q',old),$('.q',li)],{clearProps:'all'});
    const t=SplitText.create($('.q',li),{type:'lines',mask:'lines',linesClass:'ql'});
    gsap.from($('.q',old),{opacity:0,y:16,duration:.6,clearProps:'all'});
    gsap.from(t.lines,{yPercent:105,duration:1.05,stagger:.08,ease:'expo.out',onComplete:()=>{t.revert();vv=false}});
  }});
}
voices.forEach(v=>$('button',v).addEventListener('click',()=>speak(v)));

/* ---- guides ---- */
$$('.row').forEach((r,i)=>{
  const b=$('button',r),set=on=>{r.classList.toggle('is-open',on);b.setAttribute('aria-expanded',on)};
  set(i===0);b.addEventListener('click',()=>{set(!r.classList.contains('is-open'));refresh(700)});
});

/* ---- closing: pages that are still to come ---- */
const laterNote=$('.later-note');let ln;laterNote.textContent='';
$$('.more-links button').forEach(b=>b.addEventListener('click',()=>{clearTimeout(ln);laterNote.classList.add('on');laterNote.textContent=b.textContent+': '+COPY.closing.linkNote.charAt(0).toLowerCase()+COPY.closing.linkNote.slice(1);ln=setTimeout(()=>{laterNote.classList.remove('on')},6000)}));

/* ---- scroll scenes for the later sections ---- */
gsap.registerPlugin(SplitText);
mm.add(ok,()=>{
  const wide=innerWidth>=1000&&innerHeight>=500;
  const splits=[];
  const lines=(el,start='top 86%')=>{const t=SplitText.create(el,{type:'lines',mask:'lines',linesClass:'ln2'});splits.push(t);gsap.from(t.lines,{yPercent:105,duration:1.15,stagger:.09,ease:'expo.out',scrollTrigger:{trigger:el,start,once:true},onComplete:()=>t.revert()})};
  const go=()=>{
    ['#h-puppies','#h-gallery','#h-guides'].forEach(q=>lines($(q)));
    /* family tree: the two portraits meet, the line draws down and the litter lands on it one by one */
    gsap.from('.letters button',{y:30,opacity:0,duration:.9,stagger:.08,clearProps:'transform,opacity',scrollTrigger:{trigger:'.letters',start:'top 88%',once:true}});
    gsap.fromTo('#father .face,#mother .face',{clipPath:i=>i?'inset(0% 0% 0% 100%)':'inset(0% 100% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.3,ease:'expo.out',clearProps:'clipPath',scrollTrigger:{trigger:'.pair',start:'top 78%',once:true}});
    gsap.fromTo('.join i',{clipPath:'inset(0% 0% 100% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.8,ease:'power2.inOut',clearProps:'clipPath',scrollTrigger:{trigger:'.join',start:'top 84%',once:true}});
    const rail=$('.brood .rail'),t=gsap.timeline({scrollTrigger:{trigger:rail,start:'top 80%',once:true},onComplete:()=>gsap.set([rail,...$$('i',rail),...$$('.lb',rail)],{clearProps:'all'})});
    t.fromTo(rail,{clipPath:'inset(-60px 50% 100% 50%)'},{clipPath:'inset(-60px 0% -20px 0%)',duration:1.1,ease:'expo.inOut'},.2)
     .from($$('i',rail),{scale:0,transformOrigin:'50% 0%',duration:.7,stagger:.07,ease:'back.out(1.8)'},.8)
     .from($$('.lb',rail),{opacity:0,y:8,duration:.5,stagger:.1},1.2);
    if(wide)gsap.fromTo('.brood img',{scale:1.05,transformOrigin:'50% 100%'},{scale:1,ease:'none',scrollTrigger:{trigger:'.brood',start:'top bottom',end:'bottom bottom',scrub:true}});
    /* about: the picture opens from the dog up to the man who bred it */
    gsap.from('.kk>span',{yPercent:18,opacity:0,duration:1.2,stagger:.12,ease:'expo.out',clearProps:'all',scrollTrigger:{trigger:'.kk',start:'top 84%',once:true}});
    gsap.fromTo('.kiran',{clipPath:'inset(58% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:wide?{trigger:'.about',start:'top 62%',end:'top 6%',scrub:.4}:{trigger:'.kiran',start:'top 84%',end:()=>'+='+innerHeight*.3,scrub:.4}});
    gsap.from('.kci',{opacity:0,y:14,duration:.9,scrollTrigger:{trigger:'.kci',start:'top 92%',once:true}});
    /* feedback: the opening mark settles as the words arrive */
    gsap.from('.quotes .big button',{y:36,opacity:0,duration:1.1,ease:'expo.out',clearProps:'all',scrollTrigger:{trigger:'.quotes',start:'top 80%',once:true}});
    /* gallery: on a laptop the walk starts by itself while the page scrolls, until you take over */
    if(spread.matches)ScrollTrigger.create({trigger:'.walk',start:'top 24%',end:'bottom top',onUpdate:q=>{if(!mine)walk.scrollLeft=q.progress*innerWidth*.7}});
  };
  let on=true;const c=gsap.context(()=>{});(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{if(on)c.add(go)});
  return()=>{on=false;c.revert();splits.forEach(t=>t.revert())};
});

const waW=()=>root.style.setProperty('--wa',$('.quick .wa').offsetWidth+'px');waW();if(document.fonts)document.fonts.ready.then(waW);
mark(current);onScroll();stroll();
addEventListener('load',()=>ScrollTrigger.refresh());
})();
