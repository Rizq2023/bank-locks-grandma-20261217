import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "I check every lock on the bank's invisible doors, then chase the one intern who keeps propping them open with a chair.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || '/output';

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, entry + '\n', { encoding: 'utf8', mode: 0o644 });
  return target;
}

const written = writeEntry(outDir);
const readBack = readFileSync(written, 'utf8');
if (readBack !== entry + '\n') {
  throw new Error('entry read-back mismatch');
}
if (entry.trim().length === 0) {
  throw new Error('entry must not be blank');
}
function validateGrandma(text: string): void {
  if (text.length > 200) throw new Error('grandma line over 200 gate');
  if (text.split(' ').length > 25) throw new Error('grandma line over 25 words');
  if (!text.includes('invisible doors')) throw new Error('plain-words job image missing');
  if (!text.endsWith('with a chair.')) throw new Error('intern chair closer missing');
}
function describeGrandma(text: string): string {
  return 'words=' + text.split(' ').length + ', intern=' + text.includes('one intern');
}
console.log('grandma check: ' + describeGrandma(entry));
validateGrandma(entry);
console.log('wrote ' + written + ' (' + entry.length + ' chars, gate 200)');
