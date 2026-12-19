const TRACKS = ['Basic', 'Advanced'];
const LEVELS = 10;
const QUESTIONS_PER_LEVEL = 10;

export function normalizeQuizProgress(value) {
  const normalized = { Basic: {}, Advanced: {} };
  if (!value || typeof value !== 'object' || Array.isArray(value)) return normalized;
  for (const track of TRACKS) {
    const records = value[track];
    if (!records || typeof records !== 'object' || Array.isArray(records)) continue;
    for (const [key, result] of Object.entries(records)) {
      const level = Number(key);
      if (!Number.isInteger(level) || level < 1 || level > LEVELS) continue;
      if (!result || typeof result !== 'object') continue;
      const score = Number(result.score);
      const total = Number(result.total);
      if (!Number.isFinite(score) || !Number.isInteger(score) || score < 0 || score > QUESTIONS_PER_LEVEL) continue;
      if (total !== QUESTIONS_PER_LEVEL) continue;
      normalized[track][level] = {
        score,
        total: QUESTIONS_PER_LEVEL,
        completedAt: typeof result.completedAt === 'string' ? result.completedAt : ''
      };
    }
  }
  return normalized;
}

export function getTrackProgress(progress, track) {
  return normalizeQuizProgress(progress)[track] || {};
}

export function getUnlockedQuizLevel(progress, track) {
  const completed = getTrackProgress(progress, track);
  let next = 1;
  while (next < LEVELS && completed[next]) next += 1;
  return next;
}

export function getQuizTrackStats(progress, track) {
  const completed = getTrackProgress(progress, track);
  const results = Object.values(completed);
  const score = results.reduce((sum, result) => sum + result.score, 0);
  const total = results.reduce((sum, result) => sum + result.total, 0);
  return {
    completedCount: results.length,
    score,
    total,
    percent: total ? Math.round((score / total) * 100) : 0,
    unlockedLevel: getUnlockedQuizLevel(progress, track)
  };
}

export function recordQuizLevelResult(progress, track, level, result) {
  if (!TRACKS.includes(track)) throw new TypeError('Unknown quiz track.');
  if (!Number.isInteger(level) || level < 1 || level > LEVELS) throw new RangeError('Quiz level must be between 1 and 10.');
  if (!result || !Number.isInteger(result.score) || result.score < 0 || result.score > QUESTIONS_PER_LEVEL) {
    throw new TypeError('Quiz result score must be an integer from 0 to 10.');
  }
  const normalized = normalizeQuizProgress(progress);
  normalized[track][level] = {
    score: result.score,
    total: QUESTIONS_PER_LEVEL,
    completedAt: typeof result.completedAt === 'string' ? result.completedAt : ''
  };
  return normalized;
}

export function resetQuizTrack(progress, track) {
  if (!TRACKS.includes(track)) throw new TypeError('Unknown quiz track.');
  const normalized = normalizeQuizProgress(progress);
  normalized[track] = {};
  return normalized;
}

export const QUIZ_LEVEL_COUNT = LEVELS;
export const QUIZ_QUESTIONS_PER_LEVEL = QUESTIONS_PER_LEVEL;
