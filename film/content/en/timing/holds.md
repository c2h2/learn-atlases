On a drawing board lie twenty-one poses of a lamp cart. On the editor’s timeline are forty-eight frames. Both people can be looking at the same two-second shot. To turn the stack into the intended performance you need one more instruction for each drawing. How long does it stay on screen?

## Read an exposure sheet {#section-1}

::: definition Exposure length {#holds-1}
For drawn animation, an **exposure** assigns an image to one or more consecutive output frames. On ones, each new drawing ordinarily lasts a single frame. On twos it ordinarily lasts two. A file delivered at 24 fps can use either cadence or switch between them during one shot.
:::

Make a column of frame indices down the left side of a sheet. Write a drawing ID alongside each frame. Consecutive lines with the same ID are one exposure in this exercise. The rest of the composition may change independently. Falling rain can move on every frame while a cart stays on the same drawing.

::: example Count changes rather than files {#ex-holds-1}
The first eight rows read A A B B C C C D. How many exposures and repeated frames do they describe?
::: solution
The runs have lengths 2, 2, 3 and 1. Four different drawings are used. Four output frames reuse the immediately preceding drawing. Re-exporting all eight frames as separate images would not change that cadence.
:::
:::

::: definition Added hold {#holds-2}
An **added hold** extends the final drawing beyond its ordinary exposure. In the experiment we reserve $H$ frames at the end of a fixed length $N$, then fill the first $M=N-H$ frames with new drawings. The final one is exposed for its ordinary share of those $M$ frames plus the extra hold.
:::

## Decide what happens to an incomplete pair {#section-2}

::: theorem Counting new drawings {#holds-3}
If each ordinary exposure lasts at most $k$ frames, all but the last are full, every new run uses a fresh drawing, and $N>H$, the number of drawings is $D=\lceil (N-H)/k\rceil$. The last exposure lasts $N-(D-1)k$ frames in total.
:::

::: proof
To cover $M$ ordinary frames with $D$ drawings requires $Dk\ge M$. Taking the smallest feasible integer gives the ceiling. The first $D-1$ runs use $(D-1)k$ frames. All frames left in the full shot belong to the final drawing, including any hold.
:::

::: example The stack on the table {#ex-holds-2}
The two-second shot has 48 frames, runs on twos and reserves six extra hold frames. Find the count and the moment when the final image first appears.
::: solution
There are 42 ordinary frames and 21 drawings. Drawing 21 starts at zero-based frame 40. It lasts eight frames through frame 47. Forty-eight minus twenty-one gives 27 repeated frames distributed throughout the shot.
:::
:::

::: widget holds
frames: 48
step: 2
hold: 6
caption: Set 48 frames, two per drawing and six for the hold. Predict what happens if the hold drops to five. Look at the last coloured block and the outline. Then change to ones and check whether the duration of the shot changes.
:::

::: example One frame, one more drawing {#ex-holds-3}
Why does changing six hold frames to five require another drawing in the fixed-length exercise?
::: solution
The ordinary part grows to 43. Twenty-one pairs cover only 42, so drawing 22 appears on frame 42 for one ordinary frame. The five extra frames bring its exposure to six. Starting a new drawing changes both the workload and the point when the cart settles.
:::
:::

## Change cadence where the eye needs it {#section-3}

::: example Give the latch a quick accent {#ex-holds-4}
A 24-frame insert uses twos for eight frames, ones for the next six frames and twos for the last ten. How many new drawings are needed?
::: solution
Four drawings establish the clasp. Six follow the rapid release and five complete the settle. The total is fifteen, three more than uniform twos. Keep the extra drawings where they can clarify the path through the narrowest opening.
:::
:::

::: warning
The ceiling counts runs filled with fresh drawings. An A B A cycle reuses A, so it has three exposures but only two unique source drawings. Report both counts when budgeting a loop.
:::

::: application Test the hold against a moving background
Render a version with a locked camera and one with a slow background drift. Step across the same two-frame cart exposure. If the cart appears to slide against a contact point, track the point in the background layer and decide which layer needs a new sample. Redrawing the entire scene can waste the advantage of separate layers.
:::

::: history A pose built from lines (1914)
Surviving drawings associated with Winsor McCay’s 1914 animation work preserve the outline of a single pose. To study timing, one must also recover its neighbours and the intended rate of presentation. See [An animation drawing from 1914](https://www.loc.gov/resource/ppmsc.02839/).
:::

::: quiz
On twos, how many fresh drawings cover 11 ordinary frames if the last run may be short?

- [ ] Five
- [x] Six
- [ ] Eleven
::: solution
Five full pairs cover ten frames. The remaining frame needs its own drawing.
:::
:::

::: summary
- Separate output rate from exposure length.
- Count incomplete runs with a ceiling.
- Add a hold to the final ordinary exposure.
- Distinguish exposure runs from unique drawings when reusing poses.
:::

## Exercises {#exercises}

::: exercise {#try-holds-1 level=1 check="24"}
How many new drawings cover 48 frames on twos without a hold?
::: solution
Each pair needs one drawing, giving 24.
:::
:::

::: exercise {#try-holds-2 level=1 check="21"}
Now add six hold frames inside the same length. Count drawings.
::: solution
The first 42 frames use 21 pairs.
:::
:::

::: exercise {#try-holds-3 level=1 check="8"}
How long is the last exposure in frames in that case?
::: solution
Two ordinary frames plus six held frames make eight.
:::
:::

::: exercise {#try-holds-4 level=2 check="16"}
Count drawings for 42 frames on threes followed by two frames on ones.
::: solution
Fourteen groups plus two single drawings give sixteen.
:::
:::

::: exercise {#try-holds-5 level=2}
Why can a character stay still while every output frame differs?
::: solution
Another layer such as moving water may change every frame. The exposure sheet for the character describes only that layer.
:::
:::

::: exercise {#try-holds-6 level=2}
A B B A A appears in the log. How many exposure runs and unique drawings are there?
::: solution
There are three runs with lengths 1, 2 and 2. Two drawings are reused across them.
:::
:::

::: exercise {#try-holds-7 level=3}
For a shot of 36 frames on twos, find all extra holds producing fifteen drawings.
::: hint
Solve $14<(36-H)/2\le15$.
:::
::: solution
This gives $6\le H<8$. Six or seven extra hold frames work. Their final exposure lengths both equal eight frames.
:::
:::

::: exercise {#try-holds-8 level=3}
An animator must save three new drawings from a 12-frame passage on ones without shortening it. Give a mixed plan.
::: solution
Keep six frames on ones for the fastest change. Use three two-frame exposures for the other six frames. Nine new drawings cover the passage. Check for an abrupt cadence change at each boundary.
:::
:::
