import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const www = path.join(root, 'www');

fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(www, { recursive: true });

const filesToCopy = [
  'index.html',
  'styles.css',
  'app.js',
  'sw.js',
  'manifest.webmanifest'
];

for (const file of filesToCopy) {
  fs.copyFileSync(path.join(root, file), path.join(www, file));
}

const dirsToCopy = ['icons', 'data'];
for (const dir of dirsToCopy) {
  fs.cpSync(path.join(root, dir), path.join(www, dir), { recursive: true });
}

console.log(`Synced web assets cleanly into ${www}`);
