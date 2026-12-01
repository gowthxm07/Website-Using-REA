/**
 * Application Entrypoint (Milestone 3A Foundation)
 * Scene hydration, navigation, countdown, calendar, interactions, and motion
 * controllers will be wired here in Milestones 3B–3D.
 */
import { WEDDING_EVENT } from './config.js';

window.addEventListener('DOMContentLoaded', () => {
  if (WEDDING_EVENT?.event?.pageTitle && !WEDDING_EVENT.event.pageTitle.startsWith('[TBD')) {
    document.title = WEDDING_EVENT.event.pageTitle;
  }
});
