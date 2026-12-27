A picture of a ceramic tile is assigned three scores for a circle, a triangle and a square. The largest score selects the circle. But a narrow win over a triangle carries different information from an overwhelming win. A single probability distribution lets us describe that difference and assign a continuous penalty to the model when a training label is available. Its numbers depend on the gaps between scores and on the scale used to express those gaps.

## Normalise a set of competing scores

:::definition Logits and softmax
For mutually exclusive labels let $z_i$ denote class scores, often called **logits**. Given a positive temperature $T$, the **softmax** distribution is $p_i=\exp(z_i/T)/\sum_j\exp(z_j/T)$. All entries are positive for finite scores in exact arithmetic and their sum is one. The last score in the lab is fixed at zero as a reference.
:::

:::definition Log loss for one true class
If the true label is $y$, the **negative log likelihood** is $\ell=-\ln p_y$. We use natural logarithms. This is also the cross-entropy with a target distribution placing all its mass on class $y$. The loss approaches zero as $p_y$ approaches one and grows without bound as $p_y$ approaches zero.
:::

:::example A three-way prediction
Use scores $(2,1,0)$ and temperature one, with A as the true class. Compute the three probabilities and the loss.
:::solution
The unnormalised weights are approximately $(7.389,2.718,1)$. Divide each by 11.107 to obtain $(0.6652,0.2447,0.0900)$ to four decimals. Class A wins and the loss is $-\ln(0.66524)\approx0.4076$. Small rounding differences explain why displayed probabilities may sum to slightly less than one.
:::
:::

:::theorem Score differences determine odds
For any two classes $i,j$, the log probability ratio $\ln(p_i/p_j)$ equals $(z_i-z_j)/T$. Adding a shared constant to all scores leaves the entire distribution unchanged.
:::

:::proof
Divide two softmax entries. Their common denominator cancels and the ratio of exponentials becomes $\exp((z_i-z_j)/T)$. Taking a natural logarithm gives the claim. A common shift of the scores cancels from every difference. Equivalently it multiplies every unnormalised weight and their sum by the same positive factor, which disappears in the normalisation.
:::

## Change confidence without changing the winner

:::widget softmax
title: Class scores and log loss
a: 2
b: 1
temp: 1
caption: With scores A and B at two and one, compare temperatures 0.5, one and two. Record the top label and the log loss for each. Exchange the two scores and repeat. Look especially at the loss at low temperature when the wrong label wins. Make all scores zero to test how ties appear.
:::

:::example A more confident mistake
At scores $(1,2,0)$, compare the loss for true A at temperature one with the loss at temperature one half.
:::solution
At one the A probability is about 0.2447, giving loss 1.4076. At one half the effective scores are $(2,4,0)$. The A probability falls to approximately 0.1173 and loss rises to 2.1429. The label B wins both times. The smaller temperature sharpens the model's misplaced preference.
:::
:::

:::example Large numbers, modest differences
A network produces $(1002,1001,1000)$ at unit temperature. How can we calculate the probabilities without exponentiating the original values?
:::solution
Subtract the largest score, giving $(0,-1,-2)$. Exponentials are now at most one and their sum at least one. The probabilities match the first example exactly in real arithmetic. For the loss, use $\ln\sum_j\exp((z_j-m)/T)+(m-z_y)/T$ with $m=\max_j z_j$ to avoid taking a logarithm of a rounded zero.
:::
:::

:::example Which score should move?
At unit temperature and true label A, find the loss gradient with respect to the initial three scores.
:::solution
Rewrite the loss as $\ln\sum_j e^{z_j}-z_A$. Differentiating the first term gives $p_i$ and the second subtracts one for class A only. The gradient is about $(-0.3348,0.2447,0.0900)$. Moving opposite this gradient raises A and lowers both competitors, with the larger correction on B.
:::
:::

A model that reports 0.9 probability can still be wrong on an individual tile. To examine calibration, collect independent examples assigned similar confidence and compare the fraction of correct predictions with their average reported confidence. If many predictions near 0.9 are correct only seven times in ten, the model is overconfident in that group. Temperature can be fitted on a held-out validation set by minimising average log loss. A further test set is needed to evaluate that choice fairly.

Changing temperature by a positive factor preserves strict score order because the exponential function increases monotonically. At very high temperatures finite scores approach equal probabilities. At very low temperatures a unique largest score takes almost all the mass. If several scores tie for the maximum, they share the limiting mass equally. The lab uses the first tied entry for the displayed top label, so check the numbers when that convention matters.

:::warning Competing labels are an assumption
A drawing could contain both a circle and a square. If both labels may be correct simultaneously, a single distribution summing to one forces unnecessary competition. Define whether the task predicts one exclusive category, a set of labels or a separate class for each location before choosing the final layer and loss.
:::

:::history Post-training calibration
Guo and colleagues' 2017 study [On Calibration of Modern Neural Networks](https://proceedings.mlr.press/v70/guo17a.html) evaluated temperature scaling as a simple way to adjust the confidence of trained classification models.
:::

:::quiz
At equal finite scores for three classes, what is the loss for one true label?
- [ ] Zero
- [ ] One third
- [x] The natural logarithm of three
:::solution
Each probability is one third, and $-\ln(1/3)=\ln3$.
:::
:::

## Where this leads

Use a gradient to adjust a model parameter in [[learning/descent]].

:::summary
- Probability ratios depend on score differences.
- Subtract the maximum before computing exponentials.
- Changing confidence and changing the winning label are separate effects.
:::

## Exercises

:::exercise {level=1 check="1"}
For two equal logits find the ratio of their probabilities.
:::solution
Their difference is zero, giving $\exp(0)=1$.
:::
:::

:::exercise {level=1 check="2"}
If $z_A-z_B=4$ and $T=2$, find $\ln(p_A/p_B)$.
:::solution
Divide four by two to obtain two.
:::
:::

:::exercise {level=1 check="0"}
For a true probability of one, find the log loss.
:::solution
Since $\ln1=0$, the loss is zero.
:::
:::

:::exercise {level=2}
Compute loss at true-class probability 0.25.
:::solution
It is $-\ln(0.25)=\ln4\approx1.3863$.
:::
:::

:::exercise {level=2}
The scores are $(4,1,2)$. Shift them so all exponentials are at most one at positive temperature.
:::solution
Subtract four from every entry, giving $(0,-3,-2)$.
:::
:::

:::exercise {level=2}
What happens if all scores and the positive temperature double together?
:::solution
Every quotient $z_i/T$ remains unchanged. Hence probabilities and loss are identical.
:::
:::

:::exercise {level=3}
Derive the log-loss gradient for general positive temperature.
:::hint
Differentiate the logarithm and the selected score separately.
:::
:::solution
Write $\ell=\ln\sum_j\exp(z_j/T)-z_y/T$. The chain rule gives $\partial\ell/\partial z_i=(p_i-\mathbf1_{i=y})/T$. The sum of the components is zero, consistent with invariance to a common shift.
:::
:::

:::exercise {level=3}
Two predictions assign true-class probabilities $(0.9,0.1)$. Compare their mean log loss to two predictions assigning $(0.5,0.5)$.
:::hint
Combine the two logarithms into the logarithm of a product.
:::
:::solution
The first pair gives $-\ln\sqrt{0.09}=-\ln0.3\approx1.204$. The second gives $-\ln0.5\approx0.693$. The arithmetic means coincide but the first pair suffers a larger penalty for its low probability.
:::
:::
