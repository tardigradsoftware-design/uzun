/** Probe: are Remotion GPU shader effects (HTML-in-Canvas) available in this renderer? Prints the result on screen. */
import React from 'react';
import { AbsoluteFill, isHtmlInCanvasSupported } from 'remotion';
import { glow } from '@remotion/effects/glow';
import { ShaderFX } from '../motion/effects/ShaderFX';

export const FxProbe: React.FC = () => {
  let supported = false;
  try { supported = isHtmlInCanvasSupported(); } catch { supported = false; }
  return (
    <AbsoluteFill style={{ background: '#0B0D14', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 80, fontFamily: 'sans-serif' }}>
      <ShaderFX force effects={[glow({ radius: 30, intensity: 1.5, color: '#E8B84B' })]}>
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}><div>SHADER FX</div></AbsoluteFill>
      </ShaderFX>
      <div style={{ position: 'absolute', bottom: 80, fontSize: 40, color: supported ? '#34D399' : '#F87171' }} id="fx-status">{supported ? 'HTML-in-Canvas: supported' : 'HTML-in-Canvas: NOT supported (fallback active)'}</div>
    </AbsoluteFill>
  );
};
