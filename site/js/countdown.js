/**
 * Live IST Countdown & Lifecycle State Machine (Milestone 3C)
 * Anchored exclusively to WEDDING_EVENT.event ISO timestamps with explicit
 * timezone offset (+05:30 / Asia/Kolkata). Never hardcodes dates.
 */

const ISO_WITH_TZ_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

let timerPreviewMode = 'live';
let countdownIntervalId = null;
let activeEventConfig = null;
let nowProvider = () => Date.now();

export function parseIsoInstant(isoString) {
  if (typeof isoString !== 'string') return null;
  const trimmed = isoString.trim();
  if (!ISO_WITH_TZ_REGEX.test(trimmed)) return null;
  const ms = Date.parse(trimmed);
  return Number.isFinite(ms) ? ms : null;
}

export function computeCountdownState(eventConfig, mode = 'live', nowMs = Date.now()) {
  const ev = eventConfig?.event || {};
  const coupleShort = eventConfig?.couple?.combinedShort || 'the couple';
  const venueName = ev.venueName || eventConfig?.venue?.name || 'the venue';
  const city = ev.cityShort || '';
  const ceremonyTitle = ev.ceremonyTitle || 'Wedding Ceremony';
  const timeRange = ev.timeRangeDisplay || '';
  const tzLabel = ev.timeZoneLabel || 'IST';
  const compactDate = ev.compactDate || '';

  const ongoingMessage = `The ${ceremonyTitle} Is Currently Underway at ${venueName}${city ? `, ${city}` : ''} (${timeRange} ${tzLabel}).`;
  const completedMessage = `Thank You for Celebrating With ${coupleShort} on ${compactDate}.`;

  if (mode === 'ongoing') {
    return {
      status: 'ongoing',
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      bannerText: ongoingMessage
    };
  }

  if (mode === 'completed') {
    return {
      status: 'completed',
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      bannerText: completedMessage
    };
  }

  const startMs = parseIsoInstant(ev.isoStart);
  const endMs = parseIsoInstant(ev.isoEnd);

  if (startMs === null) {
    return {
      status: 'unconfigured',
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      bannerText: ''
    };
  }

  if (nowMs < startMs) {
    const diff = Math.max(0, startMs - nowMs);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
      status: 'upcoming',
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
      bannerText: ''
    };
  }

  if (endMs !== null && nowMs <= endMs) {
    return {
      status: 'ongoing',
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      bannerText: ongoingMessage
    };
  }

  return {
    status: 'completed',
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
    bannerText: completedMessage
  };
}

export function updateCountdownDisplay() {
  const gridEl = document.getElementById('countdown-grid-container');
  const bannerEl = document.getElementById('countdown-lifecycle-banner');
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  if (!gridEl || !bannerEl || !daysEl || !hoursEl || !minsEl || !secsEl) return;

  const state = computeCountdownState(activeEventConfig, timerPreviewMode, nowProvider());

  daysEl.textContent = state.days;
  hoursEl.textContent = state.hours;
  minsEl.textContent = state.minutes;
  secsEl.textContent = state.seconds;

  if (state.status === 'upcoming' || state.status === 'unconfigured') {
    gridEl.style.display = 'grid';
    bannerEl.classList.remove('active');
    bannerEl.textContent = '';
  } else {
    gridEl.style.display = 'none';
    bannerEl.textContent = state.bannerText;
    bannerEl.classList.add('active');
  }
}

export function setTimerPreviewMode(mode) {
  if (!['live', 'ongoing', 'completed'].includes(mode)) return;
  timerPreviewMode = mode;

  document.querySelectorAll('[data-timer-mode]').forEach((btn) => {
    const isActive = btn.getAttribute('data-timer-mode') === mode;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  updateCountdownDisplay();
}

export function cleanupCountdown() {
  if (countdownIntervalId !== null) {
    window.clearInterval(countdownIntervalId);
    countdownIntervalId = null;
  }
}

export function initCountdown(eventConfig, { getNow } = {}) {
  cleanupCountdown();
  activeEventConfig = eventConfig;
  nowProvider = typeof getNow === 'function' ? getNow : () => Date.now();
  timerPreviewMode = 'live';

  document.querySelectorAll('[data-timer-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTimerPreviewMode(btn.getAttribute('data-timer-mode'));
    });
  });

  updateCountdownDisplay();
  countdownIntervalId = window.setInterval(updateCountdownDisplay, 1000);
  window.addEventListener('pagehide', cleanupCountdown, { once: true });
}
