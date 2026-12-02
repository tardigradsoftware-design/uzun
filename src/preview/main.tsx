/** Kısa video canlı önizleme (Remotion Player): render almadan tarayıcıda/telefonda izleme. scripts/preview.ts ile derlenir. */
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Player } from '@remotion/player';
import { SHORTS } from './list.generated';

const App: React.FC = () => {
  const ids = SHORTS.map((s) => s.id);
  const initial = (typeof location !== 'undefined' && location.hash.slice(1)) || ids[ids.length - 1];
  const [id, setId] = useState(ids.includes(initial) ? initial : ids[ids.length - 1]);
  const v = SHORTS.find((s) => s.id === id)!;
  return (
    <div style={{ maxWidth: 520, margin: '0 auto', padding: 12, fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 10 }}>
        <b style={{ fontSize: 16 }}>Hukuk Notu · Önizleme</b>
        <select value={id} onChange={(e) => { setId(e.target.value); try { location.hash = e.target.value; } catch { /* yok */ } }} style={{ marginLeft: 'auto', fontSize: 16, padding: '8px 10px', minHeight: 44 }}>
          {ids.map((x) => <option key={x} value={x}>{x}</option>)}
        </select>
      </div>
      <Player key={id} component={v.Component} durationInFrames={Math.ceil(v.durationSec * 30)} fps={30} compositionWidth={1080} compositionHeight={1920} inputProps={{ fps: 30 }}
        numberOfSharedAudioTags={24} acknowledgeRemotionLicense controls clickToPlay doubleClickToFullscreen allowFullscreen showVolumeControls loop={false}
        style={{ width: '100%', aspectRatio: '9 / 16', borderRadius: 12, overflow: 'hidden', boxShadow: '0 8px 30px rgba(0,0,0,0.15)' }} />
      <p style={{ fontSize: 13, color: '#667' }}>Oynat'a bas. Final kalite için render GitHub'da alınır; içerik ve zamanlama aynıdır.</p>
    </div>
  );
};
createRoot(document.getElementById('root')!).render(<App />);
