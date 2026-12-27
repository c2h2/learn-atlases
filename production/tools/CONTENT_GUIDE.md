# Writing production workshops

Start with a specific decision in a session. For instance, a fader reads −10 dB but a hard-clipped attack still sounds rough. Ask the reader where to measure next. Use [Trace gain through a channel strip](../content/en/console/gain.md) as a complete example.

## Build the paired lesson

1. Add the chapter to `content/en/<course>/course.json`. Choose a unique slug for both the lesson file and the lab type. List each dependency as `course/lesson` in `requires`. Add the translated chapter record at the same position in the Simplified Chinese course file.
2. Write `content/en/<course>/<slug>.md` and `content/zh/<course>/<slug>.md`. Keep index IDs, widget settings, links, numeric checks and the order of corresponding examples and exercises aligned. Adapt the prose for each language. See [中文写作说明](TRANSLATION_GUIDE_ZH.md).
3. Give the problem a practical context. In these workshops the learner uses their own recording, event, patch or print. Describe what to keep fixed and a change that can be reversed.
4. Define the controls and units. State one useful relationship and explain why it works, including conditions under which it breaks down. Show the reader how to reproduce a number with a named setting.
5. Use four worked examples, including a diagnostic case, a choice between settings and a boundary condition when possible. Include a quiz, a short linked technical or historical note, a practical DAW assignment, limitations, a summary and eight solved exercises. Give harder problems useful hints.
6. Put the lab near the idea it tests. Match its defaults to the initial worked example. Ask for a prediction and describe what should be visible. Explain how listening relates to the diagram and give a silent way to reach the same learning goal. See the [figure guide](WIDGET_GUIDE.md).

## Block conventions

Use Markdown paragraphs and level-two headings. The engine indexes definitions and principles by their identifiers. The source token `theorem` appears as “Principle” in the production interface, with a following `proof` rendered as “Why it works”. Use inline KaTeX between single dollar signs. Write complete chapter links as `[[console/gain]]`.

```md
:::definition Linear gain {#def-linear}
A fixed gain multiplies every sample by a common factor.
:::

:::theorem Consecutive gain changes {#the-product}
Two gains in a linear path add when expressed in dB.
:::

:::proof
Sample multipliers combine by multiplication. Taking the logarithm converts the product into a sum.
:::

:::example A quieter copy
A peak at −8 dBFS passes through a −3 dB fader. What comes out?
:::solution
The output peak is −11 dBFS.
:::
:::
```

The final `## Exercises` heading follows a `summary` block. Use levels 1 through 3. For a single exact numeric answer, state the unit in the question and store the numeric value in `check`. A judgement, diagnosis or task with multiple sensible solutions should have a worked answer without a numeric check.

```md
:::exercise Recover the gain {level=3 check="-3"}
A linear stage takes a peak from −8 to −11 dBFS. Find signed gain in dB.
:::hint
Take output minus input.
:::
:::solution
Subtract −8 from −11 to obtain −3 dB.
:::
```

## Technical review

- Check each numeric example independently at full precision. Round for display only. Keep dB changes distinct from levels in dBFS, dBTP and LUFS. State the RMS reference, integration window and other meter conventions.
- Distinguish a duration from a location on a ruler. Record whether a range excludes its end and which event is numbered zero. Give all durations in one unit before substitution.
- Document the signal path in words. Say which parameter receives the event, what reaches the detector, where a send taps the path, and what processing occurs before each meter.
- Use direct links to the manuals, publications or engineering notes that support specialised claims. Keep edition-specific observations attached to the correct edition. Each course has at least three dated events and three linked readings.
- Read the paired workshop with audio disabled. Verify that a learner can answer the quiz and exercises from the explanations and measurements.

Run `bash tools/check.sh <course>` within the atlas after editing. Finish with the full build and browser checks in the [README](../README.md).
