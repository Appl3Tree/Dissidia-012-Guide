import type { BossBestiaryEntry } from '../types/guide';

export const BOSS_CODEX_DATA: BossBestiaryEntry[] = [
  {
    id: 'boss-01-chaos-013',
    name: 'Chaos (Scenario 013 Finale)',
    category: 'Story Boss',
    location: '013 Epilogue — Conclusion of the Cycle',
    levelAndHp: 'Lv. 44 · Three rounds',
    summonAndAssist: 'Shinryu (Boss-Only, Museum #40)',
    keyAttacks: 'Soul of Chaos, Scarlet Rain, Utter Chaos, Teleporting Claw combos',
    tactics: 'Stay mobile during Scarlet Rain pillars and counter-punish after his teleport slams. Clearing unlocks Scenario 000 for FREE (saving 2,000 PP) and CPU-only Chaos (300 PP).',
  },
  {
    id: 'boss-02-southern-lufenia',
    name: '[[SPOILER:Jade Dissonance Shade|Feral Chaos ("Jade Dissonance")]] — ONE-SHOT',
    spoilerAlias: 'Jade Dissonance Shade (ONE-SHOT)',
    category: 'Scenario 000 Superboss',
    location: '000 Act II — Southern Lufenia Gateway (Edge of Madness)',
    levelAndHp: 'Lv. 95 · 59,996 HP · ATK 171 / DEF 170 · Init BRV 966',
    summonAndAssist: '[[SPOILER:Boss Summon|Shinryu Verus]] · No Assist · Rules & Skills Disabled',
    keyAttacks: 'Wakening Darkness (90× after 60s → +450% ATK/DEF); Brute Force, Raid, Snarl, Spew, Deus Iratus, Ventus Ire, Lux Magnus',
    tactics: 'Permanently unrevisitable once cleared. Optional opener: only Asura’s 1-in-3 destruction roll removes [[SPOILER:the boss summon|Shinryu Verus]]; restart on a seal or forced summon if relying on it. Dodge Brute Force, punish missed HP attacks and bank damage before 60s. The win opens northern World B and Report 19.',
  },
  {
    id: 'boss-03-edge-of-discord',
    name: '[[SPOILER:True Chaos|Feral Chaos]] — True Superboss',
    spoilerAlias: 'Scenario 000 Final Superboss (Lv. 130)',
    category: 'Scenario 000 Superboss',
    location: '000 Act V — [[SPOILER:Final 5-Floor Gateway|Edge of Discord]] (Floor 5)',
    levelAndHp: 'Lv. 130 · 125,698 HP',
    summonAndAssist: '[[SPOILER:Boss Summon|Shinryu Verus]] · Assist: Garland',
    keyAttacks: 'BRV: Vicious, Spew, Erupt, Destroy, Splinter, Raid · HP: Quo Vadis, Deus Iratus, Via Dolorosa, Ventus Ire, Lux Magnus, Flagro Maximus · Accessories: Eternal Discord (empties your EX & Assist on HP hit!), Endless Despair, Ruthless Atrocity',
    tactics: 'Standard clear: dodge away from walls, punish missed HP moves, and spend EX Revenge or Assist Change before an HP attack connects. Asura is optional — only her 1-in-3 destruction roll permanently removes [[SPOILER:the boss summon|Shinryu Verus]]. For the optional Lv. 1 plan, combine Smiting Soul (which grants a small chance to instantly cause a Bravery Break on a Bravery hit), Sniper Eye, Level Gap ≥ 90, and active Booster Accessories up to 99.9×. Trigger Iai Strike with a Bravery hit, slam him into a wall with an HP attack, and repeat; one Break is not a full one-hit KO.',
  },
  {
    id: 'boss-04-dem-98f',
    name: '"Lawless" [[SPOILER:True Chaos|Feral Chaos]] (DEM 98F)',
    spoilerAlias: '"Lawless" Cloister of Demise 98F Boss',
    category: 'Labyrinth Boss',
    location: 'Labyrinth Mode — Cloister of Demise (DEM 98F)',
    levelAndHp: 'Fixed Boss Stats: Lv. 100 · 44,967 HP',
    summonAndAssist: '[[SPOILER:Boss Summon|Shinryu Verus]] · Assist: Garland',
    keyAttacks: 'Full [[SPOILER:True Chaos|Feral Chaos]] moveset inside Labyrinth restrictions (cave-icon & run-forged gear only)',
    tactics: 'Equip cave-icon gear extracted on an earlier run, or earn equipment in this one. Recruit a party and equip an Assist. At DEM 98F take the boss card instead of ending at the Goal; the win opens HER 99F. Take Death Blade and exit via that Goal to extract it.',
  },
  {
    id: 'boss-05-report08',
    name: 'Report 08 Secret Unlock Duels (Gabranth & Gilgamesh)',
    category: 'Story Boss',
    location: 'Reports Menu → Report 08 (Unlocks after 013 Prologue)',
    levelAndHp: 'Gabranth Lv. 10 (as Shantotto) · Gilgamesh Lv. 15 (as Bartz)',
    keyAttacks: 'Gabranth EX Charge / Gilgamesh multi-weapon swings',
    tactics: 'Press □ on the light-blue lines: win the page 2 duel for Prishe, watch The Roving Swordsman on page 3 to reveal page 6, then win that duel for Gilgamesh. Both fighters cost 300 PP in the PP Catalog. If page 6 is missing, go back to page 3; it is not a permanent cutoff.',
  },
];

export const VERSION_IMPORT_NOTES = [
  { label: 'Title IDs', detail: 'ULUS10566 (NA) · ULES01505 (EU) · NPJH50377 (JP) · NPHH00293 (Asia). PAL/EU translates dialogue and events into French, German, Spanish, or Italian while keeping menus, items, and battle text in English.' },
  { label: 'Data Install', detail: 'Optional install that can shorten loading times. Use a size offered by your copy (North American PSP copies list 492 MB, 574 MB, and up to 815 MB). The install screen recreates the Final Fantasy VI Magitek opening.' },
  { label: 'Prologus Transfer', detail: 'Unlocks Assist-only Aerith Gainsborough and transfers earned rewards such as Midgar Flower and Chocobo Cologne. Hard Arcade caps at Lv.50 in NA/EU vs Lv.60 in JP. See Achievements for the separate RetroAchievements import rules.' },
  { label: 'JP-Only / Removed in West', detail: 'Mog Web & Official Quests (Super Rocket Lv.100 set) and Gilgamesh Great Genji Armor DLC were JP-only; NA/PAL players can still obtain Super Rocket pieces via Friend Card ghost drops.' },
];
