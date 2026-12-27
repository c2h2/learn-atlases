# Writing a computer vision chapter

Lead with an observable problem. An example from [the halo lesson](../content/en/filters/sharpen.md) is how a sharpening filter can make a bright rim beside a dark edge. Ask the reader to predict a value before moving a control. A simple input with a known answer, such as one step between two constant regions, helps explain the behaviour of a much larger image.

## Bilingual structure

- Put chapter order, slugs, prerequisites, dated events and linked reading in `content/en/<course>/course.json`. Match the chapter, event and reference arrays in the corresponding `content/zh/` overlay.
- Use the same filename, block sequence, symbols, default values and exercises in both languages. Link with `[[course/chapter]]` to preserve the reader’s language.
- Define the quantities needed to state a principle. Use `:::definition` and `:::theorem` to index the terms and result. Give the calculation or argument in `:::proof` and state the model's limits in a warning. A short history block should connect an observation to a source.
- Give enough information in every exercise to solve it independently in Practice. Specify what number to enter, with units and rounding where relevant. Use numeric `check` for unambiguous answers. Offer a non-spoiling hint for challenging problems and a complete solution for every problem.

## Quantities and conventions

Identify the array shape, index order, coordinate origin and data range. For example, `a[y][x]` addresses a row and then a column. With a corner origin a pixel centre lies half a unit inside the cell. Say where you round. Rounding a sample for display can change an answer if it happens before the computation.

Specify the transfer function before mixing colours and whether alpha is premultiplied. When comparing filters give the kernel orientation, anchor, boundary rule and any clipping. When using the frequency domain state the transform scaling, sample spacing and frequency units. Include the full scale when calculating a signal-to-noise ratio that depends on it.

For geometric problems draw the axes and distinguish focal length in pixels from physical distances. In the rectified stereo example, use left minus right for disparity. A 600 px focal scale, 0.12 m baseline and 24 px disparity give 3 m of forward depth. Doubling disparity at fixed focal scale and baseline halves depth. Treat points with no match separately.

For learning problems identify the supervision, loss reduction, sampling unit and split. Explain how ties and empty classes are handled. For example, preserving scene identities across the two models in [the bootstrap lesson](../content/en/evaluation/bootstrap.md) is part of the statistical question. Use synthetic non-sensitive scenes with reproducible measurements. Keep comparisons conditional on those scenes.

## Integrating an experiment

Give the figure the chapter slug. Add it to the [atlas specification](../../tools/atlas-specs/vision.json) and register its group, title, description, defaults, units, ranges and bilingual labels in [the local catalogue](../data/widgets-local.json). Use `file` value `vision` and implement its calculation and drawing in [vision.js](../assets/js/widgets/vision.js) via `MA.diagram`. The `example` block supplies the parameter lines for both lesson widget blocks. Regenerate the catalogue and run the [build and browser checks](../README.md#regenerate-and-validate).

Check one starting measurement by hand and one case with a simple invariant. A constant field stays constant under a normalised average with repeated boundaries. Identical nonempty boxes have unit intersection over union. Test endpoints and degenerate cases deliberately. Display an explanation if a quantity is undefined. Verify that Compare, Reset, dark mode, mobile widths and Chinese labels preserve both the diagram and the numbers.

## Maintaining the parts workshop

The `workshop` field in the [specification](../../tools/atlas-specs/vision.json) associates the bilingual button with Binary Shapes. The generated atlas, course and lesson pages link to [workshop.php](../workshop.php). Keep static labels in its paired translations and dynamic labels in [workshop.js](../assets/js/workshop.js). The CSS lives in [workshop.css](../assets/css/workshop.css). The six thumbnail canvases hold unannotated full-resolution stage data. Draw interactive marks separately so a PNG contains the entire clean raster.

[tray.js](../assets/js/tray.js) is the numerical source of truth for Node and the browser. The seed fixes jittered part geometry, material, texture, dust and a Gaussian noise field. Keep independent random streams so a change in noise strength leaves the geometry alone. Pixel centres decide membership, with the holes explicitly excluded. Blur and repeated-edge filtering operate on channel codes. The local integral-image mean instead clips a 51 × 51 window at the image boundary. Thresholds use strict greater-than. Morphology assumes background beyond the frame.

The detector can see only its input image and controls. The hidden part IDs and true mask enter the evaluation after region filtering. Keep the 8-connected label image for the probe and count explanation. Link a part and a retained region once if they share any pixel. The number of links is both the number of represented parts plus extra fragments and the number of non-stray regions plus joins. Thus the displayed count is the true count minus lost parts plus extra fragments minus joins plus stray regions. This is an accounting identity. Even a single shared pixel creates a link, so it cannot establish a high-quality instance match.

When changing the simulator, check the worked values on the page and in the [README](../README.md#workshop--数清盘中的零件). Preserve versioned rerun links or explicitly handle migrations. Check both challenge trays after altering any default. The 92% threshold applies to the unrounded mask IoU on each tray alongside an exact count. Run `node tools/workshop-check.js` and `node tools/workshop-check.js --browser` from the atlas directory. The browser command uses the same server and Chromium configuration as the lesson checks.
