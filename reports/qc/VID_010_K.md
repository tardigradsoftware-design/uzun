# QC report

- **video**: VID_010_K
- **file**: outputs/kisa/VID_010_K - Tapuna 1 Dakikada Kilit Vur! Sahte Vekalete Karşı.mp4
- **preset**: 1080p60

| | check | detail |
|---|---|---|
| ✅ | integrity | h264 yuv420p, mov,mp4,m4a,3gp,3g2,mj2 |
| ✅ | decode | full decode without errors |
| ✅ | resolution | 1080x1920 (expected 1080x1920) |
| ✅ | framerate | 60.000 fps (expected 60) |
| ✅ | duration | 17.317s vs planned 17.315s (Δ 1 ms) |
| ✅ | audio-present | aac 48000Hz 2ch 227kbps |
| ✅ | audio-sync | rendered audio offset vs source: 0 ms (±10 ms resolution) |
| ⚠️ | audio-fidelity | source -20 LUFS (mono, +3.01 LU as dual-mono) → output -19.9 LUFS (Δ 2.91 LU), true peak -6 dBFS |
| ✅ | black-frames | no unintended black frames |
| ✅ | empty-frames | content on screen throughout (min ink 1.84%) |
| ✅ | static-frames | motion present throughout |
| ✅ | blank-scenes | 5 scene midpoints have visual content |
| ✅ | scene-timing | 5 contiguous scenes covering the narration |
| ✅ | subtitle-sync | 41 timed words, 0 invalid |
| ✅ | file-size | 6.6 MB, 3.1 Mbit/s average |
