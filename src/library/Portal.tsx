/** Kurum portal kabukları (temsili): e-Devlet ve diğer kurumlar; marka rengi + metin adı (logo kopyalanmaz). */
import React from 'react';
import { BrowserSimulation, GovernmentPortalSimulation } from '../components/Interface';
import { SPRING, useTick } from '../animations/motion';
import { fadeIn, sp } from './ui';

export type PortalSpec = { name: string; brand?: string; url?: string; breadcrumb?: string };
export const PORTALS: Record<string, PortalSpec> = {
  edevlet: { name: 'e-Devlet Kapısı', brand: '#C8102E', url: 'www.turkiye.gov.tr' },
  uyap: { name: 'UYAP Vatandaş', brand: '#7F1D1D', url: 'vatandas.uyap.gov.tr' },
  enabiz: { name: 'e-Nabız', brand: '#0E7490', url: 'enabiz.gov.tr' },
  tapu: { name: 'Web Tapu', brand: '#1E3A8A', url: 'webtapu.tkgm.gov.tr' },
  iys: { name: 'İleti Yönetim Sistemi', brand: '#0F766E', url: 'vatandas.iys.org.tr' },
  tuketici: { name: 'Tüketici Bilgi Sistemi', brand: '#B45309', url: 'tuketici.ticaret.gov.tr' },
  btk: { name: 'BTK', brand: '#1D4ED8', url: 'www.btk.gov.tr' },
  shgm: { name: 'Sivil Havacılık · Yolcu Hakları', brand: '#0C4A6E', url: 'web.shgm.gov.tr' },
  banka: { name: 'İnternet Şubesi', brand: '#1E40AF', url: 'internetsube.ornekbank.com.tr' },
  sigorta: { name: 'Sigorta Bilgi ve Gözetim Merkezi', brand: '#155E75', url: 'www.sbm.org.tr' },
};
export const portal = (k: string | PortalSpec) => (typeof k === 'string' ? PORTALS[k] ?? { name: k } : k);

/** Centered browser + portal shell; children are portal content (coords relative to content area). */
export const PortalStage: React.FC<{ p: string | PortalSpec; breadcrumb?: string; width?: number; height?: number; y?: number; children: React.ReactNode }> = ({ p, breadcrumb, width = 1600, height = 780, y = 130, children }) => {
  const s = portal(p); const t = useTick(); const k = sp(t, -20, SPRING.soft);
  return (
    <div style={{ position: 'absolute', left: (1920 - width) / 2, top: y, opacity: fadeIn(t, -20, 6), transform: `translateY(${(1 - k) * 40}px)` }}>
      <BrowserSimulation width={width} height={height} url={s.url ?? 'www.turkiye.gov.tr'}>
        <GovernmentPortalSimulation name={s.name} brand={s.brand} breadcrumb={breadcrumb ?? s.breadcrumb} user="A*** S****">{children}</GovernmentPortalSimulation>
      </BrowserSimulation>
    </div>
  );
};
