// Rewrites the OxideChat product in docs.json from inventory.json, listing only pages that exist.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const plan = new URL('..', import.meta.url).pathname;
const docs = join(plan, '../..');
const inv = JSON.parse(readFileSync(join(plan, 'inventory.json'), 'utf8'));
const cfgPath = join(docs, 'docs.json');
const cfg = JSON.parse(readFileSync(cfgPath, 'utf8'));
const product = cfg.navigation.products.find(p => p.product === 'OxideChat');
product.languages = inv.languages.map((lang, i) => {
  const page = (p) => `oxidechat/${lang}/${p.slug}`;
  const tabs = inv.tabs.map(t => ({
    tab: t.tab[lang],
    groups: t.groups.map(g => ({ group: inv.groups[g][lang], pages: inv.pages.filter(p => p.group === g && existsSync(join(docs, page(p) + '.mdx'))).map(page) }))
      .filter(g => g.pages.length),
  })).filter(t => t.groups.length);
  return { language: lang, ...(i === 0 ? { default: true } : {}), tabs };
});
delete product.groups; delete product.tabs;
writeFileSync(cfgPath, JSON.stringify(cfg, null, 2) + '\n');
console.log('docs.json: ' + product.languages.map(l => l.language + ' ' + l.tabs.flatMap(t => t.groups.flatMap(g => g.pages)).length + ' pages').join(', '));
