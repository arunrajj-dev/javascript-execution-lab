import test from 'node:test';
import assert from 'node:assert/strict';
import * as lab from '../../src/03-closures/closure-counter.js';

test('counters preserve independent private state', () => {
  const a = lab.createCounter(),
    b = lab.createCounter(10);
  assert.equal(a.increment(), 1);
  assert.equal(a.increment(), 2);
  assert.equal(b.value(), 10);
  assert.equal(a.count, undefined);
});
test('factories capture parameters; loop let gets separate bindings', () => {
  assert.equal(lab.multiplyBy(3)(4), 12);
  assert.deepEqual(lab.loopClosures(), [
    [3, 3, 3],
    [0, 1, 2],
  ]);
});
test('memoization caches undefined and can release references', () => {
  let calls = 0;
  const fn = lab.memoizeUnary(() => {
    calls++;
  });
  fn('a');
  fn('a');
  assert.equal(calls, 1);
  fn.clear();
  fn('a');
  assert.equal(calls, 2);
  const store = lab.createStore({});
  store.release();
  assert.equal(store.read(), null);
});
test('async callbacks keep lexical environment', async () =>
  assert.equal((await lab.asyncClosure(42))(), 42));
