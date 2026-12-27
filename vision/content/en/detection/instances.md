Two round counters lie on a dark tabletop. Both belong to the same category, but one partly covers the other. A system that paints every counter pixel white can produce a perfect class map while leaving us unable to tell where one counter ends and the other begins. Suppose the top counter changes places with the bottom one without changing their projected outlines. Which parts of an annotation should change? The answer depends on what each pixel label means.

## Category, identity and visibility

:::definition Semantic segmentation
A **semantic segmentation** assigns a category to each image location. In our two-class example every pixel is either counter or background. Let $A$ and $B$ denote the complete projected pixel sets of the two counters. The foreground of the semantic map is the union $A\cup B$. Any assignment of foreground pixels to individual counters that preserves this union produces the same class map.
:::

:::definition Visible instance mask
An **instance mask** identifies which pixels belong to one particular object. For opaque counters, the visible mask of the front object includes the overlap, while the rear mask excludes it. In contrast, a full-object or amodal annotation can record the expected extent behind an occluder. Full masks may overlap even where only one colour is actually visible.
:::

:::theorem Occlusion changes ownership but preserves the semantic union
If $B$ lies in front, its visible area is $\lvert B\rvert$ and the visible area of $A$ is $\lvert A\rvert-\lvert A\cap B\rvert$. Swapping the order changes the owner of exactly $\lvert A\cap B\rvert$ pixels while leaving the union fixed.
:::

:::proof
Partition the foreground into the three disjoint sets $A\setminus B$, $A\cap B$ and $B\setminus A$. The two exclusive pieces have a single possible owner regardless of depth order. Every pixel in the intersection takes the front object's label. Reassigning that piece changes one identity per pixel but cannot add or remove a foreground location.
:::

## Count the sampled discs

The lab uses a 37 by 21 grid with two disc centres on row ten. An integer location belongs to a disc when its Euclidean distance from the centre is at most the radius. The class view merges the two masks and counts components using eight-neighbour connectivity as in [[shapes/components]]. The instance view uses blue for A and orange for B, assigning one visible identity to each foreground site.

:::widget instances
title: Semantic and instance views
distance: 10
order: 0
radius: 6
caption: At radius six and spacing ten, swap the front object and compare all four counts. Now set spacing to twelve, thirteen and fourteen in turn. Record whether the masks overlap and whether the semantic foreground is connected. Look for a setting with zero hidden pixels but a single connected component.
:::

:::example Count a disc without using continuous area
How many lattice sites belong to one radius-three disc centred at an integer position?
:::solution
The central row contains seven sites. At vertical offsets one, two and three, the row lengths are five, five and one on either side. Adding $7+2(5+5+1)$ gives 29. The continuous area $9\pi$ is close but uses a different measurement convention.
:::
:::

:::example The default pair
Each radius-six disc occupies 113 sites and the common region contains nine. What should the lab report with B in front?
:::solution
B retains 113 sites. A retains $113-9=104$. Their visible total is 217 and equals $113+113-9$. When A moves to the front the two visible counts exchange places. The number hidden and the total class area remain nine and 217 respectively.
:::
:::

:::example Touching without overlap
At radius six, can the two discs belong to one connected class component without sharing any pixel?
:::solution
At spacing thirteen, the rightmost site of A and leftmost site of B differ by one column on the central row. These are neighbours, so the foreground is connected. Their full masks are disjoint because the spacing exceeds twelve. At spacing fourteen a blank column separates them and the component count rises to two.
:::
:::

:::example A perfect class score hides a counting error
A prediction returns the correct foreground union at the default settings as a single instance. Compute its class IoU and its IoU with each visible instance.
:::solution
The class IoU is one. Since both visible instances lie within the predicted union, their individual IoUs are $104/217\approx0.4793$ and $113/217\approx0.5207$. A one-to-one evaluation can match this prediction to at most one object, leaving the other undetected.
:::
:::

Instance numbers in an image are usually arbitrary identifiers. A model might assign identifier seven to the object annotated as one and identifier two to the object annotated as eight. Compare masks after establishing a consistent correspondence, using overlaps and categories with a stated matching rule. A raw equality test of integer identifiers would penalise equivalent partitions. When objects touch, a boundary annotation or separate markers such as those used in [[shapes/watershed]] can supply evidence missing from the class union alone.

:::warning Hidden area is known only in the synthetic scene
The experiment constructs two complete discs before resolving visibility. A real photograph may contain irregular shapes with no visible cue to the covered outline. Decide whether the evaluation asks for visible pixels, full-object extent or both. Keep ignored or ambiguous regions explicit, particularly when two annotators could disagree about the contour behind an occluder.
:::

:::history A mask for each detection (2017)
Mask R-CNN added a branch that predicts a mask for a proposed object region alongside classification and box regression. A per-region mask makes it possible for two predictions of the same category to retain distinct spatial support.
:::

:::quiz
Two adjacent counters share a category and form one connected region. How many instances are there in the lab?
- [ ] One by definition
- [x] Two
- [ ] The number of foreground pixels
:::solution
The number of objects is specified independently of the connectedness of their union.
:::
:::

## Where this leads

Compare objectives for learning a foreground mask in [[detection/mask-loss]].

:::summary
- Semantic labels combine all objects of a class.
- Visible instance masks assign overlap to the foreground object.
- A connected component can contain several objects.
:::

## Exercises

:::exercise {level=1 check="217"}
Two 113-pixel masks overlap by nine pixels. Find union area.
:::solution
Add both areas and subtract nine to get 217.
:::
:::

:::exercise {level=1 check="104"}
Find the visible area of the rear disc under the same conditions.
:::solution
Subtract nine from 113 to get 104.
:::
:::

:::exercise {level=1 check="9"}
How many identity assignments change when the two discs exchange depth order at the default settings?
:::solution
Only the nine overlap sites change ownership.
:::
:::

:::exercise {level=2}
At radius six and spacing twelve, how many shared pixels occur?
:::solution
The two discs meet at their single midpoint on the central row. The count is one.
:::
:::

:::exercise {level=2}
For disjoint masks of areas 20 and 30, what is the semantic foreground area?
:::solution
The areas add directly to 50.
:::
:::

:::exercise {level=2}
Why can swapping all instance identifiers leave a segmentation correct?
:::solution
Identifiers name regions. A consistent permutation preserves which pixels belong together and preserves all boundaries.
:::
:::

:::exercise {level=3}
Derive the nine shared sites of the default discs using centres $(0,0)$ and $(10,0)$.
:::hint
Intersect the allowed vertical intervals column by column.
:::
:::solution
The only possible shared columns are four, five and six. At four and six one disc reaches exactly its radius, leaving only row zero. At five both allow $y^2\le36-25=11$, giving rows −3 through three. The total is $1+7+1=9$.
:::
:::

:::exercise {level=3}
Derive a general separation at which two equal integer-radius discs on the same row first become disconnected on this grid.
:::hint
Use the outermost columns of the two discs.
:::
:::solution
For radius $r$, spacing at most $2r$ gives overlap on the centre row. At $2r+1$ the extreme pixels remain neighbours. At $2r+2$ a whole column lies between the masks, preventing even diagonal adjacency. This is the first disconnected spacing for integer centres.
:::
:::
