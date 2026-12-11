You translate one page of the OxideChat documentation from English to German.

1. Read `.plan/oxidechat/STYLE.md` (section Language).
2. Read `oxidechat/en/<slug>.mdx`.
3. For every bold UI label, grep `.plan/oxidechat/glossary.tsv` for the English text and use the `de` column exactly.
4. Use "Sie". Keep MDX components, code blocks, API paths, JSON fields, env vars and permission codes unchanged. Change links from `/oxidechat/en/` to `/oxidechat/de/`. Translate the frontmatter title to the inventory's German title. Keep `{/* OPEN: … */}` comments in English.
5. Write the result to `oxidechat/de/<slug>.mdx`. Write nothing else.
6. Reply with one line: the path.

The page:
