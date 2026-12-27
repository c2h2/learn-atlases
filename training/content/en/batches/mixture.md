A training collection contains 90 million tokens of general prose and ten million tokens of repair reports. You can afford to process a hundred million tokens. A team member proposes that each source receive half of the available draws. Another suggests a single pass over the collection. Both plans fit the same budget. Only one expects five presentations per token of the small source.

We will design a probability distribution over sources, then convert it into expected token counts. The accounting distinguishes the question “How often do we draw this domain?” from “How often does an individual token in it return?”

## Choose a distribution over sources {#section-1}

::: definition Power mixture {#mixture-1}
For positive source sizes $N_i$ measured in the same unit, assign weight $N_i^\alpha$ and normalize the weights to probabilities $p_i$. The **size exponent** $\alpha$ controls how strongly source size influences the choice. Under the common temperature convention $N_i^{1/T}$, a positive exponent corresponds to $T=1/\alpha$.
:::

$$
p_i=\frac{N_i^\alpha}{\sum_jN_j^\alpha}.
$$

::: example Three ways to sample {#ex-mixture-1}
What share goes to the smaller source at exponents zero, one half and one?
::: solution
At zero, each positive size becomes one, giving 50%. At one half, square roots reduce the size ratio of nine to three, giving the smaller source $1/(3+1)=25\%$. At one, size-proportional sampling gives it 10%.
:::
:::

::: definition Expected exposure {#mixture-2}
Given a token budget $B$, the expected number of draws from source $i$ is $Bp_i$. Its **exposure** is $E_i=Bp_i/N_i$, expressed in equivalents of the source’s full length. With uniform sampling within that source, this is also the expected number of presentations of a particular token position.
:::

::: example Compute both exposures {#ex-mixture-2}
Use a hundred million draws and exponent one half. Which source receives more training positions and which sees more repetition?
::: solution
A receives 75 million and B receives 25 million. For A this is $75/90\approx0.833$ passes. For B it is $25/10=2.5$. More total training positions go to A, but each position in B has three times the expected exposure.
:::
:::

## Check the ratio before the run {#section-2}

::: theorem Relative exposure law {#mixture-3}
Under the stated sampling model, the ratio of exposure for source $i$ to exposure for source $j$ depends on their size ratio and exponent alone. Other sources change the absolute numbers but cancel in this ratio.
:::

$$
\frac{E_i}{E_j}=\left(\frac{N_i}{N_j}\right)^{\alpha-1}.
$$

::: proof
Substitute the normalized power weights into each exposure. The common budget and common normalization cancel. Dividing each weight by its own source size reduces the exponent by one. At exponent one all sources therefore have equal expected exposure, even when their assigned budgets differ.
:::

::: widget mixture
alpha: 0.5
budget: 100
caption: Start at 100 million and exponent 0.5. Save this case and double the budget. Which proportions are unchanged? Return to 100 million, raise the exponent to 1.5 and predict the ratio of B exposure to A exposure. Use the bars to see why the small source now becomes relatively rare.
:::

::: application Solve for a target share in Python
Instead of guessing an exponent, solve the two-source equation for a requested B share. The ratio of the probabilities equals the ratio of the size weights. Take logarithms to recover the exponent and check it by running the forward calculation.
:::

```python
from math import log, isclose
def schedule(a, b, budget, target_b):
    exponent = log((1-target_b)/target_b) / log(a/b)
    p = b**exponent / (a**exponent + b**exponent)
    assert isclose(p, target_b)
    return exponent, budget*(1-p)/a, budget*p/b
for share in (0.10, 0.20, 0.25, 0.50):
    print(share, tuple(round(x, 4) for x in schedule(90, 10, 100, share)))
```

The inversion assumes unequal positive sizes and a target strictly between zero and one. Equal sizes always give equal shares under the power rule. A requested share above one half for the smaller source would require a negative exponent or a different weighting policy.

## Distinguish exposure from unique coverage {#section-3}

::: example Inspect a repeated draw {#ex-mixture-3}
Two positions exist in a tiny source. You draw twice independently with replacement. Exposure is exactly one pass in length units. What is the chance both positions appeared?
::: solution
There are four equally likely ordered pairs. Only the two with distinct positions cover both, so the chance is one half. A single shuffled traversal without replacement would cover both for certain.
:::
:::

::: example A document sampler changes the mixture {#ex-mixture-4}
A job chooses A or B documents with equal probability. A documents always contain 900 scored tokens, B documents 100. What token share should you expect over many complete documents?
::: solution
One document of each gives 900 and 100 targets. Over many independent choices the document counts tend toward equal proportions, so the token fraction for B approaches 10%. Equal document shares can yield strongly unequal token shares.
:::
:::

::: application Audit the tokens that actually contribute
The sampler sends 72,000 tokens of prose and 24,000 tokens of annotated repairs. All prose tokens count, but only one repair token in three is a scored answer. Ignoring boundary losses, the repair share of the loss terms is now $24/(216+24)=10\%$. If the intended share of scored terms is one quarter, send equal raw lengths from both sources. Check the price. Obtaining 25,000 repair targets alone now requires 75,000 repair tokens.
:::

::: warning
Log realized scored tokens by domain after truncation and masking. A loader may discard long tails or drop exhausted sources. Both effects alter the actual learning mixture. Repeated passages can also appear under different source names, making a source-level exposure estimate incomplete.
:::

::: history Estimating a training mixture (2023)
DoReMi used a small proxy model to choose domain weights for a larger training run. It made the mix itself an object of experimentation. See [DoReMi](https://arxiv.org/abs/2305.10429).
:::

::: quiz
The exponent stays at one half while the total budget doubles. What happens to expected exposures?

- [ ] Both remain fixed.
- [x] Both double.
- [ ] Only the smaller source doubles.
::: solution
The probabilities stay fixed while their common budget multiplier doubles.
:::
:::

::: summary
- Specify whether draws select tokens or documents.
- Normalize power weights.
- Translate a share into per-position exposure.
- Audit realized coverage after processing.
:::

## Exercises {#exercises}

::: exercise {#try-mixture-1 level=1 check="50"}
At exponent zero, what percentage of draws goes to B?
::: solution
Two equal weights give 50%.
:::
:::

::: exercise {#try-mixture-2 level=1 check="3"}
What is the ratio of the square roots of 90 and 10?
::: solution
The ratio is the square root of nine, or three.
:::
:::

::: exercise {#try-mixture-3 level=1 check="5/2"}
B receives 25 million draws from ten million positions. Find exposure.
::: solution
Divide 25 by ten to obtain 2.5.
:::
:::

::: exercise {#try-mixture-4 level=2 check="5"}
At exponent zero with 100 million draws, find B exposure.
::: solution
Fifty million draws divided by ten million positions gives five.
:::
:::

::: exercise {#try-mixture-5 level=2}
Why does changing source sizes from millions to individual counts preserve the mixture?
::: solution
The same conversion factor raised to the same exponent multiplies every weight, cancelling in the denominator.
:::
:::

::: exercise {#try-mixture-6 level=2}
Can uniform sampling with replacement guarantee that all positions are seen after one exposure?
::: solution
No. Repetition can consume the budget while some positions remain unseen. Compare the unique position count with the length-based exposure.
:::
:::

::: exercise {#try-mixture-7 level=3}
At 100 million draws, the smaller source should receive at most two exposures. Find the boundary exponent.
::: hint
Set its share to $20/100$ and form the odds for A over B.
:::
::: solution
The weight ratio must be four, so $9^\alpha=4$ and $\alpha=\ln4/\ln9\approx0.631$. Larger exponents further reduce B’s share.
:::
:::

::: exercise {#try-mixture-8 level=3}
Propose evidence for choosing between two plausible mixtures.
::: solution
Match model, tokenizer and scored-token budget. Run paired seeds and report per-domain validation losses, a fixed weighted summary and unique coverage. Choose the evaluation weights before seeing which mixture wins.
:::
:::
