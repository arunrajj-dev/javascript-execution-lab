export function copyDemo() {
  let primitive = 1;
  let copied = primitive;
  copied++;
  const original = { nested: { count: 1 } };
  const alias = original,
    shallow = { ...original },
    deep = structuredClone(original);
  shallow.nested.count = 2;
  return {
    primitive,
    copied,
    aliasSame: alias === original,
    shallowSame: shallow === original,
    original: original.nested.count,
    deep: deep.nested.count,
  };
}
export function equalityDemo() {
  return [
    Object.is(NaN, NaN),
    NaN === NaN,
    Object.is(0, -0),
    0 === -0,
    {} === {},
  ];
}
export function weakMetadata() {
  const metadata = new WeakMap(),
    visited = new WeakSet();
  return {
    set(object, value) {
      metadata.set(object, value);
      visited.add(object);
    },
    get: (object) => metadata.get(object),
    has: (object) => visited.has(object),
  };
}
export function retainedReference() {
  const cache = new Map();
  return {
    keep: (key) => cache.set(key, { data: 'retained' }),
    size: () => cache.size,
    release: (key) => cache.delete(key),
  };
}
if (import.meta.main) {
  console.log(JSON.stringify(copyDemo()));
  console.log(JSON.stringify(equalityDemo()));
  const key = {};
  const weak = weakMetadata();
  weak.set(key, 'private');
  console.log('weak metadata:', weak.get(key), weak.has(key));
  const cache = retainedReference();
  cache.keep(key);
  cache.release(key);
  console.log('strong cache after release:', cache.size());
}
