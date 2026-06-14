/* Chompers Family Dental — Main JS */

// Navigation
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// Mobile submenu toggles
document.querySelectorAll('.mobile-toggle').forEach(toggle => {
  toggle.addEventListener('click', function() {
    const sub = this.nextElementSibling;
    if (sub) {
      sub.classList.toggle('open');
      this.classList.toggle('open');
    }
  });
});

// Hero animation on load
window.addEventListener('load', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.classList.add('loaded');
    // Sequence hero elements
    const elements = [
      { el: hero.querySelector('.hero-badge'), delay: 100 },
      { el: hero.querySelector('.hero-subtitle'), delay: 200 },
      { el: hero.querySelector('.hero-title'), delay: 300 },
      { el: hero.querySelector('.hero-ctas'), delay: 450 },
      { el: hero.querySelector('.hero-info'), delay: 600 },
    ];
    elements.forEach(({ el, delay }) => {
      if (el) setTimeout(() => el.style.cssText = 'opacity:1;transform:none;transition:opacity 0.7s cubic-bezier(0.22,1,0.36,1),transform 0.7s cubic-bezier(0.22,1,0.36,1)', delay);
    });
  }

  // Trigger scroll animations for elements already in view
  checkVisibility();
});

// Scroll-triggered animations
function checkVisibility() {
  const elements = document.querySelectorAll('.fade-up, .fade-in');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', checkVisibility, { passive: true });

// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(question => {
  question.addEventListener('click', function() {
    const item = this.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item.open').forEach(openItem => {
      openItem.classList.remove('open');
      openItem.querySelector('.faq-answer').style.maxHeight = '0';
    });

    // Toggle clicked
    if (!isOpen) {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
    }
  });
});

// Gallery lightbox
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', function() {
    const img = this.querySelector('img');
    if (!img) return;
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:9999;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:20px;';
    const imgEl = document.createElement('img');
    imgEl.src = img.src;
    imgEl.alt = img.alt;
    imgEl.style.cssText = 'max-width:90vw;max-height:90vh;object-fit:contain;border-radius:8px;';
    overlay.appendChild(imgEl);
    overlay.addEventListener('click', () => overlay.remove());
    document.body.appendChild(overlay);
  });
});

// Sticky header shadow on scroll
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10 ? '0 2px 20px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.06)';
  }, { passive: true });
}

// Active nav link
const currentPath = window.location.pathname;
document.querySelectorAll('.nav-link, .footer-links a').forEach(link => {
  if (link.getAttribute('href') === currentPath ||
      (currentPath !== '/' && link.getAttribute('href') && currentPath.startsWith(link.getAttribute('href')))) {
    link.classList.add('active');
  }
});
