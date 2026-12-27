# Writing a how-it-works lesson

Begin with a question about a familiar object. Trace one process through it.
Identify the input, the intermediate change and the output the reader can
measure. Stop at a clear boundary. For instance, the [bicycle](../content/en/machines/bicycle.md)
follows the chain and measures wheel travel, keeping the wheel circumference fixed.

## From mechanism to experiment

- Draw the device in a recognisable orientation. Use arrows consistently. When
  the diagram uses a different scale for distance and time, label what the motion
  shows and give the actual units with the readout.
- Include a calculation at the default setting. Use an independent check such
  as a limiting case, conservation law or dimensional analysis. Include at least
  one example in which a tempting inference fails.
- Specify which losses, delays and constraints are idealised. Describe the
  equipment at a conceptual level. Keep limits on real electrical, mechanical
  and transport systems visible in the chapter.
- Give a related milestone or invention its historical context. Identify
  measurements or claims traceable to course references. Distinguish assumed
  data from specifications of commercial devices.

## Content and translation

Each course has an English record in `content/en/<course>/course.json` and a
translated overlay in `content/zh/<course>/course.json`. Keep the chapter,
milestone and reference lists aligned by position. Each chapter has two full
Markdown files with matching section and exercise identifiers, configuration
keys, units and answer values. Use natural terms in both languages. For
example, distinguish pressure (压强) from force (力), and frequency (频率)
from angular frequency (角频率).

Follow the current pattern of indexed definitions and principles, a derivation,
four worked examples, one experiment with a prediction, at least one quick
check, model limits, a historical note, summary and eight solved exercises.
Use `check` for a uniquely determined number. Name the unit the checker expects
and round only the final result. Links to other chapters use the same course
and lesson slugs in both languages.

Run `bash tools/check.sh <course>` in the things directory. See the
[atlas README](../README.md) for full validation and the
[shared SVG guide](../../tools/DIAGRAMS.md) for controls and drawing conventions.
