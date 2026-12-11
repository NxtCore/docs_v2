// Builds glossary.tsv (key, en, de) from the app's translation seed.
import { readFileSync, writeFileSync } from 'node:fs';
const plan = new URL('..', import.meta.url).pathname;
const inv = JSON.parse(readFileSync(plan + 'inventory.json', 'utf8'));
const app = new URL(inv.app_repo + '/', 'file://' + plan + '../../').pathname;
const sql = readFileSync(app + 'migrations/20251226000000_initial_schema.sql', 'utf8');
const rows = {};
for (const m of sql.matchAll(/\('(en|de)',\s*'([^']+)',\s*'((?:[^']|'')*)'\)/g)) {
  (rows[m[2]] ??= {})[m[1]] = m[3].replace(/''/g, "'").replace(/[\t\n]/g, ' ');
}
const keys = Object.keys(rows).sort();
writeFileSync(plan + 'glossary.tsv', 'key\ten\tde\n' + keys.map(k => [k, rows[k].en ?? '', rows[k].de ?? ''].join('\t')).join('\n') + '\n');
console.log(keys.length + ' keys -> glossary.tsv');
