#!/usr/bin/env node
// Traceability check: every case ID in docs/test-plans/*.md must have a test whose title starts with it,
// and every test title must start with a case ID from a plan. Exit 1 on any gap.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ID = /\b([A-Z0-9]+-(?:API|UI)-\d{3})\b/g;

function files(dir, ext, acc = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files(p, ext, acc);
    else if (name.endsWith(ext)) acc.push(p);
  }
  return acc;
}

const planned = new Map();
for (const f of files('docs/test-plans', '.md')) {
  for (const line of readFileSync(f, 'utf8').split('\n')) {
    const m = /^\|\s*([A-Z0-9]+-(?:API|UI)-\d{3})\s*\|\s*(P\d)/.exec(line);
    if (m) planned.set(m[1], m[2]);
  }
}

const tested = new Map();
const untitled = [];
for (const f of files('tests', '.spec.ts')) {
  const text = readFileSync(f, 'utf8');
  for (const m of text.matchAll(/\btest\(\s*[`'"]([^`'"]+)[`'"]/g)) {
    const id = [...m[1].matchAll(ID)][0]?.[1];
    if (id && m[1].startsWith(id)) tested.set(id, `${f}: ${m[1]}`);
    else if (/^\$\{\s*id\s*\}/.test(m[1])) {
      // data-driven test: title starts with ${id}; the IDs come from `id: '<ID>'` entries in the same file
      for (const d of text.matchAll(/\bid:\s*['"]([A-Z0-9]+-(?:API|UI)-\d{3})['"]/g)) tested.set(d[1], `${f}: ${m[1]}`);
    } else untitled.push(`${f}: ${m[1]}`);
  }
}

const missing = [...planned.keys()].filter((id) => !tested.has(id));
const orphans = [...tested.keys()].filter((id) => !planned.has(id));

console.log(`Planned cases: ${planned.size}, covered by tests: ${planned.size - missing.length}`);
for (const id of missing) console.log(`  MISSING test for ${id} (${planned.get(id)})`);
for (const id of orphans) console.log(`  ORPHAN test ${id} is not in any plan: ${tested.get(id)}`);
for (const t of untitled) console.log(`  NO CASE ID in title: ${t}`);

if (missing.length || orphans.length || untitled.length) process.exit(1);
console.log('Traceability OK');
