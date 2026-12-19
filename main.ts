// One Image entry: a tiny, earnest kitchen robot dusted in flour, proudly
// holding a hilariously lopsided loaf of sourdough bread.
// The program hands in the finished picture: it copies picture.jpg (1024x1024
// JPEG, beside this file) to /output/entry.png, where the gate reads it.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entryTitle = 'Proud Little Baker, Lopsided Loaf';
console.log(`Handing in ${entryTitle}`);

mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'picture.jpg'), join(out, 'entry.png'));
console.log('Wrote entry.png: the proud little baker and its lopsided loaf');
