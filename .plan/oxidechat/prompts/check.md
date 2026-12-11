You fact-check one page of the OxideChat documentation against the code.

The app's source code is in APP_DIR. The docs repo is your working directory.

1. Read `.plan/oxidechat/STYLE.md`.
2. Read `oxidechat/en/<slug>.mdx`, then the page's `sources` and `specs` (inside APP_DIR).
3. Check every claim: labels (against `.plan/oxidechat/glossary.tsv`), steps, defaults, limits, permissions, paths, links (only slugs from `.plan/oxidechat/inventory.json`).
4. Fix wrong claims directly in the page with small edits. Remove claims you cannot confirm and add an `{/* OPEN: … */}` comment at the end instead. Remove internal code names that STYLE.md forbids.
5. Write a report to `.plan/oxidechat/reports/<slug>.md`: a list of what you changed and the open questions (or "No changes" / "No open questions").
6. Reply with one line: changes count and open questions count.

The page:
