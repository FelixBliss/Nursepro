import test from 'node:test';
import assert from 'node:assert/strict';
import { sourceRegistry } from '../src/content/registry.js';

test('source registry contains no sparse entries or duplicate IDs', () => {
  assert.ok(sourceRegistry.length > 0);
  assert.ok(Array.from({ length: sourceRegistry.length }, (_, index) => index in sourceRegistry).every(Boolean), 'Registry array must not contain sparse entries.');
  assert.ok(sourceRegistry.every(source => source && source.id && source.title && source.organization));
  assert.equal(new Set(sourceRegistry.map(source => source.id)).size, sourceRegistry.length);
});

test('every source registry entry has a secure URL', () => {
  assert.ok(sourceRegistry.every(source => /^https:\/\//.test(source.url)));
});
