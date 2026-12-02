/**
 * WEDDING_EVENT — Single Source of Truth Configuration Schema
 *
 * Praveen Sengodan & Swathi Nachimuthu (Friday, 12 March 2027)
 * Wedding Ceremony (Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple)
 * and Wedding Reception (Nalam Mahal) have independent schedules and venue details.
 * Engagement photograph slots remain intentionally empty until final images arrive.
 */
export const WEDDING_EVENT = {
  // 0. Feature Flags
  features: {
    language: 'en',
    englishOnly: true,
    guestGreetingEnabled: false,
    audioEnabled: false
  },

  // 1. Couple & Monogram Identity
  couple: {
    groomFull: 'Praveen Sengodan',
    groomShort: 'Praveen S',
    groomInitial: 'P',
    brideFull: 'Swathi Nachimuthu',
    brideShort: 'Swathi N',
    brideInitial: 'S',
    monogramText: 'PS',
    combinedShort: 'Praveen & Swathi'
  },

  // 2. Wedding Ceremony Schedule & Venue (Countdown Anchor)
  event: {
    typeLabel: 'Wedding Ceremony & Reception',
    ceremonyTitle: 'Wedding Ceremony',
    pageTitle: 'Praveen S & Swathi N — Wedding Invitation · 12.03.2027',
    metaDescription:
      'Wedding invitation for Praveen Sengodan and Swathi Nachimuthu on Friday, 12 March 2027 — Wedding Ceremony at Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple and Reception at Nalam Mahal, Karur District.',
    weekdayLabel: 'FRIDAY',
    dayNumber: '12',
    monthYearLabel: '03 · 2027',
    compactDate: '12.03.2027',
    spacedDate: '12 · 03 · 2027',
    fullDateDisplay: '12 March 2027',
    heroMetaLine: '12.03.2027 · Friday',
    heroVenueBtnLabel: 'Venues & Directions',
    cityShort: '',
    timeRangeDisplay: '4:30 AM – 5:30 AM',
    timeZoneName: 'Asia/Kolkata',
    timeZoneLabel: 'IST',
    timeZoneOffsetLabel: 'UTC+05:30',
    isoStart: '2027-03-12T04:30:00+05:30',
    isoEnd: '2027-03-12T05:30:00+05:30',
    utcStart: '20270311T230000Z',
    utcEnd: '20270312T000000Z',
    venueName: 'Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple',
    venueAddress: null,
    googleMapsUrl: 'https://maps.app.goo.gl/krfHSuRDP8G7ahuP9'
  },

  // 2B. Independent Wedding Reception Schedule & Venue (Nalam Mahal)
  reception: {
    title: 'Wedding Reception',
    weekdayLabel: 'FRIDAY',
    compactDate: '12.03.2027',
    fullDateDisplay: '12 March 2027',
    timeRangeDisplay: '12:30 PM – 3:00 PM',
    timeZoneName: 'Asia/Kolkata',
    timeZoneLabel: 'IST',
    isoStart: '2027-03-12T12:30:00+05:30',
    isoEnd: '2027-03-12T15:00:00+05:30',
    utcStart: '20270312T070000Z',
    utcEnd: '20270312T093000Z',
    venueName: 'Nalam Mahal',
    shortLocation: 'NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109.',
    venueAddress:
      'Nalam Mahal, NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109, India.',
    landmark:
      'NH 44 (Srinagar–Kanyakumari Highway), near Panaiyampalayam / Nagampalli · Sellaparaiamman Temple & Arulmigu Sellandiamman Temple nearby.',
    accessNotes:
      'Service road access outside venue · Spacious parking available · Allow buffer for moderate highway traffic.',
    pinLabel: 'Reception Venue · Karur District · PIN 639109',
    googleMapsQuery: 'Nalam Mahal NH 44 Malaikovilur Aravakurichi Karur Tamil Nadu 639109',
    googlePlaceId: null,
    googleMapsUrl: 'https://maps.app.goo.gl/sPB45TzQ62jxrsXCA',
    schematicRoute: {
      isConfigured: true,
      ariaLabel:
        'Illustrative reception venue route schematic showing approach from Karur via NH 44 (approximately 19.8 km, around 26 minutes) to Nalam Mahal',
      originLabel: 'Karur',
      midpointLabel: 'NH 44 · Malaikovilur',
      destinationTitle: 'Nalam Mahal',
      destinationSubtitle: 'Approx. 19.8 km · ~26 mins',
      travelNote:
        'Illustrative reception venue route only · Karur → NH 44 → Nalam Mahal (Approx. 19.8 km, ~26 mins via NH 44). Directions to the wedding temple will be shared separately.',
      roadPathD: 'M28 175C95 168 150 135 215 112C265 94 320 82 385 68',
      originPoint: { cx: 58, cy: 171, labelX: 44, labelY: 198 },
      midpointPoint: { cx: 198, cy: 118, labelX: 172, labelY: 148 },
      destinationPoint: { cx: 318, cy: 82 }
    }
  },

  // 3. Calendar Export Settings (Multi-VEVENT .ics & Dual Google Calendar Links)
  calendar: {
    icsProdId: '-//PraveenSwathiWedding//Invitation2027//EN',
    icsFilename: 'Praveen-Swathi-Wedding-12-03-2027.ics',
    icsDtstamp: '',
    weddingUid: 'praveen-swathi-ceremony-20270312@wedding.invitation',
    weddingSummary: 'Praveen S & Swathi N — Wedding Ceremony',
    weddingDetails:
      'Wedding ceremony of Praveen Sengodan and Swathi Nachimuthu on Friday, 12 March 2027 (4:30 AM – 5:30 AM IST) at Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple.',
    receptionUid: 'praveen-swathi-reception-20270312@wedding.invitation',
    receptionSummary: 'Praveen S & Swathi N — Wedding Reception',
    receptionDetails:
      'Wedding reception of Praveen Sengodan and Swathi Nachimuthu on Friday, 12 March 2027 (12:30 PM – 3:00 PM IST) at Nalam Mahal, NH 44, Malaikovilur, Aravakurichi, Karur District, Tamil Nadu 639109, India.'
  },

  // 4. Invitation Copy (English Only, Concise & Traditional)
  copy: {
    scene2Eyebrow: 'Wedding Invitation',
    scene2Heading: 'Together With Our Families',
    scene2LeadQuote:
      '“With the blessings of our elders and the warmth of both families, we cordially invite you to celebrate the marriage of Praveen Sengodan and Swathi Nachimuthu.”',
    scene2BodyQuote:
      '“Join us in blessing Praveen S and Swathi N on Friday, 12 March 2027 at Malaiyur Sri Kalyana Kanakagiri Velayutha Swamy Temple, followed by the wedding reception at Nalam Mahal.”',
    scene3Eyebrow: 'A Quiet Keepsake',
    scene3StoryEyebrow: 'FRIDAY · 12 MARCH 2027 · CEREMONY & RECEPTION',
    scene3StoryQuote:
      '“Surrounded by our parents, relatives, and dear friends, we look forward to sharing this auspicious morning and celebratory afternoon with you.”',
    scene3PhotoNote:
      'Wedding Ceremony 4:30 AM – 5:30 AM IST · Reception 12:30 PM – 3:00 PM IST · 12 March 2027.',
    scene4DisplayQuote: '“Two Hearts. One New Beginning.”',
    scene4SubQuote:
      '“Your presence and heartfelt blessings will make our wedding day truly memorable.”',
    scene8Heading: '“Your Presence Is Our Greatest Gift”',
    scene8Line1:
      '“We look forward to welcoming you on Friday, 12 March 2027.”',
    scene8Line2:
      '“With warm regards, Praveen, Swathi, and our families.”',
    footerLine:
      'Praveen Sengodan & Swathi Nachimuthu · Friday, 12.03.2027 · Wedding Ceremony & Reception'
  },

  // 5. Families (Scene 07)
  families: {
    eyebrow: 'With the Blessings of Our Parents',
    heading: 'Our Families',
    groomSide: {
      title: 'Groom’s Family',
      members: ['Sengodan P', 'Vasanthi S'],
      residence: ''
    },
    brideSide: {
      title: 'Bride’s Family',
      members: ['Nachimuthu P', 'Sumathi N'],
      residence: ''
    }
  },

  // 6. Logo, PS Intro & Reserved Empty Photograph Slots
  //    Target replacement filenames are documented in ASSET_REPLACEMENT_MANIFEST.md
  assets: {
    monogramImage: 'assets/icons/ps-logo.png',
    monogramFallback: 'assets/icons/ps-logo.png',
    monogramIntro: {
      enabled: true,
      durationMs: 2600
    },
    heroPortrait: {
      // Reserved target path: assets/images/hero-couple.webp (1080x1620, 2:3)
      src: '',
      fallbackSrc: '',
      alt: 'Praveen and Swathi hero portrait',
      width: 1080,
      height: 1620,
      objectPosition: 'center 18%'
    },
    groomPortrait: {
      // Reserved target path: assets/images/groom-portrait.webp (800x1200, 2:3)
      src: '',
      fallbackSrc: '',
      alt: 'Praveen Sengodan portrait',
      width: 800,
      height: 1200,
      objectPosition: 'center center'
    },
    bridePortrait: {
      // Reserved target path: assets/images/bride-portrait.webp (800x1200, 2:3)
      src: '',
      fallbackSrc: '',
      alt: 'Swathi Nachimuthu portrait',
      width: 800,
      height: 1200,
      objectPosition: 'center center'
    },
    couplePrimaryPortrait: {
      // Reserved target path: assets/images/couple-primary.webp (1080x1620, 2:3; shared with Lightbox)
      src: '',
      fallbackSrc: '',
      alt: 'Praveen and Swathi couple portrait',
      width: 1080,
      height: 1620,
      objectPosition: 'center 15%',
      lightboxTitle: 'Praveen S & Swathi N — Portrait'
    },
    galleryCrops: {
      hands: {
        // Reserved target path: assets/images/detail-hands.webp (1000x800, 5:4)
        tabLabel: 'Moment I',
        src: '',
        fallbackSrc: '',
        alt: 'Praveen and Swathi gallery frame I',
        caption: 'Gallery I · Moments Together',
        objectPosition: 'center center'
      },
      closeup: {
        // Reserved target path: assets/images/detail-closeup.webp (1000x800, 5:4)
        tabLabel: 'Moment II',
        src: '',
        fallbackSrc: '',
        alt: 'Praveen and Swathi gallery frame II',
        caption: 'Gallery II · Portrait Selection',
        objectPosition: 'center center'
      },
      rings: {
        // Reserved target path: assets/images/detail-rings.webp (1000x800, 5:4)
        tabLabel: 'Moment III',
        src: '',
        fallbackSrc: '',
        alt: 'Praveen and Swathi gallery frame III',
        caption: 'Gallery III · Keepsake Detail',
        objectPosition: 'center center'
      }
    }
  }
};
