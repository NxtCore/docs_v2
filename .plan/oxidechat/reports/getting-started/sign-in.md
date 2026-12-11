# Fact-check: getting-started/sign-in (en)

Sources read: `frontend/pages/auth/login.vue`, `register.vue`, `error.vue`, `frontend/components/auth/OAuthButtons.vue`, `frontend/utils/error.ts`, `src/routes/public/auth.rs`, `src/routes/public/oauth.rs`, `src/utils/auth.rs`, `src/types/oauth/sign_in.rs`, `src/types/oauth/claims.rs`. Specs: `e2e/tests/auth.spec.ts`, `e2e/tests/registration.spec.ts`.

Labels were checked against `glossary.tsv` (`auth.login.*`, `auth.register.*`, `auth.errors.*`, `sidebar.logout`). Links checked against `inventory.json` (`admin/first-setup`, `admin/sign-in-providers` exist).

## Changes

1. **Provider email verification**: added the exception that an administrator can trust the provider's email addresses (`sign_in.rs`: `info.email_verified.unwrap_or(self.trust_email)`).
2. **Rate limit**: removed the invented "Wait a few minutes". Now "Wait before you try again." No duration is in the sources.
3. **Role on sign-up**: "New accounts you create yourself" narrowed to "New accounts you create with email and password". The role is assigned only in the email register handler (`auth.rs`: `assign_role(... "user")`).
4. **Server message**: the message is shown when the server cannot be reached or returns a 5xx (`isServerUnreachable`), not only while it is starting. Reworded to match.

## Verified without change

- Login, register and sign-in button labels (Login, Signing in..., Create Account, Creating account..., Continue with, Or continue with, Don't have an account?, Sign up, Already have an account?, Sign in, Log out).
- Steps and redirects: `/auth/login` as the entry point; success goes to `/`; the sign-up link is hidden when registration is off; `/auth/register` redirects to login when registration is off.
- Username 3–32 characters, letters/numbers/`_`/`-`; password 8–128 with upper, lower, digit and special character; email format; "Passwords do not match" check before submit.
- Registration off: the 403 "Registration is turned off on this installation"; a provider can still create accounts (no registration check in the OAuth path).
- Error page: titles and descriptions for Token Error, Email Not Verified, Sign-up Not Allowed, User Info Error and Error; the cancel-at-provider case maps to Token Error; missing provider email maps to User Info Error.
- Provider accounts have no password hash (`create_from_oauth` takes no password).
- Specs `auth.spec.ts` and `registration.spec.ts` match the login, register, mismatch, signed-out redirect and registration-off flows.

## Open questions

1. **Authentication Failed row**: on an OAuth state mismatch, `oauth_callback` returns an API error (`?` on `read_state`), not a redirect to `/auth/error`. The row may never appear in normal use. Left in the table; question added in the page.
2. **Provider account role**: `sign_in.rs` never calls `assign_role("user")`, unlike email sign-up. Question added in the page.
3. Already open in the page before this check (not changed): the lockout numbers (10 in 5 minutes per email and address), the **Log out** menu location (e2e only), the default team for self-registered accounts, and the login description text shown when no provider is configured.

Total: 4 changes, 2 new open questions (plus 4 open questions already in the page).
