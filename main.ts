// The Sky Has a Screensaver — backup plan when the Wi-Fi dies.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One sentence, no links or names: router, self, then the outdoors,
// where neighbours have names and the sky runs a screensaver.
const entry =
  'When the Wi-Fi dies, I restart the router, then myself, then go ' +
  'outside and discover the neighbours have names and the sky has a screensaver.';

// Gate cap for this bounty: 240 characters.
const cap = 240;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
