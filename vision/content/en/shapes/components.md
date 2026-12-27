Scatter white ceramic chips across a dark mat. After thresholding, two chips meet only at the corners of their outermost pixels. One program reports a single large chip and another reports two smaller ones. A third count changes when a minimum area is imposed. To reproduce any of these measurements we need a rule for moving between pixels and a clear order for the operations.

## Turning a mask into a graph

:::definition Four and eight connectivity
Under **four-connectivity**, two distinct foreground pixels are neighbours when they share an edge. The allowed changes of column and row are $(\pm1,0)$ and $(0,\pm1)$. **Eight-connectivity** adds the four diagonal steps $(\pm1,\pm1)$. Use the same rule at each position and exclude locations outside the image.
:::

:::definition Connected component
A **path** is a sequence of foreground pixels in which consecutive entries are neighbours. Two pixels are connected if a path joins them. A **component** is a maximal set of mutually connected foreground pixels. Maximal means no further foreground pixel can be added while retaining connectivity.
:::

A convenient labelling algorithm scans rows until it finds an unlabelled foreground pixel. Give this seed a new integer label and put it in a queue. Remove a pixel from the front, examine its neighbours and immediately label and enqueue each eligible unvisited neighbour. Stop when the queue is empty. Continue the scan until every foreground pixel has a label.

:::theorem One search finds exactly one component
For either symmetric neighbour rule, a queue search that begins at one seed discovers exactly the foreground pixels connected to that seed.
:::

:::proof
Every pixel added after the seed has a previously reached neighbour, so following its predecessors gives a path back. Conversely, suppose some reachable pixel is missed. On a path from the seed to it, choose the first missed pixel. Its predecessor was reached and eventually removed from the queue. At that moment the missed pixel would have been inspected and added, a contradiction. Marking at entry prevents duplicate insertions.
:::

:::example Three diagonal pixels
Only $(1,1)$, $(2,2)$ and $(3,3)$ are foreground. How many components will each search return?
:::solution
No pair shares an edge, so four-connectivity returns three components of area one. With diagonals allowed a path runs through the middle pixel, joining all three into one component. Its endpoints need not be direct neighbours.
:::
:::

## Measuring the labelled regions

:::definition Area and centroid
A component’s **area** is its number of pixels when each cell has unit area. Its **centroid** is the arithmetic mean of their centre coordinates. The lab places the origin at the first pixel centre, with columns increasing right and rows increasing down. Every foreground pixel receives equal mass.
:::

:::example A rectangle in the lab
The first rectangle includes columns 2 through 7 and rows 2 through 6. Find its area and centroid.
:::solution
There are six columns and five rows, giving area 30. The mean column is $(2+7)/2=4.5$ and the mean row is $(2+6)/2=4$. The centroid lies halfway between columns, even though every contributing point has integer coordinates.
:::
:::

:::widget components
title: Connected regions
diagonal: 0
gap: 1
size: 2
caption: Set separation to one, meaning the horizontal and vertical offsets between the two closest corner pixels are each one. Save the results with diagonal steps disabled. Enable them and compare the areas and white centroid markers. Then increase the minimum area to five and inspect the small square on the right.
:::

:::example Merging without overlap
At separation one the second rectangle spans columns 8 through 13 and rows 7 through 11. What is the centroid of the combined eight-connected component?
:::solution
Its own centroid is $(10.5,9)$ and its area is 30. The two rectangles have equal mass and no shared pixel. Their combined centroid is the midpoint $(7.5,6.5)$. It lies between the touching corners and need not coincide with any foreground centre.
:::
:::

:::example Merging with an overlap
Set separation to zero. The two rectangles now share exactly one corner pixel. Is the new area still 60?
:::solution
Adding the two areas counts $(7,6)$ twice. Subtract its area once to obtain 59. The same correction must be applied to the coordinate sums before dividing by 59. The shared point is also the midpoint of the two new rectangle centres, so the combined centroid is $(7,6)$.
:::
:::

:::warning Filtering before or after grouping
A minimum-size test is applied to whole components. If two small objects touch under one rule, their combined area can exceed a threshold that each would fail separately. Changing connectivity can therefore change both object count and total retained area. Label numbers can also depend on scan order. Compare the covered pixel sets when testing two implementations.
:::

:::history A sequence of pixel operations (1966)
Rosenfeld and Pfaltz described sequential algorithms for operations on digital pictures, including computing distances and labelling connected sets. The queue argument gives a simple way to verify the intended partition even when a production implementation labels provisional runs and merges them later.
:::

:::quiz
Which operation can merge existing components while never splitting one, for an unchanged mask?
- [ ] Remove all diagonal steps
- [x] Add diagonal steps to four-connectivity
- [ ] Erase one foreground row
:::solution
Every previous path remains valid when extra steps are added.
:::
:::

## Where this leads

Measure how deeply pixels lie inside a region in [[shapes/distance]].

:::summary
- Connectivity specifies which paths count.
- Label each discovered neighbour when placing it in the queue.
- Region statistics depend on the partition and coordinate convention.
:::

## Exercises

:::exercise {level=1 check="4"}
How many direct edge neighbours does an interior pixel have?
:::solution
There is one in each of four axial directions.
:::
:::

:::exercise {level=1 check="12"}
A filled rectangle spans columns 4 through 7 and rows 3 through 5. Give its area.
:::solution
Four columns times three rows gives 12.
:::
:::

:::exercise {level=1 check="2.5"}
Find the centroid column for columns 1 through 4 with equal counts.
:::solution
The mean is $(1+4)/2=2.5$.
:::
:::

:::exercise {level=2}
Why should a neighbour be marked as soon as it enters the queue?
:::solution
Two reached pixels may share the neighbour. Early marking lets the second see that it has already been scheduled and prevents duplicate work.
:::
:::

:::exercise {level=2}
At minimum area three, which sizes in $(1,2,3,4,9)$ survive?
:::solution
The test is inclusive, so 3, 4 and 9 remain.
:::
:::

:::exercise {level=2}
Can the centroid of a connected foreground fall on a background pixel centre?
:::solution
A symmetric three-by-three square ring with the centre missing is four-connected. Its centroid is the missing centre by symmetry.
:::
:::

:::exercise {level=3}
Derive a formula for the centroid of two disjoint regions when their areas differ.
:::hint
Recover the coordinate sum from area and centroid.
:::
:::solution
If areas are $a,b$ and centroids $c,d$, the coordinate sums are $ac,bd$. Adding and dividing by $a+b$ gives $(ac+bd)/(a+b)$. The ordinary midpoint is correct only for equal areas or coincident centroids.
:::
:::

:::exercise {level=3}
Bound the running time of the queue algorithm on an $H$ by $W$ mask including the search for new seeds.
:::hint
Bound the number of operations involving each individual pixel.
:::
:::solution
A single continuing scan checks $HW$ positions. Every foreground pixel enters the queue at most once and triggers at most eight neighbour checks. The total is $O(HW)$ with a worst-case $O(HW)$ allocation for queue and labels.
:::
:::
