/**
 * SZEKCIÓ HÁTTÉRKÉPEK
 *
 * Kép hozzáadása: tedd a képet a public/images/hatterek/ mappába az alábbi fájlnevek egyikével
 * (.webp ajánlott, de .avif / .jpg / .png is jó), majd buildelj. Ha a fájl nincs meg, a szekció a megszokott
 * hátterével jelenik meg – semmi nem utal rá, hogy oda kép is kerülhetne.
 * Hol vannak a helyek? `npm run dev`, majd nyisd meg az oldalt ?hatterek végződéssel
 * (pl. http://localhost:4321/arak/?hatterek) – szaggatott keret és a fájlnév jelzi őket.
 * A hero-k (oldalak teteje) és a lábléc szándékosan nem kapnak háttérképet.
 *
 * Ajánlott méret: 1920×1080, 200–400 KB webp. A kép sötét átmenettel jelenik meg, hogy a szöveg olvasható maradjon.
 *
 * ── FIX NEVEK ───────────────────────────────────────────────────────────
 *  fooldal-24-ora                 Főoldal – „Holnapra már látod…” (24 órás ígéret)
 *  fooldal-problemak              Főoldal – „A régi weboldalad többet árt”
 *  fooldal-szolgaltatasok         Főoldal – Szolgáltatások
 *  szolgaltatasok-mi-a-megujitas  Szolgáltatások oldal – „Mi az a weboldal megújítás?”
 *  szolgaltatas-{slug}-jelek      Szolgáltatásoldal – interaktív „jelek” blokk (pl. szolgaltatas-webshop-megujitas-jelek)
 *  szolgaltatas-{slug}-tartalom   Szolgáltatásoldal – „Mit tartalmaz?” blokk
 *  karbantartas-kockazatok        Karbantartás – „A problémák sokszor akkor derülnek ki…”
 *  karbantartas-szolj             Karbantartás – „Te csak szólsz. Mi megcsináljuk.”
 *  karbantartas-ertek             Karbantartás – „Nem csak egy weboldalt kapsz. Nyugalmat is.”
 *  arak-ket-ut                    Árak – „Két út a megújításhoz” (egyszeri díj vs. havidíj)
 *  arak-tenyezok                  Árak – „Mitől függ az ár?”
 *  folyamat-igeretek              Így dolgozunk – „Négy ígéret”
 *  rolunk-ertekeink               Rólunk – Értékeink
 *  arajanlat-szempontok           Árajánlatkérés – „Mire figyelünk az első tervezetnél?”
 *
 * ── OLDALANKÉNT AUTOMATIKUS NÉV ─────────────────────────────────────────
 *  ajanlatkeres-{oldal}  Az ajánlatkérő űrlapos szekció (főoldal, szolgáltatásoldalak, árak)
 *  ahol {oldal} az URL perjelek nélkül, kötőjellel: főoldal = fooldal,
 *  /szolgaltatasok/webshop-megujitas/ = szolgaltatasok-webshop-megujitas
 *
 * Opcionális finomhangolás képenként: átlátszóság (0–1) és fókuszpont (CSS object-position).
 */
export const BACKGROUNDS: Record<string, { opacity?: number; position?: string }> = {
  // példa: 'fooldal-problemak': { opacity: 0.35, position: 'center top' },
};

/** Az aktuális oldal kulcsa az automatikus nevekhez: '/' → 'fooldal', '/munkaink/idekor/' → 'munkaink-idekor' */
export function pageKey(pathname: string): string {
  const key = pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  return key || 'fooldal';
}
