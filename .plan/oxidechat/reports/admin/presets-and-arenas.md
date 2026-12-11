# Fact-check: admin/presets-and-arenas

Checked against: `frontend/pages/settings/admin-presets.vue`, `frontend/pages/settings/arenas/index.vue`, `frontend/pages/settings/arenas/[id].vue`, `src/routes/admin/presets.rs`, `e2e/tests/arena.spec.ts`, plus the components they render (`components/settings/presets/AdminList.vue`, `Editor.vue`, `GeneralTab.vue`, `components/settings/arenas/ResultsTab.vue`), `src/types/presets/*.rs` and the glossary labels.

## Changes

1. **Create arena, step 2:** the owner is not chosen under General Info. It is chosen on the **Sharing** tab (`Editor.vue`, `isNew` picker). Step now says so.
2. **Arena list, badges:** added what **Disabled** means. It is driven by `is_enabled` being false (`responses.rs`), so it is "the arena is switched off", not specifically an admin action.
3. **Open questions:** removed the question about the **Disabled** badge (answered by point 2). Narrowed the team-arena edit question: the code allows team managers and users shared with the arena as editors (`can_edit` in `src/types/presets/mod.rs`).

Verified without change: permissions and their display names, the **All presets** tab and filters, **Search by name or ID**, the **Enabled** switch and toast **Preset updated**, the **Actions** menu, **Change ID** (64-character limit, invalid and unchanged disable **Save**), **Edit** hidden for personal presets, the arena editor tabs (no tools, levels, knowledge or starters), the 2 to 5 model rule and its errors, the options and their defaults (stream on, reasoning off), **Preset saved**, the owner error, the arena row badges and locked switch, arenas excluded from the All presets tab, the Results tab (hidden for new arenas, columns, whole-percentage win rate, empty and error texts), and the three related links.

## Open questions

- Who can edit an arena that belongs to a team? The code allows team managers and users shared with the arena as editors, but no permission name is shown for this. Should the page name them?
