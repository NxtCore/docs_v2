# Fact-check: getting-started/concepts (en)

## Changes

1. Teams: role labels changed from `member`/`admin` to the UI labels **Member** and **Team admin** (glossary: `settings.teams.role_member`, `settings.teams.role_admin`). Done in the team paragraph and in the Roles paragraph.
2. Assignments: role labels changed from **viewer**/**editor** to the UI labels **Can use**/**Can edit** (glossary: `assignments.role.viewer`, `assignments.role.editor`).
3. Assignments: "Budgets, guardrails and similar settings use the same picker" changed to "Budgets use the same picker but offer only users and teams". Source: `src/types/budgets/repository.rs`, `ASSIGNMENT_KINDS = [User, Team]`.

## Checked and confirmed (no change)

- Presets: up to four starters (`MAX_PRESET_STARTERS = 4`), tools can be locked (`tools_locked`), sampling and reasoning defaults, preset shown in the model picker (`ModelSelector.vue`).
- Arenas: answers without model names, pick one, models revealed, chat continues with the pick (glossary `chat.arena.*`).
- Budgets: kinds `pooled`/`per_user`; intervals daily, weekly, monthly, total (migration enums); actions block/warn (UI labels "Block requests", "Only warn").
- Roles: built-in `admin` and `user` (seeded in the initial migration); built-in roles cannot be renamed or deleted (`RoleError::Protected`); at least one role must keep role management (`LockOut`); you can only grant or remove permissions you hold (`PermissionNotHeld`).
- Team admins manage service-account keys and can revoke members' keys (glossary `developer.service.description`).
- Personal key tied to one team (`developer.create.team`); service-account key belongs to the team.
- Target kinds (everyone, user, team, role, key; guardrails also model and preset) in `src/types/assignments.rs`; inherited targets cannot be removed on that page (`assignments.inherited`).
- Every internal link slug exists in `inventory.json`.

## Open questions

- Kept from the earlier page version: budget action "allow" has no UI label; which settings offer "Can use"/"Can edit".
- New: the page says web chat and the gateway both count against budgets. The gateway part is confirmed by the budget ledger; the web chat part is not confirmed in source. Added as `{/* OPEN */}` on the page.
