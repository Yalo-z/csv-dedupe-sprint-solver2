// Entry for "Fastest CSV Dedupe Sprint in Node": writes the judged
// Node program (main.mjs) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const entry = `// main.mjs - CSV dedupe: one read, one pass, one write.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const file = readdirSync('/input').find((f) => f.endsWith('.in'));
const id = file.slice(0, -3);

// latin1: bytes exact, no UTF-8 decode; whole-row compare.
const lines = readFileSync('/input/' + file, 'latin1').split('\\n');
if (lines.at(-1) === '') lines.pop(); // ignore trailing empty line

const seen = new Set();
let out = '';
for (const raw of lines) {
  const row = raw.charCodeAt(raw.length - 1) === 13
    ? raw.slice(0, -1) // CRLF: drop the CR
    : raw;
  // Header seeds seen (prints once); first occurrence wins, and
  // appending straight to out skips a kept-rows array and a join.
  if (!seen.has(row)) {
    seen.add(row);
    out += row + '\\n'; // every line newline-terminated
  }
}

writeFileSync('/output/' + id + '.out', out, 'latin1'); // one write
`;

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry);
