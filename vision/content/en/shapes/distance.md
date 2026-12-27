A white cut-out has a narrow neck and two round lobes. You would like to print a small circular mark entirely inside it. Testing one centre at a time by drawing a circle works for a few guesses. A distance transform answers a more useful question at every possible centre. How close is the first background sample, and which direction do you have to go to reach it?

## What counts as a unit step?

:::definition Distance to background
For foreground set $A$, background set $B$ and a chosen distance $d$, the **distance transform** at $p$ is $D(p)=\min_{q\in B}d(p,q)$. Every background sample has value zero because it can choose itself. The lab measures centre-to-centre distance and includes a background margin around the mask.
:::

:::definition Three grid metrics
Let $a,b$ be the absolute differences of column and row indices. **Euclidean distance** is $\sqrt{a^2+b^2}$. **City-block distance** is $a+b$. **Chessboard distance** is $\max(a,b)$. All three agree along an axis and disagree about diagonal progress.
:::

A walker restricted to horizontal and vertical unit moves has to take $a$ steps on one axis and $b$ on the other. A chess king can combine horizontal and vertical progress in one move until the smaller coordinate difference vanishes. It then walks the remaining difference along one axis. Counting diagonal steps as $\sqrt2$ gives another path metric that can still exceed the true Euclidean distance.

:::example Reaching a specified background point
A foreground centre is at $(4,6)$ and a candidate background centre at $(7,10)$. Compare the three distances and the eight-direction path with diagonal cost $\sqrt2$.
:::solution
The offsets are three and four. Euclidean distance is five, city-block distance seven and chessboard distance four. A path using three diagonal moves and one axial move costs $3\sqrt2+1\approx5.24$. The straight segment cuts between available lattice directions.
:::
:::

## From distances to fitted shapes

:::theorem Thresholding the distance map performs erosion
For a translation-invariant metric let $B_r$ contain every lattice offset of distance at most $r$ from zero. The footprint centred at $p$ fits entirely in the foreground exactly when $D(p)>r$.
:::

:::proof
A failed fit means some background point lies in $p+B_r$. Its distance is at most $r$, so the minimum background distance is at most $r$. Conversely, if that minimum is at most $r$, a nearest background sample lies inside the closed footprint and makes the fit fail. Taking the complement gives the strict inequality.
:::

:::example An off-by-one radius
A probe has city-block distance three from background. Which integer diamond radii fit?
:::solution
Radii zero, one and two fit. At radius three the closed diamond reaches at least one background sample. This explains why subtracting one from a positive integer distance gives the largest admissible integer radius under this metric.
:::
:::

:::widget distance
title: Distance transform
metric: 0
x: 8
y: 7
caption: Metric zero is Euclidean, one is city block and two is chessboard. At column 8, row 7 compare distances and count the tied nearest points joined to the probe. Move to column 17, row 8. With which metric does a radius-one footprint fail there?
:::

:::example Understanding the noninteger maximum
At the initial position the displayed Euclidean distance is about 6.0828. The large disc was generated using radius six. Why is the reading larger than six?
:::solution
The mask includes every lattice point at distance at most six from $(8,7)$. The nearest excluded points include $(2,6)$, whose squared distance is $6^2+1^2=37$. No integer squared distance lies between 36 and 37. The next background centre is therefore $\sqrt{37}$ away.
:::
:::

:::example When a corner decides
At $(17,8)$ the nearest diagonal background positions include $(18,7)$ and $(18,9)$ while all four direct neighbours remain foreground. Test a radius-one footprint under each metric.
:::solution
The Euclidean minimum is $\sqrt2$ and the city-block minimum is two. Both exceed one. The chessboard minimum is exactly one, so its square footprint touches background and fails. A different distance changes the admissible geometry.
:::
:::

A direct implementation loops over every foreground point and compares it with every background point. The small experiment uses that transparent calculation. For larger arrays one can exploit separability of squared Euclidean distance. Along each row compute the minimum squared horizontal distance to any background sample in that row. Then minimise these row costs plus squared vertical displacement down each column.

:::warning Samples, boundaries and physical spacing
The nearest background centre may lie beyond the actual material boundary. Pixel measurements also need conversion if horizontal and vertical sampling pitches differ. Use $\sqrt{(s_x a)^2+(s_y b)^2}$ with physical spacings $s_x,s_y$ and minimise again. Multiplying a previously computed pixel distance by one common scale can select the wrong nearest point.
:::

:::history Fast transforms of sampled functions
Felzenszwalb and Huttenlocher’s [2012 article](https://www.theoryofcomputing.org/articles/v008a019/) describes efficient distance transforms using a sequence of one-dimensional problems. The row-and-column decomposition above explains why the dimensions can be treated separately.
:::

:::quiz
Which radius-two footprint contains the offset $(2,2)$?
- [ ] Euclidean disc
- [ ] City-block diamond
- [x] Chessboard square
:::solution
Its distances are $\sqrt8$, four and two, respectively. Only the last is at most two.
:::
:::

## Where this leads

Turn the high parts of a distance map into basins in [[shapes/watershed]].

:::summary
- A distance map minimises over all background centres.
- Different metrics correspond to different footprints.
- A closed footprint of radius $r$ requires distance strictly greater than $r$.
:::

## Exercises

:::exercise {level=1 check="0"}
What is the transform value at a background sample?
:::solution
It is its own nearest background sample, at distance zero.
:::
:::

:::exercise {level=1 check="9"}
Give the city-block distance for offsets four and five.
:::solution
The sum is $4+5=9$.
:::
:::

:::exercise {level=1 check="5"}
Give the chessboard distance for the same offsets.
:::solution
Take the larger value, five.
:::
:::

:::exercise {level=2}
A foreground sample has Euclidean background distance $\sqrt{13}$. Which largest integer disc radius fits?
:::solution
Since $3<\sqrt{13}<4$, radius three fits and four fails.
:::
:::

:::exercise {level=2}
With horizontal spacing 2 mm and vertical spacing 1 mm, compute the physical distance of offset $(3,4)$.
:::solution
The physical components are 6 and 4 mm, giving $\sqrt{52}\approx7.21$ mm.
:::
:::

:::exercise {level=2}
How many nearest background centres surround an isolated interior foreground pixel under the Euclidean metric?
:::solution
The four axial neighbours all lie at distance one. Diagonals are farther away.
:::
:::

:::exercise {level=3}
Prove the ordering of the three distance transforms on the same mask.
:::hint
Compare distances to one candidate first.
:::
:::solution
For every candidate $\max(a,b)\le\sqrt{a^2+b^2}\le a+b$ since both offsets are nonnegative. Taking minima over the same candidate set preserves the inequalities. Chessboard is smallest and city block largest, with equality allowed.
:::
:::

:::exercise {level=3}
Show that neighbouring distance-map values differ by at most the distance between the two probes.
:::hint
Reuse one probe’s nearest point as a candidate for the other.
:::
:::solution
Let $q$ be nearest to $p$. For probe $s$, $D(s)\le d(s,q)\le d(s,p)+D(p)$ by the triangle inequality. Swap $s,p$ to obtain the reverse bound. Combining gives $\lvert D(s)-D(p)\rvert\le d(s,p)$.
:::
:::
