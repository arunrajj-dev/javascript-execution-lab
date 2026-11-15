function duration(ms) {
  if (!Number.isFinite(ms) || ms < 0)
    throw new RangeError('delay must be finite and nonnegative');
}
export function debounce(fn, wait, scheduler = globalThis) {
  duration(wait);
  let timer;
  function wrapped(...args) {
    if (timer !== undefined) scheduler.clearTimeout(timer);
    timer = scheduler.setTimeout(() => {
      timer = undefined;
      fn.apply(this, args);
    }, wait);
  }
  wrapped.cancel = () => {
    if (timer !== undefined) scheduler.clearTimeout(timer);
    timer = undefined;
  };
  return wrapped;
}
export function throttle(fn, wait, now = Date.now) {
  duration(wait);
  let last = -Infinity;
  return function (...args) {
    const time = now();
    if (time - last >= wait) {
      last = time;
      return fn.apply(this, args);
    }
  };
}
export function once(fn) {
  let called = false,
    result;
  return function (...args) {
    if (!called) {
      result = fn.apply(this, args);
      called = true;
    }
    return result;
  };
}
export function memoize(fn) {
  const cache = new Map();
  function wrapped(key) {
    if (!cache.has(key)) cache.set(key, fn.call(this, key));
    return cache.get(key);
  }
  wrapped.clear = () => cache.clear();
  return wrapped;
}
export function sleep(ms) {
  duration(ms);
  return new Promise((resolve) => setTimeout(resolve, ms));
}
export async function retry(
  fn,
  { attempts = 3, delay = 0, wait = sleep } = {},
) {
  if (!Number.isInteger(attempts) || attempts < 1)
    throw new RangeError('attempts must be positive');
  duration(delay);
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      return await fn(attempt);
    } catch (error) {
      if (attempt === attempts) throw error;
      await wait(delay);
    }
  }
}
export async function mapLimit(items, limit, mapper) {
  if (!Number.isInteger(limit) || limit < 1)
    throw new RangeError('limit must be positive');
  const values = Array.from(items),
    results = new Array(values.length);
  let next = 0,
    failed = false;
  async function worker() {
    while (!failed) {
      const index = next++;
      if (index >= values.length) return;
      try {
        results[index] = await mapper(values[index], index);
      } catch (error) {
        failed = true;
        throw error;
      }
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, values.length) }, worker),
  );
  return results;
}
export class EventEmitter {
  #events = new Map();
  on(event, listener) {
    if (typeof listener !== 'function')
      throw new TypeError('listener must be a function');
    const listeners = this.#events.get(event) ?? new Set();
    listeners.add(listener);
    this.#events.set(event, listeners);
    return () => this.off(event, listener);
  }
  off(event, listener) {
    const listeners = this.#events.get(event);
    listeners?.delete(listener);
    if (listeners?.size === 0) this.#events.delete(event);
  }
  emit(event, ...args) {
    const listeners = [...(this.#events.get(event) ?? [])];
    for (const listener of listeners) listener(...args);
    return listeners.length > 0;
  }
}
export const compose =
  (...functions) =>
  (value) =>
    functions.reduceRight((result, fn) => fn(result), value);
if (import.meta.main) {
  const delayed = debounce((value) => console.log('debounce:', value), 0);
  delayed('old');
  delayed('latest');
  await sleep(5);
  const limited = throttle(
    (value) => value,
    10,
    () => 0,
  );
  console.log('throttle:', limited(1), limited(2));
  const one = once(() => 42);
  console.log('once:', one(), one());
  const square = memoize((n) => n * n);
  console.log('memoize:', square(4));
  console.log(
    'retry:',
    await retry((attempt) => {
      if (attempt < 2) throw new Error('transient');
      return 'ok';
    }),
  );
  console.log(
    'mapLimit:',
    JSON.stringify(await mapLimit([1, 2, 3], 2, async (n) => n * 2)),
  );
  const emitter = new EventEmitter();
  emitter.on('message', (value) => console.log('event:', value));
  emitter.emit('message', 'hello');
  console.log(
    'compose:',
    compose(
      (n) => n + 1,
      (n) => n * 2,
    )(3),
  );
}
