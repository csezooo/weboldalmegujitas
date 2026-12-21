/**
 * GYAKORI KÉRDÉSEK – a /gyik/ oldal és a főoldal is innen dolgozik.
 * home: true → a főoldalon is megjelenik. A válaszban használható egyszerű HTML (pl. <a href="/arak/">).
 * Minden kérdés automatikusan bekerül a FAQPage schema.org adatokba.
 */
import type { Faq } from '../lib/seo';

export type FaqGroup = { id: string; title: string; items: (Faq & { home?: boolean })[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'altalanos',
    title: 'Általános kérdések',
    items: [
      {
        home: true,
        q: 'Mit jelent pontosan a weboldal megújítás?',
        a: 'A meglévő weboldalad átfogó modernizálását: új, bizalomkeltő megjelenést, gyorsabb technikát, mobilbarát elrendezést, átgondoltabb felépítést és technikai SEO-t. A domain, a jól működő tartalmak és a Google-ben megszerzett helyezések megmaradnak.',
      },
      {
        home: true,
        q: 'Mikor látom, milyen lenne a megújított weboldalam?',
        a: 'Már másnap. Az ajánlatkérés után <strong>24 órán belül elküldjük a megújított weboldalad első tervezetét</strong>, konkrét javaslatokkal és a fix árajánlattal együtt. Így nem csak egy árat látsz, hanem azt is, mit kapsz érte. Ez ingyenes és semmilyen kötelezettséggel nem jár.',
      },
      {
        home: true,
        q: 'Miért jobb megújítani a weboldalt, mint újat csináltatni?',
        a: 'Mert a meglévő oldaladban érték van: a domain előzménye, a keresőkben elért helyezések, a tartalmak és az ügyfeleid által ismert webcím. A megújítással ezeket megtartjuk, ezért jellemzően gyorsabb, olcsóbb és kisebb kockázatú, mint a nulláról induló új weboldal. Új oldalt akkor javaslunk, ha új márkával vagy vállalkozással indulsz.',
      },
      {
        q: 'Milyen weboldalakat vállaltok?',
        a: 'Bemutatkozó oldalakat, szolgáltatói weboldalakat, webshopokat és foglalási rendszerrel működő oldalakat. Leggyakrabban WordPress (Elementor, WP Bakery, WooCommerce) alapú oldalakkal dolgozunk, de más rendszerekre épülő weboldalakat is megvizsgálunk.',
      },
      {
        q: 'Más készítette a weboldalamat. Akkor is meg tudjátok újítani?',
        a: 'Igen, a legtöbb projektünk ilyen. Az első tervezet előtt megnézzük a technikai alapokat, és megmondjuk, mi tartható meg és mit érdemes cserélni.',
      },
    ],
  },
  {
    id: 'seo',
    title: 'SEO és Google-helyezés',
    items: [
      {
        home: true,
        q: 'Elveszítem a Google-helyezéseimet a megújítással?',
        a: 'Pont ennek a megelőzése a megújítás egyik fő előnye. Ahol lehet, megtartjuk az URL-eket; ahol változnak, 301-es átirányítást állítunk be. Emellett technikai SEO-t, strukturált adatokat és sitemapot is beállítunk, ami a megújítás után jellemzően javítja a láthatóságot.',
      },
      {
        q: 'Kell új domaint vásárolnom?',
        a: 'Nem, és keresőoptimalizálási szempontból nem is javasoljuk. A meglévő webcímed megmarad – a látogatók egyszerűen egy modernebb oldalt látnak ugyanott.',
      },
      {
        q: 'Mit jelent a technikai SEO a gyakorlatban?',
        a: 'Helyes címsor-struktúrát (H1, H2, H3), egyedi title és meta leírást, kép alt-szövegeket, schema.org adatokat, sitemap.xml-t és robots.txt-t, gyors betöltést, mobilbarát megjelenést és jó belső linkelést. Mindezt minden <a href="/">weboldal megújítás</a> tartalmazza.',
      },
    ],
  },
  {
    id: 'ar-ido',
    title: 'Ár és határidő',
    items: [
      {
        q: 'Van lehetőség díjmentes weboldal megújításra?',
        a: 'Igen. Ilyenkor a weboldaladat díjmentesen megújítjuk és átköltöztetjük a saját rendszerünkbe – a tartalmakkal, az URL-ekkel, az átirányításokkal és a SEO-beállításokkal együtt –, a folyamatos üzemeltetésért és karbantartásért pedig havi díjat kérünk (9 990 Ft/hó-tól). Ha hosszú távra tervezel, az egyszeri díjas megújítás általában kifizetődőbb. Részletek az <a href="/arak/">Árak</a> oldalon.',
      },
      {
        home: true,
        q: 'Mennyibe kerül egy weboldal megújítása?',
        a: 'A legtöbb megújítás 150 000 és 300 000 Ft között mozog – a pontos ár az aloldalak számától, a szükséges funkcióktól és a tartalmi munkától függ. Az első tervezettel együtt, 24 órán belül részletes, fix árajánlatot küldünk. Bővebben az <a href="/arak/">Árak</a> oldalon.',
      },
      {
        q: 'Mennyi ideig tart a megújítás?',
        a: 'Az első tervezetet 24 órán belül megkapod. A teljes megújítás egy kisebb bemutatkozó oldalnál jellemzően néhány hét, egy több tucat aloldalas weboldal vagy webshop hosszabb időt igényel. A pontos ütemezést az egyeztetéskor rögzítjük.',
      },
      {
        q: 'Működik az oldalam a megújítás ideje alatt?',
        a: 'Igen. Nagyobb átalakításnál külön tesztkörnyezetben (staging) dolgozunk, így az élő oldal végig elérhető marad, és a megkeresések sem állnak le.',
      },
      {
        q: 'Mit kell előkészítenem?',
        a: 'Elég, ha kitöltöd az ajánlatkérő űrlapot a weboldalad címével – 24 órán belül jön az első tervezet. Az egyeztetés után kérhetünk hozzáféréseket (tárhely, admin felület), képeket vagy szöveges anyagokat – ebben is segítünk.',
      },
    ],
  },
  {
    id: 'utana',
    title: 'Az átadás után',
    items: [
      {
        home: true,
        q: 'Tudom majd magam szerkeszteni az oldalt?',
        a: 'Igen. Olyan felületet adunk át, amelyen a szövegeket és képeket egyszerűen módosíthatod. Ha nem szeretnél vele foglalkozni, a karbantartási szolgáltatás keretében elvégezzük helyetted.',
      },
      {
        q: 'Vállaltok karbantartást a megújítás után?',
        a: 'Igen: technikai frissítések, biztonsági mentések, hibajavítás, tartalmi módosítások és folyamatos felügyelet. Részletek a <a href="/karbantartas/">Karbantartás</a> oldalon.',
      },
      {
        q: 'Kié lesz a weboldal és a tartalom?',
        a: 'A tiéd. Az általad biztosított és az általunk létrehozott tartalmak is a te tulajdonodat képezik (ld. ÁSZF).',
      },
    ],
  },
];

export const ALL_FAQ: Faq[] = FAQ_GROUPS.flatMap((g) => g.items);
export const HOME_FAQ: Faq[] = FAQ_GROUPS.flatMap((g) => g.items.filter((i) => i.home));
