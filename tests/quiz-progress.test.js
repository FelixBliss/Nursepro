import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getQuizTrackStats,
  getTrackProgress,
  getUnlockedQuizLevel,
  normalizeQuizProgress,
  recordQuizLevelResult,
  resetQuizTrack
} from '../src/quiz-progress.js';

const result = (score, completedAt = '2026-12-19T00:00:00.000Z') => ({ score, total: 10, completedAt });

test('a new learner starts at level one in both independent tracks', () => {
  const progress = normalizeQuizProgress(null);
  assert.deepEqual(progress, { Basic: {}, Advanced: {} });
  assert.equal(getUnlockedQuizLevel(progress, 'Basic'), 1);
  assert.equal(getUnlockedQuizLevel(progress, 'Advanced'), 1);
});

test('completing a level unlocks only the next sequential level', () => {
  let progress = {};
  progress = recordQuizLevelResult(progress, 'Basic', 1, result(8));
  assert.equal(getUnlockedQuizLevel(progress, 'Basic'), 2);
  progress = recordQuizLevelResult(progress, 'Basic', 2, result(6));
  assert.equal(getUnlockedQuizLevel(progress, 'Basic'), 3);
  assert.equal(getUnlockedQuizLevel(progress, 'Advanced'), 1);
});

test('out-of-order or malformed stored results cannot skip locked levels', () => {
  const progress = {
    Basic: { 2: result(9), 4: result(10), 11: result(8), nope: result(7), 1: { score: 11, total: 10 } },
    Advanced: [{ score: 10, total: 10 }]
  };
  assert.equal(getUnlockedQuizLevel(progress, 'Basic'), 1);
  assert.deepEqual(getTrackProgress(progress, 'Advanced'), {});
  assert.deepEqual(Object.keys(getTrackProgress(progress, 'Basic')), ['2', '4']);
});

test('replaying a completed level updates its latest result without affecting other levels', () => {
  let progress = recordQuizLevelResult({}, 'Basic', 1, result(4));
  progress = recordQuizLevelResult(progress, 'Basic', 1, result(10, '2026-12-20T00:00:00.000Z'));
  progress = recordQuizLevelResult(progress, 'Basic', 2, result(7));
  assert.equal(progress.Basic[1].score, 10);
  assert.equal(progress.Basic[2].score, 7);
  assert.equal(getUnlockedQuizLevel(progress, 'Basic'), 3);
});

test('track summary reports aggregate score and percentage from completed levels only', () => {
  let progress = recordQuizLevelResult({}, 'Basic', 1, result(8));
  progress = recordQuizLevelResult(progress, 'Basic', 2, result(6));
  assert.deepEqual(getQuizTrackStats(progress, 'Basic'), {
    completedCount: 2, score: 14, total: 20, percent: 70, unlockedLevel: 3
  });
  assert.deepEqual(getQuizTrackStats(progress, 'Advanced'), {
    completedCount: 0, score: 0, total: 0, percent: 0, unlockedLevel: 1
  });
});

test('resetting one track preserves the other track progress', () => {
  let progress = recordQuizLevelResult({}, 'Basic', 1, result(8));
  progress = recordQuizLevelResult(progress, 'Advanced', 1, result(9));
  const reset = resetQuizTrack(progress, 'Basic');
  assert.deepEqual(reset.Basic, {});
  assert.equal(reset.Advanced[1].score, 9);
});

test('invalid level and score writes are rejected', () => {
  assert.throws(() => recordQuizLevelResult({}, 'Basic', 11, result(5)), RangeError);
  assert.throws(() => recordQuizLevelResult({}, 'Basic', 1, result(11)), TypeError);
  assert.throws(() => recordQuizLevelResult({}, 'Other', 1, result(5)), TypeError);
});
