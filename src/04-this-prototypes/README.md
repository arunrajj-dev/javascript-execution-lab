# this and prototypes

## Objective

Compare invocation binding, lexical this, constructors, and prototype delegation.

## Prerequisites

Regular functions, arrow functions, and objects.

## Implementation and execution

Read [binding-and-inheritance.js](./binding-and-inheritance.js), predict the output, then run from the repository root:

```sh
node src/04-this-prototypes/binding-and-inheritance.js
node --test tests/this-prototypes/binding-and-inheritance.test.js
```

## Expected output

### `binding-and-inheritance.js`

```text
plain and arrow undefined: true true
["Hello Ada","Hello Lin","Hello Grace","Hello Ada","Ada","TypeError"]
Hello Ada
Rex: woof
```

## Explanation

Regular-function this depends on the invocation. A method call supplies the receiver; extracting the method loses it. ES modules are strict, so a plain call receives undefined instead of a global object. call supplies a receiver and positional arguments, apply supplies an argument array, and bind returns a wrapper with a fixed receiver. An arrow does not create its own this; makeArrow captures the method receiver, and calling that arrow with another receiver cannot replace the captured value. The top-level arrow captures undefined in this ES module.

new creates an instance linked to the constructor prototype and invokes the constructor with that instance as this. Engineer invokes Person to initialize instance state and links its prototype to Person.prototype to share greet. Changing only the constructor invocation would not establish inheritance. Classes provide another syntax for prototype-based behavior; Dog extends Animal and delegates through super. Class methods also require the right receiver when extracted.

## Edge cases and trade-offs

Browser classic-script top-level this and CommonJS wrapper this differ from ESM. Prototype methods are shared; per-instance arrows allocate a function for each instance.

## Tests

The [test file](../../tests/this-prototypes/binding-and-inheritance.test.js) asserts behavior directly. [Standalone output regression tests](../../tests/examples.test.js) compare every entry point against reviewed expected output with strict unhandled-rejection handling.

## Interview question

Why does an extracted object method fail, and when would bind be preferable to an arrow?

Explain the result before executing it, then change one condition and predict the new result.
