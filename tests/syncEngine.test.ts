import { describe, expect, it } from 'vitest';
import { createEmptyState } from '../src/lib/storage';
import { diffGuideStates, mergeGuideStates, statesEquivalent } from '../src/lib/syncEngine';

describe('syncEngine conflict detection & merge', () => {
  it('detects disjoint checked conflicts and merges both cleanly', () => {
    const local = createEmptyState();
    local.checked['wt-01-012-prologue'] = true;
    local.notes = 'Local note';
    local.updatedAt = 2000;

    const cloud = createEmptyState();
    cloud.checked['rep-08'] = true;
    cloud.notes = 'Cloud note';
    cloud.updatedAt = 1000;

    const diff = diffGuideStates(local, cloud);
    expect(diff.hasConflict).toBe(true);
    expect(diff.onlyLocalIds).toEqual(['wt-01-012-prologue']);
    expect(diff.onlyCloudIds).toEqual(['rep-08']);

    const merged = mergeGuideStates(local, cloud);
    expect(merged.checked['wt-01-012-prologue']).toBe(true);
    expect(merged.checked['rep-08']).toBe(true);
    expect(merged.notes).toContain('Local note');
    expect(merged.notes).toContain('Cloud note');
    expect(statesEquivalent(local, merged)).toBe(false);
  });
});
