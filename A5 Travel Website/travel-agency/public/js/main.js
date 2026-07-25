// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const hero = document.querySelector('.hero');

function updateNav() {
  if (!navbar) return;
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    if (hero) {
      navbar.querySelectorAll('.logo-text, .nav-links a, .btn-ghost, .btn-outline-sm').forEach(el => {
        el.style.color = '';
      });
    }
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });
}

// ===== AUTO-HIDE FLASH MESSAGES =====
const flashes = document.querySelectorAll('.flash');
flashes.forEach(flash => {
  setTimeout(() => {
    flash.style.transition = 'opacity .4s, transform .4s';
    flash.style.opacity = '0';
    flash.style.transform = 'translateX(-50%) translateY(-12px)';
    setTimeout(() => flash.remove(), 400);
  }, 4000);
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.pkg-card, .trip-card, .dest-card, .feature-card, .booking-item');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity .5s ease ${i * 0.07}s, transform .5s ease ${i * 0.07}s, box-shadow .3s`;
    observer.observe(el);
  });
}

// ===== DATE MIN =====
const dateInputs = document.querySelectorAll('input[type="date"]');
dateInputs.forEach(input => {
  if (!input.min) {
    const today = new Date().toISOString().split('T')[0];
    input.min = today;
  }
});
