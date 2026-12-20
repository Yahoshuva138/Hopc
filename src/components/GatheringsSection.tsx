import { ArrowUpRight } from 'lucide-react';
import { CHURCH_INFO, GATHERINGS, type Language } from '../data/churchData';

interface GatheringsSectionProps {
  language: Language;
  onOpenPrayerModal: () => void;
}

export function GatheringsSection({ language, onOpenPrayerModal }: GatheringsSectionProps) {
  const isEn = language === 'en';

  return (
    <section
      id="gatherings"
      className="scroll-mt-16 border-y border-[#E3DFD7] bg-[#F2F0EC]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E]">
              {isEn ? 'Life of the Church' : 'సంఘ జీవితం & కూడికలు'}
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[#141E2B] text-balance">
              {isEn
                ? 'Gatherings Built Around Worship, Fasting, and Prayer'
                : 'ఆరాధన, ఉపవాసం మరియు ప్రార్థన చుట్టూ నిర్మించిన కూడికలు'}
            </h2>
          </div>

          <a
            href={CHURCH_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 border-b border-[#1E3A5F]/50 pb-0.5 text-sm font-medium text-[#1E3A5F] hover:border-[#1E3A5F] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>
              {isEn ? 'Confirm Weekly Times' : 'వారపు సమయాలను తెలుసుకోండి'}
            </span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px bg-[#E3DFD7] md:grid-cols-2">
          {GATHERINGS.map((item) => (
            <article
              key={item.number}
              className="flex flex-col justify-between bg-[#FAF9F7] p-8 md:p-10 transition-colors duration-150 hover:bg-white"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-serif text-2xl font-medium text-[#9A7B3E] tabular-nums">
                    {item.number}.
                  </span>
                  <span className="text-xs font-medium text-[#58606B] text-right">
                    {isEn ? item.timingEn : item.timingTe}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl md:text-[1.75rem] font-medium text-[#141E2B]">
                  {isEn ? item.titleEn : item.titleTe}
                </h3>

                <p className="mt-3 text-sm md:text-[0.95rem] leading-relaxed text-[#3B424C]">
                  {isEn ? item.summaryEn : item.summaryTe}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E3DFD7] pt-4 text-xs text-[#58606B]">
                <span>{isEn ? item.noteEn : item.noteTe}</span>
                {item.number === '04' ? (
                  <button
                    type="button"
                    onClick={onOpenPrayerModal}
                    className="font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    {isEn ? 'Send Request' : 'విన్నపం పంపండి'}
                  </button>
                ) : item.number === '02' || item.number === '03' ? (
                  <a
                    href="#messages"
                    className="font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap"
                  >
                    {isEn ? 'Watch Archive' : 'వీడియో చూడండి'}
                  </a>
                ) : (
                  <a
                    href="#visit"
                    className="font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap"
                  >
                    {isEn ? 'Directions' : 'మార్గం చూడండి'}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
