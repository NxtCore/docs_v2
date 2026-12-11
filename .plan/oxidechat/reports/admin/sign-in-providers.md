# Fact-check: admin/sign-in-providers (EN)

Sources checked: `src/routes/admin/oauth_providers.rs`, `src/types/oauth/{provider,claims,sign_in,requests,mod}.rs`, `src/utils/oauth.rs`, `src/utils/outbound.rs`, `src/types/user/{accounts,repository}.rs`, `e2e/tests/oauth-providers.spec.ts`, glossary, inventory.

## Changes

1. **How people sign in, step 2**: the page said the provider must always confirm the email. Added "unless **Trust email addresses** is on" (`sign_in.rs`: `email_verified.unwrap_or(trust_email)`).
2. **Edit or remove, step 2**: replaced "the **Enabled** and **Disabled** switch" with "set the provider to **Disabled** / **Enabled**". The control type is still an open question, so the page no longer asserts a switch.
3. **Good to know**: "Local sign-up ... is a separate setting. Providers keep their own **Allow sign-up** switch." now names the installation setting **Allow registration** (glossary `settings.admin_config.registration`) and the provider setting **Allow sign-up**. Dropped "switch".
4. **Open question added**: behaviour when the provider sends no email address (`SignInError::MissingEmail` has no error text in the sources).

## Verified without change

- Permissions: `admin.config.view` (list, presets) and `admin.config.edit` (create, update, delete); display names match the glossary.
- Labels: Add provider, Start from, Custom (OpenID Connect), Identifier, Name, Issuer URL, Authorization URL, Token URL, User info URL, Advanced, Redirect URL text, Client ID, Client secret, Scopes, Save, Configure, Remove, Enabled, Disabled, Trust email addresses, Allow sign-up, Sign-in tab, No sign-in providers yet., claim labels, Email Not Verified, Sign-up Not Allowed.
- Identifier rules: lowercase/digits/dashes, first char letter or digit, max 50; slug ignored on update (cannot change later).
- Name 1–100 chars, icon up to 50; secret required on create, empty on update keeps it; Save disabled until required fields are set (e2e).
- Presets: Google issuer and scopes; Discord scopes and claim mapping (`id`, `verified`, `username`, `avatar`); Discord has no issuer.
- Claim defaults (`sub`, `email`, `email_verified`, `name`, `picture`, `groups`); numbers read as text; email must validate.
- Username: non-alphanumeric (except `_`, `-`) removed; fallback `user_` + up to 8 ID characters when shorter than 3; suffix is a number appended on collision.
- Account matching: existing identity first, then email match case-insensitively, then create only if sign-up allowed.
- Trust email, sign-up default on, refusal error pages.
- Client secret never returned; redirect URL needs `BASE_URL`; secret must be re-entered when the token endpoint moves to another origin; discovery failure or refused address gives a bad request; duplicate identifier refused; audit log entries.
- Private hosts: no redirects, link-local and metadata refused always, private and plain `http` refused unless `OIDC_ALLOW_PRIVATE_HOSTS=true`.
- `GET /api/v1/base` lists enabled providers as `{slug, name, icon}`.
- Related links: all three slugs exist in inventory.json.
- No forbidden internal names found on the page.

## Open questions

1. (Existing) Exact name of the installation settings page and the route in the sidebar.
2. (Existing) Whether admins can set a provider icon, and where custom provider icons come from.
3. (Existing) Whether the Enabled/Disabled control is a switch or a select.
4. (New) What a person sees when the provider sends no email address.
5. Not verifiable from the sources: whether the form shows the avatar and groups fields. The glossary has no labels for them, so the page keeps "the form does not show them".
