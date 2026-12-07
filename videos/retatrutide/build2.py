#!/usr/bin/env python3
"""Retatrutide explainer video, Chinese edition.
Sliders are derived from the site's zh-i18n data (data/i18n/zh/peptides/
retatrutide.json) split into atomic clauses, rendered as 2160x3840 slides,
voiced with edge-tts (zh-CN-XiaoxiaoNeural) and assembled with ffmpeg.
Target: 8-10 minutes."""
import asyncio
import json
import re
from pathlib import Path

import edge_tts
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
DATA = Path("/var/www/f.g77k.com/a/peptides/data/i18n/zh/peptides/retatrutide.json")
SLIDES = ROOT / "slides"
AUDIO = ROOT / "audio"
VOICE = "zh-CN-XiaoxiaoNeural"
W, H = 2160, 3840
TOP, BOT = (13, 22, 40), (26, 43, 70)
FZH = "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf"
FEN = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
ACCENT = (94, 234, 212)

zh = json.load(open(DATA, encoding="utf-8"))

# Chapter order: 概览 -> 结构 -> 机制 -> 数据 -> 安全性 -> 市场 -> 结语
paragraphs = []
paragraphs.append(zh["summary"])
paragraphs += zh["overview"]
facts = zh["facts"] if isinstance(zh.get("facts"), list) else [str(zh.get("facts"))]

CL = []
seen = set()


def add(text):
    if not isinstance(text, str):
        return
    for frag in re.split(r"[，。；：、！？\s]+", text.strip()):
        # split further on commas to keep clauses atomic
        for part in re.split(r"[，、,]", frag):
            p = part.strip().strip("，。；：、")
            if 2 <= len(p) <= 22 and p not in seen:
                seen.add(p)
                CL.append(p)


# 1) overview chapter (summary + facts)
add(zh["summary"])
for f in facts:
    add(f)
# 2) structure & mechanism chapters (overview paragraphs + mechanism + structure)
for o in zh["overview"]:
    add(o)
mech = zh.get("mechanism")
for m in (mech if isinstance(mech, list) else [mech]):
    add(m)
struc = zh.get("structure")
if isinstance(struc, dict):
    for v in struc.values():
        if isinstance(v, list):
            for item in v:
                if isinstance(item, str):
                    add(item)
        elif isinstance(struc, str):
            add(struc)
# 3) clinical data (history)
for h in zh.get("history", []):
    add(h.get("detail", ""))
# 4) safety
saf = zh.get("safety", {})
if isinstance(saf, dict):
    for lst in saf.values():
        if isinstance(lst, list):
            for s in lst:
                add(s)
        elif isinstance(lst, str):
            add(lst)
# 5) market / regulatory
for r in zh.get("regulatory", []):
    if isinstance(r, dict):
        for v in r.values():
            if isinstance(v, str):
                add(v)
    elif isinstance(r, str):
        add(r)
comm = zh.get("community", {})
if isinstance(comm, dict):
    for v in comm.values():
        if isinstance(v, list):
            for s in v:
                add(s)
        elif isinstance(v, str):
            add(v)

CL = [c for c in CL if not re.fullmatch(r"[\d\W_]+", c) or len(c) >= 2]

SLIDES.mkdir(exist_ok=True)
AUDIO.mkdir(exist_ok=True)

# base gradient
base = Image.new("RGB", (W, H))
bd = ImageDraw.Draw(base)
for y in range(H):
    t = y / H
    bd.line([(0, y), (W, y)], fill=tuple(
        int(TOP[i] + (BOT[i] - TOP[i]) * t) for i in range(3)))


def is_latin(s):
    return all(ord(ch) < 0x2100 or ch in " ·/-" for ch in s)


def render(i):
    img = base.copy()
    d = ImageDraw.Draw(img)
    txt = CL[i]
    d.rectangle([540, 150, 1620, 420], fill=(15, 23, 42))
    chip = f"{i + 1:02d} / {len(CL)}"
    d.text((1080, 285), chip, font=ImageFont.truetype(FEN, 92),
           fill=(100, 116, 139), anchor="mm")
    font = FEN if is_latin(txt) else FZH
    size = 300 if is_latin(txt) else 280
    sz = size
    while sz > 60:
        f = ImageFont.truetype(font, sz)
        bb = d.textbbox((0, 0), txt, font=f)
        if (bb[2] - bb[0]) <= 1750:
            break
        sz -= 20
    d.text((1080, 1300), txt, font=f, fill=(241, 245, 249), anchor="mm")
    d.line([(760, 1780), (1400, 1780)], fill=ACCENT, width=7)
    d.text((1080, 1980), "RETATRUTIDE", font=ImageFont.truetype(FEN, 78),
           fill=ACCENT, anchor="mm")
    img.save(SLIDES / f"{i:03d}.png")


async def tts(i):
    p = AUDIO / f"{i:03d}.mp3"
    sem = asyncio.Semaphore(10)
    async with sem:
        if not p.exists():
            await edge_tts.Communicate(CL[i], VOICE).save(str(p))


def build():
    import subprocess
    for i in range(len(CL)):
        render(i)
    asyncio.run(_gather())
    durs = [float(subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "csv=p=0", str(AUDIO / f"{i:03d}.mp3")]).decode().strip())
        for i in range(len(CL))]
    with open(ROOT / "vlist.txt", "w") as f:
        for i, d in enumerate(durs):
            f.write(f"file '{SLIDES / f'{i:03d}.png'}'\n")
            f.write(f"duration {d + 0.3:.3f}\n")
    with open(ROOT / "alist.txt", "w") as f:
        for i in range(len(CL)):
            f.write(f"file '{AUDIO / f'{i:03d}.mp3'}'\n")
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                    "-f", "concat", "-safe", "0", "-i", str(ROOT / "vlist.txt"),
                    "-vf", "fps=30", "-c:v", "libx264", "-preset", "medium",
                    "-crf", "17", str(ROOT / "v.mp4")], check=True)
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                    "-f", "concat", "-safe", "0", "-i", str(ROOT / "alist.txt"),
                    "-c:a", "aac", "-b:a", "192k", str(ROOT / "a.m4a")], check=True)
    subprocess.run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                    "-i", str(ROOT / "v.mp4"), "-i", str(ROOT / "a.m4a"),
                    "-map", "0:v", "-map", "1:a", "-c", "copy",
                    "-movflags", "+faststart",
                    str(ROOT / "retatrutide_video.mp4")], check=True)
    total = sum(durs)
    print(f"DONE {len(CL)} slides | {total:.1f}s = {total/60:.1f} min")


async def _gather():
    sem = asyncio.Semaphore(10)

    async def one(i):
        async with sem:
            p = AUDIO / f"{i:03d}.mp3"
            if not p.exists():
                await edge_tts.Communicate(CL[i], VOICE).save(str(p))

    await asyncio.gather(*(one(i) for i in range(len(CL))))


build()
