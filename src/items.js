// The items the API serves.
export const ITEMS = [
  { id: 1, name: 'Apple', kind: 'fruit' },
  { id: 2, name: 'Carrot', kind: 'vegetable' },
  { id: 3, name: 'Banana', kind: 'fruit' },
];

/** The kinds the list can be filtered by, as {kind, label}, in first-seen order. */
function listFilters() {
  const kinds = [...new Set(ITEMS.map((i) => i.kind))];
  return kinds.map((kind) => ({ kind, label: kind.charAt(0).toUpperCase() + kind.slice(1) }));
}

/** The kind asked for in the query string: ?filter= wins, ?kind= is the old name. Empty means none. */
export function resolveFilter(searchParams) {
  return searchParams.get('filter') || searchParams.get('kind') || undefined;
}

/** GET /items?filter=fruit → the items filtered by kind when one is given, plus every kind available. */
export function listItems(kind) {
  const items = kind ? ITEMS.filter((i) => i.kind === kind) : ITEMS;
  return { items, filters: listFilters(), filter: kind ?? 'all' };
}
