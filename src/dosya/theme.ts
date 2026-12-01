/** "Vaka Dosyası" görsel dili: krem kâğıt, siyah editoryal yazı, tek kırmızı vurgu, fosforlu kalem. */
export const P = {
  paper: '#F2EDE2',
  paper2: '#E8E0CF',
  card: '#FBF8F1',
  ink: '#16130F',
  ink2: '#3B352C',
  muted: '#7A715F',
  rule: '#CFC5B0',
  red: '#C1121F',
  green: '#1E6B47',
  marker: 'rgba(246, 207, 72, 0.62)',
  shadow: '0 1px 0 rgba(22,19,15,0.06), 0 18px 40px -18px rgba(22,19,15,0.35)',
} as const;

export const FONT = {
  display: "'Archivo Variable', 'Inter Variable', sans-serif",
  serif: "'Instrument Serif', Georgia, serif",
  mono: "'IBM Plex Mono', 'JetBrains Mono Variable', monospace",
  ui: "'IBM Plex Sans Variable', 'Inter Variable', sans-serif",
} as const;

/** Ekran simülasyonlarında kullanılan kurum arayüzleri (yalnızca genel görünüm; logo/marka öğesi yok). */
export type PortalKey = 'edevlet' | 'enabiz' | 'uyap' | 'tapu' | 'iys' | 'banka' | 'sigorta' | 'genel';
export const PORTALS: Record<PortalKey, { name: string; url: string; color: string }> = {
  edevlet: { name: 'e-Devlet Kapısı', url: 'www.turkiye.gov.tr', color: '#C8102E' },
  enabiz: { name: 'e-Nabız', url: 'enabiz.gov.tr', color: '#0E7C86' },
  uyap: { name: 'UYAP Vatandaş Portalı', url: 'vatandas.uyap.gov.tr', color: '#1F3A93' },
  tapu: { name: 'Web Tapu', url: 'webtapu.tkgm.gov.tr', color: '#8A5A12' },
  iys: { name: 'İleti Yönetim Sistemi', url: 'vatandas.iys.org.tr', color: '#2F6FDB' },
  banka: { name: 'Mobil Bankacılık', url: 'internet şubesi', color: '#24324A' },
  sigorta: { name: 'Sigorta Şirketi Portalı', url: 'online işlemler', color: '#4B3B8F' },
  genel: { name: 'Online İşlemler', url: 'başvuru ekranı', color: '#3B352C' },
};
