import rss, { type RSSFeedItem } from "@astrojs/rss";
import { getImage } from "astro:assets";
import { getCollection } from "astro:content";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import type { APIContext } from "astro";

import { BLOG, SITE } from "~/config.mjs";
import { fetchPosts } from "~/utils/blog";
import { findImage } from "~/utils/images";
import { getAsset, getHomePermalink, getPermalink } from "~/utils/permalinks";
import { renderFeedHtml } from "~/utils/rss-content";
import { topics } from "~/utils/topics";
import type { Post } from "~/types";

function xml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

async function getCover(post: Post, site: URL): Promise<string | undefined> {
  if (!post.image) return undefined;
  const image =
    typeof post.image === "string"
      ? ((await findImage(post.image.replace(/^\/assets\//, "~/assets/"))) ?? post.image)
      : post.image;
  const src = typeof image === "string" ? image : (await getImage({ src: image, width: 800, format: "webp" })).src;
  const url = URL.parse(src, site);
  return url?.protocol === "https:" || url?.protocol === "http:" ? url.href : undefined;
}

function uniqueLabels(labels: (string | undefined)[]) {
  const result = new Map<string, string>();
  for (const label of labels) {
    const name = label?.trim();
    if (name && !result.has(name.toLowerCase())) result.set(name.toLowerCase(), name);
  }
  return [...result.values()];
}

export async function GET({ site }: APIContext) {
  if (BLOG.disabled || BLOG.post.disabled) return new Response(null, { status: 404 });

  const base = site ?? new URL(SITE.origin);
  const home = new URL(getHomePermalink(), base);
  const feed = new URL(getAsset("/rss.xml"), base);
  const logo = new URL(getAsset("/assets/rss-logo.png"), base);
  const [posts, entries, container] = await Promise.all([fetchPosts(), getCollection("post"), AstroContainer.create()]);
  const frontmatter = new Map(entries.map(({ id, data }) => [id, data]));
  const items = await Promise.all(
    posts.map(async (post): Promise<RSSFeedItem> => {
      const page = new URL(getPermalink(post.permalink ?? post.slug, "post"), base);
      const [cover, body] = await Promise.all([
        getCover(post, base),
        container.renderToString(post.Content, { request: new Request(page) }),
      ]);
      const coverHtml = cover ? `<p><img src="${xml(cover)}" alt="${xml(post.description || post.title)}"></p>` : "";
      const summary = post.description || post.excerpt || post.title;
      const metadata = frontmatter.get(post.id);

      return {
        link: page.href,
        title: post.title,
        description: xml(summary),
        pubDate: post.publishDate,
        categories: uniqueLabels([metadata?.category, ...(metadata?.tags ?? [])]),
        content: await renderFeedHtml(coverHtml + body, page),
        customData: [
          post.author && `<dc:creator>${xml(post.author)}</dc:creator>`,
          post.updateDate &&
            post.updateDate > post.publishDate &&
            `<dcterms:modified>${post.updateDate.toISOString()}</dcterms:modified>`,
          cover && `<media:thumbnail url="${xml(cover)}" />`,
        ]
          .filter(Boolean)
          .join(""),
      };
    })
  );

  const latestPost = posts[0];
  const lastChange = posts.reduce<Date | undefined>((latest, post) => {
    const change = post.updateDate && post.updateDate > post.publishDate ? post.updateDate : post.publishDate;
    return !latest || change > latest ? change : latest;
  }, undefined);

  const response = await rss({
    title: SITE.name,
    description: SITE.description,
    site: home,
    items,
    trailingSlash: SITE.trailingSlash,
    xmlns: {
      atom: "http://www.w3.org/2005/Atom",
      dc: "http://purl.org/dc/elements/1.1/",
      dcterms: "http://purl.org/dc/terms/",
      media: "http://search.yahoo.com/mrss/",
    },
    customData: [
      `<atom:link href="${xml(feed.href)}" rel="self" type="application/rss+xml" />`,
      `<language>${xml(SITE.language)}</language>`,
      "<docs>https://www.rssboard.org/rss-specification</docs>",
      "<generator>Astro</generator>",
      `<image><url>${xml(logo.href)}</url><title>${xml(SITE.name)}</title><link>${xml(home.href)}</link><width>96</width><height>96</height></image>`,
      latestPost && `<pubDate>${latestPost.publishDate.toUTCString()}</pubDate>`,
      lastChange && `<lastBuildDate>${lastChange.toUTCString()}</lastBuildDate>`,
      ...topics.map(({ name }) => `<category>${xml(name)}</category>`),
    ]
      .filter(Boolean)
      .join(""),
  });
  response.headers.set("Content-Type", "application/rss+xml; charset=utf-8");
  return response;
}
