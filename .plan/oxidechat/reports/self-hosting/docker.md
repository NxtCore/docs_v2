# Fact-check: self-hosting/docker

Sources checked: `docker-compose.yml`, `Dockerfile`, `README.md`, `.env.example`, `.github/workflows/docker-build.yml` (in /home/user/nxtcore/OxideChat). UI labels checked against `.plan/oxidechat/glossary.tsv`. Links checked against `.plan/oxidechat/inventory.json`.

## Changes

1. **Verify the image, first paragraph**: "Release images are built only from `v*` tags" → "Release images are built by GitHub Actions from `v*` tags". The workflow also runs on `workflow_dispatch` and pushes an image tagged `VERSION-TIMESTAMP`, so "only" was wrong.
2. **Related cards**: titles aligned with the target pages' titles in inventory.json: "Configuration" → "Environment variables", "Reverse proxy" → "Reverse proxy and TLS", "Backups" → "Backups and upgrades".

## Checked and confirmed (no change)

- Image name, `linux/amd64` and `linux/arm64`, port 8080 plain HTTP, PostgreSQL as separate container.
- Tag scheme: `vX.Y.Z` → `X.Y.Z`, pre-releases keep their tag, no `latest` tag.
- `.env` steps, `openssl rand -hex 32`, `OXIDECHAT_VERSION` required by Compose (`:?`).
- Compose services: restart policy, `depends_on` with service_healthy, `127.0.0.1:8080` only, volumes and their mount points.
- Healthcheck: 30 s interval, 60 s start period, `/api/v1/health`.
- Update steps and the 30 s migration/exit behaviour (README).
- 0.4.2 warning and `docker compose cp` command; downgrade warning.
- Verify steps: `imagetools inspect`, cosign identity regex and OIDC issuer match the workflow file `docker-build.yml` on `refs/tags/v`; provenance and SBOM are produced per platform.
- Labels: **Welcome to OxideChat** and **Create Admin Account** match `auth.setup.title` and `auth.setup.submit` in the glossary.
- Good-to-know bullets: Secure cookies, `TRUSTED_PROXIES` default, port 8080, restart on process exit (`start.sh` `wait -n`).
- No internal code names, no MDX pitfalls (placeholders only inside code).

## Open questions

- `.env.example` ships `OXIDECHAT_DATA_DIR=./.data` uncommented (already noted on the page). Should the example line be commented out or removed?
- The workflow also runs on `workflow_dispatch` and pushes a non-release image tagged `VERSION-TIMESTAMP`, which is signed but not under a `v*` tag identity, so the cosign command on the page rejects it. Should the page mention these images, and what should readers do with them?

Both questions are also in the page as `{/* OPEN: … */}` comments.
