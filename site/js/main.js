/**
 * Application Entrypoint (Milestone 3C — Interactive Modules & Event Logic)
 * Motion choreography (monogram intro, walking film, Lenis, GSAP ScrollTrigger)
 * will be wired here in Milestone 3D.
 */
import { WEDDING_EVENT } from './config.js';
import { hydrateEventContent } from './hydrate.js';
import { initNavigation, isMobileNavOpen } from './navigation.js';
import { initInteractions, syncBodyScrollLock } from './interactions.js';
import { initCountdown } from './countdown.js';
import { initCalendar } from './calendar.js';

function bootstrapInvitation(eventConfig = WEDDING_EVENT) {
  hydrateEventContent(eventConfig);
  initCountdown(eventConfig);
  initCalendar(eventConfig);
  initInteractions(eventConfig, {
    isMobileNavOpenFn: isMobileNavOpen
  });
  initNavigation({
    onLockStateChange: syncBodyScrollLock
  });
}

window.addEventListener('DOMContentLoaded', () => {
  bootstrapInvitation(WEDDING_EVENT);
});
