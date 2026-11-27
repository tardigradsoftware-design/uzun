# Production guide: how to request a video

## What you send
1. **Narration script**: the exact TTS text (paste it in chat or attach a `.txt`).
2. **Narration audio**: the real voice file (`.wav` preferred; `.mp3`, `.m4a`, `.flac` also work). Upload it or commit it to the repo. It is never altered.
3. *(optional)* topic or purpose, target platform (YouTube 16:9 / Shorts 9:16 / 4K), any style wishes, a music track you own, a brand colour or logo.

That's all. Scene design, animation, transitions, assets and timing are handled by the engine and the creative director.

## Dataset-driven (legal channel)
```bash
npx tsx pipeline/dataset/import.ts          # data/source/*.xlsx → data/scripts.json (200 scripts, verbatim)
npx tsx pipeline/analysis/runAll.ts         # per-script content analysis → data/analysis/<ID>.json + INDEX.md
npm run vid -- from-dataset VID_005 --audio "VID_005_uzun.mp3"   # project with verbatim narration
npm run vid -- analyze vid-005 && npm run vid -- align vid-005
# director: write projects/vid-005/director.ts (phrase-anchored scenes) → npx tsx projects/vid-005/director.ts
git push   # CI: plan QC → previews/vid-005/ (stills) + videos/uzun/VID_005 - <Başlık>.mp4
```
Rendering happens ONLY on GitHub Actions.

## What happens
```bash
npm run vid -- new <slug> --audio <file> --script <file> --topic "…" [--format 1080p30|vertical30|4k30|1080p60|1080p24|1080p25] [--style auto|…] [--captions phrase|karaoke|bold|minimal|none]
npm run vid -- analyze <slug>      # duration, loudness, pauses
npm run vid -- align <slug>        # Whisper word timings locked to your exact script
npm run vid -- plan <slug>         # semantic scene plan → projects/<slug>/work/storyboard.json
#   ✎ creative pass: the director rewrites storyboard.json scene by scene (metaphors, layouts, wording,
#     emphasis words, assets, transitions), keeping every scene's start/end on the narration clock
npm run vid -- stills <slug>       # one still per scene + contact sheet → review & iterate
npm run vid -- render <slug> --preset 1080p30
npm run vid -- qc <slug>           # must pass before delivery
```
Outputs in `projects/<slug>/out/`: the MP4, `*.qc.md`, a contact sheet, `CREDITS.md` and render statistics.

## Creative pass checklist (director)
- Does every scene have a *visual reason* to exist (process→process, numbers→data, abstract→metaphor)?
- Is there one dominant accent, consistent type and enough negative space?
- Do emphasis words land on the spoken word (`cue`)? Are kickers and labels short?
- Is the transition motivated, with no repeats and at most two "loud" ones?
- No more than two 3D scenes. Is every external asset licence-cleared in `assets.json`?
- Do the stills read as good still frames on their own?

## Storyboard scene snippet
```json
{ "id": "s04-stat", "type": "stat", "start": 18.2, "end": 24.9,
  "props": { "value": 67, "suffix": "%", "label": "dünya nüfusu çevrimiçi", "cue": "yüzde", "visual": "units" },
  "transitionIn": { "kind": "zoomThrough" } }
```
See `docs/MOTION_LIBRARY.md` for every scene type and its props.
