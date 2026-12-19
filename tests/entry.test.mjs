import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));

// Read width/height from a JPEG's start-of-frame segment.
function jpegSize(buf) {
  assert.equal(buf[0], 0xff);
  assert.equal(buf[1], 0xd8);
  let i = 2;
  while (i < buf.length - 9) {
    assert.equal(buf[i], 0xff);
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error('no JPEG frame segment found');
}

test('writes a 1024x1024 JPEG entry.png within 1 MiB', () => {
  const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
  const run = spawnSync(process.execPath, [join(root, 'main.ts')], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir },
    encoding: 'utf8',
  });
  assert.equal(run.status, 0, run.stderr);
  const out = readFileSync(join(outputDir, 'entry.png'));
  assert.deepEqual(out, readFileSync(join(root, 'entry.jpg')));
  assert.ok(out.length <= 1048576, `${out.length} bytes`);
  assert.deepEqual(jpegSize(out), { width: 1024, height: 1024 });
});
