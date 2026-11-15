# Practical utilities

## Objective

Implement nine small utilities with explicit contracts and edge-case tests.

## Prerequisites

Closures, promises, this, and collections.

## Implementation and execution

Read [utilities.js](./utilities.js), predict the output, then run from the repository root:

```sh
node src/08-practical-utilities/utilities.js
node --test tests/practical-utilities/utilities.test.js
```

## Expected output

### `utilities.js`

```text
debounce: latest
throttle: 1 undefined
once: 42 42
memoize: 16
retry: ok
mapLimit: [2,4,6]
event: hello
compose: 7
```

## Explanation

These utilities turn the preceding concepts into small reusable functions. Timer closures retain the latest arguments and receiver; caches retain results; a worker pool shares a next index while awaiting independent operations. The mapper runs at most limit operations at once and writes results to input indexes so completion order does not reorder output. After a failure is observed it stops scheduling new work, while already-running work continues and remains observed by Promise.all.

The tests use a manually flushed scheduler and injected clock for deterministic debounce and throttle behavior. Retry accepts an injected wait function to test delays without sleeping. A promise gate tests out-of-order completion without relying on millisecond races. The emitter copies its listener set before emitting so subscribe/unsubscribe during emission affects subsequent emissions. This is an educational implementation, not a drop-in replacement for Node EventEmitter or a production job processor.

## Edge cases and trade-offs

No cancellation, persistence, distributed coordination, or production throughput claims. Contracts below define the intended behavior.

## Tests

The [test file](../../tests/practical-utilities/utilities.test.js) asserts behavior directly. [Standalone output regression tests](../../tests/examples.test.js) compare every entry point against reviewed expected output with strict unhandled-rejection handling.

## Interview question

How would you bound concurrent work while preserving result order and handling failure?

Explain the result before executing it, then change one condition and predict the new result.

## Exercise: debounce

**Objective:** Invoke only the latest call after a quiet period.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `debounce` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
const fn = lab.debounce(console.log, 0);
fn('old');
fn('latest');
await lab.sleep(5); // latest
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** Trailing edge only; preserves receiver and latest arguments, returns undefined, exposes cancel. No flush or promise result; async callback errors belong to the caller.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement debounce, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Coalesce search input or resize work. Keep this implementation small; add more options only when callers need them.

## Exercise: throttle

**Objective:** Admit at most one call per interval.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `throttle` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
let time = 0;
const fn = lab.throttle(
  (x) => x,
  10,
  () => time,
);
console.log(fn(1), fn(2)); // 1 undefined
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** Leading edge only; suppressed calls return undefined, no trailing replay. Injected clock must be monotonic. Accepted calls preserve this and return the callback result.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement throttle, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Bound UI event frequency. Keep this implementation small; add more options only when callers need them.

## Exercise: once

**Objective:** Reuse the first successful invocation result.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `once` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
const fn = lab.once(() => 42);
console.log(fn(), fn()); // 42 42
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** A synchronous throw permits another attempt; a returned rejected promise is cached. No reentrant-call guard.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement once, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Initialize a shared resource once. Keep this implementation small; add more options only when callers need them.

## Exercise: memoize

**Objective:** Cache a unary computation by key identity.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `memoize` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
const square = lab.memoize((n) => n * n);
console.log(square(4), square(4)); // 16 16
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** Map uses SameValueZero keys; object keys use identity. Unbounded, explicit clear, caches undefined and promises. This is not part of the key; use receiver-independent computations.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement memoize, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Reuse a pure expensive calculation. Keep this implementation small; add more options only when callers need them.

## Exercise: retry

**Objective:** Retry rejected or throwing operations a bounded number of times.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `retry` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
console.log(
  await lab.retry((n) => {
    if (n < 2) throw Error('transient');
    return n;
  }),
); // 2
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** attempts includes the initial call; fixed delay only between failures, final error propagated. No jitter, backoff, abort or retry classification. Retry only operations safe to repeat.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement retry, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Recover from simulated transient failure. Keep this implementation small; add more options only when callers need them.

## Exercise: sleep

**Objective:** Resolve after a nonnegative delay.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `sleep` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
await lab.sleep(0);
console.log('resumed'); // resumed
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** Finite numeric milliseconds required; no abort. Node timer clamping applies to very large values; a delay is not a timing guarantee.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement sleep, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Yield between sequential tasks. Keep this implementation small; add more options only when callers need them.

## Exercise: mapLimit

**Objective:** Bound active promise-producing work and preserve input order.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `mapLimit` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
console.log(await lab.mapLimit([1, 2], 2, async (n) => n * 2)); // [ 2, 4 ]
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** Positive integer limit, eager iterable materialization, no cancellation. Stops scheduling on observed failure; in-flight work continues. Mapper receives value and index.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement mapLimit, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Fetch small batches without unbounded concurrency. Keep this implementation small; add more options only when callers need them.

## Exercise: EventEmitter

**Objective:** Publish synchronous events to registered listeners.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `EventEmitter` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
const bus = new lab.EventEmitter();
bus.on('x', console.log);
bus.emit('x', 42); // 42
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** on returns unsubscribe; duplicate listeners deduplicated by Set. Snapshot iteration; thrown listener error stops emission. No special error event or async-rejection capture.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement EventEmitter, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Decouple a local component from subscribers. Keep this implementation small; add more options only when callers need them.

## Exercise: compose

**Objective:** Combine unary functions right to left.

**Prerequisites:** Closures, promises, this, and collections.

**Implementation:** `compose` in [utilities.js](./utilities.js).

```js
import * as lab from './src/08-practical-utilities/utilities.js';
console.log(
  lab.compose(
    (n) => n + 1,
    (n) => n * 2,
  )(3),
); // 7
```

**Expected output:** Shown in the example comment and the complete runner output above.

**Explanation and edge cases:** Synchronous unary composition; no automatic promise awaiting. Empty composition is identity.

**Tests:** [Utility tests](../../tests/practical-utilities/utilities.test.js) and [regressions](../../tests/practical-utilities/edge-cases.test.js).

**Interview question:** How would you implement compose, and what behavior would you document before a caller uses it?

**Trade-offs and use case:** Build a small transformation pipeline. Keep this implementation small; add more options only when callers need them.
