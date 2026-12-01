/**
 * DOM Hydration Module (Milestone 3E-A Enhanced)
 * Populates static text, attributes, image sources with graceful fallbacks,
 * custom monogram artwork with fallback, and customizable Scene 06 schematic
 * from the single-source-of-truth WEDDING_EVENT configuration object.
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

export function applyImageWithFallback(img, assetConfig, defaultFallback = 'assets/images/placeholder-2x3.svg') {
  if (!img || !assetConfig) return;
  const fallback = assetConfig.fallbackSrc || defaultFallback;

  if (img.dataset.fallbackBound !== 'true') {
    img.dataset.fallbackBound = 'true';
    img.addEventListener('error', () => {
      if (img.dataset.fallbackApplied === 'true') return;
      const targetFallback = img.dataset.fallbackSrc || defaultFallback;
      if (targetFallback && img.getAttribute('src') !== targetFallback) {
        img.dataset.fallbackApplied = 'true';
        img.src = targetFallback;
      }
    });
  }

  img.dataset.fallbackApplied = 'false';
  img.dataset.fallbackSrc = fallback;

  if (assetConfig.src) img.src = assetConfig.src;
  if (assetConfig.alt) img.alt = assetConfig.alt;
  if (assetConfig.width) img.width = assetConfig.width;
  if (assetConfig.height) img.height = assetConfig.height;
  if (assetConfig.objectPosition) {
    img.style.objectPosition = assetConfig.objectPosition;
  }
}

function setImage(selector, assetConfig, defaultFallback) {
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

function hydrateMonogram(assets, couple) {
  const primary = assets?.monogramImage;
  const fallback = assets?.monogramFallback || 'assets/icons/monogram-placeholder.svg';

  const label = !isPlaceholderValue(couple?.combinedShort)
    ? `${couple.combinedShort} monogram`
    : 'Couple monogram';
  document.querySelectorAll('.hero-monogram, .closing-monogram').forEach((el) => {
    el.setAttribute('aria-label', label);
  });

  if (!primary || primary === fallback) {
    document.documentElement.style.setProperty('--monogram-image', `url("../${fallback}")`);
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

function hydrateSchematicRoute(venue) {
  const route = venue?.schematicRoute;
  if (!route) return;

  setText('[data-bind="venue.schematicRoute.originLabel"]', route.originLabel);
  setText('[data-bind="venue.schematicRoute.midpointLabel"]', route.midpointLabel);
  setText('[data-bind="venue.schematicRoute.destinationTitle"]', route.destinationTitle);
  setText('[data-bind="venue.schematicRoute.destinationSubtitle"]', route.destinationSubtitle);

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
  const { couple, event, copy, venue, families, assets } = eventConfig;

  // Document metadata
  if (event?.pageTitle) document.title = event.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && event?.metaDescription) {
    metaDesc.setAttribute('content', event.metaDescription);
  }

  hydrateMonogram(assets, couple);

  // Couple & header bindings
  setText('[data-bind="couple.monogramText"]', couple?.monogramText);
  setText('[data-bind="couple.combinedShort"]', couple?.combinedShort);
  setText('[data-bind="couple.groomShort"]', couple?.groomShort);
  setText('[data-bind="couple.brideShort"]', couple?.brideShort);
  setText('[data-bind="couple.groomFull"]', couple?.groomFull);
  setText('[data-bind="couple.brideFull"]', couple?.brideFull);

  // Event & date bindings
  setText('[data-bind="event.typeLabel"]', event?.typeLabel);
  setText('[data-bind="event.dateAndCity"]', `${event?.compactDate} · ${event?.cityShort}`);
  setText('[data-bind="event.spacedDate"]', event?.spacedDate);
  setText('[data-bind="event.weekdayLabel"]', event?.weekdayLabel);
  setText('[data-bind="event.dayNumber"]', event?.dayNumber);
  setText('[data-bind="event.monthYearLabel"]', event?.monthYearLabel);
  setText('[data-bind="event.timeRangeDisplay"]', event?.timeRangeDisplay);
  setText('[data-bind="event.venueBtnLabel"]', `${venue?.name} · ${event?.cityShort}`);
  setText(
    '[data-bind="event.tzCaptionDate"]',
    `${event?.weekdayLabel}, ${event?.compactDate}, ${event?.timeRangeDisplay} ${event?.timeZoneLabel}`
  );
  setText('[data-bind="event.venueDateLine"]', `${event?.weekdayLabel}, ${event?.compactDate}`);
  setText('[data-bind="event.venueTimeLine"]', `${event?.timeRangeDisplay} ${event?.timeZoneLabel}`);

  // Copy bindings
  setText('[data-bind="copy.heroGuestPrefix"]', copy?.heroGuestPrefix);
  setText('[data-bind="copy.heroDefaultGuest"]', copy?.heroDefaultGuest);
  setText('[data-bind="copy.scene2Eyebrow"]', copy?.scene2Eyebrow);
  setText('[data-bind="copy.scene2Heading"]', copy?.scene2Heading);
  setText('[data-bind="copy.scene2LeadQuote"]', copy?.scene2LeadQuote);
  setText('[data-bind="copy.scene2BodyQuote"]', copy?.scene2BodyQuote);
  setText('[data-bind="copy.tamilHeader"]', copy?.tamilHeader);
  setText('[data-bind="copy.tamilBodyTemplate"]', copy?.tamilBodyTemplate);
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

  // Venue & Google Maps bindings
  setText('[data-bind="venue.tamilNameLine"]', venue?.tamilNameLine);
  setText('[data-bind="venue.name"]', venue?.name);
  setText('[data-bind="venue.shortLocation"]', venue?.shortLocation);
  setText('[data-bind="venue.landmark"]', venue?.landmark);
  setText('[data-bind="venue.pinLabel"]', venue?.pinLabel);

  const mapsHref = resolveGoogleMapsUrl(venue);
  document.querySelectorAll('[data-bind-href="venue.googleMapsUrl"]').forEach((link) => {
    link.setAttribute('href', mapsHref);
  });

  hydrateSchematicRoute(venue);

  // Families bindings
  setText('[data-bind="families.eyebrow"]', families?.eyebrow);
  setText('[data-bind="families.heading"]', families?.heading);
  setText('[data-bind="families.groomSide.title"]', families?.groomSide?.title);
  setText('[data-bind="families.groomSide.tamilTitle"]', families?.groomSide?.tamilTitle);
  setText('[data-bind="families.groomSide.residence"]', families?.groomSide?.residence);
  renderFamilyMembers('[data-bind-list="families.groomSide.members"]', families?.groomSide?.members);

  setText('[data-bind="families.brideSide.title"]', families?.brideSide?.title);
  setText('[data-bind="families.brideSide.tamilTitle"]', families?.brideSide?.tamilTitle);
  setText('[data-bind="families.brideSide.residence"]', families?.brideSide?.residence);
  renderFamilyMembers('[data-bind-list="families.brideSide.members"]', families?.brideSide?.members);

  // Images & Lightbox bindings (with fallback protection)
  setImage('[data-bind-img="heroPortrait"]', assets?.heroPortrait, 'assets/images/placeholder-2x3.svg');
  setImage('[data-bind-img="groomPortrait"]', assets?.groomPortrait, 'assets/images/placeholder-2x3.svg');
  setImage('[data-bind-img="bridePortrait"]', assets?.bridePortrait, 'assets/images/placeholder-2x3.svg');
  setImage('[data-bind-img="couplePrimaryPortrait"]', assets?.couplePrimaryPortrait, 'assets/images/placeholder-2x3.svg');
  setImage('[data-bind-img="galleryHands"]', assets?.galleryCrops?.hands, 'assets/images/placeholder-5x4.svg');

  setText('[data-bind="assets.couplePrimaryPortrait.lightboxTitle"]', assets?.couplePrimaryPortrait?.lightboxTitle);
  setText('[data-bind="assets.galleryCrops.hands.caption"]', assets?.galleryCrops?.hands?.caption);
  setText('[data-bind="assets.galleryCrops.hands.tabLabel"]', assets?.galleryCrops?.hands?.tabLabel);
  setText('[data-bind="assets.galleryCrops.closeup.tabLabel"]', assets?.galleryCrops?.closeup?.tabLabel);
  setText('[data-bind="assets.galleryCrops.rings.tabLabel"]', assets?.galleryCrops?.rings?.tabLabel);
}
