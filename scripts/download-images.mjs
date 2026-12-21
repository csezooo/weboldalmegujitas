#!/usr/bin/env node
/**
 * Képek letöltése: npm run images
 *
 * A src/content/images.ts fájlban felsorolt képeket (és az EXTRA_DOWNLOADS fájlokat) tölti le
 * a `remote` címről a public mappába, az `src` útvonalra.
 *
 *   npm run images         → csak a hiányzó fájlokat tölti le
 *   npm run images:force   → mindent újratölt (felülírja a meglévőket)
 *
 * Nincs külső csomagigénye (Node 18+ beépített fetch).
 */
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const force = process.argv.includes('--force');
const source = await readFile(join(root, 'src/content/images.ts'), 'utf8');

// A fájlban használt konstansok (pl. const OLD = '…') behelyettesítése a `${OLD}` helyekre
const consts = Object.fromEntries(
  [...source.matchAll(/const\s+([A-Z_][A-Z0-9_]*)\s*=\s*['"`]([^'"`]+)['"`]/g)].map((m) => [m[1], m[2]]),
);
const resolved = source.replace(/\$\{([A-Z_][A-Z0-9_]*)\}/g, (_, name) => consts[name] ?? '');

const jobs = [];
// Képobjektumok: { src: '…', … remote: '…' }
for (const block of resolved.split(/\n\s*\},?/)) {
  const src = block.match(/\bsrc:\s*['"`]([^'"`]+)['"`]/)?.[1];
  const remote = block.match(/\bremote:\s*['"`]([^'"`]+)['"`]/)?.[1];
  if (src && remote) jobs.push({ path: src, remote });
}
// EXTRA_DOWNLOADS: { path: '…', remote: '…' }
for (const m of resolved.matchAll(/path:\s*['"`]([^'"`]+)['"`]\s*,\s*remote:\s*['"`]([^'"`]+)['"`]/g)) {
  jobs.push({ path: m[1], remote: m[2] });
}

const exists = (p) => access(p).then(() => true, () => false);
let ok = 0, skipped = 0, failed = 0;

console.log(`\n📥 Képek letöltése (${jobs.length} fájl)${force ? ' – felülírással' : ''}\n`);

for (const { path, remote } of jobs) {
  const target = join(root, 'public', path.replace(/^\//, ''));
  if (!force && (await exists(target))) {
    skipped++;
    console.log(`  ⏭  megvan:   ${path}`);
    continue;
  }
  try {
    const res = await fetch(remote, { redirect: 'follow', headers: { 'User-Agent': 'weboldalmegujitas-image-downloader' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const type = res.headers.get('content-type') ?? '';
    if (type.includes('text/html')) throw new Error('HTML érkezett kép helyett (a kép valószínűleg már nem létezik ezen a címen)');
    const buffer = Buffer.from(await res.arrayBuffer());
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, buffer);
    ok++;
    console.log(`  ✅ letöltve: ${path} (${Math.round(buffer.length / 1024)} KB)`);
  } catch (error) {
    failed++;
    console.log(`  ❌ hiba:     ${path} ← ${remote}\n               ${error.message}`);
  }
}

console.log(`\nKész: ${ok} letöltve, ${skipped} már megvolt, ${failed} hiba.`);
if (failed) {
  console.log('A hibás fájlokat másold be kézzel a public mappába (pl. a régi projekt src/assets mappájából), ugyanazon a néven.\n');
  process.exitCode = 1;
}
