export type Language = 'te' | 'kn' | 'en';

export type MediaCategory = 'all' | 'sermons' | 'revival' | 'shorts';

export type RequestKind = 'prayer' | 'visit' | 'testimony';

export interface LocalizedText {
  te: string;
  kn: string;
  en: string;
}

export function pickText(text: LocalizedText, language: Language): string {
  return text[language];
}

export interface MediaItem {
  id: string;
  youtubeId: string;
  category: Exclude<MediaCategory, 'all'>;
  title: LocalizedText;
  description: LocalizedText;
  typeLabel: LocalizedText;
  durationLabel: LocalizedText;
  scriptureRef?: LocalizedText;
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  featured?: boolean;
}

export interface GatheringItem {
  number: string;
  title: LocalizedText;
  timing: LocalizedText;
  summary: LocalizedText;
  note: LocalizedText;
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
  shortName: 'House of Prayer',
  ministryName: 'Joshua Gospel Ministries',
  pastorName: {
    te: 'పాస్టర్ పి. వినోద్ కుమార్',
    kn: 'ಪಾಸ್ಟರ್ ಪಿ. ವಿನೋದ್ ಕುಮಾರ್',
    en: 'Pastor P. Vinod Kumar',
  },
  addressLine1: '25, Singena Agrahara Rd, Opposite Fruit Market',
  addressLine2: 'Gulimangala, Huskur, Bengaluru, Karnataka 560100',
  fullAddress:
    '25, Singena Agrahara Rd, Opposite Fruit Market, Gulimangala, Huskur, Bengaluru, Karnataka 560100, India',
  landmark: {
    te: 'ఫ్రూట్ మార్కెట్ ఎదురుగా, అరుపదై హోమ్ ప్రాంగణంలో',
    kn: 'ಫ್ರೂಟ್ ಮಾರ್ಕೆಟ್ ಎದುರು, ಅರುಪದೈ ಹೋಮ್ ಆವರಣದಲ್ಲಿ',
    en: 'Located in Arupadai Home, opposite Fruit Market',
  },
  email: 'Hopcblr@gmail.com',
  emailHref: 'mailto:Hopcblr@gmail.com',
  phoneDisplay: '+91 95021 44994',
  phoneHref: 'tel:+919502144994',
  secondaryPhoneDisplay: '+91 99897 17507',
  secondaryPhoneHref: 'tel:+919989717507',
  hours: {
    te: 'ప్రతి ఆదివారం · ఉ. 11:00 – మ. 1:00',
    kn: 'ಪ್ರತಿ ಭಾನುವಾರ · ಬೆ. 11:00 – ಮ. 1:00',
    en: 'Every Sunday · 11:00 AM – 1:00 PM',
  },
  sundayNote: {
    te: 'తెలుగు & కన్నడ ఆరాధన · ప్రతి ఆదివారం ఉ. 11:00 నుండి మ. 1:00 వరకు',
    kn: 'ತೆಲುಗು ಮತ್ತು ಕನ್ನಡ ಆರಾಧನೆ · ಪ್ರತಿ ಭಾನುವಾರ ಬೆ. 11:00 ರಿಂದ ಮ. 1:00 ರವರೆಗೆ',
    en: 'Telugu & Kannada Worship · Sundays 11:00 AM to 1:00 PM',
  },
  mapsShareUrl: 'https://maps.app.goo.gl/odd8nU8uKtHPYM5k7',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=12.8415086,77.6892024&z=16&output=embed',
  youtubeChannelUrl: 'https://www.youtube.com/channel/UCnaOHzr6B8XfjAtYryh4Mjg',
  youtubeHandle: '@House_of_prayerchurch',
  covenantVerse: {
    ref: {
      te: 'యెషయా 59:21',
      kn: 'ಯೆಶಾಯ 59:21',
      en: 'Isaiah 59:21',
    },
    text: {
      te: '“నేను వారితో చేయు నిబంధన యిది నీ మీదనున్న నా ఆత్మయు నేను నీ నోటనుంచిన మాటలును నీ నోటనుండియు నీ పిల్లల నోటనుండియు నీ పిల్లల పిల్లల నోటనుండియు ఈ కాలము మొదలుకొని యెల్లప్పుడును తొలగిపోవు అని యెహోవా సెలవిచ్చుచున్నాడు.”',
      kn: '“ನಾನು ಅವರೊಂದಿಗೆ ಮಾಡುವ ಒಡಂಬಡಿಕೆ ಇದೇ: ನಿನ್ನ ಮೇಲಿರುವ ನನ್ನ ಆತ್ಮವೂ, ನಾನು ನಿನ್ನ ಬಾಯಲ್ಲಿ ಇಟ್ಟ ನನ್ನ ಮಾತುಗಳೂ, ನಿನ್ನ ಬಾಯಿಂದಲೂ, ನಿನ್ನ ಮಕ್ಕಳ ಬಾಯಿಂದಲೂ, ನಿನ್ನ ಮೊಮ್ಮಕ್ಕಳ ಬಾಯಿಂದಲೂ, ಈಗಿನಿಂದ ಎಂದೆಂದಿಗೂ ತೊಲಗಿಹೋಗವು ಎಂದು ಯೆಹೋವನು ಹೇಳುತ್ತಾನೆ.”',
      en: '“As for me, this is my covenant with them,” says the Lord. “My Spirit, who is on you, will not depart from you, and my words that I have put in your mouth will always be on your lips, on the lips of your children and on the lips of their descendants—from this time on and forever,” says the Lord.',
    },
  },
  images: {
    heroSanctuary: '/src/assets/images/hero_sanctuary_light_1797748158968.jpg',
    fellowshipPrayer: '/src/assets/images/fellowship_prayer_gathering_1797748159228.jpg',
    exteriorTwilight: '/src/assets/images/church_exterior_bengaluru_1797748160095.jpg',
    churchEntrance: '/assets/aistudio/image_311107cd.png',
  },
} as const;

export const GATHERINGS: GatheringItem[] = [
  {
    number: '01',
    title: {
      te: 'ఆదివారం ఆరాధన & వాక్య పరిచర్య',
      kn: 'ಭಾನುವಾರದ ಆರಾಧನೆ ಮತ್ತು ವಾಕ್ಯ ಸೇವೆ',
      en: 'Sunday Worship & Word',
    },
    timing: {
      te: 'ప్రతి ఆదివారం · ఉ. 11:00 – మ. 1:00',
      kn: 'ಪ್ರತಿ ಭಾನುವಾರ · ಬೆ. 11:00 – ಮ. 1:00',
      en: 'Every Sunday · 11:00 AM – 1:00 PM',
    },
    summary: {
      te: 'తెలుగు మరియు కన్నడ స్తుతి ఆరాధన, బైబిల్ వాక్య బోధన, మరియు బెంగళూరులోని కుటుంబాల కోసం ప్రార్థనలతో జరిగే వారపు కూడిక.',
      kn: 'ತೆಲುಗು ಮತ್ತು ಕನ್ನಡ ಸ್ತುತಿ ಆರಾಧನೆ, ಬೈಬಲ್ ವಾಕ್ಯ ಬೋಧನೆ ಮತ್ತು ಬೆಂಗಳೂರಿನ ಕುಟುಂಬಗಳಿಗಾಗಿ ಪ್ರಾರ್ಥನೆಯೊಂದಿಗೆ ನಡೆಯುವ ವಾರದ ಕೂಟ.',
      en: 'Weekly congregation gathering centered on heartfelt Telugu and Kannada worship, Scripture teaching, and prayer for families across Bengaluru.',
    },
    note: {
      te: 'తెలుగు & కన్నడ ఆరాధన సమయం',
      kn: 'ತೆಲುಗು ಮತ್ತು ಕನ್ನಡ ಆರಾಧನೆ ಸಮಯ',
      en: 'Telugu & Kannada worship service',
    },
  },
  {
    number: '02',
    title: {
      te: '40 రోజుల ఉపవాస ప్రార్థనలు',
      kn: '40 ದಿನಗಳ ಉಪವಾಸ ಪ್ರಾರ್ಥನೆಗಳು',
      en: '40 Days Fasting & Prayer',
    },
    timing: {
      te: 'ప్రత్యేక కాలం · యూట్యూబ్ ప్రత్యక్ష ప్రసారం',
      kn: 'ವಿಶೇಷ ಕಾಲ · ಯೂಟ್ಯೂಬ್ ನೇರಪ್ರಸಾರ',
      en: 'Seasonal · Live on YouTube',
    },
    summary: {
      te: 'ఐక్యతతో కూడిన ఉపవాస ప్రార్థనలు మరియు విశ్వాసులందరితో కలిసి ముగింపు కూడికను ప్రత్యక్ష ప్రసారం ద్వారా పంచుకునే ప్రత్యేక సమయం.',
      kn: 'ಒಗ್ಗಟ್ಟಿನಿಂದ ಕೂಡಿದ ಉಪವಾಸ ಪ್ರಾರ್ಥನೆಗಳು ಮತ್ತು ಸಮಾರೋಪ ಕೂಟವನ್ನು ಎಲ್ಲಾ ವಿಶ್ವಾಸಿಗಳೊಂದಿಗೆ ನೇರಪ್ರಸಾರದಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳುವ ವಿಶೇಷ ಸಮಯ.',
      en: 'Dedicated seasons of united fasting and intercession closing with our church-wide fasting break gathering broadcast live.',
    },
    note: {
      te: 'గత ప్రత్యక్ష ప్రసారం క్రింద చూడవచ్చు',
      kn: 'ಹಿಂದಿನ ನೇರಪ್ರಸಾರ ಕೆಳಗೆ ಲಭ್ಯವಿದೆ',
      en: 'Past live stream available below',
    },
  },
  {
    number: '03',
    title: {
      te: 'సువార్త ఉజ్జీవ సభలు',
      kn: 'ಸುವಾರ್ತೆ ಉಜ್ಜೀವನ ಸಭೆಗಳು',
      en: 'Gospel Revival Meetings',
    },
    timing: {
      te: 'వార్షిక & ప్రత్యేక సభలు',
      kn: 'ವಾರ್ಷಿಕ ಮತ್ತು ವಿಶೇಷ ಸಭೆಗಳು',
      en: 'Annual & Special Gatherings',
    },
    summary: {
      te: 'హుస్కూరు, గులిమంగళ, సింగెన అగ్రహారం మరియు ఎలక్ట్రానిక్ సిటీ పరిసర ప్రజలను ఆహ్వానిస్తూ నిరీక్షణ, నూతనోత్తేజం కోసం జరిగే ఉజ్జీవ సభలు.',
      kn: 'ಹುಸ್ಕೂರು, ಗುಳಿಮಂಗಳ, ಸಿಂಗೇನ ಅಗ್ರಹಾರ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಿಟಿ ಸುತ್ತಮುತ್ತಲಿನ ಜನರನ್ನು ಆಹ್ವಾನಿಸಿ ಭರವಸೆ ಮತ್ತು ನವೀಕರಣಕ್ಕಾಗಿ ನಡೆಯುವ ಉಜ್ಜೀವನ ಸಭೆಗಳು.',
      en: 'Multi-day revival gatherings welcoming neighbors across Huskur, Gulimangala, Singena Agrahara, and Electronic City.',
    },
    note: {
      te: 'మొదటి & రెండవ రోజు సందేశాలు ఉన్నాయి',
      kn: 'ಮೊದಲ ಮತ್ತು ಎರಡನೇ ದಿನದ ಸಂದೇಶಗಳಿವೆ',
      en: 'Day 1 & Day 2 recordings archived',
    },
  },
  {
    number: '04',
    title: {
      te: 'ప్రార్థన సహవాసం & సాక్ష్యాలు',
      kn: 'ಪ್ರಾರ್ಥನಾ ಸಹವಾಸ ಮತ್ತು ಸಾಕ್ಷ್ಯಗಳು',
      en: 'Open Prayer & Testimonies',
    },
    timing: {
      te: 'ఆదివారం సహవాసం · ఉ. 11:00 – మ. 1:00',
      kn: 'ಭಾನುವಾರದ ಸಹವಾಸ · ಬೆ. 11:00 – ಮ. 1:00',
      en: 'Sundays · 11:00 AM – 1:00 PM',
    },
    summary: {
      te: 'వ్యక్తిగత ప్రార్థన అవసరాలు, కుటుంబ కృతజ్ఞతలు మరియు శ్రమల నుండి సిలువ వైపు నడిపించిన విశ్వాస సాక్ష్యాల కోసం తెరిచిన ప్రార్థన మందిరం.',
      kn: 'ವೈಯಕ್ತಿಕ ಪ್ರಾರ್ಥನಾ ಅಗತ್ಯಗಳು, ಕುಟುಂಬದ ಕೃತಜ್ಞತೆಗಳು ಮತ್ತು ಕಷ್ಟಗಳಿಂದ ಶಿಲುಬೆಯ ಕಡೆಗೆ ನಡೆಸಿದ ವಿಶ್ವಾಸದ ಸಾಕ್ಷ್ಯಗಳಿಗಾಗಿ ತೆರೆದಿರುವ ಪ್ರಾರ್ಥನಾ ಮಂದಿರ.',
      en: 'A welcoming house of prayer for personal burdens, family thanksgiving, and testimonies of God’s faithfulness.',
    },
    note: {
      te: 'నేరుగా కలవండి లేదా ప్రార్థన విన్నపం పంపండి',
      kn: 'ನೇರವಾಗಿ ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ ಕಳುಹಿಸಿ',
      en: 'Visit in person or share a request online',
    },
  },
];

export const MEDIA_ITEMS: MediaItem[] = [
  {
    id: 'msg-testimony-cross',
    youtubeId: '7ATsUvWypz8',
    category: 'sermons',
    title: {
      te: 'శ్రమలలో నుండి సిలువ వైపు — నా జీవిత సాక్ష్యం',
      kn: 'ಕಷ್ಟಗಳಿಂದ ಶಿಲುಬೆಯ ಕಡೆಗೆ — ನನ್ನ ಜೀವನ ಸಾಕ್ಷ್ಯ',
      en: 'From Trials to the Cross — Life Testimony',
    },
    description: {
      te: 'శ్రమల కాలములో దేవుని కృప సిలువ వైపు ఎలా నడిపించిందో పాస్టర్ పి. వినోద్ కుమార్ పంచుకున్న జీవిత సాక్ష్యం.',
      kn: 'ಕಷ್ಟದ ಸಮಯದಲ್ಲಿ ದೇವರ ಕೃಪೆಯು ಶಿಲುಬೆಯ ಕಡೆಗೆ ಹೇಗೆ ನಡೆಸಿತೆಂದು ಪಾಸ್ಟರ್ ಪಿ. ವಿನೋದ್ ಕುಮಾರ್ ಹಂಚಿಕೊಂಡ ಜೀವನ ಸಾಕ್ಷ್ಯ.',
      en: 'Personal testimony by Pastor P. Vinod Kumar recounting God’s sustaining grace through seasons of hardship toward the cross of Jesus.',
    },
    typeLabel: {
      te: 'సాక్ష్యం',
      kn: 'ಸಾಕ್ಷ್ಯ',
      en: 'Testimony',
    },
    durationLabel: {
      te: 'ప్రధాన సందేశం',
      kn: 'ಪ್ರಮುಖ ಸಂದೇಶ',
      en: 'Featured',
    },
    image: '/src/assets/images/yt_7ATsUvWypz8.jpg',
    imageAlt: 'Pastor Vinod Kumar — From Trials to the Cross testimony thumbnail from YouTube',
    featured: true,
  },
  {
    id: 'stream-fasting-break',
    youtubeId: 'kW2q006YANE',
    category: 'revival',
    title: {
      te: '40 రోజుల ఉపవాస ముగింపు ప్రత్యక్ష ప్రసారం',
      kn: '40 ದಿನಗಳ ಉಪವಾಸ ಸಮಾರೋಪ ನೇರಪ್ರಸಾರ',
      en: '40 Days Fasting Break Live Gathering',
    },
    description: {
      te: 'సంఘమంత కలిసి జరుపుకున్న 40 రోజుల ఉపవాస ప్రార్థనల ముగింపు ప్రత్యక్ష ప్రసార ఆరాధన మరియు కృతజ్ఞతా ప్రార్థన.',
      kn: 'ಸಭೆಯೆಲ್ಲ ಒಟ್ಟಾಗಿ ಆಚರಿಸಿದ 40 ದಿನಗಳ ಉಪವಾಸ ಪ್ರಾರ್ಥನೆಗಳ ಸಮಾರೋಪ ನೇರಪ್ರಸಾರ ಆರಾಧನೆ ಮತ್ತು ಕೃತಜ್ಞತಾ ಪ್ರಾರ್ಥನೆ.',
      en: 'Live worship, prayer, and thanksgiving marking the conclusion of 40 days of fasting and intercession.',
    },
    typeLabel: {
      te: 'ప్రత్యక్ష ప్రసారం',
      kn: 'ನೇರಪ್ರಸಾರ',
      en: 'Live & Revival',
    },
    durationLabel: {
      te: 'ఉపవాస ప్రార్థన',
      kn: 'ಉಪವಾಸ ಪ್ರಾರ್ಥನೆ',
      en: 'Fasting Prayer',
    },
    image: '/src/assets/images/yt_kW2q006YANE.jpg',
    imageAlt: '40 Days Fasting Prayer concluding gathering poster from YouTube',
  },
  {
    id: 'msg-turning-to-god',
    youtubeId: '8JiPNkEhVQQ',
    category: 'sermons',
    title: {
      te: 'దేవుని వైపు తిరిగితే మరణము తప్పించు వాడు',
      kn: 'ದೇವರ ಕಡೆಗೆ ತಿರುಗಿದರೆ ಮರಣದಿಂದ ತಪ್ಪಿಸುವವನು',
      en: 'Turning Toward God Delivers from Death',
    },
    description: {
      te: 'పూర్ణ హృదయంతో దేవుని వైపు తిరిగితే ఆయన విడిపించి, శాంతిని దయచేస్తారని తెలియజేసే వాక్య సందేశం.',
      kn: 'ಪೂರ್ಣ ಹೃದಯದಿಂದ ದೇವರ ಕಡೆಗೆ ತಿರುಗಿದರೆ ಆತನು ಬಿಡಿಸಿ, ಶಾಂತಿಯನ್ನು ನೀಡುತ್ತಾನೆಂದು ತಿಳಿಸುವ ವಾಕ್ಯ ಸಂದೇಶ.',
      en: 'A Bible message reminding believers that wholehearted repentance and turning toward the Lord brings deliverance and peace.',
    },
    typeLabel: {
      te: 'సందేశం',
      kn: 'ಸಂದೇಶ',
      en: 'Sermon',
    },
    durationLabel: {
      te: 'వాక్య బోధన',
      kn: 'ವಾಕ್ಯ ಬೋಧನೆ',
      en: 'Word Ministry',
    },
    image: '/src/assets/images/yt_8JiPNkEhVQQ.jpg',
    imageAlt: 'Pastor Vinod Kumar preaching with House of Prayer Church emblem from YouTube',
  },
  {
    id: 'msg-pleasing-god',
    youtubeId: 'FBH7zbV1vWc',
    category: 'sermons',
    title: {
      te: 'దేవునిని ఆనందపరుస్తున్నావా?',
      kn: 'ನೀವು ದೇವರನ್ನು ಸಂತೋಷಪಡಿಸುತ್ತಿದ್ದೀರಾ?',
      en: 'Are You Living to Please God?',
    },
    description: {
      te: 'ప్రతి విశ్వాసి విశ్వాసముతో, దీనత్వముతో మరియు భక్తితో దేవునిని ఆనందపరిచే జీవితం జీవించాలని ప్రోత్సహించే సందేశం.',
      kn: 'ಪ್ರತಿ ವಿಶ್ವಾಸಿಯು ನಂಬಿಕೆ, ದೀನತೆ ಮತ್ತು ಭಕ್ತಿಯಿಂದ ದೇವರನ್ನು ಸಂತೋಷಪಡಿಸುವ ಜೀವನ ನಡೆಸಲು ಪ್ರೋತ್ಸಾಹಿಸುವ ಸಂದೇಶ.',
      en: 'Scripture reflection encouraging believers to walk daily in faithfulness, humility, and devotion honoring the Lord.',
    },
    typeLabel: {
      te: 'సందేశం',
      kn: 'ಸಂದೇಶ',
      en: 'Sermon',
    },
    durationLabel: {
      te: 'వాక్య బోధన',
      kn: 'ವಾಕ್ಯ ಬೋಧನೆ',
      en: 'Word Ministry',
    },
    image: '/src/assets/images/yt_FBH7zbV1vWc.jpg',
    imageAlt: 'House of Prayer Church preaching video thumbnail from YouTube',
  },
  {
    id: 'msg-revival-nov',
    youtubeId: 'ViFrD4aJMGE',
    category: 'sermons',
    title: {
      te: 'బెంగళూరు ఉజ్జీవ సభలు — నవంబర్ 9 & 10',
      kn: 'ಬೆಂಗಳೂರು ಉಜ್ಜೀವನ ಸಭೆಗಳು — ನವೆಂಬರ್ 9 ಮತ್ತು 10',
      en: 'Bangalore Revival Meetings — Nov 9th & 10th',
    },
    description: {
      te: 'బెంగళూరులో జరిగిన హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ సువార్త ఉజ్జీవ సభల నుండి సందేశం మరియు ఆరాధన.',
      kn: 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ನಡೆದ ಹೌಸ್ ಆಫ್ ಪ್ರೇಯರ್ ಚರ್ಚ್ ಸುವಾರ್ತೆ ಉಜ್ಜೀವನ ಸಭೆಗಳ ಸಂದೇಶ ಮತ್ತು ಆರಾಧನೆ.',
      en: 'Special Gospel Revival Meetings announcement and message recorded at House of Prayer Church, Bengaluru.',
    },
    typeLabel: {
      te: 'సందేశం',
      kn: 'ಸಂದೇಶ',
      en: 'Sermon',
    },
    durationLabel: {
      te: 'ఉజ్జీవ సభ',
      kn: 'ಉಜ್ಜೀವನ ಸಭೆ',
      en: 'Revival',
    },
    image: '/src/assets/images/yt_ViFrD4aJMGE.jpg',
    imageAlt: 'Bangalore Revival Meetings poster thumbnail from YouTube',
    imageFit: 'contain',
  },
  {
    id: 'stream-revival-day2',
    youtubeId: 'o9AcY3rjcJE',
    category: 'revival',
    title: {
      te: 'సువార్త ఉజ్జీవ సభలు — రెండవ రోజు',
      kn: 'ಸುವಾರ್ತೆ ಉಜ್ಜೀವನ ಸಭೆಗಳು — ಎರಡನೇ ದಿನ',
      en: 'Gospel Revival Meetings — Day 2',
    },
    description: {
      te: 'బెంగళూరు హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ ఉజ్జీవ సభల రెండవ రోజు సాయంత్రపు ఆరాధన మరియు సువార్త సందేశం.',
      kn: 'ಬೆಂಗಳೂರಿನ ಹೌಸ್ ಆಫ್ ಪ್ರೇಯರ್ ಚರ್ಚ್ ಉಜ್ಜೀವನ ಸಭೆಗಳ ಎರಡನೇ ದಿನದ ಸಂಜೆಯ ಆರಾಧನೆ ಮತ್ತು ಸುವಾರ್ತೆ ಸಂದೇಶ.',
      en: 'Evening worship and gospel proclamation from Day 2 of the House of Prayer Church revival meetings.',
    },
    typeLabel: {
      te: 'ప్రత్యక్ష ప్రసారం',
      kn: 'ನೇರಪ್ರಸಾರ',
      en: 'Live & Revival',
    },
    durationLabel: {
      te: 'ఉజ్జీవ సభ',
      kn: 'ಉಜ್ಜೀವನ ಸಭೆ',
      en: 'Revival',
    },
    image: '/src/assets/images/yt_o9AcY3rjcJE.jpg',
    imageAlt: 'Gospel Revival Meetings Day 2 thumbnail from YouTube',
    imageFit: 'contain',
  },
  {
    id: 'stream-revival-day1',
    youtubeId: 'HHUWuZZNStk',
    category: 'revival',
    title: {
      te: 'సువార్త ఉజ్జీవ సభలు — మొదటి రోజు',
      kn: 'ಸುವಾರ್ತೆ ಉಜ್ಜೀವನ ಸಭೆಗಳು — ಮೊದಲ ದಿನ',
      en: 'Gospel Revival Meetings — Day 1',
    },
    description: {
      te: 'హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ బెంగళూరులో ప్రారంభమైన సువార్త ఉజ్జీవ సభల మొదటి రోజు ఆరాధన మరియు వాక్యం.',
      kn: 'ಹೌಸ್ ಆಫ್ ಪ್ರೇಯರ್ ಚರ್ಚ್ ಬೆಂಗಳೂರಿನಲ್ಲಿ ಆರಂಭವಾದ ಸುವಾರ್ತೆ ಉಜ್ಜೀವನ ಸಭೆಗಳ ಮೊದಲ ದಿನದ ಆರಾಧನೆ ಮತ್ತು ವಾಕ್ಯ.',
      en: 'Opening night of Gospel Revival Meetings hosted at House of Prayer Church, Bengaluru.',
    },
    typeLabel: {
      te: 'ప్రత్యక్ష ప్రసారం',
      kn: 'ನೇರಪ್ರಸಾರ',
      en: 'Live & Revival',
    },
    durationLabel: {
      te: 'ఉజ్జీవ సభ',
      kn: 'ಉಜ್ಜೀವನ ಸಭೆ',
      en: 'Revival',
    },
    image: '/src/assets/images/yt_HHUWuZZNStk.jpg',
    imageAlt: 'Gospel Revival Meetings Day 1 thumbnail from YouTube',
    imageFit: 'contain',
  },
  {
    id: 'short-sunday-service',
    youtubeId: 'Tt3T7czhnrQ',
    category: 'shorts',
    title: {
      te: 'ఆదివారం ఆరాధన క్షణం — HOPC బెంగళూరు',
      kn: 'ಭಾನುವಾರದ ಆರಾಧನೆ ಕ್ಷಣ — HOPC ಬೆಂಗಳೂರು',
      en: 'Sunday Service Moment — HOPC Bangalore',
    },
    description: {
      te: 'హుస్కూరులోని మా ఆదివారం సహవాసం నుండి ఒక చిన్న ఆత్మీయ సందేశం.',
      kn: 'ಹುಸ್ಕೂರಿನ ನಮ್ಮ ಭಾನುವಾರದ ಸಹವಾಸದಿಂದ ಒಂದು ಚಿಕ್ಕ ಆತ್ಮೀಯ ಸಂದೇಶ.',
      en: 'A brief devotional highlight from our Sunday service with Pastor Vinod Kumar.',
    },
    typeLabel: {
      te: 'షార్ట్',
      kn: 'ಶಾರ್ಟ್',
      en: 'Short',
    },
    durationLabel: {
      te: 'ఆత్మీయ ధ్యానం',
      kn: 'ಆತ್ಮೀಯ ಧ್ಯಾನ',
      en: 'Devotional',
    },
    image: '/src/assets/images/yt_Tt3T7czhnrQ.jpg',
    imageAlt: 'Sunday Service moment featuring Pastor Vinod Kumar from YouTube',
  },
  {
    id: 'short-holy-spirit',
    youtubeId: 'Gms_PPz02Is',
    category: 'shorts',
    title: {
      te: 'పరిశుద్ధాత్ముడు మనలను నడిపిస్తాడు',
      kn: 'ಪವಿತ್ರಾತ್ಮನು ನಮ್ಮನ್ನು ನಡೆಸುತ್ತಾನೆ',
      en: 'The Holy Spirit Leads Us',
    },
    description: {
      te: 'పరిశుద్ధాత్మ నడిపింపులో ప్రతిరోజూ ఎలా నడవాలో తెలియజేసే చిన్న ప్రోత్సాహం.',
      kn: 'ಪವಿತ್ರಾತ್ಮನ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಪ್ರತಿದಿನ ನಡೆಯಲು ನೀಡುವ ಚಿಕ್ಕ ಪ್ರೋತ್ಸಾಹ.',
      en: 'A brief encouragement on walking daily under the guidance of the Holy Spirit.',
    },
    typeLabel: {
      te: 'షార్ట్',
      kn: 'ಶಾರ್ಟ್',
      en: 'Short',
    },
    durationLabel: {
      te: 'ఆత్మీయ ధ్యానం',
      kn: 'ಆತ್ಮೀಯ ಧ್ಯಾನ',
      en: 'Devotional',
    },
    image: '/src/assets/images/yt_Gms_PPz02Is.jpg',
    imageAlt: 'The Holy Spirit Leads Us YouTube Short thumbnail',
  },
  {
    id: 'short-troubled-hearts',
    youtubeId: '69uwTiQWFdY',
    category: 'shorts',
    title: {
      te: 'మీ హృదయములను కలవరపడనియ్యకుడి',
      kn: 'ನಿಮ್ಮ ಹೃದಯಗಳು ಕಳವಳಗೊಳ್ಳದಿರಲಿ',
      en: 'Do Not Let Your Hearts Be Troubled',
    },
    description: {
      te: 'క్రీస్తు ఇచ్చే శాంతిలో విశ్రాంతి తీసుకోవాలని గుర్తుచేసే సువార్త వాగ్దానం.',
      kn: 'ಕ್ರಿಸ್ತನು ನೀಡುವ ಶಾಂತಿಯಲ್ಲಿ ವಿಶ್ರಾಂತಿ ಪಡೆಯಬೇಕೆಂದು ನೆನಪಿಸುವ ಸುವಾರ್ತೆ ವಾಗ್ದಾನ.',
      en: 'Comforting reminder from the Gospels to rest in the peace of Christ.',
    },
    typeLabel: {
      te: 'షార్ట్',
      kn: 'ಶಾರ್ಟ್',
      en: 'Short',
    },
    durationLabel: {
      te: 'ఆత్మీయ ధ్యానం',
      kn: 'ಆತ್ಮೀಯ ಧ್ಯಾನ',
      en: 'Devotional',
    },
    image: '/src/assets/images/yt_69uwTiQWFdY.jpg',
    imageAlt: 'Do Not Let Your Hearts Be Troubled YouTube Short thumbnail',
  },
  {
    id: 'short-heals-wounds',
    youtubeId: 'irokUV7Oh_U',
    category: 'shorts',
    title: {
      te: 'గాయము కట్టువాడు దేవుడే',
      kn: 'ಗಾಯವನ್ನು ಕಟ್ಟುವವನು ದೇವರೇ',
      en: 'God Binds Up the Wounded',
    },
    description: {
      te: 'దుఃఖములో లేదా అలసటలో ఉన్న ప్రతి ఒక్కరి కోసం నిరీక్షణ మాటలు.',
      kn: 'ದುಃಖದಲ್ಲಿ ಅಥವಾ ದಣಿವಿನಲ್ಲಿ ಇರುವ ಪ್ರತಿಯೊಬ್ಬರಿಗಾಗಿ ಭರವಸೆಯ ಮಾತುಗಳು.',
      en: 'Words of hope for anyone carrying grief or weariness today.',
    },
    typeLabel: {
      te: 'షార్ట్',
      kn: 'ಶಾರ್ಟ್',
      en: 'Short',
    },
    durationLabel: {
      te: 'ఆత్మీయ ధ్యానం',
      kn: 'ಆತ್ಮೀಯ ಧ್ಯಾನ',
      en: 'Devotional',
    },
    image: '/src/assets/images/yt_irokUV7Oh_U.jpg',
    imageAlt: 'God Binds Up the Wounded YouTube Short thumbnail',
  },
  {
    id: 'short-god-remembers',
    youtubeId: 'rLFTbPx4th4',
    category: 'shorts',
    title: {
      te: 'దేవుడు మనలను జ్ఞాపకము చేసుకుంటాడు',
      kn: 'ದೇವರು ನಮ್ಮನ್ನು ಸ್ಮರಿಸಿಕೊಳ್ಳುತ್ತಾನೆ',
      en: 'God Always Remembers Us',
    },
    description: {
      te: 'మన ప్రతి మౌన ప్రార్థనను దేవుడు జ్ఞాపకం చేసుకుంటాడని గుర్తుచేసే చిన్న సందేశం.',
      kn: 'ನಮ್ಮ ಪ್ರತಿ ಮೌನ ಪ್ರಾರ್ಥನೆಯನ್ನು ದೇವರು ಸ್ಮರಿಸಿಕೊಳ್ಳುತ್ತಾನೆಂದು ನೆನಪಿಸುವ ಚಿಕ್ಕ ಸಂದೇಶ.',
      en: 'A short reminder that no silent prayer is forgotten by the Lord.',
    },
    typeLabel: {
      te: 'షార్ట్',
      kn: 'ಶಾರ್ಟ್',
      en: 'Short',
    },
    durationLabel: {
      te: 'ఆత్మీయ ధ్యానం',
      kn: 'ಆತ್ಮೀಯ ಧ್ಯಾನ',
      en: 'Devotional',
    },
    image: '/src/assets/images/yt_rLFTbPx4th4.jpg',
    imageAlt: 'God Always Remembers Us YouTube Short thumbnail',
  },
];
