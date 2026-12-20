import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { CHURCH_INFO, pickText, type Language, type MediaItem } from '../data/churchData';
import { getYouTubeEmbedUrl, getYouTubeWatchUrl } from '../utils/church';

interface WatchModalProps {
  item: MediaItem | null;
  language: Language;
  onClose: () => void;
}

export function WatchModal({ item, language, onClose }: WatchModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    closeButtonRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  const watchUrl = getYouTubeWatchUrl(item.youtubeId);
  const embedUrl = getYouTubeEmbedUrl(item.youtubeId);
  const secondaryLang: Language = language === 'te' ? 'kn' : 'te';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A111A]/85 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="watch-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-white/10 bg-[#141E2B] text-[#F4F2ED] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 md:px-6 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-xs text-[#D8BE86]">
              {pickText(item.typeLabel, language)}
              <span aria-hidden="true"> · </span>
              <span>{CHURCH_INFO.youtubeHandle}</span>
            </p>
            <h2
              id="watch-modal-title"
              className="mt-1 font-serif text-xl md:text-2xl font-medium text-white truncate"
            >
              {pickText(item.title, language)}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={pickText(
              { te: 'వీడియో ప్లేయర్ మూసివేయండి', kn: 'ವೀಡಿಯೊ ಪ್ಲೇಯರ್ ಮುಚ್ಚಿ', en: 'Close video player' },
              language
            )}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#C2C9D2] hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 16:9 YouTube Player */}
        <div className="relative aspect-video w-full bg-[#090F17]">
          <iframe
            src={embedUrl}
            title={pickText(item.title, language)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        {/* Description & External Fallback */}
        <div className="flex flex-col justify-between gap-4 px-5 py-5 md:flex-row md:items-center md:px-6">
          <div className="max-w-2xl">
            <p className="text-sm leading-relaxed text-[#D8DCE2]">
              {pickText(item.description, language)}
            </p>
            <p className="mt-1 text-xs text-[#A3ACB8]">
              {pickText(item.title, secondaryLang)}
            </p>
          </div>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#141E2B] hover:bg-[#EFECE6] transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              {pickText(
                { te: 'యూట్యూబ్‌లో చూడండి', kn: 'ಯೂಟ್ಯೂಬ್‌ನಲ್ಲಿ ವೀಕ್ಷಿಸಿ', en: 'Watch on YouTube' },
                language
              )}
            </span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
