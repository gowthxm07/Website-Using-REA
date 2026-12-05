/**
 * UI Interactions Controller (Milestone 3C)
 * Handles toast notifications, clipboard copy with fallback, Google Maps guard,
 * Scene 02 Tamil script accordion, Scene 03 3-tab crop switcher,
 * portrait lightbox modal with focus trapping & scroll lock, and ?to= guest banner.
 */

import { applyImageWithFallback } from './hydrate.js';

let toastTimeoutId = null;
let isLightboxVisible = false;
let lastFocusedBeforeLightbox = null;
let mobileDrawerOpenChecker = () => false;
let activeEventConfig = null;

function isPrimaryPortraitConfigured(eventConfig) {
  const src = eventConfig?.assets?.couplePrimaryPortrait?.src;
  return Boolean(typeof src === 'string' && src.trim());
}

export function syncBodyScrollLock() {
  const shouldLock = isLightboxVisible || Boolean(mobileDrawerOpenChecker());
  document.body.style.overflow = shouldLock ? 'hidden' : '';
}

/* --------------------------------------------------------------------------
   1. Toast Notification Helper
   -------------------------------------------------------------------------- */
export function showToast(message) {
  const toastEl = document.getElementById('luxury-toast');
  const textEl = document.getElementById('luxury-toast-text');
  if (!toastEl || !textEl) return;

  textEl.textContent = message;
  toastEl.classList.add('show');

  if (toastTimeoutId) window.clearTimeout(toastTimeoutId);
  toastTimeoutId = window.setTimeout(() => {
    toastEl.classList.remove('show');
  }, 4200);
}

export function hideToast() {
  const toastEl = document.getElementById('luxury-toast');
  if (toastEl) toastEl.classList.remove('show');
  if (toastTimeoutId) {
    window.clearTimeout(toastTimeoutId);
    toastTimeoutId = null;
  }
}

/* --------------------------------------------------------------------------
   2. Clipboard Helper with Legacy Fallback
   -------------------------------------------------------------------------- */
function fallbackCopy(text, successMessage) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  ta.style.pointerEvents = 'none';
  document.body.appendChild(ta);
  ta.select();
  try {
    const ok = document.execCommand('copy');
    if (ok) {
      showToast(successMessage || 'Copied to clipboard.');
    } else {
      showToast('Unable to copy automatically. Please copy the address manually.');
    }
  } catch (err) {
    showToast('Unable to copy automatically. Please copy the address manually.');
  } finally {
    document.body.removeChild(ta);
  }
}

export function copyTextToClipboard(text, successMessage) {
  if (!text || typeof text !== 'string' || !text.trim() || text.trim().startsWith('[TBD:')) {
    showToast('Venue address is not yet configured.');
    return;
  }

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showToast(successMessage || 'Copied to clipboard.');
      })
      .catch(() => {
        fallbackCopy(text, successMessage);
      });
  } else {
    fallbackCopy(text, successMessage);
  }
}

/* --------------------------------------------------------------------------
   3. Personalized Guest Greeting (?to= / ?guest=)
   -------------------------------------------------------------------------- */
function sanitizeGuestName(rawValue) {
  if (typeof rawValue !== 'string') return '';
  // Strip ASCII control characters and collapse excess whitespace
  const cleaned = rawValue.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return '';
  return cleaned.slice(0, 100);
}

export function renderGuestBanner(rawGuestName) {
  const banner = document.getElementById('guest-personal-banner');
  const nameNode = document.getElementById('guest-banner-name');
  if (!banner || !nameNode) return;

  if (activeEventConfig?.features?.guestGreetingEnabled === false) {
    banner.classList.remove('visible');
    banner.hidden = true;
    return;
  }

  const safeName = sanitizeGuestName(rawGuestName);
  if (safeName) {
    nameNode.textContent = safeName;
    banner.classList.add('visible');
    banner.hidden = false;
  } else {
    nameNode.textContent = '';
    banner.classList.remove('visible');
    banner.hidden = true;
  }
}

function initGuestGreetingFromUrl(eventConfig) {
  if (eventConfig?.features?.guestGreetingEnabled === false) {
    renderGuestBanner('');
    return;
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get('to') || params.get('guest');
    renderGuestBanner(guest || '');
  } catch (err) {
    renderGuestBanner('');
  }
}

/* --------------------------------------------------------------------------
   4. Scene 02 — Tamil Script Accordion
   -------------------------------------------------------------------------- */
export function toggleScene2Tamil(onLayoutRefresh) {
  const panel = document.getElementById('scene2-tamil-panel');
  const btn = document.getElementById('btn-scene2-tamil');
  if (!panel || !btn) return;

  const isShown = panel.classList.toggle('active');
  btn.classList.toggle('active', isShown);
  btn.setAttribute('aria-expanded', isShown ? 'true' : 'false');
  btn.textContent = isShown
    ? 'Hide Original Tamil Script Summary (தமிழ்)'
    : 'Show Original Tamil Script Summary (தமிழ்)';

  if (typeof onLayoutRefresh === 'function') {
    onLayoutRefresh();
  }
  if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
    window.ScrollTrigger.refresh();
  }
}

/* --------------------------------------------------------------------------
   5. Portrait Lightbox Modal (Supports Couple, Groom & Bride Photographs)
   -------------------------------------------------------------------------- */
function getModalFocusableElements(modal) {
  return Array.from(
    modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
  ).filter((el) => !el.disabled && el.offsetParent !== null);
}

export function openLightboxModal(triggerEl, photoAsset = null) {
  const asset = photoAsset || activeEventConfig?.assets?.couplePrimaryPortrait;
  const hasPhoto = Boolean(typeof asset?.src === 'string' && asset.src.trim());
  if (!hasPhoto) return;

  const modal = document.getElementById('portrait-lightbox-modal');
  if (!modal || isLightboxVisible) return;

  const modalImg = document.getElementById('lightbox-portrait-img') || modal.querySelector('img');
  const titleEl = document.getElementById('lightbox-title');
  if (modalImg) {
    applyImageWithFallback(modalImg, asset, '');
  }
  if (titleEl) {
    titleEl.textContent = asset.lightboxTitle || asset.alt || '';
  }

  lastFocusedBeforeLightbox = triggerEl || document.activeElement;
  isLightboxVisible = true;
  modal.classList.add('open');
  syncBodyScrollLock();

  const closeBtn = document.getElementById('btn-close-lightbox');
  if (closeBtn) {
    closeBtn.focus();
  }
}

export function closeLightboxModal() {
  const modal = document.getElementById('portrait-lightbox-modal');
  if (!modal || !isLightboxVisible) return;

  isLightboxVisible = false;
  modal.classList.remove('open');
  syncBodyScrollLock();

  if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
    lastFocusedBeforeLightbox.focus();
  }
  lastFocusedBeforeLightbox = null;
}

/* --------------------------------------------------------------------------
   7. Venue Google Maps Link Validation
   -------------------------------------------------------------------------- */
export function isValidExternalUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith('[TBD:') || trimmed.startsWith('#')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch (err) {
    return false;
  }
}

function initVenueInteractions(eventConfig) {
  const copyBtn = document.getElementById('btn-copy-venue');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyTextToClipboard(
        eventConfig?.reception?.venueAddress,
        'Reception venue address copied to clipboard.'
      );
    });
  }

  const mapLinks = [
    document.getElementById('link-ceremony-maps'),
    document.getElementById('link-google-maps-directions'),
    document.getElementById('link-google-maps-schematic')
  ].filter(Boolean);

  mapLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (!isValidExternalUrl(href)) {
      link.setAttribute('aria-disabled', 'true');
    } else {
      link.removeAttribute('aria-disabled');
    }

    link.addEventListener('click', (evt) => {
      const currentHref = link.getAttribute('href');
      if (!isValidExternalUrl(currentHref)) {
        evt.preventDefault();
        showToast('Google Maps directions for this venue are not configured yet.');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. Initialization
   -------------------------------------------------------------------------- */
export function initInteractions(eventConfig, { isMobileNavOpenFn, onLayoutRefresh } = {}) {
  activeEventConfig = eventConfig || null;
  if (typeof isMobileNavOpenFn === 'function') {
    mobileDrawerOpenChecker = isMobileNavOpenFn;
  }

  initGuestGreetingFromUrl(eventConfig);
  initVenueInteractions(eventConfig);

  // Toast dismiss
  const hideToastBtn = document.getElementById('btn-hide-toast');
  if (hideToastBtn) {
    hideToastBtn.addEventListener('click', hideToast);
  }

  // Tamil script accordion
  const tamilBtn = document.getElementById('btn-scene2-tamil');
  if (tamilBtn) {
    tamilBtn.addEventListener('click', () => toggleScene2Tamil(onLayoutRefresh));
  }

  // Portrait lightbox triggers & modal handlers for Couple, Groom & Bride portraits
  const inspectBtn = document.getElementById('btn-inspect-portrait');
  const primaryImg = document.getElementById('couple-primary-img');
  const groomSlot = document.getElementById('groom-portrait-slot');
  const brideSlot = document.getElementById('bride-portrait-slot');
  const closeLightboxBtn = document.getElementById('btn-close-lightbox');
  const lightboxModal = document.getElementById('portrait-lightbox-modal');
  const portraitAvailable = isPrimaryPortraitConfigured(eventConfig);

  function bindPortraitTrigger(el, asset, focusTarget = el) {
    if (!el || !asset?.src || !asset.src.trim()) return;
    el.addEventListener('click', () => openLightboxModal(focusTarget, asset));
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', (evt) => {
        if (evt.key === 'Enter' || evt.key === ' ') {
          evt.preventDefault();
          openLightboxModal(focusTarget, asset);
        }
      });
    }
  }

  if (inspectBtn && portraitAvailable) {
    bindPortraitTrigger(inspectBtn, eventConfig?.assets?.couplePrimaryPortrait, inspectBtn);
  }
  if (primaryImg) {
    primaryImg.style.cursor = portraitAvailable ? 'pointer' : 'default';
    if (portraitAvailable) {
      bindPortraitTrigger(primaryImg, eventConfig?.assets?.couplePrimaryPortrait, inspectBtn || primaryImg);
    }
  }
  bindPortraitTrigger(groomSlot, eventConfig?.assets?.groomPortrait, groomSlot);
  bindPortraitTrigger(brideSlot, eventConfig?.assets?.bridePortrait, brideSlot);
  if (closeLightboxBtn) {
    closeLightboxBtn.addEventListener('click', closeLightboxModal);
  }
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (evt) => {
      if (evt.target === lightboxModal) {
        closeLightboxModal();
      }
    });

    // Focus trap while lightbox is open
    lightboxModal.addEventListener('keydown', (evt) => {
      if (!isLightboxVisible || evt.key !== 'Tab') return;
      const focusables = getModalFocusableElements(lightboxModal);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (evt.shiftKey && document.activeElement === first) {
        evt.preventDefault();
        last.focus();
      } else if (!evt.shiftKey && document.activeElement === last) {
        evt.preventDefault();
        first.focus();
      }
    });
  }

  window.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape' && isLightboxVisible) {
      closeLightboxModal();
    }
  });
}
