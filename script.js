// Editable announcement cards: update this list for launches, campaigns and events.
const announcements = [
  { label: 'NEW CENTRE LAUNCH', title: 'A new Stance is coming.', description: "We're bringing expert-led movement care closer to you. Stay tuned for the launch.", action: 'GET UPDATES', url: 'https://www.stance.health/locations/hennur' },
  { label: 'WORKSHOP', title: 'Move better. Feel stronger.', description: 'Join an upcoming Stance workshop focused on mobility, recovery and performance.', action: 'EXPLORE EVENTS', url: 'https://www.instagram.com/' },
  { label: 'NOW LIVE', title: 'A new way to move.', description: 'Discover the latest programmes and services from the Stance team.', action: 'LEARN MORE', url: 'https://www.instagram.com/' }
];
const promoDots=document.querySelector('#promo-dots');
let promoIndex=0;
function renderPromo(){
  const item=announcements[promoIndex];
  document.querySelector('#promo-label').textContent=item.label;
  const title=document.querySelector('#promo-title');
  const words=item.title.split(' ');
  const last=words.pop();
  title.innerHTML=words.join(' ')+'<br><em>'+last+'</em>';
  document.querySelector('#promo-description').textContent=item.description;
  const action=document.querySelector('#promo-action');
  action.innerHTML=item.action+' <b>↗</b>'; action.href=item.url;
  promoDots.innerHTML=announcements.map((_,i)=>'<button class="dot '+(i===promoIndex?'active':'')+'" aria-label="Show announcement '+(i+1)+'" data-promo="'+i+'"></button>').join('');
}
promoDots.addEventListener('click',e=>{const b=e.target.closest('[data-promo]');if(!b)return;promoIndex=Number(b.dataset.promo);renderPromo()});
renderPromo();
function setupTrack(name,trackId,dotsId){
  const track=document.getElementById(trackId),dots=document.getElementById(dotsId);
  if(!track)return;
  const cards=[...track.children];
  if(dots){
    dots.innerHTML=cards.map((_,i)=>'<button class="dot '+(i===0?'active':'')+'" aria-label="Go to item '+(i+1)+'" data-index="'+i+'"></button>').join('');
    dots.addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(!b)return;cards[Number(b.dataset.index)].scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'});});
  }
  track.addEventListener('scroll',()=>{
    if(!dots||!cards.length)return;
    const idx=Math.round(track.scrollLeft/(cards[0].offsetWidth+16));
    [...dots.children].forEach((d,i)=>d.classList.toggle('active',i===idx));
  },{passive:true});
  document.querySelectorAll('[data-prev="'+name+'"],[data-next="'+name+'"]').forEach(btn=>btn.addEventListener('click',()=>{
    track.scrollBy({left:(btn.hasAttribute('data-next')?1:-1)*(cards[0].offsetWidth+16),behavior:'smooth'});
  }));
}
setupTrack('stories','stories-track','stories-dots');
setupTrack('events','events-track','events-dots');
document.querySelector('#year').textContent=new Date().getFullYear();
// Show the sticky mobile booking CTA only after the hero CTA scrolls out of view.
const heroBookingButton=document.querySelector('.hero-copy .btn-lime');
if(heroBookingButton&&'IntersectionObserver' in window){
  const bookingObserver=new IntersectionObserver(([entry])=>{
    document.body.classList.toggle('sticky-book-visible',!entry.isIntersecting);
  },{threshold:0.05});
  bookingObserver.observe(heroBookingButton);
}
