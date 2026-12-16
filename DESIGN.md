# TheRoks design

TheRoks is Stefan Roks’s independent blog about Sitecore, .NET, frontend architecture, developer workflow and DevOps. The homepage is a chronological index of the writing.

## Writing-first direction

The approved concept draws on the compact byline and article list of Overreacted and the direct navigation of Aurora Scharff’s blog. Impeccable’s Read mode guides the composition. Align the masthead, index and articles to a single reading column. Put the title, author or date, and prose in the reader’s expected order. Use whitespace and typography to separate entries and keep links visibly underlined.

The TheRoks wordmark ends with a rust full stop. The favicon uses a matching initial and dot. Keep decorative imagery out of the site layout. Inline diagrams, screenshots and other images that belong to an article remain part of the content.

## Colour and type

The system colour preference sets the initial theme. The theme button remembers an explicit choice.

| Role            | Light     | Dark      |
| --------------- | --------- | --------- |
| Page            | `#FAF9F6` | `#1F1E1C` |
| Text            | `#262523` | `#E8E4DE` |
| Secondary text  | `#585653` | `#BDBAB6` |
| Links and focus | `#94421E` | `#E7A067` |
| Code surface    | `#F1EEE8` | `#282724` |
| Code text       | `#383531` | `#D8D3C9` |

Self-host Inter Variable for headings, body text and navigation. Use the system monospace stack for code. Keep the column at up to 45rem and allow long titles and navigation to wrap. Preserve comfortable mobile gutters and body leading.

## Layout and interactions

| Page    | Behaviour                                                                                                                                                                                            |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home    | Show the author byline and all published posts, grouped by year. Each entry shows its linked title, date and a short description when available.                                                     |
| Search  | The homepage links to the searchable archive at `/blog/#search`. Search matches titles, descriptions, excerpts, categories and tags. Readers can combine search with a topic filter or jump by year. |
| Article | Use a compact title and byline, with a collapsible contents list where there are section headings. Retain the actual article text, code and images.                                                  |
| Topics  | Use a plain list of subject areas. The Sitecore page groups guides by the reader’s task.                                                                                                             |
| About   | Use the same reading column for the biography, profile links and selected writing.                                                                                                                   |

Use Shiki’s CSS variables for muted copper, sage and slate highlights. Keep the code and copy controls on a shared surface, with a language label when known. Long lines scroll within the block. Navigation, chronology, contents and code remain available in the server-rendered HTML. Search, theme switching and copy controls are small JavaScript enhancements.

Verify keyboard focus, readable syntax colours in both themes, and long titles and wide code samples at narrow screen sizes.

## Motion

Use a native cross-document view transition for same-origin page navigation. Fade in the new main content over 150 ms while the masthead and footer update immediately. Keep normal links, browser history and scroll restoration. The CSS opts in only when the reader allows motion, and browsers without support navigate normally.
