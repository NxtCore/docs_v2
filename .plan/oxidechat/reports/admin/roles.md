# Fact-check: admin/roles (en)

Checked against: `frontend/pages/settings/roles.vue`, `src/routes/admin/roles.rs`, `src/types/roles/` (patch.rs, mod.rs, repository.rs), `e2e/tests/roles.spec.ts`, migration `20251226000000_initial_schema.sql` (built-in roles `admin`, `user`; wildcard permissions), and the `roles.*` / `settings.tabs.roles` / `settings.user_detail.*` entries in `glossary.tsv`.

## Changes

1. **Edit a role, step 1**: added that roles you can only view show an eye icon instead of the pencil (`roles.vue`: `Eye` when not editable).
2. **Removed two OPEN comments, now confirmed**:
   - "Is the **Roles** tab at Settings → Roles?" Confirmed: glossary `settings.tabs.roles` = "Roles", and the spec reaches `/settings/roles` from the settings tab links.
   - "Does the user page assign roles directly?" Confirmed: glossary has `settings.user_detail.tabs.roles` ("Roles & permissions") and `settings.user_detail.manage_roles` ("Manage roles").

Everything else checked out: built-in roles and their lock/**Built-in** badge, 50-character name limit and unique names, **Save** disabled until a name is entered, permission groups and labels, delete dialog text and **Delete** button, the wildcard behaviour (checked and disabled, other permissions stay editable), the "only grant what you hold" rule, lock-out message and where it applies (save and delete), the duplicate-name message, audit logging, list order (built-in first), and the permission names in the page header. Slugs in Related (`reference/permissions`, `admin/users`, `admin/teams`) exist in inventory.json.

## Open questions

- The audit-log question stays open: the code writes role events to the audit log, but the sources do not show where admins view it in the UI.

Not checked: the German page (`oxidechat/de/admin/roles.mdx`) was not touched or compared.
