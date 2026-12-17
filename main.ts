import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// The apology and snooze count establish the setup.
const apology = 'Sorry — I snoozed 17 times between 6:40 and 8:40;';
// Keep the punchline separate, joining with exactly one space.
const punchline = 'my thumb has a perfect attendance record, the rest of me is still negotiating.';
const entry = `${apology} ${punchline}`;

const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > 180) {
  throw new Error('Entry must contain between 1 and 180 characters.');
}
if (entry.trim().split(/\s+/u).length > 25) {
  throw new Error('Entry must contain at most 25 words.');
}
if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error('Entry must be a single line.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), entry, 'utf8');
