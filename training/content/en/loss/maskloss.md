An instruction says “Return the flag colour as one word.” The desired completion is `jade` followed by an end marker. During fine-tuning you want the decoder to read the instruction and learn to answer it. If a long instruction contributes many easy predictions to the score, a model can improve that score by reproducing the prompt while hardly changing its answer.

The lab begins after the one-position shift between inputs and labels. Each bar belongs to a candidate target. Its height is the negative log probability of that target, in nats. A colour indicates whether the target contributes to the scalar objective. A bar can remain visible even when its cost is excluded.

## Put the mask on the right axis {#section-1}

::: definition Loss mask {#maskloss-1}
A **loss mask** assigns a weight $m_i$ to the prediction whose target occupies slot $i$ of the aligned label array. This chapter uses binary weights. One includes the target and zero excludes it. The mask does not by itself change which inputs a hidden state can read.
:::

::: definition Supervised denominator {#maskloss-2}
The **supervised count** is $N=\sum_i m_i$. For nonzero $N$, a mean over the included targets divides their summed cost by this count. Ignored prefix positions and padding add nothing to either the numerator or the denominator.
:::

$$
L=\frac{\sum_i m_i\ell_i}{\sum_i m_i},\qquad \ell_i=-\ln p_i(y_i).
$$

::: example Align the answer boundary {#ex-maskloss-1}
The marked sequence is `BOS ask colour jade EOS`. Train on the two completion tokens only. Which rows remain scored?
::: solution
Inputs are `BOS ask colour jade` and labels are `ask colour jade EOS`. The mask over the labels is `[0,0,1,1]`. Input row two contains `colour` and predicts `jade`. Masking through that input row would accidentally remove the first answer token.
:::
:::

::: example Inspect the displayed labels {#ex-maskloss-2}
The diagram has sixteen potential targets, ignores the first five and reserves the last two for padding. Which target indices contribute?
::: solution
Keep the half-open interval $[5,14)$, giving nine indices from five through thirteen. Their costs are $1,2,1,2,4,1,1,3,2$. The sum is seventeen and the correct mean is $17/9\approx1.8889$ nats.
:::
:::

## Identify dilution by padding {#section-2}

::: theorem Fixed-capacity dilution {#maskloss-3}
Suppose the supervised mean is $L$ over $N>0$ targets in an array of capacity $C$. If the masked sum is divided by $C$, the reported value becomes $(N/C)L$. Keeping every included prediction fixed while adding more padding then makes the apparent cost fall whenever $L>0$.
:::

::: proof
The supervised sum equals $NL$. Dividing by capacity scales every prediction by the same smaller factor relative to a token mean. If occupancy varies by batch, the factor varies too. Even an otherwise correct gradient can then give updates of different sizes for identical supervised content.
:::

::: widget maskloss
prefix: 5
pad: 2
caption: At prefix 5 and padding 2, compare the two means. Increase the prefix by one. Removing a cost of one reduces the total while raising the supervised mean to two. Observe the opposite movement in the fixed-capacity readout. Then set both controls to zero and explain the agreement.
:::

::: application Change capacity in Python
Select valid entries before summing. Extend the padded tail by three placeholders and compare the two denominators. Use a deliberate error for a fully ignored example so the caller has to decide how to handle it.
:::

```python
def masked(costs, prefix, padding):
    stop = len(costs)-padding
    if not 0 <= prefix < stop <= len(costs):
        raise ValueError((prefix, padding))
    selected = costs[prefix:stop]
    return sum(selected)/len(selected), sum(selected)/len(costs)
x = [2,1,1,2,3,1,2,1,2,4,1,1,3,2,1,2]
a = masked(x, 5, 2)
b = masked(x+[0,0,0], 5, 5)
assert a[0] == b[0] == 17/9 and b[1] < a[1]
print(a, b, masked(x,6,2))
```

The first returned number stays at $17/9$ when storage grows. The second falls from $17/16$ to $17/19$. Changing capacity is a simple regression test that does not require a trained network. It can be applied to a saved tensor of per-token costs.

::: example Handle an empty completion {#ex-maskloss-3}
One malformed record ends before any response or end marker is present. What does its contribution mean?
::: solution
Its supervised sum and count are both zero. An individual mean has no definition. Log or exclude the malformed record according to the data policy. It can contribute zero to both pooled totals if other examples supply supervision. An entirely empty global batch needs a coordinated decision.
:::
:::

## Follow the gradient into the prefix {#section-3}

::: example Does an ignored prompt learn anything? {#ex-maskloss-4}
A reader notices a nonzero gradient on a token embedding that was used only inside the ignored prompt. Is that evidence of a mask failure?
::: solution
The prompt’s own logit row has zero direct loss derivative. Later supervised rows can still attend to prompt states and send gradients through those dependencies. Check the derivative at the excluded score row separately from the embedding gradient.
:::
:::

::: warning
A missing label may be represented by a sentinel outside the vocabulary. Exclude it before a manual class lookup. Multiplication by zero cannot undo an invalid array index, and multiplying a nonfinite cost by zero can still produce an invalid result.
:::

::: history A reduction has a contract
The class-index conventions in [CrossEntropyLoss](https://docs.pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html) distinguish ignored labels and class weighting. When weights are unequal, inspect the stated mean denominator instead of assuming a raw count. The binary mask used here is the unweighted case.
:::

::: quiz
Which tensor should be inspected to confirm that an ignored row receives no direct loss signal?

- [ ] Only the token embedding table
- [x] The gradient of the loss with respect to the logits at that row
- [ ] The total number of input tokens
::: solution
The excluded loss term has a direct zero derivative there, while a shared embedding may still receive indirect contributions.
:::
:::

::: summary
- Mask aligned target slots.
- Divide by actual supervised weight.
- Test changes in padding with predictions fixed.
- Distinguish direct logit gradients from context gradients.
:::

## Exercises {#exercises}

::: exercise {#try-maskloss-1 level=1 check="9"}
How many targets survive in capacity sixteen with prefix five and padding two?
::: solution
Subtract seven ignored entries to obtain nine.
:::
:::

::: exercise {#try-maskloss-2 level=1 check="17"}
What is the sum of the nine default target losses?
::: solution
Sum three groups of three. They give $4$, $7$ and $6$, so the total is $4+7+6=17$.
:::
:::

::: exercise {#try-maskloss-3 level=1 check="17/16"}
Divide the default masked total by the full sixteen slots. What is the diluted value?
::: solution
Seventeen divided by sixteen is 1.0625.
:::
:::

::: exercise {#try-maskloss-4 level=2 check="2"}
At prefix six and padding two, find the supervised mean.
::: solution
Sixteen nats remain over eight targets, giving two.
:::
:::

::: exercise {#try-maskloss-5 level=2}
Why does a prompt-only input with no eligible targets require special handling?
::: solution
A zero count makes an individual mean undefined. Keep a count alongside the sum and apply the declared rule for empty examples.
:::
:::

::: exercise {#try-maskloss-6 level=2}
Give a test for losing the first response token by mistake.
::: solution
Use distinct IDs for the final prompt word and first response word. Assert that the row beginning with the final prompt word is scored against the response word after shifting.
:::
:::

::: exercise {#try-maskloss-7 level=3}
When does removing one target increase the mean of a nonempty remainder?
::: hint
Compare the removed cost $x$ with the old mean $L$.
:::
::: solution
With $N>1$ the new mean is $(NL-x)/(N-1)$. It exceeds $L$ exactly when $x<L$.
:::
:::

::: exercise {#try-maskloss-8 level=3}
How can a loss mask be correct while the model still reads the answer?
::: solution
If attention permits future positions, an earlier supervised row can access its label through a hidden state. Perturb the suffix and compare prefix logits in addition to checking the loss mask.
:::
:::
