# Fact-check report: admin/providers

Page: `oxidechat/en/admin/providers.mdx`
Sources checked: `frontend/pages/settings/providers.vue`, `src/routes/admin/providers.rs`, `src/routes/admin/provider_billing.rs`, `src/types/providers/*`, `src/routes/admin/catalog.rs`, `src/types/catalog/repository.rs`, `frontend/types/generated/protocols.ts`, specs `native-endpoints.spec.ts` and `reported-cost.spec.ts`, glossary, permissions reference, and the error message in the initial schema migration.

## Changes

1. **Provider kinds intro**: "Each has a fixed base URL, so you only enter the API key" was wrong for Mistral. Added that Mistral also asks for a region (`providers.vue`, Mistral has three base URLs).
2. **Native endpoints, own protocol**: "locked" was too absolute. On a custom provider, the own protocol is unlocked when another chat protocol is ticked (`locked()` in `providers.vue`). Added that exception.
3. **Native endpoints, ready-made defaults**: OpenRouter and Cortecs start with Chat Completions and Anthropic Messages, not only Anthropic Messages (`defaultProtocols` in `providers.vue`). Corrected.
4. **Native endpoints menu**: added that the menu appears for every provider (`v-if="ownProtocol !== undefined"`, and every kind has an entry in `KIND_CHAT_PROTOCOL`, including Google and custom). This answers a former open question.
5. **Billing tab**: "Saved OpenRouter providers have a Billing tab" was wrong. Every saved provider has the tab; only OpenRouter gets the billing connection, others see the "local only" text. Corrected.
6. **Billing section heading**: the section at the top of the page is headed **Billing** (`settings.providers.billing.tab`), not "Billing overview". Corrected.
7. **Catalog search**: search matches model ID as well as display name (`ILIKE` on `gateway_model_id` and `display_name`). Changed "Search by name" to "Search by name or model ID".
8. **Resolved open questions removed**:
   - *Value scale*: the `ProviderReportedCost.scale` doc comment says it multiplies the reported value, and the cortecs example matches.
   - *Native endpoints menu*: answered as in change 4.

## Checked and correct (no change)

- Page title "BYOK AI Providers" and route `/settings/providers`.
- Permissions: list, get, exchange rates, saved-provider test, billing view need `admin.providers.view`; create, update, delete, inline test, sync, billing save/delete/refresh need `admin.providers.edit`.
- Reserved name "presets" (create and update), trailing `/` removed on save, error text for a changed host (matches the `settings.errors.secret_required_for_new_host` text in the migration), and the 400 status for that error.
- Save syncs models when the provider is enabled (create and update).
- Test connection messages and sync toasts (glossary).
- Reported cost: four units, labels, currency rate text (ECB, daily), `header:` and dotted sources, credits and scale must be above zero, fallback to token prices when the field is missing (spec).
- Route refused with 400 when not served (spec), developer models native/converted markers (spec).
- Billing: management key is optional, refresh saves then fetches, encryption required to store a billing key, "local only" text.
- Catalog labels "Available" and "Disabled for this key".
- Related-page slugs all exist in `inventory.json`.
- No internal code names in the page.

## Open questions

- What is the sidebar label for this page under **Settings**? The page title is "BYOK AI Providers", but the nav label is not in the sources. (Left as an OPEN comment in the page.)

Changes: 8. Open questions: 1.
