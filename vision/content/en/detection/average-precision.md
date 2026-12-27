Two detectors return the same six boxes around three coloured blocks. One puts a duplicate near the top of the list, while the other ranks a first sighting of a different block ahead of it. At the end of the list both methods have found all three objects. Which detector gives better results to someone who inspects only the first few predictions? Average precision rewards finding previously undetected objects early in a ranked sequence.

## Give each annotation at most one match

:::definition Ranked one-to-one matching
Sort predictions of one category by decreasing score. In the lab each prediction can overlap only its named reference object. At rank $k$, count a true positive if the IoU is at least the chosen threshold and the reference has not already been matched. Otherwise count a false positive. An unsuccessful prediction cannot reserve a reference for itself. Matching is recomputed when order or threshold changes.
:::

:::definition Precision and recall at a prefix
After inspecting $k$ predictions let $T_k$ be the cumulative true-positive count and $G$ the number of eligible reference objects. **Precision** is $P_k=T_k/k$, the fraction of inspected predictions that were successful. **Recall** is $R_k=T_k/G$, the fraction of all reference objects already found. Here $G=3$ and $R_0=0$.
:::

:::theorem Non-interpolated average precision
With one hit at most per rank, $\mathrm{AP}=\sum_k(R_k-R_{k-1})P_k=\frac1G\sum_{k\ {\rm hit}}P_k$. References never found contribute zero under this convention.
:::

:::proof
A false positive adds no reference, so recall stays fixed and its term vanishes. A successful prediction adds exactly one new reference, increasing recall by $1/G$. Multiplying this increment by the precision after that prediction gives the area of one rectangle in the lab plot. Summing over successful ranks proves the formula. The denominator remains the full reference count even if recall never reaches one.
:::

## Reconstruct all six decisions

The default ordered pairs of reference identity and IoU are $(A,0.85)$, $(B,0.60)$, $(A,0.73)$, $(C,0.40)$, $(C,0.80)$ and $(B,0.92)$. The displayed decimals are overlaps with ground truth. The confidence scores used to establish the order are implicit. A low-ranked box can have the best geometric fit to an object that an earlier box has already claimed.

:::widget average-precision
title: Average precision from detections
threshold: 0.5
rank: 5
swap: 0
caption: Set the threshold to 0.5 and predictions seen to one. Advance one rank at a time. Each hit adds a shaded rectangle. The connecting line helps trace operating points, while the accumulated area uses the rectangles. Enable promotion of the duplicate to exchange ranks two and three. Compare the two sequences again at threshold 0.75.
:::

:::example A strong start and two false alarms
At threshold 0.5 in the default order, compute precision, recall and accumulated AP after four predictions.
:::solution
The first two predictions find A and B. The third repeats A and the fourth fails the IoU cutoff for C. Thus precision is $2/4=0.5$ and recall $2/3$. Each early hit had precision one, so accumulated AP is $(1+1)/3=2/3$. The failed C proposal leaves C available.
:::
:::

:::example Complete the original list
Add predictions five and six. What changes to the metrics after each?
:::solution
Rank five finds C. Recall reaches one and precision becomes $3/5=0.6$. AP reaches $(1+1+0.6)/3\approx0.8667$. Rank six is a duplicate of B even though its overlap 0.92 exceeds that of rank two. Precision falls to 0.5 and recall stays one. AP stays at 0.8667 because no further reference can be added.
:::
:::

:::example Promote the duplicate
Swap ranks two and three at threshold 0.5. How does AP change even though the final box set is identical?
:::solution
Hits occur at ranks one, three and five. Their precisions are one, $2/3$ and $3/5$. The resulting AP is $(1+2/3+3/5)/3\approx0.7556$. Moving the false positive earlier reduced the precision at the second successful rank. Both final recall and final precision are unchanged.
:::
:::

:::example Stricter geometry changes ownership
Return to the default order and raise the IoU threshold to 0.75. Which ranks now earn credit?
:::solution
Rank one still finds A. Ranks two through four miss the threshold. Rank five finds C and rank six can now find B because rank two failed. Precisions at the hits are one, $2/5$ and $3/6$. Thus AP is $1.9/3\approx0.6333$, while recall still reaches one.
:::
:::

A useful audit writes a table with rank, score, chosen annotation, overlap, previous ownership, hit flag and cumulative counts. Sort within the intended category across the evaluation set but restrict geometric matching to the correct image. A prediction from one picture cannot claim an identically numbered annotation in another. For equal scores, decide whether the evaluation groups tied thresholds or uses a deterministic order. A change to this convention can move an early hit.

:::warning Name the evaluation protocol
Other protocols may form a precision envelope, sample recall on a fixed grid, average over multiple IoU thresholds or ignore some annotated objects. They can yield different values on the same predictions. The lab computes a non-interpolated sum for one category with three eligible objects. A mean over categories also needs a policy for categories with no reference examples.
:::

:::history A benchmark with an explicit scoring protocol
The [PASCAL VOC 2010 development kit](https://www.robots.ox.ac.uk/~vgg/projects/pascal/VOC/voc2010/htmldoc/) documents precision–recall evaluation and matching rules for visual recognition tasks. Its published protocol is useful for comparing benchmark definitions with this exercise.
:::

:::quiz
A later prediction has higher overlap than an already accepted one on the same reference. What happens here?
- [ ] Replace the earlier hit
- [x] Count the later prediction as a duplicate
- [ ] Count two hits
:::solution
The first successful match claims that reference for the rest of the ranked pass.
:::
:::

## Where this leads

In [[attention/tokens]] turn an image into a sequence whose elements can exchange information.

:::summary
- Match greedily in reported confidence order.
- A false positive can reduce later precision without increasing recall.
- State the AP convention before comparing scores.
:::

## Exercises

:::exercise {level=1 check="0.6"}
Three hits occur in the first five predictions. Find precision.
:::solution
The fraction is $3/5=0.6$.
:::
:::

:::exercise {level=1 check="1"}
With three hits and three references find recall.
:::solution
All references are matched, giving one.
:::
:::

:::exercise {level=1 check="0"}
How much recall does a duplicate add?
:::solution
It finds no new reference, so the increase is zero.
:::
:::

:::exercise {level=2}
Under the initial rule, why does rank four leave C available?
:::solution
Its IoU is 0.4, below 0.5. Only successful matches claim references.
:::
:::

:::exercise {level=2}
Two references exist and the only successful prediction is ranked second. Compute AP.
:::solution
Precision at the hit is $1/2$ and the recall increment $1/2$. Their product gives AP 0.25.
:::
:::

:::exercise {level=2}
Does appending false positives after full recall change the lab AP?
:::solution
No. They add zero recall and leave all earlier precisions unchanged. Final precision does decrease.
:::
:::

:::exercise {level=3}
Compute the default-order AP at threshold 0.9 and explain why final recall is below one.
:::hint
Find the first acceptable prediction for each reference.
:::
:::solution
Only the last overlap 0.92 passes. The hit at rank six gives precision $1/6$ and recall $1/3$. AP is $1/18\approx0.0556$. No eligible prediction reaches the threshold for A or C.
:::
:::

:::exercise {level=3}
Prove that swapping an adjacent false positive followed by a true positive increases AP if the hit identities remain unchanged.
:::hint
Compare only the contribution at the moved hit.
:::
:::solution
Let the old hit be rank $k$ and the $j$th success. Its precision rises from $j/k$ to $j/(k-1)$. All later cumulative counts are unchanged. AP increases by $j/[Gk(k-1)]$, which is positive.
:::
:::
