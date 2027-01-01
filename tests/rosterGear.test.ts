import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  AERITH_ASSIST_DATA,
  BATTLEGEN_RULES,
  ENDGAME_SETS_DATA,
  RARE_TRADE_SOURCE_NOTES,
  STAGE_BATTLEGEN_DATA,
  WARRIOR_WEAPONS_DATA,
} from '../src/data/rosterGearData';
import { formatSpoilerText } from '../src/lib/spoilerText';

const SPOILER_TOKEN_RE = /\[\[SPOILER:([^|\]]+)\|([^\]]+)\]\]/g;
const SECRET_TERMS = ['Feral Chaos', 'Edge of Discord', 'Shinryu Verus'];
const FORBIDDEN_JARGON_RE =
  /\b(?:AoE|DPS|RNG|hurtbox|whiff|blodge|frame\s*1|hit-glitch|hit-stun|canonical|schema|telemetry|payload|PONR|TODO|TBD)\b/i;

function collectAllStrings(): string[] {
  const strings: string[] = [];
  for (const w of WARRIOR_WEAPONS_DATA) {
    strings.push(
      w.character,
      w.originGame,
      w.unlockAndPp,
      w.lv100Weapon,
      w.baseStats,
      w.uniquePassive,
      w.tradeRecipe,
      w.bonusExclusiveNote ?? '',
      w.playstyle,
      w.coreBrvAttacks,
      w.coreHpAttacks,
      w.linksAndCombos,
      w.exModeAndBurst,
      w.assistAndBuild,
      w.weaponChain,
      w.battlegenTitle,
      w.battlegenDesire,
      w.battlegenDream,
      w.battlegenHopes,
      w.rareTradeAccessory,
    );
  }
  strings.push(
    AERITH_ASSIST_DATA.character,
    AERITH_ASSIST_DATA.originGame,
    AERITH_ASSIST_DATA.unlockNote,
    AERITH_ASSIST_DATA.groundBrv,
    AERITH_ASSIST_DATA.aerialBrv,
    AERITH_ASSIST_DATA.groundHp,
    AERITH_ASSIST_DATA.aerialHp,
    AERITH_ASSIST_DATA.summary,
  );
  for (const st of STAGE_BATTLEGEN_DATA) {
    strings.push(st.stageName, st.originGame, st.unlockNote, st.materialName, st.craftingUses);
  }
  for (const set of ENDGAME_SETS_DATA) {
    strings.push(set.name, set.setBonus, set.piecesSummary, set.acquisition);
  }
  for (const rule of BATTLEGEN_RULES) {
    strings.push(rule.tier, rule.minLv, rule.trigger, rule.note);
  }
  strings.push(...RARE_TRADE_SOURCE_NOTES);
  return strings;
}

describe('rosterGearData integrity & verification invariants', () => {
  it('exports exact counts for warriors, sets, stages, rules, trade notes, and Aerith Assist', () => {
    expect(WARRIOR_WEAPONS_DATA).toHaveLength(31);
    expect(ENDGAME_SETS_DATA).toHaveLength(11);
    expect(STAGE_BATTLEGEN_DATA).toHaveLength(19);
    expect(BATTLEGEN_RULES).toHaveLength(4);
    expect(RARE_TRADE_SOURCE_NOTES.length).toBeGreaterThanOrEqual(4);
    expect(AERITH_ASSIST_DATA.id).toBe('aerith-assist');
    expect(BATTLEGEN_RULES.some((r) => r.note.includes('EX Burst condition was REMOVED'))).toBe(true);
  });

  it('gives every warrior complete move, build, weapon-chain, Battlegen, and rare-trade fields', () => {
    for (const w of WARRIOR_WEAPONS_DATA) {
      expect(w.playstyle.trim().length, `${w.id} playstyle`).toBeGreaterThan(0);
      expect(w.coreBrvAttacks.trim().length, `${w.id} coreBrvAttacks`).toBeGreaterThan(0);
      expect(w.coreHpAttacks.trim().length, `${w.id} coreHpAttacks`).toBeGreaterThan(0);
      expect(w.linksAndCombos.trim().length, `${w.id} linksAndCombos`).toBeGreaterThan(0);
      expect(w.exModeAndBurst.trim().length, `${w.id} exModeAndBurst`).toBeGreaterThan(0);
      expect(w.assistAndBuild.trim().length, `${w.id} assistAndBuild`).toBeGreaterThan(0);
      expect(w.weaponChain.trim().length, `${w.id} weaponChain`).toBeGreaterThan(0);
      expect(w.battlegenTitle.trim().length, `${w.id} battlegenTitle`).toBeGreaterThan(0);
      expect(w.battlegenDesire, `${w.id} battlegenDesire`).toBe(`${w.battlegenTitle}’s Desire`);
      expect(w.battlegenDream, `${w.id} battlegenDream`).toBe(`${w.battlegenTitle}’s Dream`);
      expect(w.battlegenHopes, `${w.id} battlegenHopes`).toBe(`${w.battlegenTitle}’s Hopes`);
      expect(w.rareTradeAccessory.trim().length, `${w.id} rareTradeAccessory`).toBeGreaterThan(0);
      expect(w.weaponChain, `${w.id} must not invent Lv.60 weapon`).not.toMatch(/Lv\.?\s*60\b/i);
    }
  });

  it('preserves verified ground-truth character combos, bonus exclusives, Aerith, and stage crafting uses', () => {
    const byId = (id: string) => {
      const found = WARRIOR_WEAPONS_DATA.find((w) => w.id === id);
      expect(found, `Missing warrior ${id}`).toBeDefined();
      return found!;
    };
    const stageByMat = (mat: string) => {
      const found = STAGE_BATTLEGEN_DATA.find((s) => s.materialName === mat);
      expect(found, `Missing stage material ${mat}`).toBeDefined();
      return found!;
    };

    expect(byId('wpn-01-wol').linksAndCombos).toContain('Rune Saber');
    expect(byId('wpn-01-wol').linksAndCombos).toContain('Bitter End');

    const okLinks = byId('wpn-05-ok').linksAndCombos;
    expect(okLinks).toContain('Swordshower');
    expect(okLinks).toContain('Quake');
    expect(okLinks).toContain('Guiding Swipe');
    expect(okLinks).toContain('Flare');

    expect(byId('wpn-03-firion').linksAndCombos).toContain('Double Trouble');
    expect(byId('wpn-17-tifa').linksAndCombos).toContain('Waterkick → Somersault');
    expect(byId('wpn-21-zidane').linksAndCombos).toContain('Rumble Rush → Meo Twister');
    expect(byId('wpn-23-tidus').linksAndCombos).toContain('Stick & Move → Quick Hit');
    expect(byId('wpn-29-vaan').coreHpAttacks).toContain('Windburst');
    expect(byId('wpn-30-lightning').linksAndCombos).toContain('Launch → Flourish of Steel');

    const lightning = byId('wpn-30-lightning');
    expect(lightning.weaponChain).toContain('Odin Blade');
    expect(lightning.weaponChain).toContain('Midgar Flower');
    expect(lightning.rareTradeAccessory).toContain('Midgar Flower');

    const gabranth = byId('wpn-28-gabranth');
    expect(gabranth.weaponChain).toContain('Highway Star');
    expect(gabranth.bonusExclusiveNote).toContain('Highway Star');

    expect(stageByMat('Blackcrystal Sliver').stageName).toBe('Old Chaos Shrine');
    expect(stageByMat('Magicite Shard').craftingUses).toContain('Sunrise');
    expect(stageByMat('Fal’Cie Husk').craftingUses).toContain('Side by Side');
    expect(stageByMat('Mallet').craftingUses).toContain('Air Anchor');

    expect(AERITH_ASSIST_DATA.aerialBrv).toContain('Seal Evil');
  });

  it('flags non-linking warriors explicitly without inventing Bravery-to-HP links', () => {
    const noLinkIds = [
      'wpn-02-garland',
      'wpn-04-emperor',
      'wpn-09-kain',
      'wpn-11-exdeath',
      'wpn-12-gilgamesh',
      'wpn-14-kefka',
      'wpn-16-sephiroth',
      'wpn-18-squall',
      'wpn-19-ultimecia',
      'wpn-20-laguna',
      'wpn-22-kuja',
      'wpn-25-yuna',
      'wpn-26-shantotto',
      'wpn-27-prishe',
      'wpn-28-gabranth',
      'wpn-29-vaan',
      'wpn-31-feral',
    ];
    for (const id of noLinkIds) {
      const warrior = WARRIOR_WEAPONS_DATA.find((w) => w.id === id)!;
      expect(warrior.linksAndCombos, `${id} should state no built-in link`).toContain(
        'No built-in Bravery-to-HP link.',
      );
    }
  });

  it('contains zero unredacted spoiler leaks under spoilerSafe formatting and raw source scanning', () => {
    for (const text of collectAllStrings()) {
      const redacted = formatSpoilerText(text, true);
      const tokenStripped = text.replace(SPOILER_TOKEN_RE, '$1');
      for (const secret of SECRET_TERMS) {
        expect(redacted.toLowerCase(), `Leaked "${secret}" in formatted text`).not.toContain(
          secret.toLowerCase(),
        );
        expect(tokenStripped.toLowerCase(), `Unwrapped "${secret}" in data`).not.toContain(
          secret.toLowerCase(),
        );
      }
    }

    const rawSource = fs.readFileSync(
      path.resolve(process.cwd(), 'src/data/rosterGearData.ts'),
      'utf8',
    );
    const rawRedacted = rawSource.replace(SPOILER_TOKEN_RE, '$1');
    for (const secret of SECRET_TERMS) {
      expect(rawRedacted.toLowerCase(), `Unwrapped "${secret}" in raw rosterGearData.ts`).not.toContain(
        secret.toLowerCase(),
      );
    }
  });

  it('contains zero forbidden fighting-game or developer jargon in player-facing copy', () => {
    for (const text of collectAllStrings()) {
      const match = text.match(FORBIDDEN_JARGON_RE);
      expect(match, `Forbidden jargon found in "${text.slice(0, 100)}"`).toBeNull();
    }
  });
});
