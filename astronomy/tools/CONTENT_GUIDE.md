# Writing an astronomy chapter

Start with a measurable quantity and a question it could answer. In [the parallax lesson](../content/en/distances/parallax.md), a tiny change in direction becomes a distance only after identifying the baseline. Give the reader a prediction to test before moving a control.

## Matching the two languages

- Maintain `content/en/<course>/course.json` and its Chinese overlay under `content/zh/`. The English record owns the chapter slugs, prerequisites, authors and historical years. Keep the Chinese chapter, reference and event arrays in the same order.
- Use the same chapter filename and the same sequence of numbered blocks in both languages. Link with `[[course/chapter]]` so the interface selects the reader’s language.
- Define symbols and name units on first use. Distinguish angular separation, orbital semimajor axis, distance to a source and its physical radius. When converting Gyr to 亿年, multiply the number by ten.
- Use `:::definition` for quantities and `:::theorem` followed by `:::proof` for a relation and its derivation. State the approximations in the relation. Link a primary source or textbook when starting from a result beyond the course.
- Write every exercise so it works alone in Practice. Include needed constants, the model and the requested units. A numeric `check` accepts the number in those units. Put a hint before the solution for level 3.

## Working with observations

Indicate the observer’s frame and sign convention for velocities, angles and phases. Specify whether a plotted spectrum is per frequency or per wavelength. Identify the passband for magnitudes, or state that all wavelengths are integrated. Mark synthetic examples clearly. For an actual measurement, include an accessible source, epoch where relevant and precision justified by the data.

## Testing an experiment

The chapter slug doubles as the figure type. Register the bilingual title, description, group and numeric defaults in [the local catalogue](../data/widgets-local.json). Add its type to [the atlas specification](../../tools/atlas-specs/astronomy.json) and implement the slider ranges, graphics, labels and live quantities in [the local module](../assets/js/widgets/astronomy.js). Match the default settings and units to the widget blocks in both lessons.

Check a numerical example by hand. Try each control at both extremes and then reset it. Look for singular cases, clipped legends and invalid values. For a circular transit with zero impact parameter the depth should equal the squared radius ratio. For matter–radiation equality both densities should cross at the predicted redshift. Finally run the [build and browser checks](../README.md#regenerate-and-validate).
