Eight checkpoints claim improvements on a small set of harbour questions. The best validation result is 72.302 points. An independent check of the chosen checkpoint gives 68.164. The gap looks like a training failure. For this experiment every checkpoint has exactly the same underlying score of 70. The gap can appear even when nothing about a model changes between measurements.

Write down the decision before seeing the scores. Select the candidate with the highest validation score, breaking ties in favour of the earliest candidate. Read only that candidate's independent result for the final estimate. The lab displays the other results as well so we can audit what the decision did. They must stay out of the selection rule.

## Separate the two measurements {#section-1}

::: definition Selection optimism {#selection-1}
Let validation score $V_i=\mu+\epsilon_i$ and independent check $T_i=\mu+\eta_i$ for candidate $i$. All candidates have the same true mean $\mu$. Let $J$ be the index maximising $V_i$. **Selection optimism** in this model is $\mathbb E[V_J]-\mu$, the expected excess of the winning validation score over its true mean.
:::

::: definition Noise scale {#selection-2}
The classroom model draws independent uniform errors between $-s$ and $s$. Its **noise scale** $s$ is the half-width of the possible error interval in points. A fixed seed reproduces a particular set of draws. We will use ideal independent uniform variables for the mathematical expectation.
:::

::: example Trace a small selection {#ex-selection-1}
Three candidates have validation scores 68, 73 and 71. Their checks are 72, 69 and 74. What does the rule report?
::: solution
Select candidate two because 73 is largest. Its independent check is 69. Reporting 74 would introduce a second choice based on the check set, invalidating the promised evaluation of the first choice.
:::
:::

## Price the search {#section-2}

::: theorem Expected maximum of equal candidates {#selection-3}
For $m\geq1$ independent candidates with uniform validation errors on $[-s,s]$ and $s>0$, the expected winning validation score is $\mu+s(m-1)/(m+1)$. An independent, mean-zero check error gives $\mathbb E[T_J]=\mu$.
:::

::: proof
Map each error to $U_i=(\epsilon_i+s)/(2s)$, uniform from zero to one. The maximum is at most $u$ exactly when all $m$ values are at most $u$, with probability $u^m$ for $0\leq u\leq1$. Integrate its upper-tail probability to get $\int_0^1(1-u^m)\,du=m/(m+1)$. Undo the scaling to recover the stated excess. Conditional on every validation result the winning index is fixed. Its unused independent error still has mean zero.
:::

::: example An expected overstatement {#ex-selection-2}
With eight candidates, mean 70 and noise scale four, what score would the winner have on average?
::: solution
The expected excess is $4(8-1)/(8+1)=28/9\approx3.111$ points. The expected winning score is about 73.111. Its check averages 70. A particular pair of measurements can have a larger or smaller gap, including a reversed gap.
:::
:::

::: widget selection
arms: 8
noise: 4
seed: 11
caption: Keep seed 11 and noise scale four. Compare four, eight and 24 candidates. Track the blue winner and the orange check at the selected index. Predict why adding candidates cannot reduce the best validation result when earlier draws stay fixed. Then set one candidate and change the seed. A single trial can still have a visible gap.
:::

::: application Reproduce the winning pair in Python
Generate each candidate's validation and independent draw in that order. Select by the first column alone. The helper returns a one-based candidate number so it matches the figure. Use the same seed at several search sizes to keep the original candidates unchanged.
:::

```python
def select_trial(count, scale, seed):
    def score():
        nonlocal seed
        seed = (1664525 * seed + 1013904223) % (2**32)
        return 70 + scale * (2 * seed / (2**32) - 1)
    pairs = [(score(), score()) for _ in range(count)]
    best = max(range(count), key=lambda i: pairs[i][0])
    return best + 1, *pairs[best]
trials = [select_trial(n, 4, 11) for n in (4, 8, 24)]
for index, valid, check in trials:
    print(index, round(valid, 3), round(check, 3))
assert [t[0] for t in trials] == [3, 6, 17]
assert trials[0][1] <= trials[1][1] <= trials[2][1]
```

The chosen index changes from three to six to seventeen. At four candidates the check exceeds validation. At 24 candidates the check falls below 67. The guarantee about maxima applies to the blue measurements only. A single seeded experiment illustrates the mechanism. The expectation above concerns many independent searches.

## Protect the final estimate {#section-3}

::: example A larger shared error {#ex-selection-3}
Suppose every checkpoint receives the very same validation error because they fail on exactly the same items. How much expected selection optimism comes from that shared error?
::: solution
The validation scores tie. A fixed tie rule selects candidate one. Its common error still averages zero, so the selection term is zero. Results from related checkpoints on a common benchmark can have correlated errors. The independent formula requires its assumptions.
:::
:::

::: example A decision after the final check {#ex-selection-4}
The team sees a low check score and changes the prompt before reporting the better of two checks. Which estimate remains independent of that new choice?
::: solution
Neither reported candidate can be treated as independently selected from that comparison. Record the first check and the subsequent change. Treat the reused set as development data and obtain a fresh independent assessment of the revised procedure.
:::
:::

::: warning
Log every decision that touched validation, including prompt wording, scoring conventions and which seed to show. A holdout protects against selection only while it stays outside those decisions. With genuinely unequal candidates, choosing well can improve the true score as well as increasing optimism. The equal-candidate model isolates just one component.
:::

::: history Selection as part of evaluation (2010)
Cawley and Talbot studied [overfitting in model selection](https://www.jmlr.org/papers/v11/cawley10a.html). When a model also judges answers, the ordering effects examined in [Judging LLM-as-a-Judge](https://arxiv.org/abs/2306.05685) provide another reason to specify the comparison procedure before ranking candidates.
:::

::: quiz
Why does the independent check average 70 for the winner in this toy setup?

- [ ] The highest validation noise cancels automatically in every trial
- [ ] The check always gives exactly 70
- [x] The selected index depends only on validation and all check means are 70
::: solution
Conditioning on the validation scores fixes the index without changing its independent check distribution.
:::
:::

Plan the held-out route pairs in [[project/reports]] before comparing training variants.

::: summary
- Record the search budget and tie rule.
- Keep final checks independent of selection.
- Model shared errors when interpreting a search.
- Report later revisions as new decisions.
:::

## Exercises {#exercises}

::: exercise {#try-selection-1 level=1 check="0"}
Find expected selection optimism in points for one candidate with mean-zero noise.
::: solution
With no choice, the excess is $s(1-1)/(1+1)=0$.
:::
:::

::: exercise {#try-selection-2 level=1 check="2"}
A search has three equal candidates with uniform noise scale four. Find expected optimism in points.
::: solution
Use $4(3-1)/(3+1)=2$.
:::
:::

::: exercise {#try-selection-3 level=1 check="70"}
Mean score is 70 and the independent checks are unbiased and independent of validation. What is the expected selected check for eight equal candidates?
::: solution
Each possible winner has check mean 70. Averaging over the selected index preserves 70.
:::
:::

::: exercise {#try-selection-4 level=2}
With scores 71, 73, 73 and 68 and the earliest-winner rule, which one-based index wins?
::: solution
The maximum is 73. Its first occurrence is at candidate two.
:::
:::

::: exercise {#try-selection-5 level=2}
If validation scale doubles from two to four with five candidates, what happens to expected optimism?
::: solution
It doubles from $2(4/6)=4/3$ to $4(4/6)=8/3$ points.
:::
:::

::: exercise {#try-selection-6 level=2}
A chosen candidate scores 73 on validation and 75 on an independent check. Does this contradict positive expected optimism?
::: solution
No. The realised check error can exceed the validation error. The expectation refers to repeated searches.
:::
:::

::: exercise {#try-selection-7 level=3}
For uniform noise scale six, how many independent equal candidates are needed for expected optimism of at least four points?
::: hint
Solve an inequality for the candidate count.
:::
::: solution
Require $6(m-1)/(m+1)\geq4$. Rearranging gives $2m\geq10$, so five candidates suffice and four fall short.
:::
:::

::: exercise {#try-selection-8 level=3}
A team must choose a training recipe on a small collection of independent source documents without a separate permanent test set. Design a nested comparison.
::: hint
Keep each outer assessment document out of every inner choice.
:::
::: solution
Form outer folds by document. In each outer training portion use inner splits to choose the recipe, fit using only that outer training portion and score once on its untouched outer fold. Aggregate the outer predictions by the agreed weights. This evaluates the procedure including selection, provided outer results are not reused to redesign it.
:::
:::
