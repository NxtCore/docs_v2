# Fact-check: self-hosting/backups (en)

Sources checked: `.env.example`, `docker-compose.yml`, `AGENTS.md` (migrations run on startup), `Dockerfile` (`OXIDECHAT_DATA_DIR=/app/data`, `master.key`), `README.md` (`master.key` path), `src/main.rs` (migration run and 30 s timeout), `inventory.json` (link slugs). `specs` and `permissions` are empty for this page; there are no UI labels to check against the glossary.

## Changes

1. `oxidechat/en/self-hosting/backups.mdx`, Warning under "The encryption key": reworded "Back up the key together with the database, and store it separately from the dump" to "Back up the key too, and keep it apart from the database dump". The old wording said to back up the key together with the database and also separately from it.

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
- Dump and restore commands use `POSTGRES_USER` and `POSTGRES_DB`, which the `postgres` service receives from `.env` (`docker-compose.yml`).
- Links `self-hosting/docker`, `self-hosting/configuration` and the `#restore-the-database` anchor exist (`inventory.json`; anchor is on this page).
- No internal code names on the page.
- Rollback claim: "migrations are not undone" rests on the page notes; I did not confirm it in code (I did not check `migrations/` for reversible migrations), so treat it as unverified by code.

## Open questions

- The existing OPEN comment stays: the sources do not say whether the database backup should be taken with OxideChat stopped or running, or whether `pg_dump` needs extra options for pgvector data.
- The request asked to answer "pin a version and roll back by setting the previous version" as open questions. Both are already documented on the page and supported by `.env.example` and `docker-compose.yml`, so they are not listed as open here.
