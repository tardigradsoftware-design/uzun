/** Storyboard zaman ifadeleri: "kelime grubu" | ["kelime grubu", +tik] | sayı (sahne başından tik). */
import { useScene } from '../sync/scene';
export type At = string | [string, number] | number;
export function useAt() {
  const sc = useScene();
  const T = (x: At | undefined, fb = 0): number => (x === undefined ? fb : typeof x === 'number' ? x : typeof x === 'string' ? sc.at(x) : sc.at(x[0]) + x[1]);
  return { ...sc, T };
}
