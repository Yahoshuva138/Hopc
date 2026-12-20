import { ArrowUpRight } from 'lucide-react';
import { CHURCH_INFO, GATHERINGS, pickText, type Language } from '../data/churchData';

interface GatheringsSectionProps {
  language: Language;
  onOpenPrayerModal: () => void;
}

export function GatheringsSection({ language, onOpenPrayerModal }: GatheringsSectionProps) {
  return (
    <section
      id="gatherings"
      className="scroll-mt-16 border-y border-[#E3DFD7] bg-[#F2F0EC]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#9A7B3E]">
              {pickText(
                { te: 'సంఘ జీవితం & కూడికలు', kn: 'ಸಭಾ ಜೀವನ ಮತ್ತು ಕೂಟಗಳು', en: 'Church Life & Gatherings' },
                language
              )}
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-[2.55rem] font-medium leading-[1.25] text-[#141E2B] text-balance">
              {pickText(
                {
                  te: 'ఆరాధన, ఉపవాసం మరియు ప్రార్థన చుట్టూ నిర్మించిన కూడికలు',
                  kn: 'ಆರಾಧನೆ, ಉಪವಾಸ ಮತ್ತು ಪ್ರಾರ್ಥನೆಯ ಸುತ್ತಲೂ ನಿರ್ಮಿತವಾದ ಕೂಟಗಳು',
                  en: 'Gatherings Built Around Worship, Fasting, and Prayer',
                },
                language
              )}
            </h2>
          </div>

          <a
            href={CHURCH_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 border-b border-[#1E3A5F]/50 pb-0.5 text-sm font-medium text-[#1E3A5F] hover:border-[#1E3A5F] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>
              {pickText(
                {
                  te: 'వారపు సమయాలను తెలుసుకోండి',
                  kn: 'ವಾರದ ಸಮಯಗಳನ್ನು ತಿಳಿಯಿರಿ',
                  en: 'Call for Weekly Schedule',
                },
                language
              )}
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
                    {pickText(item.timing, language)}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl md:text-[1.65rem] font-medium text-[#141E2B]">
                  {pickText(item.title, language)}
                </h3>

                <p className="mt-3 text-sm md:text-[0.95rem] leading-relaxed text-[#3B424C]">
                  {pickText(item.summary, language)}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E3DFD7] pt-4 text-xs text-[#58606B]">
                <span>{pickText(item.note, language)}</span>
                {item.number === '04' ? (
                  <button
                    type="button"
                    onClick={onOpenPrayerModal}
                    className="font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    {pickText({ te: 'విన్నపం పంపండి', kn: 'ವಿನಂತಿ ಕಳುಹಿಸಿ', en: 'Send Request' }, language)}
                  </button>
                ) : item.number === '02' || item.number === '03' ? (
                  <a
                    href="#messages"
                    className="font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap"
                  >
                    {pickText({ te: 'వీడియో చూడండి', kn: 'ವೀಡಿಯೊ ನೋಡಿ', en: 'Watch Video' }, language)}
                  </a>
                ) : (
                  <a
                    href="#visit"
                    className="font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap"
                  >
                    {pickText({ te: 'మార్గం చూడండి', kn: 'ದಾರಿ ನೋಡಿ', en: 'Get Directions' }, language)}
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
