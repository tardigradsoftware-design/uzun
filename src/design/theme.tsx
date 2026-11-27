import React, { createContext, useContext, useMemo } from 'react';
import { useVideoConfig } from 'remotion';
import { DesignStyle, resolveStyle, StyleName, StyleOverrides } from './styles';

type ThemeValue = DesignStyle & {
  /** frames scaled from a 30fps design reference to the actual fps */
  f: (framesAt30: number) => number;
  /** resolution scale relative to 1920 width (or 1080 for vertical) */
  u: (px: number) => number;
  vertical: boolean;
  width: number; height: number; fps: number;
};

const Ctx = createContext<ThemeValue | null>(null);

export const ThemeProvider: React.FC<{ style: StyleName | DesignStyle; overrides?: StyleOverrides; children: React.ReactNode }> = ({ style, overrides, children }) => {
  const { fps, width, height } = useVideoConfig();
  const value = useMemo<ThemeValue>(() => {
    const s = typeof style === 'string' ? resolveStyle(style, overrides) : style;
    const vertical = height > width;
    const ref = vertical ? 1080 : 1920;
    const scale = (vertical ? width : width) / ref;
    return { ...s, f: (n) => Math.round((n * fps) / 30), u: (px) => px * scale, vertical, width, height, fps };
  }, [style, overrides, fps, width, height]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export function useTheme(): ThemeValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useTheme() must be used inside <ThemeProvider>');
  return v;
}
