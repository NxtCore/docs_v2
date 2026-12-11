# Fact-check: chat/files-and-images (en)

Sources checked: `src/routes/public/files.rs`, `src/types/chat/attachments.rs`, `src/types/files.rs`, `src/utils/extract.rs`, `src/utils/images.rs`, `src/jobs.rs`, `frontend/components/chat/ChatComposer.vue`, `frontend/composables/api/files.ts`, `e2e/tests/chat-attachments.spec.ts`, glossary and inventory entries.

## Changes

1. **Step 2 (Attach the file):** added that you can also drag a file into the message box or paste an image into it (`ChatComposer.vue` drop and paste handlers).
2. **Step 3 (Check the chip):** the token count is a hover tooltip (`title` attribute), not text on the chip. Reworded to "Hover over the chip".
3. **Scanned PDFs:** the old text said a scan can be read when **Send original PDFs to models** is on. Wrong: text is extracted before the original is kept, so a PDF with no text is refused in both cases. Reworded.
4. **Good to know, cleanup bullet:** the one-day cleanup covers only document attachments (`chat_attachment`), not images. Reworded to "Document attachments…".
5. **Good to know, refused-file bullet:** a refused file is never added to the composer, so "Send message stays off until you remove the problem" was wrong. Replaced with the actual rule: send is off while there is no text and no attached file, and while a file is still being read.
6. **Open questions:** removed two resolved questions (image attach path and 25 MB message location are both in code; "private files" vs. icons: icons are uploaded only from admin settings via `useImageUpload`, never from the chat composer). Replaced with one new open question about images.

Verified without change: extension list (matches `ATTACHMENT_ACCEPT` and `TEXT_EXTENSIONS`), 25 MB limit and its message, 8 MiB text limit, 30 s timeout, 60 uploads per hour, storage quota behaviour and message, context-window message and first-message behaviour, native PDF behaviour and admin label, step labels and refusal messages (all match glossary `en` column), links (`chat/composer`, `chat/knowledge`, `admin/configuration` exist in inventory). No internal code names on the page.

## Open questions

- Can users download or open an attached document from a sent message? The sources show only a name chip; no route serves document bytes (only images and icons are served).
- Are images that were uploaded but never sent deleted automatically? The cleanup job covers only document attachments, so uploaded images appear to stay.
