/**
 * Remotion CLI / Studio configuration.
 * Programmatic renders (pipeline/render) use pipeline/render/browser.ts for the same settings.
 */
import { Config } from '@remotion/cli/config';
import { existsSync } from 'node:fs';

const candidates = [
  process.env.REMOTION_BROWSER_EXECUTABLE,
  '/opt/pw-browsers/chromium_headless_shell',
  '/opt/pw-browsers/chromium',
].filter(Boolean) as string[];
const browser = candidates.find((p) => existsSync(p));
if (browser) Config.setBrowserExecutable(browser);

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(95);
Config.setPixelFormat('yuv420p');
Config.setCodec('h264');
Config.setCrf(16);
Config.setChromiumOpenGlRenderer('angle');
Config.setConcurrency(Number(process.env.RENDER_CONCURRENCY ?? 4));
Config.setOverwriteOutput(true);
Config.setEntryPoint('src/index.ts');
Config.setPublicDir('public');
