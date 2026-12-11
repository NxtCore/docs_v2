# Fact-check: self-hosting/configuration (en)

Sources checked: `.env.example`, `src/main.rs`, `src/config.rs`, plus the code behind each variable (`utils/encryption.rs`, `utils/auth.rs`, `utils/outbound.rs`, `utils/rate_limit.rs`, `types/gateway/cache.rs`, `types/images/service.rs`, `utils/images.rs`, `middleware.rs`, `types/rag/*`, `utils/extract.rs`, `routes/*`), `Dockerfile`, `docker-compose.yml`, `nginx.conf`.

## Changes

1. **`OXIDECHAT_DATA_DIR` default**: the binary's default is `.data` when the variable is unset. `./.data` is the `.env.example` value. Now shows both.
2. **`OIDC_ALLOW_PRIVATE_HOSTS` row**: the code also refuses loopback addresses unless this is `true`. Added "or loopback" and replaced "on a private network" with "that point to a private or loopback address".
3. **Good to know, body limit**: "Request bodies are limited to 8 MiB" was wrong. Most API routes use 8 MiB, but file and knowledge uploads allow 25 MiB, and gateway requests allow 32 MiB (`utils/extract.rs`, `routes/mod.rs`). The Docker nginx also sets 25 MiB globally and 32 MiB for `/openai/` and `/anthropic/`.
4. **Related card**: `/oxidechat/en/admin/overview` is not in `inventory.json`. Changed to `/oxidechat/en/admin/configuration` (in inventory) and retitled the card to match.
5. **Removed three resolved OPEN comments**:
   - Default log filter: `main.rs` falls back to `info`, which matches the page. The `info,omniference=debug` text in `.env.example` is only a comment and does not match the code.
   - Related slug: fixed as in item 4.
   - Body limit: answered by item 3.

## Verified without change

- Every variable in `coverage.mjs --env` is in the table (23 names, including `MIMALLOC_PURGE_DELAY` from the Dockerfile and `RAG_PGVECTOR_URL` from its const).
- Defaults for all `POSTGRES_*`, `DB_MAX_CONNECTIONS`, `HOST`, `PORT`, `BASE_URL` cookie behaviour, `ENCRYPTION_KEY` (64 hex characters, `master.key` fallback), `IMAGE_STORAGE_*`, `GATEWAY_CACHE_TTL_MS` (5000, 0 disables), the three rate limits (20 / 120 / 60, and 0 disables), `TRUST_PROXY`, `TRUSTED_PROXIES` (Docker-only, invalid entries ignored), `RUST_LOG` (info), `MIMALLOC_PURGE_DELAY` (0 in image), the 30-second migration timeout, and the `.env` read at startup.
- The Docker image listens on 8080 and sets `TRUST_PROXY=true` itself.
- `RAG_PGVECTOR_URL` needs pgvector 0.8 or newer.
- Warning about the lost key is correct.
- No internal code names in the page. The only non-product words are env vars, file names (`master.key`) and paths.

## Open questions

No open questions.

Note for the maintainer, outside this page: `.env.example` line 24 says the default log filter is `info,omniference=debug`, which contradicts `main.rs`. That comment is in the app repo, so the fix belongs there.
