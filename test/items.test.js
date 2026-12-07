import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listItems, resolveFilter } from '../src/items.js';

const ALL_FILTERS = [
  { kind: 'fruit', label: 'Fruit' },
  { kind: 'vegetable', label: 'Vegetable' },
];

test('all items, filter "all"', () => {
  const r = listItems();
  assert.equal(r.items.length, 3);
  assert.equal(r.filter, 'all');
});

test('filtered by kind', () => {
  assert.deepEqual(listItems('fruit').items.map((i) => i.name), ['Apple', 'Banana']);
});

test('filters[] lists each kind once as {kind, label}, in first-seen order', () => {
  assert.deepEqual(listItems().filters, ALL_FILTERS);
});

test('filters[] still lists every kind when a filter is active', () => {
  assert.deepEqual(listItems('fruit').filters, ALL_FILTERS);
});

test('active filter is reported in the filter field', () => {
  assert.equal(listItems('fruit').filter, 'fruit');
});

test('unknown kind returns no items and unchanged filters[]', () => {
  const r = listItems('unknown');
  assert.deepEqual(r.items, []);
  assert.deepEqual(r.filters, ALL_FILTERS);
});

test('kind matching is case-sensitive', () => {
  assert.deepEqual(listItems('Fruit').items, []);
});

test('empty ?filter= behaves like no filter', () => {
  const kind = resolveFilter(new URLSearchParams('filter='));
  assert.equal(kind, undefined);
  assert.equal(listItems(kind).items.length, 3);
});

test('?filter=<kind> is read', () => {
  assert.equal(resolveFilter(new URLSearchParams('filter=fruit')), 'fruit');
});

test('old ?kind= still works', () => {
  assert.equal(resolveFilter(new URLSearchParams('kind=fruit')), 'fruit');
});

test('filter wins over kind when both are sent', () => {
  assert.equal(resolveFilter(new URLSearchParams('filter=vegetable&kind=fruit')), 'vegetable');
});

test('no params means no filter', () => {
  assert.equal(resolveFilter(new URLSearchParams('')), undefined);
});
