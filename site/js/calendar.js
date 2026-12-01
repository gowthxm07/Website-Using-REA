/**
 * Calendar Integration (Milestone 3E-B Dual Ceremony & Reception Support)
 * Generates one RFC 5545 .ics file containing separate VEVENT entries for
 * the Wedding Ceremony and Wedding Reception (with Asia/Kolkata VTIMEZONE),
 * plus separate Google Calendar links for both events.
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

function resolveEventEntries(eventConfig) {
  const ev = eventConfig?.event || {};
  const rec = eventConfig?.reception || {};
  const cal = eventConfig?.calendar || {};
  const venue = eventConfig?.venue || {};
  const coupleShort = eventConfig?.couple?.combinedShort || 'Wedding';

  const defaultLocation = !isPlaceholder(venue.fullAddressCopyText)
    ? venue.fullAddressCopyText.trim()
    : !isPlaceholder(venue.name)
      ? venue.name.trim()
      : '';

  const entries = [];

  const cerStartMs = parseIsoInstant(ev.isoStart);
  const cerEndMs = parseIsoInstant(ev.isoEnd);
  if (cerStartMs !== null && cerEndMs !== null && cerEndMs > cerStartMs) {
    entries.push({
      key: 'ceremony',
      startMs: cerStartMs,
      endMs: cerEndMs,
      utcStart: !isPlaceholder(ev.utcStart) ? ev.utcStart.trim() : formatUtcStamp(cerStartMs),
      utcEnd: !isPlaceholder(ev.utcEnd) ? ev.utcEnd.trim() : formatUtcStamp(cerEndMs),
      tzName: ev.timeZoneName || 'Asia/Kolkata',
      uid: !isPlaceholder(cal.weddingUid)
        ? cal.weddingUid.trim()
        : `wedding-ceremony-${formatKolkataWallClock(cerStartMs)}@invitation.local`,
      summary: !isPlaceholder(cal.weddingSummary)
        ? cal.weddingSummary.trim()
        : `${coupleShort} — ${ev.ceremonyTitle || 'Wedding Ceremony'}`,
      description: !isPlaceholder(cal.weddingDetails)
        ? cal.weddingDetails.trim()
        : `${coupleShort} Wedding Ceremony on ${ev.compactDate || ''} (${ev.timeRangeDisplay || ''} ${ev.timeZoneLabel || 'IST'}).`,
      location: defaultLocation
    });
  }

  const recStartMs = parseIsoInstant(rec.isoStart);
  const recEndMs = parseIsoInstant(rec.isoEnd);
  if (recStartMs !== null && recEndMs !== null && recEndMs > recStartMs) {
    const recLocation = !isPlaceholder(rec.venueAddress)
      ? rec.venueAddress.trim()
      : !isPlaceholder(rec.venueName)
        ? rec.venueName.trim()
        : defaultLocation;
    entries.push({
      key: 'reception',
      startMs: recStartMs,
      endMs: recEndMs,
      utcStart: !isPlaceholder(rec.utcStart) ? rec.utcStart.trim() : formatUtcStamp(recStartMs),
      utcEnd: !isPlaceholder(rec.utcEnd) ? rec.utcEnd.trim() : formatUtcStamp(recEndMs),
      tzName: rec.timeZoneName || ev.timeZoneName || 'Asia/Kolkata',
      uid: !isPlaceholder(cal.receptionUid)
        ? cal.receptionUid.trim()
        : `wedding-reception-${formatKolkataWallClock(recStartMs)}@invitation.local`,
      summary: !isPlaceholder(cal.receptionSummary)
        ? cal.receptionSummary.trim()
        : `${coupleShort} — ${rec.title || 'Wedding Reception'}`,
      description: !isPlaceholder(cal.receptionDetails)
        ? cal.receptionDetails.trim()
        : `${coupleShort} Wedding Reception on ${rec.compactDate || ''} (${rec.timeRangeDisplay || ''} ${rec.timeZoneLabel || 'IST'}).`,
      location: recLocation
    });
  }

  return entries;
}

function buildVeventLines(entry, dtStampUtc) {
  return [
    'BEGIN:VEVENT',
    `UID:${escapeIcsText(entry.uid)}`,
    `DTSTAMP:${dtStampUtc}`,
    `DTSTART;TZID=Asia/Kolkata:${formatKolkataWallClock(entry.startMs)}`,
    `DTEND;TZID=Asia/Kolkata:${formatKolkataWallClock(entry.endMs)}`,
    `SUMMARY:${escapeIcsText(entry.summary)}`,
    `DESCRIPTION:${escapeIcsText(entry.description)}`,
    `LOCATION:${escapeIcsText(entry.location)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT'
  ];
}

export function buildReceptionIcs(eventConfig) {
  const cal = eventConfig?.calendar || {};
  const entries = resolveEventEntries(eventConfig);
  if (!entries.length) {
    return null;
  }

  const dtStampUtc = !isPlaceholder(cal.icsDtstamp)
    ? cal.icsDtstamp.trim()
    : formatUtcStamp(Date.now());
  const prodId = cal.icsProdId || '-//WeddingInvitation//Invitation//EN';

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
    'END:VTIMEZONE'
  ];

  entries.forEach((entry) => {
    icsLines.push(...buildVeventLines(entry, dtStampUtc));
  });

  icsLines.push('END:VCALENDAR');
  return icsLines.join('\r\n');
}

export const buildWeddingAndReceptionIcs = buildReceptionIcs;

export function downloadReceptionIcs(eventConfig) {
  const icsContent = buildReceptionIcs(eventConfig);
  if (!icsContent) {
    showToast('Calendar file (.ics) will be available once event dates and times are finalized.');
    return false;
  }

  const filename = !isPlaceholder(eventConfig?.calendar?.icsFilename)
    ? eventConfig.calendar.icsFilename.trim()
    : 'Wedding-Invitation.ics';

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
    `Calendar file (.ics) downloaded with Wedding Ceremony & Reception for ${ev.compactDate || '12.03.2027'}.`
  );
  return true;
}

export function buildGoogleCalendarUrl(eventConfig, eventKey = 'ceremony') {
  const entries = resolveEventEntries(eventConfig);
  const entry = entries.find((item) => item.key === eventKey) || (eventKey === 'ceremony' ? entries[0] : null);
  if (!entry) return null;

  const url = new URL('https://calendar.google.com/calendar/render');
  url.searchParams.set('action', 'TEMPLATE');
  url.searchParams.set('text', entry.summary);
  url.searchParams.set('dates', `${entry.utcStart}/${entry.utcEnd}`);
  url.searchParams.set('ctz', entry.tzName || 'Asia/Kolkata');
  if (entry.location) url.searchParams.set('location', entry.location);
  url.searchParams.set('details', entry.description || entry.summary);
  return url.toString();
}

function bindGoogleCalendarLink(elementId, eventConfig, eventKey) {
  const linkEl = document.getElementById(elementId);
  if (!linkEl) return;

  const url = buildGoogleCalendarUrl(eventConfig, eventKey);
  if (url) {
    linkEl.setAttribute('href', url);
    linkEl.removeAttribute('aria-disabled');
  } else {
    linkEl.setAttribute('href', '#scene-closing');
    linkEl.setAttribute('aria-disabled', 'true');
  }

  linkEl.addEventListener('click', (evt) => {
    const generatedUrl = buildGoogleCalendarUrl(eventConfig, eventKey);
    if (!generatedUrl) {
      evt.preventDefault();
      showToast('Google Calendar link will be available once the event date and time are finalized.');
    }
  });
}

export function initCalendar(eventConfig) {
  const icsBtn = document.getElementById('btn-download-ics');
  if (icsBtn) {
    icsBtn.addEventListener('click', () => {
      downloadReceptionIcs(eventConfig);
    });
  }

  bindGoogleCalendarLink('link-google-calendar', eventConfig, 'ceremony');
  bindGoogleCalendarLink('link-google-calendar-reception', eventConfig, 'reception');
}
