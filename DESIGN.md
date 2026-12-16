# TheRoks design

TheRoks is Stefan Roks’s independent software engineering blog. Developers arrive to solve a problem, find a guide or browse earlier writing on Sitecore, .NET, frontend architecture, developer workflow and DevOps.

## Technical Manual

The visual direction comes from printed engineering manuals. A stacked-plane mark, precise illustrations and restrained typography identify the publication. Impeccable’s Read mode guides the layout. Use the identity in the masthead, page openings and navigation. Give the reading column a quiet, high-contrast surface and a familiar document structure.

Use orange for links, active states and one highlighted part in each illustration. Separate entries with fine rules and whitespace. Keep code, dates and year headings in monospace. Use plain language in navigation and headings, with task-oriented links on topic pages.

## Colour and type

The system colour preference sets the initial theme. The theme button remembers an explicit choice.

| Role                      | Light     | Dark      |
| ------------------------- | --------- | --------- |
| Page                      | `#FAF9F6` | `#17181A` |
| Text                      | `#17181A` | `#F5F4F1` |
| Secondary text            | `#585653` | `#BDBAB6` |
| Rules                     | `#CECAC4` | `#494A4D` |
| Link and focus            | `#A63A00` | `#FF881F` |
| Illustration accent       | `#FF790F` | `#FF790F` |
| Code surface and controls | `#F1EEE8` | `#222323` |
| Code text                 | `#383531` | `#D8D3C9` |

Self-host Inter Variable for headings, body text and navigation. Use the system monospace stack for code and dates. Let long titles wrap where needed. Keep prose near a 68-character measure at desktop widths, with additional leading for technical terms and examples.

## Page layouts

| Page    | Layout and behaviour                                                                                                                                                                                                                                                               |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home    | The latest published guide leads with its headline and topic illustration. Earlier posts appear as a ruled list with dates and a link to the full archive.                                                                                                                         |
| Archive | Keep the complete chronological list in the HTML. Search title, description, excerpt, category and tags. Topic filters work alongside text search. Year links provide a fast way through the unfiltered list.                                                                      |
| Topics  | Use five illustrated rows with descriptive links. A topic page gathers related posts. The Sitecore page starts with curated guides grouped by the reader’s task.                                                                                                                   |
| Article | Show the title, summary, byline and actual publication date. Keep existing cover images and use topic artwork when a classified article has no cover. Generate the table of contents from the article’s second-level headings. Keep related articles and archive links at the end. |
| About   | Lead with Stefan’s work and writing. Pair the author introduction with the exploded computer assembly and link to selected posts and profiles.                                                                                                                                     |

Use Shiki’s CSS variables to match syntax colours to each theme. Set keywords in muted copper, strings in sage and functions in slate blue. The code and copy controls share one surface. Keep punctuation neutral and comments readable in long examples.

On phones, stack titles and metadata, allow archive controls to wrap and use a disclosure for the article contents. Hide decorative article art when it would push the text down. Keep long code examples horizontally scrollable within the reading column.

## Artwork

The stacked-plane wordmark and simplified favicon share a silhouette. Check the favicon at 16 and 32 pixels before changing its geometry.

Use axonometric illustrations with monochrome linework and one orange part. The five topic subjects are modular cubes for Sitecore, meshing gears for .NET, browser panes for frontend architecture, stacked plates for developer workflow and a conveyor for DevOps. The About page uses a heatsink, processor and motherboard. Keep imagery technical throughout.

The approved artwork is stored as theme-specific WebP files in `public/assets/technical/`. Treat topic artwork as decorative where the accompanying title provides its meaning. Write useful alternative text for article images that convey information.

## Interaction and checks

Keep Astro’s static output and normal link navigation. Enhance the archive, theme toggle, code copying and article progress with small browser scripts. Navigation, topic links, article text, contents and the chronological archive remain available without JavaScript.

Use visible keyboard focus and names for icon controls. Indicate the active item with an underline or border as well as colour. Use reduced-motion preferences for any future transitions. Check long titles, code overflow, keyboard navigation and both themes at phone and desktop sizes before shipping.
