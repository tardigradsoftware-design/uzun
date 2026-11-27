import React, { createContext, useContext, useMemo } from 'react';
import { useVideoConfig } from 'remotion';
import { DesignStyle, resolveStyle, StyleName, StyleOverrides } from './styles';
import { FALLBACK_TYPO, TypoDirection } from './typography';

type ThemeValue = DesignStyle & {
  /** active typographic art direction (per video, optionally per scene) */
  typo: TypoDirection;
  /** frames scaled from a 30fps design reference to the actual fps */
  f: (framesAt30: number) => number;
  /** resolution scale relative to 1920 width (or 1080 for vertical) */
  u: (px: number) => number;
  vertical: boolean;
  width: number; height: number; fps: number;
};

const Ctx = createContext<ThemeValue | null>(null);

export const ThemeProvider: React.FC<{ style: StyleName | DesignStyle; overrides?: StyleOverrides; typo?: Partial<TypoDirection>; children: React.ReactNode }> = ({ style, overrides, typo, children }) => {
  const { fps, width, height } = useVideoConfig();
  const parent = useContext(Ctx);
  const value = useMemo<ThemeValue>(() => {
    const s0 = typeof style === 'string' ? resolveStyle(style, overrides) : style;
    const td: TypoDirection = { ...(parent?.typo ?? FALLBACK_TYPO), ...(typo ?? {}), fonts: { ...(parent?.typo ?? FALLBACK_TYPO).fonts, ...(typo?.fonts ?? {}) } } as TypoDirection;
    // the TAD owns typography: fonts/weights/tracking/case flow into the style used by every component
    const s: DesignStyle = { ...s0, palette: td.accent ? { ...s0.palette, accent: td.accent } : s0.palette, type: { ...s0.type, display: td.fonts.display, headline: td.fonts.headline, body: td.fonts.body, mono: td.fonts.mono, serif: td.fonts.serif, caption: td.fonts.caption, displayWeight: td.displayWeight, headlineWeight: td.headlineWeight, displayTracking: td.tracking, uppercaseDisplay: td.case === 'upper' } };
    const vertical = height > width;
    const ref = vertical ? 1080 : 1920;
    const scale = (vertical ? width : width) / ref;
    return { ...s, typo: td, f: (n) => Math.round((n * fps) / 30), u: (px) => px * scale, vertical, width, height, fps };
  }, [style, overrides, typo, parent, fps, width, height]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export function useTheme(): ThemeValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useTheme() must be used inside <ThemeProvider>');
  return v;
}
