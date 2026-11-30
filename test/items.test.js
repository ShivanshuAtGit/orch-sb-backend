import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listItems } from '../src/items.js';

test('all items, filter "all"', () => {
  const r = listItems();
  assert.equal(r.items.length, 3);
  assert.equal(r.filter, 'all');
});

test('filtered by kind', () => {
  assert.deepEqual(listItems('fruit').items.map((i) => i.name), ['Apple', 'Banana']);
});
