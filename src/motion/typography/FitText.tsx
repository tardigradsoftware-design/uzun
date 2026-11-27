import React from 'react';
import { fitText } from '@remotion/layout-utils';

/** Single line auto-fitted to a width (font must be loaded first — ensureFonts handles it). */
export const FitText: React.FC<{ text: string; width: number; fontFamily: string; fontWeight?: number | string; max?: number; letterSpacing?: string; style?: React.CSSProperties; children?: (fontSize: number) => React.ReactNode }> = ({
  text, width, fontFamily, fontWeight = 700, max = 400, letterSpacing, style, children,
}) => {
  let fontSize = max;
  try {
    fontSize = Math.min(max, fitText({ text, withinWidth: width, fontFamily: `'${fontFamily}'`, fontWeight: String(fontWeight), letterSpacing }).fontSize);
  } catch {
    fontSize = Math.min(max, (width / Math.max(1, text.length)) * 1.6);
  }
  if (children) return <>{children(fontSize)}</>;
  return <div style={{ fontFamily: `'${fontFamily}'`, fontWeight, fontSize, letterSpacing, whiteSpace: 'nowrap', lineHeight: 1, ...style }}>{text}</div>;
};
