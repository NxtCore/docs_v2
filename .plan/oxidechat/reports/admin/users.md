# Fact-check: admin/users

Checked against the OxideChat sources: `frontend/pages/settings/users/index.vue`, `[id].vue`, the components in `frontend/components/settings/users/`, `src/routes/admin/users.rs`, `src/types/user/overview.rs`, the i18n strings (glossary), and `e2e/tests/user-page.spec.ts`.

## Changes

1. **Good to know**: "Afterwards the page reloads, because permissions, model access and budgets follow from them." The code refetches the user's data (`load()`), it does not reload the page. The reason clause is not in the sources. Now: "Afterwards the page loads the user's data again."
2. **Reset a password**: the button also requires edit permission (`isLocal && overview.can_edit` in `ProfileTab.vue`). Added "and only if you can edit the account."

## Verified without change

- Tab labels, permission gates for Models, Presets, Budgets, API keys, and the link targets of the tabs.
- Button and field labels: Create User, Create, Delete User, Delete, Reset Password, Save, Sign Out, Session signed out, Your current session, Not signed in anywhere, Signed in, Expires, User not found, Search users..., Filter role, Filter team, Roles & permissions, Team admin / Member.
- Create dialog defaults (role `user`, default teams preselected and locked), validation, and the success message User created.
- Delete rules (own account blocked, outrank check, confirmation text "cannot be undone").
- Permission names and display names.
- Related-page slugs (roles, teams, budgets, analytics) exist in inventory.json.
- No internal code names in the page.

## Open questions

No new open questions. The existing `{/* OPEN: … */}` comment at the end of the page is unchanged.
