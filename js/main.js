/* ══════════════════════════════════════════
   MAIN.JS — Navigation, Themes & Interactions
   10 Meses Contigo ♡
══════════════════════════════════════════ */

'use strict';

// ── ELEMENTS ──────────────────────────────
const nav        = document.getElementById('nav');
const navLogo    = document.querySelector('.nav-logo');
const navLinks   = document.querySelectorAll('.nav-link');
const navLinkList = document.querySelector('.nav-links');
const navToggle  = document.getElementById('navToggle');
const pages      = document.querySelectorAll('.page');
const body       = document.body;

// ── THEME CONFIG (each page controls its own nav feel) ────
const themes = {
  home: {
    navBg:     'rgba(255, 182, 210, 0.22)',
    navBorder: 'rgba(255, 180, 210, 0.30)',
    linkColor: 'rgba(120, 40, 65, 0.80)',
    linkActive: '#b83060',
    logoColor:  '#e06080',
    logoGlow:   'rgba(224, 96, 128, 0.60)',
  },
  memories: {
    navBg:     'rgba(8, 18, 10, 0.72)',
    navBorder: 'rgba(45, 106, 79, 0.30)',
    linkColor: 'rgba(180, 210, 190, 0.70)',
    linkActive: '#74c69d',
    logoColor:  '#74c69d',
    logoGlow:   'rgba(116, 198, 157, 0.70)',
  },
  gallery: {
    navBg:     'rgba(12, 3, 3, 0.72)',
    navBorder: 'rgba(201, 0, 12, 0.25)',
    linkColor: 'rgba(245, 225, 220, 0.70)',
    linkActive: '#ff4d5a',
    logoColor:  '#c9000c',
    logoGlow:   'rgba(201, 0, 12, 0.70)',
  },
  message: {
    navBg:     'rgba(10, 8, 2, 0.78)',
    navBorder: 'rgba(180, 140, 40, 0.22)',
    linkColor: 'rgba(220, 190, 120, 0.65)',
    linkActive: '#D4AF37',
    logoColor:  '#D4AF37',
    logoGlow:   'rgba(212, 175, 55, 0.55)',
  },
  reasons: {
    navBg:     'rgba(255, 240, 248, 0.30)',
    navBorder: 'rgba(255, 182, 210, 0.35)',
    linkColor: 'rgba(140, 50, 80, 0.75)',
    linkActive: '#c9485b',
    logoColor:  '#e06080',
    logoGlow:   'rgba(224, 96, 128, 0.50)',
  },
};

// ── APPLY NAV THEME ───────────────────────
function applyTheme(pageName) {
  const t = themes[pageName];
  if (!t) return;

  nav.style.background   = t.navBg;
  nav.style.borderBottom = `1px solid ${t.navBorder}`;
  navLogo.style.color      = t.logoColor;
  navLogo.style.textShadow = `0 0 20px ${t.logoGlow}`;

  navLinks.forEach(link => {
    link.style.color = link.dataset.page === pageName
      ? t.linkActive
      : t.linkColor;
  });
}

// ── PAGE SWITCH ───────────────────────────
function switchPage(pageName) {
  // 1. Hide all pages
  pages.forEach(p => p.classList.remove('active'));

  // 2. Update nav link states
  navLinks.forEach(l => l.classList.remove('active'));

  // 3. Swap body theme class
  body.className = body.className
    .replace(/theme-\w+/g, '')
    .trim();
  body.classList.add(`theme-${pageName}`);

  // 4. Show target page (rAF so CSS transition fires)
  requestAnimationFrame(() => {
    const target = document.getElementById(`page-${pageName}`);
    if (target) {
      target.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // 5. Mark active link
  const activeLink = document.querySelector(
    `.nav-link[data-page="${pageName}"]`
  );
  if (activeLink) activeLink.classList.add('active');

  // 6. Update nav colors
  applyTheme(pageName);

  // 7. Close mobile menu
  navLinkList.classList.remove('open');

  // 8. Stagger child items for animation
  staggerPageItems(pageName);
}

// ── STAGGER ANIMATIONS ────────────────────
function staggerPageItems(pageName) {
  const selectors = {
    home:     '.home-card',
    memories: '.memory-card',
    gallery:  '.gal-item',
    reasons:  '.reason-item',
    message:  '.msg-paper',
  };
  const sel = selectors[pageName];
  if (!sel) return;

  const items = document.querySelectorAll(sel);
  items.forEach((item, i) => {
    item.style.opacity   = '0';
    item.style.transform = 'translateY(18px)';
    item.style.transition = 'none';

    setTimeout(() => {
      item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      item.style.opacity    = '';
      item.style.transform  = '';
    }, 120 + i * 90);
  });
}

// ── NAV LINK CLICKS ───────────────────────
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    switchPage(link.dataset.page);
  });
});

// ── HOME CARD CLICKS ──────────────────────
document.querySelectorAll('.home-card[data-nav]').forEach(card => {
  card.addEventListener('click', () => switchPage(card.dataset.nav));
});

// ── MOBILE TOGGLE ─────────────────────────
navToggle.addEventListener('click', () => {
  navLinkList.classList.toggle('open');
});

// Close menu when clicking outside
document.addEventListener('click', e => {
  if (!nav.contains(e.target)) {
    navLinkList.classList.remove('open');
  }
});

// ── PARALLAX ON MOUSE MOVE ────────────────
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth  - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;

  document.querySelectorAll('.deco').forEach((el, i) => {
    const factor = ((i % 3) + 1) * 0.35;
    el.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

// ── HEART CURSOR TRAIL (home only) ────────
let lastTrailTime = 0;

document.addEventListener('mousemove', e => {
  const active = document.querySelector('.page.active');
  if (!active || active.id !== 'page-home') return;

  const now = Date.now();
  if (now - lastTrailTime < 65) return;
  lastTrailTime = now;

  const heart = document.createElement('span');
  heart.textContent = '♡';
  Object.assign(heart.style, {
    position:      'fixed',
    left:          `${e.clientX}px`,
    top:           `${e.clientY}px`,
    pointerEvents: 'none',
    zIndex:        '9999',
    fontSize:      '0.72rem',
    color:         'rgba(255, 130, 160, 0.75)',
    transform:     'translate(-50%, -50%)',
    transition:    'opacity 0.65s ease, transform 0.65s ease',
    willChange:    'opacity, transform',
  });

  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      heart.style.opacity   = '0';
      heart.style.transform = 'translate(-50%, -220%) scale(0.4)';
    });
  });

  setTimeout(() => heart.remove(), 700);
});

// ── GALLERY: CLICK TO UPLOAD + DRAG & DROP ───────────────
function loadImageIntoItem(file, item) {
  if (!file || !file.type.startsWith('image/')) return;

  const caption = item.querySelector('.gal-caption')?.textContent || '';

  const reader = new FileReader();
  reader.onload = ev => {
    item.innerHTML = `
      <img
        src="${ev.target.result}"
        alt="Recuerdo"
        style="width:100%;height:100%;object-fit:cover;display:block;border-radius:12px;cursor:pointer;"
        title="Clic para cambiar la foto"
      >
      <div class="gal-caption">${caption}</div>
    `;

    // Allow clicking the placed image to replace it
    const img = item.querySelector('img');
    img.addEventListener('click', () => triggerFileInput(item));
  };
  reader.readAsDataURL(file);
}

function triggerFileInput(item) {
  // Create a temporary hidden file input
  const input = document.createElement('input');
  input.type   = 'file';
  input.accept = 'image/*';
  input.style.display = 'none';

  input.addEventListener('change', () => {
    if (input.files[0]) loadImageIntoItem(input.files[0], item);
    input.remove();
  });

  document.body.appendChild(input);
  input.click();
}

document.querySelectorAll('.gal-placeholder').forEach(ph => {
  const item = ph.closest('.gal-item');

  // ── Click to upload ──
  ph.style.cursor = 'pointer';
  ph.addEventListener('click', () => triggerFileInput(item));

  // ── Drag & drop ──
  ph.addEventListener('dragover', e => {
    e.preventDefault();
    ph.style.borderColor = 'rgba(201, 0, 12, 0.7)';
    ph.style.background  = 'rgba(60, 10, 10, 0.9)';
  });

  ph.addEventListener('dragleave', () => {
    ph.style.borderColor = '';
    ph.style.background  = '';
  });

  ph.addEventListener('drop', e => {
    e.preventDefault();
    ph.style.borderColor = '';
    ph.style.background  = '';
    loadImageIntoItem(e.dataTransfer.files[0], item);
  });
});

// ── SCROLL REVEAL ─────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity   = '';
      entry.target.style.transform = '';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Observe scrollable items initially
document.querySelectorAll(
  '.memory-card, .reason-item, .gal-item'
).forEach(el => revealObserver.observe(el));

// ── INIT ──────────────────────────────────
applyTheme('home');
staggerPageItems('home');

console.log('💕 10 Meses Contigo — forever just beginning.');