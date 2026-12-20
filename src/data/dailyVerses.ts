import type { LocalizedText } from './churchData';

export interface DailyVerse {
  id: string;
  image: string;
  imageAlt: string;
  ref: LocalizedText;
  theme: LocalizedText;
  text: LocalizedText;
}

/**
 * Curated daily Scripture verses rotated by local calendar date.
 * Each verse is paired with a unique custom landscape/sanctuary photograph.
 * English renderings use the public-domain King James Version (KJV).
 */
export const DAILY_VERSES: DailyVerse[] = [
  {
    id: 'psalm-23-1',
    image: '/src/assets/images/verse_shepherd_pasture_1797753610125.jpg',
    imageAlt: 'Calm green pasture and winding stream bathed in golden sunrise mist',
    ref: {
      te: 'కీర్తనలు 23:1',
      kn: 'ಕೀರ್ತನೆಗಳು 23:1',
      en: 'Psalm 23:1',
    },
    theme: {
      te: 'కాపరి సంరక్షణ',
      kn: 'ಕುರುಬನ ಪಾಲನೆ',
      en: 'Shepherd’s Care',
    },
    text: {
      te: 'యెహోవా నా కాపరి; నాకు లేమి కలుగదు.',
      kn: 'ಯೆಹೋವನು ನನ್ನ ಕುರುಬನು; ನನಗೆ ಯಾವ ಕೊರತೆಯೂ ಇರದು.',
      en: 'The Lord is my shepherd; I shall not want.',
    },
  },
  {
    id: 'psalm-46-1',
    image: '/src/assets/images/verse_refuge_rock_1797753611302.jpg',
    imageAlt: 'Granite mountain peaks mirrored in a still deep blue lake at dawn',
    ref: {
      te: 'కీర్తనలు 46:1',
      kn: 'ಕೀರ್ತನೆಗಳು 46:1',
      en: 'Psalm 46:1',
    },
    theme: {
      te: 'ఆశ్రయము & బలము',
      kn: 'ಆಶ್ರಯ ಮತ್ತು ಬಲ',
      en: 'Refuge & Strength',
    },
    text: {
      te: 'దేవుడు మనకు ఆశ్రయమును దుర్గమునై యున్నాడు; ఆపత్కాలములో ఆయన నమ్ముకొనదగిన సహాయకుడు.',
      kn: 'ದೇವರು ನಮಗೆ ಆಶ್ರಯವೂ ಬಲವೂ ಆಗಿದ್ದಾನೆ; ಆಪತ್ತಿನ ಕಾಲದಲ್ಲಿ ಆತನು ನಂಬಿಗಸ್ತ ಸಹಾಯಕನು.',
      en: 'God is our refuge and strength, a very present help in trouble.',
    },
  },
  {
    id: 'matthew-11-28',
    image: '/src/assets/images/bible_morning_study_1797748159530.jpg',
    imageAlt: 'Open Bible resting in quiet morning light on a wooden table',
    ref: {
      te: 'మత్తయి 11:28',
      kn: 'ಮತ್ತಾಯ 11:28',
      en: 'Matthew 11:28',
    },
    theme: {
      te: 'విశ్రాంతి',
      kn: 'ವಿಶ್ರಾಂತಿ',
      en: 'Rest',
    },
    text: {
      te: 'ప్రయాసపడి భారము మోసికొనుచున్న సమస్త జనులారా, నా యొద్దకు రండి; నేను మీకు విశ్రాంతి కలుగజేతును.',
      kn: 'ಪ್ರಯಾಸಪಟ್ಟು ಭಾರ ಹೊತ್ತಿರುವ ಎಲ್ಲರೂ ನನ್ನ ಬಳಿಗೆ ಬನ್ನಿರಿ; ನಾನು ನಿಮಗೆ ವಿಶ್ರಾಂತಿ ಕೊಡುವೆನು.',
      en: 'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',
    },
  },
  {
    id: 'john-14-27',
    image: '/src/assets/images/verse_peace_lake_1797753611893.jpg',
    imageAlt: 'Mirror-still misty lake reflecting pale golden dawn skies',
    ref: {
      te: 'యోహాను 14:27',
      kn: 'ಯೋಹಾನ 14:27',
      en: 'John 14:27',
    },
    theme: {
      te: 'శాంతి',
      kn: 'ಶಾಂತಿ',
      en: 'Peace',
    },
    text: {
      te: 'శాంతిని మీకు అనుగ్రహించి వెళ్లుచున్నాను; నా శాంతినే మీకు అనుగ్రహించుచున్నాను.',
      kn: 'ಶಾಂತಿಯನ್ನು ನಿಮಗೆ ಬಿಟ್ಟು ಹೋಗುತ್ತೇನೆ; ನನ್ನ ಶಾಂತಿಯನ್ನೇ ನಿಮಗೆ ಕೊಡುತ್ತೇನೆ.',
      en: 'Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you.',
    },
  },
  {
    id: 'proverbs-3-5',
    image: '/src/assets/images/hero_sanctuary_light_1797748158968.jpg',
    imageAlt: 'Sunlit pathway between wooden pews leading toward the cross in a calm sanctuary',
    ref: {
      te: 'సామెతలు 3:5–6',
      kn: 'ಜ್ಞಾನೋಕ್ತಿಗಳು 3:5–6',
      en: 'Proverbs 3:5–6',
    },
    theme: {
      te: 'నడిపింపు',
      kn: 'ಮಾರ್ಗದರ್ಶನ',
      en: 'Guidance',
    },
    text: {
      te: 'నీ పూర్ణ హృదయముతో యెహోవాయందు నమ్మకముంచుము; నీ స్వబుద్ధిని ఆధారము చేసికొనకుము.',
      kn: 'ನಿನ್ನ ಪೂರ್ಣ ಹೃದಯದಿಂದ ಯೆಹೋವನಲ್ಲಿ ಭರವಸವಿಡು; ನಿನ್ನ ಸ್ವಂತ ಬುದ್ಧಿಯನ್ನು ಆಧರಿಸಿಕೊಳ್ಳಬೇಡ.',
      en: 'Trust in the Lord with all thine heart; and lean not unto thine own understanding.',
    },
  },
  {
    id: 'isaiah-41-10',
    image: '/src/assets/images/verse_courage_light_1797753610737.jpg',
    imageAlt: 'Golden sunbeams breaking through dark mountain clouds over distant peaks',
    ref: {
      te: 'యెషయా 41:10',
      kn: 'ಯೆಶಾಯ 41:10',
      en: 'Isaiah 41:10',
    },
    theme: {
      te: 'ధైర్యం',
      kn: 'ಧೈರ್ಯ',
      en: 'Courage',
    },
    text: {
      te: 'భయపడకుము, నేను నీకు తోడైయున్నాను; దిగులుపడకుము, నేను నీ దేవుడనై యున్నాను.',
      kn: 'ಭಯಪಡಬೇಡ, ನಾನು ನಿನ್ನೊಂದಿಗಿದ್ದೇನೆ; ಕಳವಳಗೊಳ್ಳಬೇಡ, ನಾನು ನಿನ್ನ ದೇವರು.',
      en: 'Fear thou not; for I am with thee: be not dismayed; for I am thy God.',
    },
  },
  {
    id: 'psalm-121-1',
    image: '/src/assets/images/verse_hills_help_1797753613310.jpg',
    imageAlt: 'Layered misty blue hills rising toward a glowing golden dawn horizon',
    ref: {
      te: 'కీర్తనలు 121:1–2',
      kn: 'ಕೀರ್ತನೆಗಳು 121:1–2',
      en: 'Psalm 121:1–2',
    },
    theme: {
      te: 'సహాయము',
      kn: 'ಸಹಾಯ',
      en: 'Help',
    },
    text: {
      te: 'కొండల తట్టు నా కన్నులెత్తుచున్నాను; నాకు సహాయము యెహోవా వలననే కలుగును.',
      kn: 'ಪರ್ವತಗಳ ಕಡೆಗೆ ನನ್ನ ಕಣ್ಣುಗಳನ್ನು ಎತ್ತುತ್ತೇನೆ; ನನ್ನ ಸಹಾಯವು ಯೆಹೋವನಿಂದಲೇ ಬರುತ್ತದೆ.',
      en: 'I will lift up mine eyes unto the hills, from whence cometh my help. My help cometh from the Lord.',
    },
  },
  {
    id: 'psalm-147-3',
    image: '/src/assets/images/worship_acoustic_hands_1797748158575.jpg',
    imageAlt: 'Gentle warm worship atmosphere with acoustic guitar in soft sanctuary light',
    ref: {
      te: 'కీర్తనలు 147:3',
      kn: 'ಕೀರ್ತನೆಗಳು 147:3',
      en: 'Psalm 147:3',
    },
    theme: {
      te: 'స్వస్థత',
      kn: 'ಸ್ವಸ್ಥತೆ',
      en: 'Healing',
    },
    text: {
      te: 'గుండె చెదరిన వారిని ఆయన బాగుచేయువాడు; వారి గాయములను కట్టువాడు.',
      kn: 'ಮುರಿದ ಹೃದಯದವರನ್ನು ಆತನು ಗುಣಪಡಿಸುತ್ತಾನೆ; ಅವರ ಗಾಯಗಳನ್ನು ಕಟ್ಟುತ್ತಾನೆ.',
      en: 'He healeth the broken in heart, and bindeth up their wounds.',
    },
  },
  {
    id: 'lamentations-3-22',
    image: '/src/assets/images/verse_morning_mercies_1797753611764.jpg',
    imageAlt: 'Radiant golden-peach sunrise rising gently over quiet misty rolling hills',
    ref: {
      te: 'విలాపవాక్యములు 3:22–23',
      kn: 'ಪ್ರಲಾಪಗಳು 3:22–23',
      en: 'Lamentations 3:22–23',
    },
    theme: {
      te: 'కృప & నమ్మకత్వం',
      kn: 'ಕೃಪೆ ಮತ್ತು ನಂಬಿಗಸ್ತಿಕೆ',
      en: 'Faithfulness',
    },
    text: {
      te: 'యెహోవా వాత్సల్యతను బట్టి మనము నిర్మూలము కాకున్నాము; ప్రతి ఉదయమున ఆయన కృప నూతనముగా నుండును.',
      kn: 'ಯೆಹೋವನ ಕೃಪೆಯು ಎಂದಿಗೂ ತೀರುವುದಿಲ್ಲ; ಪ್ರತಿ ಮುಂಜಾನೆಯಲ್ಲೂ ಆತನ ಕರುಣೆ ಹೊಸದಾಗಿರುತ್ತದೆ.',
      en: 'It is of the Lord’s mercies that we are not consumed, because his compassions fail not. Great is thy faithfulness.',
    },
  },
  {
    id: 'joshua-1-9',
    image: '/src/assets/images/church_exterior_bengaluru_1797748160095.jpg',
    imageAlt: 'House of Prayer sanctuary standing peaceful at twilight in Bengaluru',
    ref: {
      te: 'యెహోషువ 1:9',
      kn: 'ಯೆಹೋಶುವ 1:9',
      en: 'Joshua 1:9',
    },
    theme: {
      te: 'నిబ్బరం',
      kn: 'ಸ್ಥಿರತೆ',
      en: 'Strength',
    },
    text: {
      te: 'నిబ్బరము కలిగి ధైర్యముగా నుండుము; నీవు నడుచు ప్రతి స్థలమునందు నీ దేవుడైన యెహోవా నీకు తోడైయుండును.',
      kn: 'ಬಲವಾಗಿರು, ಧೈರ್ಯವಾಗಿರು; ನೀನು ಹೋಗುವಲ್ಲೆಲ್ಲ ನಿನ್ನ ದೇವರಾದ ಯೆಹೋವನು ನಿನ್ನೊಂದಿಗಿರುತ್ತಾನೆ.',
      en: 'Be strong and of a good courage; be not afraid, neither be thou dismayed: for the Lord thy God is with thee.',
    },
  },
];
