# Architecture

```
            ┌──────────── inputs (you) ────────────┐
            │ script.txt   narration.(wav|mp3|…)   │  + optional topic / style / format
            └───────────────┬──────────────────────┘
                            ▼
 pipeline/audio      analyze: ffprobe, ebur128 loudness, 100 Hz RMS envelope, adaptive VAD → speech/pauses
 pipeline/align      whisper.cpp (large-v3-turbo, DTW word stamps) → script↔ASR DP alignment (script text wins,
                     numbers ↔ words) → onset refinement on measured pauses → emphasis scoring
                     (fallback: proportional pause-mapped aligner)
 pipeline/planner    beats (3–9 s, split at clause pauses, strong beats protected) → semantic analysis (TR/EN
                     lexicons: numbers, years, sequences, contrast, definitions, geography, metaphors, tone)
                     → scene type + props + transition + style  ⇒  work/storyboard.json (draft)
        ✎ creative pass (Claude as director edits storyboard.json: wording, metaphors, layouts, assets)
 src/engine          <StoryboardVideo>: TransitionSeries locked to narration (transition centred on each
                     boundary; Σ frames == audio frames), per-scene ThemeProvider, word-timing context,
                     captions, grain/vignette, voice + optional ducked music + SFX
 src/scenes          19 scene families built from the motion library
 src/motion          typography · transitions · camera · graphics · infographics · effects · svg · three
 src/design          fonts (local OFL, Turkish-safe) · palettes · 11 style presets · theme
 src/core            closed-form springs · easing · timing · seeded randomness
 pipeline/render     bundle once → stills / contact sheet / renderMedia (presets 1080p/vertical/4K/24–60 fps)
 pipeline/qc         integrity · decode · resolution · fps · duration · A/V sync (xcorr) · loudness
                     fidelity · black / empty (ink coverage) · freezes · blank scenes · timing · subtitles
                     · assets present · licenses · size  ⇒ out/*.qc.md + contact sheet
 pipeline/assets     registry + licence gate + Openverse/Wikimedia search + credits
```

## Key invariants
1. **Narration clock is master.** Scene `start/end` are seconds on the supplied audio. `computeTimeline` converts them so that every transition is centred on the narration boundary and the total frame count equals `round(audio × fps)`. A unit test enforces this.
2. **Determinism.** No timers, `Math.random` or accumulated state. Parallel rendering produces identical frames.
3. **Visual lead.** Visuals lead the voice by 2 frames (`visualLeadFrames`). Structural elements start entering 0.2 s before the cut so no frame is empty at a transition.
4. **The supplied audio is never modified.** It is copied byte-identically to `projects/<slug>/input` and `public/projects/<slug>`; Remotion encodes it once to AAC 320k. QC verifies sync (cross-correlation) and loudness (±0.6 LU).
5. **No network at render time.** Fonts, map data and icons are local.

## Directory layout
```
src/        Remotion code (compositions, engine, scenes, motion library, design system)
pipeline/   Node/TS production pipeline (CLI: npm run vid -- <cmd>)
projects/   one folder per video: input/ (pristine), work/ (analysis, alignment, storyboard), out/ (renders, QC)
public/     served static files: fonts/ (synced), projects/<slug>/ (narration, assets)
tools/      whisper.cpp build + models (git-ignored, rebuilt by scripts/setup.sh)
tests/      vitest unit tests + fixtures (synthetic espeak narration for self-test)
docs/       this documentation
```

## Performance (measured in this cloud container: 4 vCPU, 16 GB RAM, no GPU)
- 1080p30 render: **≈6 frames/s** (≈5× slower than realtime): a 5-minute video takes ≈25 min.
- Whisper large-v3-turbo: ≈1× realtime on 4 threads (a 5-minute narration takes ≈5 min). `--model base` takes ≈1/6 of that.
- 3D scenes (WebGL on SwiftShader) and `MotionBlur` are the most expensive. The planner caps 3D at two scenes.
- 4K (3840×2160) renders the 1080 layout at `scale: 2` (crisp vectors): measured **≈1.75 frames/s** (≈17× realtime). A 5-minute video takes ≈85 min.
