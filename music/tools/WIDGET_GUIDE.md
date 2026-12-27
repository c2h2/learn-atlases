# Music figures

All figures register through [music.js](../assets/js/widgets/music.js) and are described in [widgets-local.json](../data/widgets-local.json). Each lesson shares its slug with one Lab experiment. The group's bilingual name and its list of figure types belong in the [atlas specification](../../tools/atlas-specs/music.json).

| Course | Figure identifiers | What changes |
| --- | --- | --- |
| First Sounds | `cycles`, `levels`, `beats` | Period, pressure and intensity ratios, beat envelope |
| Pitch and Notation | `staff`, `keyboard`, `interval` | Clef, equal-tempered pitch and interval spelling |
| Rhythm and Metre | `duration`, `metre`, `cross-rhythm` | Durations, grouping and onset grids |
| Scales and Keys | `major`, `minor`, `pentatonic` | Diatonic spelling, raised degrees and modal centre |
| Tonal Harmony | `triad`, `inversion`, `cadence` | Quality, bass and voice motion |
| Tuning Systems | `ratio`, `cents`, `fifths` | Joint periods and tuning differences |
| Tone Colour | `partials`, `pitch-cue`, `envelope` | Harmonic weights, periodicity, attack and release |
| Instruments | `string`, `pipe`, `resonance` | Mode shapes, boundary conditions and bandwidth |
| Room Acoustics | `distance`, `reflection`, `decay` | Direct level, path delay and diffuse decay |
| Digital Audio | `sampling`, `bits`, `spectrum` | Alias, midpoint quantisation and short DFT |

## Embed a figure

Copy the catalogue's example settings. Use a localised caption and keep the type, parameter names and values unchanged across editions.

```markdown
:::widget resonance
q: 5
hz: 400
caption: Set the drive to 440 Hz and compare the gain at Q of 2 and 15.
:::
```

## Extend a figure

- Use the local `lab` helper with `field` and `menu` controls. Return `readings` for a numerical or textual equivalent. Coordinates refer to a 520 by 232 SVG view box. Include both languages in `tr` and `val` labels.
- The optional `sounds` list describes listener-selected demonstrations. One entry represents a single sounding event. Supply frequencies in hertz, linear component amplitudes and optional phases in radians. The existing player normalises component weights, ramps gains, allows interruption and handles browsers without Web Audio.
- Avoid relying on pitch audibility, absolute volume or colour alone. Include units, a control-independent reference where relevant and enough text to verify the prediction. The plotted pressure trace and the timing of a playback ramp serve different purposes.
- For each parameter give the type, default, English description and `zh_desc` in the local catalogue. Match the slider bounds and menu identifiers in JavaScript. Regenerate the atlas to refresh `data/widgets.json`.

## Reference checks

At 440 and 442 Hz the envelope has two maxima per second. C4 to E♭4 is a minor third. A 3 against 2 grid needs six cells. A 400 Hz resonator at Q of 5 has an 80 Hz bandwidth. A 700 Hz cosine sampled at 1000 Hz folds to 300 Hz. A 3-bit input of 0.30 yields code 101 and output 0.375. A 128-sample record at 1024 Hz has 8 Hz bin spacing.

Check each changed figure at both bounds and after Reset. Try a narrow viewport and dark mode with Chinese labels. Interrupt playback with the same button, a second demonstration, Escape and a parameter change. Confirm silence on page load and after navigating away. Run the [browser checks](../README.md) for both the Lab and the embedded lesson.
