export function executionFlow() {
  const trace = ['global:start'];
  function outer() {
    trace.push('outer:enter');
    function inner() {
      trace.push('inner:enter', 'inner:exit');
    }
    inner();
    trace.push('outer:exit');
  }
  outer();
  trace.push('global:end');
  return trace;
}
export function factorial(n) {
  if (!Number.isSafeInteger(n) || n < 0 || n > 170)
    throw new RangeError('Use an integer from 0 to 170');
  return n < 2 ? 1 : n * factorial(n - 1);
}
export function factorialIterative(n) {
  if (!Number.isSafeInteger(n) || n < 0 || n > 170)
    throw new RangeError('Use an integer from 0 to 170');
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
export function stackTrace() {
  function outer() {
    return inner();
  }
  function inner() {
    return new Error('Inspect callers').stack;
  }
  return outer();
}
export function overflow() {
  function recurse() {
    return 1 + recurse();
  }
  try {
    recurse();
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    return error.name;
  }
}
if (import.meta.main) {
  console.log(executionFlow().join(' > '));
  console.log('factorials:', factorial(5), factorialIterative(5));
  console.log('overflow:', overflow());
  console.log('stack includes inner:', stackTrace().includes('inner'));
}
