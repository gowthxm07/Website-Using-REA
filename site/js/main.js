/**
 * Application Entrypoint (Milestone 3B — Static Shell & Layout Hydration)
 * Interactive controllers (countdown, calendar, lightbox, Tamil toggle, drawer)
 * and GSAP/Lenis motion choreography will be wired in Milestones 3C and 3D.
 */
import { WEDDING_EVENT } from './config.js';
import { hydrateEventContent } from './hydrate.js';

window.addEventListener('DOMContentLoaded', () => {
  hydrateEventContent(WEDDING_EVENT);
});
