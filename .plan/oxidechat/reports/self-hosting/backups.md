# Fact-check: self-hosting/backups (EN)

Sources checked: `.env.example`, `docker-compose.yml`, `README.md`, `Dockerfile`, `src/main.rs` (migration timeout), `src/utils/encryption.rs` (key file), `AGENTS.md`. Specs: none. Permissions and UI labels: none on this page. Links `self-hosting/docker` and `self-hosting/configuration` exist in `inventory.json`.

## Changes

1. **Database row**: "Holds all your OxideChat data" overstated it. Knowledge stores you connect yourself are not in this database. Now reads "except any external knowledge store you connect (see below)".
2. **Data directory**: the page said the Docker image stores the key in `/app/data`. `.env.example` sets `OXIDECHAT_DATA_DIR=./.data` uncommented, and `docker-compose.yml` loads `.env` through `env_file`, so that value overrides the image's `/app/data` (`Dockerfile` line 119). The key then lands outside the `oxidechat-data` volume. Added a sentence telling the reader to delete that line or set it to `/app/data`.
3. **0.4.2 bullet removed**: "Images older than 0.4.2 kept the key at `/app/.data/master.key`" comes only from `README.md`. The code confirms the default data directory `.data` (`src/utils/encryption.rs:25`), but nothing in the repo shows the version boundary or the `docker compose cp` steps. Removed per the style rule and kept as an OPEN comment.

## Checked and confirmed

- `ENCRYPTION_KEY` (64 hex characters, `openssl rand -hex 32`) and the `master.key` fallback in `OXIDECHAT_DATA_DIR`: `.env.example`, `src/utils/encryption.rs` (`create_key_file`, mode 0600).
- Volumes `oxidechat-data` (`/app/data`), `oxidechat-uploads` (`/app/uploads`), `postgres-data`: `docker-compose.yml`.
- `IMAGE_STORAGE_TYPE` defaults to `database`; file storage applies only when it is `file`: `.env.example`.
- Migrations run on start; failure or a 30-second timeout exits the process with status 1: `src/main.rs:75-85`.
- Losing the key makes stored provider API keys and OAuth secrets unreadable: `README.md`, `.env.example`.
- Upgrade steps (set `OXIDECHAT_VERSION`, `docker compose pull`, `docker compose up -d`) and the `X.Y.Z@sha256:<digest>` form: `README.md`, `.env.example`, `docker-compose.yml`.
- "Downgrading after a migration is not supported" is stated only in `README.md`. The code has no down-migrations (`migrations/` holds only up-migration `.sql` files). Kept, since the README is a listed source.

## Open questions

- Which releases kept the generated key at `/app/.data/master.key` inside the container, and should the copy-out steps be documented again? (OPEN comment on the page.)
- Does the default managed pgvector knowledge connection (`RAG_PGVECTOR_URL`) store its data in the `postgres-data` database, and are external Qdrant or pgvector stores covered by any backup step? (OPEN comment on the page.)
- Source-side, not changed here: `.env.example` line 21 still ships `OXIDECHAT_DATA_DIR=./.data` uncommented. `docs_v2/oxidechat/en/self-hosting/docker.mdx` already has an OPEN comment about this. The backups page now tells readers to fix the line.
- `oxidechat/en/self-hosting/docker.mdx` still carries the "Images older than 0.4.2" Warning. The same version question applies there. I did not edit that page.

The previous version of this report listed questions about a `pg_dump` command, a `latest` tag and an older image refusing to start against newer migrations. None of those appear on the current page, so they are dropped here.
