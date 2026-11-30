// The items the API serves.
export const ITEMS = [
  { id: 1, name: 'Apple', kind: 'fruit' },
  { id: 2, name: 'Carrot', kind: 'vegetable' },
  { id: 3, name: 'Banana', kind: 'fruit' },
];

/** GET /items?kind=fruit → the items, filtered by kind when one is given. */
export function listItems(kind) {
  const items = kind ? ITEMS.filter((i) => i.kind === kind) : ITEMS;
  return { items, filter: kind ?? 'all' };
}
