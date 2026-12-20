import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPrayerEntry,
  countByCategory,
  filterMediaItems,
  getDailyVerseIndex,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
  validatePrayerRequest,
} from './church';
import { MEDIA_ITEMS } from '../data/churchData';
import { DAILY_VERSES } from '../data/dailyVerses';

test('filterMediaItems returns all items for category all and empty query', () => {
  const result = filterMediaItems(MEDIA_ITEMS, 'all', '');
  assert.equal(result.length, MEDIA_ITEMS.length);
});

test('filterMediaItems filters by category accurately', () => {
  const streams = filterMediaItems(MEDIA_ITEMS, 'revival');
  assert.equal(streams.length, 3);
  assert.ok(streams.every((item) => item.category === 'revival'));
});

test('filterMediaItems matches Telugu, Kannada, and English queries', () => {
  assert.ok(filterMediaItems(MEDIA_ITEMS, 'all', 'ఉజ్జీవ').length >= 2);
  assert.ok(filterMediaItems(MEDIA_ITEMS, 'all', 'ಉಜ್ಜೀವನ').length >= 2);

  const fastingEn = filterMediaItems(MEDIA_ITEMS, 'all', 'FASTING');
  assert.equal(fastingEn.length, 1);
  assert.equal(fastingEn[0].youtubeId, 'kW2q006YANE');
});

test('all media items reference real local YouTube thumbnails', () => {
  for (const item of MEDIA_ITEMS) {
    assert.equal(item.image, `/src/assets/images/yt_${item.youtubeId}.jpg`);
  }
});

test('countByCategory tallies every category consistently', () => {
  const counts = countByCategory(MEDIA_ITEMS);
  assert.equal(counts.all, counts.sermons + counts.revival + counts.shorts);
  assert.equal(counts.sermons, 4);
  assert.equal(counts.revival, 3);
  assert.equal(counts.shorts, 5);
});

test('getYouTubeEmbedUrl and getYouTubeWatchUrl produce valid URLs', () => {
  assert.equal(
    getYouTubeEmbedUrl('7ATsUvWypz8'),
    'https://www.youtube-nocookie.com/embed/7ATsUvWypz8?rel=0'
  );
  assert.equal(
    getYouTubeWatchUrl('7ATsUvWypz8'),
    'https://www.youtube.com/watch?v=7ATsUvWypz8'
  );
});

test('validatePrayerRequest rejects empty name and short message in te, kn, and en', () => {
  const teErrors = validatePrayerRequest(
    { name: ' ', contact: '', kind: 'prayer', message: 'Help', isConfidential: true },
    'te'
  );
  assert.ok(teErrors.name?.includes('దయచేసి'));
  assert.ok(teErrors.message?.includes('దయచేసి'));

  const knErrors = validatePrayerRequest(
    { name: 'A', contact: '', kind: 'prayer', message: 'Short', isConfidential: true },
    'kn'
  );
  assert.ok(knErrors.name?.includes('ದಯವಿಟ್ಟು'));
  assert.ok(knErrors.message?.includes('ದಯವಿಟ್ಟು'));

  const enErrors = validatePrayerRequest(
    { name: '', contact: 'bad', kind: 'prayer', message: 'no', isConfidential: false },
    'en'
  );
  assert.ok(enErrors.name?.includes('Please'));
  assert.ok(enErrors.contact?.includes('valid'));
  assert.ok(enErrors.message?.includes('Please'));
});

test('buildPrayerEntry trims fields and stamps ISO date', () => {
  const fixedNow = new Date('2026-12-20T06:30:00.000Z');
  const entry = buildPrayerEntry(
    {
      name: '  Ravi Kumar  ',
      contact: ' +91 95021 44994 ',
      kind: 'testimony',
      message: '  Praise God for answered prayers for our family.  ',
      isConfidential: false,
    },
    fixedNow
  );
  assert.equal(entry.name, 'Ravi Kumar');
  assert.equal(entry.contact, '+91 95021 44994');
  assert.equal(entry.message, 'Praise God for answered prayers for our family.');
  assert.equal(entry.createdAt, '2026-12-20T06:30:00.000Z');
  assert.ok(entry.id.startsWith('pr_'));
});

test('getDailyVerseIndex is deterministic within a day and advances next day', () => {
  const morning = new Date(2026, 11, 19, 6, 0, 0);
  const evening = new Date(2026, 11, 19, 23, 59, 0);
  const nextDay = new Date(2026, 11, 20, 0, 5, 0);
  const total = DAILY_VERSES.length;

  const idxMorning = getDailyVerseIndex(morning, total);
  const idxEvening = getDailyVerseIndex(evening, total);
  const idxNext = getDailyVerseIndex(nextDay, total);

  assert.equal(idxMorning, idxEvening);
  assert.equal(idxNext, (idxMorning + 1) % total);
  assert.ok(idxMorning >= 0 && idxMorning < total);
});

test('all daily verses include non-empty Telugu, Kannada, English text and unique local artwork', () => {
  assert.ok(DAILY_VERSES.length >= 7);
  const images = new Set<string>();
  for (const verse of DAILY_VERSES) {
    assert.ok(verse.text.te.trim().length > 0);
    assert.ok(verse.text.kn.trim().length > 0);
    assert.ok(verse.text.en.trim().length > 0);
    assert.ok(verse.ref.te.trim().length > 0);
    assert.ok(verse.ref.kn.trim().length > 0);
    assert.ok(verse.ref.en.trim().length > 0);
    assert.ok(verse.image.startsWith('/src/assets/images/'));
    assert.ok(!images.has(verse.image), `Duplicate verse image: ${verse.image}`);
    images.add(verse.image);
  }
});
