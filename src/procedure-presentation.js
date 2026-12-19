export function flattenContentItems(values) {
  const items = Array.isArray(values) ? values.flat(Infinity) : [values];
  return items.filter(value => value !== null && value !== undefined && value !== '');
}

export function formatContentItem(value) {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && typeof value.text === 'string') return value.text;
  return value && typeof value === 'object' ? JSON.stringify(value) : String(value ?? '');
}
