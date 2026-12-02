// attrs: 

    // Single Source of Truth Event Configuration
    const WEDDING_EVENT = {
      groom: 'R. Kavin Kumar',
      groomShort: 'Kavin Kumar',
      bride: 'A. Vinitha',
      brideShort: 'Vinitha',
      title: 'Kavin Kumar & Vinitha — Wedding Reception',
      isoStart: '2026-11-14T18:00:00+05:30',
      isoEnd: '2026-11-14T21:00:00+05:30',
      utcStart: '20261114T123000Z',
      utcEnd: '20261114T153000Z',
      venueName: 'V.K.T. Mahal',
      venueAddress: 'V.K.T. Mahal, Thanthonimalai, Karur, Tamil Nadu, India',
      crops: {
        hands: {
          src: "data:image/jpeg;base64,[BASE64_IMAGE_DATA_TRUNCATED]",
          caption: 'Detail I · Clasped Hands, Mehendi & Bangles'
        },
        closeup: {
          src: "data:image/jpeg;base64,[BASE64_IMAGE_DATA_TRUNCATED]",
          caption: 'Detail II · Kavin & Vinitha — Together'
        },
        groom: {
          src: "data:image/jpeg;base64,[BASE64_IMAGE_DATA_TRUNCATED]",
          caption: 'Detail III · The Rings'
        }
      }
    };

    let timerPreviewMode = 'live';
    let countdownIntervalId = null;
    let toastTimeoutId = null;
    let lenisInstance = null;

    // ------------------------------------------------------------------------
    // 1. Toast Notification Helper (Replaces blocked alert/confirm)
    // ------------------------------------------------------------------------
    function showToast(message) {
      const toastEl = document.getElementById('luxury-toast');
      const textEl = document.getElementById('luxury-toast-text');
      if (!toastEl || !textEl) return;
      textEl.textContent = message;
      toastEl.classList.add('show');
      if (toastTimeoutId) window.clearTimeout(toastTimeoutId);
      toastTimeoutId = window.setTimeout(function () {
        toastEl.classList.remove('show');
      }, 4200);
    }

    function hideToast() {
      const toastEl = document.getElementById('luxury-toast');
      if (toastEl) toastEl.classList.remove('show');
    }

    // ------------------------------------------------------------------------
    // 2. Clipboard Helper with Fallback
    // ------------------------------------------------------------------------
    function copyTextToClipboard(text, successMessage) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          showToast(successMessage || 'Copied to clipboard.');
        }).catch(function () {
          fallbackCopy(text, successMessage);
        });
      } else {
        fallbackCopy(text, successMessage);
      }
    }

    function fallbackCopy(text, successMessage) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(successMessage || 'Copied to clipboard.');
      } catch (err) {
        showToast('Copy ready: ' + text);
      }
      document.body.removeChild(ta);
    }

    // ------------------------------------------------------------------------
    // 3. Navigation, Bilingual Mode & Guest Personalization
    // ------------------------------------------------------------------------
    function toggleMobileNav() {
      const drawer = document.getElementById('mobile-nav-drawer');
      const btn = document.getElementById('btn-mobile-menu');
      if (!drawer || !btn) return;
      const isOpen = drawer.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    function closeMobileNav() {
      const drawer = document.getElementById('mobile-nav-drawer');
      const btn = document.getElementById('btn-mobile-menu');
      if (drawer) drawer.classList.remove('open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }



    function toggleScene2Tamil() {
      const panel = document.getElementById('scene2-tamil-panel');
      const btn = document.getElementById('btn-scene2-tamil');
      if (!panel || !btn) return;
      const isShown = panel.classList.toggle('active');
      btn.classList.toggle('active', isShown);
      btn.textContent = isShown
        ? 'Hide Original Tamil Script Summary (தமிழ்)'
        : 'Show Original Tamil Script Summary (தமிழ்)';
    }

    function renderGuestBanner(guestName) {
      const banner = document.getElementById('guest-personal-banner');
      const nameNode = document.getElementById('guest-banner-name');
      if (!banner || !nameNode) return;
      if (guestName && guestName.trim()) {
        nameNode.textContent = guestName.trim();
        banner.classList.add('visible');
      } else {
        banner.classList.remove('visible');
      }
    }

    // ------------------------------------------------------------------------
    // 4. Scene 03 Crop Switcher & Full Portrait Lightbox
    // ------------------------------------------------------------------------
    function switchEditorialCrop(mode) {
      const imgEl = document.getElementById('secondary-crop-img');
      const capEl = document.getElementById('secondary-crop-caption');
      const btnHands = document.getElementById('btn-crop-hands');
      const btnClose = document.getElementById('btn-crop-closeup');
      if (!imgEl || !capEl) return;
      const target = WEDDING_EVENT.crops[mode] || WEDDING_EVENT.crops.hands;
      imgEl.src = target.src;
      capEl.textContent = target.caption;
      const btnGroom = document.getElementById('btn-crop-groom');
      if (btnHands) btnHands.classList.toggle('active', mode === 'hands');
      if (btnClose) btnClose.classList.toggle('active', mode === 'closeup');
      if (btnGroom) btnGroom.classList.toggle('active', mode === 'groom');
    }

    function openLightboxModal() {
      const modal = document.getElementById('portrait-lightbox-modal');
      if (modal) modal.classList.add('open');
    }

    function closeLightboxModal() {
      const modal = document.getElementById('portrait-lightbox-modal');
      if (modal) modal.classList.remove('open');
    }

    function handleBackdropClick(evt) {
      if (evt.target && evt.target.classList && evt.target.classList.contains('modal-backdrop')) {
        evt.target.classList.remove('open');
      }
    }

    // ------------------------------------------------------------------------
    // 5. Scene 05 — Real-Time IST Countdown Timer (Asia/Kolkata)
    // ------------------------------------------------------------------------
    function updateCountdownDisplay() {
      const gridEl = document.getElementById('countdown-grid-container');
      const bannerEl = document.getElementById('countdown-lifecycle-banner');
      const daysEl = document.getElementById('cd-days');
      const hoursEl = document.getElementById('cd-hours');
      const minsEl = document.getElementById('cd-minutes');
      const secsEl = document.getElementById('cd-seconds');
      if (!gridEl || !bannerEl || !daysEl || !hoursEl || !minsEl || !secsEl) return;

      const startMs = new Date(WEDDING_EVENT.isoStart).getTime();
      const endMs = new Date(WEDDING_EVENT.isoEnd).getTime();
      let nowMs = Date.now();

      if (timerPreviewMode === 'ongoing') {
        nowMs = startMs + 30 * 60 * 1000;
      } else if (timerPreviewMode === 'completed') {
        nowMs = endMs + 60 * 60 * 1000;
      }

      if (nowMs < startMs) {
        const diff = Math.max(0, startMs - nowMs);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minsEl.textContent = String(minutes).padStart(2, '0');
        secsEl.textContent = String(seconds).padStart(2, '0');

        gridEl.style.display = 'grid';
        bannerEl.classList.remove('active');
        bannerEl.textContent = '';
      } else if (nowMs >= startMs && nowMs <= endMs) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        gridEl.style.display = 'none';
        bannerEl.textContent = 'The Reception Celebration Is Currently Underway at V.K.T. Mahal, Karur (6:00 PM – 9:00 PM IST).';
        bannerEl.classList.add('active');
      } else {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        secsEl.textContent = '00';
        gridEl.style.display = 'none';
        bannerEl.textContent = 'Thank You for Celebrating With Kavin & Vinitha on 14.11.2026.';
        bannerEl.classList.add('active');
      }
    }

    function setTimerPreviewMode(mode) {
      timerPreviewMode = mode;
      const bLive = document.getElementById('btn-timer-live');
      const bOngoing = document.getElementById('btn-timer-ongoing');
      const bDone = document.getElementById('btn-timer-completed');
      if (bLive) bLive.classList.toggle('active', mode === 'live');
      if (bOngoing) bOngoing.classList.toggle('active', mode === 'ongoing');
      if (bDone) bDone.classList.toggle('active', mode === 'completed');
      updateCountdownDisplay();
    }

    // ------------------------------------------------------------------------
    // 6. Scene 08 — Valid RFC 5545 .ics Calendar Event Generator (Asia/Kolkata)
    // ------------------------------------------------------------------------
    function downloadReceptionIcs() {
      const description =
        'With the blessings of Lord Ganesha, join us in celebrating the Wedding Reception of R. Kavin Kumar and A. Vinitha.\\n\\n' +
        'Date: Saturday, 14.11.2026\\n' +
        'Time: 6:00 PM to 9:00 PM IST (Asia/Kolkata)\\n' +
        'Venue: V.K.T. Mahal, Thanthonimalai, Karur, Tamil Nadu, India';

      const icsLines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//KavinAndVinitha//WeddingReception2026//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VTIMEZONE',
        'TZID:Asia/Kolkata',
        'BEGIN:STANDARD',
        'TZOFFSETFROM:+0530',
        'TZOFFSETTO:+0530',
        'TZNAME:IST',
        'DTSTART:19700101T000000',
        'END:STANDARD',
        'END:VTIMEZONE',
        'BEGIN:VEVENT',
        'UID:kavin-vinitha-reception-20261114@karur.wedding',
        'DTSTAMP:20261021T173000Z',
        'DTSTART;TZID=Asia/Kolkata:20261114T180000',
        'DTEND;TZID=Asia/Kolkata:20261114T210000',
        'SUMMARY:' + WEDDING_EVENT.title,
        'DESCRIPTION:' + description,
        'LOCATION:' + WEDDING_EVENT.venueAddress,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR'
      ];

      const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Kavin-Vinitha-Wedding-Reception-14-11-2026.ics';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 2000);
      showToast('Calendar file (.ics) generated for Saturday, 14.11.2026 (6:00 PM – 9:00 PM IST).');
    }

    // ------------------------------------------------------------------------
    // 8. Scroll Progress, Active Spy & GSAP / IntersectionObserver Choreography
    function scrollToSection(sectionId) {
      const target = document.getElementById(sectionId);
      if (!target) return;
      if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset: -64, duration: 0.65 });
      } else {
        const y = target.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }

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
      cards.forEach(function (card) {
        card.classList.add('tilt-card-3d');
        card.addEventListener('mousemove', function (e) {
          const rect = card.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          const rotateX = (-relY * 5.5).toFixed(2);
          const rotateY = (relX * 5.5).toFixed(2);
          card.style.transform = 'perspective(960px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateZ(2px)';
        });
        card.addEventListener('mouseleave', function () {
          card.style.transform = 'perspective(960px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
      });
    }

    function splitHeadingsForMotion() {
      const headings = document.querySelectorAll('.editorial-heading, .announcement-display-quote');
      headings.forEach(function (heading) {
        if (heading.getAttribute('data-split-ready') === 'true') return;
        const rawText = heading.textContent.trim();
        if (!rawText) return;
        heading.setAttribute('data-split-ready', 'true');
        heading.setAttribute('aria-label', rawText);
        const words = rawText.split(/\s+/);
        heading.innerHTML = words
          .map(function (w) {
            return '<span class="word-mask-wrap" aria-hidden="true"><span class="word-mask-inner">' + w + '</span></span>';
          })
          .join(' ');
      });
    }

    // ------------------------------------------------------------------------
    // K&V Monogram — opening intro, hero mark and closing mark
    // ------------------------------------------------------------------------
    function initMonogram() {
      const root = document.documentElement;
      const heroMark = document.querySelector('.hero-monogram');
      const closingMark = document.querySelector('.closing-monogram');
      const overlay = document.getElementById('kv-intro');
      const film = document.getElementById('kv-film');
      const video = document.getElementById('kv-film-video');
      const skipBtn = document.getElementById('kv-film-skip');
      if (!root.classList.contains('kv-anim')) {
        if (overlay) overlay.remove();
        if (film) film.remove();
        window.__kvIntroDone = true;
        return;
      }

      // Stage 3: lift the film, reveal the page content
      let done = false;
      function finishAll() {
        if (done) return;
        done = true;
        if (film) film.classList.add('is-leaving');
        root.classList.add('kv-revealing');
        if (overlay) overlay.classList.add('is-leaving');
        root.style.overflow = '';
        if (heroMark) heroMark.classList.add('is-drawing');
        window.__kvIntroDone = true;
        if (window.__kvOpenTl) window.__kvOpenTl.play();
        window.setTimeout(function () {
          root.classList.remove('kv-intro');
          if (overlay) overlay.remove();
          if (film) {
            if (video) video.pause();
            film.remove();
          }
        }, 1250);
      }

      // Stage 2: monogram lifts, the walking film plays on its own
      let filmStarted = false;
      function startFilm() {
        if (filmStarted) return;
        filmStarted = true;
        if (overlay) overlay.classList.add('is-leaving');
        if (!film || !video) {
          finishAll();
          return;
        }
        video.addEventListener('ended', finishAll, { once: true });
        video.addEventListener('error', finishAll, { once: true });
        const playing = video.play();
        if (playing && playing.catch) playing.catch(finishAll);
        // safety net in case the video stalls
        window.setTimeout(finishAll, 8000);
      }

      if (skipBtn) skipBtn.addEventListener('click', finishAll);
      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
          if (!filmStarted) startFilm(); else finishAll();
        }
      });

      // Stage 1: draw the monogram
      const introMark = overlay ? overlay.querySelector('.kv-monogram') : null;
      root.style.overflow = 'hidden';
      if (overlay && introMark) {
        introMark.classList.add('is-drawing');
        overlay.addEventListener('click', startFilm);
        window.setTimeout(startFilm, 2700);
      } else {
        startFilm();
      }

      if (closingMark) {
        if ('IntersectionObserver' in window) {
          const io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                closingMark.classList.add('is-drawing');
                io.disconnect();
              }
            });
          }, { threshold: 0.5 });
          io.observe(closingMark);
        } else {
          closingMark.classList.add('is-drawing');
        }
      }
    }

    function initScrollAndAnimations() {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isTouchMobile = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

      // Update Scroll Progress Bar & Active Navigation Link with zero lag via rAF
      const progressBar = document.getElementById('scroll-progress-bar');
      const sectionIds = [
        'scene-opening',
        'scene-message',
        'scene-couple',
        'scene-datetime',
        'scene-venue',
        'scene-family',
        'scene-closing'
      ];
      const navLinks = document.querySelectorAll('[data-scene-link]');
      let scrollTicking = false;

      function onScrollUpdate() {
        scrollTicking = false;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        if (progressBar) progressBar.style.width = pct + '%';

        let currentSection = 'scene-opening';
        for (let i = 0; i < sectionIds.length; i++) {
          const el = document.getElementById(sectionIds[i]);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.42) {
              currentSection = sectionIds[i];
            }
          }
        }
        navLinks.forEach(function (link) {
          const targetId = link.getAttribute('data-scene-link');
          link.classList.toggle('active', targetId === currentSection);
        });
      }

      window.addEventListener(
        'scroll',
        function () {
          if (!scrollTicking) {
            window.requestAnimationFrame(onScrollUpdate);
            scrollTicking = true;
          }
        },
        { passive: true }
      );
      onScrollUpdate();

      // Fast, responsive IntersectionObserver reveal so scrolling never feels delayed
      const revealElements = document.querySelectorAll('.reveal-item');
      if ('IntersectionObserver' in window && !prefersReducedMotion) {
        document.documentElement.classList.add('js-motion-ready');
        const io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.06, rootMargin: '0px 0px -12px 0px' }
        );
        revealElements.forEach(function (el) {
          io.observe(el);
        });
      } else {
        revealElements.forEach(function (el) {
          el.classList.add('is-visible');
        });
      }

      // Interactive 3D perspective card hover (adrianhajdin / MDF05 finding)
      initInteractive3DTilt(isTouchMobile, prefersReducedMotion);

      // Initialize Snappy Lenis + Rich GSAP ScrollTrigger Choreography
      if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        splitHeadingsForMotion();

        // High-response, snappy Lenis configuration (no sluggish wheel drag)
        if (!isTouchMobile && window.Lenis) {
          try {
            lenisInstance = new window.Lenis({
              lerp: 0.18,
              wheelMultiplier: 1.35,
              touchMultiplier: 1.2,
              smoothWheel: true,
              syncTouch: false
            });
            lenisInstance.on('scroll', window.ScrollTrigger.update);
            window.gsap.ticker.add(function (time) {
              lenisInstance.raf(time * 1000);
            });
            window.gsap.ticker.lagSmoothing(0);
          } catch (e) {
            lenisInstance = null;
          }
        }

        // 1. Opening Scene Choreographed Timeline (Ganesha SVG stroke draw + staggered name lockup + arch reveal)
        const heroPaths = document.querySelectorAll('.ganesha-svg .svg-draw-path');
        heroPaths.forEach(function (p) {
          try {
            const len = p.getTotalLength ? p.getTotalLength() : 60;
            p.style.strokeDasharray = len;
            p.style.strokeDashoffset = len;
          } catch (e) {}
        });

        const openTl = window.gsap.timeline({ defaults: { ease: 'power3.out' } });
        if (document.documentElement.classList.contains('kv-intro') && !window.__kvIntroDone) {
          openTl.pause();
          window.__kvOpenTl = openTl;
        }
        if (heroPaths.length) {
          openTl.to(heroPaths, { strokeDashoffset: 0, duration: 0.85, stagger: 0.07 }, 0.05);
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

        // 2. Hero Scroll-Linked Scrub (Arch portrait subtle zoom + KV seal rotation + frame parallax)
        window.gsap.to('#hero-photo-mask img', {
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

        window.gsap.to('.hero-kv-floating-seal', {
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

        // 3. Staggered Split-Word Typography Reveals on Every Section Heading (codrops/ScrollTextMotion finding)
        const splitHeadings = document.querySelectorAll('[data-split-ready="true"]');
        splitHeadings.forEach(function (heading) {
          const words = heading.querySelectorAll('.word-mask-inner');
          if (!words.length) return;
          window.gsap.fromTo(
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

        // 4. Ornamental Gold Rules & Divider Scrub Expansion
        const ruleLines = document.querySelectorAll('.ornamental-rule');
        ruleLines.forEach(function (rule) {
          const lines = rule.querySelectorAll('.ornamental-rule-line');
          if (lines.length) {
            window.gsap.fromTo(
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
          }
        });

        // 5. Scene 03 — Couple Portrait Clip-Path & Multi-Layer Scrub Parallax (adrianhajdin/gsap_cocktails finding)
        window.gsap.fromTo(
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

        const mm = window.gsap.matchMedia();
        mm.add('(min-width: 860px)', function () {
          window.gsap.fromTo(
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
          window.gsap.fromTo(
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

        // 6. Scene 05 — Sculptural Date "14" & Countdown Staggered Entrance
        window.gsap.fromTo(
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

        window.gsap.fromTo(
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

        // 7. Scene 06 — Karur to V.K.T. Mahal Route Schematic Scroll-Synchronized Path Draw
        const schematicPaths = document.querySelectorAll('.schematic-map-canvas path[stroke="#D9B5A8"]');
        schematicPaths.forEach(function (road) {
          try {
            const rLen = road.getTotalLength ? road.getTotalLength() : 380;
            road.style.strokeDasharray = rLen;
            road.style.strokeDashoffset = rLen;
            window.gsap.to(road, {
              strokeDashoffset: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: '#scene-venue',
                start: 'top 80%',
                end: 'center 55%',
                scrub: 0.4
              }
            });
          } catch (e) {}
        });

        // 8. Scene 07 & 08 — Family Pillar Cards Stagger + Closing KV Crest Spin-In
        window.gsap.fromTo(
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

        window.gsap.fromTo(
          '.closing-monogram-crest',
          { scale: 0.8, rotation: -15 },
          {
            scale: 1,
            rotation: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#scene-closing',
              start: 'top 85%',
              end: 'top 45%',
              scrub: 0.35
            }
          }
        );
      }
    }

    // 9. Lifecycle Bootstrapping
    // ------------------------------------------------------------------------
    window.addEventListener('DOMContentLoaded', function () {
      // Check URL parameter ?to=GuestName
      try {
        const params = new URLSearchParams(window.location.search);
        const guest = params.get('to') || params.get('guest');
        if (guest) {
          renderGuestBanner(guest);
        }
      } catch (e) {}

      // Start IST Countdown Timer
      updateCountdownDisplay();
      if (countdownIntervalId) window.clearInterval(countdownIntervalId);
      countdownIntervalId = window.setInterval(updateCountdownDisplay, 1000);

      // Monogram intro (runs before the hero choreography)
      initMonogram();

      // Initialize Scroll & Motion
      initScrollAndAnimations();

      // Close modals on Escape key
      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeLightboxModal();
          closeMobileNav();
        }
      });
    });
  