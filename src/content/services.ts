/**
 * SZOLGÁLTATÁSOLDALAK – /szolgaltatasok/{slug}/
 * Minden szöveg itt szerkeszthető. Új szolgáltatás: másolj le egy elemet, és adj neki új slug-ot.
 * A „signs” blokk interaktív ábrával jelenik meg (src/components/sections/SymptomStage.astro): a 6 elem sorrendje
 * megegyezik az ábrán számozott pontokkal, ezért ha módosítod, a sorrendet tartsd meg.
 */
import type { Faq } from '../lib/seo';

export type Service = {
  slug: string;
  /** Menüben, kártyán */
  name: string;
  short: string;
  icon: string;
  seoTitle: string;
  seoDescription: string;
  hero: { eyebrow: string; title: string; highlight: string; lead: string; bullets: string[] };
  intro: { title: string; paragraphs: string[] };
  signs: { title: string; lead: string; items: { icon: string; title: string; text: string; fix: string }[] };
  includes: { title: string; lead: string; items: { title: string; text: string }[] };
  steps: { title: string; items: { title: string; text: string }[] };
  projects: string[];
  faq: Faq[];
};

export const SERVICES: Service[] = [
  {
    slug: 'wordpress-weboldal-megujitas',
    name: 'WordPress weboldal megújítás',
    short: 'Elavult WordPress-oldal modernizálása: friss motor, kevesebb bővítmény, új dizájn – kiesés nélkül.',
    icon: 'layers',
    seoTitle: 'WordPress weboldal megújítás – kiesés nélkül, stagingben',
    seoDescription:
      'Elavult WordPress, WP Bakery vagy lassú Elementor oldal? Biztonságos, staging alapú megújítás: PHP- és motorfrissítés, plugin-tisztítás, új dizájn, technikai SEO.',
    hero: {
      eyebrow: 'WordPress weboldal megújítás',
      title: 'Modern WordPress oldal,',
      highlight: 'kiesés nélkül.',
      lead: 'Régi téma, elavult oldalépítő, túl sok bővítmény, lassú betöltés? Biztonságos tesztkörnyezetben újítjuk meg a WordPress-oldaladat, miközben az élő oldal végig működik és fogadja a megkereséseket.',
      bullets: ['Staging környezet', 'PHP- és WordPress-frissítés', 'Plugin-tisztítás', 'Elementor vagy blokkszerkesztő'],
    },
    intro: {
      title: 'Miért öregszik el ilyen gyorsan egy WordPress-oldal?',
      paragraphs: [
        'A WordPress a világ legnépszerűbb weboldalmotorja – éppen ezért folyamatosan fejlődik. Ha egy oldalt évekig nem frissítenek, a téma, az oldalépítő (például WP Bakery) és a bővítmények lassan elavulnak, nem kompatibilisek az újabb PHP-verziókkal, és egyre nagyobb biztonsági kockázatot jelentenek.',
        'Közben az oldal is „hízik”: felgyűlnek a már nem használt bővítmények, a nehéz képek és a felesleges kódok. Az eredmény egy lassú, nehezen szerkeszthető weboldal, ami a látogatókat és a Google-t is elriasztja.',
        'A WordPress megújítás során nem dobjuk ki a meglévő oldalt: rendbe tesszük a technikai alapokat, megtartjuk a működő tartalmakat és URL-eket, és modern, gyors, könnyen kezelhető felületet építünk rá.',
      ],
    },
    signs: {
      title: 'Ismerős valamelyik?',
      lead: 'Kattints a jelekre, és nézd meg, hol bukkannak fel egy elavult WordPress-oldalon – és mit teszünk ellenük. Ha kettő vagy több ismerős, itt az ideje a megújításnak.',
      items: [
        { icon: 'alert', title: 'Frissítési figyelmeztetések', text: 'A vezérlőpult tele van frissítésre váró témával és bővítménnyel, de félsz hozzányúlni, mert „hátha elromlik”.', fix: 'Stagingben, mentés után frissítünk mindent – az élő oldal közben zavartalanul működik.' },
        { icon: 'layers', title: 'Elavult oldalépítő', text: 'WP Bakery, régi Divi vagy egyedi téma, amit a fejlesztője már nem támogat.', fix: 'Modern, támogatott oldalépítőre (Elementor vagy blokkszerkesztő) állunk át, a tartalmak megtartásával.' },
        { icon: 'bolt', title: 'Lassú admin és oldal', text: 'A szerkesztés is kínszenvedés, a látogatóknak pedig másodpercekig tölt az oldal.', fix: 'Plugin-tisztítás, képoptimalizálás és gyorsítótár – a cél a 90+ PageSpeed pontszám.' },
        { icon: 'shield', title: 'Biztonsági aggályok', text: 'Régi PHP, elavult bővítmények, spam-regisztrációk vagy gyanús átirányítások.', fix: 'Friss PHP, megbízható bővítmények, spamvédelem és rendszeres biztonsági mentés.' },
        { icon: 'smartphone', title: 'Mobilon szétesik', text: 'A téma nem reszponzív, vagy mobilon egymásra csúsznak az elemek.', fix: 'Mobilra tervezett, reszponzív felület, amit valódi telefonokon is végigtesztelünk.' },
        { icon: 'search', title: 'Nincs komoly SEO bővítmény', text: 'Hiányzik a Rank Math vagy Yoast, a schema és a rendes sitemap.', fix: 'Rank Math beállítás, schema.org, sitemap és alt-szövegek – az URL-ek megtartásával.' },
      ],
    },
    includes: {
      title: 'Mit tartalmaz a WordPress megújítás?',
      lead: 'Technikai rendrakás és új megjelenés egy csomagban.',
      items: [
        { title: 'Teljes biztonsági mentés', text: 'Mielőtt bármihez hozzányúlnánk, a fájlokról és az adatbázisról is mentés készül.' },
        { title: 'Staging tesztkörnyezet', text: 'Az átalakítás elkülönített másolaton történik – az élő oldal végig érintetlen.' },
        { title: 'PHP- és motorfrissítés', text: 'Modern, biztonságos szerverkörnyezet, kompatibilitási teszttel.' },
        { title: 'Bővítmény-rendrakás', text: 'Kigyomláljuk a felesleges és veszélyes bővítményeket, kevesebb erőforrással.' },
        { title: 'Új dizájn és oldalépítő', text: 'Elementorral vagy a natív blokkszerkesztővel – egyszerűen szerkeszthetően.' },
        { title: 'Gyorsítás és cache', text: 'Képoptimalizálás, gyorsítótár, kódminimalizálás a jobb Core Web Vitals értékekért.' },
        { title: 'Technikai SEO', text: 'Rank Math beállítás, schema.org, alt-szövegek, sitemap, URL-ek megtartása.' },
        { title: 'Élesítés és átirányítások', text: 'Ellenőrzött élesítés, 301-es átirányítások, Search Console beküldés.' },
      ],
    },
    steps: {
      title: 'A WordPress megújítás menete',
      items: [
        { title: 'Felmérés és mentés', text: 'Felmérjük a témát, a bővítményeket, a PHP-verziót és a teljesítményt, majd teljes mentést készítünk.' },
        { title: 'Staging és kompatibilitás', text: 'Tesztkörnyezetben frissítjük a motort és a PHP-t, kiszűrjük az ütköző bővítményeket.' },
        { title: 'Új megjelenés', text: 'Az egyeztetett terv alapján újraépítjük az oldalakat modern, tagolt blokkokból.' },
        { title: 'Élesítés kiesés nélkül', text: 'Ellenőrzés után élesítünk, beállítjuk az átirányításokat és a mérést.' },
      ],
    },
    projects: ['idekor', 'ilona-szabo'],
    faq: [
      { q: 'Le kell állítani az oldalt a megújítás idejére?', a: 'Nem. Külön tesztkörnyezetben (staging) dolgozunk, és csak a kész, ellenőrzött változatot élesítjük – az élő oldal végig elérhető.' },
      { q: 'Megmaradnak a blogbejegyzéseim és az aloldalaim?', a: 'Igen. A tartalmakat átvisszük vagy megtartjuk, az URL-eket lehetőség szerint változatlanul hagyjuk, ahol pedig változnak, 301-es átirányítást állítunk be.' },
      { q: 'WP Bakeryről Elementorra váltotok?', a: 'Ha indokolt, igen – az iDekor projektben pontosan ezt tettük. A választás a weboldal méretétől és attól függ, mennyire szeretnéd magad szerkeszteni az oldalt.' },
      { q: 'Más fejlesztő készítette az oldalt. Gond?', a: 'Egyáltalán nem. Az első tervezet előtt megnézzük a technikai alapokat, és megmondjuk, mi tartható meg.' },
    ],
  },
  {
    slug: 'webshop-megujitas',
    name: 'Webshop megújítás',
    short: 'Átláthatóbb termékoldalak, egyszerűbb rendelés, gyorsabb webshop – több vásárlással.',
    icon: 'cart',
    seoTitle: 'Webshop megújítás – több rendelés, gyorsabb webáruház',
    seoDescription:
      'Webshop megújítás WooCommerce-szel: modern termékoldalak, egyszerűbb rendelési folyamat, gyors betöltés, mobilbarát vásárlás és termék-SEO. Díjmentes árajánlat, első tervezet 24 órán belül.',
    hero: {
      eyebrow: 'Webshop megújítás',
      title: 'Webshop, amiben',
      highlight: 'öröm vásárolni.',
      lead: 'Egy webshopnál minden plusz kattintás és minden másodperc pénzbe kerül. Megújítjuk a webáruházad megjelenését, termékoldalait és rendelési folyamatát, hogy a böngészőből vásárló legyen.',
      bullets: ['Modern termékoldalak', 'Egyszerűbb pénztár', 'Mobilbarát vásárlás', 'Termék-SEO'],
    },
    intro: {
      title: 'Hol veszít vásárlókat egy elavult webshop?',
      paragraphs: [
        'A webshopok többsége nem a forgalommal, hanem az átalakítással küzd: a látogató megérkezik, nézelődik, aztán a kosárig sem jut el. Ennek oka szinte mindig ugyanaz – lassú betöltés, zsúfolt termékoldalak, gyenge képek, bizalmatlanságot keltő megjelenés vagy túl bonyolult pénztár.',
        'Mobilon mindez hatványozottan igaz. A vásárlók egyre nagyobb része telefonról rendel, ahol egy apró gomb, egy szétcsúszó szűrő vagy egy hosszú űrlap azonnal elég ahhoz, hogy a kosár gazdátlanul maradjon.',
        'A webshop megújítás során a teljes vásárlói utat nézzük végig a kezdőlaptól a köszönőoldalig, és minden lépést egyszerűbbé, gyorsabbá és bizalomkeltőbbé teszünk.',
      ],
    },
    signs: {
      title: 'Jelek, hogy a webshopod megújításra szorul',
      lead: 'Ezek a leggyakoribb „csendes” bevételgyilkosok. Kattints rájuk, és megmutatjuk, hol rejtőznek a webshopban – és hogyan javítjuk őket.',
      items: [
        { icon: 'cart', title: 'Sok elhagyott kosár', text: 'A látogatók beteszik a terméket a kosárba, de a rendelésig nem jutnak el.', fix: 'Rövidebb, átlátható pénztár, kevesebb kötelező mező és bizalomépítő elemek.' },
        { icon: 'image', title: 'Gyenge termékoldalak', text: 'Kevés vagy rossz minőségű kép, hiányos leírás, nem látszik egyértelműen az ár és a szállítás.', fix: 'Nagy, éles képek, tagolt leírás, jól látható ár, szállítás és vásárlás gomb.' },
        { icon: 'smartphone', title: 'Kényelmetlen mobilon', text: 'A szűrők, a kosár vagy a pénztár mobilon nehezen használható.', fix: 'Hüvelykujjra tervezett szűrők, kosár és pénztár, valódi telefonokon tesztelve.' },
        { icon: 'bolt', title: 'Lassú kategóriaoldalak', text: 'Sok termékkel a lista másodpercekig tölt – a vásárló addigra máshol keres.', fix: 'Képoptimalizálás, gyorsítótár és könnyebb lista – a termékek azonnal megjelennek.' },
        { icon: 'search', title: 'A termékek nem jönnek fel a Google-ben', text: 'Hiányzó termékleírások, schema és technikai SEO.', fix: 'Termék-schema, egyedi leírások, keresőbarát URL-ek és Merchant-kompatibilis adatok.' },
        { icon: 'settings', title: 'Nehéz termékfeltöltés', text: 'Minden új termék vagy akció órákig tart az adminban.', fix: 'Egyszerűsített admin, sablonok és tömeges feltöltés – egy új termék percek alatt kész.' },
      ],
    },
    includes: {
      title: 'Mit tartalmaz a webshop megújítás?',
      lead: 'A teljes vásárlói út, a főoldaltól a köszönőoldalig.',
      items: [
        { title: 'Vásárlói út elemzése', text: 'Megkeressük, hol esnek ki a látogatók, és ott kezdjük a javítást.' },
        { title: 'Új termék- és kategóriaoldalak', text: 'Nagy képek, átlátható ár, szállítás és készlet, egyértelmű kosár gomb.' },
        { title: 'Egyszerűsített pénztár', text: 'Kevesebb mező, kevesebb lépés, vendégként is vásárolható rendelés.' },
        { title: 'Mobilra optimalizált vásárlás', text: 'Hüvelykujjra tervezett gombok, szűrők és kosár.' },
        { title: 'Termékfeltöltés és -leírások', text: 'Igény szerint a termékek feltöltésében és a leírások megírásában is segítünk.' },
        { title: 'Sebességoptimalizálás', text: 'Gyors listák és termékoldalak – képoptimalizálással és gyorsítótárral.' },
        { title: 'Termék-SEO', text: 'Keresőbarát URL-ek, leírások, alt-szövegek és strukturált adatok.' },
        { title: 'Egyedi rendelési folyamat', text: 'Ha a termékeid különlegesek (pl. egyedi darabok), a folyamatot is hozzájuk igazítjuk.' },
      ],
    },
    steps: {
      title: 'A webshop megújítás menete',
      items: [
        { title: 'Webshop-átvilágítás', text: 'Átnézzük a termékoldalakat, a pénztárat, a sebességet és a mobil élményt.' },
        { title: 'Vásárlói út tervezése', text: 'Megtervezzük az egyszerűbb, bizalomkeltőbb vásárlási folyamatot.' },
        { title: 'Megvalósítás', text: 'Új megjelenés, termékoldalak és pénztár – az élő bolt zavarása nélkül.' },
        { title: 'Tesztvásárlás és élesítés', text: 'Végigteszteljük a rendelést, majd élesítünk és mérünk.' },
      ],
    },
    projects: ['ilona-szabo'],
    faq: [
      { q: 'Milyen webshopmotorral dolgoztok?', a: 'Leggyakrabban WordPress + WooCommerce alapú webshopokkal. Más rendszerek esetén az első tervezet előtt megnézzük, mi a legjobb megoldás.' },
      { q: 'Megmaradnak a termékeim és a rendeléseim?', a: 'Igen. A termékadatbázist, a vásárlókat és a korábbi rendeléseket megtartjuk – a megújítás a megjelenést és a folyamatot érinti.' },
      { q: 'Kell online fizetés?', a: 'Nem feltétlenül. Szabó Ilona egyedi ruháinál szándékosan kivettük a kártyás fizetést, mert a személyes rendelés jobban illett a termékekhez. A folyamatot mindig a vásárlóidhoz igazítjuk.' },
      { q: 'Segítetek a termékfeltöltésben?', a: 'Igen, a termékek feltöltésében és a leírások megírásában is tudunk segíteni.' },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** A szolgáltatások áttekintő oldalán a karbantartás is szerepel (külön oldalon van) */
export const SERVICE_CARDS = [
  { name: 'Teljes weboldal megújítás', short: 'Új megjelenés, gyors technika, átgondolt felépítés és SEO – a domain és a helyezések megtartásával.', icon: 'refresh', href: '/' },
  ...SERVICES.map((s) => ({ name: s.name, short: s.short, icon: s.icon, href: `/szolgaltatasok/${s.slug}/` })),
  { name: 'Weboldal karbantartás', short: 'Frissítések, biztonsági mentések, hibajavítás és tartalmi módosítások havidíjas konstrukcióban.', icon: 'shield-check', href: '/karbantartas/' },
];
