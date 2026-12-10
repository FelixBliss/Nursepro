import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProcedures, findProcedureMatch } from '../src/catalogue.js';

const items = [
  { id: 'hand', title: 'Hand hygiene', category: 'Infection prevention', level: 'Basic' },
  { id: 'iv', title: 'Peripheral IV cannulation', category: 'Vascular access', level: 'Advanced' },
  { id: 'ecg', title: '12-lead ECG acquisition', category: 'Cardiac assessment', level: 'Advanced' }
];

test('filters the catalogue by learning track', () => {
  assert.deepEqual(filterProcedures(items, { level: 'Basic' }).map(x => x.id), ['hand']);
});

test('filters by category and case-insensitive search', () => {
  assert.deepEqual(filterProcedures(items, { level: 'Advanced', category: 'Cardiac assessment', query: 'ECG' }).map(x => x.id), ['ecg']);
});

test('returns an empty list when no procedure matches', () => {
  assert.deepEqual(filterProcedures(items, { level: 'Basic', query: 'catheter' }), []);
});

test('assistant catalogue lookup returns a matching item, not clinical advice', () => {
  assert.equal(findProcedureMatch(items, 'vascular access').id, 'iv');
  assert.equal(findProcedureMatch(items, 'unknown procedure'), null);
  assert.equal(findProcedureMatch(items, '  '), null);
});
