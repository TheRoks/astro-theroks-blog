export function normalizeSearch(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/\b(?:xm[\s-]+cloud|sitecore[\s-]*ai)\b/g, " sitecoreai ")
    .replace(/(?:\b(?:dot[\s-]*net|asp[\s.-]*net)|\.net)\b/g, " dotnet ")
    .replace(/\b(?:c[\s-]*sharp|c#(?=\W|$))/g, " csharp ")
    .replace(/\b(next|node)[.\s-]*js\b/g, " $1js ")
    .replace(/\b(?:flags|worktrees)\b/g, (word) => word.slice(0, -1))
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function scoreArchiveMatch(title: string, text: string, query: string, words: string[]) {
  const titleWords = title.split(" ");
  const indexedWords = text.split(" ");
  let score = title === query ? 100 : title.includes(query) ? 40 : 0;

  for (const word of words) {
    if (titleWords.includes(word)) score += 12;
    else if (titleWords.some((term) => term.startsWith(word))) score += 6;
    else if (indexedWords.includes(word)) score += 3;
    else if (indexedWords.some((term) => term.startsWith(word))) score += 1;
    else return 0;
  }
  return score;
}
