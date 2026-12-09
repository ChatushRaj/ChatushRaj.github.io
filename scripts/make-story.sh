#!/usr/bin/env bash
# Join the section clips into ONE continuous video, then turn it into scroll frames.
#
#   scripts/make-story.sh <folder>
#
# The folder holds the scene clips and, optionally, the transition clips:
#   hero.mp4  t1.mp4  about.mp4  t2.mp4  research.mp4  t3.mp4  contact.mp4
# A transition clip starts on the last frame of the clip before it and ends on the
# first frame of the clip after it (Veo "first + last frame"), so they join with no cut.
# Where a transition is missing, the two clips are joined with a short dissolve instead.
#
# Output: public/frames/story/… and public/frames/manifest.json (see make-frames.sh).
set -euo pipefail
SRC="${1:?usage: make-story.sh <folder>}"
FPS="${FPS:-10}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

ORDER=(hero t1 about t2 research t3 contact)
parts=()
for name in "${ORDER[@]}"; do
  [[ -f "$SRC/$name.mp4" ]] && parts+=("$name")
done
[[ ${#parts[@]} -gt 0 ]] || { echo "no clips found in $SRC"; exit 1; }
echo "joining: ${parts[*]}"

# Normalise every part to the same size, frame rate and pixel format.
for p in "${parts[@]}"; do
  ffmpeg -loglevel error -y -i "$SRC/$p.mp4" -an -vf "scale=1280:720:flags=lanczos,fps=24,format=yuv420p" -c:v libx264 -crf 14 -preset veryfast "$WORK/$p.mp4"
done

# Chain the parts. Transitions (t*) and the clips around them join with a hard,
# invisible cut (the frames match); other neighbours get a 0.6 s dissolve.
cur="$WORK/${parts[0]}.mp4"
prev="${parts[0]}"
for ((k = 1; k < ${#parts[@]}; k++)); do
  next="${parts[k]}"
  out="$WORK/chain_$k.mp4"
  if [[ "$prev" == t* || "$next" == t* ]]; then
    printf "file '%s'\nfile '%s'\n" "$cur" "$WORK/$next.mp4" > "$WORK/list.txt"
    ffmpeg -loglevel error -y -f concat -safe 0 -i "$WORK/list.txt" -c:v libx264 -crf 14 -preset veryfast "$out"
  else
    d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$cur")
    off=$(python3 -c "print(max(0, $d - 0.6))")
    ffmpeg -loglevel error -y -i "$cur" -i "$WORK/$next.mp4" \
      -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.6:offset=$off,format=yuv420p" \
      -c:v libx264 -crf 14 -preset veryfast "$out"
  fi
  cur="$out"
  prev="$next"
done

mkdir -p "$WORK/story"
cp "$cur" "$WORK/story/story.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$WORK/story/story.mp4" | xargs printf "story length: %.1f s\n"

# Frames: only the story clip goes into public/frames.
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/frames"
rm -rf "$OUT"
FPS="$FPS" SECONDS_MAX=600 "$(dirname "$0")/make-frames.sh" "$WORK/story"
