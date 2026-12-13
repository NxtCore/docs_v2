# Fact-check: admin/scim (EN)

Checked against: `frontend/pages/settings/scim.vue`, `src/routes/admin/scim.rs`, `src/routes/public/scim.rs`, `src/types/scim/*` (mod, patch, resource, groups, group_resource, tokens, repository, discovery, error), `src/types/teams/repository.rs`, `src/types/oauth/sign_in.rs`, `e2e/tests/scim.spec.ts`, and the glossary.

## Changes

1. **Who can use it:** the permission's display name was "Provisioning (SCIM)", which is the permission *group*. Changed to **Create and revoke SCIM provisioning tokens** (`admin.scim.edit`), per the glossary.
2. **Update (PUT):** the text said `PUT` "replaces" the attributes. The code only sets the attributes the request includes; an `externalId` left out stays as it is. Reworded.
3. **Group name clash:** removed "the default team and local teams", which the sources do not show. Replaced with "teams you created in OxideChat" (the check covers any team with that name).
4. **Rate limit:** the page said requests are "refused". The code answers `429 Too Many Requests` (`ScimError::rate_limited`, window 60 s, 600 per token). Stated the status code.
5. **Error format:** the page said every error has a `scimType`. Only 400 and 409 errors carry one; 401, 404, 413, 429 and 500 do not. Reworded.
6. **Open questions:** removed the two `OPEN` comments that the sources now answer (permission display name; 429). The Okta/authentik `OPEN` stays (see below).

## Checked and left unchanged

Token prefix `oxs_`, name max 100, last four, "Last used" once a minute, never-shown-again secret, revoke flow and `401` after revoke, base URL path `/api/v1/scim/v2`, `meta.location` from `BASE_URL`, `application/scim+json`, body-as-JSON regardless of content type, 256 KiB body limit, `count` default 100 and max 200, `startIndex` from 1, supported filters, `excludedAttributes=members`, ServiceProviderConfig flags, Entra ID quirks (`"True"`/`"False"`, operation case, PATCH without `path`, `emails[type eq "work"].value`, group PATCH `204`), account visibility rules and the 404 for password accounts, create/link/conflict rules, email-taken, disable never deletes, lockout refusal, first sign-in link by `externalId`, group-to-team mapping, `DELETE` only unlinks, managed-team badge and note, managed-team name/member lock (`409`), audit entries without a user that name the token, token create/revoke audited with the admin's name, the two error messages in the UI, all `admin/*` link slugs.

No internal code names found on the page.

## Open questions

- The Okta and authentik hints are generic: the sources only show Entra ID behaviour. The `OPEN` comment at the end of the page stays.
