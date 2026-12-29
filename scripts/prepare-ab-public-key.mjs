// Run after the consumer build and before deployment. Never logs key material.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const key = process.env.AB_SUPABASE_PUBLISHABLE_KEY;
if (!key || !/^sb_publishable_[A-Za-z0-9_.-]+$/.test(key)) throw new Error('AB_SUPABASE_PUBLISHABLE_KEY must be a publishable key');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const files = ["js/auth-gate.js"];
for (const file of files) {
  const path = resolve(root, file);
  const source = readFileSync(path, 'utf8');
  if (!source.includes('__AB_SUPABASE_PUBLISHABLE_KEY__')) throw new Error('Rebuild the prepared source before rendering: ' + file);
  writeFileSync(path, source.replaceAll('__AB_SUPABASE_PUBLISHABLE_KEY__', key));
}
console.log('Public configuration rendered; key values withheld');
