# Music Theory & Acoustics Atlas · 乐理与声学图谱

An English and Simplified Chinese course from staff notation and audible beats through harmony, tuning, room acoustics and digital recording. The atlas uses the shared [Maths Atlas engine](../maths/), PHP, local KaTeX and original SVG figures.

The ten courses have 30 chapters in each language. Each chapter includes an experiment, four worked examples, two self-tests and eight exercises with complete solutions. The map offers four routes through seven subject areas.

| Route | Suggested order |
| --- | --- |
| Reading a score | Pitch and Notation → Rhythm and Metre → Scales and Keys → Tonal Harmony |
| How tuning works | First Sounds → Pitch and Notation → Tuning Systems |
| From instrument to audience | First Sounds → Tone Colour → Instruments → Room Acoustics |
| Inside a recording | First Sounds → Tone Colour → Digital Audio |

## Run and listen

From the repository root, run `php -S 127.0.0.1:8812 -t music`. Open [the atlas](http://127.0.0.1:8812/) or [中文版](http://127.0.0.1:8812/?lang=zh). The [beat experiment](http://127.0.0.1:8812/lab.php?w=beats) is a useful first test.

Every figure works visually. In 17 experiments, pressing a listening button starts a short, locally synthesized demonstration using Web Audio. Start with low device volume. Use Stop or Escape to end the sound. Changing a control, leaving the page, hiding the tab or playing another example stops the current sound. The player uses isolated tones, mixtures, intervals and chords. It needs no microphone, recorded music or external audio services.

## Scope and assumptions

- Music examples teach specific conventions. Octave numbers use C4 for middle C. Keyboard frequencies assume A4 at 440 Hz and twelve-tone equal temperament unless the experiment specifies a ratio. The pentatonic comparison uses C as 宫.
- Diagrams use ideal strings and pipes, isolated resonances, free-field spreading, a single planar reflection and a diffuse-room estimate. Their predictions depend on those assumptions. A speaker's actual sound pressure, tone colour and frequency response depend on the equipment and room.
- Digital audio labs use exact synthetic samples. The unsigned midpoint quantiser illustrates one convention. The spectral figure computes the DFT of a short cosine, with a rectangular or periodic Hann window.

## Writing and maintaining the atlas

The [lesson guide](tools/CONTENT_GUIDE.md) explains paired chapters, indexed principles, exercises and references. Start from a specific question or listening task. Name the assumptions and ask the reader to make a prediction before trying the controls. Provide enough visual evidence to work without sound. See the [figure guide](tools/WIDGET_GUIDE.md) and [Chinese guide](tools/TRANSLATION_GUIDE_ZH.md).

The [atlas specification](../tools/atlas-specs/music.json) controls navigation, translations of shared labels, the map and lab groups. Keep lesson sources under `content/`, local figure metadata in `data/widgets-local.json` and implementations in `assets/js/widgets/music.js`. The generator replaces shared engine files and the merged catalogue. It preserves local lessons, this guide and the current `MA_SKELETON` setting, which should remain false for this complete atlas.

## Refresh and validate

Run from the repository root after changes to the shared engine, atlas spec or figure catalogue.

```sh
python3 tools/mkatlas.py tools/atlas-specs/music.json
cd music
bash tools/build.sh
php tools/check.php --strict
node tools/build.js
```

For a smaller content edit, run `bash tools/check.sh sound tuning` from `music/` with the relevant course slugs. A full build refreshes generated page caches for both languages.

The optional browser checks use `puppeteer-core` under `~/.cache/maths-tools/node_modules` and Chromium. Set `MATHS_TOOLS` and `CHROME` to override those locations. With the atlas running in another terminal, run from `music/` as follows.

```sh
export MATHS_BASE=http://127.0.0.1:8812/
node tools/labcheck.js
node tools/labcheck.js --dark --zh
node tools/labcheck.js --lessons
node tools/labcheck.js --lessons --dark --zh
```

The browser checks confirm that figures mount. Test control extremes, Reset and the listening buttons separately when changing an interactive model.
