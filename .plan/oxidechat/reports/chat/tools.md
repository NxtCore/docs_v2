# Fact-check: chat/tools (en)

Sources checked: `src/routes/public/tools.rs`, `frontend/components/chat/ToolSelector.vue`, glossary (`chat.tool_selector.*`, `chat.tool_execution.*`, `mcp.accounts.*`, `mcp.tool_selector.manage`, `presets.tools_locked*`, `chat.message_actions.finish_reasons.tool_calls`).

## Changes

1. **Read tool calls in a reply**: removed the status words **Complete** and **Failed** (not in the glossary, and the tool block component was not in the sources). Kept **Running...**, which is in the glossary. Removed the condition "if the call failed" from **Error**.
2. **Accounts, Sign in again**: removed "before the model can use it" (the source only shows a red label). Now reads "needs to be connected again".
3. **Tools set by a preset**: replaced "Clicking tools changes nothing" and "Pick another model or preset to choose your own tools" with the glossary wording ("always use exactly the tools the preset defines, and you cannot change them"). The picker code does not block clicks, so the click behaviour is an open question.
4. **Good to know**: removed "Your selection belongs to the current model choice" (not in the sources). Kept the **Save as defaults** sentence as its own bullet.
5. **Related**: added a card to `/oxidechat/en/chat/mcp-servers` (slug in inventory.json).

Confirmed as written: the wrench button and count, **Search tools...**, the tool groups (Builtin, MCP, HTTP, WASM), MCP server rows with `n/m` counts, the dash for partial selection, **Select all**, **Clear**, **Save as defaults** (and its highlight), **No tools available**, **Add an MCP server or a tool to get started.**, **Manage MCP servers…**, **MCP accounts**, **Allow in this chat**, **Manage accounts**, **Selected model doesn't support tools**, **Tool calls**, **Arguments**, **Output**, **Error**, **Completed in {ms}ms**.

## Open questions

1. Image generation: the sources show no image tool. How does a user generate an image in chat, and how does the result appear? (Kept from the earlier draft.)
2. Locked presets: does a click on a tool in a locked preset change anything? The picker code still calls the toggle. Does a preset's tool selection still apply when the user picks another model? Are admin-forced tools ever shown as selected? (Merged from two earlier questions.)
3. Status labels: are **Complete** and **Failed** the labels shown for a tool call? Not in the glossary, and the tool block component was not in the sources.
4. **Save as defaults**: does it apply to new chats only? The sources show the saved `default_tools` but not where new chats read them. Also confirm that the finish reason **Tool calls** appears in a reply.

The German page (`de/chat/tools`) was not checked.
