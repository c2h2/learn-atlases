# Writing a food science lesson

Choose a change a cook can see or measure. A good first question has two plausible
explanations. For instance, noodles may weigh more because they absorbed more water
or because more water clings to the outside. Say what observation would distinguish
the two. Use the [noodle chapter](../content/en/starch/noodle.md) as an example.

## Make the experiment reproducible

- Define the boundary of the system. Name every mass, heat source and loss that
  crosses it. Include the mass of a solute in the mass of the solution.
- Mark illustrative parameters as assumptions. Give the starting conditions,
  units, reference concentration or mass, and the range of validity of an equation.
- Check the widget at its default settings against a worked example. Ask the reader
  to change one control and predict which reading will remain fixed. Explain where
  simplified calculations cease to apply in the kitchen.
- Use a labelled calculation for a model, a source for a claim about real food
  and current public guidance for handling food. Avoid using a simulated temperature,
  a visual cue or an elapsed time to decide whether food is safe to eat.

## Keep the two editions aligned

The course lives in `content/en/<course>/course.json`. Its counterpart under
`content/zh/` translates the display fields in the same order. Chapter names,
dependencies, reference order, years and Lab identifiers come from the source
record. Write a complete Markdown lesson in each directory.

Match section and block identifiers, numeric answers and configuration keys.
Translate the question, reasoning, hint, solution and diagram caption. For
example, 加水率 compares water with flour, while 水的质量分数 compares it with
the whole dough. Use 百分点 for a difference between percentages.

## Chapter checklist

The current chapters each include at least three indexed statements, a short
derivation, four worked examples, one experiment, a quiz with an explanation,
a caution, a historical note, a summary and eight exercises with solutions.
For a numerical check, ask for one quantity in explicit units. Add a hint to
the challenging exercises. Keep important limits visible outside a collapsed
solution.

Use `bash tools/check.sh <course>` from the food directory. Follow the full
[build and browser checks](../README.md) after changing an experiment. See
[the shared SVG guide](../../tools/DIAGRAMS.md) for the figure API.
