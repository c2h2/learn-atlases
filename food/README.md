# Food Science & Cooking Atlas · 食品科学与烹饪图谱

The [atlas](index.php) follows water, heat and ingredients through ten short courses.
All 30 chapters have English and Simplified Chinese versions, worked examples, a
derivation, a self-check, a diagram and eight exercises with full solutions.
The [course map](map.php) offers four paths. [Practice](practice.php) draws from
the same 240 problems and keeps the original chapter links.

## Try an experiment

- In [Scaling a recipe](lesson.php?c=scales&l=batch), work out how much dressing stays in the bowl.
- In [Pans and heat](lesson.php?c=heat&l=centre), compare centre temperatures in two slices. Save the readings before changing the time.
- In [Puff pastry](lab.php?w=folds), change the number of panels and track the thickness of a butter film.
- In [Tasting trials](lesson.php?c=trials&l=triangle), ask how often guessing could account for the number of correct picks.

Each diagram works without an external service. Use **Compare** to save one set of
readings while moving the controls. **Reset** restores the initial values. Where
available, **Play** animates a process without changing the physical assumptions.

## Scope

The lessons use approximate properties and hypothetical batches for teaching. The
experiments support observation and calculation. Use actual food temperatures and
[official food safety guidance](https://www.foodsafety.gov/keep-food-safe/4-steps-to-food-safety)
when preparing food. A computed heating time, surface colour or texture cannot
certify that a real dish is safe. The tasting data are illustrative.

## Maintenance

Serve this directory with PHP 8.1 or later and mbstring. Allow PHP to write
`data/cache/`. To refresh the engine and Lab catalogue after changing a specification
or shared component, run the following commands from the repository root.

```sh
python3 tools/mkatlas.py tools/atlas-specs/food.json
(cd food && bash tools/build.sh && php tools/check.php --strict)
python3 tools/zhquality.py food
python3 tools/zhstray.py food
node tools/check-atlases.js food
```

For a chapter-only edit, run `cd food && bash tools/check.sh heat` using the relevant
course directory name. The full build uses Node for local KaTeX typesetting. The
[repository README](../README.md) describes the browser setup. See the
[lesson guide](tools/CONTENT_GUIDE.md) and [diagram guide](../tools/DIAGRAMS.md)
before adding experiments.
