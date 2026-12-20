// The Sky Has a Screensaver — entry for u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: one sentence, no links or names, sky-screensaver closer.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = 'When the Wi-Fi dies, I restart the router, then myself, then go outside and discover the neighbours have names and the sky has a screensaver.';
// Gate cap for this bounty is 240 characters.
const cap = 240;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
