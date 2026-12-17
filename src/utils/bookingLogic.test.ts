import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateNights,
  calculateReservationQuote,
  formatBookingReference,
  resolveExperienceFilter,
  validateReservation,
  wrapIndex,
} from './bookingLogic';

test('calculateNights returns positive day count or 0 for invalid ranges', () => {
  assert.equal(calculateNights('2026-12-20', '2026-12-23'), 3);
  assert.equal(calculateNights('2026-12-23', '2026-12-20'), 0);
  assert.equal(calculateNights('2026-12-20', '2026-12-20'), 0);
});

test('validateReservation flags missing name, invalid email, and inverted dates', () => {
  const invalid = validateReservation({
    fullName: '',
    email: 'not-an-email',
    arrivalDate: '2026-12-24',
    departureDate: '2026-12-20',
    hutId: 'kamatha-stilt',
    adults: 2,
    children: 0,
    hutsCount: 1,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.departureDate);

  const valid = validateReservation({
    fullName: 'Kavinda Perera',
    email: 'kavinda@example.com',
    arrivalDate: '2099-12-20',
    departureDate: '2099-12-23',
    hutId: 'wattle-daub-villa',
    adults: 2,
    children: 1,
    hutsCount: 1,
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('calculateReservationQuote computes nights, subtotal, 5% village conservation fee, and total', () => {
  const quote = calculateReservationQuote({
    fullName: 'Achini Silva',
    email: 'achini@example.com',
    arrivalDate: '2026-12-20',
    departureDate: '2026-12-23',
    hutId: 'kamatha-stilt',
    adults: 2,
    children: 0,
    hutsCount: 2,
  });
  assert.equal(quote.nights, 3);
  assert.equal(quote.nightlyRateUsd, 245);
  assert.equal(quote.subtotalUsd, 1470);
  assert.equal(quote.villageConservationFeeUsd, 74);
  assert.equal(quote.totalUsd, 1544);
});

test('wrapIndex handles negative and overflowing carousel indices cleanly', () => {
  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(5, 5), 0);
  assert.equal(wrapIndex(2, 5), 2);
});

test('formatBookingReference produces deterministic reference codes', () => {
  assert.equal(formatBookingReference('Nimali Fernando', '2026-12-20'), 'GOP-NIM-1220');
});

test('navigation section resolvers map dropdown sections to exact UI filters', () => {
  assert.equal(resolveExperienceFilter('activities'), 'Activities');
  assert.equal(resolveExperienceFilter('excursions'), 'Excursions');
  assert.equal(resolveExperienceFilter('nature'), 'Nature');
  assert.equal(resolveExperienceFilter('local-experiences'), 'Local Experiences');
});

test('past arrival dates cannot be submitted even with a valid date range', () => {
  const result = validateReservation({
    fullName: 'Test Guest', email: 'guest@example.com',
    arrivalDate: '2000-01-01', departureDate: '2000-01-03',
    hutId: 'kamatha-stilt', adults: 2, children: 0, hutsCount: 1,
  });
  assert.ok(result.errors.arrivalDate);
});

test('guest capacity scales with the selected hut and number of huts', () => {
  const stay = {
    fullName: 'Test Guest', email: 'guest@example.com',
    arrivalDate: '2099-01-01', departureDate: '2099-01-03',
    hutId: 'kamatha-stilt', adults: 2, children: 1, hutsCount: 1,
  };
  assert.ok(validateReservation(stay).errors.hutsCount);
  assert.equal(validateReservation({ ...stay, hutsCount: 2 }).valid, true);
  assert.equal(validateReservation({ ...stay, hutId: 'wattle-daub-villa' }).valid, true);
});
