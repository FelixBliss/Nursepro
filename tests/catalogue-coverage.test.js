import test from 'node:test';
import assert from 'node:assert/strict';
import { procedures } from '../src/data.js';
import { learningProcedures, learningContentCoverage } from '../src/content/learning-content.js';

test('legacy preview catalogue remains unique and the learner catalogue exposes all 183 records', () => {
  assert.equal(procedures.length, 120);
  assert.equal(new Set(procedures.map(item => item.id)).size, procedures.length);
  assert.ok(procedures.every(item => ['Basic', 'Advanced'].includes(item.level)));
  assert.equal(learningProcedures.length, 183);
  assert.equal(new Set(learningProcedures.map(item => item.id)).size, 183);
  assert.equal(learningContentCoverage.procedureCount, 183);
  assert.equal(learningContentCoverage.basicProcedureCount, 128);
  assert.equal(learningContentCoverage.advancedProcedureCount, 55);
});

test('learner catalogue has no duplicate IDs or removed discharge-planning entry', () => {
  const ids = new Set(learningProcedures.map(item => item.id));
  assert.equal(ids.size, learningProcedures.length);
  assert.ok(!ids.has('B-073'));
  for (const item of learningProcedures) {
    assert.ok(item.id && item.title?.trim());
    assert.ok(['Basic', 'Advanced'].includes(item.level));
    assert.ok(item.category?.trim());
    assert.ok(item.summary?.trim());
  }
});

test('routine foundational procedures and specialist procedures remain in the intended tracks', () => {
  const byId = new Map(learningProcedures.map(item => [item.id, item]));
  for (const id of ['B-115','B-120','B-121','B-122','B-123','B-124','B-125','B-126','B-127','B-128','B-129']) {
    assert.equal(byId.get(id)?.level, 'Basic', id + ' must be Basic');
  }
  for (const id of ['A-055','A-056','A-057','A-058','A-059','A-060']) {
    assert.equal(byId.get(id)?.level, 'Advanced', id + ' must be Advanced');
  }
  assert.ok(!byId.has('A-001'), 'Peripheral IV cannulation must not remain in the Advanced track');
});

test('every populated learner guide has all five structured sections', () => {
  const populated = learningProcedures.filter(item => item.contentReady);
  assert.ok(populated.length > 0);
  for (const item of populated) {
    assert.ok(item.content?.purpose?.trim(), item.id + ' purpose');
    for (const field of ['indications','equipment','steps','safetyPrecautions']) {
      assert.ok(Array.isArray(item.content[field]) && item.content[field].length > 0, item.id + ' ' + field);
    }
  }
});
