# Fact-check: admin/configuration (EN)

Checked against: `frontend/pages/settings/admin-config.vue`, `src/routes/admin/config.rs`, `src/config.rs`, `frontend/components/settings/SaveBar.vue`, `frontend/composables/useSettingsForm.ts`, `frontend/pages/settings.vue`, `src/types/base/mod.rs`, `src/types/chat/attachments.rs`, `src/types/chat/runner/request.rs`, the e2e specs `settings-save-bar`, `chat-attachments`, `title-model-warning`, `registration`, `oauth-providers`, `provider-routing`, and labels in `.plan/oxidechat/glossary.tsv`.

## Changes

1. **Intro sentence (overclaim).** "Everything here applies to all users unless a user or team has chosen something else" was not true. Only language and theme (per user), and the default model (per user or team), can be overridden. Now reads: "Most values apply to all users. Users can pick their own language and theme, and users or teams can set their own default model."
2. **Removed two OPEN comments, both resolved by the sources:**
   - "Allow registration" lives on the **Sign-in** tab (`admin-config.vue`, `sign_in` tab), as the page already states.
   - The menu path **Settings → Configuration** matches the sidebar entry: `settings.vue` lists `admin-config` with label `settings.tabs.admin_config` = "Configuration", under the Operations group.

## Verified, no change needed

- Tab names and `?tab=` values (`general`, `chat`, `providers`, `sign_in`).
- Permissions: `admin.config.view` / `admin.config.edit` with their display names; read-only without edit.
- Labels: Instance name, Instance icon, Language, Default theme, No default theme, Current custom theme, File storage per user (MB), No limit, Default model, Use global default, Send original PDFs to models, Generate chat titles, Title model, At once, Per turn, Default subagent model, The chat's model, Generate subagent titles, Allow registration, Save, Reset, Discard changes, Keep editing.
- Limits: instance name 64 characters (`MAX_INSTANCE_NAME_CHARS`); storage at least 1 MB, empty = no limit; subagents 1–16 and 1–32.
- Save bar behaviour: Save applies all tabs at once; Reset restores saved values; leaving with changes asks first; success and error messages.
- Native PDF: originals kept only while on, PDFs attached while off are text (`attachments.rs`, `request.rs`); wording matches the glossary hint.
- Reasoning-model warning for title model (`title-model-reasoning-warning`).
- Audit logging (`ConfigUpdated`); readable by signed-in users (`GET /api/v1/config`, `/api/v1/base`); language and theme applied to your session after save.
- Related links: provider-routing, sign-in-providers, models, budgets all exist in `inventory.json`.
- No internal code names on the page.

## Open questions

No open questions.
