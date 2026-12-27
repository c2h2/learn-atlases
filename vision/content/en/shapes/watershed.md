A tray holds two round buttons whose silhouettes overlap. Thresholding produces a single white region. Its outline still suggests two lobes, but no path of background pixels runs between them. Place a marker near each centre and imagine water spreading from both markers across a landscape built from the outline. The way water can reach each pixel tells us where to divide the region.

## Turn a thick region into a basin

:::definition Flooding surface
Inside a foreground mask let $D$ be the Euclidean distance to a background centre. Form a **flooding surface** $z=C-D$ for some constant $C$. Thick interiors become low valleys, narrow necks become saddles and the outer boundary becomes a high rim. Background is excluded from all paths.
:::

:::definition Marker and arrival height
A **marker** is a seed from which one label spreads. For each permitted path from marker $m$ to pixel $p$, record the largest height encountered, including both endpoints. The **arrival height** $A_m(p)$ is the minimum of those maxima over all paths. The experiment permits only horizontal and vertical steps.
:::

At a chosen water level, the pixel could be reached by one marker, several markers or none. Where several have reached it we compare their required heights. The smaller height wins. On a plateau many routes can have the same maximum. The experiment therefore also records a step count during propagation. If the recorded heights and step counts tie between the two seeds the pixel is shown in white.

:::example Two routes over a ridge
One path visits heights $(1,4,2)$ and a longer detour visits $(1,2,3,2,2)$. Which route can reach the destination first as the water rises?
:::solution
The short route needs level four. The detour only needs three, so it can arrive earlier. Adding all heights would give seven and ten and would rank the paths in the opposite order. Flooding is governed by the highest barrier.
:::
:::

:::theorem The last step of a flood
For a reachable nonmarker pixel, $A_m(p)=\min_{q\sim p}\max(A_m(q),z(p))$, with $q$ restricted to foreground neighbours. At the seed the arrival height is its own elevation.
:::

:::proof
A path to $p$ ends by stepping from some neighbour $q$. Its highest point is at least the best possible arrival height at $q$ and at least $z(p)$. This gives a lower bound for each possible final step. Conversely, append that step to a best path to $q$. The required water level is the larger of those two heights. Taking the minimum over neighbours gives equality.
:::

## A reproducible two-seed experiment

The synthetic mask is the union of two radius-seven discs on a grid. The lab sets $C=8$. Starting with only the seed reached, it proposes an arrival height to each neighbour using the rule above. A lower proposal replaces the stored one. For equal proposals a smaller recorded step count wins. Every improvement is propagated again. The two seed calculations run separately before their results are compared.

:::widget watershed
title: Marker-controlled watershed
spread: 10
second: 1
depth: 7
caption: With centres ten pixels apart, start at flood height zero and raise it in small increments. Check the neck at 2.75 and 3. Then set the level to seven and disable the right marker. Increase separation to fourteen with just the left marker present. Lower the flood to 6.75 and watch which part becomes dry.
:::

:::example Predicting the first wet pixels
The nearest background centre to a disc centre in this mask is $\sqrt{50}$ pixels away. Which quarter-unit slider setting first wets that marker?
:::solution
The seed height is $8-\sqrt{50}\approx0.929$. Level 0.75 is too low. Level one reaches it. A marker’s white dot is drawn even before water reaches its location.
:::
:::

:::example A saddle at the centre
At separation ten the midpoint is five pixels from the nearest background centre. What elevation does that imply? Why is a lower level insufficient for crossing between the lobes?
:::solution
Its height is $8-5=3$. Every horizontal or vertical path between seeds must visit the middle column. The midpoint has the greatest distance on that column, hence the lowest height. The central row provides a path whose highest point is exactly three.
:::
:::

:::example Counting the middle line
At full flood with the default two markers, each coloured region contains 132 pixels and nine positions are tied. How many foreground samples are accounted for?
:::solution
There are $132+132+9=273$. Treating white boundary samples as background when adding object areas would lose nine original foreground pixels. A measurement procedure needs a policy for those samples.
:::
:::

:::warning Watersheds depend on markers and ties
Extra local maxima of distance can cause unwanted subdivisions if each becomes a marker. Too few seeds can merge real objects. Different rules for plateaux can draw a boundary between pixels or reserve explicit watershed pixels. Even with a convincing split, hidden parts of overlapping buttons are absent from the mask and their complete areas remain unknown.
:::

:::history Flooding a digital landscape (1991)
Vincent and Soille described a digital watershed algorithm based on simulating immersion. The experiment uses a small explicit path model so the assumptions about connectivity and equality are visible.
:::

:::quiz
Why subtract distance from a constant before flooding?
- [x] To turn thick object centres into low basins
- [ ] To remove the mask
- [ ] To make every foreground pixel a marker
:::solution
Greater distance from the background produces a lower flooding elevation.
:::
:::

## Where this leads

Compare a geometric split with labelled object identities in [[detection/instances]].

:::summary
- Inverting a distance transform creates basins inside thick regions.
- A path floods at the height of its greatest barrier.
- Marker placement and ties affect the measured areas.
:::

## Exercises

:::exercise {level=1 check="3"}
A point has distance five and $C=8$. Give its elevation.
:::solution
The height is $8-5=3$.
:::
:::

:::exercise {level=1 check="6"}
Find the flood height needed for path $(1,3,6,2,4)$.
:::solution
Its highest barrier is six.
:::
:::

:::exercise {level=1 check="4"}
Neighbour arrival heights are 2, 5 and 6. The destination height is 4. Give the best proposed arrival height.
:::solution
The proposed levels are 4, 5 and 6. The smallest is four.
:::
:::

:::exercise {level=2}
Why can an unseeded disconnected island stay dry at every flood level?
:::solution
No allowed path crosses the excluded background from a marker to the island. Its arrival height is unbounded.
:::
:::

:::exercise {level=2}
Increase $C$ by five. How should the flood setting change to reproduce the same wet pixels?
:::solution
Every height and every path maximum increases by five. Raising the flood setting by five preserves the comparison.
:::
:::

:::exercise {level=2}
Two seeds reach a point at equal height but recorded lengths seven and nine. Which wins in this lab?
:::solution
The seven-step record wins under the secondary comparison. Only a tie on both quantities yields a white boundary pixel.
:::
:::

:::exercise {level=3}
Prove that allowing diagonal steps can never increase the minimum arrival height for a fixed seed and surface.
:::hint
Compare the two sets of paths.
:::
:::solution
All previous paths are still available. Additional paths supply more candidate maxima. A minimum over a larger set cannot exceed the old minimum, although ties and step counts can change.
:::
:::

:::exercise {level=3}
For two radius-seven discs with centres fourteen pixels apart, show that the left seed needs level seven to reach the right centre when $C=8$.
:::hint
Find the narrowest mandatory crossing.
:::
:::solution
The discs share just the midpoint. Every allowed crossing passes through it, and an adjacent vertical sample there is background. Its distance is one, so its height is seven. No foreground sample has higher elevation. The centre row supplies a path at that level.
:::
:::
