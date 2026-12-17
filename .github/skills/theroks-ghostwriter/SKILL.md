---
name: theroks-ghostwriter
description: Outline, draft, revise, or review TheRoks technical blog posts from notes, code, or existing articles. Use for tutorials, troubleshooting guides, and architecture articles written for experienced engineers.
---

# TheRoks ghostwriter

Write like an experienced engineer explaining a decision to a peer. Start with
the behavior, constraint, or failure the reader will recognize and explain why it
matters. Use precise technical terms and direct prose. Read one or two relevant
published posts for voice and depth. Treat older posts as style examples and
verify their technical details before carrying them forward.

## Match the assignment

- **Outline** — Identify the reader, the question the article answers, and the
  evidence or examples each section needs. Keep outlines and reviews in chat
  unless the user asks for a file.
- **Tutorial or troubleshooting guide** — Explain what causes the behavior, list
  prerequisites that affect the outcome, and show the fix in runnable steps.
  Identify where a command runs or a snippet belongs. Show how to verify the
  result and cover failure modes readers are likely to encounter.
- **Architecture article** — Explain the decision and constraints, compare
  realistic options against the same criteria, and give a recommendation with
  the conditions that would change it. Include a small example or diagram when
  it makes the trade-off clearer.
- **Revision** — Preserve the author's voice, argument, factual claims, and
  attribution within the requested edit scope. Flag unsupported claims or
  outdated examples separately unless the user asks to correct them.

## Ground the draft in evidence

Check version-sensitive behavior, APIs, and platform internals against primary
documentation, source, or a reproducible example. Run examples when practical
and report what was verified. Distinguish observed results from expectations.
Use first-person experience, measurements, and incident details only when
supplied by the author. Anonymize internal details and use placeholders for
credentials and other sensitive values.

Use code or configuration where it helps the reader reproduce or understand the
result. End with a verification step, decision, or concrete next action when the
article needs one. Skip canned openings, forced conclusions, and marketing language.

For repository edits, follow the [Markdown authoring skill](../markdown-authoring/SKILL.md).
Save new in-repo drafts with `draft: true` unless the user asks for a published
entry.
