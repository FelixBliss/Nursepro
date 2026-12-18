import test from 'node:test';
import assert from 'node:assert/strict';
import {
  learningProcedures,
  learningQuestions,
  learningContentCoverage,
  quizBankCoverage
} from '../src/content/learning-content.js';

test('the app content adapter exposes the complete 66 Basic and 44 Advanced catalogue', () => {
  assert.equal(learningContentCoverage.procedureCount, 110);
  assert.equal(learningContentCoverage.basicProcedureCount, 66);
  assert.equal(learningContentCoverage.advancedProcedureCount, 44);
  assert.equal(learningContentCoverage.basicGuidesWithFullContent, 66);
  assert.equal(learningContentCoverage.advancedGuidesWithFullContent, 44);
  assert.equal(learningContentCoverage.proceduresWithFullGuide, 110);
  assert.deepEqual(learningContentCoverage.proceduresAwaitingStepContent, []);
  assert.equal(new Set(learningProcedures.map(item => item.id)).size, 110);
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

test('all 110 procedure topics now have complete five-part structured guides', () => {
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
  assert.equal(basic.length, 66);
  assert.ok(basic.every(item => item.contentReady));
});

test('every Basic and Advanced procedure has at least one mapped practical-video resource', () => {
  const proceduresWithoutVideo = learningProcedures.filter(procedure => procedure.videoResources.length === 0);
  assert.deepEqual(proceduresWithoutVideo.map(procedure => procedure.id), []);
  assert.equal(learningContentCoverage.videosLinked, 110);
});
