/* Version C: shared header, footer, cards and page behaviour. Plain script, works from file://. No libraries. */
(function(){
'use strict';
var P=window.POH,C=window.C,D=document,W=window;
var $=function(s,r){return(r||D).querySelector(s)},$$=function(s,r){return[].slice.call((r||D).querySelectorAll(s))};
var still=function(){return W.matchMedia('(prefers-reduced-motion:reduce)').matches};
var mem={get:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
var q=new URLSearchParams(location.search);

/* ---------- icons: drawn for this design ---------- */
var I={
 home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6 10v9.5h12V10"/>',
 dogs:'<path d="M7 9 5 4.500 10 7h4l5-2.500L17 9v4.500c0 3.500-2.200 6-5 6s-5-2.500-5-6z"/><path d="M10 11.500v.4M14 11.500v.4M10.800 16h2.400"/>',
 puppies:'<path d="M8 7.500C5 6.500 3.500 9 4 14c.8 1 2.300.8 3-.5M16 7.500c3-1 4.500 1.500 4 6.500-.8 1-2.300.8-3-.5"/><path d="M8 7.500C9 5.500 15 5.500 16 7.500l1 6c0 4-2 6-5 6s-5-2-5-6z"/><path d="M10 11.500v.4M14 11.500v.4M10.800 15.500h2.400"/>',
 gallery:'<rect x="4" y="5" width="16" height="14" rx="3"/><path d="m5 17 4.500-5 3.500 3.500 2-2 4 3.700"/><path d="M15.500 9v.1"/>',
 contact:'<path d="M5 5h14a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 19 17h-6.500L8 20.500V17H5a1.500 1.500 0 0 1-1.500-1.500v-9A1.500 1.500 0 0 1 5 5z"/><path d="M8 9.500h8M8 12.800h5"/>',
 menu:'<path d="M4 8h16M4 16h16"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',
 go:'<path d="M5 12h14M13 6l6 6-6 6"/>',back:'<path d="m14.500 6-6 6 6 6"/>',next:'<path d="m9.500 6 6 6-6 6"/>',
 call:'<path d="M6.500 4h2.700l1.500 4-2 1.500a11 11 0 0 0 5.800 5.800l1.500-2 4 1.500v2.700A2.500 2.500 0 0 1 17.500 20 13.500 13.500 0 0 1 4 6.500 2.500 2.500 0 0 1 6.500 4z"/>',
 wa:'<path d="m4 20 1.200-4A8.300 8.300 0 1 1 8.300 19z"/><path d="M9.300 8.500c-.6 3.200 3 6.700 6.200 6.200l.4-1.700-2-.9-.9.900c-1-.4-1.800-1.200-2.200-2.200l.9-.9-.9-2z"/>',
 ig:'<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.600"/><path d="M16.400 7.600v.1"/>',
 yt:'<rect x="3" y="5.500" width="18" height="13" rx="4"/><path d="m10.300 9.300 4.700 2.700-4.700 2.700z"/>',
 play:'<path d="M7 4.500v15l12-7.500z"/>',
 pin:'<path d="M12 21c4.500-4.700 6.500-8 6.500-11a6.500 6.500 0 0 0-13 0c0 3 2 6.300 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
 age:'<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4"/>',
 sex:'<circle cx="9.500" cy="14" r="4.500"/><path d="m12.800 10.800 6-6M14.500 4.500h4.500V9"/>',
 coat:'<path d="M12 4a8 8 0 1 0 0 16c1.500 0 2-1 1.600-2.200-.5-1.500.4-2.800 2-2.800H18a2.300 2.300 0 0 0 2-2.500C19.700 7.500 16.300 4 12 4z"/><path d="M8 11v.1M11 7.800v.1M15 8.800v.1"/>',
 heart:'<path d="M12 19.500C6.500 15.500 4 12.500 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800c0 3.200-2.500 6.200-8 10.200z"/>',
 cup:'<path d="M8 4.500h8V10a4 4 0 0 1-8 0z"/><path d="M8 6H4.500c0 3 1.200 4.500 3.700 4.700M16 6h3.500c0 3-1.200 4.500-3.700 4.700M12 14v3.500M8.500 19.500h7"/>',
 size:'<circle cx="8" cy="9" r="3.200"/><circle cx="16.500" cy="10" r="2.500"/><path d="M2.800 19c.3-3.300 2.300-5 5.200-5s4.900 1.700 5.200 5M15.500 15c3-.3 5.200 1 5.700 4"/>',
 check:'<path d="m5 12.500 4.500 4.500L19 7.500"/>',lock:'<rect x="5.500" y="10.500" width="13" height="9.500" rx="2.500"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>'};
var ic=function(n){return'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+I[n]+'</svg>'};
var put=function(h){D.currentScript.insertAdjacentHTML('beforebegin',h)};
var find=function(list,id){return list.filter(function(d){return d.id===id})[0]};
var pic=function(p,small,lazy){return'<img src="img/'+p[0]+(small?'-s':'')+'.webp" width="'+p[1]+'" height="'+p[2]+'" alt="'+p[3]+'" style="object-position:'+p[4]+'"'+(lazy?' loading="lazy"':'')+' decoding="async">'};
var deco=function(p,cls){return'<img src="img/'+p[0]+'-s.webp" width="'+p[1]+'" height="'+p[2]+'" alt="" style="object-position:'+p[4]+'" loading="lazy" decoding="async"'+(cls?' class="'+cls+'"':'')+'>'};
var TBA='To be added';

/* ---------- header, menu, bottom bar, footer ---------- */
var brand='<img src="../shared/logo.svg" width="244" height="170" alt="">';
function header(page,act){
  var on=function(k){return k===page?' aria-current="page"':''};
  var links=act?[['index','Home']].concat(C.menu):C.menu.filter(function(m){return m[0]==='about'||m[0]==='guides'});
  var label=act?'Menu':'More';
  put('<a class="skip" href="#main">Skip to content</a><header class="top"><div class="top-in"><a class="brand" href="index.html" aria-label="Pride of Heaven, home"><i>'+brand+'</i>'+P.name+'</a>'+
   '<nav class="nav" aria-label="Main">'+C.menu.map(function(m){return'<a href="'+m[0]+'.html"'+on(m[0])+'>'+m[1]+'</a>'}).join('')+'</nav>'+
   '<a class="btn" href="'+P.tel+'">'+ic('call')+P.callLabel+'</a>'+
   (act?'<button class="menu-btn" type="button" aria-haspopup="dialog">'+ic('menu')+'Menu</button>':'')+'</div></header>'+
   '<dialog class="sheet" aria-label="'+label+'"><header><span>'+label+'</span><button class="x" type="button" aria-label="Close menu">'+ic('x')+'</button></header><ul>'+
   links.map(function(m){return'<li><a href="'+m[0]+'.html"'+on(m[0])+'>'+m[1]+'</a></li>'}).join('')+'<li><a href="'+P.tel+'">'+ic('call')+P.callLabel+'</a></li></ul><div class="minor"><a href="press.html">Press</a><a href="privacy.html">Privacy</a></div></dialog>');
  var s=$('.sheet');
  if(act)$('.menu-btn').addEventListener('click',function(){s.showModal()});
  $('.x',s).addEventListener('click',function(){s.close()});
  s.addEventListener('click',function(e){if(e.target===s)s.close()});
  W.addEventListener('pagehide',function(){if(s.open)s.close()});
  W.matchMedia('(min-width:1000px)').addEventListener('change',function(e){if(e.matches&&s.open)s.close()});
  if(act)D.body.classList.add('has-act');
}
function footer(page,act){
  var on=function(k){return k===page?' aria-current="page"':''},tabs=[['dogs','Dogs'],['puppies','Puppies'],['gallery','Gallery'],['contact','Contact']];
  put('<footer class="foot"><div class="foot-in"><a class="brand" href="index.html"><i>'+brand+'</i>'+P.name+'</a><div class="cols"><ul><li><a href="'+P.tel+'">'+ic('call')+P.telText+'</a></li><li><a href="'+P.ig+'" target="_blank" rel="noopener">'+ic('ig')+'Instagram</a></li><li><a href="'+P.yt+'" target="_blank" rel="noopener">'+ic('yt')+'YouTube</a></li></ul>'+
   '<ul><li><a href="about.html">About</a></li><li><a href="contact.html">Contact</a></li><li><a href="press.html">Press</a></li><li><a href="privacy.html">Privacy</a></li></ul></div><p class="fine">Last updated '+C.updated+'. Design sample: most photos are placeholders, not the kennel’s dogs.</p></div></footer>'+
   '<div class="dock">'+(act?'<div class="act"><a class="btn" href="'+P.tel+'">'+ic('call')+P.callLabel+'</a>'+(act==='both'?'<a class="btn line" href="contact.html">Contact us</a>':'')+'</div>'
    :'<nav aria-label="Quick links"><ul>'+tabs.map(function(t){return'<li><a href="'+t[0]+'.html"'+on(t[0])+'>'+ic(t[0])+t[1]+'</a></li>'}).join('')+'<li><button type="button" aria-haspopup="dialog"'+(['about','guides','press','privacy'].includes(page)?' aria-current="true"':'')+'>'+ic('menu')+'More</button></li></ul></nav>')+'</div>');
  if(!act)$('.dock button').addEventListener('click',function(){$('.sheet').showModal()});
}

/* Play once as each group comes into view. Content stays visible without JS motion. */
D.addEventListener('DOMContentLoaded',function(){
  if(still()||!('IntersectionObserver' in W))return;
  var observer=new IntersectionObserver(function(entries){
    var order=0;
    entries.forEach(function(entry){
      if(!entry.isIntersecting)return;
      var item=entry.target;
      observer.unobserve(item);
      item.style.setProperty('--delay',Math.min(order++,3)*70+'ms');
      item.classList.add('arrive');
      item.addEventListener('animationend',function(){
        item.classList.remove('arrive');
        item.style.removeProperty('--delay');
      },{once:true});
    });
  });
  $$('.tiles li,.mini li,.sec-h,.cards>li,.shot,.say,.reach,.way,.kin>.row,.litters>.litter').forEach(function(item){
    observer.observe(item);
  });
});

/* ---------- home listing: star dogs, puppies, every service, then the four smaller pages ---------- */
function listing(){
  var all=C.before.concat(C.services.map(function(s){return{name:s.name,link:'service.html?id='+s.id,cut:s.cut,photo:s.photo,sample:s.sample}}));
  var col=['champagne','stone','cream','linen'],n=all.length;
  /* full rows whatever the count: up to four across, and any shorter rows come first with wider tiles */
  var rows=Math.max(2,Math.ceil(n/4)),per=Math.floor(n/rows),short=(rows-n%rows)*per,span=function(i){return 12/(i<short?per:per+1)};
  put('<section class="find" id="services" aria-labelledby="find-h"><h2 id="find-h">Dogs, puppies and services</h2><ul class="tiles'+(n%2?' odd':'')+'">'+all.map(function(t,i){
    return'<li style="--s:'+span(i)+'"><a class="tile'+(t.cut?'':' pic')+'" href="'+t.link+'" style="--tile:var(--'+col[i%4]+')'+(t.cut?';--h:'+t.cut[1]+';--x:'+t.cut[2]+';--y:'+t.cut[3]+(t.cut[4]?';--fit:92%':''):';--p:'+t.photo[4])+'"><i><img src="img/'+(t.cut?'cut-'+t.cut[0]:t.photo[0]+'-s')+'.webp" alt="" decoding="async"></i><span>'+t.name+'</span>'+(t.sample?'<small>Sample</small>':'')+'</a></li>'}).join('')+'</ul>'+
   (C.services.some(function(s){return s.sample})?'<p class="fine">Sample services. The kennel will confirm the final list.</p>':'')+
   '<ul class="mini">'+C.after.map(function(t){return'<li><a href="'+t.link+'"><img src="img/'+t.img+'.webp" width="52" height="52" alt="" style="object-position:'+t.at+'" decoding="async">'+t.name+'</a></li>'}).join('')+'</ul></section>');
}
function servicePage(){
  var s=find(C.services,q.get('id'));if(!s){title('Service not found');put(lost('service','index.html#services','See all services'));return}
  title(s.name);var others=C.services.filter(function(o){return o!==s});
  put('<a class="crumb" href="index.html#services">'+ic('back')+'All services</a><div class="one">'+shots([s.photo])+'<div class="info"><h1>'+s.name+'</h1>'+(s.sample?'<p class="sample">Sample service. The kennel will confirm the final list.</p>':'')+
   '<p class="none" style="margin-top:20px">Details to be added by the kennel.</p><div class="do always"><a class="btn" href="'+P.tel+'">'+ic('call')+P.callLabel+'</a><a class="btn line" href="contact.html">Contact us</a></div></div></div>'+
   (others.length?'<section class="sec"><div class="sec-h"><h2>Other services</h2></div><div class="kin">'+others.map(function(o){return row('service.html?id='+o.id,o.photo,o.name,o.sample?'<p>Sample</p>':'')}).join('')+'</div></section>':''));
  liveShots([s.photo]);
}

/* ---------- cards ---------- */
function dogCard(d){
  return'<li data-id="'+d.id+'"><a class="card" href="dog.html?id='+d.id+'"><span class="ph">'+pic(d.photos[0],1)+(d.photos[1]?deco(d.photos[1],'two'):'')+(d.sample?'<span class="tag">Sample</span>':'')+'</span><h3>'+d.name+ic('go')+'</h3><p>'+(d.sex||'Sex: to be added')+'</p><p>'+d.status+'</p></a></li>';
}
function pips(l){
  var o='',n=function(c,k){while(k-->0)o+='<i class="'+c+'"></i>'};n('m',l.males);n('f',l.females);n('r',l.reserved);
  return'<div class="pips" aria-hidden="true">'+o+'</div><p class="key"><span><i class="m" aria-hidden="true"></i>'+l.males+(l.males===1?' male':' males')+'</span><span><i class="f" aria-hidden="true"></i>'+l.females+(l.females===1?' female':' females')+'</span><span><i class="r" aria-hidden="true"></i>'+l.reserved+' reserved</span></p>';
}
var state=function(l){return l.past?'Previous litter':l.free?l.free+(l.free===1?' puppy available':' puppies available'):'No puppies available'};
function litterCard(l,bg){
  return'<a class="litter" href="litter.html?id='+l.id+'" style="--bg:var(--'+(bg||'linen')+')"><span class="ph">'+pic(l.photos[0],0,1)+'<span class="tag">Sample</span></span><div class="in"><h3>'+l.name+'</h3><p class="big">'+state(l)+'</p>'+
   (l.past?'':pips(l))+'<p class="lines"><span>Born <b>'+l.born+'</b></span>'+(l.home&&l.free?'<span>Expected to go home <b>'+l.home+'</b></span>':'')+(l.past?'<span>Puppies in the litter <b>'+l.size+'</b></span>':'<span>Confirmed on <b>'+l.confirmed+'</b></span>')+'</p><span class="go">See this litter '+ic('go')+'</span></div></a>';
}
/* a small sideways card: parent, litter, service */
var row=function(h,p,t,s,bg){return'<a class="row" href="'+h+'" style="--bg:var(--'+(bg||'linen')+')"><span class="ph">'+deco(p)+'</span><div><h3>'+t+'</h3>'+s+'</div>'+ic('go')+'</a>'};

/* ---------- filters: the address keeps the choice, and the cards glide to their new places ---------- */
function setUrl(o){
  var s=Object.keys(o).filter(function(k){return o[k]}).map(function(k){return k+'='+o[k]}).join('&'),u=location.pathname.split('/').pop()+(s?'?'+s:'');
  try{history.replaceState(null,'',u)}catch(e){} return u;
}
function glide(items,show){
  var a=items.filter(function(e){return!e.hidden}),r0=a.map(function(e){return e.getBoundingClientRect()});
  items.forEach(function(e,i){e.getAnimations().forEach(function(x){x.cancel()});e.hidden=!show(e,i)});
  if(still())return;
  items.forEach(function(e){
    if(e.hidden)return;var k=a.indexOf(e),r=e.getBoundingClientRect();
    if(k<0)e.animate([{opacity:0,transform:'scale(.92)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'});
    else{var x=r0[k].left-r.left,y=r0[k].top-r.top;if(x||y)e.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}],{duration:360,easing:'cubic-bezier(.2,.8,.2,1)'})}
  });
}
/* links that change the list in place, but still open and copy like normal links */
function choose(root,fn){root.addEventListener('click',function(e){var a=e.target.closest('a[data-k]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();fn(a.dataset.k,a.dataset.v)})}
var mark=function(a,on){if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')};

function dogsPage(){
  var st={show:q.get('show')==='star'?'star':'all',sex:/^(male|female)$/.test(q.get('sex'))?q.get('sex'):''};
  var inShow=function(d){return st.show==='all'||d.star},inSex=function(d,s){return!s||d.sex.toLowerCase()===s};
  var stars=C.dogs.filter(function(d){return d.star});
  put('<div class="controls"><nav class="picks" aria-label="Which dogs"><a class="pick" data-k="show" data-v="star" href="dogs.html?show=star">'+deco(stars[0].photos[0])+'<span>Star dogs<small>'+stars.length+' dogs</small></span></a><a class="pick" data-k="show" data-v="all" href="dogs.html">'+deco(stars[1].photos[0])+'<span>All dogs<small>'+C.dogs.length+' dogs</small></span></a></nav>'+
   '<nav class="pills" aria-label="Male or female">'+[['','All'],['male','Male'],['female','Female']].map(function(s){return'<a class="pill" data-k="sex" data-v="'+s[0]+'" href="dogs.html'+(s[0]?'?sex='+s[0]:'')+'">'+s[1]+' <b></b></a>'}).join('')+'</nav></div>'+
   '<ul class="cards">'+C.dogs.map(dogCard).join('')+'</ul><div class="none" hidden></div><p class="hint"></p><p class="vh" role="status"></p>');
  var items=$$('.cards li'),none=$('.none'),hint=$('.hint'),say=$('[role=status]');
  function qs(show,sex){var a=[];if(show==='star')a.push('show=star');if(sex)a.push('sex='+sex);return a.length?'?'+a.join('&'):''}
  function draw(first){
    var n=0,vis=function(e,i){var d=C.dogs[i],v=!!(inShow(d)&&inSex(d,st.sex));n+=v;return v};
    if(first)items.forEach(function(e,i){e.hidden=!vis(e,i)});else glide(items,vis);
    $$('.pick').forEach(function(a){mark(a,a.dataset.v===st.show);a.setAttribute('href','dogs.html'+qs(a.dataset.v,st.sex))});
    $$('.pill').forEach(function(a){mark(a,a.dataset.v===st.sex);a.setAttribute('href','dogs.html'+qs(st.show,a.dataset.v));$('b',a).textContent=C.dogs.filter(function(d){return inShow(d)&&inSex(d,a.dataset.v)}).length});
    var unk=C.dogs.filter(function(d){return inShow(d)&&!d.sex}).map(function(d){return d.name}).join(' and '),what=st.show==='star'?'star dogs':'dogs';
    hint.textContent=st.sex&&unk?unk+' appear only under “All” until the kennel confirms their sex.':'';hint.hidden=!hint.textContent||!n;
    none.hidden=n>0;if(!n)none.innerHTML='<h2>No '+st.sex+' '+what+' listed yet</h2><p>'+(unk?unk+' appear only under “All” until the kennel confirms their sex.':'')+'</p><a class="btn" data-k="sex" data-v="" href="dogs.html'+qs(st.show,'')+'">Show all '+what+'</a>';
    mem.set('dogs',setUrl({show:st.show==='star'?'star':'',sex:st.sex}));
    if(!first)say.textContent=n+(n===1?' dog':' dogs')+' shown';
  }
  choose($('main'),function(k,v){var f=none.contains(D.activeElement);st[k]=v;draw();if(f)$('.pill').focus()});
  draw(true);
}

function puppiesPage(){
  var show=q.get('show')==='previous'?'previous':'available';
  var open=C.litters.filter(function(l){return!l.past&&l.free}),full=C.litters.filter(function(l){return!l.past&&!l.free}),past=C.litters.filter(function(l){return l.past});
  if(q.get('preview')==='none')open=[]; /* design preview of the empty page: puppies.html?preview=none */
  var many=function(a){return a.length+(a.length===1?' litter':' litters')};
  put('<nav class="picks" aria-label="Which litters"><a class="pick" data-k="show" data-v="available" href="puppies.html">'+deco(C.litters[0].photos[0])+'<span>Available<small>'+many(open)+'</small></span></a><a class="pick" data-k="show" data-v="previous" href="puppies.html?show=previous">'+deco(past[0].photos[0])+'<span>Previous<small>'+many(past)+'</small></span></a></nav><p class="vh" role="status"></p>'+
   '<div class="groups"><div class="litters" data-g="available">'+(open.length?open.map(function(l){return litterCard(l,'stone')}).join(''):'<div class="none"><h2>No puppies available</h2><p>There is no open litter at the moment. Call us to talk about puppies, or meet our dogs.</p><a class="btn" href="'+P.tel+'">'+ic('call')+P.callLabel+'</a></div>')+
   (full.length?'<h2 class="sub">All reserved</h2>'+full.map(function(l){return litterCard(l)}).join(''):'')+'</div><div class="litters" data-g="previous">'+past.map(function(l){return litterCard(l,'cream')}).join('')+'</div></div>');
  var g=$$('[data-g]');
  function draw(first){
    var vis=function(e){return e.dataset.g===show};
    if(first)g.forEach(function(e){e.hidden=!vis(e)});else glide(g,vis);
    $$('.pick').forEach(function(a){mark(a,a.dataset.v===show)});
    mem.set('puppies',setUrl({show:show==='previous'?show:'',preview:q.get('preview')}));
    if(!first)$('[role=status]').textContent=(show==='previous'?'Previous':'Available')+' litters shown';
  }
  choose($('main'),function(k,v){show=v;draw()});draw(true);
}

/* ---------- photos: swipe, arrows, keys, full screen ---------- */
function strip(root,n,from){
  var ul=$('ul',root),count=$('.count',root),ar=$$('.arr button',root),th=$$('.thumbs button',root),at=-1;
  var go=function(i,jump){i=Math.max(0,Math.min(n-1,i));ul.scrollTo({left:i*ul.clientWidth,behavior:jump||still()?'instant':'smooth'})};
  function sync(){
    var i=Math.round(ul.scrollLeft/(ul.clientWidth||1));if(i===at)return;at=i;
    if(count)count.textContent=(i+1)+' / '+n;
    if(ar[0]){var had=D.activeElement;ar[0].disabled=i===0;ar[1].disabled=i===n-1;if(had&&had.disabled)ar[i===0?1:0].focus()}
    th.forEach(function(b,k){mark(b,k===i)});
    $$('li',ul).forEach(function(l,k){l.inert=k!==i});
  }
  ul.addEventListener('scroll',sync,{passive:true});
  ar.forEach(function(b,k){b.addEventListener('click',function(){go(at+(k?1:-1))})});
  th.forEach(function(b,k){b.addEventListener('click',function(){go(k)})});
  root.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(at+(e.key==='ArrowRight'?1:-1))}});
  W.addEventListener('resize',function(){go(at,true)});
  if(from)go(from,true);sync();
  return{go:go,at:function(){return at}};
}
var arrows='<div class="arr"><button type="button" aria-label="Previous photo">'+ic('back')+'</button><button type="button" aria-label="Next photo">'+ic('next')+'</button></div>';
function zoom(ps,i,done){
  var d=D.createElement('dialog');d.className='zoom';d.setAttribute('aria-label','Photos, full screen');
  d.innerHTML='<button class="x" type="button" aria-label="Close photo">'+ic('x')+'</button><span class="count" aria-live="polite"></span><ul>'+ps.map(function(p){return'<li>'+pic(p,0,1)+'</li>'}).join('')+'</ul>'+(ps.length>1?arrows:'');
  D.body.append(d);d.showModal();D.documentElement.style.overflow='hidden';
  var s=strip(d,ps.length,i);$('.x',d).addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target.tagName==='LI')d.close()});
  d.addEventListener('close',function(){D.documentElement.style.overflow='';var k=s.at();d.remove();if(done)done(k)});
}
function shots(ps){return'<div class="shots" role="group" aria-label="Photos"><ul class="strip">'+ps.map(function(p,i){var h=pic(p,0,i>0);return'<li><button type="button" aria-label="Photo '+(i+1)+' of '+ps.length+': '+p[3]+'. Open full screen">'+(i?h:h.replace('<img','<img class="morph" fetchpriority="high"'))+'</button></li>'}).join('')+'</ul>'+
  (ps.length>1?'<span class="count" aria-live="polite"></span>'+arrows+'<div class="thumbs">'+ps.map(function(p,i){return'<button type="button" aria-label="Show photo '+(i+1)+'">'+deco(p)+'</button>'}).join('')+'</div>':'')+'</div>'}
function liveShots(ps){
  var r=$('.shots'),s=strip(r,ps.length),b=$$('.strip button',r);
  b.forEach(function(x,i){x.addEventListener('click',function(){zoom(ps,i,function(k){s.go(k,true);setTimeout(function(){b[k].focus({preventScroll:true})},60)})})});
}
var fact=function(i,k,v){return'<div>'+ic(i)+'<dt>'+k+'</dt><dd'+(v?'':' class="tba"')+'>'+(v||TBA)+'</dd></div>'};
function title(t){D.title=t+' | Pride of Heaven'}
var lost=function(what,href,label){return'<div class="none" style="margin-top:28px"><h1>We could not find that '+what+'</h1><p>The link may be old. The full list is one tap away.</p><a class="btn" href="'+href+'">'+label+'</a></div>'};

function dogPage(){
  var d=find(C.dogs,q.get('id'));if(!d){title('Dog not found');put(lost('dog','dogs.html','See all dogs'));return}
  title(d.name);
  var fam=C.litters.filter(function(l){return l.father===d.id||l.mother===d.id}),film=C.films[d.id];
  var rest=C.dogs.filter(function(o){return o!==d}),others=rest.slice(0,4);
  put('<a class="crumb" href="'+(mem.get('dogs')||'dogs.html')+'">'+ic('back')+'Dogs</a><div class="one">'+shots(d.photos)+'<div class="info"><h1>'+d.name+'</h1><p class="'+(d.sample?'sample':'soft')+'">'+(d.sample?'Sample dog, shown to explain the design':d.status)+'</p>'+
   '<dl class="facts">'+fact('age','Age')+fact('sex','Sex',d.sex)+fact('coat','Coat colour')+fact('heart','Temperament')+'</dl>'+
   '<div class="do"><a class="btn" href="'+P.tel+'">'+ic('call')+P.callLabel+'</a><a class="btn line" href="contact.html">Contact us</a></div>'+
   (film?'<a class="link film-link" href="https://www.youtube.com/watch?v='+film.id+'" target="_blank" rel="noopener">'+ic('yt')+'Watch '+d.name+' on YouTube</a>':'')+
   '<section class="slot">'+ic('cup')+'<div><h2>Achievements</h2><p>Certificate-backed results go here.</p></div></section></div></div>'+
   '<section class="sec"><div class="sec-h"><h2>Family</h2></div>'+(fam.length?'<div class="kin">'+fam.map(function(l){return row('litter.html?id='+l.id,l.photos[0],l.name,'<p>'+state(l)+'</p><p>Born '+l.born+'</p>')}).join('')+'</div>':'<p class="none">'+d.name+'’s litters will be linked here once the kennel adds them.</p>')+'</section>'+
   '<section class="sec"><div class="sec-h"><h2>Other dogs</h2><a class="link" href="dogs.html">See all dogs</a></div><ul class="cards four">'+others.map(dogCard).join('')+'</ul></section>');
  liveShots(d.photos);
}

function litterPage(){
  var l=find(C.litters,q.get('id'));if(!l){title('Litter not found');put(lost('litter','puppies.html','See all puppies'));return}
  title(l.name);
  var f=find(C.dogs,l.father),m=find(C.dogs,l.mother),others=C.litters.filter(function(o){return o!==l}).sort(function(a,b){return b.free-a.free}),open=others.filter(function(o){return o.free})[0];
  var parent=function(r,d,t){return row('dog.html?id='+d.id,d.photos[0],r,'<p><b>'+d.name+'</b></p><p>'+t+'</p>','cream')},txt=P.litters[0].father.text;
  put('<a class="crumb" href="'+(mem.get('puppies')||'puppies.html')+'">'+ic('back')+'Puppies</a><div class="one">'+shots(l.photos)+'<div class="info"><h1>'+l.name+'</h1><p class="sample">Sample litter. Real details come from the kennel.</p>'+
   '<p class="state">'+state(l)+'</p>'+
   (l.past?'':l.free?pips(l):'<p>All '+l.size+' puppies in this litter are reserved.</p>'+(open?'<a class="link" href="litter.html?id='+open.id+'">See '+open.name+', '+open.free+' available '+ic('go')+'</a>':''))+
   '<dl class="facts">'+fact('age','Born',l.born)+(l.past?'':fact('home','Goes home',l.home+' (expected)'))+fact('size','Litter size',l.size+' puppies')+(l.past?'':fact('sex','Available',l.free?l.males+' male, '+l.females+' female':'None')+fact('lock','Reserved',String(l.reserved))+fact('check','Confirmed on',l.confirmed))+'</dl>'+
   '<div class="do"><a class="btn" href="'+P.tel+'">'+ic('call')+P.callLabel+'</a></div><p class="soft" style="margin-top:14px">To talk about a puppy, please call us.</p></div></div>'+
   '<section class="sec"><div class="sec-h"><h2>The parents</h2></div><div class="kin">'+parent('Father',f,txt)+parent('Mother',m,txt)+'</div></section>'+
   '<section class="sec"><div class="sec-h"><h2>Other litters</h2><a class="link" href="puppies.html">See all puppies</a></div><div class="kin">'+others.map(function(o){return row('litter.html?id='+o.id,o.photos[0],o.name,'<p>'+state(o)+'</p><p>Born '+o.born+'</p>',o.free?'stone':'')}).join('')+'</div></section>');
  liveShots(l.photos);
}

/* ---------- gallery. nothing is asked of YouTube until a film is pressed; from a local file the film opens on YouTube ---------- */
function galleryPage(){
  var show=/^(films|photos)$/.test(q.get('show'))?q.get('show'):'',ps=C.wall.filter(function(w){return w.photo}).map(function(w){return w.photo});
  put('<nav class="pills" aria-label="What to show">'+[['','All'],['films','Films'],['photos','Photos']].map(function(s){return'<a class="pill" data-k="show" data-v="'+s[0]+'" href="gallery.html'+(s[0]?'?show='+s[0]:'')+'">'+s[1]+'</a>'}).join('')+'</nav><p class="vh" role="status"></p><div class="wall">'+
   C.wall.map(function(w,i){
     if(w.photo)return'<figure class="shot" data-t="photos"><button type="button" aria-label="Open full screen: '+w.photo[3]+'">'+pic(w.photo,1,i>3)+'</button></figure>';
     var v=w.film,t=v.shape==='tall';
     return'<figure class="shot" data-t="films"><a href="https://www.youtube.com/watch?v='+v.id+'" target="_blank" rel="noopener" data-film="'+v.id+'" aria-label="Play film: '+v.title+'"><img src="../shared/video/'+v.id+'.webp" width="'+(t?400:480)+'" height="'+(t?720:270)+'" alt=""'+(i>3?' loading="lazy"':'')+' decoding="async"><span class="play">'+ic('play')+'Play</span></a><figcaption>'+v.title+'</figcaption></figure>'}).join('')+'</div>');
  var it=$$('.shot'),vis=function(e){return!show||e.dataset.t===show};
  function draw(first){if(first)it.forEach(function(e){e.hidden=!vis(e)});else glide(it,vis);$$('.pill').forEach(function(a){mark(a,a.dataset.v===show)});setUrl({show:show});if(!first)$('[role=status]').textContent=it.filter(vis).length+' shown'}
  choose($('main'),function(k,v){show=v;draw()});draw(true);
  $$('.shot button').forEach(function(b,i){b.addEventListener('click',function(){zoom(ps,i,function(){b.focus({preventScroll:true})})})});
  $$('[data-film]').forEach(function(a){a.addEventListener('click',function(e){
    if(!/^https?:$/.test(location.protocol)||!navigator.onLine||e.metaKey||e.ctrlKey)return;
    e.preventDefault();var h=a.getBoundingClientRect().height;$$('.shot iframe').forEach(function(f){f.previousElementSibling.hidden=false;f.remove()});
    var f=D.createElement('iframe');f.style.height=h+'px';f.title=a.getAttribute('aria-label').replace('Play film: ','');
    f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
    f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.film+'?autoplay=1&playsinline=1&rel=0';a.after(f);a.hidden=true;f.focus();
  })});
}

/* the tapped photo grows into the next page (browsers with page transitions, over http) */
var unmorph=function(){$$('.morph').forEach(function(m){if(!m.closest('.shots'))m.classList.remove('morph')})};
D.addEventListener('click',function(e){
  var a=e.target.closest('a.card,a.litter,a.row');if(!a||still())return;
  $$('.morph').forEach(function(m){m.classList.remove('morph')});var i=$('.ph img',a);if(i)i.classList.add('morph');
});
W.addEventListener('pageshow',function(e){if(e.persisted){unmorph();var m=$('.shots img');if(m)m.classList.add('morph')}});

W.Site={header:header,footer:footer,listing:listing,service:servicePage,dogs:dogsPage,dog:dogPage,puppies:puppiesPage,litter:litterPage,gallery:galleryPage,
 html:function(f){put(f(P,C,{dogCard:dogCard,litterCard:litterCard,ic:ic}))}};
})();
