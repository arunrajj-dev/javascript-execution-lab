import test from 'node:test';
import assert from 'node:assert/strict';
import * as lab from '../../src/08-practical-utilities/utilities.js';

function scheduler() {
  let next = 0;
  const jobs = new Map();
  return {
    setTimeout(fn) {
      jobs.set(++next, fn);
      return next;
    },
    clearTimeout(id) {
      jobs.delete(id);
    },
    flush() {
      const pending = [...jobs.values()];
      jobs.clear();
      for (const fn of pending) fn();
    },
    size: () => jobs.size,
  };
}
test('debounce uses latest args, preserves receiver and cancels', () => {
  const clock = scheduler(),
    seen = [];
  const object = {
    name: 'Ada',
    run: lab.debounce(
      function (value) {
        seen.push([this.name, value]);
      },
      10,
      clock,
    ),
  };
  object.run(1);
  object.run(2);
  assert.equal(clock.size(), 1);
  clock.flush();
  assert.deepEqual(seen, [['Ada', 2]]);
  object.run(3);
  object.run.cancel();
  clock.flush();
  assert.equal(seen.length, 1);
});
test('throttle is leading-only and admits boundary call', () => {
  let time = 0;
  const values = [];
  const fn = lab.throttle(
    (v) => values.push(v),
    10,
    () => time,
  );
  fn(1);
  time = 9;
  fn(2);
  time = 10;
  fn(3);
  assert.deepEqual(values, [1, 3]);
});
test('once caches result but retries after synchronous throw', () => {
  let calls = 0;
  const fn = lab.once(() => {
    if (++calls === 1) throw new Error('retry');
    return 42;
  });
  assert.throws(fn);
  assert.equal(fn(), 42);
  assert.equal(fn(), 42);
  assert.equal(calls, 2);
});
test('memoize respects object identity and caches undefined', () => {
  let calls = 0;
  const fn = lab.memoize(() => {
    calls++;
  });
  const key = {};
  fn(key);
  fn(key);
  assert.equal(calls, 1);
  fn({});
  fn.clear();
  fn(key);
  assert.equal(calls, 3);
});
test('retry uses bounded attempts and injectable waits', async () => {
  const waits = [];
  assert.equal(
    await lab.retry(
      (n) => {
        if (n < 3) throw Error('transient');
        return n;
      },
      { wait: async (ms) => waits.push(ms), delay: 5 },
    ),
    3,
  );
  assert.deepEqual(waits, [5, 5]);
  await assert.rejects(
    lab.retry(
      () => {
        throw Error('final');
      },
      { attempts: 1 },
    ),
    /final/,
  );
});
test('sleep validates delay and resolves', async () => {
  assert.throws(() => lab.sleep(-1), RangeError);
  await lab.sleep(0);
});
test('mapLimit bounds active work and preserves input order', async () => {
  let active = 0,
    peak = 0;
  const output = await lab.mapLimit([3, 1, 2, 4], 2, async (n) => {
    peak = Math.max(peak, ++active);
    await Promise.resolve();
    active--;
    return n * 2;
  });
  assert.equal(peak, 2);
  assert.deepEqual(output, [6, 2, 4, 8]);
  assert.deepEqual(await lab.mapLimit([], 2, () => {}), []);
  await assert.rejects(
    lab.mapLimit([1], 0, () => {}),
    RangeError,
  );
});
test('emitter snapshots listeners and supports unsubscribe', () => {
  const emitter = new lab.EventEmitter(),
    seen = [];
  let remove;
  emitter.on('x', () => {
    seen.push(1);
    remove();
  });
  remove = emitter.on('x', () => seen.push(2));
  assert.equal(emitter.emit('x'), true);
  emitter.emit('x');
  assert.deepEqual(seen, [1, 2, 1]);
  assert.equal(emitter.emit('missing'), false);
});
test('compose runs right to left, empty composition is identity', () => {
  assert.equal(
    lab.compose(
      (n) => n + 1,
      (n) => n * 2,
    )(3),
    7,
  );
  assert.equal(lab.compose()(3), 3);
});
