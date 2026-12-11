# Fact-check: chat/knowledge (en)

Sources checked: `src/types/rag/retrieval.rs`, `frontend/components/chat/ChatSettingsMenu.vue`, spec `e2e/tests/knowledge.spec.ts`. Supporting checks: `frontend/components/chat/ToolExecutionDisplay.vue` (source chips), `src/types/chat/runner/prepare.rs` and the `chat.errors.knowledge_model_not_allowed` string in the initial schema migration (refusal text), glossary labels.

## Changes

1. Step "Open the chat settings": added that on small screens the button shows only the number (`composer-settings-count`, `sm:hidden`).
2. Step "Tick a knowledge base": the tool is named **Knowledge Search** (glossary `settings.tools.knowledge.display_name`). Added "if it is not on yet", since the tool is only switched on when it is off.
3. "Read the sources": removed "Below the answer" (not shown in the sources). Added that hovering a chip shows the excerpt and that clicking a linked chip opens it in a new tab. This answers the previous open question about hover and click target.
4. "Read the sources": "The model treats excerpts as data. Instructions ... are not followed" changed to what the code does: the tool tells the model not to follow instructions in excerpts. It does not promise the model obeys.
5. "Good to know": the tool is named **Knowledge Search** in the visibility and preset bullets.
6. "Good to know": the eight-source limit applies only when no reranker is set up (`KEEP_WITHOUT_RERANK`). The old wording "with a slim result set" was wrong.
7. "Good to know": "three excerpts to one answer" changed to "to one search". The cap is applied per knowledge tool search (`MAX_PER_DOCUMENT`).
8. Open questions: removed the hover/click question (answered, see 3). Rewrote the reranker question and added a placement question.

Unchanged and confirmed: the labels **Chat settings**, **Knowledge**, **Knowledge: {count}** and **Not allowed for the selected model** (glossary); Esc closes the panel (spec); the chip is hidden and the knowledge section is hidden when a preset locks tools without the tool; only accessible bases are searched; unreachable bases are skipped; the refusal text in the "greyed out" section matches the migration string exactly; the related-page slugs exist in `inventory.json`.

## Open questions

1. With a reranker set up, the admin-set top-N applies instead of eight sources. Should users be told about this, or is it an admin-only detail?
2. Where do the source chips appear in the reply? The code renders them in the tool output block (`ToolExecutionDisplay.vue`), not under the answer text. Confirm the placement before the page describes it.
