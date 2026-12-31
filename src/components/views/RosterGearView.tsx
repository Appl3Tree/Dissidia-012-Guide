import { useEffect, useMemo, useState } from 'react';
import type { EndgameSetEntry, WarriorWeaponEntry } from '../../types/guide';
import { BattlegenAndSetsSchematic } from '../svg/BattlegenAndSetsSchematic';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface RosterGearViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  onToggleItem: (id: string) => void;
}

interface RosterBundle {
  warriors: WarriorWeaponEntry[];
  sets: EndgameSetEntry[];
  battlegen: { tier: string; minLv: string; trigger: string; note: string }[];
}

export function RosterGearView({ checked, spoilerSafe, onToggleItem }: RosterGearViewProps) {
  const [data, setData] = useState<RosterBundle | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let alive = true;
    setLoadErr(false);
    void import('../../data/rosterGearData')
      .then((mod) => {
        if (!alive) return;
        setData({
          warriors: mod.WARRIOR_WEAPONS_DATA,
          sets: mod.ENDGAME_SETS_DATA,
          battlegen: mod.BATTLEGEN_RULES,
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

  const filteredWarriors = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    if (!q) return data.warriors;
    return data.warriors.filter((w) => {
      const charText = formatSpoilerText(w.character, spoilerSafe);
      return `${charText} ${w.originGame} ${w.unlockAndPp} ${w.lv100Weapon} ${w.uniquePassive} ${w.tradeRecipe} ${w.bonusExclusiveNote ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [data, query, spoilerSafe]);

  if (loadErr) {
    return (
      <div className="rounded-2xl d012-card p-8 text-center space-y-3 text-sm">
        <p className="text-[var(--accent-chaos)] font-semibold">Failed to load Roster & Lv. 100 Gear data chunk.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-2xl d012-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading 31 Warriors, 34 Lv. 100 Exclusive Weapons & 11 Sets…
      </div>
    );
  }

  const warriorsDone = data.warriors.filter((w) => checked[w.id]).length;
  const setsDone = data.sets.filter((s) => checked[s.id]).length;

  return (
    <div className="space-y-6">
      <BattlegenAndSetsSchematic />

      <section className="rounded-2xl d012-card p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Standardized 3-Tier Battlegen Rules (EX Burst Removed!)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {data.battlegen.map((b) => (
            <div key={b.tier} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-mono font-bold text-[var(--accent-cosmos)]">{b.tier}</p>
              <p className="font-semibold text-[var(--ink-primary)]">Min Foe: {b.minLv}</p>
              <p className="text-[var(--ink-secondary)]">{b.trigger}</p>
              <p className="text-[11px] text-[var(--ink-muted)]">{b.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl d012-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              All 31 Playable Warriors & 34 Lv. 100 Exclusive Weapons ({warriorsDone} / 31)
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              +1 Assist-Only character: <strong>Aerith Gainsborough</strong> (unlocked via Dissidia Duodecim Prologus
              save transfer). CPU-only Chaos unlocks for 300 PP after Scenario 013.
            </p>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter warrior, FF game, weapon, Hopes…"
            className="sm:w-72 rounded-lg px-3 py-2 text-xs d012-input"
            aria-label="Filter warriors and Lv. 100 weapons"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {filteredWarriors.map((w) => {
            const done = Boolean(checked[w.id]);
            return (
              <div
                key={w.id}
                className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3 text-xs"
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={`Mark ${w.lv100Weapon} crafted`}
                  onClick={() => onToggleItem(w.id)}
                  className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-[11px] font-bold ${
                    done
                      ? 'd012-badge-lab'
                      : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {done ? '✓' : w.number}
                </button>
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-sm text-[var(--ink-primary)]">
                      <SpoilerText text={w.character} spoilerSafe={spoilerSafe} />{' '}
                      <span className="text-[11px] font-mono text-[var(--ink-muted)]">({w.originGame})</span>
                    </p>
                    <span className="rounded px-2 py-0.5 text-[10px] font-mono font-semibold d012-badge-cosmos">
                      {w.unlockAndPp}
                    </span>
                  </div>
                  <p className="font-medium text-[var(--accent-gold)]">
                    {w.lv100Weapon} <span className="font-mono text-[11px] text-[var(--ink-secondary)]">[{w.baseStats}]</span>
                  </p>
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Passive:</strong> {w.uniquePassive}
                  </p>
                  <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                    Recipe: {w.tradeRecipe}
                  </p>
                  {w.bonusExclusiveNote && (
                    <p className="rounded-lg d012-callout-gold px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                      {w.bonusExclusiveNote}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl d012-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            All 11 Lv. 100 Endgame Equipment Sets ({setsDone} / 11)
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Includes the Lufenian EX/Assist dual split, Genji, Adamant, Snowpetal, all 4 Labyrinth sets, and JP Super Rocket.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.sets.map((s) => {
            const done = Boolean(checked[s.id]);
            return (
              <div key={s.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={`Mark ${formatSpoilerText(s.name, spoilerSafe)} collected`}
                  onClick={() => onToggleItem(s.id)}
                  className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                    done
                      ? 'd012-badge-lab'
                      : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {done ? '✓' : `${s.piecesReq}p`}
                </button>
                <div className="space-y-1 min-w-0">
                  <p className="font-semibold text-sm text-[var(--ink-primary)]">
                    <SpoilerText text={s.name} spoilerSafe={spoilerSafe} />
                  </p>
                  <p className="font-medium text-[var(--accent-lab)]">{s.setBonus}</p>
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Pieces:</strong> {s.piecesSummary}
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    <strong>Source:</strong> <SpoilerText text={s.acquisition} spoilerSafe={spoilerSafe} />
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
