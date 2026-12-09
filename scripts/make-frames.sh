#!/usr/bin/env bash
# Turn video clips into scroll frames for the site.
#
#   scripts/make-frames.sh path/to/folder-with-mp4s
#
# Each <name>.mp4 becomes public/frames/<name>/{d,m}/0001.webp …
#   d = desktop: 16:9, 1280 px wide
#   m = mobile:  portrait 9:16 centre crop, 540 px wide
# and public/frames/manifest.json is rewritten to list every clip found.
# Clip names used by the site: hero, about, education, skills, projects, research, contact
# (see src/frames/config.ts). Needs ffmpeg and python3.
set -euo pipefail

SRC="${1:?usage: make-frames.sh <folder with .mp4 files>}"
FPS="${FPS:-12}"            # frames per second of video kept
SECONDS_MAX="${SECONDS_MAX:-8}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/frames"
mkdir -p "$OUT"

shopt -s nullglob nocaseglob
for f in "$SRC"/*.mp4 "$SRC"/*.mov "$SRC"/*.webm; do
  name="$(basename "${f%.*}" | tr '[:upper:]' '[:lower:]' | tr -c 'a-z0-9\n' '-')"
  echo "→ $name"
  rm -rf "$OUT/$name"
  mkdir -p "$OUT/$name/d" "$OUT/$name/m"
  ffmpeg -loglevel error -y -i "$f" -t "$SECONDS_MAX" -an \
    -vf "fps=$FPS,scale=1280:-2:flags=lanczos" -c:v libwebp -quality 72 -compression_level 5 \
    "$OUT/$name/d/%04d.webp"
  ffmpeg -loglevel error -y -i "$f" -t "$SECONDS_MAX" -an \
    -vf "fps=$FPS,crop='min(iw,ih*9/16)':ih,scale=540:-2:flags=lanczos" -c:v libwebp -quality 68 -compression_level 5 \
    "$OUT/$name/m/%04d.webp"
done

python3 - "$OUT" <<'PY'
import json, os, sys, time, struct
out = sys.argv[1]
def size(p):
    b = open(p, 'rb').read(64)
    if b[12:16] == b'VP8 ':  w, h = struct.unpack('<HH', b[26:30]); return w & 0x3fff, h & 0x3fff
    if b[12:16] == b'VP8L':  v = int.from_bytes(b[21:25], 'little'); return (v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1
    if b[12:16] == b'VP8X':  return int.from_bytes(b[24:27], 'little') + 1, int.from_bytes(b[27:30], 'little') + 1
    return 0, 0
clips = {}
for name in sorted(os.listdir(out)):
    d, m = os.path.join(out, name, 'd'), os.path.join(out, name, 'm')
    if not (os.path.isdir(d) and os.path.isdir(m)): continue
    n = min(len(os.listdir(d)), len(os.listdir(m)))
    if not n: continue
    dw, dh = size(os.path.join(d, '0001.webp')); mw, mh = size(os.path.join(m, '0001.webp'))
    clips[name] = {'count': n, 'desktop': {'w': dw, 'h': dh}, 'mobile': {'w': mw, 'h': mh}}
json.dump({'version': int(time.time()), 'clips': clips}, open(os.path.join(out, 'manifest.json'), 'w'), indent=2)
print('manifest:', {k: v['count'] for k, v in clips.items()})
PY
du -sh "$OUT"/* 2>/dev/null | grep -v manifest || true
