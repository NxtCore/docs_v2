# Fact-check: self-hosting/configuration (EN)

Sources checked: `.env.example`, `src/main.rs`, `src/config.rs`, plus the code that reads each variable (`src/middleware.rs`, `src/utils/encryption.rs`, `src/utils/rate_limit.rs`, `src/utils/outbound.rs`, `src/utils/auth.rs`, `src/types/gateway/cache.rs`, `src/types/images/service.rs`, `src/types/rag/repository.rs`, `src/routes/mod.rs`, `src/types/gateway/admission.rs`), `Dockerfile`, `docker-compose.yml`, `nginx.conf`.

## Changes

1. **POSTGRES_HOST**: noted that `docker-compose.yml` sets it to `postgres`, so the `.env` value does not apply under Compose.
2. **GATEWAY_CACHE_TTL_MS**: moved out of the "Rate limits" table (it is a cache TTL in milliseconds, not a limit) into its own "Gateway cache" section. Added that a non-integer value falls back to the default.
3. **Body size**: replaced "Requests larger than 8 MiB are refused." It is wrong for some routes. Changed to: most requests are limited to 8 MiB; file uploads accept 25 MiB; the gateway's Anthropic Messages endpoint accepts 32 MiB.
4. **Links**: added a link to Reverse proxy (`/oxidechat/en/self-hosting/reverse-proxy`) after the proxy variables and a link to Docker (`/oxidechat/en/self-hosting/docker`) in "Good to know". Both slugs are in `inventory.json`.

## Verified, no change

- All 22 variables are in a table: the names from `.env.example`, the `Dockerfile` `ENV` lines (`OXIDECHAT_DATA_DIR`, `MIMALLOC_PURGE_DELAY`), and every `env::var` read in `src/` (including `RAG_PGVECTOR_URL`, via `ENV_PGVECTOR_URL`). `coverage.mjs --env` could not be run in this session (shell tool unavailable), so this list is from manual extraction. Re-run it to confirm.
- Defaults for the Postgres, `DB_MAX_CONNECTIONS`, `HOST`, `PORT`, `BASE_URL`, rate limits, `IMAGE_STORAGE_TYPE`, `OIDC_ALLOW_PRIVATE_HOSTS`, `ENCRYPTION_KEY` (64 hex, invalid value exits), `master.key`, and `TRUSTED_PROXIES` behaviour.
- Cookie `Secure` depends on the `http://` prefix of `BASE_URL` (case-insensitive). Unset `BASE_URL` also gives `Secure`, which the page does not mention but does not contradict.
- The 30-second migration timeout, and the `.env` read from the working directory.
- Google Cloud credentials: attached service account or `GOOGLE_APPLICATION_CREDENTIALS`, as the provider hint in the migrations says.
- Outbound guard covers `OIDC_ALLOW_PRIVATE_HOSTS` for knowledge connections (`src/types/rag/store.rs`).

## Open questions

1. `RUST_LOG`: `.env.example` says the default is `info,omniference=debug`, but its sample line is `RUST_LOG=info`, and `src/main.rs` falls back to `info`. The table still shows the `.env.example` value. Which default is correct?
2. Knowledge document uploads: the route uses `MAX_UPLOAD_BYTES`, but I did not confirm its value, so the page does not state a limit for them.

Changes: 4. Open questions: 2.
