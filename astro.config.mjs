import path from "path";
import { fileURLToPath } from "url";

import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";

import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import partytown from "@astrojs/partytown";
import compress from "astro-compress";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeExternalLinks from "rehype-external-links";

import { SITE, BLOG } from "./src/config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const whenExternalScripts = (items = []) =>
  SITE.googleAnalyticsId ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : [];

export default defineConfig({
  site: SITE.origin,
  base: SITE.basePathname,
  trailingSlash: SITE.trailingSlash ? "always" : "never",

  output: "static",

  // Keep third-party article images browser-loaded so static builds do not depend on their availability.

  // Enable prefetching for faster navigation
  prefetch: {
    prefetchAll: true, // Prefetch all links on hover
    defaultStrategy: "hover", // Start prefetching on hover
  },

  // Enable experimental features for better DX
  experimental: {
    contentIntellisense: true, // Better IDE support for content collections
  },

  integrations: [
    icon({
      include: {
        tabler: ["*"],
        logos: ["*"],
      },
      svgoOptions: {
        plugins: [
          {
            name: "preset-default",
            params: {
              overrides: {
                removeDoctype: false,
              },
            },
          },
        ],
      },
    }),
    sitemap({
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        if (/^\/blog\/\d+\/?$/.test(pathname) || (BLOG.list.noindex && pathname === "/blog/")) {
          return undefined;
        }

        // Keep URLs marked noindex out of the sitemap. Search engines should not
        // be asked to index archive pages that the page itself excludes.
        if (BLOG?.tag?.noindex && /\/tag(?:\/|$)/.test(item.url)) {
          return undefined;
        }

        return item;
      },
    }),
    mdx(),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ["dataLayer.push"] },
      })
    ),

    compress({
      CSS: true,
      HTML: {
        "html-minifier-terser": { removeAttributeQuotes: false },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),
  ],

  markdown: {
    processor: unified({
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "append",
            properties: { ariaLabel: "Link to this section", className: ["section-permalink"] },
            content: {
              type: "element",
              tagName: "span",
              properties: { className: ["heading-link", "not-prose"] },
              children: [
                {
                  type: "element",
                  tagName: "img",
                  properties: { src: "/assets/link.svg", width: "16px", height: "16px", alt: "" },
                  children: [],
                },
              ],
            },
          },
        ],
        [
          rehypeExternalLinks,
          {
            target: "_blank",
            content: {
              type: "element",
              tagName: "img",
              properties: {
                src: "/assets/external-link.svg",
                alt: "External link icon",
                width: "16px",
                height: "16px",
              },
              children: [],
            },
            contentProperties: { className: ["external-link-icon", "not-prose"] },
          },
        ],
      ],
    }),
    shikiConfig: {
      // Choose from Shiki's built-in themes (or add your own)
      // https://github.com/shikijs/shiki/blob/main/docs/themes.md
      theme: "github-dark-high-contrast",
      // Add custom languages
      // Note: Shiki has countless langs built-in, including .astro!
      // https://github.com/shikijs/shiki/blob/main/docs/languages.md
      langs: [],
      // Enable word wrap to prevent horizontal scrolling
      wrap: false,
    },
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "~": path.resolve(__dirname, "./src"),
      },
    },
  },
});
