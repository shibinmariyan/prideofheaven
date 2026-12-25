/* Home sections that are not up for choice: dogs, litters, breeder, reviews, visit.
   Every one of them takes 0 to many records. */
(()=>{
const {pic,esc,rec,tally,avail,availText,go}=POH,P=POH.parts={};
const r=(v,x)=>POH.rec(v,x);
const some=(n,w)=>n===1?`the ${w}`:`all ${n} ${w}s`;
const dogFacts=d=>d.sex?d.sex+', age and coat to come':'Age and coat to come';
const parentRow=(l,k,big)=>{const f=k==='sire';return`<figure class="par">${pic(f?l.sirePhoto:l.damPhoto,{alt:`${f?'Father':'Mother'} of the ${l.name}`,sizes:'(min-width:900px) 24vw,46vw'})}<figcaption><span>${f?'Father':'Mother'}</span><b class="disp h3">${f?l.sire:l.dam}</b></figcaption></figure>`};
const total=()=>POH.current.length+POH.previous.length;
const allLink=(c='lnk')=>total()>1?`<a class="${c}" href="${r('litters')}">See all ${total()} litters</a>`:'';
const confirmed=l=>`<p class="sm mut">Last confirmed by the owner on ${l.confirmed}</p>`;

/* no current litter: its own heading, no empty parent pair, never a zero that looks like a count */
P.noLitters=()=>`<div class="lit0"><h2 class="disp h2" data-h>No puppies available</h2><p>${POH.previous.length?'There is no current litter. You can still look through the earlier ones and meet the parents.':'There is no litter to show yet. Meet the dogs in the meantime.'}</p><p class="acts">${POH.previous.length?`<a class="act" href="${r('litters')}">See previous litters</a>`:`<a class="act" href="${r('dogs')}">See all star dogs</a>`}<a class="lnk" href="${POH.tel}">Ask about the next litter: call ${POH.telText}</a></p></div>`;

/* round 5: the litter is drawn as a pedigree; more litters hang on the same trunk */
P.litters5=()=>{const[f,...o]=POH.current;if(!f)return P.noLitters();const show=o.slice(0,2);
 return`<h2 class="disp h2" data-h>A father, a mother, their litter</h2>
 <div class="ped5"><div class="rb">${parentRow(f,'sire')}${parentRow(f,'dam')}</div><div class="ped5-p">${pic(f.photo,{alt:`A puppy from the ${f.name}`,sizes:'(min-width:900px) 34vw,100vw'})}</div>
 <div class="ped5-d"><h3 class="disp h2">${f.name}</h3><p>Born ${f.born}. Expected to go home ${f.home}.</p>${tally(f)}${confirmed(f)}<p class="acts"><a class="act" href="${r('litter',{id:f.id})}">View this litter</a>${allLink()}</p></div></div>
 ${show.length?`<h3 class="disp h3 more5">Also current</h3><ul class="led">${show.map(P.ledger).join('')}</ul>`:''}${o.length>show.length?`<p><a class="lnk" href="${r('litters')}">${o.length-show.length} more current</a></p>`:''}<p class="sample">Sample litters. The real records replace these.</p>`};
P.ledger=l=>`<li><a href="${r('litter',{id:l.id})}"><b class="disp led-l">${l.letter}</b><span class="led-p"><span>${l.sire}</span><span>${l.dam}</span></span><span class="led-n"><b>${l.name}</b><br>Born ${l.born}</span><span class="led-a">${l.status==='Previous'?`${l.size} puppies`:avail(l)?`${l.m} male${l.m===1?'':'s'}, ${l.f} female${l.f===1?'':'s'} available`:'No puppies available'}</span><span class="led-g">View</span></a></li>`;

/* round 6: father + mother = litter; the other litters are their letters */
P.litters6=()=>{const[f,...o]=POH.current;if(!f)return P.noLitters();const rest=[...o,...POH.previous].slice(0,5);
 return`<h2 class="disp h2 vh" data-h>Father plus mother equals litter</h2><div class="eq">${parentRow(f,'sire')}<span class="op disp" aria-hidden="true">+</span>${parentRow(f,'dam')}<span class="op disp" aria-hidden="true">=</span><a class="eq-l" href="${r('litter',{id:f.id})}">${pic(f.photo,{alt:`A puppy from the ${f.name}`,sizes:'(min-width:900px) 40vw,100vw'})}<b class="disp">${f.name}</b></a></div>
 <div class="eq-d"><p class="disp eq-n">${avail(f)?`${avail(f)} ${avail(f)===1?'puppy':'puppies'} available`:'No puppies available'}</p><div>${tally(f)}<p class="sm mut" style="margin-top:12px">Born ${f.born}. Expected to go home ${f.home}. Last confirmed by the owner on ${f.confirmed}.</p></div><p class="acts"><a class="act" href="${r('litter',{id:f.id})}">View this litter</a>${rest.length?'':allLink()}</p></div>
 ${rest.length?`<div class="abc"><h3 class="disp h3">Other litters</h3><ul>${rest.map(P.letter).join('')}</ul>${total()>1?`<a class="lnk" href="${r('litters')}">See all ${total()} litters</a>`:''}</div>`:''}<p class="sample">Sample litters. The real records replace these.</p>`};
P.letter=l=>`<li><a href="${r('litter',{id:l.id})}" aria-label="${l.name}, ${availText(l)}"><b class="disp">${l.letter}</b><span>${l.status==='Previous'?'Previous':avail(l)?avail(l)+' available':'None available'}</span></a></li>`;

P.dogs5=()=>{const o=POH.dogs.slice(1,4);return`<div class="dh5"><h2 class="disp h2" data-h>Meet our star dogs</h2><p class="acts"><a class="act" href="${r('dogs')}">See ${some(POH.dogs.length,'star dog')}</a></p></div><ul class="dg5 n${o.length}">${o.map(d=>`<li><a href="${r('dog',{id:d.id})}">${pic(d.photo,{alt:'',sizes:'(min-width:900px) 32vw,90vw'})}<b class="disp">${d.name}</b><span>${dogFacts(d)}</span></a></li>`).join('')}</ul>`};
P.dogFacts=dogFacts;

/* certificates in photo corners. Files and titles: POH.certs in data.js. A click opens one full size */
P.mounts=()=>`<ul class="mts">${POH.certs.map((c,i)=>`<li><button type="button" data-cert="${i}" aria-label="Open: ${esc(c.alt)}"><img src="${c.thumb}" width="1600" height="1131" alt="" loading="lazy" draggable="false"></button></li>`).join('')}</ul>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-cert]');if(b)POH.open(POH.certs,+b.dataset.cert)});

/* The Instagram row: newest posts, once the feed is connected. It walks along by itself, and can be dragged, swiped or
   moved with the arrows. It stops under the pointer, while a finger or the keyboard is on it, and never moves alone with reduced motion. */
const posts={'pup-stand':'puppy standing in grass',star:'Doberman in a red collar','pup-leash':'puppy on a green lead',standing:'brown Doberman',resting:'Doberman resting',portrait:'Doberman portrait','pup-sit':'puppy sitting',lawn:'Doberman on the lawn'};
P.ig=()=>`<div class="igr"><div class="igr-h"><a class="disp h3 ext" href="${POH.ig}" target="_blank" rel="noopener">@pride_of_heavens_</a><span class="sm mut">Latest posts. Sample photos until the feed is connected.</span></div><div class="igr-w" role="group" aria-label="Latest Instagram posts"><button type="button" data-d="-1" aria-label="Previous posts" title="Previous posts">${POH.icon('prev')}</button><div class="igr-r"><div class="igr-t">${Object.entries(posts).map(([n,t])=>`<a href="${POH.ig}" target="_blank" rel="noopener" draggable="false" aria-label="Open Instagram: ${esc(t)}">${pic(n,{sizes:'(min-width:900px) 21vw,58vw'})}</a>`).join('')}</div></div><button type="button" data-d="1" aria-label="More posts" title="More posts">${POH.icon('next')}</button></div></div>`;
P.strip=root=>{const {$,$$,calm}=POH,w=$('.igr-w',root);if(!w)return;const s=$('.igr-r',w),t=$('.igr-t',s),own=[...t.children],N=own.length;
 /* the row three times, so it can go round in both directions. The real links are the middle ones */
 const copy=()=>own.map(a=>{const c=a.cloneNode(true);c.tabIndex=-1;c.setAttribute('aria-hidden','true');return c});t.prepend(...copy());t.append(...copy());
 let W=0,pos=0,v=0,last=0,raf=0,seen=false,over=false,keys=false,touch=false,rest=0,glide=null,drag=null,idle=0,moved=false;
 const put=()=>{if(!W)return;while(pos>=2*W)pos-=W;while(pos<W)pos+=W;const i=Math.floor(pos);if(s.scrollLeft!==i)s.scrollLeft=i;t.style.transform=`translateX(${(i-pos).toFixed(2)}px)`};
 const size=()=>{const f=W?pos/W:1,z=s.getBoundingClientRect().width/s.offsetWidth||1;W=t.getBoundingClientRect().width/z/3;pos=f*W;put()};
 const goes=()=>!calm&&!over&&!keys&&!touch&&!drag&&performance.now()>rest&&!document.querySelector('dialog[open]');
 const tick=now=>{raf=0;const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  if(glide){glide.t=Math.min(1,glide.t+dt/.75);const d=glide.D*(1-Math.pow(1-glide.t,3));pos+=d-glide.d;glide.d=d;put();if(glide.t===1)glide=null}
  else{const to=goes()?W/N/7:0;v+=(to-v)*Math.min(1,dt*4);if(v>.6){pos+=v*dt;put()}}
  if(glide||seen&&!calm)raf=requestAnimationFrame(tick);else last=0};
 const wake=()=>{if(!raf&&(glide||seen&&!calm)){last=0;raf=requestAnimationFrame(tick)}};
 const move=D=>{if(calm){pos+=D;put();return}glide={D,d:0,t:0};v=0;wake()};
 $$('button',w).forEach(b=>b.onclick=()=>{const one=W/N,n=Math.max(1,Math.floor(s.clientWidth/one*.7)),left=glide?glide.D-glide.d:0;rest=performance.now()+3500;move(Math.round((pos+left)/one+b.dataset.d*n)*one-pos)});
 /* swipe, trackpad and keyboard use the browser's own scrolling; the row takes the new place over */
 s.addEventListener('scroll',()=>{const x=s.scrollLeft;if(!W||x===Math.floor(pos)||(glide||v>.6)&&!touch&&Math.abs(x-pos)<3)return;glide=null;v=0;pos=x;t.style.transform='';rest=performance.now()+2500;clearTimeout(idle);idle=setTimeout(()=>{if(!touch)put()},180)},{passive:true});
 s.addEventListener('touchstart',()=>{touch=true;glide=null;v=0},{passive:true});for(const e of['touchend','touchcancel'])s.addEventListener(e,()=>{touch=false;rest=performance.now()+2500},{passive:true});
 w.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true});w.addEventListener('pointerleave',()=>over=false);
 w.addEventListener('focusin',e=>keys=e.target.matches(':focus-visible'));w.addEventListener('focusout',()=>keys=false);
 /* drag with the mouse; a drag never opens a post */
 s.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;e.stopPropagation();drag={x:e.clientX,v:0,at:performance.now()};moved=false;glide=null;v=0});
 addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-drag.x,n=performance.now();if(!moved&&Math.abs(d)<6)return;moved=true;s.classList.add('drag');drag.v=d/Math.max(8,n-drag.at);drag.x=e.clientX;drag.at=n;pos-=d;put()});
 const drop=()=>{if(!drag)return;const g=performance.now()-drag.at<60?-drag.v*300:0;drag=null;s.classList.remove('drag');if(Math.abs(g)>20)move(g)};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
 s.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;wake()}).observe(w);new ResizeObserver(size).observe(s);size()};
P.reviews=(k)=>{const R=POH.reviews;if(!R.length)return'';const[a,...o]=R.slice(0,k);const by=x=>`<footer>${x.stars} out of 5 on ${x.src}. <span>Sample review</span></footer>`;
 return`<h2 class="disp h3" data-h>What families say</h2><div class="rv"><blockquote class="rv-1"><p class="disp">${esc(a.text)}</p>${by(a)}</blockquote><div class="rv-o">${o.map(x=>`<blockquote><p>${esc(x.text)}</p>${by(x)}</blockquote>`).join('')}</div></div><p class="acts">${R.length>k?`<a class="act" href="${r('reviews')}">Read all ${R.length} reviews</a>`:''}${POH.soc('ig','Comments')}</p>`};
P.questions=['Which dogs will I be able to meet?','Have I confirmed the visit time and meeting point?','Can’t visit? Ask Kiran about delivery.'];
P.visit=()=>`<ul class="qs">${P.questions.map(q=>`<li>${q}</li>`).join('')}</ul>`;
})();
