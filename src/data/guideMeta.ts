import type { CycleId, EditionMode, NavTabId } from '../types/guide';

export const GUIDE_SLUG = 'dissidia-012';
export const GUIDE_TITLE = 'Dissidia 012 [duodecim] Final Fantasy';
export const GUIDE_SUBTITLE = '100% Cycle Codex — Story Walkthrough, Reports, Warriors, Summons & Labyrinth';

export const STORAGE_KEY = 'dissidia012Guide.state.v2';
export const THEME_STORAGE_KEY = 'dissidia012Guide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:dissidia-012';

export const CYCLE_META: {
  id: CycleId;
  order: number;
  label: string;
  shortLabel: string;
  scope: string;
  highlight?: string;
}[] = [
  { id: 'arc-012', order: 1, label: 'Scenario 012: Treachery of the Gods', shortLabel: '012 Story', scope: 'Prologue · Ch. 1–7 · Epilogue (6 Newcomers)', highlight: 'UNLOCKS 013 AND LABYRINTH' },
  { id: 'arc-013', order: 2, label: 'Scenario 013: Light to All', shortLabel: '013 Story', scope: 'Prologue · Ch. 1–10 · Epilogue · Chaos', highlight: 'UNLOCKS 000 FREE ON CLEAR' },
  { id: 'arc-000', order: 3, label: 'Scenario 000: Confessions of the Creator', shortLabel: '000 Endgame', scope: 'Acts I–V · World B · Southern Lufenia · Finale', highlight: 'SOUTHERN LUFENIA ONE-SHOT!' },
  { id: 'reports', order: 4, label: 'All 20 Reports & Secret Unlocks', shortLabel: '20 Reports', scope: 'Report 08 (Prishe/Gilgamesh) · Reports 1–20', highlight: 'PRISHE & GILGAMESH UNLOCKS' },
  { id: 'labyrinth', order: 5, label: 'Labyrinth Mode (27 Job Cards · 99F)', shortLabel: 'Labyrinth', scope: 'Cloister of Demise 98F → Heroes 99F', highlight: 'REPLACES DUEL COLOSSEUM' },
];

export const EDITION_META: Record<
  EditionMode,
  {
    label: string;
    shortLabel: string;
    platforms: string;
    saveImportNote: string;
    raAndDlcNote: string;
  }
> = {
  'psp-global': {
    label: 'Fresh Save — PSP / PS Vita (NA / EU / JP)',
    shortLabel: 'Fresh PSP Save',
    platforms: 'PSP UMD/PSN (ULUS10566 / ULES01505 / NPJH50377) · PS Vita',
    saveImportNote:
      'No save import is needed for the main route. Optional Data Install speeds up loading (North American PSP copies offer 492 MB, 574 MB, or 815 MB options; sizes vary slightly by region).',
    raAndDlcNote:
      'All 31 playable warriors, 20 Reports, 59 Summonstones, and 100 Accomplishments are obtainable on a fresh save (the Japan-only Super Rocket set can be earned in Western copies via Friend Card ghost drops).',
  },
  'prologus-import': {
    label: 'With Prologus / Dissidia (2008) Import',
    shortLabel: 'Import / Prologus',
    platforms: 'Dissidia Duodecim Prologus Transfer · Dissidia 2008 Save Transfer',
    saveImportNote:
      'Importing a Prologus save unlocks Aerith as an Assist partner and transfers earned rewards such as Midgar Flower. Importing a 2008 Dissidia save carries over selected progress, but disables almost all RetroAchievements — check the Achievements tab first if you want RetroAchievements.',
    raAndDlcNote:
      'A 2008 Dissidia import grants an Elixir Pack and optional level, AP, and PP Catalog carry-over (equipment, summons, and secret voices do not transfer).',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Cycle Codex Hub', shortLabel: 'Hub', description: '100% progress, 012/013/000 roadmap & missable warnings' },
  { id: 'walkthrough', label: '012 / 013 / 000 & Reports', shortLabel: 'Walkthrough', description: '16 chronological stops, Gateway KP rules & all 20 Reports' },
  { id: 'roster-gear', label: '31 Warriors & Lv.100 Gear', shortLabel: 'Roster & Gear', description: 'All 31 Warriors, 34 Lv.100 Exclusive Weapons, 11 Sets & Battlegen' },
  { id: 'labyrinth-summons', label: 'Labyrinth, Summons & Farm', shortLabel: 'Labyrinth', description: 'Labyrinth 99F, 27 Job Cards, 59 Summonstones & EXP/AP/KP/Gil farms' },
  { id: 'codex', label: 'Bosses & Endgame Tactics', shortLabel: 'Bosses', description: 'Story bosses, Asura + 99.9× Iai Strike Wall Rush & DEM 98F tactics' },
  { id: 'achievements', label: 'Achievements', shortLabel: 'Achievements', description: '100 Accomplishments, 20 Friend Card records & RetroAchievements (195 / 1,400 pts)' },
  { id: 'notes', label: 'Cycle Journal', shortLabel: 'Journal', description: 'Character & KP tracker, synced notes, backup files & Cloud Sync' },
];

export const CYCLE_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-ra-tutorial', label: 'RetroAchievements only: The Confident One tutorial survival (missable)', requiredIds: ['acc-ra-01'] },
  { id: 'gate-012', label: 'Scenario 012 Cleared (Labyrinth Unlocked)', requiredIds: ['wt-08-012-epilogue'] },
  { id: 'gate-rep08', label: 'Report 08 Cleared (Prishe & Gilgamesh Unlocked)', requiredIds: ['rep-08'] },
  { id: 'gate-013', label: 'Scenario 013 Cleared (000 Free Unlock)', requiredIds: ['wt-11-013-epilogue'] },
  { id: 'gate-lufenia', label: 'Southern Lufenia One-Shot Cleared (Report 19)', requiredIds: ['wt-13-000-southern-lufenia'] },
  { id: 'gate-summit', label: 'Scenario 000 Finale & Labyrinth HER 99F Cleared', requiredIds: ['wt-15-000-edge-of-discord', 'wt-16-labyrinth-99f'] },
];
