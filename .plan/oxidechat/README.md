# OxideChat docs pipeline

Plan and tooling for the OxideChat docs (`oxidechat/en`, `oxidechat/de`). Not published (`.mintignore`).
Expects the OxideChat repo next to this one (`app_repo` in inventory.json).

| File | What |
| --- | --- |
| `inventory.json` | Every docs page: slug, group, titles, audience, sources, e2e specs, permissions, env vars, AGENTS.md bullets, notes. The single source of truth. |
| `STYLE.md` | Writing rules every page follows. |
| `glossary.tsv` | All UI labels in English and German, generated from the app. |
| `prompts/` | Prompts for the write, check and translate steps. |
| `reports/` | One fact-check report per page with changes and open questions. |

## Steps

```bash
node .plan/oxidechat/scripts/glossary.mjs          # after app translations change
node .plan/oxidechat/scripts/coverage.mjs          # fails when an app feature has no page
.plan/oxidechat/run.sh all chat                    # write (sonnet) -> check (haiku) -> translate (haiku) for a group
.plan/oxidechat/run.sh write admin/budgets         # one step, one page
node .plan/oxidechat/scripts/permissions-table.mjs # generated reference page
grep -rh "OPEN:" oxidechat/ | sort                 # open questions for the maintainer
npx mint validate && npx mint broken-links
```

Existing output is skipped; `FORCE=1` redoes it. `run.sh` regenerates the OxideChat navigation in docs.json (only existing pages) and runs the coverage check.

## When the app changes

1. A new feature makes `coverage.mjs` fail. Add a page (or extend one) in inventory.json, or add the item to `ignore` with a reason.
2. Run the pipeline for that page with `FORCE=1`.
