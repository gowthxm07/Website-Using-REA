/**
 * WEDDING_EVENT — Single Source of Truth Configuration Schema
 *
 * Replace every `[TBD: ...]` placeholder with the new couple's verified details
 * before final content population. Image assets currently point to neutral SVG
 * placeholders matching exact aspect ratios until Milestone 3E-B photo integration.
 */
export const WEDDING_EVENT = {
  // 1. Couple & Monogram Identity
  couple: {
    groomFull: '[TBD: Groom Full Name]',
    groomShort: '[TBD: Groom Short Name]',
    groomInitial: '[TBD]',
    brideFull: '[TBD: Bride Full Name]',
    brideShort: '[TBD: Bride Short Name]',
    brideInitial: '[TBD]',
    monogramText: 'G&B',
    combinedShort: '[TBD: Groom & Bride]',
    tamilGroomName: '[TBD: Groom Tamil Name]',
    tamilBrideName: '[TBD: Bride Tamil Name]'
  },

  // 2. Event Schedule, Timezone & Calendar Metadata
  event: {
    typeLabel: 'Wedding Reception',
    pageTitle: '[TBD: Couple — Wedding Reception Invitation]',
    metaDescription: '[TBD: Wedding Reception Invitation Summary]',
    weekdayLabel: '[TBD: DAY]',
    dayNumber: '14',
    monthYearLabel: '[TBD: MM · YYYY]',
    compactDate: '[TBD: DD.MM.YYYY]',
    spacedDate: '[TBD: DD · MM · YYYY]',
    cityShort: '[TBD: City]',
    timeRangeDisplay: '[TBD: 6:00 PM – 9:00 PM]',
    timeZoneName: 'Asia/Kolkata',
    timeZoneLabel: 'IST',
    timeZoneOffsetLabel: 'UTC+05:30',
    isoStart: '[TBD: YYYY-MM-DDTHH:mm:ss+05:30]',
    isoEnd: '[TBD: YYYY-MM-DDTHH:mm:ss+05:30]',
    utcStart: '[TBD: YYYYMMDDTHHmmssZ]',
    utcEnd: '[TBD: YYYYMMDDTHHmmssZ]'
  },

  // 3. Calendar Export Settings (.ics & Google Calendar)
  calendar: {
    icsProdId: '-//WeddingInvitation//Reception2026//EN',
    icsUid: '[TBD: couple-reception@domain.wedding]',
    icsFilename: '[TBD: Couple-Wedding-Reception.ics]',
    icsDtstamp: '[TBD: YYYYMMDDTHHmmssZ]',
    summaryTitle: '[TBD: Groom & Bride — Wedding Reception]',
    detailsText: '[TBD: Calendar description]'
  },

  // 4. Invitation Copy & Bilingual Tamil Messages
  copy: {
    heroGuestPrefix: 'Cordially inviting',
    heroDefaultGuest: 'Honoured Guest',
    scene2Eyebrow: 'Wedding Reception Invitation',
    scene2Heading: 'A Celebration of Love',
    scene2LeadQuote:
      '“Together with our families, we warmly invite you to celebrate the beginning of our beautiful journey together.”',
    scene2BodyQuote:
      '“[TBD: With the blessings of our elders and the love of our families, we cordially invite you to join us in celebrating the wedding reception of Groom and Bride.]”',
    tamilHeader: 'உ · ஸ்ரீ கணபதி துணை · திருமண வரவேற்பு அழைப்பிதழ்',
    tamilBodyTemplate:
      '[TBD: பெரியோர்களின் ஆசியுடனும், இரு குடும்பத்தினரின் அன்புடனும் நடைபெறும் மணமக்கள் திருமண வரவேற்பு விழாவிற்கு அன்புடன் அழைக்கின்றோம்.]',
    scene3Eyebrow: 'Portrait of Togetherness',
    scene3StoryEyebrow: '[TBD: DAY EVENING · CITY]',
    scene3StoryQuote:
      '“Every shared smile and quiet promise has led us to this evening of gratitude, surrounded by the elders, relatives, and friends who shaped our lives.”',
    scene3PhotoNote: '[TBD: Photography attribution and lighting note.]',
    scene4DisplayQuote: '“Two Hearts. One Beautiful Beginning.”',
    scene4SubQuote: '“Join us as we celebrate this special chapter in our lives.”',
    scene8Heading: '“Your Presence Is Our Greatest Gift”',
    scene8Line1: '“Your presence and blessings will make our celebration even more special.”',
    scene8Line2: '“[TBD: With love and warm regards, Couple and our families.]”',
    footerLine:
      '[TBD: Groom Full & Bride Full · Wedding Reception · Date · Venue, City]'
  },

  // 5. Venue & Google Maps Integration
  venue: {
    name: '[TBD: Venue Hall Name]',
    tamilNameLine: '[TBD: Tamil Venue Name · Area, City]',
    shortLocation: '[TBD: Area, City, State, Country]',
    fullAddressCopyText: '[TBD: Full postal address]',
    landmark: '[TBD: Street / Landmark, Area, City – PIN]',
    pinLabel: '[TBD: City · PIN XXXXXX]',
    googleMapsQuery: '',
    googlePlaceId: null,
    googleMapsUrl: '#scene-venue',
    schematicRoute: {
      isConfigured: false,
      ariaLabel: 'Illustrated route map placeholder showing approach to reception venue',
      originLabel: '[TBD: Origin Bus Stand / Rly Stn]',
      midpointLabel: '[TBD: Approach Landmark Rd]',
      destinationTitle: '[TBD: Venue Hall]',
      destinationSubtitle: '[TBD: Area · City]',
      roadPathD: 'M28 175C95 168 150 135 215 112C265 94 320 82 385 68',
      originPoint: { cx: 58, cy: 171, labelX: 32, labelY: 198 },
      midpointPoint: { cx: 198, cy: 118, labelX: 148, labelY: 146 },
      destinationPoint: { cx: 318, cy: 82 }
    }
  },

  // 6. Families (Scene 07)
  families: {
    eyebrow: 'With the Love & Blessings of Our Elders',
    heading: 'Our Families',
    groomSide: {
      title: 'Groom’s Family',
      tamilTitle: 'மணமகன் வீட்டார்',
      members: ['[TBD: Groom Parent 1]', '[TBD: Groom Parent 2]'],
      residence: '[TBD: Groom Family Residence]'
    },
    brideSide: {
      title: 'Bride’s Family',
      tamilTitle: 'மணமகள் வீட்டார்',
      members: ['[TBD: Bride Parent 1]', '[TBD: Bride Parent 2]'],
      residence: '[TBD: Bride Family Residence]'
    }
  },

  // 7. Photographs, Gallery Crops, Monogram & Intro Film Settings
  //    Target replacement filenames are documented in ASSET_REPLACEMENT_MANIFEST.md
  assets: {
    monogramImage: 'assets/icons/monogram-placeholder.svg',
    monogramFallback: 'assets/icons/monogram-placeholder.svg',
    introFilm: {
      enabled: false,
      movSrc: 'assets/film/couple-walk-alpha.mov',
      webmSrc: 'assets/film/couple-walk-alpha.webm',
      width: 708,
      height: 825,
      ariaLabel: 'Opening walking film animation'
    },
    heroPortrait: {
      // Final target path: assets/images/hero-couple.webp (1080x1620, 2:3)
      src: 'assets/images/placeholder-2x3.svg',
      fallbackSrc: 'assets/images/placeholder-2x3.svg',
      alt: 'Couple hero portrait placeholder (2:3)',
      width: 1080,
      height: 1620,
      objectPosition: 'center 18%'
    },
    groomPortrait: {
      // Final target path: assets/images/groom-portrait.webp (800x1200, 2:3)
      src: 'assets/images/placeholder-2x3.svg',
      fallbackSrc: 'assets/images/placeholder-2x3.svg',
      alt: 'Groom portrait placeholder (2:3)',
      width: 800,
      height: 1200,
      objectPosition: 'center center'
    },
    bridePortrait: {
      // Final target path: assets/images/bride-portrait.webp (800x1200, 2:3)
      src: 'assets/images/placeholder-2x3.svg',
      fallbackSrc: 'assets/images/placeholder-2x3.svg',
      alt: 'Bride portrait placeholder (2:3)',
      width: 800,
      height: 1200,
      objectPosition: 'center center'
    },
    couplePrimaryPortrait: {
      // Final target path: assets/images/couple-primary.webp (1080x1620, 2:3; shared with Lightbox)
      src: 'assets/images/placeholder-2x3.svg',
      fallbackSrc: 'assets/images/placeholder-2x3.svg',
      alt: 'Primary couple portrait placeholder (2:3)',
      width: 1080,
      height: 1620,
      objectPosition: 'center 15%',
      lightboxTitle: '[TBD: Groom & Bride — Original Portrait]'
    },
    galleryCrops: {
      hands: {
        // Final target path: assets/images/detail-hands.webp (1000x800, 5:4)
        tabLabel: 'Hands & Mehendi',
        src: 'assets/images/placeholder-5x4.svg',
        fallbackSrc: 'assets/images/placeholder-5x4.svg',
        alt: 'Detail crop placeholder I (5:4)',
        caption: 'Detail I · Clasped Hands, Mehendi & Bangles',
        objectPosition: 'center center'
      },
      closeup: {
        // Final target path: assets/images/detail-closeup.webp (1000x800, 5:4)
        tabLabel: 'Together',
        src: 'assets/images/placeholder-5x4.svg',
        fallbackSrc: 'assets/images/placeholder-5x4.svg',
        alt: 'Detail crop placeholder II (5:4)',
        caption: 'Detail II · [TBD: Couple] — Together',
        objectPosition: 'center center'
      },
      rings: {
        // Final target path: assets/images/detail-rings.webp (1000x800, 5:4)
        tabLabel: 'The Rings',
        src: 'assets/images/placeholder-5x4.svg',
        fallbackSrc: 'assets/images/placeholder-5x4.svg',
        alt: 'Detail crop placeholder III (5:4)',
        caption: 'Detail III · The Rings',
        objectPosition: 'center center'
      }
    }
  }
};
