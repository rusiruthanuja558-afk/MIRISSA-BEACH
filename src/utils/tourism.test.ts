import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterGalleryItems,
  stepLightboxIndex,
  getSeasonRating,
  validateInquiryForm,
  buildWhatsAppUrl,
  buildMailtoUrl,
  buildTelUrl,
  buildGoogleMapsUrl,
  getLandmarkById,
} from './tourism';

test('filterGalleryItems returns all items when category is all', () => {
  const items = [
    { id: '1', category: 'aerial' as const },
    { id: '2', category: 'landmarks' as const },
    { id: '3', category: 'marine' as const },
  ];
  assert.equal(filterGalleryItems(items, 'all').length, 3);
  assert.deepEqual(
    filterGalleryItems(items, 'landmarks').map((i) => i.id),
    ['2']
  );
  assert.equal(filterGalleryItems(items, 'harbour').length, 0);
});

test('stepLightboxIndex wraps smoothly in both directions', () => {
  assert.equal(stepLightboxIndex(0, -1, 6), 5);
  assert.equal(stepLightboxIndex(5, 1, 6), 0);
  assert.equal(stepLightboxIndex(2, 1, 6), 3);
  assert.equal(stepLightboxIndex(0, 1, 0), -1);
});

test('getSeasonRating maps south coast monsoon calendar accurately', () => {
  assert.equal(getSeasonRating(0), 'peak'); // January
  assert.equal(getSeasonRating(3), 'peak'); // April
  assert.equal(getSeasonRating(4), 'shoulder'); // May
  assert.equal(getSeasonRating(6), 'monsoon'); // July
  assert.equal(getSeasonRating(9), 'shoulder'); // October
  assert.equal(getSeasonRating(11), 'peak'); // December
});

test('validateInquiryForm catches missing fields and malformed email', () => {
  const empty = validateInquiryForm({ name: '', email: '', travelMonth: 'January', message: '' });
  assert.equal(empty.valid, false);
  assert.equal(empty.errors.name, 'required');
  assert.equal(empty.errors.email, 'required');
  assert.equal(empty.errors.message, 'required');

  const badEmail = validateInquiryForm({
    name: 'Amaya',
    email: 'not-an-email',
    travelMonth: 'January',
    message: 'Hello',
  });
  assert.equal(badEmail.valid, false);
  assert.equal(badEmail.errors.email, 'email');

  const ok = validateInquiryForm({
    name: 'Amaya',
    email: 'amaya@example.com',
    travelMonth: 'February',
    message: 'Visiting Mirissa in February.',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('contact URL builders format Sri Lankan numbers accurately', () => {
  assert.equal(buildWhatsAppUrl('0707380188'), 'https://wa.me/94707380188');
  assert.equal(
    buildWhatsAppUrl('0707380188', 'Hello Mirissa'),
    'https://wa.me/94707380188?text=Hello%20Mirissa'
  );
  assert.equal(buildTelUrl('0743267208'), 'tel:+94743267208');
  assert.ok(
    buildMailtoUrl('rusirucreatives@gmail.com', 'Trip', 'Hi').startsWith(
      'mailto:rusirucreatives@gmail.com?'
    )
  );
  assert.ok(buildGoogleMapsUrl(5.9483, 80.4716, 'Mirissa Beach').includes('5.9483'));
});

test('getLandmarkById returns matching landmark or falls back to first', () => {
  const list = [
    { id: 'beach', xPercent: 40, yPercent: 50, lat: 5.94, lng: 80.45 },
    { id: 'hill', xPercent: 70, yPercent: 45, lat: 5.94, lng: 80.46 },
  ];
  assert.equal(getLandmarkById(list, 'hill')?.id, 'hill');
  assert.equal(getLandmarkById(list, 'unknown')?.id, 'beach');
});
