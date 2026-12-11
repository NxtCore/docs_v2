# Fact-check: admin/teams (en)

## Changes

1. **Members step**: the label **Members** is now bold, and the body no longer repeats the step title.
2. **Models step**: "open **Models**" is now "open the **Models** tab" (label bold, tab named).
3. **Assignment picker**: "click the add button" is now "click **Assign**" (glossary `assignments.add`).
4. **Assignment picker**: "click remove" is now "click **Remove**" (glossary `assignments.remove`).
5. **Upstream providers save rule**: "If an upstream providers list is left empty, the save is rejected" is now "If a provider in the list has no upstream providers selected, the save is rejected." This matches `emptyAllowlistError` in `frontend/utils/providerRouting.ts`, which runs as the team's `validate`.
6. **Good to know**: added a bullet that gateway access per team is turned on or off on the Gateway controls page (`/oxidechat/en/gateway/admin-controls`). Source: glossary `developer.admin.teams.access*`, `frontend/pages/developer/gateway-admin.vue` tab "teams". The old OPEN about the gateway switch is resolved and removed.
7. **OPEN (team admin)**: reworded. The preset glossary text says team admins can edit shared presets, so the question now asks whether that is the only difference.

Checked and kept as written: all UI labels (against glossary), create/delete/confirm texts, the create-button rule, member and model pickers, "Allow all models" behaviour, the Default-team restrictions (name, members, delete), the 100-team and 100-user limits, the `team` query behaviour, unsaved-changes prompt, the selector "Off wins" rule (`EffectiveProviderRouting::combine`), the empty-list validation, and the permission names and descriptions. Assignment-picker rows for inherited and owner (spec `assignments.spec.ts`, glossary `assignments.inherited`, `assignments.owner_badge`) and the "Sharing" tab (`presets.editor.tabs.sharing`) also check out.

## Open questions

Left as `{/* OPEN: */}` comments at the end of the page:

1. What can a Team admin do that a Member cannot? The Teams page only shows the role dropdown. Preset glossary text says team admins can edit shared presets; is that the only difference?
2. Does a team's Default model apply when a person is in several teams? (Carried over from the previous version.)
3. Does a team with no upstream providers listed for a provider restrict that provider? The backend (`EffectiveProviderRouting::combine`) skips such teams, so "only gets the providers that all of their teams allow" may read too strictly.

## Not verified in the sources

- The assignment picker (the "Assign" flow, row text, and "nothing is saved when you pick") lives in components that are not in this page's `sources`. The e2e spec `assignments.spec.ts` supports the steps (pick, save, remove, role, owner and inherited rows), but it does not assert that nothing is saved before the save click. Kept as written; the picker component should be added to `sources` to confirm.
