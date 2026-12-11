import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateContentEligibility, filterEligibleContent } from '../src/content/eligibility.js';
import { getSubregionsForJurisdiction } from '../src/content/subregions.js';
import { facilityProfiles } from '../src/content/facility-profiles.js';

const now = new Date('2026-12-11T12:00:00.000Z');
const approved = {
  id: 'example',
  review: { status: 'approved', nextReviewAt: '2027-12-11' },
  availability: { status: 'approved', jurisdictions: ['US'], subregions: ['US-CA'] }
};

test('all currently unconfigured country profiles fail closed', () => {
  const result = evaluateContentEligibility(approved, { jurisdictionId: 'US', subregionId: 'US-CA', now });
  assert.equal(result.eligible, false);
  assert.ok(result.reasons.some(reason => reason.includes('not yet clinically configured')));
});

test('content cannot leak across jurisdictions even with approved clinical review', () => {
  const item = { ...approved, availability: { ...approved.availability, jurisdictions: ['CA'] } };
  const result = evaluateContentEligibility(item, { jurisdictionId: 'US', subregionId: 'US-CA', now });
  assert.equal(result.eligible, false);
  assert.ok(result.reasons.some(reason => reason.includes('not approved for the selected jurisdiction')));
});

test('subnational selection uses controlled IDs rather than free text', () => {
  assert.ok(getSubregionsForJurisdiction('GH').some(region => region.id === 'GH-AA'));
  const invalid = evaluateContentEligibility(approved, { jurisdictionId: 'US', subregionId: 'California', now });
  assert.equal(invalid.eligible, false);
  assert.ok(invalid.reasons.some(reason => reason.includes('free-text regions are not accepted')));
  const exact = evaluateContentEligibility(approved, { jurisdictionId: 'US', subregionId: 'US-CA', now });
  assert.equal(exact.reasons.some(reason => reason.includes('free-text regions are not accepted')), false);
});

test('subnational coverage and facility overlays are mandatory when declared', () => {
  const item = { ...approved, availability: { status: 'approved', jurisdictions: ['US'], subregions: ['US-NY'], facilityRequired: true, facilityIds: ['facility-a'] } };
  assert.equal(evaluateContentEligibility(item, { jurisdictionId: 'US', subregionId: 'US-CA', facilityId: 'facility-a', now }).eligible, false);
  const matching = evaluateContentEligibility(item, { jurisdictionId: 'US', subregionId: 'US-NY', facilityId: 'facility-a', now });
  assert.equal(matching.eligible, false);
  assert.ok(matching.reasons.some(reason => reason.includes('no facility registry is currently configured')));
  assert.deepEqual(facilityProfiles, []);
});

test('missing, expired or unapproved content is never eligible', () => {
  const expired = { ...approved, review: { status: 'approved', nextReviewAt: '2026-01-01' } };
  assert.equal(evaluateContentEligibility(expired, { jurisdictionId: 'US', subregionId: 'US-CA', now }).eligible, false);
  assert.equal(evaluateContentEligibility({ ...approved, review: { status: 'draft', nextReviewAt: '2027-12-11' } }, { jurisdictionId: 'US', subregionId: 'US-CA', now }).eligible, false);
  assert.deepEqual(filterEligibleContent([approved], { jurisdictionId: 'US', subregionId: 'US-CA', now }), []);
});
