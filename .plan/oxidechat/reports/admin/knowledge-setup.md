# Fact-check: admin/knowledge-setup (EN)

Sources checked: `frontend/pages/settings/tools/knowledge.vue`, `frontend/components/settings/knowledge/ConnectionsCard.vue` (the component behind the Connections card), `src/routes/admin/rag.rs`, `src/types/rag/repository.rs`, `e2e/tests/knowledge-setup.spec.ts`, glossary keys `settings.knowledge_setup.*`, `rag.error.*`, `rag.store_error.*`, `roles.permission.admin.rag.*`.

## Changes

1. **Default storage rule corrected.** The page said "The first connection you create becomes the default storage." `make_default_if_none` in `repository.rs` only sets the default for managed connections. Now reads "The first managed connection you create becomes the default storage."
2. **Resolved OPEN comment removed.** "Is the first connection the default for every kind?" Answered by change 1.
3. **Resolved OPEN comment removed.** "Is the Delete button label correct?" Confirmed: `common.delete` = "Delete" (ConnectionsCard.vue uses it).

Checked and left unchanged: labels (all bold labels match glossary `en` column), the Knowledge status text and link, the add/test/configure/delete flow including "Click again to delete", the target options, Type/Mode locking, the embedding model and Dimensions (1 to 4000), the reindex confirmation and polling, reranker fields (1 to 50, min score), chunking ranges (100 to 2000, 0 to 50), OCR modes and labels, the save-bar messages and validation errors, the test result messages, the Qdrant https rule, the "address change needs key again" rule, the RAG_PGVECTOR_URL behaviour, the permission display names and codes, and the related slugs (all present in inventory.json). No internal code names found.

## Open questions

- How does an admin mark a model as a reranker or document reader (types `reranking` and `document_reader`)? Is it set through modalities in Models? The Related card still says "Mark models as embedding, reranking or document reader"; the sources I read do not confirm that wording. The OPEN comment is kept at the end of the page.
- Minor, not changed: the save-bar validation checks **Results after reranking** (1 to 50) even when no reranker is chosen, while the page says the field appears only with a reranker. The default value (6) makes this rarely visible.
