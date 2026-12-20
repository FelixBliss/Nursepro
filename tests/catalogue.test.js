import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProcedures, findProcedureMatch } from '../src/catalogue.js';

const items = [
  {
    id: 'hand',
    title: 'Hand hygiene',
    category: 'Infection prevention',
    level: 'Basic',
    summary: 'Reduce transfer of microorganisms between care activities.',
    learningOutcomes: ['Recognize moments for hand decontamination']
  },
  { id: 'iv', title: 'Peripheral IV cannulation', category: 'Vascular access', level: 'Advanced' },
  { id: 'ecg', title: '12-lead ECG acquisition', category: 'Cardiac assessment', level: 'Advanced' }
];

test('filters the catalogue by learning track', () => {
  assert.deepEqual(filterProcedures(items, { level: 'Basic' }).map(x => x.id), ['hand']);
});

test('filters by category and case-insensitive search', () => {
  assert.deepEqual(filterProcedures(items, { level: 'Advanced', category: 'Cardiac assessment', query: 'ECG' }).map(x => x.id), ['ecg']);
});

test('Learning search matches procedure titles, not guide content', () => {
  assert.deepEqual(filterProcedures(items, { query: 'hand hygiene' }).map(x => x.id), ['hand']);
  assert.deepEqual(filterProcedures(items, { query: 'microorganisms' }).map(x => x.id), []);
  assert.deepEqual(filterProcedures(items, { query: 'decontamination' }).map(x => x.id), []);
});

test('returns an empty list when no procedure matches', () => {
  assert.deepEqual(filterProcedures(items, { level: 'Basic', query: 'catheter' }), []);
});

test('topic lookup helper remains safe for optional content fields', () => {
  assert.equal(findProcedureMatch(items, 'vascular access').id, 'iv');
  assert.equal(findProcedureMatch(items, 'transfer of microorganisms').id, 'hand');
  assert.equal(findProcedureMatch(items, 'unknown procedure'), null);
  assert.equal(findProcedureMatch(items, '  '), null);
});

test('search safely handles records without optional summaries or learning outcomes', () => {
  const minimal = [{ id: 'basic', title: 'Patient positioning', category: 'Comfort', level: 'Basic' }];
  assert.deepEqual(filterProcedures(minimal, { query: 'positioning' }).map(x => x.id), ['basic']);
  assert.equal(findProcedureMatch(minimal, 'comfort').id, 'basic');
});
