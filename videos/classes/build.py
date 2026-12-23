#!/usr/bin/env python3
"""Classes for the lesson pages of the atlases: narration, times, captions, and one script for the browser.

    python3 build.py maths/linear-algebra/svd           # speech (cached), then svd.js, .json, .mp3 in maths/video/en/linear-algebra/
    python3 build.py maths/linear-algebra/svd --draft   # speech and times only, for preview.html?v=maths/linear-algebra/svd&t=...
    node check.js maths/linear-algebra/svd              # pictures of every step, text that leaves its box, drawing times

One chapter is one file, scenes/<atlas>/<course>/<chapter>.js, with the drawing kit of kit.js; GUIDE.md says how to write one. The narration is the `say` text of each step, spoken
by a Microsoft Edge neural voice through edge-tts, and each step lasts as long as its speech. No film is made: the
lesson page draws the scenes live while the voice plays (maths/assets/js/class-player.js). The voice is quicker and the
pauses are shorter than in the first class, which is a film (../maths-eigenvalues). The player belongs to the maths
atlas; publishing a class of another atlas copies it there.
Needs, in ~/.cache/maths-tools (or MATHS_TOOLS) or on the path: node with puppeteer-core (for check.js), ffmpeg, and a
Python with numpy and edge-tts (py/bin/python there); and the Chromium that check.js names.
"""
import fcntl, hashlib, json, os, re, shutil, subprocess, sys, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
TOOLS = Path(os.environ.get('MATHS_TOOLS', Path.home() / '.cache' / 'maths-tools'))
os.environ['PATH'] = f"{TOOLS / 'node' / 'bin'}:{TOOLS / 'bin'}:{os.environ['PATH']}"
try: import numpy as np
except ImportError:
    py = TOOLS / 'py' / 'bin' / 'python'
    if not py.exists() or os.environ.get('MATHS_PY'): raise
    os.environ['MATHS_PY'] = '1'; os.execv(py, [str(py), *sys.argv])

HERE = Path(__file__).resolve().parent
names = [a for a in sys.argv[1:] if not a.startswith('--')]
if len(names) != 1 or not (HERE / 'scenes' / f'{names[0]}.js').exists(): sys.exit(__doc__)
NAME = names[0]; ATLAS, COURSE, CHAPTER = NAME.split('/')
WORK = HERE / 'work' / NAME; AUD = HERE / 'work' / 'audio'
WORK.mkdir(parents=True, exist_ok=True); AUD.mkdir(parents=True, exist_ok=True)
SITE = HERE.parent.parent; OUT = SITE / ATLAS / 'video' / 'en' / COURSE
VOICE, RATE = 'en-GB-RyanNeural', '+7%'
LEAD, TAIL, SCENE_TAIL, END_TAIL = 0.20, 0.30, 0.25, 1.4   # seconds around each piece of speech
FPS, SR = 30, 48000

def run(*a, **k): return subprocess.run([str(x) for x in a], check=True, capture_output=True, **k)

scenes, spelt = json.loads(run('node', '-e', "const s=require('./scenes/%s.js');console.log(JSON.stringify([s.map(x=>({id:x.id,chapter:x.chapter,steps:x.steps.map(y=>y.say)})),s.spelt||{}]))" % NAME, cwd=HERE).stdout)
words = lambda s: re.findall(r"[a-z0-9']+", s.lower())

def fetch(text):
    key = hashlib.sha1(f'{VOICE}|{RATE}|{text}'.encode()).hexdigest()[:16]
    mp3, srt = AUD / f'{key}.mp3', AUD / f'{key}.srt'
    for attempt in range(6):
        try:
            if not (mp3.exists() and srt.exists()):
                subprocess.run([sys.executable, '-m', 'edge_tts', '--voice', VOICE, f'--rate={RATE}', '--text', text, '--write-media', str(mp3), '--write-subtitles', str(srt)], capture_output=True, timeout=60)
            pcm = np.frombuffer(run('ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', SR, '-f', 'f32le', '-').stdout, dtype=np.float32)
            cues = []
            for b in re.split(r'\n\s*\n', srt.read_text().strip()):
                ln = b.strip().split('\n')
                t = re.findall(r'(\d+):(\d+):(\d+),(\d+)', ln[1])
                sec = [int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000 for h, m, s, ms in t]
                cues.append([sec[0], sec[1], ' '.join(ln[2:])])
            # the service sometimes ends a stream early without an error: then words are missing, or the sound is too short
            if words(' '.join(c[2] for c in cues)) == words(text) and len(pcm) / SR > max(0.21 * len(text.split()), cues[-1][1] - 0.6): break
        except Exception: pass
        mp3.unlink(missing_ok=True); srt.unlink(missing_ok=True)
    else: sys.exit(f'speech failed: {text[:60]}')
    loud = np.nonzero(np.abs(pcm) > 0.004)[0]
    return pcm[:min(len(pcm), loud[-1] + int(0.10 * SR))], cues

# A capital A is a symbol inside a sentence, and at its start when one of these words follows; the voice reads it as the article "a"
SYMBOL_A = re.compile(r"(?:(?<![.?!] )(?<!^)\bA\b|\bA\b(?= (?:times|plus|minus|equals|squared|cubed|transpose|inverse|has|is|carries|takes|moves|sends|maps|[b-z])\b|[,.;:?]))")

# Names and Greek letters that the voice gets wrong (measured by comparing sounds), and what it is given instead. The captions get
# the names back one by one in their order, because "new" and "Lee" are also words of their own.
SAID = {'mu': 'mew', 'nu': 'new', 'eta': 'eeta', '(?:xi|ksai)': 'zai', 'Weyl': 'Vile', 'Lie': 'Lee', 'Ricci': 'Reechy', 'Levi[- ]Civita': 'Levvy Chivvita', 'Chandrasekhar': 'Chandra Shaykar', 'Szekeres': 'Seckeresh', 'Buchdahl': 'Bookdahl', 'Volkoff': 'Volcoff'}

def speak(text):
    """Letters: the matrix A is spoken as "ay", like the element a, and the captions get the letter back in the right case.
    After a single letter ("the columns of P. Keep ...") the voice sometimes takes the full stop for an abbreviation and
    runs on; the captions show it. A line break makes it stop."""
    said = SYMBOL_A.sub(lambda m: 'Ay' if m.start() == 0 or text[:m.start()].rstrip()[-1] in '.?!' else 'ay', text)
    letters = iter(['A' if m[0] == 'A' else 'a' for m in re.finditer(r"\b[Aa]y\b|" + SYMBOL_A.pattern, text)])
    names = {t: iter(re.findall(rf'\b(?:{w}|{t})\b', text)) for w, t in SAID.items()}
    for w, t in SAID.items(): said = re.sub(rf'\b{w}\b', t, said)
    pcm, cues = fetch(said)
    if any(re.search(r'\b(?:[A-Za-z]|[Aa]y)\. [A-Z]', c[2]) for c in cues): pcm, cues = fetch(re.sub(r'\b([A-Za-z]|[Aa]y)\. (?=[A-Z])', r'\1.\n', said))
    def right(c):
        c = re.sub(r'\b[Aa]y\b', lambda m: next(letters), c)
        for t, its in names.items(): c = re.sub(rf'\b{t}\b', lambda m: next(its), c)
        return c
    return pcm, [[a, b, right(t)] for a, b, t in cues]

flat = [(i, j, say) for i, sc in enumerate(scenes) for j, say in enumerate(sc['steps'])]
slot = open(AUD / f'.slot{os.getpid() % 3}', 'w'); fcntl.flock(slot, fcntl.LOCK_EX)   # at most three builds at a time talk to the speech service
with ThreadPoolExecutor(5) as ex: spoken = list(ex.map(lambda f: speak(f[2]), flat))
slot.close()

t, steps, cues, chapters, clips = 0.0, [], [], [], []
for n, ((i, j, say), (pcm, cs)) in enumerate(zip(flat, spoken)):
    if j == 0: chapters.append({'t': round(t, 2), 'title': scenes[i]['chapter']})
    dur = LEAD + len(pcm) / SR + TAIL
    if j == len(scenes[i]['steps']) - 1: dur += SCENE_TAIL
    if n == len(flat) - 1: dur += END_TAIL
    dur = round(dur * FPS) / FPS
    clips.append((t + LEAD, pcm))
    for a, b, text in cs: cues.append([t + LEAD + a, min(t + LEAD + b, t + dur), text])
    steps.append({'scene': i, 'step': j, 'start': round(t, 4), 'end': round(t + dur, 4)})
    t += dur
total = t
for a, b in zip(cues, cues[1:]): a[1] = min(a[1], b[0])
TL = json.dumps({'duration': total, 'fps': FPS, 'steps': steps})
(WORK / 'timeline.js').write_text(f'window.TIMELINE = {TL};\n')
(WORK / 'timeline.json').write_text(TL)

mix = np.zeros(int(total * SR) + SR, dtype=np.float32)
for at, pcm in clips: mix[int(at * SR):int(at * SR) + len(pcm)] += pcm
mix = mix[:int(total * SR)]
with wave.open(str(WORK / 'voice.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print(f'{NAME}: {len(flat)} steps, {sum(len(f[2].split()) for f in flat)} words, {total / 60:.2f} min, {round(total * FPS)} frames', flush=True)
# when each phrase is spoken, as a fraction of its step: the `u` that a drawing has to keep to
(WORK / 'phrases.txt').write_text(''.join(f"{scenes[s['scene']]['id']} step {s['step']}, {s['end'] - s['start']:.1f} s\n" + ''.join(f"   {(a - s['start']) / (s['end'] - s['start']):.2f}-{(b - s['start']) / (s['end'] - s['start']):.2f}  {x}\n" for a, b, x in cues if s['start'] <= a < s['end']) for s in steps))
if '--draft' in sys.argv: sys.exit()

# The voice is told to read letters one by one ("Q R"); a reader of the captions wants the word. A class adds its own: SCENES.spelt
SPELT = {'cohsets': 'cosets', 'Oiler': 'Euler', 'Arbel': 'Abel', 'Bayzoo': 'Bézout', 'Pwankaray': 'Poincaré', 'Lagronge': 'Lagrange', 'Laplass': 'Laplace', 'Galwah': 'Galois', 'Koshy': 'Cauchy', 'Nurter': 'Noether', 'Feezoh': 'Fizeau', 'Minkoffski': 'Minkowski',
         'J peg': 'JPEG', 'M P 3': 'MP3', 'S V D': 'SVD', 'P C A': 'PCA', 'Q R': 'QR', 'Gram Schmidt': 'Gram–Schmidt', 'Cauchy Schwarz': 'Cauchy–Schwarz', 'Cayley Hamilton': 'Cayley–Hamilton', 'Eckart Young': 'Eckart–Young', **spelt}
def written(text):
    for a, b in SPELT.items(): text = re.sub(rf'\b{a}\b', b, text)
    return text
OUT.mkdir(parents=True, exist_ok=True)
for f in ('js/class-player.js', 'css/class-player.css'):
    if ATLAS != 'maths': shutil.copyfile(SITE / 'maths' / 'assets' / f, SITE / ATLAS / 'assets' / f)
data = json.dumps({'duration': round(total, 3), 'steps': steps, 'cues': [[round(a, 2), round(b, 2), written(x)] for a, b, x in cues]}, ensure_ascii=False, separators=(',', ':'))
# one file for the browser: the kit and the scenes in a scope of their own, with the times that belong to this very text
bundle = f"/* Made by /videos/{HERE.name}/build.py from kit.js and scenes/{NAME}.js: change those, not this file. */\n(() => {{\n{(HERE / 'kit.js').read_text()}\n{(HERE / 'scenes' / f'{NAME}.js').read_text()}\n(window.MA_CLASS = window.MA_CLASS || {{}})['en/{COURSE}/{CHAPTER}'] = {{ scenes: SCENES, ...{data} }};\n}})();\n"
voice = WORK / 'voice.mp3'   # constant bit rate: a jump lands on the exact word
run('ffmpeg', '-v', 'error', '-y', '-i', WORK / 'voice.wav', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '80k', voice)
(OUT / f'{CHAPTER}.js').write_text(bundle)
(OUT / f'{CHAPTER}.json').write_text(json.dumps({'duration': round(total, 2), 'chapters': chapters}, indent=1, ensure_ascii=False) + '\n')
shutil.move(voice, OUT / f'{CHAPTER}.mp3')   # last: the lesson page shows the player as soon as this file exists
print(OUT / f'{CHAPTER}.mp3', f"{(OUT / f'{CHAPTER}.mp3').stat().st_size / 1e6:.1f} MB")
