/* Version A: Cinematic showroom. One light, one stage, one render function. */
(function(){
'use strict';
var root=document.documentElement;
if(!window.gsap||!window.HTMLDialogElement){root.className='';return}   // plain readable page if the library is missing
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var clamp=function(v,a,b){return v<a?a:v>b?b:v},mix=function(a,b,t){return a+(b-a)*t},
    ease=function(x,a,b){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
var mq=matchMedia('(prefers-reduced-motion:reduce)'),calm=mq.matches,land=matchMedia('(orientation:landscape)');
mq.addEventListener('change',function(){location.reload()});
if(calm)root.classList.add('calm');

var film=$('.film'),show=$('#dogs'),heroText=$('.hero-text'),stage=$('.stage'),stage0=stage;
if(calm){stage=stage0.cloneNode(true);show.insertBefore(stage,show.firstChild);var d0=$('.dog img',stage);d0.alt=''}
var dogs=$$('.dog',stage).map(function(el){var i=$$('img',el);return{el:el,id:el.dataset.dog,turn:$('.turn',el),L:i[1],R:i[2]}}),
    N=dogs.length,who=$$('.who'),rail=$$('.rail button'),say=$('#say'),count=$('.count b'),fill=$('.count u'),
    glow=$('.glow',stage),beam=$('.beam',stage),floor=$('.floor',stage),h1=$('.h1',stage),h2=$('.h2',stage),sweep=$('.sweep',stage),
    uiBits=[$('.show-head'),$('.pair'),$('.rail')];
var data={};(window.POH?POH.dogs:[]).forEach(function(d){data[d.id]=d});

/* pos: which dog is on stage (0 to 3, loops). lx, ly: where the light stands (-1 to 1). power: 0 dark, 1 lit. p: scroll, 0 opening, 1 showroom */
var S={pos:0,lx:calm?-.4:-1.5,ly:0,power:calm?1:0,p:0,intro:calm?1:0},want={lx:-.5,ly:0,p:0},touched=0,cur=0,W=innerWidth,H=innerHeight,dirty=true,lastUi=-1;

function wrap(d){return d-N*Math.round(d/N)}
function lights(o,L,R,power,lx){L.style.opacity=(power*clamp(.74-lx*.6,.06,1)).toFixed(3);R.style.opacity=(power*clamp(.30+lx*.62,.02,.96)).toFixed(3)}

function render(t){
  var frac=S.pos-Math.round(S.pos),turning=Math.sin(Math.PI*Math.abs(frac)),p=S.p,cam=ease(p,0,1),L=land.matches;
  // while dogs change, the light crosses the stage with them
  var lx=clamp(S.lx+(calm?0:-frac*2.6*turning),-1.35,1.35),step=W*(L?.5:.86);
  dogs.forEach(function(d,i){
    var o=wrap(i-S.pos),a=Math.abs(o),on=calm?i===cur:a<.98&&(i===0||p>.02||a<.5);
    d.el.style.visibility=on?'visible':'hidden';if(!on)return;
    var hero=i===0?1-cam:0,seen=calm?1:1-ease(a,.3,.92),x=calm?0:Math.sign(o)*Math.pow(a,1.18)*step,sc=calm?1:1-.2*ease(a,0,1);
    // opening: the camera starts a little further back and pushes in
    var push=1-.075*hero+.05*Math.sin(Math.PI*cam)*(i===0?1:0)-.03*(1-S.intro);
    x+=hero*(L?W*.055:0)-S.lx*(calm?0:W*.006);
    var y=(calm?0:-S.ly*H*.006)+hero*(L?0:H*.004);
    d.turn.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0) scale('+(sc*push).toFixed(4)+')';
    d.turn.style.opacity=(seen*(calm?1:S.intro)).toFixed(3);
    lights(d,d.L,d.R,S.power*(1-.75*ease(a,.05,.6))*mix(.96,1,cam),lx);
  });
  if(calm)return;
  glow.style.opacity=(S.power*mix(.5,1,cam)*(1-.35*turning)).toFixed(3);
  glow.style.transform='translate3d('+(lx*W*.13).toFixed(1)+'px,'+(-p*H*.03+S.ly*H*.02).toFixed(1)+'px,0) scale('+mix(.66,1.06,cam).toFixed(4)+')';
  beam.style.opacity=(S.power*mix(.75,1,cam)).toFixed(3);
  beam.style.transform='translate3d('+(lx*W*.16).toFixed(1)+'px,0,0) rotate('+(lx*9).toFixed(2)+'deg) scaleX('+mix(.62,1,cam).toFixed(3)+')';
  floor.style.opacity=(S.power*mix(.35,1,cam)).toFixed(3);
  floor.style.transform='translate3d('+(lx*W*.08).toFixed(1)+'px,0,0) scaleX('+mix(.6,1,cam).toFixed(3)+')';
  h1.style.opacity=(S.power*.22).toFixed(3);h1.style.transform='translate3d('+(Math.sin(t*.05)*W*.05-S.lx*10-frac*W*.12).toFixed(1)+'px,'+(-p*H*.05).toFixed(1)+'px,0)';
  h2.style.opacity=(S.power*.17).toFixed(3);h2.style.transform='translate3d('+(Math.cos(t*.043)*W*.08-S.lx*26-frac*W*.3).toFixed(1)+'px,'+(-p*H*.22).toFixed(1)+'px,0) scale('+mix(1,1.3,cam).toFixed(3)+')';
  sweep.style.opacity=(turning*.95).toFixed(3);sweep.style.transform='translate3d('+((frac<0?-1-frac:1-frac)*(frac?1:0)*W*.95).toFixed(1)+'px,0,0) rotate(9deg)';
}
function renderUi(){
  var p=S.p,L=land.matches;
  if(!calm){heroText.style.opacity=(1-ease(p,.03,.26)).toFixed(3);heroText.style.transform='translate3d(0,'+(p*H*.8).toFixed(1)+'px,0)';heroText.style.visibility=p>.28?'hidden':'visible'}
  var u=calm?1:ease(p,.5,.92);
  uiBits.forEach(function(e){e.style.opacity=u.toFixed(3)});
  who.forEach(function(e,i){
    var o=wrap(i-S.pos),a=Math.abs(o),v=calm?(i===cur?1:0):1-ease(a,.12,.55);
    e.classList.toggle('on',v>0||false);e.style.opacity=(v*u).toFixed(3);
    if(!calm)e.style.transform='translate3d('+(o*W*(L?.2:.42)).toFixed(1)+'px,0,0)';
  });
  fill.style.transform='scaleX('+((clamp(((S.pos%N)+N)%N,0,N)+1>N?1:(((S.pos%N)+N)%N+1)/N)).toFixed(3)+')';
}
function setCur(i,quiet){
  i=((i%N)+N)%N;if(i===cur&&!quiet)return;cur=i;
  who.forEach(function(e,k){e.classList.toggle('now',k===i);e.inert=k!==i});
  rail.forEach(function(b,k){k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});
  count.textContent=i+1;dirty=true;
  if(!quiet)say.textContent=$('h3',who[i]).textContent+', '+(i+1)+' of '+N;
  [i,i+1,i-1].forEach(function(k){$$('img',dogs[((k%N)+N)%N].el).forEach(function(m){m.loading='eager'})});
}

/* ---------- moving between dogs ---------- */
var moving=null;
function goTo(pos,dur,e){
  if(moving)moving.kill();setCur(Math.round(pos));
  if(calm){S.pos=pos;dirty=true;return}
  moving=gsap.to(S,{pos:pos,duration:dur||1.5,ease:e||'power3.inOut',overwrite:false,onUpdate:function(){dirty=true},onComplete:function(){S.pos=((Math.round(S.pos)%N)+N)%N;dirty=true}});
}
function step(n){goTo(Math.round(moving&&moving.isActive()?cur+Math.round((S.pos-cur)/N)*N:S.pos)+n)}
function pick(i){goTo(S.pos+wrap(i-S.pos))}
$$('[data-step]').forEach(function(b){b.onclick=function(){step(+b.dataset.step)}});
rail.forEach(function(b,i){b.onclick=function(){pick(i)}});

var drag=null,ate=false;
show.addEventListener('pointerdown',function(e){
  if(e.button||S.p<.6&&!calm)return;ate=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,from:S.pos,on:false,vx:0,lx:e.clientX,lt:e.timeStamp};
});
show.addEventListener('pointermove',function(e){
  if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.on){
    if(Math.abs(dx)<8)return;if(Math.abs(dy)>Math.abs(dx)){drag=null;return}
    drag.on=true;ate=true;drag.x=e.clientX;dx=0;if(moving)moving.kill();drag.from=S.pos;
    try{show.setPointerCapture(e.pointerId)}catch(x){}show.classList.add('held');
  }
  var dt=Math.max(1,e.timeStamp-drag.lt);drag.vx=mix(drag.vx,(e.clientX-drag.lx)/dt,.4);drag.lx=e.clientX;drag.lt=e.timeStamp;
  drag.dx=dx;if(!calm){S.pos=drag.from-clamp(dx/(W*(land.matches?.5:.86)),-1,1);dirty=true}
  aim(e.clientX,e.clientY);
});
function drop(e){
  if(!drag||e.pointerId!==drag.id)return;var d=drag;drag=null;show.classList.remove('held');if(!d.on)return;
  var moved=-(d.dx||0)/W,base=Math.round(d.from),n=Math.abs(d.vx)>.35&&Math.sign(-d.vx)===Math.sign(moved)?Math.sign(moved):Math.abs(moved)>.24?Math.sign(moved):0;
  if(e.type==='pointercancel')n=0;
  goTo(base+n,n?1.15:.9,'power3.out');
}
show.addEventListener('pointerup',drop);show.addEventListener('pointercancel',drop);
show.addEventListener('click',function(e){if(ate){e.preventDefault();e.stopPropagation();ate=false}},true);
show.addEventListener('dragstart',function(e){e.preventDefault()});
// a tap on the dog itself also opens the profile
show.addEventListener('click',function(e){
  if(e.target.closest('button,a')||S.p<.8&&!calm)return;var r=dogs[cur].turn.getBoundingClientRect();
  if(e.clientX>r.left+r.width*.12&&e.clientX<r.right-r.width*.12&&e.clientY>r.top&&e.clientY<r.bottom-r.height*.15)openDog(dogs[cur].id);
});
var wheelT=0;
show.addEventListener('wheel',function(e){
  if(Math.abs(e.deltaX)<18||Math.abs(e.deltaX)<Math.abs(e.deltaY)*1.4)return;e.preventDefault();
  if(e.timeStamp-wheelT>1000){wheelT=e.timeStamp;step(Math.sign(e.deltaX))}
},{passive:false});
addEventListener('keydown',function(e){
  if(e.altKey||e.ctrlKey||e.metaKey||$('dialog[open]'))return;
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  var r=show.getBoundingClientRect();if(r.top>H*.4||r.bottom<H*.5)return;
  e.preventDefault();step(e.key==='ArrowRight'?1:-1);
});

/* ---------- the light follows the mouse, or the finger while dragging ---------- */
function aim(x,y){want.lx=clamp((x/W-.5)*2.5,-1.15,1.15);want.ly=clamp((y/H-.5)*2,-1,1);touched=performance.now()}
addEventListener('pointermove',function(e){if(e.pointerType==='mouse')aim(e.clientX,e.clientY)},{passive:true});

/* ---------- dust in the light ---------- */
var cv=$('.dust',stage),cx=cv.getContext('2d'),motes=[],dpr=1;
function size(){
  W=root.clientWidth;H=stage0.clientHeight||innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);cv.width=W*dpr;cv.height=H*dpr;
  if(!motes.length)for(var i=0;i<34;i++)motes.push({x:Math.random(),y:Math.random(),z:Math.random(),s:Math.random()*6.3});dirty=true;
}
function dust(t){
  cx.clearRect(0,0,cv.width,cv.height);var c=.5+S.lx*.16;
  motes.forEach(function(m){
    var z=.35+m.z,x=((m.x+Math.sin(t*.07+m.s)*.03-S.lx*.018*z-S.pos*.09*z)%1+1)%1,y=((m.y-t*.0045*z-S.p*.3*z)%1+1)%1,
        near=1-clamp(Math.abs(x-c)/.42,0,1),a=S.power*near*(.10+.34*m.z)*(.6+.4*Math.sin(t*.6+m.s))*(1-y*.6);
    if(a<.02)return;var r=(m.z>.86?4.2:.7+m.z*1.1)*dpr;cx.beginPath();cx.arc(x*cv.width,y*cv.height,r,0,6.3);
    cx.fillStyle='rgba(224,230,246,'+(m.z>.86?a*.35:a).toFixed(3)+')';cx.fill();
  });
}

/* ---------- frame ---------- */
var seen=true;new IntersectionObserver(function(e){seen=e[0].isIntersecting;dirty=true}).observe(film);
function frame(t,ms){
  if(!seen||document.hidden)return;var k=1-Math.pow(.001,ms/1000);
  want.p=calm?0:clamp(scrollY/H,0,1);
  var idle=performance.now()-touched>2600&&!drag;
  if(!calm){
    if(idle&&!matchMedia('(hover:hover)').matches){want.lx=Math.sin(t*.32)*.38-.42;want.ly=0}
    S.p+=(want.p-S.p)*Math.min(1,k*1.25);if(Math.abs(want.p-S.p)<.0005)S.p=want.p;
    var kl=1-Math.pow(.03,ms/1000);if(S.intro>=1||S.power>.6){S.lx+=(want.lx-S.lx)*kl;S.ly+=(want.ly-S.ly)*kl}
  }
  if(calm&&!dirty)return;
  render(t);var sig=S.p*7+S.pos*31+W+cur*.01;if(dirty||sig!==lastUi){renderUi();lastUi=sig}
  if(!calm)dust(t);dirty=false;
}
gsap.ticker.add(function(t,ms){frame(t,Math.min(ms,80))});

/* ---------- size and rotation: the same dog stays on stage ---------- */
var wasLand=land.matches,place=0;
function where(){place=scrollY/H;root.classList.toggle('in-film',place<1.04)}
addEventListener('scroll',where,{passive:true});where();
addEventListener('resize',function(){
  var turned=land.matches!==wasLand,at=place;size();
  if(turned){wasLand=land.matches;if(at>.02&&at<1.6){var y=Math.round(at>.5?1:at)*H;requestAnimationFrame(function(){scrollTo({top:y,behavior:'instant'});S.p=calm?0:clamp(scrollY/H,0,1);dirty=true})}}
});
size();setCur(0,true);

/* ---------- opening: light comes up in about two seconds ---------- */
if(!calm){
  S.p=want.p=clamp(scrollY/H,0,1);
  var first=dogs[0],ready=Promise.all([$('img',first.el),first.L].map(function(i){return i.complete?1:new Promise(function(r){i.onload=i.onerror=r})}));
  Promise.race([ready,new Promise(function(r){setTimeout(r,2500)})]).then(function(){
    gsap.to(S,{intro:1,duration:1.9,ease:'power2.out'});
    gsap.to(S,{power:1,duration:1.9,delay:.12,ease:'power2.inOut'});
    gsap.to(S,{lx:-.5,duration:1.7,delay:.1,ease:'power3.out'});
  });
  gsap.from('.hero-text>*',{y:22,duration:1.5,stagger:.09,ease:'power3.out',clearProps:'transform'});
}else{S.pos=0;render(0);renderUi();$$('.l-left',stage0).forEach(function(i){i.style.opacity=.85});$$('.l-right',stage0).forEach(function(i){i.style.opacity=.2})}
render(0);renderUi();

/* ---------- travelling to a section with a weighted camera move ---------- */
var ride=null;function stopRide(){if(ride){ride.kill();ride=null}}
['wheel','touchstart','keydown'].forEach(function(n){addEventListener(n,stopRide,{passive:true})});
function travel(id){
  var el=id==='top'?film:document.getElementById(id);if(!el)return;stopRide();
  var y=id==='top'?0:el.getBoundingClientRect().top+scrollY;y=clamp(y,0,root.scrollHeight-innerHeight);
  var end=function(){if(id!=='top'){if(!el.hasAttribute('tabindex'))el.tabIndex=-1;el.focus({preventScroll:true})}};
  if(calm){scrollTo(0,y);end();return}
  var o={y:scrollY};ride=gsap.to(o,{y:y,duration:clamp(Math.abs(y-scrollY)/H*.4+1.1,1.1,2.4),ease:'power2.inOut',onUpdate:function(){scrollTo(0,o.y)},onComplete:function(){ride=null;end()}});
}
var toast=$('.toast'),toastT;
document.addEventListener('click',function(e){
  var a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();var menu=a.closest('.menu');
  var id=a.getAttribute('href').slice(1);if(menu)shutMenu(function(){travel(id)});else travel(id);
});

/* ---------- dialogs ---------- */
function lock(on){var w=innerWidth-root.clientWidth;root.style.overflow=on?'hidden':'';document.body.style.paddingRight=on&&w?w+'px':''}
function trap(d){d.addEventListener('keydown',function(e){
  if(e.key!=='Tab')return;var f=$$('a[href],button,[tabindex="0"]',d).filter(function(x){return x.checkVisibility?x.checkVisibility():true}),a=document.activeElement,i=f.indexOf(a);
  if(e.shiftKey?i<=0:i===f.length-1||i<0){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}
})}
$$('[data-later]').forEach(function(b){b.onclick=function(){
  toast.textContent=b.dataset.later+': this page will follow.';toast.classList.add('on');clearTimeout(toastT);toastT=setTimeout(function(){toast.classList.remove('on')},3200);
}});
var menu=$('.menu'),burger=$('.burger');trap(menu);
burger.onclick=function(){
  menu.showModal();lock(true);$('[data-close]',menu).focus();
  if(calm)return;gsap.fromTo(menu,{opacity:0},{opacity:1,duration:.5,ease:'power2.out'});
  gsap.fromTo('.menu nav a',{y:38,opacity:0},{y:0,opacity:1,duration:1.1,stagger:.06,delay:.08,ease:'power3.out',clearProps:'transform,opacity'});
  gsap.fromTo('.menu-glow',{y:-160,opacity:0},{y:0,opacity:1,duration:1.4,ease:'power2.out'});
};
function shutMenu(then){
  if(!menu.open)return;var done=function(){menu.close();menu.style.opacity='';lock(false);if(then)then();else burger.focus()};
  if(calm)done();else gsap.to(menu,{opacity:0,duration:.35,ease:'power2.in',onComplete:done});
}
$('[data-close]',menu).onclick=function(){shutMenu()};
menu.addEventListener('cancel',function(e){e.preventDefault();shutMenu()});
if(matchMedia('(hover:hover)').matches)$$('.menu nav a').forEach(function(a){a.addEventListener('pointerenter',function(){var r=a.getBoundingClientRect();gsap.to('.menu-glow',{y:r.top-60,duration:1.4,ease:'power3.out'})})});

/* ---------- profile: the dog on stage grows into it ---------- */
history.scrollRestoration='manual';   // Back closes the profile without moving the page
var pro=$('.profile'),pPic=$('.p-pic'),pDog=$('.p-dog'),pScroll=$('.p-scroll'),pBits='#p-name,.p-sex,.p-text dl div',
    openId=null,busy=false,closing=false,tl=null,pL=null,pR=null;trap(pro);
function text(el,s){el.textContent=s;return el}
function lit(){if(!pL)return;pL.style.opacity=clamp(.86-S.lx*.4,.35,1).toFixed(3);pR.style.opacity=clamp(.34+S.lx*.5,.05,.92).toFixed(3)}
if(!calm)gsap.ticker.add(function(){if(pro.open)lit()});
function fillPro(i){
  var id=dogs[i].id,info=data[id]||{name:$('h3',who[i]).textContent,sex:''},el=document.createElement('div');
  text($('#p-name'),info.name);var sx=$('.p-sex');text(sx,info.sex||'');sx.hidden=!info.sex;
  var pend=(window.POH_COPY&&POH_COPY.dogs.pending)||(window.POH&&POH.pending)||{},dl=$('dl',pro);
  dl.replaceChildren.apply(dl,Object.keys(pend).map(function(k){var d=document.createElement('div');d.append(text(document.createElement('dt'),k),text(document.createElement('dd'),pend[k]));if(/^\[/.test(pend[k]))d.lastChild.className='tbd';return d}));
  el.className='p-dog';el.dataset.dog=id;
  $$('img',dogs[i].el).forEach(function(m,n){var c=m.cloneNode();c.loading='eager';c.sizes=land.matches?'80vw':'460px';c.alt=n?'':$('.still',who[i]).alt;c.style.opacity='';el.append(c)});
  pDog=el;pL=el.children[1];pR=el.children[2];lit();openId=id;pScroll.scrollTop=0;
  dogs.forEach(function(d,k){d.turn.style.visibility=!calm&&k===i?'hidden':''});
  return el;
}
function openDog(id,fromHistory){
  var i=dogs.findIndex(function(d){return d.id===id});if(pro.open||busy||i<0)return;
  if(moving)moving.progress(1);if(i!==cur){S.pos=i;setCur(i)}
  render(gsap.ticker.time);renderUi();
  var from=dogs[i].turn.getBoundingClientRect();pPic.replaceChildren(fillPro(i));
  pro.showModal();lock(true);$('#p-name').focus({preventScroll:true});
  if(!fromHistory)history.pushState({dog:id},'','#'+id);
  if(calm)return;
  busy=true;pro.classList.add('moving');var to=pDog.getBoundingClientRect();
  tl=gsap.timeline({onComplete:function(){busy=false;pro.classList.remove('moving');gsap.set(pDog,{clearProps:'transform'})}});
  tl.fromTo('.p-back',{opacity:0},{opacity:1,duration:1,ease:'power2.inOut'},0)
    .fromTo('.p-wall',{scale:1.35,opacity:.2},{scale:1,opacity:1,duration:1.4,ease:'power2.out'},.1)
    .fromTo(pDog,{x:from.left-to.left,y:from.top-to.top,scale:from.height/to.height},{x:0,y:0,scale:1,duration:1.25,ease:'expo.inOut'},0)
    .fromTo('#p-name',{y:54,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',clearProps:'transform'},.55)
    .fromTo('.p-sex,.p-text dl div',{y:26,opacity:0},{y:0,opacity:1,duration:.8,stagger:.06,ease:'power3.out',clearProps:'transform'},.7)
    .fromTo('.p-close,.p-pair',{opacity:0},{opacity:1,duration:.5},.3);
}
// next and previous without leaving the profile; the stage behind follows, so closing lands on the right dog
function turnDog(n,x0){
  if(!pro.open||closing||busy)return;var old=pDog,i=((cur+n)%N+N)%N,w=pPic.clientWidth*(land.matches?.5:.9);
  S.pos=i;setCur(i);var el=fillPro(i);history.replaceState({dog:openId},'','#'+openId);$('#p-say').textContent=$('#p-name').textContent+', '+(i+1)+' of '+N;
  if(calm){pPic.replaceChildren(el);return}
  pPic.append(el);busy=true;
  tl=gsap.timeline({onComplete:function(){busy=false;pPic.replaceChildren(el)}});
  tl.to(old,{x:-n*w,scale:.86,opacity:0,duration:.55,ease:'power2.in'},0)
    .fromTo(el,{x:n*w+(x0||0)*.4,opacity:0,scale:.9},{x:0,opacity:1,scale:1,duration:.85,ease:'power3.out',clearProps:'transform,opacity'},.15)
    .fromTo(pBits,{x:n*46,opacity:0},{x:0,opacity:1,duration:.7,stagger:.04,ease:'power3.out',clearProps:'transform,opacity'},.18);
  gsap.fromTo(S,{lx:n*1.1},{lx:want.lx,duration:1,ease:'power2.out'});
}
$$('[data-turn]').forEach(function(b){b.onclick=function(){turnDog(+b.dataset.turn)}});
var pd=null;
pScroll.addEventListener('pointerdown',function(e){if(!e.button&&!busy&&!closing)pd={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,on:false}});
pScroll.addEventListener('pointermove',function(e){
  if(!pd||e.pointerId!==pd.id)return;var dx=e.clientX-pd.x,dy=e.clientY-pd.y;
  if(!pd.on){if(Math.abs(dx)<8)return;if(Math.abs(dy)>Math.abs(dx)){pd=null;return}pd.on=true;try{pScroll.setPointerCapture(e.pointerId)}catch(x){}}
  pd.dx=dx;aim(e.clientX,e.clientY);if(!calm)gsap.set(pDog,{x:dx*.55});
});
function pDrop(e){
  if(!pd||e.pointerId!==pd.id)return;var d=pd;pd=null;if(!d.on||closing)return;
  if(e.type!=='pointercancel'&&Math.abs(d.dx)>Math.min(90,W*.16))turnDog(d.dx<0?1:-1,d.dx);
  else if(!calm)gsap.to(pDog,{x:0,duration:.5,ease:'power3.out',clearProps:'transform'});
}
pScroll.addEventListener('pointerup',pDrop);pScroll.addEventListener('pointercancel',pDrop);
function tidy(){
  dogs.forEach(function(d){d.turn.style.visibility=''});pro.classList.remove('moving');
  gsap.set('.p-back,.p-wall,.p-close,.p-pair,'+pBits,{clearProps:'all'});pPic.replaceChildren();pL=pR=null;busy=closing=false;openId=null;lock(false);dirty=true;
  var o=$('[data-open]',who[cur]);if(o)o.focus({preventScroll:true});
}
function closeDog(){
  if(!pro.open||closing)return;closing=true;if(tl)tl.kill();
  if(calm){pro.close();return}
  var a=pDog.getBoundingClientRect();gsap.killTweensOf(pDog);pPic.replaceChildren(pDog);
  pro.classList.add('moving');gsap.set(pDog,{x:0,y:0,scale:1,opacity:1});render(gsap.ticker.time);
  var o=pDog.getBoundingClientRect(),b=dogs[cur].turn.getBoundingClientRect();
  gsap.timeline({onComplete:function(){pro.close()}})
    .to(pBits+',.p-close,.p-pair',{opacity:0,duration:.16,ease:'none'},0)
    .fromTo(pDog,{x:a.left-o.left,y:a.top-o.top,scale:a.height/o.height},{x:b.left-o.left,y:b.top-o.top,scale:b.height/o.height,duration:.56,ease:'power3.inOut'},0)
    .to('.p-back',{opacity:0,duration:.42,ease:'power1.inOut'},.14);
}
pro.addEventListener('close',tidy);
// the button, Escape and browser Back all take the same road
function leave(){if(closing)return;if(history.state&&history.state.dog)history.back();else closeDog()}
$('.p-close').onclick=leave;
pro.addEventListener('keydown',function(e){
  if(e.key==='Escape'){e.preventDefault();leave()}
  else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turnDog(e.key==='ArrowRight'?1:-1)}
});
pro.addEventListener('cancel',function(e){e.preventDefault();leave()});
addEventListener('popstate',function(e){if(e.state&&e.state.dog&&!pro.open)openDog(e.state.dog,true);else if(pro.open)closeDog()});
$$('[data-open]').forEach(function(b){b.onclick=function(){openDog(b.dataset.open)}});
// a shared link such as #maya lands on that dog
var hash=location.hash.slice(1),at=dogs.findIndex(function(d){return d.id===hash});
if(at>-1){history.replaceState(null,'','#dogs');scrollTo(0,show.getBoundingClientRect().top+scrollY);S.pos=at;S.p=calm?0:1;setCur(at,true);dirty=true}

/* ==========================================================
   The rest of the page. The lamp travels: over the parents, down to the litter, warm beside the owner,
   a projector in the gallery, a quiet pass over the reviews and guides, and full again at the end.
   ========================================================== */
var rest=$('.rest'),lampCool=$('.lp.cool'),lampWarm=$('.lp.warm'),lampRay=$('.lp.ray'),VH=innerHeight;
/* [element, point in it (0 top, 1 bottom), light x, light y, cool, warm, cool size, ray strength, ray x, ray angle] */
var CUES=[['.family',0,.5,.36,.75,0,.8,.55,.5,0],['.two',.45,.5,.42,1,0,.78,.95,.5,0],['.litter',.4,.5,.56,.9,.2,.62,.6,.5,0],['.lit-facts',1,.4,.5,.4,.3,.6,0,.4,10],
  ['.about',.42,.68,.38,.16,1,.6,0,.2,24],['.cinema',.12,.5,.44,.55,0,.8,.55,.1,-26],['.cinema',.5,.5,.44,.75,0,.84,.75,.16,-20],['.cinema',.95,.4,.5,.3,0,.7,0,.3,-10],
  ['.voices',.2,.2,.4,.24,.5,.5,0,.3,0],['.voices',.85,.82,.52,.3,.5,.5,0,.7,0],['.guides',.5,.2,.5,.5,.1,.56,0,.5,0],['.end',.3,.72,.46,.85,.1,.86,.7,.72,4],['.end',1,.66,.6,1,.2,.9,.85,.7,6]];
var cues=[],lamp=null,restSeen=false,lampDue=true;
function measure(){
  VH=innerHeight;var portrait=!land.matches;
  cues=CUES.map(function(c){var e=$(c[0]),b=e.getBoundingClientRect(),v=c.slice(2);if(portrait){v[0]=mix(.5,v[0],.6);v[6]=mix(.5,v[6],.7)}return{y:b.top+scrollY+b.height*c[1]-VH*.5,v:v}}).sort(function(a,b){return a.y-b.y});
  lampDue=true;
}
function cueAt(y){
  var n=cues.length;if(y<=cues[0].y)return cues[0].v.slice();if(y>=cues[n-1].y)return cues[n-1].v.slice();
  for(var i=1;i<n;i++)if(y<cues[i].y){var a=cues[i-1],b=cues[i],t=ease(y,a.y,b.y);return a.v.map(function(v,k){return mix(v,b.v[k],t)})}
}
var mouse={x:0,y:0};
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){mouse.x=e.clientX/W-.5;mouse.y=e.clientY/VH-.5;lampDue=true}},{passive:true});
function lampFrame(ms){
  if(!restSeen||!lampDue||document.hidden)return;var to=cueAt(scrollY);to[0]+=mouse.x*.12;to[1]+=mouse.y*.08;to[6]+=mouse.x*.05;
  if(!lamp)lamp=to.slice();var k=1-Math.pow(.004,ms/1000),far=0;lamp=lamp.map(function(v,i){far=Math.max(far,Math.abs(to[i]-v)/(i===7?20:1));return mix(v,to[i],k)});lampDue=far>.0008;
  var x=(lamp[0]-.5)*W,y=(lamp[1]-.5)*VH;
  lampCool.style.opacity=lamp[2].toFixed(3);lampCool.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+lamp[4].toFixed(3)+')';
  lampWarm.style.opacity=lamp[3].toFixed(3);lampWarm.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)';
  lampRay.style.opacity=lamp[5].toFixed(3);lampRay.style.transform='translate3d('+((lamp[6]-.5)*W).toFixed(1)+'px,0,0) rotate('+lamp[7].toFixed(2)+'deg)';
}
if(!calm)gsap.ticker.add(function(t,ms){lampFrame(Math.min(ms,80))});
new IntersectionObserver(function(e){restSeen=e[0].isIntersecting;lampDue=true}).observe(rest);

/* a small helper: how far an element has travelled through the screen, 0 to 1 */
function through(b,from,to){return clamp((VH*from-b)/(VH*(from-to)),0,1)}

/* ---------- puppies and their parents ---------- */
var fam=$('.family'),two=$('.two'),pars=$$('.par'),blood=$('.blood'),lightsBox=$('.lights'),pup=$('.pup'),NS='http://www.w3.org/2000/svg',lines={},inked=-1,openPar=null,
    litters=(window.POH&&POH.litters)||[],brood=litters[0],show1='all';
function path(cls){var p=document.createElementNS(NS,'path');p.setAttribute('pathLength','1');p.setAttribute('class',cls);p.style.strokeDasharray='1 1';blood.append(p);return p}
function rel(el){var a=el.getBoundingClientRect(),b=fam.getBoundingClientRect();return{x:a.left-b.left+a.width/2,l:a.left-b.left,r:a.right-b.left,t:a.top-b.top,b:a.bottom-b.top}}
function weave(){
  if(!brood)return;blood.replaceChildren();var f=rel($(land.matches?'.father .par-cap b':'.father .par-cap')),m=rel($(land.matches?'.mother .par-cap b':'.mother .par-cap')),p=rel(pup),jy=p.t-(land.matches?26:20),n=function(v){return v.toFixed(1)};
  if(land.matches)jy=Math.max(jy,f.b+18);
  var drop=function(a){if(land.matches){var s=a.x<p.x?1:-1,x=s>0?a.r+14:a.l-14,y=mix(a.t,a.b,.62);return'M'+n(x)+' '+n(y)+' C'+n(mix(x,p.x,.62))+' '+n(y)+' '+n(p.x)+' '+n(mix(y,jy,.25))+' '+n(p.x)+' '+n(jy+14)}return'M'+n(a.x)+' '+n(a.b+2)+' C'+n(a.x)+' '+n(mix(a.b,jy,.95))+' '+n(p.x)+' '+n(mix(a.b,jy,.35))+' '+n(p.x)+' '+n(jy+14)};
  lines={f:path('f'),m:path('m'),t:[]};lines.f.setAttribute('d',drop(f));lines.m.setAttribute('d',drop(m));
  $$('.lt',lightsBox).forEach(function(d){var q=rel(d),l=path('thread');l.dataset.sex=d.closest('.grp').dataset.sex;l.setAttribute('d','M'+n(p.x)+' '+n(jy+14)+' C'+n(p.x)+' '+n(mix(jy,q.t,.55))+' '+n(q.x)+' '+n(mix(jy,q.t,.5))+' '+n(q.x)+' '+n(q.t-3));lines.t.push(l)});
  inked=-1;mark();ink();
}
function mark(){   // which lines are bright
  if(!lines.f)return;lines.f.classList.toggle('hot',openPar==='father');lines.m.classList.toggle('hot',openPar==='mother');lines.f.classList.toggle('off',openPar==='mother');lines.m.classList.toggle('off',openPar==='father');
  lines.t.forEach(function(l){var s=l.dataset.sex;l.classList.toggle('off',s==='reserved'&&show1!=='none'||show1!=='all'&&show1!=='none'&&s!==show1);l.classList.toggle('hot',s===show1)});
}
function ink(){
  if(!lines.f)return;var c=$('.father .par-cap').getBoundingClientRect(),v=calm?1:through(c.bottom,.92,.34);if(Math.abs(v-inked)<.002)return;inked=v;
  var a=clamp(v/.5,0,1),b=clamp((v-.42)/.5,0,1);lines.f.style.strokeDashoffset=lines.m.style.strokeDashoffset=(1-a).toFixed(3);
  lines.t.forEach(function(l,i){l.style.strokeDashoffset=(1-clamp(b*1.4-i*.05,0,1)).toFixed(3)});lightsBox.classList.toggle('up',b>.8);
}
function openParent(who1){
  openPar=who1;two.classList.toggle('one',!!who1);
  pars.forEach(function(p){var on=p.classList.contains(who1);p.classList.toggle('open',on);$('.par-btn',p).setAttribute('aria-expanded',on);$('.par-more',p).inert=!on});mark();
}
pars.forEach(function(p){var id=p.classList.contains('father')?'father':'mother';
  $('.par-btn',p).onclick=function(){openParent(openPar===id?null:id)};
  $('[data-both]',p).onclick=function(){openParent(null);$('.par-btn',p).focus({preventScroll:true})};$('.par-more',p).inert=true});
two.addEventListener('keydown',function(e){if(e.key==='Escape'&&openPar){var b=$('.'+openPar+' .par-btn');openParent(null);b.focus({preventScroll:true})}});

var tally=$('.tally'),sexes=$('.sexes'),seeOpen=$('.see-open'),facts=$('.facts');
function plural(n,a,b){return n+' '+(n===1?a:b)}
function say1(n,words){tally.classList.toggle('words',n===null);tally.innerHTML='';if(n!==null){var b=document.createElement('b');b.textContent=n;tally.append(b,' ')}tally.append(text(document.createElement('span'),words))}
function showSex(k){
  show1=k;var both=brood.males+brood.females;$$('button',sexes).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.show===k)});
  if(k==='all'){say1(both,'available')}
  else{var n=k==='male'?brood.males:brood.females;say1(n,plural(n,k,k+'s').replace(/^\d+ /,'')+' available')}
  $$('.grp',lightsBox).forEach(function(g){g.classList.toggle('pick',g.dataset.sex===k);g.classList.toggle('rest-off',k!=='all'&&g.dataset.sex!==k)});mark();
}
function group(n,sex,label,cls){
  if(!n)return'';var s='';for(var i=0;i<n;i++)s+='<i class="lt '+cls+'"></i>';return'<span class="grp" data-sex="'+sex+'"><span>'+s+'</span><em>'+label+'</em></span>';
}
function setLitter(L){
  var d=litters.filter(function(x){return x.letter===L})[0];if(!d)return;brood=d;var free=(d.males||0)+(d.females||0),past=d.reserved===undefined;openParent(null);
  $$('[data-litter]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.litter===L)});$('.lit-name').textContent='Litter '+L;
  fam.classList.toggle('empty',!free);sexes.hidden=!free;seeOpen.hidden=!!free;
  lightsBox.innerHTML=past?group(d.size,'past',d.size+' puppies','plain'):group(d.males,'male',plural(d.males,'male','males'),'on')+group(d.females,'female',plural(d.females,'female','females'),'on')+group(d.reserved,'reserved',d.reserved+' reserved','');
  if(free)showSex('all');else{show1='none';say1(null,past?'This is a previous litter.':'No puppies available in this litter.');}
  var rows=[['Born',d.born],['Ready to go home',d.home,'Expected date'],['Availability confirmed',d.confirmed],['Puppies in the litter',d.size]];
  facts.replaceChildren.apply(facts,rows.filter(function(r){return r[1]}).map(function(r){var x=document.createElement('div'),dd=text(document.createElement('dd'),r[1]+(r[2]?' ':''));if(r[2])dd.append(text(document.createElement('small'),r[2]));x.append(text(document.createElement('dt'),r[0]),dd);return x}));
  weave();if(calm)return;
  gsap.fromTo(lines.t,{strokeDashoffset:1},{strokeDashoffset:0,duration:.9,stagger:.05,ease:'power2.out'});
  gsap.fromTo($$('.lt',lightsBox),{scale:0},{scale:1,duration:.7,stagger:.05,delay:.25,ease:'power3.out',clearProps:'transform,scale'});
  gsap.fromTo('.lit-text>:not([hidden]),.facts>div',{y:16,opacity:.2},{y:0,opacity:1,duration:.7,stagger:.04,ease:'power3.out',clearProps:'transform,opacity'});
}
$$('[data-litter]').forEach(function(b){b.onclick=function(){if(brood.letter!==b.dataset.litter)setLitter(b.dataset.litter)}});
$$('[data-show]').forEach(function(b){b.onclick=function(){showSex(b.dataset.show)}});
seeOpen.onclick=function(){setLitter('L');$('[data-litter="L"]').focus({preventScroll:true})};
if(brood)showSex('all');

/* ---------- about: the light passes over the words ---------- */
var line=$('.line'),words=[],lastWord=-1;
if(!calm){
  var parts=line.textContent.split(' ');line.textContent='';
  parts.forEach(function(w,i){var s=text(document.createElement('span'),w);s.className='w';line.append(s,i<parts.length-1?' ':'');words.push(s)});
}
function readLine(){
  var n=Math.round(through(line.getBoundingClientRect().top+line.offsetHeight*.3,.82,.36)*words.length);if(n===lastWord)return;lastWord=n;words.forEach(function(w,i){w.classList.toggle('on',i<n)});
}

/* ---------- gallery ---------- */
var strip=$('.strip'),clips=$$('.clip'),frames=$$('.frame'),reel=0,cine=$('.cinema'),room=$('.room'),ticks=$$('.ticks i'),reelMove=null,geo=[],
    hue={bseugaD0t8o:'58,112,128',hkRK5LyP8u8:'66,98,150',CiwNGWnLPYc:'128,116,104',Ydj6LEcCKcY:'84,110,92',qokRwtCR3c8:'146,58,72','65z082fh_BE':'142,84,52'};
strip.tabIndex=0;strip.setAttribute('role','group');strip.setAttribute('aria-label','Films and photos. Use the left and right arrow keys to move.');
function measureReel(){geo=clips.map(function(c){return c.offsetLeft+c.offsetWidth/2});W=root.clientWidth;pose()}
function pose(){
  var mid=strip.scrollLeft+W/2,best=0,bd=1e9;
  geo.forEach(function(x,i){var d=(x-mid)/W,a=Math.abs(d);if(a<bd){bd=a;best=i}
    var q=clamp(a*1.7,0,1);frames[i].style.setProperty('--dim',(q*.66).toFixed(3));
    if(!calm)frames[i].style.transform=a>1.4?'':'rotateY('+(-clamp(d,-1,1)*17).toFixed(2)+'deg) scale('+(1-.12*q).toFixed(4)+')'});
  if(best!==reel){reel=best;nowOn(true)}
}
function nowOn(speak){
  var c=clips[reel],film1=c.dataset.kind==='film';$('.now-on b').textContent=c.dataset.title;$('.now-on small').textContent=film1?'Film':'Photo '+(photos.indexOf(c)+1)+' of '+photos.length;
  room.style.backgroundColor='rgb('+(hue[c.dataset.id]||'92,110,138')+')';ticks.forEach(function(t,i){t.classList.toggle('on',i===reel)});
  clips.forEach(function(x,i){if(i!==reel)stopFilm(x)});
  if(speak){clearTimeout(nowOn.t);nowOn.t=setTimeout(function(){$('#g-say').textContent=c.dataset.title+', '+(reel+1)+' of '+clips.length},500)}
}
function reelTo(i,dur){
  i=clamp(i,0,clips.length-1);var x=geo[i]-W/2;if(reelMove)reelMove.kill();
  if(calm){strip.scrollLeft=x;return}
  strip.classList.add('free');var o={x:strip.scrollLeft};
  reelMove=gsap.to(o,{x:x,duration:dur||1.05,ease:'power3.out',onUpdate:function(){strip.scrollLeft=o.x},onComplete:function(){reelMove=null;strip.classList.remove('free')}});
}
strip.addEventListener('scroll',function(){pose()},{passive:true});
$$('[data-reel]').forEach(function(b){b.onclick=function(){var n=reel+ +b.dataset.reel;reelTo((n+clips.length)%clips.length,n<0||n>=clips.length?1.6:0)}});
['touchstart','wheel'].forEach(function(n){strip.addEventListener(n,function(e){if(reelMove&&(n!=='wheel'||Math.abs(e.deltaX)>Math.abs(e.deltaY))){reelMove.kill();reelMove=null;strip.classList.remove('free')}},{passive:true})});
// the mouse can take hold of the strip; fingers use the browser's own scrolling, so the page is never trapped
var hold=null,slid=false;
strip.addEventListener('pointerdown',function(e){slid=false;if(e.pointerType!=='mouse'||e.button)return;hold={x:e.clientX,s:strip.scrollLeft,v:0,lx:e.clientX,lt:e.timeStamp,on:false,from:reel}});
addEventListener('pointermove',function(e){
  if(!hold||e.pointerType!=='mouse')return;var dx=e.clientX-hold.x;if(!hold.on){if(Math.abs(dx)<6)return;hold.on=slid=true;if(reelMove)reelMove.kill();strip.classList.add('free')}
  hold.v=mix(hold.v,(e.clientX-hold.lx)/Math.max(1,e.timeStamp-hold.lt),.4);hold.lx=e.clientX;hold.lt=e.timeStamp;strip.scrollLeft=hold.s-dx;
});
addEventListener('pointerup',function(){if(!hold)return;var h=hold;hold=null;if(!h.on)return;var n=reel;if(n===h.from&&Math.abs(h.v)>.3)n+=h.v<0?1:-1;reelTo(n,.9)});
strip.addEventListener('dragstart',function(e){e.preventDefault()});
strip.addEventListener('focusin',function(e){var c=e.target.closest('.clip');if(c&&c.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')){strip.scrollLeft+=0;reelTo(clips.indexOf(c),.7)}});
addEventListener('keydown',function(e){
  if(e.altKey||e.ctrlKey||e.metaKey||$('dialog[open]')||e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
  var r=strip.getBoundingClientRect();if(r.top>VH*.75||r.bottom<VH*.25)return;e.preventDefault();reelTo(reel+(e.key==='ArrowRight'?1:-1));
});
/* nothing loads from YouTube until a film is pressed. Opened as a file, YouTube refuses to play inside a page, so it opens in a new tab */
function openTab(u){var w=window.open(u,'_blank','noopener');return w}
function playFilm(c){
  var a=$('.frame',c),url=a.href;if(!/^https?:$/.test(location.protocol)){openTab(url);return}
  if($('iframe',c))return;var f=document.createElement('iframe'),ok=false,small=$('.now-on small');
  f.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(c.dataset.id)+'?autoplay=1&playsinline=1&rel=0';f.title=c.dataset.title;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
  f.onload=function(){ok=true};a.append(f);a.style.setProperty('--dim','0');c.classList.add('playing');$('.now-on').removeAttribute('aria-hidden');
  small.innerHTML='';var l=text(document.createElement('a'),'Watch on YouTube');l.href=url;l.target='_blank';l.rel='noopener';small.append(l);
  c._t=setTimeout(function(){if(!ok&&f.isConnected){stopFilm(c);openTab(url)}},6000);f.focus({preventScroll:true});
}
function stopFilm(c){var f=$('iframe',c);if(!f)return;clearTimeout(c._t);f.remove();c.classList.remove('playing');$('.now-on').setAttribute('aria-hidden','true');if(clips[reel]===c)nowOn()}
var photos=clips.filter(function(c){return c.dataset.kind==='photo'});
strip.addEventListener('click',function(e){
  var a=e.target.closest('.frame');if(!a)return;e.preventDefault();if(slid){slid=false;return}
  var c=a.parentNode,i=clips.indexOf(c);if(i!==reel&&e.detail){reelTo(i);return}   // a press on a dim one brings it into the light first
  if(c.dataset.kind==='film')playFilm(c);else openPhoto(photos.indexOf(c));
});
/* photos, full screen */
var viewer=$('.viewer'),vImg=$('.viewer img'),vAt=0;trap(viewer);
function setPhoto(i,dir){
  vAt=(i+photos.length)%photos.length;var c=photos[vAt],put=function(){vImg.src=c.dataset.big;vImg.width=c.dataset.w;vImg.height=c.dataset.h;vImg.alt=$('img',c).alt;$('.v-note').textContent='Placeholder photo '+(vAt+1)+' of '+photos.length};
  put();if(!calm)gsap.fromTo(vImg,{x:(dir||0)*70,opacity:0,scale:dir?1:.94},{x:0,opacity:1,scale:1,duration:.8,ease:'power3.out',clearProps:'transform,opacity'});
}
function openPhoto(i){viewer.showModal();lock(true);setPhoto(i,0);$('.v-close').focus()}
function shutPhoto(){if(viewer.open)viewer.close()}
viewer.addEventListener('close',function(){lock(false);vImg.removeAttribute('src');var c=photos[vAt];reelTo(clips.indexOf(c),.01);$('.frame',c).focus({preventScroll:true})});
$('.v-close').onclick=shutPhoto;$$('[data-photo]').forEach(function(b){b.onclick=function(){setPhoto(vAt+ +b.dataset.photo,+b.dataset.photo)}});
viewer.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var d=e.key==='ArrowRight'?1:-1;setPhoto(vAt+d,d)}});
var vd=null;viewer.addEventListener('pointerdown',function(e){vd=e.target.closest('button')?null:{x:e.clientX,y:e.clientY}});
viewer.addEventListener('pointerup',function(e){if(!vd)return;var dx=e.clientX-vd.x,dy=e.clientY-vd.y;vd=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){var d=dx<0?1:-1;setPhoto(vAt+d,d)}});
vImg.addEventListener('dragstart',function(e){e.preventDefault()});

/* ---------- reviews: the light passes over each place ---------- */
var slots=$$('.slots li');
function lightSlots(){slots.forEach(function(s){var b=s.getBoundingClientRect(),m=b.top+b.height/2;s.classList.toggle('lit',m<VH*.74&&m>VH*.16)})}

/* ---------- guides: one answer open at a time ---------- */
var asks=$$('.ask');
function fold(d,open){
  var a=$('.ans',d);if(d.open===open&&!d._a)return;gsap.killTweensOf(a);d._a=true;d.classList.toggle('shut',!open);
  if(open)d.open=true;if(calm){d.open=open;d._a=false;d.classList.remove('shut');return}
  gsap.fromTo(a,{height:a.offsetHeight*(open&&!d._on?0:1)},{height:open?a.scrollHeight:0,duration:open?.75:.55,ease:'power3.inOut',onComplete:function(){d._a=false;d.open=open;d.classList.remove('shut');a.style.height=''}});d._on=open;
  if(open)gsap.fromTo(a.firstChild,{y:-14,opacity:0},{y:0,opacity:1,duration:.8,delay:.12,ease:'power3.out',clearProps:'transform,opacity'});
}
asks.forEach(function(d){d._on=d.open;$('summary',d).addEventListener('click',function(e){e.preventDefault();var o=!(d.open&&!d.classList.contains('shut'));asks.forEach(function(x){if(x!==d&&x.open)fold(x,false)});fold(d,o)})});

/* ---------- scroll: only the section on screen does any work ---------- */
var vis=new Map();[fam,$('.about'),$('.voices')].forEach(function(e){vis.set(e,false)});
function onScroll(){lampDue=true;if(vis.get(fam))ink();if(!calm&&vis.get($('.about')))readLine();if(!calm&&vis.get($('.voices')))lightSlots()}
var vo=new IntersectionObserver(function(es){es.forEach(function(e){vis.set(e.target,e.isIntersecting)});onScroll()},{rootMargin:'10% 0px'});vis.forEach(function(v,e){vo.observe(e)});
addEventListener('scroll',onScroll,{passive:true});
function relay(){measure();measureReel();weave();onScroll()}
new ResizeObserver(function(){clearTimeout(relay.t);relay.t=setTimeout(relay,60)}).observe(rest);
relay();strip.scrollLeft=geo[1]-W/2;reel=1;pose();nowOn();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(relay);
addEventListener('resize',function(){var at=reel;requestAnimationFrame(function(){measureReel();strip.scrollLeft=geo[at]-W/2})});

/* ---------- arriving: the mark is drawn, headings settle ---------- */
new IntersectionObserver(function(e,o){if(e[0].isIntersecting){$('.crest').classList.add('lit');o.disconnect()}},{threshold:.18}).observe($('.end'));
if(!calm){
  var rise=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){rise.unobserve(e.target);gsap.fromTo(e.target,{y:44},{y:0,duration:1.4,ease:'power3.out',clearProps:'transform'})}})},{rootMargin:'0px 0px -5% 0px'});
  $$('.rest h2,.rest .say,.print,.kci,.story,.lead,.way,.host').forEach(function(x){rise.observe(x)});
}
})();
