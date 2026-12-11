# Fact-check: gateway/overview (en)

Sources checked: `frontend/pages/developer.vue`, `frontend/pages/developer/endpoints.vue`, `frontend/utils/developer.ts`, `src/routes/public/openai.rs`, `src/routes/gateway/mod.rs`. Also read to confirm claims the listed sources do not cover: `src/types/gateway/admission.rs`, `src/types/gateway/policy.rs`, `src/utils/gateway_limits.rs`, `src/routes/gateway/anthropic.rs`, and the en strings in `migrations/20251226000000_initial_schema.sql`.

## Changes

1. Intro of "Base URLs": the hint "Point your client at one of these base URLs." is a line under the title, not a heading.
2. "Authenticate": `/anthropic/v1` also accepts a bearer token. `x-api-key` is only used when no `Authorization` header is sent. Resolved the open question on this.
3. "OpenAI-compatible endpoints": removed "Calling it with a model of another type is refused." I found no type check in the admission code, so the refusal is now an open question (see below).
4. "How a request is admitted", Limits step: added the limit error codes (`requests_limit_exceeded`, `tokens_limit_exceeded`, `concurrency_limit_exceeded`), the `429` status, and the `503` for an unavailable or full limiter. Resolved the open question on the limit status.
5. "Good to know": removed "and are not listed there" for presets. The code confirms only that presets are refused on routes other than chat and responses. I did not check how the model listing treats presets.
6. "Good to know": the admin-tabs note now names the permission **View all API keys, team gateway settings, request metadata and gateway events** (`admin.developer.view`), since the tabs appear when that permission is held, not for "administrators". Tab labels are bold.
7. Removed the two resolved `OPEN` comments (Anthropic key form, limit status).

## Verified without change

- Base URLs `/openai/v1` and `/anthropic/v1`; the endpoint route list and model types (matches `developer.ts`).
- The `ANTHROPIC_BASE_URL` Tip matches the in-app hint.
- `/models` `?type=` values and the `400 invalid_type` error.
- Model listings are not logged.
- `/responses` without `model` returns `400`, `missing_required_parameter`, with the message "Missing required parameter: 'model'."
- `/rerank` shape, speech `stream_format: sse`, transcription `stream: true`, multipart routes.
- Authentication: missing or invalid key returns `401`, missing scope returns `403`; the per-IP and per-key-prefix rate limit returns `429` with `Retry-After`.
- Budget exceeded returns `429` with `budget_exceeded`; budget unavailable returns `503`.
- Request ID header on every response.
- Related links all exist in `inventory.json`.

## Open questions

- Does the gateway reject a model whose type does not match the endpoint, and with which error? The sources list the type per route, and I found no check in the admission code that does this.

## Not checked

- Whether `GET /anthropic/v1/models` accepts the same `?type=` filter as the OpenAI route (the page's `?type=` section is written for both).
- The exact HTTP status for "model not found" (the page says "reported as not found" and gives no code).
- The German page (`oxidechat/de/gateway/overview.mdx`) was not touched.
