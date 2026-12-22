import test from 'node:test';
import assert from 'node:assert/strict';
import { learningProcedures, learningQuestions, learningContentCoverage, quizBankCoverage } from '../src/content/learning-content.js';
import { videoResourceCandidates } from '../src/content/video-resources.js';
import { getVideoEmbedUrl } from '../src/platform/video-links.js';

test('the app content adapter exposes the complete 183-record Basic and Advanced catalogue', () => {
  assert.equal(learningContentCoverage.procedureCount, 183);
  assert.equal(learningContentCoverage.basicProcedureCount, 128);
  assert.equal(learningContentCoverage.advancedProcedureCount, 55);
  assert.equal(new Set(learningProcedures.map(item => item.id)).size, 183);
  assert.ok(learningContentCoverage.proceduresWithFullGuide > 0);
});

test('the question bank contains 200 questions split evenly across both tracks', () => {
  assert.equal(learningContentCoverage.questionCount, 200);
  assert.equal(learningContentCoverage.basicQuestionCount, 100);
  assert.equal(learningContentCoverage.advancedQuestionCount, 100);
  assert.deepEqual(quizBankCoverage.Basic.questionsPerLevel, Array(10).fill(10));
  assert.deepEqual(quizBankCoverage.Advanced.questionsPerLevel, Array(10).fill(10));
  const ids = new Set(learningProcedures.map(item => item.id));
  for (const question of learningQuestions) {
    assert.ok(ids.has(question.procedureId), 'Missing linked procedure for ' + question.id);
    assert.equal(question.options.length, 4);
    assert.ok(question.sources.length > 0);
    assert.ok(question.explanation);
  }
});

test('every populated guide has purpose, indications, equipment, steps and safety precautions', () => {
  for (const procedure of learningProcedures.filter(item => item.contentReady)) {
    assert.ok(procedure.content.purpose);
    assert.ok(procedure.content.indications.length);
    assert.ok(procedure.content.equipment.length);
    assert.ok(procedure.content.steps.length);
    assert.ok(procedure.content.safetyPrecautions.length);
  }
});

test('all mapped video candidates are available on the matching learner procedure with secure destinations', () => {
  assert.ok(learningContentCoverage.videosLinked > 0);
  assert.ok(learningProcedures.some(procedure => procedure.videoResources.some(video => video.status === 'editorial_review_required')));
  for (const procedure of learningProcedures) {
    for (const video of procedure.videoResources) {
      assert.equal(video.procedureId, procedure.id);
      assert.deepEqual(video.procedureIds, [procedure.id]);
      assert.equal(video.track, procedure.level);
      assert.ok(video.url?.startsWith('https://'));
      assert.ok(video.title);
    }
  }
});


test('previously external thumbnail videos are assigned to their matching Basic or Advanced procedures', () => {
  const expected = [
    ['appskep-pressure-dressing-b109', 'B-109', 'Basic'],
    ['nursing-com-thoracentesis-a051', 'A-051', 'Advanced'],
    ['vumc-paracentesis-a052', 'A-052', 'Advanced'],
    ['ebmt-bone-marrow-aspiration-a053', 'A-053', 'Advanced'],
    ['chest-tube-insertion-a054', 'A-054', 'Advanced']
  ];
  for (const [videoId, procedureId, track] of expected) {
    const video = videoResourceCandidates.find(item => item.id === videoId);
    const procedure = learningProcedures.find(item => item.id === procedureId);
    assert.ok(video, 'Missing video candidate ' + videoId);
    assert.ok(procedure, 'Missing procedure ' + procedureId);
    assert.equal(video.procedureId, procedureId);
    assert.equal(video.track, track);
    assert.ok(getVideoEmbedUrl(video), 'Missing supported in-app player endpoint for ' + videoId);
    assert.ok(procedure.videoResources.some(item => item.id === videoId), 'Video is not linked to ' + procedureId);
  }
});

test('the Basic catalogue excludes low-value height and weight measurement topics', () => {
  const byId = new Map(learningProcedures.map(item => [item.id, item]));
  assert.equal(byId.get('B-015')?.title, 'Peripheral IV cannula flushing and patency assessment');
  assert.equal(byId.get('B-016')?.title, 'Peripheral IV cannula dressing change and securement care');
  assert.ok(!learningProcedures.some(item => /body weight measurement|height measurement/i.test(item.title)));
});

test('the RGN and reference imports are retained in the expanded learner catalogue', () => {
  assert.ok(learningProcedures.some(item => item.id === 'B-069'));
  assert.ok(learningProcedures.some(item => item.id === 'B-100'));
  assert.ok(learningProcedures.some(item => item.id === 'A-055'));
  assert.ok(learningProcedures.some(item => item.id === 'B-129'));
  assert.ok(learningProcedures.some(item => item.id === 'B-115'));
});

test('the four flagged procedure video links match the correct skills', () => {
  const byId = new Map(learningProcedures.map(item => [item.id, item]));
  const videoById = id => videoResourceCandidates.find(item => item.id === id);
  const gastrostomy = byId.get('B-125');
  const suprapubic = byId.get('B-126');
  const condom = byId.get('B-127');
  const stockings = byId.get('B-128');

  assert.ok(gastrostomy && condom && stockings && suprapubic);
  assert.ok(gastrostomy.videoResources.some(video => video.id === 'zorgwijs-peg-button-care-a039'));
  assert.ok(getVideoEmbedUrl(videoById('zorgwijs-peg-button-care-a039')));
  assert.equal(suprapubic.videoResources.length, 0, 'No unsuitable suprapubic video should be linked');
  assert.ok(condom.videoResources.some(video => video.id === 'uab-condom-catheter-application-b127'));
  assert.ok(getVideoEmbedUrl(videoById('uab-condom-catheter-application-b127')));
  assert.ok(stockings.videoResources.some(video => video.id === 'cna-antiembolism-stocking-application-b128'));
  assert.ok(getVideoEmbedUrl(videoById('cna-antiembolism-stocking-application-b128')));
  assert.equal(videoById('zorgwijs-suprapubic-catheter-care-b126'), undefined, 'Unsuitable candidate must not remain in the learner video catalogue');
});
