// @ts-check
/**
 * Astro beállítások – Cloudflare Pages (elsődleges) és Vercel (tartalék) statikus hosztoláshoz.
 * Build: `npm run build` → a kész oldal a `dist` mappába kerül.
 */
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { wmBlog, blogSitemap } from '@weboldaltmost/astro-kit/integration';
import { WM_SITE, FEATURES } from './src/wm.config.ts';
import { SITE } from './src/content/site.ts';

const platformBlog = WM_SITE.trim() !== '' && FEATURES.blogFromPlatform;

/** Ezek az oldalak nem kerülnek a sitemapbe (noindex oldalak) */
const EXCLUDE = [/\/megerosites\/?$/, /\/blog\/elonezet\/?$/, /\/404\/?$/];
const sitemapOptions = {
  filter: (/** @type {string} */ page) => !EXCLUDE.some((re) => re.test(new URL(page).pathname)),
};

export default defineConfig({
  site: SITE.url,
  // A sitemapben is perjeles címek szerepelnek (pl. /kapcsolat/) – így maradnak a meglévő Google-indexelt URL-ek
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  image: {
    // a public mappás képeket nem dolgozza fel – ezek már optimalizált webp-k
    responsiveStyles: true,
  },
  integrations: [
    sitemap(platformBlog ? await blogSitemap(WM_SITE, sitemapOptions) : sitemapOptions),
    // A platform blogjához: _redirects, RSS, blog/{cikk}.md, llms.txt Blog rész, IndexNow kulcs
    ...(platformBlog ? [wmBlog({ site: WM_SITE })] : []),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
