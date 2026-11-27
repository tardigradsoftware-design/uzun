# Reference library: tools evaluated

| Tool | Version | License | Decision | Why |
|---|---|---|---|---|
| Remotion (+ cli, renderer, bundler, transitions, shapes, paths, noise, three, captions, media, media-utils, motion-blur, layout-utils, fonts, lottie, rive, light-leaks, player, zod-types, install-whisper-cpp) | 4.0.547 | Remotion License: free for individuals and companies with ≤3 employees, otherwise a paid company license | **Core** | Deterministic React video, parallel SSR, audio muxing |
| @remotion/effects (GPU shader effects) | 4.0.547 | Remotion License | Installed; `ShaderFX` wrapper is pass-through by default | Renders blank frames on the CPU headless shell (FxProbe test); usable with `force` on GPU machines |
| React | 19.3 | MIT | Core | |
| TypeScript | 5.x | Apache-2.0 | Core | |
| three.js / @react-three/fiber / drei | 0.187 / 9 / 10 | MIT | Integrated | 3D scenes; WebGL via ANGLE/SwiftShader on CPU works |
| d3 (scale, shape, geo) | 7.9 | ISC | Integrated | Charts, maps |
| world-atlas / topojson-client | 2.x / 3.x | ISC (Natural Earth data: public domain) | Integrated | World map |
| flubber | 0.4 | MIT | Integrated | Shape morphing with mismatched point counts |
| lucide / lucide-react | latest | ISC | Integrated | 1,600+ consistent stroke icons, drawn on stroke by stroke |
| opentype.js | 1.x | MIT | Integrated | Glyph outlines → extruded 3D text (Turkish safe) |
| GSAP | 3.15 | GSAP Standard "no charge" license | Installed, not default | Allowed only via a paused, seeked timeline |
| lottie-web / @remotion/lottie | 5.13 | MIT | Installed | For licensed Lottie files when a project supplies them |
| @remotion/rive | 4.0.547 | Remotion License | Installed | For licensed .riv files |
| Fontsource fonts (Inter, Inter Tight, Manrope, Sora, Space Grotesk, Syne, Unbounded, Oswald, Fraunces, Playfair Display, Cormorant Garamond, JetBrains Mono, IBM Plex Mono, Archivo Black, Bebas Neue, Instrument Serif, DM Serif Display) | 5.x | SIL OFL 1.1 | Integrated | latin + latin-ext subsets give full Turkish coverage |
| whisper.cpp | v1.9.6 | MIT | Integrated (built from source) | CPU ASR, word timestamps (DTW) |
| Whisper models ggml large-v3-turbo / base | | MIT (OpenAI weights) | Downloaded | Turkish-capable |
| FFmpeg | 6.1.1 | LGPL/GPL | System | Probe, decode, loudness, QC, contact sheets |
| espeak-ng | system | GPL-3.0 | Test fixture only | Synthetic voice for self-tests, never production narration |
| vitest / tsx | latest | MIT | Dev | Tests, TS scripts |
| PixiJS 8 | | MIT | Evaluated, not integrated | Redundant with canvas + three.js |
| Motion (framer-motion) | | MIT | Not used for rendering | Runtime-timed, non-deterministic in SSR |

## Asset sources (license-gated by `pipeline/assets/registry.ts`)
- **Openverse API** (`api.openverse.org`): CC and public-domain aggregator with license metadata. Searches use `license_type=commercial`.
- **Wikimedia Commons API** (`commons.wikimedia.org`, `upload.wikimedia.org`): `extmetadata` licence and author fields.
- Accepted licences: CC0, public domain, CC-BY (with attribution), CC-BY-SA (with attribution and share-alike note), Unsplash, Pexels, Pixabay, Mixkit, OFL, MIT, ISC, Apache-2.0.
- Rejected licences: NC, ND, editorial-only, unknown.
- Default policy: **original procedural graphics first**. External assets are used only when a real photograph or document adds meaning.

## Additional evaluations (legal education upgrade)
| Tool | License | Decision | Why |
|---|---|---|---|
| Theatre.js | Apache-2.0 (core) | Not integrated | Studio-style keyframe authoring; our cue-anchored director + closed-form springs already give deterministic timing without a second runtime |
| Anime.js 4 | MIT | Not integrated | Runtime-timed; deterministic use would need manual seeking per frame — duplicates `core/` |
| Framer Motion / Motion | MIT | Not for rendered frames | Time-driven at runtime, non-deterministic under parallel SSR |
| ExcelJS | MIT | Integrated | Reads `uzun_tts.xlsx` / scenario sheets (dataset import) |
| Official sources (turkiye.gov.tr service pages) | public info | Used for verification | Service names in walkthroughs come from official pages, recorded in `data/interfaces/verified.json` |
