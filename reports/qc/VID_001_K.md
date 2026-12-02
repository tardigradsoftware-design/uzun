# QC report

- **video**: VID_001_K
- **file**: outputs/kisa/VID_001_K - e-Devlet'te Unuttuğun Paran Olabilir! 1 Dakikada Kontrol Et.mp4
- **preset**: 1080p60

| | check | detail |
|---|---|---|
| ✅ | integrity | h264 yuv420p, mov,mp4,m4a,3gp,3g2,mj2 |
| ✅ | decode | full decode without errors |
| ✅ | resolution | 1080x1920 (expected 1080x1920) |
| ✅ | framerate | 60.000 fps (expected 60) |
| ✅ | duration | 21.317s vs planned 21.308s (Δ 9 ms) |
| ✅ | audio-present | aac 48000Hz 2ch 228kbps |
| ✅ | audio-sync | rendered audio offset vs source: 0 ms (±10 ms resolution) |
| ⚠️ | audio-fidelity | source -19.5 LUFS (mono, +3.01 LU as dual-mono) → output -19.3 LUFS (Δ 2.81 LU), true peak -4.9 dBFS |
| ✅ | black-frames | no unintended black frames |
| ✅ | empty-frames | content on screen throughout (min ink 1.87%) |
| ✅ | static-frames | motion present throughout |
| ✅ | blank-scenes | 8 scene midpoints have visual content |
| ⚠️ | scene-timing | S05 very short (0.88s); S07 very short (0.77s) |
| ✅ | subtitle-sync | 45 timed words, 0 invalid |
| ✅ | file-size | 9.8 MB, 3.7 Mbit/s average |
