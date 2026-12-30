#!/usr/bin/env node
// Static sanity check for the website: every data-i18n* key must exist in both
// dictionaries, and both dictionaries must define the same key set.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(path.join(root, 'website', 'index.html'), 'utf8');
const js = readFileSync(path.join(root, 'website', 'app.js'), 'utf8');

function extractKeys(block) {
  const keys = new Set();
  const re = /'([a-zA-Z0-9_.]+)'\s*:/g;
  let m;
  while ((m = re.exec(block))) keys.add(m[1]);
  return keys;
}

const faStart = js.indexOf('fa: {');
const enStart = js.indexOf('en: {');
if (faStart < 0 || enStart < 0 || enStart < faStart) {
  console.error('Could not locate fa/en dictionaries in app.js');
  process.exit(1);
}
const faBlock = js.slice(faStart, enStart);
const enEnd = js.indexOf('const TYPED', enStart);
const enBlock = js.slice(enStart, enEnd);

const fa = extractKeys(faBlock);
const en = extractKeys(enBlock);

const used = new Set();
for (const m of html.matchAll(/data-i18n(?:-html|-title)?="([^"]+)"/g)) used.add(m[1]);

let errors = 0;
for (const key of used) {
  if (!fa.has(key)) { console.error(`Missing in FA: ${key}`); errors++; }
  if (!en.has(key)) { console.error(`Missing in EN: ${key}`); errors++; }
}
for (const key of fa) if (!en.has(key)) { console.error(`Key only in FA: ${key}`); errors++; }
for (const key of en) if (!fa.has(key)) { console.error(`Key only in EN: ${key}`); errors++; }

// Also make sure every file referenced by index.html exists.
for (const m of html.matchAll(/(?:href|src)="(?!https?:|#|mailto:)([^"]+)"/g)) {
  const rel = m[1].split('?')[0].split('#')[0];
  if (!rel) continue;
  const file = path.join(root, 'website', rel);
  try {
    readFileSync(file);
  } catch {
    console.error(`Missing referenced file: website/${rel}`);
    errors++;
  }
}

if (errors) {
  console.error(`\n${errors} problem(s) found.`);
  process.exit(1);
}
console.log(`OK — ${used.size} i18n keys used, ${fa.size} FA keys, ${en.size} EN keys, all referenced files present.`);
