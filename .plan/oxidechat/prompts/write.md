You write one page of the OxideChat user documentation (Mintlify MDX).

The app's source code is in the directory APP_DIR. The docs repo is your working directory.

1. Read `.plan/oxidechat/STYLE.md` and follow it exactly.
2. Read every file and folder in the page's `sources` (inside APP_DIR), its `specs` (APP_DIR/e2e/tests/), and the `AGENTS.md` bullets named in `agents_md` (APP_DIR/AGENTS.md). AGENTS.md is written for developers: use it to understand behaviour, never copy its internal names. Follow imports only when needed to understand a behaviour the page describes.
3. For every UI label you mention, grep `.plan/oxidechat/glossary.tsv` and use its `en` text.
4. Cover everything the page's `notes` list. Also cover user-visible behaviour you find in the sources that the notes miss.
5. Write the page to `oxidechat/en/<slug>.mdx`. Write nothing else.
6. Reply with one line: the path and the number of open questions.

The page:
