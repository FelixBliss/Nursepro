import test from 'node:test';
import assert from 'node:assert/strict';
import { flattenContentItems, formatContentItem, splitProcedureSteps } from '../src/procedure-presentation.js';
import { learningProcedures } from '../src/content/learning-content.js';
import { videoResourceCandidates } from '../src/content/video-resources.js';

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


test('procedure steps split separate sentences into separate numbered actions', () => {
  assert.deepEqual(splitProcedureSteps(['Check identity. Explain the procedure. Document the response.']), [
    'Check identity.', 'Explain the procedure.', 'Document the response.'
  ]);
});

test('procedure step splitting preserves common abbreviations', () => {
  assert.deepEqual(splitProcedureSteps(['Use the approved method, e.g. the local aseptic technique. Document the result.']), [
    'Use the approved method, e.g. the local aseptic technique.', 'Document the result.'
  ]);
});

test('each currently embedded video has a populated linked procedure guide', () => {
  const embedded = videoResourceCandidates.filter(video => video.embedVerified === true && video.embedUrl);
  assert.ok(embedded.length > 0);
  for (const video of embedded) {
    const procedure = learningProcedures.find(item => item.id === video.procedureId);
    assert.ok(procedure, 'Missing procedure for ' + video.id);
    assert.ok(procedure.contentReady, 'Procedure guide not populated for ' + video.procedureId);
    assert.ok(procedure.content.steps.length > 0, 'No procedural steps for ' + video.procedureId);
  }
});
