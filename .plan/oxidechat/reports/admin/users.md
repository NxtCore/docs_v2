# Fact-check: admin/users (en)

Sources checked: `frontend/pages/settings/users/index.vue`, `frontend/pages/settings/users/[id].vue`, `src/routes/admin/users.rs`, `frontend/components/settings/users/{ProfileTab,RolesTab,TeamsTab,KeysTab}.vue`, `src/types/user/{overview,sessions,assignments,patch}.rs`, `src/types/roles/patch.rs`, `src/routes/admin/mod.rs`, `src/types/permissions/mod.rs`, `e2e/tests/user-page.spec.ts`. Labels checked against `glossary.tsv` (en column).

## Changes

1. **Reset Password was wrong.** The page said existing sessions stay active. `User::set_password` deletes all sessions, so the page now says the user is signed out everywhere.
2. **Sign-out button label.** Changed **Sign out** to **Sign Out** (glossary `settings.sessions.sign_out`). Removed the matching OPEN comment.
3. **Permissions table.** Replaced bare codes with the display names from the glossary, keeping the code in backticks.
4. **Analytics button.** The "needs `admin.analytics.view`" claim only applies on the user's page. The list's chart button has no permission check, so the text now says so.
5. **List buttons.** "The button at the end of each row" was inaccurate. The chart button opens analytics; the trash button deletes.
6. **Teams.** Added that adding or removing teams also needs **View teams** (`admin.teams.view`); the picker is disabled without it.
7. **Delete.** Added the lockout rule: a user cannot be deleted if nobody could manage roles afterwards (`User::delete` / `check_managers_kept`).

## Open questions

1. The password dialog hint (glossary `settings.user_detail.password_hint`) says "Sessions that are already signed in stay active", but the server ends them. The page follows the server. Confirm whether the hint text should change. (Also in the page as an OPEN comment.)
2. Do users provisioned by SCIM get any marker or restriction on the Users page, such as read-only email or username? The sources only show SCIM-managed teams. (Also in the page as an OPEN comment.)
3. The list shows the raw `auth_method` value (for example `local`) in the row, not the **Email and password** label used on the profile tab. The page only says "sign-in method", so I did not change it. Confirm whether the raw value is intended.
