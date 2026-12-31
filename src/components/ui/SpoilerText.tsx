import { useEffect, useRef, useState } from 'react';
import { parseSpoilerTokens } from '../../lib/spoilerText';

interface SpoilerTextProps {
  text: string;
  spoilerSafe: boolean;
  className?: string;
}

export function SpoilerText({ text, spoilerSafe, className }: SpoilerTextProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const revealedRefs = useRef<Record<string, HTMLSpanElement | null>>({});
  const [pendingFocusKey, setPendingFocusKey] = useState<string | null>(null);

  useEffect(() => {
    if (!pendingFocusKey) return;
    const el = revealedRefs.current[pendingFocusKey];
    if (el) {
      el.focus({ preventScroll: true });
    }
    setPendingFocusKey(null);
  }, [pendingFocusKey, revealed]);

  const segments = parseSpoilerTokens(text);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <span key={idx}>{seg.value}</span>;
        }
        const tokenKey = seg.tokenKey ?? `${idx}`;
        const isShown = !spoilerSafe || Boolean(revealed[tokenKey]);
        if (isShown) {
          return (
            <span
              key={tokenKey}
              ref={(el) => {
                revealedRefs.current[tokenKey] = el;
              }}
              tabIndex={-1}
              className="rounded px-1 font-medium text-[var(--ink-primary)] bg-[var(--accent-gold-soft)] border border-[var(--accent-gold-border)]"
            >
              {seg.secret}
            </span>
          );
        }
        return (
          <button
            key={tokenKey}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRevealed((prev) => ({ ...prev, [tokenKey]: true }));
              setPendingFocusKey(tokenKey);
            }}
            className="inline-flex items-center gap-1 min-h-6 rounded px-2 py-0.5 text-xs font-semibold align-baseline d012-badge-gold hover:border-[var(--accent-gold)] transition-all"
            title="Spoiler-Safe redaction — click to reveal"
            aria-label={`Reveal spoiler for ${seg.alias}`}
          >
            <span>{seg.alias}</span>
            <span className="font-mono text-[10px] font-bold">[reveal]</span>
          </button>
        );
      })}
    </span>
  );
}
