import type { NavTabId } from '../types/guide';
import { WALKTHROUGH_STOPS, REPORTS_DATA } from './walkthroughData';

export interface TrackableItem {
  id: string;
  label: string;
  category: 'walkthrough' | 'report' | 'warrior' | 'set' | 'summon' | 'achievement';
  tab: NavTabId;
  stopId?: string;
}

const STATIC_WARRIOR_IDS: TrackableItem[] = [
  { id: 'wpn-01-wol', label: 'Warrior of Light — Barbarian’s Sword (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-02-garland', label: 'Garland — Gigant Axe (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-03-firion', label: 'Firion — Wild Rose (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-04-emperor', label: 'The Emperor — Mateus’s Malice (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-05-ok', label: 'Onion Knight — Onion Sword (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-06-cod', label: 'Cloud of Darkness — Everdark (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-07-cecil', label: 'Cecil — Lightbringer & Cimmerian Edge (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-08-golbez', label: 'Golbez — Zeromus Shard (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-09-kain', label: 'Kain Highwind — Highwind (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-10-bartz', label: 'Bartz Klauser — Dorgann’s Blade (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-11-exdeath', label: 'Exdeath — Enuo’s Scourge (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-12-gilgamesh', label: 'Gilgamesh — Yoshiyuki (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-13-terra', label: 'Terra Branford — Maduin’s Horn (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-14-kefka', label: 'Kefka Palazzo — Dancing Mad (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-15-cloud', label: 'Cloud Strife — Fenrir (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-16-sephiroth', label: 'Sephiroth — One-Winged Angel (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-17-tifa', label: 'Tifa Lockhart — Seventh Heaven (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-18-squall', label: 'Squall Leonhart — Lionheart (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-19-ultimecia', label: 'Ultimecia — Shooting Star (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-20-laguna', label: 'Laguna Loire — Ragnarok Pistol (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-21-zidane', label: 'Zidane Tribal — Ozma’s Splinter (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-22-kuja', label: 'Kuja — Terra’s Legacy (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-23-tidus', label: 'Tidus — World Champion (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-24-jecht', label: 'Jecht — Sin’s Fang (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-25-yuna', label: 'Yuna — Spira’s Hope (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-26-shantotto', label: 'Shantotto — Claustrum (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-27-prishe', label: 'Prishe — Glanzfaust (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-28-gabranth', label: 'Gabranth — Chaos Blade & Highway Star (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-29-vaan', label: 'Vaan — Zodiac Blade (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-30-lightning', label: 'Lightning — Zantetsuken & Odin Blade (Lv.100)', category: 'warrior', tab: 'roster-gear' },
  { id: 'wpn-31-feral', label: '[[SPOILER:Final Secret Warrior|Feral Chaos]] — Endless Oblivion (Lv.100)', category: 'warrior', tab: 'roster-gear' },
];

const STATIC_SET_IDS: TrackableItem[] = [
  { id: 'set-01-seal-lufenia', label: 'Set: Seal of Lufenia (EX Depletion +5%)', category: 'set', tab: 'roster-gear' },
  { id: 'set-02-judgment-lufenia', label: 'Set: Judgment of Lufenia (Assist Depletion +15%)', category: 'set', tab: 'roster-gear' },
  { id: 'set-03-yamato', label: 'Set: Soul of Yamato (Genji Set)', category: 'set', tab: 'roster-gear' },
  { id: 'set-04-adamant', label: 'Set: Adamant Chains', category: 'set', tab: 'roster-gear' },
  { id: 'set-05-snowpetal', label: 'Set: Snowpetal (300 KP each)', category: 'set', tab: 'roster-gear' },
  { id: 'set-06-discord', label: 'Set: Rise of Discord ([[SPOILER:Final Secret Warrior|Feral Chaos]])', category: 'set', tab: 'roster-gear' },
  { id: 'set-07-ancient', label: 'Set: Ancient Weapon (Labyrinth RV3/DEM)', category: 'set', tab: 'roster-gear' },
  { id: 'set-08-tragedy', label: 'Set: King of Tragedy (Labyrinth RV3/DEM)', category: 'set', tab: 'roster-gear' },
  { id: 'set-09-succubus', label: 'Set: Succubus’s Soul (Labyrinth RV3/DEM)', category: 'set', tab: 'roster-gear' },
  { id: 'set-10-final-strike', label: 'Set: Final Strike (BEG 5F + HER 99F Death Blade)', category: 'set', tab: 'roster-gear' },
  { id: 'set-11-super-rocket', label: 'Set: Super Rocket (JP Quest / Friend Card)', category: 'set', tab: 'roster-gear' },
];

const STATIC_SUMMON_IDS: TrackableItem[] = [
  { id: 'sum-01-asura', label: 'Summon: Asura (Manual — 1-in-3 Destruction Roll)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-02-magic-pot', label: 'Summon: Magic Pot (Auto & Manual)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-03-demon-wall', label: 'Summon: Demon Wall (Auto & Manual)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-04-scarmiglione', label: 'Summon: Scarmiglione (Counter C)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-05-cagnazzo', label: 'Summon: Cagnazzo (Counter C)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-06-barbariccia', label: 'Summon: Barbariccia (Counter C)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-07-rubicante', label: 'Summon: Rubicante (Counter C)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-08-lich', label: 'Summon: Lich (Manual — 15s BRV 0)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-09-marilith', label: 'Summon: Marilith (Manual — BRV Freeze)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-10-kraken', label: 'Summon: Kraken (Manual — BRV Swap)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-11-tiamat', label: 'Summon: Tiamat (Manual — 3× BRV)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-12-ultima-weapon', label: 'Summon: Ultima Weapon (1,500 KP Secret Moogle)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-13-omega', label: 'Summon: Omega (1,500 KP Secret Moogle)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-14-dual-core', label: 'All 10 Core Paired Auto/Manual Summons (59 Total Stones)', category: 'summon', tab: 'labyrinth-summons' },
  { id: 'sum-15-boss-only', label: 'Museum #40 Shinryu & #49 [[SPOILER:Endgame Boss Summon|Shinryu Verus]]', category: 'summon', tab: 'labyrinth-summons' },
];

const STATIC_ACHIEVEMENT_IDS: TrackableItem[] = [
  { id: 'acc-ra-01', label: 'RetroAchievements: The Confident One (Missable 30s Tutorial!)', category: 'achievement', tab: 'achievements' },
  { id: 'acc-ra-02', label: 'RetroAchievements: Fresh Save or Prologus-Only Import Rule', category: 'achievement', tab: 'achievements' },
  { id: 'acc-01-battle-em-all', label: 'Accomplishment #034: Battle ’Em All (Fight AS every character)', category: 'achievement', tab: 'achievements' },
  { id: 'acc-02-miracle-worker', label: 'Accomplishment: Miracle Worker (Clear Scenario 000)', category: 'achievement', tab: 'achievements' },
  { id: 'acc-03-junkyard', label: 'Accomplishment #093: Junkyard Diver (100% Battlegen)', category: 'achievement', tab: 'achievements' },
  { id: 'acc-04-praemonitus', label: 'Accomplishment #096: Praemonitus (Labyrinth Tent/Cottage Storage)', category: 'achievement', tab: 'achievements' },
  { id: 'acc-05-magnus', label: 'Accomplishment #097: Magnus (30 SSS-Rank Warriors)', category: 'achievement', tab: 'achievements' },
  { id: 'acc-06-odyssey', label: 'Accomplishment #098: Odyssey & All 100 Accomplishments', category: 'achievement', tab: 'achievements' },
  { id: 'acc-07-fc-conquest', label: '20 Friend Card Accomplishments (Lord of Conquest / True Explorer)', category: 'achievement', tab: 'achievements' },
  { id: 'acc-08-ra-mastery', label: 'RetroAchievements Full Mastery (195 Achievements · 1,400 pts)', category: 'achievement', tab: 'achievements' },
];

export const ALL_TRACKABLES: TrackableItem[] = [
  ...WALKTHROUGH_STOPS.map((stop) => ({
    id: stop.id,
    label: `Stop ${stop.order}: ${stop.title}`,
    category: 'walkthrough' as const,
    tab: 'walkthrough' as const,
    stopId: stop.id,
  })),
  ...REPORTS_DATA.map((rep) => ({
    id: rep.id,
    label: `Report ${String(rep.number).padStart(2, '0')} (${rep.unlockCondition})`,
    category: 'report' as const,
    tab: 'walkthrough' as const,
  })),
  ...STATIC_WARRIOR_IDS,
  ...STATIC_SET_IDS,
  ...STATIC_SUMMON_IDS,
  ...STATIC_ACHIEVEMENT_IDS,
];

export const TRACKABLE_LABELS: Record<string, string> = Object.fromEntries(
  ALL_TRACKABLES.map((t) => [t.id, t.label]),
);
