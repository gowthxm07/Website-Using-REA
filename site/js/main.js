/**
 * Application Entrypoint (Milestone 3D — Complete Motion & Interactive Bootstrap)
 */
import { WEDDING_EVENT } from './config.js';
import { hydrateEventContent } from './hydrate.js';
import { initNavigation, isMobileNavOpen } from './navigation.js';
import { initInteractions, syncBodyScrollLock } from './interactions.js';
import { initCountdown } from './countdown.js';
import { initCalendar } from './calendar.js';
import {
  initMonogramIntro,
  initScrollAndAnimations,
  getLenisInstance,
  refreshScrollTriggers
} from './motion.js';

function bootstrapInvitation(eventConfig = WEDDING_EVENT) {
  hydrateEventContent(eventConfig);
  initCountdown(eventConfig);
  initCalendar(eventConfig);
  initMonogramIntro(eventConfig);
  initScrollAndAnimations();
  initInteractions(eventConfig, {
    isMobileNavOpenFn: isMobileNavOpen,
    onLayoutRefresh: refreshScrollTriggers
  });
  initNavigation({
    onLockStateChange: syncBodyScrollLock,
    getLenisInstance
  });
}

window.addEventListener('DOMContentLoaded', () => {
  bootstrapInvitation(WEDDING_EVENT);
});
