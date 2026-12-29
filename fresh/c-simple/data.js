/* Data for Version C. Names, contact links, films and sample litters come from ../shared/content.js (window.POH).
   Everything marked sample is made up to show the design. A missing fact stays '' and the page shows "To be added". */
(function(){
var P=window.POH;
/* [file, width, height, alt, focus point in a square crop]. Placeholders, see CREDITS.md */
var L={
 maya:[['maya-1',800,1200,'Black and tan Doberman in a red collar, looking at the camera','50% 12%'],['maya-2',1200,900,'Black and tan Doberman lying on a terrace','42% 50%'],['maya-3',1200,810,'Black and tan Doberman looking over a wall with one paw up','44% 50%']],
 misty:[['misty-1',800,1200,'Brown Doberman with natural ears, head and shoulders','50% 82%'],['misty-2',800,1200,'Brown Doberman with a natural tail, standing on grass','50% 60%']],
 mambo:[['mambo-1',1067,1080,'Black and tan Doberman with a natural tail, holding a blue ball','50% 50%'],['mambo-2',949,1080,'Black and tan Doberman standing, seen from behind','50% 60%'],['mambo-3',810,1080,'Black and tan Doberman sitting among leaves','50% 40%'],['mambo-4',916,1080,'Black and tan Doberman standing in side view','50% 62%']],
 easter:[['easter-1',784,1200,'Black and tan Doberman with cropped ears, in side view','50% 20%']],
 father:[['father-1',1200,831,'Black and tan Doberman with cropped ears, head in side view','50% 50%'],['father-2',450,358,'Doberman with cropped ears and a docked tail, standing in side view','50% 50%']],
 mother:[['mother-1',1200,800,'Black and tan Doberman with natural ears and a chain collar','72% 50%'],['mother-2',1200,800,'Black and tan Doberman lying on a lawn','50% 50%']],
 sample1:[['sample1-1',829,1200,'Brown Doberman with natural ears, sitting','50% 14%']],
 sample2:[['sample2-1',640,502,'Red Doberman with cropped ears and a docked tail, standing','100% 50%']],
 L:[['l-1',1200,800,'Black and tan puppy standing on grass','50% 50%'],['l-2',800,1200,'Black and tan puppy sitting on grass','50% 55%'],['l-3',1200,800,'Black and tan puppy on a green lead','50% 50%']],
 K:[['k-1',675,1200,'Brown and tan puppy looking to one side','50% 50%']],
 H:[['h-1',1200,798,'Young brown Doberman beside a lake','50% 50%'],['h-2',1024,768,'Young brown Doberman walking on grass','60% 50%']]
};
var par=P.litters[0];
window.C={
 dogs:P.dogs.map(function(d){return{id:d.id,name:d.name,sex:d.sex,star:true,status:'Star dog',photos:L[d.id]}}).concat([
  {id:'sample-father',name:par.father.name,sex:'Male',sample:true,status:'Father of the sample litters',photos:L.father},
  {id:'sample-mother',name:par.mother.name,sex:'Female',sample:true,status:'Mother of the sample litters',photos:L.mother},
  {id:'sample-1',name:'Dog’s name',sex:'Female',sample:true,status:'Gone home',photos:L.sample1},
  {id:'sample-2',name:'Dog’s name',sex:'Male',sample:true,status:'Gone home',photos:L.sample2}]),

 /* SERVICES on the home page. One line each: add, remove or rename a line and the grid rearranges itself (2 to 10 services).
    photo = picture on the service page, and on the tile too when there is no cut-out. cut = [file, height, right, bottom] of a cut-out dog; 'fit' keeps the whole dog inside the tile.
    Names confirmed by the kennel on 29 December 2026; the details are not known yet. Add sample:true to a line to label it as a sample. */
 services:[
  {id:'stud-dogs',name:'Stud dogs',photo:L.father[0],cut:['ears','60%','3%','-4%','fit']},
  {id:'boarding',name:'Boarding',photo:L.maya[1],cut:['rest','50%','-18%','5%']},
  {id:'training',name:'Training',photo:L.mambo[0],cut:['ball','62%','3%','5%','fit']},
  {id:'grooming',name:'Grooming',photo:L.misty[0],cut:['groom','66%','4%','-15%','fit']},
  {id:'studding-assist',name:'Studding assist',photo:L.mambo[2],cut:['sit','70%','6%','-3%','fit']}
 ],
 before:[{name:'Star dogs',link:'dogs.html?show=star',cut:['stars','112%','-3%','-40%']},{name:'Puppies',link:'puppies.html',cut:['puppy','96%','10%','-24%']}],
 after:[{name:'Gallery',link:'gallery.html',img:'maya-1-s',at:'50% 12%'},{name:'About',link:'about.html',img:'owner',at:'22% 0'},{name:'Guides',link:'guides.html',img:'mother-2-s',at:'52% 40%'},{name:'Contact',link:'contact.html',img:'maya-3-s',at:'48% 50%'}],

 litters:P.litters.map(function(l){
  var o={};for(var k in l)o[k]=l[k];
  o.id=l.letter.toLowerCase();o.name='Litter '+l.letter;o.photos=L[l.letter];o.father='sample-father';o.mother='sample-mother';
  o.free=(l.males||0)+(l.females||0);o.past=l.status==='Previous litter';return o}),
 films:{maya:P.videos[0],misty:P.videos[1]},
 menu:[['dogs','Dogs'],['puppies','Puppies'],['gallery','Gallery'],['about','About'],['guides','Guides'],['contact','Contact']],
 updated:'29 December 2026'
};
/* gallery order: films and photos mixed. film = index in POH.videos, photo = [dog, index] */
C.wall=[{film:0},{photo:['mambo',0]},{film:1},{photo:['easter',0]},{photo:['maya',1]},{film:2},{photo:['misty',1]},{film:3},{photo:['L',1]},{film:4},{photo:['maya',2]},{film:5},{photo:['H',0]},{photo:['mother',1]}]
 .map(function(w){return w.photo?{photo:L[w.photo[0]][w.photo[1]]}:{film:P.videos[w.film]}});
})();
