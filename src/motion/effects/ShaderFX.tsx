/**
 * GPU shader effects via Remotion Effects (@remotion/effects) applied through <HtmlInCanvas>.
 * STATUS IN THIS CLOUD RENDERER: the feature probe reports support, but frames render blank (white) on the
 * CPU/SwiftShader headless shell — so this wrapper is a PASS-THROUGH unless `force` is set. Use the CSS/SVG/
 * canvas effects in Effects.tsx (grain, glow, light rays, chromatic split, motion blur) instead.
 * Re-test with the FxProbe composition (npx tsx scripts/lab-stills.ts FxProbe 10) on a GPU machine.
 */
import React from 'react';
import { HtmlInCanvas, useVideoConfig } from 'remotion';

export const ShaderFX: React.FC<{ effects: any[]; children: React.ReactNode; width?: number; height?: number; force?: boolean }> = ({ effects, children, width, height, force = false }) => {
  const cfg = useVideoConfig();
  if (!force) return <>{children}</>;
  return <HtmlInCanvas width={width ?? cfg.width} height={height ?? cfg.height} effects={effects}>{children}</HtmlInCanvas>;
};
