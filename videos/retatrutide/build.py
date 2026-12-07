#!/usr/bin/env python3
import json, asyncio, subprocess
from pathlib import Path
import edge_tts
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
SLIDES = ROOT / "slides"
AUDIO = ROOT / "audio"
VOICE = "zh-CN-XiaoxiaoNeural"
CL = json.load(open(ROOT / "slides.json", encoding="utf-8"))

W, H = 2160, 3840
TOP, BOT = (13, 22, 40), (26, 43, 70)
FZH = "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf"
FEN = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

base = Image.new("RGB", (W, H))
bd = ImageDraw.Draw(base)
for y in range(H):
    t = y / H
    bd.line([(0, y), (W, y)], fill=tuple(
        int(TOP[i] + (BOT[i] - TOP[i]) * t) for i in range(3)))


def fit(path, txt, cap, mx):
    s = mx
    while s > 40:
        f = ImageFont.truetype(path, s)
        bb = ImageDraw.Draw(base).textbbox((0, 0), txt, font=f)
        if (bb[2] - bb[0]) <= cap:
            return f
        s -= 15
    return ImageFont.truetype(path, 40)


SLIDES.mkdir(exist_ok=True)
AUDIO.mkdir(exist_ok=True)

for i, c in enumerate(CL):
    img = base.copy()
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([560, 170, 1600, 400], radius=60, fill=(15, 23, 42))
    d.text((1080, 285), f"{i + 1:02d} / {len(CL)}",
           font=ImageFont.truetype(FEN, 95), fill=(100, 116, 139), anchor="mm")
    d.text((1080, 1220), c, font=fit(FZH, c, 1750, 280),
           fill=(241, 245, 249), anchor="mm")
    d.line([(740, 1660), (1420, 1660)], fill=(94, 234, 212), width=7)
    d.text((1080, 1880), "RETATRUTIDE", font=ImageFont.truetype(FEN, 82),
           fill=(94, 234, 212), anchor="mm")
    img.save(SLIDES / f"{i:03d}.png")


async def fetch():
    sem = asyncio.Semaphore(10)

    async def one(i):
        async with sem:
            p = AUDIO / f"{i:03d}.mp3"
            if not p.exists():
                await edge_tts.Communicate(CL[i], VOICE).save(str(p))

    await asyncio.gather(*(one(i) for i in range(len(CL))))


asyncio.run(fetch())

durs = [float(subprocess.check_output([
    "ffprobe", "-v", "error", "-show_entries", "format=duration",
    "-of", "csv=p=0", str(AUDIO / f"{i:03d}.mp3")]).decode().strip())
    for i in range(len(CL))]

with open(ROOT / "vlist.txt", "w") as f:
    for i, d in enumerate(durs):
        f.write(f"file '{SLIDES / f'{i:03d}.png'}'\n")
        f.write(f"duration {d:.3f}\n")
    f.write(f"file '{SLIDES / f'{len(CL) - 1:03d}.png'}'\n")

subprocess.run([
    "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
    "-f", "concat", "-safe", "0", "-i", str(ROOT / "vlist.txt"),
    "-vf", "fps=30", "-c:v", "libx264", "-preset", "medium", "-crf", "17",
    "-pix_fmt", "yuv420p", str(ROOT / "v.mp4")], check=True)

with open(ROOT / "alist.txt", "w") as f:
    for i in range(len(CL)):
        f.write(f"file '{AUDIO / f'{i:03d}.mp3'}'\n")
subprocess.run([
    "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
    "-f", "concat", "-safe", "0", "-i", str(ROOT / "alist.txt"),
    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", str(ROOT / "a.m4a")], check=True)

subprocess.run([
    "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
    "-i", str(ROOT / "v.mp4"), "-i", str(ROOT / "a.m4a"),
    "-map", "0:v", "-map", "1:a", "-c", "copy", "-movflags", "+faststart",
    str(ROOT / "retatrutide_video.mp4")], check=True)

print(f"slides={len(CL)} total={sum(durs):.1f}s = {sum(durs)/60:.2f}min res=2160x3840")
