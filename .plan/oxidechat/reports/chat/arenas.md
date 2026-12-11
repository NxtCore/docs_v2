# Fact-check: chat/arenas (en)

Sources checked: `src/routes/public/arena.rs`, `e2e/tests/arena.spec.ts`, plus `frontend/components/chat/ModelSelector.vue` (tab id), `src/types/presets/arena.rs` (answer labels), and `.plan/oxidechat/glossary.tsv` for all UI labels.

## Changes

1. **Step 3 "Read the answers"**: added that answer labels are letters (**Answer A**, **Answer B**). Source: `src/types/presets/arena.rs` labels candidates A, B, …; `src/tests/arena.rs` asserts `["A", "B"]`.
2. **Removed OPEN comment** about where **Compare arena answers** appears. Resolved: after a pick only the picked answer stays in the chat, so it is the only answer that carries the button. The spec also hovers that message (`message-action-arena`).
3. **Removed OPEN comment** about answer label format. Resolved by change 1.

## Verified without change

- Subtitle **Blind test · {count} models**, hint text, **Pick this answer**, **Pick the better answer to continue the chat.**, disabled send button (spec).
- Model names hidden in the new chat (spec).
- Reveal text, model selector switching to the winner, chat continuing (spec).
- **Arena answers** dialog, **Picked** marker, Esc to close (spec, glossary).
- Good-to-know bullets: 2 to 5 models, **Stream answers**, **Show reasoning**, one pick per round, regenerate and subagent errors, load/pick errors, **Results** tab (glossary).
- All related-page slugs exist in `inventory.json`.
- No internal code names on the page.

## Open questions

None.

Note (not a question): the **Arenas** picker tab is an icon button whose tooltip is **Arenas**, and it only shows when the user can see at least one arena (`ModelSelector.vue`). The page's wording "go to the **Arenas** tab" still holds.
