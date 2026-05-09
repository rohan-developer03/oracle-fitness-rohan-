// LOADER
window.addEventListener('load',()=>{
  setTimeout(()=>{document.getElementById('loader').classList.add('hidden')},1800);
});

// NAVBAR
const nav=document.querySelector('nav');
const hamburger=document.querySelector('.hamburger');
const navLinks=document.querySelector('.nav-links');
window.addEventListener('scroll',()=>{
  nav.classList.toggle('scrolled',window.scrollY>60);
  // scroll progress
  const h=document.documentElement.scrollHeight-window.innerHeight;
  const p=(window.scrollY/h)*100;
  document.querySelector('.scroll-progress').style.width=p+'%';
});
hamburger.addEventListener('click',()=>{
  navLinks.classList.toggle('open');
  const spans=hamburger.querySelectorAll('span');
  if(navLinks.classList.contains('open')){
    spans[0].style.transform='rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity='0';
    spans[2].style.transform='rotate(-45deg) translate(5px,-5px)';
  }else{
    spans[0].style.transform='none';spans[1].style.opacity='1';spans[2].style.transform='none';
  }
});
document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(a=>{
  a.addEventListener('click',()=>{navLinks.classList.remove('open');
    const s=hamburger.querySelectorAll('span');s[0].style.transform='none';s[1].style.opacity='1';s[2].style.transform='none';
  });
});

// SCROLL REVEAL
const revealEls=document.querySelectorAll('.reveal,.reveal-left,.reveal-right');
const revealObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObs.unobserve(e.target);}});
},{threshold:0.15});
revealEls.forEach(el=>revealObs.observe(el));

// COUNTER ANIMATION
function animateCounter(el){
  const target=parseInt(el.dataset.target);
  const suffix=el.dataset.suffix||'';
  const duration=2000;
  const start=performance.now();
  function update(now){
    const elapsed=now-start;
    const progress=Math.min(elapsed/duration,1);
    const eased=1-Math.pow(1-progress,3);
    el.textContent=Math.floor(eased*target)+suffix;
    if(progress<1)requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
const counterEls=document.querySelectorAll('.counter');
const counterObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){animateCounter(e.target);counterObs.unobserve(e.target);}});
},{threshold:0.5});
counterEls.forEach(el=>counterObs.observe(el));

// BEFORE/AFTER SLIDER
const slider=document.querySelector('.slider-wrapper');
if(slider){
  const handle=slider.querySelector('.slider-handle');
  const afterImg=slider.querySelector('.after-img');
  let isDragging=false;
  function updateSlider(x){
    const rect=slider.getBoundingClientRect();
    let pos=((x-rect.left)/rect.width)*100;
    pos=Math.max(0,Math.min(100,pos));
    handle.style.left=pos+'%';
    afterImg.style.clipPath=`inset(0 ${100-pos}% 0 0)`;
  }
  handle.addEventListener('mousedown',()=>isDragging=true);
  handle.addEventListener('touchstart',()=>isDragging=true);
  window.addEventListener('mouseup',()=>isDragging=false);
  window.addEventListener('touchend',()=>isDragging=false);
  window.addEventListener('mousemove',e=>{if(isDragging)updateSlider(e.clientX);});
  window.addEventListener('touchmove',e=>{if(isDragging)updateSlider(e.touches[0].clientX);});
}

// PLAN TOGGLE
const planBtns=document.querySelectorAll('.plan-toggle button');
const prices={monthly:['₹1,499','₹2,499','₹3,999'],quarterly:['₹3,999','₹6,499','₹9,999'],annual:['₹14,999','₹24,999','₹39,999']};
const periods={monthly:'/month',quarterly:'/quarter',annual:'/year'};
planBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    planBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const plan=btn.dataset.plan;
    document.querySelectorAll('.plan-price').forEach((el,i)=>{
      el.innerHTML=prices[plan][i]+'<span>'+periods[plan]+'</span>';
    });
  });
});

// BMI CALCULATOR
const bmiForm=document.getElementById('bmiForm');
if(bmiForm){
  bmiForm.addEventListener('submit',e=>{
    e.preventDefault();
    const h=parseFloat(document.getElementById('bmiHeight').value)/100;
    const w=parseFloat(document.getElementById('bmiWeight').value);
    if(!h||!w)return;
    const bmi=(w/(h*h)).toFixed(1);
    let cat='',color='';
    if(bmi<18.5){cat='Underweight';color='var(--blue)';}
    else if(bmi<25){cat='Normal Weight';color='var(--green)';}
    else if(bmi<30){cat='Overweight';color='#ffc107';}
    else{cat='Obese';color='var(--red)';}
    document.getElementById('bmiValue').textContent=bmi;
    document.getElementById('bmiCategory').textContent=cat;
    document.getElementById('bmiCategory').style.color=color;
    const fillPct=Math.min((bmi/40)*100,100);
    document.getElementById('bmiFill').style.width=fillPct+'%';
    document.getElementById('bmiResult').style.display='block';
    document.getElementById('bmiSuggestion').textContent=
      bmi<18.5?'We recommend our Weight Gain program with nutrition guidance.':
      bmi<25?'Great shape! Maintain with our Fitness Maintenance plan.':
      bmi<30?'Our Fat Loss program can help you reach your ideal weight.':
      'Start your transformation journey with our Personal Training program.';
  });
}

// FAQ ACCORDION
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    const item=q.parentElement;
    const wasOpen=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>i.classList.remove('open'));
    if(!wasOpen)item.classList.add('open');
  });
});

// POPUP (scroll-triggered)
let popupShown=false;
window.addEventListener('scroll',()=>{
  if(popupShown)return;
  const scrollPct=(window.scrollY/(document.documentElement.scrollHeight-window.innerHeight))*100;
  if(scrollPct>50){
    popupShown=true;
    document.getElementById('offerPopup').classList.add('show');
  }
});
document.querySelectorAll('.popup-close').forEach(b=>{
  b.addEventListener('click',()=>{b.closest('.popup-overlay').classList.remove('show');});
});
document.querySelectorAll('.popup-overlay').forEach(o=>{
  o.addEventListener('click',e=>{if(e.target===o)o.classList.remove('show');});
});

// CONTACT FORM
const contactForm=document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=contactForm.querySelector('button');
    btn.textContent='Message Sent! ✓';
    btn.style.background='linear-gradient(135deg,var(--green),#128c7e)';
    setTimeout(()=>{btn.textContent='Send Message';btn.style.background='';contactForm.reset();},3000);
  });
}

// TESTIMONIAL AUTO-SCROLL
const track=document.querySelector('.testimonials-track');
if(track){
  let scrollDir=1;
  setInterval(()=>{
    track.scrollBy({left:scrollDir*380,behavior:'smooth'});
    if(track.scrollLeft+track.clientWidth>=track.scrollWidth-10)scrollDir=-1;
    if(track.scrollLeft<=10)scrollDir=1;
  },4000);
}

// SMOOTH SCROLL for nav links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const target=document.querySelector(a.getAttribute('href'));
    if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth'});}
  });
});
