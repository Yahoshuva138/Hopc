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

test('filterMediaItems matches English and Telugu queries case-insensitively', () => {
  const fasting = filterMediaItems(MEDIA_ITEMS, 'all', 'FASTING');
  assert.equal(fasting.length, 1);
  assert.equal(fasting[0].youtubeId, 'kW2q006YANE');

  const telugu = filterMediaItems(MEDIA_ITEMS, 'all', 'ఉజ్జీవ');
  assert.ok(telugu.length >= 2);
});

test('filterMediaItems returns empty list when query has no match', () => {
  const result = filterMediaItems(MEDIA_ITEMS, 'sermons', 'nonexistent-keyword-xyz');
  assert.equal(result.length, 0);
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
    getYouTubeEmbedUrl('ViFrD4aJMGE'),
    'https://www.youtube-nocookie.com/embed/ViFrD4aJMGE?rel=0'
  );
  assert.equal(
    getYouTubeWatchUrl('ViFrD4aJMGE'),
    'https://www.youtube.com/watch?v=ViFrD4aJMGE'
  );
});

test('validatePrayerRequest rejects empty name and short message', () => {
  const errors = validatePrayerRequest({
    name: ' ',
    contact: '',
    kind: 'prayer',
    message: 'Help',
    isConfidential: true,
  });
  assert.ok(errors.name);
  assert.ok(errors.message);
  assert.equal(errors.contact, undefined);
});

test('validatePrayerRequest validates optional contact phone or email format', () => {
  const bad = validatePrayerRequest({
    name: 'Anil Kumar',
    contact: 'abc-not-valid',
    kind: 'visit',
    message: 'We would love to visit this Sunday morning.',
    isConfidential: false,
  });
  assert.ok(bad.contact);

  const okEmail = validatePrayerRequest({
    name: 'Anil Kumar',
    contact: 'anil@example.com',
    kind: 'visit',
    message: 'We would love to visit this Sunday morning.',
    isConfidential: false,
  });
  assert.deepEqual(okEmail, {});

  const okPhone = validatePrayerRequest({
    name: 'Priya',
    contact: '+91 95021 44994',
    kind: 'prayer',
    message: 'Please pray for my mother’s swift recovery.',
    isConfidential: true,
  });
  assert.deepEqual(okPhone, {});
});

test('buildPrayerEntry trims fields and stamps ISO date', () => {
  const fixedNow = new Date('2026-12-20T06:30:00.000Z');
  const entry = buildPrayerEntry(
    {
      name: '  Swetha  ',
      contact: ' +91 95021 44994 ',
      kind: 'testimony',
      message: '  Praise God for answered prayers for our family.  ',
      isConfidential: false,
    },
    fixedNow
  );
  assert.equal(entry.name, 'Swetha');
  assert.equal(entry.contact, '+91 95021 44994');
  assert.equal(entry.message, 'Praise God for answered prayers for our family.');
  assert.equal(entry.createdAt, '2026-12-20T06:30:00.000Z');
  assert.ok(entry.id.startsWith('pr_'));
});
