/**
 * Portal / app skins for SIMULATED interfaces. These are illustrative re-creations (brand-neutral
 * shapes, the service NAME as text, no copied logos/assets). Every simulated screen carries a
 * "Temsilî arayüz" badge unless the storyboard marks it as verified against an official source.
 */
export type Skin = { key: string; name: string; header: string; headerInk: string; accent: string; surface: string; ink: string; muted: string; line: string; host: string; logoMark: 'shield' | 'bank' | 'umbrella' | 'scale' | 'signal' | 'cross' | 'building' };

export const SKINS: Record<string, Skin> = {
  edevlet: { key: 'edevlet', name: 'e-Devlet Kapısı', header: '#C8102E', headerInk: '#FFFFFF', accent: '#C8102E', surface: '#F5F6F8', ink: '#1D2330', muted: '#667085', line: '#E3E6EB', host: 'turkiye.gov.tr', logoMark: 'shield' },
  bank: { key: 'bank', name: 'Mobil Bankacılık', header: '#0B3B8C', headerInk: '#FFFFFF', accent: '#1F5FD6', surface: '#F4F7FC', ink: '#0E1B33', muted: '#5D6B85', line: '#DDE5F2', host: 'banka.com.tr', logoMark: 'bank' },
  insurer: { key: 'insurer', name: 'Sigorta Uygulaması', header: '#0F6E6E', headerInk: '#FFFFFF', accent: '#12867F', surface: '#F2F8F7', ink: '#10231F', muted: '#5B6E69', line: '#D8E7E4', host: 'sigorta.com.tr', logoMark: 'umbrella' },
  bddk: { key: 'bddk', name: 'BDDK e-Şikâyet', header: '#123A6B', headerInk: '#FFFFFF', accent: '#1F5FA8', surface: '#F4F6FA', ink: '#14213D', muted: '#5C6479', line: '#DEE3EC', host: 'bddk.org.tr', logoMark: 'building' },
  tahkim: { key: 'tahkim', name: 'Sigorta Tahkim Komisyonu', header: '#4A2C6F', headerInk: '#FFFFFF', accent: '#6B4FA0', surface: '#F6F4FA', ink: '#1E1730', muted: '#6A6280', line: '#E4DEEE', host: 'sigortatahkim.org', logoMark: 'scale' },
  operator: { key: 'operator', name: 'Operatör Uygulaması', header: '#1D1D1F', headerInk: '#FFFFFF', accent: '#F5A623', surface: '#F6F6F7', ink: '#1D1D1F', muted: '#6B6B70', line: '#E5E5E8', host: 'operator.com.tr', logoMark: 'signal' },
  health: { key: 'health', name: 'Sağlık Portalı', header: '#0E7C66', headerInk: '#FFFFFF', accent: '#12A182', surface: '#F2F8F6', ink: '#102722', muted: '#5A6E68', line: '#D7E8E3', host: 'saglik.gov.tr', logoMark: 'cross' },
  generic: { key: 'generic', name: 'Resmî Portal', header: '#14213D', headerInk: '#FFFFFF', accent: '#B4232C', surface: '#F6F7F9', ink: '#14213D', muted: '#5C6479', line: '#E1E4EA', host: 'portal.gov.tr', logoMark: 'building' },
};
export const skin = (k?: string) => SKINS[k ?? 'generic'] ?? SKINS.generic;
