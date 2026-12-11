# Fact-check: admin/budgets (EN)

Checked against: `frontend/pages/settings/budgets.vue`, `src/routes/admin/budgets.rs`, `src/types/budgets/{ledger,repository}.rs`, `migrations/20251226000000_initial_schema.sql`, budget reserve call sites (chat prepare/title/agent, guard, rag, gateway, imagegen), user page `components/settings/users/BudgetsTab.vue`, glossary labels, inventory slugs.

## Changes

1. **Reset table, `total` note**: with `rolling`, the tabs show **Rolling window**, not **No reset** (`resetText` in `budgets.vue`).
2. **What counts**: knowledge bullet now covers searches and OCR (`rag_query`, `rag_ocr` reserve budget). Added the image generation tool (`utils/tools/builtin/imagegen.rs`), which was missing.
3. **Chat when exhausted**: a priced-model message in Chat fails with **Budget exceeded for this model** (`chat/runner/prepare.rs`). This replaces the earlier open question.
4. **API keys notice**: the **Your budget is exhausted** notice shows while the user's budget blocks requests (`keys.vue`, `budgetBlocked = decision === "block"`). It is the user's own status, not a per-key flag. This replaces the earlier open question about who sees it.
5. **Sidebar**: the sidebar menu shows a budget meter with the remaining amount. Users can pin it with **Pin to sidebar** (`AppSidebar.vue`, `sidebar.budget.pin`).
6. **Related card**: "Models → Set the prices that budgets count" pointed to the wrong page. Prices live on Model pricing (`admin/model-pricing`). Card now links there.

## Verified without change

- Permission names and display labels (`roles.permission.admin.budgets.*`).
- Create defaults (10.0000, pooled, monthly); new budget uses calendar, block, enabled.
- Labels: Create, Reset, Settings, Assignments, Action, Kind, Interval, Description, Enabled, Refresh, the four tabs, Search users, Rolling window, No reset, No limit, Budget saved, Budget reset.
- Calendar boundaries (midnight UTC; Monday for weekly; 1st for monthly), rolling 1/7/30 days, anchored from assignment date.
- Action semantics (block rejects, warn flags, allow tracks only).
- Per-user team remaining = amount × members − spent.
- History shows the last 100 resets.
- Delete removes assignments (`ON DELETE CASCADE`).
- Amounts are NUMERIC(12,4).
- Disabled budgets are excluded from Users and Teams tabs and from enforcement.
- Key scoping: user key = user + key budgets; service-account key = its own budgets + team pooled budgets only; key spend counts against the team's pooled budget (`usage` team_id from the key context).
- "Manage budgets" link on a user's Budgets tab (`settings.user_detail.manage_budgets`).
- **Budget enforcement is temporarily unavailable** and **Budget exceeded for this model** (gateway strings).
- Budgets do not appear in the Budgets tab list when they are key budgets.

## Open questions

- Is the amount in the create dialog limited to USD? The label reads only "Amount"; the developer area reads "Amount (USD)".
- The sidebar meter: which budget does it show when a user has several? The code computes the highest usage percentage, but the displayed amount is not confirmed.
