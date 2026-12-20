import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone, Star } from 'lucide-react';
import { CHURCH_INFO, type Language, type PrayerEntry } from '../data/churchData';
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
  const isEn = language === 'en';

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
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E]">
            {isEn ? 'Visit & Connect' : 'సందర్శన & సంప్రదింపు'}
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[#141E2B] text-balance">
            {isEn
              ? 'Come Pray With Us in Huskur, Bengaluru'
              : 'బెంగళూరులోని హుస్కూరులో మాతో కలిసి ప్రార్థించండి'}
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
                    {isEn ? 'Address' : 'చిరునామా'}
                  </dt>
                  <dd className="text-[#1E242B] sm:text-right">
                    <p>{CHURCH_INFO.addressLine1}</p>
                    <p>{CHURCH_INFO.addressLine2}</p>
                    <p className="mt-1 text-xs text-[#58606B]">
                      {isEn ? CHURCH_INFO.landmarkEn : CHURCH_INFO.landmarkTe}
                    </p>
                  </dd>
                </div>

                <div className="py-4 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-xs font-semibold text-[#58606B] shrink-0 sm:w-28">
                    {isEn ? 'Hours' : 'సమయాలు'}
                  </dt>
                  <dd className="text-[#1E242B] sm:text-right">
                    <p>{isEn ? CHURCH_INFO.hoursEn : CHURCH_INFO.hoursTe}</p>
                    <p className="mt-1 text-xs text-[#58606B]">
                      {isEn ? CHURCH_INFO.sundayNoteEn : CHURCH_INFO.sundayNoteTe}
                    </p>
                  </dd>
                </div>

                <div className="py-4 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-xs font-semibold text-[#58606B] shrink-0 sm:w-28">
                    {isEn ? 'Phone' : 'ఫోన్'}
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

                <div className="py-4 flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-6">
                  <dt className="text-xs font-semibold text-[#58606B] shrink-0 sm:w-28">
                    {isEn ? 'Plus Code' : 'ప్లస్ కోడ్'}
                  </dt>
                  <dd className="text-[#1E242B] sm:text-right tabular-nums">
                    {CHURCH_INFO.plusCode}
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
                <span>{isEn ? 'Open in Google Maps' : 'గూగుల్ మ్యాప్స్‌లో తెరవండి'}</span>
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
                    <span>{isEn ? 'Address Copied' : 'చిరునామా కాపీ అయింది'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#58606B]" aria-hidden="true" />
                    <span>{isEn ? 'Copy Address' : 'చిరునామా కాపీ'}</span>
                  </>
                )}
              </button>

              <a
                href={CHURCH_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#CFCAC0] bg-white px-4 py-2.5 text-sm font-medium text-[#141E2B] hover:border-[#1E3A5F] transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#58606B]" aria-hidden="true" />
                <span>{isEn ? 'Call Now' : 'కాల్ చేయండి'}</span>
              </a>
            </div>
          </div>

          {/* Right: Prayer Request & Visit Form */}
          <div
            id="prayer-form"
            className="rounded-lg border border-[#E3DFD7] bg-[#FAF9F7] p-7 md:p-9 lg:col-span-6"
          >
            <h3 className="font-serif text-2xl md:text-[1.85rem] font-medium text-[#141E2B]">
              {isEn ? 'Prayer Requests & Visit Notes' : 'ప్రార్థన విన్నపాలు & సందర్శన సమాచారం'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#58606B]">
              {isEn
                ? 'Let us know how we can pray for you or welcome your family this Sunday.'
                : 'మేము మీ కోసం ఎలా ప్రార్థించాలో లేదా ఈ ఆదివారం మీ కుటుంబాన్ని ఎలా ఆహ్వానించాలో మాకు తెలియజేయండి.'}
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

        {/* Google Maps Community Ratings Strip (Real Data Only) */}
        <div className="mt-16 border-t border-[#E3DFD7] pt-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-serif text-3xl font-semibold text-[#141E2B] tabular-nums">
                {CHURCH_INFO.googleRating}
              </span>
              <div>
                <div className="flex items-center gap-0.5 text-[#9A7B3E]" aria-label="5 out of 5 stars on Google Maps">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1 text-xs text-[#58606B]">
                  {isEn
                    ? `Rated 5.0 across ${CHURCH_INFO.googleReviewCount} Google Maps reviews`
                    : `గూగుల్ మ్యాప్స్‌లో ${CHURCH_INFO.googleReviewCount} సమీక్షలలో 5.0 రేటింగ్`}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#47505C]">
              {CHURCH_INFO.reviewers.map((rev) => (
                <span key={rev.name}>
                  <span className="font-semibold text-[#141E2B]">{rev.name}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[#58606B]">
                    {isEn ? rev.whenEn : rev.whenTe}
                  </span>
                </span>
              ))}
            </div>

            <a
              href={CHURCH_INFO.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap shrink-0 self-start md:self-auto"
            >
              {isEn ? 'View on Google Maps' : 'గూగుల్ మ్యాప్స్‌లో చూడండి'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
