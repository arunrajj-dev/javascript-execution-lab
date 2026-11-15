import test from 'node:test';
import assert from 'node:assert/strict';
import * as lab from '../../src/05-async-javascript/promise-combinators.js';

test('callback is deferred and uses error-first convention', async () => {
  let sync = true;
  await new Promise((resolve, reject) => {
    lab.callbackApi(4, (error, value) => {
      try {
        assert.equal(sync, false);
        assert.equal(error, null);
        assert.equal(value, 4);
        resolve();
      } catch (e) {
        reject(e);
      }
    });
    sync = false;
  });
});
test('promise chain and await preserve observable order', async () =>
  assert.deepEqual(await lab.asyncFlow(), [
    'sync',
    'after scheduling',
    'then:3',
    'await:6',
    'caught:offline',
  ]));
test('combinators preserve input order and report failures', async () => {
  const result = await lab.combinators();
  assert.deepEqual(result.all, ['profile', 'orders']);
  assert.deepEqual(
    result.settled.map((x) => x.status),
    ['fulfilled', 'rejected'],
  );
  assert.equal(result.race, 'first');
  assert.equal(result.any, 'success');
});
test('rejections propagate and any rejects with AggregateError', async () => {
  await assert.rejects(lab.simulatedApi(new Error('offline')), /offline/);
  await assert.rejects(
    Promise.any([Promise.reject('a'), Promise.reject('b')]),
    AggregateError,
  );
  assert.deepEqual(await Promise.all([]), []);
  await assert.rejects(Promise.any([]), AggregateError);
});
