import { useMemo, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { pickText, type Language } from '../data/churchData';
import { DAILY_VERSES } from '../data/dailyVerses';
import { formatVerseDate, getDailyVerseIndex } from '../utils/church';

interface DailyVerseSectionProps {
  language: Language;
}

export function DailyVerseSection({ language }: DailyVerseSectionProps) {
  const [dayOffset, setDayOffset] = useState(0);
  const [copied, setCopied] = useState(false);

  const selectedDate = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate() + dayOffset);
  }, [dayOffset]);

  const verse = DAILY_VERSES[getDailyVerseIndex(selectedDate, DAILY_VERSES.length)];
  const secondaryLang: Language = language === 'te' ? 'kn' : 'te';
  const dateLabel = useMemo(
    () => formatVerseDate(selectedDate, language),
    [selectedDate, language]
  );

  const handleCopy = async () => {
    const text = `“${pickText(verse.text, language)}” — ${pickText(verse.ref, language)}\nHouse of Prayer Church, Bengaluru`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="daily-verse"
      aria-labelledby="daily-verse-heading"
      className="scroll-mt-16 border-t border-[#E3DFD7] bg-white"
    >
      <div className="mx-auto max-w-[920px] px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-col gap-3 border-b border-[#E3DFD7] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#9A7B3E]">
              {dayOffset === 0
                ? pickText(
                    { te: 'నేటి బైబిల్ వాక్యము', kn: 'ಇಂದಿನ ಬೈಬಲ್ ವಾಕ್ಯ', en: 'Today’s Bible Verse' },
                    language
                  )
                : pickText(
                    { te: 'రోజువారీ బైబిల్ వాక్యము', kn: 'ದೈನಂದಿನ ಬೈಬಲ್ ವಾಕ್ಯ', en: 'Daily Bible Verse' },
                    language
                  )}
            </p>
            <h2
              id="daily-verse-heading"
              className="mt-1.5 text-sm font-medium text-[#58606B] tabular-nums"
            >
              <span>{dateLabel}</span>
              <span aria-hidden="true"> · </span>
              <span className="text-[#1E3A5F]">{pickText(verse.theme, language)}</span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            {dayOffset !== 0 && (
              <button
                type="button"
                onClick={() => setDayOffset(0)}
                className="mr-1 min-h-[38px] px-2.5 text-xs font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap cursor-pointer"
              >
                {pickText({ te: 'నేడు', kn: 'ಇಂದು', en: 'Today' }, language)}
              </button>
            )}
            <button
              type="button"
              onClick={() => setDayOffset((prev) => prev - 1)}
              aria-label={pickText(
                { te: 'మునుపటి వాక్యము', kn: 'ಹಿಂದಿನ ವಾಕ್ಯ', en: 'Previous verse' },
                language
              )}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D8D3C9] text-[#141E2B] hover:border-[#1E3A5F] hover:bg-[#FAF9F7] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setDayOffset((prev) => prev + 1)}
              aria-label={pickText(
                { te: 'తదుపరి వాక్యము', kn: 'ಮುಂದಿನ ವಾಕ್ಯ', en: 'Next verse' },
                language
              )}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D8D3C9] text-[#141E2B] hover:border-[#1E3A5F] hover:bg-[#FAF9F7] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-8">
          <blockquote className="font-serif text-2xl sm:text-[1.75rem] lg:text-[2rem] font-medium leading-[1.55] text-[#141E2B] text-balance">
            “{pickText(verse.text, language)}”
          </blockquote>

          <p className="mt-4 text-sm md:text-[0.95rem] leading-[1.8] text-[#47505C]">
            {pickText(verse.text, secondaryLang)}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3DFD7]/80 pt-5">
            <div className="text-sm">
              <cite className="not-italic font-semibold text-[#1E3A5F]">
                — {pickText(verse.ref, language)}
              </cite>
              <span className="ml-2 text-xs text-[#58606B]">
                ({pickText(verse.ref, secondaryLang)})
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[#CFCAC0] bg-[#FAF9F7] px-3.5 py-1.5 text-xs font-medium text-[#141E2B] hover:border-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1E3A5F]" aria-hidden="true" />
                  <span>
                    {pickText({ te: 'కాపీ అయింది', kn: 'ನಕಲಿಸಲಾಗಿದೆ', en: 'Copied' }, language)}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#58606B]" aria-hidden="true" />
                  <span>
                    {pickText(
                      { te: 'వాక్యం కాపీ చేయండి', kn: 'ವಾಕ್ಯ ನಕಲಿಸಿ', en: 'Copy Verse' },
                      language
                    )}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
