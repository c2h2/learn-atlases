A director says, “Use the take where the light hesitates just before leaving.” Two takes contain that gesture, but one starts with a hand still clearing the frame. A third has the cleanest end and no hesitation. The editor needs a log that can find the performance, test the proposed cut and explain what happens if the transition grows.

## Identify the source before judging it {#section-1}

::: definition Slate and take ID {#dailies-1}
A **slate** connects a visible or recorded identifier to the shot and take. A **take ID** should point to exactly one attempt within the production. Add roll, camera or date when the same scene and take numbers can recur. For rendered animation, the shot code, version and render batch serve a similar purpose.
:::

::: example Two clips say E/02 {#ex-dailies-1}
The production shot E twice on Monday, then started its take numbers again on Tuesday. How can the log preserve both second takes?
::: solution
Keep the original filenames and pair each with the shoot date, camera and card identifier. Use a unique log ID such as `D02-C1-R07-E-02` for the second day’s attempt. Confirm the recorded slate against the row before noting the performance.
:::
:::

::: definition Dailies {#dailies-2}
**Dailies** are review copies of recent material. They let a team judge performance, framing and technical issues while there is still time to return to a setup. Preserve the mapping back to original source frames. A review file may include an identifying leader that changes its local frame numbers.
:::

::: example Leader arithmetic {#ex-dailies-2}
A review file starts with twelve identifying frames followed by source frame 0. The latch opens at review frame 80. What should the source log say?
::: solution
Assuming one review image per source frame at the same rate, subtract the twelve-frame leader. The opening is at source frame 68. Verify the matching image visually. A rate conversion or an extra hold would require a more detailed mapping.
:::
:::

## Ask for clean handles {#section-2}

::: definition Clean span and handles {#dailies-3}
A **clean span** is a continuous source range acceptable for the stated purpose. **Handles** are usable extra frames before and after the selected section. A recorded frame may be unsuitable as a handle if it contains a slate, a rig entering the picture or a broken performance.
:::

::: theorem Containment test {#dailies-4}
Let $[l,h)$ be the clean range. A cut beginning at $a$ for $n$ frames requires $[a,a+n)$. With $u$ head frames and $v$ tail frames requested, the extended range fits if and only if $a-u\ge l$ and $a+n+v\le h$.
:::

::: proof
Every usable frame must be at or after $l$ and before $h$. Test the earliest requested frame $a-u$ and the last one $a+n+v-1$. Since the clean interval contains everything between them, checking these extremes suffices. A defect inside the span breaks this argument and should split the range into separate clean sections.
:::

::: widget dailies
take: 2
start: 24
length: 72
caption: Take 2 is clean on $[8,132)$. Use 72 frames starting at 24. Predict both handles. Save a comparison, then switch to take 1 and look for the part of the orange selection that extends beyond the clean bar. Which boundary fails?
:::

::: example Good performance, short tail {#ex-dailies-3}
For the same cut, take 1 is clean on $[12,78)$. How much of the selected picture is unusable?
::: solution
The requested end is 96. The first 54 requested frames, from 24 through 77, fit. Eighteen frames lie beyond the clean range. Even a hard cut with no handles would have to move or change take.
:::
:::

::: example A proposed dissolve {#ex-dailies-4}
Use take 2 for $[24,96)$ and request 12 clean frames at each end. Can the transition grow to require 20 at both ends?
::: solution
The available handles are 16 and 36. Twelve fits. Twenty at the head starts at 4, four frames too early. Move the cut four frames later only if that still preserves the hesitation and the required outgoing match.
:::
:::

## Close the review loop {#section-3}

::: warning
A long clean interval only establishes technical eligibility. A sharp, stable take can lose the decisive gesture. Keep an observation such as “clasp opens after the dip” separate from an instruction such as “select for cut two”.
:::

::: application End-of-block report
Write a line containing the source ID, clean range, preferred cut, handle counts, performance note and unresolved issue. Ask a second editor to find the same first and last images. If they cannot, fix the record before clearing the setup.
:::

::: history A timeline can point elsewhere
The 2019 announcement [OpenTimelineIO joins the foundation](https://www.aswf.io/news/opentimelineio-joins-aswf/) describes a way of exchanging editorial information. A clip’s intended range and a reference to its media are both important. A decision can survive on paper after the file it points to has moved.
:::

::: quiz
The selected range ends at 96 and the clean range also ends at 96. How many tail frames are available?

- [ ] One
- [x] Zero
- [ ] Ninety-six
::: solution
Frame 96 is outside both ranges. The last usable frame has already been selected.
:::
:::

::: summary
- Use a unique source ID.
- Carry review marks back to source frames.
- Check the selected picture before its handles.
- Record performance separately from technical fit.
:::

## Exercises {#exercises}

::: exercise {#try-dailies-1 level=1 check="96"}
A cut starts at 24 and uses 72 frames. Give its exclusive end.
::: solution
Add 24 and 72 to obtain 96.
:::
:::

::: exercise {#try-dailies-2 level=1 check="95"}
What is its last visible frame index?
::: solution
Subtract one from the exclusive end, giving 95.
:::
:::

::: exercise {#try-dailies-3 level=1 check="16"}
The clean range starts at 8 and the cut at 24. Find available head frames.
::: solution
Frames 8 through 23 provide sixteen frames.
:::
:::

::: exercise {#try-dailies-4 level=2 check="36"}
A cut ends at 96 and its clean source ends at 132. Find the tail frames.
::: solution
The difference is 36.
:::
:::

::: exercise {#try-dailies-5 level=2 check="12"}
Take 3 starts clean at 36. How many requested frames are outside the clean range if the cut is $[24,96)$ and the clean end is 152?
::: solution
The tail fits. Frames 24 through 35 account for the twelve missing head frames.
:::
:::

::: exercise {#try-dailies-6 level=2}
What would invalidate subtracting a fixed leader length from every review frame?
::: solution
An inserted hold or a change in sampling rate changes the mapping downstream. Verify two or more separated events and obtain the correct time map.
:::
:::

::: exercise {#try-dailies-7 level=3}
Take 4 is clean on $[16,160)$. Find all starts for a 96-frame cut with 12-frame handles at both ends.
::: hint
Constrain each end separately.
:::
::: solution
Require $a\ge28$ and $a+108\le160$, so any integer from 28 through 52 works. The teaching slider stops at 48, though the source permits four more starts.
:::
:::

::: exercise {#try-dailies-8 level=3}
The chosen source contains one bad frame at 55. Can $[24,96)$ be approved on the basis of its endpoints?
::: solution
No. The clean span must be split at the defect. Either avoid that frame, replace it with a reviewed repair or select another take and recheck the handles.
:::
:::
