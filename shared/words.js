/* About 3: in Kiran's words. He says one line at a time. A photograph sits inside the sentence, pushes the words apart,
   fills the screen, and the next line is said over it. It ends with Kiran himself.
   The words are a DRAFT, written by the content agent and toned down by the claims check (docs/marketing/copy/261225_About-In-Kirans-Words_v0.1.md). Kiran must approve them. */
(()=>{
const {$,$$,pic,S,go}=POH,id=k=>POH.places.find(p=>p.key===k)?.id||k,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
/* where to look in each photograph, as fractions */
const F={lawn:[.52,.33],portrait:[.52,.36],star:[.53,.3],profile:[.45,.55],resting:[.43,.3],standing:[.45,.6],'pup-leash':[.42,.36],'pup-stand':[.51,.35]};
/* the second photograph is the father of the first current litter, so it always matches the words */
const lines=()=>{const l=POH.current[0];return[
 ['Here in Trivandrum, I put my work into','European Dobermans.','lawn','A European Doberman lying on the grass'],
 ['I show each litter with its father','and mother.',l?l.sirePhoto:'resting',l?`The father of the ${l.name}`:'A European Doberman resting'],
 ['Want to know about my dogs','in Trivandrum? Call me.','pup-leash','A Doberman puppy on a green lead']]};
const w=t=>t.split(' ').map(x=>`<span class="w">${x}</span>`).join(' ');
/* A person and a dog cross the panel on the diagonal at walking pace, and every step leaves a mark that slowly fades.
   They are the background of the whole panel: once from the top left, next time from the top right. It waits while off screen. Still marks with reduced motion. */
const stroll=(c,still)=>{const w=$('.kw-w',c),path=document.createElementNS('http://www.w3.org/2000/svg','path');
 let steps=[],n=0,t=0,last=0,raf=0,seen=false,back=false,len=0,fade=0;
 let quiet=[];
 const route=()=>{const o=c.getBoundingClientRect(),W=c.clientWidth,H=c.clientHeight;if(!W)return false;const u=Math.min(66,Math.max(36,W*.035)),m=u*2.4;
  /* the marks stay fainter where there is something to read */
  quiet=$$('.kw-t,.kw-k-h>*',c).map(e=>{const r=e.getBoundingClientRect();return[r.left-o.left,r.top-o.top,r.right-o.left,r.bottom-o.top]});
  /* the whole panel is the ground: first top left to bottom right, next time top right to bottom left */
  const y=[H*.07,H*.5,H*.93],[a,b,z]=back?[[W+m,y[0]],[W/2,y[1]],[-m,y[2]]]:[[-m,y[0]],[W/2,y[1]],[W+m,y[2]]];
  const T=[(z[0]-a[0])*.15,(z[1]-a[1])*.15],q=(p,r,f)=>`${p[0]+(r[0]-p[0])*f} ${p[1]+(r[1]-p[1])*f}`;
  path.setAttribute('d',`M${a.join(' ')}C${q(a,b,.45)} ${b[0]-T[0]} ${b[1]-T[1]} ${b.join(' ')}C${b[0]+T[0]} ${b[1]+T[1]} ${q(z,b,.45)} ${z.join(' ')}`);len=path.getTotalLength();
  /* one human step every 0.62 s. The dog keeps the same speed with shorter, quicker steps */
  const pace=u*1.9/.62,lay=(size,stride,lane,art,late)=>Array.from({length:Math.floor(len/stride)+1},(_,i)=>({t:i*stride/pace+late,d:i*stride,o:lane+(i%2?1:-1)*size*.36,size,art,turn:art===POH.shoe?(i%2?7:-7):0}));
  steps=[...lay(u,u*1.9,-u*.85,POH.shoe,0),...lay(u*.74,u*1.12,u*.95,POH.paw,.22)].sort((x,y)=>x.t-y.t);n=0;t=0;return true};
 const put=s=>{const at=d=>path.getPointAtLength(Math.min(len,Math.max(0,d))),d=s.d,p=at(d),q=at(d+2),r=at(d-2),a=Math.atan2(q.y-r.y,q.x-r.x),e=document.createElement('i'),x=p.x-Math.sin(a)*s.o,y=p.y+Math.cos(a)*s.o,h=s.size/2;
  e.dim=quiet.some(b=>x+h>b[0]&&x-h<b[2]&&y+h>b[1]&&y-h<b[3]);if(e.dim)e.className='dim';
  e.innerHTML=s.art;e.style.cssText=`left:${(x-h).toFixed(1)}px;top:${(y-h).toFixed(1)}px;width:${s.size.toFixed(1)}px;height:${s.size.toFixed(1)}px;rotate:${(a*180/Math.PI+90+s.turn).toFixed(1)}deg`;w.append(e);return e};
 if(still){new ResizeObserver(()=>{w.replaceChildren();if(route())steps.forEach(put)}).observe(c);return}
 const mark=s=>{const e=put(s),[hi,lo]=e.dim?[.26,.12]:[.7,.27];e.animate([{opacity:0,scale:1.3,easing:'ease-in'},{opacity:hi,scale:.95,offset:.011},{opacity:hi,scale:1,offset:.026},{opacity:lo,scale:1,offset:.11},{opacity:lo*.9,scale:1,offset:.6},{opacity:0,scale:1}],{duration:17000,fill:'both'}).onfinish=()=>w.contains(e)&&w.removeChild(e)};
 const tick=now=>{raf=0;if(!seen)return;t+=Math.min(.1,(now-(last||now))/1000);last=now;while(n<steps.length&&steps[n].t<=t)mark(steps[n++]);
  /* at the end of the path the old marks fade first, then the next walk starts */
  if(steps.length&&n>=steps.length){const rest=t-steps[steps.length-1].t;if(rest>1.6&&!fade)fade=w.animate([{opacity:1},{opacity:0}],{duration:2400,fill:'forwards'});if(rest>4.4){w.replaceChildren();fade.cancel();fade=0;back=!back;route()}}raf=requestAnimationFrame(tick)};
 const set=()=>{w.getAnimations({subtree:true}).forEach(a=>seen?a.play():a.pause());last=0;if(seen&&!raf)raf=requestAnimationFrame(tick)};
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;set()},{threshold:.25}).observe(c);
 let size='';new ResizeObserver(()=>{const s=c.clientWidth+'/'+c.clientHeight;if(s===size)return;size=s;w.replaceChildren();if(fade)fade.cancel();fade=0;back=false;route()}).observe(c);
 /* marks near the pointer hop */
 c.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;$$('i',w).forEach(i=>{const r=i.getBoundingClientRect(),a=i.firstChild;if(Math.hypot(r.left+r.width/2-e.clientX,r.top+r.height/2-e.clientY)<48&&!a.getAnimations().length)a.animate([{},{scale:1.35,offset:.35},{scale:.92,offset:.65},{}],{duration:650,easing:'ease-out'})})})};
S.about[3]={name:'In Kiran’s words',end:'var(--brown)',html:()=>`<div class="kw"><h2 class="vh" data-h>In Kiran’s words</h2><div class="kw-s"><div class="kw-v">${lines().map(([a,b,p,alt])=>{const f=F[p]||[.5,.4];return`<p class="kw-b disp"><span class="a">${w(a)}</span> <i class="slot"></i> <span class="b">${w(b)}</span></p><div class="kw-l" data-f="${f}">${pic(p,{alt,sizes:'100vw',pos:f.map(x=>x*100+'%').join(' ')})}</div>`}).join('')}</div></div>
 <div class="kw-c on-brown"${document.getElementById('owner')?'':' id="owner"'}><p class="kw-h disp">I am Kiran Kumar</p><div class="kw-g"><img class="kw-ph" src="../round-6/assets/owner.webp" width="335" height="283" alt="Kiran Kumar, owner and breeder, kneeling beside one of his Dobermans" loading="lazy" draggable="false">
  <div class="kw-t"><p>I breed European Dobermans here in Trivandrum. If you have a question about my dogs, or about the father and mother of a litter, call me. Ask what you want to know about the breed. I will talk it through with you.</p><p class="acts"><a class="act" href="${POH.tel}">Call us</a><a class="lnk" href="${go(id('gallery'))}">See life at the kennel</a></p><p class="todo">Draft, not yet approved by Kiran.</p></div>
  <div class="kw-k"><div class="kw-k-h"><p>My kennel is registered with the Kennel Club of India.</p></div>${POH.parts?POH.parts.mounts():''}</div></div><div class="kw-w" aria-hidden="true"></div></div></div>`,
 init:root=>{const k=$('.kw',root),v=$('.kw-v',k),wrap=$('.kw-s',k),still=POH.calm||document.body.classList.contains('map');
  stroll($('.kw-c',k),still);if(still)return;
  const B=$$('.kw-b',k).map(p=>({p,a:$$('.a .w',p),b:$$('.b .w',p),s:$('.slot',p)})),L=$$('.kw-l',k).map(l=>({l,i:$('img',l),f:l.dataset.f.split(',').map(Number)})),step=1.15,N=B.length,ease=t=>t*t*(3-2*t);
  /* very short windows get the plain version */
  const tall=matchMedia('(min-height:480px)');let ww=0,hh=0,raf=0,on=false;
  const size=()=>{k.classList.toggle('kw-on',tall.matches);if(!tall.matches){$$('.w,.kw-l,.kw-l img',k).forEach(e=>e.removeAttribute('style'));L.forEach(({i,f})=>i.style.objectPosition=f.map(x=>x*100+'%').join(' '));return}
   ww=v.clientWidth;hh=v.clientHeight;const o=v.getBoundingClientRect();B.forEach(b=>{const r=b.s.getBoundingClientRect();b.r=[r.left-o.left,r.top-o.top,r.width,r.height]});draw()};
  const draw=()=>{raf=0;if(!tall.matches||!hh)return;const p=-wrap.getBoundingClientRect().top/hh;
   B.forEach((b,n)=>{const q=p-n*step,e=n?clamp((q+.3)/.3):clamp((p+.6)/.55),g=ease(clamp((q-.26)/.62)),m=b.a.length+b.b.length,gone=e<=0||g>=1;b.p.style.visibility=gone?'hidden':'visible';
    if(!gone)[...b.a,...b.b].forEach((x,j)=>{const t=clamp(e*1.9-j/m*.9),side=j<b.a.length?-1:1;x.style.opacity=t;x.style.transform=`translate(${(side*g*ww*.62).toFixed(1)}px,${((1-t)*.6).toFixed(3)}em)`});
    const c=L[n],[sx,sy,sw,sh]=b.r,op=clamp(e*2-1),next=n<N-1?clamp((q-step+.36)/.28):0,over=n<N-1&&ease(clamp((q-step-.26)/.62))>=1;
    c.l.style.visibility=op<=0||over?'hidden':'visible';if(op<=0||over)return;
    const h=sh*op,y=sy+(sh-h)/2,l=sx*(1-g),t=y*(1-g),r=ww-(ww-sx-sw)*(1-g),d=hh-(hh-y-h)*(1-g),s0=Math.max(sw/ww,sh/hh)*1.35,s=s0+(1-s0)*g;
    const x0=clamp((l+r)/2-c.f[0]*ww*s,r-ww*s,l),y0=clamp((t+d)/2-c.f[1]*hh*s,d-hh*s,t);
    c.l.style.clipPath=`inset(${t.toFixed(1)}px ${(ww-r).toFixed(1)}px ${(hh-d).toFixed(1)}px ${l.toFixed(1)}px)`;c.i.style.transform=`translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px) scale(${s.toFixed(4)})`;c.l.style.setProperty('--d',(next*.6).toFixed(3))})};
  const kick=()=>{if(on&&!raf)raf=requestAnimationFrame(draw)};
  new IntersectionObserver(([e])=>{on=e.isIntersecting;kick()},{rootMargin:'30%'}).observe(wrap);addEventListener('scroll',kick,{passive:true});
  const clear=()=>{B.forEach(b=>[...b.a,...b.b].forEach(x=>x.style.transform=''));size()};new ResizeObserver(clear).observe(v);if(document.fonts)document.fonts.ready.then(clear);clear()}};
})();
