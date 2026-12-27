Photograph a painted toy from one position, then make two views by cropping and changing brightness. No category name is attached. We still know that these particular views came from the same original photograph. A contrastive objective uses this pairing as a training signal. It asks the representation of one view to favour its partner over other candidate views. Before choosing a network, we can study what that request means geometrically with just three arrows on a circle.

## Build a comparison in embedding space

:::definition Normalised embedding
An image encoder produces a vector $z$ that describes a view. When $z\ne0$, its **normalised embedding** is $u=z/\lVert z\rVert_2$. For two unit vectors $u,v$, the dot product is their cosine similarity $\cos\theta$, between −1 and one. This removes the effect of positive rescaling of either original vector and retains directional information.
:::

:::definition Anchor, positive and rival
Take an **anchor** view with embedding $u$. A paired positive view has embedding $v_+$ and another candidate has embedding $v_-$. Let the corresponding cosines be $s_+,s_-$. In our two-candidate experiment their logits are these similarities divided by a positive temperature $T$. The target identifies the paired candidate. The anchor itself is excluded from the candidate list.
:::

:::theorem The loss depends on a similarity gap
For a single rival, the positive probability is $p_+=1/(1+\exp((s_--s_+)/T))$ and its log loss is $\ell=\ln(1+\exp((s_--s_+)/T))$.
:::

:::proof
Start with the softmax fraction $\exp(s_+/T)/[\exp(s_+/T)+\exp(s_-/T)]$. Divide numerator and denominator by the positive exponential. Taking a negative natural logarithm gives the loss. For fixed temperature, increasing the positive similarity while holding the rival fixed decreases the loss. Increasing both similarities by the same feasible amount cancels in the difference.
:::

:::example Two transformations of the toy
The positive vector is 25 degrees from the anchor and the rival 70 degrees away. Compute the probability and loss at temperature 0.3.
:::solution
The cosines are approximately 0.9063 and 0.3420. Their difference divided by temperature is $0.5643/0.3\approx1.881$. Therefore $p_+\approx1/(1+e^{-1.881})=0.8677$ and $\ell\approx0.1419$. The anchor favours its partner but still assigns some probability to the rival.
:::
:::

:::widget contrastive
title: A contrastive objective
positive: 25
negative: 70
temp: 0.3
caption: The anchor points right. The blue positive moves above it and the orange rival below it. Set both angles to 60 degrees and sweep temperature. Then hold the rival at 60 and move the positive to 30, followed by 90. Compare the effect of lowering temperature when the correct candidate has the larger cosine and when it has the smaller one.
:::

:::example Equal angles, different arrows
At two angles of 60 degrees the candidate vectors point in different directions. Can temperature decide which matches the anchor better?
:::solution
Both dot products equal 0.5 because the anchor is horizontal and only sees their equal horizontal components. The probability is exactly one half and loss $\ln2\approx0.6931$ at every positive temperature. Distinct candidate embeddings can remain indistinguishable to a specific anchor.
:::
:::

:::example A confidently wrong order
Use positive angle 90 degrees and rival angle 60 degrees. Compare temperatures 0.5 and 0.1.
:::solution
The cosines are zero and 0.5. At temperature 0.5 the exponent argument is one and the loss $\ln(1+e)\approx1.3133$. At 0.1 the argument is five and loss about 5.0067. A smaller temperature strongly penalises a reversed ranking in this case.
:::
:::

## The comparison set matters

:::example Add identical rivals
Suppose a positive and one rival have a scaled similarity gap of $\ln3$. What happens to the positive probability if three rivals each have that same lower similarity?
:::solution
Each rival contributes one third as much unnormalised weight as the positive. One rival gives $1/(1+1/3)=0.75$. Three give $1/(1+3/3)=0.5$. The pairwise geometry has stayed fixed while the normalisation changed. Raw losses from experiments with different candidate counts therefore need context.
:::
:::

The construction of a positive pair is a design decision about which distinctions should survive. Cropping and a brightness change may preserve the identity of a painted toy. A severe crop containing only the background can make the positive pair misleading. If the intended task is to identify the paint colour, aggressive colour transformations may erase exactly the feature that matters. Inspect paired samples as carefully as ordinary labels, using the reasoning from [[learning/augment]].

A useful check freezes the encoder and builds a simple classifier on a small independent labelled set. Compare this with nearest-neighbour retrieval on held-out views and inspect the mistakes. A representation may distinguish individual photographs very well while grouping objects by background texture or lighting. Separate tests of object identity, category and appearance changes tell us more than a single contrastive training score.

:::warning A rival can be a semantic match
A different photograph of the same kind of toy may appear as a negative candidate. Separating it can conflict with a later classification task. The lab shows one comparison and treats the embeddings as given. Real training updates many shared encoder parameters, which couples changes in different examples. Unit normalisation also requires handling vectors whose norm is zero or extremely small.
:::

:::history Contrasting augmented views (2020)
SimCLR examined how image transformations and a contrastive objective can train visual representations without class labels. The unit circle isolates a single comparison from a training batch that would typically contain many augmented views.
:::

:::quiz
What probability does the positive receive when both candidate angles are identical in this lab?
- [x] One half
- [ ] One
- [ ] Zero
:::solution
Equal cosines produce equal logits and the two weights sum to one.
:::
:::

## Where this leads

Compare a picture with a description in [[attention/alignment]].

:::summary
- Normalisation converts dot products to angular similarity.
- The loss depends on competitors as well as the positive pair.
- Choose view transformations that preserve useful distinctions.
:::

## Exercises

:::exercise {level=1 check="1"}
Find cosine similarity for identical nonzero unit vectors.
:::solution
The angle is zero and its cosine one.
:::
:::

:::exercise {level=1 check="0"}
Find the cosine of a 90-degree separation.
:::solution
Orthogonal vectors have zero dot product.
:::
:::

:::exercise {level=1 check="0.5"}
A single rival ties the positive. Find its probability.
:::solution
Equal weights share the total equally, giving 0.5.
:::
:::

:::exercise {level=2}
Normalise $(3,4)$ and compare its cosine to the rightward unit anchor.
:::solution
The length is five, giving $(0.6,0.8)$. The horizontal component 0.6 is the cosine.
:::
:::

:::exercise {level=2}
With equal candidate probabilities, what is the log loss for the positive?
:::solution
Compute $-\ln(1/2)=\ln2\approx0.6931$.
:::
:::

:::exercise {level=2}
What happens to cosine if a nonzero unnormalised embedding is multiplied by five before normalisation?
:::solution
Its length also grows by five. The normalised direction and cosine stay fixed.
:::
:::

:::exercise {level=3}
Derive the loss gradient with respect to the positive and rival similarities.
:::hint
Differentiate the log of one plus an exponential.
:::
:::solution
Let $a=(s_--s_+)/T$. Then $\partial\ell/\partial a=e^a/(1+e^a)=1-p_+$. The gradients are $-(1-p_+)/T$ for the positive and $(1-p_+)/T$ for the rival. Their sum is zero.
:::
:::

:::exercise {level=3}
For $m$ equally similar rivals, find the gap $\Delta=s_+-s_-$ needed to reach positive probability at least 0.9.
:::hint
Factor the positive exponential from the denominator.
:::
:::solution
The probability is $1/(1+m e^{-\Delta/T})$. Requiring at least 0.9 gives $m e^{-\Delta/T}\le1/9$, hence $\Delta\ge T\ln(9m)$. If this exceeds two, cosine scores cannot meet the requirement.
:::
:::
