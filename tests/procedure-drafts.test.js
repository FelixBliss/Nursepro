import test from 'node:test';
import assert from 'node:assert/strict';
import { procedureDrafts } from '../src/content/procedure-drafts.js';
import { validateProcedure } from '../src/content/schema.js';
import { governedProcedures } from '../src/content/registry.js';
import { videoResourceCandidates } from '../src/content/video-resources.js';

test('B-046 exists as an adult-focused practical procedure draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-046');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 5);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 5);
});

test('B-046 remains locked and is not marked clinically approved', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-046');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(item.review.reviewerRole, null);
  assert.equal(item.review.approvedAt, null);
});

test('B-046 preserves device-, medicine- and jurisdiction-specific boundaries', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-046');
  const text = [...item.equipment, ...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /manufacturer/);
  assert.match(text, /prescription/);
  assert.match(text, /oxygen/);
  assert.match(text, /hypercapnic/);
  assert.match(text, /do not mix/);
  assert.match(text, /do not.*generic flow|generic flow/);
  assert.ok(item.sources.some(source => source.id === 'bts-oxygen-guideline-adults-2017'));
  assert.ok(item.sources.some(source => source.id === 'msf-nebulizer-administration-video-2025'));
});

test('B-046 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-046');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-046 remains outside the learner-publishable procedure collection', () => {
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-046'), false);
});

test('B-046 maps to its existing screened external video candidate, not an approved feed item', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-046');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-046');
  assert.match(candidate.url, /^https:\/\//);
  assert.equal(candidate.embedUrl, undefined);
});

 
test('B-047 exists as an adult-focused practical incentive-spirometry draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-047');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 5);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 5);
});

test('B-047 remains locked and is not marked clinically approved', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-047');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(item.review.reviewerRole, null);
  assert.equal(item.review.approvedAt, null);
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-047'), false);
});

test('B-047 reflects mixed evidence and avoids universal incentive-spirometry schedules', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-047');
  const text = [...item.indications, ...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /not.*routine/);
  assert.match(text, /individualized/);
  assert.match(text, /early mobilization/);
  assert.match(text, /manufacturer/);
  assert.match(text, /do not.*universal|not.*universal/);
  assert.ok(item.sources.some(source => source.id === 'statpearls-incentive-spirometry-2026'));
  assert.ok(item.sources.some(source => source.id === 'aarc-nonpharmacologic-airway-clearance-guideline-2013'));
});

test('B-047 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-047');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-047 maps to an existing external video candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-047');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-047');
  assert.match(candidate.url, /^https:\/\//);
  assert.equal(candidate.embedUrl, undefined);
});

 
test('B-058 exists as an adult-focused practical peripheral IV site-assessment draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-058');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-058 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-058');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(item.review.reviewerRole, null);
  assert.equal(item.review.approvedAt, null);
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-058'), false);
});

test('B-058 separates assessment from flushing, removal and extravasation treatment', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-058');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not flush/);
  assert.match(text, /do not automatically remove/);
  assert.match(text, /vesicant/);
  assert.match(text, /aspiration and\/or antidote/);
  assert.match(text, /device-specific/);
  assert.match(text, /local policy/);
});

test('B-058 uses international evidence and does not universalize local scoring or intervals', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-058');
  const text = [...item.indications, ...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not use a single vip/);
  assert.match(text, /observation interval/);
  assert.ok(item.sources.some(source => source.id === 'who-pivc-guideline-2024'));
  assert.ok(item.sources.some(source => source.id === 'acsqhc-pivc-clinical-care-standard-2024'));
  assert.ok(item.sources.some(source => source.id === 'cdc-intravascular-catheter-infection-prevention-2024'));
});

test('B-058 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-058');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-058 maps to its existing external VIP video candidate pending full review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-058');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-058');
  assert.match(candidate.url, /^https:\/\//);
  assert.equal(candidate.embedUrl, undefined);
});
