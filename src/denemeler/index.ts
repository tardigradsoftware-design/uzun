/** Stil denemeleri (VID_001 ilk sahneleri): kompozisyon id → bileşen. */
import { Izgara } from './izgara';
import { Kolaj } from './kolaj';
import { Tahta } from './tahta';
import { Telefon } from './telefon';
export { DENEME_SEC } from './frame';
export const DENEMELER = { kolaj: Kolaj, izgara: Izgara, telefon: Telefon, tahta: Tahta } as const;
