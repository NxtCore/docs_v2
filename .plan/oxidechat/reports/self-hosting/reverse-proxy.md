# Fact-check: self-hosting/reverse-proxy (en)

Sources checked: `nginx.conf`, `Dockerfile`, `.env.example` (OxideChat repo). Specs: none. Glossary: no UI labels on the page. Related slugs (`self-hosting/docker`, `self-hosting/configuration`, `gateway/connect-clients`, `self-hosting/backups`) all exist in inventory.json.

## Changes

1. Intro: `BASE_URL` is used for OAuth redirects, not "sign-in redirects" (`.env.example`).
2. Forward table: added "Send all other paths to the web app" (nginx `location /` → frontend).
3. Removed "If `/api`, `/openai` or `/anthropic` is not forwarded, the Playground gets a 404 from the web app." No listed source shows it. Raised as an open question.
4. Body size: noted that the built-in nginx also allows 32 MiB on `/openai` (the regex location covers both paths).
5. `TRUST_PROXY`: the Docker image sets `TRUST_PROXY=true` and `HOST`/`PORT` itself (Dockerfile start script), so Docker users do not set them. The old text implied the operator sets `TRUST_PROXY=true`.
6. CSP: removed "This is what allows the browser to reach MCP servers ... on your local network". The CSP only allows `localhost`, `127.0.0.1`, `*.localhost`, `*.local`; the LAN claim was not in the sources.
7. Rate limits: removed "The limits for sign-in and the Gateway can be set with `AUTH_RATE_LIMIT_PER_MINUTE` and `GATEWAY_PRE_AUTH_IP_LIMIT_PER_MINUTE`". nginx hard-codes 20 r/m and 120 r/m, so the claim is unconfirmed. Covered by the open question below.

## Open questions

1. nginx.conf hard-codes the 20/120 per-minute limits, while `.env.example` says `AUTH_RATE_LIMIT_PER_MINUTE` and `GATEWAY_PRE_AUTH_IP_LIMIT_PER_MINUTE` are applied in the backend too. Do the two layers stack? Can the env vars change the effective limit at all?
2. Is the Playground 404 (when `/api`, `/openai` or `/anthropic` is not forwarded) correct? It is not in any listed source, so it was removed.

(The German page, `oxidechat/de/self-hosting/reverse-proxy.mdx`, was not checked or edited. Its changes need to mirror items 1–7.)
