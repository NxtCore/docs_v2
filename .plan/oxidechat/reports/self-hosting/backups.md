# Fact-check: self-hosting/backups (en)

Sources checked: `.env.example`, `docker-compose.yml`, `AGENTS.md` (migrations run on startup), `Dockerfile` (`OXIDECHAT_DATA_DIR=/app/data`, `master.key`), `README.md` (`master.key` path), `src/main.rs` (migration run and 30 s timeout), `inventory.json` (link slugs). `specs` and `permissions` are empty for this page; there are no UI labels to check against the glossary.

## Changes

- Cover database, encryption key, uploads and separate backups of external knowledge stores.
- Link to the Docker key recovery instructions before the update.
- Keep the dump and rollback instructions. Restore into an unused database, stop on errors and point `POSTGRES_DB` at the restored database. The original database remains available for comparison.
- A rollback needs the previous image version and the backup taken before the migration, as described in the application README.

## Verified, no change needed

- Volumes and mount points: `postgres-data` at `/var/lib/postgresql/data`, `oxidechat-data` at `/app/data`, `oxidechat-uploads` at `/app/uploads` (`docker-compose.yml`).
- `IMAGE_STORAGE_TYPE` defaults to `database`; `file` uses the uploads volume (`.env.example`).
- `ENCRYPTION_KEY` is 64 hex characters; `openssl rand -hex 32`; without it, the key is written to `master.key` in `OXIDECHAT_DATA_DIR` (`.env.example`, `Dockerfile`, `README.md`).
- `OXIDECHAT_DATA_DIR` overrides the image default `/app/data`; the warning about keys outside the volume matches `.env.example`.
- No `latest` tag; pin with `1.2.3@sha256:<digest>` (`.env.example`).
- `OXIDECHAT_VERSION` is required: Compose uses `${OXIDECHAT_VERSION:?…}`.
- The `oxidechat` service waits for PostgreSQL health (`depends_on: condition: service_healthy`).
- Migrations run on startup (`AGENTS.md`); the 30 s timeout and exit on failure or timeout (`src/main.rs`, lines 75–83).
- The `.env` file holds `OXIDECHAT_VERSION`, the database password and other settings (`.env.example`).
- The dump uses `POSTGRES_USER` and `POSTGRES_DB` from Compose. The restore example uses the same user and a new database named `oxidechat_restored`.
- Links `self-hosting/docker`, `self-hosting/configuration` and the `#restore-the-database` anchor exist (`inventory.json`; anchor is on this page).
- No internal code names on the page.

## Open questions

- Confirm the recommended downtime and any extra steps for external knowledge stores or pgvector. The example covers a single PostgreSQL database.
