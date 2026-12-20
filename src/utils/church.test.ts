import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPrayerEntry,
  countByCategory,
  filterMediaItems,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
  validatePrayerRequest,
} from './church';
import { MEDIA_ITEMS } from '../data/churchData';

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
