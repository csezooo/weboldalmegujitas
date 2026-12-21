/**
 * KARBANTARTÁS OLDAL (/karbantartas/) szövegei
 */
import type { Faq } from '../lib/seo';

export const MAINTENANCE = {
  seo: {
    title: 'Weboldal karbantartás – frissítés, mentés, felügyelet havidíjjal',
    description:
      'A weboldalad elkészült, mi gondoskodunk róla, hogy működjön is: technikai frissítések, biztonsági mentések, hibajavítás, tartalmi módosítások és folyamatos felügyelet.',
  },
  hero: {
    eyebrow: 'Weboldal karbantartás',
    title: 'A weboldalad elkészült.',
    highlight: 'Mi gondoskodunk róla.',
    lead: 'Egy weboldal nem egyszer elkészített projekt, amit utána magára lehet hagyni. Átvesszük tőled a technikai és tartalmi karbantartást, így neked nem kell frissítésekkel, hibákkal vagy technikai problémákkal foglalkoznod.',
    bullets: ['Gyors reakció', 'Folyamatos felügyelet', 'Biztonsági mentések', 'Tartalmi módosítások'],
  },
  why: {
    eyebrow: 'Egy weboldal nem készül el örökre',
    title: 'A megújítás csak az első lépés',
    text: 'Egy modern weboldal elkészítése után sem áll meg az élet. Új rendszerfrissítések jelennek meg, változnak a technológiák, és idővel minden weboldalon előfordulhatnak hibák. Ha senki nem foglalkozik vele rendszeresen, egy ma gyors weboldal néhány év alatt ugyanoda kerülhet, ahonnan indult. Mi azért vagyunk, hogy ez ne történjen meg.',
  },
  risks: {
    eyebrow: 'Mi történik, ha magára hagyod?',
    title: 'A problémák sokszor akkor derülnek ki, amikor már késő',
    items: [
      { icon: 'refresh', title: 'Elavult rendszer', text: 'A motor és a bővítmények folyamatosan fejlődnek. A régi verziók kompatibilitási és biztonsági problémákat okozhatnak.' },
      { icon: 'bolt', title: 'Lassuló weboldal', text: 'A teljesítmény idővel romolhat, ami a keresőből érkező forgalmat és a konverziókat is rontja.' },
      { icon: 'shield', title: 'Biztonsági kockázatok', text: 'Az elavult rendszerek könnyebben támadhatók. Egy feltört weboldal komoly kellemetlenséget és üzleti kiesést okozhat.' },
      { icon: 'file-text', title: 'Elavult tartalom', text: 'Megváltozott egy telefonszám, új szolgáltatás van? Ha nincs, aki frissítse, az információk gyorsan elavulnak.' },
      { icon: 'alert', title: 'Váratlan hibák', text: 'Egy frissítés vagy módosítás után előfordulhat, hogy valami nem működik – ha nincs, aki ellenőrizze.' },
      { icon: 'users', title: 'Elvesztett érdeklődők', text: 'Ha egy űrlap nem működik vagy az oldal túl lassú, az érdeklődő egyszerűen továbbáll.' },
    ],
    /**
     * Interaktív „állapotfigyelő” ábra a kockázatok mellett (szemléltető).
     * steps: az idővonal pontjai. rows: soronként (a fenti items sorrendjében) az egyes időpontok állapota
     * [szöveg, 'ok' | 'warn' | 'bad'], és a „Karbantartással” állapot szövege.
     */
    decay: {
      lead: 'Húzd végig az időt, és nézd meg, mi történik egy weboldallal, amivel senki nem foglalkozik – aztán kapcsold be a karbantartást.',
      steps: ['Élesítés napja', '6 hónap múlva', '1 év múlva', '2 év múlva'],
      /** rövid felirat mobilra */
      stepsShort: ['Élesítés', '6 hónap', '1 év', '2 év'],
      switchLabel: 'Karbantartás',
      note: 'Szemléltető ábra – a valós folyamat oldalanként eltér, de az irány mindig ugyanez.',
      rows: [
        { states: [['Minden naprakész', 'ok'], ['7 frissítés vár', 'warn'], ['23 frissítés vár', 'bad'], ['Nem támogatott verzió', 'bad']], maintained: 'Rendszeresen frissítve' },
        { states: [['1,1 mp betöltés', 'ok'], ['1,9 mp betöltés', 'ok'], ['3,4 mp betöltés', 'warn'], ['5,8 mp betöltés', 'bad']], maintained: '1,0 mp betöltés' },
        { states: [['Nincs ismert rés', 'ok'], ['1 ismert sérülékenység', 'warn'], ['4 ismert sérülékenység', 'bad'], ['Gyanús fájlok az oldalon', 'bad']], maintained: 'Figyelve, napi mentéssel' },
        { states: [['Friss adatok', 'ok'], ['Régi nyitvatartás', 'warn'], ['Régi árak és szolgáltatások', 'warn'], ['Régi telefonszám', 'bad']], maintained: 'Kérésre frissítve' },
        { states: [['Minden működik', 'ok'], ['Minden működik', 'ok'], ['Szétesett mobilnézet', 'warn'], ['Hibás aloldalak', 'bad']], maintained: 'Frissítés után ellenőrizve' },
        { states: [['Minden üzenet beérkezik', 'ok'], ['Minden üzenet beérkezik', 'ok'], ['Kevesebb ajánlatkérés', 'warn'], ['Leállt az ajánlatkérő űrlap', 'bad']], maintained: 'Minden üzenet beérkezik' },
      ] as { states: [string, 'ok' | 'warn' | 'bad'][]; maintained: string }[],
    },
  },
  includes: {
    eyebrow: 'Mit tartalmaz a karbantartás?',
    title: 'Minden, amire hosszú távon szükséged van',
    lead: 'Nem csak akkor nyúlunk az oldalhoz, amikor már valami elromlott. A cél, hogy a problémákat még azelőtt észrevegyük, hogy neked vagy az ügyfeleidnek gondot okoznának.',
    items: [
      { icon: 'refresh', title: 'Technikai frissítések', text: 'Naprakészen tartjuk a rendszert, a motort és a bővítményeket, kompatibilitás-ellenőrzéssel.' },
      { icon: 'database', title: 'Biztonsági mentések', text: 'Rendszeres mentésekkel gondoskodunk róla, hogy probléma esetén legyen mihez visszanyúlni.' },
      { icon: 'shield-check', title: 'Biztonsági ellenőrzés', text: 'Figyelünk a weboldal biztonságára, és kezeljük a felmerülő technikai problémákat.' },
      { icon: 'wrench', title: 'Hibajavítás', text: 'Ha valami nem úgy működik, ahogy kellene, utánanézünk és megoldjuk.' },
      { icon: 'file-text', title: 'Tartalmi módosítások', text: 'Új szöveg, kép, szolgáltatás vagy referencia? Küldd el, és elvégezzük helyetted.' },
      { icon: 'gauge', title: 'Sebesség és teljesítmény', text: 'Figyeljük a teljesítményt, és szükség esetén optimalizáljuk a betöltési sebességet.' },
      { icon: 'search', title: 'Technikai SEO', text: 'Figyelünk az alapvető technikai SEO-beállításokra, hogy a weboldalad keresőbarát maradjon.' },
      { icon: 'eye', title: 'Folyamatos felügyelet', text: 'Nem csak akkor foglalkozunk az oldaladdal, amikor problémát jelzel – rendszeresen ellenőrizzük.' },
    ],
  },
  justAsk: {
    eyebrow: 'Te csak szólsz. Mi megcsináljuk.',
    title: 'Nem kell fejlesztőt keresned minden apró módosításhoz',
    examples: ['Megváltozott a telefonszámod?', 'Felkerült egy új szolgáltatás?', 'Új képet szeretnél az oldalra?', 'Megjelent egy új referencia?', 'Át kell írni egy szöveget?'],
    text: 'Nem kell belépned a kezelőfelületre, és nem kell órákat töltened a megoldással. Egyszerűen jelzed, mire van szükséged, mi pedig elvégezzük a módosítást.',
  },
  how: {
    eyebrow: 'Hogyan működik?',
    title: 'Átvesszük tőled a weboldallal járó feladatokat',
    steps: [
      { title: 'Átvesszük a weboldalad', text: 'Megismerjük a weboldal technikai felépítését, rendszerét és beállításait.' },
      { title: 'Folyamatosan figyeljük', text: 'Rendszeresen ellenőrizzük a működését, frissítjük a szükséges elemeket.' },
      { title: 'Te jelzed, ha kell valami', text: 'Ha új tartalomra vagy módosításra van szükséged, egyszerűen elküldöd nekünk.' },
      { title: 'Mi elvégezzük', text: 'Nem kell fejlesztőt keresned vagy technikai problémákat megoldanod.' },
      { title: 'Te folytatod a munkád', text: 'A weboldalad a háttérben fejlődik, miközben a vállalkozásoddal foglalkozol.' },
    ],
  },
  journey: [
    { label: 'Előtte', text: 'Elavult, lassú és nehezen kezelhető weboldal.', icon: 'alert' },
    { label: 'Megújítás', text: 'Modern, gyors és ügyfélszerzésre optimalizált weboldal.', icon: 'sparkles' },
    { label: 'Karbantartás', text: 'Folyamatos frissítés, biztonság, tartalomkezelés és felügyelet.', icon: 'shield-check' },
  ],
  value: {
    eyebrow: 'Miért éri meg havonta?',
    title: 'Nem csak egy weboldalt kapsz. Nyugalmat is.',
    lead: 'A havi karbantartás azt jelenti, hogy van valaki, akihez fordulhatsz, ha a weboldaladdal kapcsolatban problémád vagy kérésed van.',
    items: [
      { icon: 'clock', title: 'Időt takarítasz meg', text: 'Nem kell technikai problémákkal, frissítésekkel és apró módosításokkal foglalkoznod.' },
      { icon: 'shield-check', title: 'Biztonságot kapsz', text: 'A weboldalad rendszeresen frissítve, ellenőrizve, a fontos adatokról mentés készül.' },
      { icon: 'users', title: 'Nem maradsz egyedül', text: 'Ha problémád van, nem kell külön fejlesztőt keresned – van, aki ismeri az oldalad.' },
      { icon: 'trending-up', title: 'Nem hagyjuk elavulni', text: 'A weboldalad nem marad érintetlenül évekre. Folyamatosan figyelünk rá.' },
    ],
  },
  sla: [
    { value: '24 órán belül', text: 'reagálunk a hibajelzésedre' },
    { value: 'Rendszeresen', text: 'biztonsági mentéseket készítünk' },
    { value: 'Folyamatosan', text: 'figyeljük és frissítjük a weboldalad' },
    { value: 'Amikor kell', text: 'elvégezzük a kért módosításokat' },
  ],
  slaNote: 'Az egyes módosítások és javítások teljesítési ideje a feladat összetettségétől függ.',
  forWhom: {
    eyebrow: 'Kinek ajánljuk?',
    title: 'Neked, ha nem szeretnél a weboldaladdal foglalkozni',
    items: [
      { title: 'Ha nincs saját fejlesztőd', text: 'Nem kell külön szakembert keresned minden technikai feladatra.' },
      { title: 'Ha fontos a biztonság', text: 'Szeretnéd, hogy valaki rendszeresen figyeljen a weboldal technikai állapotára.' },
      { title: 'Ha gyakran változik a tartalmad', text: 'Új szolgáltatások, képek, referenciák kerülnek fel az oldaladra.' },
      { title: 'Ha egyszerűen nincs rá időd', text: 'Fontosabb dolgokkal is foglalkoznod kell annál, hogy bővítményeket frissíts.' },
      { title: 'Ha hosszú távra tervezel', text: 'Nem szeretnéd, hogy a most elkészült weboldalad pár év múlva újra elavult legyen.' },
    ],
  },
  /** Az oldal alján lévő narancs CTA sáv szövege */
  lead: {
    title: 'A weboldalad már megújult. Most tartsuk is olyan állapotban.',
    text: 'Egy megújítás jelentős lépés, de önmagában nem garantálja, hogy évek múlva is ugyanolyan gyors és biztonságos lesz. A karbantartással a befektetésed hosszabb távon is értéket teremt.',
    points: ['Más által készített weboldalt is átveszünk', 'Előtte díjmentesen átnézzük a technikai állapotot', 'Hibajelzésre 24 órán belül reagálunk'],
  },
  faq: [
    { q: 'Mit jelent pontosan a weboldal karbantartása?', a: 'Rendszeresen frissítjük, ellenőrizzük és felügyeljük a weboldal technikai működését. Emellett kisebb tartalmi módosításokat és szükség esetén hibajavításokat is végzünk.' },
    { q: 'Milyen gyakran frissítitek a weboldalt?', a: 'A szükséges frissítéseket rendszeresen ellenőrizzük és elvégezzük – ez folyamatos karbantartás, nem egy előre meghatározott időpontban végzett egyszeri feladat.' },
    { q: 'Kérhetek tartalmi módosításokat is?', a: 'Igen. Ha szöveget, képet, szolgáltatást vagy egyéb kisebb tartalmat szeretnél módosítani, jelezd nekünk, és elvégezzük.' },
    { q: 'Mi történik, ha elromlik valami a weboldalon?', a: 'Jelezd nekünk a problémát, mi megvizsgáljuk az okát és megkezdjük a javítást. A hibajelzésedre 24 órán belül reagálunk.' },
    { q: 'Készítetek biztonsági mentéseket?', a: 'Igen, a karbantartás részeként rendszeres biztonsági mentésekkel gondoskodunk arról, hogy probléma esetén legyen mihez visszanyúlni.' },
    { q: 'Csak általatok készített weboldalakat vállaltok?', a: 'Más által készített weboldalak karbantartását is vállalhatjuk. Az együttműködés előtt megvizsgáljuk a weboldal technikai állapotát és felépítését.' },
    { q: 'Mennyi ideig tart egy kért módosítás?', a: 'A kisebb módosításokat igyekszünk minél gyorsabban elvégezni. A pontos teljesítési idő a kérés összetettségétől függ.' },
    { q: 'Mi történik, ha nincs szükségem karbantartásra?', a: 'Dönthetsz úgy, hogy önállóan kezeled a weboldaladat. Javasoljuk, hogy legalább rendszeres biztonsági mentésről, frissítésekről és ellenőrzésről gondoskodj.' },
  ] as Faq[],
};
