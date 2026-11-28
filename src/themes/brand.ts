/**
 * Marka kimliği (üretim belgesi §4): açık tema öncelikli, kurumsal, güvenilir, premium.
 * Palet bir başlangıç rehberidir; kurum arayüzleri kendi renklerini taşıyabilir.
 */
export const C = {
  bg: '#F8FAFC', white: '#FFFFFF', line: '#E2E8F0', line2: '#CBD5E1', ink: '#0F172A', ink2: '#1E293B', muted: '#475569', faint: '#94A3B8',
  blue: '#2563EB', blueSoft: '#DBEAFE', blueInk: '#1D4ED8',
  green: '#16A34A', greenSoft: '#DCFCE7', red: '#DC2626', redSoft: '#FEE2E2', amber: '#D97706', amberSoft: '#FEF3C7',
  highlight: 'rgba(250, 204, 21, 0.45)',
} as const;

export const F = {
  ui: "'Inter Variable', system-ui, sans-serif",
  head: "'Manrope Variable', 'Inter Variable', sans-serif",
  doc: "'IBM Plex Sans Variable', 'Inter Variable', sans-serif",
  sub: "'Source Sans 3 Variable', 'Inter Variable', sans-serif",
  display: "'Archivo Variable', 'Manrope Variable', sans-serif",
  serif: "'Instrument Serif', Georgia, serif",
  mono: "'JetBrains Mono Variable', ui-monospace, monospace",
} as const;
export const FONT_FAMILIES = ['Inter Variable', 'Manrope Variable', 'IBM Plex Sans Variable', 'Source Sans 3 Variable', 'JetBrains Mono Variable', 'IBM Plex Mono'];

export const R = { sm: 10, md: 16, lg: 24, xl: 32 } as const;
export const SHADOW = {
  card: '0 1px 2px rgba(15,23,42,0.06), 0 8px 24px rgba(15,23,42,0.08)',
  float: '0 2px 6px rgba(15,23,42,0.08), 0 24px 60px rgba(15,23,42,0.14)',
  focus: '0 0 0 4px rgba(37,99,235,0.18)',
} as const;

export const alpha = (hex: string, a: number) => {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
};

/** Typographic scale for 1920×1080 (renders scale up to 4K via Remotion `scale`). */
export const T = {
  display: { fontFamily: F.head, fontWeight: 800, fontSize: 92, lineHeight: 1.04, letterSpacing: '-0.03em', color: C.ink },
  h1: { fontFamily: F.head, fontWeight: 800, fontSize: 64, lineHeight: 1.08, letterSpacing: '-0.025em', color: C.ink },
  h2: { fontFamily: F.head, fontWeight: 700, fontSize: 44, lineHeight: 1.15, letterSpacing: '-0.02em', color: C.ink },
  h3: { fontFamily: F.head, fontWeight: 700, fontSize: 32, lineHeight: 1.2, letterSpacing: '-0.01em', color: C.ink },
  body: { fontFamily: F.ui, fontWeight: 450, fontSize: 28, lineHeight: 1.45, color: C.muted },
  label: { fontFamily: F.ui, fontWeight: 600, fontSize: 20, letterSpacing: '0.06em', textTransform: 'uppercase' as const, color: C.muted },
  mono: { fontFamily: F.mono, fontWeight: 500, fontSize: 24, color: C.ink },
} as const;
