/**
 * ============================================================================
 *  AZONOSÍTÓK ÉS FUNKCIÓK – EGY HELYEN
 * ============================================================================
 *  Itt adod meg a WeboldaltMost platform azonosítóit (mérőkód, űrlapok,
 *  időpontfoglalás), a külső mérőkódokat (GTM, GA4, Meta Pixel …) és a
 *  kereső-ellenőrző kódokat. Egyik sem titok, mind látszik a weboldal forrásában.
 *
 *  Üresen hagyott azonosító = az adott funkció kimarad, az oldal hibátlanul
 *  buildel (pl. üres űrlap-azonosítónál egy email-es tartalék doboz jelenik meg).
 *
 *  Módosítás után: `npm run build` (vagy commit + push → a Cloudflare újraépít).
 * ============================================================================
 */

/**
 * A weboldal mérőkódja a WeboldaltMost platformon.
 * Admin → Weboldalak → az oldal → „Látogatottság mérése”.
 *
 * Ez kapcsolja be: statisztika, sütisáv, chat buborék, popupok, blog a platformról,
 * jogi dokumentumok (ha a FEATURES-ben engedélyezed).
 */
export const WM_SITE = 'a8fusmxinneq';

/**
 * Űrlap-azonosítók (Űrlap szerkesztése → „Beépítés a weboldalba”).
 * Egy azonosító több helyen is használható. Üres = email-es tartalék jelenik meg.
 */
export const FORMS = {
  /** Árajánlatkérő űrlap (/arajanlatkeres/, főoldal, szolgáltatásoldalak, árak) */
  ajanlatkeres: '01m8xx3wb9nzfy2bcjpntdw5e8',
  /** Kapcsolatfelvételi űrlap (/kapcsolat/, időpontfoglalás tartalék). Üresen hagyva az árajánlatkérő űrlap jelenik meg helyette. */
  kapcsolat: '01mah1w2yk9xtsxekgtj39jxew',
  /** Hírlevél-feliratkozás (blog, cikkek alja, lábléc) */
  hirlevel: '01m9bkqaw4wa6afapnm38t9ahb',
} as const;

/**
 * Online időpontfoglalás (Ügyfélpanel → Foglalások → Beállítások → „Beillesztés a weboldalba”).
 * client: az ügyfél azonosítója. service: előre kiválasztott szolgáltatás (opcionális).
 */
export const BOOKING = {
  client: '',
  service: '',
} as const;

/**
 * Sikeres űrlapküldés után ide irányítjuk a látogatót.
 * Üres string = a panelen beállított köszönő szöveg / köszönőoldal érvényes.
 * A hírlevél-feliratkozás után a ?tipus=hirlevel paraméterrel jön, így más szöveget mutat.
 */
export const FORM_SUCCESS_REDIRECT = '/megerosites/';

/**
 * Külső mérőkódok – HELYI betöltéssel, saját sütisávval.
 *
 * FONTOS: ha a mérőkódokat a WeboldaltMost platformon adod meg
 * (Beállítások → Integrációk → Mérőkódok), akkor ITT HAGYD ÜRESEN mindet,
 * különben két sütisáv jelenne meg. A platform sütisávja a WM_SITE-tal együtt töltődik.
 *
 * A kódok csak a látogató hozzájárulása után indulnak (GDPR).
 */
export const TRACKING = {
  /** Google Tag Manager, pl. 'GTM-XXXXXXX' */
  gtmId: 'GTM-WZXFPR96',
  /** Google Analytics 4, pl. 'G-XXXXXXXXXX' (ha GTM-ből töltöd, hagyd üresen) */
  ga4Id: '',
  /** Meta (Facebook) Pixel azonosító */
  metaPixelId: '29018976357690080',
  /** Microsoft Clarity azonosító */
  clarityId: '',
} as const;

/** Kereső-ellenőrző kódok (csak a content="…" értéke kell) */
export const VERIFICATION = {
  /** Google Search Console – HTML címke módszer */
  google: '',
  /** Bing Webmaster Tools */
  bing: '',
  /** Meta domain-ellenőrzés */
  facebook: '',
} as const;

/** Funkciók be/ki kapcsolása */
export const FEATURES = {
  /** Blog a WeboldaltMost platformról (WM_SITE kell hozzá). Ha ki van kapcsolva, a helyi cikkek látszanak. */
  blogFromPlatform: true,
  /**
   * A helyi (src/content/blog-local.ts) cikkek akkor is megmaradjanak, ha a platform blogja be van kapcsolva.
   * Azonos címnél (slug) a platform cikke nyer – így a régi cikk URL-je soha nem tűnik el.
   */
  keepLocalPosts: false,
  /** Adatkezelési + süti tájékoztató a platformról (Pro csomag, WM_SITE kell). Ki: a saját szöveg látszik. */
  legalFromPlatform: false,
  /** „Építette és karbantartja: WeboldaltMost” sáv a lap alján */
  creditBar: false,
  /** Alsó, mobilos „Díjmentes árajánlat” sáv */
  mobileCtaBar: true,
} as const;

/** Segédfüggvények – nem kell módosítani */
export const hasPlatform = WM_SITE.trim().length > 0;
export const hasLocalTracking = Object.values(TRACKING).some((v) => v.trim().length > 0);