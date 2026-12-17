---
name: markdown-authoring
description: Create or edit Markdown and MDX in the TheRoks repository. Use for blog files, site Markdown pages, documentation, frontmatter, and content validation.
---

# Markdown and MDX authoring

- Use Markdown for prose and MDX when the page needs components. Follow the
  target file's conventions. In a post whose layout renders the title as H1,
  start the body hierarchy at H2 and nest headings in order.
- Add language identifiers to fenced code blocks. Use descriptive link text,
  check changed links and anchors, and describe informative images in alt text.
  Keep tables small with meaningful column headings. Use the repo's Prettier
  configuration for wrapping and formatting.

## Blog posts

1. Put posts in [src/content/post](../../../src/content/post/) and match the
   neighboring year or year/month layout. Choose a unique, descriptive filename
   slug and preserve existing slugs and public links during edits.
2. Read the [collection schema](../../../src/content.config.ts) and
   [content audit](../../../scripts/content-audit.mjs) before writing metadata.
   Supply a title, a valid non-future `publishDate`, and a reader-facing
   `description` or `excerpt`. Use existing categories and tags where they
   fit. The schema defaults to Stefan Roks as author. Use `updateDate` for a
   substantive update when appropriate. Keep the original publication date and
   draft status during revisions unless the task calls for changing them.
3. Use `/assets/images/…` for static post images kept under
   `public/assets/images/`. Confirm the file exists and render the image with
   meaningful alt text when it conveys information.
4. Run `pnpm content:check` and the repo quality gates for post changes. In
   preview, check headings, code blocks, images, and links on affected routes.
   For a draft excluded from public routes, verify the draft is omitted from the
   generated site and report the scope of the preview.
