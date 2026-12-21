import test from 'node:test';
import assert from 'node:assert/strict';
import { getLearningAnswer, searchLearningContent } from '../src/offline-assistant.js';
import { learningProcedures } from '../src/content/learning-content.js';

const procedures = [
  {
    id: 'hand-hygiene', title: 'Hand hygiene', category: 'Infection prevention',
    summary: 'Reduce transfer of microorganisms between care activities.',
    learningOutcomes: ['Recognize moments for hand decontamination'],
    content: {
      purpose: 'Remove transient microorganisms and reduce infection transmission.',
      indications: ['Before patient contact and after body-fluid exposure risk.'],
      equipment: ['Alcohol-based hand rub or soap and clean running water.'],
      steps: [{ step: 'Rub all hand surfaces until dry.' }],
      safetyPrecautions: ['Use soap and water when hands are visibly soiled.']
    }
  },
  { id: 'iv', title: 'Peripheral IV cannulation', category: 'Vascular access', summary: 'Establish peripheral venous access.' }
];

test('searches the complete structured procedure content, not only titles', () => {
  const results = searchLearningContent(procedures, 'transient microorganisms');
  assert.equal(results[0].procedure.id, 'hand-hygiene');
  assert.equal(results[0].sections[0].title, 'Purpose and indications');
});

test('retrieves equipment and safety sections from offline content', () => {
  const equipment = getLearningAnswer(procedures, 'alcohol hand rub');
  assert.equal(equipment.found, true);
  assert.ok(equipment.results[0].sections.some(section => section.title === 'Equipment required'));
  const safety = getLearningAnswer(procedures, 'visibly soiled');
  assert.ok(safety.results[0].sections.some(section => section.title === 'Safety precautions'));
});

test('returns a clear grounded no-answer response for unsupported questions', () => {
  const answer = getLearningAnswer(procedures, 'paediatric chemotherapy dosage');
  assert.equal(answer.found, false);
  assert.match(answer.message, /will not fill gaps/);
});

test('handles empty and stop-word-only queries safely', () => {
  assert.deepEqual(searchLearningContent(procedures, ''), []);
  assert.deepEqual(searchLearningContent(procedures, 'how can you do it'), []);
});

test('matches the expanded 168-guide corpus by exact procedure titles', () => {
  assert.equal(learningProcedures.length, 183);
  for (const procedure of learningProcedures) {
    const results = searchLearningContent(learningProcedures, procedure.title, 1);
    assert.equal(results[0]?.procedure.id, procedure.id, procedure.title);
  }
});

test('does not match partial words as if they were clinical keywords', () => {
  const heartRate = { id: 'heart', title: 'Heart rate monitoring', category: 'Observation', summary: 'Monitor the pulse.' };
  assert.deepEqual(searchLearningContent([heartRate], 'art'), []);
});
