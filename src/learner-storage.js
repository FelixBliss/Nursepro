export function normalizeSavedProcedures(value, validProcedureIds) {
  if (!Array.isArray(value)) return [];
  const validIds = validProcedureIds instanceof Set ? validProcedureIds : new Set(validProcedureIds || []);
  return [...new Set(value.filter(id => typeof id === 'string' && validIds.has(id)))];
}

export function normalizePreferences(value, defaults) {
  const stored = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  return Object.fromEntries(Object.entries(defaults).map(([key, fallback]) => [
    key,
    typeof stored[key] === 'boolean' ? stored[key] : fallback
  ]));
}
