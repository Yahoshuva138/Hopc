import { CHURCH_INFO, pickText, type Language } from '../data/churchData';

interface FooterProps {
  language: Language;
  onOpenPrayerModal: () => void;
}

export function Footer({ language, onOpenPrayerModal }: FooterProps) {
  return (
    <footer className="border-t border-[#E3DFD7] bg-[#141E2B] text-[#E6E8EC]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-serif text-2xl font-semibold tracking-tight text-white"
            >
              House of Prayer Church
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#B6BFC9]">
              {pickText(
                {
                  te: 'బెంగళూరులోని హుస్కూరు, సింగెన అగ్రహారం రోడ్‌లో తెలుగు మరియు కన్నడ క్రైస్తవ సహవాసం.',
                  kn: 'ಬೆಂಗಳೂರಿನ ಹುಸ್ಕೂರು, ಸಿಂಗೇನ ಅಗ್ರಹಾರ ರಸ್ತೆಯಲ್ಲಿರುವ ತೆಲುಗು ಮತ್ತು ಕನ್ನಡ ಕ್ರೈಸ್ತ ಸಹವಾಸ.',
                  en: 'A Telugu and Kannada Christian fellowship on Singena Agrahara Road, Huskur, Bengaluru.',
                },
                language
              )}
            </p>
            <p className="mt-4 text-xs text-[#9DA8B6]">
              {CHURCH_INFO.ministryName} · {pickText(CHURCH_INFO.hours, language)}
            </p>
            <p className="mt-1 text-xs text-[#9DA8B6]">
              {CHURCH_INFO.addressLine1} · {CHURCH_INFO.addressLine2}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-widest text-[#D8BE86]">
              {pickText({ te: 'విభాగాలు', kn: 'ವಿಭಾಗಗಳು', en: 'Explore' }, language)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C9D0D8]">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {pickText(
                    { te: 'పరిచయం & నిబంధన', kn: 'ಪರಿಚಯ ಮತ್ತು ಒಡಂಬಡಿಕೆ', en: 'About & Covenant' },
                    language
                  )}
                </a>
              </li>
              <li>
                <a href="#gatherings" className="hover:text-white transition-colors">
                  {pickText({ te: 'కూడికలు', kn: 'ಕೂಟಗಳು', en: 'Gatherings' }, language)}
                </a>
              </li>
              <li>
                <a href="#messages" className="hover:text-white transition-colors">
                  {pickText(
                    { te: 'సందేశాలు & ప్రసారాలు', kn: 'ಸಂದೇಶಗಳು ಮತ್ತು ನೇರಪ್ರಸಾರ', en: 'Messages & Live' },
                    language
                  )}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrayerModal}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {pickText(
                    { te: 'ప్రార్థన విన్నపం', kn: 'ಪ್ರಾರ್ಥನಾ ವಿನಂತಿ', en: 'Prayer Request' },
                    language
                  )}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold tracking-widest text-[#D8BE86]">
              {pickText({ te: 'సంప్రదించండి', kn: 'ಸಂಪರ್ಕಿಸಿ', en: 'Connect' }, language)}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C9D0D8]">
              <li className="flex flex-wrap items-center gap-x-2 tabular-nums">
                <a
                  href={CHURCH_INFO.phoneHref}
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {CHURCH_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="text-[#6F7B8A]">·</span>
                <a
                  href={CHURCH_INFO.secondaryPhoneHref}
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  {CHURCH_INFO.secondaryPhoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CHURCH_INFO.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {CHURCH_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={CHURCH_INFO.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {pickText(
                    { te: 'గూగుల్ మ్యాప్స్ మార్గం', kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ದಾರಿ', en: 'Google Maps Directions' },
                    language
                  )}
                </a>
              </li>
              <li>
                <a
                  href={CHURCH_INFO.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  YouTube · {CHURCH_INFO.youtubeHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9DA8B6] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} House of Prayer Church, Bengaluru.</p>
          <p>{pickText(CHURCH_INFO.covenantVerse.ref, language)}</p>
        </div>
      </div>
    </footer>
  );
}
