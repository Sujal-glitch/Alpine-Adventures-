import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CIRCUITS } from '../data/circuits';
import { TRAVELER_REVIEWS, TRUST_PILLARS } from '../data/reviews';
import {
  buildWhatsAppUrl,
  buildEstimatorQuoteMessage,
  buildPackageQuoteMessage,
  filterCircuitsByRegion,
  getEstimatorRecommendation,
  getRegionCounts,
  REGION_PERMIT_INFO,
  WHATSAPP_NUMBER,
} from './tripPlanner';

const BANNED_CLICHES = [
  'tapestry',
  'odyssey',
  'delve into',
  'embark on',
  'unforgettable symphony',
  'hidden gems',
];

test('catalog contains exactly 20 distinct circuits with 5 per region', () => {
  assert.equal(ALL_CIRCUITS.length, 20);
  const counts = getRegionCounts(ALL_CIRCUITS);
  assert.equal(counts.all, 20);
  assert.equal(counts.sikkim, 5);
  assert.equal(counts.meghalaya, 5);
  assert.equal(counts.bhutan, 5);
  assert.equal(counts.arunachal, 5);

  const uniqueIds = new Set(ALL_CIRCUITS.map((c) => c.id));
  assert.equal(uniqueIds.size, 20);
});

test('every circuit has complete day-by-day itinerary matching daysCount, 3 highlights, and zero prices or AI clichés', () => {
  for (const pkg of ALL_CIRCUITS) {
    assert.equal(
      pkg.days.length,
      pkg.daysCount,
      `${pkg.id} expected ${pkg.daysCount} itinerary days, got ${pkg.days.length}`,
    );
    assert.equal(pkg.daysCount, pkg.nights + 1, `${pkg.id} daysCount must equal nights + 1`);
    assert.equal(pkg.highlights.length, 3, `${pkg.id} must have 3 highlights`);
    assert.ok(pkg.inclusions.length >= 4, `${pkg.id} must list inclusions`);
    assert.ok(pkg.exclusions.length >= 3, `${pkg.id} must list exclusions`);

    pkg.days.forEach((day, idx) => {
      assert.equal(day.day, idx + 1, `${pkg.id} day index mismatch`);
      assert.ok(day.title.length > 5);
      assert.ok(day.driveDuration.length > 3);
      assert.ok(day.stops.length >= 2);
      assert.ok(day.overnight.length > 2);
    });

    const combinedText = [
      pkg.title,
      pkg.routeLine,
      pkg.permitRequirement,
      ...pkg.highlights,
      ...pkg.inclusions,
      ...pkg.exclusions,
      ...pkg.days.flatMap((d) => [d.title, d.notes, ...d.stops]),
    ]
      .join(' ')
      .toLowerCase();

    for (const phrase of BANNED_CLICHES) {
      assert.equal(
        combinedText.includes(phrase),
        false,
        `${pkg.id} contains banned phrase "${phrase}"`,
      );
    }

    assert.equal(
      /[₹$]\s*\d|\binr\s*\d/i.test(combinedText),
      false,
      `${pkg.id} must not hardcode package prices`,
    );
  }
});

test('filterCircuitsByRegion returns exact regional slices', () => {
  assert.equal(filterCircuitsByRegion(ALL_CIRCUITS, 'all').length, 20);
  assert.equal(filterCircuitsByRegion(ALL_CIRCUITS, 'sikkim').length, 5);
  assert.equal(filterCircuitsByRegion(ALL_CIRCUITS, 'meghalaya').length, 5);
  assert.equal(filterCircuitsByRegion(ALL_CIRCUITS, 'bhutan').length, 5);
  assert.equal(filterCircuitsByRegion(ALL_CIRCUITS, 'arunachal').length, 5);
  assert.ok(filterCircuitsByRegion(ALL_CIRCUITS, 'bhutan').every((c) => c.region === 'bhutan'));
});

test('WhatsApp URLs always target Alpine Adventures desk number with pre-encoded inquiry text', () => {
  const estMsg = buildEstimatorQuoteMessage('bhutan', '5N/6D', 'Family (4–6 Pax)');
  const estUrl = buildWhatsAppUrl(estMsg);
  assert.ok(estUrl.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.ok(decodeURIComponent(estUrl).includes('Alpine Adventures'));
  assert.ok(decodeURIComponent(estUrl).includes('Bhutan'));
  assert.ok(decodeURIComponent(estUrl).includes('5N/6D'));
  assert.ok(decodeURIComponent(estUrl).includes('Family (4–6 Pax)'));
  assert.equal(/sudip|chhetri/i.test(estMsg), false);

  const pkg = ALL_CIRCUITS[0];
  const pkgMsg = buildPackageQuoteMessage(pkg);
  const pkgUrl = buildWhatsAppUrl(pkgMsg);
  assert.ok(pkgUrl.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`));
  assert.ok(decodeURIComponent(pkgUrl).includes(pkg.title));
  assert.equal(/sudip|chhetri/i.test(pkgMsg), false);
});

test('estimator recommendation resolves hub, permit rule, vehicle guidance, and exact matches', () => {
  const rec = getEstimatorRecommendation('arunachal', '6N/7D', 'Group (7+ Pax)', ALL_CIRCUITS);
  assert.equal(rec.regionInfo.label, 'Arunachal Pradesh');
  assert.ok(rec.regionInfo.arrivalHub.includes('GAU'));
  assert.ok(rec.regionInfo.permitRule.includes('e-ILP'));
  assert.ok(rec.vehicleGuidance.includes('Tempo Traveller'));
  assert.equal(rec.exactDurationMatches, 1);

  assert.ok(REGION_PERMIT_INFO.sikkim.arrivalHub.includes('IXB'));
  assert.ok(REGION_PERMIT_INFO.meghalaya.arrivalHub.includes('GAU'));
  assert.ok(REGION_PERMIT_INFO.bhutan.permitRule.includes('SDF'));
});

test('reviews and trust pillars match brand-led ground truth with zero AI clichés', () => {
  assert.equal(TRAVELER_REVIEWS.length, 4);
  assert.equal(TRUST_PILLARS.length, 3);
  const reviewBlob = [
    ...TRAVELER_REVIEWS.map((r) => `${r.travelerName} ${r.quote}`),
    ...TRUST_PILLARS.map((p) => `${p.title} ${p.summary} ${p.detail}`),
  ]
    .join(' ')
    .toLowerCase();
  for (const phrase of BANNED_CLICHES) {
    assert.equal(reviewBlob.includes(phrase), false, `Content contains banned phrase "${phrase}"`);
  }
  assert.equal(/sudip|chhetri/i.test(reviewBlob), false, 'Content must be brand-led without Sudip Chhetri');
});
