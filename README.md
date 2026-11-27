# uzun: autonomous code-based video production engine

A modular Remotion + TypeScript system that turns **a narration script + its real voice recording** into a professionally designed motion-graphics video. Scene planning, kinetic typography, infographics, transitions, camera, effects, captions, rendering and QC are all automated and directed in code.

```
script + voice ─▶ audio analysis ─▶ Whisper word alignment ─▶ semantic scene planner ─▶ storyboard.json
                                                                       │ (creative pass)
                       QC report ◀── MP4 (1080p/9:16/4K, 24–60 fps) ◀── Remotion render ◀┘
```

## Quick start
```bash
bash scripts/setup.sh                 # once per fresh container
npm run vid -- doctor                 # environment check
npm run studio                        # Remotion Studio: Storyboard demo, MotionLab, MotionLabVertical
npm test && npm run typecheck
```
Produce a video: see **[docs/PRODUCTION_GUIDE.md](docs/PRODUCTION_GUIDE.md)**.

## What's inside
- **Motion library** (`src/motion`): 10 typography systems, 17 transitions, camera and parallax, particles, morphs, path drawing, charts, maps, timelines, flowcharts, effects, Lucide draw-on icons, procedural illustrations, three.js 3D. See [docs/MOTION_LIBRARY.md](docs/MOTION_LIBRARY.md).
- **19 scene families** driven by narration word timings (`src/scenes`).
- **Design system**: 11 styles, 10 palettes, 17 OFL fonts with full Turkish coverage (`src/design`).
- **Pipeline** (`pipeline/`): audio analysis, whisper.cpp alignment, TR/EN semantic planner, renderer, QC, licence-gated asset research.
- **Docs**: [architecture](docs/ARCHITECTURE.md), [research (incl. prompt-motion.com study)](docs/RESEARCH.md), [tool references and licences](docs/REFERENCES.md), [limitations](docs/LIMITATIONS.md).
