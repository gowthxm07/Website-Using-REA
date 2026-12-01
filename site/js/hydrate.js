/**
 * DOM Hydration Module
 * Populates static text, attributes, image sources, and venue schematic labels
 * from the single-source-of-truth WEDDING_EVENT configuration object.
 */

function setText(selector, value) {
  if (value == null) return;
  document.querySelectorAll(selector).forEach((el) => {
    el.textContent = value;
  });
}

function setImage(selector, assetConfig) {
  if (!assetConfig) return;
  document.querySelectorAll(selector).forEach((img) => {
    if (assetConfig.src) img.src = assetConfig.src;
    if (assetConfig.alt) img.alt = assetConfig.alt;
    if (assetConfig.objectPosition) {
      img.style.objectPosition = assetConfig.objectPosition;
    }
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

export function hydrateEventContent(eventConfig) {
  if (!eventConfig) return;
  const { couple, event, copy, venue, families, assets } = eventConfig;

  // Document metadata
  if (event?.pageTitle) document.title = event.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && event?.metaDescription) {
    metaDesc.setAttribute('content', event.metaDescription);
  }

  // Monogram background variable (CSS .kv-monogram)
  if (assets?.monogramImage) {
    document.documentElement.style.setProperty(
      '--monogram-image',
      `url("../${assets.monogramImage}")`
    );
  }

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

  // Venue & Schematic SVG bindings
  setText('[data-bind="venue.tamilNameLine"]', venue?.tamilNameLine);
  setText('[data-bind="venue.name"]', venue?.name);
  setText('[data-bind="venue.shortLocation"]', venue?.shortLocation);
  setText('[data-bind="venue.landmark"]', venue?.landmark);
  setText('[data-bind="venue.pinLabel"]', venue?.pinLabel);
  setText('[data-bind="venue.schematicRoute.originLabel"]', venue?.schematicRoute?.originLabel);
  setText('[data-bind="venue.schematicRoute.midpointLabel"]', venue?.schematicRoute?.midpointLabel);
  setText('[data-bind="venue.schematicRoute.destinationTitle"]', venue?.schematicRoute?.destinationTitle);
  setText('[data-bind="venue.schematicRoute.destinationSubtitle"]', venue?.schematicRoute?.destinationSubtitle);

  const mapCanvas = document.querySelector('.schematic-map-canvas');
  if (mapCanvas && venue?.schematicRoute?.ariaLabel) {
    mapCanvas.setAttribute('aria-label', venue.schematicRoute.ariaLabel);
  }

  document.querySelectorAll('[data-bind-href="venue.googleMapsUrl"]').forEach((link) => {
    if (venue?.googleMapsUrl) {
      link.setAttribute('href', venue.googleMapsUrl);
    }
  });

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

  // Images & Lightbox bindings
  setImage('[data-bind-img="heroPortrait"]', assets?.heroPortrait);
  setImage('[data-bind-img="groomPortrait"]', assets?.groomPortrait);
  setImage('[data-bind-img="bridePortrait"]', assets?.bridePortrait);
  setImage('[data-bind-img="couplePrimaryPortrait"]', assets?.couplePrimaryPortrait);
  setImage('[data-bind-img="galleryHands"]', assets?.galleryCrops?.hands);

  setText('[data-bind="assets.couplePrimaryPortrait.lightboxTitle"]', assets?.couplePrimaryPortrait?.lightboxTitle);
  setText('[data-bind="assets.galleryCrops.hands.caption"]', assets?.galleryCrops?.hands?.caption);
  setText('[data-bind="assets.galleryCrops.hands.tabLabel"]', assets?.galleryCrops?.hands?.tabLabel);
  setText('[data-bind="assets.galleryCrops.closeup.tabLabel"]', assets?.galleryCrops?.closeup?.tabLabel);
  setText('[data-bind="assets.galleryCrops.rings.tabLabel"]', assets?.galleryCrops?.rings?.tabLabel);
}
