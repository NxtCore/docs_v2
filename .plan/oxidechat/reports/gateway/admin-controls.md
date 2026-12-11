# Fact-check: gateway/admin-controls (EN)

Sources checked: `frontend/pages/developer/gateway-admin.vue`, `src/routes/admin/gateway.rs`. Also read the tab components they render (`frontend/components/developer/admin/{Keys,Teams,Audit,Events,KeyDetailDialog,TeamLimitsDialog,ReasonDialog}.vue`), `frontend/types/gatewayAdmin.ts`, and the labels in `glossary.tsv`. Backend behaviour (rejecting a concurrency cap of 0, duplicate rules, 500-character reason) checked against `src/tests/gateway_admin.rs`.

## Changes

1. **Intro**: "read a record of every change" → "read the audit trail". The sources do not show that every change is recorded.
2. **Disable, enable or revoke a key → Confirm**: "Click the confirm button" → "Click **Disable**, **Enable** or **Revoke** to confirm". Names the actual button labels (`developer.admin.keys.*`).
3. **Audit trail → Good to know**: "Admin actions on keys and teams, with their reasons, appear here." → "Admin changes appear here, with the reason if one was entered." The audit categories also include Budget, Model policy and Access, and the reason is optional.

## Checked and correct (no change)

- Tab names, order and permission gating (`gateway-admin.vue`, `admin.developer.*` in the route file).
- Key columns, filters (Search with Enter, Team, Status values, Expires before, Last used before, Never used), Previous/Next/Refresh, Service account owner label.
- Inspect key dialog contents, including "Effective limits" (Team and Key side by side), Budgets with "exhausted", Usage and Recent requests. Secret never shown; team-off notice.
- Revoked keys show no action icons except Inspect key. Disable and enable icons appear only with `admin.developer.keys.edit`.
- Reason field: optional, 500 characters.
- Key action toasts: **Key updated** / **Could not update the key**.
- Team table: "N active of M", limits summary, Gateway access On/Off switch, **Edit limits** greyed out without the limits permission.
- Team limits dialog: title "Gateway limits for {team}", concurrency cap (min 1, empty = no cap), **Add rule** defaults to Inference, Requests, 60 / 60 s, Endpoints/Metric/Capacity/Refill (seconds) labels, trash icon, **Save**, toasts.
- Access switch dialogs and buttons (**Turn off** / **Turn on**), and the "keys are not changed" behaviour.
- Audit filters (Key, Limits, Budget, Model policy, Access; From/To), columns (Time, Actor, Action, Target, Reason, Before and after). Date filters include the whole day. Changing a filter resets to page 1.
- Events: defaults 7 days (1–365) and 80% (1–100), labels, entry texts, "No events right now."
- Related slugs `gateway/api-keys`, `admin/budgets`, `gateway/playground-and-logs` exist in `inventory.json`.
- No internal code names in the page.

## Open questions

Three existing `OPEN` comments remain at the end of the page, unchanged:

1. Whether **Gateway controls** is reachable only under **Developer** in the sidebar, or also under Settings. The sources show only the nav key.
2. Whether the audit trail also records users changing their own keys, and what triggers the Budget and Model policy categories.
3. Whether **Never used** narrows the list together with other filters, and what **Expires before** does for keys without an expiry date. These depend on the backend query, which is not in the listed sources.

Not changed, noted only: the permissions table lists codes only, while STYLE.md asks for display names with the code in backticks.
