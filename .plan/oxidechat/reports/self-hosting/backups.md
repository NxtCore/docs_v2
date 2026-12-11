# Fact-check: self-hosting/backups (EN)

## Changes

1. **Database backup section**: the text said to replace the user and database with `POSTGRES_USER` and `POSTGRES_DB`, but the `pg_dump` command hardcodes `-U postgres -d oxidechat`. The text now states the values used in the command and says to substitute them only if you changed the `.env` values.

## Checked and confirmed

- `ENCRYPTION_KEY` (64 hex characters), `master.key` in `OXIDECHAT_DATA_DIR`: `.env.example`, `src/utils/encryption.rs`.
- `OXIDECHAT_DATA_DIR` default `./.data` without Docker: `src/utils/encryption.rs` (`DEFAULT_DATA_DIR`).
- `/app/data`, `/app/uploads` mounts and the `pgvector/pgvector:pg16` image: `docker-compose.yml`, `Dockerfile`.
- `IMAGE_STORAGE_TYPE` default `database`, file path `/app/uploads/images`: `.env.example`.
- Migrations run on every start, 30-second timeout, exit on failure, log line `[DATABASE] Migrations completed`: `src/main.rs`.
- Key loss makes provider API keys and OAuth secrets unreadable: `.env.example`, `Dockerfile`.
- Links `self-hosting/docker` and `self-hosting/configuration` exist in `inventory.json`.
- No UI labels, permissions or component misuse on this page.

## Open questions

- Does an older image refuse to start against a database that already has newer migrations applied? The page only says migrations are not undone. (Left in the page as an `OPEN` comment.)
- Already open from the previous version: the compose file uses `latest`. Is there a documented way to pin or roll back a version, and do any releases need manual steps?
- Already open from the previous version: are knowledge connections (external Qdrant or pgvector) and their data covered by the database backup?
