// Funniest Error Message for Real Life Wins — a make.fun entry
// (Node 22+, standard library only). Writes exactly one sentence to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), or to
// --output <dir>/entry.txt when that flag is given.
// Gate: 1..180 characters; brief: one sentence, at most 25 words,
// with a realistic error code for an everyday human problem.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Error 418 is the real HTTP "I'm a teapot" code, borrowed here for a
// human who is not yet operational: the system expected a functioning
// adult before coffee and instead found snooze-button negotiations,
// with the standard deadpan remedy — retry after caffeine.
const LINE =
  'Error 418: adulthood.exe expected a functioning human before coffee, but found one negotiating with the snooze button for the fourth time; retry after caffeine.';

const LIMIT = 180;
if (LINE.length < 1 || LINE.length > LIMIT) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1..${LIMIT} limit`);
}
if (LINE.includes('\n') || LINE.includes('\r')) {
  throw new Error('entry must be a single line');
}
// The brief caps the message at 25 words, tighter than the character
// gate; count words here so a future edit cannot quietly break it.
// (The full stop inside "adulthood.exe" is part of the joke's filename,
// not a second sentence, so sentence shape is checked by the ending.)
const words = LINE.trim().split(/\s+/).length;
if (words > 25) {
  throw new Error(`entry is ${words} words, over the 25-word limit`);
}
if (!LINE.endsWith('.') || LINE.trim().length === 0) {
  throw new Error('entry must be one non-empty sentence ending in a full stop');
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);
