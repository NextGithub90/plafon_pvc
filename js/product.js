/**
 * PlafonPVC — Product Detail Page Renderer
 * Membaca URL param ?id=xxx dan merender data produk ke halaman.
 */

/* ── SVG Icons Map ─────────────────────────────────────────── */
const ICONS = {
  shield: `<svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>`,
  zap: `<svg viewBox="0 0 24 24"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg>`,
  palette: `<svg viewBox="0 0 24 24"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/></svg>`,
  recycle: `<svg viewBox="0 0 24 24"><path d="M12 5.5l4 7H8l4-7zm-9.5 9.5l2.5 4h-5l2.5-4zm19 0l2.5 4h-5l2.5-4z"/></svg>`,
  fire: `<svg viewBox="0 0 24 24"><path d="M13.5 .67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/></svg>`,
  star: `<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`,
  tree: `<svg viewBox="0 0 24 24"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>`,
  droplet: `<svg viewBox="0 0 24 24"><path d="M12 2c-5.33 4.55-8 8.48-8 11.8 0 4.98 3.8 8.2 8 8.2s8-3.22 8-8.2c0-3.32-2.67-7.25-8-11.8z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24"><path d="M6.76 4.84l-1.8-1.79-1.41 1.41 1.79 1.79 1.42-1.41zM4 11H1v2h3v-2zm9-9h-2v2.99h2V2zm7.45 3.91l-1.41-1.41-1.79 1.79 1.41 1.41 1.79-1.79zm-3.21 13.7l1.79 1.8 1.41-1.41-1.8-1.79-1.4 1.4zM20 11v2h3v-2h-3zm-8-5c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-1 16.95h2V19h-2v2.95zm-7.45-3.91l1.41 1.41 1.79-1.8-1.41-1.41-1.79 1.8z"/></svg>`,
  wind: `<svg viewBox="0 0 24 24"><path d="M14.5 17c0 1.65-1.35 3-3 3s-3-1.35-3-3h2c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1H2v-2h9.5c1.65 0 3 1.35 3 3zm-3-7c0-.55.45-1 1-1s1 .45 1 1h2c0-1.65-1.35-3-3-3s-3 1.35-3 3H2v2h9.5c1.65 0 3-1.35 3-3zm6.5-1c0-1.65-1.35-3-3-3s-3 1.35-3 3h2c0-.55.45-1 1-1s1 .45 1 1-.45 1-1 1H2v2h15c1.65 0 3-1.35 3-3z"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 008 20c9 0 14-10 14-10-1 2-4 6-9 8 .35-.87.75-1.72 1-2.5.75-2.5 1-5 3-7z"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z"/></svg>`,
  'volume-x': `<svg viewBox="0 0 24 24"><path d="M16.5 12A4.5 4.5 0 0014 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06A8.99 8.99 0 0017.73 18l1.73 1.73L21 18.46 5.54 3 4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`,
};

function getIcon(name) {
  return ICONS[name] || ICONS['star'];
}

/* ── Main Render ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (!productId) {
    showNotFound();
    return;
  }

  const product = getProductById(productId);

  if (!product) {
    showNotFound();
    return;
  }

  renderProduct(product);
  initTabs();
  initGallery(product);
  initReveal();
  initNavbar();
  initMobileNav();
});

/* ── Render Product ─────────────────────────────────────────── */
function renderProduct(p) {
  // Page title & meta
  document.title = `${p.name} — PlafonPVC Spesialis Plafon PVC`;
  document.getElementById('meta-description').setAttribute('content',
    `${p.name} — ${p.tagline}. Harga: ${p.priceRange}. Hubungi PlafonPVC untuk penawaran terbaik.`
  );

  // Breadcrumb
  document.getElementById('breadcrumb-category').textContent = p.category;
  document.getElementById('breadcrumb-product').textContent = p.name;

  // Hero
  const badge = document.getElementById('product-badge');
  badge.textContent = p.badge;
  badge.style.background = p.badgeColor;

  document.getElementById('product-name').textContent = p.name;
  document.getElementById('product-tagline').textContent = p.tagline;
  document.getElementById('product-price').textContent = p.priceRange;
  document.getElementById('product-price-note').textContent = p.priceNote;

  // Main image
  const mainImg = document.getElementById('product-main-img');
  const mainPlaceholder = document.getElementById('product-main-placeholder');
  if (p.image) {
    mainImg.src = p.image;
    mainImg.alt = p.name;
    mainImg.style.display = 'block';
    mainImg.onerror = () => {
      mainImg.style.display = 'none';
      mainPlaceholder.style.display = 'flex';
      mainPlaceholder.style.background = p.imageFallbackGradient;
    };
  } else {
    mainImg.style.display = 'none';
    mainPlaceholder.style.display = 'flex';
    mainPlaceholder.style.background = p.imageFallbackGradient;
  }

  // Gallery thumbnails
  const thumbWrap = document.getElementById('gallery-thumbs');
  thumbWrap.innerHTML = '';
  const imgs = p.gallery.length > 0 ? p.gallery : [{ src: p.image, alt: p.name }];
  imgs.forEach((img, i) => {
    if (!img.src) return;
    const btn = document.createElement('button');
    btn.className = 'gallery-thumb' + (i === 0 ? ' active' : '');
    btn.dataset.index = i;
    btn.innerHTML = `<img src="${img.src}" alt="${img.alt}" onerror="this.parentElement.style.display='none'">`;
    btn.addEventListener('click', () => switchGalleryImage(img.src, img.alt, btn));
    thumbWrap.appendChild(btn);
  });

  // Tabs: Description
  document.getElementById('tab-description').innerHTML = p.description;

  // Tabs: Specs
  const specsTable = document.getElementById('tab-specs');
  specsTable.innerHTML = p.specs.map(s => `
    <tr>
      <td class="spec-label">${s.label}</td>
      <td class="spec-value">${s.value}</td>
    </tr>
  `).join('');

  // Tabs: Installation
  document.getElementById('tab-installation').innerHTML = p.installation;

  // Features
  const featuresGrid = document.getElementById('product-features');
  featuresGrid.innerHTML = p.features.map(f => `
    <div class="pf-card reveal">
      <div class="pf-icon">${getIcon(f.icon)}</div>
      <div class="pf-title">${f.title}</div>
      <p class="pf-desc">${f.desc}</p>
    </div>
  `).join('');

  // Related products
  const related = getProductsByIds(p.relatedProducts);
  const relatedWrap = document.getElementById('related-products');
  relatedWrap.innerHTML = related.map(r => `
    <a href="product.html?id=${r.id}" class="related-card reveal">
      <div class="related-img-wrap">
        ${r.image
          ? `<img src="${r.image}" alt="${r.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
             <div class="related-img-placeholder" style="background:${r.imageFallbackGradient}; display:none;"></div>`
          : `<div class="related-img-placeholder" style="background:${r.imageFallbackGradient};"></div>`
        }
      </div>
      <div class="related-info">
        <div class="related-category">${r.category}</div>
        <div class="related-name">${r.name}</div>
        <div class="related-arrow">→</div>
      </div>
    </a>
  `).join('');

  // WhatsApp links
  const waMsg = encodeURIComponent(`Halo PlafonPVC, saya ingin bertanya mengenai produk: ${p.name}`);
  document.querySelectorAll('[data-wa-link]').forEach(el => {
    el.href = `https://wa.me/6281234567890?text=${waMsg}`;
  });
}

/* ── Gallery ────────────────────────────────────────────────── */
function initGallery(p) { /* thumbs already set up in renderProduct */ }

function switchGalleryImage(src, alt, btn) {
  const mainImg = document.getElementById('product-main-img');
  const mainPlaceholder = document.getElementById('product-main-placeholder');
  mainImg.src = src;
  mainImg.alt = alt;
  mainImg.style.display = 'block';
  mainPlaceholder.style.display = 'none';
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
}

/* ── Tabs ───────────────────────────────────────────────────── */
function initTabs() {
  document.querySelectorAll('.pd-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.pd-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.pd-tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('panel-' + target).classList.add('active');
    });
  });
}

/* ── Not Found ──────────────────────────────────────────────── */
function showNotFound() {
  document.getElementById('product-page').style.display = 'none';
  document.getElementById('product-not-found').style.display = 'flex';
  document.title = 'Produk Tidak Ditemukan — PlafonPVC';
}

/* ── Reveal Animation ───────────────────────────────────────── */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ── Navbar Scroll ──────────────────────────────────────────── */
function initNavbar() {
  // Not needed on product page, handled by product.css #header override
}

/* ── Mobile Nav ─────────────────────────────────────────────── */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}
