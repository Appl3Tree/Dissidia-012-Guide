import { useEffect, useState } from 'react';
import type { BossBestiaryEntry } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  spoilerSafe: boolean;
}

interface CodexBundle {
  bosses: BossBestiaryEntry[];
  versions: { label: string; detail: string }[];
}

export function CodexView({ spoilerSafe }: CodexViewProps) {
  const [data, setData] = useState<CodexBundle | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoadErr(false);
    void import('../../data/encyclopediaData')
      .then((mod) => {
        if (!alive) return;
        setData({
          bosses: mod.BOSS_CODEX_DATA,
          versions: mod.VERSION_IMPORT_NOTES,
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
        <p className="text-[var(--accent-chaos)] font-semibold">Could not load the Bosses guide.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-2xl d012-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading Superboss Codex & Regional/Import Reference…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl d012-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
            Cycle Bosses & Endgame Superboss Tactics
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Standard boss strategies, Asura’s optional summon-removal roll, and an optional Iai Strike Wall Rush build.
          </p>
        </div>

        <div className="space-y-4">
          {data.bosses.map((b) => (
            <article key={b.id} className="rounded-xl bg-[var(--surface-elevated)] p-4 space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  <SpoilerText text={b.name} spoilerSafe={spoilerSafe} />
                </h3>
                <span className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold d012-badge-chaos">
                  {b.category}
                </span>
              </div>
              <p className="font-mono text-[11px] text-[var(--accent-gold)]">
                {b.levelAndHp ? `${b.levelAndHp} · ` : ''}
                <SpoilerText text={b.location} spoilerSafe={spoilerSafe} />
              </p>
              {b.summonAndAssist && (
                <p className="text-[var(--ink-secondary)]">
                  <strong>Summon & Assist:</strong> <SpoilerText text={b.summonAndAssist} spoilerSafe={spoilerSafe} />
                </p>
              )}
              <p className="text-[var(--ink-secondary)]">
                <strong>Key Moves:</strong> <SpoilerText text={b.keyAttacks} spoilerSafe={spoilerSafe} />
              </p>
              <p className="text-[var(--ink-primary)] leading-relaxed">
                <strong>Strategy:</strong> <SpoilerText text={b.tactics} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl d012-card p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          PSP Title IDs, Data Install & Regional / Prologus Reference
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.versions.map((v) => (
            <div key={v.label} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-semibold text-[var(--accent-cosmos)]">{v.label}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{v.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
