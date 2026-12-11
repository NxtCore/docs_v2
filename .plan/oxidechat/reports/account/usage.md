# Fact-check: account/usage (EN)

Sources checked: `frontend/pages/settings/usage.vue`, `frontend/components/SidebarBudgetMeter.vue`, `frontend/components/AppSidebar.vue`, `frontend/components/settings/AnalyticsDashboard.vue`, `frontend/stores/budgetStore.ts`, `frontend/composables/useChatStream.ts`, `frontend/components/ModelPickerPopover.vue`, spec `e2e/tests/sidebar-budget.spec.ts`, glossary, inventory.

## Changes

1. **Usage page step**: the step now says to click **My Usage** (the tab label is `settings.analytics.my_usage`). The old text said "open the usage page" without a label.
2. **Date filter step**: removed "at the top right". The sources do not show the placement.
3. **Block/warn bullet**: replaced "requests are rejected until the budget resets or an administrator raises it. If it is set to only warn, requests continue." with the sourced fact: models blocked by a budget are marked **Budget reached** in the model picker (`settings.budgets.reached`). The server-side rejection and warn behaviour are not in the sources, so they moved to open questions.

## Confirmed without change

- Sidebar budget label **Budgets** (`settings.tabs.budgets`), amount text "{amount} left", pin/unpin labels (`sidebar.budget.pin`, `sidebar.budget.unpin`).
- Smallest remaining amount shown; bar shows the highest usage percentage; red at 90% or more.
- Pinned budget sits above the user name; hidden when the sidebar is collapsed to icons; choice kept in local storage.
- No budget means nothing is shown.
- **Settings** menu item (`settings.title`), page title and description, tabs **Overview**, **Trends**, **Explore**, own usage only (`is-admin="false"`).
- Budget refreshes after each chat reply (`fetchMyBudget` on stream done and arena done).
- Error on failed load: a toast with "Error" (`common.error`). The page text says "an error message appears", which matches.
- Link `/oxidechat/en/admin/budgets` and `/oxidechat/en/account/profile` exist in inventory.json.

## Open questions

- What exactly happens to chat requests when a budget blocks (rejected? until when: reset or admin change)? Server behaviour is not in the sources.
- What does a budget set to **warn** do? The option exists in the admin form; its effect is not in the sources.
- The German page (`de/account/usage`) was not checked; this report covers the English page only.
