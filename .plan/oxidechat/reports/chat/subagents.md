# Fact-check: chat/subagents (en)

## Changes

No changes. Every checked claim matched the sources:

- Labels match `glossary.tsv`: Subagents, Subagent of, Writing the answer…, the six statuses (Working, Done, Failed, Stopped, Interrupted, Talked with you), Usable as subagent, Auto, Subagents: {model}, Subagent model, "The subagent model could not be saved.", the no-fork, no-regenerate and no-arena messages.
- Statuses and their meaning match `SubagentStatus` and `effective()` (`src/types/chat/responses.rs`).
- Limits, result cut (16 KB), shutdown wait, error-on-limit, and the model order (preset, picked model, fixed chat model, admin default, chat model) match `src/types/chat/runner/subagents.rs`.
- No subagents of subagents, follow-up note, and message/cancel tools match the runner.
- Watch, chat and stop steps match `e2e/tests/subagents.spec.ts` (card click, `subagent-back`, `composer-stop`, sidebar entries, deleting the main chat removes its subagents, regenerate hidden).
- Links `/oxidechat/en/chat/tools` and `/oxidechat/en/chat/presets` exist in `inventory.json`.
- No internal code names in visible text.

## Open questions

1. Where exactly does a user set the **Subagent model** for a chat (which menu or control)? What are the exact labels of the composer stop control and the back control? The sources only show test IDs (`composer-stop`, `subagent-back`).
2. Is a subagent request's cost billed to the user who wrote the message? The admin hint says so; confirm that this also holds for follow-up chats the user drives in a subagent.
