/**
 * schema.org (JSON-LD) építőkockák. Minden oldal egy @graph-ot kap:
 * Organization (ProfessionalService) + WebSite + WebPage + BreadcrumbList + az oldal saját elemei.
 * Szándékosan NINCS Offer / Product schema – csak Service, FAQPage, CollectionPage, Article stb.
 */
import { SITE } from '../content/site';

export type Crumb = { name: string; href: string };
export type Faq = { q: string; a: string };
type Node = Record<string, unknown>;

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export function abs(path = '/'): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE.url}${path.startsWith('/') ? '' : '/'}${path}`;
}

/** HTML címkék eltávolítása (pl. a GYIK válaszokból a schemához) */
export const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function organizationNode(): Node {
  return {
    '@type': ['ProfessionalService', 'Organization'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: SITE.alternateName,
    url: `${SITE.url}/`,
    email: SITE.email,
    ...(SITE.phone ? { telephone: SITE.phone } : {}),
    description:
      'Weboldal-megújítási szolgáltatás magyar vállalkozásoknak — elavult weboldalak modern, gyors és ügyfeleket hozó weboldallá alakítása.',
    logo: { '@type': 'ImageObject', url: abs(SITE.logo.src), width: SITE.logo.width, height: SITE.logo.height },
    image: abs(SITE.ogImage),
    areaServed: { '@type': 'Country', name: SITE.areaServed },
    priceRange: SITE.priceRange,
    knowsLanguage: ['hu'],
    sameAs: [SITE.social.facebook, SITE.social.googleReviews].filter(Boolean),
    parentOrganization: { '@type': 'Organization', name: SITE.parentBrand.name, url: SITE.parentBrand.url },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: SITE.email,
      ...(SITE.phone ? { telephone: SITE.phone } : {}),
      availableLanguage: ['Hungarian'],
      areaServed: 'HU',
    },
    knowsAbout: [
      'Weboldal megújítás', 'WordPress fejlesztés', 'Webshop fejlesztés', 'Technikai SEO',
      'Weboldal sebességoptimalizálás', 'Core Web Vitals', 'Online időpontfoglalás', 'Weboldal karbantartás',
    ],
  };
}

export function websiteNode(): Node {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    alternateName: SITE.alternateName,
    description: SITE.description,
    inLanguage: SITE.language,
    publisher: { '@id': ORG_ID },
  };
}

export function webPageNode(opts: {
  path: string;
  title: string;
  description: string;
  type?: string;
  image?: string;
  hasBreadcrumb?: boolean;
  dateModified?: string;
}): Node {
  const url = abs(opts.path);
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    inLanguage: SITE.language,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    primaryImageOfPage: { '@type': 'ImageObject', url: abs(opts.image ?? SITE.ogImage) },
    ...(opts.hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(opts.dateModified ? { dateModified: opts.dateModified } : {}),
  };
}

export function breadcrumbNode(path: string, crumbs: Crumb[]): Node {
  const all = [{ name: 'Főoldal', href: '/' }, ...crumbs];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(path)}#breadcrumb`,
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
  };
}

export function serviceNode(opts: { path: string; name: string; description: string; serviceType?: string; features?: string[] }): Node {
  return {
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType ?? opts.name,
    description: opts.description,
    url: abs(opts.path),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: SITE.areaServed },
    availableLanguage: 'hu',
    ...(opts.features?.length ? { serviceOutput: opts.features.join(', ') } : {}),
  };
}

export function faqNode(path: string, faqs: Faq[]): Node {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(f.a) },
    })),
  };
}

export function itemListNode(path: string, name: string, items: { name: string; href: string }[]): Node {
  return {
    '@type': 'ItemList',
    '@id': `${abs(path)}#list`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.href) })),
  };
}

export function howToNode(path: string, name: string, description: string, steps: { title: string; text: string }[]): Node {
  return {
    '@type': 'HowTo',
    '@id': `${abs(path)}#howto`,
    name,
    description,
    step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: stripHtml(s.text) })),
  };
}

export function caseStudyNode(opts: {
  path: string;
  title: string;
  description: string;
  image: string;
  client: string;
  industry: string;
  url?: string;
}): Node {
  return {
    '@type': 'Article',
    '@id': `${abs(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    image: abs(opts.image),
    inLanguage: SITE.language,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@id': `${abs(opts.path)}#webpage` },
    articleSection: 'Esettanulmány',
    about: {
      '@type': 'Organization',
      name: opts.client,
      ...(opts.url ? { url: opts.url } : {}),
      description: opts.industry,
    },
  };
}

/** A @graph összeállítása – undefined mezők nélkül */
export function graph(nodes: Node[]): string {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }, (_k, v) => (v === undefined ? undefined : v));
  return json.replace(/</g, '\\u003c');
}
