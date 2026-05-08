document.addEventListener('DOMContentLoaded', function() {
  // Мобильное меню
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  
  function closeMenuFunc() {
    mobileMenu.classList.remove('active');
    if (menuOverlay) menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (hamburger) hamburger.classList.remove('active');
  }
  
  function openMenuFunc() {
    mobileMenu.classList.add('active');
    if (menuOverlay) menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (hamburger) hamburger.classList.add('active');
  }
  
  if (hamburger) hamburger.addEventListener('click', openMenuFunc);
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMenuFunc);
  if (menuOverlay) menuOverlay.addEventListener('click', closeMenuFunc);
  
  // Закрытие меню при клике на ссылки в мобильном меню + плавный скролл
  document.querySelectorAll('.mobile-nav a, .mobile-contacts a').forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        e.preventDefault();
        closeMenuFunc();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          setTimeout(() => {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 300);
        }
      } else {
        closeMenuFunc();
      }
    });
  });
  
  // Плавный скролл для обычных ссылок в шапке и кнопках
  document.querySelectorAll('.nav a, .hero-buttons a, .btn[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  
  // Видео модалка
  const modal = document.createElement('div');
  modal.id = 'videoModal';
  modal.style.cssText = 'display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);z-index:2000;justify-content:center;align-items:center';
  
  modal.innerHTML = `
    <div style="position:relative;width:auto;max-width:90vw;background:#000;border-radius:24px;overflow:hidden">
      <button id="closeModalBtnVideo" style="position:absolute;top:10px;right:15px;font-size:28px;cursor:pointer;background:rgba(0,0,0,0.5);width:36px;height:36px;border-radius:50%;color:white;border:none;z-index:10">&times;</button>
      <video id="videoPlayer" style="height:80vh;width:auto;display:block;margin:0 auto" controls muted autoplay>
        <source src="img/cars/1.mp4" type="video/mp4">
      </video>
    </div>
  `;
  document.body.appendChild(modal);
  
  const videoCoverBtn = document.getElementById('videoCoverBtn');
  const videoModal = document.getElementById('videoModal');
  const closeModalVideo = document.getElementById('closeModalBtnVideo');
  const videoPlayer = document.getElementById('videoPlayer');
  
  if (videoCoverBtn) {
    videoCoverBtn.addEventListener('click', function() {
      videoModal.style.display = 'flex';
    });
  }
  
  if (closeModalVideo) {
    closeModalVideo.addEventListener('click', function() {
      videoModal.style.display = 'none';
      if (videoPlayer) {
        videoPlayer.pause();
        videoPlayer.currentTime = 0;
      }
    });
  }
  
  if (videoModal) {
    videoModal.addEventListener('click', function(e) {
      if (e.target === videoModal) {
        videoModal.style.display = 'none';
        if (videoPlayer) {
          videoPlayer.pause();
          videoPlayer.currentTime = 0;
        }
      }
    });
  }
  
  // Слайдер отзывов
  new Swiper('.reviews-slider', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    pagination: { el: '.swiper-pagination', clickable: true },
    breakpoints: { 
      640: { slidesPerView: 1.2 }, 
      768: { slidesPerView: 2 }, 
      1024: { slidesPerView: 3 } 
    }
  });
  
  // Слайдер картинок
  const carsSliderWrapper = document.getElementById('carsSliderWrapper');
  if (carsSliderWrapper) {
    for (let i = 1; i <= 5; i++) {
      const slide = document.createElement('div');
      slide.className = 'swiper-slide';
      slide.innerHTML = `<img src="img/cars/${i}.jpg" alt="Работа ${i}" style="width:100%;height:100%;object-fit:cover">`;
      carsSliderWrapper.appendChild(slide);
    }
  }
  
  new Swiper('.cars-slider', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    pagination: { el: '.swiper-pagination', clickable: true }
  });
  
  // Lightbox для картинок в слайдере
  document.querySelectorAll('.slider-container .swiper-slide img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function() {
      const modalLightbox = document.createElement('div');
      modalLightbox.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:9999;display:flex;align-items:center;justify-content:center;cursor:pointer';
      const bigImg = document.createElement('img');
      bigImg.src = this.src;
      bigImg.style.maxWidth = '90%';
      bigImg.style.maxHeight = '90%';
      bigImg.style.borderRadius = '12px';
      modalLightbox.appendChild(bigImg);
      modalLightbox.addEventListener('click', () => modalLightbox.remove());
      document.body.appendChild(modalLightbox);
    });
  });
});