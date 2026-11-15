import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mapLimit,
  retry,
  debounce,
  throttle,
  once,
  EventEmitter,
} from '../../src/08-practical-utilities/utilities.js';
test('mapLimit stops scheduling after observed failure and handles in-flight rejections', async () => {
  const started = [];
  await assert.rejects(
    mapLimit([0, 1, 2, 3], 2, async (value) => {
      started.push(value);
      throw new Error(`failure:${value}`);
    }),
    /failure:0/,
  );
  assert.deepEqual(started, [0, 1]);
});
test('mapLimit supports out-of-order completion', async () => {
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  const result = mapLimit([0, 1], 2, async (value) => {
    if (value === 0) await gate;
    else release();
    return value;
  });
  assert.deepEqual(await result, [0, 1]);
});
test('invalid utility options fail before work runs', async () => {
  for (const delay of [-1, NaN, Infinity]) {
    assert.throws(() => debounce(() => {}, delay), RangeError);
    assert.throws(() => throttle(() => {}, delay), RangeError);
  }
  for (const attempts of [0, -1, 1.5])
    await assert.rejects(
      retry(() => assert.fail('must not execute'), { attempts }),
      RangeError,
    );
});
test('once caches rejected promises as well as fulfilled results', async () => {
  let calls = 0;
  const fn = once(() => {
    calls++;
    return Promise.reject(Error('cached'));
  });
  const first = fn();
  await assert.rejects(first, /cached/);
  assert.equal(fn(), first);
  await assert.rejects(fn(), /cached/);
  assert.equal(calls, 1);
});
test('emitter propagates listener errors and validates listeners', () => {
  const emitter = new EventEmitter();
  assert.throws(() => emitter.on('x', null), TypeError);
  emitter.on('x', () => {
    throw Error('listener');
  });
  assert.throws(() => emitter.emit('x'), /listener/);
});
