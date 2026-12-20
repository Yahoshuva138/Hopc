import { useMemo, useState } from 'react';
import { ExternalLink, Play, Search, X } from 'lucide-react';
import {
  CHURCH_INFO,
  MEDIA_ITEMS,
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
  const isEn = language === 'en';

  const counts = useMemo(() => countByCategory(MEDIA_ITEMS), []);
  const filtered = useMemo(
    () => filterMediaItems(MEDIA_ITEMS, category, searchQuery),
    [category, searchQuery]
  );

  const tabs: Array<{ id: MediaCategory; label: string }> = [
    { id: 'all', label: isEn ? `All (${counts.all})` : `అన్నీ (${counts.all})` },
    { id: 'sermons', label: isEn ? `Sermons (${counts.sermons})` : `సందేశాలు (${counts.sermons})` },
    { id: 'revival', label: isEn ? `Live & Revival (${counts.revival})` : `ప్రత్యక్ష & ఉజ్జీవ (${counts.revival})` },
    { id: 'shorts', label: isEn ? `Shorts (${counts.shorts})` : `షార్ట్స్ (${counts.shorts})` },
  ];

  const showFeaturedLayout = category === 'all' && !searchQuery.trim() && filtered.length > 0;
  const featuredItem = showFeaturedLayout ? filtered[0] : null;
  const gridItems = showFeaturedLayout ? filtered.slice(1) : filtered;

  return (
    <section id="messages" className="scroll-mt-16 bg-[#FAF9F7]">
      <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8 md:py-24">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E]">
              {isEn ? 'YouTube Ministry Archive' : 'యూట్యూబ్ పరిచర్య భాండాగారం'}
            </p>
            <h2 className="mt-3 font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-medium leading-[1.15] text-[#141E2B] text-balance">
              {isEn
                ? 'Sermons, Revival Meetings & Daily Shorts'
                : 'వాక్య సందేశాలు, ఉజ్జీవ సభలు & ఆత్మీయ షార్ట్స్'}
            </h2>
          </div>

          <a
            href={CHURCH_INFO.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#CFCAC0] bg-white px-4 py-2 text-sm font-medium text-[#141E2B] hover:border-[#1E3A5F] hover:text-[#1E3A5F] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>{isEn ? 'Visit YouTube Channel' : 'యూట్యూబ్ ఛానెల్ చూడండి'}</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Filter Bar & Search */}
        <div className="mt-10 flex flex-col gap-4 border-b border-[#E3DFD7] pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label={isEn ? 'Filter messages by category' : 'వర్గాల వారీగా సందేశాలను ఫిల్టర్ చేయండి'}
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
              {isEn ? 'Search sermons and streams' : 'సందేశాలను వెతకండి'}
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
              placeholder={isEn ? 'Search titles or topics...' : 'శీర్షికలు వెతకండి...'}
              className="h-[42px] w-full rounded-md border border-[#D8D3C9] bg-white pl-9 pr-9 text-sm text-[#1E242B] placeholder:text-[#767D87] focus:border-[#1E3A5F] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={isEn ? 'Clear search' : 'శోధనను క్లియర్ చేయండి'}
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
              {isEn ? 'No messages matched your search.' : 'మీ శోధనకు సరిపోయే సందేశాలు లేవు.'}
            </p>
            <p className="mt-2 text-sm text-[#58606B]">
              {isEn
                ? 'Try clearing your search or viewing all recorded sermons, live streams, and shorts.'
                : 'శోధనను క్లియర్ చేసి అన్ని సందేశాలను చూడటానికి ప్రయత్నించండి.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setSearchQuery('');
              }}
              className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#1E3A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#162B47] transition-colors cursor-pointer"
            >
              {isEn ? 'Reset Filter' : 'ఫిల్టర్ రీసెట్ చేయండి'}
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Lead Featured Message */}
            {featuredItem && (
              <article className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-[#E3DFD7] bg-white lg:grid-cols-12">
                <button
                  type="button"
                  onClick={() => onSelectVideo(featuredItem)}
                  className="group relative min-h-[260px] overflow-hidden bg-[#141E2B] text-left lg:col-span-7 cursor-pointer"
                  aria-label={`Play ${featuredItem.titleEn}`}
                >
                  <SafeImage
                    src={featuredItem.image}
                    alt={featuredItem.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02] lg:absolute lg:inset-0"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D1520]/80 via-[#0D1520]/25 to-transparent"
                  />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#141E2B] shadow-md transition-transform duration-150 group-hover:scale-105">
                      <Play className="h-6 w-6 fill-current ml-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </button>

                <div className="flex flex-col justify-between p-8 md:p-10 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#58606B]">
                      <span className="font-semibold text-[#9A7B3E]">
                        {isEn ? 'Featured Recording' : 'ప్రధాన సందేశం'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{isEn ? featuredItem.typeLabelEn : featuredItem.typeLabelTe}</span>
                      {featuredItem.scriptureRef && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{featuredItem.scriptureRef}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-4 font-serif text-3xl font-medium leading-[1.2] text-[#141E2B]">
                      {isEn ? featuredItem.titleEn : featuredItem.titleTe}
                    </h3>
                    <p className="mt-2 text-sm text-[#58606B]">
                      {isEn ? featuredItem.titleTe : featuredItem.titleEn}
                    </p>

                    <p className="mt-5 text-sm md:text-[0.95rem] leading-relaxed text-[#3B424C]">
                      {isEn ? featuredItem.descriptionEn : featuredItem.descriptionTe}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#E3DFD7] pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectVideo(featuredItem)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1E3A5F] px-5 py-2 text-sm font-medium text-white hover:bg-[#162B47] transition-colors cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                      <span>{isEn ? 'Watch Now' : 'ఇప్పుడు చూడండి'}</span>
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
                      aria-label={`Play ${item.titleEn}`}
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-[#141E2B] text-left cursor-pointer block"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0D1520]/65 via-transparent to-transparent"
                      />
                      <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#141E2B] shadow-sm transition-transform duration-150 group-hover:scale-105">
                        <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                    </button>

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#58606B]">
                      <span className="font-medium text-[#1E3A5F]">
                        {isEn ? item.typeLabelEn : item.typeLabelTe}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.durationLabel}</span>
                      {item.viewsLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.viewsLabel}</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-serif text-xl md:text-[1.375rem] font-medium leading-snug text-[#141E2B]">
                      <button
                        type="button"
                        onClick={() => onSelectVideo(item)}
                        className="text-left hover:text-[#1E3A5F] transition-colors cursor-pointer"
                      >
                        {isEn ? item.titleEn : item.titleTe}
                      </button>
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#58606B]">
                      {isEn ? item.descriptionEn : item.descriptionTe}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectVideo(item)}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#1E3A5F] hover:underline cursor-pointer"
                  >
                    <span>{isEn ? 'Watch Message' : 'సందేశం చూడండి'}</span>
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
