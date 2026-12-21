/**
 * KÉPEK – egy helyen.
 *
 *  src     → hol van a képfájl a public mappán belül (ezt használja az oldal)
 *  remote  → honnan tölti le az `npm run images` parancs (ha a fájl még nincs meg)
 *  alt     → alternatív szöveg (SEO + akadálymentesség) – mindig írd le, mi látszik a képen
 *
 * Új kép: tedd a public/images mappába, vagy add meg a `remote` címét és futtasd: npm run images
 * Saját képre csere: írd felül a fájlt ugyanazon a néven, vagy írd át az src-t.
 *
 * FONTOS: a `remote` címek a JELENLEGI élő oldalról töltenek. Az `npm run images` parancsot
 * még az új oldal élesítése ELŐTT futtasd le (utána ezek a régi címek megszűnnek).
 */

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  remote?: string;
};

const OLD = 'https://weboldalmegujitas.hu';

export const IMAGES = {
  logo: {
    src: '/images/logo.webp',
    alt: 'Weboldalmegújítás logó',
    width: 500,
    height: 200,
    remote: `${OLD}/_astro/logo.C0P9UwIO_Z1T9NhX.webp`,
  },
  reasonBg: {
    src: '/images/reasonbg.webp',
    alt: 'Absztrakt háttér – miért éri meg megújítani a weboldalt',
    width: 2000,
    height: 1500,
    remote: `${OLD}/_astro/reasonbg.Ciff54YK_ZWJfNE.webp`,
  },
  ilonaSzabo: {
    src: '/images/munkaink/ilonaszabo.webp',
    alt: 'Szabó Ilona divattervező megújított weboldala és webshopja asztali és mobil nézetben',
    width: 1500,
    height: 1000,
    remote: `${OLD}/_astro/ilonaszabo.Dpccz9aP_1wgAzT.webp`,
  },
  idekor: {
    src: '/images/munkaink/idekor.webp',
    alt: 'Az iDekor reklámkivitelező cég megújított, Elementorral újraépített weboldala',
    width: 1500,
    height: 1000,
    remote: `${OLD}/_astro/idekor.C1q0eO96_Z2p0SXT.webp`,
  },
  prevencio: {
    src: '/images/munkaink/prevenciolatascentrum.webp',
    alt: 'A Prevenció Látásközpont megújított weboldala javított hero-szekcióval',
    width: 1500,
    height: 1000,
    remote: `${OLD}/_astro/prevenciolatascentrum.T2-rhwQV_1RCeFB.webp`,
  },
  balogLaszlo: {
    src: '/images/munkaink/baloglaszlo.webp',
    alt: 'Balog László coach megújított weboldala online időpontfoglalással',
    width: 1500,
    height: 1000,
    remote: `${OLD}/_astro/baloglaszlo.QOH6_Lb9_tTt9X.webp`,
  },
  szilani: {
    src: '/images/munkaink/szilani-beauty.webp',
    alt: 'A Szilani Beauty szépségszalon mobilbarát, megújított weboldala',
    width: 1500,
    height: 1000,
    remote: `${OLD}/_astro/szilani-beauty.EqYhp3rD_Zcsz90.webp`,
  },
} satisfies Record<string, SiteImage>;

/** Egyéb letöltendő fájlok (nem képként jelennek meg, de kellenek) */
export const EXTRA_DOWNLOADS: { path: string; remote: string }[] = [
  { path: '/favicon.png', remote: `${OLD}/favicon.png` },
];
