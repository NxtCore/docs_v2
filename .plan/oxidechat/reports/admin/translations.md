# Fact-check: admin/translations (EN)

Sources checked: `frontend/pages/settings/translations.vue`, `src/routes/admin/i18n.rs`, `src/i18n.rs`, `frontend/pages/settings.vue` (nav), `frontend/pages/settings/admin-config.vue`, `frontend/pages/settings/appearance.vue`, glossary labels (`settings.translations.*`, `common.save`, `common.cancel`, `settings.appearance.language_default`, `settings.tabs.admin_config`).

## Changes

1. **Default language and user language**: added the missing navigation. Admins set the installation default under **Configuration** → **General** → **Language** (`admin-config.vue`, the Language row is on the General tab). Users choose their own language under **Appearance** (`appearance.vue`). Linked to `/oxidechat/en/account/profile` and the text names the Configuration page.
2. **Good to know, pagination**: "The list loads in pages of 100 rows" → "The list shows 100 rows at a time." The page loads all rows in one request and slices them client-side (`translations.vue`, `visible`/`PAGE_SIZE`).
3. **Good to know, errors**: "with a reason" → "and the reason if the server gives one." The UI passes an empty fallback, so no reason is shown when the error has no message.
4. **OPEN comments resolved**: removed two of the three. The installation default location is answered by change 1. "Settings → Translations" is confirmed: the nav entry label is **Translations** (`settings.tabs.translations`) and matches the page title.

## Checked and correct (no change)

- Permission names and display names (`admin.i18n.view`, `admin.i18n.edit`; "View translations", "Edit translations").
- Edit-disabled behaviour without edit permission (row button is disabled).
- Labels: **Edited only**, **Edited** badge, **Search keys and text...**, **No translations found**, **Show more**, **Edit translation**, **Save**, "Keep placeholders in curly braces…", **Translation saved**, **Could not load translations**, **Could not save the translation**.
- Save disabled while the trimmed text is empty; search matches key and value, case-insensitive; changing search/language/Edited only resets to 100 rows.
- A missing key shows the key (`I18n::translate`).
- Audit log entries on update and delete (`TranslationUpdated`, `TranslationDeleted`).
- Only `en` and `de` exist.

## Open questions

- The UI has no delete or reset button, but the API exposes `DELETE /api/v1/admin/i18n/translations/:id`. Kept as an OPEN comment on the page: should the page document how to reset an edited text?

## Not done

- `oxidechat/de/admin/translations.mdx` does not exist in the repo (only `en` pages are present), so no German page was checked or edited.
