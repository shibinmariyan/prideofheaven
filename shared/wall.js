/* Footer "Leaning on the wall", in motion.
   Scroll lifts the dog from behind the wall; the paw lands; the name on the wall takes the knock.
   Without script, with reduced motion, or if a layer fails to load, the plain photograph stays. */
(()=>{
const D=document,L='../shared/wall/';
/* left, top, width, height in % of the 1600x1080 photograph */
const box={back:[0,0,100,92.593],dog:[27.5,23.426,43.25,76.574],wall:[0,87.13,100,13.9],shade:[37.938,87.13,15.688,12.222],paw:[38.438,75.185,15.812,15.926]};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>1-Math.pow(1-t,1.7);
POH.wall=root=>{
 if(POH.calm||!('IntersectionObserver'in window)||!D.documentElement.animate)return;
 const f=root.querySelector('.f2'),d=f.querySelector('.f2-d'),photo=d.querySelector('img'),name=f.querySelector('.f2-n'),card=f.querySelector('.f2-c'),call=card.querySelector('.act');
 const st=D.createElement('div');st.className='wl';st.setAttribute('aria-hidden','true');
 st.innerHTML='<div>'+Object.entries(box).map(([k,b])=>`<img class="wl-${k}" alt="" draggable="false" src="${L+k}.webp" style="left:${b[0]}%;top:${b[1]}%;width:${b[2]}%;height:${b[3]}%">`).join('')+'</div>';
 const g=k=>st.querySelector('.wl-'+k),dog=g('dog'),paw=g('paw'),shade=g('shade'),back=g('back');
 Promise.all([...st.querySelectorAll('img')].map(i=>i.decode())).then(()=>D.fonts.ready).then(start,()=>{});

 function start(){
  d.append(st);f.classList.add('live');
  /* one span per letter, kept exactly where the type set them (kerning included) */
  const text=name.textContent,size=parseFloat(getComputedStyle(name).fontSize),rg=D.createRange(),tn=name.firstChild,k0=name.offsetWidth/Math.max(1,name.getBoundingClientRect().width);
  const at=[...text].map((c,i)=>{rg.setStart(tn,i);rg.setEnd(tn,i+1);return rg.getBoundingClientRect().left*k0});
  name.innerHTML=[...text].map(c=>c===' '?'<i> </i>':`<i class="l">${c}</i>`).join('');
  const it=[...name.children];it.forEach((e,i)=>{const off=(at[i]-at[0])-(e.getBoundingClientRect().left-it[0].getBoundingClientRect().left)*k0;if(Math.abs(off)>.2)e.style.marginLeft=(off/size).toFixed(4)+'em'});
  const letters=it.filter(e=>e.className);

  let seen=false,raf=0,t0=0,p=0,up=false,lean=0,leanTo=0,shift=0,shiftTo=0,perk=0,perkTo=0;
  const inMap=()=>D.body.classList.contains('map');
  /* 0 when the wall comes into view, 1 a little before the page can scroll no further */
  const goal=()=>{const r=d.getBoundingClientRect(),vh=innerHeight,wall=r.top+r.height*.87;if(inMap())return r.top<vh*.7&&r.bottom>vh*.3&&r.left<innerWidth*.7&&r.right>innerWidth*.3?1:0;
   const last=wall-Math.max(0,D.documentElement.scrollHeight-vh-scrollY),end=Math.max(vh*.6,last+vh*.05),from=Math.max(end+120,vh*1.02);return clamp((from-wall)/(from-end))};
  const land=()=>{up=true;f.classList.add('up');
   paw.animate([{transform:'translateY(46%) scaleY(.5)',opacity:0},{transform:'translateY(-16%) scaleY(1.08)',opacity:1,offset:.55,easing:'cubic-bezier(.6,0,1,.6)'},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.8,.3,1)'});
   shade.animate([{opacity:0},{opacity:0,offset:.7},{opacity:1}],{duration:380});
   const pr=paw.getBoundingClientRect(),px=pr.left+pr.width/2,w=innerWidth;
   letters.forEach((e,i)=>{const r=e.getBoundingClientRect(),dx=Math.abs(r.left+r.width/2-px)/w,h=11*(1-dx*.75),q=(i%2?1:-1)*2.2*(1-dx*.6);
    e.animate([{transform:'none'},{transform:`translateY(${-h}%) rotate(${q}deg)`,offset:.32,easing:'cubic-bezier(.5,0,.9,.6)'},{transform:'none',offset:.66},{transform:`translateY(${-h*.22}%)`,offset:.82},{transform:'none'}],{duration:620,delay:330+dx*420,easing:'cubic-bezier(.15,.7,.4,1)'})})};
  const drop=()=>{up=false;f.classList.remove('up');paw.animate([{transform:'none',opacity:1},{transform:'translateY(60%) scaleY(.5)',opacity:0}],{duration:200,easing:'ease-in'})};
  const frame=t=>{raf=0;const dt=Math.min(100,t-t0||16);t0=t;const k=1-Math.exp(-dt*.0075),k2=1-Math.exp(-dt*.005),to=goal();
   p+=(to-p)*(inMap()?1-Math.exp(-dt*.0032):k);lean+=(leanTo-lean)*k2;shift+=(shiftTo-shift)*k2;perk+=(perkTo-perk)*k;
   if(!up&&p>.93)land();else if(up&&p<.7)drop();
   const rise=(1-ease(clamp(p/.95)))*78;
   dog.style.transform=`translate(${(shift*1.1).toFixed(3)}%,${(rise-perk*1.6).toFixed(3)}%) rotate(${(lean*1.5+(1-p)*-5).toFixed(3)}deg)`;
   back.style.transform=`translate(${(-shift*.7).toFixed(3)}%,${((1-p)*-2.5).toFixed(3)}%) scale(1.07)`;
   if(seen||Math.abs(to-p)>.001)raf=requestAnimationFrame(frame)};
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(seen){t0=performance.now();raf=raf||requestAnimationFrame(frame)}},{rootMargin:'10% 0px'}).observe(f);
  /* mouse: the head follows a little. Call button: the dog sits up. */
   f.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=d.getBoundingClientRect(),x=clamp((e.clientX-r.left-r.width*.49)/(innerWidth*.6),-1,1);leanTo=x;shiftTo=x});
   f.addEventListener('pointerleave',()=>{leanTo=shiftTo=0});
  for(const[a,v]of[['pointerenter',1],['focus',1],['pointerleave',0],['blur',0]])call.addEventListener(a,()=>{perkTo=v});
  /* the invitation: lines rise once */
  const io=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;io.disconnect();
   [...card.children].forEach((c,i)=>c.animate([{transform:'translateY(34px)',opacity:0},{transform:'none',opacity:1}],{duration:700,delay:i*110,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
   if(D.documentElement.dataset.round==='6')call.animate([{rotate:'-18deg'},{rotate:'3deg',offset:.6},{rotate:'-1.6deg'}],{duration:800,delay:300,easing:'ease-out',fill:'backwards'})},{threshold:.35});io.observe(card);
 }};
})();
