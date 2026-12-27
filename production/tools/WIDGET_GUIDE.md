# Building a production experiment

The [production renderer](../assets/js/widgets/production.js) contains the drawing helpers, short listening player and one `lab` registration for each chapter. The shared `MA.diagram` implementation owns the controls, SVG canvas, current readings, saved comparison and Reset. Its generated copy is `assets/js/diagrams.js`. Shared files are refreshed by the repository generator.

## Add a type

1. Choose a unique chapter slug and use it as the figure type. Add it to the `widgets` list of [the specification](../../tools/atlas-specs/production.json). The course slug is the group key in `lab_groups` and `lab_groups_zh`.
2. Add the matching record to [widgets-local.json](../data/widgets-local.json). Use `file: "production"`, the course group, English and Simplified Chinese titles and descriptions, and a `params` entry for each control. Use `int` or `num`, suitable minimum, maximum, step and default, and both language variants of label, unit and description. The example string has one parameter assignment per line. Its values provide a reproducible starting point.
3. Implement the calculation once in the local renderer. Use it to draw the response and compute the displayed measurements. Keep unrounded values for all decisions and format at the final readout. For the general shape, see `pan` for stereo gains, `gate` for decisions on successive blocks, and `handoff` for a silent file-size calculation.
4. Embed the type with the example settings in both languages. The title and caption should refer to the displayed controls. Use the matching slug to let the chapter and its standalone experiment link to each other.

```md
:::widget pan
title: Place a mono source in stereo
position: 50
law: 1
caption: Save the centre reading with Compare. Switch the law to zero and check the new total power.
:::
```

## Drawing and accessibility

- Draw within the 480 by 220 SVG view box. Keep the principal decision visible at phone width. Provide numeric results and labels alongside colour and shape. Use the theme colours on the drawing object for both light and dark modes.
- A renderer receives the current parameter object, a drawing object and a readout callback. Supply bilingual labels such as `Left|左` to `p.text`, `read` and the listening helpers. Use `tr` before concatenating a translated phrase and a numeric value.
- Label schematic axes or fixed reference data in the lesson. Identify any display floor, assumptions about equal-amplitude sources, or difference between a representative waveform and the test signal.
- Draw and measure correctly for zero, cancellation and the control boundaries. A level of zero amplitude can be shown as −∞ dB. Do not pass an infinite coordinate into SVG.
- Keep the calculation free of changing random state. The local noise helper accepts an index so that two comparisons can use the same test data.

## Listening tests

Return an array of short `signal` descriptors from a renderer when a listening test clarifies the measurement. The callback receives time in seconds, channel index, sample index and actual sample rate. Omit the return value for a silent figure. The player prepares audio only when the reader chooses a button. A short edge ramp and conservative playback gain are applied centrally.

Use isolated test signals and bounded levels. Check the largest possible sample across all control settings. For a before/after test apply a common scale to the pair if needed to fit inside unit amplitude. The final clamp is a fallback. Normalising the two paths independently can erase the difference the exercise is intended to reveal. Explain whether the test preserves peak, RMS or relative gain.

A renderer should keep the same number and order of listening buttons while controls change. Stop, Escape, hiding or leaving the page, a redraw and a new listening action terminate the active test. Describe intentional silence explicitly. A reader should always be able to confirm the result using a graph or readout.

## Signal chain workshop

The [workshop](../workshop.php) combines a fixed oscillator family, filter, envelope, panner and gain stage. Its entry point is the `workshop` field for `synth` in the atlas specification. The bilingual [control definitions](../data/workshop.json) drive both the sliders and the editable numbers. The [signal module](../assets/js/workshop-signal.js) is shared between the browser and Node. The [interface](../assets/js/workshop.js) handles controls, SVG, files and optional monitoring. The signal module never creates an audio device.

### Reproduce a reading

1. Generate eight zero-phase sines at multiples of the chosen fundamental with weights `1/k`. Scale the sum by `0.5 / sum(1/k)` to bound the source magnitude by 0.5. Every permitted pitch is a multiple of 20 Hz, so reusing the first 50 ms gives a continuous waveform. A sends the same samples to both channels with gain `1/√2`, a 5 ms rise and a 20 ms fall after the 800 ms gate.
2. For B, start the one-pole filter at zero. Set `u = 1 − cos(2π × cutoff / 48000)` and `a = 1 + u − √(u × (u + 2))`. The recurrence `y[n] = (1 − a)x[n] + a y[n−1]` has unit DC gain. The chosen root satisfies `(1 − a)² = 2au`, which puts half power at the stated cutoff. See [first-order digital low-pass filters](https://www.moseleyinstruments.com/blog/first_order_lowpass/).
3. Multiply B by a linear attack, decay, sustain and release envelope. The maximum attack plus decay is 550 ms. Release starts at 800 ms and ends by 1400 ms, leaving at least 100 ms of silence. For pan `p` in percent, use `θ = π(p + 100) / 400`, then multiply by `cos θ` on the left and `sin θ` on the right. The two squared coefficients sum to one. Apply `10^(gain/20)` to both. This follows the mono input law in [W3C Web Audio, section 6.3.3](https://www.w3.org/TR/webaudio-1.0/).
4. Round to signed 16-bit integers without dither for a repeatable exercise. Divide by 32768 when converting back to normalized samples. Channel peaks are maxima of absolute values. Stereo RMS includes all 144,000 channel samples, silence included. Meter reference is unit amplitude. These meters do not estimate intersample peaks or loudness.
5. Sum the two channels and project onto sine and cosine at the eight known frequencies from 650 ms inclusive to 750 ms exclusive. This is a stationary region with complete periods. Divide each magnitude by its own take’s fundamental magnitude before converting with `20 log10`. Common scaling cancels. Small residual changes with gain or pan come from integer rounding. If the allowed pitches or times change, recheck coherence and leakage with the [Chalmers DFT window notes](https://appliedacousticschalmers.github.io/scaling-of-the-dft/notes_on_windows/).

The full waveform shows minima and maxima of each 480-frame block. The two-cycle view draws individual samples starting at frame 33,600. Signals share one vertical scale. The challenge uses the same tenth of a decibel shown in the UI. Its four tests cover the envelope, the change in relative eighth-harmonic level, the right-minus-left peak difference and the larger sample peak. The solved patch and the 400 Hz follow-up are both in the regression test.

### Playback and files

- Only **A** and **B** may create an audio context. Each audition gets one [AudioBufferSourceNode](https://developer.mozilla.org/en-US/docs/Web/API/AudioBufferSourceNode), a 0.1 monitor gain and the selected stereo buffer. Stopping invalidates any pending resume and quickly fades an active source. Hiding the page or changing a setting stops the test. Keep graphs and exports available in browsers without Web Audio.
- The [WAVE file](https://mmsp.ece.mcgill.ca/Documents/AudioFormats/WAVE/WAVE.html) contains the same B integers used for the plots and meters, before monitor attenuation. The 44-byte RIFF header precedes 72,000 interleaved left/right pairs in little-endian PCM, giving 288,044 bytes. The file is unnormalised and has no metadata chunks.
- Project files use the format identifier `atlas-tone-v1`. Load at most 8,192 bytes. Check the format, fixed audio properties and all eight numeric controls before applying a project. The `#tone1=` fragment uses control order from the definition file. Version both formats if that order, the signal design or value meanings change. Project and link restoration stay silent.

## Verification

Run the build and browser steps in the [README](../README.md). Check a worked number independently, compare a control endpoint with its limiting case and confirm the caption still names a meaningful experiment. For example, set equal left and right levels at 180° in `mono` and verify zero mid amplitude. In `stems` remove only the return and confirm the residual is about −21.43 dBFS RMS. Check both languages and both themes before changing a shared helper.

For the workshop, run `node tools/workshopcheck.js --dsp` from `production/` to check all 256 endpoint combinations, the filter response, panning, gain, project validation and each exported sample. Run `node tools/workshopcheck.js` against the local site for controls, layout, language switching, file downloads and playback. A muted browser checks the actual audio buffers. Listen separately at low volume if you change the sound design.
