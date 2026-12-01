/**
 * Navigation Controller (Milestone 3C)
 * Handles desktop & mobile drawer navigation, active-section scroll spy,
 * 3px scroll progress bar, smooth anchor scrolling, body scroll locking,
 * focus management, and Escape-key dismissal.
 */

const SECTION_IDS = [
  'scene-opening',
  'scene-message',
  'scene-couple',
  'scene-announcement',
  'scene-datetime',
  'scene-venue',
  'scene-family',
  'scene-closing'
];

const DESKTOP_SPY_IDS = [
  'scene-opening',
  'scene-message',
  'scene-couple',
  'scene-datetime',
  'scene-venue',
  'scene-family',
  'scene-closing'
];

let isDrawerOpen = false;
let scrollTicking = false;
let onScrollLockChange = null;
let lenisGetter = null;

export function isMobileNavOpen() {
  return isDrawerOpen;
}

function setDrawerState(open, { restoreFocus = false } = {}) {
  const drawer = document.getElementById('mobile-nav-drawer');
  const toggleBtn = document.getElementById('btn-mobile-menu');
  if (!drawer || !toggleBtn) return;

  isDrawerOpen = Boolean(open);
  drawer.classList.toggle('open', isDrawerOpen);
  toggleBtn.setAttribute('aria-expanded', isDrawerOpen ? 'true' : 'false');

  if (typeof onScrollLockChange === 'function') {
    onScrollLockChange();
  }

  if (isDrawerOpen) {
    const firstLink = drawer.querySelector('.mobile-nav-link');
    if (firstLink) firstLink.focus();
  } else if (restoreFocus) {
    toggleBtn.focus();
  }
}

export function toggleMobileNav() {
  setDrawerState(!isDrawerOpen, { restoreFocus: isDrawerOpen });
}

export function closeMobileNav(options = {}) {
  if (!isDrawerOpen) return;
  setDrawerState(false, options);
}

export function scrollToSection(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lenis = typeof lenisGetter === 'function' ? lenisGetter() : null;

  if (lenis && typeof lenis.scrollTo === 'function') {
    lenis.scrollTo(target, { offset: -64, duration: prefersReducedMotion ? 0 : 0.65 });
  } else {
    const y = target.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({
      top: Math.max(0, y),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }
}

function updateScrollSpyAndProgress() {
  scrollTicking = false;

  const progressBar = document.getElementById('scroll-progress-bar');
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }

  const threshold = window.innerHeight * 0.42;
  let currentDesktopSection = 'scene-opening';
  for (let i = 0; i < DESKTOP_SPY_IDS.length; i += 1) {
    const el = document.getElementById(DESKTOP_SPY_IDS[i]);
    if (el && el.getBoundingClientRect().top <= threshold) {
      currentDesktopSection = DESKTOP_SPY_IDS[i];
    }
  }

  let currentExactSection = 'scene-opening';
  for (let i = 0; i < SECTION_IDS.length; i += 1) {
    const el = document.getElementById(SECTION_IDS[i]);
    if (el && el.getBoundingClientRect().top <= threshold) {
      currentExactSection = SECTION_IDS[i];
    }
  }

  document.querySelectorAll('.nav-item-link[data-scene-link]').forEach((link) => {
    const isActive = link.getAttribute('data-scene-link') === currentDesktopSection;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  document.querySelectorAll('.mobile-nav-link[data-scene-link]').forEach((link) => {
    const isActive = link.getAttribute('data-scene-link') === currentExactSection;
    link.classList.toggle('active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

export function initNavigation({ onLockStateChange, getLenisInstance } = {}) {
  onScrollLockChange = onLockStateChange || null;
  lenisGetter = getLenisInstance || null;

  const toggleBtn = document.getElementById('btn-mobile-menu');
  const drawer = document.getElementById('mobile-nav-drawer');
  const header = document.querySelector('.site-header');
  const scrollExploreBtn = document.getElementById('btn-scroll-explore');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleMobileNav);
  }

  if (scrollExploreBtn) {
    scrollExploreBtn.addEventListener('click', () => {
      scrollToSection('scene-message');
    });
  }

  // Smooth anchor scrolling for all internal #scene-* links
  document.querySelectorAll('a[href^="#scene-"]').forEach((anchor) => {
    anchor.addEventListener('click', (evt) => {
      const href = anchor.getAttribute('href');
      if (!href || href.length < 2) return;
      const targetId = href.slice(1);
      if (!document.getElementById(targetId)) return;

      evt.preventDefault();
      if (drawer && drawer.contains(anchor)) {
        closeMobileNav({ restoreFocus: false });
      }
      scrollToSection(targetId);
      if (window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', href);
      }
    });
  });

  // Close drawer when clicking outside header
  document.addEventListener('click', (evt) => {
    if (!isDrawerOpen || !header) return;
    if (!header.contains(evt.target)) {
      closeMobileNav({ restoreFocus: false });
    }
  });

  // Close drawer on Escape
  window.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape' && isDrawerOpen) {
      closeMobileNav({ restoreFocus: true });
    }
  });

  // Close mobile drawer automatically if viewport widens to desktop
  const desktopMql = window.matchMedia('(min-width: 900px)');
  if (typeof desktopMql.addEventListener === 'function') {
    desktopMql.addEventListener('change', (e) => {
      if (e.matches && isDrawerOpen) {
        closeMobileNav({ restoreFocus: false });
      }
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollSpyAndProgress);
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  updateScrollSpyAndProgress();
}
