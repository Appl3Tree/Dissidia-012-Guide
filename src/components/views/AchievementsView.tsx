import { useEffect, useState } from 'react';
import type { AccomplishmentHighlightEntry } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface AchievementsViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  onToggleItem: (id: string) => void;
}

export function AchievementsView({ checked, spoilerSafe, onToggleItem }: AchievementsViewProps) {
  const [items, setItems] = useState<AccomplishmentHighlightEntry[] | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoadErr(false);
    void import('../../data/achievementsData')
      .then((mod) => {
        if (!alive) return;
        setItems(mod.ACCOMPLISHMENTS_DATA);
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
        <p className="text-[var(--accent-chaos)] font-semibold">Failed to load Accomplishments & RA #3515 data chunk.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!items) {
    return (
      <div className="rounded-2xl d012-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading 100 Accomplishments & RetroAchievements #3515…
      </div>
    );
  }

  const doneCount = items.filter((i) => checked[i.id]).length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl d012-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              100 In-Game Accomplishments, 20 Friend Cards & RetroAchievements #3515
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              RA Game ID #3515 (PSP, author RyudoSynbios): <strong>195 achievements · 1,400 points · 1 Missable</strong>{' '}
              (#299945 The Confident One). Progress: {doneCount} / {items.length} key milestones.
            </p>
          </div>
          <span className="rounded-full px-3 py-1 font-mono text-xs font-bold d012-badge-chaos">
            1 MISSABLE (#299945)
          </span>
        </div>

        <div className="rounded-xl d012-callout-chaos p-3.5 text-xs text-[var(--ink-primary)] leading-relaxed">
          <strong className="font-mono text-[var(--accent-chaos)]">SAVE-IMPORT RULE (#300143):</strong> Importing a
          2008 <em>Dissidia Final Fantasy</em> save disables almost all RA #3515 achievements! Start a{' '}
          <strong>fresh save</strong> (or <strong>Prologus-only import</strong>, which is verified SAFE for RA #3515).
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {items.map((item) => {
          const done = Boolean(checked[item.id]);
          return (
            <article key={item.id} className="rounded-2xl d012-card p-4 flex items-start gap-3">
              <button
                type="button"
                role="checkbox"
                aria-checked={done}
                aria-label={`Mark ${item.name} complete`}
                onClick={() => onToggleItem(item.id)}
                className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                  done
                    ? 'd012-badge-lab'
                    : 'bg-[var(--surface-elevated)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                }`}
              >
                {done ? '✓' : '★'}
              </button>
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold d012-badge-cosmos">
                    {item.code}
                  </span>
                  <span className="rounded px-1.5 py-0.5 font-mono text-[10px] d012-badge-gold">
                    {item.category}
                  </span>
                  {item.missable && (
                    <span className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold d012-badge-chaos">
                      MISSABLE
                    </span>
                  )}
                </div>
                <h3 className="font-semibold text-sm text-[var(--ink-primary)]">{item.name}</h3>
                <p className="text-[var(--ink-secondary)]">
                  <SpoilerText text={item.requirement} spoilerSafe={spoilerSafe} />
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                  <strong>Tip / Verification:</strong>{' '}
                  <SpoilerText text={item.tipOrCaveat} spoilerSafe={spoilerSafe} />
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
