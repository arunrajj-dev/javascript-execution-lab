# Event loop and microtasks

## Objective

Predict queue ordering, I/O scheduling, blocking, and bounded starvation.

## Prerequisites

Promises, ESM, CommonJS, and asynchronous I/O.

## Implementation and execution

Read [io-and-starvation.js](./io-and-starvation.js), predict the output, then run from the repository root:

```sh
node src/06-event-loop/io-and-starvation.js
node --test tests/event-loop/io-and-starvation.test.js
```

## Expected output

### `io-and-starvation.js`

```text
I/O: ["io","immediate","timeout"]
bounded starvation: ["sync","microtask","microtask","microtask","timer"]
blocking: {"events":["cpu:done","timer"],"sum":4999950000}
```

### `scheduling.cjs`

```text
sync
nextTick
promise
microtask
```

### `scheduling.js`

```text
sync
promise
microtask
nextTick
```

## Explanation

The scheduling entry points enqueue identical work at module evaluation. In a CommonJS entry point nextTick runs before promise and queueMicrotask callbacks; in an ES module entry point module evaluation already runs as microtask work, so those microtasks run before nextTick. Promise reactions and queueMicrotask share the microtask queue and retain enqueue order. Tests spawn separate Node processes because importing fixtures from a test would change their execution context.

The phase overview is timers, pending callbacks, idle/prepare (internal), poll for I/O, check for setImmediate, and close callbacks. This cycle diagram is simplified: next-tick and microtask draining occur at callback boundaries, not as ordinary loop phases. Since Node 20/libuv 1.45 timers run after poll rather than both before and after it. There is no universal top-level ordering between setTimeout(0) and setImmediate. Inside the readFile callback in ioOrder, immediate runs at check before the newly scheduled timer. Synchronous CPU work prevents a timer callback from running until it returns. Repeated microtasks can also postpone timers; boundedStarvation stops deliberately so the lab terminates.

## Edge cases and trade-offs

Timers specify a minimum threshold, not a deadline. Infinite microtask or nextTick recursion can starve I/O. The bounded demo is not a benchmark; do not infer latency numbers.

## Tests

The [test file](../../tests/event-loop/io-and-starvation.test.js) asserts behavior directly. [Standalone output regression tests](../../tests/examples.test.js) compare every entry point against reviewed expected output with strict unhandled-rejection handling.

## Interview question

Why do nextTick and promise callbacks change order between CJS and ESM entry points?

Explain the result before executing it, then change one condition and predict the new result.

## Prediction challenge

Run `node src/06-event-loop/scheduling.cjs` and `node src/06-event-loop/scheduling.js` separately. Predict both outputs first. Then swap the promise and queueMicrotask statements: those two callbacks exchange order. For an exploratory top-level timeout versus immediate experiment, record the observed order without asserting a universal answer.

References: [Node process queues](https://nodejs.org/docs/latest-v24.x/api/process.html#when-to-use-queuemicrotask-vs-processnexttick), [Node event loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick).
