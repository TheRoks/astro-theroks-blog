import { rehype } from "rehype";
import rehypeSanitize from "rehype-sanitize";

type HtmlTree = ReturnType<typeof rehype.parse>;

function prepareForFeed(node: HtmlTree | Extract<HtmlTree["children"][number], { type: "element" }>, page: URL) {
  node.children = node.children.filter(
    (child) =>
      child.type !== "element" ||
      !(
        (Array.isArray(child.properties.className) &&
          child.properties.className.some((name) =>
            ["section-permalink", "heading-link", "external-link-icon"].includes(String(name))
          )) ||
        child.properties.ariaLabel === "Link to this section"
      )
  );

  for (const child of node.children) {
    if (child.type !== "element") continue;

    const { properties } = child;
    for (const name of ["href", "src", "cite", "longDesc"] as const) {
      const value = properties[name];
      if (typeof value !== "string") continue;
      const url = URL.parse(value, page);
      const isWebUrl = url?.protocol === "https:" || url?.protocol === "http:";
      if (url && (isWebUrl || (name === "href" && url.protocol === "mailto:"))) {
        properties[name] = url.href;
      } else {
        delete properties[name];
      }
    }

    if (child.tagName === "pre" && typeof properties.dataLanguage === "string") {
      const code = child.children.find((element) => element.type === "element" && element.tagName === "code");
      if (code?.type === "element" && /^[\w+-]+$/.test(properties.dataLanguage)) {
        code.properties.className = [`language-${properties.dataLanguage}`];
      }
    }

    prepareForFeed(child, page);
  }
}

export async function renderFeedHtml(html: string, page: URL): Promise<string> {
  const processor = rehype()
    .data("settings", { fragment: true })
    .use(function prepare() {
      return (tree: HtmlTree) => {
        prepareForFeed(tree, page);
      };
    })
    .use(rehypeSanitize);

  return String(await processor.process(html));
}
