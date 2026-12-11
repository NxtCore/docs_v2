# Fact-check: chat/composer (en)

Sources checked: `frontend/components/chat/ChatComposer.vue`, `ChatSettingsMenu.vue`, `ModelSelector.vue`, `ModelPickerPopover.vue`, `SamplingSelector.vue`, `ReasoningSelector.vue`, `ProviderSelector.vue`, `ContextLimitIndicator.vue`, `frontend/stores/modelStore.ts`, `src/routes/public/models.rs` (`src/routes/public/providers.rs` not read), `modelStore.ts`, and the five e2e specs (`chat-composer`, `model-picker`, `chat-sampling`, `model-description`, `title-model-warning`). Labels checked against `.plan/oxidechat/glossary.tsv` (en column).

## Changes

1. Removed "Only chat models are listed in the picker." from **Good to know**. No source I read shows a chat-only filter. `models.rs` calls `Model::list_for_user(..., false, ...)` and the meaning of that flag could not be confirmed.
2. Added an `OPEN` comment for that claim (see open question 4).

Verified without change: all UI labels (search placeholder, filter buttons, Budget reached, Message {model}..., Chat settings, Reasoning levels, Token Limit, Disabled, Sampling / Default, Add field, Field, Value, Save, Reset, Sampling settings saved, Reset to preset, Provider / Automatic / Search providers..., sort options, Set as default provider, No provider options available, This model is disabled for the configured key, context ring thresholds 50 / 75 / 90 %, Approaching context limit, Context Usage). Also the step flows, the 80 % near-limit warning, the chip behaviour, and the link slugs (`chat/presets`, `chat/arenas`, `chat/subagents`, `chat/knowledge`), which exist in inventory.json.

No internal code names appear on the page.

## Open questions

1. The code has a "prefer" and a "lock" provider mode (labels Prefer / Lock exist), but ChatSettingsMenu and the provider selector show no control to switch it. Where can users choose Prefer or Lock, and what is the difference? *(existing comment)*
2. Does the "Set as default model" bookmark apply to new chats only, or also when a chat opens? The sources only show it is stored as `default_model_key`. *(existing comment)*
3. Is the Reasoning control hidden for presets with levels (the code hides it when the selected model has a level)? *(existing comment)*
4. The page said only chat models appear in the picker, but the model list call (`GET /api/v1/models`, `models.rs`) passes no chat filter that I could confirm. Do only chat models appear, and how is that filtered? *(new comment)*
