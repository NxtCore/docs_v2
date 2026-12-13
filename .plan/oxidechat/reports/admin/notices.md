# Fact-check: admin/notices (en)

Checked against OxideChat sources: `frontend/pages/settings/notices.vue`, `frontend/components/settings/NoticeEditor.vue`, `frontend/components/chat/ComposerNotices.vue`, `frontend/stores/noticeStore.ts`, `src/routes/admin/notices.rs`, `src/routes/public/notices.rs`, `src/types/notices/` (manual, patch, repository, rows), `src/types/provider_status/` (mod, sources/*), `src/types/providers/patch.rs`, `src/jobs.rs`, migration `20251226000000_initial_schema.sql`, glossary labels.

## Changes

1. **Audience picker label**: `everyone` → **Everyone** (the UI label, glossary `assignments.kind.everyone`).
2. **Dismissal scope**: "applies to their account" was wrong. Dismissals are stored in the browser's local storage, so they apply to one browser only. Now says so.
3. **History order**: "newest first" was wrong. The query orders unresolved notices first, then by most recent update. Text updated.
4. **Column label**: "**Automatic** column" → "**Automatic notices** column", the header the provider tab shows (glossary `notices.admin.automatic`).

## Verified without change

- Status page URLs, hosts and per-provider coverage (including Foundry, Bedrock `bedrock-mantle` only, Vertex hosts, dedicated `prediction.vertexai.goog` excluding Gemini, Anthropic-managed Claude on Google Cloud).
- Limits: title 160, message 4000, link 2048 with http/https only; Critical forces dismissible off; end must be after start; non-existent local times rejected.
- Poll every 2 minutes (`PROVIDER_STATUS_INTERVAL_SECS`); stale after 15 minutes; chat refresh about every 55 s / once a minute.
- Severity mapping (maintenance Info, degraded/partial Warning, major Critical); component notice without incident.
- Resolve on disappearance; provider deletion keeps name and resolved notices; changing a provider's status page or host closes its open notices.
- Muting: resolved incidents cannot be muted; provider mute blocks single-incident mute; manual notices cannot be muted; audit logging.
- Permissions, status labels, table of states, "Unsupported" for providers without a status page.
- Arena presets: provider and model notices hidden in blind mode.
- Missing-scope rule: model-scoped notices never widen to everyone.
- Glossary labels used in bold; no internal code names; MDX placeholders are in backticks; the two Related links are in `inventory.json`.

## Open questions

1. Notices say "appears in the language you write it in" (editor hint) while automatic titles are translated server-side. Confirm that manual notices are shown as typed, and whether automatic titles follow each person's language. (Existing OPEN comment in the page.)
2. Is the menu path **Settings → Notices** correct? The tab label is `settings.tabs.notices` = "Notices"; the parent menu label was not confirmed in the sources. (Existing OPEN comment in the page.)
