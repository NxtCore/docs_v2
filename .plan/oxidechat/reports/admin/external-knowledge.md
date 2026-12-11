# Fact-check: admin/external-knowledge (EN)

Sources checked: `src/types/rag/knowledge_bases.rs`, `src/types/rag/access.rs`, `src/types/rag/model_access.rs`, plus `src/types/rag/view.rs` and `src/routes/public/knowledge.rs` (where the page's limits and checks live), `e2e/tests/knowledge.spec.ts`, and the labels in `.plan/oxidechat/glossary.tsv`.

## Changes

1. **Who can see a new knowledge base.** Said "Nobody but you can find it until you share it." Code: an installation-scope base is visible to anyone with `admin.rag.view` or `admin.rag.edit` (`list`/`find` use `view_all`), and test search is allowed for managers. Changed to: only people who can manage knowledge can see it or run a test search.
2. **Delete label.** Said "use **Delete this knowledge base?**". That string is the dialog title (`knowledge.editor.delete_title`), not a button. Changed to: use the delete action, and a dialog titled **Delete this knowledge base?** asks you to confirm.

## Checked and correct (no change)

Tab and step labels, the Type/Name/Description fields, field labels (Text, Title, Link, Section), **Add condition**, **Reload sample**, **Each record lists who may see it**, **Add a label that isn't in the collection yet**, **Not in the collection**, **Who holds**, **Share anyway**, **Save model access**, **Search models**, **Save the list as it is now**, **Myself**, **No hits.**, error and warning texts. Limits: 10 filter conditions; scalar filter values; no decimal filter values on Qdrant; text filter 500 characters in samples; 200 characters for labels and field paths; 255 for the collection name; only http/https links; records without text are skipped. Permissions and their behaviour (`admin.rag.edit`, `admin.rag.view`). Model access rules (empty = no restriction, embedding model must be allowed, upstream providers need a routing provider, deleted targets block everything). Search as another user (audited, refused for others). Billing of the test embedding and of query embedding. Links: all four slugs exist in inventory.json.

## Open questions

1. Does a record whose Qdrant payload lacks the access field never match? The source states this for pgvector only (already on the page as OPEN).
2. The **Confirm a group share** step: the page says it appears when access per record is off. The sources show it for the **Everyone** option with per-record off; confirm the exact trigger (already on the page as OPEN).
3. The **Sharing** tab: how the "Everyone" confirmation looks when access per record is on (already on the page as OPEN).
4. The settings path **Settings → Knowledge** (spec URL `/settings/knowledge`, sidebar label not confirmed) (already on the page as OPEN).
5. The label of the delete button on a knowledge base is not in the glossary (new OPEN on the page).
