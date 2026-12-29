// Checks the documents: links, IDs, feature list against the plan page, and
// anything that must not be in a public repository. No dependencies.
// Run: node scripts/check-docs.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (file, message) => errors.push(`${file}: ${message}`);
const read = (file) => readFileSync(join(root, file), 'utf8');

// Tracked files, plus new ones that git does not ignore.
const files = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { cwd: root, encoding: 'utf8' })
  .split('\0').filter((f) => f && existsSync(join(root, f)));
const docs = files.filter((f) => f.endsWith('.md'));

// 1. The feature list: unique IDs, and the same names and phases as the plan page.
const features = new Map();
const listed = new Set();
for (const file of docs.filter((f) => /^docs\/features\/(?!README)/.test(f))) {
  const text = read(file);
  const module = text.match(/^# [A-Z]{3}: .*\((.+)\)$/m)?.[1];
  if (!module) { fail(file, 'the title must look like "# DEB: Name (الاسم)"'); continue; }
  let phase = 0;
  for (const line of text.split('\n')) {
    phase = Number(line.match(/^## Phase (\d)/)?.[1] ?? phase);
    const id = line.match(/^\| ([A-Z]{3}-\d\d) \|/)?.[1];
    if (!id) continue;
    if (features.has(id)) fail(file, `${id} is used twice`);
    const dropped = /\bdropped\b/i.test(line);
    features.set(id, { phase, dropped });
    if (!dropped) listed.add(`${module} | phase ${phase} | ${line.split(' | ').at(-1).replace(/\s*\|\s*$/, '').trim()}`);
  }
}
const plan = 'feature-map/index.html';
const source = read(plan).match(/^const M=(\[[\s\S]*?);?\s*^const all=/m)?.[1];
if (!source) fail(plan, 'the feature list (const M) was not found');
else {
  const planned = new Set();
  for (const [module, , items] of vm.runInNewContext(`(${source})`, {}, { timeout: 1000 }))
    for (const item of items) {
      const [phase, name] = item.split('|'); // 'phase|name|detail'
      planned.add(`${module} | phase ${phase} | ${name.trim()}`);
    }
  for (const f of planned) if (!listed.has(f)) fail('docs/features', `on the plan page but not here: ${f}`);
  for (const f of listed) if (!planned.has(f)) fail('docs/features', `not on the plan page: ${f}`);
}
const index = 'docs/features/README.md';
const active = [...features.values()].filter((f) => !f.dropped);
const totals = [1, 2, 3, 4, 5].map((p) => active.filter((f) => f.phase === p).length);
const totalRow = read(index).split('\n').find((l) => l.includes('**Total**')) ?? '';
if (String([...totalRow.matchAll(/\*\*(\d+)\*\*/g)].map((m) => +m[1])) !== String([...totals, active.length]))
  fail(index, `the total row must be ${[...totals, active.length].join(', ')}`);

// 2. Links and IDs in every document.
const defined = (file, letters) => new Set([...read(file).matchAll(new RegExp(`^\\| ([${letters}]-\\d+) \\|`, 'gm'))].map((m) => m[1]));
const numbered = new Set([...defined('docs/DECISIONS.md', 'D'), ...defined('docs/OPEN-QUESTIONS.md', 'QF')]);
const modules = [...new Set([...features.keys()].map((id) => id.slice(0, 3)))].join('|');
for (const file of docs) {
  const text = read(file);
  for (const [, link] of text.matchAll(/\]\(([^)#\s]+)[^)]*\)/g))
    if (!/^[a-z]+:/i.test(link) && !existsSync(resolve(root, dirname(file), link))) fail(file, `broken link: ${link}`);
  for (const [id] of text.matchAll(new RegExp(`\\b(?:${modules})-\\d\\d\\b`, 'g')))
    if (!features.has(id)) fail(file, `unknown feature ${id}`);
  for (const [id] of text.matchAll(/\b[DQF]-\d+\b/g))
    if (!numbered.has(id)) fail(file, `unknown decision or question ${id}`);
}

// 3. Settings that must stay readable.
for (const file of files.filter((f) => f.endsWith('.json')))
  try { JSON.parse(read(file)); } catch (e) { fail(file, `invalid JSON: ${e.message}`); }

// 4. What must never be in a public repository. The value found is not printed.
const privateFile = /(^|\/)\.env(?!\.example$)(\.|$)|\.(pdf|dat|bak|mdf|ldf|nx1|edr|xlsx?|csv|sqlite|db|pem|key|p12|jks)$/i;
const privateText = [
  ['a private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['an access token', /\b(gh[pousr]_\w{30,}|github_pat_\w{30,}|sk-[\w-]{20,}|AKIA[0-9A-Z]{16})\b/],
  ['a password or key with a value', /\b(password|secret|token|api[_-]?key)["']?\s*[:=]\s*["'][^"'\s]{8,}["']/i],
  ['an e-mail address', /[\w.+-]+@(?!anthropic\.com|users\.noreply\.github\.com|example\.(com|org))[\w-]+\.[a-z]{2,}/i],
  ['a Syrian mobile number', /(\+?963|\b0)9\d{8}\b/],
];
for (const file of files) {
  if (privateFile.test(file)) { fail(file, 'this kind of file must not be committed'); continue; }
  const text = read(file);
  if (text.includes('\0')) continue;
  for (const [what, pattern] of privateText)
    text.split('\n').forEach((line, i) => pattern.test(line) && fail(`${file}:${i + 1}`, `looks like ${what}`));
}

if (errors.length) {
  console.error(`${errors.length} problem(s):\n${errors.map((e) => `- ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`Documents are fine: ${docs.length} documents, ${active.length} features (${totals.join('/')}) match the plan page.`);
