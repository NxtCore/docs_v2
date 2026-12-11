# Fact-check: admin/guardrails (EN)

Checked against: `frontend/pages/settings/guardrails/index.vue`, `[id].vue`, `src/routes/admin/guard.rs`, `src/types/guard/*` (classifier, evaluate, gateway, middleware, repository, rule, settings, testing), `src/types/flow/mod.rs`, `src/jobs.rs`, `frontend/components/settings/guard/Editor.vue`, `frontend/utils/guard.ts`, `e2e/tests/guardrails.spec.ts`, and UI labels from `.plan/oxidechat/glossary.tsv`.

Confirmed without change: sensitivity thresholds (0.8 / 0.6 / 0.4), default context of 3 and the 0–10 range, timeout range, retention default 90 days and range 7–3650, hourly deletion, permission names and tab visibility, `x-oxide-guard` header values, HTTP 403 with `guard_blocked`, `permission_error` for Anthropic clients, the reroute and block outcomes, test checks billed to the admin, live checks billed to the subject, highest-score rule for split messages, "block beats log" and priority, the `none` category restriction, the `Enabled` toggle, UI labels and notices, and the event columns and filters.

## Changes

1. **Check models:** removed "The picker lists enabled models of type decision, System One or chat." The editor filters by model type `guard`, and the backend's accepted types are not confirmed to match. Added an OPEN comment.
2. **Applies to, good to know:** replaced "A rule on a model or preset only protects users who cannot reach an unguarded model or preset." with the behaviour in code: a model or preset assignment applies to requests for that model or preset, from any user. The old sentence was not supported by the sources.
3. **Rule flow:** removed "You can change what happens at each outcome, but you cannot add or remove steps." Nothing in the sources confirms it.
4. **Request logs:** "the log keeps the model the client asked for" changed to "The log shows both the model that answered and the model the client asked for." The e2e spec checks `model_id` (the answering model) and `routed_from_model_id` (the requested model).
5. **Good to know:** added that a message needing more than 32 pieces cannot be checked, and the check then fails (`MAX_PIECES` in `classifier.rs`).

No internal code names were present. Labels, permissions, slugs in the Related cards, and the existing OPEN about the settings path were left as they were.

## Open questions

1. Settings → Guardrails path and sidebar group (existing OPEN, kept).
2. Whether to publish the test-checks-per-minute limit. The code sets 60 per admin (`TEST_CHECKS_PER_MINUTE`) (existing OPEN, kept).
3. Which models the check model picker lists (new OPEN, added to the page).

App-side note, not a docs change: the `RetentionRange` error text in `src/types/guard/mod.rs` says "between 1 and 3650 days", but `settings.rs` enforces a minimum of 7. The docs say 7, which matches the enforced value and the UI copy.
