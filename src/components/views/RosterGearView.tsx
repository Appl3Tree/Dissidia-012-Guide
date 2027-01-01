import { useEffect, useMemo, useState } from 'react';
import type {
  AssistOnlyEntry,
  EndgameSetEntry,
  StageBattlegenEntry,
  WarriorWeaponEntry,
} from '../../types/guide';
import { BattlegenAndSetsSchematic } from '../svg/BattlegenAndSetsSchematic';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface RosterGearViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  focusTarget?: { id: string; seq: number };
  onToggleItem: (id: string) => void;
}

type RosterSubTab = 'warriors' | 'battlegen' | 'sets';

interface RosterBundle {
  warriors: WarriorWeaponEntry[];
  sets: EndgameSetEntry[];
  battlegen: { tier: string; minLv: string; trigger: string; note: string }[];
  stageBattlegen: StageBattlegenEntry[];
  aerith: AssistOnlyEntry;
  rareTradeNotes: string[];
}

export function RosterGearView({
  checked,
  spoilerSafe,
  focusTarget,
  onToggleItem,
}: RosterGearViewProps) {
  const [data, setData] = useState<RosterBundle | null>(null);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [subTab, setSubTab] = useState<RosterSubTab>('warriors');
  const [query, setQuery] = useState('');
  const [expandedWarriors, setExpandedWarriors] = useState<Record<string, boolean>>({});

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
          stageBattlegen: mod.STAGE_BATTLEGEN_DATA,
          aerith: mod.AERITH_ASSIST_DATA,
          rareTradeNotes: mod.RARE_TRADE_SOURCE_NOTES,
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

  useEffect(() => {
    if (!focusTarget || !data) return;
    const id = focusTarget.id;
    if (id === 'battlegen' || id.startsWith('bg-') || id.startsWith('stage-bg-')) {
      setSubTab('battlegen');
      setQuery('');
    } else if (id === 'sets' || id.startsWith('set-')) {
      setSubTab('sets');
      setQuery('');
    } else {
      setSubTab('warriors');
      setQuery('');
      if (id.startsWith('wpn-')) {
        setExpandedWarriors((prev) => ({ ...prev, [id]: true }));
      }
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusTarget, data]);

  const q = query.trim().toLowerCase();

  const filteredWarriors = useMemo(() => {
    if (!data) return [];
    if (!q) return data.warriors;
    return data.warriors.filter((w) => {
      const searchable = formatSpoilerText(
        `${w.character} ${w.originGame} ${w.unlockAndPp} ${w.lv100Weapon} ${w.uniquePassive} ${w.tradeRecipe} ${w.bonusExclusiveNote ?? ''} ${w.playstyle} ${w.coreBrvAttacks} ${w.coreHpAttacks} ${w.linksAndCombos} ${w.exModeAndBurst} ${w.assistAndBuild} ${w.weaponChain} ${w.battlegenDesire} ${w.battlegenDream} ${w.battlegenHopes} ${w.rareTradeAccessory}`,
        spoilerSafe,
      ).toLowerCase();
      return searchable.includes(q);
    });
  }, [data, q, spoilerSafe]);

  const aerithMatches = useMemo(() => {
    if (!data) return false;
    if (!q) return true;
    const a = data.aerith;
    return `${a.character} ${a.originGame} ${a.unlockNote} ${a.groundBrv} ${a.aerialBrv} ${a.groundHp} ${a.aerialHp} ${a.summary}`
      .toLowerCase()
      .includes(q);
  }, [data, q]);

  const filteredStages = useMemo(() => {
    if (!data) return [];
    if (!q) return data.stageBattlegen;
    return data.stageBattlegen.filter((s) =>
      `${s.stageName} ${s.originGame} ${s.unlockNote} ${s.materialName} ${s.craftingUses}`
        .toLowerCase()
        .includes(q),
    );
  }, [data, q]);

  if (loadErr) {
    return (
      <div className="rounded-2xl d012-card p-8 text-center space-y-3 text-sm">
        <p className="text-[var(--accent-chaos)] font-semibold">Could not load the Warriors &amp; Gear list.</p>
        <button
          type="button"
          onClick={() => setAttempt((n) => n + 1)}
          className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold"
        >
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-2xl d012-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading 31 Warriors, Move/Build Notes, Battlegen Material Tables &amp; 11 Sets…
      </div>
    );
  }

  const warriorsDone = data.warriors.filter((w) => checked[w.id]).length;
  const setsDone = data.sets.filter((s) => checked[s.id]).length;
  const allExpanded =
    filteredWarriors.length > 0 && filteredWarriors.every((w) => expandedWarriors[w.id]);

  const toggleAllWarriors = () => {
    if (allExpanded) {
      setExpandedWarriors({});
    } else {
      const next: Record<string, boolean> = {};
      for (const w of filteredWarriors) next[w.id] = true;
      setExpandedWarriors(next);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl d012-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              31 Warriors, Battlegen Materials &amp; Lv. 100 Gear
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Every warrior’s Bravery/HP moves, links, EX Mode, Assist builds, Lv. 30 → 90 → 100 weapon chains, 31 character &amp; 19 stage Battlegen drops, and 11 Endgame Sets.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Roster and gear sections">
            {(
              [
                ['warriors', `Warriors & Moves (${warriorsDone}/31)`],
                ['battlegen', `Battlegen Tables (31 + ${data.stageBattlegen.length})`],
                ['sets', `Endgame Sets (${setsDone}/11)`],
              ] as [RosterSubTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={subTab === id}
                onClick={() => {
                  setSubTab(id);
                  setQuery('');
                }}
                className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  subTab === id ? 'tab-pill-active' : 'btn-secondary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {(subTab === 'warriors' || subTab === 'battlegen') && (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                subTab === 'warriors'
                  ? 'Filter warrior, FF game, move/link (e.g. Double Trouble), weapon, or Assist…'
                  : 'Filter character Desire/Dream/Hopes, rare trade item, or Stage Battlegen (e.g. Fal’Cie Husk, Mallet)…'
              }
              className="flex-1 rounded-lg px-3 py-2 text-xs d012-input"
              aria-label={
                subTab === 'warriors'
                  ? 'Filter warriors, moves, and Lv. 100 weapons'
                  : 'Filter character and stage Battlegen materials'
              }
            />
            {subTab === 'warriors' && (
              <button
                type="button"
                onClick={toggleAllWarriors}
                className="btn-secondary min-h-9 shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                {allExpanded ? 'Collapse All Moves' : 'Expand All Moves'}
              </button>
            )}
          </div>
        )}
      </section>

      {subTab === 'warriors' && (
        <>
          <section className="rounded-2xl d012-card p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                All 31 Playable Warriors &amp; 34 Lv. 100 Exclusive Weapons ({filteredWarriors.length} shown)
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                Open any warrior’s <strong>Moves, Links &amp; Build</strong> panel for their Bravery/HP moves, links, EX Mode, Assist partners, and full exclusive weapon path. CPU-only Chaos unlocks for 300 PP after Scenario 013.
              </p>
            </div>

            {filteredWarriors.length === 0 ? (
              aerithMatches ? null : (
                <div className="rounded-xl bg-[var(--surface-elevated)] p-5 text-xs text-[var(--ink-muted)]">
                  No warriors matched that search. Clear the filter box to view all 31 playable warriors.
                </div>
              )
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {filteredWarriors.map((w) => {
                  const done = Boolean(checked[w.id]);
                  const isOpen = Boolean(expandedWarriors[w.id]);
                  const safeChar = formatSpoilerText(w.character, spoilerSafe);
                  return (
                    <article
                      key={w.id}
                      id={w.id}
                      className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3 text-xs"
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={done}
                        aria-label={`Mark ${safeChar} — ${w.lv100Weapon} crafted`}
                        onClick={() => onToggleItem(w.id)}
                        className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-[11px] font-bold ${
                          done
                            ? 'd012-badge-lab'
                            : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        {done ? '✓' : w.number}
                      </button>
                      <div className="space-y-1.5 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                            <SpoilerText text={w.character} spoilerSafe={spoilerSafe} />{' '}
                            <span className="text-[11px] font-mono text-[var(--ink-muted)]">({w.originGame})</span>
                          </h4>
                          <span className="rounded px-2 py-0.5 text-[10px] font-mono font-semibold d012-badge-cosmos">
                            {w.unlockAndPp}
                          </span>
                        </div>
                        <p className="text-[var(--ink-secondary)] leading-relaxed">
                          <SpoilerText text={w.playstyle} spoilerSafe={spoilerSafe} />
                        </p>
                        <p className="font-medium text-[var(--accent-gold)]">
                          {w.lv100Weapon}{' '}
                          <span className="font-mono text-[11px] text-[var(--ink-secondary)]">[{w.baseStats}]</span>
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

                        <div className="pt-1">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`dossier-${w.id}`}
                            onClick={() =>
                              setExpandedWarriors((prev) => ({ ...prev, [w.id]: !prev[w.id] }))
                            }
                            className={`min-h-8 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                              isOpen ? 'd012-badge-cosmos' : 'btn-secondary'
                            }`}
                          >
                            {isOpen ? 'Hide Moves, Links & Build ▲' : 'Moves, Links, EX & Weapon Chain ▼'}
                          </button>
                        </div>

                        {isOpen && (
                          <div
                            id={`dossier-${w.id}`}
                            className="mt-2 space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-card)] p-3 text-xs"
                          >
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
                            <p className="text-[var(--ink-secondary)]">
                              <strong className="text-[var(--accent-gold)]">Exclusive Chain:</strong>{' '}
                              <SpoilerText text={w.weaponChain} spoilerSafe={spoilerSafe} />
                            </p>
                            <p className="text-[11px] font-mono text-[var(--ink-muted)] border-t border-[var(--border-subtle)] pt-1.5">
                              Battlegen: {w.battlegenDesire} (Lv.2) · {w.battlegenDream} (Lv.9) · {w.battlegenHopes} (Lv.23)
                            </p>
                            <p className="text-[11px] text-[var(--ink-secondary)]">
                              <strong className="text-[var(--ink-primary)]">Rare Trade Material:</strong>{' '}
                              <SpoilerText text={w.rareTradeAccessory} spoilerSafe={spoilerSafe} />
                            </p>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {aerithMatches && (
          <section
            id={data.aerith.id}
            className="scroll-mt-40 sm:scroll-mt-28 rounded-2xl d012-card p-5 space-y-2.5 text-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                Assist-Only Partner: {data.aerith.character}{' '}
                <span className="font-mono text-xs text-[var(--ink-muted)]">({data.aerith.originGame})</span>
              </h3>
              <span className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold d012-badge-gold">
                Prologus Transfer Exclusive
              </span>
            </div>
            <p className="text-[var(--ink-secondary)]">{data.aerith.unlockNote}</p>
            <p className="text-[var(--ink-primary)]">{data.aerith.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <div className="rounded-lg bg-[var(--surface-elevated)] p-2.5">
                <strong className="text-[var(--accent-cosmos)]">Ground BRV:</strong> {data.aerith.groundBrv}
              </div>
              <div className="rounded-lg bg-[var(--surface-elevated)] p-2.5">
                <strong className="text-[var(--accent-cosmos)]">Aerial BRV:</strong> {data.aerith.aerialBrv}
              </div>
              <div className="rounded-lg bg-[var(--surface-elevated)] p-2.5">
                <strong className="text-[var(--accent-gold)]">Ground HP:</strong> {data.aerith.groundHp}
              </div>
              <div className="rounded-lg bg-[var(--surface-elevated)] p-2.5">
                <strong className="text-[var(--accent-gold)]">Aerial HP:</strong> {data.aerith.aerialHp}
              </div>
            </div>
          </section>
          )}
        </>
      )}

      {subTab === 'battlegen' && (
        <>
          <section className="rounded-2xl d012-card p-5 space-y-3">
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Standardized 3-Tier Battlegen Rules (EX Burst Removed!)
            </h3>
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

          <section className="rounded-2xl d012-callout-gold p-4 space-y-2 text-xs">
            <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
              Where to Get Rare Lv. 100 Trade Accessories
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-[var(--ink-secondary)]">
              {data.rareTradeNotes.map((note, idx) => (
                <li key={idx}>
                  <SpoilerText text={note} spoilerSafe={spoilerSafe} />
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl d012-card p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                All 31 Character Battlegen Materials &amp; Trade Accessories ({filteredWarriors.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                Fight an opponent of that warrior at or above the minimum level (Lv. 2 BRV → Desire, Lv. 9 HP → Dream, Lv. 23 Bravery Break → Hopes) and win the match to keep the drop.
              </p>
            </div>

            {filteredWarriors.length === 0 ? (
              <div className="rounded-xl bg-[var(--surface-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                No character Battlegen rows matched that search.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                {filteredWarriors.map((w) => (
                  <article
                    key={`bg-${w.id}`}
                    id={`bg-${w.id}`}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                        <SpoilerText text={w.character} spoilerSafe={spoilerSafe} />{' '}
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">({w.originGame})</span>
                      </h4>
                      <span className="font-mono text-[10px] font-semibold text-[var(--accent-gold)]">
                        {w.lv100Weapon}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-[var(--accent-cosmos)]">
                      Lv.2 BRV: {w.battlegenDesire} · Lv.9 HP: {w.battlegenDream} · Lv.23 Break: {w.battlegenHopes}
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Chain:</strong>{' '}
                      <SpoilerText text={w.weaponChain} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Rare Material:</strong>{' '}
                      <SpoilerText text={w.rareTradeAccessory} spoilerSafe={spoilerSafe} />
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl d012-card p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                All 19 Stage Battlegen Materials ({filteredStages.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                Trigger on any stage by breaking stage objects or slamming the opponent into walls/floors (Wall Rush), then win the match.
              </p>
            </div>

            {filteredStages.length === 0 ? (
              <div className="rounded-xl bg-[var(--surface-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                No Stage Battlegen materials matched that search.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                {filteredStages.map((stage) => (
                  <article
                    key={stage.id}
                    id={stage.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                        {stage.materialName}
                      </h4>
                      <span className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold d012-badge-cosmos">
                        {stage.originGame}
                      </span>
                    </div>
                    <p className="font-medium text-[var(--accent-gold)]">{stage.stageName}</p>
                    <p className="text-[11px] text-[var(--ink-muted)]">{stage.unlockNote}</p>
                    <p className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Key Recipes:</strong> {stage.craftingUses}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {subTab === 'sets' && (
        <>
          <BattlegenAndSetsSchematic />

          <section className="rounded-2xl d012-card p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                All 11 Lv. 100 Endgame Equipment Sets ({setsDone} / 11)
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                Includes the Lufenian EX/Assist dual split, Genji, Adamant, Snowpetal, all 4 Labyrinth sets, and JP Super Rocket.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {data.sets.map((s) => {
                const done = Boolean(checked[s.id]);
                return (
                  <div
                    key={s.id}
                    id={s.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3"
                  >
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
        </>
      )}
    </div>
  );
}
