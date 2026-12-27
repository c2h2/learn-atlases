# Writing a Civil chapter

Begin with a decision a reader can picture. In `rain/storage`, an apparently empty part of a tank seems to contradict a report that it overflowed. The six-step ledger resolves the puzzle and makes the difference between current storage and cumulative overflow testable.

## Construct the lesson

1. State the observation, units, boundary and simplifying assumptions before introducing a formula. Keep the question answerable from the chapter.
2. Define two or more quantities using `:::definition`. State a testable relationship with `:::theorem` and show why it holds in a following `:::proof`. These appear as Principle and Reasoning. The definitions and principles feed the subject index.
3. Give four worked `:::example` blocks. Each has its own nested `:::solution`. Include a calculation, a changed input, a limiting case and a reason to question the result.
4. Place a `:::widget` beside the first experiment. Ask for a prediction, a specific control change and an observation. The caption should explain any vertical exaggeration or schematic scale.
5. Include a `:::quiz` with marked options and an explanation in `:::solution`. Put the model's limits in `:::warning`. Use a specific, sourced `:::history` paragraph and a short `:::summary` list.
6. Provide eight `:::exercise` blocks with worked solutions. The current chapters progress through three direct calculations, three applications and two interpretation or synthesis tasks. Give a hint for each demanding task. Use `check` for a unique numeric answer and state the expected units in the question.
7. Finish the Chinese pair, verify every number independently and compare the two versions in the browser. A successful parser check establishes syntax and structure. It cannot judge a physical assumption.

A compact exercise from the tank model uses a numeric answer and makes the time unit explicit.

```md
:::exercise After the rain {level=2 check="40"}
The tank holds 16 m³. It releases 4 m³ every ten minutes with no new inflow. How many minutes until empty?
:::solution
Four ten-minute intervals remove the 16 m³. The elapsed time is 40 minutes.
:::
:::
```

## Cross-references and sources

Use `[[rain/storage]]` for a link to another lesson. Record prerequisite chapters in the English course's `requires` arrays. Check that a student can follow those dependencies in order. Keep the course-level routes in the spec consistent with those links.

Give at least three dated events in the course record. Use a museum, library, primary publication or technical institution for dates and claims. Place the link beside the historical statement and use the recommended readings to explain which deeper question each source helps answer. A classroom geometry can borrow an idea from a building while using wholly fictional dimensions. Make that distinction explicit.

The level-specific word targets are in the subject spec. Run `bash tools/check.sh <course>` from the Civil directory after editing a pair. The complete build and browser checks are in the [README](../README.md).
