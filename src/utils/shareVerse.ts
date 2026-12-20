import { CHURCH_INFO, pickText, type Language } from '../data/churchData';
import type { DailyVerse } from '../data/dailyVerses';

export function buildVerseShareText(verse: DailyVerse, language: Language): string {
  return `“${pickText(verse.text, language)}”\n— ${pickText(verse.ref, language)}\n\n${CHURCH_INFO.shortName} Church, Bengaluru · ${pickText(CHURCH_INFO.hours, language)}`;
}

export interface PlatformShareLink {
  id: 'whatsapp' | 'telegram' | 'facebook' | 'x';
  label: string;
  href: string;
}

export function getPlatformShareLinks(
  verse: DailyVerse,
  language: Language,
  pageUrl: string
): PlatformShareLink[] {
  const text = buildVerseShareText(verse, language);
  const encodedText = encodeURIComponent(text);
  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedCombined = encodeURIComponent(`${text}\n${pageUrl}`);

  return [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodedCombined}`,
    },
    {
      id: 'telegram',
      label: 'Telegram',
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
    },
    {
      id: 'x',
      label: 'X',
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
    },
  ];
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Unable to load verse image: ${src}`));
    img.src = src;
  });
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function getFontFamily(language: Language, kind: 'serif' | 'sans'): string {
  if (kind === 'serif') {
    if (language === 'te') return '"Noto Serif Telugu", "Noto Sans Telugu", Georgia, serif';
    if (language === 'kn') return '"Noto Serif Kannada", "Noto Sans Kannada", Georgia, serif';
    return '"Cormorant Garamond", Georgia, serif';
  }
  if (language === 'te') return '"Noto Sans Telugu", "Plus Jakarta Sans", sans-serif';
  if (language === 'kn') return '"Noto Sans Kannada", "Plus Jakarta Sans", sans-serif';
  return '"Plus Jakarta Sans", sans-serif';
}

/**
 * Renders a crisp 1080x1080 shareable PNG verse card combining the day's
 * custom artwork, sanctuary gradient, authentic typography, and church mark.
 */
export async function renderVerseCardBlob(
  verse: DailyVerse,
  language: Language,
  dateLabel: string
): Promise<Blob> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if webfont promise fails
    }
  }

  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  // 1. Background image with cover fit
  ctx.fillStyle = '#141E2B';
  ctx.fillRect(0, 0, size, size);

  try {
    const img = await loadImage(verse.image);
    const scale = Math.max(size / img.naturalWidth, size / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    ctx.drawImage(img, (size - drawW) / 2, (size - drawH) / 2, drawW, drawH);
  } catch {
    // Graceful navy fallback if image fails to decode
  }

  // 2. Reverent sanctuary gradient scrim for crisp legibility
  const gradient = ctx.createLinearGradient(0, 0, 0, size);
  gradient.addColorStop(0, 'rgba(12, 20, 30, 0.56)');
  gradient.addColorStop(0.42, 'rgba(12, 20, 30, 0.58)');
  gradient.addColorStop(0.75, 'rgba(12, 20, 30, 0.78)');
  gradient.addColorStop(1, 'rgba(10, 16, 24, 0.92)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  // 3. Subtle antique-brass inset hairline frame
  ctx.strokeStyle = 'rgba(216, 190, 134, 0.48)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, size - 96, size - 96);

  // 4. Header eyebrow: date + theme
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const headerFont = getFontFamily(language, 'sans');
  ctx.font = `600 24px ${headerFont}`;
  ctx.fillStyle = '#E5D4A8';
  ctx.fillText(
    `${dateLabel}  ·  ${pickText(verse.theme, language)}`,
    size / 2,
    132,
    size - 160
  );

  // Short decorative brass rule
  ctx.fillStyle = 'rgba(216, 190, 134, 0.65)';
  ctx.fillRect(size / 2 - 42, 168, 84, 2);

  // 5. Primary Scripture quote
  const primaryText = `“${pickText(verse.text, language)}”`;
  const primarySize = language === 'en' ? 54 : 44;
  const primaryLineHeight = language === 'en' ? 72 : 68;
  ctx.font = `500 ${primarySize}px ${getFontFamily(language, 'serif')}`;
  ctx.fillStyle = '#FFFFFF';
  const primaryLines = wrapTextLines(ctx, primaryText, size - 180, 6);

  // 6. Secondary bilingual quote line (Kannada for te; Telugu for kn/en)
  const secondaryLang: Language = language === 'te' ? 'kn' : 'te';
  const secondaryText = pickText(verse.text, secondaryLang);
  ctx.font = `400 25px ${getFontFamily(secondaryLang, 'sans')}`;
  const secondaryLines = wrapTextLines(ctx, secondaryText, size - 200, 3);

  const primaryBlockH = primaryLines.length * primaryLineHeight;
  const secondaryBlockH = secondaryLines.length * 40;
  const refBlockH = 56;
  const totalContentH = primaryBlockH + 34 + secondaryBlockH + 38 + refBlockH;
  let y = Math.max(240, (size - 80 - totalContentH) / 2 + 40);

  ctx.font = `500 ${primarySize}px ${getFontFamily(language, 'serif')}`;
  ctx.fillStyle = '#FFFFFF';
  for (const line of primaryLines) {
    ctx.fillText(line, size / 2, y);
    y += primaryLineHeight;
  }

  y += 28;
  ctx.font = `400 25px ${getFontFamily(secondaryLang, 'sans')}`;
  ctx.fillStyle = 'rgba(232, 236, 241, 0.88)';
  for (const line of secondaryLines) {
    ctx.fillText(line, size / 2, y);
    y += 40;
  }

  y += 32;
  ctx.font = `600 30px ${getFontFamily(language, 'sans')}`;
  ctx.fillStyle = '#E5D4A8';
  ctx.fillText(`— ${pickText(verse.ref, language)}`, size / 2, y);

  // 7. Bottom church branding bar
  ctx.strokeStyle = 'rgba(216, 190, 134, 0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(96, size - 134);
  ctx.lineTo(size - 96, size - 134);
  ctx.stroke();

  ctx.font = `600 28px "Cormorant Garamond", Georgia, serif`;
  ctx.fillStyle = '#F9F7F3';
  ctx.fillText('House of Prayer Church · Bengaluru', size / 2, size - 102);

  ctx.font = `400 20px "Plus Jakarta Sans", sans-serif`;
  ctx.fillStyle = 'rgba(210, 216, 224, 0.82)';
  ctx.fillText('Joshua Gospel Ministries · Sundays 11:00 AM – 1:00 PM', size / 2, size - 72);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to create PNG image blob'));
      },
      'image/png',
      0.95
    );
  });
}

export function downloadVerseBlob(blob: Blob, verseId: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `house-of-prayer-${verseId}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function shareVerseCardNative(
  blob: Blob,
  verse: DailyVerse,
  language: Language
): Promise<'shared' | 'unsupported' | 'cancelled'> {
  if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
    return 'unsupported';
  }

  const text = buildVerseShareText(verse, language);
  const title = `House of Prayer — ${pickText(verse.ref, language)}`;
  const file = new File([blob], `house-of-prayer-${verse.id}.png`, {
    type: 'image/png',
  });

  try {
    if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
      await navigator.share({ title, text, files: [file] });
      return 'shared';
    }
    await navigator.share({
      title,
      text,
      url: typeof window !== 'undefined' ? window.location.href : undefined,
    });
    return 'shared';
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return 'cancelled';
    }
    return 'unsupported';
  }
}
