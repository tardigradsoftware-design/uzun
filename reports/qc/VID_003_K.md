# QC report

- **video**: VID_003_K
- **file**: outputs/kisa/VID_003_K - Kredi Hayat Sigortası Zorunlu Değil! Paranı Geri Al.mp4
- **preset**: 1080p60

| | check | detail |
|---|---|---|
| ✅ | integrity | h264 yuv420p, mov,mp4,m4a,3gp,3g2,mj2 |
| ✅ | decode | full decode without errors |
| ✅ | resolution | 1080x1920 (expected 1080x1920) |
| ✅ | framerate | 60.000 fps (expected 60) |
| ✅ | duration | 19.767s vs planned 19.762s (Δ 5 ms) |
| ✅ | audio-present | aac 48000Hz 2ch 228kbps |
| ✅ | audio-sync | rendered audio offset vs source: 0 ms (±10 ms resolution) |
| ⚠️ | audio-fidelity | source -19.5 LUFS (mono, +3.01 LU as dual-mono) → output -19.3 LUFS (Δ 2.81 LU), true peak -4.5 dBFS |
| ✅ | black-frames | no unintended black frames |
| ✅ | empty-frames | content on screen throughout (min ink 0.88%) |
| ✅ | static-frames | motion present throughout |
| ✅ | blank-scenes | 7 scene midpoints have visual content |
| ✅ | scene-timing | 7 contiguous scenes covering the narration |
| ✅ | subtitle-sync | 46 timed words, 0 invalid |
| ✅ | file-size | 7.3 MB, 3.0 Mbit/s average |
