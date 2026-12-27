# Interactive drawings

Each chapter has one original SVG experiment. Its slug is also the widget key, so `lesson.php?c=rain&l=storage` and `lab.php?w=storage` share a model. Sliders, Reset and a live numerical reading are usable without dragging points on the drawing.

## Add a figure

1. In `assets/js/widgets/civil.js`, call `model` with the key, English and Chinese titles, controls and a drawing callback. A control row holds the parameter name, minimum, maximum, step, default, units and both labels. Use `lang` inside the drawing and `value` for its returned readings.
2. Draw into the 500 by 258 view box with the shared sheet helpers. Use theme variables, labelled dimensions and a numerical or textual cue as well as colour. Label scales when a diagram magnifies movement or rescales vectors.
3. Add a matching entry to `data/widgets-local.json`. Set `file` to `civil`, select a group listed in the spec, document each parameter in both languages and provide an editable example.
4. Add the key to `widgets` in `tools/atlas-specs/civil.json` at repository root. Regenerate the atlas before testing. Use the same values in both lesson files and translate the caption.
5. Check the default, each end of every slider, simultaneous extrema, a meaningful threshold and Reset. Check narrow screens and both themes. Confirm that the explanation, live values and accessible SVG label still agree.

A lesson embeds an experiment using the same fields as its Lab example.

```md
:::widget storage
capacity: 20
release: 4
step: 4
caption: Advance to step five. Compare the new spill with the cumulative counter.
:::
```

## Regression checks

| Figure | Inputs | Expected observation |
| --- | --- | --- |
| `grade` | Rise 0, run 20 m | Zero grade, sloping length 20 m, no finite contour spacing |
| `section` | Cut at 7 m, roof rise 1.5 m | The east profile has a 3 m eaves height and 4.5 m ridge |
| `continuity` | 20 L/s, 200 and 100 mm | Velocities near 0.637 and 2.546 m/s, ratio 4 |
| `storage` | Capacity 20, release 4, interval 6 | Stored 16, released 23, spilled 6 m³ |
| `shade` | 45°, projection 1 m, gap 0.2 m | The top 0.8 m of the window is shaded |
| `sky` | Distance 3 m, opposite roof 9 m, street 9 m | The two limiting rays coincide |
| `headway` | First gap 6, arrival 7 minutes | Individual wait 13 minutes and mean 5.8 minutes |
| `walk` | 5 minutes at 80 m/min | 19 junctions, increasing to 27 with the second bridge |
| `mass` | Wing width 8 m, two storeys | Coverage 32%, floor area 400 m² |
| `carbon` | Retain 75%, repair 150, new 400 | 115 t CO₂e for partial reuse and 45 t CO₂e avoided |
| `phasing` | Survey 2, hall 8, annex 8 weeks | Two critical paths, both floats zero, completion at week 12 |

The browser commands in the [README](../README.md) load all Lab and lesson pages. A page can render successfully with a wrong numerical result, so retain independent checks of the equations.
