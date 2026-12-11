# Fact-check: admin/first-setup (en)

Sources checked: `frontend/pages/auth/setup.vue`, `frontend/components/PasswordStrengthIndicator.vue` (existence and `isValid` only), glossary keys for all UI labels, and `inventory.json` slugs for the checklist links.

## Changes

1. **Setup checklist intro**: removed "A new instance has no models for chat yet." and "in order". Neither is shown in the sources; both come only from the page notes. The question is kept as an open question.
2. **Open question comment**: extended to say the checklist and its order come from the page notes, not from `setup.vue`.

## Verified without change

- Labels: Welcome to OxideChat, Email, Username, Password, Confirm Password, Create Admin Account, Creating account..., "At least 8 characters" (placeholder), and both error toasts match the glossary.
- Steps: the form fields, the submit button and the redirect to `/` match `setup.vue`.
- Error handling: the mismatch check, the strength-indicator check, and the server message shown as an error toast match `setup.vue`.
- Links: `admin/providers`, `admin/models`, `admin/teams`, `admin/configuration` all exist in `inventory.json`.
- No internal code names.

## Open questions

1. What are the exact password strength rules beyond "At least 8 characters"? `PasswordStrengthIndicator.vue` computes `isValid` from `metCount` vs `totalRequirements`, but the rules are not visible here.
2. Is the setup page reachable once any user exists, and what is its URL? The source only shows the page text.
3. Does a new instance really have no models enabled until an admin adds a provider and enables models? The checklist and its order come from the page notes, not from `setup.vue`.

Total: 2 changes, 3 open questions.
