import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CHURCH_INFO, pickText, type Language, type PrayerEntry } from '../data/churchData';
import { PrayerForm } from './PrayerForm';
import { SafeImage } from './SafeImage';

interface VisitSectionProps {
  language: Language;
  entries: PrayerEntry[];
  onAddEntry: (entry: PrayerEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export function VisitSection({
  language,
  entries,
  onAddEntry,
  onDeleteEntry,
}: VisitSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CHURCH_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="visit"
      className="scroll-mt-16 border-t border-[#E3DFD7] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#9A7B3E]">
            {pickText(
              { te: 'సందర్శన & సంప్రదింపు', kn: 'ಭೇಟಿ ಮತ್ತು ಸಂಪರ್ಕ', en: 'Visit & Contact' },
              language
            )}
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-[2.55rem] font-medium leading-[1.25] text-[#141E2B] text-balance">
            {pickText(
              {
                te: 'బెంగళూరులోని హుస్కూరులో మాతో కలిసి ప్రార్థించండి',
                kn: 'ಬೆಂಗಳೂರಿನ ಹುಸ್ಕೂರಿನಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಪ್ರಾರ್ಥಿಸಿ',
                en: 'Come Pray With Us in Huskur, Bengaluru',
              },
              language
            )}
          </h2>
        </div>

        {/* Balanced 2-Column Split */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Location, Map & Actions */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              {/* Embedded Map Preview with Twilight Exterior Backup Behind */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E3DFD7] bg-[#141E2B]">
                <SafeImage
                  src={CHURCH_INFO.images.exteriorTwilight}
                  alt="House of Prayer Church courtyard in Bengaluru at twilight"
                  className="absolute inset-0 h-full w-full object-cover opacity-50"
                />
                <iframe
                  title="House of Prayer Church location map in Huskur, Bengaluru"
                  src={CHURCH_INFO.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="relative z-10 h-full w-full border-0"
                />
              </div>

              {/* Clean Definition List */}
              <dl className="mt-8 divide-y divide-[#E3DFD7] border-t border-[#E3DFD7] text-sm">
                <div className="py-4 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-xs font-semibold text-[#58606B] shrink-0 sm:w-28">
                    {pickText({ te: 'చిరునామా', kn: 'ವಿಳಾಸ', en: 'Address' }, language)}
                  </dt>
                  <dd className="text-[#1E242B] sm:text-right">
                    <p>{CHURCH_INFO.addressLine1}</p>
                    <p>{CHURCH_INFO.addressLine2}</p>
                    <p className="mt-1 text-xs text-[#58606B]">
                      {pickText(CHURCH_INFO.landmark, language)}
                    </p>
                  </dd>
                </div>

                <div className="py-4 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-xs font-semibold text-[#58606B] shrink-0 sm:w-28">
                    {pickText({ te: 'సమయాలు', kn: 'ಸಮಯ', en: 'Hours' }, language)}
                  </dt>
                  <dd className="text-[#1E242B] sm:text-right">
                    <p>{pickText(CHURCH_INFO.hours, language)}</p>
                    <p className="mt-1 text-xs text-[#58606B]">
                      {pickText(CHURCH_INFO.sundayNote, language)}
                    </p>
                  </dd>
                </div>

                <div className="py-4 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-xs font-semibold text-[#58606B] shrink-0 sm:w-28">
                    {pickText({ te: 'ఫోన్', kn: 'ಫೋನ್', en: 'Phone' }, language)}
                  </dt>
                  <dd className="sm:text-right">
                    <a
                      href={CHURCH_INFO.phoneHref}
                      className="font-semibold text-[#1E3A5F] hover:underline tabular-nums"
                    >
                      {CHURCH_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={CHURCH_INFO.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1E3A5F] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#162B47] transition-colors whitespace-nowrap"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>
                  {pickText(
                    {
                      te: 'గూగుల్ మ్యాప్స్‌లో తెరవండి',
                      kn: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
                      en: 'Open in Google Maps',
                    },
                    language
                  )}
                </span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#CFCAC0] bg-[#FAF9F7] px-4 py-2.5 text-sm font-medium text-[#141E2B] hover:border-[#1E3A5F] transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#1E3A5F]" aria-hidden="true" />
                    <span>
                      {pickText(
                        { te: 'చిరునామా కాపీ అయింది', kn: 'ವಿಳಾಸ ನಕಲಿಸಲಾಗಿದೆ', en: 'Address Copied' },
                        language
                      )}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#58606B]" aria-hidden="true" />
                    <span>
                      {pickText(
                        { te: 'చిరునామా కాపీ', kn: 'ವಿಳಾಸ ನಕಲಿಸಿ', en: 'Copy Address' },
                        language
                      )}
                    </span>
                  </>
                )}
              </button>

              <a
                href={CHURCH_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#CFCAC0] bg-white px-4 py-2.5 text-sm font-medium text-[#141E2B] hover:border-[#1E3A5F] transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#58606B]" aria-hidden="true" />
                <span>{pickText({ te: 'కాల్ చేయండి', kn: 'ಕರೆ ಮಾಡಿ', en: 'Call Church' }, language)}</span>
              </a>
            </div>
          </div>

          {/* Right: Prayer Request & Visit Form */}
          <div
            id="prayer-form"
            className="rounded-lg border border-[#E3DFD7] bg-[#FAF9F7] p-7 md:p-9 lg:col-span-6"
          >
            <h3 className="font-serif text-2xl md:text-[1.75rem] font-medium text-[#141E2B]">
              {pickText(
                {
                  te: 'ప్రార్థన విన్నపాలు & సందర్శన సమాచారం',
                  kn: 'ಪ್ರಾರ್ಥನಾ ವಿನಂತಿಗಳು ಮತ್ತು ಭೇಟಿ ಮಾಹಿತಿ',
                  en: 'Prayer Requests & Visit Notes',
                },
                language
              )}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#58606B]">
              {pickText(
                {
                  te: 'మేము మీ కోసం ఎలా ప్రార్థించాలో లేదా ఈ ఆదివారం మీ కుటుంబాన్ని ఎలా ఆహ్వానించాలో మాకు తెలియజేయండి.',
                  kn: 'ನಾವು ನಿಮಗಾಗಿ ಹೇಗೆ ಪ್ರಾರ್ಥಿಸಬೇಕೆಂದು ಅಥವಾ ಈ ಭಾನುವಾರ ನಿಮ್ಮ ಕುಟುಂಬವನ್ನು ಹೇಗೆ ಸ್ವಾಗತಿಸಬೇಕೆಂದು ನಮಗೆ ತಿಳಿಸಿ.',
                  en: 'Let us know how our church can pray for you or welcome your family this Sunday.',
                },
                language
              )}
            </p>
            <div className="mt-6">
              <PrayerForm
                language={language}
                entries={entries}
                onAddEntry={onAddEntry}
                onDeleteEntry={onDeleteEntry}
                idPrefix="inline-prayer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
