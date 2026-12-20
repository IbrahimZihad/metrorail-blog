import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";

export type TocEntry = { id: string; text: string; depth: number };

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractToc(markdown: string): TocEntry[] {
  const entries: TocEntry[] = [];
  for (const line of markdown.split("\n")) {
    const match = /^(#{2,4})\s+(.+)$/.exec(line.trim());
    if (!match) continue;
    const depth = match[1].length;
    const text = match[2].replace(/[*_`\[\]]/g, "").trim();
    entries.push({ id: slugifyHeading(text), text, depth });
  }
  return entries;
}

export async function renderMarkdown(markdown: string): Promise<string> {
  const processed = await remark().use(gfm).use(html).process(markdown);
  let output = processed.toString();
  // Add ids to headings for TOC anchors.
  output = output.replace(/<h([234])>(.*?)<\/h\1>/g, (_all, level: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
    return `<h${level} id="${slugifyHeading(text)}">${inner}</h${level}>`;
  });
  return output;
}
