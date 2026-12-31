import { useEffect, useState } from 'react';
import type { FarmingMethodEntry, SummonEntry } from '../../types/guide';
import { LabyrinthAndFarmingSchematic } from '../svg/LabyrinthAndFarmingSchematic';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface LabyrinthSummonsViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  onToggleItem: (id: string) => void;
}

interface LabBundle {
  mechanics: { title: string; detail: string }[];
  summons: SummonEntry[];
  farming: FarmingMethodEntry[];
}

export function LabyrinthSummonsView({ checked, spoilerSafe, onToggleItem }: LabyrinthSummonsViewProps) {
  const [data, setData] = useState<LabBundle | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoadErr(false);
    void import('../../data/labyrinthSummonsData')
      .then((mod) => {
        if (!alive) return;
        setData({
          mechanics: mod.LABYRINTH_MECHANICS,
          summons: mod.SUMMONS_DATA,
          farming: mod.FARMING_METHODS_DATA,
        });
      })
      .catch(() => {
        if (!alive) return;
        setLoadErr(true);
      });
    return () => {
      alive = false;
    };
  }, [attempt]);

  if (loadErr) {
    return (
      <div className="rounded-2xl d012-card p-8 text-center space-y-3 text-sm">
        <p className="text-[var(--accent-chaos)] font-semibold">Failed to load Labyrinth & Summons data chunk.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-2xl d012-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading Labyrinth Mode, 59 Summonstones & Endgame Farming Builds…
      </div>
    );
  }

  const summonsDone = data.summons.filter((s) => checked[s.id]).length;

  return (
    <div className="space-y-6">
      <LabyrinthAndFarmingSchematic spoilerSafe={spoilerSafe} />

      <section className="rounded-2xl d012-card p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Labyrinth Mode — Verified Mechanics (Replaces Duel Colosseum)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.mechanics.map((m) => (
            <div key={m.title} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-semibold text-sm text-[var(--accent-lab)]">{m.title}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                <SpoilerText text={m.detail} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl d012-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Endgame EXP, AP, KP & Gil Speed-Farming Builds
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Always set your PSP clock to your Bonus Day (+3 AP, +30 PP, 2× EXP, 2× Gil & +10% Shop Sell).
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
          {data.farming.map((f) => (
            <div key={f.id} className="rounded-xl bg-[var(--surface-elevated)] p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded px-2 py-0.5 font-mono text-[10px] font-bold d012-badge-gold">
                  {f.resource} FARM
                </span>
                <span className="font-mono text-[11px] text-[var(--accent-cosmos)]">{f.yieldSummary}</span>
              </div>
              <p className="font-semibold text-sm text-[var(--ink-primary)]">{f.title}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{f.setupAndExecution}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl d012-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            49 Museum Summons · 59 Equippable Summonstones ({summonsDone} / {data.summons.length} key milestones)
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            47 obtainable named Summons (12 Auto+Manual pairs = 24 stones + 31 Manual-only + 4 FF IV Archfiend
            Counter-Summons = 59 player stones) + 2 unobtainable boss-only entries (#40 Shinryu & #49).
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.summons.map((s) => {
            const done = Boolean(checked[s.id]);
            return (
              <div key={s.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={`Mark ${formatSpoilerText(s.name, spoilerSafe)} obtained`}
                  onClick={() => onToggleItem(s.id)}
                  className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                    done
                      ? 'd012-badge-lab'
                      : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {done ? '✓' : '★'}
                </button>
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-sm text-[var(--ink-primary)]">
                      <SpoilerText text={s.name} spoilerSafe={spoilerSafe} />
                    </p>
                    <span className="rounded px-1.5 py-0.5 text-[10px] font-mono d012-badge-cosmos">
                      {s.stoneType}
                    </span>
                  </div>
                  <p className="text-[var(--ink-secondary)]">
                    <SpoilerText text={s.effectAndDuration} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    <SpoilerText text={s.acquisition} spoilerSafe={spoilerSafe} />
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
