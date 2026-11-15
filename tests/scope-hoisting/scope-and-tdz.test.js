import test from 'node:test';
import assert from 'node:assert/strict';
import * as lab from '../../src/02-scope-hoisting/scope-and-tdz.js';

test('lexical lookup ignores caller scope and var escapes blocks', () =>
  assert.deepEqual(lab.scopeLookup(), [
    'module',
    'outer',
    'caller',
    'block',
    'function',
  ]));
test('var is initialized to undefined and declaration is callable', () =>
  assert.deepEqual(lab.hoisting(), [
    undefined,
    'ready',
    'callable',
    'TypeError',
    'later',
  ]));
test('let exists but is inaccessible before initialization', () =>
  assert.equal(lab.temporalDeadZone(), 'ReferenceError'));
test('const protects binding; ESM top level is module scoped', () =>
  assert.deepEqual(lab.bindings(), [1, 'TypeError', false]));
