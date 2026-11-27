import React from 'react';
import { useCurrentFrame } from 'remotion';
import { progress } from '../../core/timing';
import { EaseName } from '../../core/easing';

/** Locale-aware number formatting (tr-TR uses "." thousands, "," decimals). */
export const formatNumber = (v: number, opts: { decimals?: number; locale?: string; compact?: boolean; grouping?: boolean } = {}) =>
  new Intl.NumberFormat(opts.locale ?? 'tr-TR', { maximumFractionDigits: opts.decimals ?? 0, minimumFractionDigits: opts.decimals ?? 0, notation: opts.compact ? 'compact' : 'standard', useGrouping: opts.grouping ?? true }).format(v);

/** Count-up number with tabular numerals so width doesn't jitter. */
export const CountUp: React.FC<{ from?: number; to: number; start?: number; duration?: number; decimals?: number; prefix?: string; suffix?: string; locale?: string; ease?: EaseName; style?: React.CSSProperties; compact?: boolean; grouping?: boolean }> = ({
  from = 0, to, start = 0, duration = 40, decimals = 0, prefix = '', suffix = '', locale, ease = 'expoOut', style, compact, grouping,
}) => {
  const frame = useCurrentFrame();
  const v = from + (to - from) * progress(frame, start, duration, ease);
  return <span style={{ fontVariantNumeric: 'tabular-nums', ...style }}>{prefix}{formatNumber(v, { decimals, locale, compact, grouping })}{suffix}</span>;
};

/** Odometer-style rolling digits (each digit column spins to its value). */
export const RollingDigits: React.FC<{ value: string; start?: number; stagger?: number; duration?: number; style?: React.CSSProperties }> = ({ value, start = 0, stagger = 3, duration = 30, style }) => {
  const frame = useCurrentFrame();
  const chars = value.split('');
  return (
    <span style={{ display: 'inline-flex', fontVariantNumeric: 'tabular-nums', ...style }}>
      {chars.map((c, i) => {
        const d = parseInt(c, 10);
        if (isNaN(d)) return <span key={i}>{c}</span>;
        const p = progress(frame, start + i * stagger, duration, 'expoOut');
        const pos = p * (10 + d);
        return (
          <span key={i} style={{ display: 'inline-block', height: '1em', lineHeight: '1em', overflow: 'hidden' }}>
            <span style={{ display: 'flex', flexDirection: 'column', transform: `translateY(${-pos}em)` }}>
              {Array.from({ length: 20 }, (_, k) => <span key={k} style={{ height: '1em' }}>{k % 10}</span>)}
            </span>
          </span>
        );
      })}
    </span>
  );
};
