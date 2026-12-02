# QC report

- **video**: VID_001_K
- **file**: outputs/test/VID_001_K - e-Devlet'te Unuttuğun Paran Olabilir! 1 Dakikada Kontrol Et.mp4
- **preset**: draft

| | check | detail |
|---|---|---|
| ✅ | integrity | h264 yuv420p, mov,mp4,m4a,3gp,3g2,mj2 |
| ✅ | decode | full decode without errors |
| ✅ | resolution | 540x960 (expected 540x960) |
| ✅ | framerate | 30.000 fps (expected 30) |
| ✅ | duration | 22.720s vs planned 22.691s (Δ 29 ms) |
| ✅ | audio-present | aac 48000Hz 2ch 93kbps |
| ✅ | audio-sync | rendered audio offset vs source: 0 ms (±10 ms resolution) |
| ⚠️ | audio-fidelity | source -19.4 LUFS (mono, +3.01 LU as dual-mono) → output -19.3 LUFS (Δ 2.91 LU), true peak -4.8 dBFS |
| ✅ | black-frames | no unintended black frames |
| ✅ | empty-frames | content on screen throughout (min ink 6.92%) |
| ✅ | static-frames | motion present throughout |
| ✅ | blank-scenes | 8 scene midpoints have visual content |
| ⚠️ | scene-timing | S05 very short (1.05s); S07 very short (0.91s) |
| ✅ | subtitle-sync | 45 timed words, 0 invalid |
| ⚠️ | file-size | 0.5 MB, 0.2 Mbit/s average |
