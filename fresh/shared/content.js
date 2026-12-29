/* The same words, names and links for both samples, so only the design differs.
   Names, phone and links come from the earlier prototype data. Photos are stock placeholders, not the kennel's dogs. */
window.POH={
 name:'Pride of Heaven',
 intro:'European Dobermans, bred in Trivandrum.',
 main:'Meet our star dogs', second:'View available puppies',
 dogsTitle:'Our star dogs',
 /* sex is known for two dogs only; never show a guess */
 dogs:[
  {id:'maya',name:'Maya',sex:'Female',photo:'star',alt:'Black and tan Doberman in a red collar, looking at the camera'},
  {id:'misty',name:'Misty',sex:'Female',photo:'portrait',alt:'Black and tan Doberman with a chain collar, head and shoulders'},
  {id:'mambo',name:'Mambo',sex:'',photo:'resting',alt:'Black and tan Doberman lying on a terrace'},
  {id:'easter',name:'Easter',sex:'',photo:'profile',alt:'Doberman in side view holding a tennis ball'}],
 /* shown in the opened profile until the owner supplies the facts */
 pending:{Age:'To be added',Coat:'To be added',Temperament:'A short description from the owner goes here.'},
 callLabel:'Call us', tel:'tel:+918606783843', telText:'+91 86067 83843',
 waLabel:'Ask on WhatsApp', wa:'https://wa.me/918606783843?text=Hello%20Pride%20of%20Heaven%2C%20I%20found%20your%20website%20and%20would%20like%20to%20know%20your%20visiting%20hours.',
 ig:'https://www.instagram.com/pride_of_heavens_/', yt:'https://www.youtube.com/@PrideOfHeavens',
 menu:['Star dogs','Puppies','About','Gallery','Guides','Contact'],
 /* ---- full home page, added 2026-12-26 ---- */
 /* SAMPLE litters: every value here is made up to show the design. label it as sample on the page */
 litters:[
  {letter:'L',status:'Available now',sample:true,born:'18 Nov 2026',home:'13 Jan 2027',confirmed:'20 Dec 2026',size:8,males:3,females:2,reserved:3,
   father:{name:'Father’s name',text:'A short description from the owner goes here.'},mother:{name:'Mother’s name',text:'A short description from the owner goes here.'},
   text:'A short description of the litter goes here.'},
  {letter:'K',status:'No puppies available',sample:true,born:'2 Nov 2026',home:'28 Dec 2026',confirmed:'20 Dec 2026',size:6,males:0,females:0,reserved:6},
  {letter:'H',status:'Previous litter',sample:true,born:'14 Apr 2026',size:7}],
 litterNote:'Sample litter. Real details come from the kennel.',
 about:{owner:'Kiran Kumar',role:'Owner and breeder',place:'Trivandrum, Kerala',kci:'Registered with the Kennel Club of India',
  story:'Kiran’s story goes here: how Pride of Heaven began, why he chose the European Doberman, and how the dogs are raised and cared for.',
  photo:'../shared/owner.webp',photoAlt:'Kiran Kumar kneeling beside one of his Dobermans, with a small trophy in front',photoW:335,photoH:283},
 /* the kennel's own public YouTube videos; posters are in shared/video/<id>.webp. shape: wide 16:9, tall 9:16 */
 videos:[
  {id:'bseugaD0t8o',title:'Maya',shape:'wide'},{id:'hkRK5LyP8u8',title:'Misty',shape:'tall'},{id:'Ydj6LEcCKcY',title:'Maya at the kennel',shape:'tall'},
  {id:'CiwNGWnLPYc',title:'European Doberman',shape:'wide'},{id:'qokRwtCR3c8',title:'Trivandrum dog show',shape:'wide'},{id:'65z082fh_BE',title:'What is a Doberman? (Malayalam)',shape:'wide'}],
 reviews:{title:'Customer feedback',link:'Read all reviews on Google',
  sample:['A genuine Google review will appear here, in the reviewer’s own words.','Reviews come straight from the kennel’s Google page, with the reviewer’s name, rating and date.','Longer reviews will sit here in full, so this space shows how a family’s story about their dog would read on the page.'],by:'Reviewer’s name'},
 guides:[
  {q:'How do I arrange a visit?',a:'Call us first, and we will agree a time and a meeting point.'},
  {q:'What should I ask when I visit?',a:'Ask what the parents are like around unfamiliar people, what a normal day is for the litter, and which records you can review.'},
  {q:'Is this the right dog for my home?',a:'Think about whether your household can give the time, space and training a Doberman needs. Ask what ongoing support the kennel offers.'},
  {q:'Can I ask about a puppy on WhatsApp?',a:'WhatsApp is for general questions, such as visiting hours. To talk about a puppy, please call us.'}],
 footer:['All dogs','Press','Privacy'],updated:'26 December 2026',
 note:'Design sample. Photos are placeholders.'
};
