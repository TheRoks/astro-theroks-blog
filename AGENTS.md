# TheRoks repository guide

Work on the root Astro site unless the task targets an experimental app under
`apps/`. The site uses Astro 7 static output, Tailwind CSS v4, and the Content
Layer API. Use the Node version pinned in `.nvmrc` and pnpm 12 from `package.json`.

## Task skills

Open the relevant skill before starting the task. These links also work in
clients that load skills from another directory or support manual loading.

| Task                                                        | Skill                                                                                   |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Outline, write, or revise a technical blog post             | [TheRoks ghostwriter](.github/skills/theroks-ghostwriter/SKILL.md)                      |
| Edit Markdown, MDX, or post metadata                        | [Markdown authoring](.github/skills/markdown-authoring/SKILL.md)                        |
| Change Astro, TypeScript, styling, or site output           | [Astro and TypeScript development](.github/skills/astro-development/SKILL.md)           |
| Implement or verify accessibility in rendered content or UI | [Accessibility implementation and review](.github/skills/accessibility-review/SKILL.md) |

## Repository map

- `src/content/post/` contains MD/MDX posts. `src/content.config.ts` defines the collection schema.
- `src/pages/`, `src/layouts/`, and `src/components/` contain routes, layouts, and UI.
- `src/utils/` contains shared site logic, including permalink helpers and content normalization.
- `src/assets/` contains bundled styles and assets. `public/` contains files served as-is.
- `astro.config.mjs`, `tsconfig.json`, and `src/assets/styles/base.css` define site, TypeScript, and Tailwind configuration.

## Local checks and contribution workflow

- Use `pnpm dev` for development and `pnpm preview` to spot-check key routes in the built site.
- Run `pnpm lint`, `pnpm typecheck`, and `pnpm build` before considering the task complete.
- Use `pnpm format:check` to match CI. Format affected files with `pnpm exec oxfmt --write <files>` when needed.
- Check accessibility on affected pages and document changes to public behavior.
- Use a descriptive branch and focused commits. In the pull request, summarize the affected areas and relevant accessibility or SEO considerations.
