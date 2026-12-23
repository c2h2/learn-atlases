#!/bin/sh
# Contact sheets of work/<chapter>/check/, eight pictures each: sh sheet.sh svd
cd "$(dirname "$0")/work/$1/check" && rm -f sheet*.jpg && ffmpeg -v error -y -framerate 1 -i %03d.png -vf "scale=800:-2,tile=2x4:padding=8:color=0x555555" -q:v 3 sheet%02d.jpg && ls sheet*.jpg | wc -l
