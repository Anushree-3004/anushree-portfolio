gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- background color wash across the whole scroll ---------------- */
const tintLayer = document.getElementById('tintLayer');
const tintStops = [
  { color:'#f2ecdd' },   // intro — paper
  { color:'#f2ecdd' },   // work start — still paper
  { color:'#f9f1e2' },   // work — slightly warmer as fruit colour appears
  { color:'#f6e3e6' },   // caramelly — pink wash
  { color:'#2c1a44' },   // chaos — deep purple
  { color:'#f2ecdd' },   // tools — back to paper
  { color:'#ebe3d0' },   // inspiration
  { color:'#f2ecdd' },   // pitch
  { color:'#f2ecdd' },   // contact
];

if(!reduceMotion){
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: self => {
      const idx = self.progress * (tintStops.length - 1);
      const i = Math.floor(idx);
      const t = idx - i;
      const a = tintStops[Math.min(i, tintStops.length-1)].color;
      const b = tintStops[Math.min(i+1, tintStops.length-1)].color;
      tintLayer.style.background = gsap.utils.interpolate ? gsap.utils.interpolate(a,b,t) : a;
    }
  });
}

/* ---------------- parallax via data-speed ---------------- */
document.querySelectorAll('[data-speed]').forEach(el=>{
  const speed = parseFloat(el.dataset.speed) || 0;
  gsap.to(el, {
    yPercent: speed * 40,
    ease:'none',
    scrollTrigger:{
      trigger: el.closest('section') || el,
      start:'top bottom',
      end:'bottom top',
      scrub:true
    }
  });
});

/* ---------------- reveal animations (varied, not uniform fade-up) ---------------- */
const revealEls = gsap.utils.toArray('[data-reveal]');
revealEls.forEach((el, i) => {
  const variant = i % 3;
  let fromVars = { opacity:0 };
  if(variant === 0) fromVars = { opacity:0, x:-24, rotate:-1.2 };
  if(variant === 1) fromVars = { opacity:0, y:18 };
  if(variant === 2) fromVars = { opacity:0, x:24, rotate:1 };

  gsap.fromTo(el, fromVars, {
    opacity:1, x:0, y:0, rotate:0,
    duration:0.9,
    ease:'power2.out',
    scrollTrigger:{
      trigger: el,
      start:'top 85%',
      toggleActions:'play none none reverse'
    }
  });
});

/* ---------------- intro: red mark grows + arrow draws, leads into work section ---------------- */
const firstColorMark = document.getElementById('firstColorMark');
const leadArrow = document.getElementById('leadArrow');
const arrowPath = leadArrow ? leadArrow.querySelector('path') : null;

if(arrowPath){
  const len = arrowPath.getTotalLength();
  arrowPath.style.strokeDasharray = len;
  arrowPath.style.strokeDashoffset = len;
}

gsap.timeline({
  scrollTrigger:{
    trigger:'#intro',
    start:'70% bottom',
    end:'bottom top',
    scrub:true
  }
})
.to(firstColorMark, { opacity:1, scale:2.4, duration:1 })
.to(leadArrow, { opacity:1, duration:0.3 }, '<')
.to(arrowPath, { strokeDashoffset:0, duration:1.4 }, '<0.1');

/* ---------------- hi-anushree drifts slightly on scroll (handmade imperfection) ---------------- */
if(!reduceMotion){
  gsap.to('#hiText', {
    x:6, y:-4, rotate:-1,
    ease:'none',
    scrollTrigger:{
      trigger:'#intro',
      start:'top top',
      end:'bottom top',
      scrub:true
    }
  });

  // idle small floating for desk doodles / checkmark
  gsap.utils.toArray('.checkmark, .pencil-svg').forEach(el=>{
    gsap.to(el, {
      y:'+=6', x:'+=3', rotate:'+=1.5',
      duration: 3 + Math.random()*2,
      yoyo:true, repeat:-1, ease:'sine.inOut'
    });
  });
}

/* ---------------- CHAOS word: slow parallax + slight scale on scroll ---------------- */
gsap.fromTo('#chaosWord',
  { yPercent:20, scale:0.94 },
  {
    yPercent:-20, scale:1.02,
    ease:'none',
    scrollTrigger:{
      trigger:'#chaos',
      start:'top bottom',
      end:'bottom top',
      scrub:true
    }
  }
);

/* ---------------- font scatter labels: gentle independent drift ---------------- */
if(!reduceMotion){
  gsap.utils.toArray('.font-scatter').forEach((el,i)=>{
    gsap.to(el, {
      y:'+=8', x: i%2===0 ? '+=5' : '-=5',
      duration: 4 + i,
      yoyo:true, repeat:-1, ease:'sine.inOut'
    });
  });
}

/* ---------------- image hover scale on project artwork ---------------- */
document.querySelectorAll('.fps-hero img, .fps-tall img, .fps-small img, .camp-card').forEach(el=>{
  el.addEventListener('mouseenter', ()=>{
    gsap.to(el, { scale:1.03, duration:0.4, ease:'power2.out' });
  });
  el.addEventListener('mouseleave', ()=>{
    gsap.to(el, { scale:1, duration:0.4, ease:'power2.out' });
  });
});

/* ---------------- pinboard items: gentle parallax once built ---------------- */
window.addEventListener('load', ()=>{
  document.querySelectorAll('.pin-item[data-speed]').forEach(el=>{
    const speed = parseFloat(el.dataset.speed) || 0;
    gsap.to(el, {
      yPercent: speed * 60,
      ease:'none',
      scrollTrigger:{
        trigger:'#inspiration',
        start:'top bottom',
        end:'bottom top',
        scrub:true
      }
    });
  });
  ScrollTrigger.refresh();
});

/* ---------------- scroll hint fade ---------------- */
gsap.to('#scrollHint', {
  opacity:0,
  scrollTrigger:{
    trigger:'#intro',
    start:'top top',
    end:'20% top',
    scrub:true
  }
});
