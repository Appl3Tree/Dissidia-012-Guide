import { useEffect, useMemo, useRef, useState } from 'react';
import type { NavTabId } from '../../types/guide';
import { formatSpoilerText } from '../../lib/spoilerText';

export interface SearchDoc {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  tab: NavTabId;
  stopId?: string;
  keywords: string;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  docs: SearchDoc[];
  spoilerSafe: boolean;
  onNavigate: (tab: NavTabId, stopId?: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  docs,
  spoilerSafe,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [extendedDocs, setExtendedDocs] = useState<SearchDoc[]>([]);
  const loadedExtRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const navigatedRef = useRef(false);

  useEffect(() => {
    if (!open || loadedExtRef.current) return;
    loadedExtRef.current = true;
    void import('../../data/rosterGearData')
      .then((mod) => {
        const extra: SearchDoc[] = [];
        for (const w of mod.WARRIOR_WEAPONS_DATA) {
          extra.push({
            id: `search-${w.id}`,
            title: `${w.character} (${w.originGame}) — ${w.lv100Weapon}`,
            subtitle: `${w.playstyle}`,
            category: 'WARRIOR & MOVES',
            tab: 'roster-gear',
            stopId: w.id,
            keywords: `${w.unlockAndPp} ${w.baseStats} ${w.uniquePassive} ${w.tradeRecipe} ${w.bonusExclusiveNote ?? ''} ${w.coreBrvAttacks} ${w.coreHpAttacks} ${w.linksAndCombos} ${w.exModeAndBurst} ${w.assistAndBuild} ${w.weaponChain} ${w.battlegenDesire} ${w.battlegenDream} ${w.battlegenHopes} ${w.rareTradeAccessory}`,
          });
          extra.push({
            id: `search-bg-${w.id}`,
            title: `${w.battlegenHopes} / ${w.battlegenDream} / ${w.battlegenDesire}`,
            subtitle: `${w.character} Battlegen & Rare Trade Material`,
            category: 'BATTLEGEN',
            tab: 'roster-gear',
            stopId: `bg-${w.id}`,
            keywords: `${w.character} ${w.originGame} ${w.lv100Weapon} ${w.battlegenTitle} ${w.battlegenDesire} ${w.battlegenDream} ${w.battlegenHopes} ${w.rareTradeAccessory}`,
          });
        }
        extra.push({
          id: `search-${mod.AERITH_ASSIST_DATA.id}`,
          title: `${mod.AERITH_ASSIST_DATA.character} (Assist-Only · Prologus)`,
          subtitle: mod.AERITH_ASSIST_DATA.summary,
          category: 'ASSIST',
          tab: 'roster-gear',
          stopId: mod.AERITH_ASSIST_DATA.id,
          keywords: `${mod.AERITH_ASSIST_DATA.unlockNote} ${mod.AERITH_ASSIST_DATA.groundBrv} ${mod.AERITH_ASSIST_DATA.aerialBrv} ${mod.AERITH_ASSIST_DATA.groundHp} ${mod.AERITH_ASSIST_DATA.aerialHp}`,
        });
        for (const st of mod.STAGE_BATTLEGEN_DATA) {
          extra.push({
            id: `search-${st.id}`,
            title: `${st.materialName} — ${st.stageName}`,
            subtitle: `Stage Battlegen (${st.originGame}) · ${st.craftingUses}`,
            category: 'STAGE BATTLEGEN',
            tab: 'roster-gear',
            stopId: st.id,
            keywords: `${st.stageName} ${st.originGame} ${st.unlockNote} ${st.materialName} ${st.craftingUses} stage battlegen`,
          });
        }
        setExtendedDocs(extra);
      })
      .catch(() => {
        loadedExtRef.current = false;
      });
  }, [open]);

  const mergedDocs = useMemo(() => {
    if (extendedDocs.length === 0) return docs;
    const extIds = new Set(extendedDocs.map((d) => d.id));
    return [...docs.filter((d) => !extIds.has(d.id)), ...extendedDocs];
  }, [docs, extendedDocs]);

  const visibleDocs = useMemo(() => {
    if (!open) return [];
    return mergedDocs.map((d) => ({
      ...d,
      displayTitle: formatSpoilerText(d.title, spoilerSafe),
      displaySubtitle: formatSpoilerText(d.subtitle, spoilerSafe),
      searchable: formatSpoilerText(`${d.title} ${d.subtitle} ${d.category} ${d.keywords}`, spoilerSafe).toLowerCase(),
    }));
  }, [mergedDocs, open, spoilerSafe]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return visibleDocs.slice(0, 12);
    const terms = q.split(/\s+/).filter(Boolean);
    return visibleDocs
      .filter((d) => terms.every((t) => d.searchable.includes(t)))
      .slice(0, 20);
  }, [query, visibleDocs]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, Math.max(0, results.length - 1)));
  }, [results.length]);

  useEffect(() => {
    if (!open || !results[activeIndex]) return;
    const activeEl = document.getElementById(`d012-opt-${results[activeIndex].id}`);
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, open, results]);

  useEffect(() => {
    if (!open) return;
    navigatedRef.current = false;
    const prevFocus = document.activeElement as HTMLElement | null;
    inputRef.current?.focus({ preventScroll: true });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'input:not([disabled]), button:not([disabled])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (navigatedRef.current) {
        document.getElementById('main-content')?.focus({ preventScroll: true });
      } else if (prevFocus && prevFocus.isConnected) {
        prevFocus.focus({ preventScroll: true });
      }
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global Cycle Codex search"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-2xl max-h-[calc(100dvh-5rem)] flex flex-col rounded-2xl d012-card shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] p-3">
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls="d012-search-listbox"
            aria-activedescendant={results[activeIndex] ? `d012-opt-${results[activeIndex].id}` : undefined}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIndex((i) => Math.max(i - 1, 0));
              } else if (e.key === 'Enter' && results[activeIndex]) {
                e.preventDefault();
                const chosen = results[activeIndex];
                navigatedRef.current = true;
                onNavigate(chosen.tab, chosen.stopId);
                onClose();
              }
            }}
            placeholder="Search chapters, Reports, warriors, weapons, summons, bosses, or achievements…"
            className="flex-1 rounded-lg px-3 py-2 text-sm d012-input"
          />
          <button
            type="button"
            onClick={onClose}
            className="btn-secondary min-h-9 rounded-lg px-3 py-2 text-xs font-mono"
          >
            ESC
          </button>
        </div>

        {results.length === 0 ? (
          <p className="p-6 text-center text-sm text-[var(--ink-muted)]" role="status">
            No matching Dissidia 012 entries found.
          </p>
        ) : (
          <ul
            id="d012-search-listbox"
            role="listbox"
            aria-label="Matching Dissidia 012 guide entries"
            className="overflow-y-auto divide-y divide-[var(--border-subtle)] p-2 space-y-1"
          >
            {results.map((doc, idx) => (
              <li
                key={doc.id}
                id={`d012-opt-${doc.id}`}
                role="option"
                aria-selected={idx === activeIndex}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  navigatedRef.current = true;
                  onNavigate(doc.tab, doc.stopId);
                  onClose();
                }}
                className={`cursor-pointer rounded-xl px-3 py-2.5 transition-all flex items-start justify-between gap-3 ${
                  idx === activeIndex ? 'bg-[var(--surface-elevated)]' : 'hover:bg-[var(--surface-elevated)]'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--ink-primary)] truncate">{doc.displayTitle}</p>
                  <p className="text-xs text-[var(--ink-secondary)] line-clamp-1">{doc.displaySubtitle}</p>
                </div>
                <span className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-mono font-semibold d012-badge-cosmos">
                  {doc.category}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
