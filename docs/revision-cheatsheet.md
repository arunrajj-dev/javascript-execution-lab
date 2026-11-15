# Revision cheatsheet

| Concept                           | Rule to recall                                                                        | Run                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Execution contexts and call stack | Trace nested calls, inspect callers, and compare recursive and iterative factorial.   | `node src/01-execution-context/call-stack.js`            |
| Scope and hoisting                | Predict lexical lookup, shadowing, initialization, and reassignment errors.           | `node src/02-scope-hoisting/scope-and-tdz.js`            |
| Closures and retained state       | Build private counters, factories, loop callbacks, memoization, and releasable state. | `node src/03-closures/closure-counter.js`                |
| this and prototypes               | Compare invocation binding, lexical this, constructors, and prototype delegation.     | `node src/04-this-prototypes/binding-and-inheritance.js` |
| Promises and async execution      | Convert an error-first callback API to promises and compare four combinators.         | `node src/05-async-javascript/promise-combinators.js`    |
| Event loop and microtasks         | Predict queue ordering, I/O scheduling, blocking, and bounded starvation.             | `node src/06-event-loop/io-and-starvation.js`            |
| Objects, references, and memory   | Observe aliases, shallow copies, structured cloning, weak metadata, and cleanup.      | `node src/07-objects-memory/references-and-cloning.js`   |
| Practical utilities               | Implement nine small utilities with explicit contracts and edge-case tests.           | `node src/08-practical-utilities/utilities.js`           |

## Fast predictions

```js
// var early read: undefined; let early read: ReferenceError (TDZ).
// Function declaration: callable early; var function expression: TypeError early.
// var loop callbacks: 3,3,3; let loop callbacks: 0,1,2.
// ESM plain function this: undefined; arrow: lexical this.
// Spread: shallow; structuredClone: supported data, cycles, no functions.
// CJS entry: sync,nextTick,promise,microtask.
// ESM entry: sync,promise,microtask,nextTick.
```

all: input-order results or first rejection. allSettled: every outcome. race: first settlement. any: first fulfillment or AggregateError. None cancels work.

Timers are thresholds. There is no universal top-level timeout/immediate order. Microtasks and CPU loops can postpone I/O. Use workers for actual CPU parallelism; concurrency alone is not parallel execution.

A closure retains bindings. Map strongly retains keys; WeakMap does not retain object keys on its own. GC deadlines are untestable. const does not freeze an object.

## Utilities at a glance

- **debounce:** Trailing edge only; preserves receiver and latest arguments, returns undefined, exposes cancel. No flush or promise result; async callback errors belong to the caller.
- **throttle:** Leading edge only; suppressed calls return undefined, no trailing replay. Injected clock must be monotonic. Accepted calls preserve this and return the callback result.
- **once:** A synchronous throw permits another attempt; a returned rejected promise is cached. No reentrant-call guard.
- **memoize:** Map uses SameValueZero keys; object keys use identity. Unbounded, explicit clear, caches undefined and promises. This is not part of the key; use receiver-independent computations.
- **retry:** attempts includes the initial call; fixed delay only between failures, final error propagated. No jitter, backoff, abort or retry classification. Retry only operations safe to repeat.
- **sleep:** Finite numeric milliseconds required; no abort. Node timer clamping applies to very large values; a delay is not a timing guarantee.
- **mapLimit:** Positive integer limit, eager iterable materialization, no cancellation. Stops scheduling on observed failure; in-flight work continues. Mapper receives value and index.
- **EventEmitter:** on returns unsubscribe; duplicate listeners deduplicated by Set. Snapshot iteration; thrown listener error stops emission. No special error event or async-rejection capture.
- **compose:** Synchronous unary composition; no automatic promise awaiting. Empty composition is identity.

## Before an interview

Predict output, explain why, modify one input, write an edge-case assertion, and name a limitation. Use [the questions](interview-questions.md) to rehearse aloud.
