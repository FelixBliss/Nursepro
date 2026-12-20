import test from 'node:test';
import assert from 'node:assert/strict';
import { procedures } from '../src/data.js';
import { learningProcedures } from '../src/content/learning-content.js';

test('legacy catalogue preview contains 64 Basic and 40 Advanced records', () => {
  assert.equal(procedures.length, 104);
  assert.equal(procedures.filter(item => item.level === 'Basic').length, 64);
  assert.equal(procedures.filter(item => item.level === 'Advanced').length, 40);
});

test('legacy catalogue preview IDs are complete, unique and stable', () => {
  const ids = new Set(procedures.map(item => item.id));
  assert.equal(ids.size, 104);
  for (let i = 1; i <= 60; i += 1) assert.ok(ids.has(`B-${String(i).padStart(3, '0')}`));
  for (const id of ['B-061', 'B-062', 'B-067', 'B-068']) assert.ok(ids.has(id));
  for (let i = 1; i <= 40; i += 1) assert.ok(ids.has(`A-${String(i).padStart(3, '0')}`));
});

test('learner content adapter exposes the expanded 114 Basic and 54 Advanced guides', () => {
  assert.equal(learningProcedures.length, 168);
  assert.equal(learningProcedures.filter(item => item.level === 'Basic').length, 114);
  assert.equal(learningProcedures.filter(item => item.level === 'Advanced').length, 54);
  assert.ok(learningProcedures.every(item => item.contentReady));
});

test('legacy catalogue previews do not imply clinical approval or publish procedure steps', () => {
  for (const item of procedures) {
    assert.ok(!Object.hasOwn(item, 'steps'));
    if (['B-015', 'B-016'].includes(item.id)) {
      assert.equal(item.status, 'Learning guide available');
      assert.equal(item.duration, 'Structured guide');
    } else {
      assert.equal(item.status, 'Evidence mapped — clinical approval pending');
      assert.equal(item.duration, 'Approval pending');
      assert.ok(item.summary.length > 0);
    }
  }
});
