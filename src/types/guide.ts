export type ThemeMode = 'dark' | 'light';
export type EditionMode = 'psp-global' | 'prologus-import';
export type GuideMode = 'completionist' | 'story';

export type CycleId = 'arc-012' | 'arc-013' | 'arc-000' | 'reports' | 'labyrinth';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'roster-gear'
  | 'labyrinth-summons'
  | 'codex'
  | 'achievements'
  | 'notes';

export interface GuidePreferences {
  theme: ThemeMode;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeCycleFilter: CycleId | 'all';
  showOnlyCutoffsAndUnlocks: boolean;
}

export interface SyncConflict {
  ownerUid: string;
  authSeq: number;
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'conflict' | 'error' | 'local-only';

export interface StopPickup {
  id: string;
  name: string;
  location: string;
  missable?: boolean;
  optional?: boolean;
  category: 'unlock' | 'report' | 'summon' | 'gear' | 'boss';
}

export interface BossGuide {
  name: string;
  spoilerAlias?: string;
  levelAndHp: string;
  summonAndAssist: string;
  threats: string;
  strategy: string[];
}

interface WalkthroughRouteSection {
  title: string;
  steps: string[];
}

export interface WalkthroughStop {
  id: string;
  order: number;
  cycleId: CycleId;
  cycleLabel: string;
  leadCharacter: string;
  title: string;
  spoilerTitle?: string;
  cutoffWarning?: string;
  retroAchievementsWarning?: string;
  editionDelta?: { pspGlobal: string; prologusImport: string };
  summary: string;
  steps: string[];
  route: WalkthroughRouteSection[];
  pickups: StopPickup[];
  boss?: BossGuide;
  inlineEnemies: string[];
  storyModeEssential: boolean;
}

export interface ReportEntry {
  id: string;
  number: number;
  unlockCondition: string;
  sideContentAndBattle: string;
  secretUnlock?: string;
}

export interface WarriorWeaponEntry {
  id: string;
  number: number;
  character: string;
  spoilerAlias?: string;
  originGame: string;
  unlockAndPp: string;
  lv100Weapon: string;
  baseStats: string;
  uniquePassive: string;
  tradeRecipe: string;
  bonusExclusiveNote?: string;
}

export interface EndgameSetEntry {
  id: string;
  name: string;
  piecesReq: number;
  setBonus: string;
  piecesSummary: string;
  acquisition: string;
}

export interface SummonEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  stoneType: 'Auto & Manual' | 'Manual Only' | 'Counter (C)' | 'Boss-Only (Unobtainable)';
  effectAndDuration: string;
  acquisition: string;
}

export interface FarmingMethodEntry {
  id: string;
  resource: 'EXP' | 'AP' | 'KP' | 'Gil';
  title: string;
  yieldSummary: string;
  setupAndExecution: string;
}

export interface BossBestiaryEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  category: 'Story Boss' | 'Scenario 000 Superboss' | 'Labyrinth Boss';
  location: string;
  levelAndHp: string;
  summonAndAssist: string;
  keyAttacks: string;
  tactics: string;
}

export interface AccomplishmentHighlightEntry {
  id: string;
  code: string;
  name: string;
  category: 'In-Game Accomplishment' | 'Friend Card' | 'RetroAchievement #3515';
  requirement: string;
  tipOrCaveat: string;
  missable?: boolean;
}
