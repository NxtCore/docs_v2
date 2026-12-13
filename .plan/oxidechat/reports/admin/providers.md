# Fact-check: admin/providers (EN)

Checked against: `frontend/pages/settings/providers.vue`, `frontend/utils/cloudProviders.ts`, `frontend/components/settings/ProviderModelsEditor.vue` (not reopened in full), `src/routes/admin/providers.rs`, `src/routes/admin/provider_billing.rs`, `src/utils/providers.rs`, `src/types/providers/{mod,patch,repository,requests}.rs`, `e2e/tests/{cloud-providers,native-endpoints,reported-cost}.spec.ts`, labels from `glossary.tsv`, slugs from `inventory.json`.

## Changes

1. **Cloud templates, API type**: the page said the API type is no longer shown for a template. The UI still shows it (`providers.vue` line 212; the Azure spec reads `provider-kind`). Now it says the field shows the value the template sets, and that changing a template field updates it.
2. **API type hint**: removed the internal term "adapter" and described the effect in plain words.
3. **Native endpoints, step 2**: the trigger is the protocol field under the **Native endpoints** label, not a button labelled that way.
4. **Billing, Refresh**: the button saves the key first, then reads the account (`testBillingAccess` calls `saveBilling` before `refreshBilling`).
5. **Fixed models**: removed "Prices for a fixed model are looked up under its model ID, not its name." No source I read confirms it; the spec stores the Name as the model's ID. Moved to an OPEN comment.
6. **Good to know**: removed "at the top" from the message sentence. The toasts' position is not in the sources.

## Confirmed, no change

- Labels: all UI labels on the page match the `en` column of the glossary (`settings.providers.*`, `developer.protocol.*`, `common.*`, `roles.permission.admin.providers.*`).
- Permissions: `admin.providers.view` covers list, get, exchange rates, models and saved-provider tests; `admin.providers.edit` covers create, update, delete, sync and inline tests.
- Ready-made cards and their defaults: OpenRouter and Cortecs start with Chat Completions and Anthropic Messages, OpenAI and Mistral with Chat Completions, Anthropic and Google with none. Cortecs starts with Another currency, EUR, `usage.cost`, scale `0.000001`.
- Mistral region list (Global, EU, USA). Preset name `presets` refused (`is_reserved_provider_name`).
- Trailing slash removed on create and update.
- Create syncs only when enabled; a failed sync still saves the provider.
- Test button rules (`canTestConnection`, saved-provider test uses the stored key when no key is entered).
- Custom paths and the Google/API-key switch hidden for ready-made providers. Reported cost and Fixed model list shown for them.
- Make own protocol only for OpenAI-compatible; the own-protocol lock rule matches `locked()`.
- Own API rows (`images`, `image_edits` on OpenRouter) and own protocol rows are locked (spec).
- Fixed model fields: capability, input and output lists match `FIXED_MODEL_*`; at least one model; unique IDs and names ignoring case; `presets/` IDs refused.
- Google credentials: only `https` to `*.googleapis.com` and `*.vertexai.goog`; no API key; host change refused (`google_auth_allowed`, spec).
- Base URL change to another origin without a new key is refused (`redirects_secrets`). Extra headers follow the same rule in `patch.rs`.
- Reported cost: credits must be greater than 0; scale must be greater than 0; empty scale means 1; currency needs an ISO code; missing rate falls back to token prices; missing cost field falls back to token prices (spec).
- Cortecs `x-cortecs-cost-unit: USD` and 1 EUR = 1,000,000 credits: confirmed in the Omniference comments (`omniference/src/reported_cost.rs`), not in OxideChat code.
- Billing: only OpenRouter gets the management key (`supportsUpstreamBilling`); other providers see the local-only text; encryption required before storing a key (`provider_billing.rs`).
- Catalog tab only for OpenRouter; **Disabled for this key** and **Available** labels.
- Cloud template fields and hints, Azure route labels, Vertex and Bedrock values (`cloudProviders.ts`).
- Settings path: **Settings → Providers** (`settings.tabs.providers`).
- Related links: `admin/models`, `admin/model-pricing`, `admin/provider-routing` exist in `inventory.json`.

## Open questions

- (Added) For a fixed model with a **Name**, are catalog prices looked up under the **Model ID** or the **Name**? The page now says nothing about this.
- (Existing) Does the Settings page hide Providers without `admin.providers.view`, and does a view-only user see Save, Delete and the sync button? The sources show only that the API refuses the calls.
- (Existing) Exact message for a changed Base URL saved without a new key. The UI path shows "Failed to save provider configuration" plus the server message. The server's translation key `settings.errors.secret_required_for_new_host` has the text "The address points to a different host. Enter the key, secret or header values again so they are not sent there unnoticed." Whether the UI shows that text was not traced.
- (Existing) Extra headers: `patch.rs` applies the host rule to stored headers, but the admin dialog has no header field. Confirm whether the sentence should stay in the docs.
