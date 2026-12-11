# Fact-check: gateway/media-api (en)

Sources checked: `src/routes/gateway/media.rs`, `src/routes/mod.rs`, `src/main.rs`, `src/types/gateway_models/media.rs`, `frontend/pages/developer/models.vue`, `e2e/tests/gateway-media.spec.ts`, glossary.

## Changes

1. **Endpoint table, `/audio/translations`**: "Speech to English text" → "Translate speech into text". The sources do not show that the output is English.
2. **Good to know, type filter**: replaced the fixed list of seven type names with the actual behaviour. The filter (`frontend/pages/developer/models.vue`) lists the types of the models shown there, plus **All types**. The old list was not what the code offers.
3. **Good to know, protocols**: replaced "only uses a model for a route if its provider has the matching protocol enabled" with the behaviour in `gateway_models/media.rs` (`serves()`): a target whose provider lacks the protocol is skipped and the next target is tried. The old protocol list was dropped.
4. **OPEN comments**: removed the question about the 8 MB limit. Confirmed: `main.rs:120` sets the 8 MB default for the whole app, and `routes/mod.rs:35` sets 25 MB for `/images/edits`, `/audio/transcriptions` and `/audio/translations`.
5. **OPEN comments**: removed the internal file name `media.rs` from the fallback question. Added an open question on the `/audio/translations` target language (see below).

## Verified, no change

- Endpoint list, POST methods, `GET /openai/v1/models` and `?type=` filter with `invalid_type` (routes/mod.rs, spec).
- Missing `model` → 400 `missing_required_parameter` (media.rs `admit`).
- Response fields: `data`, `results`, `answers`/`probability`, `b64_json`, `text`, `audio/mpeg` (spec).
- `x-request-id` and `x-oxide-model` headers; log types `gateway.*` (spec).
- Billing units per model type (spec pricing).
- Fallback in target order; the log records the gateway model and the served model (spec).
- Only chat models have a try link (`models.vue`, spec). Developer → Endpoints / Models paths and labels (glossary).
- Body limits: 25 MB for upload routes, 8 MB for the rest.

## Open questions

- Which requests count as failed for fallback (HTTP status, timeout, empty answer)? The media handler delegates this to code outside the sources.
- Exact request and response fields for `/systemone` and `/decisions` beyond the e2e example.
- Does `/audio/translations` always return English text, or does it accept a target language? The sources show only the file and model fields.
