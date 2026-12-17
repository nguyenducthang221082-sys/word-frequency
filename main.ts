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
const words = text.match(/[a-z]+/g);
if (words) {
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    counts.set(w, (counts.get(w) || 0) + 1);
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
