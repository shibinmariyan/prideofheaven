/* Home page copy, DRAFT for the design samples, 2026-12-27. Written with the project's copywriting skill.
   Sources: CR = docs/Pride-of-Heaven-Client-Requirements.md, IB = docs/initial.md. No approved brand voice yet.
   Anything in square brackets is a placeholder the kennel fills in. a = Version A, b = Version B; plain strings are shared. */
window.POH_COPY={
 meta:{ // CR R8.1
  title:'Pride of Heaven | European Doberman Kennel in Trivandrum',
  description:'Meet the European Dobermans of Pride of Heaven in Trivandrum. See our star dogs, current litters and both parents, then call us to talk or plan a visit.'},
 hero:{ // CR R1, IB 1
  a:{title:'Pride steps into the light',text:'European Dobermans, bred in Trivandrum.'},
  b:{title:'Pride of Heaven',text:'European Dobermans, bred in Trivandrum.'},
  main:'Meet our star dogs',second:'View available puppies'},
 dogs:{ // CR R1
  title:'Our star dogs',
  a:'Choose a name. Meet the dog.',
  b:'Every dog has a page of its own. Choose a name to open it.',
  open:'Meet {name}',
  pending:{Age:'To be added',Coat:'To be added',Temperament:'[A few words from Kiran about this dog]'}},
 puppies:{ // CR R2, R4; IB 3
  a:{title:'First, meet the parents',text:'Every litter is shown with its father and mother, so you can see where a puppy comes from.'},
  b:{title:'It begins with the parents',text:'We show every litter with its father and mother, because knowing them is the first step to knowing the puppy.'},
  hint:'Choose a parent to read more.',
  father:'Father',mother:'Mother',parentText:'[A short description of this dog]',
  born:'Born',home:'Ready to go home',homeNote:'Expected date',confirmed:'Availability confirmed',
  choose:'Show',all:'All',male:'Males',female:'Females',available:'available',reserved:'reserved',size:'puppies in the litter',
  none:'No puppies available in this litter.',noneLink:'See the open litter',
  previous:'This is a previous litter.',litters:'Litters',
  call:'To talk about a puppy, please call us.',sample:'Sample litter, shown to explain the design.'},
 about:{ // CR R1; IB A7 (registration as reported by the owner)
  a:{title:'The kennel behind the dogs'},b:{title:'Meet Kiran Kumar'},
  text:'Pride of Heaven is a European Doberman kennel in Trivandrum, Kerala. Kiran Kumar is its owner and breeder.',
  kci:'Registered with the Kennel Club of India',
  story:'[Kiran’s story goes here: how the kennel began, why he chose the European Doberman, and how he raises and cares for his dogs.]'},
 gallery:{ // CR R3, R6
  a:{title:'See them in motion',text:'Films from the kennel. Press one to play it.'},
  b:{title:'Life at the kennel',text:'Films and photographs of the dogs. Nothing plays until you press it.'},
  play:'Play {title}',youtube:'More films on YouTube',instagram:'Follow us on Instagram',fallback:'Watch on YouTube'},
 reviews:{ // CR R3; Google reviews only, IB 4
  title:'Customer feedback',
  text:'This space is kept for genuine Google reviews, shown in each family’s own words.',
  items:['[A Google review will appear here]','[A longer Google review will appear here, in full, with the reviewer’s name and date]','[A Google review will appear here]'],
  link:'Read all reviews on Google',linkNote:'Link to be added'},
 guides:{ // CR first-visit questions; CR R4. Visit policy is open (Q-047), so answers advise and promise nothing
  a:{title:'Before you visit'},b:{title:'Good to know before you visit'},
  items:[
   {q:'How do I arrange a visit?',a:'Call us before you travel. Confirm the time, the meeting point, who can come with you and which dogs you may be able to meet.'},
   {q:'What should I ask at the kennel?',a:'Ask how the parents behave around people they do not know, what a normal day is like for the litter, and which records you can look at.'},
   {q:'Is a Doberman right for my home?',a:'Think honestly about the time, space and training you can give. If you are unsure, call us and talk it through before you decide.'},
   {q:'Can I ask about a puppy on WhatsApp?',a:'WhatsApp is for general questions, such as visiting hours. To talk about a puppy, please call us.'}]},
 closing:{ // CR R4, R8.3
  a:{title:'Come and meet them'},b:{title:'Say hello'},
  text:'Call us to talk about the dogs or to plan a visit. For general questions, send a message.',
  call:'Call us',whatsapp:'Ask on WhatsApp',whatsappNote:'Visiting hours and general questions',
  links:['All dogs','Press','Privacy'],linkNote:'This page will follow.',updated:'Last updated 27 December 2026',
  note:'Design sample. Most photos are placeholders, and words in square brackets are still to come from the kennel.'}
};
