/* Motion for titles and text. Four kinds, each for one job:
   grow  big titles: the letters stand up from the ground, tied to the scroll
   read  a message in someone's own voice: the words light up at reading pace, tied to the scroll
   rule  lists: the line draws, then the text rises from behind it
   rise  small titles and short texts: come up once
   With reduced motion or without JavaScript, all text is simply there. */
POH.type=()=>{
const {$$}=POH,D=document;if(POH.calm||!('IntersectionObserver'in window))return;
const GROW='.kw-h,.eq-n,.abc a>b.disp,.g-h h2,#visit-h,.f2-c>.h2',READ='.kw-t>p:first-child,.rv-1>.disp',RULE='.qs li,.rv-o blockquote',RISE='.abc h3,#rev>h2,.g-h p,.igr-h>*,.vis6 h2+p,.f2-c>.h2+p,.kw-k-h>p,.eq figcaption',LAY='.kw-k .mts li';
const clamp=v=>Math.min(1,Math.max(0,v)),ease=t=>1-Math.pow(1-t,3);
/* screen readers get the plain sentence; the split copy is hidden from them */
const split=(el,letters)=>{const out=[],plain=D.createElement('span'),show=D.createElement('span');plain.className='vh';plain.textContent=el.textContent.replace(/\s+/g,' ').trim();show.setAttribute('aria-hidden','true');show.append(...el.childNodes);
 const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===1)return walk(c);if(c.nodeType!==3)return;const f=D.createDocumentFragment();
  c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(!t.trim()){f.append(' ');return}const w=D.createElement('span');w.className='ty-w';if(letters)[...t].forEach(ch=>{const s=D.createElement('span');s.className='ty-l';s.textContent=ch;w.append(s);out.push(s)});else{w.textContent=t;out.push(w)}f.append(w)});c.replaceWith(f)});
 walk(show);el.append(plain,show);return out};
D.documentElement.classList.add('ty');
const items=[...$$(GROW).map(el=>({el,k:'grow'})),...$$(READ).map(el=>({el,k:'read'}))].filter(i=>i.el.textContent.trim());
items.forEach(i=>{i.p=-1;i.s=split(i.el,i.k==='grow')});
let raf=0;
const draw=()=>{raf=0;const v=innerHeight,left=D.documentElement.scrollHeight-v-scrollY;
 items.forEach(i=>{if(!i.on&&i.p>=0&&i.p<=1&&!i.dirty)return;i.dirty=0;const r=i.el.getBoundingClientRect(),a=v*(i.k==='grow'?.98:.9);
  /* finished by the middle of the window, or by the end of the page if that comes first */
  const b=Math.max(v*(i.k==='grow'?.56:.5)-(i.k==='read'?r.height*.35:0),r.top-left+30),p=b>=a?1:clamp((a-r.top)/(a-b));if(p===i.p)return;i.p=p;const n=i.s.length;
  i.s.forEach((s,j)=>{const q=n>1?j/(n-1):0;
   if(i.k==='grow'){const t=ease(clamp((p-q*.62)/.38));s.style.transform=t===1?'':`scaleY(${t.toFixed(3)})`}
   else s.style.opacity=(.22+.78*clamp((p-q*.86)/.14)).toFixed(3)})})};
const kick=()=>{if(!raf)raf=requestAnimationFrame(draw)};
const near=new IntersectionObserver(es=>{es.forEach(e=>{const i=items.find(x=>x.el===e.target);i.on=e.isIntersecting;i.dirty=1});kick()},{rootMargin:'25% 0px'});items.forEach(i=>near.observe(i.el));
addEventListener('scroll',kick,{passive:true});addEventListener('resize',()=>{items.forEach(i=>i.dirty=1);kick()});draw();
/* once only */
const once=[[RULE,'ty-rule'],[RISE,'ty-rise'],[LAY,'ty-lay']];
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.bottom<0){seen.unobserve(e.target);e.target.classList.add('ty-in')}}),{rootMargin:'0px 0px -7% 0px'});
once.forEach(([q,c])=>$$(q).forEach(el=>{if(c==='ty-rule'&&!el.firstElementChild){const b=D.createElement('span');b.className='ty-b';b.append(...el.childNodes);el.append(b)}el.classList.add(c);el.style.setProperty('--n',[...el.parentNode.children].indexOf(el)%4);seen.observe(el)}));
/* focus must never land on hidden text */
D.addEventListener('focusin',e=>{const h=e.target.closest('.ty-rule,.ty-rise,.ty-lay');if(h)h.classList.add('ty-in')});
};
