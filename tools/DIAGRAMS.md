# Authoring the shared SVG experiments

Food Science, How Things Work, Computer Vision, LLM Training, Film, Digital
Music Creation and Minerals use the `diagrams` setting in their
[specifications](atlas-specs/). Each atlas keeps
its drawings and equations in `assets/js/widgets/<subject>.js`. The generator
copies [diagrams.js](diagrams.js) and appends [diagrams.css](diagrams.css)
to the subject stylesheet. Edit those shared sources to change the controls.

## Add a model

1. Give the experiment a unique slug matching its chapter. In `data/widgets-local.json`
   set its `file` to the subject module name and `group` to a key from the
   specification's `lab_groups`. Include an English and Chinese title and description.
   List the slug under `widgets` in the specification.
2. Give each numeric parameter a `min`, `max`, `step`, `default`, `label`,
   `zh_label`, `desc` and `zh_desc`. Supply `unit` and `zh_unit` for measured
   quantities. Set `example` to the initial line-separated configuration. Pick
   defaults that lie on the slider steps.
3. Register the drawing in the subject module. The function receives the current
   values, SVG drawing helpers, a measurement callback and elapsed animation seconds.
   Here is the shape of a model for a straight path at constant speed.

   ```js
   D('distance', ({speed, duration}, p, read) => {
     const distance = speed * duration;
     p.arrow(40, 115, 440, 115, p.blue);
     p.text(240, 92, f(distance) + ' m');
     read('Distance|路程', f(distance) + ' m');
   });
   ```

   The coordinate system is 480 by 220. The arrow in this example shows direction
   only. Mark schematic lengths clearly when readers could take them for a scale.
   Use the palette on `p` so text and strokes follow the page theme.
4. Set the third argument of `D` to `true` only if motion explains the phenomenon.
   Use elapsed time for animation and leave the numeric readings stable unless the
   quantity itself varies with time. The shared controls handle visibility, pausing,
   reset, comparison and accessible value labels.
5. Embed the same widget in both language versions, with equivalent settings and
   a caption that asks readers to change one input and compare a specific result.
   Re-run `tools/mkatlas.py` with the subject specification to refresh
   `data/widgets.json`. The `lesson_labs` setting adds two-way navigation for
   experiments and chapters with matching slugs.

## Try the controls

Use a slider or type a value in the adjacent field. A valid entry updates
the drawing as you type. Enter commits a value to the nearest permitted step,
and Escape restores the value from the start of the edit. Compare keeps the
current inputs and readings visible as a reference. The drawing continues
to reflect the live controls. Reset clears the comparison and returns to
the settings used when the figure opened.

Open Lab carries the live settings from the chapter. In the Lab, moving a
slider also updates the configuration and language link. If you edit the
configuration by hand, the text stays intact until you choose Redraw.

## Add a project or an exact answer

Set `"workshop": ["studio", "Watch and edit The Last Lamp", "观看和剪辑《最后一盏灯》"]`
as in the [film specification](atlas-specs/film.json) to link the home page,
one course and its chapters to an authored `workshop.php`. The first item is
the course slug. Call `page_head` with the active key `workshop` to include
`assets/css/workshop.css`. The generator preserves the project files.

Use `"exact_checks": true` when answer keys give exact numeric results,
including finite decimals. The checker allows an absolute error of
`1e-6` or eight times machine epsilon times the magnitude of the expected
answer, whichever is larger. Specify any rounding in the exercise itself.
See the [LLM Training guide](../training/README.md) for the optional
`python_examples` archive, notebook runs and measured outputs.

## Check the model

Calculate an independent reference result by hand. Check all corners of the input
range and a value just below and above every change of formula. Handle zero flow,
empty sets and physically impossible inputs explicitly. Check mobile widths, both
languages and both themes. Try keyboard operation, redraw a custom Lab configuration,
save a comparison, change a slider and reset. Run the full checks in the subject
README before publishing.
