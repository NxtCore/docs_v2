# Fact-check: admin/sign-in-providers (EN)

Sources checked: `src/routes/admin/oauth_providers.rs`, `src/types/oauth/` (provider, sign_in, claims), `src/utils/oauth.rs`, `src/utils/outbound.rs`, `src/routes/public/oauth.rs`, `src/types/user/accounts.rs`, `src/routes/admin/mod.rs`, `src/routes/public/base.rs`, spec `e2e/tests/oauth-providers.spec.ts`. Labels checked against `.plan/oxidechat/glossary.tsv`.

## Changes

1. **Error messages list (Good to know):** added **Account Disabled**. A disabled account that signs in gets `account_disabled`, which the glossary shows as "Account Disabled" (`public/oauth.rs:117, 132`).

## Verified, no change

- Permissions and their display names; tab path **Settings → Configuration → Sign-in**; button labels; "No sign-in providers yet."
- Presets: Google issuer and scopes `openid email profile`; Discord scopes `identify email`, mapping `id` / `verified` / `username`.
- Default claim mapping `sub`, `email`, `email_verified`, `name`; dot paths.
- Defaults: trust email off, allow sign-up on, enabled on.
- Identifier rule: lowercase letters, digits, dashes, max 50; cannot change later (slug ignored on update).
- Client secret: encrypted, never returned, empty keeps the stored one; secret must be re-entered when the token endpoint moves to another host.
- Discovery only fills missing endpoints; issuer must match.
- Sign-in order (identity, SCIM external ID, verified/trusted email, sign-up), case-insensitive email match, username rules and `user_` fallback, disabled account changes nothing.
- Private hosts: https required, private and loopback refused unless `OIDC_ALLOW_PRIVATE_HOSTS=true`, link-local and metadata always refused, refused address gives 400.
- API table (five routes, permissions, presets route).
- Redirect URL shown only with `BASE_URL`; `/api/v1/base` lists enabled providers; `/api/v1/auth/oauth/{slug}`.
- Audit log events for create, update, delete.
- Links: `/oxidechat/en/admin/scim` and `/oxidechat/en/admin/configuration` exist in inventory.json.
- No internal code names, no MDX pitfalls in prose.

## Open questions

Two OPEN comments were already on the page and remain:
- The label of the remove button in the edit form (the glossary has no key for it; the page says "Remove").
- Whether the `groups` claim mapping is used. It is stored, but the sign-in code reads only subject, email, verified and name.

No new open questions.
