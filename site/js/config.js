/**
 * WEDDING_EVENT — Single Source of Truth Configuration Schema
 *
 * Replace every `[TBD: ...]` placeholder with the new couple's verified details
 * before populating scenes in Milestones 3B–3E. Do not invent unknown details.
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
    monogramText: '[TBD]',
    combinedShort: '[TBD: Groom & Bride]',
    tamilGroomName: '[TBD: Groom Name in Tamil]',
    tamilBrideName: '[TBD: Bride Name in Tamil]'
  },

  // 2. Event Schedule, Timezone & Calendar Metadata
  event: {
    typeLabel: 'Wedding Reception',
    pageTitle: '[TBD: Groom & Bride — Wedding Reception Invitation · DD.MM.YYYY]',
    metaDescription: '[TBD: SEO invitation summary with couple names, date, and venue]',
    weekdayLabel: '[TBD: DAY OF WEEK]',
    dayNumber: '[TBD]',
    monthYearLabel: '[TBD: MM · YYYY]',
    compactDate: '[TBD: DD.MM.YYYY]',
    spacedDate: '[TBD: DD · MM · YYYY]',
    cityShort: '[TBD: City]',
    timeRangeDisplay: '[TBD: H:MM PM – H:MM PM]',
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
    icsUid: '[TBD: couple-reception-yyyymmdd@domain.wedding]',
    icsFilename: '[TBD: Couple-Wedding-Reception-DD-MM-YYYY.ics]',
    icsDtstamp: '[TBD: YYYYMMDDTHHmmssZ]',
    summaryTitle: '[TBD: Groom & Bride — Wedding Reception]',
    detailsText: '[TBD: Calendar description containing blessings, date, IST time, and venue]'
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
      '[TBD: Formal English invitation quote mentioning Groom and Bride names]',
    tamilHeader: 'உ · ஸ்ரீ கணபதி துணை · திருமண வரவேற்பு அழைப்பிதழ்',
    tamilBodyTemplate:
      '[TBD: Traditional Tamil invitation summary with Groom and Bride Tamil names]',
    scene3Eyebrow: 'Portrait of Togetherness',
    scene3StoryEyebrow: '[TBD: DAY EVENING · CITY]',
    scene3StoryQuote:
      '“Every shared smile and quiet promise has led us to this evening of gratitude, surrounded by the elders, relatives, and friends who shaped our lives.”',
    scene3PhotoNote: '[TBD: Photography lighting & location attribution note]',
    scene4DisplayQuote: '“Two Hearts. One Beautiful Beginning.”',
    scene4SubQuote: '“Join us as we celebrate this special chapter in our lives.”',
    scene8Heading: '“Your Presence Is Our Greatest Gift”',
    scene8Line1: '“Your presence and blessings will make our celebration even more special.”',
    scene8Line2: '[TBD: With love and warm regards, Couple and our families.]',
    footerLine:
      '[TBD: Groom Full & Bride Full · Wedding Reception · Weekday, DD.MM.YYYY · Venue, City]'
  },

  // 5. Venue & Google Maps Integration
  venue: {
    name: '[TBD: Venue Hall Name]',
    tamilNameLine: '[TBD: Tamil Venue Name · Area, City]',
    shortLocation: '[TBD: Area, City, State, Country]',
    fullAddressCopyText: '[TBD: Complete postal address copied to clipboard]',
    landmark: '[TBD: Road / Landmark, Area, City – PIN]',
    pinLabel: '[TBD: City · PIN XXXXXX]',
    googleMapsQuery: '[TBD: URL-encoded venue query]',
    googlePlaceId: null,
    googleMapsUrl: '[TBD: https://www.google.com/maps/search/?api=1&query=...]',
    schematicRoute: {
      ariaLabel: '[TBD: Illustrated route map description]',
      originLabel: '[TBD: Origin Bus Stand / Railway Station]',
      midpointLabel: '[TBD: Landmark Approach Road]',
      destinationTitle: '[TBD: Venue Hall Name]',
      destinationSubtitle: '[TBD: Area · City]'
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
  assets: {
    monogramImage: 'assets/icons/monogram.png',
    introFilm: {
      enabled: false,
      movSrc: 'assets/film/couple-walk-alpha.mov',
      webmSrc: 'assets/film/couple-walk-alpha.webm',
      width: 708,
      height: 825,
      ariaLabel: '[TBD: Opening walking film description]'
    },
    heroPortrait: {
      src: 'assets/images/hero-couple.webp',
      fallbackSrc: 'assets/images/hero-couple.jpg',
      alt: '[TBD: Couple hero portrait alt text]',
      width: 1080,
      height: 1620,
      objectPosition: 'center 18%'
    },
    groomPortrait: {
      src: 'assets/images/groom-portrait.webp',
      fallbackSrc: 'assets/images/groom-portrait.jpg',
      alt: '[TBD: Groom solo portrait alt text]',
      width: 800,
      height: 1200,
      objectPosition: 'center center'
    },
    bridePortrait: {
      src: 'assets/images/bride-portrait.webp',
      fallbackSrc: 'assets/images/bride-portrait.jpg',
      alt: '[TBD: Bride solo portrait alt text]',
      width: 800,
      height: 1200,
      objectPosition: 'center center'
    },
    couplePrimaryPortrait: {
      src: 'assets/images/couple-primary.webp',
      fallbackSrc: 'assets/images/couple-primary.jpg',
      alt: '[TBD: Primary couple editorial portrait alt text]',
      width: 1080,
      height: 1620,
      objectPosition: 'center 15%',
      lightboxTitle: '[TBD: Groom & Bride — Original Portrait]'
    },
    galleryCrops: {
      hands: {
        tabLabel: 'Hands & Mehendi',
        src: 'assets/images/detail-hands.webp',
        fallbackSrc: 'assets/images/detail-hands.jpg',
        alt: '[TBD: Hands and mehendi detail alt text]',
        caption: 'Detail I · Clasped Hands, Mehendi & Bangles',
        objectPosition: 'center center'
      },
      closeup: {
        tabLabel: 'Together',
        src: 'assets/images/detail-closeup.webp',
        fallbackSrc: 'assets/images/detail-closeup.jpg',
        alt: '[TBD: Couple close-up detail alt text]',
        caption: '[TBD: Detail II · Couple — Together]',
        objectPosition: 'center center'
      },
      rings: {
        tabLabel: 'The Rings',
        src: 'assets/images/detail-rings.webp',
        fallbackSrc: 'assets/images/detail-rings.jpg',
        alt: '[TBD: Wedding rings detail alt text]',
        caption: 'Detail III · The Rings',
        objectPosition: 'center center'
      }
    }
  }
};
