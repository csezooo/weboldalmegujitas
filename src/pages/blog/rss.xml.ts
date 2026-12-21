/**
 * RSS hírcsatorna (/blog/rss.xml). Ha a platform blogja be van kapcsolva, a build végén a kit
 * (wmBlog) a platform cikkeivel felülírja ezt a fájlt.
 */
import type { APIRoute } from 'astro';
import { loadBlog } from '../../lib/blog';
import { SITE } from '../../content/site';

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const blog = await loadBlog();
  const items = blog.posts
    .filter((p) => !p.noindex)
    .slice(0, 50)
    .map(
      (p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${xml(p.url)}</link>
      <guid isPermaLink="true">${xml(p.url)}</guid>
      <description>${xml(p.description)}</description>
      ${p.published_at ? `<pubDate>${new Date(p.published_at).toUTCString()}</pubDate>` : ''}
      ${p.category ? `<category>${xml(p.category.name)}</category>` : ''}
    </item>`,
    )
    .join('\n');
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(`${blog.blog.title} – ${SITE.name}`)}</title>
    <link>${SITE.url}/blog/</link>
    <description>${xml(blog.blog.description)}</description>
    <language>hu</language>
    <atom:link href="${SITE.url}/blog/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
