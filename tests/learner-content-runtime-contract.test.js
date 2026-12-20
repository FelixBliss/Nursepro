import test from 'node:test';
import assert from 'node:assert/strict';
import { learningProcedures, learningQuestions } from '../src/content/learning-content.js';

const proceduresById = new Map(learningProcedures.map(procedure => [procedure.id, procedure]));

test('every learner procedure has renderable guide sections and metadata', () => {
  assert.equal(proceduresById.size, 168);
  for (const procedure of learningProcedures) {
    assert.ok(procedure.title?.trim(), procedure.id + ' title');
    assert.ok(['Basic', 'Advanced'].includes(procedure.level), procedure.id + ' track');
    assert.ok(procedure.category?.trim(), procedure.id + ' category');
    assert.ok(procedure.summary?.trim(), procedure.id + ' summary');
    assert.ok(procedure.contentReady, procedure.id + ' guide readiness');
    const content = procedure.content;
    assert.ok(content.purpose?.trim(), procedure.id + ' purpose');
    for (const field of ['indications', 'equipment', 'steps', 'safetyPrecautions']) {
      assert.ok(Array.isArray(content[field]) && content[field].length > 0, procedure.id + ' ' + field);
      assert.ok(content[field].every(item => typeof item === 'string' && item.trim()), procedure.id + ' blank ' + field + ' item');
    }
  }
});

test('every available procedure video is linked to the same procedure and learning track', () => {
  assert.equal(learningProcedures.filter(procedure => procedure.videoResources.length > 0).length, 143);
  for (const procedure of learningProcedures) {
    for (const video of procedure.videoResources) {
      const mappedProcedureIds = Array.isArray(video.procedureIds) ? video.procedureIds : [video.procedureId];
      assert.ok(mappedProcedureIds.includes(procedure.id), video.id + ' procedure mapping');
      assert.ok(mappedProcedureIds.every(id => proceduresById.has(id)), video.id + ' mapped procedure IDs must exist');
      assert.equal(video.procedureId, procedure.id, video.id + ' must resolve to the guide currently displaying it');
      assert.equal(video.track, procedure.level, video.id + ' track mapping');
      assert.ok(video.title?.trim(), video.id + ' title');
      assert.ok(/^https:\/\//.test(video.url), video.id + ' secure URL');
    }
  }
});

test('every quiz question has four distinct usable options and one valid answer key', () => {
  assert.equal(learningQuestions.length, 200);
  for (const question of learningQuestions) {
    assert.ok(proceduresById.has(question.procedureId), question.id + ' linked procedure');
    const procedure = proceduresById.get(question.procedureId);
    assert.equal(question.track, procedure.level, question.id + ' track matches procedure');
    assert.ok(question.level >= 1 && question.level <= 10, question.id + ' level');
    assert.equal(question.options.length, 4, question.id + ' option count');
    assert.equal(new Set(question.options.map(option => option.id)).size, 4, question.id + ' option IDs must be unique');
    assert.ok(question.options.every(option => option.text?.trim() && option.rationale?.trim()), question.id + ' option text/rationale');
    assert.equal(question.options.filter(option => option.id === question.correctOptionId).length, 1, question.id + ' answer key');
    assert.ok(question.stem?.trim(), question.id + ' question stem');
    assert.ok(question.explanation?.trim(), question.id + ' explanation');
  }
});
