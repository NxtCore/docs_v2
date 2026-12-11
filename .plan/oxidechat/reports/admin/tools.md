# Fact-check report: admin/tools

Sources checked: `frontend/pages/settings/tools/index.vue`, `src/routes/admin/tools.rs`, `frontend/components/settings/tools/{EditDialog,SettingsDialog,McpGroups}.vue`, `frontend/components/settings/ToolTestDialog.vue`, `frontend/composables/useBuiltinToolTemplates.ts`, `src/utils/tools/http.rs`, `src/types/tools/tool.rs`, `src/types/tools/testing.rs`, glossary and inventory. Spec `e2e/tests/settings-admin-tools.spec.ts` contains no tool tests, so steps come from the components.

## Changes

1. **Add a built-in tool, step 3**: the Image Generation settings dialog is titled **Image model**, not **Tool Settings**. The step now names both.
2. **Good to know**: removed "Header values and secrets in tool settings are not shown in chat errors." The sources show only that request errors leave out the URL (`without_url()`) and that the header control-character error names the header, not its value. Nothing shows that settings secrets are kept out of chat errors. The remaining bullet ("Request errors leave out the URL.") is kept.

## Verified without change

- Permissions: `admin.tools.view`, `admin.tools.edit` and their display names (glossary).
- Template cards, **Configure** (creates with `is_enabled: true`), the Knowledge Search note (turns RAG on), the four templates and their descriptions.
- Web Search settings: API key (password field), provider `exa`/`tavily`, region `global`/`eu` applying to Exa only.
- Image Generation: model picker limited to image models. Subagents and Knowledge Search have no settings. The key icon appears only for tools with a settings schema.
- Add Tool, General fields, Source buttons (WASM disabled, MCP is SSE), GET/POST/PUT, Headers (JSON), System prompt injection, Settings Schema, Functions tab (plus, Remove only when more than one function, at least one kept), Save, Delete (not for built-in).
- Built-in tools: only General and Source tabs; source cannot change; no delete.
- Switch: only enabled tools are used (`find_enabled_for_user`, `is_enabled = true`). Failed toggle shows an error toast and the switch stays.
- Test dialog: Select Function, Form/JSON tabs, `*` for required, comma-separated arrays, Run Test, Success/Failed, ms, View output, Invalid JSON fails before sending. Subagents `can_test: false`; Knowledge Search shows the knowledge setup shortcut.
- Good to know: 4 MiB limit for HTTP and MCP responses (`MAX_TOOL_RESPONSE_BYTES`); URL values percent-encoded; host and path-depth check; absolute entrypoint must be same origin; secret-host check on update (`SecretRequiredForNewHost`, HTTP tools only).
- Links: `chat/tools`, `admin/mcp-servers`, `admin/knowledge-setup`, `admin/models` all exist in inventory.json.
- No internal code names in the page.

## Open questions

- Where in the admin UI can an admin enable tools per model (the model config's `enabled_tools`)? No Settings → Models source shows such a control. (Existing OPEN, kept.)
- Does a secret-bearing HTTP tool lose its secrets when the URL host changes, and what does the user see? The API refuses with "secret required for new host"; the edit dialog shows only "Failed to save tool". (Existing OPEN, kept.)
- Are secret values in tool settings (for example an API key) kept out of chat error messages? Not shown in the sources. (New OPEN.)
