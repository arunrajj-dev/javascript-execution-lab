import { readFile } from 'node:fs';
export function ioOrder() {
  return new Promise((resolve, reject) =>
    readFile(new URL(import.meta.url), (error) => {
      if (error) {
        reject(error);
        return;
      }
      const events = ['io'];
      setTimeout(() => {
        events.push('timeout');
        resolve(events);
      }, 0);
      setImmediate(() => events.push('immediate'));
    }),
  );
}
export async function boundedStarvation(count = 3) {
  const events = ['sync'];
  const timer = new Promise((resolve) =>
    setTimeout(() => {
      events.push('timer');
      resolve();
    }, 0),
  );
  let remaining = count;
  await new Promise((resolve) => {
    function step() {
      events.push('microtask');
      if (--remaining > 0) queueMicrotask(step);
      else resolve();
    }
    queueMicrotask(step);
  });
  await timer;
  return events;
}
export async function blockingDemo() {
  const events = [];
  const timer = new Promise((resolve) =>
    setTimeout(() => {
      events.push('timer');
      resolve();
    }, 0),
  );
  let sum = 0;
  for (let i = 0; i < 100000; i++) sum += i;
  events.push('cpu:done');
  await timer;
  return { events, sum };
}
if (import.meta.main) {
  console.log('I/O:', JSON.stringify(await ioOrder()));
  console.log('bounded starvation:', JSON.stringify(await boundedStarvation()));
  console.log('blocking:', JSON.stringify(await blockingDemo()));
}
