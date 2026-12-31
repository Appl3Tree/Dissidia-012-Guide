interface CycleProgressionSchematicProps {
  spoilerSafe: boolean;
  checked: Record<string, boolean>;
  onSelectStop: (stopId: string) => void;
}

export function CycleProgressionSchematic({
  spoilerSafe,
  checked,
  onSelectStop,
}: CycleProgressionSchematicProps) {
  const nodes = [
    {
      id: 'wt-01-012-prologue',
      x: 20,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-cosmos)',
      tag: 'SCENARIO 012',
      title: 'Treachery of the Gods',
      sub1: 'Prologue + Ch.1–7 + Epilogue',
      sub2: 'RA #299945 Tutorial (30s!)',
    },
    {
      id: 'wt-09-013-prologue-ch5',
      x: 236,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-gold)',
      tag: 'SCENARIO 013',
      title: 'Light to All (10 Heroes)',
      sub1: 'Prologue → Report 08 Secrets',
      sub2: 'Clear = Free 000 Unlock!',
    },
    {
      id: 'wt-13-000-southern-lufenia',
      x: 452,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-chaos)',
      tag: 'SCENARIO 000',
      title: 'Confessions of the Creator',
      sub1: 'Southern Lufenia ONE-SHOT!',
      sub2: spoilerSafe ? 'Act V: Final 5-Floor Gateway' : 'Act V: Edge of Discord (Lv.130)',
    },
    {
      id: 'wt-16-labyrinth-99f',
      x: 668,
      y: 66,
      w: 192,
      h: 112,
      accent: 'var(--accent-lab)',
      tag: 'LABYRINTH MODE',
      title: 'DEM 98F → HER 99F',
      sub1: '27 Job Cards · 1 Tent + Cottage',
      sub2: '4 Sets + Lv.100 Death Blade',
    },
  ];

  return (
    <div className="rounded-2xl d012-card p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-gold)]">
          Verified Cycle Progression Schematic · Click any stage to jump
        </p>
        <span className="text-[11px] text-[var(--ink-muted)]">
          Replaces 2008 Duel Colosseum & Inward Chaos
        </span>
      </div>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 236"
          className="w-full min-w-[660px] h-auto"
          role="group"
          aria-label="Dissidia 012 Cycle Progression Schematic across Scenarios 012, 013, 000, and Labyrinth 99F"
        >
          <text x="20" y="30" className="svg-title" fontSize="13" aria-hidden="true">
            DISSIDIA 012 [DUODECIM] — 100% CYCLE ROADMAP (012 → 013 → 000 → LABYRINTH HER 99F)
          </text>
          <text x="20" y="49" className="svg-sub" fontSize="11" aria-hidden="true">
            Order avoids the 2,000 PP 000 paywall, grabs Report 08 Prishe/Gilgamesh early, and protects Southern Lufenia.
          </text>

          {[216, 432, 648].map((ax) => (
            <g key={ax} aria-hidden="true">
              <line x1={ax} y1="122" x2={ax + 16} y2="122" stroke="var(--border-strong)" strokeWidth="2" />
              <polygon points={`${ax + 20},122 ${ax + 12},117 ${ax + 12},127`} fill="var(--accent-gold)" />
            </g>
          ))}

          {nodes.map((n) => {
            const done = Boolean(checked[n.id]);
            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-label={`${n.tag}: ${n.title} — ${n.sub1}. ${n.sub2}${done ? ' (Completed)' : ''}`}
                className="cursor-pointer svg-interactive-node"
                onClick={() => onSelectStop(n.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStop(n.id);
                  }
                }}
              >
                <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" className="svg-node-bg" strokeWidth="1.5" />
                <rect x={n.x + 8} y={n.y + 8} width={n.w - 16} height="5" rx="2.5" fill={n.accent} />
                <text x={n.x + 12} y={n.y + 32} fontSize="10.5" fontWeight="700" fill={n.accent} className="font-mono">
                  {n.tag} {done ? '✓' : ''}
                </text>
                <text x={n.x + 12} y={n.y + 54} fontSize="13" fontWeight="700" className="svg-label">
                  {n.title}
                </text>
                <text x={n.x + 12} y={n.y + 76} fontSize="11" className="svg-sub">
                  {n.sub1}
                </text>
                <text x={n.x + 12} y={n.y + 96} fontSize="10.5" className="svg-sub">
                  {n.sub2}
                </text>
              </g>
            );
          })}

          <rect x="20" y="194" width="840" height="30" rx="8" className="svg-node-bg" strokeWidth="1" aria-hidden="true" />
          <text x="34" y="213" fontSize="11" className="svg-sub" aria-hidden="true">
            2008 Dissidia Save Import Warning: Disables almost all RA #3515 unlocks (#300143) · Prologus Import (Aerith Assist) IS SAFE!
          </text>
        </svg>
      </div>
    </div>
  );
}
