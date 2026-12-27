A detector evaluates many candidate windows over a row of coloured blocks. Several windows respond to the same block and report slightly different positions. Returning them all would inflate the object count. Removing every overlapping pair would also erase genuinely distinct neighbours. A widely used rule starts with the highest-scoring candidate, accepts it and suppresses sufficiently overlapping alternatives. Three boxes are enough to show both the appeal and the limitations of this rule.

## From scores to a subset

:::definition Greedy non-maximum suppression
For a single class, sort boxes by decreasing confidence and examine them in that order. **Non-maximum suppression**, or NMS, keeps a candidate if its IoU with every already kept box is at most a threshold $t$. Otherwise discard it. In this chapter the comparison for suppression is strictly greater than $t$, so exact equality is allowed.
:::

:::definition Conflict graph
Represent each candidate by a vertex and connect two vertices if their IoU exceeds the suppression threshold. A set of vertices without an internal edge is an **independent set**. An independent set is maximal if no unselected vertex can be added while keeping this property. A maximum-weight set maximises the sum of the selected scores and is a different optimisation target.
:::

:::theorem The retained boxes form a maximal independent set
For a fixed finite list with no additional score filtering or detection limit, greedy NMS returns a maximal independent set in the conflict graph.
:::

:::proof
When a candidate is accepted it has no conflict with any earlier retained candidate, so induction shows all retained pairs are compatible. Each rejected candidate has a conflict with at least one already kept neighbour. That neighbour remains in the output throughout the procedure. Consequently adding any discarded vertex afterwards would introduce a conflict. This proves maximality without making a claim about total weight.
:::

## Three overlapping boxes in a row

The lab uses boxes A, B and C of equal width 80 and height 45. Their top edges agree, and their horizontal centres are equally spaced by $d$ pixels. A has score 0.90, C has 0.72 and B has an adjustable score. At a tie the lab keeps the original A, B, C list order. Each dashed outline marks a suppressed prediction. The readout names the earlier retained box responsible for each removal.

:::example Compute the conflict graph
At spacing 25 and threshold 0.5, which pairs conflict?
:::solution
For adjacent pairs the intersection width is 55 and the union width 105. Their IoU is $55/105\approx0.5238$. The outer pair has separation 50, giving IoU $30/130\approx0.2308$. Thus A conflicts with B, and B with C, but A is compatible with C.
:::
:::

:::widget suppression
title: Suppressing overlapping boxes
threshold: 0.5
score: 0.8
distance: 25
caption: With spacing 25 and threshold 0.5, increase the middle score from 0.8 to 0.95. Record the order, the retained boxes and the unchanged pairwise overlaps. Reset the score to 0.8 and increase the threshold to 0.55. Finally try a spacing of forty and a threshold low enough for neighbouring boxes to conflict.
:::

:::example A discarded box has no authority
Follow the default ordering A, B, C. Why does C survive even though it conflicts with B?
:::solution
Keep A first. The overlap between A and B exceeds 0.5, so B is rejected. When C is considered, the retained set contains only A. Their overlap is about 0.2308, so C is kept. Letting the discarded B remove C would implement a different algorithm.
:::
:::

:::example Raising a score reduces the count
Raise B to 0.95 while holding the boxes fixed. Compare total retained scores with the default.
:::solution
B is now processed first and suppresses both A and C. Its total score is 0.95. The compatible pair A and C would total $0.90+0.72=1.62$. This is a counterexample to the claim that greedy NMS finds the highest-scoring compatible subset. The sums here are optimisation weights and have no probability interpretation.
:::
:::

:::example A threshold removes the conflict
At spacing 25, what happens if the overlap threshold rises to 0.55, even when B has the highest score?
:::solution
The largest overlap is about 0.5238, below the new cutoff. All three candidates remain regardless of their ordering. If the three proposals actually described one object, the looser threshold would leave two duplicates. If they described three nearby objects, the same outcome could be desirable.
:::
:::

Separate three thresholds in a detection study. A score cutoff chooses which predictions enter the candidate list. An NMS threshold compares predictions with other predictions. A matching threshold during evaluation compares a retained prediction with an annotation. The three numbers may be similar yet answer different questions. In particular, changing evaluation tolerance alone should never change the list of predictions supplied by a frozen detector.

As a diagnostic, keep a trace of candidate order and the identity of each suppressor for a few crowded test images. Compare errors where two true objects merged with errors where one object retained several predictions. Tune the suppression policy using separate validation data, stratifying by object spacing and size. A threshold that works on isolated model blocks may behave very differently on a densely packed tray.

:::warning Scores do not resolve all duplicates
A higher confidence score may belong to a less accurate box. Objects of different categories can overlap naturally, so classwise and class-agnostic suppression encode different assumptions. Exact ties can also yield different subsets across implementations unless a secondary ordering is specified. Report this choice when reproducibility matters.
:::

:::history How softer suppression works
Bodla and colleagues proposed [Soft-NMS](https://arxiv.org/abs/1704.04503) in 2017, using overlap-dependent score decay for neighbouring proposals. The greedy hard-removal rule here provides a useful comparison.
:::

:::quiz
Which box can suppress a later candidate in the lab?
- [ ] Any earlier rejected box
- [x] An earlier retained box with excessive overlap
- [ ] Only the last candidate in the list
:::solution
The test uses only the set already kept.
:::
:::

## Where this leads

Replace overlapping boxes with individual pixel masks in [[detection/instances]].

:::summary
- Rank by score before comparing with retained boxes.
- Greedy suppression gives a maximal compatible subset.
- Keep suppression and evaluation thresholds distinct.
:::

## Exercises

:::exercise {level=1 check="2"}
At the initial settings how many boxes survive?
:::solution
A and C survive, giving two.
:::
:::

:::exercise {level=1 check="1"}
With middle score 0.95 and the initial geometry and threshold, how many survive?
:::solution
B suppresses both neighbours, leaving one.
:::
:::

:::exercise {level=1 check="55"}
At spacing 25 find the common horizontal width of A and B.
:::solution
Subtract 25 from 80 to obtain 55.
:::
:::

:::exercise {level=2}
What is adjacent IoU at spacing forty?
:::solution
The ratio is $(80-40)/(80+40)=1/3$.
:::
:::

:::exercise {level=2}
At IoU exactly equal to the threshold, is a later box removed by that comparison?
:::solution
No. Only a strictly larger overlap triggers suppression in this rule.
:::
:::

:::exercise {level=2}
If all pairs conflict, what determines the single survivor?
:::solution
The first ranked box survives. A highest-score tie is resolved by the specified secondary order.
:::
:::

:::exercise {level=3}
At threshold 0.5 find all integer spacings giving conflicts only between adjacent pairs for the lab's width 80.
:::hint
Apply the equal-width overlap formula to $d$ and $2d$.
:::
:::solution
A horizontal separation must be below $80/3$ for a conflict. Thus $d<80/3$ for neighbours and $2d\ge80/3$ for the outer pair to remain compatible. Integer spacings 14 through 26 satisfy both.
:::
:::

:::exercise {level=3}
A direct implementation processes $n$ mutually disjoint boxes. How many pairwise comparisons are needed if every new box checks all earlier survivors?
:::hint
Sum the number of earlier survivors at each step.
:::
:::solution
Every earlier candidate survives. The counts are zero, one, through $n-1$, summing to $n(n-1)/2$. This quadratic case motivates spatial filtering or efficient batched overlap computation for large lists.
:::
:::
