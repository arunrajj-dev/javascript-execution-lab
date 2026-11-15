import test from 'node:test';
import assert from 'node:assert/strict';
import * as lab from '../../src/04-this-prototypes/binding-and-inheritance.js';

test('strict ESM functions and module arrow have undefined this', () => {
  const plain = lab.regularThis;
  assert.equal(plain(), undefined);
  assert.equal(lab.arrowThis.call({}), undefined);
});
test('invocation determines regular this; arrows capture this', () =>
  assert.deepEqual(lab.bindingDemo(), [
    'Hello Ada',
    'Hello Lin',
    'Hello Grace',
    'Hello Ada',
    'Ada',
    'TypeError',
  ]));
test('constructor prototype chain and class super work', () => {
  const e = new lab.Engineer('Ada', 'JS');
  assert.ok(e instanceof lab.Person);
  assert.ok(e instanceof lab.Engineer);
  assert.equal(e.greet(), 'Hello Ada');
  assert.equal(Object.hasOwn(e, 'greet'), false);
  assert.equal(new lab.Dog('Rex').speak(), 'Rex: woof');
});
