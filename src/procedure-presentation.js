export function flattenContentItems(values) {
  const items = Array.isArray(values) ? values.flat(Infinity) : [values];
  return items.filter(value => value !== null && value !== undefined && value !== '');
}

export function formatContentItem(value) {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && typeof value.text === 'string') return value.text;
  return value && typeof value === 'object' ? JSON.stringify(value) : String(value ?? '');
}


/**
 * Convert long compound step descriptions into readable numbered actions.
 * Full stops remain attached to the preceding action; abbreviations such as e.g.
 * and i.e. are protected from being treated as sentence boundaries.
 */
export function splitProcedureSteps(values) {
  const abbreviations = ['e.g.', 'i.e.', 'etc.', 'Dr.', 'Mr.', 'Mrs.', 'Ms.', 'vs.'];
  return flattenContentItems(values)
    .map(formatContentItem)
    .flatMap(value => {
      let text = String(value).trim();
      abbreviations.forEach((abbreviation, index) => {
        const escaped = abbreviation.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        text = text.replace(new RegExp(escaped, 'gi'), match => match.slice(0, -1) + String.fromCharCode(0xE000 + index));
      });
      const parts = text.split(/(?<=[.!?])\\s+(?=[A-Z0-9])/).map(part => part.trim()).filter(Boolean);
      return parts.map(part => abbreviations.reduce((rest, abbreviation, index) => rest.replaceAll(String.fromCharCode(0xE000 + index), '.'), part));
    })
    .filter(Boolean);
}
