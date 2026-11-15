import test from 'node:test';
import assert from 'node:assert/strict';
import * as lab from '../../src/01-execution-context/call-stack.js';

test('nested calls push and pop in order', () => {
  assert.deepEqual(lab.executionFlow(), [
    'global:start',
    'outer:enter',
    'inner:enter',
    'inner:exit',
    'outer:exit',
    'global:end',
  ]);
});
test('recursive and iterative factorial agree', () => {
  for (const n of [0, 1, 5, 10])
    assert.equal(lab.factorial(n), lab.factorialIterative(n));
  assert.equal(lab.factorial(5), 120);
  for (const n of [-1, 1.5, 171, NaN])
    assert.throws(() => lab.factorial(n), RangeError);
});
test('overflow is caught and stack retains callers', () => {
  assert.equal(lab.overflow(), 'RangeError');
  assert.match(lab.stackTrace(), /inner/);
  assert.match(lab.stackTrace(), /outer/);
});
