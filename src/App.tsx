import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CompanionState, CycleId, NavTabId } from './types/guide';
import {
  COMPANION_STORAGE_KEY,
  CYCLE_META,
  GUIDE_SUBTITLE,
  GUIDE_TITLE,
  NAV_TABS,
} from './data/guideMeta';
import { ALL_TRACKABLES, TRACKABLE_LABELS } from './data/trackables';
import { REPORTS_DATA, WALKTHROUGH_STOPS } from './data/walkthroughData';
import { useGuideProgress } from './hooks/useGuideProgress';
import { computeProgress } from './lib/progressAndGate';
import { formatSpoilerText } from './lib/spoilerText';
import { AuthSyncModal } from './components/ui/AuthSyncModal';
import { SyncConflictModal } from './components/ui/SyncConflictModal';
import { CommandPalette, type SearchDoc } from './components/ui/CommandPalette';
import { HubView } from './components/views/HubView';
import { WalkthroughView } from './components/views/WalkthroughView';
import { RosterGearView } from './components/views/RosterGearView';
import { LabyrinthSummonsView } from './components/views/LabyrinthSummonsView';
import { CodexView } from './components/views/CodexView';
import { AchievementsView } from './components/views/AchievementsView';
import { NotesView } from './components/views/NotesView';

const DEFAULT_COMPANION: CompanionState = {
  activeTab: 'hub',
  activeCycleFilter: 'all',
  showOnlyCutoffsAndUnlocks: false,
};

function loadCompanion(): CompanionState {
  try {
    const raw = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (!raw) return DEFAULT_COMPANION;
    const parsed = JSON.parse(raw) as Partial<CompanionState>;
    const validTab = NAV_TABS.some((t) => t.id === parsed.activeTab)
      ? (parsed.activeTab as NavTabId)
      : 'hub';
    const validFilter =
      parsed.activeCycleFilter === 'all' ||
      CYCLE_META.some((c) => c.id === parsed.activeCycleFilter)
        ? (parsed.activeCycleFilter as CycleId | 'all')
        : 'all';
    return {
      activeTab: validTab,
      activeCycleFilter: validFilter,
      showOnlyCutoffsAndUnlocks: Boolean(parsed.showOnlyCutoffsAndUnlocks),
    };
  } catch {
    return DEFAULT_COMPANION;
  }
}

const STATIC_SEARCH_DOCS: SearchDoc[] = [
  {
    id: 'search-boss-codex',
    title: 'Bosses & Endgame Tactics (Standard Clears, Asura & Iai Strike)',
    subtitle: 'Chaos, Southern Lufenia Lv. 95, Act V Lv. 130 Superboss & DEM 98F Lawless',
    category: 'BOSSES',
    tab: 'codex',
    keywords: 'boss tactics asura iai strike sniper eye wall rush [[SPOILER:boss summon|Shinryu Verus]] [[SPOILER:final boss|Feral Chaos]] [[SPOILER:final gateway|Edge of Discord]] lawless dem 98f data install prologus title ids',
  },
  {
    id: 'search-farm-routes',
    title: 'Endgame EXP / AP / KP / Gil Speed-Farming Builds',
    subtitle: 'Lv.100 Gabranth (1 fight Lv.97+), Gateway of Good and Evil 10× AP, The Forsaken Lands 50,000+ KP, Friendship Incense Gil',
    category: 'FARMING',
    tab: 'labyrinth-summons',
    keywords: 'exp ap kp gil farming gabranth good and evil forsaken lands friendship incense bonus day chocobo diamond cloister of heroes her 99f tent cottage job cards chemist geomancer',
  },
  {
    id: 'search-aerith-assist',
    title: 'Aerith Gainsborough (Assist) & Prologus / 2008 Import Rules',
    subtitle: 'Prologus: Aerith Assist and earned rewards. Original Dissidia import carries over selected progress (see Achievements for RetroAchievements rules).',
    category: 'ROSTER & GEAR',
    tab: 'roster-gear',
    stopId: 'aerith-assist',
    keywords: 'aerith prologus midgar flower odin blade cimmerian edge highway star battlegen ex burst removed',
  },
  {
    id: 'search-cycle-journal',
    title: 'Cycle Journal — Run Status, Notes & Backup Files',
    subtitle: 'Track PSP Bonus Day, 000 Party, Banked KP, Labyrinth floor, synced notes & Cloud Sync',
    category: 'JOURNAL',
    tab: 'notes',
    keywords: 'notes journal status backup export import file cloud sync reset',
  },
];

export default function App() {
  const {
    state,
    user,
    syncStatus,
    syncError,
    conflict,
    isFirebaseConfigured,
    toggleItem,
    setTheme,
    setEditionMode,
    setGuideMode,
    setSpoilerSafe,
    setNotes,
    setLastVisitedStop,
    replaceState,
    resetProgress,
    resolveConflict,
    forcePushCloud,
    ensureAuthSubscribed,
  } = useGuideProgress();

  const [companion, setCompanion] = useState<CompanionState>(loadCompanion);
  const [focusTarget, setFocusTarget] = useState<{ id: string; seq: number } | undefined>(undefined);
  const [authOpen, setAuthOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openAuthModal = useCallback(() => {
    ensureAuthSubscribed();
    setPaletteOpen(false);
    setAuthOpen(true);
  }, [ensureAuthSubscribed]);

  useEffect(() => {
    if (conflict) {
      setAuthOpen(false);
      setPaletteOpen(false);
    }
  }, [conflict]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPANION_STORAGE_KEY, JSON.stringify(companion));
    } catch {
      // Ignore storage failures
    }
  }, [companion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (conflict) return;
        setAuthOpen(false);
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict]);

  const progress = useMemo(() => computeProgress(state.checked), [state.checked]);

  const searchDocs = useMemo<SearchDoc[]>(() => {
    const tabLabels = Object.fromEntries(NAV_TABS.map((t) => [t.id, t.shortLabel])) as Record<NavTabId, string>;
    const docs: SearchDoc[] = [];
    for (const stop of WALKTHROUGH_STOPS) {
      docs.push({
        id: `search-${stop.id}`,
        title: stop.spoilerTitle ? `${stop.order}. ${stop.spoilerTitle}` : `${stop.order}. ${stop.title}`,
        subtitle: `${stop.cycleLabel} · Lead: ${stop.leadCharacter} — ${stop.summary}`,
        category: 'Walkthrough',
        tab: 'walkthrough',
        stopId: stop.id,
        keywords: [
          stop.cycleId,
          stop.inlineEnemies.join(' '),
          stop.cutoffWarning ?? '',
          stop.retroAchievementsWarning ?? '',
          stop.steps.join(' '),
          ...stop.route.map((section) => `${section.title} ${section.steps.join(' ')}`),
          stop.pickups.map((p) => `${p.name} ${p.location}`).join(' '),
          stop.editionDelta ? `${stop.editionDelta.pspGlobal} ${stop.editionDelta.prologusImport}` : '',
        ].join(' '),
      });
    }
    docs.push(...STATIC_SEARCH_DOCS);
    for (const rep of REPORTS_DATA) {
      docs.push({
        id: `search-${rep.id}`,
        title: `Report ${String(rep.number).padStart(2, '0')} — ${rep.unlockCondition}`,
        subtitle: rep.sideContentAndBattle,
        category: '20 Reports',
        tab: 'walkthrough',
        stopId: rep.id,
        keywords: rep.secretUnlock ?? '',
      });
    }
    for (const t of ALL_TRACKABLES) {
      if (t.category === 'walkthrough' || t.category === 'report') continue;
      docs.push({
        id: `search-${t.id}`,
        title: t.label,
        subtitle: `Open in ${tabLabels[t.tab]}`,
        category: t.category.toUpperCase(),
        tab: t.tab,
        stopId: t.tab === 'roster-gear' ? t.id : undefined,
        keywords: `${t.category}`,
      });
    }
    return docs;
  }, []);

  const navigateTab = useCallback(
    (tab: NavTabId, targetId?: string) => {
      setCompanion((prev) => ({
        ...prev,
        activeTab: tab,
        ...(targetId ? { activeCycleFilter: 'all', showOnlyCutoffsAndUnlocks: false } : {}),
      }));
      if (targetId) {
        setFocusTarget((prev) => ({ id: targetId, seq: (prev?.seq ?? 0) + 1 }));
        if (targetId.startsWith('wt-')) {
          setLastVisitedStop(targetId);
        }
      } else {
        setFocusTarget(undefined);
      }
    },
    [setLastVisitedStop],
  );

  const labelForId = useCallback(
    (id: string) => {
      const rawLabel = Object.prototype.hasOwnProperty.call(TRACKABLE_LABELS, id)
        ? TRACKABLE_LABELS[id]
        : id;
      return formatSpoilerText(rawLabel, state.preferences.spoilerSafe);
    },
    [state.preferences.spoilerSafe],
  );

  const anyModalOpen = Boolean(conflict) || authOpen || paletteOpen;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 rounded-lg px-3 py-2 text-xs font-semibold d012-skip-link"
      >
        Skip to main content
      </a>

      <header
        inert={anyModalOpen}
        className="sticky top-0 z-40 d012-topbar border-b border-[var(--border-subtle)]"
      >
        <div className="mx-auto max-w-7xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              className="btn-secondary min-h-9 inline-flex items-center rounded-lg px-2.5 py-1.5 text-xs font-mono font-semibold shrink-0"
              title="Back to Final Fantasy 100% Guides Hub"
            >
              ← FF Hub
            </a>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-lg font-bold text-[var(--ink-primary)] truncate">
                {GUIDE_TITLE}
              </h1>
              <p className="text-[11px] text-[var(--ink-muted)] truncate hidden sm:block">{GUIDE_SUBTITLE}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden md:inline-flex items-center rounded-lg px-2.5 py-1.5 text-xs font-mono font-bold d012-badge-gold">
              {progress.percent}% ({progress.done}/{progress.total})
            </span>

            <button
              type="button"
              onClick={() => {
                setAuthOpen(false);
                setPaletteOpen(true);
              }}
              className="btn-secondary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
              aria-label="Open global search (Ctrl+K)"
            >
              Search <span className="font-mono text-[10px] ml-1">Ctrl+K</span>
            </button>

            <button
              type="button"
              onClick={() => setSpoilerSafe(!state.preferences.spoilerSafe)}
              aria-pressed={state.preferences.spoilerSafe}
              className={`min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all ${
                state.preferences.spoilerSafe ? 'd012-badge-gold' : 'btn-secondary'
              }`}
            >
              {state.preferences.spoilerSafe ? 'Spoilers: Safe' : 'Spoilers: Shown'}
            </button>

            <button
              type="button"
              onClick={() => setTheme(state.preferences.theme === 'dark' ? 'light' : 'dark')}
              className="btn-secondary min-h-9 rounded-lg px-2.5 py-1.5 text-xs font-semibold"
              aria-label="Toggle dark or light theme"
            >
              {state.preferences.theme === 'dark' ? 'Light' : 'Dark'}
            </button>

            <button
              type="button"
              onClick={openAuthModal}
              className="btn-primary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              {user
                ? syncStatus === 'syncing'
                  ? 'Syncing…'
                  : syncStatus === 'conflict'
                    ? 'Sync Review'
                    : syncStatus === 'error'
                      ? 'Sync Issue'
                      : 'Cloud Synced'
                : 'Cloud Sync'}
            </button>
          </div>
        </div>

      </header>

      <div inert={anyModalOpen} className="border-b border-[var(--border-subtle)] bg-[var(--surface-canvas)]">
        <nav
          aria-label="Dissidia 012 Guide Sections"
          className="mx-auto max-w-7xl px-4 py-2 flex items-center gap-1.5 overflow-x-auto"
        >
          {NAV_TABS.map((tab) => {
            const active = companion.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => navigateTab(tab.id)}
                className={`shrink-0 min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  active ? 'tab-pill-active' : 'btn-ghost'
                }`}
              >
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <main
        id="main-content"
        tabIndex={-1}
        inert={anyModalOpen}
        className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 outline-none"
      >
        {companion.activeTab === 'hub' && (
          <HubView
            checked={state.checked}
            editionMode={state.preferences.editionMode}
            guideMode={state.preferences.guideMode}
            spoilerSafe={state.preferences.spoilerSafe}
            lastVisitedStopId={state.lastVisitedStopId}
            onSetEditionMode={setEditionMode}
            onSetGuideMode={setGuideMode}
            onNavigateTab={navigateTab}
          />
        )}
        {companion.activeTab === 'walkthrough' && (
          <WalkthroughView
            checked={state.checked}
            editionMode={state.preferences.editionMode}
            guideMode={state.preferences.guideMode}
            spoilerSafe={state.preferences.spoilerSafe}
            cycleFilter={companion.activeCycleFilter}
            showOnlyCutoffs={companion.showOnlyCutoffsAndUnlocks}
            focusTarget={focusTarget}
            lastVisitedStopId={state.lastVisitedStopId}
            onSetCycleFilter={(f) => setCompanion((p) => ({ ...p, activeCycleFilter: f }))}
            onSetShowOnlyCutoffs={(v) => setCompanion((p) => ({ ...p, showOnlyCutoffsAndUnlocks: v }))}
            onToggleItem={toggleItem}
            onVisitStop={setLastVisitedStop}
          />
        )}
        {companion.activeTab === 'roster-gear' && (
          <RosterGearView
            checked={state.checked}
            spoilerSafe={state.preferences.spoilerSafe}
            focusTarget={focusTarget}
            onToggleItem={toggleItem}
          />
        )}
        {companion.activeTab === 'labyrinth-summons' && (
          <LabyrinthSummonsView
            checked={state.checked}
            spoilerSafe={state.preferences.spoilerSafe}
            onToggleItem={toggleItem}
          />
        )}
        {companion.activeTab === 'codex' && <CodexView spoilerSafe={state.preferences.spoilerSafe} />}
        {companion.activeTab === 'achievements' && (
          <AchievementsView
            checked={state.checked}
            spoilerSafe={state.preferences.spoilerSafe}
            onToggleItem={toggleItem}
          />
        )}
        {companion.activeTab === 'notes' && (
          <NotesView
            state={state}
            ownerUid={user?.uid}
            onSetNotes={setNotes}
            onImportState={replaceState}
            onResetProgress={resetProgress}
            onOpenAuth={openAuthModal}
          />
        )}
      </main>

      <footer
        inert={anyModalOpen}
        className="border-t border-[var(--border-subtle)] py-5 text-center text-xs text-[var(--ink-muted)]"
      >
        <p>
          Dissidia 012 [duodecim] Final Fantasy — 100% Cycle Codex · Part of the{' '}
          <a
            href="https://appl3tree.github.io/FF-Guides/"
            className="underline hover:text-[var(--accent-gold)]"
          >
            Final Fantasy 100% Guides Suite
          </a>
        </p>
      </footer>

      <AuthSyncModal
        open={authOpen && !conflict}
        onClose={() => setAuthOpen(false)}
        user={user}
        syncStatus={syncStatus}
        syncError={syncError}
        isFirebaseConfigured={isFirebaseConfigured}
        onForceSync={forcePushCloud}
      />

      <SyncConflictModal conflict={conflict} labelForId={labelForId} onResolve={resolveConflict} />

      <CommandPalette
        open={paletteOpen && !conflict}
        onClose={() => setPaletteOpen(false)}
        docs={searchDocs}
        spoilerSafe={state.preferences.spoilerSafe}
        onNavigate={navigateTab}
      />
    </div>
  );
}
