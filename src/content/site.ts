/**
 * ALAPADATOK – elérhetőségek, menü, lábléc.
 * Kapcsolattartási adatként szándékosan csak az email-cím szerepel (cégnév, székhely, adószám nem jelenik meg).
 * Ami itt változik, az minden oldalon (és a schema.org adatokban) frissül.
 */

export const SITE = {
  /** A weboldal címe perjel nélkül – ebből lesznek a canonical és sitemap címek */
  url: 'https://weboldalmegujitas.hu',
  name: 'Weboldalmegújítás',
  alternateName: 'weboldalmegujitas.hu',
  /** A <title> végére kerül */
  titleSuffix: 'Weboldalmegújítás',
  tagline: 'Új életet lehelünk a weboldaladba.',
  description:
    'Meglévő weboldalakat újítunk meg: gyors, modern, mobilbarát és keresőoptimalizált oldallá alakítjuk, ami ügyfeleket hoz – a domain és a SEO-érték megtartásával.',
  locale: 'hu_HU',
  language: 'hu-HU',
  email: 'info@weboldalmegujitas.hu',
  /** Ha van telefonszám, írd be (pl. '+36 30 123 4567') – megjelenik a fejlécben, láblécben és a schemában */
  phone: '' as string,
  /** Válaszidő-ígéret, több helyen megjelenik */
  responseTime: '24 órán belül',
  country: 'HU',
  areaServed: 'Magyarország',
  priceRange: '150 000 Ft – 300 000 Ft',
  /** Alap megosztási kép (1200×630) – a public mappában */
  ogImage: '/og-image.png',
  logo: { src: '/images/logo.webp', width: 500, height: 200, alt: 'Weboldalmegújítás logó' },
  themeColor: '#0B0B0F',
  social: {
    facebook: 'https://www.facebook.com/weboldalmegujitas.hu',
    /** Google cégprofil / értékelések linkje – ha megvan, írd be */
    googleReviews: '' as string,
  },
  /** Testvéroldal (lábléc, Rólunk) */
  parentBrand: { name: 'WeboldaltMost', url: 'https://weboldaltmost.hu/' },
} as const;

export type NavItem = { label: string; href: string; description?: string; children?: NavItem[] };

/** Főmenü (fejléc). A „children” lenyíló menüt ad asztali nézetben. */
export const NAV: NavItem[] = [
  {
    label: 'Szolgáltatások',
    href: '/szolgaltatasok/',
    children: [
      { label: 'Weboldal megújítás', href: '/', description: 'Új megjelenés, gyors technika és SEO – a domain megtartásával' },
      { label: 'WordPress weboldal megújítás', href: '/szolgaltatasok/wordpress-weboldal-megujitas/', description: 'Elavult WP-oldal modernizálása kiesés nélkül' },
      { label: 'Webshop megújítás', href: '/szolgaltatasok/webshop-megujitas/', description: 'Átláthatóbb vásárlás, több rendelés' },
      { label: 'Weboldal karbantartás', href: '/karbantartas/', description: 'Frissítés, mentés, felügyelet havidíjjal' },
    ],
  },
  { label: 'Munkáink', href: '/munkaink/' },
  { label: 'Árak', href: '/arak/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Rólunk', href: '/rolunk/' },
  { label: 'Kapcsolat', href: '/kapcsolat/' },
];

/**
 * A FŐ ÍGÉRET: 24 órán belül első tervezet.
 * Ez a szöveg jelenik meg a fejlécben, a hero-ban, az aloldalak fejlécében, a CTA-kban és az űrlapok mellett.
 */
export const PROMISE = {
  hours: 24,
  /** Rövid jelvény */
  badge: 'Első tervezet 24 órán belül',
  badgeNote: 'ingyenes és kötelezettségmentes',
  /** Egy mondatban */
  short: '24 órán belül elküldjük a megújított weboldalad első tervezetét.',
  /** Hosszabb változat (CTA-k, űrlapok mellé) */
  long: 'Kérj ajánlatot, és 24 órán belül megkapod a megújított weboldalad első tervezetét – nem csak egy árajánlatot, hanem egy kézzelfogható első verziót, hogy lásd, hová tudjuk fejleszteni az oldalad.',
  href: '/arajanlatkeres/',
};

/** A fő gomb a fejlécben és sok CTA-ban */
export const PRIMARY_CTA = { label: 'Díjmentes árajánlat', href: '/arajanlatkeres/' };
export const SECONDARY_CTA = { label: 'Megnézem a munkáinkat', href: '/munkaink/' };

/** Lábléc oszlopai */
export const FOOTER_COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: 'Szolgáltatások',
    links: [
      { label: 'Weboldal megújítás', href: '/' },
      { label: 'WordPress megújítás', href: '/szolgaltatasok/wordpress-weboldal-megujitas/' },
      { label: 'Webshop megújítás', href: '/szolgaltatasok/webshop-megujitas/' },
      { label: 'Weboldal karbantartás', href: '/karbantartas/' },
    ],
  },
  {
    title: 'Hasznos',
    links: [
      { label: 'Árajánlatkérés', href: '/arajanlatkeres/' },
      { label: 'Árak', href: '/arak/' },
      { label: 'Így dolgozunk', href: '/folyamat/' },
      { label: 'Gyakori kérdések', href: '/gyik/' },
      { label: 'Munkáink', href: '/munkaink/' },
      { label: 'Vélemények és eredmények', href: '/velemenyek/' },
      { label: 'Blog', href: '/blog/' },
    ],
  },
  {
    title: 'Cég',
    links: [
      { label: 'Rólunk', href: '/rolunk/' },
      { label: 'Kapcsolat', href: '/kapcsolat/' },
      { label: 'Időpontfoglalás', href: '/idopontfoglalas/' },
      { label: 'Adatkezelési tájékoztató', href: '/adatkezelesi-tajekoztato/' },
      { label: 'Süti tájékoztató', href: '/suti-tajekoztato/' },
      { label: 'Jogi nyilatkozat', href: '/jogi-nyilatkozat/' },
      { label: 'ÁSZF', href: '/aszf/' },
    ],
  },
];

