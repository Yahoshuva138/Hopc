import { CHURCH_INFO, pickText, type Language } from '../data/churchData';
import { SafeImage } from './SafeImage';

interface CovenantAboutSectionProps {
  language: Language;
}

export function CovenantAboutSection({ language }: CovenantAboutSectionProps) {
  const secondaryLang: Language = language === 'te' ? 'kn' : 'te';

  return (
    <section id="about" className="w-full scroll-mt-16">
      {/* Sanctuary Navy Covenant Scripture Band */}
      <div className="bg-[#141E2B] text-[#F4F2ED]">
        <div className="mx-auto max-w-[1000px] px-5 py-20 md:px-8 md:py-24 text-center">
          <p className="text-xs font-medium tracking-widest text-[#D8BE86]">
            {pickText(
              { te: 'మా నిబంధన వాక్యము', kn: 'ನಮ್ಮ ಒಡಂಬಡಿಕೆಯ ವಾಕ್ಯ', en: 'Our Covenant Scripture' },
              language
            )}
          </p>

          <div className="mx-auto mt-8 border-y border-[#C6A969]/35 py-10 md:py-12">
            <blockquote className="font-serif text-xl sm:text-2xl lg:text-[1.85rem] leading-[1.7] text-[#F9F7F3] text-balance">
              {pickText(CHURCH_INFO.covenantVerse.text, language)}
            </blockquote>
            <cite className="mt-6 block not-italic text-sm font-medium tracking-wide text-[#D8BE86]">
              — {pickText(CHURCH_INFO.covenantVerse.ref, language)}
            </cite>
          </div>

          <p className="mx-auto mt-6 max-w-2xl text-[0.95rem] leading-[1.85] text-[#D2D8E0]">
            {pickText(CHURCH_INFO.covenantVerse.text, secondaryLang)}
          </p>
          <p className="mt-2 text-xs text-[#A8B2BF]">
            — {pickText(CHURCH_INFO.covenantVerse.ref, secondaryLang)}
          </p>
        </div>
      </div>

      {/* Asymmetric Story Band */}
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-widest text-[#9A7B3E]">
              {pickText(
                { te: 'మా సంఘం గురించి', kn: 'ನಮ್ಮ ಸಭೆಯ ಬಗ್ಗೆ', en: 'About Our Fellowship' },
                language
              )}
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-[2.55rem] font-medium leading-[1.25] text-[#141E2B] text-balance">
              {pickText(
                {
                  te: 'ప్రార్థనలో వేరూని, ప్రతి తరాన్ని ఆహ్వానిస్తున్న సంఘం',
                  kn: 'ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ಬೇರೂರಿ, ಪ್ರತಿ ತಲೆಮಾರನ್ನು ಸ್ವಾಗತಿಸುವ ಸಭೆ',
                  en: 'Rooted in Prayer, Welcoming Every Generation',
                },
                language
              )}
            </h2>
            <p className="mt-6 max-w-prose text-base leading-[1.85] text-[#3B424C]">
              {pickText(
                {
                  te: `బెంగళూరులోని హుస్కూరు, సింగెన అగ్రహారం రోడ్‌లో ఫ్రూట్ మార్కెట్ ఎదురుగా హౌస్ ఆఫ్ ప్రేయర్ చర్చ్ ఉంది. ${CHURCH_INFO.pastorName.te} గారి పరిచర్యలో దేవుని వాక్యాన్ని నమ్మకంగా బోధించడం, కుటుంబాల కోసం ఆసక్తితో ప్రార్థించడం మరియు జీవితంలోని ప్రతి దశలో పరస్పరం సహవాసంతో నడవడం మా తెలుగు మరియు కన్నడ సంఘం యొక్క ధ్యేయం.`,
                  kn: `ಬೆಂಗಳೂರಿನ ಹುಸ್ಕೂರು, ಸಿಂಗೇನ ಅಗ್ರಹಾರ ರಸ್ತೆಯಲ್ಲಿ ಫ್ರೂಟ್ ಮಾರ್ಕೆಟ್ ಎದುರು ಹೌಸ್ ಆಫ್ ಪ್ರೇಯರ್ ಚರ್ಚ್ ಇದೆ. ${CHURCH_INFO.pastorName.kn} ಅವರ ಸೇವೆಯಲ್ಲಿ ದೇವರ ವಾಕ್ಯವನ್ನು ನಂಬಿಗಸ್ತಿಕೆಯಿಂದ ಬೋಧಿಸುವುದು, ಕುಟುಂಬಗಳಿಗಾಗಿ ಆಸಕ್ತಿಯಿಂದ ಪ್ರಾರ್ಥಿಸುವುದು ಮತ್ತು ಜೀವನದ ಪ್ರತಿಯೊಂದು ಹಂತದಲ್ಲೂ ಒಬ್ಬರಿಗೊಬ್ಬರು ಸಹವಾಸದಿಂದ ನಡೆಯುವುದು ನಮ್ಮ ತೆಲುಗು ಮತ್ತು ಕನ್ನಡ ಸಭೆಯ ಧ್ಯೇಯವಾಗಿದೆ.`,
                  en: `House of Prayer Church gathers on Singena Agrahara Road, opposite the Fruit Market in Huskur, Bengaluru. Under the ministry of ${CHURCH_INFO.pastorName.en}, our Telugu and Kannada congregation is devoted to faithful Scripture teaching, earnest prayer for families, and walking together in every season of life.`,
                },
                language
              )}
            </p>
            <p className="mt-4 max-w-prose text-base leading-[1.85] text-[#3B424C]">
              {pickText(
                {
                  te: 'మీరు బెంగళూరుకు కొత్తవారైనా, వారంలో ప్రశాంతంగా ప్రార్థించాలనుకున్నా, లేదా మీ కుటుంబం కోసం ఆత్మీయ సహవాసాన్ని వెతుకుతున్నా మా ద్వారాలు ఎల్లప్పుడూ తెరిచి ఉంటాయి.',
                  kn: 'ನೀವು ಬೆಂಗಳೂರಿಗೆ ಹೊಸಬರಾಗಿದ್ದರೂ, ವಾರದಲ್ಲಿ ಶಾಂತವಾಗಿ ಪ್ರಾರ್ಥಿಸಲು ಬಯಸಿದರೂ, ಅಥವಾ ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕಾಗಿ ಆತ್ಮೀಯ ಸಹವಾಸವನ್ನು ಹುಡುಕುತ್ತಿದ್ದರೂ ನಮ್ಮ ಬಾಗಿಲುಗಳು ಸದಾ ತೆರೆದಿರುತ್ತವೆ.',
                  en: 'Whether you are new to Bengaluru, looking for a quiet place to pray during the week, or seeking a church home for your family, our doors are always open.',
                },
                language
              )}
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[420px] overflow-hidden rounded-lg bg-[#EAE6DE]">
              <SafeImage
                src={CHURCH_INFO.images.fellowshipPrayer}
                alt="South Indian congregation families praying together inside a sunlit sanctuary"
                className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                fallbackLabel="House of Prayer Fellowship"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
