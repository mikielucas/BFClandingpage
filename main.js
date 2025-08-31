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

// ===== Phase 9: Rebuilt Testimonials Section =====
const bfcTestimonials = [
  {
    id: "carlos",
    name: "Carlos Oliveira",
    title: "Founder at NovaBox",
    segment: "Tech",
    revenue: "R$50K–200K",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    quote: "Uma única sessão ao vivo destravou meu pricing. Reposicionei a oferta e fechei 3 contratos em 2 semanas.",
    videoSrc: "./Criação_de_Vídeo_de_Empreendedorismo.mp4"
  },
  {
    id: "camila",
    name: "Camila Ferreira",
    title: "Fundadora da SkinLab",
    segment: "Beleza",
    revenue: "R$0–50K",
    photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    quote: "Saí do improviso no Instagram para uma landing que converteu 7 vendas nas primeiras 2 semanas."
  },
  {
    id: "ana",
    name: "Ana Costa",
    title: "Fundadora da NutriVida",
    segment: "Alimentos",
    revenue: "R$0–50K",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    quote: "Validei a oferta com o playbook de MVP e bati 50 pedidos no mês de estreia."
  },
  {
    id: "lucas",
    name: "Lucas Mendes",
    title: "Co-Founder da SmartHome",
    segment: "Hardware",
    revenue: "R$200K+",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote: "Evitei 6 meses de dev com o framework de validação. Fechamos 5 beta users antes da produção."
  },
  {
    id: "mariana",
    name: "Mariana Silva",
    title: "CEO da ProdutivaApp",
    segment: "Produtividade",
    revenue: "R$50K–200K",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    quote: "Troquei a headline e o CTA após a revisão. A conversão dobrou em 24 horas."
  },
  {
    id: "rafael",
    name: "Rafael Santos",
    title: "CTO na TechFlow",
    segment: "Tech",
    revenue: "R$200K+",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    quote: "Deixamos de competir por preço e aumentamos o ticket em 35% mantendo a taxa de fechamento."
  },
  {
    id: "sofia",
    name: "Sofia Lima",
    title: "CMO da BelArte",
    segment: "Beleza",
    revenue: "R$200K+",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    quote: "O calendário de campanha + criativos nos deu previsibilidade. 3 meses seguidos batendo meta."
  },
  {
    id: "pedro",
    name: "Pedro Almeida",
    title: "Founder na CanalX",
    segment: "Produtividade",
    revenue: "R$0–50K",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    quote: "Primeiros 100 leads vieram do roteiro de cold outreach que peguei na biblioteca."
  }
];

function bfcCreateTestimonialCard(testimonial) {
  const initials = testimonial.name.split(' ').map(n => n[0]).join('');
  
  return `
    <div class="bfc-testimonials-card" data-segment="${testimonial.segment}" data-revenue="${testimonial.revenue}">
      <div class="bfc-testimonials-header">
        <div class="bfc-testimonials-profile">
          <img src="${testimonial.photo}" alt="${testimonial.name}" class="bfc-testimonials-image" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div class="bfc-testimonials-image-fallback" style="display: none;">${initials}</div>
          ${testimonial.videoSrc ? `
            <button class="bfc-testimonials-video-btn" onclick="bfcOpenTestimonialsVideoModal('${testimonial.videoSrc}')" title="Ver vídeo">
              ▶
            </button>
          ` : ''}
        </div>
        <div class="bfc-testimonials-info">
          <h3 class="bfc-testimonials-name">${testimonial.name}</h3>
          <p class="bfc-testimonials-title-text">${testimonial.title}</p>
          <div class="bfc-testimonials-meta">
            <span class="bfc-testimonials-segment">${testimonial.segment}</span>
            <span class="bfc-testimonials-revenue">${testimonial.revenue}</span>
          </div>
        </div>
      </div>
      <p class="bfc-testimonials-quote">${testimonial.quote}</p>
    </div>
  `;
}

function bfcRenderTestimonials(testimonialsToShow = bfcTestimonials) {
  const container = document.getElementById('bfc-testimonials-grid');
  const noResults = document.getElementById('bfc-testimonials-no-results');
  
  if (testimonialsToShow.length === 0) {
    container.style.display = 'none';
    noResults.style.display = 'block';
  } else {
    container.style.display = 'grid';
    noResults.style.display = 'none';
    container.innerHTML = testimonialsToShow.map(bfcCreateTestimonialCard).join('');
  }
}

function bfcFilterTestimonials() {
  const segmentFilter = document.getElementById('bfc-testimonials-segment')?.value || '';
  const revenueFilter = document.getElementById('bfc-testimonials-revenue')?.value || '';
  
  const filtered = bfcTestimonials.filter(testimonial => {
    const segmentMatch = !segmentFilter || testimonial.segment === segmentFilter;
    const revenueMatch = !revenueFilter || testimonial.revenue === revenueFilter;
    return segmentMatch && revenueMatch;
  });
  
  bfcRenderTestimonials(filtered);
}

// Video Modal Functions
function bfcOpenTestimonialsVideoModal(videoSrc) {
  const modal = document.getElementById('bfc-testimonials-modal');
  const video = document.getElementById('bfc-testimonials-modal-video');
  
  if (modal && video) {
    video.src = videoSrc;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    
    // Focus trap
    const closeBtn = modal.querySelector('.bfc-testimonials-modal-close');
    if (closeBtn) closeBtn.focus();
  }
}

function bfcCloseTestimonialsVideoModal() {
  const modal = document.getElementById('bfc-testimonials-modal');
  const video = document.getElementById('bfc-testimonials-modal-video');
  
  if (modal && video) {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    video.pause();
    video.src = '';
    document.body.style.overflow = '';
  }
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
  bfcRenderTestimonials();
  
  // Filter event listeners for testimonials
  const segmentFilter = document.getElementById('bfc-testimonials-segment');
  const revenueFilter = document.getElementById('bfc-testimonials-revenue');
  
  if (segmentFilter) {
    segmentFilter.addEventListener('change', bfcFilterTestimonials);
  }
  
  if (revenueFilter) {
    revenueFilter.addEventListener('change', bfcFilterTestimonials);
  }
  
  // Video modal event listeners for testimonials
  const testimonialsModal = document.getElementById('bfc-testimonials-modal');
  if (testimonialsModal) {
    // Close on overlay click
    testimonialsModal.addEventListener('click', function(e) {
      if (e.target === testimonialsModal) {
        bfcCloseTestimonialsVideoModal();
      }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && testimonialsModal.classList.contains('show')) {
        bfcCloseTestimonialsVideoModal();
      }
    });
  }
  
  // Initialize FAQ
  initFAQ();
});
