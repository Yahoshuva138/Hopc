import type { Language, MediaCategory, MediaItem, PrayerEntry, RequestKind } from '../data/churchData';

export const PRAYER_STORAGE_KEY = 'hopc_bengaluru_prayer_requests_v1';

export interface PrayerFormInput {
  name: string;
  contact: string;
  kind: RequestKind;
  message: string;
  isConfidential: boolean;
}

export interface ValidationErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export function filterMediaItems(
  items: readonly MediaItem[],
  category: MediaCategory,
  rawQuery = ''
): MediaItem[] {
  const query = rawQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!query) return true;
    const haystack = [
      item.title.te,
      item.title.kn,
      item.title.en,
      item.description.te,
      item.description.kn,
      item.description.en,
      item.typeLabel.te,
      item.typeLabel.kn,
      item.typeLabel.en,
      item.durationLabel.te,
      item.durationLabel.kn,
      item.durationLabel.en,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });
}

export function getYouTubeWatchUrl(videoId: string): string {
  const cleanId = encodeURIComponent(videoId.trim());
  return `https://www.youtube.com/watch?v=${cleanId}`;
}

export function getYouTubeEmbedUrl(videoId: string): string {
  const cleanId = encodeURIComponent(videoId.trim());
  return `https://www.youtube-nocookie.com/embed/${cleanId}?rel=0`;
}

export function validatePrayerRequest(
  input: PrayerFormInput,
  language: Language = 'te'
): ValidationErrors {
  const errors: ValidationErrors = {};
  const trimmedName = input.name.trim();
  const trimmedContact = input.contact.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name =
      language === 'te'
        ? 'దయచేసి మీ పేరు నమోదు చేయండి (కనీసం 2 అక్షరాలు).'
        : language === 'kn'
        ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 2 ಅಕ್ಷರಗಳು).'
        : 'Please enter your name (at least 2 characters).';
  }

  if (trimmedContact.length > 0) {
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/[^\d]/g, '');
    const looksLikePhone =
      digitsOnly.length >= 7 &&
      digitsOnly.length <= 15 &&
      /^[+\d\s\-()]+$/.test(trimmedContact);
    if (!looksLikeEmail && !looksLikePhone) {
      errors.contact =
        language === 'te'
          ? 'సరైన ఫోన్ నంబర్ లేదా ఇమెయిల్ ఇవ్వండి, లేదా ఖాళీగా వదిలివేయండి.'
          : language === 'kn'
          ? 'ಸರಿಯಾದ ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್ ನೀಡಿ, ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.'
          : 'Enter a valid phone number or email address, or leave this blank.';
    }
  }

  if (trimmedMessage.length < 10) {
    errors.message =
      language === 'te'
        ? 'దయచేసి కనీసం 10 అక్షరాల సందేశాన్ని వ్రాయండి.'
        : language === 'kn'
        ? 'ದಯವಿಟ್ಟು ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ.'
        : 'Please share a brief note (at least 10 characters).';
  } else if (trimmedMessage.length > 1000) {
    errors.message =
      language === 'te'
        ? 'దయచేసి మీ సందేశాన్ని 1,000 అక్షరాలలోపు ఉంచండి.'
        : language === 'kn'
        ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಂದೇಶವನ್ನು 1,000 ಅಕ್ಷರಗಳ ಒಳಗೆ ಇರಿಸಿ.'
        : 'Please keep your message under 1,000 characters.';
  }

  return errors;
}

export function buildPrayerEntry(input: PrayerFormInput, now: Date = new Date()): PrayerEntry {
  const randomSuffix = Math.random().toString(36).slice(2, 7);
  return {
    id: `pr_${now.getTime()}_${randomSuffix}`,
    name: input.name.trim(),
    contact: input.contact.trim(),
    kind: input.kind,
    message: input.message.trim(),
    isConfidential: input.isConfidential,
    createdAt: now.toISOString(),
  };
}

export function formatEntryDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function loadPrayerEntries(): PrayerEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PRAYER_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is PrayerEntry =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.message === 'string' &&
        typeof item.createdAt === 'string' &&
        (item.kind === 'prayer' || item.kind === 'visit' || item.kind === 'testimony')
    );
  } catch {
    return [];
  }
}

export function savePrayerEntries(entries: PrayerEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PRAYER_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function countByCategory(items: readonly MediaItem[]): Record<MediaCategory, number> {
  return items.reduce<Record<MediaCategory, number>>(
    (acc, item) => {
      acc.all += 1;
      acc[item.category] += 1;
      return acc;
    },
    { all: 0, sermons: 0, revival: 0, shorts: 0 }
  );
}

/**
 * Returns a deterministic index for the given local calendar day so every
 * visitor in the same time zone sees the same verse all day.
 */
export function getDailyVerseIndex(date: Date, total: number): number {
  if (total <= 0) return 0;
  const dayStamp = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  return ((dayStamp % total) + total) % total;
}

export function formatVerseDate(date: Date, language: Language): string {
  const locale = language === 'te' ? 'te-IN' : language === 'kn' ? 'kn-IN' : 'en-IN';
  try {
    return date.toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  } catch {
    return date.toDateString();
  }
}
