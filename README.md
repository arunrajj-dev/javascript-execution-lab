# JavaScript Execution Lab

[![CI](https://github.com/arunrajj-dev/javascript-execution-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/arunrajj-dev/javascript-execution-lab/actions/workflows/ci.yml)

Runnable experiments in JavaScript execution, with explicit contracts, output predictions, debugging exercises, and automated tests. Built for Backend / Full-Stack Engineer interview preparation. The badge reports GitHub Actions state after the workflow is pushed; local checks are reported separately.

## Start here

Use a current patched **Node.js 24 LTS** release and npm. `.nvmrc` selects the supported major. Local verification used Node 24.13.0. Native ES modules are the default; the `.cjs` fixture demonstrates CommonJS scheduling. No runtime dependencies, services, API keys, or network calls are needed for examples.

```sh
npm ci
npm test
npm run lint
npm run format:check
npm run examples
npm run check
```

On Windows PowerShell use `npm.cmd` if execution policy blocks `npm.ps1`. With nvm installed, run `nvm use` before installation. `npm run format` applies formatting. `npm run check` runs lint, formatting checks, all tests, and every standalone example.

## Modules and runnable commands

| Module | Guide                                                                   | Run from repository root                                 |
| ------ | ----------------------------------------------------------------------- | -------------------------------------------------------- |
| 01     | [Execution contexts and call stack](src/01-execution-context/README.md) | `node src/01-execution-context/call-stack.js`            |
| 02     | [Scope and hoisting](src/02-scope-hoisting/README.md)                   | `node src/02-scope-hoisting/scope-and-tdz.js`            |
| 03     | [Closures and retained state](src/03-closures/README.md)                | `node src/03-closures/closure-counter.js`                |
| 04     | [this and prototypes](src/04-this-prototypes/README.md)                 | `node src/04-this-prototypes/binding-and-inheritance.js` |
| 05     | [Promises and async execution](src/05-async-javascript/README.md)       | `node src/05-async-javascript/promise-combinators.js`    |
| 06     | [Event loop and microtasks](src/06-event-loop/README.md)                | `node src/06-event-loop/io-and-starvation.js`            |
| 07     | [Objects, references, and memory](src/07-objects-memory/README.md)      | `node src/07-objects-memory/references-and-cloning.js`   |
| 08     | [Practical utilities](src/08-practical-utilities/README.md)             | `node src/08-practical-utilities/utilities.js`           |

The lab has **8 guided modules, 9 utility exercises, 10 standalone entry points, and 51 automated tests**. Each module guide contains objectives, prerequisites, implementation links, exact expected output, explanations, edge cases, tests, and interview prompts. The event-loop guide also covers the two standalone scheduling fixtures.

For a focused test run:

```sh
node --test tests/closures/closure-counter.test.js
node src/06-event-loop/scheduling.cjs
node src/06-event-loop/scheduling.js
```

For example, the counter prints `independent counters: 1 11 1`, showing that separate closure instances retain independent state. CommonJS prints `sync → nextTick → promise → microtask`; ESM prints `sync → promise → microtask → nextTick` for these entry points. Full outputs appear in the module guides and are checked by standalone regression tests.

## Engineering skills demonstrated

- Model lexical scope, stack flow, initialization, and receiver binding using observable behavior.
- Design small APIs with explicit failure, caching, timing, and concurrency contracts.
- Test promises without accidental unhandled rejections and use controlled clocks or gates where ordering matters.
- Separate execution-context-dependent Node behavior from language guarantees.
- Maintain ESM code, a deliberate CommonJS fixture, linting, formatting, lockfile installs, and CI.

## Repository structure

```text
.github/workflows/ci.yml
src/
  01-execution-context/     # call-stack.js + guide
  02-scope-hoisting/        # scope-and-tdz.js + guide
  03-closures/              # closure-counter.js + guide
  04-this-prototypes/       # binding-and-inheritance.js + guide
  05-async-javascript/      # promise-combinators.js + guide
  06-event-loop/            # I/O, starvation, CJS/ESM fixtures + guide
  07-objects-memory/        # references-and-cloning.js + guide
  08-practical-utilities/   # nine utilities + guide
tests/                     # module tests and standalone output regressions
scripts/run-examples.js
docs/
  interview-questions.md
  revision-cheatsheet.md
  learning-progress.md
  verification.md
package.json / package-lock.json
eslint.config.js / .prettierrc / .nvmrc / .gitignore
```

## Engineering decisions and limitations

Node's built-in test runner and strict assertions keep runtime dependencies at zero. ESLint and Prettier are development dependencies. Examples export testable functions and use `import.meta.main` so imports do not run demonstrations. Tests check outputs in fresh processes with strict unhandled-rejection handling, and assertions check semantics directly.

Recursion depth, exact stack formatting, garbage collection timing, and timer latency are intentionally not asserted. The teaching model of creation/execution phases does not promise engine internals. No universal top-level timer/immediate order is claimed. See [Node's queue documentation](https://nodejs.org/docs/latest-v24.x/api/process.html#when-to-use-queuemicrotask-vs-processnexttick) and [event-loop guide](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick).

The utility implementations prioritize readable fundamentals: unary unbounded memoization, fixed retry delays, leading-only throttle, trailing-only debounce, synchronous events, and a worker pool without cancellation. Simulated API calls use microtasks; they are not real HTTP calls or performance benchmarks. A fuller task-processing system belongs in the separate async-task-processor project.

## What I learned: reflection prompts

Use [learning progress](docs/learning-progress.md) to record your own experience. Suggested reflections: explain one incorrect output prediction, one edge case discovered by a test, and one trade-off you would change for a real caller. Implementation completion does not imply personal mastery.

## Interview discussion

Practice the [short and detailed answers](docs/interview-questions.md), then revise with the [cheatsheet](docs/revision-cheatsheet.md). Discuss lexical versus caller scope, context loss during method extraction, memory retention through caches, rejection versus cancellation, and the difference between bounded concurrency and parallel CPU work.

See [verification results](docs/verification.md) for actual local checks and their limits. CI runs on Node 24 on Linux and Windows; remote results must be checked on GitHub.
