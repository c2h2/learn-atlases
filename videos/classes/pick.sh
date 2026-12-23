#!/bin/sh
# Some pictures of work/<atlas>/<course>/<chapter>/check/ on one sheet: sh pick.sh maths/linear-algebra/svd 005 021 024 ... (an even number of them)
d="$(dirname "$0")/work/$1/check"; shift; t=$(mktemp -d); i=0
for f in "$@"; do ln -s "$(cd "$d" && pwd)/$f.png" "$t/$(printf %03d $i).png"; i=$((i+1)); done
ffmpeg -v error -y -framerate 1 -i "$t/%03d.png" -vf "scale=800:-2,tile=2x$((i/2)):padding=8:color=0x555555" -frames:v 1 -q:v 3 "$d/pick.jpg"; rm -r "$t"; echo "$d/pick.jpg"
