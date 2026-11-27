# QC report

- **video**: vid-003-draft.mp4
- **contactSheet**: vid-003-draft-contact.jpg

| | check | detail |
|---|---|---|
| ✅ | integrity | h264 yuv420p, mov,mp4,m4a,3gp,3g2,mj2 |
| ✅ | decode | full decode without errors |
| ✅ | framerate | 30.000 fps (expected 30) |
| ✅ | duration | 225.920s vs narration 225.888s (Δ 32 ms) |
| ✅ | audio-present | aac 48000Hz 2ch 189kbps |
| ✅ | audio-sync | rendered audio offset vs source: 0 ms (±10 ms resolution) |
| ✅ | audio-fidelity | source -19.5 LUFS (mono, +3.01 LU as dual-mono) → output -16.5 LUFS (Δ 0.01 LU), true peak -1 dBFS |
| ✅ | black-frames | no unintended black frames |
| ✅ | empty-frames | content on screen throughout (min ink 0.00%) |
| ⚠️ | static-frames | static ≥2.5s at 21.0-26.9s, 71.9-74.5s, 81.0-85.1s, 128.7-131.3s, 153.4-157.3s, 184.1-187.0s, 208.5-211.3s (motion should never fully stop) |
| ✅ | blank-scenes | 25 scene midpoints have visual content |
| ✅ | scene-timing | 25 contiguous scenes covering the narration |
| ✅ | subtitle-sync | 491 timed words, 0 invalid; captions mode phrase |
| ✅ | assets-present | 1 referenced files present |
| ✅ | asset-licenses | 0 registered assets, all licenses cleared |
| ⚠️ | file-size | 7.4 MB, 0.3 Mbit/s average |
