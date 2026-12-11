# Fact-check: admin/analytics (en)

Page: `oxidechat/en/admin/analytics.mdx`
Sources checked: `frontend/pages/settings/analytics.vue`, `frontend/components/settings/AnalyticsDashboard.vue`, `frontend/components/settings/AnalyticsDateFilter.vue`, `frontend/components/settings/analytics/ExploreTab.vue`, `frontend/stores/budgetStore.ts`, `src/routes/admin/analytics.rs`, `src/types/usage/{mod,repository}.rs`, `migrations/20251226000000_initial_schema.sql`, request-type call sites in `src/types/**` and `src/utils/tools/builtin/imagegen.rs`. Labels checked against `glossary.tsv`.

## Changes

1. **Description and intro**: removed "teams" as an analytics dimension. The dashboard has no team breakdown (the store loads `byTeam`, but no component renders it).
2. **Pick a period (step 3)**: "Choose Custom range to set From and To yourself" was wrong. The filter is a calendar range picker with no From/To fields. Now: pick start and end dates in the calendar. "The page reloads" changed to "The figures update".
3. **Look at one user**: the picker searches the label, which is username or email, not "name or email". Changed to "username or email".
4. **All-users breakdowns**: removed "team" (not shown). Rewrote the Service accounts sentence to match the code: any row without a user is labelled Service accounts, not only team-key requests.
5. **Grouping paragraph**: the list of API `group_by` values (model, user, team, day, day and model, API key) is not what the page offers. Replaced with what the Explore tab offers (**Model** or **User**). Kept the sort order, which the backend sets.
6. **Good to know**: removed "requests whose user, model or API key has since been deleted are counted". Only the deleted-model case is confirmed (`[deleted]` label). Kept that bullet.
7. **Related card**: "per user, team or provider" → "per user, team or API key" (budget scopes in `src/types/budgets/ledger.rs`).
8. **Removed three resolved OPEN comments**: the tab contents (the three tabs exist and use the same analytics data; no claim depends on their detail), the gateway request-type list (the page uses "…" and the code's list is consistent with it), and `admin/budgets` (exists in `inventory.json`).

## Open questions

1. `usage_events.user_id` is set to NULL when a user is deleted (migration `ON DELETE SET NULL`), so those requests probably show under **Service accounts**. Is that intended? What happens to requests from a deleted API key? The API-key query filters `api_key_id IS NOT NULL`, so such rows may drop out of the API-key breakdown. (Written as an OPEN comment on the page.)
2. The store loads team totals (`budgetStore.ts`), but no tab shows them. Should this page have a team breakdown? (Written as an OPEN comment on the page.)

## Not checked

- The German page (`oxidechat/de/admin/analytics.mdx`) was not touched.
- Whether a user without `admin.analytics.view` can reach this page at all; the page's "Users without it only see their own usage under My Usage" was kept because the dashboard does show "My Usage" for non-admins.
- Whether the UI sorts rows by cost, or only the API does.
