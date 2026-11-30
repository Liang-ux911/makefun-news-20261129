// Entry program for the make.fun bounty "Sum up 29 November's world news in one image".
// The finished poster lives beside this file as entry.png; the program copies it to the
// output directory the grader reads (/output, or MAKEFUN_OUTPUT_DIR outside the grader).

import { copyFileSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

copyFileSync(source, join(outDir, 'entry.png'));

// Local sanity note only: warn on stderr if the poster ever grows past the gate's
// 1 MiB cap, so a local run shows it before submitting. The copy above is the entry.
import { statSync } from 'node:fs';
const bytes = statSync(source).size;
if (bytes > 1048576) console.error(`entry.png is ${bytes} bytes, over the 1048576-byte gate cap`);
