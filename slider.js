/* ============================================================
   AUTO SLIDER SCRIPT
   No HTML changes needed. This script automatically:
   1. Wraps each grid section (.products-grid, .related-grid,
      .saved-grid, .services-grid, .suppliers-grid, .deals-products)
   2. Injects prev/next arrow buttons
   3. Enables smooth horizontal scrolling
   4. Runs the hero slider (if .hero-slider exists)
============================================================ */

function setupAutoSlider(selector) {
  document.querySelectorAll(selector).forEach((track) => {
    // Skip if already wrapped
    if (track.parentElement.classList.contains('auto-slider-box')) return;

    // Create wrapper
    const box = document.createElement('div');
    box.className = 'auto-slider-box';
    track.parentNode.insertBefore(box, track);
    box.appendChild(track);

    // Create arrows
    const prevBtn = document.createElement('button');
    prevBtn.className = 'auto-slider-arrow prev';
    prevBtn.innerHTML = '&#8249;';

    const nextBtn = document.createElement('button');
    nextBtn.className = 'auto-slider-arrow next';
    nextBtn.innerHTML = '&#8250;';

    box.appendChild(prevBtn);
    box.appendChild(nextBtn);

    function getScrollAmount() {
      const firstCard = track.firstElementChild;
      if (!firstCard) return 250;
      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = parseInt(getComputedStyle(track).gap || 16, 10);
      return cardWidth + gap;
    }

    function updateButtons() {
      const maxScroll = track.scrollWidth - track.clientWidth - 2;
      prevBtn.disabled = track.scrollLeft <= 0;
      nextBtn.disabled = track.scrollLeft >= maxScroll;
    }

    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });

    track.addEventListener('scroll', updateButtons);
    window.addEventListener('resize', updateButtons);
    updateButtons();
  });
}

function initHeroSlider() {
  const slider = document.querySelector('.hero-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  let dotsWrap = slider.querySelector('.slider-dots');
  if (!dotsWrap) {
    dotsWrap = document.createElement('div');
    dotsWrap.className = 'slider-dots';
    slider.appendChild(dotsWrap);
  }

  let current = 0;
  let autoTimer;

  function goTo(index) {
    slides[current].classList.remove('active');
    dotsWrap.children[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.children[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }
  function startAuto() { autoTimer = setInterval(next, 4000); }
  function stopAuto() { clearInterval(autoTimer); }

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => { goTo(i); stopAuto(); startAuto(); });
    dotsWrap.appendChild(dot);
  });

  let nextBtn = slider.querySelector('.slider-arrow.next');
  let prevBtn = slider.querySelector('.slider-arrow.prev');

  if (!nextBtn) {
    nextBtn = document.createElement('button');
    nextBtn.className = 'slider-arrow next';
    nextBtn.innerHTML = '&#8250;';
    slider.appendChild(nextBtn);
  }
  if (!prevBtn) {
    prevBtn = document.createElement('button');
    prevBtn.className = 'slider-arrow prev';
    prevBtn.innerHTML = '&#8249;';
    slider.appendChild(prevBtn);
  }

  nextBtn.addEventListener('click', () => { next(); stopAuto(); startAuto(); });
  prevBtn.addEventListener('click', () => { prev(); stopAuto(); startAuto(); });

  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);

  startAuto();
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroSlider();
  setupAutoSlider('.products-grid');
  setupAutoSlider('.related-grid');
  setupAutoSlider('.saved-grid');
  setupAutoSlider('.suppliers-grid');
  setupAutoSlider('.deals-products');

  // services-grid AND home-grid: slider ONLY on small screens (max-width: 768px)
  function handleSmallScreenSliders() {
    if (window.innerWidth <= 768) {
      setupAutoSlider('.services-grid');
      setupAutoSlider('.home-grid');
    }
  }
  handleSmallScreenSliders();
  window.addEventListener('resize', handleSmallScreenSliders);
});