/** Device frames for UI simulations: a light, premium browser window and a generic smartphone. */
import React from 'react';
import { alpha } from '../../design/palettes';
import type { Skin } from './skins';

export const BrowserFrame: React.FC<{ width: number; height: number; url: string; skin: Skin; children: React.ReactNode; tabTitle?: string; badge?: string | null }> = ({ width, height, url, skin, children, tabTitle, badge = 'Temsilî arayüz' }) => {
  const bar = Math.round(height * 0.075);
  return (
    <div style={{ position: 'relative', width, height, borderRadius: Math.round(width * 0.012), background: '#FFFFFF', overflow: 'hidden', boxShadow: `0 ${width * 0.02}px ${width * 0.06}px ${alpha('#0B1530', 0.18)}, 0 0 0 1px ${alpha('#0B1530', 0.08)}` }}>
      <div style={{ height: bar, background: '#EEF0F3', display: 'flex', alignItems: 'center', gap: bar * 0.35, padding: `0 ${bar * 0.4}px`, borderBottom: '1px solid #E1E4E8' }}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <span key={c} style={{ width: bar * 0.26, height: bar * 0.26, borderRadius: '50%', background: c }} />)}
        <div style={{ marginLeft: bar * 0.3, height: bar * 0.62, flex: 1, maxWidth: width * 0.62, borderRadius: bar, background: '#FFFFFF', border: '1px solid #DCDFE4', display: 'flex', alignItems: 'center', gap: bar * 0.2, padding: `0 ${bar * 0.35}px`, fontFamily: 'Inter Variable, sans-serif', fontSize: bar * 0.3, color: '#3A4150' }}>
          <svg width={bar * 0.28} height={bar * 0.28} viewBox="0 0 24 24" fill="none" stroke="#1E8A5A" strokeWidth="2.4"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
          <span style={{ color: '#9AA1AD' }}>https://</span><span>{url}</span>
        </div>
        {tabTitle && <span style={{ fontFamily: 'Inter Variable, sans-serif', fontSize: bar * 0.28, color: '#6B7280', marginLeft: 'auto' }}>{tabTitle}</span>}
      </div>
      <div style={{ position: 'absolute', top: bar, left: 0, right: 0, bottom: 0, background: skin.surface }}>{children}</div>
      {badge && <IllustrativeBadge size={bar * 0.26} style={{ position: 'absolute', right: bar * 0.4, bottom: bar * 0.35 }} text={badge} />}
    </div>
  );
};

export const PhoneFrame: React.FC<{ width: number; skin: Skin; children: React.ReactNode; time?: string; badge?: string | null }> = ({ width, skin, children, time = '09:41', badge = 'Temsilî arayüz' }) => {
  const h = width * 2.1;
  const r = width * 0.14;
  const bezel = width * 0.035;
  return (
    <div style={{ position: 'relative', width, height: h, borderRadius: r, background: '#0F1115', padding: bezel, boxShadow: `0 ${width * 0.06}px ${width * 0.16}px ${alpha('#0B1530', 0.28)}, inset 0 0 0 ${width * 0.006}px #2A2E36` }}>
      <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: r - bezel, overflow: 'hidden', background: skin.surface }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: width * 0.11, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `0 ${width * 0.08}px`, fontFamily: 'Inter Variable, sans-serif', fontWeight: 600, fontSize: width * 0.04, color: skin.headerInk, background: skin.header, zIndex: 3 }}>
          <span>{time}</span>
          <span style={{ width: width * 0.28, height: width * 0.07, borderRadius: 99, background: '#0F1115' }} />
          <span style={{ letterSpacing: 1 }}>▮▮▮ ◔</span>
        </div>
        <div style={{ position: 'absolute', top: width * 0.11, left: 0, right: 0, bottom: 0 }}>{children}</div>
        <div style={{ position: 'absolute', bottom: width * 0.025, left: '50%', width: width * 0.34, height: width * 0.012, borderRadius: 99, transform: 'translateX(-50%)', background: alpha('#000', 0.35), zIndex: 4 }} />
        {badge && <IllustrativeBadge size={width * 0.03} style={{ position: 'absolute', right: width * 0.05, bottom: width * 0.06, zIndex: 5 }} text={badge} />}
      </div>
    </div>
  );
};

export const IllustrativeBadge: React.FC<{ size: number; text: string; style?: React.CSSProperties }> = ({ size, text, style }) => (
  <div style={{ fontFamily: 'JetBrains Mono Variable, monospace', fontSize: size, letterSpacing: '0.08em', color: '#6B7280', background: alpha('#FFFFFF', 0.85), border: '1px solid #E1E4E8', borderRadius: 99, padding: `${size * 0.3}px ${size * 0.8}px`, textTransform: 'uppercase', ...style }}>{text}</div>
);
