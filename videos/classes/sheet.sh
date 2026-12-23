#!/bin/sh
# Contact sheets of work/<atlas>/<course>/<chapter>/check/, twelve pictures each: sh sheet.sh maths/linear-algebra/svd
cd "$(dirname "$0")/work/$1/check" && rm -f sheet*.jpg && ffmpeg -v error -y -framerate 1 -i %03d.png -vf "scale=640:-2,tile=3x4:padding=6:color=0x555555" -q:v 3 sheet%02d.jpg && ls "$PWD"/sheet*.jpg
