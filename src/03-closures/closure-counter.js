export function createCounter(initial = 0) {
  let count = initial;
  return { increment: () => ++count, value: () => count };
}
export const multiplyBy = (factor) => (value) => factor * value;
export function loopClosures() {
  const shared = [],
    separate = [];
  for (var i = 0; i < 3; i++) shared.push(() => i);
  for (let j = 0; j < 3; j++) separate.push(() => j);
  return [shared.map((fn) => fn()), separate.map((fn) => fn())];
}
export function memoizeUnary(fn) {
  const cache = new Map();
  function memoized(key) {
    if (!cache.has(key)) cache.set(key, fn(key));
    return cache.get(key);
  }
  memoized.clear = () => cache.clear();
  return memoized;
}
export function createStore(value) {
  let retained = value;
  return {
    read: () => retained,
    release: () => {
      retained = null;
    },
  };
}
export async function asyncClosure(value) {
  await Promise.resolve();
  return () => value;
}
if (import.meta.main) {
  const a = createCounter(),
    b = createCounter(10);
  console.log('independent counters:', a.increment(), b.increment(), a.value());
  console.log('factory:', multiplyBy(3)(4));
  console.log('loops:', JSON.stringify(loopClosures()));
  const cached = memoizeUnary((n) => n * n);
  console.log('memoized:', cached(4), cached(4));
  console.log('async closure:', (await asyncClosure('retained'))());
  const store = createStore({ data: 'retained' });
  store.release();
  console.log('released:', store.read());
}
