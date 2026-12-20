import { ArrowRight, Phone, MapPin, Clock } from 'lucide-react';
import { CHURCH_INFO, pickText, type Language } from '../data/churchData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'te', label: 'తెలుగు' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'en', label: 'English' },
];

export function HeroSection({ language, onLanguageChange }: HeroSectionProps) {
  return (
    <section id="top" className="relative w-full">
      {/* Full-bleed Architectural Hero */}
      <div className="relative min-h-[540px] lg:min-h-[620px] w-full overflow-hidden bg-[#141E2B]">
        <SafeImage
          src={CHURCH_INFO.images.heroSanctuary}
          alt="Sunlit modern sanctuary interior with timber pews and a simple wooden cross"
          className="absolute inset-0 h-full w-full object-cover object-center"
          eager
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0D1520]/90 via-[#0D1520]/50 to-[#0D1520]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D1520]/65 via-[#0D1520]/25 to-transparent"
        />

        <div className="relative mx-auto flex min-h-[540px] lg:min-h-[620px] max-w-[1200px] flex-col justify-end px-5 pb-12 pt-24 md:px-8 md:pb-16">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-wide text-[#E5D4A8]">
              {pickText(
                {
                  te: 'హుస్కూరు, సింగెన అగ్రహారం రోడ్ · బెంగళూరు · తెలుగు & కన్నడ సహవాసం',
                  kn: 'ಹುಸ್ಕೂರು, ಸಿಂಗೇನ ಅಗ್ರಹಾರ ರಸ್ತೆ · ಬೆಂಗಳೂರು · ತೆಲುಗು ಮತ್ತು ಕನ್ನಡ ಸಹವಾಸ',
                  en: 'Huskur, Singena Agrahara Rd · Bengaluru · Telugu & Kannada Fellowship',
                },
                language
              )}
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.2rem,4.4vw,3.75rem)] font-medium leading-[1.2] tracking-tight text-white text-balance">
              {pickText(
                {
                  te: 'బెంగళూరులోని ప్రతి కుటుంబానికి ఒక ప్రార్థన మందిరము',
                  kn: 'ಬೆಂಗಳೂರಿನ ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೂ ಒಂದು ಪ್ರಾರ್ಥನಾ ಮಂದಿರ',
                  en: 'A House of Prayer for Every Family in Bengaluru',
                },
                language
              )}
            </h1>

            <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[#E6E8EC]">
              {pickText(
                {
                  te: 'వాక్య ధ్యానం, హృదయపూర్వక ఆరాధన మరియు ఐక్య ప్రార్థనలో మాతో కలిసి పాల్గొనండి. హుస్కూరు, గులిమంగళ మరియు ఎలక్ట్రానిక్ సిటీ పరిసర ప్రజలందరికీ సాదర ఆహ్వానం.',
                  kn: 'ವಾಕ್ಯ ಧ್ಯಾನ, ಹೃದಯಪೂರ್ವಕ ಆರಾಧನೆ ಮತ್ತು ಒಗ್ಗಟ್ಟಿನ ಪ್ರಾರ್ಥನೆಯಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಭಾಗವಹಿಸಿ. ಹುಸ್ಕೂರು, ಗುಳಿಮಂಗಳ ಮತ್ತು ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಸಿಟಿ ಸುತ್ತಮುತ್ತಲಿನ ಎಲ್ಲರಿಗೂ ಆತ್ಮೀಯ ಸ್ವಾಗತ.',
                  en: 'Join our Telugu and Kannada church family for Scripture teaching, heartfelt worship, and united prayer. Everyone across Huskur, Gulimangala, and Electronic City is warmly welcome.',
                },
                language
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#visit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-semibold text-[#141E2B] hover:bg-[#EFECE6] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>
                  {pickText(
                    { te: 'మీ రాకను ప్లాన్ చేయండి', kn: 'ಭೇಟಿ ಯೋಜಿಸಿ', en: 'Plan Your Visit' },
                    language
                  )}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#messages"
                className="group inline-flex min-h-[44px] items-center text-sm font-medium text-white hover:text-[#E5D4A8] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="border-b border-white/70 pb-0.5 group-hover:border-[#E5D4A8] transition-colors duration-150">
                  {pickText(
                    {
                      te: 'సందేశాలు & ప్రత్యక్ష ప్రసారాలు చూడండి',
                      kn: 'ಸಂದೇಶಗಳು ಮತ್ತು ನೇರಪ್ರಸಾರ ವೀಕ್ಷಿಸಿ',
                      en: 'Watch Sermons & Live Streams',
                    },
                    language
                  )}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Operational Utility Ribbon */}
      <div className="border-b border-[#E3DFD7] bg-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#E3DFD7] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1.15fr_1.05fr_0.75fr_1.15fr] lg:divide-x md:px-8">
          <a
            href="#visit"
            className="flex items-center gap-2.5 py-4 lg:pr-5 text-sm text-[#272C33] hover:text-[#1E3A5F] transition-colors whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
            <span className="font-medium text-[#141E2B]">
              {pickText(
                {
                  te: 'సింగెన అగ్రహారం రోడ్, హుస్కూరు',
                  kn: 'ಸಿಂಗೇನ ಅಗ್ರಹಾರ ರಸ್ತೆ, ಹುಸ್ಕೂರು',
                  en: 'Singena Agrahara Rd, Huskur',
                },
                language
              )}
            </span>
          </a>

          <div className="flex items-center gap-2.5 py-4 lg:px-5 text-sm text-[#272C33]">
            <Clock className="h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
            <span className="whitespace-nowrap">{pickText(CHURCH_INFO.hours, language)}</span>
          </div>

          <a
            href={CHURCH_INFO.phoneHref}
            className="flex items-center gap-2.5 py-4 lg:px-5 text-sm text-[#272C33] hover:text-[#1E3A5F] transition-colors tabular-nums whitespace-nowrap"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
            <span className="font-medium text-[#141E2B]">{CHURCH_INFO.phoneDisplay}</span>
          </a>

          <div className="flex items-center justify-between lg:justify-end gap-2.5 py-3 lg:pl-5">
            <span className="text-xs font-medium text-[#58606B] whitespace-nowrap sm:inline xl:inline lg:hidden">
              {pickText({ te: 'భాష', kn: 'ಭಾಷೆ', en: 'Language' }, language)}
            </span>
            <div
              role="group"
              aria-label={pickText(
                { te: 'వెబ్‌సైట్ భాష ఎంచుకోండి', kn: 'ವೆಬ್‌ಸೈಟ್ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ', en: 'Select website language' },
                language
              )}
              className="inline-flex items-center rounded-md bg-[#F2F0EC] p-1 shrink-0"
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const active = language === option.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onLanguageChange(option.code)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-white text-[#141E2B] shadow-xs'
                        : 'text-[#58606B] hover:text-[#141E2B]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
