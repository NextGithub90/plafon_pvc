// ============================================================
// PLAFONPVC — Main JavaScript (Clean Business Version)
// ============================================================

// ---------- STICKY HEADER ----------
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveNav();
}, { passive: true });

// ---------- MOBILE NAV ----------
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileNav.classList.toggle('open');
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
});
mobileNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---------- ACTIVE NAV ----------
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('#nav-links a');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

// ---------- SCROLL REVEAL ----------
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 70);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ---------- SMOOTH SCROLL ----------
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---------- SLIDER DOTS (Categories) ----------
const sliderDots = document.querySelectorAll('.slider-dot');
// On mobile, dots animate (desktop always shows all 3)
sliderDots.forEach(dot => {
  dot.addEventListener('click', () => {
    sliderDots.forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
  });
});

// Auto-rotate dots (visual only on mobile)
let currentDot = 0;
setInterval(() => {
  sliderDots.forEach(d => d.classList.remove('active'));
  currentDot = (currentDot + 1) % sliderDots.length;
  sliderDots[currentDot].classList.add('active');
}, 3500);

console.log('✅ PlafonPVC Loaded');
