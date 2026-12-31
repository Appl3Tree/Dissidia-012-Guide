import { describe, expect, it } from 'vitest';
import { formatSpoilerText, parseSpoilerTokens } from '../src/lib/spoilerText';

describe('spoilerText parser & formatter', () => {
  it('redacts Feral Chaos & Edge of Discord when spoilerSafe is true and reveals when false', () => {
    const sample = 'Fight [[SPOILER:True Chaos|Feral Chaos]] inside [[SPOILER:Final Gateway|Edge of Discord]].';
    expect(formatSpoilerText(sample, true)).toBe('Fight True Chaos inside Final Gateway.');
    expect(formatSpoilerText(sample, false)).toBe('Fight Feral Chaos inside Edge of Discord.');

    const segs = parseSpoilerTokens(sample);
    const spoilers = segs.filter((s) => s.type === 'spoiler');
    expect(spoilers.length).toBe(2);
    expect(spoilers[0].alias).toBe('True Chaos');
    expect(spoilers[0].secret).toBe('Feral Chaos');
  });
});
