import { describe, expect, it } from 'vitest';
import { computeCycleGates, computeProgress } from '../src/lib/progressAndGate';
import { ALL_TRACKABLES } from '../src/data/trackables';

describe('progressAndGate invariants', () => {
  it('counts all 103 verified trackables and evaluates cycle gates accurately', () => {
    expect(ALL_TRACKABLES.length).toBe(103);
    const empty = computeProgress({});
    expect(empty.done).toBe(0);
    expect(empty.total).toBe(103);
    expect(empty.percent).toBe(0);

    const gatesBefore = computeCycleGates({});
    expect(gatesBefore.every((g) => !g.cleared)).toBe(true);

    const gatesAfter = computeCycleGates({
      'acc-ra-01': true,
      'rep-08': true,
      'wt-13-000-southern-lufenia': true,
    });
    expect(gatesAfter.find((g) => g.id === 'gate-ra-tutorial')?.cleared).toBe(true);
    expect(gatesAfter.find((g) => g.id === 'gate-rep08')?.cleared).toBe(true);
    expect(gatesAfter.find((g) => g.id === 'gate-lufenia')?.cleared).toBe(true);
  });
});
