import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const wt = read('src/data/walkthroughData.ts');
const rg = read('src/data/rosterGearData.ts');
const ls = read('src/data/labyrinthSummonsData.ts');
const ac = read('src/data/achievementsData.ts');
const tr = read('src/data/trackables.ts');
const rules = read('firestore.rules');

const errors = [];
const assertCount = (text, regex, expected, label) => {
  const matches = [...text.matchAll(regex)];
  if (matches.length !== expected) {
    errors.push(`${label}: expected ${expected}, found ${matches.length}`);
  }
  return matches.map((m) => m[1]);
};

const stopIds = assertCount(wt, /id:\s*'(wt-\d+-[a-z0-9-]+)'/g, 16, 'Walkthrough stops');
const repIds = assertCount(wt, /id:\s*'(rep-\d+)'/g, 20, 'Reports');
const wpnIds = assertCount(rg, /id:\s*'(wpn-\d+-[a-z0-9-]+)'/g, 31, 'Warriors / Lv.100 weapons');
const setIds = assertCount(rg, /id:\s*'(set-\d+-[a-z0-9-]+)'/g, 11, 'Lv.100 sets');
const sumIds = assertCount(ls, /id:\s*'(sum-\d+-[a-z0-9-]+)'/g, 15, 'Summon milestones');
const accIds = assertCount(ac, /id:\s*'(acc-[a-z0-9-]+)'/g, 10, 'Achievement milestones');

const allIds = [...stopIds, ...repIds, ...wpnIds, ...setIds, ...sumIds, ...accIds];
const uniqueIds = new Set(allIds);
if (uniqueIds.size !== allIds.length) {
  errors.push(`Duplicate trackable IDs detected (${allIds.length} total vs ${uniqueIds.size} unique)`);
}

for (const id of [...wpnIds, ...setIds, ...sumIds, ...accIds]) {
  if (!tr.includes(`'${id}'`)) {
    errors.push(`Trackable ID missing from src/data/trackables.ts: ${id}`);
  }
}

const rulesAllowlist = /checked\.keys\(\)\.hasOnly\(\[([\s\S]*?)\]\)/.exec(rules)?.[1] ?? '';
const rulesIds = new Set(assertCount(rulesAllowlist, /'([^']+)'/g, 103, 'Firestore progress allowlist'));
for (const id of uniqueIds) {
  if (!rulesIds.has(id)) errors.push(`Firestore progress allowlist is missing ${id}`);
}
for (const id of rulesIds) {
  if (!uniqueIds.has(id)) errors.push(`Unexpected Firestore progress ID: ${id}`);
}

if (errors.length > 0) {
  console.error('[audit:data] FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log(
  `[audit:data] PASS — ${stopIds.length} Stops, ${repIds.length} Reports, ${wpnIds.length} Warriors (34 Lv.100 Exclusives), ${setIds.length} Sets, ${sumIds.length} Summon groups (59 stones), ${accIds.length} Acc/RA milestones (${uniqueIds.size} unique trackables).`,
);
