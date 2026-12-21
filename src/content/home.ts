/**
 * FŐOLDAL SZÖVEGEI
 * Minden szöveg itt szerkeszthető. A <strong> és <br> HTML-címkék használhatók a html: kezdetű mezőkben.
 */

export const HOME = {
  seo: {
    title: 'Weboldal megújítás | Modern weboldal, ami ügyfeleket hoz',
    description:
      'Elavult a weboldalad? Megújítjuk: gyors, mobilbarát, keresőoptimalizált oldal a domain és a SEO-érték megtartásával. Az első tervezetet 24 órán belül elküldjük.',
  },

  hero: {
    titleLine1: 'Új életet lehelünk',
    titleLine2: 'a weboldaladba.',
    lead:
      'Meglévő weboldalakat újítunk meg, és alakítunk át gyors, modern és ügyfeleket hozó oldallá – úgy, hogy közben megmarad a domained, a Google-ben megszerzett helyezésed és minden, ami eddig is jól működött.',
    primary: { label: 'Díjmentes árajánlatot kérek', href: '/arajanlatkeres/' },
    secondary: { label: 'Megnézem a munkáinkat', href: '/munkaink/' },
    bullets: ['Modern & reszponzív', 'SEO optimalizált', 'Gyors betöltés', 'Könnyen kezelhető'],
    /** A hero alatti kiemelt ígéret-kártya */
    promiseTitle: 'Első tervezet 24 órán belül',
    promiseText: 'Kérj ajánlatot, és holnapra megkapod a megújított weboldalad első verzióját – ingyen, kötelezettség nélkül.',
  },

  /** Valós számok a korábbi projektekből (Munkáink oldal) */
  stats: [
    { value: 170, suffix: '+', label: 'megújított aloldal', note: '5 bemutatott projektben' },
    { value: 45000, suffix: '+', label: 'szó új, keresőbarát tartalom', note: 'szövegírás és bővítés' },
    { value: 300, suffix: '+', label: 'online időpontfoglalás', note: 'egyetlen ügyfélnél' },
    { value: 68, suffix: '%', label: 'gyorsabb betöltés', note: 'a legjobb eredményünk' },
  ],

  /** „24 óra alatt az első tervezet” szekció */
  promise: {
    eyebrow: 'A mi ígéretünk',
    title: 'Holnapra már látod, milyen lehetne a weboldalad.',
    lead: 'Nem hetekig tartó egyeztetéssel kezdünk. Kitöltöd az űrlapot, mi pedig 24 órán belül elküldjük a megújított weboldalad első tervezetét – hogy ne csak egy árat láss, hanem azt is, mit kapsz érte.',
    steps: [
      { time: '0. óra', title: 'Kitöltöd az űrlapot', text: 'Elég a weboldalad címe és pár mondat arról, mit szeretnél.', icon: 'send' },
      { time: '2. óra', title: 'Átnézzük az oldalad', text: 'Sebesség, mobil, SEO, felépítés – minden fontos szempont.', icon: 'search' },
      { time: '12. óra', title: 'Megtervezzük', text: 'Elkészítjük a megújított főoldal első vázlatát a te tartalmaiddal.', icon: 'layout' },
      { time: '24. óra', title: 'Megkapod az első tervezetet', text: 'Emailben küldjük, árajánlattal és javaslatokkal együtt.', icon: 'sparkles' },
    ],
    note: 'Ingyenes és kötelezettségmentes – ha nem tetszik, nem kell továbblépned.',
    cta: { label: 'Kérem az első tervezetet', href: '/arajanlatkeres/' },
  },

  explainer: {
    eyebrow: 'Mi az a weboldal megújítás?',
    title: 'Nem kezdjük elölről. Továbbfejlesztjük, ami már a tiéd.',
    lead:
      'A weboldal megújítás a meglévő oldalad átfogó modernizálása: új megjelenés, gyorsabb technika, átgondoltabb felépítés és több megkeresés – anélkül, hogy elveszítenéd, amit az évek alatt felépítettél. Kattints a lépésekre, és nézd meg a weboldaladon!',
    columns: [
      {
        icon: 'shield-check',
        title: 'Megtartjuk',
        text: 'Amit már felépítettél, az érték – ezért megőrizzük.',
        items: ['A domaint és a megszokott webcímet', 'A Google-ben megszerzett helyezéseket', 'A jól működő tartalmakat és aloldalakat', 'Az URL-struktúrát (vagy átirányítjuk)'],
        outcome: 'Az ügyfeleid és a Google is ugyanott találnak meg – csak egy jobb weboldalt látnak.',
      },
      {
        icon: 'refresh',
        title: 'Lecseréljük',
        text: 'Ami visszahúz, attól megszabadulunk.',
        items: ['Az elavult, bizalmatlanságot keltő dizájnt', 'A lassú, túlterhelt technikát', 'A mobilon szétcsúszó elrendezést', 'A felesleges bővítményeket és hibákat'],
        outcome: 'Eltűnik minden, ami miatt a látogatók eddig a konkurenciát választották.',
      },
      {
        icon: 'sparkles',
        title: 'Hozzáadjuk',
        text: 'Amitől a weboldal végre ügyfeleket hoz.',
        items: ['Egyértelmű cselekvésre ösztönző gombokat', 'Technikai SEO-t és schema.org adatokat', 'Online ajánlatkérést vagy időpontfoglalást', 'Mérhetőséget: látod, mi működik'],
        outcome: 'A weboldalad végre dolgozik helyetted: megkereséseket és foglalásokat hoz.',
      },
    ],
  },

  problems: {
    eyebrow: 'Miért fontos?',
    title: 'A régi weboldalad többet árt, mint használ.',
    titleHighlight: 'többet árt,',
    lead:
      'A látogatók néhány másodperc alatt eldöntik, maradnak-e. Ha a weboldalad nem kelt bizalmat, nem működik jól mobilon vagy lassan tölt be, a potenciális ügyfél egyszerűen a konkurenciát választja.',
    items: [
      {
        icon: 'bolt',
        visual: 'speed',
        title: 'Lassú betöltés',
        stat: '+32%',
        statLabel: 'lepattanási esély',
        text: 'Ha a betöltés 1 másodpercről 3-ra nő, 32%-kal nő az esélye, hogy a látogató elhagyja az oldalt. 5 másodpercnél ez már +90%.',
      },
      {
        icon: 'layout',
        visual: 'design',
        title: 'Elavult dizájn',
        stat: '75%',
        statLabel: 'a dizájn alapján ítél',
        text: 'A felhasználók többsége a megjelenés alapján dönti el, mennyire hiteles egy vállalkozás – még mielőtt elolvasná a tartalmat.',
      },
      {
        icon: 'smartphone',
        visual: 'mobile',
        title: 'Nem mobilbarát',
        stat: '50%+',
        statLabel: 'mobilról érkezik',
        text: 'Magyarországon a forgalom több mint fele telefonról jön. Ha ott nem átlátható az oldalad, jóval kevesebben keresnek meg.',
      },
      {
        icon: 'target',
        visual: 'leads',
        title: 'Nem hoz megkeresést',
        stat: '10 mp',
        statLabel: 'ennyi a türelem',
        text: 'Egy szép oldal ügyfelek nélkül semmit sem ér. Ha nincs egyértelmű út a jelentkezésig, a látogató továbbáll.',
      },
    ],
    source: 'Források: Google/SOASTA (2017), Stanford Web Credibility Project, StatCounter (Magyarország, 2026).',
    cta: { label: 'Kérem az első tervezetet 24 órán belül', href: '/arajanlatkeres/' },
  },

  /** „Mit kapsz?” – lenyíló lista + jobb oldali animált kijelző (panel: design | speed | mobile | seo | admin | support) */
  benefits: {
    eyebrow: 'Eredmény',
    title: 'Mit kapsz a weboldal megújításával?',
    lead: 'Nem csak szebb oldalt – mérhető eredményeket. Kattints a pontokra, és nézd meg, mit jelentenek a gyakorlatban.',
    tag: 'Minden megújításban benne van',
    items: [
      {
        icon: 'layout', panel: 'design', title: 'Modern, egyedi design',
        text: 'Olyan megjelenés, ami szakértelmet és bizalmat sugall már az első pillanatban – a márkádhoz igazítva, nem sablonból.',
        points: ['A márkád színeihez és stílusához igazított dizájn', 'Tagolt, könnyen áttekinthető tartalmak', 'Bizalomépítő elemek: referenciák, eredmények, garanciák'],
      },
      {
        icon: 'bolt', panel: 'speed', title: 'Villámgyors betöltés',
        text: 'Optimalizált képek, kód és gyorsítótár, hogy a látogatóid ne várjanak feleslegesen – és a Google is előrébb soroljon.',
        points: ['Képoptimalizálás WebP formátumban', 'Gyorsítótár és kódminimalizálás', 'Core Web Vitals mérés előtte és utána'],
      },
      {
        icon: 'smartphone', panel: 'mobile', title: 'Mobilbarát megjelenés',
        text: 'A látogatók több mint fele telefonról érkezik. Nálunk a mobil nézet nem utólagos kiegészítés, hanem az első szempont.',
        points: ['Hüvelykujjra tervezett gombok és menü', 'Egy kattintásos hívás és ajánlatkérés', 'Tökéletes nézet telefonon, tableten, asztali gépen'],
      },
      {
        icon: 'search', panel: 'seo', title: 'SEO alapok',
        text: 'Keresőoptimalizált szerkezet és strukturált adatok, hogy a Google-ben és az MI-alapú keresőkben is könnyebben megtaláljanak.',
        points: ['Egyedi címek, leírások, H1–H3 struktúra', 'Schema.org, sitemap, robots.txt, llms.txt', 'A régi URL-ek megtartása vagy átirányítása'],
      },
      {
        icon: 'settings', panel: 'admin', title: 'Könnyen kezelhető',
        text: 'Egyszerű kezelőfelület: egy helyen látod az érdeklődőket, foglalásokat és a látogatottságot, és magad is frissíthetsz tartalmat.',
        points: ['Űrlapok, érdeklődők és foglalások egy helyen', 'Blog és tartalmak szerkesztése egyszerűen', 'Havi összefoglaló a weboldalad eredményeiről'],
      },
      {
        icon: 'users', panel: 'support', title: 'Folyamatos támogatás',
        text: 'Nem hagyunk magadra az élesítés után sem: kérésre karbantartjuk, frissítjük és fejlesztjük a weboldaladat.',
        points: ['Frissítések és biztonsági mentések', 'Tartalmi módosítások egy üzenetre', 'Hibajelzésre 24 órán belül reagálunk'],
      },
    ],
  },

  services: {
    eyebrow: 'Szolgáltatások',
    title: 'Minden, ami egy jól működő weboldalhoz kell',
    lead: 'A teljes megújítástól a célzott fejlesztésekig. Válaszd ki, mire van szüksége a weboldaladnak – vagy kérj ajánlatot, és 24 órán belül megmutatjuk az első tervezetben.',
  },

  process: {
    eyebrow: 'Folyamat',
    title: 'Így dolgozunk együtt',
    lead: 'Átlátható, lépésről lépésre haladó folyamat – mindig tudod, hol tartunk.',
    steps: [
      {
        title: 'Ajánlatkérés',
        text: 'Kitöltöd az ajánlatkérő űrlapot a weboldalad címével és néhány mondattal arról, mit szeretnél elérni. Ez mindössze pár perc.',
        meta: 'pár perc',
      },
      {
        title: 'Első tervezet 24 órán belül',
        text: 'Átnézzük a weboldaladat (megjelenés, mobil, sebesség, felépítés, SEO), és <strong>24 órán belül elküldjük a megújított weboldalad első tervezetét</strong>, konkrét javaslatokkal és a fix árajánlattal együtt.',
        meta: '24 órán belül',
      },
      {
        title: 'Egyeztetés és finomhangolás',
        text: 'Ha tetszik az irány, egyeztetjük az elképzeléseidet: mit tartunk meg, min változtatunk, milyen új funkciókra van szükség. A tervezetet ez alapján véglegesítjük.',
        meta: 'online vagy telefonon',
      },
      {
        title: 'Megújítás',
        text: 'Az elfogadott terv alapján – szükség esetén külön tesztkörnyezetben, az élő oldal zavarása nélkül – modernizáljuk a megjelenést, javítjuk a felépítést, optimalizáljuk a sebességet.',
        meta: 'kiesés nélkül',
      },
      {
        title: 'Átadás és támogatás',
        text: 'Élesítjük az új weboldalt, beállítjuk az átirányításokat és a mérést. Ha szeretnéd, karbantartással, frissítésekkel és mentésekkel hosszú távon is gondoskodunk róla.',
        meta: 'folyamatos felügyelet',
      },
    ],
    cta: { label: 'Részletes folyamat', href: '/folyamat/' },
  },

  reasons: {
    eyebrow: 'Miért mi?',
    title: 'Miért jobb megújítani, mint nulláról kezdeni?',
    html:
      'Egy meglévő weboldal nem csupán néhány oldalból és képből áll. A domainnek lehet már előzménye a keresőkben, a weboldalt ismerhetik a meglévő ügyfeleid, és a vállalkozásod online jelenléte is erre az oldalra épülhet. Egy teljesen új weboldal indításakor ezek egy részét újra kell építeni.<br><br>A megújítás lehetőséget ad arra, hogy <strong>megtartsuk azt, ami értékes</strong>, miközben lecseréljük azt, ami már nem működik megfelelően.',
    slides: [
      { title: 'Megmaradhat a SEO-érték', text: 'A keresőknek nem a nulláról kell feltérképezniük az oldalt. Megfelelő átirányításokkal és technikai beállításokkal a megszerzett érték jelentős része továbbvihető.' },
      { title: 'Alacsonyabb költség', text: 'Ha a jelenlegi rendszer megfelelő alapot ad, nem kell mindent újraépíteni – csak azt alakítjuk át, ami valóban fejlesztésre szorul.' },
      { title: 'Rövidebb átfutási idő', text: 'A meglévő tartalmak és struktúrák egy része tovább használható, így gyorsabban elkészül az új verzió.' },
      { title: 'Kisebb kockázat', text: 'A működő elemeket megtartjuk, a problémás részeket fokozatosan javítjuk – kisebb az esély, hogy elvesznek funkciók vagy tartalmak.' },
      { title: 'Megszokott domain', text: 'Keresőoptimalizálási szempontból nem ajánljuk az új domaint. A webcímed, amit ügyfeleid és partnereid ismernek, megmaradhat.' },
      { title: 'Mégis teljesen új hatás', text: 'A látogatók egy modern, gyorsabb és átláthatóbb weboldalt látnak – a háttérben megőrzött értékekkel.' },
    ],
  },

  compare: {
    eyebrow: 'Összehasonlítás',
    title: 'Megújítás vagy teljesen új weboldal?',
    lead: 'Ha már van működő weboldalad, a megújítás szinte mindig jobb üzlet. Új oldalt akkor érdemes építeni, ha új márkával vagy vállalkozással indulsz.',
    rows: [
      { label: 'Domain és megszokott webcím', renew: 'Megmarad', fresh: 'Gyakran új' },
      { label: 'Google-helyezések', renew: 'Továbbvihetők', fresh: 'Újra kell építeni' },
      { label: 'Meglévő tartalmak', renew: 'Felhasználjuk és bővítjük', fresh: 'Nulláról íródnak' },
      { label: 'Átfutási idő', renew: 'Rövidebb', fresh: 'Hosszabb' },
      { label: 'Költség', renew: 'Jellemzően alacsonyabb', fresh: 'Magasabb' },
      { label: 'Kockázat', renew: 'Kicsi, fokozatos', fresh: 'Nagyobb' },
      { label: 'Modern megjelenés', renew: 'Igen', fresh: 'Igen' },
    ],
  },

  projects: {
    eyebrow: 'Munkáink',
    title: 'Korábbi munkáink',
    lead: 'Néhány projekt, amit megújítottunk – valós kiindulási helyzettel és eredményekkel.',
    featured: ['ilona-szabo', 'idekor', 'prevencio-latascentrum'],
  },

  maintenance: {
    eyebrow: 'Utána sem hagyunk magadra',
    title: 'Folyamatosan karbantartjuk a weboldaladat',
    text: 'Frissítések, tartalmi módosítások, biztonsági mentések, hibajavítás – gondoskodunk róla, hogy a weboldalad mindig gyors, biztonságos és naprakész maradjon.',
    cta: { label: 'Ismerd meg a szolgáltatást', href: '/karbantartas/' },
  },

  faqTitle: 'Gyakori kérdések a weboldal megújításról',

  lead: {
    eyebrow: 'Kezdjük el',
    title: 'Készen állsz a megújulásra?',
    text: 'Töltsd ki az űrlapot, és 24 órán belül elküldjük a megújított weboldalad első tervezetét – konkrét javaslatokkal és fix árajánlattal együtt.',
    points: ['Első tervezet a megújított weboldaladról 24 órán belül', 'Személyre szabott, konkrét javaslatok', 'Fix árajánlat – semmilyen kötelezettséggel nem jár'],
  },

  blog: {
    eyebrow: 'Blog',
    title: 'Friss írások weboldalakról és SEO-ról',
  },
};
