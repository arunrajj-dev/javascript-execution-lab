# Closures and retained state

## Objective

Build private counters, factories, loop callbacks, memoization, and releasable state.

## Prerequisites

Lexical scope and functions as values.

## Implementation and execution

Read [closure-counter.js](./closure-counter.js), predict the output, then run from the repository root:

```sh
node src/03-closures/closure-counter.js
node --test tests/closures/closure-counter.test.js
```

## Expected output

### `closure-counter.js`

```text
independent counters: 1 11 1
factory: 12
loops: [[3,3,3],[0,1,2]]
memoized: 16 16
async closure: retained
released: null
```

## Explanation

A returned function retains access to the lexical environment where it was created. Each createCounter call creates a separate count binding, so incrementing one counter leaves the other untouched. The multiplyBy factory captures a parameter. var loops share one binding whose final value is 3; let creates a fresh per-iteration binding and produces 0, 1, 2. Awaiting a promise does not erase the lexical environment: asyncClosure returns a function that can still read value.

memoizeUnary retains keys and results in a Map and checks has rather than interpreting undefined as a cache miss. The clear method releases cache references. createStore demonstrates intentional cleanup of a captured reference through release. Cleanup makes an object eligible for collection only if no other strong paths remain; collection time cannot be asserted. See Module 08 for a debounce callback that captures arguments, a receiver and timer state.

## Edge cases and trade-offs

Closure privacy is access control through lexical scope, not encryption. Memoization is unary and unbounded; large inputs require an eviction strategy. External references can keep released objects alive.

## Tests

The [test file](../../tests/closures/closure-counter.test.js) asserts behavior directly. [Standalone output regression tests](../../tests/examples.test.js) compare every entry point against reviewed expected output with strict unhandled-rejection handling.

## Interview question

How can the same closure pattern provide both private state and a memory leak?

Explain the result before executing it, then change one condition and predict the new result.
