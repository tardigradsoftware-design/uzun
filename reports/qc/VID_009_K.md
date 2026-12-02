# QC report

- **video**: VID_009_K
- **file**: outputs/kisa/VID_009_K - Ev Sahibi Fazla Zam İsterse Ödeme! Yasal Kira Tavanı.mp4
- **preset**: 1080p60

| | check | detail |
|---|---|---|
| ✅ | integrity | h264 yuv420p, mov,mp4,m4a,3gp,3g2,mj2 |
| ✅ | decode | full decode without errors |
| ✅ | resolution | 1080x1920 (expected 1080x1920) |
| ✅ | framerate | 60.000 fps (expected 60) |
| ✅ | duration | 19.150s vs planned 19.146s (Δ 4 ms) |
| ✅ | audio-present | aac 48000Hz 2ch 229kbps |
| ✅ | audio-sync | rendered audio offset vs source: 0 ms (±10 ms resolution) |
| ⚠️ | audio-fidelity | source -19.7 LUFS (mono, +3.01 LU as dual-mono) → output -19.5 LUFS (Δ 2.81 LU), true peak -4.9 dBFS |
| ✅ | black-frames | no unintended black frames |
| ✅ | empty-frames | content on screen throughout (min ink 1.64%) |
| ✅ | static-frames | motion present throughout |
| ✅ | blank-scenes | 5 scene midpoints have visual content |
| ✅ | scene-timing | 5 contiguous scenes covering the narration |
| ✅ | subtitle-sync | 48 timed words, 0 invalid |
| ✅ | file-size | 7.0 MB, 2.9 Mbit/s average |
