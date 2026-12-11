# Fact-check: gateway/chat-api (EN)

Sources checked: `src/routes/public/openai.rs`, `src/types/gateway/admission.rs`, plus `src/routes/mod.rs`, `src/routes/gateway/mod.rs`, `src/utils/gateway_limits.rs`, `src/utils/rate_limit.rs`, `src/types/gateway/mod.rs`, `src/types/gateway/policy.rs`, `src/types/budgets/ledger.rs`, `src/types/gateway/repository.rs`, `src/middleware.rs` (CORS), `.env.example`, and the tests in `src/tests/gateway.rs` and `src/tests/request_logs.rs`. Labels were checked against `glossary.tsv`. Omniference 0.15.2 was checked for `MODEL_TYPES` and `stream_options`.

## Changes

1. **Scopes added.** `GET /models` needs `inference:read`. Chat completions, Responses and the other `POST` routes need `inference:write` (`src/routes/mod.rs`). This answers the former open question about scopes.
2. **Label fixed.** The log row is in **Request logs** under **Developer** (glossary `developer.logs.title`, `developer.title`). The old text said only "the request log".
3. **Budget warning header corrected.** `x-oxide-budget-warning: exceeded` is sent when any budget covering the request is used up and set to warn. The old text said "your key's budget" (`ledger.rs:475-485`).
4. **404 code corrected.** The code is `model_not_found`, not "model not found" (test `gateway.rs:1251`).
5. **`retry-after` value stated.** Pre-auth limits use a fixed 60-second window, so `retry-after` is `60` (`rate_limit.rs`, `admission.rs:194`). This answers the former open question.
6. **Open questions reduced.** Three OPEN comments were replaced by two that the sources cannot answer (below).

Everything else on the page matched the code: env var names and defaults (120, 60, 5000, `0` disables), the `invalid_api_key` and `insufficient_scope` responses, the `/models?type=` allowed list (matches `MODEL_TYPES` in Omniference 0.15.2), `missing_required_parameter`, `invalid_type`, the preset key forms and their listing rules, the response headers and where they are attached, the rate-limit error codes, the 503 and 500 codes, token refund on non-success, interrupted-stream logging, and the fallback rules.

## Open questions

- What error type and code does a Guardrails block (403, `x-oxide-guard: blocked`) return in the body? The source only sets the header.
- What error type does the 404 `model_not_found` response carry? The source calls Omniference's default handler, and I did not trace it.

## Not verified

- The "Good to know" line that upstream errors are "logged without cost". I did not trace the cost path.
- The `400` example `temperature: 99`. It is an illustration, not a checked fact.
- `stream_options.include_usage` and `data: [DONE]`. They exist in Omniference 0.15.2, but I did not trace them through this gateway.
