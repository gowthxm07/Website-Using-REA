/**
 * Motion Choreography & Three-Stage Opening Sequence (Milestone 3D)
 * Orchestrates:
 *   Stage 1: Monogram conic-gradient sweep (#kv-intro)
 *   Stage 2: Optional alpha-channel walking film (#kv-film) with error/skip fallback
 *   Stage 3: Main invitation reveal + Lenis smooth scroll + GSAP ScrollTrigger + 3D tilt
 */

let lenisInstance = null;
let tickerCallback = null;
let gsapMatchMedia = null;
let revealObserver = null;
let closingMarkObserver = null;

export function getLenisInstance() {
  return lenisInstance;
}

export function refreshScrollTriggers() {
  if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === 'function') {
    window.ScrollTrigger.refresh();
  }
}

/* --------------------------------------------------------------------------
   1. Split Heading Words Safely (No HTML injection)
   -------------------------------------------------------------------------- */
function splitHeadingsForMotion() {
  const headings = document.querySelectorAll('.editorial-heading, .announcement-display-quote');
  headings.forEach((heading) => {
    if (heading.getAttribute('data-split-ready') === 'true') return;
    const rawText = (heading.textContent || '').trim();
    if (!rawText) return;

    heading.setAttribute('data-split-ready', 'true');
    heading.setAttribute('aria-label', rawText);

    const words = rawText.split(/\s+/);
    const frag = document.createDocumentFragment();
    words.forEach((word, idx) => {
      if (idx > 0) frag.appendChild(document.createTextNode(' '));
      const wrap = document.createElement('span');
      wrap.className = 'word-mask-wrap';
      wrap.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'word-mask-inner';
      inner.textContent = word;

      wrap.appendChild(inner);
      frag.appendChild(wrap);
    });

    heading.textContent = '';
    heading.appendChild(frag);
  });
}

/* --------------------------------------------------------------------------
   2. Interactive 3D Perspective Card Tilt (Desktop Non-Touch Only)
   -------------------------------------------------------------------------- */
function initInteractive3DTilt(isTouchMobile, prefersReducedMotion) {
  if (isTouchMobile || prefersReducedMotion) return;
  const tiltSelectors = [
    '.hero-arch-wrapper',
    '.couple-main-portrait-card',
    '.detail-layer-card',
    '.family-pillar-card',
    '.venue-info-card',
    '.venue-schematic-card'
  ];

  const cards = document.querySelectorAll(tiltSelectors.join(','));
  cards.forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';
    card.classList.add('tilt-card-3d');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-relY * 5.5).toFixed(2);
      const rotateY = (relX * 5.5).toFixed(2);
      card.style.transform = `perspective(960px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(2px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(960px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    });
  });
}

/* --------------------------------------------------------------------------
   3. Three-Stage Opening Choreography (Monogram -> Film -> Main Reveal)
   -------------------------------------------------------------------------- */
function attachFilmSources(video, introFilmConfig) {
  if (!video || !introFilmConfig) return null;
  video.textContent = '';

  if (introFilmConfig.ariaLabel) {
    video.setAttribute('aria-label', introFilmConfig.ariaLabel);
  }
  if (introFilmConfig.width) video.width = introFilmConfig.width;
  if (introFilmConfig.height) video.height = introFilmConfig.height;

  const sources = [];
  // Order: optional HEVC alpha MOV (Safari), VP9 alpha WebM (Chromium/Firefox), H.264 MP4 fallback
  if (introFilmConfig.movSrc) {
    const mov = document.createElement('source');
    mov.src = introFilmConfig.movSrc;
    mov.type = 'video/quicktime; codecs="hvc1"';
    video.appendChild(mov);
    sources.push(mov);
  }
  if (introFilmConfig.webmSrc) {
    const webm = document.createElement('source');
    webm.src = introFilmConfig.webmSrc;
    webm.type = 'video/webm';
    video.appendChild(webm);
    sources.push(webm);
  }
  if (introFilmConfig.mp4Src) {
    const mp4 = document.createElement('source');
    mp4.src = introFilmConfig.mp4Src;
    mp4.type = 'video/mp4';
    video.appendChild(mp4);
    sources.push(mp4);
  }

  return sources.length ? sources[sources.length - 1] : null;
}

export function initMonogramIntro(eventConfig) {
  const root = document.documentElement;
  const heroMark = document.querySelector('.hero-monogram');
  const closingMark = document.querySelector('.closing-monogram');
  const overlay = document.getElementById('kv-intro');
  const film = document.getElementById('kv-film');
  const video = document.getElementById('kv-film-video');
  const skipBtn = document.getElementById('kv-film-skip');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const introFilmConfig = eventConfig?.assets?.introFilm;

  if (!root.classList.contains('kv-anim') || prefersReducedMotion) {
    root.classList.remove('kv-anim', 'kv-intro', 'kv-revealing');
    root.style.overflow = '';
    if (overlay) overlay.remove();
    if (film) film.remove();
    if (heroMark) heroMark.classList.add('is-drawing');
    if (closingMark) closingMark.classList.add('is-drawing');
    window.__kvIntroDone = true;
    return;
  }

  let done = false;
  let filmStarted = false;
  let stage1TimerId = null;
  let stage2TimerId = null;

  function onIntroKeydown(e) {
    if (done) return;
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      if (!filmStarted) {
        startFilm();
      } else {
        finishAll();
      }
    }
  }

  function finishAll() {
    if (done) return;
    done = true;

    if (stage1TimerId) window.clearTimeout(stage1TimerId);
    if (stage2TimerId) window.clearTimeout(stage2TimerId);
    window.removeEventListener('keydown', onIntroKeydown);

    if (film) film.classList.add('is-leaving');
    root.classList.add('kv-revealing');
    if (overlay) overlay.classList.add('is-leaving');
    root.style.overflow = '';

    if (heroMark) heroMark.classList.add('is-drawing');
    window.__kvIntroDone = true;

    if (window.__kvOpenTl && typeof window.__kvOpenTl.play === 'function') {
      window.__kvOpenTl.play();
    }

    window.setTimeout(() => {
      root.classList.remove('kv-intro');
      if (overlay) overlay.remove();
      if (film) {
        if (video && typeof video.pause === 'function') video.pause();
        film.remove();
      }
      refreshScrollTriggers();
    }, 1250);
  }

  function startFilm() {
    if (filmStarted || done) return;
    filmStarted = true;
    if (stage1TimerId) window.clearTimeout(stage1TimerId);

    if (overlay) overlay.classList.add('is-leaving');

    const filmEnabled = Boolean(introFilmConfig?.enabled);
    if (!filmEnabled || !film || !video) {
      finishAll();
      return;
    }

    const lastSource = attachFilmSources(video, introFilmConfig);
    if (!lastSource) {
      finishAll();
      return;
    }

    video.preload = 'auto';
    video.addEventListener('ended', finishAll, { once: true });
    video.addEventListener('error', finishAll, { once: true });
    lastSource.addEventListener('error', finishAll, { once: true });

    try {
      video.load();
      const playing = video.play();
      if (playing && typeof playing.catch === 'function') {
        playing.catch(finishAll);
      }
    } catch (err) {
      finishAll();
      return;
    }

    // Safety timeout in case video stalls or fails silently
    stage2TimerId = window.setTimeout(finishAll, 8000);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', finishAll);
  }
  window.addEventListener('keydown', onIntroKeydown);

  // Stage 1: Draw the monogram
  const introMark = overlay ? overlay.querySelector('.kv-monogram') : null;
  root.style.overflow = 'hidden';
  if (overlay && introMark) {
    introMark.classList.add('is-drawing');
    overlay.addEventListener('click', startFilm);
    stage1TimerId = window.setTimeout(startFilm, 2700);
  } else {
    startFilm();
  }
}

/* --------------------------------------------------------------------------
   4. Cleanup Helper (Prevents duplicate tickers / ScrollTrigger leaks)
   -------------------------------------------------------------------------- */
export function cleanupMotion() {
  if (tickerCallback && window.gsap?.ticker) {
    window.gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance && typeof lenisInstance.destroy === 'function') {
    lenisInstance.destroy();
    lenisInstance = null;
  }
  if (gsapMatchMedia && typeof gsapMatchMedia.revert === 'function') {
    gsapMatchMedia.revert();
    gsapMatchMedia = null;
  }
  if (window.ScrollTrigger && typeof window.ScrollTrigger.getAll === 'function') {
    window.ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }
  if (closingMarkObserver) {
    closingMarkObserver.disconnect();
    closingMarkObserver = null;
  }
}

/* --------------------------------------------------------------------------
   5. Lenis + GSAP ScrollTrigger Choreography
   -------------------------------------------------------------------------- */
export function initScrollAndAnimations() {
  cleanupMotion();

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const revealElements = document.querySelectorAll('.reveal-item');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    document.documentElement.classList.add('js-motion-ready');
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (revealObserver) revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -12px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Closing monogram reveal on scroll (safe from cleanupMotion reset)
  const closingMark = document.querySelector('.closing-monogram');
  if (closingMark) {
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      closingMarkObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              closingMark.classList.add('is-drawing');
              if (closingMarkObserver) {
                closingMarkObserver.disconnect();
                closingMarkObserver = null;
              }
            }
          });
        },
        { threshold: 0.35 }
      );
      closingMarkObserver.observe(closingMark);
    } else {
      closingMark.classList.add('is-drawing');
    }
  }

  initInteractive3DTilt(isTouchMobile, prefersReducedMotion);

  if (prefersReducedMotion || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  splitHeadingsForMotion();

  // Snappy desktop Lenis synced cleanly to single GSAP ticker
  if (!isTouchMobile && window.Lenis) {
    try {
      lenisInstance = new window.Lenis({
        lerp: 0.18,
        wheelMultiplier: 1.35,
        touchMultiplier: 1.2,
        smoothWheel: true,
        syncTouch: false
      });
      lenisInstance.on('scroll', ScrollTrigger.update);
      tickerCallback = (time) => {
        if (lenisInstance) lenisInstance.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    } catch (err) {
      lenisInstance = null;
    }
  }

  // Scene 01 Opening Entrance Timeline
  const openTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  if (document.documentElement.classList.contains('kv-intro') && !window.__kvIntroDone) {
    openTl.pause();
    window.__kvOpenTl = openTl;
  }

  openTl.fromTo(
    '.hero-names-lockup .hero-name-primary, .hero-names-lockup .hero-name-amp',
    { y: 22, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.65, stagger: 0.09 },
    0.1
  );
  openTl.fromTo(
    '#hero-photo-mask img',
    { scale: 1.12 },
    { scale: 1, duration: 1.05, ease: 'power2.out' },
    0.08
  );

  // Scene 01 Scroll-Linked Scrub
  gsap.to('#hero-photo-mask img', {
    scale: 1.08,
    yPercent: 5,
    ease: 'none',
    scrollTrigger: {
      trigger: '#scene-opening',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.35
    }
  });

  gsap.to('.hero-kv-floating-seal', {
    rotation: 18,
    y: -18,
    ease: 'none',
    scrollTrigger: {
      trigger: '#scene-opening',
      start: 'top top',
      end: 'bottom top',
      scrub: 0.35
    }
  });

  // Staggered Split-Word Heading Reveals
  document.querySelectorAll('[data-split-ready="true"]').forEach((heading) => {
    const words = heading.querySelectorAll('.word-mask-inner');
    if (!words.length) return;
    gsap.fromTo(
      words,
      { yPercent: 105, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.035,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Ornamental Gold Rules Expansion
  document.querySelectorAll('.ornamental-rule').forEach((rule) => {
    const lines = rule.querySelectorAll('.ornamental-rule-line');
    if (!lines.length) return;
    gsap.fromTo(
      lines,
      { scaleX: 0.15, opacity: 0.3 },
      {
        scaleX: 1,
        opacity: 1,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: rule,
          start: 'top 90%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // Scene 03 Couple Portrait Zoom & Desktop Multi-Layer Parallax
  gsap.fromTo(
    '#couple-primary-img',
    { scale: 1.1 },
    {
      scale: 1.0,
      ease: 'none',
      scrollTrigger: {
        trigger: '#scene-couple',
        start: 'top 85%',
        end: 'center center',
        scrub: 0.35
      }
    }
  );

  gsapMatchMedia = gsap.matchMedia();
  gsapMatchMedia.add('(min-width: 860px)', () => {
    gsap.fromTo(
      '.couple-main-portrait-card',
      { y: 20 },
      {
        y: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: '#scene-couple',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.35
        }
      }
    );
    gsap.fromTo(
      '#parallax-detail-card',
      { y: 38 },
      {
        y: -34,
        ease: 'none',
        scrollTrigger: {
          trigger: '#scene-couple',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.35
        }
      }
    );
  });

  // Scene 05 Sculptural Date & Countdown Entrance
  gsap.fromTo(
    '.date-sculptural-14',
    { scale: 0.86, opacity: 0.2 },
    {
      scale: 1,
      opacity: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#scene-datetime',
        start: 'top 82%',
        end: 'center 52%',
        scrub: 0.35
      }
    }
  );

  gsap.fromTo(
    '.countdown-unit-card',
    { y: 20, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.5,
      stagger: 0.06,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#countdown-grid-container',
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    }
  );

  // Scene 06 Route Schematic Scroll-Synchronized Path Draw
  document.querySelectorAll('.schematic-map-canvas path[stroke="#D9B5A8"]').forEach((road) => {
    try {
      const rLen = road.getTotalLength ? road.getTotalLength() : 380;
      road.style.strokeDasharray = String(rLen);
      road.style.strokeDashoffset = String(rLen);
      gsap.to(road, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#scene-venue',
          start: 'top 80%',
          end: 'center 55%',
          scrub: 0.4
        }
      });
    } catch (err) {
      // Non-critical if SVG path measurement unsupported
    }
  });

  // Scene 07 Family Pillars Stagger
  gsap.fromTo(
    '.family-pillar-card',
    { y: 24, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.55,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#scene-family',
        start: 'top 82%',
        toggleActions: 'play none none none'
      }
    }
  );

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshScrollTriggers);
  }
  window.addEventListener('pagehide', cleanupMotion, { once: true });
}
