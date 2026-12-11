// Fails when an app feature has no docs page, a listed source is gone, or a page file is missing.
// Usage: node coverage.mjs [--env]   (--env prints every environment variable)
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const plan = new URL('..', import.meta.url).pathname;
const docs = join(plan, '../..');
const inv = JSON.parse(readFileSync(join(plan, 'inventory.json'), 'utf8'));
const app = join(docs, inv.app_repo);
const walk = (d) => readdirSync(join(app, d)).flatMap(f => { const p = join(d, f); return statSync(join(app, p)).isDirectory() ? walk(p) : [p]; });
const read = (p) => readFileSync(join(app, p), 'utf8');
const pages = inv.pages, ig = inv.ignore;
const covers = (field, item) => pages.some(p => p[field].some(s => s === '*' || item === s || item.startsWith(s.endsWith('/') ? s : s + '/')));

const envVars = new Set();
for (const m of read('.env.example').matchAll(/^#?\s*([A-Z][A-Z0-9_]{2,})=/gm)) envVars.add(m[1]);
for (const m of read('Dockerfile').matchAll(/^ENV ([A-Z][A-Z0-9_]+)=/gm)) envVars.add(m[1]);
for (const f of walk('src').filter(f => f.endsWith('.rs'))) {
  const s = read(f);
  for (const m of s.matchAll(/env::var(?:_os)?\(\s*"([A-Z][A-Z0-9_]+)"/g)) envVars.add(m[1]);
  for (const m of s.matchAll(/const ENV_[A-Z0-9_]+: &str = "([A-Z][A-Z0-9_]+)"/g)) envVars.add(m[1]);
}
envVars.delete('SQLX_OFFLINE');
if (process.argv.includes('--env')) { console.log([...envVars].sort().join('\n')); process.exit(0); }

const problems = [];
const check = (label, items, field, ignored = {}) => {
  for (const i of items) if (!(i in ignored) && !covers(field, i)) problems.push(`${label} not documented: ${i}`);
};
check('frontend page', walk('frontend/pages').filter(f => f.endsWith('.vue')), 'sources', ig.frontend_pages);
check('route file', walk('src/routes').filter(f => f.endsWith('.rs')), 'sources', ig.routes);
check('e2e spec', readdirSync(join(app, 'e2e/tests')).filter(f => f.endsWith('.ts')), 'specs', ig.specs);
check('permission', [...read('src/types/permissions/mod.rs').matchAll(/= "([a-z.]+)"/g)].map(m => m[1]), 'permissions');
check('env var', [...envVars], 'env');

let sec = '';
for (const line of read('AGENTS.md').split('\n')) {
  if (line.startsWith('## ')) sec = line.slice(3);
  if (!['Architecture', 'Frontend', 'Local Development'].includes(sec) || !line.startsWith('- ')) continue;
  const text = line.slice(2).replace(/`/g, '');
  const hit = (s) => text.startsWith(s);
  if (!ig.agents_md.some(hit) && !pages.some(p => p.agents_md.some(hit))) problems.push('AGENTS.md bullet not documented: ' + text.slice(0, 90));
}
for (const p of pages) for (const s of [...p.sources]) if (!existsSync(join(app, s))) problems.push(`${p.slug}: source missing: ${s}`);
for (const p of pages) for (const s of p.specs) if (!existsSync(join(app, 'e2e/tests', s))) problems.push(`${p.slug}: spec missing: ${s}`);

const status = { todo: [], partial: [], done: [] };
for (const p of pages) {
  const have = inv.languages.filter(l => existsSync(join(docs, 'oxidechat', l, p.slug + '.mdx')));
  (have.length === 0 ? status.todo : have.length < inv.languages.length ? status.partial : status.done).push(p.slug);
}
console.log(`pages: ${status.done.length} done, ${status.partial.length} partial, ${status.todo.length} todo`);
if (status.partial.length) console.log('partial: ' + status.partial.join(', '));
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log('coverage ok');
