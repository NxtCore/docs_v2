# Fact-check: admin/models

Page: `oxidechat/en/admin/models.mdx`
Sources checked: `frontend/pages/settings/models/index.vue`, `[id].vue`, `frontend/components/settings/models/{GeneralTab,ParametersTab,ParamCard,PromptTab,ProvidersTab,AccessTab}.vue`, `frontend/components/settings/SaveBar.vue`, `src/routes/admin/models.rs`, `src/routes/admin/catalog.rs`, `src/types/models/patch.rs`, `src/types/chat/runner/request.rs`, `frontend/types/generated/protocols.ts`, `src/types/permissions/mod.rs`. Spec: `e2e/tests/model-description.spec.ts`.

## Changes

1. **Unsaved-changes dialog labels were wrong.** The page said **Discard & Go Back** / **Keep Editing**. `SaveBar.vue` shows **Discard changes** / **Keep editing** under the title **Unsaved changes**. Fixed in "Good to know".
2. **OPEN comment about the Save label removed.** The save button is **Save** (`common.save`, `SaveBar.vue`), so the question is answered. The remaining OPEN comment about the Access picker was reworded to ask only about the picker.

## Verified, no change needed

- Permissions: **View AI providers and models** (`admin.providers.view`), **Configure AI providers and models** (`admin.providers.edit`), **View teams** (`admin.teams.view`), **Manage teams, their members and model access** (`admin.teams.edit`). Backend guards match (`models.rs`, `catalog.rs`). Refresh needs edit; price-override delete needs edit; Access tab hidden without teams view, read-only without teams edit.
- Tabs: General Info, Core Prompt, Parameters, Providers, Access.
- Type filter: all 9 types and their labels match `protocols.ts` and the `developer.model_type.*` labels. Page size 20; search debounce 750 ms; **No models found.**
- Parameter defaults and ranges: temperature 0.7 (0–2), max tokens 4,096 (256–128 000), top P 1 (0–1), top K 40 (1–500), penalties 0 (−2…+2), seed 42, parallel tool calls on, log probabilities off, top logprobs 5 (0–20, shown only with log probabilities on). Stop sequences start empty.
- Reasoning: effort starts at the second level (or first); budget slider in 1K steps, falls back to 1K–32K. Group shown only when the model reports the capability.
- Variables: all seven match `PromptTab.vue` and `interpolate_system_prompt` in `request.rs`.
- Icon fallback (uploaded icon → provider icon → generic) matches `[id].vue` and `ChatEmptyState.vue`.
- Providers table columns, status labels (Available / Unavailable / Unknown), "This model is disabled for the configured API key.", **Refresh**, first-open load.
- Access: teams with all models or the whole provider appear automatically, empty-state text, changes saved through the page save bar (`useAssignments`).
- Description: **Write** / **Preview** tabs, **Nothing to preview**, rendered on the new-chat page (`ChatEmptyState.vue`, and the e2e spec checks the Markdown rendering).
- Related links: `admin/providers`, `admin/model-pricing`, `admin/teams`, `admin/presets-and-arenas` all exist in `inventory.json`.

## Open questions

- Notes mention enabled tools and modalities per model. No such fields exist in the model settings components. Are they edited on another page (for example Presets)? (Already an OPEN comment in the page.)
- The Catalog tab (search, "Disabled for this key") is on the provider page, not the model page. Should it be documented on `admin/providers`? (Already an OPEN comment in the page.)
- How does a user add or remove teams in the Access picker? `SettingsAssignmentPicker` was not read, so the control and its labels are not documented. (OPEN comment in the page.)
- Clearing **Display Name** sends `null`, but the backend `patch` uses `COALESCE`, so the old name may be kept. The page only claims clearing **Description** or **System Prompt** removes the value, which the code supports. Confirm whether clearing a display name should be documented. Not added to the page.
