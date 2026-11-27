# Motion library catalogue

All components are frame-pure, theme-aware (`useTheme()`), resolution-independent (`t.u(px)` scales from a 1920 design grid) and fps-independent (`t.f(frames@30)`).

## A · Typography (`src/motion/typography`)
| Component | What it does |
|---|---|
| `WordReveal` | word-by-word: `rise · blur · mask · fade · slam · scale · drop · skew`; `wordStarts` locks to narration; `emphasis`; `exitAt` |
| `CharReveal` | per-glyph spring: `rise · flip · blur · scale · track`; order `forward · reverse · center · random(seeded)`; wraps between words |
| `MaskLines` | editorial lines rising from behind a mask, staggered; exit support |
| `ScrambleText` | seeded glyph scramble resolving left→right (Turkish glyph set) |
| `TypeOn` | typewriter with caret; cps or end frame |
| `RotatingWords` | slot-machine word swap on given frames (stacked springs) |
| `HighlightText` | timed `marker · underline · color · box · strike · circle` emphasis on body text; dims others |
| `Misregister` | print plate offset on impact frames only |
| `OutlineFillText` | stroke draw-on then flood fill |
| `FitText` | single line fitted to width (`@remotion/layout-utils`) |
| Scenes using type | `statement` (center/left/stacked/giant/split + ghost word), `title`, `question`, `quote`, `definition`, `reveal`, `conclusion` |

## B · Transitions (`src/motion/transitions`)
Custom presentations: `blurDissolve`, `zoomThrough`, `whipPan` (directional motion blur), `iris`, `shapeWipe` (polygon/star, rotating), `inkBleed` (noise blob), `glitch` (seeded slices + RGB), `splitPanels`, `lightSweep`, `perspectiveFlip`, `cube`, `maskReveal` (accent bar leads), `pixelDissolve`. Plus Remotion's built-in `slide`, `wipe`, `fade`, `cut`.
`buildTransition({kind,durationFrames,options})` maps a semantic kind to a presentation and timing. The planner chooses by **relationship**: continuation gets a cut or dissolve; contrast gets split or whip; a section change (pause ≥0.9 s) gets the style's accent transition; a question gets blurDissolve; a reveal gets a hard cut or light sweep. The same transition is never used twice in a row.
**Match-cut technique** (creative pass): end scene A and start scene B on a shared element (same dot, word or shape position). Use `cut` and let the element carry continuity.

## C · Camera (`src/motion/camera`)
`Camera` (keyed x/y/zoom/rotate/tilt, eased or sprung, `drift` for continuous push), `ParallaxLayer` (depth-relative counter-motion, depth-of-field blur), `rackFocus()`, `Stage3D` + `Plane3D` (CSS 3D dolly/orbit).

## D · Motion graphics (`src/motion/graphics`)
`ParticleField` (`drift · dust · flow · rise · converge · explode · orbit · stars`; analytic, seeded), `DrawPath` + `pointOnPath`, `ShapeMorph` + `SHAPES` (circle/rect/polygon/star/blob), `PulseRings`, `Orbit`, `HalftoneField` (focus-reactive), `Brackets`, `Connector` (travelling pulse), backgrounds `Grid · Aurora · Paper · Gradient · Noise · Particles` via `StyleBackground`.

## E · Infographics (`src/motion/infographics`)
`CountUp` (tr-TR formatting), `RollingDigits`, `BarChart` (vertical/horizontal, highlight series), `LineChart` (draw-on with head, area, end labels), `DonutChart`, `ProgressBar`, `UnitChart`, `Flowchart`, `Timeline` (playhead), `Comparison`, `BeforeAfter`, `StatCard`, `WorldMap` (flat/globe, highlights, pins, great-circle arcs, focus zoom).

## F · Scene compositions (`src/scenes`, registry in `registry.ts`)
`title` · `statement` · `editorial` · `definition` · `quote` · `stat` · `chart` · `process` (cards/flow/cycle) · `timeline` (giant rolling label) · `comparison` · `list` (list/grid) · `beforeAfter` · `map` · `metaphor` (growth · network · convergence · orbit · layers · pathway · ripple · gears · fragments · balance) · `question` · `reveal` · `threeD` (globe · solids · text3d) · `image` (framed · duotone · fullbleed · split) · `conclusion`.
Every scene reads narration timing via `useSceneTiming()`: `at('word or phrase')` returns the local frame where it is spoken.

## G · Effects (`src/motion/effects`)
`FilmGrain` (24 fps seeded), `Vignette`, `LightRays`, `Glow`, `ChromaticSplit`, `Scanlines`, `Bokeh`, `Flash`, `MotionBlur` (`CameraMotionBlur`), `LightLeakFX` (WebGL), `ShaderFX` (80+ Remotion GPU effects; pass-through by default because they render blank on this CPU renderer, see LIMITATIONS).

## SVG and 3D
`DrawIcon` (any Lucide icon, stroke-by-stroke), `IconBadge`, illustrations `Person · Crowd · IsoBlock · DocStack · Gear`. 3D: `ThreeStage`, `ParticleSphere`, `FloatingSolids`, `ExtrudedText` + `textToShapes` (opentype).

## Design system (`src/design`)
11 styles: **cinematic, editorial, minimalist, documentary, premium, infographic, technical, abstract, dramatic, illustrative, experimental**. Each style bundles palette, type pairing, motion personality (spring, ease, stagger, drift, energy), effects, layout and transition preferences. `resolveStyle(name, overrides)` blends; scenes can override the style per scene.
10 palettes (one dominant accent each, WCAG contrast helpers). 17 OFL font families with Turkish coverage.

## Preview
`npm run studio` opens Remotion Studio with compositions `Storyboard` (demo), `MotionLab` and `MotionLabVertical` (15 cells covering every family).
`npx tsx scripts/lab-stills.ts [MotionLab|MotionLabVertical|FxProbe] [frames]` writes stills and a contact sheet to `out/lab/`.
`npx tsx scripts/format-stills.ts <slug> 1080 1920` previews a project's storyboard in another aspect ratio.

## H · Legal-education & UI simulation (`src/motion/ui`, `src/scenes/LegalScenes.tsx`)
| Scene / component | Purpose |
|---|---|
| `walkthrough` (`Walkthrough`) | Simulated portal/app driven by cue-timed steps: `home · type · results · open · page · tap · focus(note) · form · submit · done · toast`. Browser or phone, skins `edevlet · bank · insurer · bddk · tahkim · operator · health · generic`. Cursor/touch path and camera zoom derive from the steps; optional side panel of numbered instructions. Always badged **“Temsilî arayüz”**. |
| `document` | Petition/contract page: lines type in on cues, labels, highlight marker, signature, “Gönderildi” stamp. |
| `decision` | Decision tree (any depth), edges draw on cues, optional highlighted path. |
| `table` | Animated table, rows preview dimmed then light on cue, tone/highlight rows. |
| `warning` | Caution/danger sequence with a quoted claim that gets struck through on cue. |
| `calculation` | Symbolic formula chips (never invents amounts). |
| `notification` | Phone lock-screen notifications arriving on cues. |
| `list` + `check: true` | Animated checklist (boxes tick on cues). |
| Captions | `emphasis: true` colours numbers/deadlines, legal terms/institutions, warnings; per-scene `captionPosition: top|bottom|none` keeps UI uncovered. |

Verified interface facts live in `data/interfaces/verified.json` (service names + source URL). Unverified screens are illustrative only.

## I · Typographic Art Direction (per video)
`src/design/typography.ts` defines the TAD; `ThemeProvider` merges it into every scene (`useTheme().typo`). It is produced per video by `pipeline/director/artDirection.ts`:
- content profile from the script analysis (finance, digital government, legal, health, telecom, urgency, procedure density, …)
- every axis scored by fit; options used by recent videos penalised (`data/art-directions.json`); deterministic tie-break by video ID
- axes: font pairing (14 curated pairings over 32 OFL families), weights/tracking/leading, scale & contrast, case, alignment (left/center/asymmetric), entrance (10 families), exit, unit (word/line/char), emphasis (8), subtitles (band · shadow · rail · chips · editorial · ticker · stack), numbers (countUp · odometer · slam · outline · tabular), kicker (5), chapter numerals (4), accent
- `sceneTypo()` adds coherent scene-level deviations (warnings, quotes, walkthroughs, questions)
Composition grammar (`Compose`): **poster** (oversized type bleeding off-frame) · **editorialGrid** (12-column page, folio, rules) · **minimal** (corner type, vast negative space) · **layered** (giant outlined keyword behind foreground text) · **spatial** (perspective text plane, depth layers); `decor`: rules · shapes · frame; `typeTransition`: section changes carried by a giant sweeping numeral/word (`typeWipe`). `TypoLab` composition renders the same scenes under 10 videos' directions (CI → `previews/lab/typolab.png`).
`TypeSet` is the single typesetter used by title, statement, question, chapter, editorial, conclusion and end-screen scenes; legacy `WordReveal/CharReveal/MaskLines` remain as low-level tools only.
