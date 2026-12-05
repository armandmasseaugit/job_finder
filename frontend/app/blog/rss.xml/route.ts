import { POSTS } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function GET() {
  const items = POSTS.map(
    (post) => `<item>
<title>${escape(post.title)}</title>
<link>${SITE_URL}/blog/${post.slug}</link>
<guid>${SITE_URL}/blog/${post.slug}</guid>
<pubDate>${new Date(post.date).toUTCString()}</pubDate>
<description>${escape(post.description)}</description>
</item>`,
  ).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>CV Analyzer blog</title>
<link>${SITE_URL}/blog</link>
<description>Practical advice to write a CV that gets read.</description>
${items}
</channel></rss>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
