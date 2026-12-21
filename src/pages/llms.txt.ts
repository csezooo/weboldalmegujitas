/**
 * llms.txt – a weboldal összefoglalója az MI-alapú keresőknek (https://llmstxt.org).
 * Automatikusan készül a tartalmi fájlokból. Ha a platform blogja be van kapcsolva, a build végén
 * a kit hozzáírja a „Blog” részt.
 */
import type { APIRoute } from 'astro';
import { SITE } from '../content/site';
import { SERVICES } from '../content/services';
import { PROJECTS } from '../content/projects';
import { ALL_FAQ } from '../content/faq';
import { HOME } from '../content/home';
import { loadBlog } from '../lib/blog';
import { hasPlatform, FEATURES } from '../wm.config';
import { stripHtml } from '../lib/seo';

export const GET: APIRoute = async () => {
  const u = (p: string) => `${SITE.url}${p}`;
  const blog = await loadBlog();
  const platformBlog = hasPlatform && FEATURES.blogFromPlatform;
  const lines = [
    `# ${SITE.name} (${SITE.alternateName})`,
    '',
    `> ${SITE.description}`,
    '',
    `Weboldal-megújítási szolgáltatás magyar kis- és középvállalkozásoknak. Fő ígéret: az ajánlatkérés után 24 órán belül elküldjük a megújított weboldal első tervezetét. Kapcsolat: ${SITE.email}. Válaszidő: ${SITE.responseTime}. Irányár: ${SITE.priceRange}.`,
    '',
    '## Fő oldalak',
    `- [Weboldal megújítás – főoldal](${u('/')}): mit jelent a megújítás, előnyök, folyamat, GYIK`,
    `- [Árajánlatkérés](${u('/arajanlatkeres/')}): díjmentes árajánlat és a megújított weboldal első tervezete 24 órán belül`,
    `- [Árak](${u('/arak/')}): irányárak és a költséget befolyásoló tényezők`,
    `- [Így dolgozunk](${u('/folyamat/')}): a megújítás 7 lépése`,
    `- [Munkáink](${u('/munkaink/')}): esettanulmányok valós eredményekkel`,
    `- [Gyakori kérdések](${u('/gyik/')})`,
    `- [Rólunk](${u('/rolunk/')}) · [Kapcsolat](${u('/kapcsolat/')}) · [Időpontfoglalás](${u('/idopontfoglalas/')})`,
    '',
    '## Szolgáltatások',
    ...SERVICES.map((s) => `- [${s.name}](${u(`/szolgaltatasok/${s.slug}/`)}): ${s.short}`),
    `- [Weboldal karbantartás](${u('/karbantartas/')}): frissítések, biztonsági mentés, hibajavítás, tartalmi módosítások havidíjjal`,
    '',
    '## Eredmények számokban',
    ...HOME.stats.map((s) => `- ${s.value.toLocaleString('hu-HU')}${s.suffix} ${s.label} (${s.note})`),
    '',
    '## Esettanulmányok',
    ...PROJECTS.map((p) => `- [${p.name} – ${p.industry}](${u(`/munkaink/${p.slug}/`)}): ${p.summary} Eredmények: ${p.stats.map((s) => `${s.value.toLocaleString('hu-HU')}${s.suffix ?? ''} ${s.label}`).join(', ')}.`),
    '',
    '## Gyakori kérdések',
    ...ALL_FAQ.map((f) => `- **${f.q}** ${stripHtml(f.a)}`),
    '',
  ];
  // A helyi blogcikkek (a platform blogját a kit a build végén írja hozzá)
  const localPosts = platformBlog ? blog.posts.filter((p) => !p.markdown) : blog.posts;
  if (localPosts.length && !platformBlog) {
    lines.push('## Blog', '', ...localPosts.map((p) => `- [${p.title}](${p.url}): ${p.description}`), '');
  }
  lines.push('## Jogi', `- [Adatkezelési tájékoztató](${u('/adatkezelesi-tajekoztato/')}) · [ÁSZF](${u('/aszf/')}) · [Süti tájékoztató](${u('/suti-tajekoztato/')})`, '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
