/**
 * Blog adatréteg: a WeboldaltMost platform blogja + a helyi (tartalék) cikkek egyben.
 *
 *  - Ha WM_SITE üres, vagy FEATURES.blogFromPlatform = false → csak a helyi cikkek (src/content/blog-local.ts).
 *  - Ha be van kapcsolva → a platform cikkei; FEATURES.keepLocalPosts esetén a helyi cikkek is (azonos slug: a platformé nyer).
 *
 * Az adatszerkezet megegyezik a kit-ével (@weboldaltmost/astro-kit/blog), így a BlogSeo / BlogContent komponensek mindkettővel működnek.
 */
import { getBlog as getPlatformBlog, type Blog, type BlogCategory, type BlogPost } from '@weboldaltmost/astro-kit/blog';
import { WM_SITE, hasPlatform, FEATURES } from '../wm.config';
import { LOCAL_CATEGORIES, LOCAL_POSTS, type LocalPost } from '../content/blog-local';
import { SITE } from '../content/site';
import { abs, ORG_ID, WEBSITE_ID } from './seo';

export type { Blog, BlogCategory, BlogPost };

export const BLOG_META = {
  title: 'Blog',
  description: 'Írásaink weboldal-megújításról, SEO-ról és arról, hogyan hozzon a weboldalad valódi ügyfeleket.',
};

let cache: Promise<Blog> | null = null;

/** Az egész blog (egy buildben egyszer állítja össze) */
export function loadBlog(): Promise<Blog> {
  if (!cache) cache = build();
  return cache;
}

async function build(): Promise<Blog> {
  const local = localBlog();
  if (!(hasPlatform && FEATURES.blogFromPlatform)) return local;

  const remote = await getPlatformBlog(WM_SITE);
  if (!remote.enabled && remote.posts.length === 0) return local;
  if (!FEATURES.keepLocalPosts) return withCounts(remote);

  const slugs = new Set(remote.posts.map((p) => p.slug));
  const posts = [...remote.posts, ...local.posts.filter((p) => !slugs.has(p.slug))].sort(byDate);
  const catSlugs = new Set(remote.categories.map((c) => c.slug));
  const categories = [...remote.categories, ...local.categories.filter((c) => !catSlugs.has(c.slug))];
  return withCounts({
    ...remote,
    blog: { ...remote.blog, title: remote.blog.title || local.blog.title, description: remote.blog.description || local.blog.description },
    categories,
    posts,
  });
}

const byDate = (a: BlogPost, b: BlogPost) => (b.published_at ?? '').localeCompare(a.published_at ?? '');

function withCounts(blog: Blog): Blog {
  return {
    ...blog,
    categories: blog.categories.map((c) => ({ ...c, count: blog.posts.filter((p) => p.category?.slug === c.slug).length })),
  };
}

/* ---------------------------- lekérdezések ---------------------------- */

export async function getPosts(options: { category?: string; limit?: number; exclude?: string } = {}): Promise<BlogPost[]> {
  const { posts } = await loadBlog();
  const list = posts.filter(
    (p) => (!options.category || p.category?.slug === options.category) && (!options.exclude || p.slug !== options.exclude),
  );
  return options.limit ? list.slice(0, options.limit) : list;
}

export async function relatedPosts(post: BlogPost, limit = 3): Promise<BlogPost[]> {
  const others = (await loadBlog()).posts.filter((p) => p.slug !== post.slug);
  const same = others.filter((p) => post.category && p.category?.slug === post.category.slug);
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, limit);
}

/** Kategóriák, amelyeknek van oldaluk és cikkük */
export async function getCategories(): Promise<BlogCategory[]> {
  const { categories } = await loadBlog();
  return categories.filter((c) => c.has_page && (c.count ?? 0) > 0);
}

export async function postPaths() {
  return (await loadBlog()).posts.map((post) => ({ params: { slug: post.slug }, props: { post } }));
}

export async function categoryPaths() {
  const blog = await loadBlog();
  return (await getCategories()).map((category) => ({
    params: { slug: category.slug },
    props: { category, posts: blog.posts.filter((p) => p.category?.slug === category.slug) },
  }));
}

/* ---------------------------- helyi cikkek ---------------------------- */

function localCategory(slug: string): BlogCategory | null {
  const c = LOCAL_CATEGORIES.find((x) => x.slug === slug);
  if (!c) return null;
  const path = `/blog/kategoria/${c.slug}/`;
  return {
    slug: c.slug,
    name: c.name,
    description: c.description,
    has_page: true,
    path,
    url: abs(path),
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${abs(path)}#webpage`,
          url: abs(path),
          name: `${c.name} | ${SITE.name}`,
          description: c.description,
          inLanguage: SITE.language,
          isPartOf: { '@id': WEBSITE_ID },
          breadcrumb: { '@id': `${abs(path)}#breadcrumb` },
        },
        breadcrumb(path, [
          { name: 'Blog', href: '/blog/' },
          { name: c.name, href: path },
        ]),
      ],
    },
  };
}

function breadcrumb(path: string, items: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(path)}#breadcrumb`,
    itemListElement: [{ name: 'Főoldal', href: '/' }, ...items].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
  };
}

function toPost(p: LocalPost): BlogPost {
  const path = `/blog/${p.slug}/`;
  const url = abs(path);
  const category = localCategory(p.category);
  const text = p.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const toc = [...p.html.matchAll(/<h([23])[^>]*id="([^"]+)"[^>]*>(.*?)<\/h\1>/g)].map((m) => ({
    level: Number(m[1]),
    id: m[2],
    text: m[3].replace(/<[^>]+>/g, ''),
  }));
  const faq = p.faq ?? [];
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      headline: p.title,
      description: p.description,
      url,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      inLanguage: SITE.language,
      datePublished: p.publishedAt,
      dateModified: p.updatedAt ?? p.publishedAt,
      author: { '@type': 'Organization', name: p.author, url: `${SITE.url}/` },
      publisher: { '@id': ORG_ID },
      isPartOf: { '@type': 'Blog', '@id': `${abs('/blog/')}#blog` },
      articleSection: category?.name,
      keywords: p.tags.join(', '),
      wordCount: text.split(' ').length,
      image: p.cover ? abs(p.cover.url) : abs(SITE.ogImage),
    },
    breadcrumb(path, [
      { name: 'Blog', href: '/blog/' },
      ...(category ? [{ name: category.name, href: category.path }] : []),
      { name: p.title, href: path },
    ]),
  ];
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
    });
  }
  return {
    slug: p.slug,
    path,
    url,
    title: p.title,
    seo_title: p.seoTitle,
    description: p.description,
    category,
    tags: p.tags,
    author: { name: p.author, type: 'organization' },
    cover: p.cover ?? null,
    html: p.html,
    toc,
    word_count: text.split(' ').length,
    reading_minutes: p.readingMinutes,
    faq,
    noindex: false,
    published_at: p.publishedAt,
    updated_at: p.updatedAt ?? null,
    schema: { '@context': 'https://schema.org', '@graph': graph },
    markdown: '',
  };
}

function localBlog(): Blog {
  const posts = LOCAL_POSTS.map(toPost).sort(byDate);
  const categories = LOCAL_CATEGORIES.map((c) => localCategory(c.slug)!);
  const blogUrl = abs('/blog/');
  return withCounts({
    enabled: true,
    site: { name: SITE.name, url: `${SITE.url}/`, language: SITE.language, logo: abs(SITE.logo.src), organization_id: ORG_ID },
    blog: {
      path: '/blog/',
      url: blogUrl,
      title: BLOG_META.title,
      description: BLOG_META.description,
      rss: abs('/blog/rss.xml'),
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Blog',
            '@id': `${blogUrl}#blog`,
            url: blogUrl,
            name: `${BLOG_META.title} | ${SITE.name}`,
            description: BLOG_META.description,
            inLanguage: SITE.language,
            publisher: { '@id': ORG_ID },
            blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: p.url, datePublished: p.published_at })),
          },
          breadcrumb('/blog/', [{ name: 'Blog', href: '/blog/' }]),
        ],
      },
    },
    categories,
    tags: [],
    posts,
    redirects: [],
    indexnow_key: null,
    trailing_slash: true,
  });
}
