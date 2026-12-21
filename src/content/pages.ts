/**
 * TÖBBI ALOLDAL SZÖVEGEI: Árak, Folyamat, Rólunk, Kapcsolat, Árajánlatkérés, Időpontfoglalás, Vélemények,
 * Szolgáltatások áttekintő, Munkáink lista, GYIK, Megerősítés, 404.
 */

export const PRICING = {
  seo: {
    title: 'Weboldal megújítás ára – mennyibe kerül? Irányárak 2026',
    description:
      'Mennyibe kerül egy weboldal megújítása? Egyszeri díjas megújítás 150 000 Ft-tól, vagy 0 Ft egyszeri díjjal, havidíjas üzemeltetéssel. Csomagok, összehasonlítás, árképzés.',
  },
  hero: {
    eyebrow: 'Árak',
    title: 'Átlátható árak,',
    highlight: 'rejtett költségek nélkül.',
    lead: 'Kétféleképpen újíthatjuk meg a weboldaladat: egyszeri díjért a saját rendszereden, vagy 0 Ft egyszeri díjjal, havidíjas üzemeltetéssel a mi rendszerünkben. Az ajánlatkérés után 24 órán belül elküldjük az első tervezetet és a fix árat.',
  },
  /** 1. lehetőség – egyszeri díjas megújítás (a lenti „packages” csomagok) */
  oneTime: {
    eyebrow: '1. lehetőség · egyszeri díj',
    title: 'Egyszer fizetsz, a weboldal a tiéd marad',
    lead: 'A weboldaladat a saját rendszerén és a saját tárhelyeden újítjuk meg. Nincs havidíj a megújításért, a weboldal teljes egészében a te kezedben marad – hosszú távon ez a legkiszámíthatóbb megoldás.',
  },
  /** Irányárak – a „from” szöveg szabadon írható. Ha nem szeretnél árat mutatni, írd: 'Egyedi ajánlat' */
  packages: [
    {
      name: 'Alap megújítás',
      from: '150 000 Ft-tól',
      for: 'Kisebb bemutatkozó oldalaknak (kb. 5 aloldalig)',
      features: ['Első tervezet 24 órán belül', 'Modern, reszponzív dizájn', 'Mobilra optimalizálás', 'Sebességoptimalizálás', 'Alap technikai SEO', 'Ajánlatkérő vagy kapcsolati űrlap', 'Domain és URL-ek megtartása'],
      highlight: false,
    },
    {
      name: 'Teljes megújítás',
      from: '200 000 – 300 000 Ft',
      for: 'Szolgáltatói weboldalaknak több aloldallal',
      features: ['Minden, ami az Alap csomagban', 'Átgondolt felépítés és felhasználói út', 'Szövegek átdolgozása és bővítése', 'Schema.org, sitemap, llms.txt', 'Cselekvésre ösztönző elemek', '301-es átirányítások, mérés beállítása', 'Saját kezelőfelület az érdeklődőkhöz'],
      highlight: true,
    },
    {
      name: 'Egyedi projekt',
      from: 'Egyedi ajánlat',
      for: 'Webshopoknak, nagy oldalaknak, foglalási rendszerrel',
      features: ['Első tervezet 24 órán belül', 'Webshop vagy foglalási rendszer', 'Több tucat aloldal megújítása', 'Staging környezet, kiesés nélkül', 'Egyedi fejlesztések és integrációk', 'Termékfeltöltés, tartalomírás', 'Ütemezett, szakaszos átadás'],
      highlight: false,
    },
  ],
  note: 'Az árak tájékoztató jellegűek; a végleges, fix árat az első tervezettel együtt, 24 órán belül küldjük. Karbantartás külön, havidíjas konstrukcióban kérhető.',
  /**
   * 2. lehetőség – díjmentes megújítás havidíjjal (a WeboldaltMost rendszerével).
   * Az árak a weboldaltmost.hu csomagjai; ha ott változnak, itt is írd át.
   */
  monthly: {
    eyebrow: '2. lehetőség · 0 Ft egyszeri díj',
    title: 'Díjmentes megújítás, havidíjas üzemeltetéssel',
    lead: 'Ha most nem szeretnél nagyobb összeget kiadni, a weboldaladat díjmentesen megújítjuk, és átköltöztetjük a saját rendszerünkbe. A folyamatos karbantartásért, a tárhelyért és a többi eszközért havi díjat kérünk.',
    poweredBy: { label: 'A WeboldaltMost! rendszerével', href: 'https://weboldaltmost.hu/' },
    migration: {
      title: 'A költözésnél semmi nem vész el',
      text: 'Mindent átviszünk, ami egy szakszerű migrációhoz kell – a domain és a megszerzett Google-helyezések megmaradnak.',
      items: [
        { icon: 'file-text', label: 'Tartalmak és szövegek' },
        { icon: 'link', label: 'Aloldalak és URL-ek' },
        { icon: 'refresh', label: '301-es átirányítások' },
        { icon: 'image', label: 'Képek és dokumentumok' },
        { icon: 'search', label: 'SEO-beállítások, schema' },
        { icon: 'globe', label: 'Domain és email' },
      ],
    },
    toggle: { with: 'Karbantartással', without: 'Karbantartás nélkül' },
    plans: [
      {
        name: 'Alap',
        for: 'Minden, ami egy gyors, biztonságos és megtalálható weboldalhoz kell.',
        price: { with: '9 990 Ft', without: '4 990 Ft' },
        features: ['Weboldal megújítás és költöztetés', 'Korlátlan webtárhely', 'Ingyenes domain az első évre', 'Teljes keresőoptimalizálás', 'Admin felület', 'Űrlapok és kérdőívek'],
      },
      {
        name: 'Pro',
        for: 'Weboldal és üzleti eszközök: foglalás, chat, email, automatizálás.',
        price: { with: '19 990 Ft', without: '9 990 Ft' },
        features: ['Minden, ami az Alap csomagban', 'Online időpontfoglalás', 'Chat widget', 'Hírlevél és email marketing', 'Blog', 'Automatikus munkafolyamatok', 'Mobil applikáció'],
      },
    ],
    maintenanceLine: 'Folyamatos karbantartás: frissítések, biztonsági mentések, hibajavítás, tartalmi módosítások',
    withoutNote: 'Karbantartás nélkül a weboldal, a tárhely és az admin felület ugyanúgy működik, de a folyamatos frissítés, ellenőrzés és a tartalmi módosítások nem részei a díjnak.',
    note: 'Éves fizetésnél 2 hónapot ingyen adunk. Nincs előre fizetés, nincs rejtett költség.',
  },
  /** Összehasonlítás – szemléltetés, nem rábeszélés */
  compare: {
    eyebrow: 'Összehasonlítás',
    title: 'Melyik illik hozzád?',
    lead: 'Mindkét út ugyanazt a minőséget adja – a különbség abban van, hogyan fizetsz, és hol fut a weboldalad.',
    columns: ['Egyszeri díjas megújítás', 'Díjmentes megújítás havidíjjal'],
    rows: [
      { label: 'Egyszeri díj', a: '150 000 Ft-tól', b: '0 Ft' },
      { label: 'Havi díj', a: 'Nincs – karbantartás igény szerint, külön', b: '9 990 Ft/hó-tól (karbantartás nélkül 4 990 Ft/hó-tól)' },
      { label: 'Hol fut a weboldal?', a: 'A saját rendszereden és tárhelyeden', b: 'A mi rendszerünkben, tárhellyel együtt' },
      { label: 'Hozzáférés', a: 'Teljes hozzáférés a rendszerhez és a tárhelyhez', b: 'Admin felület az érdeklődőkhöz, foglalásokhoz, bloghoz' },
      { label: 'Költöztetés', a: 'Nincs rá szükség – helyben újítjuk meg', b: 'Mindent átviszünk: tartalom, URL-ek, átirányítások, SEO' },
      { label: 'Karbantartás', a: 'Igény szerint kérhető', b: 'Választható: a díj része, vagy nélküle olcsóbb' },
      { label: 'Foglalás, chat, hírlevél', a: 'Egyedi fejlesztésként', b: 'A Pro csomag része' },
      { label: 'Kinek ideális?', a: 'Aki hosszú távra tervez, és a weboldalt a saját kezében tartaná', b: 'Aki most nem szeretne nagyobb összeget kiadni, és mindent egy kézbe adna' },
    ],
  },
  /** Költség az idő függvényében – a havidíjas oldal karbantartással számolva */
  cost: {
    title: 'Hogyan alakul a költség az évek alatt?',
    lead: 'Az egyszeri díj egyszer jelentkezik, a havidíj minden hónapban. Válaszd ki a csomagokat és az időtávot.',
    oneTime: [
      { label: 'Alap megújítás', value: 150000 },
      { label: 'Teljes megújítás', value: 250000 },
    ],
    monthly: [
      { label: 'Alap havidíj', value: 9990 },
      { label: 'Pro havidíj', value: 19990 },
    ],
    years: [1, 2, 3, 5],
    note: 'Szemléltető számítás. A havidíjas oldal karbantartással, havi fizetéssel számolva (éves fizetésnél 2 hónap ingyen). Az egyszeri díjas változatnál a tárhely és az igény szerint kért karbantartás külön költség; a Teljes megújítás összege a 200 000 – 300 000 Ft-os sáv közepe.',
  },
  factors: {
    title: 'Mitől függ a weboldal megújítás ára?',
    lead: 'Nincs két egyforma weboldal. Ezek a tényezők határozzák meg leginkább a munka mennyiségét.',
    items: [
      { icon: 'file-text', title: 'Az aloldalak száma', text: 'Egy 5 oldalas bemutatkozó oldal és egy 80 aloldalas szolgáltatói oldal között jelentős a különbség.' },
      { icon: 'settings', title: 'Funkciók', text: 'Webshop, időpontfoglalás, többnyelvűség vagy egyedi integrációk több munkát igényelnek.' },
      { icon: 'layers', title: 'A technikai állapot', text: 'Egy rég nem frissített, ütköző bővítményekkel teli rendszer rendbetétele több idő.' },
      { icon: 'book-open', title: 'Tartalmi munka', text: 'Szövegírás, tartalombővítés, képek és termékek feltöltése.' },
      { icon: 'search', title: 'SEO-igények', text: 'Alap technikai SEO minden csomagban van; a mélyebb tartalmi SEO plusz munka.' },
      { icon: 'clock', title: 'Határidő', text: 'Sürgős, rövid határidős projekteknél külön ütemezés szükséges.' },
    ],
  },
};

export const PROCESS_PAGE = {
  seo: {
    title: 'Így dolgozunk – a weboldal megújítás folyamata lépésről lépésre',
    description:
      'A weboldal megújítás menete az ajánlatkéréstől az élesítésig: első tervezet 24 órán belül, egyeztetés, tervezés, megvalósítás stagingben, tesztelés, átadás és karbantartás.',
  },
  hero: {
    eyebrow: 'Folyamat',
    title: 'Így dolgozunk együtt –',
    highlight: 'lépésről lépésre.',
    lead: 'Átlátható, kiszámítható folyamat, amelyben mindig tudod, hol tartunk. Az első tervezetet 24 órán belül megkapod, az élő weboldalad pedig végig működik.',
  },
  steps: [
    { title: 'Ajánlatkérés', meta: '0. óra', text: 'Kitöltöd az ajánlatkérő űrlapot, mi pedig átnézzük a weboldaladat: megjelenés, mobil, sebesség (PageSpeed, Core Web Vitals), felépítés, technikai SEO és a felhasználói út.' },
    { title: 'Első tervezet és fix árajánlat', meta: '24 órán belül', text: '<strong>24 órán belül elküldjük a megújított weboldalad első tervezetét</strong>, javaslatainkkal és a fix árajánlattal együtt: mit tartunk meg, mit cserélünk, mit adunk hozzá, és mennyi idő alatt.' },
    { title: 'Egyeztetés és véglegesítés', meta: 'online vagy telefonon', text: 'Az első tervezet alapján megbeszéljük az elképzeléseidet, a célokat és a funkciókat, majd közösen véglegesítjük az új felépítést és a megjelenést.' },
    { title: 'Megvalósítás tesztkörnyezetben', meta: 'kiesés nélkül', text: 'Nagyobb átalakításnál külön staging környezetben dolgozunk: frissítjük a technikát, újraépítjük az oldalakat, átdolgozzuk a tartalmakat – az élő oldal közben zavartalanul működik.' },
    { title: 'Tesztelés és jóváhagyás', meta: 'te is kipróbálod', text: 'Minden oldalt ellenőrzünk mobilon és asztali gépen, teszteljük az űrlapokat és a sebességet. Megmutatjuk neked, és a visszajelzéseid alapján finomhangolunk.' },
    { title: 'Élesítés', meta: 'ellenőrzött átállás', text: 'Élesítjük az új weboldalt, beállítjuk a 301-es átirányításokat, a mérést, a sitemapot, és beküldjük a Google Search Console-ba.' },
    { title: 'Karbantartás és támogatás', meta: 'hosszú távon', text: 'Ha szeretnéd, a frissítéseket, mentéseket, hibajavítást és tartalmi módosításokat is átvesszük – hogy a weboldalad évek múlva is ugyanilyen jó legyen.' },
  ],
  promises: [
    { icon: 'bolt', title: '24 órás első tervezet', text: 'Másnapra látod, milyen lesz a megújított weboldalad.' },
    { icon: 'shield-check', title: 'Biztonság és átláthatóság', text: 'Fix ár, teljes mentés, tesztkörnyezet, kiesés nélküli élesítés.' },
    { icon: 'search', title: 'SEO-védelem', text: 'URL-ek megtartása vagy átirányítása, hogy ne vesszenek el a helyezések.' },
    { icon: 'users', title: 'Közös munka', text: 'A te tudásod a vállalkozásodról + a mi tudásunk a weboldalakról.' },
  ],
};

export const ABOUT = {
  seo: {
    title: 'Rólunk – akik új életet lehelnek a weboldaladba',
    description:
      'A Weboldalmegújítás a meglévő weboldalak megújítására szakosodott csapat. Megtartjuk, ami érték, és modernizáljuk, ami visszahúz – magyar kis- és középvállalkozásoknak.',
  },
  hero: {
    eyebrow: 'Rólunk',
    title: 'Hiszünk benne, hogy a jó vállalkozásoknak',
    highlight: 'jó weboldal jár.',
    lead: 'A Weboldalmegújítás egyetlen dologra szakosodott: meglévő weboldalakat teszünk újra gyorssá, modernné és ügyfélszerzővé – úgy, hogy közben semmi ne vesszen el abból, amit az évek alatt felépítettél.',
  },
  story: {
    title: 'Miért pont megújítás?',
    paragraphs: [
      'Rengeteg magyar vállalkozásnak van weboldala, amely valamikor jó volt – csak azóta megváltozott minden körülötte. A látogatók telefonról érkeznek, a Google a gyors és jól strukturált oldalakat sorolja előre, a konkurencia pedig egy kattintásnyira van.',
      'A legtöbben ilyenkor azt hallják, hogy „csináltassunk egy teljesen újat”. Mi máshogy látjuk: a meglévő weboldalban érték van – a domain előzménye, a helyezések, a tartalmak, az ügyfelek által ismert webcím. Ezt nem kidobni kell, hanem továbbfejleszteni.',
      'Ezért a munkánk nem a nulláról indul, hanem a meglévő oldal alapos átnézésével. Megnézzük, mi működik, mi akadályozza a weboldalt, és csak azt cseréljük, amit valóban kell. Az eredmény gyorsabb, olcsóbb és kisebb kockázatú, mint egy teljesen új oldal.',
    ],
  },
  values: [
    { icon: 'shield-check', title: 'Megtartjuk, ami érték', text: 'Domain, helyezések, tartalmak – semmit nem dobunk ki feleslegesen.' },
    { icon: 'target', title: 'Eredményre dolgozunk', text: 'Nem csak szebb oldalt adunk át, hanem olyat, ami megkereséseket hoz.' },
    { icon: 'bolt', title: 'Gyorsan látható eredmény', text: 'Az első tervezetet 24 órán belül elküldjük – nem kell heteket várnod.' },
    { icon: 'users', title: 'Hosszú távú partnerség', text: 'Az átadás után sem tűnünk el – karbantartjuk és fejlesztjük az oldalad.' },
  ],
  toolbox: {
    title: 'Amivel dolgozunk',
    text: 'WordPress, Elementor és WooCommerce oldalak megújítása; modern, statikus weboldalak (Astro) a maximális sebességért; Rank Math, schema.org és Search Console a láthatóságért; online foglalási rendszerek és automatizációk a kevesebb adminisztrációért.',
  },
  family: {
    title: 'A WeboldaltMost csapatától',
    text: 'A Weboldalmegújítás a WeboldaltMost testvérmárkája. Míg a WeboldaltMost új weboldalakat készít és üzemeltet, mi a már meglévő oldalak megújítására szakosodtunk – ugyanazzal a szemlélettel és technikai háttérrel.',
  },
};

export const CONTACT = {
  seo: {
    title: 'Kapcsolat – írj nekünk, 24 órán belül válaszolunk',
    description:
      'Vedd fel velünk a kapcsolatot weboldal megújítás, karbantartás vagy árajánlatkérés ügyében. Email: info@weboldalmegujitas.hu – válasz 24 órán belül.',
  },
  hero: {
    eyebrow: 'Kapcsolat',
    title: 'Beszéljünk a',
    highlight: 'weboldaladról.',
    lead: 'Kérdésed van, vagy csak szeretnéd tudni, megéri-e megújítani a weboldaladat? Írj nekünk – ajánlatkérés esetén 24 órán belül az első tervezetet is elküldjük.',
  },
  options: [
    { icon: 'bolt', title: 'Első tervezet 24 órán belül', text: 'Küldd el a weboldalad címét, és holnapra megkapod a megújított weboldalad első tervezetét.', href: '/arajanlatkeres/', label: 'Kérem a tervezetet' },
    { icon: 'calendar', title: 'Online konzultáció', text: 'Foglalj egy időpontot, és élőben átbeszéljük a lehetőségeket.', href: '/idopontfoglalas/', label: 'Időpontfoglalás' },
    { icon: 'shield-check', title: 'Karbantartás', text: 'Már kész az oldalad, és szeretnéd, ha valaki gondoskodna róla?', href: '/karbantartas/', label: 'Karbantartás' },
  ],
};

export const QUOTE = {
  seo: {
    title: 'Árajánlatkérés – első tervezet 24 órán belül, díjmentesen',
    description:
      'Kérj díjmentes árajánlatot weboldal megújításra: 24 órán belül elküldjük a megújított weboldalad első tervezetét, konkrét javaslatokkal és fix árral. Kötelezettség nélkül.',
  },
  hero: {
    eyebrow: 'Árajánlatkérés',
    title: 'Holnapra megmutatjuk,',
    highlight: 'milyen lehet a weboldalad.',
    lead: 'Add meg a weboldalad címét, és 24 órán belül elküldjük a megújított weboldalad első tervezetét – konkrét javaslatokkal és fix árajánlattal együtt. Díjmentes, és semmilyen kötelezettséggel nem jár.',
    bullets: ['Első tervezet 24 órán belül', '100% díjmentes', 'Konkrét javaslatok', 'Fix árajánlat'],
  },
  form: { title: 'Díjmentes árajánlat', submit: 'Kérem az árajánlatot' },
  checks: {
    title: 'Mire figyelünk az első tervezetnél?',
    lead: 'Ugyanazokat a szempontokat nézzük, amelyek alapján a látogatóid és a Google is megítélik a weboldaladat.',
    items: [
      { icon: 'gauge', title: 'Sebesség', text: 'PageSpeed pontszám és Core Web Vitals mobilon és asztali gépen.' },
      { icon: 'smartphone', title: 'Mobilbarátság', text: 'Hogyan működik az oldal telefonon: olvashatóság, gombok, menü.' },
      { icon: 'layout', title: 'Megjelenés és bizalom', text: 'Első benyomás, modernség, hitelesség, márkaélmény.' },
      { icon: 'search', title: 'Technikai SEO', text: 'Címek, leírások, címsorok, schema, sitemap, indexelés.' },
      { icon: 'target', title: 'Konverzió', text: 'Mennyire egyértelmű az út az ajánlatkérésig vagy foglalásig.' },
      { icon: 'shield', title: 'Technika és biztonság', text: 'Rendszerverziók, bővítmények, SSL, karbantartottság.' },
    ],
  },
  deliverable: {
    title: 'Mit kapsz?',
    items: ['A megújított weboldalad első tervezete – 24 órán belül', 'Rövid, érthető összefoglaló arról, mi működik és mi nem', 'Konkrét javaslatok: mit tartsunk meg, mit cseréljünk', 'Fix árajánlat és várható átfutási idő'],
  },
};

export const BOOKING_PAGE = {
  seo: {
    title: 'Időpontfoglalás – ingyenes online konzultáció',
    description: 'Foglalj ingyenes online konzultációt a weboldalad megújításáról. Válaszd ki a neked megfelelő időpontot, és élőben átbeszéljük a lehetőségeket.',
  },
  hero: {
    eyebrow: 'Időpontfoglalás',
    title: 'Foglalj egy',
    highlight: 'ingyenes konzultációt.',
    lead: 'Válaszd ki a neked megfelelő időpontot, és egy rövid online hívásban átbeszéljük a weboldaladat: mi működik, mit érdemes fejleszteni, és milyen lépésekkel érhetsz el több megkeresést.',
  },
  points: ['Kb. 20–30 perces online beszélgetés', 'Előre átnézzük a weboldaladat', 'Konkrét javaslatokkal zárjuk', 'Semmilyen kötelezettséggel nem jár'],
};

export const REVIEWS_PAGE = {
  seo: {
    title: 'Vélemények és eredmények – ügyfeleink weboldal-megújításai',
    description: 'Valós eredmények ügyfeleink weboldal-megújításaiból: gyorsabb betöltés, több megkeresés, online foglalások és jobb Google-láthatóság.',
  },
  hero: {
    eyebrow: 'Vélemények és eredmények',
    title: 'A számok helyettünk',
    highlight: 'is beszélnek.',
    lead: 'Minden projektünk mögött valós vállalkozás és mérhető eredmény áll. Itt összegyűjtöttük a legfontosabbakat – a részletes történeteket a Munkáink oldalon olvashatod.',
  },
  /**
   * Ügyfél-vélemények – CSAK valós, az ügyfél által jóváhagyott véleményt írj ide!
   * Példa: { name: 'Kovács Anna', company: 'Anna Szalon', text: '…', source: 'Google' }
   * Amíg üres, az oldal az eredményeket és a Google-értékelés linket mutatja.
   */
  testimonials: [] as { name: string; company?: string; text: string; source?: string }[],
};

export const SERVICES_PAGE = {
  seo: {
    title: 'Szolgáltatások – weboldal megújítás, gyorsítás, SEO, karbantartás',
    description:
      'Weboldal megújítás, WordPress és webshop modernizálás, sebesség, technikai SEO és karbantartás egy helyen. Díjmentes árajánlat 24 órán belül.',
  },
  hero: {
    eyebrow: 'Szolgáltatások',
    title: 'Minden, ami egy',
    highlight: 'jól működő weboldalhoz kell.',
    lead: 'A teljes megújítástól a célzott fejlesztésekig. Nem tudod, melyikre van szükséged? Kérj ajánlatot, és 24 órán belül elküldjük az első tervezetet.',
  },
};

export const WORKS_PAGE = {
  seo: {
    title: 'Munkáink – weboldal megújítás referenciák és esettanulmányok',
    description:
      'Nézd meg korábbi weboldal-megújítási projektjeinket valós kiindulási helyzettel és eredményekkel: WordPress, webshop, technikai SEO, online foglalás.',
  },
  hero: {
    eyebrow: 'Munkáink',
    title: 'Korábbi',
    highlight: 'projektjeink.',
    lead: 'Néhány weboldal, amit megújítottunk – modernebb, gyorsabb és ügyfeleket hozó megjelenéssel. Minden esettanulmányban leírjuk a kiindulási helyzetet, a megoldást és az eredményt.',
  },
};

export const FAQ_PAGE = {
  seo: {
    title: 'Gyakori kérdések a weboldal megújításról (GYIK)',
    description: 'Válaszok a leggyakoribb kérdésekre: mennyibe kerül, mennyi ideig tart, elvesznek-e a Google-helyezések, ki szerkeszti utána az oldalt, és még sok más.',
  },
  hero: {
    eyebrow: 'GYIK',
    title: 'Gyakori',
    highlight: 'kérdések.',
    lead: 'Összegyűjtöttük a leggyakoribb kérdéseket a weboldal megújításról. Ha nem találod a választ, írj nekünk!',
  },
};

export const CONFIRM = {
  title: 'Köszönjük, megkaptuk!',
  noindex: true,
  /** A ?tipus= paraméter szerint más-más szöveg jelenik meg */
  variants: {
    ajanlat: { title: 'Köszönjük, megkaptuk az ajánlatkérésed!', text: 'Már dolgozunk rajta: 24 órán belül emailben küldjük a megújított weboldalad első tervezetét, konkrét javaslatokkal és fix árajánlattal együtt.' },
    kapcsolat: { title: 'Köszönjük az üzeneted!', text: 'Hamarosan, legkésőbb 24 órán belül válaszolunk.' },
    hirlevel: { title: 'Sikeres feliratkozás!', text: 'Köszönjük! Hamarosan megérkezik az első levelünk. Ha nem találod, nézd meg a Promóciók vagy Spam mappát is.' },
  },
  next: [
    { icon: 'mail', title: 'Nézd meg a postafiókod', text: 'Visszaigazoló emailt küldtünk – ha nem látod, nézd meg a spam mappát.' },
    { icon: 'search', title: 'Átnézzük a weboldalad', text: 'Sebesség, mobil, SEO és felépítés – minden fontos szempont.' },
    { icon: 'sparkles', title: '24 órán belül: első tervezet', text: 'A megújított weboldalad első verziója, javaslatokkal és fix árral.' },
  ],
};

export const NOT_FOUND = {
  title: 'Hoppá, ez az oldal nem található',
  text: 'Lehet, hogy a link elavult, vagy elírás történt. Ironikus, ugye? Pont az ilyen hibák kijavítása a munkánk része. Addig is innen folytathatod:',
  links: [
    { label: 'Főoldal', href: '/', icon: 'home' },
    { label: 'Szolgáltatások', href: '/szolgaltatasok/', icon: 'layers' },
    { label: 'Munkáink', href: '/munkaink/', icon: 'folder' },
    { label: 'Blog', href: '/blog/', icon: 'book-open' },
    { label: 'Árak', href: '/arak/', icon: 'coins' },
    { label: 'Kapcsolat', href: '/kapcsolat/', icon: 'mail' },
  ],
};
