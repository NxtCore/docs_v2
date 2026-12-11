# Fact-check: gateway/playground-and-logs (EN)

Sources checked: `frontend/pages/developer/playground.vue`, `models.vue`, `logs.vue`, `usage.vue`, plus `components/developer/ModelRoutes.vue`, `components/settings/AnalyticsDashboard.vue`, `stores/developerStore.ts`, `src/jobs.rs`, `src/types/request_logs/mod.rs`. Labels checked against `glossary.tsv`. Links checked against `inventory.json`.

## Changes

1. **Playground, step "Open the Playground"**: the empty-state button is labelled **Create key** (`developer.keys.create`), not **Create API key**.
2. **Models, "Browse models"**: aliases replace the model ID in the model name cell, not in a "model ID column". The old wording named a column that does not exist.
3. **Models, "Good to know"**: the **This team grants no models** message is shown on the Models page when your teams grant no models at all. It is not per team. Reworded to match `models.vue`.

## Verified, no change

- Nav labels: Playground, Models, Request Logs, Usage.
- Playground: field labels, send/stop, Ctrl+Enter / Cmd+Enter, metrics labels, Code tab languages, Request details tab, key secret kept in session memory only (`sessionTokens`, no persistence), Forget.
- Models: sort columns, type filter options, feature toggles, counter, price hint (per million tokens, range, dash), endpoints column (arrow = passed through 1:1, shuffle = converted, shown on hover), fallback order for gateway targets.
- Request logs: all columns, error types, finish reasons, Show scope options, Export CSV/JSON, file name, retention options, retention runs automatically (hourly job), prompts and responses not stored (`request_logs` types carry no content).
- Usage: title **My Usage**, tabs Overview / Trends / Explore, date filter on the page.

## Open questions

Still open after the check; left in the page as `OPEN` comments:

1. Which Developer menu entries are visible to which roles or permissions? The four pages contain no permission checks.
2. What do the Overview, Trends and Explore tabs show in detail? Only their names were confirmed.
3. Do Playground requests count against budgets and rate limits, and do they appear in the request logs? The page sources do not say.

Not verified in detail: the "Special rates" marker next to output prices (`PricingSpecialRates`) and the exact position of the date filter on the Usage page. Both render where the page says.
