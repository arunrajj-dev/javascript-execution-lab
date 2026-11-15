# Objects, references, and memory

## Objective

Observe aliases, shallow copies, structured cloning, weak metadata, and cleanup.

## Prerequisites

Values, identity, and closures.

## Implementation and execution

Read [references-and-cloning.js](./references-and-cloning.js), predict the output, then run from the repository root:

```sh
node src/07-objects-memory/references-and-cloning.js
node --test tests/objects-memory/references-and-cloning.test.js
```

## Expected output

### `references-and-cloning.js`

```text
{"primitive":1,"copied":2,"aliasSame":true,"shallowSame":false,"original":2,"deep":1}
[true,false,false,true,false]
weak metadata: private true
strong cache after release: 0
```

## Explanation

Assignment copies a value. For an object that value is a reference, so an alias sees mutations to the same object. Spread creates a new outer object but copies the nested reference; structuredClone recursively copies supported data and preserves cycles. It does not clone arbitrary executable behavior or custom prototype semantics. The example separates primitive copying, alias identity, and nested mutation so these mechanisms can be compared directly.

Strict equality compares object identity. NaN is not strictly equal to itself, while Object.is treats it as equal; signed zero has the inverse distinction. Garbage collection is about reachability from roots, not whether a variable went out of sight in the source code. A Map strongly retains its keys and values until deletion or loss of the Map itself. WeakMap and WeakSet let metadata or membership follow an object's lifetime without making that object reachable on their own. They do not enumerate entries or expose a reliable size. Tests assert association and cleanup behavior, never a collection deadline.

## Edge cases and trade-offs

structuredClone throws DataCloneError for functions. Weak collection keys cannot be numbers or strings; modern JavaScript also permits non-registered symbols. Weak storage does not guarantee immediate collection.

## Tests

The [test file](../../tests/objects-memory/references-and-cloning.test.js) asserts behavior directly. [Standalone output regression tests](../../tests/examples.test.js) compare every entry point against reviewed expected output with strict unhandled-rejection handling.

## Interview question

When is a shallow copy sufficient, and why does WeakMap help attach metadata?

Explain the result before executing it, then change one condition and predict the new result.
