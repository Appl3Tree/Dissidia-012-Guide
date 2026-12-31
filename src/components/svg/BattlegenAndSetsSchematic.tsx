export function BattlegenAndSetsSchematic() {
  return (
    <div className="rounded-2xl d012-card p-4 space-y-2">
      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-cosmos)]">
        Verified Battlegen 3-Tier & Lv. 100 Exclusive Crafting Blueprint
      </p>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 232"
          className="w-full min-w-[660px] h-auto"
          role="img"
          aria-label="Dissidia 012 3-Tier Battlegen and Lv. 100 Exclusive Weapon Crafting Blueprint"
        >
          <text x="20" y="28" className="svg-title" fontSize="13">
            STANDARDIZED 3-TIER BATTLEGEN (EX BURST REMOVED!) & LV. 100 WEAPON FORMULA
          </text>

          {/* Left Box: 3-Tier Battlegen */}
          <rect x="20" y="46" width="404" height="168" rx="12" className="svg-node-bg" strokeWidth="1.5" />
          <rect x="28" y="54" width="388" height="5" rx="2.5" fill="var(--accent-cosmos)" />
          <text x="36" y="78" fontSize="12.5" fontWeight="700" className="svg-label">
            32 Character Targets (31 Playable + Chaos)
          </text>
          <text x="36" y="102" fontSize="11.5" className="svg-sub">
            • Tier 1 — [Title]’s Desire (Lv. 2+): Land BRV Attack
          </text>
          <text x="36" y="124" fontSize="11.5" className="svg-sub">
            • Tier 2 — [Title]’s Dream (Lv. 9+): Land HP Attack
          </text>
          <text x="36" y="146" fontSize="11.5" className="svg-sub">
            • Tier 3 — [Title]’s Hopes (Lv. 23+): Inflict BRV Break
          </text>
          <text x="36" y="172" fontSize="10.2" fill="var(--accent-gold)" className="font-mono">
            Boosters: Sunrise (+50%) · Allure of Honey (+50%) · LUK
          </text>
          <text x="36" y="194" fontSize="10.5" className="svg-sub">
            1× cap per battle · Must WIN · Below min Lv drops rate to 0.1%
          </text>

          {/* Right Box: Lv.100 Recipe + Lufenian Split */}
          <rect x="444" y="46" width="416" height="168" rx="12" className="svg-node-bg" strokeWidth="1.5" />
          <rect x="452" y="54" width="400" height="5" rx="2.5" fill="var(--accent-chaos)" />
          <text x="460" y="78" fontSize="12.5" fontWeight="700" className="svg-label">
            All 34 Lv. 100 Exclusives (31 Primary + 3 Bonus)
          </text>
          <text x="460" y="102" fontSize="11.5" className="svg-sub">
            182,800 Gil + Lv. 90 Exclusive + 1× Rare Trade Acc + 5× Hopes
          </text>
          <text x="460" y="124" fontSize="11" className="svg-sub">
            Bonus 3: Cimmerian Edge (Cecil) · Odin Blade (Light) · Highway Star (Gab)
          </text>
          <line x1="460" y1="140" x2="844" y2="140" stroke="var(--border-subtle)" strokeWidth="1" />
          <text x="460" y="160" fontSize="12" fontWeight="700" fill="var(--accent-cosmos)">
            Lufenian Split (Farm: 000 Dreams of a Flying Castle)
          </text>
          <text x="460" y="180" fontSize="11" className="svg-sub">
            • Seal of Lufenia (3pc): EX Gauge Depletion +5%
          </text>
          <text x="460" y="198" fontSize="11" className="svg-sub">
            • Judgment of Lufenia (3pc): Assist Gauge Depletion +15%
          </text>
        </svg>
      </div>
    </div>
  );
}
