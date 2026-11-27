/**
 * GPU shader effects via Remotion Effects (@remotion/effects) applied through <HtmlInCanvas>.
 * Requires a Chromium that supports Canvas Draw Element (Chrome ≥149 + flag). The renderer enables
 * `--enable-features=CanvasDrawElement` (see pipeline/render/browser.ts). If unsupported, children
 * are rendered without the effect (never a blank frame).
 */
import React from 'react';
import { HtmlInCanvas, isHtmlInCanvasSupported, useVideoConfig } from 'remotion';

export const ShaderFX: React.FC<{ effects: any[]; children: React.ReactNode; width?: number; height?: number }> = ({ effects, children, width, height }) => {
  const cfg = useVideoConfig();
  let supported = false;
  try { supported = isHtmlInCanvasSupported(); } catch { supported = false; }
  if (!supported) return <>{children}</>;
  return <HtmlInCanvas width={width ?? cfg.width} height={height ?? cfg.height} effects={effects}>{children}</HtmlInCanvas>;
};
