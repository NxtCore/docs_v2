# Fact-check: self-hosting/docker (en)

Sources checked: `docker-compose.yml`, `Dockerfile`, `README.md`, `.env.example`, `.github/workflows/docker-build.yml`, plus `nginx.conf`, `src/main.rs` and the initial migration for UI labels.

## Changes

1. **Request-body cap.** `nginx.conf` allows 32 MB on `/openai/` and `/anthropic/`, not only 25 MB. Added the exception.
2. **Who builds release images.** The page said release images are built "only from `v*` tags". `docker-build.yml` also runs on `workflow_dispatch`, and that run pushes an image. Reworded to name the workflow.
3. **Manual runs.** Added that a manual run publishes a `VERSION-TIMESTAMP` tag and also moves `latest`, and that the verify command rejects its signature (the identity regex requires `refs/tags/v`).
4. **Start script settings.** `HOST`, `PORT` and `TRUST_PROXY` are set by `start.sh`, not as image `ENV`. Reworded to say so. The advice to leave them out of `.env` is unchanged.
5. **Removed: downgrade sentence.** "Downgrading after a migration is not supported" has no source. Removed; see open questions.
6. **Removed: 0.4.2 Note.** The note about images older than 0.4.2 keeping the key at `/app/.data/master.key` has no source. Removed; see open questions.
7. **Removed: resolved OPEN.** The 30-second migration timeout is confirmed by `src/main.rs` (`Duration::from_secs(30)`, exit 1 on failure). Removed the question.

Checked and correct, no change: volumes and their paths, the Compose `ports` binding to `127.0.0.1:8080`, `restart: unless-stopped` on both services, the Postgres health gate, the `pgvector/pgvector:pg16` image, the health check (30 s interval, 60 s start period), the non-root user, the `start.sh` process supervision, the TRUSTED_PROXIES handling and its invalid-entry log line, the cosign command and identity regex, the digest lookup, the SBOM and provenance per platform, the `latest` and pre-release tag rules, the `ENCRYPTION_KEY` guidance, the `IMAGE_STORAGE_TYPE` paths, the `MIMALLOC_PURGE_DELAY` note, the "Welcome to OxideChat" and "Create Admin Account" labels (glossary `auth.setup.title` and `auth.setup.submit`), and the first-account-is-admin claim (`auth.setup.one_time_tip`).

## Open questions

1. `.env.example` sets `OXIDECHAT_DATA_DIR=./.data` uncommented. Compose `env_file` values usually override image `ENV`, so a copied `.env` may move `master.key` out of the `oxidechat-data` volume. This was already an OPEN comment on the page and is still open. It affects the Warning about the encryption key and the volume table.
2. Is "Downgrading after a migration is not supported: restore the backup" the project's policy? No source says so.
3. Images older than 0.4.2 kept the key at `/app/.data/master.key`. Which version and path are correct, and should the `docker compose cp` steps be documented?
4. The `docker buildx imagetools inspect ... --format '{{ json .Provenance }}'` and `.SBOM` commands are not used in the repo; the workflow uses `--raw`. Confirm they print the attestations with current buildx.
