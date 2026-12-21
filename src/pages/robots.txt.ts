/** robots.txt – a sitemap címe a src/content/site.ts URL-jéből */
import type { APIRoute } from 'astro';
import { SITE } from '../content/site';

export const GET: APIRoute = () =>
  new Response(
    `# ${SITE.alternateName}
User-agent: *
Allow: /
Disallow: /megerosites/
Disallow: /blog/elonezet/

# MI-alapú keresők és asszisztensek – engedélyezve (a tartalom összefoglalója: /llms.txt)
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: ${SITE.url}/sitemap-index.xml
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
