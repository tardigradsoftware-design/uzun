/**
 * Hız eğrisi: giriş hook'u 1.3x, sonrası 1.1x (ton korunur, ffmpeg atempo).
 * Seslendirme dosyası pipeline'da (cli prepare) bu eğriyle hızlandırılır; kelime zamanları burada aynı eğriyle dönüştürülür.
 */
import { findPhrase, type Alignment } from './timeline';

export type SpeedPlan = { hookEnd: string; hook: number; body: number };

/** cut (seconds, original timeline) = midpoint of the pause after the hook's last word */
export function hookCut(al: Alignment, plan: SpeedPlan): number {
  const parts = plan.hookEnd.split(/\s+/).filter(Boolean).length;
  const i = findPhrase(al.words, plan.hookEnd);
  if (i < 0) throw new Error(`hookEnd bulunamadı: "${plan.hookEnd}"`);
  const last = i + parts - 1;
  const next = al.words[last + 1];
  return next ? (al.words[last].end + next.start) / 2 : al.durationSec;
}

export function speedMap(al: Alignment, plan: SpeedPlan) {
  const cut = hookCut(al, plan);
  const map = (t: number) => (t <= cut ? t / plan.hook : cut / plan.hook + (t - cut) / plan.body);
  return { cut, map };
}

export function applySpeed(al: Alignment, plan?: SpeedPlan): Alignment {
  if (!plan) return al;
  const { map } = speedMap(al, plan);
  return { ...al, durationSec: map(al.durationSec), words: al.words.map((w) => ({ ...w, start: map(w.start), end: map(w.end), pauseAfter: w.pauseAfter !== undefined ? w.pauseAfter : undefined })) };
}
