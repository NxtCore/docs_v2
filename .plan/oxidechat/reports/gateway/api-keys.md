# Fact-check: gateway/api-keys (EN)

Checked against: OxideChat `frontend/pages/developer/keys.vue`, `frontend/components/developer/{CreateKeyDialog,RotateKeyDialog,KeyLimitsDialog,KeyBudgetDialog,TeamKeys,KeyStatusBadge}.vue`, `src/routes/public/developer.rs`, `src/types/gateway/keys.rs`, `src/types/gateway/keys_repository.rs`, `src/routes/gateway/mod.rs`, and the labels in `.plan/oxidechat/glossary.tsv`. Links checked against `inventory.json`.

## Changes

1. **Good to know / Who can use it, no-team message**: the page said the "not a member of any team" message is always shown. In the code it appears only when the user has no keys yet (`keys.vue` empty state). Reworded to say so.
2. **Create a key / Set a budget, step 3**: "Save the budget." changed to "Click **Save**." The budget dialog's button is `common.save`, which reads "Save".
3. **Removed three OPEN comments that the sources now answer**:
   - Create-key dialog layout: `CreateKeyDialog.vue` exists. Team is a selectable list, scopes are checkboxes, expiry and concurrency fields match the page.
   - Budget dialog Save button label: `common.save` = "Save" (see change 2).

Verified without change: labels and dialog titles, field names and hints, the 1–100 character name rule (trimmed), expiry and concurrency validation, scope table text (glossary `developer.scope.*`), status badges, the admin-disabled and revoked notes, rotation defaults and limits (API default 86400 s, max 604800 s, `Cache-Control: no-store`, copies team, scopes, expiry, cap, rate rules and budget, shortened old expiry, error cases), limits rules and the duplicate-rule error, budget amount maximum (99,999,999.9999), intervals and actions, team-keys section and its per-owner actions, service-account badge and owner text, audit logging, all API routes and bodies, and all `/oxidechat/en/...` links and the `#manage-team-keys` anchor.

## Open questions

1. How a client sends the key (header name) is not shown in the sources read for this page. Document it here or only on `gateway/connect-clients`? (Kept as an OPEN comment in the page.)

## Notes

- No internal code names appear on the page.
- The German page (`oxidechat/de/gateway/api-keys.mdx`) was not checked; this task covered only the EN page.
