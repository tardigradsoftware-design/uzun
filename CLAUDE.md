# Video production engine: notes for Claude sessions

You are the creative director + engineer for this repo. The user supplies only: narration script, narration audio, optionally topic/format. You do everything else.

## Fresh container?
`bash scripts/setup.sh` (npm ci, fonts, whisper.cpp build, models), then `npm run vid -- doctor`.

## Producing a video
1. `npm run vid -- new <slug> --audio <file> --script <file> --topic "…" --format 1080p30`
2. `analyze` → `align` → `plan` (see docs/PRODUCTION_GUIDE.md)
3. **Creative pass (mandatory):** edit `projects/<slug>/work/storyboard.json`. The planner output is a draft. Rewrite props for meaning, pick metaphors, tune `cue` words, layouts and transitions, choose the style. Keep scene `start/end` contiguous on the narration clock.
4. `stills` → look at the contact sheet (Read the PNG) → iterate until every frame works as a still.
5. `render` → `qc`. Never deliver with a QC ❌. Inspect the QC contact sheet yourself.

## Rules
- **Typography is re-art-directed per video.** Never reuse a previous video's type decisions by default. `pipeline/director/artDirection.ts` builds a Typographic Art Direction (fonts, hierarchy, case, alignment, entrance/exit, emphasis, subtitles, numbers, kickers, chapter numerals, accent) from the script's content profile and penalises options used by recent videos (`data/art-directions.json`). Put it in `storyboard.style.typo`; per-scene deviations go in `scene.typo`. Components read `useTheme().typo` / `TypeSet`; do not hard-code type choices in scenes.
- **NEVER render locally (no `vid render`, no `vid stills`, no lab/format stills).** All rendering runs on GitHub Actions (`.github/workflows/render.yml`): commit/push the storyboard → CI renders → saves to `videos/uzun|kisa/<ID> - <Başlık>.mp4`.
- Never alter the supplied audio. Never generate narration unless asked.
- Frame-pure code only: no Math.random, timers or CSS transitions in compositions.
- New scene type: add a component in src/scenes, register it in registry.ts, add the type to SCENE_TYPES in src/engine/schema.ts and document it in docs/MOTION_LIBRARY.md.
- External assets: `vid search-assets` → `vid fetch-asset` (licence-gated, registered in assets.json).
- `npm run typecheck && npm test` before committing.
