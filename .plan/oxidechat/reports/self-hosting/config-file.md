# Fact-check: self-hosting/config-file (EN, DE)

Sources checked: `src/types/config_file/`, `src/types/providers/requests.rs`, `src/jobs.rs`, `docker-compose.yml`, `Dockerfile`, `docs/agents/config-file.md`, the output of `oxidechat config schema`, and the translations in `migrations/20270101120000_add_config_file_entries.sql`.

## Verified

- Every complete YAML example in both languages passes `oxidechat config validate` without warnings (secrets filled with test values).
- The sample message of the check is the real output for that mistake.
- Field names, ranges and required fields match the schema.
- The labels **Configuration file** / **Konfigurationsdatei** come from the app's translations. They are not in `glossary.tsv`, because `glossary.mjs` reads only the initial migration.

## Open questions

No open questions.
