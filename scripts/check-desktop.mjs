#!/usr/bin/env node
// Static sanity check for the desktop renderer: EN/FA dictionaries must define
// the same keys, and every data-i18n attribute / literal t('...') key must
// resolve in both languages.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(path.join(root, 'desktop', 'index.html'), 'utf8');
const js = readFileSync(path.join(root, 'desktop', 'renderer.js'), 'utf8');

const start = js.indexOf('const I18N = {');
const end = js.indexOf('const TOOL_VIEWS');
if (start < 0 || end < 0) {
  console.error('Could not locate the I18N dictionary in desktop/renderer.js');
  process.exit(1);
}
let I18N;
try {
  const literal = js.slice(start + 'const I18N ='.length, end).trim().replace(/;$/, '');
  I18N = new Function(`return (${literal});`)();
} catch (err) {
  console.error('Could not parse the desktop I18N dictionary: ' + err.message);
  process.exit(1);
}

const en = I18N.en || {};
const fa = I18N.fa || {};
const enKeys = new Set(Object.keys(en));
const faKeys = new Set(Object.keys(fa));
let failed = false;

const missingFa = [...enKeys].filter((k) => !faKeys.has(k));
const missingEn = [...faKeys].filter((k) => !enKeys.has(k));
if (missingFa.length) {
  failed = true;
  console.error('✗ desktop FA is missing keys: ' + missingFa.join(', '));
}
if (missingEn.length) {
  failed = true;
  console.error('✗ desktop EN is missing keys: ' + missingEn.join(', '));
}

const used = new Set();
let m;
const attrRe = /data-i18n(?:-html)?="([^"]+)"/g;
while ((m = attrRe.exec(html))) used.add(m[1]);
const callRe = /\bt\('([a-zA-Z0-9_.]+)'\)/g;
while ((m = callRe.exec(js))) used.add(m[1]);
const tplRe = /data-i18n="([a-zA-Z0-9_.]+)"/g;
while ((m = tplRe.exec(js))) used.add(m[1]);

const missing = [...used].filter((k) => !enKeys.has(k) || !faKeys.has(k));
if (missing.length) {
  failed = true;
  console.error('✗ desktop keys used but not defined: ' + missing.join(', '));
}
const unused = [...enKeys].filter((k) => !used.has(k));
if (!failed) {
  console.log(`✓ desktop i18n: ${enKeys.size} EN / ${faKeys.size} FA keys, ${used.size} used` + (unused.length ? ` (unused: ${unused.join(', ')})` : ''));
}
process.exit(failed ? 1 : 0);
