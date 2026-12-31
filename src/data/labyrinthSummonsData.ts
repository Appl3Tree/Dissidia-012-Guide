import type { FarmingMethodEntry, SummonEntry } from '../types/guide';

export const LABYRINTH_MECHANICS = [
  {
    title: 'Replaces Duel Colosseum (2008)',
    detail: 'Duel Colosseum (Falcon/Blackjack/Invincible) was completely replaced by Labyrinth Mode (unlocked by clearing Scenario 012). There is NO "Cloister of Duodecim" and NO "Screaming/Whispering" Labyrinth sets — Floor 99F is Cloister of Heroes (HER 99F).',
  },
  {
    title: '27 Job Cards (22 FFV Jobs + 5 Status Cards)',
    detail: '3 active slots (adding a 4th cycles out the leftmost). Priority keeps: Chemist (blocks Toad/Mini/Imp/Pig/Petrify Status Cards), Geomancer (keeps cave-icon gear when using Exit card), Dancer (unlocks non-gold Doors), Red Mage (halves Treasure cost).',
  },
  {
    title: '1 Tent & 1 Cottage Persistence Rules',
    detail: 'Exit can pitch a Tent on the current floor. Cave-icon gear becomes usable outside on Exit only with Geomancer active. Goal extracts cave-icon gear even without Geomancer and offers a Cottage for stored items. One of each can coexist; retrieve the old cache before replacing it. Recruits do not carry over. Back up to another PSP slot before risking extracted gear in a new run.',
  },
  {
    title: 'Key Floors: BEG 5F → RV3 74F → DEM 98F → HER 99F',
    detail: 'Take two of the three Final Strike armors at BEG 5F per run. Conflict goals: Joy (ENC 14F), Rage (PIN 46F), Sorrow (MIR 63F), Delight (HDK 69F). RV3 74F or Demise treasure cards yield Ancient Weapon, King of Tragedy and Succubus’s Soul pieces. Win the "Lawless" [[SPOILER:True Chaos|Feral Chaos]] card at DEM 98F, then take Death Blade and the Goal at HER 99F.',
  },
];

export const SUMMONS_DATA: SummonEntry[] = [
  { id: 'sum-01-asura', name: 'Asura', stoneType: 'Manual Only', effectAndDuration: 'Queen’s Aegis is a 1-in-3 roulette: seal the opposing summon for 75s, force it to fire immediately, or destroy the opposing summonstone for the fight.', acquisition: '20 KP at Ryukahn’s Moogle or in 000 west of Pravoka (after the Chasm). Optional boss opener: only the destruction roll removes [[SPOILER:Boss Summon|Shinryu Verus]]. If your plan depends on that roll, restart on a seal or forced summon.' },
  { id: 'sum-02-magic-pot', name: 'Magic Pot', stoneType: 'Auto & Manual', effectAndDuration: 'Copies the opponent’s current BRV. Auto triggers at ≥3× the opponent’s base BRV if the player is not Broken.', acquisition: 'Auto: 012 Ch. 7, upper branch above Pearl Necklace in Gateway of Melting Snows. Manual: 40 KP at Mt. Duergar or Pravoka in 000.' },
  { id: 'sum-03-demon-wall', name: 'Demon Wall', stoneType: 'Auto & Manual', effectAndDuration: 'Prevents BRV loss from incoming BRV damage (Auto 10s at ≤50% base BRV; Manual 15s).', acquisition: 'Auto: 013 Ch. 2, far right beyond the Lv. 18 Gunner in Gateway to Decay. Manual: 30 KP at Mt. Duergar or Pravoka in 000.' },
  { id: 'sum-04-scarmiglione', name: 'Scarmiglione', stoneType: 'Counter (C)', effectAndDuration: 'Auto-counters opponent’s summon: drops opponent’s BRV to 0.', acquisition: 'Lufenia Moogle Shop (013 Ch.7/8/10) or Pravoka 000 — 100 KP.' },
  { id: 'sum-05-cagnazzo', name: 'Cagnazzo', stoneType: 'Counter (C)', effectAndDuration: 'Auto-counters opponent’s summon: Deluge locks/freezes opponent’s BRV for 30s (mirror of Marilith).', acquisition: 'Lufenia Moogle Shop (013 Ch.7/8/10) or Pravoka 000 — 100 KP.' },
  { id: 'sum-06-barbariccia', name: 'Barbariccia', stoneType: 'Counter (C)', effectAndDuration: 'Auto-counters opponent’s summon: Maelstrom swaps opponent’s BRV with yours (mirror of Kraken).', acquisition: 'Lufenia Moogle Shop (013 Ch.7/8/10) or Pravoka 000 — 100 KP.' },
  { id: 'sum-07-rubicante', name: 'Rubicante', stoneType: 'Counter (C)', effectAndDuration: 'Auto-counters opponent’s summon: triples your BRV (3×).', acquisition: 'Lufenia Moogle Shop (013 Ch.7/8/10) or Pravoka 000 — 100 KP.' },
  { id: 'sum-08-lich', name: 'Lich', stoneType: 'Manual Only', effectAndDuration: 'Opponent’s BRV falls to 0 after a 15s countdown.', acquisition: 'Land of Discord Moogle Shop (012/013 Epilogue) or Pravoka 000 — 100 KP.' },
  { id: 'sum-09-marilith', name: 'Marilith', stoneType: 'Manual Only', effectAndDuration: 'Freezes opponent’s BRV for 15s after a 5s countdown.', acquisition: 'Land of Discord Moogle Shop (012/013 Epilogue) or Pravoka 000 — 100 KP.' },
  { id: 'sum-10-kraken', name: 'Kraken', stoneType: 'Manual Only', effectAndDuration: 'Swaps opponent’s BRV with yours after a 15s countdown.', acquisition: 'Land of Discord Moogle Shop (012/013 Epilogue) or Pravoka 000 — 100 KP.' },
  { id: 'sum-11-tiamat', name: 'Tiamat', stoneType: 'Manual Only', effectAndDuration: 'Triples your BRV (3×) after a 20s countdown.', acquisition: 'Land of Discord Moogle Shop (012/013 Epilogue) or Pravoka 000 — 100 KP.' },
  { id: 'sum-12-ultima-weapon', name: 'Ultima Weapon', stoneType: 'Manual Only', effectAndDuration: 'Charges an energy beam that inflicts Bravery Break after a 50s countdown.', acquisition: '1,500 KP at the 000 Secret Moogle Shop, on the southern peninsula after To a Foreign World.' },
  { id: 'sum-13-omega', name: 'Omega', stoneType: 'Manual Only', effectAndDuration: 'Rapidly drains opponent’s BRV continuously for 13s.', acquisition: '1,500 KP at the 000 Secret Moogle Shop, on the southern peninsula after To a Foreign World.' },
  { id: 'sum-14-dual-core', name: '10 Core Paired Summons (Ifrit, Shiva, Ramuh, Carbuncle, Magus Sisters, Odin, Phoenix, Alexander, Leviathan, Bahamut)', stoneType: 'Auto & Manual', effectAndDuration: 'Auto stones (3 charges / 3 battles) found in Story Gateways; Manual stones (2 charges / 5 battles) bought in Moogle Shops. Note: Alexander Auto lasts 15s vs. Manual 10s.', acquisition: 'Total Player-Equippable Summonstones = 59 (12 Auto + 12 Manual paired + 31 Manual-only + 4 Counter).' },
  { id: 'sum-15-boss-only', name: 'Shinryu (#40) & [[SPOILER:Endgame Boss Summon|Shinryu Verus]] (#49)', spoilerAlias: 'Shinryu (#40) & Final Boss Summon (#49)', stoneType: 'Boss-Only (Unobtainable)', effectAndDuration: 'Unobtainable regenerating boss summons used by Chaos and [[SPOILER:True Chaos|Feral Chaos]].', acquisition: 'Museum Summon entries #40 and #49 unlock automatically when you clear Scenario 013 and Scenario 000 (49 total Museum Summon entries).' },
];

export const FARMING_METHODS_DATA: FarmingMethodEntry[] = [
  {
    id: 'farm-exp',
    resource: 'EXP',
    title: 'Lv. 1 → Lv. 97+ in 1 Fight (Bonus Day + Lv. 100 Gabranth)',
    yieldSummary: '1 battle ≈ Lv. 1 → 97+ (~2 minutes per warrior)',
    setupAndExecution:
      'Set PSP clock to Bonus Day (2× EXP). Equip Chocobo Down (+20%), Wing (+50%), Feather (+100%) + 5× EXP Play Plan (Hardcore or Black Chocobo, 150 PP). Create Original Rules (Init Stage BRV 1000, Crit Rate/Dmg 1000, EX Core Rate 4, EX Core Abs 700, EX Force Abs 0, EX Duration 120, Wall Rush 200, BRV Bonus -100, EX Revenge 10). Fight Lv. 100 Maximum (9) Gabranth (Extreme AI) on Edge of Madness → grab EX Core → EX Revenge → EX Mode → HP Attack + EX Burst!',
  },
  {
    id: 'farm-ap',
    resource: 'AP',
    title: '10× AP Farm (Gateway of Good and Evil — C5 Emblem)',
    yieldSummary: 'Up to 70 AP per battle (200–210 AP per chain, 0 accessory breaks!)',
    setupAndExecution:
      'Enter Scenario 000 Gateway of Good and Evil (C5 has Breakable Accessories Protected!). Equip Dazzling Diamond set (+100%) + Beckoning Cat (+100%) + Diamond Ring (+400%, 100% break) + Diamond Necklace (+200%, 100% break) + Diamond Studs (+100%, 100% break) = +900% (10× AP). Pair with Bonus Day (+3) and AP Chance (+3).',
  },
  {
    id: 'farm-kp',
    resource: 'KP',
    title: 'The Forsaken Lands 50,000+ KP Run (Lv. 1 Iai Strike)',
    yieldSummary: '43,000–52,000+ KP per run (19,008+ in Dragon King’s Gateway)',
    setupAndExecution:
      'Buy KP Bonus skills (1/day at Cornelia Castle Moogle on the 2 days after Bonus Day). Enter Scenario 000 The Forsaken Lands (Bonus Line Lv. 100, 2 Silver + 1 Gold Moogle statues) with a Lv. 1 warrior running Smiting Soul (Iai Strike) + 90.6%–99.9% constant boosters + 5× KP Bonus skills (×2⁷ ×3). Early alternative: Frozen Continent 9-battle Multichain + KP Gambler = 243 KP (1,944 with 3× KP Bonus).',
  },
  {
    id: 'farm-gil',
    resource: 'Gil',
    title: 'Friendship Incense KP-to-Gil Conversion (Millions of Gil)',
    yieldSummary: '5 KP → 1,750 Gil (+10% on Bonus Day) → millions per Forsaken Lands run',
    setupAndExecution:
      'Convert surplus KP from The Forsaken Lands into Friendship Incense (5 KP each) and sell on Bonus Day (+10% sell bonus) to easily fund all 34 Lv. 100 Exclusive Weapons (182,800 Gil each). Alternative: Arcade Time Attack Crystal Gold (<15 min) awards Megalixir + Gold Angel (100,000 Gil).',
  },
];
