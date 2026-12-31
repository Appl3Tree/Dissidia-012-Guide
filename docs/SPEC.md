# Technical & Design Specification — Dissidia 012 [duodecim] Final Fantasy (`Dissidia-012-Guide`)

## 1. Visual Identity — Cosmos Silver & Chaos Crimson Cycle Codex
- **Atmosphere:** Contrasts the pristine silver-blue sanctuaries of **Cosmos** against the fractured crimson-ember battlefields of **Chaos** over obsidian slate (Dark Mode) and marble vellum (Light Mode).
- **Strict WCAG AA+ Contrast (`>= 5.3:1` on all controls, pills, badges & nested spoiler buttons):**
  - **Dark Mode:** `#0d0e14` canvas, `#151722` cards, `#1f2233` elevated, opaque `#0d0e14` topbar, Cosmos Ice (`#7dd3fc`), Chaos Rose (`#fda4af`), Sanctuary Gold (`#fbbf24`), Labyrinth Teal (`#2dd4bf`), primary buttons `#be123c → #9f1239` with `#ffffff` (`6.0:1`–`7.3:1`).
  - **Light Mode:** `#f7f7f9` canvas, `#ffffff` cards, `#eceef4` elevated, opaque `#f7f7f9` topbar, Cosmos Steel (`#1e40af`), Chaos Ruby (`#9f1239`), Gold Ochre (`#92400e`), Labyrinth Pine (`#115e59`), primary buttons `#9f1239 → #881337` with `#ffffff` (`7.3:1`+).
- **Typography:** Self-hosted `@fontsource/cinzel`, `@fontsource/inter`, `@fontsource/jetbrains-mono`.

## 2. Navigation & Core Completionist Features
- **7 Sections:**
  1. `Hub` — Overall 100% progress, Scenario-by-Scenario telemetry (`012`, `013`, `000`, `Reports`, `Labyrinth`), Edition Lens (`PSP / PS Vita BC Global` vs `Prologus / Dissidia 2008 Import`), Playstyle Lens (`True 100% Codex` vs `Story + Missables`), Critical Gates (Tutorial RA #299945, Report 08 Prishe/Gilgamesh, Southern Lufenia One-Shot, Edge of Discord, HER 99F), and interactive `CycleProgressionSchematic` SVG.
  2. `Walkthrough & 20 Reports` — 16 chronological stops across Scenario 012 (Prologue + Ch. 1–7 + Epilogue), Scenario 013 (Prologue + Ch. 1–10 + Epilogue), Scenario 000 (Acts I–V, Southern Lufenia, Edge of Discord), and Labyrinth (`DEM 98F → HER 99F`) + full **20 Reports** unlock & battle table + inline Boss Dossiers.
  3. `31 Warriors & Lv.100 Weapons` — Complete 31 playable roster (+ Aerith Assist) with exact PP unlocks, all **34 Lv. 100 character-exclusive weapons** (31 primary + Odin Blade, Cimmerian Edge, Highway Star) with verified stats/passives/trade recipes, all **11 Lv. 100 Equipment Sets**, standardized 3-tier **Battlegen** rules, and `BattlegenAndSetsSchematic` SVG.
  4. `Labyrinth, Summons & Farming` — Complete **Labyrinth Mode** guide (27 Job Cards, Tent/Cottage persistence, Cloister progression up to `DEM 98F` & `HER 99F`, explicit clarification that Duel Colosseum & Inward Chaos were replaced), all **49 Museum Summons (`59` equippable stones + `2` boss-only)**, **EXP/AP/KP/Gil** speed-farming builds, and `LabyrinthAndFarmingSchematic` SVG.
  5. `Bosses & Feral Chaos Tactics` — Major cycle bosses, Chaos, **Southern Lufenia Lv. 95 Feral Chaos** (59,996 HP, Wakening Darkness 90×), **Edge of Discord Lv. 130 Feral Chaos** (125,698 HP, Asura + 99.9× Iai Strike Wall Rush Sniper Eye builds), and **DEM 98F *"Lawless"* Feral Chaos**.
  6. `100 Accomplishments & RA #3515` — 100 in-game Accomplishments summary (highlighting notable in-game text/guide traps like `#034 Battle 'Em All`), 20 Friend Card Accomplishments, and **RetroAchievements PSP Set #3515** (195 achievements / 1,400 pts, 1 Missable `#299945`, Dissidia 2008 save-import lockout warning vs safe *Prologus* import).
  7. `Cycle Journal` — UID-scoped local telemetry (with backup envelope round-trip), synced notes, validated 512 KiB JSON Export/Import, and password-manager-safe Firebase Cloud Sync (`/users/{uid}/guides/dissidia-012`).

## 3. Architecture, Security & Performance Contract
- 4 lazy-loaded data chunks (`roster-gear-data`, `labyrinth-summons-data`, `achievements-data`, `encyclopedia-reference`) + lazy dynamic `firebase@^13.5.1` (`0` prod vulns, `0 B` cold-load invariant).
- Default **Spoiler-Safe Mode ON** (`[[SPOILER:alias|secret]]` redacting `Feral Chaos`, `Edge of Discord`, `Shinryu Verus`, and Scenario 012/000 endgame revelations) with zero spoiler leaks across views or CommandPalette.
- Strictly UID-scoped `loadLocalState`, strict `schemaVersion === 2` & `guideSlug === 'dissidia-012'` checks, 10-directive parsed CSP + RFC 1035/1123 `authDomain` postbuild check, SHA-pinned CI actions, and hardened `firestore.rules`.
