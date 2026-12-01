/**
 * Calendar Integration (Milestone 3C)
 * Generates RFC 5545 compliant .ics files with Asia/Kolkata VTIMEZONE
 * and properly encoded Google Calendar template URLs from WEDDING_EVENT.
 */

import { parseIsoInstant } from './countdown.js';
import { showToast } from './interactions.js';

export function escapeIcsText(value) {
  if (value == null) return '';
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function isPlaceholder(val) {
  return typeof val !== 'string' || !val.trim() || val.trim().startsWith('[TBD');
}

/**
 * Formats an epoch millisecond timestamp into local wall-clock YYYYMMDDTHHmmss
 * inside the Asia/Kolkata (+05:30) timezone regardless of user browser TZ.
 */
function formatKolkataWallClock(ms) {
  const istOffsetMs = (5 * 60 + 30) * 60 * 1000;
  const d = new Date(ms + istOffsetMs);
  const yyyy = String(d.getUTCFullYear()).padStart(4, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mi = String(d.getUTCMinutes()).padStart(2, '0');
  const ss = String(d.getUTCSeconds()).padStart(2, '0');
  return `${yyyy}${mm}${dd}T${hh}${mi}${ss}`;
}

function formatUtcStamp(ms) {
  const d = new Date(ms);
  const yyyy = String(d.getUTCFullYear()).padStart(4, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mi = String(d.getUTCMinutes()).padStart(2, '0');
  const ss = String(d.getUTCSeconds()).padStart(2, '0');
  return `${yyyy}${mm}${dd}T${hh}${mi}${ss}Z`;
}

export function buildReceptionIcs(eventConfig) {
  const ev = eventConfig?.event || {};
  const cal = eventConfig?.calendar || {};
  const venue = eventConfig?.venue || {};

  const startMs = parseIsoInstant(ev.isoStart);
  const endMs = parseIsoInstant(ev.isoEnd);
  if (startMs === null || endMs === null || endMs <= startMs) {
    return null;
  }

  const dtStartIst = formatKolkataWallClock(startMs);
  const dtEndIst = formatKolkataWallClock(endMs);
  const dtStampUtc = !isPlaceholder(cal.icsDtstamp)
    ? cal.icsDtstamp.trim()
    : formatUtcStamp(Date.now());

  const summary = !isPlaceholder(cal.summaryTitle)
    ? cal.summaryTitle.trim()
    : `${eventConfig?.couple?.combinedShort || 'Wedding'} — ${ev.typeLabel || 'Wedding Reception'}`;

  const location = !isPlaceholder(venue.fullAddressCopyText)
    ? venue.fullAddressCopyText.trim()
    : !isPlaceholder(venue.name)
      ? venue.name.trim()
      : '';

  const description = !isPlaceholder(cal.detailsText)
    ? cal.detailsText.trim()
    : `${summary} on ${ev.compactDate || ''} (${ev.timeRangeDisplay || ''} ${ev.timeZoneLabel || 'IST'}).`;

  const uid = !isPlaceholder(cal.icsUid)
    ? cal.icsUid.trim()
    : `wedding-reception-${dtStartIst}@invitation.local`;

  const prodId = cal.icsProdId || '-//WeddingInvitation//Reception//EN';

  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:${prodId}`,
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
    `UID:${escapeIcsText(uid)}`,
    `DTSTAMP:${dtStampUtc}`,
    `DTSTART;TZID=Asia/Kolkata:${dtStartIst}`,
    `DTEND;TZID=Asia/Kolkata:${dtEndIst}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(location)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ];

  return icsLines.join('\r\n');
}

export function downloadReceptionIcs(eventConfig) {
  const icsContent = buildReceptionIcs(eventConfig);
  if (!icsContent) {
    showToast('Calendar file (.ics) will be available once the event date and time are finalized.');
    return false;
  }

  const filename = !isPlaceholder(eventConfig?.calendar?.icsFilename)
    ? eventConfig.calendar.icsFilename.trim()
    : 'Wedding-Reception.ics';

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 2000);

  const ev = eventConfig?.event || {};
  showToast(
    `Calendar file (.ics) generated for ${ev.compactDate || 'the reception'} (${ev.timeRangeDisplay || ''} ${ev.timeZoneLabel || 'IST'}).`
  );
  return true;
}

export function buildGoogleCalendarUrl(eventConfig) {
  const ev = eventConfig?.event || {};
  const cal = eventConfig?.calendar || {};
  const venue = eventConfig?.venue || {};

  const startMs = parseIsoInstant(ev.isoStart);
  const endMs = parseIsoInstant(ev.isoEnd);

  const utcStart = !isPlaceholder(ev.utcStart)
    ? ev.utcStart.trim()
    : startMs !== null
      ? formatUtcStamp(startMs)
      : null;

  const utcEnd = !isPlaceholder(ev.utcEnd)
    ? ev.utcEnd.trim()
    : endMs !== null
      ? formatUtcStamp(endMs)
      : null;

  if (!utcStart || !utcEnd) {
    return null;
  }

  const title = !isPlaceholder(cal.summaryTitle)
    ? cal.summaryTitle.trim()
    : `${eventConfig?.couple?.combinedShort || 'Wedding'} — ${ev.typeLabel || 'Wedding Reception'}`;

  const location = !isPlaceholder(venue.fullAddressCopyText)
    ? venue.fullAddressCopyText.trim()
    : !isPlaceholder(venue.name)
      ? venue.name.trim()
      : '';

  const details = !isPlaceholder(cal.detailsText) ? cal.detailsText.trim() : title;

  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', title);
  url.searchParams.set('dates', `${utcStart}/${utcEnd}`);
  url.searchParams.set('ctz', ev.timeZoneName || 'Asia/Kolkata');
  if (location) url.searchParams.set('location', location);
  url.searchParams.set('details', details);
  return url.toString();
}

export function initCalendar(eventConfig) {
  const icsBtn = document.getElementById('btn-download-ics');
  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      downloadReceptionIcs(eventConfig);
    });
  }

  const gcalLink = document.getElementById('link-google-calendar');
  if (gcalLink) {
    const url = buildGoogleCalendarUrl(eventConfig);
    if (url) {
      gcalLink.setAttribute('href', url);
      gcalLink.removeAttribute('aria-disabled');
    } else {
      gcalLink.setAttribute('href', '#scene-closing');
      gcalLink.setAttribute('aria-disabled', 'true');
    }

    gcalLink.addEventListener('click', (evt) => {
      const generatedUrl = buildGoogleCalendarUrl(eventConfig);
      if (!generatedUrl) {
        evt.preventDefault();
        showToast('Google Calendar link will be available once the event date and time are finalized.');
      }
    });
  }
}
