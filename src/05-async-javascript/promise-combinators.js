export function callbackApi(value, callback) {
  queueMicrotask(() =>
    value instanceof Error ? callback(value) : callback(null, value),
  );
}
export function simulatedApi(value) {
  return new Promise((resolve, reject) =>
    callbackApi(value, (error, result) =>
      error ? reject(error) : resolve(result),
    ),
  );
}
export async function asyncFlow() {
  const events = ['sync'];
  const pending = simulatedApi(3).then((value) => {
    events.push(`then:${value}`);
    return value * 2;
  });
  events.push('after scheduling');
  const result = await pending;
  events.push(`await:${result}`);
  try {
    await simulatedApi(new Error('offline'));
  } catch (error) {
    events.push(`caught:${error.message}`);
  }
  return events;
}
export async function combinators() {
  return {
    all: await Promise.all([simulatedApi('profile'), simulatedApi('orders')]),
    settled: await Promise.allSettled([
      Promise.resolve('ok'),
      Promise.reject(new Error('failed')),
    ]),
    race: await Promise.race([Promise.resolve('first'), new Promise(() => {})]),
    any: await Promise.any([
      Promise.reject(new Error('skip')),
      Promise.resolve('success'),
    ]),
  };
}
if (import.meta.main) {
  console.log(JSON.stringify(await asyncFlow()));
  const result = await combinators();
  console.log(
    JSON.stringify({ ...result, settled: result.settled.map((x) => x.status) }),
  );
}
