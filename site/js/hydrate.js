/**
 * DOM Hydration Module (Milestone 3E-B)
 * Single-source-of-truth population from WEDDING_EVENT:
 * - Official PS logo monogram, empty-state reserved photo frames,
 * - Independent Wedding Ceremony & Reception schedules,
 * - English-only toggle suppression & disabled guest banner,
 * - Nalam Mahal venue details, schematic route, and family cards.
 */

function isPlaceholderValue(val) {
  return typeof val !== 'string' || !val.trim() || val.trim().startsWith('[TBD:');
}

function setText(selector, value) {
  if (value == null) return;
  document.querySelectorAll(selector).forEach((el) => {
    el.textContent = value;
  });
}

function getPhotoFrameContainer(img) {
  return img.closest(
    '.hero-arch-mask, .person-portrait-slot, .couple-clip-frame, .detail-crop-viewport, .lightbox-dialog-card'
  );
}

export function applyImageWithFallback(img, assetConfig, defaultFallback = '') {
  if (!img || !assetConfig) return;
  const primarySrc = typeof assetConfig.src === 'string' ? assetConfig.src.trim() : '';
  const fallback = typeof assetConfig.fallbackSrc === 'string' && assetConfig.fallbackSrc.trim()
    ? assetConfig.fallbackSrc.trim()
    : defaultFallback;
  const frame = getPhotoFrameContainer(img);

  if (!primarySrc && !fallback) {
    img.removeAttribute('src');
    img.hidden = true;
    img.setAttribute('aria-hidden', 'true');
    if (frame) {
      frame.classList.add('is-photo-empty');
      if (assetConfig.alt && frame.hasAttribute('aria-label')) {
        frame.setAttribute('aria-label', `${assetConfig.alt} (reserved frame)`);
      }
    }
    return;
  }

  img.hidden = false;
  img.removeAttribute('aria-hidden');
  if (frame) frame.classList.remove('is-photo-empty');

  if (img.dataset.fallbackBound !== 'true') {
    img.dataset.fallbackBound = 'true';
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied === 'true') return;
      const targetFallback = img.dataset.fallbackSrc || defaultFallback;
      img.dataset.fallbackApplied = 'true';
      if (targetFallback && img.getAttribute('src') !== targetFallback) {
        img.src = targetFallback;
      } else {
        img.removeAttribute('src');
        img.hidden = true;
        if (frame) frame.classList.add('is-photo-empty');
      }
    });
  }

  img.dataset.fallbackApplied = 'false';
  img.dataset.fallbackSrc = fallback;

  img.src = primarySrc || fallback;
  if (assetConfig.alt) img.alt = assetConfig.alt;
  if (assetConfig.width) img.width = assetConfig.width;
  if (assetConfig.height) img.height = assetConfig.height;
  if (assetConfig.objectPosition) {
    img.style.objectPosition = assetConfig.objectPosition;
  }
}

function setImage(selector, assetConfig, defaultFallback = '') {
  if (!assetConfig) return;
  document.querySelectorAll(selector).forEach((img) => {
    applyImageWithFallback(img, assetConfig, defaultFallback);
  });
}

function renderFamilyMembers(selector, members) {
  const list = document.querySelector(selector);
  if (!list || !Array.isArray(members)) return;
  list.textContent = '';
  members.forEach((name) => {
    const li = document.createElement('li');
    li.className = 'family-member-name';
    li.textContent = name;
    list.appendChild(li);
  });
}

function hydrateResidenceBox(selector, value) {
  const span = document.querySelector(selector);
  if (!span) return;
  const box = span.closest('.family-residence-box');
  if (typeof value === 'string' && value.trim()) {
    span.textContent = value.trim();
    if (box) box.hidden = false;
  } else if (box) {
    span.textContent = '';
    box.hidden = true;
  }
}

function hydrateMonogram(assets, couple) {
  const primary = assets?.monogramImage || 'assets/icons/ps-logo.png';
  const fallback = assets?.monogramFallback || primary;

  const label = !isPlaceholderValue(couple?.combinedShort)
    ? `${couple.combinedShort} wedding monogram`
    : 'Wedding monogram';
  document.querySelectorAll('.hero-monogram, .closing-monogram').forEach((el) => {
    el.setAttribute('aria-label', label);
  });

  document.querySelectorAll('.nav-monogram-badge img, .hero-kv-floating-seal img').forEach((img) => {
    img.src = primary;
  });

  if (!primary || primary === fallback) {
    document.documentElement.style.setProperty('--monogram-image', `url("../${primary}")`);
    return;
  }

  const probe = new Image();
  probe.onload = () => {
    document.documentElement.style.setProperty('--monogram-image', `url("../${primary}")`);
  };
  probe.onerror = () => {
    document.documentElement.style.setProperty('--monogram-image', `url("../${fallback}")`);
  };
  probe.src = primary;
}

export function resolveGoogleMapsUrl(venue) {
  if (!venue) return '#scene-venue';
  if (venue.googleMapsUrl && !isPlaceholderValue(venue.googleMapsUrl) && venue.googleMapsUrl.startsWith('http')) {
    return venue.googleMapsUrl;
  }
  if (!isPlaceholderValue(venue.googleMapsQuery)) {
    const url = new URL('https://www.google.com/maps/search/');
    url.searchParams.set('api', '1');
    url.searchParams.set('query', venue.googleMapsQuery.trim());
    if (venue.googlePlaceId && !isPlaceholderValue(venue.googlePlaceId)) {
      url.searchParams.set('query_place_id', venue.googlePlaceId.trim());
    }
    return url.toString();
  }
  return '#scene-venue';
}

function hydrateSchematicRoute(reception) {
  const route = reception?.schematicRoute;
  if (!route) return;

  setText('[data-bind="reception.schematicRoute.originLabel"]', route.originLabel);
  setText('[data-bind="reception.schematicRoute.midpointLabel"]', route.midpointLabel);
  setText('[data-bind="reception.schematicRoute.destinationTitle"]', route.destinationTitle);
  setText('[data-bind="reception.schematicRoute.destinationSubtitle"]', route.destinationSubtitle);
  setText('[data-bind="reception.schematicRoute.travelNote"]', route.travelNote);

  const mapCanvas = document.querySelector('.schematic-map-canvas');
  if (mapCanvas && route.ariaLabel) {
    mapCanvas.setAttribute('aria-label', route.ariaLabel);
  }

  if (route.roadPathD) {
    document.querySelectorAll('[data-schematic-road]').forEach((pathEl) => {
      pathEl.setAttribute('d', route.roadPathD);
    });
  }

  if (route.originPoint) {
    const dot = document.getElementById('schematic-origin-dot');
    const text = document.getElementById('schematic-origin-text');
    if (dot) {
      dot.setAttribute('cx', String(route.originPoint.cx));
      dot.setAttribute('cy', String(route.originPoint.cy));
    }
    if (text) {
      text.setAttribute('x', String(route.originPoint.labelX));
      text.setAttribute('y', String(route.originPoint.labelY));
    }
  }

  if (route.midpointPoint) {
    const dot = document.getElementById('schematic-midpoint-dot');
    const text = document.getElementById('schematic-midpoint-text');
    if (dot) {
      dot.setAttribute('cx', String(route.midpointPoint.cx));
      dot.setAttribute('cy', String(route.midpointPoint.cy));
    }
    if (text) {
      text.setAttribute('x', String(route.midpointPoint.labelX));
      text.setAttribute('y', String(route.midpointPoint.labelY));
    }
  }

  if (route.destinationPoint) {
    const halo = document.getElementById('schematic-dest-halo');
    const pin = document.getElementById('schematic-dest-pin');
    if (halo) {
      halo.setAttribute('cx', String(route.destinationPoint.cx));
      halo.setAttribute('cy', String(route.destinationPoint.cy));
    }
    if (pin) {
      pin.setAttribute('cx', String(route.destinationPoint.cx));
      pin.setAttribute('cy', String(route.destinationPoint.cy));
    }
  }
}

export function hydrateEventContent(eventConfig) {
  if (!eventConfig) return;
  const { features, couple, event, reception, copy, families, assets } = eventConfig;

  // Document metadata
  if (event?.pageTitle) document.title = event.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && event?.metaDescription) {
    metaDesc.setAttribute('content', event.metaDescription);
  }

  hydrateMonogram(assets, couple);

  // Feature flags: English-only & disabled personalized greeting
  if (features?.englishOnly) {
    document
      .querySelectorAll('#scene2-tamil-panel, .tamil-toggle-wrap, .venue-tamil-pill, .family-side-tamil')
      .forEach((el) => {
        el.hidden = true;
        el.setAttribute('aria-hidden', 'true');
      });
  }

  const guestBanner = document.getElementById('guest-personal-banner');
  if (guestBanner && features?.guestGreetingEnabled === false) {
    guestBanner.classList.remove('visible');
    guestBanner.hidden = true;
    guestBanner.setAttribute('aria-hidden', 'true');
  }

  // Couple & header bindings
  setText('[data-bind="couple.monogramText"]', couple?.monogramText);
  setText('[data-bind="couple.combinedShort"]', couple?.combinedShort);
  setText('[data-bind="couple.groomShort"]', couple?.groomShort);
  setText('[data-bind="couple.brideShort"]', couple?.brideShort);
  setText('[data-bind="couple.groomFull"]', couple?.groomFull);
  setText('[data-bind="couple.brideFull"]', couple?.brideFull);

  // Event (Wedding Ceremony) schedule & venue bindings
  setText('[data-bind="event.typeLabel"]', event?.typeLabel);
  setText('[data-bind="event.ceremonyTitle"]', event?.ceremonyTitle || 'Wedding Ceremony');
  setText('[data-bind="event.heroMetaLine"]', event?.heroMetaLine || `${event?.compactDate} · ${event?.fullDateDisplay}`);
  setText('[data-bind="event.heroVenueBtnLabel"]', event?.heroVenueBtnLabel || 'Venues & Directions');
  setText('[data-bind="event.spacedDate"]', event?.spacedDate);
  setText('[data-bind="event.weekdayLabel"]', event?.weekdayLabel);
  setText('[data-bind="event.dayNumber"]', event?.dayNumber);
  setText('[data-bind="event.monthYearLabel"]', event?.monthYearLabel);
  setText('[data-bind="event.timeRangeDisplay"]', `${event?.timeRangeDisplay} ${event?.timeZoneLabel || 'IST'}`);
  setText(
    '[data-bind="event.tzCaptionDate"]',
    `${event?.weekdayLabel}, ${event?.compactDate} · ${event?.timeRangeDisplay} ${event?.timeZoneLabel || 'IST'}`
  );
  setText('[data-bind="event.venueDateLine"]', event?.fullDateDisplay || `${event?.weekdayLabel}, ${event?.compactDate}`);
  setText('[data-bind="event.venueTimeLine"]', `${event?.timeRangeDisplay} ${event?.timeZoneLabel || 'IST'}`);
  setText('[data-bind="event.venueName"]', event?.venueName);
  setText(
    '[data-bind="event.scheduleSummary"]',
    `${event?.fullDateDisplay} | ${event?.timeRangeDisplay} ${event?.timeZoneLabel || 'IST'}`
  );

  const cerAddressEl = document.querySelector('[data-bind="event.venueAddress"]');
  if (cerAddressEl) {
    if (!isPlaceholderValue(event?.venueAddress)) {
      cerAddressEl.textContent = event.venueAddress.trim();
      cerAddressEl.hidden = false;
    } else {
      cerAddressEl.textContent = '';
      cerAddressEl.hidden = true;
    }
  }

  const cerMapsLink = document.getElementById('link-ceremony-maps');
  const cerActionRow = document.getElementById('ceremony-map-action-row');
  const hasCeremonyMap = Boolean(
    event?.googleMapsUrl && !isPlaceholderValue(event.googleMapsUrl) && event.googleMapsUrl.startsWith('http')
  );
  if (cerMapsLink) {
    if (hasCeremonyMap) {
      cerMapsLink.setAttribute('href', event.googleMapsUrl);
      cerMapsLink.hidden = false;
      cerMapsLink.removeAttribute('aria-disabled');
    } else {
      cerMapsLink.setAttribute('href', '#scene-venue');
      cerMapsLink.hidden = true;
      cerMapsLink.setAttribute('aria-disabled', 'true');
    }
  }
  if (cerActionRow) {
    cerActionRow.hidden = !hasCeremonyMap;
    cerActionRow.setAttribute('aria-hidden', hasCeremonyMap ? 'false' : 'true');
  }

  // Reception schedule, venue & Google Maps bindings
  if (reception) {
    setText('[data-bind="reception.title"]', reception.title);
    setText('[data-bind="reception.dateLine"]', reception.fullDateDisplay || `${reception.weekdayLabel}, ${reception.compactDate}`);
    setText('[data-bind="reception.timeLine"]', `${reception.timeRangeDisplay} ${reception.timeZoneLabel || 'IST'}`);
    setText('[data-bind="reception.venueName"]', reception.venueName);
    setText(
      '[data-bind="reception.scheduleSummary"]',
      `${reception.fullDateDisplay} | ${reception.timeRangeDisplay} ${reception.timeZoneLabel || 'IST'}`
    );
    setText('[data-bind="reception.shortLocation"]', reception.shortLocation);
    setText('[data-bind="reception.landmark"]', reception.landmark);
    setText('[data-bind="reception.accessNotes"]', reception.accessNotes);
    setText('[data-bind="reception.pinLabel"]', reception.pinLabel);

    const mapsHref = resolveGoogleMapsUrl(reception);
    document.querySelectorAll('[data-bind-href="reception.googleMapsUrl"]').forEach((link) => {
      link.setAttribute('href', mapsHref);
    });

    hydrateSchematicRoute(reception);
  }

  // Copy bindings
  setText('[data-bind="copy.scene2Eyebrow"]', copy?.scene2Eyebrow);
  setText('[data-bind="copy.scene2Heading"]', copy?.scene2Heading);
  setText('[data-bind="copy.scene2LeadQuote"]', copy?.scene2LeadQuote);
  setText('[data-bind="copy.scene2BodyQuote"]', copy?.scene2BodyQuote);
  setText('[data-bind="copy.scene3Eyebrow"]', copy?.scene3Eyebrow);
  setText('[data-bind="copy.scene3StoryEyebrow"]', copy?.scene3StoryEyebrow);
  setText('[data-bind="copy.scene3StoryQuote"]', copy?.scene3StoryQuote);
  setText('[data-bind="copy.scene3PhotoNote"]', copy?.scene3PhotoNote);
  setText('[data-bind="copy.scene4DisplayQuote"]', copy?.scene4DisplayQuote);
  setText('[data-bind="copy.scene4SubQuote"]', copy?.scene4SubQuote);
  setText('[data-bind="copy.scene8Heading"]', copy?.scene8Heading);
  setText('[data-bind="copy.scene8Line1"]', copy?.scene8Line1);
  setText('[data-bind="copy.scene8Line2"]', copy?.scene8Line2);
  setText('[data-bind="copy.footerLine"]', copy?.footerLine);

  // Families bindings
  setText('[data-bind="families.eyebrow"]', families?.eyebrow);
  setText('[data-bind="families.heading"]', families?.heading);
  setText('[data-bind="families.groomSide.title"]', families?.groomSide?.title);
  hydrateResidenceBox('[data-bind="families.groomSide.residence"]', families?.groomSide?.residence);
  renderFamilyMembers('[data-bind-list="families.groomSide.members"]', families?.groomSide?.members);

  setText('[data-bind="families.brideSide.title"]', families?.brideSide?.title);
  hydrateResidenceBox('[data-bind="families.brideSide.residence"]', families?.brideSide?.residence);
  renderFamilyMembers('[data-bind-list="families.brideSide.members"]', families?.brideSide?.members);

  // Images & Lightbox bindings (blank architectural frames when src is empty)
  setImage('[data-bind-img="heroPortrait"]', assets?.heroPortrait);
  setImage('[data-bind-img="groomPortrait"]', assets?.groomPortrait);
  setImage('[data-bind-img="bridePortrait"]', assets?.bridePortrait);
  setImage('[data-bind-img="couplePrimaryPortrait"]', assets?.couplePrimaryPortrait);
  setImage('[data-bind-img="galleryHands"]', assets?.galleryCrops?.hands);

  const inspectBtn = document.getElementById('btn-inspect-portrait');
  const hasPrimaryPhoto = Boolean(assets?.couplePrimaryPortrait?.src && assets.couplePrimaryPortrait.src.trim());
  if (inspectBtn) {
    inspectBtn.hidden = !hasPrimaryPhoto;
    inspectBtn.setAttribute('aria-hidden', hasPrimaryPhoto ? 'false' : 'true');
  }

  setText('[data-bind="assets.couplePrimaryPortrait.lightboxTitle"]', assets?.couplePrimaryPortrait?.lightboxTitle);
  setText('[data-bind="assets.galleryCrops.hands.caption"]', assets?.galleryCrops?.hands?.caption);
  setText('[data-bind="assets.galleryCrops.hands.tabLabel"]', assets?.galleryCrops?.hands?.tabLabel);
  setText('[data-bind="assets.galleryCrops.closeup.tabLabel"]', assets?.galleryCrops?.closeup?.tabLabel);
  setText('[data-bind="assets.galleryCrops.rings.tabLabel"]', assets?.galleryCrops?.rings?.tabLabel);
}
