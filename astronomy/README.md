# Astronomy & Astrophysics Atlas · 天文学与天体物理学图谱

Ten courses cover seven areas at four study levels. Each of the 30 chapters is available in English and Simplified Chinese. Each includes an interactive experiment, a derivation, four worked examples, a quiz and eight solved exercises. Course reading lists link to textbooks, observatories, space agencies and research papers.

## Starting points

- Try [the first observing problem](lesson.php?c=sky&l=altitude). Find how long a star stays above a 30° obstruction and compare the result to the time remaining after transit.
- Follow the light through [a telescope](course.php?c=telescopes) and [a spectrum](course.php?c=light). The route branches into planets and the distance ladder.
- Compare [a planet crossing a star](lab.php?w=transit) with [the host star’s motion](lab.php?w=wobble). One estimates relative size, the other a projected mass.
- Use [the course map](map.php) for prerequisite links and [the timeline](timeline.php) to find observations in their historical context.

The Lab runs locally in JavaScript. Rounded constants and synthetic data make the arithmetic reproducible. Each chapter explains its assumptions. In particular, the sky models omit refraction, the cluster clock uses a simplified mass–luminosity relation, and the expansion and acoustic-scale controls demonstrate how parameters influence measurements. Their settings are illustrative. Use an ephemeris for real observing times and published analyses for measured cosmological parameters.

## Regenerate and validate

From the repository root, use the following command after updating the shared engine, atlas specification or figure catalogue.

```sh
python3 tools/mkatlas.py tools/atlas-specs/astronomy.json
```

The generator refreshes engine files and assembles `data/widgets.json`. Keep subject-specific changes in the specification, course content, `data/widgets-local.json` and `assets/js/widgets/astronomy.js`. Chapter edits only require a rebuild. PHP with mbstring and Node.js are needed.

```sh
cd astronomy
bash tools/build.sh
php tools/check.php --strict
php tools/i18n_keys.php --missing
```

For an individual course use `bash tools/check.sh sky`. The full build pre-typesets formulae and rebuilds both language caches under `data/cache/`.

## Browser checks

Serve this directory through PHP. The browser test uses the local atlas virtual host by default. Set `MATHS_BASE` to another local URL ending in a slash when needed. The test uses `puppeteer-core` under `~/.cache/maths-tools/node_modules/` and a Playwright Chromium headless shell. Set `MATHS_TOOLS` and `CHROME` to override those locations.

```sh
node tools/labcheck.js
node tools/labcheck.js --zh --dark
node tools/labcheck.js --lessons
node tools/labcheck.js --lessons --zh --dark
```

See the [writing guide](tools/CONTENT_GUIDE.md) for the bilingual structure, units, model limits and figure checks.
