import test from 'node:test';
import assert from 'node:assert/strict';
import { validateProcedure, validateQuizQuestion, validateContentCollection, isPublishableProcedure, isPublishableQuestion, validateVideo, isPublishableVideo, analyzeQuizQuestion } from '../src/content/schema.js';
const source = { id: 'src-hand-hygiene', title: 'Guideline', organization: 'Health authority', url: 'https://example.org/guideline', accessedAt: '2026-12-10' };
const procedure = {
  id: 'hand-hygiene', title: 'Hand hygiene', summary: 'Learning resource.', category: 'Infection prevention', level: 'Basic', population: 'Adults',
  author: 'Clinical content team', intendedLearner: 'Nursing learners', scope: 'Educational scope; follow local policy.',
  purpose: 'Reduce transfer of microorganisms between care activities.', indications: 'Before clean or aseptic tasks and when indicated by infection-prevention guidance.',
  equipment: 'Approved hand hygiene facilities or product.', steps: ['Wet hands where required by the selected method.', 'Apply product and complete the approved hand hygiene sequence.', 'Allow hands to dry fully.'],
  safetyPrecautions: ['Do not substitute gloves for hand hygiene.', 'Use the product and technique approved by the facility.'],
  sources: [source],
  evidenceClaims: [{ id: 'claim-hh-prep', section: 'Preparation', population: 'Adults', statement: 'Hand hygiene is required before the clean procedure.', sourceId: source.id }],
  review: { status: 'approved', reviewerRole: 'Qualified clinical reviewer', approvedAt: '2026-12-10', version: '1.0', nextReviewAt: '2027-12-10' }
};
const question = {
  id: 'hand-hygiene-q001', procedureId: 'hand-hygiene', procedureSection: 'Preparation', evidenceClaimIds: ['claim-hh-prep'],
  competencyId: 'HH-PREP-01', population: 'Adults', track: 'Basic', level: 1,
  stem: 'Before preparing a clean procedure, which action reduces transfer of microorganisms?',
  options: [
    { id: 'a', text: 'Perform hand hygiene', rationale: 'Hand hygiene reduces transfer of microorganisms before the clean procedure.' },
    { id: 'b', text: 'Rely on gloves without hand hygiene', rationale: 'Gloves do not replace hand hygiene and may be contaminated during donning.' }
  ],
  correctOptionId: 'a', explanation: 'Follow the applicable infection-prevention guidance.',
  sources: [{ ...source, sourceId: source.id }],
  review: { status: 'approved', reviewerRole: 'Qualified clinical reviewer', approvedAt: '2026-12-10', version: '1.0', nextReviewAt: '2027-12-10' }
};
test('approved learner procedure requires only the five agreed teaching sections plus governance metadata', () => {
  const concise = {
    id: 'hand-hygiene-concise', title: 'Hand hygiene', summary: 'Learning resource.', category: 'Infection prevention', level: 'Basic', population: 'Adults',
    author: 'Clinical content team', purpose: 'Reduce microorganism transmission.', indications: 'Before clean procedures.',
    equipment: ['Approved hand hygiene product', 'Running water where required'], steps: ['Complete the approved hand hygiene sequence.'],
    safetyPrecautions: ['Do not use gloves as a substitute for hand hygiene.'],
    sources: [source],
    evidenceClaims: [{ id: 'claim-concise', section: 'Step-by-step procedure', population: 'Adults', statement: 'Use the approved hand hygiene sequence.', sourceId: source.id }],
    review: { status: 'approved', reviewerRole: 'Qualified clinical reviewer', approvedAt: '2026-12-10', version: '1.0', nextReviewAt: '2027-12-10' }
  };
  assert.deepEqual(validateProcedure(concise), []);
  assert.equal(isPublishableProcedure(concise), true);
  assert.ok(validateProcedure({ ...concise, purpose: '' }).some(error => error.includes('purpose')));
  assert.ok(validateProcedure({ ...concise, safetyPrecautions: [] }).some(error => error.includes('safetyPrecautions')));
});
test('draft procedures validate but cannot publish', () => {
  const draft = { ...procedure, review: { status: 'draft' } };
  assert.deepEqual(validateProcedure(draft), []);
  assert.equal(isPublishableProcedure(draft), false);
});
test('approved procedure requires population, source and traceable evidence claims', () => {
  const invalid = { ...procedure, population: '', sources: [], evidenceClaims: [], review: { status: 'approved' } };
  const errors = validateProcedure(invalid);
  assert.ok(errors.some(error => error.includes('population')));
  assert.ok(errors.some(error => error.includes('evidence claims')));
  assert.equal(isPublishableProcedure(invalid), false);
});
test('approved question passes only with exact approved procedure and evidence claim linkage', () => {
  assert.deepEqual(validateQuizQuestion(question, [procedure]), []);
  assert.equal(isPublishableQuestion(question, [procedure]), true);
  assert.ok(validateQuizQuestion({ ...question, procedureId: 'missing' }, [procedure]).includes('Quiz question must reference an existing procedure.'));
});
test('approved question cannot link to a draft or invalid procedure', () => {
  const draft = { ...procedure, review: { status: 'draft' } };
  assert.ok(validateQuizQuestion(question, [draft]).some(error => error.includes('fully valid approved procedure')));
  const invalid = { ...procedure, evidenceClaims: [] };
  assert.ok(validateQuizQuestion(question, [invalid]).some(error => error.includes('fully valid approved procedure')));
});
test('approved question population and track must match the approved procedure', () => {
  assert.ok(validateQuizQuestion({ ...question, population: 'Children' }, [procedure]).some(error => error.includes('population must match')));
  assert.ok(validateQuizQuestion({ ...question, track: 'Advanced' }, [procedure]).some(error => error.includes('track must match')));
});
test('evidence claim IDs, procedure section and cited source must support the item', () => {
  assert.ok(validateQuizQuestion({ ...question, evidenceClaimIds: ['unknown'] }, [procedure]).some(error => error.includes('evidence claim ID must exist')));
  assert.ok(validateQuizQuestion({ ...question, procedureSection: 'Aftercare' }, [procedure]).some(error => error.includes('section must match')));
  assert.ok(validateQuizQuestion({ ...question, sources: [{ ...source, url: 'https://example.org/other', sourceId: source.id }] }, [procedure]).some(error => error.includes('exact procedure sources')));
  assert.ok(validateQuizQuestion({ ...question, sources: [{ ...source, id: 'unlinked-source', sourceId: 'unlinked-source' }] }, [procedure]).some(error => error.includes('exact procedure sources')));
});
test('quiz answer options require unique IDs and a matching correct answer', () => {
  const invalid = { ...question, correctOptionId: 'missing', options: [...question.options, { id: 'a', text: 'Duplicate' }] };
  assert.ok(validateQuizQuestion(invalid, [procedure]).length >= 2);
});
test('approved questions require distinct rationales and competency mapping', () => {
  const invalid = { ...question, competencyId: '', procedureSection: '', options: question.options.map(option => ({ ...option, rationale: 'Same rationale.' })) };
  const errors = validateQuizQuestion(invalid, [procedure]);
  assert.ok(errors.some(error => error.includes('competency ID')));
  assert.ok(errors.some(error => error.includes('procedure section')));
  assert.ok(errors.some(error => error.includes('distinct rationale')));
});
test('generic quiz filler stems are rejected even if the remaining metadata is complete', () => {
  for (const stem of ['What should the nurse do?', 'Which step comes next?', 'Which statement is correct?']) {
    assert.ok(validateQuizQuestion({ ...question, stem }, [procedure]).some(error => error.includes('generic stem')));
  }
});
test('numeric clinical claims require population-matched approval linked to selected evidence', () => {
  const numeric = { ...question, stem: 'The monitor displays 88%. Which action is supported by the approved procedure?' };
  assert.ok(validateQuizQuestion(numeric, [procedure]).some(error => error.includes('Numeric clinical claims')));
  const approved = { ...numeric, thresholdApproval: { authority: 'Facility-approved observation chart', reference: 'Edition 2, section 4', approvedAt: '2026-12-10', population: 'Adults', claimId: 'claim-hh-prep', sourceId: source.id } };
  assert.ok(!validateQuizQuestion(approved, [procedure]).some(error => error.includes('Numeric clinical claims')));
  assert.ok(validateQuizQuestion({ ...approved, thresholdApproval: { ...approved.thresholdApproval, population: 'Children' } }, [procedure]).some(error => error.includes('Numeric clinical claims')));
  assert.ok(validateQuizQuestion({ ...approved, thresholdApproval: { ...approved.thresholdApproval, claimId: 'unlinked' } }, [procedure]).some(error => error.includes('Numeric clinical claims')));
});
test('quiz analysis warns on possible near-duplicates sharing a competency and missing evidence claims', () => {
  const similar = { ...question, id: 'q002', stem: 'Before starting a clean procedure, which action helps prevent microorganism transfer?', evidenceClaimIds: [] };
  const warnings = analyzeQuizQuestion(similar, [question]);
  assert.ok(warnings.some(warning => warning.includes('near-duplicate')));
  assert.ok(warnings.some(warning => warning.includes('Missing evidence claim linkage')));
});
test('content collection rejects duplicate stable IDs and duplicate stems', () => {
  const duplicate = { ...question, id: 'q003' };
  const errors = validateContentCollection({ procedures: [procedure, procedure], questions: [question, duplicate] });
  assert.ok(errors.includes('Procedure IDs must be unique.'));
  assert.ok(errors.includes('Question 2: Duplicate stem detected: hand-hygiene-q001.'));
});
test('research leads remain separate from empty publishable collections', async () => {
  const data = await import('../src/content/registry.js');
  assert.deepEqual(data.governedProcedures, []);
  assert.deepEqual(data.governedQuestions, []);
  assert.deepEqual(data.governedVideos, []);
  assert.ok(data.sourceRegistry.every(item => item.verificationStatus !== 'approved'));
});
const approvedVideo = {
  id: 'hand-hygiene-video', title: 'Hand hygiene demonstration', procedureId: 'hand-hygiene', track: 'Basic', population: 'Adults',
  embedUrl: 'https://www.youtube-nocookie.com/embed/example', rightsStatus: 'cleared',
  sources: [{ ...source, sourceId: source.id }],
  review: { status: 'approved', reviewerRole: 'Qualified clinical reviewer', approvedAt: '2026-12-10', version: '1.0', nextReviewAt: '2027-12-10' }
};
test('video embeds require approved procedure linkage, matching population/track and cleared rights', () => {
  assert.deepEqual(validateVideo(approvedVideo, [procedure]), []);
  assert.equal(isPublishableVideo(approvedVideo, [procedure]), true);
  assert.ok(validateVideo({ ...approvedVideo, embedUrl: 'https://unknown-video.example/embed/1' }, [procedure]).includes('Video embed host is not on the approved publisher allowlist.'));
  assert.ok(validateVideo({ ...approvedVideo, rightsStatus: 'pending' }, [procedure]).includes('Video usage rights must be cleared before publication.'));
  assert.ok(validateVideo({ ...approvedVideo, population: 'Children' }, [procedure]).some(error => error.includes('population must match')));
  assert.ok(validateVideo({ ...approvedVideo, track: 'Advanced' }, [procedure]).some(error => error.includes('track must match')));
  assert.ok(validateVideo(approvedVideo, [{ ...procedure, review: { status: 'draft' } }]).some(error => error.includes('fully valid approved procedure')));
});
