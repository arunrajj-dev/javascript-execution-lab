# Promises and async execution

## Objective

Convert an error-first callback API to promises and compare four combinators.

## Prerequisites

Call stack, callbacks, and error handling.

## Implementation and execution

Read [promise-combinators.js](./promise-combinators.js), predict the output, then run from the repository root:

```sh
node src/05-async-javascript/promise-combinators.js
node --test tests/async-javascript/promise-combinators.test.js
```

## Expected output

### `promise-combinators.js`

```text
["sync","after scheduling","then:3","await:6","caught:offline"]
{"all":["profile","orders"],"settled":["fulfilled","rejected"],"race":"first","any":"success"}
```

## Explanation

Synchronous statements finish before queued callbacks execute. callbackApi deliberately uses queueMicrotask to provide a consistently asynchronous error-first callback. simulatedApi converts that callback to a promise with resolve and reject; it performs no network request. then returns a new promise, adopts returned promises, and turns thrown errors into rejections. async functions also return promises. await suspends that async function, not the thread, and resumes later. A try/catch catches an awaited rejection; it does not catch an unrelated future callback error.

Promise.all preserves input order and rejects when any input rejects. allSettled waits for every outcome, useful when partial failure is acceptable. race adopts the first settled input, including rejection. any adopts the first fulfillment and uses AggregateError when all reject. Constructing the input operations starts them; the combinator coordinates their results. None cancels losing or still-running operations. Empty all and allSettled fulfill with arrays, empty any rejects, and empty race remains pending.

## Edge cases and trade-offs

Promises do not make CPU work parallel. A callback adapter cannot catch arbitrary throws inside unrelated callbacks. Cancellation and timeouts need their own design.

## Tests

The [test file](../../tests/async-javascript/promise-combinators.test.js) asserts behavior directly. [Standalone output regression tests](../../tests/examples.test.js) compare every entry point against reviewed expected output with strict unhandled-rejection handling.

## Interview question

How would you fetch independent data concurrently while handling partial failure?

Explain the result before executing it, then change one condition and predict the new result.
