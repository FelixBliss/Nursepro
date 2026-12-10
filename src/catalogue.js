export function filterProcedures(procedures, { level, category = 'All', query = '' }) {
  const term = query.trim().toLocaleLowerCase();
  return procedures.filter(procedure => {
    const matchesLevel = !level || procedure.level === level;
    const matchesCategory = category === 'All' || procedure.category === category;
    const searchable = (procedure.title + ' ' + procedure.category).toLocaleLowerCase();
    return matchesLevel && matchesCategory && (!term || searchable.includes(term));
  });
}

export function findProcedureMatch(procedures, query) {
  const term = query.trim().toLocaleLowerCase();
  if (!term) return null;
  return procedures.find(procedure =>
    (procedure.title + ' ' + procedure.category).toLocaleLowerCase().includes(term)
  ) || null;
}
