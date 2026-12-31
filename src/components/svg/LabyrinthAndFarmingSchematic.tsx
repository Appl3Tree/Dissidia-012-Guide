interface LabyrinthAndFarmingSchematicProps {
  spoilerSafe: boolean;
}

export function LabyrinthAndFarmingSchematic({ spoilerSafe }: LabyrinthAndFarmingSchematicProps) {
  return (
    <div className="rounded-2xl d012-card p-4 space-y-2">
      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-lab)]">
        Labyrinth Persistence (1 Tent + 1 Cottage) & 4-Resource Endgame Farming Matrix
      </p>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 248"
          className="w-full min-w-[660px] h-auto"
          role="img"
          aria-label="Labyrinth Mode Tent and Cottage Persistence Rules and 4-Resource Farming Matrix"
        >
          <text x="20" y="28" className="svg-title" fontSize="13">
            LABYRINTH 1F → DEM 98F → HER 99F & OPTIMAL BONUS-DAY FARMING ROUTES
          </text>

          {/* Top Row: Labyrinth */}
          <rect x="20" y="44" width="840" height="86" rx="12" className="svg-node-bg" strokeWidth="1.5" />
          <rect x="28" y="52" width="824" height="5" rx="2.5" fill="var(--accent-lab)" />
          <text x="36" y="75" fontSize="12" fontWeight="700" className="svg-label">
            Labyrinth Core Loop: BEG 5F (3 Final Strike Armors) → RV3 74F (3 Sets) → DEM 98F ({spoilerSafe ? 'Lawless Boss' : 'Lawless Feral Chaos'}) → HER 99F (Death Blade)
          </text>
          <text x="36" y="96" fontSize="11" className="svg-sub">
            • 1 Tent (Exit Card): stores non-cave gear on floor (cave-icon gear only leaves if Geomancer is active!)
          </text>
          <text x="36" y="114" fontSize="11" className="svg-sub">
            • 1 Cottage (Goal Card): extracts cave-icon gear for outside use immediately · Keep Chemist (blocks 5 Status Cards)!
          </text>

          {/* Bottom Row: 4 Farming Cards */}
          {[
            { x: 20, color: 'var(--accent-cosmos)', tag: 'EXP FARM', line1: 'Lv.100 Gabranth (1 Fight)', line2: 'Chocobo Accs + 5× Plan → Lv.97+' },
            { x: 234, color: 'var(--accent-gold)', tag: 'AP FARM (10×)', line1: 'Good & Evil (C5 Safe)', line2: 'Diamond Accs + Cat → 70 AP/fight' },
            { x: 448, color: 'var(--accent-chaos)', tag: 'KP FARM (50K+)', line1: 'The Forsaken Lands', line2: 'Lv.1 Iai Strike + 5× KP Bonus' },
            { x: 662, color: 'var(--accent-lab)', tag: 'GIL FARM', line1: 'Friendship Incense', line2: '5 KP → 1,750+ Gil (Bonus Day)' },
          ].map((f) => (
            <g key={f.tag}>
              <rect x={f.x} y="144" width="198" height="88" rx="10" className="svg-node-bg" strokeWidth="1.25" />
              <rect x={f.x + 8} y="152" width="182" height="4" rx="2" fill={f.color} />
              <text x={f.x + 12} y="174" fontSize="10.5" fontWeight="700" fill={f.color} className="font-mono">
                {f.tag}
              </text>
              <text x={f.x + 12} y="195" fontSize="12" fontWeight="700" className="svg-label">
                {f.line1}
              </text>
              <text x={f.x + 12} y="215" fontSize="10.5" className="svg-sub">
                {f.line2}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
