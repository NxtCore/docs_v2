# Fact-check: account/profile (en)

Sources checked: `frontend/pages/settings/profile.vue`, `sessions.vue`, `appearance.vue`, `src/routes/public/preferences.rs`, `frontend/stores/theme.ts`, `frontend/composables/useStreamAnimation.ts`, `frontend/pages/settings.vue`, the permission migration, the glossary, and `e2e/tests/chat-appearance.spec.ts` and `settings.spec.ts`.

## Changes

1. **Who can use it**: The page said everyone can open Profile Information. The Profile tab is gated by `settings.profile.view` (**View own profile and usage**, from the role-permission labels). Rewrote the sentence to name that permission.
2. **Profile steps**: The tab is called **Profile**, not **Profile Information**. Changed the path to **Settings → Profile**.
3. **Sessions steps**: The tab is called **Sessions**. Changed the path to **Settings → Sessions**.
4. **Themes**: The page said a theme is kept only after **Save**. The theme store writes the selected theme to browser storage as soon as it is picked. Save sends only the theme variables and imported theme URLs to the account. Rewrote the sentence to say that selection applies in this browser right away and that Save stores the theme on the account.

## Verified, no change

- Profile fields (initials, Name, Email, User ID), copy icons, read-only state.
- Session rows (**Current** / **Other session**, **Signed in**, **Expires**), **Sign Out**, no button on the current session, toast and error texts.
- Language choices, **Installation default**, Save bar text, and the effect on server error messages (`Language` scope in `src/i18n.rs`).
- Display mode labels and remembered mode in the browser.
- Theme group names, count, search, **No themes found**, random, reset, import, delete on imported themes, tweakcn.com link.
- Reply animation options and descriptions, default **Fade**, **Repair incomplete Markdown** on by default (server default `use_remend: true`, `streaming_animation: 'fade'`), reduced-motion switch off.
- Unsaved-changes dialog and save bar wording.
- Permission display names and codes for `settings.appearance.edit`, `settings.sessions.view`, `settings.sessions.revoke`.
- Related slugs exist in `inventory.json`.

## Open questions

The page already has these three `OPEN` comments, which are still unresolved:

1. Profile is read-only here, but the glossary has chat default keys (default model, provider, tools) under `settings.profile`. Do they appear on another page, and should this page mention them?
2. The sessions glossary has **Last seen**, but the page does not show it. Is it intentionally unused?
3. Does a session signed out on one device end immediately on the other, and how long does a session last by default?

Not checked: the German page `oxidechat/de/account/profile.mdx` (task covered the English page only).
