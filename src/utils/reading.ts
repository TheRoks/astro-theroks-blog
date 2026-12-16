const sitecoreRichText = {
  slug: "structure-sitecores-richtext-field-and-get-more-control-over-layout-service-output-and-html",
  reason: "Turn RichText into structured data that a headless frontend controls.",
};
const sitecoreResources = {
  slug: "sitecore-detect-override-on-items-as-resources-and-revert-it",
  reason: "Find where database items override Sitecore resource files before deciding what to revert.",
};
const frontend = {
  slug: "high-performance-frontend-at-scale",
  reason: "See how Nx, pnpm, Vite and Next.js fit together in a large frontend repository.",
};
const featureFlags = {
  slug: "sharing-request-scoped-feature-flags-with-client-components-nextjs",
  reason: "Share server-fetched flags with Client Components without blocking navigation.",
};
const nodeVersions = {
  slug: "auto-switch-node-version-nvmrc",
  reason: "Keep the correct Node.js version active as you switch between projects.",
};
const worktrees = {
  slug: "git-worktrees-and-ai-agents",
  reason: "Set up isolated checkouts for parallel tasks without repeatedly switching branches.",
};
const dependabot = {
  slug: "automating-dependabot-minor-patch-updates",
  reason: "Automate smaller dependency updates while keeping major changes under review.",
};

interface Recommendation {
  slug: string;
  reason: string;
}

export const topicReading: Partial<Record<string, Recommendation[]>> = {
  architecture: [frontend, featureFlags],
  workflow: [nodeVersions, worktrees],
  devops: [dependabot],
};

export const nextReading: Partial<Record<string, Recommendation[]>> = {
  [sitecoreRichText.slug]: [
    {
      ...featureFlags,
      reason: "Continue on the frontend side with a pattern for sharing server-fetched data with Client Components.",
    },
    sitecoreResources,
  ],
  [sitecoreResources.slug]: [sitecoreRichText],
  [featureFlags.slug]: [frontend],
  [frontend.slug]: [featureFlags, nodeVersions],
  [nodeVersions.slug]: [worktrees, dependabot],
  [worktrees.slug]: [nodeVersions, frontend],
  [dependabot.slug]: [frontend],
};
