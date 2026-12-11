# Fact-check: self-hosting/docker (en)

Sources checked: `docker-compose.yml`, `Dockerfile`, `README.md`, `.env.example` (OxideChat repo). No `specs` or `permissions` for this page.

## Changes

No changes to page content. Every claim I checked matches the sources: services, `env_file` and `POSTGRES_HOST`/`POSTGRES_PORT` override, volumes and mount paths, port binding `127.0.0.1:8080`, healthcheck timing, `restart: unless-stopped`, `start.sh` exit behaviour, non-root `USER app`, `MIMALLOC_PURGE_DELAY=0`, digest-pinned base images, and the links (all three slugs exist in `inventory.json`). No internal code names found.

Added one `{/* OPEN: … */}` comment (see below). The page text itself was not changed.

## Open questions

1. **Data directory mismatch (likely bug in `.env.example`).** `.env.example` line 17 sets `OXIDECHAT_DATA_DIR=./.data` as an active line. The Dockerfile sets `OXIDECHAT_DATA_DIR=/app/data`, but `env_file` values override image `ENV`. So with the default `.env`, the generated `master.key` goes to `/app/.data/master.key`, outside the `oxidechat-data` volume. The page's volume table and the Warning ("`/app/data/master.key`") assume the volume path. Needs a maintainer decision: change the example to `/app/data`, or document the current behaviour. Also check whether this is why the README warns about `/app/.data/master.key` for images older than 0.4.2.
2. **Raw URLs use `master`.** The README downloads from the `master` branch. This was already an OPEN comment on the page. Still unconfirmed.

Not verified from these sources: the 30-second migration timeout and "migrations run on start" are from `README.md` only, not from the code. The `/app/.data/master.key` history for images older than 0.4.2 is also from `README.md` only.
