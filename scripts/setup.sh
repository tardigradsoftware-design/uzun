#!/usr/bin/env bash
# Reproducible setup for the video engine (fresh container). Idempotent.
#   bash scripts/setup.sh            # full (deps, fonts, whisper.cpp, large-v3-turbo + base models)
#   WHISPER_MODELS="base" bash scripts/setup.sh   # lighter
set -euo pipefail
cd "$(dirname "$0")/.."
WHISPER_VERSION="${WHISPER_VERSION:-v1.9.6}"
WHISPER_MODELS="${WHISPER_MODELS:-large-v3-turbo base}"

echo "▶ node deps"; npm ci --no-audit --no-fund
echo "▶ fonts → public/fonts"; npx tsx scripts/sync-fonts.ts

if ! command -v ffmpeg >/dev/null; then echo "▶ ffmpeg"; apt-get update -qq && apt-get install -y -qq ffmpeg; fi

if [ ! -x tools/whisper.cpp/build/bin/whisper-cli ]; then
  echo "▶ whisper.cpp $WHISPER_VERSION (CPU build)"
  mkdir -p tools && rm -rf tools/whisper.cpp
  git clone --depth 1 --branch "$WHISPER_VERSION" https://github.com/ggml-org/whisper.cpp tools/whisper.cpp
  cmake -S tools/whisper.cpp -B tools/whisper.cpp/build -DCMAKE_BUILD_TYPE=Release -DWHISPER_BUILD_TESTS=OFF >/dev/null
  cmake --build tools/whisper.cpp/build -j"$(nproc)" --config Release >/dev/null
fi

mkdir -p tools/models
for m in $WHISPER_MODELS; do
  f="tools/models/ggml-$m.bin"
  if [ ! -s "$f" ]; then
    echo "▶ whisper model $m (needs huggingface.co + its CDN on the network allowlist)"
    curl -fL --retry 4 -o "$f.part" "https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-$m.bin" && mv "$f.part" "$f" || echo "  ✖ could not download $m — alignment falls back to the proportional aligner"
  fi
done

# optional: synthetic test voice for self-tests only (never used for production narration)
command -v espeak-ng >/dev/null || (apt-get install -y -qq espeak-ng >/dev/null 2>&1 || true)

echo "▶ doctor"; npx tsx pipeline/cli.ts doctor
