# Fact-check: workspace/knowledge-bases (EN)

Sources checked: `frontend/pages/settings/knowledge/index.vue`, `[id].vue`, `frontend/components/settings/knowledge/Editor.vue`, `Documents.vue`, `TestSearch.vue`, `frontend/utils/knowledge.ts`, `src/types/rag/documents.rs`, `src/types/rag/knowledge_bases.rs`, `src/types/rag/model_access.rs`, `src/types/files.rs`, `src/types/permissions/mod.rs`, migration permission labels, `e2e/tests/managed-knowledge.spec.ts`, `e2e/tests/knowledge.spec.ts`.

## Changes

1. **Who can use it**: "administrators with knowledge setup access" replaced by the permission display names and codes. Installation-wide creation is `admin.rag.edit` (**Manage knowledge connections, embedding and rerank models**). Team admins can create for their team (confirmed in `KnowledgeActor::scopes`).
2. **Find a knowledge base**: "its owner" replaced by its scope (**Personal**, **Team**, **Installation**, or the team name). The list shows a scope badge, not an owner name.
3. **Find a knowledge base, All tab**: the visibility rule now names `admin.rag.view` and `admin.rag.edit` (`canViewAll` in `index.vue`).
4. **Create, search language**: "`simple` applies no language rules" removed (not in the sources). Replaced with "The default is `simple`" (form default in `Editor.vue`).
5. **Upload documents**: "files without readable text" removed from the refused list. The upload code refuses only empty files, files over 25 MB and unsupported types. What happens to a file with no readable text is now an open question.
6. **Test search**: "Administrators can also search as another person" now names `admin.rag.edit` (`canSearchAs` = `ADMIN_RAG_EDIT` in `Editor.vue`).
7. **Good to know, model access**: "Only administrators with edit access" now names `admin.rag.edit` (`can_edit: actor.manage` in `model_access.rs`).
8. **Open questions**: two were answered by the code and removed.
   - Who can create Team-scope knowledge bases: team admins (`team_members.role = 'admin'`) and admins with `admin.rag.edit`.
   - Can editors upload documents and see them in a personal knowledge base: yes. `can_edit` covers upload, retry, delete and "Limit access", and `knowledge.sharing.description` confirms editors manage documents.

## Verified without change

- Name max 100 characters, description max 2000 (`maxlength` in `Editor.vue`).
- Owner options and Team picker; the Save result opens **Documents** for managed bases.
- Status labels and the 2-second refresh while queued, indexing or deleting.
- Retry only for failed documents with stored content (`can_retry` in `documents.rs`).
- Restricted documents are hidden from non-editors in the list, the text view and search (`visible_to`, `text`, `list` in `documents.rs`).
- Deleting a knowledge base queues its documents for removal (`delete` in `knowledge_bases.rs`).
- Sharing: everyone is viewer-only (`rag.error.invalid_assignment`).
- Tab labels, button labels and the "does not exist or is not shared with you" message.
- Slugs in "Related" and in the Note exist in `inventory.json`.

## Open questions

- Files without readable text (for example a scanned PDF with no document reading set up): is the document shown as **Failed**, and with which message? The sources only show that empty files and unsupported types are refused at upload.
