---
name: accessibility-review
description: Implement or review accessibility for rendered TheRoks pages and components. Use for navigation, forms, interactive controls, content structure, images, tables, and visual design changes.
---

# Accessibility implementation and review

Use [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/) as the acceptance
standard. Identify the routes and interactive or visual states the change
affects. Start with native HTML and use the
[ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/)
for custom widgets.

- Use a descriptive page title, landmarks, one primary H1, ordered headings,
  and a visible-on-focus skip link where the site shell repeats navigation.
- Use links for navigation and buttons for actions. Give controls useful names
  that include their visible labels. Use an ordinary list of links inside site
  navigation. For disclosure navigation, use a button with synchronized
  `aria-expanded` and keep collapsed links out of the tab order.
- Check that keyboard focus follows reading order, remains visible and
  unobscured, and can leave or dismiss an overlay. Preserve focus on dynamic
  updates and restore it to the trigger where the pattern calls for it.
- Label form controls and associate help and errors with their fields. Make
  invalid state discernible, explain how to fix errors, and make validation
  reachable via keyboard.
- Provide text equivalents for meaningful graphics and hide decorative icons
  from assistive technology. Use semantic tables with correctly associated
  headers for tabular data. Apply composite grid semantics only when cell
  navigation is part of the interaction.
- Check both themes and interaction states. Meet 4.5:1 contrast for normal
  text, 3:1 for large text, and 3:1 for applicable non-text UI and graphics.
  Convey state beyond color, respect reduced-motion preferences, and check
  zoom and narrow layouts where relevant.

Verify changed routes in preview with keyboard navigation and a browser
accessibility tool such as axe or Accessibility Insights. Inspect names,
roles, and states in the accessibility tree or with a screen reader when they
change. Report verified behavior, specific issues, and relevant checks you
could not run. An automated scan covers only a subset of WCAG.
