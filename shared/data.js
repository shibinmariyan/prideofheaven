/* Sample data for the prototypes. Nothing here is a fact about the kennel except the
   contact details and links, which are copied from the earlier rounds.
   ?litters= 0 | past | 1 | 3 | 8 | 12   ?dogs= 1 | 4 | 12   ?media= 0 | 11 | 30   ?reviews= 0 | 3 | 20 */
(()=>{
const q=new URLSearchParams(location.search);
const round=document.documentElement.dataset.round||'6';
const P=(n,big)=>`../round-6/assets/photos/${n}${big?'':'-800'}.webp`;
const DIM={lawn:[800,534],peek:[800,540],portrait:[800,534],profile:[800,534],'pup-brown':[800,1423],'pup-leash':[800,534],'pup-sit':[800,1200],'pup-stand':[800,534],resting:[800,600],standing:[800,1198],star:[800,1200]};
/* where the head is in each photo, so crops never cut a face */
const POS={lawn:'56% 30%',peek:'50% 40%',portrait:'56% 40%',profile:'50% 50%','pup-brown':'42% 48%','pup-leash':'52% 45%','pup-sit':'46% 52%','pup-stand':'50% 50%',resting:'42% 40%',standing:'45% 62%',star:'56% 20%'};

const names=['Maya','Misty','Mambo','Easter','Dog 5','Dog 6','Dog 7','Dog 8','Dog 9','Dog 10','Dog 11','Dog 12'];
const sex=['Female','Female'];
const dp=['star','portrait','resting','profile','standing','lawn','portrait','star','peek','standing','resting','profile'];
const dogsAll=names.map((name,i)=>({id:name.toLowerCase().replace(' ','-'),name,sex:sex[i]||'',photo:dp[i],sample:i>3}));

/* breeders usually letter their litters, so the letter is the handle for each one */
const L=(letter,status,s,d,born,home,size,m,f,r,photo)=>({id:letter.toLowerCase(),letter,name:letter+' litter',status,sire:'Sire '+s,dam:'Dam '+d,sirePhoto:['lawn','profile','portrait'][s%3],damPhoto:['resting','star','standing'][d%3],born,home,size,m,f,reserved:r,confirmed:'20 Dec 2026',photo});
const cur=[L('L','Current',1,1,'18 Nov 2026','13 Jan 2027',8,3,2,3,'pup-stand'),L('K','Current',2,2,'2 Nov 2026','28 Dec 2026',6,0,0,6,'pup-sit'),L('J','Current',3,1,'21 Oct 2026','16 Dec 2026',9,1,4,4,'pup-brown'),L('I','Current',1,3,'9 Oct 2026','4 Dec 2026',5,2,0,3,'pup-leash')];
const prev=[['H',2,1,'14 Apr 2026',7],['G',1,2,'3 Feb 2026',10],['F',3,3,'22 Nov 2025',4],['E',2,2,'8 Aug 2025',8],['D',1,1,'30 Mar 2025',6],['C',3,2,'11 Dec 2024',9],['B',2,3,'5 Jul 2024',7],['A',1,1,'19 Jan 2024',5]].map((x,i)=>L(x[0],'Previous',x[1],x[2],x[3],'',x[4],0,0,0,['pup-sit','pup-leash','pup-brown','pup-stand'][i%4]));
const pick={0:[0,0],past:[0,3],1:[1,0],3:[2,1],8:[3,5],12:[4,8]}, lk=q.get('litters')in pick?q.get('litters'):'3';

const yt=[['hkRK5LyP8u8','Misty and European Doberman puppies',1],['Ydj6LEcCKcY','Maya at the kennel',1],['CiwNGWnLPYc','European Doberman',0],['qokRwtCR3c8','Trivandrum dog show',0],['bseugaD0t8o','Maya',1],['65z082fh_BE','What is a Doberman? (Malayalam)',0]]
 .map(([id,t,hd])=>({kind:'video',src:'YouTube',id,title:t,thumb:`https://i.ytimg.com/vi/${id}/${hd?'maxresdefault':'sddefault'}.jpg`,w:16,h:9,pos:'50% 50%',alt:''}));
const alt={lawn:'Doberman lying on grass',peek:'Doberman looking over a ledge',portrait:'Doberman portrait on a lawn',profile:'Doberman holding a tennis ball','pup-brown':'Brown puppy',"pup-leash":'Puppy on a green lead','pup-sit':'Puppy sitting in grass','pup-stand':'Puppy standing in grass',resting:'Doberman resting on a terrace',standing:'Brown Doberman standing over a ball',star:'Doberman in a red collar'};
const ph=Object.keys(DIM).map((n,i)=>({kind:'photo',src:i%4===3?'Facebook':'Instagram',title:alt[n],thumb:P(n),big:P(n,1),w:DIM[n][0],h:DIM[n][1],pos:POS[n],alt:alt[n],sample:true}));
const order=[yt[0],ph[6],ph[2],yt[1],ph[10],ph[4],yt[4],ph[0],ph[8],yt[3],ph[1],ph[9],yt[2],ph[7],ph[3],yt[5],ph[5]];
const mediaAll=Array.from({length:30},(_,i)=>i<17?order[i]:ph[(i*4+1)%11]);

const rv=[['Google',5,'We met both parents. You can see where the temperament comes from.'],['Facebook',5,'Calm, confident puppy and honest guidance before and after.'],['Instagram',5,'Our puppy was delivered safe and happy, all the way across the country.'],['Google',4,'Great experience; the wait was worth it.'],['Google',5,'Patient with every question, even the silly ones.'],['Facebook',5,'Our girl settled in within days.'],['Google',5,'Clear answers about visits from the first call.'],['Instagram',5,'Beautiful, well-socialised dogs.'],['Facebook',5,'No pressure at all. We took our time to decide.'],['Google',5,'Kiran still checks in on our boy a year later.'],['Google',5,'We met both parents before taking our puppy home.'],['Facebook',5,'Kiran answered every question, before and after we took our boy home.'],['Instagram',5,'A clean kennel and dogs with real character.'],['Google',5,'Our puppy arrived safe and happy.'],['Facebook',5,'Honest advice about the breed, even when it meant waiting for the next litter.'],['Google',5,'You can tell the dogs are part of the family here.'],['Instagram',5,'Great videos on YouTube helped us decide before the visit.'],['Google',5,'Friendly, patient and very knowledgeable.'],['Facebook',5,'Our Doberman is confident and gentle with the kids.'],['Instagram',5,'Clear guidance on food and care for the first weeks.']].map(([src,stars,text])=>({src,stars,text}));

const num=(k,d,m)=>{const v=parseInt(q.get(k),10);return Number.isFinite(v)?Math.max(0,Math.min(m,v)):d};
const nd=num('dogs',4,12),nm=num('media',11,30),nr=num('reviews',20,20);
window.POH={
 q,round,P,POS,DIM,
 dogs:dogsAll.slice(0,Math.max(1,nd)),dogsAll,
 current:cur.slice(0,pick[lk][0]),previous:prev.slice(0,pick[lk][1]),littersAll:[...cur,...prev],
 media:mediaAll.slice(0,nm),reviews:rv.slice(0,nr),
 counts:{litters:lk,dogs:String(nd),media:String(nm),reviews:String(nr)},
 tel:'tel:+918606783843',telText:'+91 86067 83843',
 wa:'https://wa.me/918606783843?text=Hello%20Pride%20of%20Heaven%2C%20I%20found%20your%20website%20and%20would%20like%20to%20know%20your%20visiting%20hours.',
 ig:'https://www.instagram.com/pride_of_heavens_/',yt:'https://www.youtube.com/@PrideOfHeavens',
 home:round==='5'?'bloodline-map-plus.html':'index.html',
 /* internal links keep the preview settings */
 url(page,extra={}){const u=new URLSearchParams();for(const k of['litters','dogs','media','reviews','menu','hero','about','middle','gallery','footer'])if(q.has(k))u.set(k,q.get(k));for(const k in extra)u.set(k,extra[k]);const s=u.toString();return page+(s?'?'+s:'')},
 rec(view,extra={}){return this.url('records.html',{view,...extra})},
 /* SAMPLE certificates, drawn for the prototype. To use the real ones: put the scans in shared/cert/ and change these three rows */
 certs:[['sample-1.webp','Kennel registration'],['sample-2.webp','Show title'],['sample-3.webp','Pedigree']].map(([f,t])=>({thumb:'../shared/cert/'+f,title:t+', sample. The real certificate replaces it.',alt:'Sample certificate: '+t.toLowerCase()})),
 avail:l=>l.m+l.f
};
document.documentElement.classList.add('skin-'+round);
})();
