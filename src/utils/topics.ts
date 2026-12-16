import type { Post } from "~/types";
import { getPermalink } from "./permalinks";

export const topics = [
  {
    id: "sitecore",
    name: "Sitecore and headless CMS",
    label: "Sitecore",
    description: "Layout Service, JSS and content delivery.",
    tags: ["sitecore", "sitecoreai", "jss"],
  },
  {
    id: "dotnet",
    name: ".NET and C#",
    label: ".NET",
    description: "NuGet, testing and code quality.",
    tags: ["dotnet", "net", "csharp", "nuget", "asp-net", "asp-net-mvc", "roslyn", "net-core"],
  },
  {
    id: "architecture",
    name: "Frontend architecture",
    label: "Architecture",
    description: "Performance, monorepos, Vite, Nx and Next.js.",
    tags: ["architecture", "next-js", "nextjs", "react", "frontend", "vite", "nx", "performance", "monorepo"],
  },
  {
    id: "workflow",
    name: "Developer workflow",
    label: "Workflow",
    description: "Git, AI-assisted development and everyday tools.",
    tags: ["workflow", "developer-experience", "git", "node-js", "nodejs", "nvm", "developer-workflow"],
  },
  {
    id: "devops",
    name: "DevOps and automation",
    label: "DevOps",
    description: "CI/CD, Dependabot and Azure DevOps.",
    tags: ["devops", "ci-cd", "automation", "dependabot", "azure-devops", "github-actions", "deployment"],
  },
] as const;

export type Topic = (typeof topics)[number];

export function getPostTopics(post: Post) {
  const keys = [post.category, ...(post.tags ?? [])];
  return topics.filter((topic) => topic.tags.some((tag) => keys.includes(tag)));
}

export function getPrimaryTopic(post: Post) {
  return topics.find((topic) => topic.tags.some((tag) => tag === post.category)) ?? getPostTopics(post)[0];
}

export function getTopicLink(topic: Topic) {
  return getPermalink(`topics/${topic.id}`);
}
