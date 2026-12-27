A six-second rehearsal contains a wide view, a detail of a latch and a reaction. The edit needs to show the instant when the latch releases. Add up all the usable footage and it almost fills six seconds. Lay it against a common action clock and a worse problem appears. The end of one view overlaps the next, yet the release itself has no usable angle.

This is a practice action of 144 frames at 24 fps, distinct from the finished short. Pretend the action repeats identically for each angle or that all three cameras run at once. Label the first instant of action zero in every take. We will compare which views are available for each frame before choosing any actual cuts.

## Draw an availability chart {#section-1}

::: definition Coverage {#coverage-1}
**Coverage** gives the editor views from which to construct a scene. A master establishes the broad action. An insert isolates a detail. A reaction gives attention to a response. In this lab each bar represents only the usable portion of a view. A long recorded master may have a short usable stretch.
:::

::: definition Common action time {#coverage-2}
**Action time** locates an event within the represented action. The final edit can omit, repeat or stretch that event. The chart asks a prior question. If a particular instant must be represented at its original time, which angles could supply it?
:::

The master starts at zero and ends at an adjustable boundary. The insert lasts 36 frames from a movable start. The reaction begins at another movable boundary and continues to 144. Read intervals as including their start and excluding their end. For instance $[48,84)$ includes frame 83, and frame 84 belongs to whatever follows.

::: theorem Count unique instants {#coverage-3}
At each frame index count the available views. The number of indices with a positive count plus the number with count zero is exactly 144. Indices with at least two views form the region of editorial choice.
:::

::: proof
Each frame belongs either to the union of the three intervals or to its complement. These two groups are disjoint and exhaust the timeline. Adding individual clip lengths counts a frame once per available angle, which overstates unique time whenever intervals overlap.
:::

::: example The default edit {#ex-coverage-1}
The master ends at 56, insert starts at 48 and reaction starts at 96. Where is the missing action?
::: solution
The first two views share indices 48 through 55 and cover $[0,84)$ together. The reaction covers $[96,144)$. Frames 84 through 95 have no view. Twelve missing frames represent half a second. Only 132 unique frames are covered.
:::
:::

::: widget coverage
end: 56
start: 48
reaction: 96
caption: Compare the three rows with their union. Save the default readings. Bring the reaction start forward to 84, predicting zero gaps and eight frames of choice. Then set the insert to 56 and the reaction to 92. Is a fully covered timeline always equally flexible?
:::

## Ask what each frame shows {#section-2}

::: example Complete with no choices {#ex-coverage-2}
With boundaries 56, 56 and 92, which cuts could move without omitting or repeating time?
::: solution
The master meets the insert at 56. The insert ends exactly where the reaction starts at 92. Every frame has a view, yet no index has an alternative. A straight cut preserving every instant has to switch at the two boundaries.
:::
:::

::: example An overlap of three {#ex-coverage-3}
Set master end to 96, insert start to 68 and reaction start to 80. How much choice exists?
::: solution
At least two views exist from 68 through 103, or 36 frames. All three are available on $[80,96)$, which spans 16 frames. Those sixteen contribute once each to the multiple-choice count.
:::
:::

::: quiz
What information is absent even when the gap count is zero?

- [ ] Whether every index has an angle
- [x] Whether any angle shows the essential detail clearly
- [ ] How many frames the trial lasts
::: solution
An available response shot can conceal the mechanical action the editor needs.
:::
:::

::: example Save the release {#ex-coverage-4}
The release is at frame 88 and must be seen in the insert. Keep the master end at 56. Find a complete plan.
::: solution
Start the insert at 56. It lasts through frame 91 and includes the release. Start the reaction at 88, leaving four overlapping frames. A cut at 89 preserves the release in the insert and the response immediately afterwards.
:::
:::

::: application A continuity report for the editor
Mark the first contact, release and first visible response on three small drawings. Give each an action frame. Colour the intervals in which each view actually shows the required information. Submit a cut list and a second version that omits six frames deliberately. Explain how the shorter edit changes the weight of the pause.
:::

::: warning Performances vary
When two takes differ in timing, matching timecode alone may jump from a closed latch to an already empty housing. Compare the physical state on both sides of a proposed cut before trusting the chart.
:::

::: history More than one view
A [Library of Congress essay on early film editing](https://loc.gov/static/programs/national-film-preservation-board/documents/evidence.pdf) traces changes in American cinema around 1907 to 1913. Cutting between parallel actions gives the audience access to events that a single fixed viewpoint cannot contain.
:::

::: summary
- Align views by action time.
- Take the union to find coverage.
- Count each shared frame once.
- Check the detail at the chosen cut.
:::

## Exercises {#exercises}

::: exercise Run time {#try-coverage-1 level=1 check="6"}
At 24 fps, how many seconds do 144 frames occupy?
::: solution
Divide 144 by 24 to obtain six.
:::
:::

::: exercise Insert boundary {#try-coverage-2 level=1 check="84"}
An insert starts at 48 and lasts 36 frames. At which boundary does it end?
::: solution
Add 36 to 48 to get 84.
:::
:::

::: exercise The last included frame {#try-coverage-3 level=1}
Does an interval ending at 84 include frame 84?
::: solution
No. Its final included index is 83.
:::
:::

::: exercise Shared action {#try-coverage-4 level=2 check="8"}
The master ends at 56 and the insert starts at 48. How many frames do they share if the insert ends at 84?
::: solution
The intersection runs from 48 to boundary 56, or eight frames.
:::
:::

::: exercise Moving the gap {#try-coverage-5 level=2 check="4"}
With settings 56, 60 and 96, how many frames are missing?
::: solution
Indices 56 through 59 are uncovered. The insert ends at 96, so there is no later gap.
:::
:::

::: exercise A cut on frame 88 {#try-coverage-6 level=2}
If the reaction begins at 88 in the edit, which angle supplies frame 88?
::: solution
The incoming reaction supplies it. The outgoing shot ends with 87.
:::
:::

::: exercise Twelve missing frames {#try-coverage-7 level=3}
At the defaults can changing only the insert start close every gap?
::: hint
Compare the gap before the reaction with the insert length.
:::
::: solution
It must start by 56 to meet the master and at or after 60 to reach 96. These conditions conflict. Change another boundary or obtain a longer insert.
:::
:::

::: exercise Run time accounting {#try-coverage-8 level=3}
For settings 96, 68, 80, why do clip lengths total 196 frames although only 144 instants exist?
::: hint
Count additional views beyond the first.
:::
::: solution
The extra 52 are 36 frames with a second view plus 16 of those frames with a third view. Shared material increases options without extending action time.
:::
:::
