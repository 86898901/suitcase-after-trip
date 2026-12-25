import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'You dug out your charger and zipped me back up. See you in a week.';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
console.log(entry);
