import { describe, expect, it } from 'vitest';
import { createEmptyState, exportStateJson, parseImportJson, sanitizeCheckedMap, scopedStorageKey } from '../src/lib/storage';

import { clampNotesToUtf8Bytes, MAX_NOTES_UTF8_BYTES, utf8ByteLength } from '../src/lib/storage';

describe('storage security & backup round-trip', () => {
  it('enforces exact 103-ID allowlist and blocks Object.prototype property names', () => {
    const clean = sanitizeCheckedMap({
      __proto__: true,
      constructor: true,
      prototype: true,
      toString: true,
      hasOwnProperty: true,
      valueOf: true,
      'wt-01-012-prologue': true,
      'unknown-trackable-id': true,
      'rep-08': false,
    });
    expect(clean).toEqual({ 'wt-01-012-prologue': true });
  });

  it('rejects null checked map, hostile guideSlug objects, and clamps notes to 16384 UTF-8 bytes', () => {
    expect(parseImportJson(JSON.stringify({ guideSlug: { toString: null }, schemaVersion: 2, state: { schemaVersion: 2, checked: {} } })).ok).toBe(false);
    expect(parseImportJson(JSON.stringify({ guideSlug: 'dissidia-012', schemaVersion: 2, state: { schemaVersion: 2, checked: null } })).ok).toBe(false);
    const huge = '★'.repeat(7000);
    const clamped = clampNotesToUtf8Bytes(huge);
    expect(utf8ByteLength(clamped)).toBeLessThanOrEqual(MAX_NOTES_UTF8_BYTES);
  });

  it('round-trips valid backup with extra telemetry and rejects wrong guideSlug or missing schemaVersion', () => {
    const st = createEmptyState({ theme: 'light', spoilerSafe: false });
    st.checked['rep-08'] = true;
    const raw = exportStateJson(st, { telemetry: { bonusDay: 'Friday' } });
    const ok = parseImportJson(raw);
    expect(ok.ok).toBe(true);
    expect(ok.state?.checked['rep-08']).toBe(true);
    expect(ok.extra?.telemetry).toEqual({ bonusDay: 'Friday' });

    const wrongGuide = parseImportJson(JSON.stringify({ guideSlug: 'ff13', schemaVersion: 2, state: st }));
    expect(wrongGuide.ok).toBe(false);

    const noSchema = parseImportJson(JSON.stringify({ guideSlug: 'dissidia-012', state: st }));
    expect(noSchema.ok).toBe(false);
  });

  it('scopes storage keys cleanly by uid', () => {
    expect(scopedStorageKey(null)).toBe('dissidia012Guide.state.v2');
    expect(scopedStorageKey('u123')).toBe('dissidia012Guide.state.v2:uid:u123');
  });
});
