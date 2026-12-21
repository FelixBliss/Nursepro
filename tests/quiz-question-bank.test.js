import test from 'node:test';
import assert from 'node:assert/strict';
import {
  basicDraftQuestions,
  advancedDraftQuestions,
  draftQuestionBank,
  quizBankCoverage,
  quizBankGovernance
} from '../src/content/drafts/quiz-question-bank.js';

test('quiz bank contains exactly 100 Basic and 100 Advanced questions', () => {
  assert.equal(basicDraftQuestions.length, 100);
  assert.equal(advancedDraftQuestions.length, 100);
  assert.equal(draftQuestionBank.length, 200);
});

test('each track covers every procedure in its question-bank scope and has ten questions in each of ten levels', () => {
  for (const [track, bank, coverage, expectedProcedures] of [
    ['Basic', basicDraftQuestions, quizBankCoverage.Basic, 68],
    ['Advanced', advancedDraftQuestions, quizBankCoverage.Advanced, 39]
  ]) {
    assert.equal(coverage.procedureCount, expectedProcedures, track + ' procedure count');
    assert.equal(new Set(coverage.coveredProcedureIds).size, expectedProcedures, track + ' topic coverage');
    assert.deepEqual(coverage.questionsPerLevel, Array(10).fill(10), track + ' level distribution');
    assert.equal(new Set(bank.map(question => question.id)).size, 100, track + ' question IDs');
    for (const procedureId of coverage.coveredProcedureIds) {
      assert.ok(bank.some(question => question.procedureId === procedureId), track + ' missing ' + procedureId);
    }
    assert.ok(bank.every(question => question.track === track), track + ' questions must stay in their selected track');
    assert.ok(bank.every(question => question.procedureId.startsWith(track === 'Basic' ? 'B-' : 'A-')), track + ' questions must reference only matching procedure IDs');
  }
});

test('every question is source-attributed, mapped and locked as a draft', () => {
  assert.equal(new Set(draftQuestionBank.map(question => question.id)).size, 200);
  for (const question of draftQuestionBank) {
    assert.ok(question.procedureId);
    assert.ok(question.sources.length > 0);
    assert.ok(question.sources.every(source => source.id && source.title && source.organization && /^https:\/\//.test(source.url)));
    assert.equal(question.review.status, 'owner_review');
    assert.equal(question.sourceProvenance.originalQuestionCopied, false);
    assert.equal(question.options.length, 4);
    assert.equal(question.options.filter(option => option.id === question.correctOptionId).length, 1);
    assert.ok(question.level >= 1 && question.level <= 10);
  }
});

test('question bank is available for owner-led review without claiming clinical approval', () => {
  assert.equal(quizBankGovernance.status, 'owner_review');
  assert.equal(quizBankGovernance.learnerVisible, true);
  assert.equal(quizBankGovernance.publicationLocked, false);
  assert.equal(quizBankGovernance.clinicalApprovalRequired, false);
  assert.ok(quizBankGovernance.note.includes('educational material'));
});
