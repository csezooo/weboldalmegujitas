/**
 * MUNKÁINK / ESETTANULMÁNYOK
 * Új projekt: másold le egy meglévő elemét, írd át a slug-ot (ez lesz az URL: /munkaink/{slug}/),
 * és tedd a képet a public/images/munkaink mappába (src/content/images.ts-ben regisztráld).
 *
 * A „blocks” tetszőleges sorrendben jöhetnek. Típusok:
 *  text      – címmel és bekezdésekkel (bal oldalt cím, jobb oldalt szöveg)
 *  cards     – kártyák ikonnal (pl. a régi weboldal problémái)
 *  steps     – számozott lépések idővonalon
 *  checklist – pipás lista kiemelt dobozban
 *  highlight – kiemelt doboz (pl. automatizáció, egyedi fejlesztés)
 *  quote     – idézet + eredmény szöveg
 */
import { IMAGES, type SiteImage } from './images';

export type ProjectBlock =
  | { type: 'text'; eyebrow: string; title: string; paragraphs: string[] }
  | { type: 'cards'; eyebrow: string; title: string; intro?: string; items: { icon: string; title: string; text: string }[] }
  | { type: 'steps'; eyebrow: string; title: string; intro?: string; items: { title: string; text: string }[] }
  | { type: 'checklist'; eyebrow: string; title: string; intro?: string; items: string[]; note?: string }
  | { type: 'highlight'; eyebrow: string; title: string; text: string }
  | { type: 'quote'; quote: string; text?: string };

export type Project = {
  slug: string;
  name: string;
  /** Rövid, egysoros leírás (kártyán és meta leírásban) */
  summary: string;
  seoTitle: string;
  seoDescription: string;
  industry: string;
  location?: string;
  url?: string;
  services: string;
  /** Szűrő címkék a Munkáink oldalon */
  tags: ('WordPress' | 'Webshop' | 'SEO' | 'Időpontfoglalás' | 'Tartalom' | 'Gyorsítás')[];
  image: SiteImage;
  stats: { value: number; suffix?: string; label: string }[];
  blocks: ProjectBlock[];
  /** Kapcsolódó szolgáltatásoldalak (belső linkelés) */
  related: { label: string; href: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: 'ilona-szabo',
    name: 'Szabó Ilona',
    summary: 'Egy egyoldalas WordPress-sablonból egy teljes weboldal és webshop.',
    seoTitle: 'Szabó Ilona – weboldal megújítás és webshop | Esettanulmány',
    seoDescription:
      'Esettanulmány: egy egyoldalas WordPress-sablonból teljes weboldal és webshop lett. 68%-kal gyorsabb betöltés, 50+ feltöltött termék, ötszörös Google-megjelenés.',
    industry: 'Divattervezés, stílustanácsadás',
    url: 'https://ilonaszabo.com/',
    services: 'Weboldal megújítás, webshop',
    tags: ['WordPress', 'Webshop', 'Gyorsítás', 'SEO'],
    image: IMAGES.ilonaSzabo,
    stats: [
      { value: 50, suffix: '+', label: 'feltöltött termék' },
      { value: 68, suffix: '%', label: 'gyorsabb betöltési idő' },
      { value: 220, suffix: '%', label: 'SEO javulás' },
    ],
    blocks: [
      {
        type: 'text',
        eyebrow: 'A kiindulási helyzet',
        title: 'Egy márka, ami sokkal többet érdemelt',
        paragraphs: [
          'Szabó Ilona elismert divattervező, akinek a munkája sokkal többről szól, mint ruhák tervezéséről – egy egész életérzésről, ami önbizalmat és elfogadást közvetít a nőknek. Ehhez a márkához azonban a régi weboldal egyáltalán nem illett: egy alapértelmezett WordPress-sablonon futott, weboldalépítő nélkül, és gyakorlatilag egyetlen, hosszú, szöveges oldalból állt.',
          'Termékoldal, webshop vagy bármilyen online rendelhetőség sem létezett – pedig Ilona ruhái egyedi darabok, amelyekből csak egy készül. Az egyetlen fennmaradt tartalom a divathét-fellépések bejegyzései voltak.',
        ],
      },
      {
        type: 'cards',
        eyebrow: 'Amivel szembesültünk',
        title: 'A régi weboldal állapota',
        items: [
          { icon: 'file-text', title: 'Csak egy oldal', text: 'A régi WordPress-oldalon egyetlen tartalmas, de önmagában álló szöveges oldal volt – a többi aloldalt a nulláról kellett felépíteni.' },
          { icon: 'cart', title: 'Nem volt webshop', text: 'A ruhák egyedi darabjait nem lehetett online megvásárolni, sem böngészni – nem volt termékoldal, sem rendelhetőség.' },
          { icon: 'bolt', title: 'Elhanyagolt technikai állapot', text: '2022 óta senki nem foglalkozott a rendszerrel – az oldal nagyon lassan töltött be, és SEO-beállítások sem voltak rajta.' },
        ],
      },
      {
        type: 'text',
        eyebrow: 'A megoldás',
        title: 'Két lépésben, Ilonával közösen',
        paragraphs: [
          'Első körben teljesen új megjelenést hoztunk létre: Ilonával szorosan együttműködve terveztük meg azt a vizuális nyelvet, ami valóban tükrözi a márka önbizalomtól duzzadó, elfogadó karakterét.',
          'Ilona kérésére a projekt később bővült: beépítettük a webshop- és rendelési funkciót, hogy a ruháit online is be lehessen mutatni és meg lehessen rendelni. Mivel minden darab egyedi, a hagyományos kártyás fizetést szándékosan kivettük a folyamatból – így a rendelés jobban illeszkedik a személyes vásárlási élményhez.',
          'A technikai oldalon is komoly munka várt ránk: a 2022 óta karbantartatlan WordPress komoly sebességproblémákat okozott. A fájlokat minimalizáltuk, a WordPress-t újratelepítettük – úgy, hogy az élő oldal közben nem szenvedett zavart –, és elvégeztük a hiányzó alapvető SEO-beállításokat.',
        ],
      },
      {
        type: 'quote',
        quote: 'A weboldal ma már nem csak bemutatja Ilona munkáját – el is adja azt. Több mint 50 termék került fel a webshopba, amiből eddig 15 ruha kelt el.',
        text: 'A technikai megújítás is meghozta az eredményét: a betöltési idő 68%-kal csökkent, a weboldal pedig havonta körülbelül 20 000 alkalommal jelenik meg a Google keresési találatai között – szemben a korábbi havi 3–4 ezres megjelenéssel.',
      },
    ],
    related: [
      { label: 'Webshop megújítás', href: '/szolgaltatasok/webshop-megujitas/' },
      { label: 'Weboldal karbantartás', href: '/karbantartas/' },
    ],
  },
  {
    slug: 'idekor',
    name: 'iDekor',
    summary: 'Egy elavult WP Bakery-s weboldal biztonságos, staging alapú megújítása.',
    seoTitle: 'iDekor – WordPress weboldal megújítás stagingben | Esettanulmány',
    seoDescription:
      'Esettanulmány: 35+ aloldal megújítása egy reklámkivitelező cégnél – staging környezet, plugin-tisztítás, Elementor, Rank Math és technikai SEO, kiesés nélkül.',
    industry: 'Reklámkivitelezés',
    url: 'https://idekor.hu/',
    services: 'Weboldal megújítás, technikai SEO',
    tags: ['WordPress', 'SEO', 'Tartalom', 'Gyorsítás'],
    image: IMAGES.idekor,
    stats: [
      { value: 22, suffix: '%', label: 'oldalsebesség javulás' },
      { value: 35, suffix: '%', label: 'technikai állapot javulás' },
      { value: 25, suffix: '%', label: 'általános teljesítmény javulás' },
      { value: 5000, suffix: '+', label: 'szó új tartalom' },
    ],
    blocks: [
      {
        type: 'text',
        eyebrow: 'A megkeresés',
        title: 'Egy vizuálisan erős cég, ami alulmúlta önmagát',
        paragraphs: [
          'András, az iDekor vezetője azzal keresett meg minket, hogy a cég weboldalát szeretné megújítani. Az iDekor reklámkivitelező cég, amely a tervezéstől a gyártáson át a helyszíni kivitelezésig komplex szolgáltatást nyújt – táblákat, fóliákat, üzletdekorációt, autófóliázást és 3D feliratokat készítenek.',
          'Egy ilyen, vizuálisan erős szakmai háttérrel rendelkező cégnél különösen fontos, hogy a weboldal is ezt a színvonalat közvetítse – a meglévő oldal ezt nem tudta teljesíteni. Összesen több mint 35 aloldalt újítottunk meg, aloldalanként egyedi tartalommal és felépítéssel.',
        ],
      },
      {
        type: 'cards',
        eyebrow: 'A kiindulási helyzet',
        title: 'Amivel a régi weboldal küzdött',
        intro: 'András elégedett volt a design alapkoncepciójával – nem új arculatot kért, hanem annak modernizálását és a mai elvárásokhoz igazítását.',
        items: [
          { icon: 'monitor', title: 'Elavult motor', text: 'Régi WordPress-verzió és WP Bakery builder, amit már nem célszerű továbbfejleszteni.' },
          { icon: 'layers', title: 'Túl sok bővítmény', text: 'Feleslegessé vált pluginok lassították jelentősen az oldalt.' },
          { icon: 'bolt', title: 'Nincs gyorsítás', text: 'Cache-elés és sebességoptimalizálás nem volt megoldva.' },
          { icon: 'search', title: 'Hiányos SEO', text: 'Nem volt PRO SEO bővítmény, ami korlátozta a technikai lehetőségeket.' },
        ],
      },
      {
        type: 'steps',
        eyebrow: 'A megvalósítás',
        title: 'Lépésről lépésre, biztonságosan',
        intro: 'Az oldal élesben futott, és folyamatosan érkeztek rajta keresztül megkeresések, ezért kiemelten fontos volt, hogy a megújítás ne okozzon kiesést.',
        items: [
          { title: 'Staging környezet', text: 'A teljes átalakítást elkülönített felületen végeztük, hogy az élő oldal működése végig érintetlen maradjon.' },
          { title: 'PHP-frissítés és teszt', text: 'Teszteltük, hogy az oldal képes-e futni modernebb, biztonságosabb szerverkörnyezetben – kiderült, hogy a régi motor nem volt kompatibilis.' },
          { title: 'Plugin-tisztítás', text: 'Szisztematikusan átvizsgáltuk a bővítményeket, és letisztultabb, kevesebb erőforrást igénylő struktúrát hoztunk létre.' },
          { title: 'Új megjelenés Elementorral', text: 'Az eredeti design alapkoncepcióját megtartva, modernebb, jobban tagolt blokkstruktúrában építettük fel újra az oldalt.' },
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'Technikai SEO-alapozás',
        title: 'A design mellett a láthatóság is',
        items: [
          'PRO SEO bővítmény (Rank Math) telepítése és beállítása',
          'Kép alt-szövegek kitöltése',
          'Schema.org mikroadatok hozzáadása és pontosítása',
          'Lokális SEO adatok, Open Graph beállítások és sitemap generálása',
          'A meglévő URL-struktúra megtartása, hogy a korábbi SEO-eredmények ne vesszenek el',
        ],
      },
      {
        type: 'quote',
        quote: 'A legnagyobb érték abban rejlik, ahogyan a háttérben, kontrollált, lépésről lépésre haladó technikai munkával biztonságosan modernizálunk egy élesben futó, ügyfeleket kiszolgáló weboldalt.',
        text: 'A projekt nemrég zárult le, így a keresőoptimalizálási eredmények (pozíciók, organikus forgalom) még nem értékelhetők érdemben – ezekről egy hosszabb mérési időszak után tudunk konkrét számokat mondani.',
      },
    ],
    related: [
      { label: 'WordPress weboldal megújítás', href: '/szolgaltatasok/wordpress-weboldal-megujitas/' },
      { label: 'Weboldal karbantartás', href: '/karbantartas/' },
    ],
  },
  {
    slug: 'prevencio-latascentrum',
    name: 'Prevenció Látásközpont',
    summary: 'Amikor a weboldal első benyomása többet árt, mint egy csukott ajtó.',
    seoTitle: 'Prevenció Látásközpont – 89 aloldal megújítása | Esettanulmány',
    seoDescription:
      'Esettanulmány: egy látáscentrum karbantartatlan weboldalának megújítása – 89 aloldal, törött linkek és képek javítása, 32%-os teljesítményjavulás.',
    industry: 'Egészségügy, látáscentrum',
    services: 'Weboldal megújítás, tartalombővítés',
    tags: ['WordPress', 'Tartalom', 'Gyorsítás'],
    image: IMAGES.prevencio,
    stats: [
      { value: 89, label: 'megújított aloldal' },
      { value: 200, suffix: ' szó', label: 'bővítés aloldalanként' },
      { value: 32, suffix: '%', label: 'teljesítménybeli javulás' },
    ],
    blocks: [
      {
        type: 'text',
        eyebrow: 'A kiindulási helyzet',
        title: 'Egy tizedmásodperc, ami mindent eldönt',
        paragraphs: [
          'Egy látáscentrum esetében a bizalom a legfontosabb tényező – hiszen a látogató a saját egészségét, a szemét bízza a szakemberre. Az emberek töredékmásodperc alatt formálják meg az első benyomásukat egy weboldalról, és ez dönti el, maradnak-e, vagy tovább keresnek.',
          'A Prevenció Látásközpont weboldala évek óta nem volt karbantartva. Több törött link és hibásan betöltő kép volt rajta – és ami a legsúlyosabb: maga a hero-kép, a weboldal első pillanatban látott vizuális eleme sem töltött be megbízhatóan. Egy olyan cégnél, ahol a bizalom mindennél fontosabb, ez pontosan az ellenkező hatást keltette.',
        ],
      },
      {
        type: 'cards',
        eyebrow: 'Amivel szembesültünk',
        title: 'A régi weboldal állapota',
        items: [
          { icon: 'alert', title: 'Törött linkek és képek', text: 'A weboldal évek óta nem volt karbantartva – több link és kép egyáltalán nem töltött be.' },
          { icon: 'layout', title: 'Szétcsúszott elrendezés', text: 'A nem karbantartott, nem optimalizált oldal vizuálisan is szétesett.' },
          { icon: 'image', title: 'A hero-kép nem töltött be', text: 'Az első benyomást adó, legfontosabb vizuális elem hibásan jelent meg – vagy egyáltalán nem.' },
        ],
      },
      {
        type: 'text',
        eyebrow: 'A megoldás',
        title: 'Design, technika és tartalom egyszerre',
        paragraphs: [
          'Mivel az oldal állapota nem indokolt teljes, staging alapú technikai átépítést, a megújítást oldalról oldalra haladva végeztük el. Így gyorsabban, mégis kontrolláltan jutottunk el a végeredményhez.',
          'Minden törött linket és képet kijavítottunk, a hero-szekciót – a weboldal legfontosabb, bizalomépítő elemét – stabilan betöltődővé tettük, és jelentősen javítottuk az oldal teljesítményét.',
          'A tartalmi munka is kiemelt szerepet kapott: összesen 89 aloldalt újítottunk meg, aloldalanként átlagosan 200 szónyi bővítéssel, hogy a látáscentrum szolgáltatásai részletesebben, szakszerűbben és keresőbarátabban jelenjenek meg.',
        ],
      },
      {
        type: 'quote',
        quote: 'Egy látáscentrumnál az első benyomás és a bizalom mindennél fontosabb – a megújítás után a weboldal már azt az érzést kelti, amit a szolgáltatásuk is képvisel: megbízhatóságot.',
        text: 'A megújítás eredményeként a weboldal teljesítménye 32%-kal javult, a látogatók pedig már egy rendezett, hibátlanul betöltő oldallal találkoznak az első pillanattól.',
      },
    ],
    related: [
      { label: 'WordPress weboldal megújítás', href: '/szolgaltatasok/wordpress-weboldal-megujitas/' },
      { label: 'Weboldal karbantartás', href: '/karbantartas/' },
    ],
  },
  {
    slug: 'balog-laszlo',
    name: 'Balog László',
    summary: 'Modern megjelenés, online időpontfoglalás és egyedi eseménykezelő rendszer egy coach weboldalán.',
    seoTitle: 'Balog László coach – megújítás és online foglalás | Esettanulmány',
    seoDescription:
      'Esettanulmány: coach weboldal megújítása Elementorral, online időpontfoglalás, valós idejű helykijelzés eseményekre, 15 000 szó új tartalom, 32%-kal jobb SEO-eredmény.',
    industry: 'Coaching',
    url: 'https://baloglaszlo.hu/',
    services: 'Weboldal megújítás, időpontfoglalás',
    tags: ['WordPress', 'Időpontfoglalás', 'Tartalom', 'SEO'],
    image: IMAGES.balogLaszlo,
    stats: [
      { value: 15, suffix: '%', label: 'teljesítménybeli javulás' },
      { value: 32, suffix: '%', label: 'jobb SEO-eredmény' },
      { value: 15000, label: 'új szó a tartalomban' },
      { value: 15, label: 'új foglalási / kapcsolati pont' },
    ],
    blocks: [
      {
        type: 'text',
        eyebrow: 'A megkeresés',
        title: 'Nem hiba, hanem fejlődés',
        paragraphs: [
          'László egyéni vállalkozóként coachinggal foglalkozik, és egy Facebook-hirdetésünkből talált ránk. Az ő esete más volt, mint a legtöbb projektünk: a weboldalával technikailag nem volt gond – a képek rendezettek, a szövegek olvashatók voltak, és az oldal stabilan működött.',
          'László mégis úgy érezte, itt az idő a fejlődésre: új, modernebb megjelenést szeretett volna, és be akarta építeni az online időpontfoglalást, hogy az érdeklődők önállóan, gyorsan tudjanak vele időpontot egyeztetni.',
        ],
      },
      {
        type: 'cards',
        eyebrow: 'A kiindulási helyzet',
        title: 'Amin fejlődni lehetett',
        items: [
          { icon: 'layout', title: 'Elavult megjelenés', text: 'A design esztétikailag elavult volt, bár a tartalom rendezett és olvasható maradt.' },
          { icon: 'target', title: 'Nincs CTA', text: 'A weboldalon nem voltak cselekvésre ösztönző elemek, amelyek a látogatót a következő lépés felé vezették volna.' },
          { icon: 'calendar', title: 'Nincs időpontfoglalás', text: 'Az érdeklődők nem tudtak online, önállóan időpontot foglalni.' },
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'A megoldás',
        title: 'Design, majd rendszer',
        intro: 'A weboldal WordPress alapon, Elementorral épült. A weboldalépítővel arculati tervet készítettünk, amit László elfogadott – az aloldalak ez alapján újultak meg.',
        items: [
          'Új, modern arculati terv közös egyeztetéssel, bevezetve a teljes weboldalon',
          'Cselekvésre ösztönző elemek több ponton, hogy a látogató mindig tudja, mi a következő lépés',
          'Bővített, részletesebb és rendezettebb tartalom a szolgáltatásokról',
          'Online időpontfoglalási rendszer',
          'Kapcsolatfelvételi űrlap és blog-feliratkozási lehetőség',
          'Egyedi, Google Apps Script-alapú rendszer, ami valós időben mutatja, van-e még hely egy eseményen',
        ],
      },
      {
        type: 'highlight',
        eyebrow: 'Egyedi fejlesztés',
        title: 'Valós idejű helykijelzés eseményekre',
        text: 'Az időpontfoglalás mellett egyedi, Google Apps Script-alapú megoldást is fejlesztettünk, ami valós időben megmutatja a látogatónak, van-e még szabad hely az adott eseményen. A weboldalon keresztüli jelentkezést is ezzel kötöttük össze, így László eseményeire egyszerűen, önállóan lehet jelentkezni.',
      },
      {
        type: 'quote',
        quote: 'Nem minden projekt egy problémás weboldal megmentéséről szól – Lacinál egy jól működő alapot fejlesztettünk tovább egy modern, funkciókban gazdagabb rendszerré.',
        text: 'Körülbelül 15 aloldalt újítottunk meg, nagyjából 15 000 szónyi új tartalommal, és 15 új foglalási és kapcsolatfelvételi pontot építettünk be. A technikai optimalizálás (cache, képek, egyedi kódok) 15%-os teljesítményjavulást és 32%-kal jobb SEO-eredményt hozott. László weboldalát azóta is folyamatosan karbantartjuk.',
      },
    ],
    related: [
      { label: 'WordPress weboldal megújítás', href: '/szolgaltatasok/wordpress-weboldal-megujitas/' },
      { label: 'Weboldal karbantartás', href: '/karbantartas/' },
    ],
  },
  {
    slug: 'szilani-beauty',
    name: 'Szilani Beauty',
    summary: 'Hogyan alakítottunk át egy nehezen átlátható weboldalt ügyfélszerző rendszerré.',
    seoTitle: 'Szilani Beauty – szépségszalon weboldal megújítás | Esettanulmány',
    seoDescription:
      'Esettanulmány: szépségszalon weboldalának teljes újragondolása – 35+ aloldal, mobilbarát dizájn, CTA-k, automatizált online foglalás és 300+ foglalás a rendszeren keresztül.',
    industry: 'Szépségipar, szépségszalon',
    location: 'Budapest, Nagytarcsa, Hévíz',
    url: 'https://szilani-beauty.hu/',
    services: 'Weboldal megújítás, SEO, foglalási automatizáció',
    tags: ['Időpontfoglalás', 'SEO', 'Tartalom'],
    image: IMAGES.szilani,
    stats: [
      { value: 35, suffix: '+', label: 'megújított aloldal' },
      { value: 300, suffix: '+', label: 'online időpontfoglalás' },
      { value: 100, suffix: '%', label: 'mobilbarát élmény' },
      { value: 10000, suffix: '+', label: 'szóval több tartalom' },
    ],
    blocks: [
      {
        type: 'text',
        eyebrow: 'A kezdet',
        title: 'Amikor mi kerestünk meg egy ügyfelet',
        paragraphs: [
          'A legtöbb projektünk úgy indul, hogy egy vállalkozó keres meg minket. Ez kivétel volt: a weboldalt végignézve egyértelmű volt, hogy jelenlegi állapotában ügyfeleket veszít. A szolgáltatások és információk strukturálatlanul, ömlesztve jelentek meg – inkább egy hosszú szöveges dokumentumra hasonlított, mint egy modern, vizuálisan tagolt weboldalra.',
          'Egy online hívásban konkrét példákkal mutattuk meg, hol vesznek el potenciális vendégek – és azt is, merre érdemes elmozdulni: átláthatóbb struktúra, erősebb vizuális kommunikáció, és egy felhasználói út, ami magától vezeti el a látogatót az időpontfoglalásig.',
        ],
      },
      {
        type: 'cards',
        eyebrow: 'A kiindulási helyzet',
        title: 'Amivel a régi weboldal küzdött',
        items: [
          { icon: 'smartphone', title: 'Nem volt mobilbarát', text: 'A látogatók jelentős része mobilról érkezik, de a teljes mobilos megjelenés el volt csúszva – sokan már az első pillanatokban otthagyták az oldalt.' },
          { icon: 'target', title: 'Nem volt CTA', text: 'Sehol egy „Foglalj időpontot” vagy „Vedd fel velünk a kapcsolatot” gomb – a látogató nem tudta, mi a következő lépés.' },
          { icon: 'file-text', title: 'Túlzsúfolt tartalom', text: 'A szolgáltatásleírások hosszú, tagolatlan szövegblokkokban jelentek meg, ami megnehezítette a gyors tájékozódást.' },
        ],
      },
      {
        type: 'checklist',
        eyebrow: 'A megoldás',
        title: 'Teljes újragondolás',
        intro: 'A cél nem egyszerűen egy szebb dizájn volt, hanem egy célirányos rendszer, amely bizalmat épít és aktívan támogatja az időpontfoglalást – az eredeti márkaidentitás megtartásával.',
        items: [
          'Új, a szépségipari szegmenshez illő képi elemek az oldal egészén',
          'Átdolgozott és bővített, könnyen fogyasztható szolgáltatásleírások',
          'Cselekvésre ösztönző elemek több ponton az oldalon',
          'A teljes weboldal mobilbaráttá tétele',
          'Alapvető SEO-szempontok beépítése a struktúrába és a tartalmakba',
        ],
        note: 'Összesen 35+ aloldalt újítottunk meg, aloldalanként egyedi tartalommal.',
      },
      {
        type: 'highlight',
        eyebrow: 'Automatizáció',
        title: 'A foglalás néhány kattintás',
        text: 'Az új weboldal elkészülte után a foglalási folyamatot is automatizáltuk: automatikus visszaigazoló e-mailek, teljes foglalási folyamat a szolgáltatás kiválasztásától az időpont megerősítéséig, és a fizetési információk automatikus kiküldése. Az együttműködés során több mint 300 online időpontfoglalás érkezett a rendszeren keresztül.',
      },
      {
        type: 'quote',
        quote: 'Nem egy bejövő megkeresésből indult, hanem abból a felismerésből, hogy egy jó szolgáltatás digitálisan alulteljesít – és ez hosszú távú együttműködéssé nőtte ki magát.',
      },
    ],
    related: [
      { label: 'Weboldal megújítás', href: '/' },
      { label: 'Weboldal karbantartás', href: '/karbantartas/' },
    ],
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);
