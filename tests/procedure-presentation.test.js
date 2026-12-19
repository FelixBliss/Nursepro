import test from 'node:test';
import assert from 'node:assert/strict';
import { flattenContentItems, formatContentItem } from '../src/procedure-presentation.js';

test('procedure detail list flattens nested indication arrays into individual entries', () => {
  assert.deepEqual(flattenContentItems(['Purpose statement', ['Indication one', 'Indication two']]), [
    'Purpose statement', 'Indication one', 'Indication two'
  ]);
});

test('procedure detail list removes empty values without dropping valid text', () => {
  assert.deepEqual(flattenContentItems([null, '', ['Equipment item', undefined], 'Safety point']), [
    'Equipment item', 'Safety point'
  ]);
});

test('procedure detail formatter supports plain strings and structured text entries', () => {
  assert.equal(formatContentItem('Clean the site'), 'Clean the site');
  assert.equal(formatContentItem({ text: 'Check patient identity' }), 'Check patient identity');
  assert.equal(formatContentItem({ note: 'Document findings' }), '{"note":"Document findings"}');
});
