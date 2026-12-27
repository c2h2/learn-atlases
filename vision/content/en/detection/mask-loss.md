A ten by ten inspection image contains eight bright flecks belonging to the foreground. A classifier that paints all one hundred pixels as background obtains 92 percent pixel accuracy and misses every fleck. To learn from such images we need to decide whether the training objective should reward calibrated probabilities at every pixel, overlap with the small foreground region or a combination. Two common objectives give different answers even on a toy example with only two probability values.

## A probabilistic score and an overlap score

:::definition Binary cross-entropy
Let $y_i$ be a binary foreground indicator and $p_i$ the predicted probability of foreground at pixel $i$. The mean **binary cross-entropy** is $-\frac1N\sum_i[y_i\ln p_i+(1-y_i)\ln(1-p_i)]$. Each pixel contributes the negative log probability assigned to its true class. A confident wrong prediction incurs a large penalty.
:::

:::definition Soft Dice overlap
The version used here is $D=2\sum_i p_i y_i/(\sum_i p_i+\sum_i y_i)$. The corresponding loss is $1-D$. Its numerator rewards predicted probability mass on the true foreground. Its denominator includes the total predicted mass anywhere in the image. The lab uses neither a smoothing constant nor squared probabilities in the denominator.
:::

:::theorem Reduce both objectives to three numbers
Suppose $n$ of $N$ pixels are foreground, all with prediction $h$, and every background prediction is $q$. The loss is $L_{\rm BCE}=-[n\ln h+(N-n)\ln(1-q)]/N$, and overlap is $D=2nh/[n+nh+(N-n)q]$.
:::

:::proof
On foreground pixels $y_i=1$, so the log term is $\ln h$ and the product $p_i y_i=h$. Background pixels contribute $\ln(1-q)$ to the log sum and zero to the overlap numerator. Adding all predicted probabilities gives $nh+(N-n)q$ while the target count is $n$. Substitution gives both expressions and shows how class frequency enters each.
:::

:::example Read the initial grid
For eight foreground pixels in a hundred, use $h=0.8$ and $q=0.1$. Find predicted foreground mass, cross-entropy and soft Dice.
:::solution
The true region receives $8(0.8)=6.4$ units of mass and the background receives $92(0.1)=9.2$. The total is 15.6. Dice is $12.8/(8+15.6)\approx0.5424$, with loss about 0.4576. The mean negative log probability is $-[8\ln0.8+92\ln0.9]/100\approx0.1148$.
:::
:::

:::widget mask-loss
title: Two mask objectives
count: 8
hit: 0.8
falsep: 0.1
caption: The target fills the first cells in row order. The probability grid uses one value on that region and another off it. Keep probabilities fixed and reduce the foreground count from eight to one. Compare both losses. Return to eight and reduce the background probability from 0.1 to 0.01. Decide whether a thresholded prediction at 0.5 would change.
:::

:::example When the object becomes rare
Leave the initial probabilities unchanged and set the true count to one. Explain why one loss falls while the other rises.
:::solution
The single foreground contributes slightly more log loss per pixel than the background because $-\ln0.8>-\ln0.9$. Replacing seven foreground pixels with background lowers mean cross-entropy to about 0.1065. Predicted mass is now 10.7, so Dice drops to $1.6/11.7\approx0.1368$. Its loss rises to 0.8632. Diffuse false mass dominates the small region.
:::
:::

:::example Identical decisions, different soft scores
At eight foreground pixels compare $q=0.1$ and $q=0.01$ with $h=0.8$. Are the hard masks equally accurate?
:::solution
Both hard masks are perfect at threshold 0.5. The smaller $q$ reduces background mass from 9.2 to 0.92, raising soft Dice to about 0.8355 and reducing cross-entropy to about 0.0271. A hard metric has discarded changes in confidence that both training losses can still measure.
:::
:::

## Inspect the effect of one prediction

:::example A shared denominator
Let $A=\sum p_i y_i$ and $S=\sum p_i+\sum y_i$. How does a small increase in one background probability affect soft Dice at the initial settings?
:::solution
A background change leaves $A$ fixed and increases $S$. The derivative of $2A/S$ is $-2A/S^2$, initially $-12.8/23.6^2\approx-0.0230$. Changing a different pixel elsewhere in the image can alter this derivative through $A$ or $S$. For mean cross-entropy each pixel's term is local to that prediction.
:::
:::

A practical study should state whether Dice is calculated separately on each image and averaged, or whether all pixels in a batch enter one numerator and one denominator. A large foreground image dominates the pooled ratio more than it dominates an unweighted image average. Also specify how to handle an empty foreground in both prediction and target. One convention counts that as perfect agreement. Another reports empty cases separately because the raw ratio is undefined.

To choose a training objective, evaluate the desired downstream behaviour on held-out masks. A count of connected components, a contour error and a region overlap can disagree sharply after one thin bridge joins two objects. If probabilities will be used directly, also assess calibration. Combining a pixelwise loss with an overlap loss requires recording both coefficients, the reductions and the threshold used at evaluation.

:::warning Neither objective sees the spatial arrangement here
Permute the target pixels and their associated predictions together. Both sums remain unchanged even if a compact region breaks into many pieces. The lab simulates the probability values directly and uses the known target to group pixels. A trained network must infer those probabilities from the input image, where sharp boundaries and weak texture may introduce additional errors.
:::

:::history Dense predictions from a network (2015)
Long, Shelhamer and Darrell presented fully convolutional networks for semantic segmentation at CVPR. Dense output maps make it possible to define a loss over an entire image of class predictions.
:::

:::quiz
With one true foreground pixel and all predictions background, what is hard foreground Dice?
- [x] Zero
- [ ] One
- [ ] Undefined
:::solution
The intersection is empty but the denominator contains the true pixel.
:::
:::

## Where this leads

Evaluate a ranked list of detected objects in [[detection/average-precision]].

:::summary
- Count the number of foreground and background terms.
- Soft overlap includes probability mass below any decision threshold.
- Declare aggregation and empty-mask conventions.
:::

## Exercises

:::exercise {level=1 check="92"}
How many background pixels occur at $n=8,N=100$?
:::solution
Subtract eight from 100 to get 92.
:::
:::

:::exercise {level=1 check="6.4"}
Find total predicted mass on eight foreground sites at probability 0.8.
:::solution
Multiply $8(0.8)=6.4$.
:::
:::

:::exercise {level=1 check="0.25"}
Find Dice loss for overlap 0.75.
:::solution
Subtract 0.75 from one to get 0.25.
:::
:::

:::exercise {level=2}
All predicted probabilities equal 0.5. What is mean cross-entropy for any foreground count?
:::solution
Every true class receives probability 0.5, so the mean is $\ln2\approx0.6931$.
:::
:::

:::exercise {level=2}
A binary prediction has ten positives, eight true positives and twelve target positives. Compute Dice.
:::solution
The numerator is sixteen and denominator 22, giving $8/11\approx0.7273$.
:::
:::

:::exercise {level=2}
Under the same counts find IoU.
:::solution
The union count is $10+12-8=14$, giving $8/14=4/7$.
:::
:::

:::exercise {level=3}
Derive the hard-mask relation between Dice $D$ and IoU $J$ for a nonempty union.
:::hint
Substitute the inclusion–exclusion identity.
:::
:::solution
Write intersection as $I$ and union as $U$. The two mask sizes sum to $U+I$. Thus $D=2I/(U+I)=2J/(1+J)$. The inverse relation is $J=D/(2-D)$.
:::
:::

:::exercise {level=3}
Derive the derivative of soft Dice with respect to an individual foreground probability.
:::hint
Differentiate numerator and denominator separately.
:::
:::solution
Increasing the probability increases both $A$ and $S$ at unit rate. The quotient rule gives $2(S-A)/S^2$, positive for a nonempty target. This differs from the negative derivative for background entries.
:::
:::
