import test from 'node:test';
import assert from 'node:assert/strict';
import {
  learningProcedures,
  learningQuestions,
  learningContentCoverage,
  quizBankCoverage
} from '../src/content/learning-content.js';

test('the app content adapter exposes the complete expanded Basic and Advanced catalogue', () => {
  assert.equal(learningContentCoverage.procedureCount, 168);
  assert.equal(learningContentCoverage.basicProcedureCount, 114);
  assert.equal(learningContentCoverage.advancedProcedureCount, 54);
  assert.equal(learningContentCoverage.basicGuidesWithFullContent, 114);
  assert.equal(learningContentCoverage.advancedGuidesWithFullContent, 54);
  assert.equal(learningContentCoverage.proceduresWithFullGuide, 168);
  assert.deepEqual(learningContentCoverage.proceduresAwaitingStepContent, []);
  assert.equal(new Set(learningProcedures.map(item => item.id)).size, 168);
});

test('all 200 questions are connected to an existing procedure and distributed by track', () => {
  const procedureIds = new Set(learningProcedures.map(item => item.id));
  assert.equal(learningContentCoverage.questionCount, 200);
  assert.equal(learningContentCoverage.basicQuestionCount, 100);
  assert.equal(learningContentCoverage.advancedQuestionCount, 100);
  assert.deepEqual(quizBankCoverage.Basic.questionsPerLevel, Array(10).fill(10));
  assert.deepEqual(quizBankCoverage.Advanced.questionsPerLevel, Array(10).fill(10));
  for (const question of learningQuestions) {
    assert.ok(procedureIds.has(question.procedureId), 'Missing linked procedure for ' + question.id);
    assert.equal(question.options.length, 4);
    assert.ok(question.sources.length > 0);
    assert.ok(question.explanation);
  }
});

test('all 147 procedure topics now have complete five-part structured guides', () => {
  assert.ok(learningProcedures.every(item => item.contentReady));
  for (const procedure of learningProcedures.filter(item => item.contentReady)) {
    assert.ok(procedure.content.purpose);
    assert.ok(procedure.content.indications.length);
    assert.ok(procedure.content.equipment.length);
    assert.ok(procedure.content.steps.length);
    assert.ok(procedure.content.safetyPrecautions.length);
  }
});

test('video links are mapped to procedure-specific external resources', () => {
  for (const procedure of learningProcedures) {
    for (const video of procedure.videoResources) {
      assert.ok(video.url?.startsWith('https://'));
      assert.ok(video.title);
    }
  }
});


test('the basic catalogue excludes low-value height and weight measurement topics', () => {
  const byId = new Map(learningProcedures.map(item => [item.id, item]));
  assert.equal(byId.get('B-015').title, 'Peripheral IV cannula flushing and patency assessment');
  assert.equal(byId.get('B-016').title, 'Peripheral IV cannula dressing change and securement care');
  assert.ok(!learningProcedures.some(item => /body weight measurement|height measurement/i.test(item.title)));
});

test('all Basic procedure topics now have the five structured guide sections', () => {
  const basic = learningProcedures.filter(item => item.level === 'Basic');
  assert.equal(basic.length, 114);
  assert.ok(basic.every(item => item.contentReady));
});

test('the additional RGN catalogue imports 35 topics and 31 matching practical videos', () => {
  const imported = learningProcedures.filter(procedure =>
    (procedure.id.startsWith('B-') && Number(procedure.id.slice(2)) >= 69 && Number(procedure.id.slice(2)) <= 100) ||
    (procedure.id.startsWith('A-') && Number(procedure.id.slice(2)) >= 45 && Number(procedure.id.slice(2)) <= 47)
  );
  assert.equal(imported.length, 35);
  assert.equal(imported.filter(procedure => procedure.videoResources.length > 0).length, 31);
  assert.ok(imported.every(procedure => procedure.videoResources.every(video => video.procedureId === procedure.id)));
  assert.equal(learningContentCoverage.videosLinked, 143);
});


test('the Lippincott, Skyscape Medpresso and MSD topic expansion is included as complete nursing guides', () => {
  const referenceTopics = learningProcedures.filter(procedure =>
    (procedure.id.startsWith('B-') && Number(procedure.id.slice(2)) >= 101) ||
    (procedure.id.startsWith('A-') && Number(procedure.id.slice(2)) >= 48)
  );
  assert.equal(referenceTopics.length, 21);
  assert.ok(referenceTopics.every(procedure => procedure.contentReady && procedure.sources.length > 0));
});
