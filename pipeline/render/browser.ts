/** Chromium selection + flags for this cloud environment (no GPU; headless shell preinstalled). */
import { existsSync } from 'node:fs';
import type { ChromiumOptions } from '@remotion/renderer';

export function browserExecutable(): string | null {
  const c = [process.env.REMOTION_BROWSER_EXECUTABLE, '/opt/pw-browsers/chromium_headless_shell', '/opt/pw-browsers/chromium'].filter(Boolean) as string[];
  return c.find((p) => existsSync(p)) ?? null; // null → Remotion downloads its own (needs network)
}

/** angle = ANGLE over SwiftShader on CPU: WebGL (three.js, light leaks) works without a GPU. */
export const chromiumOptions: ChromiumOptions = {
  gl: (process.env.REMOTION_GL as ChromiumOptions['gl']) ?? 'angle',
  enableMultiProcessOnLinux: true,
};
