/**
 * Color systems. Each palette is a semantic token set, not a bag of colors:
 * bg / surface / ink / muted / accent / accent2 / highlight / positive / negative / grid.
 * Rule of thumb borrowed from studio practice: ONE dominant accent per film; accent2 is rare.
 */
export type Palette = {
  name: string;
  mode: 'dark' | 'light';
  bg: string; bg2: string; surface: string; surface2: string;
  ink: string; muted: string; faint: string;
  accent: string; accent2: string; highlight: string;
  positive: string; negative: string; grid: string;
  /** chart series (categorical, ordered, ≥5) */
  series: string[];
};

export const PALETTES = {
  midnightGold: {
    name: 'midnightGold', mode: 'dark',
    bg: '#0B0D14', bg2: '#121624', surface: '#161B2B', surface2: '#1E2438',
    ink: '#F3F1EA', muted: '#9AA1B9', faint: '#3A4157',
    accent: '#E8B84B', accent2: '#5B8CFF', highlight: '#F5D07A',
    positive: '#34D399', negative: '#F87171', grid: 'rgba(243,241,234,0.08)',
    series: ['#E8B84B', '#5B8CFF', '#34D399', '#F27A54', '#B48CF2', '#59C3D9'],
  },
  editorialPaper: {
    name: 'editorialPaper', mode: 'light',
    bg: '#F4EFE6', bg2: '#ECE5D8', surface: '#FFFFFF', surface2: '#E6DECF',
    ink: '#141414', muted: '#6B655C', faint: '#CFC6B6',
    accent: '#D2381E', accent2: '#1F4E79', highlight: '#F2C14E',
    positive: '#2E7D4F', negative: '#B3261E', grid: 'rgba(20,20,20,0.08)',
    series: ['#D2381E', '#1F4E79', '#2E7D4F', '#C98B1D', '#6C4F8C', '#2F8F9D'],
  },
  monoSwiss: {
    name: 'monoSwiss', mode: 'light',
    bg: '#F5F5F2', bg2: '#EAEAE6', surface: '#FFFFFF', surface2: '#DCDCD6',
    ink: '#0A0A0A', muted: '#6E6E6A', faint: '#C9C9C3',
    accent: '#FF3B1F', accent2: '#0A0A0A', highlight: '#FF3B1F',
    positive: '#118A4E', negative: '#FF3B1F', grid: 'rgba(10,10,10,0.07)',
    series: ['#0A0A0A', '#FF3B1F', '#6E6E6A', '#B5B5AF', '#2F5BEA', '#118A4E'],
  },
  documentarySlate: {
    name: 'documentarySlate', mode: 'dark',
    bg: '#101214', bg2: '#171A1D', surface: '#1D2125', surface2: '#262B30',
    ink: '#ECE8E1', muted: '#9C978E', faint: '#3B3F44',
    accent: '#D9A55B', accent2: '#7FA7A3', highlight: '#F0D29A',
    positive: '#8DBF8B', negative: '#D9735B', grid: 'rgba(236,232,225,0.07)',
    series: ['#D9A55B', '#7FA7A3', '#C47B5A', '#9AA36E', '#8C8FBF', '#BFA58C'],
  },
  techNoir: {
    name: 'techNoir', mode: 'dark',
    bg: '#05070A', bg2: '#0A0F14', surface: '#0E151C', surface2: '#142029',
    ink: '#E6F1F5', muted: '#7D93A0', faint: '#22323D',
    accent: '#38E1C6', accent2: '#4D7CFF', highlight: '#B8FFF1',
    positive: '#38E1C6', negative: '#FF5C7A', grid: 'rgba(56,225,198,0.09)',
    series: ['#38E1C6', '#4D7CFF', '#FFB547', '#FF5C7A', '#A78BFA', '#7DD3FC'],
  },
  dramaticCrimson: {
    name: 'dramaticCrimson', mode: 'dark',
    bg: '#070606', bg2: '#120C0B', surface: '#1A1211', surface2: '#251816',
    ink: '#F6EEE9', muted: '#A1918B', faint: '#3D2C29',
    accent: '#E0301E', accent2: '#F2A541', highlight: '#FF6A4D',
    positive: '#C9B37E', negative: '#E0301E', grid: 'rgba(246,238,233,0.06)',
    series: ['#E0301E', '#F2A541', '#F6EEE9', '#8C6A64', '#C9B37E', '#6B3A33'],
  },
  premiumIce: {
    name: 'premiumIce', mode: 'light',
    bg: '#FBFCFE', bg2: '#EEF3FA', surface: '#FFFFFF', surface2: '#E6EEF8',
    ink: '#0F1B33', muted: '#5D6B85', faint: '#CBD6E6',
    accent: '#2F6BFF', accent2: '#3CC8F0', highlight: '#4ED6A0',
    positive: '#1FAE7A', negative: '#E5484D', grid: 'rgba(15,27,51,0.06)',
    series: ['#2F6BFF', '#3CC8F0', '#4ED6A0', '#FFB224', '#8E6CF0', '#E5484D'],
  },
  abstractAcid: {
    name: 'abstractAcid', mode: 'dark',
    bg: '#0A0A0A', bg2: '#121212', surface: '#171717', surface2: '#202020',
    ink: '#F5F5F5', muted: '#8A8A8A', faint: '#2A2A2A',
    accent: '#B8FF00', accent2: '#FF2BD6', highlight: '#B8FF00',
    positive: '#B8FF00', negative: '#FF2BD6', grid: 'rgba(245,245,245,0.06)',
    series: ['#B8FF00', '#FF2BD6', '#F5F5F5', '#5CE1FF', '#FFB800', '#8A8A8A'],
  },
  illustrativeWarm: {
    name: 'illustrativeWarm', mode: 'light',
    bg: '#FFF6EA', bg2: '#FBE9D2', surface: '#FFFFFF', surface2: '#F6DDBE',
    ink: '#2B2118', muted: '#7C6A58', faint: '#E8D3B8',
    accent: '#F26B3A', accent2: '#2C8C83', highlight: '#FFC145',
    positive: '#3E9B5F', negative: '#D64545', grid: 'rgba(43,33,24,0.07)',
    series: ['#F26B3A', '#2C8C83', '#FFC145', '#7A5CCB', '#3E9B5F', '#E86A92'],
  },
  forestCalm: {
    name: 'forestCalm', mode: 'dark',
    bg: '#0E1A15', bg2: '#13231C', surface: '#182C23', surface2: '#1F382D',
    ink: '#F4E9D5', muted: '#A8B5A3', faint: '#2C4438',
    accent: '#F2B544', accent2: '#7FC8A9', highlight: '#FFD98A',
    positive: '#7FC8A9', negative: '#E3735E', grid: 'rgba(244,233,213,0.07)',
    series: ['#F2B544', '#7FC8A9', '#E3735E', '#A3B8F0', '#D9C8A0', '#5E9E80'],
  },
} satisfies Record<string, Palette>;

export type PaletteName = keyof typeof PALETTES;

/** Alpha helper for hex colors. */
export function alpha(hex: string, a: number): string {
  if (hex.startsWith('rgba') || hex.startsWith('rgb')) return hex;
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

/** Relative luminance & WCAG contrast — used by QC and auto text color. */
export function luminance(hex: string): number {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
export const contrast = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
