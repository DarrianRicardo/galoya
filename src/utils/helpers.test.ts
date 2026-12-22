import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveExperienceFilter, wrapIndex } from './helpers';

test('wrapIndex handles negative and overflowing carousel indices cleanly', () => {
  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(5, 5), 0);
  assert.equal(wrapIndex(2, 5), 2);
});

test('navigation section resolvers map dropdown sections to exact UI filters', () => {
  assert.equal(resolveExperienceFilter('adventures'), 'Adventures');
  assert.equal(resolveExperienceFilter('village-experiences'), 'Village Experiences');
  assert.equal(resolveExperienceFilter('relax-unwind'), 'Relax & Unwind');
  assert.equal(resolveExperienceFilter(undefined), 'All');
});
