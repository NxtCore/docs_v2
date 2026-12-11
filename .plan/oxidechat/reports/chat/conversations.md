# Fact-check: chat/conversations (en)

Checked against OxideChat sources: `frontend/pages/index.vue`, `frontend/pages/chats/[id].vue`, `src/routes/public/{chats,messages,streaming,workspaces}.rs`, `src/types/chat/runner/title.rs`, specs `e2e/tests/chat.spec.ts` and `e2e/tests/chat-message-actions.spec.ts`. Labels checked against `.plan/oxidechat/glossary.tsv`. Components also read: `MessageItem.vue`, `MessageActions.vue`, `ChatComposer.vue`, `WorkspaceManagerDialog.vue`, `useChatStream.ts`, `chatStore.ts`, `evaluate.rs`.

## Changes

1. **Create a workspace**: the page said to enter a **Name** under **Workspace name** and click **Save**. The form has no "Name" label, and creating uses the **Create workspace** button (Enter also works). Now: type a name in the **Workspace name** field, optionally pick an **Accent color**, click **Create workspace**.
2. **Set as default**: the control is a star icon whose tooltip is **Set as default**, not a text button. Reworded.
3. **Blocked messages**: the page said the chat shows the title plus the block message for your message. In code, a blocked message you sent in an existing chat shows only the title **Blocked by a security rule**. The block message and optional **Reason: {reason}** belong to the answer slot. Reworded to match. The start-page behaviour (text back in the box, empty chat removed) was confirmed and kept.
4. **Arena**: the claim that you can edit or regenerate in an arena chat and then "cannot switch versions" is not supported. The app's string says arena answers cannot be regenerated (`chat.arena.errors.no_regenerate`). Replaced with that fact; the rest moved to open questions.
5. **Stop**: the **Stop** button replaces the send button while an answer streams (`ChatComposer.vue`). Added that. This resolved an open question.
6. **Open questions block**: removed two questions that the sources now answer ("Started from" label is `subagents.started_from`, used in `pages/chats/[id].vue`; Stop replaces Send). Narrowed the context-menu question (version arrows are confirmed as chevrons in the message action bar). Added one new question about arena edits.

Confirmed without change: New Chat, Search models..., Enter/Shift+Enter, streaming, failure message and text kept in the box, action labels and tooltips, Message Details fields, finish reasons, Save & Fork, version counter, branch behaviour (title, workspace, knowledge sources copied; user-message branch prefills the box), title generation (six words max, user's budget, only when untitled), chat context menu items and their labels, chat list groups, delete warning text, workspace delete options and default-workspace rule, own-workspace restriction for moving/creating/branching, subagent chats not editable/regenerable/branchable, reroute label, links (all slugs exist in inventory).

## Open questions

- How is the chat context menu opened (right-click or a "..." button)? The sources checked do not show the trigger.
- Does **Export** produce a file, Markdown or JSON? Not covered by the sources for this page.
- Can you edit a message in an arena chat while the round is undecided, and can you switch versions then? The sources checked do not cover this.
