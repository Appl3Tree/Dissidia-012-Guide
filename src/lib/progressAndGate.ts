import { ALL_TRACKABLES } from '../data/trackables';
import { CYCLE_GATES } from '../data/guideMeta';

export interface ProgressBreakdown {
  total: number;
  done: number;
  percent: number;
  byCategory: Record<'walkthrough' | 'report' | 'warrior' | 'set' | 'summon' | 'achievement', { done: number; total: number }>;
}

export function computeProgress(checked: Record<string, boolean>): ProgressBreakdown {
  const byCategory: ProgressBreakdown['byCategory'] = {
    walkthrough: { done: 0, total: 0 },
    report: { done: 0, total: 0 },
    warrior: { done: 0, total: 0 },
    set: { done: 0, total: 0 },
    summon: { done: 0, total: 0 },
    achievement: { done: 0, total: 0 },
  };
  let done = 0;
  for (const item of ALL_TRACKABLES) {
    byCategory[item.category].total += 1;
    if (checked[item.id]) {
      byCategory[item.category].done += 1;
      done += 1;
    }
  }
  const total = ALL_TRACKABLES.length;
  return {
    total,
    done,
    percent: total === 0 ? 0 : Math.round((done / total) * 100),
    byCategory,
  };
}

export interface GateStatus {
  id: string;
  label: string;
  cleared: boolean;
}

export function computeCycleGates(checked: Record<string, boolean>): GateStatus[] {
  return CYCLE_GATES.map((gate) => ({
    id: gate.id,
    label: gate.label,
    cleared: gate.requiredIds.every((req) => Boolean(checked[req])),
  }));
}
