# Fact-check: workspace/presets (EN)

Page: `oxidechat/en/workspace/presets.mdx`
Sources checked: `frontend/pages/settings/presets/index.vue`, `[id].vue`, `frontend/components/settings/presets/Editor.vue`, `GeneralTab.vue`, `KnowledgeTab.vue`, `frontend/components/chat/ModelSelector.vue`, `src/routes/public/presets.rs`, `src/types/presets/repository.rs` and `mod.rs`, specs `presets.spec.ts` and `preset-levels.spec.ts`. Labels checked against `glossary.tsv`.

## Changes (4)

1. **Who can use it**: the page said team and organization presets need "team admin rights" and "installation admin rights". The backend (`presets.rs` line 19, `repository.rs`) ties organization presets to `admin.presets.edit` and team presets to team admin of that team. Named the permission and the team-admin condition.
2. **Start from a chat**: the page said to open "the wand menu next to the model". The code puts **Save as preset** as a button in the footer of the model picker (`ModelSelector.vue`, `picker-save-preset`); the wand icon there is the Presets tab. Changed the step to match.
3. **Good to know, reserved name**: "`presets/` is reserved. Providers cannot use it as a name." The spec and code reject a provider named **Presets** (`provider_name_reserved`), not a `presets/` prefix. Reworded.
4. **Good to know, red labels**: "Pick another base model to use it again" applied to all three labels. Only **No access to the base model** and **Base model unavailable** are fixed by a different model. **Disabled** is fixed by the **Enabled** switch. Split the advice.

Also removed one `OPEN` comment: the permission question is now answered by change 1.

Verified without change: tab names and visibility, Create preset button rules, step names and labels (General Info, Sharing, Instructions, Parameters, Tools, Knowledge, Starters, Levels), Usable as subagent, levels behaviour (two starting levels, minimum two, default level, `presets/<ID>:<level key>`, remove all levels), Lock tools, knowledge tool switch-on, "A knowledge base that is not shared with you", sharing roles (Can use / Can edit), users-need-view note, Duplicate to… and `{name} (copy)`, delete as soft delete (the ID becomes free again, confirmed by `deleted_at IS NULL` in the slug check), chat fallback notice, All presets tab, and the link slug `admin/presets-and-arenas`.

## Open questions (2)

1. Parameters tab labels: the tab uses a shared model editor (`SettingsModelsParametersTab`). The page keeps its existing `OPEN` comment; the sampling labels still need to be confirmed from that component.
2. UI copy mismatch (not on the page): the empty-state hint on the Presets page (`presets.settings.start_from_chat_hint`) says "open the wand menu next to the model", but the app shows **Save as preset** in the model picker footer. Maintainer should decide whether the hint or the button label changes.

Note for the maintainer: the page's `permissions` list in `inventory.json` only has `settings.presets.edit`. The organization-preset step now also depends on `admin.presets.edit`.

German page (`oxidechat/de/workspace/presets.mdx`) was not touched or checked in this pass.
