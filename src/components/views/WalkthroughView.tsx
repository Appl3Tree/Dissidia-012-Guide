import { useEffect, useState } from 'react';
import type { CycleId, EditionMode, GuideMode, WarriorWeaponEntry } from '../../types/guide';
import { CYCLE_META } from '../../data/guideMeta';
import { REPORTS_DATA, WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import { formatSpoilerText } from '../../lib/spoilerText';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  cycleFilter: CycleId | 'all';
  showOnlyCutoffs: boolean;
  focusTarget?: { id: string; seq: number };
  lastVisitedStopId?: string;
  onSetCycleFilter: (f: CycleId | 'all') => void;
  onSetShowOnlyCutoffs: (v: boolean) => void;
  onToggleItem: (id: string) => void;
  onVisitStop: (stopId: string) => void;
}

const STOP_LEAD_WARRIOR_IDS: Record<string, string[]> = {
  'wt-01-012-prologue': ['wpn-30-lightning'],
  'wt-02-012-ch1': ['wpn-30-lightning'],
  'wt-03-012-ch2': ['wpn-29-vaan'],
  'wt-04-012-ch3': ['wpn-20-laguna'],
  'wt-05-012-ch4': ['wpn-25-yuna'],
  'wt-06-012-ch5-ch6': ['wpn-30-lightning', 'wpn-09-kain'],
  'wt-07-012-ch7': ['wpn-17-tifa'],
  'wt-08-012-epilogue': ['wpn-30-lightning', 'wpn-29-vaan', 'wpn-20-laguna', 'wpn-25-yuna', 'wpn-09-kain', 'wpn-17-tifa'],
  'wt-09-013-prologue-ch5': ['wpn-01-wol', 'wpn-15-cloud', 'wpn-05-ok', 'wpn-13-terra', 'wpn-07-cecil', 'wpn-23-tidus'],
  'wt-10-013-ch6-ch10': ['wpn-03-firion', 'wpn-18-squall', 'wpn-21-zidane', 'wpn-10-bartz', 'wpn-01-wol'],
  'wt-11-013-epilogue': [
    'wpn-01-wol',
    'wpn-03-firion',
    'wpn-05-ok',
    'wpn-07-cecil',
    'wpn-10-bartz',
    'wpn-13-terra',
    'wpn-15-cloud',
    'wpn-18-squall',
    'wpn-21-zidane',
    'wpn-23-tidus',
  ],
};

const STOP_LEAD_LABELS: Record<string, string> = {
  'wpn-01-wol': 'Warrior of Light',
  'wpn-03-firion': 'Firion',
  'wpn-05-ok': 'Onion Knight',
  'wpn-07-cecil': 'Cecil',
  'wpn-09-kain': 'Kain',
  'wpn-10-bartz': 'Bartz',
  'wpn-13-terra': 'Terra',
  'wpn-15-cloud': 'Cloud',
  'wpn-17-tifa': 'Tifa',
  'wpn-18-squall': 'Squall',
  'wpn-20-laguna': 'Laguna',
  'wpn-21-zidane': 'Zidane',
  'wpn-23-tidus': 'Tidus',
  'wpn-25-yuna': 'Yuna',
  'wpn-29-vaan': 'Vaan',
  'wpn-30-lightning': 'Lightning',
};

export function WalkthroughView({
  checked,
  editionMode,
  guideMode,
  spoilerSafe,
  cycleFilter,
  showOnlyCutoffs,
  focusTarget,
  lastVisitedStopId,
  onSetCycleFilter,
  onSetShowOnlyCutoffs,
  onToggleItem,
  onVisitStop,
}: WalkthroughViewProps) {
  const [showReports, setShowReports] = useState(false);
  const [expandedLeads, setExpandedLeads] = useState<Record<string, boolean>>({});
  const [warriorMap, setWarriorMap] = useState<Record<string, WarriorWeaponEntry> | null>(null);
  const [loadingWarriors, setLoadingWarriors] = useState(false);
  const [warriorsErr, setWarriorsErr] = useState(false);

  const ensureWarriorsLoaded = async () => {
    if (warriorMap || loadingWarriors) return;
    setLoadingWarriors(true);
    setWarriorsErr(false);
    try {
      const mod = await import('../../data/rosterGearData');
      const map: Record<string, WarriorWeaponEntry> = {};
      for (const w of mod.WARRIOR_WEAPONS_DATA) map[w.id] = w;
      setWarriorMap(map);
    } catch {
      setWarriorsErr(true);
    } finally {
      setLoadingWarriors(false);
    }
  };

  useEffect(() => {
    if (cycleFilter === 'reports') {
      setShowReports(true);
    }
  }, [cycleFilter]);

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.id.startsWith('rep-')) {
      setShowReports(true);
      window.requestAnimationFrame(() => {
        document.getElementById(`report-${focusTarget.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }
    const el = document.getElementById(`stop-${focusTarget.id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusTarget]);

  const visibleStops = WALKTHROUGH_STOPS.filter((stop) => {
    if (focusTarget && stop.id === focusTarget.id) return true;
    if (cycleFilter !== 'all' && cycleFilter !== 'reports' && stop.cycleId !== cycleFilter) return false;
    if (guideMode === 'story' && !stop.storyModeEssential) return false;
    if (showOnlyCutoffs && !stop.cutoffWarning && !stop.retroAchievementsWarning) return false;
    return true;
  });

  const reportsDone = REPORTS_DATA.filter((r) => checked[r.id]).length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl d012-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Story Walkthrough & Reports Checklist
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Start with Scenario 012 below, or filter by campaign as each new story unlocks.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 min-h-8 py-1 px-2 rounded-lg text-xs font-medium text-[var(--ink-secondary)] cursor-pointer hover:bg-[var(--surface-elevated)]">
            <input
              type="checkbox"
              checked={showOnlyCutoffs}
              onChange={(e) => onSetShowOnlyCutoffs(e.target.checked)}
              className="h-4 w-4 rounded"
            />
            <span>Cutoffs & Missable Alerts Only</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={cycleFilter === 'all'}
            onClick={() => onSetCycleFilter('all')}
            className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              cycleFilter === 'all' ? 'tab-pill-active' : 'btn-secondary'
            }`}
          >
            All Scenarios ({visibleStops.length})
          </button>
          {CYCLE_META.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cycleFilter === c.id}
              onClick={() => onSetCycleFilter(c.id)}
              className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                cycleFilter === c.id ? 'tab-pill-active' : 'btn-secondary'
              }`}
            >
              {c.shortLabel}
            </button>
          ))}
        </div>
      </section>

      {cycleFilter !== 'reports' && (
        <div className="space-y-4">
          {visibleStops.map((stop) => {
            const isDone = Boolean(checked[stop.id]);
            const headingText = spoilerSafe ? stop.title : (stop.spoilerTitle ?? stop.title);
            return (
              <article
                key={stop.id}
                id={`stop-${stop.id}`}
                className={`scroll-mt-40 sm:scroll-mt-28 rounded-2xl d012-card p-5 space-y-4 transition-all ${
                  isDone ? 'border-[var(--accent-lab-border)]' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      aria-label={`Mark Stop ${stop.order} complete`}
                      onClick={() => {
                        onToggleItem(stop.id);
                        onVisitStop(stop.id);
                      }}
                      className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold transition-all ${
                        isDone
                          ? 'd012-badge-lab'
                          : 'bg-[var(--surface-elevated)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {isDone ? '✓' : stop.order}
                    </button>
                    <div className="space-y-1">
                      <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                        <span className="font-semibold text-[var(--accent-cosmos)]">{stop.cycleLabel}</span>
                        {' · '}
                        Lead: {stop.leadCharacter}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                        <SpoilerText text={headingText} spoilerSafe={spoilerSafe} />
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-pressed={lastVisitedStopId === stop.id}
                    onClick={() => onVisitStop(stop.id)}
                    className={`min-h-8 rounded-lg px-2.5 py-1 text-[11px] font-mono shrink-0 ${
                      lastVisitedStopId === stop.id ? 'd012-badge-gold font-bold' : 'btn-ghost'
                    }`}
                  >
                    {lastVisitedStopId === stop.id ? 'Bookmarked' : 'Bookmark'}
                  </button>
                </div>

                {stop.cutoffWarning && (
                  <div className="rounded-xl d012-callout-chaos p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                    <span className="font-mono font-bold uppercase text-[var(--accent-chaos)] mr-1.5">
                      IMPORTANT:
                    </span>
                    <SpoilerText text={stop.cutoffWarning} spoilerSafe={spoilerSafe} />
                  </div>
                )}

                {stop.retroAchievementsWarning && (
                  <aside className="rounded-xl d012-callout-gold p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                    <strong className="mr-1.5 text-[var(--accent-gold)]">RetroAchievements only:</strong>
                    <SpoilerText text={stop.retroAchievementsWarning} spoilerSafe={spoilerSafe} />
                  </aside>
                )}

                {stop.editionDelta && (
                  <div className="rounded-xl d012-callout-cosmos p-3 text-xs text-[var(--ink-secondary)]">
                    <span className="font-mono font-semibold text-[var(--accent-cosmos)] mr-1.5">
                      {editionMode === 'psp-global' ? 'FRESH PSP SAVE:' : 'PROLOGUS / IMPORT:'}
                    </span>
                    {editionMode === 'psp-global' ? stop.editionDelta.pspGlobal : stop.editionDelta.prologusImport}
                  </div>
                )}

                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
                </p>

                <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {stop.steps.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                    </li>
                  ))}
                </ol>

                <div className="space-y-2">
                  <h4 className="font-mono text-[11px] font-semibold uppercase text-[var(--accent-cosmos)]">
                    {stop.cycleId === 'labyrinth' ? 'Labyrinth route' : 'Gateway route'}
                  </h4>
                  {stop.route.map((section) => (
                    <details key={section.title} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)]">
                      <summary className="cursor-pointer rounded-xl px-3.5 py-3 text-sm font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-cosmos)]">
                        {formatSpoilerText(section.title, spoilerSafe)}
                      </summary>
                      <ol className="list-decimal space-y-2 border-t border-[var(--border-subtle)] py-3 pl-8 pr-3.5 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                        {section.steps.map((step) => (
                          <li key={step}>
                            <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                          </li>
                        ))}
                      </ol>
                    </details>
                  ))}
                </div>

                {stop.pickups.length > 0 && (
                  <div className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-2">
                    <p className="text-[11px] font-mono font-semibold uppercase text-[var(--accent-gold)]">
                      Pickups & Unlocks
                    </p>
                    <ul className="space-y-1.5 text-xs">
                      {stop.pickups.map((pk) => (
                        <li key={pk.id} className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-medium text-[var(--ink-primary)]">
                            • <SpoilerText text={pk.name} spoilerSafe={spoilerSafe} />
                            {pk.missable && (
                              <span className="ml-1.5 rounded px-1.5 py-0.5 text-[10px] font-mono font-bold d012-badge-chaos">
                                ONE-SHOT
                              </span>
                            )}
                          </span>
                          <span className="text-[11px] font-mono text-[var(--ink-muted)]">
                            <SpoilerText text={pk.location} spoilerSafe={spoilerSafe} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {stop.boss && (
                  <div className="rounded-xl d012-callout-gold p-3.5 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                        Boss Guide: <SpoilerText text={stop.boss.name} spoilerSafe={spoilerSafe} />
                      </p>
                      <span className="font-mono text-[11px] text-[var(--accent-gold)]">{stop.boss.levelAndHp}</span>
                    </div>
                    {stop.boss.summonAndAssist && (
                      <p className="text-[var(--ink-secondary)]">
                        <strong>Summon & Assist:</strong>{' '}
                        <SpoilerText text={stop.boss.summonAndAssist} spoilerSafe={spoilerSafe} />
                      </p>
                    )}
                    <p className="text-[var(--ink-secondary)]">
                      <strong>Key Threats:</strong> <SpoilerText text={stop.boss.threats} spoilerSafe={spoilerSafe} />
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-[var(--ink-secondary)]">
                      {stop.boss.strategy.map((line, idx) => (
                        <li key={idx}>
                          <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(STOP_LEAD_WARRIOR_IDS[stop.id]?.length ?? 0) > 0 && (
                  <div className="space-y-2">
                    <p className="text-[11px] font-mono font-semibold uppercase text-[var(--accent-cosmos)]">
                      Inline Lead Warrior Moves, Links &amp; Build (Open Without Leaving Your Step)
                    </p>
                    <div
                      className="flex flex-wrap gap-1.5"
                      role="group"
                      aria-label={`Lead warrior moves for Stop ${stop.order}`}
                    >
                      {(STOP_LEAD_WARRIOR_IDS[stop.id] ?? []).map((wpnId) => {
                        const key = `${stop.id}::${wpnId}`;
                        const isOpen = Boolean(expandedLeads[key]);
                        return (
                          <button
                            key={key}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`lead-card-${stop.id}-${wpnId}`}
                            onClick={() => {
                              void ensureWarriorsLoaded();
                              setExpandedLeads((prev) => ({ ...prev, [key]: !prev[key] }));
                            }}
                            className={`min-h-8 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                              isOpen ? 'd012-badge-cosmos' : 'btn-secondary'
                            }`}
                          >
                            {STOP_LEAD_LABELS[wpnId] ?? wpnId} {isOpen ? '▲' : '▼'}
                          </button>
                        );
                      })}
                    </div>

                    {(STOP_LEAD_WARRIOR_IDS[stop.id] ?? [])
                      .filter((wpnId) => expandedLeads[`${stop.id}::${wpnId}`])
                      .map((wpnId) => {
                        const w = warriorMap?.[wpnId];
                        return (
                          <div
                            key={`lead-card-${stop.id}-${wpnId}`}
                            id={`lead-card-${stop.id}-${wpnId}`}
                            className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3.5 text-xs space-y-1.5"
                          >
                            {!w ? (
                              warriorsErr ? (
                                <button
                                  type="button"
                                  onClick={() => void ensureWarriorsLoaded()}
                                  className="text-left font-semibold text-[var(--accent-chaos)] underline"
                                >
                                  Could not load warrior moves. Click to retry.
                                </button>
                              ) : (
                                <p className="text-[var(--ink-muted)]">
                                  {loadingWarriors ? 'Loading warrior moves and build notes…' : 'Loading…'}
                                </p>
                              )
                            ) : (
                              <>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <p className="font-semibold text-sm text-[var(--ink-primary)]">
                                    <SpoilerText text={w.character} spoilerSafe={spoilerSafe} /> ({w.originGame})
                                  </p>
                                  <span className="font-mono text-[11px] text-[var(--accent-gold)]">
                                    Lv. 100: {w.lv100Weapon}
                                  </span>
                                </div>
                                <p className="text-[var(--ink-secondary)]">
                                  <SpoilerText text={w.playstyle} spoilerSafe={spoilerSafe} />
                                </p>
                                <p className="text-[var(--ink-secondary)]">
                                  <strong className="text-[var(--ink-primary)]">Core Bravery:</strong>{' '}
                                  <SpoilerText text={w.coreBrvAttacks} spoilerSafe={spoilerSafe} />
                                </p>
                                <p className="text-[var(--ink-secondary)]">
                                  <strong className="text-[var(--ink-primary)]">Core HP:</strong>{' '}
                                  <SpoilerText text={w.coreHpAttacks} spoilerSafe={spoilerSafe} />
                                </p>
                                <p className="text-[var(--ink-primary)]">
                                  <strong className="text-[var(--accent-cosmos)]">Links &amp; Combos:</strong>{' '}
                                  <SpoilerText text={w.linksAndCombos} spoilerSafe={spoilerSafe} />
                                </p>
                                <p className="text-[var(--ink-secondary)]">
                                  <strong className="text-[var(--ink-primary)]">EX Mode &amp; Burst:</strong>{' '}
                                  <SpoilerText text={w.exModeAndBurst} spoilerSafe={spoilerSafe} />
                                </p>
                                <p className="text-[var(--ink-secondary)]">
                                  <strong className="text-[var(--ink-primary)]">Assist &amp; Build:</strong>{' '}
                                  <SpoilerText text={w.assistAndBuild} spoilerSafe={spoilerSafe} />
                                </p>
                                <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                                  Weapon Chain: <SpoilerText text={w.weaponChain} spoilerSafe={spoilerSafe} /> · Battlegen:{' '}
                                  {w.battlegenDesire} / {w.battlegenDream} / {w.battlegenHopes}
                                </p>
                              </>
                            )}
                          </div>
                        );
                      })}
                  </div>
                )}

                <div className="text-[11px] font-mono text-[var(--ink-muted)]">
                  Notable Encounters:{' '}
                  {stop.inlineEnemies.map((e, idx) => (
                    <span key={idx}>
                      {idx > 0 ? ' · ' : ''}
                      <SpoilerText text={e} spoilerSafe={spoilerSafe} />
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section className="rounded-2xl d012-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              All 20 Reports Tracker ({reportsDone} / 20)
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Press □ on aqua-highlighted text inside each Report to play its hidden scenes & tournament battles.
            </p>
          </div>
          <button
            type="button"
            aria-expanded={showReports}
            aria-controls="d012-reports-grid"
            onClick={() => setShowReports((v) => !v)}
            className="btn-secondary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
          >
            {showReports ? 'Collapse Reports' : 'Expand All 20 Reports'}
          </button>
        </div>

        {showReports && (
          <div id="d012-reports-grid" className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {REPORTS_DATA.map((rep) => {
              const done = Boolean(checked[rep.id]);
              return (
                <div
                  key={rep.id}
                  id={`report-${rep.id}`}
                  className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3 text-xs"
                >
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    aria-label={`Mark Report ${rep.number} complete`}
                    onClick={() => onToggleItem(rep.id)}
                    className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-[11px] font-bold ${
                      done
                        ? 'd012-badge-lab'
                        : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {done ? '✓' : String(rep.number).padStart(2, '0')}
                  </button>
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-[var(--ink-primary)]">
                        Report {String(rep.number).padStart(2, '0')}
                      </span>
                      <span className="text-[11px] font-mono text-[var(--accent-cosmos)]">
                        — <SpoilerText text={rep.unlockCondition} spoilerSafe={spoilerSafe} />
                      </span>
                    </div>
                    <p className="text-[var(--ink-secondary)] leading-relaxed">
                      <SpoilerText text={rep.sideContentAndBattle} spoilerSafe={spoilerSafe} />
                    </p>
                    {rep.secretUnlock && (
                      <p className="inline-block rounded px-2 py-0.5 font-mono text-[10px] font-bold d012-badge-chaos">
                        <SpoilerText text={rep.secretUnlock} spoilerSafe={spoilerSafe} />
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
