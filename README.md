# weboldalmegujitas.hu – Astro weboldal (v2)

Astro 7 + Tailwind CSS 4 + `@weboldaltmost/astro-kit`. Statikus build → Cloudflare Pages (elsődleges), Vercel (tartalék).

## Gyors indulás

```bash
npm install          # függőségek
npm run images       # a képek letöltése a jelenlegi élő oldalról (ld. lent!)
npm run dev          # fejlesztői szerver: http://localhost:4321
npm run build        # éles build a dist mappába
npm run preview      # a kész build megnézése
npm run check        # típusellenőrzés
```

Node: 22.23.4 vagy újabb (`.nvmrc` / `.node-version`).

> **Képek – fontos:** az `npm run images` a JELENLEGI élő oldalról tölti le a képeket (logó, munkák, háttér, favicon).
> Futtasd le **még az új oldal élesítése előtt**, utána commitold a `public/images` mappát. Ha valamelyik nem jön le,
> másold be kézzel a régi projekt `src/assets` mappájából ugyanazon a néven (a lista: `src/content/images.ts`).

## Hol mit szerkesztesz?

| Mit | Fájl |
| --- | --- |
| **Minden azonosító** (mérőkód, űrlapok, foglalás, GTM, Pixel, GA4, Clarity, Search Console) és funkciókapcsolók | `src/wm.config.ts` |
| Cégadatok, email, telefon, menü, lábléc, fő CTA, **a „24 órán belül első tervezet” ígéret szövege** (`PROMISE`) | `src/content/site.ts` |
| Főoldal szövegei | `src/content/home.ts` |
| Szolgáltatásoldalak (`/szolgaltatasok/…` – WordPress és webshop megújítás), a „jelek” interaktív blokk szövegei is | `src/content/services.ts` |
| Esettanulmányok (`/munkaink/…`) | `src/content/projects.ts` |
| Karbantartás oldal (az állapotfigyelő ábra adatai: `risks.decay`) | `src/content/maintenance.ts` |
| Árak (egyszeri díjas csomagok, **díjmentes megújítás havidíjjal**, összehasonlítás, költség-ábra), Folyamat, Rólunk, Kapcsolat, Árajánlatkérés, Időpontfoglalás, Vélemények, Megerősítés, 404 | `src/content/pages.ts` |
| Gyakori kérdések (főoldal + /gyik/ + schema) | `src/content/faq.ts` |
| Az oldal alján lévő narancs CTA sáv (alapszöveg) | `src/components/layout/Footer.astro` – oldalanként a `<Layout cta={{ title, text }}>` írja felül |
| **Szekció háttérképek** – fájlnevek listája | `src/content/backgrounds.ts` |
| Képek listája + alt szövegek | `src/content/images.ts` |
| Jogi szövegek | `src/content/legal/*.ts` |
| Helyi (tartalék) blogcikkek | `src/content/blog-local.ts` |
| Színek, betűk (Tailwind téma) | `src/styles/global.css` (`@theme`) |
| WeboldaltMost widgetek stílusa (űrlap, foglaló, sütisáv, chat, popup, blog, jogi) | `src/styles/wm-widgets.css` |

Minden oldalnak egy H1-e van, a szekciók H2–H3 szerkezetűek; a szöveg cseréje nem rontja el a struktúrát.
A morzsamenü nem látszik a felületen, de a BreadcrumbList schema minden aloldalon benne van (SEO).

## Szekció háttérképek

A hero-k (oldalak teteje) és a lábléc szándékosan háttérkép nélküliek. A további szekciók közül sok **háttérkép-hely**:
ha a `public/images/hatterek/` mappába bemásolsz egy képet a megfelelő néven, a következő buildnél megjelenik
(sötét átmenettel, hogy a szöveg olvasható maradjon). Amíg nincs kép, a szekció a megszokott hátterével látszik –
semmi nem utal rá, hogy oda kép kerülhetne.

- **Hol vannak a helyek?** `npm run dev`, majd nyisd meg az oldalt `?hatterek` végződéssel
  (pl. `http://localhost:4321/arak/?hatterek`) – szaggatott keret és a pontos fájlnév jelzi őket. Élesben ez soha nem látszik.
- Fájlnevek: `src/content/backgrounds.ts` (pl. `fooldal-problemak.webp`, `karbantartas-kockazatok.webp`,
  `arak-ket-ut.webp`, `ajanlatkeres-fooldal.webp`).
- Formátum: `.webp` ajánlott (`.jpg`, `.png`, `.avif` is jó), kb. 1920×1080, 200–400 KB.
- Képenként állítható átlátszóság és fókuszpont ugyanott (`BACKGROUNDS`).

## Űrlapok

Csak két űrlap van: **árajánlatkérés** (`/arajanlatkeres/`, főoldal, szolgáltatásoldalak, árak) és **kapcsolatfelvétel**
(`/kapcsolat/`), plusz a **hírlevél**-feliratkozás. Az azonosítóik: `src/wm.config.ts` → `FORMS`.
A régi `/ingyenes-weboldal-audit/`, `/audit` és `/arajanlat` címek 301-gyel az `/arajanlatkeres/` oldalra visznek.

## WeboldaltMost platform

Az azonosítókat a `src/wm.config.ts`-ben adod meg – **üresen hagyva is hibátlanul buildel**:

- `WM_SITE` (mérőkód) → statisztika, sütisáv, chat buborék, popupok, platform blog, (opcionálisan) jogi dokumentumok.
- `FORMS.*` → űrlapok. Üres azonosítónál email-es tartalékdoboz jelenik meg. Egy azonosító több helyen is használható.
- `BOOKING.client` → időpontfoglaló a `/idopontfoglalas/` oldalon (üresen: üzenetküldő űrlap).
- `FORM_SUCCESS_REDIRECT` → sikeres küldés után ide visz (alapból `/megerosites/`, `?tipus=` szerinti szöveggel).

**Blog:** a cikkeket a panelen írod (Marketing → Blog). Ha `WM_SITE` ki van töltve és `FEATURES.blogFromPlatform = true`,
a build a platformról tölti le őket; a helyi cikkek (`blog-local.ts`) is megmaradnak (`keepLocalPosts`), azonos slugnál a
platformé nyer – így a régi `/blog/honnan-tudod-hogy-elavult-a-weboldalad/` URL soha nem tűnik el. Kategóriaoldal:
`/blog/kategoria/{slug}/`, előnézet: `/blog/elonezet/`. A panelen állítsd be a köszönőoldalt és a Cloudflare Pages projekt nevét.

> Ha a platform be van kapcsolva és build közben nem érhető el, a kit szándékosan leállítja a buildet
> (a Cloudflare ilyenkor a régi, működő változatot hagyja kint).

**Mérőkódok:** jelenleg a `TRACKING`-ben a régi oldal GTM és Meta Pixel azonosítói vannak, saját sütisávval
(hozzájárulás után töltenek be; a régi oldalon adott döntéseket is felismeri). Ha a kódokat inkább a platformon kezeled
(Beállítások → Integrációk → Mérőkódok), itt töröld ki őket – különben két sütisáv jelenne meg.

**Kit frissítése:** `npm install github:csezooo/astro-kit#vX.Y.Z`, majd build.

## SEO – ami be van építve

- Egyedi title / meta leírás / canonical / Open Graph / Twitter minden oldalon, `og-image.png` (1200×630).
- schema.org @graph minden oldalon: ProfessionalService + WebSite + WebPage + BreadcrumbList, oldalanként
  Service, FAQPage, HowTo, ItemList, Article (esettanulmány), BlogPosting, CollectionPage, AboutPage, ContactPage.
  (Szándékosan nincs Offer/Product.)
- `sitemap-index.xml` (a noindex oldalak nélkül), `robots.txt`, `llms.txt` (automatikusan a tartalmi fájlokból),
  `blog/rss.xml`, `site.webmanifest`.
- Belső linkhálózat: szolgáltatás ↔ esettanulmány ↔ blog ↔ árajánlatkérés; morzsamenü mindenhol.
- Megtartott URL-ek: minden régi sitemap-cím (perjellel, `trailingSlash: 'always'`), a régi `/#ajanlatkeres` horgony is él.
- Helyi Poppins betűtípus (nincs Google Fonts hívás), képek méretezve, lusta betöltés, reduced-motion támogatás.

## Élesítés

**Cloudflare Pages:** Framework preset `Astro`, Build command `npm run build`, Output `dist`,
környezeti változó `NODE_VERSION` = `22.23.5`. Custom domain: `weboldalmegujitas.hu` + `www` (a `www` → apex átirányítás
a Cloudflare-ben, mert a canonical a `https://weboldalmegujitas.hu`). Fejlécek: `public/_headers`, átirányítások: `public/_redirects`.

**Vercel (tartalék):** a `vercel.json` mindent beállít (framework, output, perjel, fejlécek, átirányítások).
Megjegyzés: a blog megváltozott címeinek automatikus átirányításait a kit csak a Cloudflare `_redirects` fájljába írja.

Élesítés után: Search Console → sitemap beküldése (`/sitemap-index.xml`), a `VERIFICATION.google` kitöltése.

## Mappaszerkezet

```
src/
  wm.config.ts          ← azonosítók, funkciók
  content/              ← minden szöveg és kép adata (.ts)
  layouts/Layout.astro  ← közös SEO-fej, mérés, fejléc/lábléc
  components/
    layout/  ui/  sections/  graphics/  blog/  forms/
  pages/                ← útvonalak (index, szolgaltatasok/, munkaink/, blog/, …, 404, megerosites)
  lib/seo.ts            ← schema.org építőkockák
  lib/blog.ts           ← platform blog + helyi cikkek egyben
  styles/
public/                 ← képek, og-image, _headers, _redirects, manifest
scripts/download-images.mjs
```
