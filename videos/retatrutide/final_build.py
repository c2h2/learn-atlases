#!/usr/bin/env python3
import json, re, asyncio, subprocess
from pathlib import Path
import edge_tts
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
DATA = Path("/var/www/f.g77k.com/a/peptides/data/i18n/zh/peptides/retatrutide.json")
SKIP = {"id", "ids", "cas", "pubchem", "unaprot", "kegg", "inn", "wiki", "sources",
        "updated", "slug", "aliases", "related", "brands", "structures", "structure"}
HOLD = 0.5  # extra dwell per slide
MAX_SLIDES = 196

raw = json.load(open(DATA, encoding="utf-8"))
parts = []
def collect(o, key=""):
    if isinstance(o, str):
        parts.append((key, o))
    elif isinstance(o, list):
        for x in o: collect(x)
    elif isinstance(o, dict):
        for k, v in o.items():
            if k in SKIP: continue
            collect(v, k)
collect(raw)

CL, seen = [], set()
for k, t in parts:
    for frag in re.split(r"[，。；：、！？\s]+", t):
        p = frag.strip("，。；：、")
        if 3 <= len(p) <= 14 and p not in seen and not re.fullmatch(r"[\W_]+", p):
            seen.add(p); CL.append(p)
CL = CL[:MAX_SLIDES]

W, H = 2160, 3840
TOP, BOT = (13, 22, 40), (26, 43, 70)
FZH = "/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf"
FEN = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
ACCENT, MAIN, SUB, CHIP = (94,234,212), (241,245,249), (148,163,184), (100,116,139)

base = Image.new("RGB", (W, H)); bd = ImageDraw.Draw(base)
for y in range(H):
    t = y / (H - 1)
    bd.line([(0, y), (W, y)], fill=tuple(int(TOP[i] + (BOT[i]-TOP[i]) * t) for i in range(3)))

def latin(s): return all(ord(c) < 0x2100 for c in s)

def render(i, path):
    img = base.copy(); d = ImageDraw.Draw(img)
    txt = CL[i]
    top_font = FEN if False else FZH
    d.rectangle([540, 160, 1620, 400], fill=(15, 23, 42))
    d.text((1080, 280), f"{i+1:03d} / {len(CL)}", font=ImageFont.truetype(FEN, 82), fill=CHIP, anchor="mm")
    d.text((1080, 1150), txt, font=fit_font(FZH, txt, 1750, 300), fill=MAIN, anchor="mm")
    d.line([(770, 1620), (1390, 1620)], fill=ACCENT, width=7)
    d.text((1080, 1850), "RETATRUTIDE", font=ImageFont.truetype(FEN, 78), fill=ACCENT, anchor="mm")
    img.save(path)

def fit_font(path, txt, cap, mx):
    s = mx
    while s > 60:
        f = ImageFont.truetype(path, s)
        bb = ImageDraw.Draw(base).textbbox((0, 0), txt, font=f)
        if (bb[2] - bb[0]) <= cap: return f
        s -= 20
    return ImageFont.truetype(path, 60)

SLIDES = ROOT / "slides"; AUDIO = ROOT / "audio"

for d_ in (SLIDES, AUDIO): d_.mkdir(exist_ok=True)

async def tts():
    sem = asyncio.Semaphore(10)
    async def one(i):
        async with sem:
            p = AUDIO / f"{i:03d}.mp3"
            if not p.exists():
                await edge_tts.Communicate(CL[i], "zh-CN-XiaoxiaoNeural").save(str(p))
    await asyncio.gather(*(one(i) for i in range(len(CL))))

asyncio.run(tts())

def dur(p): return float(subprocess.check_output(
    ["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(p)]).decode().strip())

D = [dur(AUDIO / f"{i:03d}.mp3") for i in range(len(CL))]
with open(ROOT / "vlist.txt", "w") as f:
    for i in range(len(CL)):
        f.write(f"file '{SLIDES / f'{i:03d}.png'}'\n")
        f.write(f"duration {D[i] + HOLD:.3f}\n")
    f.write(f"file '{SLIDES / f'{len(CL)-1:03d}.png'}'\n")
with open(ROOT / "alist.txt", "w") as f:
    for i in range(len(CL)):
        f.write(f"file '{AUDIO / f'{i:03d}.mp3'}'\n")
        if i == len(CL) - 1: pass

v = subprocess.run(["ffmpeg","-y","-hide_banner","-loglevel","error","-f","concat","-safe","0",
    "-i",str(ROOT/"vlist.txt"),"-vf","fps=30","-c:v","libx264","-preset","medium","-crf","17",
    "-pix_fmt","yuv420p",str(ROOT/"v.mp4")])
a = subprocess.run(["ffmpeg","-y","-hide_banner","-loglevel","error","-f","concat","-safe","0",
    "-i",str(ROOT/"alist.txt"),"-c:a","aac","-b:a","192k","-ar","48000",str(ROOT/"a.m4a")])
m = subprocess.run(["ffmpeg","-y","-hide_banner","-loglevel","error","-i",str(ROOT/"v.mp4"),
    "-i",str(ROOT/"a.m4a"),"-map","0:v","-map","1:a","-c","copy","-movflags","+faststart",
    str(ROOT/"retatrutide_video.mp4")])
total = sum(D) + 2.0
print(f"slides={len(CL)} | audio={sum(D):.0f}s | +hold={sum(D)+(len(CL))*HOLD:.0f}s -> {((sum(D)+(len(CL))*HOLD)/60):.1f} min | status={m.returncode}")
