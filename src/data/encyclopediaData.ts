import type { BossBestiaryEntry } from '../types/guide';

export const BOSS_CODEX_DATA: BossBestiaryEntry[] = [
  {
    id: 'boss-01-chaos-013',
    name: 'Chaos (Scenario 013 Finale)',
    category: 'Story Boss',
    location: '013 Epilogue — Conclusion of the Cycle',
    levelAndHp: '3-Round Story Climax',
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
    keyAttacks: 'Wakening Darkness (90× after 60s → +450% ATK/DEF), Destroy, Via Dolorosa, Quo Vadis',
    tactics: 'Permanently unrevisitable once cleared! Open with Manual Asura to permanently delete [[SPOILER:the boss summon|Shinryu Verus]], then burst inside 60 seconds (or use Lv. 1 99.9× Iai Strike + Sniper Eye Wall Rush). Opens northern World B + unlocks Report 19.',
  },
  {
    id: 'boss-03-edge-of-discord',
    name: '[[SPOILER:True Chaos|Feral Chaos]] — True Superboss',
    spoilerAlias: 'Scenario 000 Final Superboss (Lv. 130)',
    category: 'Scenario 000 Superboss',
    location: '000 Act V — [[SPOILER:Final 5-Floor Gateway|Edge of Discord]] (Floor 5)',
    levelAndHp: 'Lv. 130 · 125,698 HP · ATK 183 / DEF 167 · Init BRV 1,070',
    summonAndAssist: '[[SPOILER:Boss Summon|Shinryu Verus]] · Assist: Garland',
    keyAttacks: 'BRV: Vicious, Spew, Erupt, Destroy, Splinter, Raid · HP: Quo Vadis, Deus Iratus, Via Dolorosa, Ventus Ire, Lux Magnus, Flagro Maximus · Accessories: Eternal Discord (empties your EX & Assist on HP hit!), Endless Despair, Ruthless Atrocity',
    tactics: '1) Open with Manual Asura to delete [[SPOILER:the boss summon|Shinryu Verus]] (restart if it fails). 2) Fastest clear: Lv. 1 lead with Smiting Soul (Iai Strike) + Sniper Eye + Exp to BRV + Level Gap >=90 + 99.9× constant boosters → 9,999 BRV break → Wall Rush HP attack exceeding displayed cap for a sub-minute kill! 3) Conventional: block/dodge predictable Destroy strings and burn EX Revenge / Assist Change defensively before HP contact.',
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
    tactics: 'Enter with extracted cave-icon Lv. 100 Labyrinth gear (Ancient Weapon or Succubus’s Soul) + strong recruited Party/Assist cards. Defeating him opens Floor 99F: Cloister of Heroes (HER 99F) for the Lv. 100 Death Blade!',
  },
  {
    id: 'boss-05-report08',
    name: 'Report 08 Secret Unlock Duels (Gabranth & Gilgamesh)',
    category: 'Story Boss',
    location: 'Reports Menu → Report 08 (Unlocks after 013 Prologue)',
    levelAndHp: 'Gabranth Lv. 10 (as Shantotto) · Gilgamesh Lv. 15 (as Bartz)',
    summonAndAssist: 'Standard Story AI',
    keyAttacks: 'Gabranth EX Charge / Gilgamesh multi-weapon swings',
    tactics: 'Report 08 has 3 aqua segments: clear Page 2 (Shantotto vs. Gabranth → Prishe 300 PP), watch Page 3 (The Roving Swordsman scene — unlocks Page 6!), then clear Page 6 (Bartz vs. Gilgamesh Lv.15 → Gilgamesh 300 PP)!',
  },
];

export const VERSION_IMPORT_NOTES = [
  { label: 'Title IDs', detail: 'ULUS10566 (NA) · ULES01505 (EU) · NPJH50377 (JP) · NPHH00293 (Asia). PAL/EU translates dialogue/events to Fr/De/Es/It while keeping menus/items/battle text in English.' },
  { label: 'Data Install', detail: '492 MB / 574 MB / 814 MB (FF Wiki) or 815 MB (SE NA Manual p.17). Plays the FF VI Magitek Armor intro with Terra’s Theme (L/R/□ ×10 triggers Kefka/Edgar/Sabin/Cyan cameo).' },
  { label: 'Prologus Transfer (Safe for RA #3515)', detail: 'Unlocks Assist-only Aerith Gainsborough + transfers Midgar Flower (LUK +4, crafts Lightning’s Axis Blade → Odin Blade) & Chocobo Cologne (LUK +4). Hard Arcade caps at Lv.50 in NA/EU vs Lv.60 in JP.' },
  { label: 'JP-Only / Removed in West', detail: 'Mog Web & Official Quests (Super Rocket Lv.100 set) and Gilgamesh Great Genji Armor DLC were JP-only; NA/PAL players can still obtain Super Rocket pieces via Friend Card ghost drops.' },
];
