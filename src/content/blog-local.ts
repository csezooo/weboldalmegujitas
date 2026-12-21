/**
 * HELYI BLOGCIKKEK (tartalék)
 *
 * A blogot a WeboldaltMost kezelőfelületén írod (Marketing → Blog). Az itt lévő cikkek akkor látszanak,
 * ha a platform blogja még nincs bekapcsolva, vagy ha a FEATURES.keepLocalPosts = true
 * (azonos slug esetén a platformon lévő cikk nyer). Így a régi cikk URL-je soha nem tűnik el.
 *
 * Tipp: ha a cikket átviszed a platformra ugyanazzal a címmel (slug), innen nyugodtan törölheted.
 */

export type LocalCategory = { slug: string; name: string; description: string };

export const LOCAL_CATEGORIES: LocalCategory[] = [
  {
    slug: 'weboldal-megujitas',
    name: 'Weboldal megújítás',
    description: 'Mikor és hogyan érdemes megújítani a weboldalt? Jelek, folyamat, költségek és gyakorlati tanácsok vállalkozóknak.',
  },
  {
    slug: 'seo',
    name: 'SEO',
    description: 'Keresőoptimalizálás érthetően: technikai SEO, tartalom, helyi keresés és az MI-alapú keresők.',
  },
  {
    slug: 'sebesseg',
    name: 'Sebesség és teljesítmény',
    description: 'Hogyan lesz gyorsabb a weboldalad? Core Web Vitals, képoptimalizálás, gyorsítótár.',
  },
];

export type LocalPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  cover?: { url: string; width: number; height: number; alt: string };
  /** A cikk HTML-ben. A h2-k id-ja adja a tartalomjegyzéket. */
  html: string;
  faq?: { question: string; answer: string }[];
};

export const LOCAL_POSTS: LocalPost[] = [
  {
    slug: 'honnan-tudod-hogy-elavult-a-weboldalad',
    title: 'Honnan tudod, hogy elavult a weboldalad? 7 biztos jel',
    seoTitle: 'Honnan tudod, hogy elavult a weboldalad? 7 biztos jel',
    description:
      '7 konkrét jel, amiből egyértelműen felismerheted, hogy itt az idő a weboldal-megújításra – a betöltési sebességtől a mobilbarátságig.',
    category: 'weboldal-megujitas',
    tags: ['weboldal megújítás', 'sebesség', 'mobilbarát', 'SEO'],
    author: 'Weboldalmegújítás',
    publishedAt: '2026-09-21T08:00:00+02:00',
    readingMinutes: 7,
    html: `
<p>Sok vállalkozónál ugyanaz a történet: a weboldal 5–8 évvel ezelőtt készült, akkor modernnek számított, és azóta senki nem nyúlt hozzá. Közben viszont megváltozott szinte minden – a látogatók elvárásai, a Google keresési algoritmusa, sőt, mostanra már a mesterséges intelligencia alapú keresés is befolyásolja, hogy egyáltalán megtalálnak-e téged online.</p>
<p>A kérdés nem az, hogy „szép-e még” a weboldalad. A kérdés az, hogy hoz-e még ügyfeleket, vagy csak egy digitális névjegykártya, amit senki sem néz meg végig. Az alábbi 7 jel segít eldönteni, melyik kategóriába tartozik a te oldalad.</p>

<h2 id="miert-szamit">Miért számít ez most jobban, mint valaha?</h2>
<p>2026-ban a magyarországi internetes forgalom több mint fele – a StatCounter adatai szerint 51,5%-a – mobileszközről érkezik, a desktop pedig 47,3% körül áll. Ha a weboldalad még mindig úgy viselkedik mobilon, mint egy összezsugorított asztali oldal, a látogatóid több mint fele már az első pillanatban rossz élménnyel távozik.</p>
<p>Emellett a Google keresés is átalakulóban van: egyre több találatot az AI-alapú összefoglalók (AI Overview) váltanak ki, amelyek a jól strukturált, gyorsan betöltő, friss tartalommal rendelkező oldalakat részesítik előnyben. Vagyis a régi weboldalak nemcsak a látogatók, hanem a keresőmotorok szemében is egyre hátrányosabb helyzetbe kerülnek.</p>
<p>Nézzük a 7 konkrét jelet.</p>

<h2 id="lassan-tolt-be">1. Lassan tölt be az oldalad</h2>
<p>Ez a leggyakoribb és legdrágább probléma. A kutatások szerint ha egy oldal betöltési ideje 1 másodpercről 3 másodpercre nő, a lepattanás valószínűsége 32%-kal nő; 5 másodpercnél ez az arány már 90%-kal magasabb, mint az 1 másodperces oldalaknál. Mobilon még kritikusabb a helyzet: a mobilos látogatók jelentős része elhagyja az oldalt, ha a betöltés néhány másodpercnél tovább tart.</p>
<p><strong>Hogyan ellenőrizd:</strong> a Google PageSpeed Insights-ban (ingyenes) írd be a domain nevedet. Ha a mobil pontszámod 50 alatt van, vagy a „Largest Contentful Paint” (LCP) mutató 2,5 másodperc fölött van, gondban vagy. Ilyenkor a <a href="/">weboldal megújítás</a> során a sebességet is rendbe tesszük.</p>

<h2 id="mobilon">2. Nem jelenik meg rendesen mobilon</h2>
<p>Nem csak arról van szó, hogy „elfér-e” a szöveg a képernyőn. Az elavult oldalak jellemző tünetei: túl kicsi gombok, vízszintes görgetés, egymásra csúszó elemek, vagy egy asztali menü, ami mobilon használhatatlan. Mivel a magyar internetezők több mint fele mobilról érkezik, ez önmagában elég ok arra, hogy a látogatók fele eleve rossz élménnyel induljon.</p>
<p><strong>Hogyan ellenőrizd:</strong> nyisd meg a saját weboldaladat a telefonodon, és próbáld meg úgy használni, mintha most találkoznál vele először. Ha bármelyik lépésnél bosszankodsz, a látogatóid is fognak.</p>

<h2 id="elavult-dizajn">3. Elavult, „2015-ös” dizájn</h2>
<p>A webdizájn ugyanúgy változik, mint bármi más: a villódzó bannerek, az apró, tömött szövegblokkok vagy a régies betűtípusok azonnal elárulják egy oldal korát. Ez azért probléma, mert a látogatók a dizájn alapján ítélik meg a cég szakmai hitelességét is, nem csak az esztétikát.</p>
<p>A Stanford Egyetem Web Credibility kutatása arra jutott, hogy a felhasználók 75%-a a weboldal megjelenése alapján dönti el, mennyire tartja hitelesnek az adott vállalkozást. Vagyis egy elavult dizájn nem csak „csúnya” – ténylegesen ügyfeleket terel át a konkurenciához.</p>

<h2 id="nincs-cta">4. Nincs egyértelmű cselekvésre ösztönzés</h2>
<p>Sok régi weboldal úgy épült, hogy „bemutassa a céget” – de nem vezeti sehova a látogatót. Nincs jól látható telefonszám, nincs „Kérek ajánlatot” gomb, nincs egyszerű kapcsolatfelvételi űrlap. A látogató pedig, ha 10–15 másodperc után nem találja meg, hogyan lépjen kapcsolatba veled, egyszerűen bezárja a fület.</p>
<p><strong>Hogyan ellenőrizd:</strong> kérj meg valakit, aki még sosem látta az oldaladat, hogy 10 másodpercen belül találja meg, hogyan tudna ajánlatot kérni vagy időpontot foglalni. Ha nem megy neki, a valós látogatóidnak sem fog. Szolgáltatóknál ilyenkor sokat segít egy jól látható ajánlatkérő gomb vagy egy online időpontfoglaló – ezeket a <a href="/szolgaltatasok/">megújítás</a> részeként beépítjük.</p>

<h2 id="nem-szerkesztheto">5. Te magad sem tudod szerkeszteni</h2>
<p>Ha minden apró szövegmódosításhoz, árváltozáshoz vagy új képhez a fejlesztődet kell hívnod – és ő sem mindig ér rá –, az azt jelenti, hogy a weboldalad elavult rendszerre épül, vagy soha nem is lett kezelhetőre tervezve. Ennek az a vége, hogy a nyitvatartás, az árlista vagy az akciók hónapokig elavultan állnak az oldalon – ami szintén rombolja a bizalmat.</p>

<h2 id="google">6. Nem (vagy alig) jelensz meg a Google keresésben</h2>
<p>Ha rákeresel a saját szolgáltatásodra a városoddal együtt (pl. „könyvelő Debrecen”), és a saját oldalad sehol sincs az első oldalon, az egyik legerősebb jele annak, hogy technikailag elavult az oldalad. A régi weboldalakból gyakran hiányoznak az alapvető technikai SEO-elemek, amelyek nélkül a Google nem sorolja előre őket – hiába jó maga a szolgáltatásod.</p>
<p><strong>Hogyan ellenőrizd:</strong> írd be a Google-be: <code>site:sajatdomained.hu</code> – ha jóval kevesebb oldal jön fel, mint ahány aloldalad valójában van, indexelési problémád van.</p>

<h2 id="biztonsag">7. Biztonsági figyelmeztetést kapnak a látogatóid, vagy elavult technológiára fut</h2>
<p>Ha a böngésző „Nem biztonságos” felirattal fogadja a látogatóidat (hiányzó SSL-tanúsítvány), vagy a weboldalad egy régóta nem frissített CMS-verzióra épül, az nem csak apró hiba – komoly biztonsági kockázat, és a Google is a biztonságos, frissen tartott oldalakat részesíti előnyben. A rendszeres frissítésről és mentésről a <a href="/karbantartas/">weboldal karbantartás</a> gondoskodik.</p>

<h2 id="mit-tegyel">Mit tegyél, ha 2 vagy több jelet felismertél?</h2>
<p>Ha a fentiek közül akár csak kettő-három igaz a weboldaladra, az oldalad valószínűleg többet árt, mint használ a vállalkozásodnak. A jó hír: ez nem jelenti azt, hogy mindent a nulláról kell kezdened. A domain keresőoptimalizálási értéke, a meglévő tartalmaid és az ügyfeleid által megszokott webcím megtartható – csak a technikai és dizájn alapokat kell modernizálni.</p>
<p>Ha teljesen új vállalkozással vagy márkával indulsz, érdemesebb lehet új oldalt építeni. De ha már van egy működő weboldalad – csak épp elavult –, akkor a <a href="/">weboldal megújítás</a> jellemzően gyorsabb, olcsóbb és kisebb kockázatú megoldás.</p>
<p>Nem vagy biztos benne, melyik utat érdemes választanod? Kérj egy <a href="/arajanlatkeres/">díjmentes, kötelezettségmentes árajánlatot</a>: 24 órán belül megmutatjuk, mi működik még jól a jelenlegi oldaladon, és min érdemes változtatni.</p>
<hr />
<p><small>Forrásjegyzék: StatCounter (Hungary, 2026), Google/SOASTA (2017), Stanford Web Credibility Project.</small></p>
`,
    faq: [
      {
        question: 'Honnan tudom, hogy lassú-e a weboldalam?',
        answer: 'Írd be a domainedet a Google PageSpeed Insights-ba. Ha a mobil pontszám 50 alatt van, vagy az LCP 2,5 másodperc fölött, a weboldalad lassú.',
      },
      {
        question: 'Hány jel után érdemes megújítani a weboldalt?',
        answer: 'Ha a 7 jelből kettő vagy több igaz a weboldaladra, érdemes megfontolni a megújítást – a domain, a tartalmak és a Google-helyezések ilyenkor is megtarthatók.',
      },
    ],
  },
];
