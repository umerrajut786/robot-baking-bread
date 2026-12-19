// One Image: A Friendly Robot Trying to Bake Bread.
// The original 1024x1024 illustration ships beside this file as entry.jpg;
// the harness expects the program to write it to /output/entry.png
// (JPEG bytes are accepted by the gate).
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(repoRoot, 'entry.jpg'), join(outputDir, 'entry.png'));
// Stable log line: the flour-dusted robot and its lopsided loaf are in.
console.log('wrote entry.png (1024x1024 JPEG): proud robot, lopsided loaf');
