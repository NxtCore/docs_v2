# OxideChat docs: style guide

Every page is read by someone who has never seen the code. They want to get one thing done.

## Readers

- **user**: uses chat in the browser. No technical words.
- **admin**: runs OxideChat for an organisation through the settings pages. Knows what an LLM provider and an API key are.
- **developer**: calls the API. Code, endpoints and headers are welcome.
- **self-hoster**: installs and runs the server. Shell commands, env vars and Docker are welcome.

Write for the page's `audience` from inventory.json.

## Never

- No internal code names: Rust types, functions, tables, columns, components, stores, test IDs, ticket numbers (HEN-…), "slice", "Omniference". Describe the behaviour instead. Allowed only where the reader types them: API paths, headers, JSON fields, env vars, CLI commands, permission names.
- Nothing the sources don't show. No guessed defaults, limits or menu paths. If unsure, leave it out and add an open question (see below).
- No future plans, no "coming soon", no marketing words ("powerful", "seamless", "simply").

## UI labels

- Use the exact label the app shows. Look it up in `.plan/oxidechat/glossary.tsv` (`grep -i` for the word; columns: key, en, de). English pages use the `en` column, German pages the `de` column.
- Write labels in **bold**: Click **Save**.
- Navigation paths: **Settings → Guardrails**. Settings pages live under the gear in the sidebar; the developer area under **Developer**.

## Page shape

```mdx
---
title: "<from inventory>"
description: "<one sentence, what the reader can do here>"
---

<two or three sentences: what it is and why you would use it>

## Who can use it
<who sees this; required permissions by their display name with the code in backticks, e.g. **Manage guardrails** (`admin.guard.edit`). Leave out for pages everyone can use.>

## <Task, as a verb phrase: "Create a rule">
<Steps> with <Step title="..."> … numbered, one action each, taken from the e2e spec flow when there is one.

## <More tasks…>

## Good to know
<limits, defaults, edge cases, what happens on failure — bullet list, only facts from the sources>

## Related
<CardGroup cols={2}> with 2–4 <Card title href> to other pages</CardGroup>
```

Skip sections that would be empty. Reference pages (API, env vars) use tables or <ParamField>/<ResponseField> instead of steps.

## Mintlify components

Use only: `Steps/Step`, `Note`, `Tip`, `Warning`, `Info`, `Card/CardGroup`, `Tabs/Tab`, `CodeGroup`, `Accordion/AccordionGroup`, `ParamField`, `ResponseField`, tables. `Warning` only for data loss, security or cost.

### Images and alt text

When adding screenshots (wrapped in `<Frame>` or using native Markdown/HTML `<img>`):

- Provide concise, descriptive `alt` text in the same language as the page (English for `oxidechat/en/`, German for `oxidechat/de/`).
- Describe the UI state, dialog, or action shown — avoid redundant prefixes such as "Image of", "Screenshot of", "Bild von", or "Screenshot von".
- Never leave `alt` empty on informative images, and never use filenames (e.g. `notice-editor.png`, `Reguebersicht Pn`) or generic placeholders (`Image`, `Bild`, `Screenshot`).
- When wrapping an image in `<Frame caption="...">`, make the `alt` text complement the caption rather than repeating it verbatim.
- For purely decorative images, place `{/* decorative */}` immediately before the image and use `alt=""` with no `title` attribute.
- Examples:
  - English: `![The notice editor with a beta warning assigned to one model](/oxidechat/en/admin/notice-editor.png)`
  - German: `![Hinweis für ein Modell in der Betaphase im englischen Editor](/oxidechat/en/admin/notice-editor.png)`

### Icons

- Omit raw hex `color` props on `<Icon>` elements so icons inherit `currentColor` from the active light or dark theme.
- If a semantic `color` hex value is required, it must achieve at least 3:1 WCAG 2.2 contrast against both `#FFFFFF` (light mode) and `#0F1117` (dark mode).


## MDX pitfalls

- Never write `<word>` placeholders in prose: MDX reads them as tags and the build fails. Use *italic* words in prose and `<word>` only inside code.
- Literal `{` and `}` in prose also break MDX; put them in backticks.

## Links

- Other OxideChat pages: `/oxidechat/<lang>/<slug>` (e.g. `/oxidechat/en/admin/budgets`). Only link slugs that exist in inventory.json.
- Never link into the source code or GitHub.

## Language

- English: plain, active, second person ("you"), present tense. Short sentences.
- German: formal "Sie", like the app. Same structure as the English page. Product names and API terms stay English (Gateway, Preset, Guardrails, API-Schlüssel as in the glossary).

## Open questions

When a source is unclear or two sources disagree, do not guess. Put this at the very end of the page:

```mdx
{/* OPEN: <question for the maintainer> */}
```
