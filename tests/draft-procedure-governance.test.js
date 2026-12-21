import test from 'node:test';
import assert from 'node:assert/strict';
import { sourceRegistry, governedProcedures } from '../src/content/registry.js';
import { draftProcedures, getDraftProcedure } from '../src/content/drafts/basic-procedures.js';
import { advancedDraftProcedures, getAdvancedDraftProcedure } from '../src/content/drafts/advanced-procedures.js';
import { videoResourceCandidates } from '../src/content/video-resources.js';


test('remaining A-014 through A-040 advanced drafts are structured and evidence-linked', () => {
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const videoIds = new Set(videoResourceCandidates.map(video => video.id));
  for (let number = 14; number <= 40; number += 1) {
    if ([33, 34, 38, 39].includes(number)) continue; // Reclassified as Basic B-122 through B-125.
    const id = `A-${String(number).padStart(3, '0')}`;
    const draft = getAdvancedDraftProcedure(id);
    assert.ok(draft, `Missing advanced draft ${id}`);
    assert.equal(draft.track, 'Advanced');
    assert.equal(draft.contentStatus, 'draft');
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.learningOutcomes.length >= 3, `${id} needs specific learning outcomes`);
    assert.ok(draft.evidenceClaims.length >= 2, `${id} needs mapped evidence claims`);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication), `${id} needs a release blocker`);
    assert.ok(draft.proposedSections.length >= 3, `${id} needs a learning structure`);
    assert.ok(draft.releaseRequirements.length >= 6, `${id} needs release requirements`);
    const working = draft.workingDraft;
    assert.ok(working, `${id} needs a populated practical working draft`);
    assert.ok(working.purpose?.trim(), `${id} needs purpose/indications context`);
    assert.ok(working.indications?.length >= 2, `${id} needs practical indications`);
    assert.ok(working.equipment?.length >= 5, `${id} needs equipment`);
    assert.ok(working.steps?.length >= 7, `${id} needs step-by-step procedure`);
    assert.ok(working.safetyPrecautions?.length >= 5, `${id} needs safety precautions`);
    assert.ok(working.evidenceSourceIds?.length >= 1, `${id} needs evidence links`);
    for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), `${id} working draft missing source: ${sourceId}`);
    assert.deepEqual([...working.videoCandidateIds].sort(), [...draft.videoCandidateIds].sort(), `${id} practical video mapping must match the catalogue`);
    assert.equal(working.reviewStatus, 'draft', `${id} must remain draft`);
    assert.equal(working.publicationStatus, 'locked_pending_specialist_review', `${id} must remain publication-locked`);
    for (const videoId of working.videoCandidateIds) assert.ok(videoIds.has(videoId), `${id} working draft missing video: ${videoId}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0, `${id} has an unmapped evidence claim`);
      for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `${id} missing source: ${sourceId}`);
    }
    for (const videoId of draft.videoCandidateIds) assert.ok(videoIds.has(videoId), `${id} missing video candidate: ${videoId}`);
    assert.ok(!Object.hasOwn(draft, 'steps'), `${id} must not contain unapproved procedural steps`);
    assert.ok(!governedProcedures.some(item => item.id === id), `${id} must remain outside learner content`);
  }
  assert.equal(advancedDraftProcedures.length, 31);
});


test('A-001 legacy IV-cannulation video mapping redirects to Basic B-115; A-002 through A-013 remain Advanced', () => {
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = {
    'A-001': ['leveluprn-peripheral-iv-cannulation-a001', 'registerednurserern-peripheral-iv-cannulation-a001'],
    'A-002': ['clarius-ultrasound-guided-iv-placement-a002', 'practical-anesthesia-us-guided-iv-out-of-plane-a002'],
    'A-003': ['jove-cvad-dressing-change-a003'],
    'A-004': ['openrn-accessing-implantable-port-a004'],
    'A-005': ['vygon-picc-midline-dressing-flushing-a005'],
    'A-006': ['simplenursing-arterial-lines-setup-waveform-a006', 'nurse-skills-arterial-line-setup-ge-carescape-a006'],
    'A-007': ['nnuh-clinical-skills-arterial-blood-gas-a007', 'siemens-arterial-puncture-blood-gas-a007', 'siemens-arterial-line-blood-gas-sample-a007'],
    'A-008': ['nnuh-clinical-skills-blood-cultures-a008', 'uct-african-health-oer-blood-culture-a008'],
    'A-009': ['leveluprn-blood-transfusion-practical-a009', 'shot-pretransfusion-check-video-a009'],
    'A-010': ['medone-bd-alaris-8110-syringe-pump-a010'],
    'A-011': ['leveluprn-iv-push-medication-a011', 'ucl-clinical-skills-iv-antibiotic-preparation-a011'],
    'A-012': ['gloucestershire-noradrenaline-setup-titration-a012'],
    'A-013': ['teleflex-arrow-ezio-clinical-vignettes-a013']
  };
  for (let number = 1; number <= 13; number += 1) {
    const id = `A-${String(number).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft, `Missing draft ${id}`);
    for (const candidateId of draft.videoCandidateIds) {
      assert.ok(candidates.has(candidateId), `${id} references unknown video ${candidateId}`);
      assert.equal(candidates.get(candidateId).procedureId, id === 'A-001' ? 'B-115' : id, `${candidateId} is mapped to the wrong procedure`);
    }
    assert.deepEqual(draft.videoCandidateIds, expected[id] || [], `${id} video lead mapping changed without review`);
  }
});

test('B-004 links only to its registered practical sharps-safety candidate', () => {
  const draft = getDraftProcedure('B-004');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.deepEqual(draft.videoCandidateIds, ['hssc-needle-stick-injury-prevention-disposal-b004']);
  for (const candidateId of draft.videoCandidateIds) {
    assert.ok(candidates.has(candidateId), `B-004 missing video candidate: ${candidateId}`);
    assert.equal(candidates.get(candidateId).procedureId, 'B-004');
    assert.equal(candidates.get(candidateId).status, 'editorial_review_required');
  }
});

test('B-001 draft remains separate from learner-published procedures', () => {
  const draft = getDraftProcedure('B-001');
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.equal(governedProcedures.some(item => item.id === 'B-001'), false);
});

test('B-001 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draftProcedures[0].evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
  }
});

test('B-001 unresolved duration conflict blocks publication', () => {
  const conflict = draftProcedures[0].unresolvedConflicts.find(item => item.id === 'B001-CONFLICT-01');
  assert.ok(conflict);
  assert.equal(conflict.blocksPublication, true);
  assert.ok(!Object.hasOwn(draftProcedures[0], 'steps'));
});


test('B-002 and B-003 PPE drafts remain unavailable and require local policy', () => {
  for (const id of ['B-002', 'B-003']) {
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});


test('B-004 through B-007 IPC drafts remain unavailable with local release blockers', () => {
  for (const id of ['B-004', 'B-005', 'B-006', 'B-007']) {
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('B-004 to B-007 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (const id of ['B-004', 'B-005', 'B-006', 'B-007']) {
    const draft = getDraftProcedure(id);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});


test('B-008 through B-014 observation drafts remain locked pending local measurement policy', () => {
  for (let i = 8; i <= 14; i += 1) {
    const id = `B-${String(i).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('B-008 to B-014 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (let i = 8; i <= 14; i += 1) {
    const draft = getDraftProcedure(`B-${String(i).padStart(3, '0')}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});


test('B-015 through B-019 measurement drafts remain unavailable pending device and local policy approval', () => {
  for (let i = 15; i <= 19; i += 1) {
    const id = `B-${String(i).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('B-015 to B-019 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (let i = 15; i <= 19; i += 1) {
    const draft = getDraftProcedure(`B-${String(i).padStart(3, '0')}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});


test('B-020 through B-025 fluid-balance and catheter drafts remain locked', () => {
  for (let i = 20; i <= 25; i += 1) {
    const id = `B-${String(i).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('B-020 to B-025 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (let i = 20; i <= 25; i += 1) {
    const draft = getDraftProcedure(`B-${String(i).padStart(3, '0')}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});


test('B-026 through B-030 specimen and pressure injury drafts remain locked', () => {
  for (let i = 26; i <= 30; i += 1) {
    const id = `B-${String(i).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('B-026 to B-030 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (let i = 26; i <= 30; i += 1) {
    const draft = getDraftProcedure(`B-${String(i).padStart(3, '0')}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});


test('B-031 through B-043 hygiene, wound, mobility and falls drafts remain locked', () => {
  for (let i = 31; i <= 43; i += 1) {
    const id = `B-${String(i).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('B-031 to B-043 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (let i = 31; i <= 43; i += 1) {
    const draft = getDraftProcedure(`B-${String(i).padStart(3, '0')}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});


test('B-044 through B-050 respiratory, ECG and sputum drafts remain locked', () => {
  for (let i = 44; i <= 50; i += 1) {
    const id = `B-${String(i).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('B-044 to B-050 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (let i = 44; i <= 50; i += 1) {
    const draft = getDraftProcedure(`B-${String(i).padStart(3, '0')}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});


test('B-051 through B-060 medication, vascular and BLS drafts remain locked', () => {
  for (let i = 51; i <= 60; i += 1) {
    const id = `B-${String(i).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('B-051 to B-060 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (let i = 51; i <= 60; i += 1) {
    const draft = getDraftProcedure(`B-${String(i).padStart(3, '0')}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});


test('A-001 through A-013 advanced vascular and infusion drafts remain locked', () => {
  for (let i = 1; i <= 13; i += 1) {
    const id = `A-${String(i).padStart(3, '0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft);
    assert.equal(draft.track, 'Advanced');
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.ok(draft.unresolvedConflicts.some(conflict => conflict.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
  }
});

test('A-001 to A-013 evidence claims reference registered sources', () => {
  const ids = new Set(sourceRegistry.map(source => source.id));
  for (let i = 1; i <= 13; i += 1) {
    const draft = getDraftProcedure(`A-${String(i).padStart(3, '0')}`);
    for (const claim of draft.evidenceClaims) {
      assert.ok(claim.sourceIds.length > 0);
      for (const sourceId of claim.sourceIds) assert.ok(ids.has(sourceId), `Missing source: ${sourceId}`);
    }
  }
});

test('A-009 maps only focused practical transfusion video leads and remains locked', () => {
  const draft = getDraftProcedure('A-009');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['leveluprn-blood-transfusion-practical-a009', 'shot-pretransfusion-check-video-a009'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing A-009 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'A-009');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `A-009 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'A-009'), false);
});


test('A-011 maps practical IV-push and IV-antibiotic preparation leads and remains locked', () => {
  const draft = getDraftProcedure('A-011');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['leveluprn-iv-push-medication-a011', 'ucl-clinical-skills-iv-antibiotic-preparation-a011'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing A-011 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'A-011');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `A-011 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'A-011'), false);
});

test('A-012 maps the Trust-specific noradrenaline setup/titration demonstration and remains locked', () => {
  const draft = getDraftProcedure('A-012');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['gloucestershire-noradrenaline-setup-titration-a012'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing A-012 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'A-012');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `A-012 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'A-012'), false);
});

test('B-034 maps the RCN practical wound-assessment video and remains limited to documentation scope', () => {
  const draft = getDraftProcedure('B-034');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['rcn-simple-wound-assessment-b034', 'lecturio-wound-assessment-practical-b034'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-034 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-034');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `B-034 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-034'), false);
});

test('B-036 maps the RCN soft-bandaging demonstration and excludes compression therapy', () => {
  const draft = getDraftProcedure('B-036');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['rcn-safe-soft-bandaging-b036'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 10);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /keep tension minimal and even/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /must not be used to treat oedema/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /new pain, numbness, tingling/i);
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-036 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-036');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `B-036 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-036'), false);
});

test('B-058 maps a VIP assessment video candidate while preserving adult, scoring and escalation governance', () => {
  const draft = getDraftProcedure('B-058');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['nurse-niezl-vip-assessment-b058'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-058 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-058');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `B-058 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-058'), false);
});

test('B-046 maps the MSF practical nebulizer administration video and preserves prescription/device governance', () => {
  const draft = getDraftProcedure('B-046');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['msf-nebulizer-administration-b046'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-046 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-046');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `B-046 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-046'), false);
});

test('B-054 maps the Open RN ear-drop demonstration and preserves adult medication safety governance', () => {
  const draft = getDraftProcedure('B-054');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['openrn-ear-drops-administration-b054'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-054 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-054');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `B-054 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-054'), false);
});

test('B-047 maps practical incentive spirometry demonstrations and preserves individualized coaching governance', () => {
  const draft = getDraftProcedure('B-047');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['registerednurserern-incentive-spirometry-b047', 'archer-review-incentive-spirometry-b047'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-047 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-047');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const claim of draft.evidenceClaims) {
    for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `B-047 missing source: ${sourceId}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-047'), false);
});

test('B-042 and B-043 remain locked and require local adult inpatient falls pathways', () => {
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  for (const id of ['B-042', 'B-043']) {
    const draft = getDraftProcedure(id);
    assert.ok(draft, `Missing falls draft ${id}`);
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.equal(draft.availability.facilityRequired, true);
    assert.deepEqual(draft.videoCandidateIds, id === 'B-042' ? ['cec-post-fall-management-adult-b042'] : ['ahrq-fall-tips-care-planning-b043']);
    assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
    assert.ok(!Object.hasOwn(draft, 'steps'));
    for (const claim of draft.evidenceClaims) {
      for (const sourceId of claim.sourceIds) assert.ok(sourceIds.has(sourceId), `${id} missing source: ${sourceId}`);
    }
    assert.equal(governedProcedures.some(item => item.id === id), false);
  }
});

test('B-042 and B-043 incorporate current international inpatient falls guidance without unlocking content', () => {
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const expected = {
    'B-042': ['nice-ng249-falls-2025', 'wa-health-post-fall-multidisciplinary-guidelines-2023', 'cec-post-fall-adult-assessment-2025', 'rcp-post-fall-medical-examination-2025'],
    'B-043': ['australia-hospital-falls-guidelines-2025', 'ontario-health-falls-adults-quality-standard-2026', 'nice-ng249-falls-2025']
  };
  const expectedVideos = { 'B-042': ['cec-post-fall-management-adult-b042'], 'B-043': ['ahrq-fall-tips-care-planning-b043'] };
  for (const [id, requiredSources] of Object.entries(expected)) {
    const draft = getDraftProcedure(id);
    const mappedSources = new Set(draft.evidenceClaims.flatMap(claim => claim.sourceIds));
    for (const sourceId of requiredSources) {
      assert.ok(sourceIds.has(sourceId), `Missing registered falls source: ${sourceId}`);
      assert.ok(mappedSources.has(sourceId), `${id} is not mapped to ${sourceId}`);
    }
    assert.equal(draft.review.status, 'draft');
    assert.equal(draft.availability.status, 'unavailable');
    assert.deepEqual(draft.videoCandidateIds, expectedVideos[id]);
    assert.ok(!Object.hasOwn(draft, 'steps'));
    assert.equal(governedProcedures.some(item => item.id === id), false);
  }
});

test('B-049 maps practical 12-lead ECG acquisition resources and remains separate from interpretation', () => {
  const draft = getDraftProcedure('B-049');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['wistech-12lead-ecg-b049', 'leveluprn-12lead-electrode-b049', 'foamfrat-12lead-ecg-b049'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(!draft.unresolvedConflicts.some(item => item.sources.includes('ncbi-incentive-spirometry-2026')));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-049 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-049');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const mappedSources = new Set(draft.evidenceClaims.flatMap(claim => claim.sourceIds));
  for (const id of ['nursing-standard-12lead-ecg-2025', 'openrn-ecg-recording-skill-2023', 'uhb-nhs-ecg-recording-training-2025', 'scst-recording-12-lead-ecg-consensus-2014']) {
    assert.ok(sourceIds.has(id), `Missing B-049 source: ${id}`);
    assert.ok(mappedSources.has(id), `B-049 is not mapped to ${id}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-049'), false);
});

test('B-017 maps professional capillary glucose POCT evidence and practical videos while remaining locked', () => {
  const draft = getDraftProcedure('B-017');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['leveluprn-capillary-glucose-b017', 'registerednurserern-capillary-glucose-b017'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-017 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-017');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const mappedSources = new Set(draft.evidenceClaims.flatMap(claim => claim.sourceIds));
  for (const id of ['ada-diabetes-care-hospital-standards-2025', 'jbds-dtn-inpatient-diabetes-technology-2025', 'clsi-poct12-professional-blood-glucose-2013', 'clsi-poct17-glucose-critically-ill-2016', 'fda-prescription-poc-glucose-guidance-2020']) {
    assert.ok(sourceIds.has(id), `Missing B-017 source: ${id}`);
    assert.ok(mappedSources.has(id) || draft.unresolvedConflicts.some(item => item.sources.includes(id)), `B-017 is not mapped to ${id}`);
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-017'), false);
});

test('B-024 routine catheter maintenance keeps video candidates screened and remains locked', () => {
  const draft = getDraftProcedure('B-024');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.deepEqual(draft.videoCandidateIds, ['osmosis-indwelling-catheter-care', 'wistech-openrn-catheter-care-b024']);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  const candidate = candidates.get('osmosis-indwelling-catheter-care');
  assert.ok(candidate);
  assert.equal(candidate.procedureId, 'B-024');
  assert.equal(candidate.status, 'editorial_review_required');
  assert.match(candidate.note, /graduate on the floor/i);
  assert.match(candidate.note, /end-of-shift/i);
  assert.equal(candidates.get('royal-marsden-catheter-care').procedureId, 'urinary-catheter');
  assert.equal(governedProcedures.some(item => item.id === 'B-024'), false);
});

test('B-035 maps a full practical dressing demonstration but excludes packing and remains locked', () => {
  const draft = getDraftProcedure('B-035');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  const expected = ['leveluprn-sterile-dressing-change-b035', 'sage-anttt-dressing-pack-b034-b035'];
  assert.deepEqual(draft.videoCandidateIds, expected);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 10);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /do not pull it away forcibly/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /Do not debride, probe, pack, irrigate/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /Do not use wet-to-dry packing/i);
  assert.ok(sourceRegistry.some(source => source.id === 'openrn-simple-dressing-change-nursing-skills-2023'));
  for (const id of expected) {
    assert.ok(candidates.has(id), `Missing B-035 candidate: ${id}`);
    assert.equal(candidates.get(id).procedureId, 'B-035');
    assert.equal(candidates.get(id).status, 'editorial_review_required');
  }
  assert.match(candidates.get('leveluprn-sterile-dressing-change-b035').note, /packing\/cavity care is explicitly outside B-035/i);
  assert.equal(governedProcedures.some(item => item.id === 'B-035'), false);
});

test('B-027 stool specimen collection keeps assay-specific boundaries and video candidates screened', () => {
  const draft = getDraftProcedure('B-027');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.deepEqual(draft.videoCandidateIds, ['osmosis-stool-specimen-b027', 'nhs-midlands-stool-sample-animation-b027']);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  const practical = candidates.get('osmosis-stool-specimen-b027');
  const patient = candidates.get('nhs-midlands-stool-sample-animation-b027');
  assert.equal(practical.procedureId, 'B-027');
  assert.equal(practical.status, 'editorial_review_required');
  assert.match(practical.note, /not established as an RN competency/i);
  assert.equal(patient.status, 'editorial_review_required');
  assert.match(patient.population, /Patient-facing/i);
  assert.equal(governedProcedures.some(item => item.id === 'B-027'), false);
});


test('B-028 skin assessment video candidates are screened for diverse skin tones and remain locked', () => {
  const draft = getDraftProcedure('B-028');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.deepEqual(draft.videoCandidateIds, [
    'anhi-diverse-skin-tone-assessment-b028',
    'sage-skin-assessment-b028',
    'dark-skin-assessment-b028'
  ]);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.match(candidates.get('anhi-diverse-skin-tone-assessment-b028').note, /complete recording/i);
  assert.match(candidates.get('sage-skin-assessment-b028').note, /sole B-028 practical/i);
  assert.match(candidates.get('dark-skin-assessment-b028').note, /actual video independently/i);
  assert.ok(sourceRegistry.some(source => source.id === 'dark-skin-tone-pressure-injury-scoping-review-2026'));
  assert.equal(governedProcedures.some(item => item.id === 'B-028'), false);
});


test('B-026 MSU video candidates distinguish patient instruction from lab-specific collection and remain locked', () => {
  const draft = getDraftProcedure('B-026');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.deepEqual(draft.videoCandidateIds, ['rcgp-target-msu-adult-b026', 'cuh-urine-collection-b026', 'lecturio-clean-catch-urine-b026']);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.match(candidates.get('rcgp-target-msu-adult-b026').note, /patient-facing/i);
  assert.match(candidates.get('rcgp-target-msu-adult-b026').note, /Not a nurse-performed/i);
  assert.match(candidates.get('cuh-urine-collection-b026').note, /Cork laboratory-specific/i);
  assert.ok(sourceRegistry.some(source => source.id === 'who-urine-specimen-sop-2026-b11'));
  assert.equal(governedProcedures.some(item => item.id === 'B-026'), false);
});


test('B-029 risk assessment video candidates remain tool-specific and the procedure stays locked', () => {
  const draft = getDraftProcedure('B-029');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.deepEqual(draft.videoCandidateIds, [
    'sekoia-waterlow-risk-assessment-b029',
    'ahrq-pressure-injury-risk-assessment-b029'
  ]);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.match(candidates.get('sekoia-waterlow-risk-assessment-b029').note, /specifically for the Waterlow tool/i);
  assert.match(candidates.get('ahrq-pressure-injury-risk-assessment-b029').note, /replace Braden\/Norton teaching/i);
  assert.equal(governedProcedures.some(item => item.id === 'B-029'), false);
});


test('B-030 repositioning videos cover practical handling while preserving individualized safe-handling governance', () => {
  const draft = getDraftProcedure('B-030');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.deepEqual(draft.videoCandidateIds, [
    'homerton-moving-handling-practical-b030',
    'enfermagem-total-repositioning-b030',
    'rnao-western-nsw-repositioning-b030',
    'ttsh-bed-mobility-b030',
    'wounds-africa-repositioning-b030'
  ]);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.match(candidates.get('homerton-moving-handling-practical-b030').note, /supplements face-to-face training/i);
  assert.match(candidates.get('ttsh-bed-mobility-b030').note, /staffing, competency, patient weight\/condition and equipment authorization remain facility-specific/i);
  assert.ok(sourceRegistry.some(source => source.id === 'homerton-moving-handling-video-2025'));
  assert.equal(governedProcedures.some(item => item.id === 'B-030'), false);
});


test('B-034 basic wound-assessment draft contains practical observation steps and excludes treatment procedures', () => {
  const draft = getDraftProcedure('B-034');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 10);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /do not remove it solely for this assessment/i);
  assert.match(draft.workingDraft.steps.join(' '), /do not probe a wound/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /does not authorize debridement/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /personal devices/i);
  assert.match(candidates.get('rcn-simple-wound-assessment-b034').note, /dressing selection/i);
  assert.match(candidates.get('lecturio-wound-assessment-practical-b034').note, /Copyright\/reuse rights are not established/i);
  assert.ok(sourceRegistry.some(source => source.id === 'lecturio-wound-assessment-video-2023'));
  assert.equal(governedProcedures.some(item => item.id === 'B-034'), false);
});

test('B-033 adult perineal-care draft includes anatomy-specific practical steps and keeps catheter/internal procedures separate', () => {
  const draft = getDraftProcedure('B-033');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 10);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /Do not insert wipes, cloths or cleanser into the vagina/i);
  assert.match(draft.workingDraft.steps.join(' '), /return the foreskin to its normal position/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /Do not tug, disconnect, flush or manipulate an indwelling urinary catheter/i);
  assert.match(candidates.get('wistech-openrn-perineal-female-b033').note, /CC BY 4\.0/i);
  assert.match(candidates.get('wistech-openrn-perineal-male-b033').note, /CC BY 4\.0/i);
  assert.ok(sourceRegistry.some(source => source.id === 'openstax-perineal-care-clinical-nursing-skills'));
  assert.ok(sourceRegistry.some(source => source.id === 'nhghealth-iad-perineal-skin-care-2026'));
  assert.equal(governedProcedures.some(item => item.id === 'B-033'), false);
});

test('B-032 adult mouth-care draft includes practical steps, distinct aspiration-risk safeguards and reviewed video leads', () => {
  const draft = getDraftProcedure('B-032');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 10);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /Never pour fluid/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /suction-assisted oral care only/i);
  assert.match(draft.workingDraft.steps.join(' '), /cannot reliably swallow or spit/i);
  assert.match(candidates.get('wistech-openrn-oral-care-b032').note, /CC BY 4\.0/i);
  assert.match(candidates.get('sweta-unconscious-mouth-care-b032').note, /permission is not established/i);
  assert.match(candidates.get('umanitoba-dependent-mouthcare-series-b032').note, /formal recognition of origin and authors/i);
  assert.ok(sourceRegistry.some(source => source.id === 'cdc-oral-health-healthcare-toolkit-2024'));
  assert.ok(sourceRegistry.some(source => source.id === 'baccn-adult-critical-care-oral-care-consensus-2021'));
  assert.equal(governedProcedures.some(item => item.id === 'B-032'), false);
});

test('B-031 full and modified bed-bath videos are mapped without publishing a universal bathing protocol', () => {
  const draft = getDraftProcedure('B-031');
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.deepEqual(draft.videoCandidateIds, [
    'wistech-full-bed-bath-b031',
    'wistech-modified-bed-bath-b031'
  ]);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(draft.unresolvedConflicts.some(item => item.blocksPublication));
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.match(candidates.get('wistech-full-bed-bath-b031').note, /CC BY 4\.0/i);
  assert.match(candidates.get('wistech-full-bed-bath-b031').note, /verify the complete recording/i);
  assert.match(candidates.get('wistech-modified-bed-bath-b031').note, /local bath policy/i);
  assert.ok(sourceRegistry.some(source => source.id === 'wistech-full-bed-bath-video-2023'));
  assert.equal(governedProcedures.some(item => item.id === 'B-031'), false);
});


test('B-037 in-bed repositioning draft is practical, evidence-linked and remains locked', () => {
  const draft = getDraftProcedure('B-037');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 12);
  assert.ok(draft.workingDraft.equipment === undefined || Array.isArray(draft.workingDraft.equipment));
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /handling plan/i);
  assert.match(draft.workingDraft.steps.join(' '), /slide sheet|friction-reducing/i);
  assert.match(draft.workingDraft.steps.join(' '), /remove the slide sheet/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /manual lifting or dragging/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /unstable spinal or pelvic injury/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-037 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['ttsh-bed-mobility-b037']);
  const video = candidates.get('ttsh-bed-mobility-b037');
  assert.ok(video);
  assert.equal(video.procedureId, 'B-037');
  assert.equal(video.status, 'editorial_review_required');
  assert.equal(governedProcedures.some(item => item.id === 'B-037'), false);
});


test('B-038 assisted bed-to-chair transfer draft is practical, evidence-linked and remains locked', () => {
  const draft = getDraftProcedure('B-038');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 14);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /weight-bearing status/i);
  assert.match(draft.workingDraft.steps.join(' '), /approved transfer belt/i);
  assert.match(draft.workingDraft.steps.join(' '), /full-body hoist/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /never use a gait\/transfer belt to lift a patient/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-038 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['wistech-bed-chair-gaitbelt-b038']);
  const video = candidates.get('wistech-bed-chair-gaitbelt-b038');
  assert.ok(video);
  assert.equal(video.procedureId, 'B-038');
  assert.equal(video.status, 'editorial_review_required');
  assert.equal(governedProcedures.some(item => item.id === 'B-038'), false);
});


test('B-039 assisted ambulation draft is practical, evidence-linked and remains locked', () => {
  const draft = getDraftProcedure('B-039');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 14);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /weight-bearing status/i);
  assert.match(draft.workingDraft.steps.join(' '), /prescribed gait pattern/i);
  assert.match(draft.workingDraft.steps.join(' '), /oxygen tubing, IV lines, drains/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /as a lifting device/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-039 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['qualitycare-walker-ambulation-b039', 'martlets-mobility-aid-b039']);
  for (const id of draft.videoCandidateIds) {
    const video = candidates.get(id);
    assert.ok(video);
    assert.equal(video.procedureId, 'B-039');
    assert.equal(video.status, 'editorial_review_required');
  }
  assert.match(candidates.get('qualitycare-walker-ambulation-b039').note, /reuse rights are not established/i);
  assert.equal(governedProcedures.some(item => item.id === 'B-039'), false);
});


test('B-040 non-wheeled walking-frame draft is practical, device-specific and remains locked', () => {
  const draft = getDraftProcedure('B-040');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 15);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /all four feet on the floor/i);
  assert.match(draft.workingDraft.steps.join(' '), /do not allow the patient to pull on the frame to stand/i);
  assert.match(draft.workingDraft.steps.join(' '), /exact gait pattern prescribed/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /wheeled frames and rollators/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /never use the frame as a lifting device/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-040 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['southtees-walking-frame-b040']);
  const video = candidates.get('southtees-walking-frame-b040');
  assert.ok(video);
  assert.equal(video.procedureId, 'B-040');
  assert.equal(video.status, 'editorial_review_required');
  assert.equal(governedProcedures.some(item => item.id === 'B-040'), false);
});


test('B-041 prescribed crutch-use draft is practical, weight-bearing-specific and remains locked', () => {
  const draft = getDraftProcedure('B-041');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 15);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /weight-bearing status/i);
  assert.match(draft.workingDraft.steps.join(' '), /do not allow the patient to pull on crutches to rise/i);
  assert.match(draft.workingDraft.steps.join(' '), /axillary pads as weight-bearing surfaces/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /never support body weight through the axillae/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /stair sequence/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-041 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['openrn-crutches-gait-b041', 'nhs-crutches-video-b041']);
  for (const id of draft.videoCandidateIds) {
    const video = candidates.get(id);
    assert.ok(video);
    assert.equal(video.procedureId, 'B-041');
    assert.equal(video.status, 'editorial_review_required');
  }
  assert.equal(governedProcedures.some(item => item.id === 'B-041'), false);
});


test('B-042 adult post-fall assessment draft is practical, escalation-focused and remains locked', () => {
  const draft = getDraftProcedure('B-042');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 14);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /do not lift, pull, sit or stand the patient/i);
  assert.match(draft.workingDraft.steps.join(' '), /anticoagulant or antiplatelet medicines/i);
  assert.match(draft.workingDraft.steps.join(' '), /head-injury pathway/i);
  assert.match(draft.workingDraft.steps.join(' '), /spinal injury is suspected/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /do not use a falls risk score/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-042 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['cec-post-fall-management-adult-b042']);
  const video = candidates.get('cec-post-fall-management-adult-b042');
  assert.ok(video);
  assert.equal(video.procedureId, 'B-042');
  assert.equal(video.status, 'editorial_review_required');
  assert.equal(governedProcedures.some(item => item.id === 'B-042'), false);
});


test('B-043 individualized falls-prevention plan is practical, patient-centred and remains locked', () => {
  const draft = getDraftProcedure('B-043');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 14);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /patient and.*family\/carer/i);
  assert.match(draft.workingDraft.steps.join(' '), /toileting and continence support plan/i);
  assert.match(draft.workingDraft.steps.join(' '), /prescriber or pharmacist/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /do not use bed rest, blanket mobility restriction/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /risk score does not replace clinical judgement/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-043 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['ahrq-fall-tips-care-planning-b043']);
  const video = candidates.get('ahrq-fall-tips-care-planning-b043');
  assert.ok(video);
  assert.equal(video.procedureId, 'B-043');
  assert.equal(video.status, 'editorial_review_required');
  assert.match(video.note, /not a bedside demonstration/i);
  assert.equal(governedProcedures.some(item => item.id === 'B-043'), false);
});


test('B-044 prescribed adult nasal-cannula oxygen draft is practical, prescription-led and remains locked', () => {
  const draft = getDraftProcedure('B-044');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 14);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /prescribed flow or titration instructions/i);
  assert.match(draft.workingDraft.steps.join(' '), /do not delay emergency treatment/i);
  assert.match(draft.workingDraft.steps.join(' '), /verify that oxygen is flowing/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /risk of hypercapnic respiratory failure/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /oil, grease, petroleum jelly/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /skin pigmentation/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-044 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['doctor-aliya-oxygen-therapy-b044-b045', 'harrogate-nhs-nasal-cannula-oxygen-b044']);
  const video = candidates.get('doctor-aliya-oxygen-therapy-b044-b045');
  assert.ok(video);
  assert.equal(video.procedureId, 'B-044');
  assert.equal(video.status, 'editorial_review_required');
  assert.match(video.note, /nasal-cannula segment separately from the simple-mask segment/i);
  assert.equal(governedProcedures.some(item => item.id === 'B-044'), false);
});


test('B-045 prescribed adult simple-mask oxygen draft is practical, device-specific and remains locked', () => {
  const draft = getDraftProcedure('B-045');
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(draft);
  assert.equal(draft.review.status, 'draft');
  assert.equal(draft.availability.status, 'unavailable');
  assert.equal(draft.availability.facilityRequired, true);
  assert.ok(!Object.hasOwn(draft, 'steps'));
  assert.ok(Array.isArray(draft.workingDraft.steps) && draft.workingDraft.steps.length >= 14);
  assert.deepEqual(draft.proposedSections, ['Purpose and indications', 'Equipment required', 'Step-by-step procedure', 'Safety precautions', 'Practical video']);
  assert.match(draft.workingDraft.steps.join(' '), /minimum operating flow stated by the exact mask manufacturer/i);
  assert.match(draft.workingDraft.steps.join(' '), /carbon dioxide rebreathing/i);
  assert.match(draft.workingDraft.steps.join(' '), /exhalation openings remain uncovered and unobstructed/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /never run a simple face mask below the minimum operating flow/i);
  assert.match(draft.workingDraft.safetyPrecautions.join(' '), /Venturi masks, non-rebreather/i);
  assert.ok(draft.unresolvedConflicts.length >= 3);
  assert.ok(draft.unresolvedConflicts.every(item => item.blocksPublication));
  for (const claim of draft.evidenceClaims) {
    assert.ok(claim.sourceIds.length > 0);
    for (const id of claim.sourceIds) assert.ok(sourceIds.has(id), `B-045 missing source: ${id}`);
  }
  assert.deepEqual(draft.videoCandidateIds, ['doctor-aliya-simple-mask-oxygen-b045']);
  const video = candidates.get('doctor-aliya-simple-mask-oxygen-b045');
  assert.ok(video);
  assert.equal(video.procedureId, 'B-045');
  assert.equal(video.status, 'editorial_review_required');
  assert.match(video.note, /simple-mask segment separately from the nasal-cannula segment/i);
  assert.equal(governedProcedures.some(item => item.id === 'B-045'), false);
});


test('A-014 and A-015 have structured adult airway working drafts but remain locked for specialist review', () => {
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  for (const id of ['A-014', 'A-015']) {
    const draft = getAdvancedDraftProcedure(id);
    const working = draft.workingDraft;
    assert.ok(working, `${id} needs a working draft`);
    assert.ok(working.purpose);
    assert.ok(working.indications.length >= 1);
    assert.ok(working.equipment.length >= 5);
    assert.ok(working.steps.length >= 10);
    assert.ok(working.safetyPrecautions.length >= 6);
    assert.equal(working.reviewStatus, 'draft');
    assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
    for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), `${id} missing evidence source ${sourceId}`);
    for (const videoId of working.videoCandidateIds) {
      assert.ok(candidates.has(videoId), `${id} missing practical video candidate ${videoId}`);
      assert.equal(candidates.get(videoId).procedureId, id);
      assert.equal(candidates.get(videoId).status, 'editorial_review_required');
    }
    assert.equal(governedProcedures.some(item => item.id === id), false);
  }
  const opa = getAdvancedDraftProcedure('A-014').workingDraft;
  const npa = getAdvancedDraftProcedure('A-015').workingDraft;
  assert.match(opa.safetyPrecautions.join(' ').toLowerCase(), /gag reflex/);
  assert.match(npa.safetyPrecautions.join(' ').toLowerCase(), /basilar skull fracture/);
  assert.match(npa.steps.join(' ').toLowerCase(), /floor of the nostril/);
});


test('A-016 adult BVM working draft is evidence-linked, clinically safeguarded and remains locked', () => {
  const draft = getAdvancedDraftProcedure('A-016');
  const working = draft.workingDraft;
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(working);
  assert.ok(working.purpose);
  assert.ok(working.indications.length >= 2);
  assert.ok(working.equipment.length >= 6);
  assert.ok(working.steps.length >= 14);
  assert.ok(working.safetyPrecautions.length >= 8);
  assert.equal(working.reviewStatus, 'draft');
  assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
  for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), `A-016 missing source ${sourceId}`);
  for (const videoId of working.videoCandidateIds) {
    assert.ok(candidates.has(videoId), `A-016 missing video ${videoId}`);
    assert.equal(candidates.get(videoId).procedureId, 'A-016');
    assert.equal(candidates.get(videoId).status, 'editorial_review_required');
  }
  const text = [...working.steps, ...working.safetyPrecautions].join(' ').toLowerCase();
  assert.match(text, /two-person/);
  assert.match(text, /visible chest rise/);
  assert.match(text, /gastric inflation/);
  assert.match(text, /cervical-spine/);
  assert.match(text, /cardiac arrest/);
  assert.equal(governedProcedures.some(item => item.id === 'A-016'), false);
});


test('A-017 adult supraglottic airway working draft is complete, model-specific and remains locked', () => {
  const draft = getAdvancedDraftProcedure('A-017');
  const working = draft.workingDraft;
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(working);
  assert.ok(working.purpose);
  assert.ok(working.indications.length >= 3);
  assert.ok(working.equipment.length >= 8);
  assert.ok(working.steps.length >= 16);
  assert.ok(working.safetyPrecautions.length >= 8);
  assert.equal(working.reviewStatus, 'draft');
  assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
  for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), `A-017 missing source ${sourceId}`);
  for (const videoId of working.videoCandidateIds) {
    assert.ok(candidates.has(videoId), `A-017 missing video ${videoId}`);
    assert.equal(candidates.get(videoId).procedureId, 'A-017');
    assert.equal(candidates.get(videoId).status, 'editorial_review_required');
  }
  const all = [...working.steps, ...working.safetyPrecautions].join(' ').toLowerCase();
  assert.match(all, /manufacturer/);
  assert.match(all, /waveform capnography/);
  assert.match(all, /non-inflatable/);
  assert.match(all, /aspiration/);
  assert.match(all, /difficult-airway/);
  assert.equal(governedProcedures.some(item => item.id === 'A-017'), false);
});


test('A-018 adult endotracheal intubation assistance draft defines assistant scope and remains locked', () => {
  const draft = getAdvancedDraftProcedure('A-018');
  const working = draft.workingDraft;
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(working);
  assert.ok(working.purpose);
  assert.ok(working.indications.length >= 3);
  assert.ok(working.equipment.length >= 10);
  assert.ok(working.steps.length >= 16);
  assert.ok(working.safetyPrecautions.length >= 8);
  assert.equal(working.reviewStatus, 'draft');
  assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
  for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), `A-018 missing source ${sourceId}`);
  for (const videoId of working.videoCandidateIds) {
    assert.ok(candidates.has(videoId), `A-018 missing video ${videoId}`);
    assert.equal(candidates.get(videoId).procedureId, 'A-018');
    assert.equal(candidates.get(videoId).status, 'editorial_review_required');
  }
  const all = [...working.steps, ...working.safetyPrecautions].join(' ').toLowerCase();
  assert.match(all, /does not authorize/);
  assert.match(all, /closed-loop/);
  assert.match(all, /waveform capnography/);
  assert.match(all, /oesophageal placement/);
  assert.match(all, /medication/);
  assert.match(all, /failed-airway/);
  assert.equal(governedProcedures.some(item => item.id === 'A-018'), false);
});

test('A-019 adult ETT care draft includes practical care and prevents unauthorized tube manipulation', () => {
  const draft = getAdvancedDraftProcedure('A-019');
  const working = draft.workingDraft;
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(working);
  assert.ok(working.purpose);
  assert.ok(working.indications.length >= 3);
  assert.ok(working.equipment.length >= 8);
  assert.ok(working.steps.length >= 14);
  assert.ok(working.safetyPrecautions.length >= 8);
  assert.equal(working.reviewStatus, 'draft');
  assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
  for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), `A-019 missing source ${sourceId}`);
  for (const videoId of working.videoCandidateIds) {
    assert.ok(candidates.has(videoId), `A-019 missing video ${videoId}`);
    assert.equal(candidates.get(videoId).procedureId, 'A-019');
    assert.equal(candidates.get(videoId).status, 'editorial_review_required');
  }
  const all = [...working.steps, ...working.safetyPrecautions].join(' ').toLowerCase();
  assert.match(all, /documented reference depth/);
  assert.match(all, /accidental extubation/);
  assert.match(all, /cuff pressure/);
  assert.match(all, /oral care/);
  assert.match(all, /do not advance or withdraw/);
  assert.equal(governedProcedures.some(item => item.id === 'A-019'), false);
});

test('A-020 adult ETT suctioning draft is evidence-linked, indication-led and remains locked', () => {
  const draft = getAdvancedDraftProcedure('A-020');
  const working = draft.workingDraft;
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(working);
  assert.ok(working.purpose);
  assert.ok(working.indications.length >= 3);
  assert.ok(working.equipment.length >= 8);
  assert.ok(working.steps.length >= 16);
  assert.ok(working.safetyPrecautions.length >= 8);
  assert.equal(working.reviewStatus, 'draft');
  assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
  for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), `A-020 missing source ${sourceId}`);
  for (const videoId of working.videoCandidateIds) {
    assert.ok(candidates.has(videoId), `A-020 missing video ${videoId}`);
    assert.equal(candidates.get(videoId).procedureId, 'A-020');
    assert.equal(candidates.get(videoId).status, 'editorial_review_required');
  }
  const all = [...working.steps, ...working.safetyPrecautions].join(' ').toLowerCase();
  assert.match(all, /less than 50%/);
  assert.match(all, /−200 mm hg/);
  assert.match(all, /15 seconds/);
  assert.match(all, /preoxygenate/);
  assert.match(all, /shallow suction/);
  assert.match(all, /normal-saline instillation/);
  assert.match(all, /sterile technique/);
  assert.equal(governedProcedures.some(item => item.id === 'A-020'), false);
});

test('A-021 adult tracheostomy care draft is device-specific, emergency-ready and remains locked', () => {
  const draft = getAdvancedDraftProcedure('A-021');
  const working = draft.workingDraft;
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(working);
  assert.ok(working.purpose);
  assert.ok(working.indications.length >= 3);
  assert.ok(working.equipment.length >= 8);
  assert.ok(working.steps.length >= 15);
  assert.ok(working.safetyPrecautions.length >= 8);
  assert.equal(working.reviewStatus, 'draft');
  assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
  for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), `A-021 missing source ${sourceId}`);
  for (const videoId of working.videoCandidateIds) {
    assert.ok(candidates.has(videoId), `A-021 missing video ${videoId}`);
    assert.equal(candidates.get(videoId).procedureId, 'A-021');
    assert.equal(candidates.get(videoId).status, 'editorial_review_required');
  }
  const all = [...working.steps, ...working.safetyPrecautions].join(' ').toLowerCase();
  assert.match(all, /patient-matched emergency equipment/);
  assert.match(all, /inner cannula/);
  assert.match(all, /do not force/);
  assert.match(all, /do not remove, advance, withdraw/);
  assert.match(all, /cuff pressure targets and monitoring frequency are patient- and policy-specific/);
  assert.match(all, /activate the local emergency response/);
  assert.equal(governedProcedures.some(item => item.id === 'A-021'), false);
});

test('A-022 adult tracheostomy suctioning draft is indication-led, tube-specific and remains locked', () => {
  const draft = getAdvancedDraftProcedure('A-022');
  const working = draft.workingDraft;
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(working);
  assert.ok(working.purpose);
  assert.ok(working.indications.length >= 3);
  assert.ok(working.equipment.length >= 8);
  assert.ok(working.steps.length >= 16);
  assert.ok(working.safetyPrecautions.length >= 10);
  assert.equal(working.reviewStatus, 'draft');
  assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
  for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), 'A-022 missing source ' + sourceId);
  for (const videoId of working.videoCandidateIds) {
    assert.ok(candidates.has(videoId), 'A-022 missing video ' + videoId);
    assert.equal(candidates.get(videoId).procedureId, 'A-022');
    assert.equal(candidates.get(videoId).status, 'editorial_review_required');
  }
  const all = [...working.steps, ...working.safetyPrecautions].join(' ').toLowerCase();
  assert.match(all, /less than 50%/);
  assert.match(all, /below −200 mm hg/);
  assert.match(all, /15 seconds/);
  assert.match(all, /preoxygenate/);
  assert.match(all, /shallow suction/);
  assert.match(all, /normal saline into the tracheostomy/);
  assert.match(all, /sterile technique/);
  assert.match(all, /cannot pass/);
  assert.match(all, /adult tracheostomy emergency algorithm/);
  assert.equal(governedProcedures.some(item => item.id === 'A-022'), false);
});

test('A-023 adult tracheostomy tube change draft is specialist-governed and remains locked', () => {
  const draft = getAdvancedDraftProcedure('A-023');
  const working = draft.workingDraft;
  const sourceIds = new Set(sourceRegistry.map(source => source.id));
  const candidates = new Map(videoResourceCandidates.map(video => [video.id, video]));
  assert.ok(working);
  assert.ok(working.purpose);
  assert.ok(working.indications.length >= 3);
  assert.ok(working.equipment.length >= 8);
  assert.ok(working.steps.length >= 14);
  assert.ok(working.safetyPrecautions.length >= 10);
  assert.equal(working.reviewStatus, 'draft');
  assert.equal(working.publicationStatus, 'locked_pending_specialist_review');
  for (const sourceId of working.evidenceSourceIds) assert.ok(sourceIds.has(sourceId), 'A-023 missing source ' + sourceId);
  for (const videoId of working.videoCandidateIds) {
    assert.ok(candidates.has(videoId), 'A-023 missing video ' + videoId);
    assert.equal(candidates.get(videoId).procedureId, 'A-023');
    assert.equal(candidates.get(videoId).status, 'editorial_review_required');
  }
  const all = [...working.steps, ...working.safetyPrecautions].join(' ').toLowerCase();
  assert.match(all, /first tube change/);
  assert.match(all, /explicit authorization/);
  assert.match(all, /patient-matched emergency rescue equipment/);
  assert.match(all, /do not force a tube/);
  assert.match(all, /blindly reinsert/);
  assert.match(all, /false passage/);
  assert.match(all, /specialist-led/);
  assert.equal(governedProcedures.some(item => item.id === 'A-023'), false);
});


// The new catalogue additions are validated independently from learner-facing content.
test('B-061 through B-066 new ward nursing drafts are complete, evidence-linked, video-mapped and locked', () => {
  const sources = new Set(sourceRegistry.map(item => item.id));
  const videos = new Map(videoResourceCandidates.map(item => [item.id, item]));
  for (let n=61;n<=66;n++) {
    const id = `B-${String(n).padStart(3,'0')}`;
    const draft = getDraftProcedure(id);
    assert.ok(draft, `Missing ${id}`);
    assert.equal(draft.contentStatus,'draft');
    assert.equal(draft.review.status,'draft');
    assert.equal(draft.availability.status,'unavailable');
    const w=draft.workingDraft;
    assert.ok(w?.purpose);
    assert.ok(w.indications.length>=2);
    assert.ok(w.equipment.length>=5);
    assert.ok(w.steps.length>=8);
    assert.ok(w.safetyPrecautions.length>=5);
    assert.equal(w.reviewStatus,'draft');
    assert.equal(w.publicationStatus,'locked_pending_specialist_review');
    for (const s of w.evidenceSourceIds) assert.ok(sources.has(s),`${id} missing evidence ${s}`);
    assert.deepEqual([...w.videoCandidateIds].sort(),[...draft.videoCandidateIds].sort());
    for (const v of w.videoCandidateIds) { assert.ok(videos.has(v),`${id} missing video ${v}`); assert.equal(videos.get(v).procedureId,id); assert.equal(videos.get(v).status,'editorial_review_required'); }
    assert.ok(!governedProcedures.some(x=>x.id===id),`${id} must not be learner-published`);
  }
});

test('A-041 through A-044 new specialist-governed drafts are complete and publication-locked', () => {
  const sources = new Set(sourceRegistry.map(item => item.id));
  const videos = new Map(videoResourceCandidates.map(item => [item.id,item]));
  for (let n=41;n<=44;n++) {
    const id=`A-${String(n).padStart(3,'0')}`;
    const d=getAdvancedDraftProcedure(id), w=d?.workingDraft;
    assert.ok(d, `Missing ${id}`);
    assert.equal(d.contentStatus,'draft');
    assert.equal(d.review.status,'draft');
    assert.equal(d.availability.status,'unavailable');
    assert.ok(w?.purpose);
    assert.ok(w.indications.length>=2);
    assert.ok(w.equipment.length>=5);
    assert.ok(w.steps.length>=8);
    assert.ok(w.safetyPrecautions.length>=5);
    assert.equal(w.reviewStatus,'draft');
    assert.equal(w.publicationStatus,'locked_pending_specialist_review');
    for(const s of w.evidenceSourceIds) assert.ok(sources.has(s),`${id} missing evidence ${s}`);
    assert.deepEqual([...w.videoCandidateIds].sort(),[...d.videoCandidateIds].sort());
    for(const v of w.videoCandidateIds){assert.ok(videos.has(v),`${id} missing video ${v}`);assert.equal(videos.get(v).procedureId,id);assert.equal(videos.get(v).status,'editorial_review_required');}
    assert.ok(!governedProcedures.some(x=>x.id===id),`${id} must not be learner-published`);
  }
});
