/* helpers: lightbox, control icons, place tracking, litter tally */
(()=>{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
POH.$=$;POH.$$=$$;POH.calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
POH.esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* icons for controls. The button that holds one always has an aria-label */
const IC={menu:'M2.5 6h19M2.5 12h19M2.5 18h19',close:'M4.5 4.5l15 15M19.5 4.5l-15 15',prev:'M15.5 3.5L7 12l8.5 8.5',next:'M8.5 3.5L17 12l-8.5 8.5'};
POH.icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
POH.pic=(n,o={})=>`<img src="${POH.P(n)}" srcset="${POH.P(n)} 800w,${POH.P(n,1)} 1600w" sizes="${o.sizes||'(min-width:900px) 40vw,90vw'}" width="${POH.DIM[n][0]}" height="${POH.DIM[n][1]}" alt="${POH.esc(o.alt||'')}" style="object-position:${o.pos||POH.POS[n]}" ${o.eager?'fetchpriority="high"':'loading="lazy"'} draggable="false">`;
const collar='<svg viewBox="0 0 40 26" aria-hidden="true"><ellipse cx="20" cy="13" rx="16" ry="9"/><rect x="15" y="17" width="10" height="9"/></svg>';
POH.tally=l=>{const g=(n,t,c='')=>`<div class="${c}"><dt>${t}</dt><dd>${n}<span class="collars">${collar.repeat(n)}</span></dd></div>`;
 return `<dl class="tally">${g(l.m,l.m===1?'male available':'males available')}${g(l.f,l.f===1?'female available':'females available')}${g(l.reserved,'reserved','res')}</dl>`};
POH.availText=l=>l.status==='Previous'?'Previous litter':POH.avail(l)?`${POH.avail(l)} available`:'No puppies available';

/* ---- lightbox: photos and videos, native dialog so focus is held and Escape works ---- */
let lb,list=[],at=0,from=null;
function draw(){const m=list[at];
 $('.lb-fr',lb).innerHTML=m.kind==='video'?`<iframe src="https://www.youtube-nocookie.com/embed/${m.id}?autoplay=1&rel=0" title="${POH.esc(m.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`:`<img src="${m.big||m.thumb}" alt="${POH.esc(m.alt||m.title)}">`;
 $('.lb-t',lb).textContent=m.title;$('.lb-c',lb).textContent=list.length>1?`${at+1} of ${list.length}`:'';
 $$('.lb-bot button',lb).forEach(b=>b.hidden=list.length<2)}
const step=d=>{at=(at+d+list.length)%list.length;draw()};
POH.open=(items,i=0)=>{from=D.activeElement;list=items;at=i;
 if(!lb){lb=D.createElement('dialog');lb.className='lb';lb.setAttribute('aria-label','Photos and videos');
  lb.innerHTML=`<div class="lb-top"><span class="lb-c"></span><button type="button" class="lb-x xb" aria-label="Close" title="Close">${POH.icon('close')}</button></div><div class="lb-fr"></div><div class="lb-bot"><button type="button" class="xb" aria-label="Previous" title="Previous">${POH.icon('prev')}</button><span class="lb-t"></span><button type="button" class="xb" aria-label="Next" title="Next">${POH.icon('next')}</button></div>`;
  D.body.append(lb);$('.lb-x',lb).onclick=()=>lb.close();const[p,n]=$$('.lb-bot button',lb);p.onclick=()=>step(-1);n.onclick=()=>step(1);
  lb.addEventListener('keydown',e=>{if(list.length<2)return;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
  lb.addEventListener('close',()=>{$('.lb-fr',lb).innerHTML='';POH.hold&&POH.hold(false);from&&from.focus({preventScroll:true})})}
 draw();lb.showModal();POH.hold&&POH.hold(true);$('.lb-x',lb).focus()};
D.addEventListener('click',e=>{const b=e.target.closest('[data-media]');if(!b||e.defaultPrevented)return;POH.open(POH.media,+b.dataset.media)});

/* ---- where the visitor is, for menus that show it ---- */
POH.at=0;POH.setPlace=(i,f=0)=>{if(i===POH.at&&f===POH.frac)return;POH.at=i;POH.frac=f;D.dispatchEvent(new CustomEvent('poh:place',{detail:{i,f}}))};
POH.track=()=>{const els=POH.places.map(p=>D.getElementById(p.id));let on=false;const run=()=>{on=false;const y=innerHeight*.42;let i=0,f=0;els.forEach((el,k)=>{if(!el)return;const r=el.getBoundingClientRect();if(r.top<=y){i=k;f=Math.max(0,Math.min(1,(y-r.top)/Math.max(1,r.height)))}});if(innerHeight+scrollY>=D.documentElement.scrollHeight-4){i=els.length-1;f=0}POH.setPlace(i,f)};
 addEventListener('scroll',()=>{if(!on){on=true;requestAnimationFrame(run)}},{passive:true});addEventListener('resize',run);run()};


/* things that arrive once; without script or with reduced motion they are simply there */
POH.reveal=()=>{if(POH.calm||!('IntersectionObserver'in window))return;D.documentElement.classList.add('mo');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);e.target.classList.add('in')}}),{threshold:.12});$$('[data-in]').forEach(e=>io.observe(e))};
})();
