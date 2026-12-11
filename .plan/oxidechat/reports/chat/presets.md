# Fact-check: chat/presets (en)

Page: `oxidechat/en/chat/presets.mdx`
Sources checked: `frontend/components/chat/PresetLevelSelector.vue`, `frontend/components/chat/ChatEmptyState.vue`, `frontend/components/chat/ModelSelector.vue`, `frontend/components/chat/ChatComposer.vue`, `frontend/utils/presets.ts`, `frontend/stores/modelStore.ts`, `e2e/tests/preset-levels.spec.ts`, labels from `.plan/oxidechat/glossary.tsv` and the translation seed in `migrations/20251226000000_initial_schema.sql`.

## Changes

1. **Step "Open the model picker"**: removed "above the composer". The sources do not show the position. The model selector is only named by its title (the preset or model name, or "Select model").
2. **Conversation starters**: "Click one to use it as your first prompt" changed to "Click one to send it right away as your first message". `ChatEmptyState.vue` calls `send` directly on click.
3. **Level button**: "next to the composer" changed to "in the composer". `ChatComposer.vue` renders it inside the composer.
4. **OPEN comment on starters removed**: answered by change 2.
5. **OPEN comment on the picker rewritten**: it now asks only about the position of the model selector. The label question is answered by the source (`Select model` fallback).

## Verified, no change

- Presets tab label **Presets**; preset badge "3 levels" (`presets.picker.levels`).
- Up to four starters; starters and description shown on a new chat.
- Level button disabled while streaming; level label shown on the button.
- Panel shows level name, model name, hint, slider; left-to-right order.
- Built-in names Low, Medium, High, Max; other keys shown as-is.
- Arrow keys step through usable levels only; Esc closes the panel (spec).
- Reset button with tooltip **Back to the default level**.
- Unavailable reasons: **Budget reached**, **Base model unavailable**, **No access to the base model**, **Disabled**.
- Each message uses the level selected when it was sent; level restored after reload (spec).
- Fallback notice when a chat's level is gone (`presets.level_fallback_notice`).
- Levels added or removed in the editor show without reload; the button disappears with no levels (spec).
- Instructions, tools and starters apply to every level (`presets.editor.levels_description`).

## Open questions

- Where does the model selector sit in the UI? (Already in the page as an OPEN comment.)
- "Press Esc or click outside the panel": Esc is covered by the spec. Outside click comes from the popover component's default behavior; no source sets it explicitly. Kept as written. Confirm if you want it strict.
- The reset button appears only when the preset's default level is usable (`defaultKey` in `PresetLevelSelector.vue`). The page says it appears whenever you are not on the default level. Kept as written; add the condition if you want it exact.
- The German page (`oxidechat/de/chat/presets.mdx`) was not checked or changed. It may still contain the removed "above the composer" and "first prompt" wording.
