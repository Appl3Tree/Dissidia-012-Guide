import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const corpus = [
  read('src/data/walkthroughData.ts'),
  read('src/data/rosterGearData.ts'),
  read('src/data/labyrinthSummonsData.ts'),
  read('src/data/achievementsData.ts'),
  read('src/data/encyclopediaData.ts'),
].join('\n').toLowerCase();

const probes = [
  'path to sanctuary',
  'an undocumented battle',
  'confessions of the creator',
  'southern lufenia',
  'edge of discord',
  'report 08',
  'prishe',
  'gilgamesh',
  'odin blade',
  'cimmerian edge',
  'highway star',
  'seal of lufenia',
  'judgment of lufenia',
  'asura',
  'shinryu verus',
  'cloister of heroes',
  'death blade',
  'the forsaken lands',
  'the confident one',
  'prologus',
  'hero’s hopes',
  'blackcrystal sliver',
  'fal’cie husk',
  'mallet',
  'seal evil',
  'double trouble',
  'gateway to departure',
  'gateway of good and evil',
  'beyond the continent',
];

const missing = probes.filter((p) => !corpus.includes(p));
if (missing.length > 0) {
  console.error('[audit:search] FAILED — missing probes:', missing);
  process.exit(1);
}

// Verify cold-load lazy isolation in App.tsx & trackables.ts
const appSrc = read('src/App.tsx');
const trackSrc = read('src/data/trackables.ts');
const forbidden = ['rosterGearData', 'labyrinthSummonsData', 'achievementsData', 'encyclopediaData'];
const leaks = forbidden.filter((f) => appSrc.includes(f) || trackSrc.includes(f));
if (leaks.length > 0) {
  console.error('[audit:search] FAILED — eager import of lazy chunks in App/trackables:', leaks);
  process.exit(1);
}

const distAssets = path.resolve('dist/assets');
if (fs.existsSync(distAssets)) {
  const indexFile = fs.readdirSync(distAssets).find((f) => f.startsWith('index-') && f.endsWith('.js'));
  if (indexFile) {
    const bundle = fs.readFileSync(path.join(distAssets, indexFile), 'utf8');
    const staticImports = [...bundle.matchAll(/import\s*[^;]*from\s*["']\.\/([^"']+)["']/g)].map((m) => m[1]);
    const badStatic = staticImports.filter((f) =>
      /^(firebase|roster-gear-data|labyrinth-summons-data|achievements-data|encyclopedia-reference)-/.test(f),
    );
    if (badStatic.length > 0) {
      console.error('[audit:search] FAILED — static eager import in dist index bundle:', badStatic);
      process.exit(1);
    }
  }
}

console.log(`[audit:search] PASS — all ${probes.length} search probes present & all 4 lazy chunks + firebase isolated.`);
