import test from 'node:test';
import assert from 'node:assert/strict';
import { procedureDrafts } from '../src/content/procedure-drafts.js';
import { validateProcedure } from '../src/content/schema.js';
import { governedProcedures, sourceRegistry } from '../src/content/registry.js';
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
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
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
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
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
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-042 exists as an adult-focused inpatient falls-assessment draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-042');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-042 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-042');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-042'), false);
});

test('B-042 distinguishes immediate post-fall response from comprehensive falls assessment', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-042');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /post-fall/);
  assert.match(text, /do not move or mobilize/);
  assert.match(text, /do not use a numerical prediction score/);
  assert.match(text, /local pathway/);
  assert.ok(item.sources.some(source => source.id === 'nice-ng249-falls-guideline-2025'));
  assert.ok(item.sources.some(source => source.id === 'ontario-falls-quality-standard-2026'));
});

test('B-042 maps its video only to the post-fall subsection, not the full assessment', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-042');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-042');
  assert.match(item.videoStatus, /post_fall_candidate_only/);
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

test('B-043 exists as an adult-focused individualized falls-prevention plan draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-043');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 9);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-043 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-043');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-043'), false);
});

test('B-043 uses patient-centred individualized actions and avoids blanket restrictive interventions', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-043');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /patient/);
  assert.match(text, /individualized/);
  assert.match(text, /do not prescribe blanket bed rest/);
  assert.match(text, /bed rails/);
  assert.match(text, /do not independently change medicines/);
  assert.match(text, /communicate/);
  assert.ok(item.sources.some(source => source.id === 'ahrq-fall-tips-acute-care-toolkit'));
  assert.ok(item.sources.some(source => source.id === 'australian-falls-guidelines-hospitals-2025'));
});

test('B-042 and B-043 draft records satisfy the shared procedure schema without approval', () => {
  for (const id of ['B-042', 'B-043']) {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.deepEqual(validateProcedure(item), []);
  }
});

test('B-043 does not falsely map an educational webinar as a practical video', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-043');
  assert.equal(item.videoCandidateId, undefined);
  assert.equal(item.videoStatus, 'no_equivalent_bedside_practical_video_original_ward_simulation_required');
});

 
test('B-054 exists as an adult-focused prescribed otic medication procedure draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-054');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-054 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-054');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-054'), false);
});

test('B-054 preserves otic medication and ear-condition safeguards', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-054');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /correct ear/);
  assert.match(text, /tympanic-membrane perforation/);
  assert.match(text, /tympanostomy tubes/);
  assert.match(text, /do not touch the dropper tip/);
  assert.match(text, /do not.*irrigate/);
  assert.match(text, /do not.*cotton/);
  assert.match(text, /product information/);
});

test('B-054 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-054');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-054 maps to its existing CC BY video candidate pending clinical review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-054');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-054');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-049 exists as an adult-focused standard 12-lead ECG acquisition draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-049');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-049 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-049');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-049'), false);
});

test('B-049 includes standard chest landmarks and separates diagnostic ECG from telemetry', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-049');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  for (const landmark of ['v1 at the fourth intercostal space', 'v2 at the fourth intercostal space', 'v4 at the fifth intercostal space', 'v3 midway between v2 and v4', 'v5 at the left anterior axillary line', 'v6 at the left midaxillary line']) {
    assert.ok(text.includes(landmark), `Missing landmark: ${landmark}`);
  }
  assert.match(text, /do not substitute torso positions/);
  assert.match(text, /do not interpret waveforms/);
  assert.match(text, /aha and iec/);
});

test('B-049 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-049');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-049 maps to an existing external instructor demonstration pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-049');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-049');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-050 exists as an adult-focused spontaneous sputum collection draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-050');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-050 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-050');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-050'), false);
});

test('B-050 separates spontaneous sputum from saliva and induced/artificial-airway specimens', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-050');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /not saliva/);
  assert.match(text, /do not induce sputum/);
  assert.match(text, /artificial-airway/);
  assert.match(text, /assay-specific/);
  assert.match(text, /receiving laboratory/);
  assert.match(text, /fit-tested respirator/);
});

test('B-050 avoids universal specimen volumes and transport schedules', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-050');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not invent a universal volume/);
  assert.match(text, /storage and transport/);
  assert.ok(item.sources.some(source => source.id === 'who-afro-ipc-guideline-sputum-2023'));
  assert.ok(item.sources.some(source => source.id === 'msf-tb-respiratory-specimen-guidance-2023'));
  assert.ok(item.sources.some(source => source.id === 'johns-hopkins-microbiology-specimen-manual-2024'));
});

test('B-050 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-050');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-050 does not misrepresent patient education videos as practical nursing demonstrations', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-050');
  assert.equal(item.videoCandidateId, undefined);
  assert.match(item.videoStatus, /patient_education_only/);
  assert.equal(item.supplementaryVideoCandidateIds.length, 2);
});

 
test('B-048 exists as an adult-focused peak expiratory flow measurement draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-048');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-048 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-048');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-048'), false);
});

test('B-048 uses effort-dependent technique and patient-specific action-plan interpretation', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-048');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /hard and fast/);
  assert.match(text, /same meter and scale/);
  assert.match(text, /do not require peak flow measurement for every adult asthma exacerbation/);
  assert.match(text, /do not independently diagnose/);
  assert.match(text, /patient-specific/);
  assert.match(text, /do not delay urgent/);
  assert.ok(item.sources.some(source => source.id === 'acep-adult-pef-policy-2025'));
  assert.ok(item.sources.some(source => source.id === 'ncbi-peak-flow-measurement-2024'));
});

test('B-048 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-048');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-048 maps to its existing external practical demonstration candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-048');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-048');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-051 exists as an adult-focused routine oral medication administration draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-051');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 8);
});

test('B-051 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-051');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-051'), false);
});

test('B-051 protects swallowing safety, formulation integrity and dose handling', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-051');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /npo/);
  assert.match(text, /swallowing/);
  assert.match(text, /do not crush/);
  assert.match(text, /modified-release/);
  assert.match(text, /oral syringe/);
  assert.match(text, /do not automatically repeat/);
  assert.match(text, /do not conceal medication/);
  assert.match(text, /high-alert/);
});

test('B-051 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-051');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-051 maps to its existing external oral-medication video candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-051');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-051');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-052 exists as an adult-focused topical cutaneous medication draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-052');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-052 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-052');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-052'), false);
});

test('B-052 distinguishes topical skin application from transdermal patch management', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-052');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /topical cutaneous creams, ointments and lotions only/);
  assert.match(text, /transdermal patches/);
  assert.match(text, /do not invent a universal/);
  assert.match(text, /product-specific/);
  assert.match(text, /occlusive dressing/);
});

test('B-052 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-052');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-052 maps to its existing external topical medication candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-052');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-052');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

test('B-053 exists as an adult-focused ophthalmic medication draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-053');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 7);
});

test('B-053 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-053');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-053'), false);
});

test('B-053 protects correct-eye administration and ophthalmic product handling', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-053');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /correct eye/);
  assert.match(text, /never touch the dropper/);
  assert.match(text, /do not instil an unprescribed product/);
  assert.match(text, /contact-lens/);
  assert.match(text, /punctal occlusion/);
  assert.match(text, /product-specific/);
});

test('B-053 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-053');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-053 maps to its existing external eye-drop candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-053');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-053');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-055 exists as an adult-focused subcutaneous injection draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-055');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 8);
});

test('B-055 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-055');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-055'), false);
});

test('B-055 keeps medication/device-specific parameters non-universal', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-055');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /needle length, gauge, insertion angle/);
  assert.match(text, /not universal/);
  assert.match(text, /do not aspirate unless/);
  assert.match(text, /do not reuse needles or syringes/);
  assert.match(text, /insulin titration/);
  assert.match(text, /sharps container/);
});

test('B-055 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-055');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-055 maps to its existing external subcutaneous injection candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-055');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-055');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

test('B-056 exists as an adult-focused intramuscular injection draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-056');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 8);
});

test('B-056 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-056');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-056'), false);
});

test('B-056 avoids universal site, volume, needle and aspiration rules', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-056');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /no universal im injection site/);
  assert.match(text, /volume limit/);
  assert.match(text, /aspiration rule/);
  assert.match(text, /do not aspirate or massage as a universal practice/);
  assert.match(text, /anatomical landmarks/);
  assert.match(text, /vaccine/);
});

test('B-056 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-056');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-056 maps to its existing external IM injection candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-056');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-056');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-057 exists as an adult-focused routine venepuncture draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-057');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 5);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 8);
});

test('B-057 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-057');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-057'), false);
});

test('B-057 preserves laboratory-specific tube, label and transport requirements', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-057');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not infer tube sequence/);
  assert.match(text, /label.*at the bedside/);
  assert.match(text, /receiving-laboratory/);
  assert.match(text, /do not publish a universal order of draw/);
  assert.match(text, /single-use sterile device/);
  assert.ok(item.sources.some(source => source.id === 'clsi-pre02-venous-blood-collection-2025'));
  assert.ok(item.sources.some(source => source.id === 'who-phlebotomy-best-practices-2010'));
});

test('B-057 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-057');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-057 maps to its existing external adult venepuncture course candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-057');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-057');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

test('B-059 exists as an adult-focused short peripheral IV removal draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-059');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 4);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 8);
});

test('B-059 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-059');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-059'), false);
});

test('B-059 does not automatically remove a catheter during extravasation or suspected fracture', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-059');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not automatically remove the catheter/);
  assert.match(text, /aspiration and\/or antidote/);
  assert.match(text, /catheter tip/);
  assert.match(text, /do not force removal/);
  assert.match(text, /retained-fragment pathway/);
});

test('B-059 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-059');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-059 maps to its existing external PIV removal reference candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-059');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-059');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-060 exists as an adult-focused BLS and AED procedure draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-060');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 5);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 8);
});

test('B-060 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-060');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-060'), false);
});

test('B-060 requires a single locally adopted guideline and AED variant', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-060');
  assert.equal(item.guidelineVariants.length, 2);
  assert.match(item.releaseGate, /one_guideline_variant/);
  assert.match(item.releaseGate, /exact_aed_model/);
  assert.ok(item.sources.some(source => source.id === 'aha-2025-adult-bls-guideline'));
  assert.ok(item.sources.some(source => source.id === 'erc-2025-adult-bls-guideline'));
});

test('B-060 includes core adult CPR and AED safety without ALS content', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-060');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /100–120 per minute/);
  assert.match(text, /5–6 cm/);
  assert.match(text, /30:2/);
  assert.match(text, /nobody is touching the patient/);
  assert.match(text, /do not mix aha, erc/);
  assert.match(text, /advanced life support/);
  assert.match(text, /video exposure alone does not establish competency/);
});

test('B-060 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-060');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-060 maps to the restricted official AHA provider video candidate pending access review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-060');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-060');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
test('B-044 exists as an adult-focused prescribed nasal-cannula oxygen draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-044');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 5);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 8);
});

test('B-044 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-044');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-044'), false);
});

test('B-044 requires a prescription/authorized titration plan and excludes high-flow nasal oxygen', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-044');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not infer a flow/);
  assert.match(text, /do not hard-code a universal target/);
  assert.match(text, /high-flow nasal oxygen/);
  assert.match(text, /oxygen supports combustion/);
  assert.match(text, /humidification/);
});

test('B-044 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-044');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-044 maps to its existing external nasal-cannula candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-044');
  const candidateIds = item.videoCandidateIds || [item.videoCandidateId];
  const candidate = videoResourceCandidates.find(video => candidateIds.includes(video.id));
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-044');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

test('B-045 exists as an adult-focused prescribed simple-mask oxygen draft', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-045');
  assert.ok(item);
  assert.equal(item.level, 'Basic');
  assert.match(item.population, /Adults aged 18 years and over/);
  assert.ok(item.purpose);
  assert.ok(item.indications);
  assert.ok(item.equipment.length >= 5);
  assert.ok(item.steps.length >= 10);
  assert.ok(item.safetyPrecautions.length >= 8);
});

test('B-045 remains locked and outside learner-publishable procedures', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-045');
  assert.equal(item.reviewStatus, 'draft');
  assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
  assert.equal(item.review.status, 'draft');
  assert.equal(governedProcedures.some(procedure => procedure.id === 'B-045'), false);
});

test('B-045 checks the exact manufacturer minimum flow and excludes other mask types', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-045');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /manufacturer minimum/);
  assert.match(text, /do not infer a universal simple-mask flow setting/);
  assert.match(text, /do not cover or obstruct the mask’s exhalation ports/);
  assert.match(text, /venturi masks/);
  assert.match(text, /non-rebreather/);
});

test('B-045 draft satisfies the shared procedure content schema without approval', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-045');
  assert.deepEqual(validateProcedure(item), []);
});

test('B-045 maps to its existing external simple-mask candidate pending review', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-045');
  const candidate = videoResourceCandidates.find(video => video.id === item.videoCandidateId);
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-045');
  assert.match(candidate.url, /^https:\/\//);
  if (candidate.embedVerified === true) assert.match(candidate.embedUrl, /^https:\/\/www\.youtube\.com\/embed\//); else assert.equal(candidate.embedUrl, undefined);
});

 
for (const id of ['B-002', 'B-003', 'B-004', 'B-005', 'B-006', 'B-007']) {
  test(`${id} exists as an adult-care infection-prevention practical draft`, () => {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.ok(item);
    assert.equal(item.level, 'Basic');
    assert.ok(item.purpose);
    assert.ok(item.indications);
    assert.ok(item.equipment.length >= 4);
    assert.ok(item.steps.length >= 8);
    assert.ok(item.safetyPrecautions.length >= 5);
  });

  test(`${id} remains locked and outside learner-publishable procedures`, () => {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.equal(item.reviewStatus, 'draft');
    assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
    assert.equal(item.review.status, 'draft');
    assert.equal(governedProcedures.some(procedure => procedure.id === id), false);
    assert.deepEqual(validateProcedure(item), []);
  });
}

test('B-002 and B-003 do not create a universal PPE donning or doffing sequence', () => {
  const don = procedureDrafts.find(procedure => procedure.id === 'B-002');
  const doff = procedureDrafts.find(procedure => procedure.id === 'B-003');
  assert.match([...don.steps, ...don.safetyPrecautions].join(' ').toLowerCase(), /no universal ppe ensemble or donning sequence/);
  assert.match([...doff.steps, ...doff.safetyPrecautions].join(' ').toLowerCase(), /no universal doffing sequence/);
  assert.match([...don.steps, ...don.safetyPrecautions].join(' ').toLowerCase(), /fit testing/);
});

test('B-004 prohibits unsafe sharps handling and protects the exposure response', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-004');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not recap/);
  assert.match(text, /point of use/);
  assert.match(text, /do not overfill/);
  assert.match(text, /post-exposure management/);
});

test('B-005 uses exact device IFUs and product-label contact times', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-005');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /device ifu/);
  assert.match(text, /full label contact time/);
  assert.match(text, /never mix cleaning chemicals/);
  assert.match(text, /single-use devices/);
});

test('B-006 escalates specialist spills and avoids improvised chemical use', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-006');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /chemical or cytotoxic/);
  assert.match(text, /do not pick them up by hand/);
  assert.match(text, /do not mix chemicals/);
  assert.match(text, /contact time/);
});

test('B-007 distinguishes a clean bedside area from a sterile field', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-007');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /not a sterile field/);
  assert.match(text, /separate clean equipment from used/);
  assert.match(text, /product-specific/);
});

 
for (const id of ['B-008', 'B-009', 'B-010', 'B-011', 'B-012', 'B-013', 'B-014', 'B-017', 'B-018']) {
  test(`${id} exists as an adult physiological-observation practical draft`, () => {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.ok(item);
    assert.equal(item.level, 'Basic');
    assert.match(item.population, /Adults aged 18 years and over/);
    assert.ok(item.purpose);
    assert.ok(item.indications);
    assert.ok(item.equipment.length >= 3);
    assert.ok(item.steps.length >= 8);
    assert.ok(item.safetyPrecautions.length >= 5);
  });

  test(`${id} remains locked and outside learner-publishable procedures`, () => {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.equal(item.reviewStatus, 'draft');
    assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
    assert.equal(item.review.status, 'draft');
    assert.equal(governedProcedures.some(procedure => procedure.id === id), false);
    assert.deepEqual(validateProcedure(item), []);
  });
}

test('B-008 preserves route-specific temperature technique and documentation', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-008');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /routes and devices are not interchangeable/);
  assert.match(text, /record the actual temperature value/);
  assert.match(text, /route\/site/);
  assert.match(text, /device ifu/);
});

test('B-009 uses radial palpation without universal pulse timing or grading', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-009');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not use your thumb/);
  assert.match(text, /irregular/);
  assert.match(text, /facility’s approved grading terminology/);
});

test('B-010 preserves full-minute adult counting and avoids foreign escalation scores', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-010');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /full 60-second count/);
  assert.match(text, /do not apply news2, mews, tews thresholds/);
  assert.match(text, /work of breathing/);
});

test('B-011 protects manual BP cuff sizing and avoids diagnosis thresholds', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-011');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /cuff.*arm circumference/);
  assert.match(text, /brachial artery/);
  assert.match(text, /do not apply hypertension diagnostic thresholds/);
});

test('B-012 includes pulse-oximetry signal and skin-pigmentation limitations', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-012');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /signal-quality/);
  assert.match(text, /darker skin pigmentation/);
  assert.match(text, /do not use a universal spo2 target/);
});

test('B-013 prioritizes patient self-report and excludes analgesic prescribing', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-013');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /self-report/);
  assert.match(text, /validated observational tool/);
  assert.match(text, /do not prescribe/);
  assert.match(text, /language, culture/);
});

test('B-014 requires the locally adopted consciousness tool and component recording', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-014');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /avpu\/acvpu/);
  assert.match(text, /gcs/);
  assert.match(text, /eye, verbal and motor components/);
  assert.match(text, /do not switch between/);
});

test('B-017 protects POCT governance and single-use lancet safety', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-017');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /professional-use meter/);
  assert.match(text, /quality-control programme/);
  assert.match(text, /never share lancets/);
  assert.match(text, /do not use this procedure to diagnose diabetes/);
});

test('B-018 avoids universal capillary refill thresholds and standalone diagnosis', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-018');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /no single universal adult capillary-refill cut-off/);
  assert.match(text, /must not be used alone to diagnose shock/);
  assert.match(text, /cold hands/);
});

 
test('B-018 includes evidence on capillary-refill method variability and multimodal assessment', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-018');
  assert.ok(item.sources.some(source => source.id === 'ncbi-capillary-refill-time-2023'));
  assert.ok(item.sources.some(source => source.id === 'capillary-refill-measurement-review-2024'));
  assert.match(item.safetyPrecautions.join(' ').toLowerCase(), /not be used alone/);
});

 
for (const id of ['B-019', 'B-026', 'B-027']) {
  test(`${id} exists as an adult practical assessment/specimen-collection draft`, () => {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.ok(item);
    assert.equal(item.level, 'Basic');
    assert.match(item.population, /Adults aged 18 years and over/);
    assert.ok(item.purpose);
    assert.ok(item.indications);
    assert.ok(item.equipment.length >= 3);
    assert.ok(item.steps.length >= 8);
    assert.ok(item.safetyPrecautions.length >= 5);
  });

  test(`${id} remains locked and outside learner-publishable procedures`, () => {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.equal(item.reviewStatus, 'draft');
    assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
    assert.equal(item.review.status, 'draft');
    assert.equal(governedProcedures.some(procedure => procedure.id === id), false);
    assert.deepEqual(validateProcedure(item), []);
  });
}

test('B-019 avoids diagnosing the cause or applying an unapproved oedema grade', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-019');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not diagnose deep-vein thrombosis/);
  assert.match(text, /do not use an unapproved pitting scale/);
  assert.match(text, /new unilateral swelling/);
  assert.match(text, /acute breathlessness or chest pain/);
});

test('B-026 preserves assay-specific midstream urine collection and excludes catheter sampling', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-026');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /receiving laboratory/);
  assert.match(text, /midstream portion/);
  assert.match(text, /do not add antiseptic/);
  assert.match(text, /does not cover catheter urine/);
  assert.match(text, /do not publish universal collection quantities/);
  assert.equal(item.videoCandidateId, undefined);
  assert.equal(item.supplementaryVideoCandidateIds.length, 2);
});

test('B-027 preserves assay-specific stool handling and prevents urine/toilet-water contamination', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-027');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /do not use one generic container/);
  assert.match(text, /toilet water/);
  assert.match(text, /do not publish universal quantities/);
  assert.match(text, /preservative/);
  assert.match(text, /contact\/enteric precautions/);
  assert.ok(item.sources.some(source => source.id === 'who-stool-specimen-processing-sop-2026'));
});

 
test('B-019 oedema evidence is present in the governed source registry', () => {
  assert.ok(sourceRegistry.some(source => source.id === 'aafp-peripheral-edema-evaluation-2022'));
  assert.ok(sourceRegistry.some(source => source.id === 'medbridge-peripheral-edema-assessment-video'));
});

 
for (const id of ['B-020', 'B-021', 'B-022', 'B-023', 'B-024', 'B-025']) {
  test(`${id} exists as an adult fluid-balance/catheter-care practical draft`, () => {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.ok(item);
    assert.equal(item.level, 'Basic');
    assert.match(item.population, /Adults aged 18 years and over/);
    assert.ok(item.purpose);
    assert.ok(item.indications);
    assert.ok(item.equipment.length >= 4);
    assert.ok(item.steps.length >= 8);
    assert.ok(item.safetyPrecautions.length >= 5);
  });

  test(`${id} remains locked and outside learner-publishable procedures`, () => {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.equal(item.reviewStatus, 'draft');
    assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
    assert.equal(item.review.status, 'draft');
    assert.equal(governedProcedures.some(procedure => procedure.id === id), false);
    assert.deepEqual(validateProcedure(item), []);
  });
}

test('B-020 and B-021 distinguish actual intake from offered/prescribed volume', () => {
  const oral = procedureDrafts.find(procedure => procedure.id === 'B-020');
  const parenteral = procedureDrafts.find(procedure => procedure.id === 'B-021');
  const oralText = [...oral.steps, ...oral.safetyPrecautions].join(' ').toLowerCase();
  const ivText = [...parenteral.steps, ...parenteral.safetyPrecautions].join(' ').toLowerCase();
  assert.match(oralText, /actual intake, not merely the amount offered/);
  assert.match(ivText, /prescribed volume alone as proof/);
  assert.match(ivText, /blood components/);
  assert.match(ivText, /does not authorize prescribing/);
});

test('B-022 and B-023 avoid universal urine thresholds and fluid-balance charts', () => {
  const urine = procedureDrafts.find(procedure => procedure.id === 'B-022');
  const balance = procedureDrafts.find(procedure => procedure.id === 'B-023');
  const urineText = [...urine.steps, ...urine.safetyPrecautions].join(' ').toLowerCase();
  const balanceText = [...balance.steps, ...balance.safetyPrecautions].join(' ').toLowerCase();
  assert.match(urineText, /do not use a universal urine-output threshold/);
  assert.match(urineText, /do not enter an assumed zero/);
  assert.match(balanceText, /total recorded intake minus total recorded output/);
  assert.match(balanceText, /no universal fluid-balance chart/);
  assert.match(balanceText, /does not diagnose fluid overload/);
});

test('B-024 preserves jurisdiction-specific catheter bag positioning and closed-system boundaries', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-024');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /maintain the closed drainage system/);
  assert.match(text, /wording differs across national guidance/);
  assert.match(text, /do not combine or substitute/);
  assert.match(text, /does not cover insertion, removal, replacement, irrigation/);
  assert.match(text, /do not change the catheter or drainage bag at a fixed interval/);
});

test('B-025 empties the bag without disconnecting and avoids universal fill/interval rules', () => {
  const item = procedureDrafts.find(procedure => procedure.id === 'B-025');
  const text = [...item.steps, ...item.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /never disconnect the catheter/);
  assert.match(text, /patient-dedicated receptacle/);
  assert.match(text, /no universal bag fill percentage or emptying interval/);
  assert.match(text, /do not collect a diagnostic urine specimen from the drainage bag/);
});

const commonWardProcedureIds = [
  'B-001','B-015','B-016','B-028','B-029','B-030','B-031','B-032','B-033',
  'B-034','B-035','B-036','B-037','B-038','B-039','B-040','B-041'
];

test('common adult ward procedures B-001, B-015–B-016 and B-028–B-041 are populated as structured drafts', () => {
  for (const id of commonWardProcedureIds) {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.ok(item, id + ' must exist');
    assert.equal(item.level, 'Basic');
    assert.match(item.population, /Adults aged 18 years and over/);
    assert.ok(item.purpose);
    assert.ok(item.indications);
    assert.ok(item.equipment.length >= 2);
    assert.ok(item.steps.length >= 8);
    assert.ok(item.safetyPrecautions.length >= 4);
    assert.ok(item.sources.length >= 1);
    assert.deepEqual(validateProcedure(item), []);
  }
});

test('common adult ward procedure drafts remain locked and excluded from learner-publishable content', () => {
  for (const id of commonWardProcedureIds) {
    const item = procedureDrafts.find(procedure => procedure.id === id);
    assert.equal(item.reviewStatus, 'draft');
    assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
    assert.equal(item.review.status, 'draft');
    assert.equal(item.review.reviewerRole, null);
    assert.equal(item.review.approvedAt, null);
    assert.equal(governedProcedures.some(procedure => procedure.id === id), false);
  }
});

test('the Basic catalogue has all 60 distinct procedure IDs represented in draft content', () => {
  const basicIds = new Set(procedureDrafts.filter(procedure => procedure.level === 'Basic').map(procedure => procedure.id));
  assert.equal(basicIds.size, 60);
  for (let number = 1; number <= 60; number++) {
    assert.ok(basicIds.has('B-' + String(number).padStart(3, '0')), 'Missing Basic procedure B-' + String(number).padStart(3, '0'));
  }
});


test('B-015 and B-016 cover common bedside elimination skills, not low-priority body measurements', () => {
  const bedpan = procedureDrafts.find(procedure => procedure.id === 'B-015');
  const urinal = procedureDrafts.find(procedure => procedure.id === 'B-016');
  assert.equal(bedpan.title, 'Assisting an adult patient to use a bedpan');
  assert.equal(urinal.title, 'Assisting an adult patient to use a urinal');
  for (const item of [bedpan, urinal]) {
    assert.equal(item.level, 'Basic');
    assert.match(item.population, /Adults aged 18 years and over/);
    assert.ok(item.purpose);
    assert.ok(item.indications);
    assert.ok(item.equipment.length >= 5);
    assert.ok(item.steps.length >= 10);
    assert.ok(item.safetyPrecautions.length >= 6);
    assert.ok(item.sources.length >= 1);
    assert.deepEqual(validateProcedure(item), []);
    assert.equal(item.reviewStatus, 'draft');
    assert.equal(item.publicationStatus, 'locked_pending_clinical_review');
    assert.equal(governedProcedures.some(procedure => procedure.id === item.id), false);
  }
  const content = [bedpan, urinal].map(item => [...item.steps, ...item.safetyPrecautions].join(' ')).join(' ').toLowerCase();
  assert.match(content, /privacy/);
  assert.match(content, /hand hygiene/);
  assert.match(content, /sluice/);
  assert.match(content, /do not.*sterile specimen|not.*sterile specimen/);
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.equal(bedpan.videoCandidateId, 'wgtc-bedpan-b015');
  assert.equal(urinal.videoCandidateId, 'openrn-urinal-b016');
  for (const [item, candidateId] of [[bedpan, 'wgtc-bedpan-b015'], [urinal, 'openrn-urinal-b016']]) {
    const candidate = candidates.get(candidateId);
    assert.ok(candidate, `Missing practical video candidate for ${item.id}`);
    assert.equal(candidate.procedureId, item.id);
    assert.equal(candidate.status, 'editorial_review_required');
    assert.match(candidate.url, /^https:/);
  }
});
