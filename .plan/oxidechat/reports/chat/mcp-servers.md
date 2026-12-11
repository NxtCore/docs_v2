# Fact-check: chat/mcp-servers (en)

Checked against: `src/routes/public/mcp.rs`, `frontend/components/mcp/McpManagerDialog.vue`, `frontend/components/mcp/McpAccounts.vue`, `frontend/utils/localMcp.ts`, specs `local-mcp.spec.ts` and `mcp-oauth.spec.ts`. Extra reads for behaviour the sources call into: `frontend/components/chat/ToolSelector.vue`, `frontend/components/mcp/McpOAuthFields.vue`, `frontend/composables/useChatStream.ts`, `frontend/composables/useMcpSignInResult.ts`, and the glossary labels.

## Changes

1. **Add a server, step "Add headers if needed"**: the header editor has **Add header**, **Header name** and **Header value** rows. The old text only said to add headers.
2. **Add a server, OAuth**: added the missing description of the **Users sign in with OAuth** switch (non-local servers only), the optional **Client settings** (**Client ID**, **Client secret** shown after a Client ID is entered, **Scopes**), and the hint that an empty client registers OxideChat automatically. This replaces the old OPEN question about McpOAuthFields.
3. **Add a server, after the steps**: the auto-connect and discovery on save happens when the OAuth switch is off. The old text tied it to whether "the server uses OAuth".
4. **Sign in with OAuth**: the Accounts tab is shown whenever you have a sign-in server, not only "after you connect".
5. **Connect several accounts**: "as many accounts as you like" was not confirmed by the sources. Changed to "several accounts" and added an OPEN question about a limit.
6. **Choose accounts for a chat**: the **MCP accounts** entry only appears once a server has a connected account. Added.
7. **Manage your servers**: **Edit** also changes the sign-in settings for non-local servers.
8. **Good to know**: "Tools of a server only reach a chat when the selected model supports tools" is replaced by the warning the tool selector actually shows: "Selected model doesn't support tools".

Confirmed without change: all other UI labels (against the glossary), the step order of the server manager and the accounts flow, the local-address rule (`isLocalMcpUrl`), the CORS message, OAuth error messages, the Reconnect, Rename and Disconnect flows, the 50-character label limit, the duplicate-label rule, the "Account connected." toast, and the two related-page links (`chat/tools`, `admin/mcp-servers`, both in inventory.json).

Removed the OPEN question "Is the label MCP accounts correct?": glossary `chat.composer.mcp_accounts` = "MCP accounts", and the tool picker uses that key.

## Open questions

- Is there a maximum number of accounts per server? The sources show no limit, and the account creation code was not checked.
- A remote (non-local) server is contacted by the OxideChat server. Are there address restrictions for user servers?

Not checked: the German page (`de`) was not touched and was not compared with this English version.
