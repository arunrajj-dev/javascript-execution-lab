import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const outputs = JSON.parse(
  readFileSync(new URL('./example-outputs.json', import.meta.url), 'utf8'),
);
for (const [path, expected] of Object.entries(outputs)) {
  test(`standalone output: ${path}`, () => {
    const output = execFileSync(
      process.execPath,
      ['--unhandled-rejections=strict', path],
      { encoding: 'utf8', timeout: 10000 },
    );
    assert.equal(output.replaceAll('\r\n', '\n').trim(), expected);
  });
}
