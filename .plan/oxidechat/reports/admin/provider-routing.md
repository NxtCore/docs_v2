# Fact-check: admin/provider-routing (en)

Checked against: `src/routes/admin/upstream_providers.rs`, `src/types/provider_routing/` (mod, middleware, upstream, repository, sources/openrouter, sources/cortecs), `src/types/providers/mod.rs` (`UPSTREAM_ROUTING`, `routes_upstream`), `src/routes/admin/config.rs`, `e2e/tests/provider-routing.spec.ts`, `.plan/oxidechat/glossary.tsv`, `.plan/oxidechat/inventory.json`.

## Changes

1. "Team settings apply right after a user logs in." → "Team changes apply to the next request." The middleware reads team routing from the database on every request (`repository.rs`), so the login claim was not supported.
2. Users' selector: added the bold label **Automatic** for the "choose a provider automatically" option (glossary `chat.provider_selector.automatic`).
3. Removed the OPEN comment about whether the team routing tab is labelled "Provider routing". The glossary has `settings.teams.provider_routing` = "Provider routing", so it is answered.

## Verified without change

- Permission names and display names (`admin.config.view`, `admin.teams.view`, `admin.config.edit`, `admin.teams.edit`) match the glossary and the handlers (GET: view-config or view-teams; sync and PATCH `/api/v1/admin/config`: `admin.config.edit`).
- Endpoint table: GET, POST `/sync` (returns `failed`), PATCH `/api/v1/admin/config` with `provider_routing`.
- UI labels: Provider routing, Chat provider selector, Restrict upstream providers, Sync providers, Last synced, Not synced yet, Add "{slug}", {count} allowed, All providers, Installation setting, On/Off, and the error and empty-state texts.
- Selector combination: any team "Off" wins; otherwise on if the installation or any team is on.
- Allowlist combination: installation list intersected with each team list; a kind with no list anywhere is unrestricted; variants such as `deepinfra/fp8` are allowed by their base slug.
- Refusal: HTTP 403, code `provider_not_allowed`; unnamed providers are narrowed to the allowed ones.
- Slug rules: lowercased, deduplicated, letters/digits and `- _ . /`, max 64 characters; max 200 per list; empty list, bad slug, or non-OpenRouter/Cortecs kind gives HTTP 400.
- Sync sources: OpenRouter gives names, headquarters and datacenters; Cortecs gives slugs only; the snapshot is replaced on sync; a failed sync keeps the old list.
- Knowledge-base restriction and the link to `admin/knowledge-setup` (slug exists in inventory).
- Related links: `admin/providers`, `admin/teams`, `admin/configuration`, `admin/knowledge-setup` all exist in inventory.

## Open questions

Already in the page, still open:

1. What is the exact name of the installation settings page/menu entry that holds the "Provider routing" tab? (The spec uses `/settings/admin-config?tab=providers`.)
2. Which permission is required to edit a team's routing? The team route handler was not read; `admin.teams.edit` is assumed.
3. Does the "Sync providers" button on the tab sync one routing provider or all? The API syncs all; the spec clicks a per-provider button.

Found during this check:

4. "Save the change in the save bar" uses "save bar", which is not in the glossary. Left as written; confirm the UI term.

Counts: 3 changes, 4 open questions.
