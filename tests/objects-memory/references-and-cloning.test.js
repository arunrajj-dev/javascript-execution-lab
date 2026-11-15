import test from 'node:test';
import assert from 'node:assert/strict';
import * as lab from '../../src/07-objects-memory/references-and-cloning.js';

test('shallow copy aliases nested objects; deep copy is independent', () =>
  assert.deepEqual(lab.copyDemo(), {
    primitive: 1,
    copied: 2,
    aliasSame: true,
    shallowSame: false,
    original: 2,
    deep: 1,
  }));
test('equality has NaN and signed-zero exceptions', () =>
  assert.deepEqual(lab.equalityDemo(), [true, false, false, true, false]));
test('structuredClone handles cycles but rejects functions', () => {
  const a = {};
  a.self = a;
  const b = structuredClone(a);
  assert.equal(b.self, b);
  assert.notEqual(a, b);
  assert.throws(() => structuredClone(() => {}), { name: 'DataCloneError' });
});
test('weak collections associate metadata without enumeration', () => {
  const weak = lab.weakMetadata(),
    key = {};
  weak.set(key, 42);
  assert.equal(weak.get(key), 42);
  assert.equal(weak.has(key), true);
  assert.equal(weak.has({}), false);
  assert.throws(() => weak.set(1, 2), TypeError);
});
test('strong references need explicit cleanup', () => {
  const cache = lab.retainedReference(),
    key = {};
  cache.keep(key);
  assert.equal(cache.size(), 1);
  cache.release(key);
  assert.equal(cache.size(), 0);
});
