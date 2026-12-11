# Fact-check: admin/mcp-servers (EN)

## Changes

1. **Add a server, step 1**: "open the MCP servers section" → "click **Manage MCP servers**". The admin Tools page has no separate section; the button in the page header opens the MCP manager (`McpManagerDialog`, `sidebar.manage_mcp`).
2. **Edit or delete, step 1**: "open the server and click **Edit**" → "click the pencil icon next to the server. The **Edit** dialog opens." The Edit control is an icon button (`McpGroups.vue`), not a text button.
3. **Test and health**: "list its tools under **Discovered tools**" → the tools appear under the server and the count reads **Discovered tools**; the buttons are described as icons (`mcp.discover`, `mcp.health_check` are tooltips). The **Health** label does not exist in the UI; the status badge shows **Healthy**, **Unhealthy** or **Unknown** (`healthLabel`). "Before any check, it shows Unknown" → "If no status is recorded yet" (the code only maps a missing status to Unknown).
4. **OAuth, closing sentence**: the link to `/oxidechat/en/account/mcp-accounts` pointed to a slug that is not in `inventory.json` (only `account/profile` and `account/usage` exist). Relinked to `/oxidechat/en/chat/mcp-servers` ("Your own MCP servers"), which covers the user side of account connection.
5. **Related**: the card with the broken link was replaced with the same valid target. Three resolved `OPEN` comments were removed (see below).

## Verified, no change

- Permissions: **View tools and MCP servers** (`admin.tools.view`) for list and health check; **Manage tools and MCP servers** (`admin.tools.edit`) for create, edit, delete and discover (`admin/mcp.rs`, `permissions.ts`).
- Labels: Name, Server URL, Transport, Streamable HTTP, Add server, Add header, Header name, Header value, Save, Delete, Users sign in with OAuth, Client settings, Client ID (optional), Client secret (optional), Scopes (optional, separated by spaces) match `glossary.tsv`.
- Save stays disabled until name and URL are filled (`canSave`).
- Error messages "Could not update…" / "Could not delete…" are shown unless the server returns its own message.
- OAuth section hidden for local hosts (`isLocalMcpUrl`); saving such a server drops OAuth settings (`buildConnectionConfig`).
- Client secret saved only when a client ID is set (`withOAuth`); client secret field appears only after a client ID is entered; Client settings opens when a client ID or scopes exist.
- Invalid header JSON is saved as empty (`buildConnectionConfig`).
- Saving or deleting closes the pooled connection (`mcp_pool.evict`).
- Sign-in error texts match `mcp.error.*` in the glossary.
- Streamable HTTP only; no server-side `stdio` (`admin/mcp.rs` header).

## Open questions

No open questions.
