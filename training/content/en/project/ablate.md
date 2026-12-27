A striking attention map suggests that one head retrieves the earlier flag colour. The model also assigns high probability to the correct word. These observations leave an important question open. Would the prediction still follow the colour if the head's contribution disappeared? This chapter compares the same four prefixes under two different interventions.

Use the fixed validation route `south` to `three` at `dawn`. The visible prefix is `ferry blue via south at dawn post three flag` after the start symbol. The first experiment changes the input word at position two. The second holds that input fixed and removes selected head outputs from the forward computation. Neither experiment retrains the model.

## Change one input field {#section-1}

::: definition Paired colour intervention {#ablate-1}
Write $P_b(c)$ for the probability assigned at query nine to output word $b$ when the earlier colour is $c$. The time, port, post and weights stay fixed. To ask how much the probability of red responds to changing blue to red, calculate $P_{\rm red}(\mathrm{red})-P_{\rm red}(\mathrm{blue})$.
:::

::: example Work in percentage points {#ex-ablate-1}
Read the trained red probability before and after changing blue to red.
::: solution
It starts at about 0.00084388 and rises to 0.98981197. Multiply their difference by one hundred to obtain approximately 98.897 percentage points. Both terms refer to the same output label. Comparing blue probability on blue with red probability on red would answer a different question about confidence.
:::
:::

::: example Try the initial model {#ex-ablate-2}
Set Trained weights to zero while keeping the same two colours. What changes?
::: solution
The red probabilities are approximately 0.11692 before and 0.10806 after. The shift is roughly negative 0.885 percentage points. Random initial weights can respond to a word without having learned the copying rule. The direction and consistency of the response matter.
:::
:::

::: widget ablate
before: 1
after: 3
stage: 1
caption: Start with the initial model and blue to red. Change New colour to blue as a zero-change control. Restore red and switch to the trained weights. Repeat with jade as the original colour. The displayed percentages use the original 27-word softmax, so the four bars alone may fall short of one hundred percent.
:::

## Remove a pathway inside the model {#section-2}

::: definition Head output ablation {#ablate-2}
After attention, each head supplies eight channels to the joined context. An **ablation** replaces a specified head's contribution with zero while leaving the rest of the forward computation intact. The CPU workshop computes three such alternatives beside the unmodified prediction for every saved update.
:::

::: theorem Equivalent projection intervention {#ablate-3}
Partition the output matrix by its input rows into blocks $W_0,W_1$, each of size $8\times16$. Zeroing the eight channels of head one gives the same attention-branch output as zeroing the matching eight rows of the matrix. This holds before adding the residual.
:::

$$
\begin{gathered}[c_0\ c_1]\begin{bmatrix}W_0\\W_1\end{bmatrix}=c_0W_0+c_1W_1,\\[3pt] [c_0\ 0]\begin{bmatrix}W_0\\W_1\end{bmatrix}=c_0W_0.\end{gathered}
$$

::: proof
Expand the joined matrix product by its two disjoint feature ranges. Each range contributes one term. Either replacing $c_1$ by the zero vector or replacing $W_1$ by the zero matrix sets the second term to zero. The browser uses the first method and the NumPy probe uses the second. Subsequent operations receive the same residual vector.
:::

::: example Compare two different removals {#ex-ablate-3}
At step 240 on the blue prefix, what probability remains on blue after each single-head intervention?
::: solution
The unmodified model assigns 99.14%. Removing head zero leaves 98.91%. Removing head one leaves just 3.14% and changes the top prediction to jade. The two heads have very different effects on this one input at these weights.
:::
:::

::: application Audit four interventions in Python
Use the full-model `head_probes` array in `measurements.json`. Its axes are intervention, input colour and output word. Count correct top choices over all four inputs. Check the entire output distribution for invariance after both heads have been removed.
:::

```python
from pathlib import Path
import json, numpy as np
import harbour as hb
saved = json.loads(Path("measurements.json").read_text())
dist = np.array(saved["head_probes"])
truth = np.array([hb.ID[c] for c in hb.COLOURS])
hits = (dist.argmax(axis=2) == truth).sum(axis=1)
assert dist.shape == (4,4,27) and hits.tolist() == [4,4,1,1]
assert np.allclose(dist[3], dist[3,0], atol=1e-12, rtol=0)
print(hits.tolist(), dist[:,1,hb.ID["blue"]].round(6).tolist())
```

The cases are both heads present, remove zero, remove one and remove both. For a fresh calculation train the project and pass the four probe reports to `hb.head_probe` with the desired tuple of removed indices. The function copies the output matrix and leaves the stored model unchanged.

## Distinguish success from sensitivity {#section-3}

::: example Understand an accidental success {#ex-ablate-4}
Why can the model still score one correct answer out of four after losing both heads?
::: solution
At query nine the residual input is always the word `flag` plus its position. With no attention contribution the rest of this single-block network works on that same row alone. Every prefix therefore gets the same distribution. Jade has the largest probability, about 88.95%, so only the jade example is correct.
:::
:::

::: warning
Removing an entire head changes activation magnitudes as well as information flow. The intervention gives an effect for these inputs and this fitted model. Generalizing to every route, assigning a unique semantic role or claiming other training seeds produce the same division of labor would require additional experiments.
:::

::: history Compare the path through training
The 2023 study [Pythia](https://arxiv.org/abs/2304.01373) made successive model checkpoints available for studying learning dynamics. Use the same habit here. Return to updates 40 and 80 and repeat a fixed test before drawing conclusions from the last checkpoint alone.
:::

::: quiz
Which test shows whether changing the earlier colour still affects the distribution after a head is removed?

- [ ] Read the largest remaining attention weight once
- [ ] Check accuracy on the jade prefix only
- [x] Compare all 27 probabilities across paired colour prefixes under that removal
::: solution
Identical top choices can hide changes in probability. Record the full distributions under matched inputs.
:::
:::

::: summary
- Hold the other fields fixed.
- Compare the same output label on both inputs.
- Remove a head with an explicit zero intervention.
- Look for predictions that succeed even after removing the information path.
:::

## Exercises {#exercises}

::: exercise {#try-ablate-1 level=1 check="4"}
How many earlier colours are tested?
::: solution
The probe uses amber, blue, jade and red, giving four.
:::
:::

::: exercise {#try-ablate-2 level=1 check="23"}
How many output words lie outside the colour list?
::: solution
Subtract four from 27 to obtain 23.
:::
:::

::: exercise {#try-ablate-3 level=1 check="8"}
How many projection input rows correspond to one head?
::: solution
Each of the two heads supplies eight of sixteen channels.
:::
:::

::: exercise {#try-ablate-4 level=2 check="128"}
How many scalar entries are zeroed when one projection block is removed?
::: solution
Eight rows times sixteen columns gives 128.
:::
:::

::: exercise {#try-ablate-5 level=2 check="1"}
How many of the four prefixes have a correct top word with both heads removed?
::: solution
Only jade matches the fixed top word, so one.
:::
:::

::: exercise {#try-ablate-6 level=2}
Why is the earlier-colour change zero when both sliders specify blue?
::: solution
Both settings query exactly the same stored distribution and output label. Their difference vanishes.
:::
:::

::: exercise {#try-ablate-7 level=3}
If all four top choices are jade with only head one removed, are the distributions equal?
::: hint
Compare the blue component across several input colours.
:::
::: solution
No. With head zero retained the blue probability is about 3.14% on blue and 1.26% on jade. A remaining sensitivity can fail to change the winning word.
:::
:::

::: exercise {#try-ablate-8 level=3}
How would you extend the test without using the reserved test set?
::: solution
Repeat all four interventions across every validation route and time with identical input pairings. Report changes by colour and route, then repeat the predefined comparison across independent training seeds.
:::
:::
