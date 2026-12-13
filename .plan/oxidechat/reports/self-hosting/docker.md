# Fact-check: self-hosting/docker (en)

Sources checked: `docker-compose.yml`, `Dockerfile`, `README.md`, `.env.example`, `.github/workflows/docker-build.yml`, `src/main.rs` (migration timeout), `src/routes/public/mod.rs` (health route), `src/utils/encryption.rs` (key format and `master.key`).

## Changes

- Preserved the release verification commands and version pinning instructions. The release tag check applies to releases built from Git tags.
- Kept the first administrator labels from the glossary and the proxy guidance.
- Moved the key recovery warning ahead of the update steps. The current `.env.example` comments out `OXIDECHAT_DATA_DIR`. Existing installations can still have an override.

## Verified, no change needed

- Platforms `linux/amd64` and `linux/arm64`; port 8080; `ghcr.io/nxtcore/oxidechat` image name.
- Tag rule: `vX.Y.Z` gives `X.Y.Z`, pre-releases keep their own tag, no `latest` (`docker-build.yml`).
- `OXIDECHAT_VERSION` is required (`${OXIDECHAT_VERSION:?…}` in Compose).
- `ENCRYPTION_KEY` is 64 hex characters; `master.key` content is hex that the same decoder accepts.
- The `pgvector/pgvector:pg16` image; the `oxidechat` service waits for PostgreSQL health; `restart: unless-stopped`; `127.0.0.1:8080`.
- Volume table: mount points and contents match the Compose file and Dockerfile.
- The `master.key` warning (images older than 0.4.2, `OXIDECHAT_DATA_DIR=./.data`), which matches the README.
- Migration timeout of 30 seconds and exit on failure (`src/main.rs`).
- Health check at `/api/v1/health`, 30 s interval, 60 s start period (Dockerfile; route in `src/routes/public/mod.rs`).
- Container exits when a process stops (`start.sh`, `wait -n`).
- The `OXIDECHAT_DATA_DIR=/app/data` image default.
- Compose sets `POSTGRES_HOST` and `POSTGRES_PORT` itself, which overrides the `.env` value.
- The cosign command and the `--certificate-identity-regexp` match `docker-build.yml` (`.github/workflows/docker-build.yml` at `refs/tags/v`) and the README.
- The provenance and SBOM commands match the README; the workflow attaches SLSA provenance and SBOM.
- Internal names: none on the page. Links `configuration`, `reverse-proxy`, `backups` exist in `inventory.json`.

## Open questions

1. The release workflow also runs on manual dispatch and pushes an image under a non-release tag (`VERSION-TIMESTAMP`). Should the page say that such images exist? The cosign command rejects them because it requires a `v*` tag.
