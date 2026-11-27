# Known limitations (as of setup)

- **No GPU.** Rendering is CPU-only (Chromium headless shell; WebGL through ANGLE/SwiftShader). 1080p30 runs at ≈6 fps, about 5× slower than realtime. 4K and 60 fps take proportionally longer. Quality is never reduced automatically; long renders just take longer.
- **Remotion licence.** Free for individuals and companies with ≤3 employees. Larger companies need a Remotion company licence for commercial use.
- **Remotion Effects shader pack** (`ShaderFX`) needs Chrome's HTML-in-Canvas feature. If the renderer reports it unsupported, effects are skipped (content still renders). CSS/SVG/canvas equivalents (grain, glow, light rays, chromatic split, motion blur) are used by default.
- **Network allowlist.** Only npm, PyPI, GitHub, Hugging Face (models), prompt-motion.com, Openverse and Wikimedia are reachable. Unsplash, Pexels, Pixabay, LottieFiles and Google Fonts are not. Asset research uses Openverse and Wikimedia; everything else is original procedural graphics.
- **Whisper** runs on CPU (large-v3-turbo ≈ realtime). If the script differs strongly from the audio (<50 % word match), the aligner falls back to pause-mapped proportional timing and warns.
- **Planner** produces a semantic *draft*. Visual quality depends on the creative pass, which the director performs per video.
- **Voice** is never generated or altered. espeak-ng is installed only to synthesise test fixtures.
- **Container is ephemeral.** `tools/` (whisper build and models, ~1.8 GB) and `node_modules` are git-ignored; `bash scripts/setup.sh` rebuilds them in a fresh session.
