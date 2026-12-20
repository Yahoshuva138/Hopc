import { CHURCH_INFO, type Language } from '../data/churchData';

interface FooterProps {
  language: Language;
  onOpenPrayerModal: () => void;
}

export function Footer({ language, onOpenPrayerModal }: FooterProps) {
  const isEn = language === 'en';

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
              {isEn
                ? 'A welcoming Telugu and English Christian fellowship in Huskur, Singena Agrahara Road, Bengaluru.'
                : 'బెంగళూరులోని హుస్కూరు, సింగెన అగ్రహారం రోడ్‌లో తెలుగు మరియు ఇంగ్లీష్ క్రైస్తవ సహవాసం.'}
            </p>
            <p className="mt-4 text-xs text-[#9DA8B6]">
              {CHURCH_INFO.addressLine1} · {CHURCH_INFO.addressLine2}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#D8BE86]">
              {isEn ? 'Explore' : 'విభాగాలు'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C9D0D8]">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {isEn ? 'About & Covenant' : 'పరిచయం & నిబంధన'}
                </a>
              </li>
              <li>
                <a href="#gatherings" className="hover:text-white transition-colors">
                  {isEn ? 'Gatherings' : 'కూడికలు'}
                </a>
              </li>
              <li>
                <a href="#messages" className="hover:text-white transition-colors">
                  {isEn ? 'Messages & Streams' : 'సందేశాలు & ప్రసారాలు'}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPrayerModal}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {isEn ? 'Prayer Request' : 'ప్రార్థన విన్నపం'}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-[#D8BE86]">
              {isEn ? 'Connect' : 'సంప్రదించండి'}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C9D0D8]">
              <li>
                <a
                  href={CHURCH_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {CHURCH_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CHURCH_INFO.mapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {isEn ? 'Directions on Google Maps' : 'గూగుల్ మ్యాప్స్ మార్గం'}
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
          <p>{isEn ? CHURCH_INFO.covenantVerse.refEn : CHURCH_INFO.covenantVerse.refTe}</p>
        </div>
      </div>
    </footer>
  );
}
