# Fact-check: gateway/anthropic-api (en)

Sources: `src/routes/public/anthropic.rs`, `src/routes/gateway/anthropic.rs`, plus `src/routes/mod.rs` (mount path, route auth, body limit), `src/types/gateway/mod.rs` (scope names), `.plan/oxidechat/glossary.tsv` (scope labels), `src/tests/gateway.rs` (403 case).

## Changes

1. **Good to know, /models vs /messages bullet**: the old text said the two checks are separate and a key without the model-list permission gets a 403. The code shows two scopes: `/models` uses `inference:read` and `/messages` uses `inference:write`. Named both scopes with their UI labels from the glossary and removed the vague wording.
2. **Removed the OPEN comment** about which key setting causes the 403. Answered by change 1.

## Verified, no change

- Base URL `/anthropic/v1` (nested in `routes/mod.rs`).
- Endpoints `POST /messages` and `GET /models`; not-found and method-not-allowed fallbacks use the Anthropic error body.
- `x-api-key` is turned into a Bearer token only when no `Authorization` header is present, so `Authorization` wins when both are sent.
- Missing `model` returns 400 `invalid_request_error`.
- The model name is replaced with the engine model ID before forwarding; presets are not listed in `/models`.
- `/models` returns only chat models, `type: model`, `display_name` = id, fixed `created_at`, `has_more: false`, `first_id`/`last_id`.
- Error-type table matches `error_type()` exactly.
- 32 MiB body limit on `/messages` (`GATEWAY_MESSAGES_LIMIT_BYTES` in `routes/mod.rs`).
- Related-page slugs all exist in inventory.json.

## Not fully verified (no change made)

- `anthropic-version` and `anthropic-beta` are "forwarded unchanged": only the handler doc comment says so. I did not read the Omniference skin that does the forwarding.
- "Errors use the Anthropic error body": the middleware only rewrites JSON error responses. Non-JSON errors pass through unchanged. All gateway errors I checked are JSON, so the page is accurate for the cases it describes.

## Open questions

No open questions.

Note: only the English page was checked. The German page (`oxidechat/de/gateway/anthropic-api.mdx`) was not touched and may need the same scope wording.
