# Fact-check: admin/model-pricing (en)

Sources checked: `src/types/models/pricing.rs`, `src/routes/admin/models.rs`, `src/types/permissions/mod.rs`, `src/types/budgets/ledger.rs`, `frontend/components/settings/models/PricingEditor.vue`, `frontend/components/pricing/SpecialRates.vue`, `frontend/utils/pricing.ts`, `e2e/tests/model-pricing.spec.ts`. Labels checked against `glossary.tsv`.

## Changes

1. **Intro**: "Every model has a catalog price that OxideChat knows from its provider" contradicted the page itself (catalog prices can be missing) and the source for "from its provider" was not found. Now: "A model can have a catalog price that OxideChat knows."
2. **Who can use it**: added. Viewing prices needs **View AI providers and models** (`admin.providers.view`); changing them needs **Configure AI providers and models** (`admin.providers.edit`). Source: `admin/models.rs` (`get_model_pricing` / `put_model_pricing` / `delete_model_pricing`), display names from the glossary.
3. **Good to know, overlap rule**: "Windows with dates overlap only while their dates meet" was unclear and the overlap rule was stated too broadly. The validator (`validate_windows`) skips factor windows, skips pairs where one has dates and the other does not, and skips dated pairs whose date ranges do not meet. Rewritten to state those three exceptions.
4. **OPEN comments resolved and removed**:
   - Permission question: answered by change 2.
   - "Customize" label: both context tiers and service tiers use the same label **Customize** (`pricing.customize`).
   - "Use catalog price" visibility: shown only when an override exists (`pricing-remove-override` is `v-if="override_pricing != null"`).

Verified without changes: all UI labels (**Base rates**, **Context tiers**, **Service tiers**, **Time windows**, **Add tier**, **Add service tier**, **Add time window**, **Tier name**, **From input tokens**, **Base rate**, **Every day**, **Start**, **End**, **Timezone**, **How the window prices**, **Fixed price**, **Factor**, **Valid from**, **Valid until**, **Special rates**, **Catalog price**, **Billed price**, **Save**, **Providers**, **Settings → Models**, **Developer → Models**); rate table meanings; tier and service tier rules (whole numbers above zero, no duplicate thresholds, name rules, lowercase normalization); window rules (`HH:MM`, end exclusive, wrap past midnight, equal times = whole day, default UTC, fixed price vs factor exclusive); date rules (from inclusive, until exclusive, until after from); factor stacking; summary range and special-rate tooltip; dash for unknown price (`formatRange` in `utils/pricing.ts`); budget reservations use the model price (`budgets/ledger.rs`); "Customize" / "Use catalog price" behaviour as above.

No internal code names found on the page. Links (`admin/models`, `admin/providers`, `admin/budgets`) exist in `inventory.json`.

## Open questions

1. Time windows have a `modalities` field (`TEXT`, `AUDIO`, `IMAGE`) that limits a factor to some modalities. The editor has no control for it and the e2e spec does not use it. Should the page mention it, or leave it to the API docs? (Kept as `{/* OPEN */}` at the end of the page.)
