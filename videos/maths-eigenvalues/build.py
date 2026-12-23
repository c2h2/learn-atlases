#!/usr/bin/env python3
"""Class video for maths/linear-algebra/eigenvalues: narration, timeline, captions, then the film.

    python3 build.py            # speech (cached), timeline, captions, frames, film, and copies into maths/video/
    python3 build.py --no-film  # stop after the timeline, to look at video.html?t=... in a browser

The narration is the `say` text of each step in scenes.js, spoken by a Microsoft Edge neural voice through
the edge-tts command of ../.venv (the same service medicine/tools/tts.py uses). Each step lasts as long as
its speech, so the picture follows the voice. render.js films video.html with headless Chromium at
2560 x 1440, 30 frames a second, and ffmpeg joins frames and sound.
Needs: node, ffmpeg, numpy, ../.venv with edge-tts, and the Chromium that render.js names.
"""
import hashlib, json, re, shutil, subprocess, sys, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
WORK = HERE / 'work'; AUD = WORK / 'audio'; AUD.mkdir(parents=True, exist_ok=True)
OUT = HERE.parent.parent / 'maths' / 'video' / 'en' / 'linear-algebra'
NAME = 'eigenvalues'
VOICE, RATE = 'en-GB-RyanNeural', '-4%'
LEAD, TAIL, SCENE_TAIL, END_TAIL = 0.30, 0.45, 0.35, 1.6   # seconds around each piece of speech
FPS, SR = 30, 48000
EDGE = HERE.parent / '.venv' / 'bin' / 'edge-tts'

def run(*a, **k): return subprocess.run([str(x) for x in a], check=True, capture_output=True, **k)

scenes = json.loads(run('node', '-e', "const s=require('./scenes.js');console.log(JSON.stringify(s.map(x=>({id:x.id,chapter:x.chapter,steps:x.steps.map(y=>y.say)}))))", cwd=HERE).stdout)

def speak(text):
    key = hashlib.sha1(f'{VOICE}|{RATE}|{text}'.encode()).hexdigest()[:16]
    mp3, srt = AUD / f'{key}.mp3', AUD / f'{key}.srt'
    for attempt in range(5):
        if not (mp3.exists() and srt.exists()):
            subprocess.run([str(EDGE), '--voice', VOICE, f'--rate={RATE}', '--text', text, '--write-media', str(mp3), '--write-subtitles', str(srt)], capture_output=True, timeout=120)
        try:
            pcm = np.frombuffer(run('ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', SR, '-f', 'f32le', '-').stdout, dtype=np.float32)
            # the service sometimes ends a stream early without an error: a reading is under 0.24 s a word only then
            if len(pcm) / SR > 0.24 * len(text.split()): break
        except Exception: pass
        mp3.unlink(missing_ok=True); srt.unlink(missing_ok=True)
    else: sys.exit(f'speech failed: {text[:60]}')
    loud = np.nonzero(np.abs(pcm) > 0.004)[0]
    pcm = pcm[:min(len(pcm), loud[-1] + int(0.12 * SR))]
    cues = []
    for b in re.split(r'\n\s*\n', srt.read_text().strip()):
        ln = b.strip().split('\n')
        t = re.findall(r'(\d+):(\d+):(\d+),(\d+)', ln[1])
        sec = [int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000 for h, m, s, ms in t]
        cues.append([sec[0], sec[1], ' '.join(ln[2:])])
    return pcm, cues

flat = [(i, j, say) for i, sc in enumerate(scenes) for j, say in enumerate(sc['steps'])]
with ThreadPoolExecutor(6) as ex: spoken = list(ex.map(lambda f: speak(f[2]), flat))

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
(WORK / 'timeline.js').write_text('window.TIMELINE = ' + json.dumps({'duration': total, 'fps': FPS, 'steps': steps}) + ';\n')
(WORK / 'timeline.json').write_text(json.dumps({'duration': total, 'fps': FPS, 'steps': steps}))

def stamp(s): return f'{int(s // 3600):02d}:{int(s % 3600 // 60):02d}:{s % 60:06.3f}'
vtt = 'WEBVTT\n\n' + ''.join(f'{stamp(a)} --> {stamp(b)}\n{text}\n\n' for a, b, text in cues)
mix = np.zeros(int(total * SR) + SR, dtype=np.float32)
for at, pcm in clips: mix[int(at * SR):int(at * SR) + len(pcm)] += pcm
mix = mix[:int(total * SR)]
with wave.open(str(WORK / 'voice.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print(f'{len(flat)} steps, {sum(len(f[2].split()) for f in flat)} words, {total / 60:.2f} min, {round(total * FPS)} frames')
if '--no-film' in sys.argv: sys.exit()

subprocess.run(['node', str(HERE / 'render.js')], check=True)
OUT.mkdir(parents=True, exist_ok=True)
film = OUT / f'{NAME}.mp4'
draft = WORK / 'film.mp4'   # encoded here and moved when whole: the lesson page shows the player as soon as the file exists
subprocess.run(['ffmpeg', '-v', 'error', '-stats', '-y', '-framerate', str(FPS), '-i', str(WORK / 'frames' / '%06d.png'), '-i', str(WORK / 'voice.wav'),
                '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-g', str(FPS * 4), '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
                '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', str(draft)], check=True)
shutil.move(draft, film)
(OUT / f'{NAME}.vtt').write_text(vtt)
(OUT / f'{NAME}.json').write_text(json.dumps({'duration': round(total, 2), 'width': 2560, 'height': 1440, 'chapters': chapters}, indent=1) + '\n')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(WORK / 'frames' / f'{int(4.0 * FPS):06d}.png'), '-vf', 'scale=1920:-2', '-q:v', '3', str(OUT / f'{NAME}.jpg')], check=True)
print(film, f'{film.stat().st_size / 1e6:.1f} MB')
