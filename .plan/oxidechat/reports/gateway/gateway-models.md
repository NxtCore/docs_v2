# Fact-check: gateway/gateway-models (en)

Page: `oxidechat/en/gateway/gateway-models.mdx`
Sources checked: `frontend/pages/developer/gateway-models/index.vue`, `[id].vue`, `src/routes/admin/gateway_models.rs`, `src/types/gateway_models/` (fallback, pins, mod, repository, patch, requests), `frontend/components/developer/gateway/DeleteDialog.vue`, `frontend/components/settings/SaveBar.vue`, `src/types/permissions/mod.rs`, spec `e2e/tests/gateway-models.spec.ts`.
Labels checked against `.plan/oxidechat/glossary.tsv`. Links checked against `inventory.json`.

## Changes

1. **Permission name**: "Create, change and delete gateway models and aliases" → "... and their aliases" (matches the permission text in the app).
2. **Save step**: "Save the page." → "Click **Save**." (label is `common.save` in the settings save bar).
3. **List row**: "the number of models and providers" → "the number of targets and providers", with the example "2 targets, 2 providers" (the row shows `{targets} targets, {providers} providers`).
4. **Save requirement**: "In the list, a gateway model with no models yet can't be saved" → "A gateway model needs a name and at least one model before you can save it." The check happens in the editor, not the list.
5. **Removed two OPEN comments** that the sources now answer: the Save button label (`common.save`, "Save") and the Aliases tab layout (the spec confirms the tab, the alias target pickers, the add field and the remove button).

Verified without change: name rules (no spaces, `presets/` reserved, 200 characters, case-insensitive uniqueness), 16 aliases, 1–16 targets, same-type models, weight 1–1000, retries 0–5, timeout 1–600 seconds with "No limit" when empty, streaming-only timeout, cooldown 30 seconds per gateway model and per instance, failure table (retry/cooldown, 401/403 exclude, skip without cooldown, 400/413/422 stop), 503 and `budget_exceeded` endings, pin key order and one-hour expiry, Duplicate (`-copy`, `-copy-2`, no aliases, turned off), Enabled behaviour, delete dialog (confirm button **Delete**), and the labels **New gateway model**, **Add a model**, **Move up**, **Move down**, **Fallback**, **Shares the load**, **Cooling down**, **Time to first chunk (seconds)**, **Retries and timeout**, **Aliases**.

## Open questions

1. `{/* OPEN: Which role grants who can open Developer → Gateway models read-only (admin.developer.view is used by the API)? Confirm it should be named in "Who can use it". */}` is still open. The list and the editor call `admin.developer.view` for reads, and the page says "Everyone who can open **Developer → Gateway models**" without naming that permission.

Total: 5 changes, 1 open question.
