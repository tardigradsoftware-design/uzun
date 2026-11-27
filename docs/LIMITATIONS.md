# Known limitations (as of setup)

- **No GPU.** Rendering is CPU-only (Chromium headless shell; WebGL through ANGLE/SwiftShader). 1080p30 runs at ≈6 fps, about 5× slower than realtime. 4K and 60 fps take proportionally longer. Quality is never reduced automatically; long renders just take longer.
- **Remotion licence.** Free for individuals and companies with ≤3 employees. Larger companies need a Remotion company licence for commercial use.
- **Remotion Effects GPU shader pack** (`@remotion/effects` via `<HtmlInCanvas>`): in this CPU-only headless Chromium the feature probe reports *supported*, but rendered frames come out blank white (tested with the `FxProbe` composition). `ShaderFX` is therefore a pass-through unless `force` is set. Equivalent CSS/SVG/canvas effects (grain, glow, light rays, chromatic split, vignette, bokeh, flash, temporal motion blur, WebGL light leaks) are used instead and render reliably. Re-test on a GPU machine with `npx tsx scripts/lab-stills.ts FxProbe 10`.
- **Network allowlist.** Only npm, PyPI, GitHub, Hugging Face (models), prompt-motion.com, Openverse and Wikimedia are reachable. Unsplash, Pexels, Pixabay, LottieFiles and Google Fonts are not. Asset research uses Openverse and Wikimedia; everything else is original procedural graphics.
- **Whisper** runs on CPU (large-v3-turbo ≈ realtime). If the script differs strongly from the audio (<50 % word match), the aligner falls back to pause-mapped proportional timing and warns.
- **Planner** produces a semantic *draft*. Visual quality depends on the creative pass, which the director performs per video.
- **Voice** is never generated or altered. espeak-ng is installed only to synthesise test fixtures.
- **Container is ephemeral.** `tools/` (whisper build and models, ~1.8 GB) and `node_modules` are git-ignored; `bash scripts/setup.sh` rebuilds them in a fresh session.
