import test from 'node:test';
import assert from 'node:assert/strict';
import { learningProcedures, learningQuestions } from '../src/content/learning-content.js';

const proceduresById = new Map(learningProcedures.map(procedure => [procedure.id, procedure]));

test('all learner procedures have unique IDs, renderable metadata and valid tracks', () => {
  assert.equal(proceduresById.size, 183);
  assert.equal(learningProcedures.filter(item => item.level === 'Basic').length, 128);
  assert.equal(learningProcedures.filter(item => item.level === 'Advanced').length, 55);
  assert.ok(learningProcedures.some(procedure => procedure.videoResources.length > 0), 'procedure catalogue exposes mapped video resources');
  for (const procedure of learningProcedures) {
    assert.ok(procedure.title?.trim(), procedure.id + ' title');
    assert.ok(['Basic','Advanced'].includes(procedure.level), procedure.id + ' track');
    assert.ok(procedure.category?.trim(), procedure.id + ' category');
    assert.ok(procedure.summary?.trim(), procedure.id + ' summary');
    if (procedure.contentReady) {
      assert.ok(procedure.content?.purpose?.trim(), procedure.id + ' purpose');
      for (const field of ['indications','equipment','steps','safetyPrecautions']) {
        assert.ok(Array.isArray(procedure.content[field]) && procedure.content[field].length > 0, procedure.id + ' ' + field);
      }
    }
  }
});

test('each linked procedure video resolves to exactly the learner procedure and track currently displaying it', () => {
  for (const procedure of learningProcedures) {
    for (const video of procedure.videoResources) {
      assert.equal(video.procedureId, procedure.id, video.id + ' procedure mapping');
      assert.deepEqual(video.procedureIds, [procedure.id], video.id + ' mapping must not retain stale IDs');
      assert.equal(video.track, procedure.level, video.id + ' learning track');
      assert.ok(video.title?.trim(), video.id + ' title');
      assert.ok(/^https:\/\//.test(video.url), video.id + ' secure URL');
    }
  }
});

test('every quiz question maps to an existing procedure and matching learning track', () => {
  assert.equal(learningQuestions.length, 200);
  for (const question of learningQuestions) {
    assert.ok(proceduresById.has(question.procedureId), question.id + ' linked procedure');
    const procedure = proceduresById.get(question.procedureId);
    assert.equal(question.track, procedure.level, question.id + ' track matches procedure');
    assert.ok(question.level >= 1 && question.level <= 10, question.id + ' level');
    assert.equal(question.options.length, 4, question.id + ' option count');
    assert.equal(new Set(question.options.map(option => option.id)).size, 4, question.id + ' option IDs');
    assert.ok(question.options.every(option => option.text?.trim() && option.rationale?.trim()), question.id + ' option text/rationale');
    assert.equal(question.options.filter(option => option.id === question.correctOptionId).length, 1, question.id + ' answer key');
    assert.ok(question.stem?.trim(), question.id + ' stem');
    assert.ok(question.explanation?.trim(), question.id + ' explanation');
  }
});
