# Fact-check: gateway/connect-clients (en)

Sources checked: `frontend/utils/developer.ts` (OxideChat). Labels checked against `.plan/oxidechat/glossary.tsv`. Links checked against `inventory.json`.

## Changes

No changes.

Verified against the sources:
- Base URLs and the route lists for `/openai/v1` and `/anthropic/v1` match `GATEWAY_ENDPOINTS`.
- `GET /models` on both base URLs matches the glossary label "Lists the models your key can call".
- The OpenAI base URL is `window.location.origin` + `/openai/v1` (`gatewayBaseUrl`). The page's placeholder host matches this.
- The curl, Python and JavaScript snippets match `gatewaySnippets`.
- The Codex-section route examples match `routesForType` (chat: `/chat/completions`, `/responses`; embedding: `/embeddings`; speech: `/audio/speech`).
- Claude Code: `ANTHROPIC_BASE_URL` without `/v1` and `ANTHROPIC_API_KEY` match glossary key `developer.endpoints.anthropic_hint`.
- **Developer** matches glossary `developer.title`.
- Link slugs `gateway/api-keys`, `gateway/chat-api`, `gateway/anthropic-api`, `gateway/gateway-models` all exist in `inventory.json`.
- No internal code names on the page.

## Open questions

1. Codex-specific setup (config file or environment variable names) is not in the sources. (Existing OPEN comment, kept.)
2. Can an admin configure a separate gateway host? `gatewayBaseUrl` only uses the browser origin, and the sources do not show server-side configuration. (Existing OPEN comment, kept.)
