The new quality filter removes most advertisements. It also removes short repair notes written in an uncommon style. A technician points out that each note contains a diagnosis missing from the longer manuals. The team must decide how much unwanted material it will tolerate to keep an example like that.

Start with twenty pages independently reviewed for a particular teaching collection. Twelve are useful, eight are noise. Each has a score between zero and a hundred. The score orders pages by a heuristic. A score of 85 does not carry a promise that 85% of comparable pages are useful.

## Give the two mistakes separate names {#section-1}

::: definition False rejection and false acceptance {#filters-1}
A page is kept when its score is at least the threshold $t$. A **false rejection** loses a useful page below the threshold. A **false acceptance** keeps a noise page at or above the threshold. Divide each error count by its own true group size when comparing error rates.
:::

::: example Count the default errors {#ex-filters-1}
At threshold 60, useful scores below the line are 55, 50, 40 and 35. Noise scores still retained are 85 and 65. What are the two conditional error rates?
::: solution
The filter loses $4/12$, one third of useful pages, and accepts $2/8$, one quarter of noise pages. The overall six errors among twenty give 30%, which hides this distinction.
:::
:::

::: definition Empirical cost {#filters-2}
Assign a cost $c$ for each useful rejection and one unit for each noise acceptance. With $M(t)$ missed useful pages and $F(t)$ admitted noise pages, the **empirical cost** on the labelled sample is $C(t)=cM(t)+F(t)$. Dividing by sample size gives the observed cost per page.
:::

::: example Name the trade in units {#ex-filters-2}
Suppose losing a useful page takes three minutes of recovery work while a noise page costs one minute to remove. Compare thresholds 60 and 35.
::: solution
At 60 the work is $3\times4+2=14$ minutes. At 35 every useful page enters and five noise pages enter, costing five minutes. A lower threshold spends three extra minutes removing noise but saves twelve minutes of recovery.
:::
:::

## Sweep the threshold carefully {#section-2}

::: theorem Cost of crossing a score {#filters-3}
Raise the threshold from $u$ to $v>u$. If the interval $[u,v)$ contains $m$ useful pages and $f$ noise pages, then the cost changes by $cm-f$. All items tied at the lower endpoint leave together, while scores equal to the new threshold remain accepted.
:::

::: proof
Only pages whose decision changes contribute to the difference. Each newly rejected useful page adds $c$. Each newly rejected noise page removes one unit. Outside the interval both old and new rules agree. This is why a sweep may skip empty gaps between adjacent scores.
:::

::: widget filters
limit: 60
weight: 3
caption: Set the loss weight to 3 and compare thresholds 60 and 65. Count both useful dots at 60 and watch the noise dot at 65. Then compare 35, 40 and 50 with weight 1. Find thresholds tied in total cost but with different error compositions.
:::

::: example Move through a tie {#ex-filters-3}
What is the change from 60 to 65 with weight three?
::: solution
Two useful pages score exactly 60. Both disappear. The noise page at 65 survives equality and no noise page scores from 60 up to 65 exclusive. The change is $3\times2-0=6$ units, bringing the total to twenty.
:::
:::

::: application Find every tied minimum in Python
List the same labelled scores as the figure. Search the entire slider grid and print all minimizers along with their error counts. Selecting only the first minimum can silently implement a tie policy that nobody chose.
:::

```python
good = [96,90,85,80,75,70,60,60,55,50,40,35]
noise = [85,65,55,40,35,30,25,10]
def costs(c):
    rows = []
    for t in range(0, 101, 5):
        m = sum(x < t for x in good)
        f = sum(x >= t for x in noise)
        rows.append((c*m+f, t, m, f))
    low = min(row[0] for row in rows)
    return [r for r in rows if r[0] == low]
assert costs(3) == [(5, 35, 0, 5)]
print(costs(1), costs(3))
```

Each tuple reports cost, threshold, useful losses and noise admissions. With unit costs, a reviewer who has enough time to remove five noise pages can prefer the most inclusive tied setting. A reviewer with a stricter output capacity might choose differently.

## Recheck the operating population {#section-3}

::: example Move to a new source {#ex-filters-4}
Suppose conditional error rates at threshold 60 stay at one third and one quarter. What happens in a batch of 120 useful and 880 unwanted pages?
::: solution
Expect 40 missed and 220 unwanted kept. Only 80 of the 300 kept pages are useful, about 26.7%. The original labelled set kept eight useful out of ten. A new mixture can change precision even with unchanged conditional error rates.
:::
:::

::: warning
A threshold optimized on twenty pages is a candidate. Check it on unseen labelled sources, stratify losses by language and document type, and investigate disagreement between reviewers. A single cost cannot represent every use of the collection.
:::

::: history Measuring a cleaning decision
The data experiments in [The FineWeb datasets](https://arxiv.org/abs/2406.17557) connect filtering choices to downstream training runs. A useful extension of this exercise is to compare two fixed filters at the same scored-token budget and inspect which types of validation item change.
:::

::: quiz
The threshold rises through one useful page and four noise pages. With rejection cost three, how does total cost change?

- [ ] It rises by seven.
- [x] It falls by one.
- [ ] It remains unchanged.
::: solution
The extra useful rejection costs three while the four noise rejections save four.
:::
:::

::: summary
- Distinguish the two conditional errors.
- Assign costs in meaningful units.
- Sweep tied scores together.
- Test on the expected data mixture.
:::

## Exercises {#exercises}

::: exercise {#try-filters-1 level=1 check="4"}
At threshold 60, how many useful pages are lost?
::: solution
The four scores 55, 50, 40 and 35 fall below it.
:::
:::

::: exercise {#try-filters-2 level=1 check="2"}
At threshold 60, how many noise pages remain?
::: solution
Scores 85 and 65 pass, giving two.
:::
:::

::: exercise {#try-filters-3 level=1 check="14"}
Four misses at three units and two admissions at one unit cost how much?
::: solution
Add twelve and two to obtain fourteen.
:::
:::

::: exercise {#try-filters-4 level=2 check="20"}
What is the cost at threshold 65 and weight three?
::: solution
Six useful losses cost eighteen and two noise admissions cost two, giving twenty.
:::
:::

::: exercise {#try-filters-5 level=2}
How do thresholds 45 and 50 differ on this sample?
::: solution
No item scores in $[45,50)$. Both thresholds give the same decisions and cost.
:::
:::

::: exercise {#try-filters-6 level=2}
Why can even an expertly chosen threshold fail on another language?
::: solution
Scores can reflect writing conventions such as sentence length or character density. The conditional score distributions may shift. Obtain labels from that language before estimating the errors.
:::
:::

::: exercise {#try-filters-7 level=3}
Among the unit-cost minimizers, which satisfy a capacity of at most thirteen kept pages?
::: hint
For each candidate compute $12-M+F$.
:::
::: solution
At 35, 40, 45 and 50 the kept counts are 17, 15, 13 and 13. The last two satisfy capacity and have identical decisions.
:::
:::

::: exercise {#try-filters-8 level=3}
Propose an audit when useful pages are very rare.
::: solution
Review a representative random sample for population estimates and oversample suspicious rejection regions to find failure patterns. Keep selection probabilities so diagnostic oversampling is accounted for when estimating overall rates.
:::
:::
