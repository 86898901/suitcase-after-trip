const assert = require('node:assert/strict');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { test } = require('node:test');

test('writes and prints one nonblank line of at most 160 characters', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'suitcase-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const outputDir = join(root, 'output');
  const previous = process.env.OUTPUT_DIR;
  t.after(() => {
    if (previous === undefined) delete process.env.OUTPUT_DIR;
    else process.env.OUTPUT_DIR = previous;
  });
  process.env.OUTPUT_DIR = outputDir;
  const log = t.mock.method(console, "log", () => {});
  require("../main.ts");

  const entry = readFileSync(join(outputDir, 'entry.txt'), 'utf8');
  assert.ok(entry.trim().length > 0);
  assert.doesNotMatch(entry, /[\r\n\u2028\u2029]/u);
  assert.ok([...entry].length <= 160);
  assert.deepEqual(log.mock.calls.map(call => call.arguments), [[entry]]);
});
