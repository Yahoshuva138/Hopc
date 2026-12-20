import { useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Share2,
  X,
} from 'lucide-react';
import { CHURCH_INFO, pickText, type Language } from '../data/churchData';
import { DAILY_VERSES } from '../data/dailyVerses';
import { formatVerseDate, getDailyVerseIndex } from '../utils/church';
import {
  buildVerseShareText,
  downloadVerseBlob,
  getPlatformShareLinks,
  renderVerseCardBlob,
  shareVerseCardNative,
} from '../utils/shareVerse';
import { SafeImage } from './SafeImage';

interface DailyVerseSectionProps {
  language: Language;
}

export function DailyVerseSection({ language }: DailyVerseSectionProps) {
  const [dayOffset, setDayOffset] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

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

  const pageUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}#daily-verse` : '';

  const shareLinks = useMemo(
    () => getPlatformShareLinks(verse, language, pageUrl),
    [verse, language, pageUrl]
  );

  const showNotice = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback((curr) => (curr === msg ? null : curr)), 2800);
  };

  const handleCopy = async () => {
    const text = buildVerseShareText(verse, language);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showNotice(
        pickText(
          { te: 'వాక్యం కాపీ చేయబడింది.', kn: 'ವಾಕ್ಯ ನಕಲಿಸಲಾಗಿದೆ.', en: 'Verse copied to clipboard.' },
          language
        )
      );
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = async () => {
    if (isBusy) return;
    setIsBusy(true);
    try {
      const blob = await renderVerseCardBlob(verse, language, dateLabel);
      downloadVerseBlob(blob, verse.id);
      showNotice(
        pickText(
          {
            te: 'వాక్య చిత్రం డౌన్‌లోడ్ చేయబడింది. ఇప్పుడు ఎక్కడైనా షేర్ చేయవచ్చు.',
            kn: 'ವಾಕ್ಯ ಚಿತ್ರವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಲಾಗಿದೆ. ಈಗ ಎಲ್ಲಿ ಬೇಕಾದರೂ ಹಂಚಿಕೊಳ್ಳಬಹುದು.',
            en: 'Verse image saved. Ready to share on WhatsApp, Instagram, or anywhere.',
          },
          language
        )
      );
    } catch {
      showNotice(
        pickText(
          {
            te: 'చిత్రం రూపొందించలేకపోయాము. మరల ప్రయత్నించండి.',
            kn: 'ಚಿತ್ರವನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
            en: 'Could not generate image. Please try again.',
          },
          language
        )
      );
    } finally {
      setIsBusy(false);
    }
  };

  const handleShare = async () => {
    if (isBusy) return;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      setIsBusy(true);
      try {
        const blob = await renderVerseCardBlob(verse, language, dateLabel);
        const result = await shareVerseCardNative(blob, verse, language);
        if (result === 'unsupported') {
          setShareMenuOpen((prev) => !prev);
        } else if (result === 'shared') {
          showNotice(
            pickText(
              { te: 'షేర్ చేయడానికి సిద్ధమైంది.', kn: 'ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ.', en: 'Verse card shared.' },
              language
            )
          );
        }
      } catch {
        setShareMenuOpen(true);
      } finally {
        setIsBusy(false);
      }
      return;
    }

    setShareMenuOpen((prev) => !prev);
  };

  return (
    <section
      id="daily-verse"
      aria-labelledby="daily-verse-heading"
      className="scroll-mt-16 border-t border-[#E3DFD7] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Square Custom Daily Verse Image Card Preview */}
          <div className="mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#141E2B] shadow-md">
              <SafeImage
                src={verse.image}
                alt={verse.imageAlt}
                className="absolute inset-0 h-full w-full object-cover object-center transition-all duration-300"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#0C141E]/55 via-[#0C141E]/58 to-[#0A1018]/92"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-[#D8BE86]/45"
              />

              <div className="relative z-10 flex h-full flex-col items-center justify-between px-8 py-9 text-center text-white sm:px-10 sm:py-11">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#E5D4A8]">
                    {dateLabel}
                    <span aria-hidden="true"> · </span>
                    {pickText(verse.theme, language)}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-3 h-px w-10 bg-[#D8BE86]/70"
                  />
                </div>

                <div className="my-auto py-3">
                  <p className="font-serif text-xl sm:text-[1.45rem] font-medium leading-[1.5] text-white text-balance">
                    “{pickText(verse.text, language)}”
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#E3E7EC]/90 line-clamp-3">
                    {pickText(verse.text, secondaryLang)}
                  </p>
                  <p className="mt-4 text-xs font-semibold tracking-wide text-[#E5D4A8]">
                    — {pickText(verse.ref, language)}
                  </p>
                </div>

                <div className="w-full border-t border-[#D8BE86]/30 pt-3">
                  <p className="font-serif text-sm font-medium text-[#F9F7F3]">
                    {CHURCH_INFO.shortName} Church · Bengaluru
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Editorial Details, Day Switcher & Share Controls */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3DFD7] pb-5">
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

              <div className="flex items-center gap-1.5">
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
                  onClick={() => {
                    setDayOffset((prev) => prev - 1);
                    setShareMenuOpen(false);
                  }}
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
                  onClick={() => {
                    setDayOffset((prev) => prev + 1);
                    setShareMenuOpen(false);
                  }}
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

            <blockquote className="mt-7 font-serif text-2xl sm:text-[1.85rem] lg:text-[2.1rem] font-medium leading-[1.45] text-[#141E2B] text-balance">
              “{pickText(verse.text, language)}”
            </blockquote>

            <p className="mt-4 max-w-prose text-sm md:text-base leading-[1.8] text-[#47505C]">
              {pickText(verse.text, secondaryLang)}
            </p>

            <p className="mt-4 text-sm">
              <cite className="not-italic font-semibold text-[#1E3A5F]">
                — {pickText(verse.ref, language)}
              </cite>
              <span className="ml-2 text-xs text-[#58606B]">
                ({pickText(verse.ref, secondaryLang)})
              </span>
            </p>

            {/* Primary Share & Download Controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E3DFD7] pt-6">
              <button
                type="button"
                disabled={isBusy}
                aria-expanded={shareMenuOpen}
                onClick={handleShare}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#1E3A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#162B47] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>
                  {pickText(
                    { te: 'షేర్ చేయండి', kn: 'ಹಂಚಿಕೊಳ್ಳಿ', en: 'Share Verse' },
                    language
                  )}
                </span>
              </button>

              <button
                type="button"
                disabled={isBusy}
                onClick={handleDownload}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#CFCAC0] bg-[#FAF9F7] px-4 py-2 text-sm font-medium text-[#141E2B] hover:border-[#1E3A5F] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="h-4 w-4 text-[#58606B]" aria-hidden="true" />
                <span>
                  {pickText(
                    { te: 'చిత్రం డౌన్‌లోడ్', kn: 'ಚಿತ್ರ ಡೌನ್‌ಲೋಡ್', en: 'Download Image' },
                    language
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#CFCAC0] bg-white px-4 py-2 text-sm font-medium text-[#141E2B] hover:border-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#1E3A5F]" aria-hidden="true" />
                    <span>
                      {pickText({ te: 'కాపీ అయింది', kn: 'ನಕಲಿಸಲಾಗಿದೆ', en: 'Copied' }, language)}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#58606B]" aria-hidden="true" />
                    <span>
                      {pickText({ te: 'వాక్యం కాపీ', kn: 'ವಾಕ್ಯ ನಕಲಿಸಿ', en: 'Copy Text' }, language)}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Platform Share Bar (clean inline drawer for desktop / fallback) */}
            {shareMenuOpen && (
              <div
                data-testid="verse-share-panel"
                className="mt-4 rounded-lg border border-[#E3DFD7] bg-[#FAF9F7] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#3B424C]">
                    {pickText(
                      {
                        te: 'ఏ ప్లాట్‌ఫారమ్‌లోనైనా షేర్ చేయండి',
                        kn: 'ಯಾವುದೇ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
                        en: 'Share to any platform',
                      },
                      language
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShareMenuOpen(false)}
                    aria-label={pickText(
                      { te: 'మూసివేయండి', kn: 'ಮುಚ್ಚಿ', en: 'Close share options' },
                      language
                    )}
                    className="rounded p-1 text-[#58606B] hover:bg-[#EFECE6] hover:text-[#141E2B] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {shareLinks.map((platform) => (
                    <a
                      key={platform.id}
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center justify-center rounded-md border border-[#D8D3C9] bg-white px-3.5 py-1.5 text-xs font-medium text-[#141E2B] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors whitespace-nowrap"
                    >
                      {platform.label}
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex min-h-[38px] items-center justify-center rounded-md border border-[#D8D3C9] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1E3A5F] hover:border-[#1E3A5F] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {pickText(
                      {
                        te: 'Instagram / Status కోసం PNG సేవ్',
                        kn: 'Instagram / Status ಗಾಗಿ PNG ಉಳಿಸಿ',
                        en: 'Save PNG for Instagram / Status',
                      },
                      language
                    )}
                  </button>
                </div>
              </div>
            )}

            {feedback && (
              <p
                role="status"
                className="mt-3 text-xs font-medium text-[#1E3A5F]"
              >
                {feedback}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
