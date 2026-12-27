# Writing a Music Atlas chapter

## Keep the two editions aligned

Each course has an English record under `content/en/<course>/course.json` and a Chinese overlay under `content/zh/<course>/course.json`. Use the English record for the stable course slug, subject area, stage, order, prerequisite courses and chapter slugs. Keep chapter prerequisites in `course/chapter` form. Each chapter has a Markdown file of the same name in both directories.

Use the [First Sounds record](../content/en/sound/course.json) and [first lab](../content/en/sound/cycles.md) as working examples. A course's history entries feed the timeline. Include the date and scope of the evidence. A treatise's publication year dates its description of a practice. Preserve that distinction when discussing earlier traditions. Link to readable sources for further study in the references array.

## Plan the experiment and explanation together

1. Start with a musical observation or a numerical puzzle. Make the question answerable from the diagram, including for someone listening on a small speaker or reading in silence.
2. Define the symbols and units. Use two `:::definition` blocks with stable anchors. Explain a rule or model in `:::theorem`, which appears as a principle. Place a `:::proof` immediately after it to explain the reasoning. For conventions, show why the agreed rule leads to the result.
3. Include the chapter's working figure and an action in its caption. Give a value a reader can reproduce. State which variables to hold constant. See the [figure guide](WIDGET_GUIDE.md).
4. Build four examples with solutions and two quizzes with explanations. Change one assumption at a time, then examine an instructive failure in a warning. Put historical context in a history block.
5. Link the next useful experiment using a reference such as `[[sound/beats]]`. Finish with a summary and eight solved exercises of increasing difficulty. Supply a hint before each advanced solution.

A numeric check accepts one value in the stated unit. Keep exact answers where possible. For qualitative questions give a worked solution that explains the reasoning.

```markdown
:::exercise Two periods {level=1 check="10"}
How many milliseconds do two cycles at 200 Hz occupy?
:::solution
One period lasts $1000/200=5$ ms. Two last 10 ms.
:::
:::
```

Keep the order of numbered blocks, exercise checks, mathematical values, figure type and initial settings aligned between languages. Read the Chinese as a standalone text. Run `bash tools/check.sh <course>` in the atlas directory and inspect both rendered editions. Use the [README](../README.md) for a complete refresh.
