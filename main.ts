import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from 'node:fs';

let name = null;
let text;
if (existsSync('/input')) {
  name = readdirSync('/input')[0];
  text = readFileSync('/input/' + name, 'latin1');
} else {
  text = readFileSync(0, 'latin1');
}

const counts = new Map();
// Manual scan avoids building a large intermediate array of every word.
let start = -1;
for (let i = 0; i <= text.length; i++) {
  const c = i < text.length ? text.charCodeAt(i) : 0;
  if (c >= 97 && c <= 122) {
    if (start < 0) start = i;
  } else if (start >= 0) {
    const w = text.slice(start, i);
    counts.set(w, (counts.get(w) || 0) + 1);
    start = -1;
  }
}

const entries = [...counts.entries()];
entries.sort((a, b) => (b[1] - a[1]) || (a[0] < b[0] ? -1 : 1));
let out = '';
const limit = entries.length < 10 ? entries.length : 10;
for (let i = 0; i < limit; i++) out += entries[i][0] + ' ' + entries[i][1] + '\n';

if (name !== null) {
  mkdirSync('/output', { recursive: true });
  writeFileSync('/output/' + name.slice(0, -3) + '.out', out);
} else {
  process.stdout.write(out);
}
