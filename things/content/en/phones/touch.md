Drag a line slowly across a drawing app. Your finger covers many display pixels, yet the ink follows a thin path. A second puzzle appears under the glass. The electrodes that sense a finger can be much farther apart than the pixels that draw the line. How can a coarse pattern of electrical readings give a position between neighbouring electrodes?

## From an electric field to a patch of readings

:::definition Mutual capacitance
The **mutual capacitance** between two conductors describes their electrical coupling. In a projected capacitive touch panel a controller can drive one electrode with a changing voltage and measure the response on another. Each nearby pair gives a sensing location. A conductive fingertip close to the glass changes the electric field around several pairs.
:::

In a typical mutual-capacitance design the measured coupling decreases under a finger. Compare each reading with a baseline taken without a touch. For this chapter, use positive weights for the size of the expected change. A large blue dot represents a strong local response. The dots describe the sensing grid beneath the display.

:::example Subtracting the baseline
Two neighbouring channels read 105 and 132 arbitrary units without a finger. They fall to 99 and 130 during a touch. Which channel responds more strongly?
:::solution
The changes are $105-99=6$ and $132-130=2$. The first response is three times as large. Choosing the greater raw reading would have selected the second channel because the two baselines differ.
:::
:::

## Estimating a position between electrodes

:::definition Weighted centre
The **weighted centre**, or centroid, is the average of sensor coordinates with each position weighted by its response. Here columns run from 0 to 8 and rows from 0 to 5, increasing downwards. One coordinate unit is one grid interval in the relevant direction.
:::

:::theorem Balancing a patch
For nonnegative weights $w_{ij}$ with positive sum $W$, the estimated coordinates are $\hat x=\sum i w_{ij}/W$ and $\hat y=\sum j w_{ij}/W$. Both sums include every node in the selected patch.
:::

:::proof
Imagine placing a small mass equal to each reading at its electrode. A horizontal balance point has zero total signed moment, so $\sum(i-\hat x)w_{ij}=0$. Separate the terms and divide by the total mass to obtain the first formula. Balancing vertically gives the second. The same reasoning explains why multiplying all readings by one positive factor leaves the position unchanged.
:::

:::example Two columns suffice
Suppose columns 3 and 4 have total responses 6 and 2. All other columns are quiet. Where is the touch estimate?
:::solution
The estimate is $(3\times6+4\times2)/8=3.25$. Only one quarter of the weight belongs to column 4. The estimated position lies a quarter of the way from column 3 towards column 4.
:::
:::

In the experiment the finger centre is known, so the error can be measured. A smooth bell-shaped response stands in for the field calculation. A node a distance $r$ from the finger in grid units gets weight $w=\exp[-r^2/(2s^2)]$. Increasing the spread $s$ gives distant electrodes more influence.

:::widget touch
title: How does a screen find your fingertip?
x: 3.3
y: 1.8
size: 0.8
caption: Place the finger at $(3.3,2.5)$ with spread 0.8 and choose Compare. Reduce spread to 0.3. Watch the cross move towards column 3. Restore 0.8 and move to the left edge. Does the error point towards or away from the screen centre?
:::

:::example A narrow response
At $(3.3,2.5)$ why does the horizontal estimate drop to about 3.10 when the spread is 0.3?
:::solution
Columns 3 and 4 lie 0.3 and 0.7 intervals away horizontally. Their weight ratio, weaker to stronger, is $\exp[-(0.7^2-0.3^2)/(2\times0.3^2)]\simeq0.108$. The weaker column contributes about a tenth of their combined weight. More distant columns contribute very little.
:::
:::

## What happens at the edge?

:::example Half a patch is missing
Put the finger at $(0,2.5)$ with spread 0.8. Why does the horizontal estimate stay near 0.36?
:::solution
The first three column weights are proportional to about 1, 0.458 and 0.044. There are no negative columns to balance the last two. Keeping just these terms gives $(0.458+2\times0.044)/1.502\simeq0.364$. Including the remaining columns gives about 0.365.
:::
:::

:::warning One centre assumes one contact
Two fingers can produce two separate peaks. Taking a single average may place a false touch in the gap. A controller needs to detect distinct patches, reject noise and account for edge geometry. The simulation omits those steps and uses a single symmetric source with no electrical interference.
:::

:::quiz
The finger is fixed. Every baseline-corrected weight triples. What happens to the weighted position?
- [ ] It moves three grid intervals.
- [ ] Both coordinates triple.
- [x] It stays fixed.
:::solution
Each numerator and the total weight acquire the same multiplier.
:::
:::

:::history A touch display (1965)
E. A. Johnson described a touch display for computer input. A user could indicate a position directly on the display surface. The location reported by an input system can be much more precise than the spacing of its sensing elements.
:::

## Where this leads

Look at the other grid inside the screen in [[phones/pixel]], where the goal is to send light out towards the viewer.

:::summary
- Estimate a touch from changes relative to each baseline.
- Weighting several coordinates can locate a finger between nodes.
- The edge removes part of the response and biases the estimate inward.
:::

## Exercises

:::exercise {level=1 check="54"}
A panel has columns 0 through 8 and rows 0 through 5. How many sensing locations does it have?
:::solution
There are nine columns and six rows, giving $9\times6=54$.
:::
:::

:::exercise {level=1 check="4.5"}
Columns 4 and 5 respond equally, with no other responses. Find the estimated column coordinate.
:::solution
Equal weights put the estimate halfway at 4.5.
:::
:::

:::exercise {level=1 check="7"}
A channel falls from 94 to 87 units under a touch. Give the size of the drop.
:::solution
The positive response is $94-87=7$.
:::
:::

:::exercise {level=2 check="2.75"}
Only columns 2 and 3 respond with weights 1 and 3. Find the horizontal centroid.
:::solution
The mean is $(2+9)/4=2.75$.
:::
:::

:::exercise {level=2}
Equal readings occur at $(2,1)$ and $(6,5)$. What single position would a full-grid centroid report?
:::solution
Averaging each pair of coordinates gives $(4,3)$, possibly between two actual touches.
:::
:::

:::exercise {level=2}
A screen has 4 mm column spacing. What physical horizontal error corresponds to 0.36 grid intervals?
:::solution
Multiply $0.36(4)=1.44$ mm.
:::
:::

:::exercise {level=3}
Columns 5 and 6 are the only ones responding. Which ratio of weights gives an estimated coordinate of 5.8?
:::hint
Subtract the coordinate of the left column first.
:::
:::solution
The weight on column 6 must be 80% of the total. The ratio of column 5 to column 6 is $0.2/0.8=1/4$.
:::
:::

:::exercise {level=3}
A sensor has a single row and three columns at 0, 1 and 2. A touch gives weights 6, 0 and 0. Each reading accidentally includes an extra unit. Find the bias of the estimated position.
:::hint
Compute both the new numerator and the new denominator.
:::
:::solution
Originally the estimate was zero. The measured weights 7, 1 and 1 give $(1+2)/9=1/3$. The additive error pulls the estimate one third of an interval towards the grid centre.
:::
:::
