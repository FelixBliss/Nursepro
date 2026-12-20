const topicTextFor = procedure => String(procedure.title ?? '').toLocaleLowerCase();
const searchableTextFor = procedure => [
  procedure.title,
  procedure.category,
  procedure.summary,
  ...(Array.isArray(procedure.learningOutcomes) ? procedure.learningOutcomes : [])
]
  .filter(value => typeof value === 'string' && value.trim())
  .join(' ')
  .toLocaleLowerCase();

export function filterProcedures(procedures, { level, category = 'All', query = '' }) {
  const term = query.trim().toLocaleLowerCase();
  return procedures.filter(procedure => {
    const matchesLevel = !level || procedure.level === level;
    const matchesCategory = category === 'All' || procedure.category === category;
    return matchesLevel && matchesCategory && (!term || topicTextFor(procedure).includes(term));
  });
}

export function findProcedureMatch(procedures, query) {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return null;
  return procedures.find(procedure => searchableTextFor(procedure).includes(term)) || null;
}
