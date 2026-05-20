/* =============================================
   CUSTOM BALLOON ARRANGEMENT — MAIN JS v2
   ============================================= */

const WA_NUMBER = '6289797977669'; // ← GANTI nomor WA toko

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileNav();
  initFloatingForm();
  initScrollReveal();
  initFAQ();
  initGalleryTabs();
  initTestiSlider();
  initSidebarFilter();
  initProductSearch();
  initPriceRange();
  initSubcatTabs();
  initDateMin();
  initSmoothScroll();
});

/* ── NAVBAR ── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── MOBILE NAV ── */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('click', e => {
    if (mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !hamburger.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ── FLOATING FORM ── */
function initFloatingForm() {
  const trigger  = document.querySelector('.float-trigger');
  const panel    = document.querySelector('.float-form-panel');
  const closeBtn = document.querySelector('.ffp-close');
  if (!trigger || !panel) return;

  trigger.addEventListener('click', () => panel.classList.toggle('open'));
  closeBtn?.addEventListener('click', () => panel.classList.remove('open'));

  document.addEventListener('click', e => {
    if (panel.classList.contains('open') &&
        !panel.contains(e.target) &&
        !trigger.contains(e.target)) {
      panel.classList.remove('open');
    }
  });

  const qtyInput   = document.getElementById('ffp-qty');
  const priceInput = document.getElementById('ffp-price');
  const totalEl    = document.getElementById('ffp-total-val');

  const recalc = () => {
    if (!totalEl) return;
    const qty   = parseFloat(qtyInput?.value) || 1;
    const price = parseFloat(priceInput?.value) || 0;
    totalEl.textContent = price === 0
      ? 'Konsultasi'
      : 'Rp ' + (qty * price).toLocaleString('id-ID');
  };

  qtyInput?.addEventListener('input', recalc);
  recalc();

  document.getElementById('ffp-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const fd    = new FormData(e.target);
    const d     = Object.fromEntries(fd.entries());
    const qty   = d.qty || '1';
    const price = parseFloat(priceInput?.value) || 0;
    const total = price > 0
      ? 'Rp ' + (parseFloat(qty) * price).toLocaleString('id-ID')
      : 'Konsultasi';

    const msg = `Halo, saya ingin order:\n\n📦 *Form Order*\nKode & Nama Produk : ${d.kode || '-'}\nVariant / Warna    : ${d.variant || '-'}\nQty                : ${qty}\n\n👤 *Data Pemesan*\nNama               : ${d.nama || '-'}\nAcara              : ${d.acara || '-'}\nTanggal Pengiriman : ${d.tanggal || '-'}\nCatatan            : ${d.catatan || '-'}\n\n💰 Total Estimasi  : ${total}\n\nMohon konfirmasi. Terima kasih! 🎈`;
    openWA(msg);
  });
}

/* ── SCROLL REVEAL ── */
function initScrollReveal() {
  if (!window.IntersectionObserver) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 70);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
}

/* ── FAQ ── */
function initFAQ() {
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ── GALLERY TABS ── */
function initGalleryTabs() {
  document.querySelectorAll('.gallery-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.gallery-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter || 'all';
      document.querySelectorAll('.gallery-item').forEach(item => {
        item.style.display = filter === 'all' || item.dataset.cat === filter ? '' : 'none';
      });
    });
  });
}

/* ── TESTIMONIAL SLIDER ── */
function initTestiSlider() {
  const wrap = document.querySelector('.testi-slider-wrap');
  if (!wrap) return;
  const track = wrap.querySelector('.testi-track');
  const cards = wrap.querySelectorAll('.testi-card');
  if (!track || !cards.length) return;

  let idx = 0;
  const getPerView = () => window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;

  const render = () => {
    const pv  = getPerView();
    const max = Math.max(0, cards.length - pv);
    idx = Math.max(0, Math.min(idx, max));
    const w = cards[0]?.offsetWidth || 0;
    track.style.transform = `translateX(-${idx * (w + 24)}px)`;
  };

  const go = dir => {
    const pv  = getPerView();
    const max = Math.max(0, cards.length - pv);
    idx += dir;
    if (idx > max) idx = 0;
    if (idx < 0)   idx = max;
    render();
  };

  wrap.querySelector('.testi-prev')?.addEventListener('click', () => go(-1));
  wrap.querySelector('.testi-next')?.addEventListener('click', () => go(1));

  let auto = setInterval(() => go(1), 4500);
  wrap.addEventListener('mouseenter', () => clearInterval(auto));
  wrap.addEventListener('mouseleave', () => { auto = setInterval(() => go(1), 4500); });

  let sx = 0;
  wrap.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  wrap.addEventListener('touchend',   e => {
    const diff = sx - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) go(diff > 0 ? 1 : -1);
  }, { passive: true });

  window.addEventListener('resize', render, { passive: true });
  render();
}

/* ── SIDEBAR FILTER ── */
function initSidebarFilter() {
  document.querySelectorAll('.filter-chips .chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const group   = chip.closest('.filter-chips');
      const isMulti = group?.dataset.multi === 'true';
      if (!isMulti) group?.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.toggle('active');
      applyFilters();
    });
  });

  document.getElementById('filter-toggle')?.addEventListener('click', () => {
    document.querySelector('.sidebar')?.classList.toggle('open');
  });

  document.querySelector('.sidebar-reset-btn')?.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    const pr = document.getElementById('price-range');
    if (pr) { pr.value = pr.max; updatePriceLabel(pr); }
    document.querySelectorAll('.product-card').forEach(c => c.style.display = '');
    updateResultCount();
  });
}

function applyFilters() {
  const activeOcc = [...document.querySelectorAll('.chip-occasion.active')]
    .map(c => c.dataset.val).filter(v => v && v !== 'all');

  const pr       = document.getElementById('price-range');
  const maxPrice = pr ? parseInt(pr.value) * 1000 : Infinity;

  let visible = 0;
  document.querySelectorAll('.product-card').forEach(card => {
    const price  = parseInt(card.dataset.price || '999999999');
    const occ    = card.dataset.occasion || '';
    const show   = price <= maxPrice && (activeOcc.length === 0 || activeOcc.includes(occ));
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  updateResultCount(visible);
  toggleNoResults(visible === 0);
}

function updateResultCount(count) {
  const el = document.getElementById('result-count');
  if (!el) return;
  if (count === undefined) {
    count = [...document.querySelectorAll('.product-card')].filter(c => c.style.display !== 'none').length;
  }
  el.textContent = count;
}

function toggleNoResults(show) {
  document.querySelector('.no-results')?.classList.toggle('visible', show);
}

/* ── PRODUCT SEARCH ── */
function initProductSearch() {
  const input = document.getElementById('product-search');
  if (!input) return;

  let timer;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const q = input.value.toLowerCase().trim();
      let count = 0;
      document.querySelectorAll('.product-card').forEach(card => {
        const name = (card.querySelector('.card-name')?.textContent || '').toLowerCase();
        const code = (card.querySelector('.card-code')?.textContent || '').toLowerCase();
        const show = !q || name.includes(q) || code.includes(q);
        card.style.display = show ? '' : 'none';
        if (show) count++;
      });
      updateResultCount(count);
      toggleNoResults(count === 0 && q !== '');
    }, 250);
  });
}

/* ── PRICE RANGE ── */
function initPriceRange() {
  const pr = document.getElementById('price-range');
  if (!pr) return;
  pr.addEventListener('input', () => { updatePriceLabel(pr); applyFilters(); });
  updatePriceLabel(pr);
}

function updatePriceLabel(input) {
  const label = document.getElementById('price-label');
  if (!label) return;
  const val = parseInt(input.value);
  label.textContent = val >= parseInt(input.max)
    ? 'Semua'
    : 'Rp ' + (val * 1000).toLocaleString('id-ID');
}

/* ── SUBCAT TABS ── */
function initSubcatTabs() {
  document.querySelectorAll('.subcat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.subcat-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const sub = tab.dataset.subcat || 'all';
      let count = 0;
      document.querySelectorAll('.product-card').forEach(card => {
        const match = sub === 'all' || card.dataset.subcat === sub;
        card.style.display = match ? '' : 'none';
        if (match) count++;
      });
      updateResultCount(count);
      toggleNoResults(count === 0);
    });
  });
}

/* ── DATE MIN ── */
function initDateMin() {
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type=date]').forEach(i => { i.min = today; });
}

/* ── SMOOTH SCROLL ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id     = a.getAttribute('href');
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 88, behavior: 'smooth' });
      }
    });
  });
}

/* ── WHATSAPP ── */
function openWA(message) {
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
}

/* ── TOAST ── */
function showToast(msg, type = 'default', duration = 3000) {
  let toast = document.querySelector('.toast');
  if (!toast) { toast = document.createElement('div'); toast.className = 'toast'; document.body.appendChild(toast); }
  const colors = { success: '#10B981', error: '#EF4444', default: '#1A1A2E' };
  toast.textContent = msg;
  toast.style.background = colors[type] || colors.default;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ── GLOBALS ── */
window.openWA        = openWA;
window.showToast     = showToast;
window.WA_NUMBER     = WA_NUMBER;
window.applyFilters  = applyFilters;
window.updateResultCount = updateResultCount;
