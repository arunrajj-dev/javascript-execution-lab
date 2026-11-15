# Scope and hoisting

## Objective

Predict lexical lookup, shadowing, initialization, and reassignment errors.

## Prerequisites

Execution contexts.

## Implementation and execution

Read [scope-and-tdz.js](./scope-and-tdz.js), predict the output, then run from the repository root:

```sh
node src/02-scope-hoisting/scope-and-tdz.js
node --test tests/scope-hoisting/scope-and-tdz.test.js
```

## Expected output

### `scope-and-tdz.js`

```text
["module","outer","caller","block","function"]
[null,"ready","callable","TypeError","later"]
TDZ: ReferenceError
[1,"TypeError",false]
```

## Explanation

Scope follows where a function was defined, not where it is called. lookup reads outer even when caller has another value binding. A block creates a lexical environment for let and const, while var belongs to the containing function. In this ES module the top-level moduleValue is module scoped; it is not a globalThis property. The true global environment is distinct from the module environment, though globals such as console are accessible through lookup.

hoisting reads a var binding before its assignment and gets undefined. declared is callable before its declaration. A var function expression has only an undefined binding until its assignment, so attempting to call it early throws TypeError. let and const bindings exist before their declarations but remain in the Temporal Dead Zone. Reading an uninitialized binding throws ReferenceError, even with typeof. const prevents reassignment, not object mutation. JSON serialization turns undefined array entries into null; the test directly asserts undefined.

## Edge cases and trade-offs

Declarations do not literally move. A shadowing let creates its own TDZ rather than falling back to an outer binding. ESM global behavior differs from browser classic scripts.

## Tests

The [test file](../../tests/scope-hoisting/scope-and-tdz.test.js) asserts behavior directly. [Standalone output regression tests](../../tests/examples.test.js) compare every entry point against reviewed expected output with strict unhandled-rejection handling.

## Interview question

Why does an early var read return undefined while an early let read throws?

Explain the result before executing it, then change one condition and predict the new result.
