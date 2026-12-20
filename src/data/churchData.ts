export type Language = 'en' | 'te';

export type MediaCategory = 'all' | 'sermons' | 'revival' | 'shorts';

export type RequestKind = 'prayer' | 'visit' | 'testimony';

export interface MediaItem {
  id: string;
  youtubeId: string;
  category: Exclude<MediaCategory, 'all'>;
  titleEn: string;
  titleTe: string;
  descriptionEn: string;
  descriptionTe: string;
  durationLabel: string;
  typeLabelEn: string;
  typeLabelTe: string;
  scriptureRef?: string;
  image: string;
  imageAlt: string;
  viewsLabel?: string;
  featured?: boolean;
}

export interface GatheringItem {
  number: string;
  titleEn: string;
  titleTe: string;
  timingEn: string;
  timingTe: string;
  summaryEn: string;
  summaryTe: string;
  noteEn: string;
  noteTe: string;
}

export interface PrayerEntry {
  id: string;
  name: string;
  contact: string;
  kind: RequestKind;
  message: string;
  isConfidential: boolean;
  createdAt: string;
}

export const CHURCH_INFO = {
  nameEn: 'House of Prayer Church',
  nameTe: 'హౌస్ ఆఫ్ ప్రేయర్ చర్చ్',
  shortName: 'House of Prayer',
  cityEn: 'Bengaluru',
  cityTe: 'బెంగళూరు',
  addressLine1: '25, Singena Agrahara Rd, Opposite Fruit Market',
  addressLine2: 'Gulimangala, Huskur, Bengaluru, Karnataka 560100',
  fullAddress:
    '25, Singena Agrahara Rd, Opposite Fruit Market, Gulimangala, Huskur, Bengaluru, Karnataka 560100, India',
  landmarkEn: 'Located in Arupadai Home, opposite Fruit Market',
  landmarkTe: 'ఫ్రూట్ మార్కెట్ ఎదురుగా, అరుపదై హోమ్ ప్రాంగణంలో',
  plusCode: 'RMRQ+JM Huskur, Karnataka',
  coordinates: {
    lat: 12.8415086,
    lng: 77.6892024,
  },
  phoneDisplay: '+91 95021 44994',
  phoneHref: 'tel:+919502144994',
  hoursEn: 'Open daily · Closes 9:00 PM',
  hoursTe: 'ప్రతిరోజూ తెరిచి ఉంటుంది · రాత్రి 9:00 వరకు',
  sundayNoteEn: 'Sunday fellowship gathers actively from 9:00 AM through afternoon',
  sundayNoteTe: 'ఆదివారం ఆరాధన ఉదయం 9:00 గంటల నుండి ప్రారంభమవుతుంది',
  mapsShareUrl: 'https://maps.app.goo.gl/odd8nU8uKtHPYM5k7',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=12.8415086,77.6892024&z=16&output=embed',
  youtubeChannelUrl: 'https://www.youtube.com/channel/UCnaOHzr6B8XfjAtYryh4Mjg',
  youtubeHandle: '@House_of_prayerchurch',
  youtubeFollowersLabel: '420+',
  googleRating: '5.0',
  googleReviewCount: 5,
  reviewers: [
    { name: 'Swetha Kamsana', whenEn: '2 years ago', whenTe: '2 సంవత్సరాల క్రితం', noteEn: '5-star Google Maps rating' },
    { name: 'vamsi dhar', whenEn: '2 years ago', whenTe: '2 సంవత్సరాల క్రితం', noteEn: '5-star Google Maps rating' },
    { name: 'Anji Babu', whenEn: '4 years ago', whenTe: '4 సంవత్సరాల క్రితం', noteEn: '5-star Google Maps rating' },
  ],
  covenantVerse: {
    refEn: 'Isaiah 59:21',
    refTe: 'యెషయా 59:21',
    textEn:
      '“As for me, this is my covenant with them,” says the Lord. “My Spirit, who is on you, will not depart from you, and my words that I have put in your mouth will always be on your lips, on the lips of your children and on the lips of their descendants—from this time on and forever,” says the Lord.',
    textTe:
      '“నేను వారితో చేయు నిబంధన యిది నీ మీదనున్న నా ఆత్మయు నేను నీ నోటనుంచిన మాటలును నీ నోటనుండియు నీ పిల్లల నోటనుండియు నీ పిల్లల పిల్లల నోటనుండియు ఈ కాలము మొదలుకొని యెల్లప్పుడును తొలగిపోవు అని యెహోవా సెలవిచ్చుచున్నాడు.”',
  },
  images: {
    heroSanctuary: '/src/assets/images/hero_sanctuary_light_1797748158968.jpg',
    fellowshipPrayer: '/src/assets/images/fellowship_prayer_gathering_1797748159228.jpg',
    bibleStudy: '/src/assets/images/bible_morning_study_1797748159530.jpg',
    exteriorTwilight: '/src/assets/images/church_exterior_bengaluru_1797748160095.jpg',
  },
} as const;

export const GATHERINGS: GatheringItem[] = [
  {
    number: '01',
    titleEn: 'Sunday Worship & Word',
    titleTe: 'ఆదివారం ఆరాధన & వాక్య పరిచర్య',
    timingEn: 'Sundays · Active from 9:00 AM',
    timingTe: 'ఆదివారాలు · ఉదయం 9:00 నుండి',
    summaryEn:
      'Weekly congregation gathering centered on heartfelt Telugu and English worship, Scripture exposition, and intercession for families across Bengaluru.',
    summaryTe:
      'తెలుగు మరియు ఇంగ్లీష్ స్తుతి ఆరాధన, బైబిల్ వాక్య బోధన, మరియు బెంగళూరులోని కుటుంబాల కోసం ప్రార్థనలతో జరిగే వారపు కూడిక.',
    noteEn: 'Call to confirm service session times',
    noteTe: 'ఖచ్చితమైన సమయాల కోసం ఫోన్ చేయండి',
  },
  {
    number: '02',
    titleEn: '40 Days Fasting & Intercession',
    titleTe: '40 రోజుల ఉపవాస ప్రార్థనలు',
    timingEn: 'Seasonal · Live on YouTube',
    timingTe: 'ప్రత్యేక కాలం · యూట్యూబ్ ప్రత్యక్ష ప్రసారం',
    summaryEn:
      'Dedicated seasons of united fasting, prayer, and communion closing with our congregation-wide fasting break gathering broadcast to believers near and far.',
    summaryTe:
      'ఐక్యతతో కూడిన ఉపవాస ప్రార్థనలు మరియు విశ్వాసులందరితో కలిసి ముగింపు కూడికను ప్రత్యక్ష ప్రసారం ద్వారా పంచుకునే ప్రత్యేక సమయం.',
    noteEn: 'Past live stream available below',
    noteTe: 'గత ప్రత్యక్ష ప్రసారం క్రింద చూడవచ్చు',
  },
  {
    number: '03',
    titleEn: 'Gospel Revival Meetings',
    titleTe: 'సువార్త ఉజ్జీవ సభలు',
    timingEn: 'Annual & Special Gatherings',
    timingTe: 'వార్షిక & ప్రత్యేక సభలు',
    summaryEn:
      'Multi-day revival gatherings welcoming neighbors from Huskur, Gulimangala, Singena Agrahara, and Electronic City for preaching of hope and renewal.',
    summaryTe:
      'హుస్కూరు, గులిమంగళ, సింగెన అగ్రహారం మరియు ఎలక్ట్రానిక్ సిటీ పరిసర ప్రజలను ఆహ్వానిస్తూ నిరీక్షణ, నూతనోత్తేజం కోసం జరిగే ఉజ్జీవ సభలు.',
    noteEn: 'Day 1 & Day 2 recordings archived',
    noteTe: 'మొదటి & రెండవ రోజు సందేశాలు ఉన్నాయి',
  },
  {
    number: '04',
    titleEn: 'Open Prayer & Testimonies',
    titleTe: 'ప్రార్థన సహవాసం & సాక్ష్యాలు',
    timingEn: 'Open Daily · Until 9:00 PM',
    timingTe: 'ప్రతిరోజూ · రాత్రి 9:00 వరకు',
    summaryEn:
      'A welcoming house of prayer for personal burdens, family thanksgiving, and testimonies of faith walking from trials toward the cross.',
    summaryTe:
      'వ్యక్తిగత ప్రార్థన అవసరాలు, కుటుంబ కృతజ్ఞతలు మరియు శ్రమల నుండి సిలువ వైపు నడిపించిన విశ్వాస సాక్ష్యాల కోసం తెరిచిన ప్రార్థన మందిరం.',
    noteEn: 'Visit in person or share a request online',
    noteTe: 'నేరుగా కలవండి లేదా ప్రార్థన విన్నపం పంపండి',
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'msg-revival-nov',
    youtubeId: 'ViFrD4aJMGE',
    category: 'sermons',
    titleEn: 'Bangalore Revival Meetings — Nov 9th & 10th',
    titleTe: 'బెంగళూరు ఉజ్జీవ సభలు — నవంబర్ 9 & 10',
    descriptionEn:
      'Full feature recording from the House of Prayer Church Gospel Revival Meetings held in Bengaluru, calling hearts toward renewal in Christ.',
    descriptionTe:
      'బెంగళూరులో జరిగిన హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ ఉజ్జీవ సభల నుండి పూర్తి సందేశం మరియు ఆరాధన.',
    durationLabel: 'Featured Message',
    typeLabelEn: 'Sermon',
    typeLabelTe: 'సందేశం',
    scriptureRef: 'Isaiah 59:21',
    image: CHURCH_INFO.images.exteriorTwilight,
    imageAlt: 'House of Prayer Church sanctuary glowing at dusk in Bengaluru',
    featured: true,
  },
  {
    id: 'stream-fasting-break',
    youtubeId: 'kW2q006YANE',
    category: 'revival',
    titleEn: '40 Days Fasting Break Live Gathering',
    titleTe: '40 రోజుల ఉపవాస ముగింపు ప్రత్యక్ష ప్రసారం',
    descriptionEn:
      'Live worship, prayer, and thanksgiving marking the conclusion of our church’s 40 days of fasting and intercession.',
    descriptionTe:
      'సంఘమంత కలిసి జరుపుకున్న 40 రోజుల ఉపవాస ప్రార్థనల ముగింపు ప్రత్యక్ష ప్రసార ఆరాధన మరియు కృతజ్ఞతా ప్రార్థన.',
    durationLabel: 'Live Archive',
    typeLabelEn: 'Live & Revival',
    typeLabelTe: 'ప్రత్యక్ష ప్రసారం',
    image: CHURCH_INFO.images.fellowshipPrayer,
    imageAlt: 'Congregation bowed together in peaceful prayer during gathering',
    viewsLabel: '717 views',
  },
  {
    id: 'msg-turning-to-god',
    youtubeId: '8JiPNkEhVQQ',
    category: 'sermons',
    titleEn: 'Turning Toward God Delivers from Death',
    titleTe: 'దేవుని వైపు తిరిగితే మరణము తప్పించు వాడు',
    descriptionEn:
      'A Telugu Bible message reminding believers that wholehearted repentance and turning toward the Lord brings deliverance and steadfast peace.',
    descriptionTe:
      'పూర్ణ హృదయంతో దేవుని వైపు తిరిగితే ఆయన విడిపించి, శాంతిని దయచేస్తారని తెలియజేసే వాక్య సందేశం.',
    durationLabel: 'Telugu Message',
    typeLabelEn: 'Sermon',
    typeLabelTe: 'సందేశం',
    image: CHURCH_INFO.images.bibleStudy,
    imageAlt: 'Open Bible on oak table in quiet morning window light',
    viewsLabel: '235 views',
  },
  {
    id: 'msg-pleasing-god',
    youtubeId: 'FBH7zbV1vWc',
    category: 'sermons',
    titleEn: 'Are You Living to Please God?',
    titleTe: 'దేవునిని ఆనందపరుస్తున్నావా?',
    descriptionEn:
      'Encouraging Scripture reflection challenging every believer to walk daily in faithfulness, humility, and devotion that honors the Lord.',
    descriptionTe:
      'ప్రతి విశ్వాసి విశ్వాసముతో, దీనత్వముతో మరియు భక్తితో దేవునిని ఆనందపరిచే జీవితం జీవించాలని ప్రోత్సహించే సందేశం.',
    durationLabel: 'Telugu Message',
    typeLabelEn: 'Sermon',
    typeLabelTe: 'సందేశం',
    image: CHURCH_INFO.images.heroSanctuary,
    imageAlt: 'Morning light entering modern church sanctuary with timber pews',
    viewsLabel: '289 views',
  },
  {
    id: 'msg-testimony-cross',
    youtubeId: '7ATsUvWypz8',
    category: 'sermons',
    titleEn: 'From Trials to the Cross — Life Testimony',
    titleTe: 'శ్రమలలో నుండి సిలువ వైపు — నా జీవిత సాక్ష్యం',
    descriptionEn:
      'A personal testimony shared at House of Prayer Church recounting God’s sustaining grace through seasons of hardship toward the cross of Jesus.',
    descriptionTe:
      'శ్రమల కాలములో దేవుని కృప సిలువ వైపు ఎలా నడిపించిందో వివరించే వ్యక్తిగత జీవిత సాక్ష్యం.',
    durationLabel: 'Testimony',
    typeLabelEn: 'Sermon',
    typeLabelTe: 'సాక్ష్యం',
    image: CHURCH_INFO.images.fellowshipPrayer,
    imageAlt: 'South Indian church families praying in unity',
    viewsLabel: '308 views',
  },
  {
    id: 'stream-revival-day2',
    youtubeId: 'o9AcY3rjcJE',
    category: 'revival',
    titleEn: 'Gospel Revival Meetings — Day 2',
    titleTe: 'సువార్త ఉజ్జీవ సభలు — రెండవ రోజు',
    descriptionEn:
      'Recorded evening worship and gospel proclamation from the second day of the House of Prayer Church Bangalore revival meetings.',
    descriptionTe:
      'బెంగళూరు హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ ఉజ్జీవ సభల రెండవ రోజు సాయంత్రపు ఆరాధన మరియు సువార్త సందేశం.',
    durationLabel: 'Live Archive',
    typeLabelEn: 'Live & Revival',
    typeLabelTe: 'ప్రత్యక్ష ప్రసారం',
    image: CHURCH_INFO.images.exteriorTwilight,
    imageAlt: 'Welcoming church building illuminated at twilight',
  },
  {
    id: 'stream-revival-day1',
    youtubeId: 'HHUWuZZNStk',
    category: 'revival',
    titleEn: 'Gospel Revival Meetings — Day 1',
    titleTe: 'సువార్త ఉజ్జీవ సభలు — మొదటి రోజు',
    descriptionEn:
      'Opening night of Gospel Revival Meetings hosted at House of Prayer Church, Bengaluru — praising God in song and Scripture.',
    descriptionTe:
      'హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ బెంగళూరులో ప్రారంభమైన సువార్త ఉజ్జీవ సభల మొదటి రోజు ఆరాధన మరియు వాక్యం.',
    durationLabel: 'Live Archive',
    typeLabelEn: 'Live & Revival',
    typeLabelTe: 'ప్రత్యక్ష ప్రసారం',
    image: CHURCH_INFO.images.heroSanctuary,
    imageAlt: 'Serene church sanctuary interior awaiting worshipers',
  },
  {
    id: 'short-sunday-service',
    youtubeId: 'Tt3T7czhnrQ',
    category: 'shorts',
    titleEn: 'Sunday Service Moment — HOPC Bangalore',
    titleTe: 'ఆదివారం ఆరాధన క్షణం — HOPC బెంగళూరు',
    descriptionEn: 'A brief devotional highlight from our Sunday fellowship in Huskur.',
    descriptionTe: 'హుస్కూరులోని మా ఆదివారం సహవాసం నుండి ఒక చిన్న ఆత్మీయ సందేశం.',
    durationLabel: 'Devotional',
    typeLabelEn: 'Short',
    typeLabelTe: 'షార్ట్',
    image: CHURCH_INFO.images.heroSanctuary,
    imageAlt: 'Timber cross and sunlit pews inside church sanctuary',
  },
  {
    id: 'short-holy-spirit',
    youtubeId: 'Gms_PPz02Is',
    category: 'shorts',
    titleEn: 'The Holy Spirit Leads Us',
    titleTe: 'పరిశుద్ధాత్ముడు మనలను నడిపిస్తాడు',
    descriptionEn: 'A quick encouragement on walking daily under the gentle guidance of the Holy Spirit.',
    descriptionTe: 'పరిశుద్ధాత్మ నడిపింపులో ప్రతిరోజూ ఎలా నడవాలో తెలియజేసే చిన్న ప్రోత్సాహం.',
    durationLabel: 'Devotional',
    typeLabelEn: 'Short',
    typeLabelTe: 'షార్ట్',
    image: CHURCH_INFO.images.bibleStudy,
    imageAlt: 'Open Bible beside brass lamp in morning light',
  },
  {
    id: 'short-troubled-hearts',
    youtubeId: '69uwTiQWFdY',
    category: 'shorts',
    titleEn: 'Do Not Let Your Hearts Be Troubled',
    titleTe: 'మీ హృదయములను కలవరపడనియ్యకుడి',
    descriptionEn: 'Comforting reminder from the Gospels to rest in the unshakable peace of Christ.',
    descriptionTe: 'క్రీస్తు ఇచ్చే శాంతిలో విశ్రాంతి తీసుకోవాలని గుర్తుచేసే సువార్త వాగ్దానం.',
    durationLabel: 'Devotional',
    typeLabelEn: 'Short',
    typeLabelTe: 'షార్ట్',
    image: CHURCH_INFO.images.fellowshipPrayer,
    imageAlt: 'Congregation gathered in quiet prayer',
  },
  {
    id: 'short-heals-wounds',
    youtubeId: 'irokUV7Oh_U',
    category: 'shorts',
    titleEn: 'God Binds Up the Wounded',
    titleTe: 'గాయము కట్టువాడు దేవుడే',
    descriptionEn: 'Words of hope for anyone carrying grief or weariness today.',
    descriptionTe: 'దుఃఖములో లేదా అలసటలో ఉన్న ప్రతి ఒక్కరి కోసం నిరీక్షణ మాటలు.',
    durationLabel: 'Devotional',
    typeLabelEn: 'Short',
    typeLabelTe: 'షార్ట్',
    image: CHURCH_INFO.images.exteriorTwilight,
    imageAlt: 'Church courtyard illuminated softly in evening light',
  },
  {
    id: 'short-god-remembers',
    youtubeId: 'rLFTbPx4th4',
    category: 'shorts',
    titleEn: 'God Always Remembers Us',
    titleTe: 'దేవుడు మనలను జ్ఞాపకము చేసుకుంటాడు',
    descriptionEn: 'A short word reminding our church family that no silent prayer is forgotten by the Lord.',
    descriptionTe: 'మన ప్రతి మౌన ప్రార్థనను దేవుడు జ్ఞాపకం చేసుకుంటాడని గుర్తుచేసే చిన్న సందేశం.',
    durationLabel: 'Devotional',
    typeLabelEn: 'Short',
    typeLabelTe: 'షార్ట్',
    image: CHURCH_INFO.images.bibleStudy,
    imageAlt: 'Morning window light over open Scripture',
  },
];
