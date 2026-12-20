import { useMemo, useState } from 'react';
import { ExternalLink, Play, Search, X } from 'lucide-react';
import {
  CHURCH_INFO,
  MEDIA_ITEMS,
  pickText,
  type Language,
  type MediaCategory,
  type MediaItem,
} from '../data/churchData';
import { countByCategory, filterMediaItems } from '../utils/church';
import { SafeImage } from './SafeImage';

interface MessagesSectionProps {
  language: Language;
  onSelectVideo: (item: MediaItem) => void;
}

export function MessagesSection({ language, onSelectVideo }: MessagesSectionProps) {
  const [category, setCategory] = useState<MediaCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => countByCategory(MEDIA_ITEMS), []);
  const filtered = useMemo(
    () => filterMediaItems(MEDIA_ITEMS, category, searchQuery),
    [category, searchQuery]
  );

  const tabs: Array<{ id: MediaCategory; label: string }> = [
    {
      id: 'all',
      label: pickText(
        { te: `అన్నీ (${counts.all})`, kn: `ಎಲ್ಲಾ (${counts.all})`, en: `All (${counts.all})` },
        language
      ),
    },
    {
      id: 'sermons',
      label: pickText(
        { te: `సందేశాలు (${counts.sermons})`, kn: `ಸಂದೇಶಗಳು (${counts.sermons})`, en: `Sermons (${counts.sermons})` },
        language
      ),
    },
    {
      id: 'revival',
      label: pickText(
        {
          te: `ప్రత్యక్ష & ఉజ్జీవ (${counts.revival})`,
          kn: `ನೇರಪ್ರಸಾರ & ಉಜ್ಜೀವನ (${counts.revival})`,
          en: `Live & Revival (${counts.revival})`,
        },
        language
      ),
    },
    {
      id: 'shorts',
      label: pickText(
        { te: `షార్ట్స్ (${counts.shorts})`, kn: `ಶಾರ್ಟ್ಸ್ (${counts.shorts})`, en: `Shorts (${counts.shorts})` },
        language
      ),
    },
  ];

  const showFeaturedLayout = category === 'all' && !searchQuery.trim() && filtered.length > 0;
  const featuredItem = showFeaturedLayout ? filtered[0] : null;
  const gridItems = showFeaturedLayout ? filtered.slice(1) : filtered;
  const secondaryLang: Language = language === 'te' ? 'kn' : 'te';

  return (
    <section id="messages" className="scroll-mt-16 bg-[#FAF9F7]">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#9A7B3E]">
              {pickText(
                { te: 'యూట్యూబ్ పరిచర్య', kn: 'ಯೂಟ್ಯೂಬ್ ಸೇವೆ', en: 'YouTube Ministry' },
                language
              )}
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-[2.55rem] font-medium leading-[1.25] text-[#141E2B] text-balance">
              {pickText(
                {
                  te: 'వాక్య సందేశాలు, ఉజ్జీవ సభలు & ఆత్మీయ షార్ట్స్',
                  kn: 'ವಾಕ್ಯ ಸಂದೇಶಗಳು, ಉಜ್ಜೀವನ ಸಭೆಗಳು ಮತ್ತು ಆತ್ಮೀಯ ಶಾರ್ಟ್ಸ್',
                  en: 'Sermons, Revival Meetings & Devotional Shorts',
                },
                language
              )}
            </h2>
          </div>

          <a
            href={CHURCH_INFO.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#CFCAC0] bg-white px-4 py-2 text-sm font-medium text-[#141E2B] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>
              {pickText(
                { te: 'యూట్యూబ్ ఛానెల్ చూడండి', kn: 'ಯೂಟ್ಯೂಬ್ ಚಾನೆಲ್ ನೋಡಿ', en: 'Visit YouTube Channel' },
                language
              )}
            </span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Filter Bar & Search */}
        <div className="mt-10 flex flex-col gap-4 border-b border-[#E3DFD7] pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={pickText(
              {
                te: 'వర్గాల వారీగా సందేశాలను ఫిల్టర్ చేయండి',
                kn: 'ವರ್ಗಗಳ ಪ್ರಕಾರ ಸಂದೇಶಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ',
                en: 'Filter messages by category',
              },
              language
            )}
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EFECE6] p-1"
          >
            {tabs.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#141E2B] shadow-xs'
                      : 'text-[#58606B] hover:text-[#141E2B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="message-search" className="sr-only">
              {pickText(
                { te: 'సందేశాలను వెతకండి', kn: 'ಸಂದೇಶಗಳನ್ನು ಹುಡುಕಿ', en: 'Search messages' },
                language
              )}
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#58606B]"
              aria-hidden="true"
            />
            <input
              id="message-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={pickText(
                { te: 'శీర్షికలు వెతకండి...', kn: 'ಶೀರ್ಷಿಕೆಗಳನ್ನು ಹುಡುಕಿ...', en: 'Search titles...' },
                language
              )}
              className="h-[42px] w-full rounded-md border border-[#D8D3C9] bg-white pl-9 pr-9 text-sm text-[#1E242B] placeholder:text-[#767D87] focus:border-[#1E3A5F] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={pickText(
                  { te: 'శోధనను క్లియర్ చేయండి', kn: 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ', en: 'Clear search' },
                  language
                )}
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-[#58606B] hover:bg-[#EFECE6] hover:text-[#141E2B] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-lg border border-[#E3DFD7] bg-white px-6 py-16 text-center">
            <p className="font-serif text-2xl text-[#141E2B]">
              {pickText(
                {
                  te: 'మీ శోధనకు సరిపోయే సందేశాలు లేవు.',
                  kn: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಸಂದೇಶಗಳಿಲ್ಲ.',
                  en: 'No messages match your search.',
                },
                language
              )}
            </p>
            <p className="mt-2 text-sm text-[#58606B]">
              {pickText(
                {
                  te: 'శోధనను క్లియర్ చేసి అన్ని సందేశాలను చూడటానికి ప్రయత్నించండి.',
                  kn: 'ಹುಡುಕಾಟವನ್ನು ತೆರವುಗೊಳಿಸಿ ಎಲ್ಲಾ ಸಂದೇಶಗಳನ್ನು ನೋಡಲು ಪ್ರಯತ್ನಿಸಿ.',
                  en: 'Clear your search to browse all archived messages and shorts.',
                },
                language
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#1E3A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#162B47] transition-colors cursor-pointer"
            >
              {pickText(
                { te: 'ఫిల్టర్ రీసెట్ చేయండి', kn: 'ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ', en: 'Reset Filters' },
                language
              )}
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Lead Featured Message */}
            {featuredItem && (
              <article className="grid grid-cols-1 items-center overflow-hidden rounded-lg border border-[#E3DFD7] bg-white lg:grid-cols-12">
                <button
                  type="button"
                  onClick={() => onSelectVideo(featuredItem)}
                  className="group relative aspect-video w-full overflow-hidden bg-[#061826] text-left lg:col-span-7 cursor-pointer"
                  aria-label={pickText(featuredItem.title, language)}
                >
                  <SafeImage
                    src={featuredItem.image}
                    alt={featuredItem.imageAlt}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#0D1520]/5 transition-colors duration-200 group-hover:bg-[#0D1520]/20"
                  />
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#141E2B]/80 text-white shadow-lg backdrop-blur-[2px] transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#141E2B]/90">
                    <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="flex flex-col justify-between p-7 md:p-9 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#58606B]">
                      <span className="font-semibold text-[#9A7B3E]">
                        {pickText(featuredItem.durationLabel, language)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pickText(featuredItem.typeLabel, language)}</span>
                      {featuredItem.scriptureRef && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{pickText(featuredItem.scriptureRef, language)}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-4 font-serif text-2xl md:text-3xl font-medium leading-[1.3] text-[#141E2B]">
                      {pickText(featuredItem.title, language)}
                    </h3>
                    <p className="mt-2 text-sm text-[#58606B]">
                      {pickText(featuredItem.title, secondaryLang)}
                    </p>

                    <p className="mt-5 text-sm md:text-[0.95rem] leading-relaxed text-[#3B424C]">
                      {pickText(featuredItem.description, language)}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#E3DFD7] pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectVideo(featuredItem)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1E3A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#162B47] transition-colors cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>
                        {pickText({ te: 'ఇప్పుడు చూడండి', kn: 'ಈಗ ವೀಕ್ಷಿಸಿ', en: 'Watch Now' }, language)}
                      </span>
                    </button>
                    <span className="text-xs text-[#58606B]">
                      {CHURCH_INFO.youtubeHandle}
                    </span>
                  </div>
                </div>
              </article>
            )}

            {/* Message Cards Grid */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {gridItems.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between border-b border-[#E3DFD7] pb-6"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectVideo(item)}
                      aria-label={pickText(item.title, language)}
                      className="relative aspect-video w-full overflow-hidden rounded-md border border-[#E3DFD7]/80 bg-[#0E1722] text-left cursor-pointer block"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                          item.imageFit === 'contain'
                            ? 'object-contain bg-[#0E1722]'
                            : 'object-cover object-center'
                        }`}
                      />
                      <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-[#141E2B]/80 text-white shadow-md backdrop-blur-[2px] transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#141E2B]/90">
                        <Play className="h-3.5 w-3.5 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </button>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#58606B]">
                      <span className="font-medium text-[#1E3A5F]">
                        {pickText(item.typeLabel, language)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pickText(item.durationLabel, language)}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-lg md:text-[1.25rem] font-medium leading-snug text-[#141E2B]">
                      <button
                        type="button"
                        onClick={() => onSelectVideo(item)}
                        className="text-left hover:text-[#1E3A5F] transition-colors cursor-pointer"
                      >
                        {pickText(item.title, language)}
                      </button>
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#58606B]">
                      {pickText(item.description, language)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectVideo(item)}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
                  >
                    <span>
                      {pickText({ te: 'సందేశం చూడండి', kn: 'ಸಂದೇಶ ವೀಕ್ಷಿಸಿ', en: 'Watch Message' }, language)}
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
