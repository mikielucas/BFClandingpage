// lightweight tracking hooks
function track(name, props={}) {
  if (window.dataLayer) window.dataLayer.push({ event:name, ...props });
  else console.log("track:", name, props);
}
document.addEventListener("DOMContentLoaded", () => {
  track("hero_viewed",{section:"hero"});
  document.querySelectorAll("[data-track='nav_click']").forEach(a=>{
    a.addEventListener("click", ()=> track("nav_click",{label:a.dataset.nav || a.textContent.trim()}));
  });
  document.querySelectorAll("[data-track='cta_click']").forEach(btn=>{
    btn.addEventListener("click", ()=> track("cta_click",{location:btn.dataset.location || "unknown"}));
  });
});

// ===== Reveal Animations =====
(function() {
  const revealElements = document.querySelectorAll('.reveal');
  
  function revealOnScroll() {
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('show');
      }
    });
  }
  
  // Initial check for elements already in view
  revealOnScroll();
  
  // Check on scroll
  window.addEventListener('scroll', revealOnScroll);
})();

// ===== Carousel Functionality =====

// section view + delayed reveal
(function(){
  const sec = document.querySelector('#transformacao');
  if(!sec) return;
  let fired = false;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!fired && e.isIntersecting){
        fired = true;
        // fire analytics immediately
        track('section_view', { id: 'transformacao' });
        // reveal after 2s
        setTimeout(()=> sec.classList.add('show'), 2000);
        io.disconnect();
      }
    });
  }, { threshold: 0.35 });
  io.observe(sec);
})();

// section view + staggered reveal for Phase 3
(function(){
  const sec = document.querySelector('#como-funciona');
  if(!sec) return;
  let fired = false;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!fired && e.isIntersecting){
        fired = true;
        track('section_view', { id: 'como-funciona' });
        setTimeout(()=> sec.classList.add('show'), 2000); // matches your Phase 2 reveal cadence
        io.disconnect();
      }
    });
  }, { threshold: 0.35 });
  io.observe(sec);
})();

// Ensure tracker
window.track = window.track || function(name, props={}) {
  if (window.dataLayer) window.dataLayer.push({event:name, ...props});
  else console.log("track:", name, props);
};

(function initP4(){
  const sec = document.querySelector('#o-que-voce-recebe');
  if(!sec) return;

  // Reveal & section view
  let fired = false;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!fired && e.isIntersecting){
        fired = true;
        track('section_view', { id: 'o-que-voce-recebe' });
        setTimeout(()=> sec.classList.add('show'), 2000);
      }
    });
  }, { threshold: .35 });
  io.observe(sec);

  // Carousel logic
  const trackEl = sec.querySelector('.car-track');
  const blades = [...sec.querySelectorAll('.blade')];
  const prev = sec.querySelector('.car-nav.prev');
  const next = sec.querySelector('.car-nav.next');
  const dotsWrap = sec.querySelector('.car-dots');

  let ix = 0;

  // Build dots
  blades.forEach((_, i)=>{
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role','tab');
    b.setAttribute('aria-label', `Ir para slide ${i+1}`);
    b.addEventListener('click', ()=>go(i, 'dot'));
    dotsWrap.appendChild(b);
  });

  function updateDots(){
    [...dotsWrap.children].forEach((d,i)=>d.setAttribute('aria-current', i===ix ? 'true' : 'false'));
  }

  function go(newIx, origin='nav'){
    ix = Math.max(0, Math.min(blades.length-1, newIx));
    const offset = ix * trackEl.clientWidth;
    trackEl.scrollTo({ left: offset, behavior: 'smooth' });
    updateDots();
    track('carousel_nav', { id:'p4', index: ix, origin });
  }

  // Buttons
  prev.addEventListener('click', ()=> go(ix-1, 'prev'));
  next.addEventListener('click', ()=> go(ix+1, 'next'));

  // Resize keeps slide aligned
  window.addEventListener('resize', ()=> go(ix, 'resize'));

  // Keyboard (left/right) when track has focus
  trackEl.addEventListener('keydown', (e)=>{
    if(e.key === 'ArrowLeft') go(ix-1, 'key');
    if(e.key === 'ArrowRight') go(ix+1, 'key');
  });

  // Observe active blade (updates on manual scroll/swipe)
  const ioSlides = new IntersectionObserver((ents)=>{
    ents.forEach(en=>{
      if(en.isIntersecting && en.intersectionRatio > 0.6){
        ix = Number(en.target.dataset.ix||0);
        updateDots();
        track('slide_change', { id:'p4', index: ix });
      }
    });
  }, { root: trackEl, threshold: [0.6] });
  blades.forEach(b=> ioSlides.observe(b));

  // Init
  updateDots();
})();

// ensure tracker exists
window.track = window.track || function(name, props={}) {
  if (window.dataLayer) window.dataLayer.push({ event:name, ...props });
  else console.log("track:", name, props);
};

(function initProof(){
  const sec = document.querySelector('#prova');
  if(!sec) return;

  // reveal + section view
  let fired = false;
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!fired && e.isIntersecting){
        fired = true;
        track('section_view', { id: 'prova' });
        setTimeout(()=> sec.classList.add('show'), 2000);
        // start gentle auto-scroll of logos after reveal
        startAuto();
      }
    });
  }, { threshold: .35 });
  io.observe(sec);

  // logos carousel
  const trackEl = sec.querySelector('.logos-track');
  const prev = sec.querySelector('.logos-nav.prev');
  const next = sec.querySelector('.logos-nav.next');

  function move(dir){
    const w = trackEl.clientWidth;
    trackEl.scrollBy({ left: dir * Math.round(w * 0.5), behavior: 'smooth' });
    track('logo_carousel_nav', { dir });
  }
  prev.addEventListener('click', ()=> move(-1));
  next.addEventListener('click', ()=> move(1));

  // light auto-scroll (pauses on hover/focus)
  let timer;
  function startAuto(){
    stopAuto();
    timer = setInterval(()=> move(1), 3500);
  }
  function stopAuto(){
    if (timer) clearInterval(timer);
  }
  trackEl.addEventListener('mouseenter', stopAuto);
  trackEl.addEventListener('mouseleave', startAuto);
  trackEl.addEventListener('focusin', stopAuto);
  trackEl.addEventListener('focusout', startAuto);
})();

// ===== Phase 9: Luxury Testimonials Section =====
const testimonials = [
  {
    id: "camila",
    name: "Camila Ferreira",
    title: "Fundadora da SkinLab Beleza",
    segment: "Beleza",
    revenue: "R$0–50K",
    photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    quote: "Eu vendia no Instagram, sem clareza de posicionamento. Em 2 semanas, lancei um site que converteu 7 vendas."
  },
  {
    id: "rafael",
    name: "Rafael Santos",
    title: "CEO da TechFlow Solutions",
    segment: "Tech",
    revenue: "R$50K–200K",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote: "Depois da revisão de oferta, fechei 3 vendas enterprise em 1 semana."
  },
  {
    id: "ana",
    name: "Ana Costa",
    title: "Fundadora da NutriVida",
    segment: "Alimentos",
    revenue: "R$0–50K",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    quote: "O playbook de landing elevou a conversão de 1% para 4,2% em 3 semanas."
  },
  {
    id: "lucas",
    name: "Lucas Mendes",
    title: "Co-Founder da SmartHome",
    segment: "Hardware",
    revenue: "R$200K+",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote: "Validamos o produto antes da produção e economizamos 6 meses de desenvolvimento."
  },
  {
    id: "mariana",
    name: "Mariana Silva",
    title: "Fundadora da ProdutivaApp",
    segment: "Produtividade",
    revenue: "R$50K–200K",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    quote: "Mudei 3 palavras na landing e a taxa de conversão dobrou no mesmo dia."
  },
  {
    id: "carlos",
    name: "Carlos Oliveira",
    title: "Diretor da HealthTech",
    segment: "Saúde",
    revenue: "R$200K+",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    quote: "O framework de pricing aumentou o ticket em 40% sem perder clientes.",
    videoSrc: "./Criação_de_Vídeo_de_Empreendedorismo.mp4"
  }
];

function createTestimonialCard(testimonial) {
  const initials = testimonial.name.split(' ').map(n => n[0]).join('');
  
  return `
    <div class="bfc-testimonial-card" data-segment="${testimonial.segment}" data-revenue="${testimonial.revenue}">
      <div class="bfc-testimonial-header">
        <div class="bfc-testimonial-profile">
          <img src="${testimonial.photo}" alt="${testimonial.name}" class="bfc-testimonial-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="bfc-testimonial-image-fallback" style="display: none;">${initials}</div>
          ${testimonial.videoSrc ? `
            <button class="bfc-testimonial-video-btn" onclick="bfcOpenVideoModal('${testimonial.videoSrc}')" title="Ver vídeo">
              ▶
            </button>
          ` : ''}
        </div>
        <div class="bfc-testimonial-info">
          <h3 class="bfc-testimonial-name">${testimonial.name}</h3>
          <p class="bfc-testimonial-title">${testimonial.title}</p>
          <div class="bfc-testimonial-meta">
            <span class="bfc-testimonial-segment">${testimonial.segment}</span>
            <span class="bfc-testimonial-revenue">${testimonial.revenue}</span>
          </div>
        </div>
      </div>
      <blockquote class="bfc-testimonial-quote">${testimonial.quote}</blockquote>
    </div>
  `;
}

function renderTestimonials(testimonialsToShow = testimonials) {
  const container = document.getElementById('bfc-testimonials-container');
  const noResults = document.getElementById('bfc-no-results');
  
  if (testimonialsToShow.length === 0) {
    container.style.display = 'none';
    noResults.style.display = 'block';
  } else {
    container.style.display = 'grid';
    noResults.style.display = 'none';
    container.innerHTML = testimonialsToShow.map(createTestimonialCard).join('');
  }
}

function filterTestimonials() {
  const segmentFilter = document.getElementById('bfc-segment-filter').value;
  const revenueFilter = document.getElementById('bfc-revenue-filter').value;
  
  const filtered = testimonials.filter(testimonial => {
    const segmentMatch = segmentFilter === 'Todos' || testimonial.segment === segmentFilter;
    const revenueMatch = revenueFilter === 'Todos' || testimonial.revenue === revenueFilter;
    return segmentMatch && revenueMatch;
  });
  
  renderTestimonials(filtered);
}

// Video Modal Functions
function bfcOpenVideoModal(videoSrc) {
  const modal = document.getElementById('bfc-video-modal');
  const video = document.getElementById('bfc-modal-video');
  
  video.src = videoSrc;
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
  
  // Focus trap
  const closeBtn = modal.querySelector('.bfc-modal-close');
  closeBtn.focus();
}

function bfcCloseVideoModal() {
  const modal = document.getElementById('bfc-video-modal');
  const video = document.getElementById('bfc-modal-video');
  
  modal.classList.remove('show');
  video.pause();
  video.src = '';
  document.body.style.overflow = '';
}

// ===== Phase 10: FAQ Accordion Functionality =====
function initFAQ() {
  const faqQuestions = document.querySelectorAll('.bfc-faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      const answer = this.nextElementSibling;
      
      // Close all other FAQ items
      faqQuestions.forEach(otherQuestion => {
        if (otherQuestion !== this) {
          otherQuestion.setAttribute('aria-expanded', 'false');
          const otherAnswer = otherQuestion.nextElementSibling;
          otherAnswer.style.maxHeight = '0';
        }
      });
      
      // Toggle current FAQ item
      this.setAttribute('aria-expanded', !isExpanded);
      
      if (!isExpanded) {
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        answer.style.maxHeight = '0';
      }
    });
    
    // Keyboard navigation
    question.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });
}

// Event Listeners for Testimonials and FAQ
document.addEventListener('DOMContentLoaded', function() {
  // Initialize testimonials
  renderTestimonials();
  
  // Filter event listeners
  const segmentFilter = document.getElementById('bfc-segment-filter');
  const revenueFilter = document.getElementById('bfc-revenue-filter');
  
  if (segmentFilter) {
    segmentFilter.addEventListener('change', filterTestimonials);
  }
  
  if (revenueFilter) {
    revenueFilter.addEventListener('change', filterTestimonials);
  }
  
  // Video modal event listeners
  const modal = document.getElementById('bfc-video-modal');
  if (modal) {
    // Close on overlay click
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        bfcCloseVideoModal();
      }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && modal.classList.contains('show')) {
        bfcCloseVideoModal();
      }
    });
  }
  
  // Initialize FAQ
  initFAQ();
});

