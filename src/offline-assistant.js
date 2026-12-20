const STOP_WORDS = new Set(['the','and','for','with','from','that','this','what','how','when','where','does','can','you','are','is','to','of','in','on','a','an','my','me','i','do','about','please','explain','tell']);

const normalize = value => String(value ?? '').toLocaleLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokens = value => normalize(value).split(/\s+/).filter(token => token.length > 1 && !STOP_WORDS.has(token));

function flatten(value) {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(flatten);
  if (value && typeof value === 'object') return Object.values(value).flatMap(flatten);
  return [];
}

function sectionsFor(procedure) {
  const content = procedure.content || {};
  return [
    { title: 'Purpose and indications', text: [content.purpose, ...flatten(content.indications)].filter(Boolean).join(' ') },
    { title: 'Equipment required', text: flatten(content.equipment).join(' ') },
    { title: 'Step-by-step procedure', text: flatten(content.steps).join(' ') },
    { title: 'Safety precautions', text: flatten(content.safetyPrecautions).join(' ') },
    { title: 'Learning outcomes', text: flatten(procedure.learningOutcomes).join(' ') },
    { title: 'Overview', text: [procedure.title, procedure.category, procedure.summary].filter(Boolean).join(' ') }
  ].filter(section => section.text.trim());
}

function scoreText(text, queryTokens) {
  const words = normalize(text).split(/\s+/);
  const counts = new Map();
  for (const word of words) counts.set(word, (counts.get(word) || 0) + 1);
  return queryTokens.reduce((score, token) => score + (counts.get(token) || 0), 0);
}

function containsPhrase(text, phrase) {
  return phrase ? (' ' + normalize(text) + ' ').includes(' ' + phrase + ' ') : false;
}

export function searchLearningContent(procedures, query, limit = 3) {
  const queryTokens = [...new Set(tokens(query))];
  if (!queryTokens.length) return [];
  const phrase = normalize(query);
  return procedures.map(procedure => {
    const sections = sectionsFor(procedure);
    const titleScore = scoreText(procedure.title, queryTokens) * 5;
    const exactTitleBonus = normalize(procedure.title) === phrase ? 1000 : containsPhrase(procedure.title, phrase) ? 100 : 0;
    const categoryScore = scoreText(procedure.category, queryTokens) * 2;
    const rankedSections = sections.map(section => ({
      ...section,
      score: scoreText(section.text, queryTokens) + (containsPhrase(section.text, phrase) ? 3 : 0)
    })).filter(section => section.score > 0).sort((a, b) => b.score - a.score);
    const score = exactTitleBonus + titleScore + categoryScore + rankedSections.reduce((sum, section) => sum + section.score, 0);
    return { procedure, score, sections: rankedSections.slice(0, 2) };
  }).filter(result => result.score >= 2)
    .sort((a, b) => b.score - a.score || a.procedure.title.localeCompare(b.procedure.title))
    .slice(0, Math.max(1, limit));
}

export function getLearningAnswer(procedures, query) {
  const results = searchLearningContent(procedures, query, 3);
  if (!results.length) return {
    found: false,
    message: 'I could not find this information in Nursepro’s learning content. Try a procedure name or a different clinical topic. I will not fill gaps with invented guidance.'
  };
  const best = results[0];
  return {
    found: true,
    message: 'I found relevant information in Nursepro. The extracts below are taken from the learning guide; open the guide for the complete instructions.',
    results
  };
}
