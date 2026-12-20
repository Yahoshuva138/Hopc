import { ArrowRight, Phone, MapPin, Clock } from 'lucide-react';
import { CHURCH_INFO, type Language } from '../data/churchData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export function HeroSection({ language, onLanguageChange }: HeroSectionProps) {
  const isEn = language === 'en';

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
              {isEn
                ? 'Huskur, Singena Agrahara Road · Bengaluru · Telugu & English Fellowship'
                : 'హుస్కూరు, సింగెన అగ్రహారం రోడ్ · బెంగళూరు · తెలుగు & ఇంగ్లీష్ సహవాసం'}
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-white text-balance">
              {isEn
                ? 'A House of Prayer for Every Family in Bengaluru'
                : 'బెంగళూరులోని ప్రతి కుటుంబానికి ఒక ప్రార్థన మందిరము'}
            </h1>

            <p className="mt-5 max-w-2xl text-base md:text-lg leading-relaxed text-[#E6E8EC]">
              {isEn
                ? 'Gather with us in Scripture, heartfelt worship, and united prayer. All neighbors across Huskur, Gulimangala, and Electronic City are warmly welcome.'
                : 'వాక్య ధ్యానం, హృదయపూర్వక ఆరాధన మరియు ఐక్య ప్రార్థనలో మాతో కలిసి పాల్గొనండి. హుస్కూరు, గులిమంగళ మరియు ఎలక్ట్రానిక్ సిటీ పరిసర ప్రజలందరికీ సాదర ఆహ్వానం.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#visit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-semibold text-[#141E2B] hover:bg-[#EFECE6] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>{isEn ? 'Plan Your Visit' : 'మీ రాకను ప్లాన్ చేయండి'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#messages"
                className="inline-flex min-h-[44px] items-center border-b border-white/70 pb-0.5 text-sm font-medium text-white hover:border-[#E5D4A8] hover:text-[#E5D4A8] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {isEn ? 'Watch Messages & Live Streams' : 'సందేశాలు & ప్రత్యక్ష ప్రసారాలు చూడండి'}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Operational Utility Ribbon */}
      <div className="border-b border-[#E3DFD7] bg-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-[#E3DFD7] px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1.35fr_1.05fr_0.85fr_0.9fr] lg:divide-x md:px-8">
          <a
            href="#visit"
            className="flex items-center gap-2.5 py-4 lg:pr-6 text-sm text-[#272C33] hover:text-[#1E3A5F] transition-colors whitespace-nowrap"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
            <span className="font-medium text-[#141E2B]">
              {isEn ? 'Singena Agrahara Rd, Huskur' : 'సింగెన అగ్రహారం రోడ్, హుస్కూరు'}
            </span>
          </a>

          <div className="flex items-center gap-3 py-4 lg:px-6 text-sm text-[#272C33]">
            <Clock className="h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
            <span className="truncate">
              {isEn ? CHURCH_INFO.hoursEn : CHURCH_INFO.hoursTe}
            </span>
          </div>

          <a
            href={CHURCH_INFO.phoneHref}
            className="flex items-center gap-3 py-4 lg:px-6 text-sm text-[#272C33] hover:text-[#1E3A5F] transition-colors tabular-nums"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
            <span className="font-medium text-[#141E2B]">{CHURCH_INFO.phoneDisplay}</span>
          </a>

          <div className="flex items-center justify-between lg:justify-end gap-3 py-3 lg:pl-6">
            <span className="text-xs font-medium text-[#58606B] whitespace-nowrap">
              {isEn ? 'Language' : 'భాష'}
            </span>
            <div
              role="group"
              aria-label="Site language"
              className="inline-flex items-center rounded-md bg-[#F2F0EC] p-1"
            >
              <button
                type="button"
                aria-pressed={language === 'en'}
                onClick={() => onLanguageChange('en')}
                className={`px-3 py-1 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  language === 'en'
                    ? 'bg-white text-[#141E2B] shadow-xs'
                    : 'text-[#58606B] hover:text-[#141E2B]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                aria-pressed={language === 'te'}
                onClick={() => onLanguageChange('te')}
                className={`px-3 py-1 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  language === 'te'
                    ? 'bg-white text-[#141E2B] shadow-xs'
                    : 'text-[#58606B] hover:text-[#141E2B]'
                }`}
              >
                తెలుగు
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
