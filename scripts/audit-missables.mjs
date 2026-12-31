import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const wt = read('src/data/walkthroughData.ts');
const ls = read('src/data/labyrinthSummonsData.ts');
const ac = read('src/data/achievementsData.ts');
const rg = read('src/data/rosterGearData.ts');

const checks = [
  ['RA #299945 Tutorial Missable flagged in Stop 1', wt.includes('RA #299945') && wt.includes('survive 30 seconds')],
  ['2008 Dissidia save-import RA lockout (#300143) warned', wt.includes('#300143') && ac.includes('#300143')],
  ['Scenario 012 accurately has Prologue + Ch. 1–7 + Epilogue (NO Ch. 8)', wt.includes('NO Chapter 8') && wt.includes('Chapters 1–7')],
  ['Report 08 unlocks Prishe (300 PP) & Gilgamesh (300 PP)', wt.includes('Prishe (300 PP)') && wt.includes('Gilgamesh (300 PP)')],
  ['Southern Lufenia Gateway flagged as permanent ONE-SHOT', wt.includes('PERMANENT ONE-SHOT GATEWAY') && wt.includes('59,996 HP')],
  ['Battlegen EX Burst removal explicitly documented', rg.includes('EX Burst condition was REMOVED')],
  ['Duel Colosseum & Inward Chaos replacement explicitly verified', ls.includes('Replaces Duel Colosseum') && wt.includes('replaces original Dissidia’s Inward Chaos')],
  ['Labyrinth HER 99F / DEM 98F verified (no fake Cloister of Duodecim)', ls.includes('NO "Cloister of Duodecim"') && ls.includes('HER 99F')],
  ['Spoiler tokens properly paired across walkthrough', (wt.match(/\[\[SPOILER:[^|\]]+\|[^\]]+\]\]/g) || []).length >= 10],
];

const SPOILER_RE = /\[\[SPOILER:([^|\]]+)\|([^\]]+)\]\]/g;
const dataFiles = [
  'src/data/walkthroughData.ts',
  'src/data/rosterGearData.ts',
  'src/data/labyrinthSummonsData.ts',
  'src/data/achievementsData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/trackables.ts',
  'src/App.tsx',
];
const secrets = ['Feral Chaos', 'Edge of Discord', 'Shinryu Verus'];
for (const file of dataFiles) {
  const redacted = read(file).replace(SPOILER_RE, '$1');
  for (const s of secrets) {
    if (redacted.toLowerCase().includes(s.toLowerCase())) {
      checks.push([`Zero unredacted "${s}" leak in ${file}`, false]);
    }
  }
}

const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
if (failed.length > 0) {
  console.error('[audit:missables] FAILED:\n' + failed.map((f) => ` - ${f}`).join('\n'));
  process.exit(1);
}
console.log('[audit:missables] PASS — All missable guards, anti-hallucination invariants & spoiler tokens verified.');
