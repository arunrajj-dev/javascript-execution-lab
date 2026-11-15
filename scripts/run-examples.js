import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = `${directory}/${entry.name}`;
    return entry.isDirectory()
      ? walk(path)
      : /\.(js|cjs)$/.test(path)
        ? [path]
        : [];
  });
}
for (const file of walk('src')) {
  console.log(`\n> ${file}`);
  const result = spawnSync(process.execPath, [file], {
    encoding: 'utf8',
    timeout: 10000,
  });
  process.stdout.write(result.stdout ?? '');
  process.stderr.write(result.stderr ?? '');
  if (result.status !== 0 || result.error)
    throw new Error(`Example failed: ${file}`, { cause: result.error });
}
