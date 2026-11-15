import test from 'node:test';
import assert from 'node:assert/strict';
import * as lab from '../../src/06-event-loop/io-and-starvation.js';

import { execFileSync } from 'node:child_process';
test('ESM and CJS entry points use different queue order', () => {
  for (const [extension, expected] of [
    ['js', ['sync', 'promise', 'microtask', 'nextTick']],
    ['cjs', ['sync', 'nextTick', 'promise', 'microtask']],
  ]) {
    const output = execFileSync(
      process.execPath,
      [`src/06-event-loop/scheduling.${extension}`],
      { encoding: 'utf8' },
    )
      .trim()
      .split(/\r?\n/);
    assert.deepEqual(output, expected);
  }
});
test('immediate precedes timer scheduled inside I/O callback', async () =>
  assert.deepEqual(await lab.ioOrder(), ['io', 'immediate', 'timeout']));
test('bounded microtasks postpone timers', async () =>
  assert.deepEqual(await lab.boundedStarvation(), [
    'sync',
    'microtask',
    'microtask',
    'microtask',
    'timer',
  ]));
test('synchronous CPU work blocks timer callback', async () =>
  assert.deepEqual(await lab.blockingDemo(), {
    events: ['cpu:done', 'timer'],
    sum: 4999950000,
  }));
