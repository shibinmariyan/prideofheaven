/* An optional section between About and the litters. Nothing is shown there unless the page asks for it (?middle=1).
   1 Is it for you: four questions a family answers for itself. Nothing is stored or sent. */
(()=>{
const {$,$$,S}=POH;
S.middle={
1:{name:'Is it for you',id:'fit',label:'Is it for you?',html:()=>{const Q=['Do you have time for a dog every day?','Is there room at home for a big, active dog?','Will you train your puppy from the first week?','Does everyone at home want one?'];
 return`<div class="fq"><h2 class="disp h3" data-h>Is a Doberman right for your home?</h2><ul>${Q.map(q=>`<li><button type="button" class="disp" aria-pressed="false"><span>${q}</span>${POH.paw}</button></li>`).join('')}</ul><div class="fq-b"><p aria-live="polite">Tap each one you can say yes to. Nothing is saved or sent.</p><p class="acts"><a class="act" href="${POH.tel}">Call us</a></p></div></div>`},
 init:root=>{const h=$('.fq',root);if(!h)return;const B=$$('button',h),t=$('.fq-b p',h);B.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const k=B.filter(x=>x.getAttribute('aria-pressed')==='true').length;t.textContent=k===B.length?'Yes to all four. Call us and ask about the current litter.':`${k} of ${B.length}. Not sure about one? Ask Kiran about it.`})}}
};
POH.middle=()=>{const k=POH.q.get('middle');return S.middle[k]?k:'0'};
/* its entry in the menus, or none */
POH.midPlace=(k=POH.middle())=>k==='0'?[]:[[S.middle[k].id,S.middle[k].label,S.middle[k].id]];
})();
