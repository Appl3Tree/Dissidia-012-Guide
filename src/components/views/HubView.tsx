import type { EditionMode, GuideMode, NavTabId } from '../../types/guide';
import { CYCLE_META, EDITION_META } from '../../data/guideMeta';
import { computeCycleGates, computeProgress } from '../../lib/progressAndGate';
import { CycleProgressionSchematic } from '../svg/CycleProgressionSchematic';

interface HubViewProps {
  checked: Record<string, boolean>;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetEditionMode: (m: EditionMode) => void;
  onSetGuideMode: (m: GuideMode) => void;
  onNavigateTab: (tab: NavTabId, stopId?: string) => void;
}

export function HubView({
  checked,
  editionMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetEditionMode,
  onSetGuideMode,
  onNavigateTab,
}: HubViewProps) {
  const progress = computeProgress(checked);
  const gates = computeCycleGates(checked);
  const ed = EDITION_META[editionMode];

  return (
    <div className="space-y-6">
      <section className="rounded-2xl d012-hero p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="rounded-full px-2.5 py-0.5 font-semibold d012-badge-cosmos">
                PSP · PS VITA · 2011
              </span>
              <span className="rounded-full px-2.5 py-0.5 font-semibold d012-badge-chaos">
                012 · 013 · 000 · LABYRINTH 99F
              </span>
              <span className="rounded-full px-2.5 py-0.5 font-semibold d012-badge-gold">
                RETROACHIEVEMENTS (195 / 1,400 PTS)
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
              Dissidia 012 [duodecim] — 100% Cycle Codex
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Complete 100% guide across Scenario 012 (Prologue, Chapters 1–7, and Epilogue), Scenario 013 (unlocking
              Scenario 000 for free), Scenario 000 (including the one-shot Southern Lufenia fight and Act V finale), all
              20 Reports, 31 Warriors, 34 Lv. 100 Exclusive Weapons, 59 Summonstones, Labyrinth Mode (99F), and
              RetroAchievements.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl d012-card p-4 min-w-[240px] space-y-2.5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-mono uppercase text-[var(--ink-muted)]">Codex Completion</span>
              <span className="font-display text-2xl font-bold text-[var(--accent-gold)]">{progress.percent}%</span>
            </div>
            <progress
              className="d012-progress w-full h-2.5"
              value={progress.done}
              max={progress.total}
              aria-label="Overall Dissidia 012 guide completion"
            />
            <p className="text-xs font-mono text-[var(--ink-secondary)]">
              {progress.done} / {progress.total} milestones tracked
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('walkthrough', lastVisitedStopId ?? 'wt-01-012-prologue')}
                className="flex-1 btn-primary rounded-lg px-3 py-2 text-xs font-semibold"
              >
                {lastVisitedStopId ? 'Resume Cycle' : 'Start 012 Prologue'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('achievements')}
                className="btn-secondary rounded-lg px-3 py-2 text-xs font-semibold"
              >
                Achievements
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <div className="rounded-xl d012-card p-3.5 space-y-2">
            <p className="text-xs font-mono font-semibold uppercase text-[var(--accent-cosmos)]">
              Save Policy & Edition Lens
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(['psp-global', 'prologus-import'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={editionMode === m}
                  onClick={() => onSetEditionMode(m)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    editionMode === m ? 'tab-pill-active' : 'btn-secondary'
                  }`}
                >
                  {EDITION_META[m].shortLabel}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{ed.saveImportNote}</p>
            <p className="text-[11px] text-[var(--accent-gold)] leading-relaxed">
              <strong>RetroAchievements tip:</strong> Start a fresh save or transfer only <em>Prologus</em> — importing
              an original 2008 <em>Dissidia</em> save disables almost all RetroAchievements.
            </p>
          </div>

          <div className="rounded-xl d012-card p-3.5 space-y-2">
            <p className="text-xs font-mono font-semibold uppercase text-[var(--accent-chaos)]">
              Playstyle Focus
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['completionist', 'True 100% Codex'],
                  ['story', 'Story + Missable Guards'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={guideMode === mode}
                  onClick={() => onSetGuideMode(mode)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    guideMode === mode ? 'tab-pill-active' : 'btn-secondary'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {guideMode === 'completionist'
                ? 'Shows every Scenario 000 farming route, 34 Lv. 100 Exclusive Weapons, 11 Sets, 59 Summonstones, Labyrinth 99F, and RetroAchievements milestone.'
                : 'Focuses walkthrough stops on mandatory Scenarios 012 → 013 → 000 plus one-shot and missable alerts.'}
            </p>
          </div>
        </div>
      </section>

      <CycleProgressionSchematic
        spoilerSafe={spoilerSafe}
        checked={checked}
        onSelectStop={(stopId) => onNavigateTab('walkthrough', stopId)}
      />

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {(
          [
            ['walkthrough', 'Walkthrough', 'walkthrough', undefined],
            ['report', '20 Reports', 'walkthrough', 'rep-01'],
            ['warrior', '31 Warriors', 'roster-gear', undefined],
            ['set', '11 Sets', 'roster-gear', 'sets'],
            ['summon', '59 Summons', 'labyrinth-summons', undefined],
            ['achievement', 'Achievements', 'achievements', undefined],
          ] as const
        ).map(([cat, label, tab, targetId]) => {
          const stat = progress.byCategory[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onNavigateTab(tab, targetId)}
              className="rounded-xl d012-card p-3.5 text-left hover:border-[var(--accent-gold)] transition-all space-y-1"
            >
              <p className="text-[11px] font-mono uppercase text-[var(--ink-muted)]">{label}</p>
              <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {stat.done} <span className="text-xs font-mono text-[var(--ink-muted)]">/ {stat.total}</span>
              </p>
            </button>
          );
        })}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl d012-card p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Critical Cycle Gates & Missable Guards
          </h3>
          <ul className="space-y-2">
            {gates.map((gate) => (
              <li
                key={gate.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-[var(--ink-primary)]">{gate.label}</span>
                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 font-mono font-semibold ${
                    gate.cleared ? 'd012-badge-lab' : 'd012-badge-chaos'
                  }`}
                >
                  {gate.cleared ? 'CLEARED' : 'PENDING'}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl d012-card p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            5 Core Pillars of Dissidia 012
          </h3>
          <ul className="space-y-2 text-xs">
            {CYCLE_META.map((c) => (
              <li key={c.id} className="rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--ink-primary)]">{c.label}</span>
                  {c.highlight && (
                    <span className="rounded px-1.5 py-0.5 text-[10px] font-mono font-semibold d012-badge-gold">
                      {c.highlight}
                    </span>
                  )}
                </div>
                <p className="text-[var(--ink-secondary)]">{c.scope}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
