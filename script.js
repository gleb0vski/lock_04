document.addEventListener('DOMContentLoaded', function() {
  // Hero слайдер с 3 картинками из img/keys
// Hero слайдер с 3 картинками и подписями
const heroSliderWrapper = document.getElementById('heroSliderWrapper');
if (heroSliderWrapper) {
  const heroImages = [
    { src: 'img/keys/hero_1.jpg', caption: 'Вскрытие замков без повреждений' },
    { src: 'img/keys/hero_2.jpg', caption: 'Ремонт любой сложности' },
    { src: 'img/keys/hero_3.jpg', caption: 'Аккуратно и профессионально' }
  ];
  
  heroImages.forEach(item => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide';
    slide.innerHTML = `
      <img src="${item.src}" alt="Вскрытие замков" loading="lazy">
      <div class="slide-caption">${item.caption}</div>
    `;
    heroSliderWrapper.appendChild(slide);
  });
}

  // Инициализация Hero Swiper
  const heroSwiper = new Swiper('.hero-swiper', {
    slidesPerView: 1,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.hero-pagination',
      clickable: true,
    },
    effect: 'fade',
    fadeEffect: {
      crossFade: true,
    },
  });

  // Слайдер отзывов
  const reviewsSwiper = new Swiper('.reviews-slider', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      640: { slidesPerView: 1.2 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });

  // Before/After слайдер
  const compareContainer = document.getElementById('compareContainer');
  const compareAfter = document.getElementById('compareAfter');
  const compareSlider = document.getElementById('compareSlider');

  if (compareContainer && compareAfter && compareSlider) {
    let isDragging = false;

    function setClipPath(position) {
      const percent = Math.min(Math.max(position, 0), 100);
      compareAfter.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
      compareSlider.style.left = `${percent}%`;
    }

    function handleMove(clientX) {
      const rect = compareContainer.getBoundingClientRect();
      let x = clientX - rect.left;
      let percent = (x / rect.width) * 100;
      percent = Math.min(Math.max(percent, 0), 100);
      setClipPath(percent);
    }

    compareSlider.addEventListener('mousedown', function(e) {
      isDragging = true;
      e.preventDefault();
    });

    document.addEventListener('mousemove', function(e) {
      if (!isDragging) return;
      handleMove(e.clientX);
    });

    document.addEventListener('mouseup', function() {
      isDragging = false;
    });

    compareContainer.addEventListener('mousemove', function(e) {
      if (!isDragging) return;
      handleMove(e.clientX);
    });

    compareContainer.addEventListener('touchstart', function(e) {
      isDragging = true;
      handleMove(e.touches[0].clientX);
      e.preventDefault();
    });

    document.addEventListener('touchmove', function(e) {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    });

    document.addEventListener('touchend', function() {
      isDragging = false;
    });

    setClipPath(50);
  }

  // Генерация слайдов галереи (21 изображение)
  const galleryWrapper = document.getElementById('galleryWrapper');

  if (galleryWrapper) {
    for (let i = 1; i <= 21; i++) {
      const slide = document.createElement('div');
      slide.className = 'swiper-slide';
      slide.innerHTML = `
        <a href="img/keys/${i}.jpg" data-lightbox="gallery" data-title="Наша работа ${i}">
          <img src="img/keys/${i}.jpg" alt="Наша работа ${i}" loading="lazy">
        </a>
      `;
      galleryWrapper.appendChild(slide);
    }
  }

  // Инициализация Swiper галереи
  const gallerySwiper = new Swiper('.gallery-swiper', {
    slidesPerView: 2,
    spaceBetween: 16,
    loop: true,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      640: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 4,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 5,
        spaceBetween: 24,
      },
      1280: {
        slidesPerView: 6,
        spaceBetween: 24,
      },
    },
  });

  // Мобильное меню
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const closeMenuBtn = document.getElementById('closeMenuBtn');

  function openMenu() {
    if (mobileMenu) mobileMenu.classList.add('active');
    if (menuOverlay) menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    if (mobileMenu) mobileMenu.classList.remove('active');
    if (menuOverlay) menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger) hamburger.addEventListener('click', openMenu);
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenu);
  if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);

  const mobileLinks = document.querySelectorAll('.mobile-nav a, .mobile-contacts a');
  mobileLinks.forEach(function(link) {
    link.addEventListener('click', closeMenu);
  });
});

document.addEventListener('DOMContentLoaded', function() {
  if (typeof lightbox !== 'undefined') {
    lightbox.option({
      disableScrolling: true
    });
  }
});