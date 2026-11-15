# Execution contexts and call stack

## Objective

Trace nested calls, inspect callers, and compare recursive and iterative factorial.

## Prerequisites

Functions and local variables.

## Implementation and execution

Read [call-stack.js](./call-stack.js), predict the output, then run from the repository root:

```sh
node src/01-execution-context/call-stack.js
node --test tests/execution-context/call-stack.test.js
```

## Expected output

### `call-stack.js`

```text
global:start > outer:enter > inner:enter > inner:exit > outer:exit > global:end
factorials: 120 120
overflow: RangeError
stack includes inner: true
```

## Explanation

The module body runs first. Calling outer suspends that execution while its function context runs; inner temporarily becomes the active context. Return unwinds those calls in reverse order. The trace models entry and exit rather than exposing V8 internals. Before statements execute, bindings are established: var is initialized to undefined, function declarations become callable, and lexical declarations remain uninitialized until evaluated. Module 02 makes these differences observable. “Creation and execution phases” is a teaching model, not two JavaScript functions or a promise about V8 optimization.

factorial uses one recursive call per input step; the iterative version uses a loop and constant auxiliary space. Both are O(n) time. The bounded input avoids numeric overflow above 170!, but floating point results still lose integer precision for large factorials. The separate overflow exercise intentionally exhausts the stack and catches RangeError. stackTrace exposes named callers without asserting engine-dependent line numbers.

## Edge cases and trade-offs

Stack depth and exact error messages vary by runtime. Tail-call optimization is not assumed. A trace is a snapshot, not a live stack API.

## Tests

The [test file](../../tests/execution-context/call-stack.test.js) asserts behavior directly. [Standalone output regression tests](../../tests/examples.test.js) compare every entry point against reviewed expected output with strict unhandled-rejection handling.

## Interview question

How would you identify uncontrolled recursion in a production stack trace?

Explain the result before executing it, then change one condition and predict the new result.

## Debugging the call stack

Run `node --inspect-brk src/01-execution-context/call-stack.js`, attach a Node debugger (for example VS Code), place a breakpoint inside inner, and inspect the Call Stack and Scope panels. Step out twice to see callers resume. Inspect count or n as you step into factorial. Do not leave a debugger port exposed on a public interface.
