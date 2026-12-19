import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizePreferences, normalizeSavedProcedures } from '../src/learner-storage.js';

test('saved procedure storage ignores malformed, duplicate and unknown IDs', () => {
  const valid = new Set(['B-001', 'B-002', 'A-001']);
  assert.deepEqual(normalizeSavedProcedures(['B-001', 'B-001', 'unknown', 12, 'A-001'], valid), ['B-001', 'A-001']);
  assert.deepEqual(normalizeSavedProcedures('B-001', valid), []);
  assert.deepEqual(normalizeSavedProcedures(null, valid), []);
});

test('accessibility preferences restore only valid boolean values', () => {
  const defaults = { largeText: false, reduceMotion: false, highContrast: false };
  assert.deepEqual(normalizePreferences({ largeText: true, reduceMotion: 'yes', extra: true }, defaults), {
    largeText: true, reduceMotion: false, highContrast: false
  });
  assert.deepEqual(normalizePreferences(null, defaults), defaults);
  assert.deepEqual(normalizePreferences(['invalid'], defaults), defaults);
});
