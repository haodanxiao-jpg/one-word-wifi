// One Word for Your Wi-Fi — make.fun entry.
// Writes exactly one word to /output/entry.txt (gate: 1-20 characters).
// The word: "Gaslighting" — full bars, five bars of confidence, and yet
// nothing loads; the connection insists the problem is you.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const WORD = 'Gaslighting';

// The gate accepts 1-20 characters and the task allows one word only.
const chars = [...WORD].length;
if (chars < 1 || chars > 20 || /\s/.test(WORD)) throw new Error(`entry "${WORD}" is not a single word inside the 1-20 gate`);

const out = process.env.MAKEFUN_OUTPUT ? `${process.env.MAKEFUN_OUTPUT}/entry.txt` : '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, WORD, 'utf8');
console.log(WORD);
