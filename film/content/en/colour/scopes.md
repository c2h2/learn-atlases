A thin bright line appears near the top of the waveform just as the ferry passes. Is it the beacon, a reflection on the water or a white scratch in the sky? Moving a cursor across the picture can narrow the search. Reading the line as though it were a miniature picture can send you to the wrong height. Build a scope by hand to learn which position survives the measurement.

## Stack samples by column {#section-1}

::: definition Luma signal {#scopes-1}
A **luma** signal is a weighted combination of encoded colour channels under a specified convention. The lab starts with assigned scalar levels from zero to 100 percent, so no colour conversion is needed. A change of ten points on this scale need not mean a ten percent change in scene light.
:::

::: definition Waveform display {#scopes-2}
For each image column, the waveform plots every measured signal value at the corresponding horizontal scope position. Higher signals appear higher on the scale. Different rows with the same column and level contribute at the same location. Many instruments can show repeated contributions as greater trace intensity.
:::

::: theorem Row order is lost {#scopes-3}
A column waveform that records the count of samples at each level is unchanged by any reordering of rows within that column. The lab further simplifies the display by drawing occupied levels as lines without encoding their counts.
:::

::: proof
For a column $x$ and level bin $k$, count one for each row $y$ whose value lies in bin $k$. Permuting the rows changes the order of those additions, leaving their sum unchanged. The argument holds for each bin and column separately. A shape can move vertically while preserving a complete waveform. A horizontal move usually changes which columns receive its levels.
:::

::: example Read one column by hand {#ex-scopes-1}
A column contains levels 75, 75, 90, 75, 20 and 20 from top to bottom. Sketch its waveform contributions.
::: solution
Place three hits at 75, one at 90 and two at 20, all at the same horizontal position. The strongest count is at 75 and the highest signal at 90. Exchanging the third and sixth samples leaves these counts unchanged.
:::
:::

::: widget scopes
sky: 75
pier: 20
patch: 65
caption: Start with sky at 75, pier at 20 and patch position at 65. Slide the patch to 30. Predict where its short trace moves and which two lines remain stationary. Raise the sky to 90, then to 95. Check how the patch can merge with a longer trace and then appear below it.
:::

## Find the columns that need inspection {#section-2}

::: example Locate the lab patch {#ex-scopes-2}
The patch is six percentage points wide and centred at 65 percent of picture width. On a 1920-column equivalent frame, which region should be examined?
::: solution
The boundaries are 62 and 68 percent. Multiplying by 1920 gives continuous locations 1190.4 and 1305.6. Inspect approximately columns 1190 through 1305. A precise inclusion rule depends on the chosen pixel-centre convention.
:::
:::

::: example Two levels at one height {#ex-scopes-3}
Set sky to 90 and keep the patch at 90. How can you locate the patch using the waveform alone?
::: solution
The patch and sky have the same assigned level. Replacing a portion of sky by equal values changes no sample in the luma chart. The waveform alone cannot identify it. Use an independent matte or temporarily change one contribution in the test composition.
:::
:::

::: example A signal gap and a light ratio {#ex-scopes-4}
Sky is at 75 and pier at 20. What can you conclude about their difference and exposure ratio?
::: solution
The separation on this chart is 55 percentage points. The ratio of signal numbers is 3.75. Converting that ratio to stops of incident light requires a known transfer function and appropriate scene assumptions. A waveform of a graded output alone does not supply those.
:::
:::

## Localise a problem through time {#section-3}

::: application Investigate a bright trace
Pause a practice clip as the trace appears. Mark its horizontal span and inspect that strip of the image from top to bottom. Isolate the sky and water in turn using viewing masks or cropped diagnostic copies. Recheck adjacent frames. If the trace follows the ferry horizontally, compare the hull and its reflection. If the trace stays at one column while the picture moves, inspect an overlay or fixed defect.
:::

Check a second view of the signal before reducing exposure. A red channel can reach a processing limit while the weighted luma stays below the top of its scale. An RGB parade shows separate channel traces. Compare them with the same input path, frame and range setting. Otherwise an apparent difference may simply come from measuring different stages.

::: warning A flat line can be intentional
The lab sky is uniform by construction. A flat trace at a high level is compatible with that uniform sky as well as with a clipped region that lost detail. Inspect source values and a less compressed transform. Record which scale and signal the instrument was displaying. These percentages are classroom levels with no delivery limits attached.
:::

::: history Waveforms in the equipment rack
The [VintageTEK museum’s television collection](https://vintagetek.org/television-products/) describes the 527 waveform monitors in the 1961 catalogue. The instrument made signal level visible to an operator working alongside the picture. Modern software scopes retain that separation between the image and a measured trace.
:::

::: quiz
Which information can you directly recover from the position of a single trace point?

- [ ] The exact pixel row
- [x] The horizontal position and signal level
- [ ] The lens aperture
::: solution
The horizontal axis carries position. The vertical axis carries the measured signal.
:::
:::

Place matched samples from neighbouring shots side by side in [[colour/matching]].

::: summary
- Follow a column from picture to scope.
- Read height as signal level.
- Use masks or separate channels to resolve ambiguity.
- Check the measurement stage and range.
:::

## Exercises {#exercises}

::: exercise {#try-scopes-1 level=1 check="55"}
Find the separation in percentage points between levels 80 and 25.
::: solution
Subtract $80-25=55$.
:::
:::

::: exercise {#try-scopes-2 level=1 check="480"}
A patch centre lies at 25 percent of a 1920-wide raster. Give its continuous horizontal location in pixels from the left edge.
::: solution
Multiply $0.25(1920)=480$ px.
:::
:::

::: exercise {#try-scopes-3 level=1 check="3"}
A column contains levels 10, 20, 20, 10, 60. How many distinct heights appear?
::: solution
The occupied levels are 10, 20 and 60, giving three heights.
:::
:::

::: exercise {#try-scopes-4 level=2}
A six-point patch centred at 30 percent moves to 70 percent. Where are its new boundaries?
::: solution
Add and subtract half the width at the new centre. The endpoints are 67 and 73 percent.
:::
:::

::: exercise {#try-scopes-5 level=2}
A uniform patch moves down within a uniform background without clipping its outline. Must its waveform change?
::: solution
No. If each column retains the same number of patch samples and background samples, the trace and counts are unchanged.
:::
:::

::: exercise {#try-scopes-6 level=2}
A bright trace spans the full width at level 90. Does that prove every pixel is at 90?
::: solution
It proves that each represented column contains at least one such sample. Other rows may have additional levels.
:::
:::

::: exercise {#try-scopes-7 level=3}
Construct two different two-column, two-row pictures with identical column waveforms but different horizontal edges.
::: hint
Keep each column's pair of levels fixed.
:::
::: solution
Use rows $(20,20)$ and $(80,80)$ in one image, then $(20,80)$ and $(80,20)$ in the other. Both columns always contain one 20 and one 80. Only the first image has a continuous horizontal boundary between uniform regions.
:::
:::

::: exercise {#try-scopes-8 level=3}
A two-pixel highlight disappears from a reduced-resolution scope. Design a test for a sampling issue.
::: hint
Change the monitoring resolution without changing the source.
:::
::: solution
Read source pixels at full scale and crop around the suspected columns. Compare a full-resolution waveform with the reduced trace on the same frame. If the signal returns in the detailed view, investigate scope subsampling before changing the grade.
:::
:::
