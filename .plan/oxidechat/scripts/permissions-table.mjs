// Generates reference/permissions.mdx in every language from the app's permission list and translations.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const plan = new URL('..', import.meta.url).pathname;
const docs = join(plan, '../..');
const inv = JSON.parse(readFileSync(join(plan, 'inventory.json'), 'utf8'));
const perms = [...readFileSync(join(docs, inv.app_repo, 'src/types/permissions/mod.rs'), 'utf8').matchAll(/= "([a-z.]+)"/g)].map(m => m[1]);
const gl = Object.fromEntries(readFileSync(join(plan, 'glossary.tsv'), 'utf8').split('\n').slice(1).filter(Boolean).map(l => { const [k, en, de] = l.split('\t'); return [k, { en, de }]; }));
const groupOf = (n) => { const [first, area] = n.split('.'); return !area || area === '*' ? 'wildcard' : first === 'admin' ? 'admin_' + area : first; };
const text = {
  en: { title: 'Permissions', description: 'Every permission a role can grant.', intro: 'Roles grant these permissions. Assign roles to users under **Settings → Roles**; see [Roles and permissions](/oxidechat/en/admin/roles).', name: 'Permission', code: 'Code' },
  de: { title: 'Berechtigungen', description: 'Alle Berechtigungen, die eine Rolle vergeben kann.', intro: 'Rollen vergeben diese Berechtigungen. Siehe [Rollen und Berechtigungen](/oxidechat/de/admin/roles).', name: 'Berechtigung', code: 'Code' },
};
for (const lang of inv.languages) {
  const t = text[lang];
  const groups = [...new Set(perms.map(groupOf))];
  const body = groups.map(g => `## ${gl['roles.group.' + g]?.[lang] ?? g}\n\n| ${t.name} | ${t.code} |\n| --- | --- |\n` +
    perms.filter(p => groupOf(p) === g).map(p => `| ${gl['roles.permission.' + p]?.[lang] ?? p} | \`${p}\` |`).join('\n')).join('\n\n');
  mkdirSync(join(docs, 'oxidechat', lang, 'reference'), { recursive: true });
  writeFileSync(join(docs, 'oxidechat', lang, 'reference/permissions.mdx'), `---\ntitle: "${t.title}"\ndescription: "${t.description}"\n---\n\n${t.intro}\n\n${body}\n`);
}
console.log(perms.length + ' permissions written');
