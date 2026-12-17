---
name: astro-development
description: Implement or review TheRoks Astro pages, layouts, components, routes, feeds, styling, and TypeScript utilities. Use for root-site code and build changes.
---

# Astro and TypeScript development

Read the affected route, component, or helper and its callers before editing.
Keep the root site statically generated. Render with `.astro` components and
native HTML by default. When an interaction needs client code, follow the
nearest existing pattern and use the smallest script or hydration boundary
that supports the interaction.

## Follow the site's entry points

- **Pages and metadata** — Reuse [PageLayout](../../../src/layouts/PageLayout.astro)
  and existing metadata components for page titles, descriptions, canonical
  URLs, and sharing metadata. Inspect [astro.config.mjs](../../../astro.config.mjs)
  when changing sitemap, prefetch, or Partytown behavior.
- **Routes and navigation** — Use
  [permalink helpers](../../../src/utils/permalinks.ts) for internal site URLs.
  Follow [blog normalization](../../../src/utils/blog.ts) for collection entries
  and draft filtering. Check the effect of URL changes on internal links, feeds,
  sitemaps, and redirects.
- **Content and rendering** — Keep loaders and schema in
  [src/content.config.ts](../../../src/content.config.ts). Run `pnpm astro sync`
  after schema changes. The Unified Markdown processor in
  [astro.config.mjs](../../../astro.config.mjs) provides the site's Rehype
  behavior. Check those integrations before changing the processor.
- **Styling and assets** — Reuse tokens and component patterns. Tailwind v4 is
  configured in [base.css](../../../src/assets/styles/base.css). Keep styles
  scoped where practical, and use responsive dimensions and suitable loading
  behavior for images. Use the [accessibility skill](../accessibility-review/SKILL.md)
  for rendered changes.

## Keep TypeScript contracts explicit

Follow [tsconfig.json](../../../tsconfig.json), the pinned toolchain, and nearby
imports. Use ES modules, `import type` for type-only dependencies, and the
existing `~` alias for shared source imports. Use typed Astro props and
generated content types. Reuse shared domain shapes and narrow `unknown` at
external data boundaries. Keep existing callers working and handle errors at
the boundary that can act on them. Clean up browser listeners when the
component lifecycle requires it.

Run the repo quality gates and preview affected routes. For metadata, feeds, and
route changes, inspect the generated HTML, XML, or redirect output directly.
