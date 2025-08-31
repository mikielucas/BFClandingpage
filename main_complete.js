// ===== Carousel Functionality =====
(function() {
  const track = document.querySelector('.car-track');
  const slides = Array.from(track.children);
  const nextButton = document.querySelector('.car-nav.next');
  const prevButton = document.querySelector('.car-nav.prev');
  const dotsNav = document.querySelector('.car-dots');
  const dots = Array.from(dotsNav.children);

  const slideWidth = slides[0].getBoundingClientRect().width;

  // Arrange slides next to each other
  const setSlidePosition = (slide, index) => {
    slide.style.left = slideWidth * index + 'px';
  };
  slides.forEach(setSlidePosition);

  const moveToSlide = (track, currentSlide, targetSlide) => {
    track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
    currentSlide.classList.remove('current-slide');
    targetSlide.classList.add('current-slide');
  };

  const updateDots = (currentDot, targetDot) => {
    currentDot.classList.remove('current-slide');
    targetDot.classList.add('current-slide');
  };

  const hideShowArrows = (slides, prevButton, nextButton, targetIndex) => {
    if (targetIndex === 0) {
      prevButton.classList.add('is-hidden');
      nextButton.classList.remove('is-hidden');
    } else if (targetIndex === slides.length - 1) {
      prevButton.classList.remove('is-hidden');
      nextButton.classList.add('is-hidden');
    } else {
      prevButton.classList.remove('is-hidden');
      nextButton.classList.remove('is-hidden');
    }
  };

  // When I click left, move slides to the left
  prevButton.addEventListener('click', e => {
    const currentSlide = track.querySelector('.current-slide');
    const prevSlide = currentSlide.previousElementSibling;
    const currentDot = dotsNav.querySelector('.current-slide');
    const prevDot = currentDot.previousElementSibling;
    const prevIndex = slides.findIndex(slide => slide === prevSlide);

    moveToSlide(track, currentSlide, prevSlide);
    updateDots(currentDot, prevDot);
    hideShowArrows(slides, prevButton, nextButton, prevIndex);
  });

  // When I click right, move slides to the right
  nextButton.addEventListener('click', e => {
    const currentSlide = track.querySelector('.current-slide');
    const nextSlide = currentSlide.nextElementSibling;
    const currentDot = dotsNav.querySelector('.current-slide');
    const nextDot = currentDot.nextElementSibling;
    const nextIndex = slides.findIndex(slide => slide === nextSlide);

    moveToSlide(track, currentSlide, nextSlide);
    updateDots(currentDot, nextDot);
    hideShowArrows(slides, prevButton, nextButton, nextIndex);
  });

  // When I click the nav indicators, move to that slide
  dotsNav.addEventListener('click', e => {
    const targetDot = e.target.closest('button');

    if (!targetDot) return;

    const currentSlide = track.querySelector('.current-slide');
    const currentDot = dotsNav.querySelector('.current-slide');
    const targetIndex = dots.findIndex(dot => dot === targetDot);
    const targetSlide = slides[targetIndex];

    moveToSlide(track, currentSlide, targetSlide);
    updateDots(currentDot, targetDot);
    hideShowArrows(slides, prevButton, nextButton, targetIndex);
  });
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

// Event Listeners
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

