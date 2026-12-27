A machine prints a small registration mark at regular intervals along a strip of paper. Two marks look much alike, and the second scan is brighter than the first. A direct pixel comparison now prefers the wrong copy of the mark. How can we decide whether a difference in brightness should count as evidence against a match? Two familiar scores give different answers and expose the assumptions hidden inside a template search.

## Slide a fixed template

:::definition Patch and candidate window
A **template** is a stored array of values $a_1,\ldots,a_n$ in a specified order. At each possible location extract a window $b_1,\ldots,b_n$ in the same order. The comparison assumes that corresponding entries refer to the same relative position. A search over translations changes only the window origin.
:::

:::definition Sum of squared differences
The **SSD** score is $\sum_i(a_i-b_i)^2$. Lower is better. If an additive brightness offset of $c$ affects every template pixel, the correct location alone contributes $nc^2$ even in an otherwise perfect scan. A change in contrast can also make larger values contribute larger errors.
:::

:::example Two plausible windows
The template is $(2,5,2)$. Compare windows $(5,8,5)$ and $(2,4,3)$ by SSD. Which one preserves the template under an additive brightness change?
:::solution
The first has three errors of magnitude three, giving 27. The second has squared errors zero, one and one, giving two. SSD prefers the second even though the first is an exact copy plus three. To a calibrated intensity measurement the offset could be important. To a shape comparison it might be incidental.
:::
:::

## Compare variation about the mean

:::definition Zero-mean normalised cross-correlation
Centre the vectors $u_i=a_i-\bar a$ and $v_i=b_i-\bar b$. The **ZNCC** score is $u^\mathsf{T}v/(\lVert u\rVert_2\lVert v\rVert_2)$ for nonconstant patches. This is the cosine of the angle between the centred vectors. Higher is better and the score lies between −1 and one.
:::

:::theorem Brightness and contrast invariance
For an unchanged template, replacing every window sample $b_i$ by $g b_i+c$ with $g>0$ leaves ZNCC unchanged in exact arithmetic, provided the original scores are defined.
:::

:::proof
The new local mean is $g\bar b+c$. Subtracting this from the new vector leaves $gv$. Its dot product with $u$ is multiplied by $g$, and its length by $\lvert g\rvert$. For a positive gain the two factors cancel. A negative gain reverses the sign of the score. A gain of zero makes the window constant.
:::

:::example Applying the second score
Revisit the two three-pixel windows. Compute both correlations with the template.
:::solution
The centred template is $(-1,2,-1)$. The first centred window is identical, giving one. The second is $(-1,1,0)$, giving $3/\sqrt{12}\approx0.866$. The order of preference reverses after removing mean brightness and common scale.
:::
:::

:::widget patch
title: A template search
shift: 6
gain: 1
offset: 15
caption: The five-cell template moves beneath a seventeen-cell strip. Bars show SSD and the blue trace shows ZNCC over the thirteen valid offsets. With gain one and brightness offset 15, compare positions six and zero. Then reduce the brightness offset to zero. Watch which score changes its preferred position.
:::

:::example The misleading duplicate
The lab template is $(52,86,132,112,46)$. At the default settings position zero contains $(57,103,145,106,56)$. Compare the SSD values at the two tested positions.
:::solution
At zero the signed differences of the window from the template are $(5,17,13,-6,10)$. Their squared sum is 619. At six every entry is 15 higher, giving $5(225)=1125$. The false match scores better by SSD. ZNCC is about 0.972 at zero and exactly one at six.
:::
:::

:::example A flat patch
One candidate contains five copies of 80. Is its ZNCC against the nonconstant template zero?
:::solution
Its centred vector is the zero vector. Both its dot product and norm vanish, so the quotient is undefined. A robust search can reject windows whose variance falls below a documented noise floor. Assigning zero is an implementation policy with consequences for ranking.
:::
:::

A useful check expands SSD as $\sum a_i^2+\sum b_i^2-2\sum a_i b_i$. The first term is constant across locations. Window sums and sums of squares can be updated as a window slides by removing one column and adding another. The cross-product still depends on which values face each other. This distinction explains why fast template matching often separates local statistics from the correlation calculation.

For a five-pixel template a single wrong pixel can dominate the SSD. It is worth listing the five individual squared errors next to their total. A mismatch confined to one site suggests a different cause from a uniform discrepancy spread across the whole window.

:::warning The assumed alignment can fail
A rotated mark, a change of scale, a shadow crossing half a patch or a clipped highlight can break the common affine model. The lab computes scores on unrounded floating-point samples, clipping only the grey preview. If a real camera clips before measurement, proportional contrast can no longer be assumed. Inspect the leading alternatives before accepting a location.
:::

:::history Efficient normalisation
J. P. Lewis’s [Fast Template Matching](https://www.scribblethink.org/Work/nvisionInterface/vi95_lewis.pdf) describes using precomputed sums to support the normalisation needed at many template locations.
:::

:::quiz
A nonconstant candidate equals twice a nonconstant template plus five. What is the exact ZNCC without clipping?
- [ ] Zero
- [ ] Two
- [x] One
:::solution
The centred vectors are parallel and point the same way.
:::
:::

## Where this leads

Replace raw samples with local directions in [[matches/orientations]].

:::summary
- Define valid window positions and the order of entries.
- SSD penalises changes in absolute intensity.
- ZNCC removes a common positive gain and offset when both patches have variation.
:::

## Exercises

:::exercise {level=1 check="13"}
How many length-five windows fit a row of length 17 at unit stride?
:::solution
Start indices zero through twelve give 13 locations.
:::
:::

:::exercise {level=1 check="48"}
A three-pixel copy has an offset of four throughout. Find SSD.
:::solution
Each contributes 16, totalling 48.
:::
:::

:::exercise {level=1 check="-1"}
A candidate equals 100 minus the nonconstant template. Find unclipped ZNCC.
:::solution
Centring gives exact negative vectors, with cosine −1.
:::
:::

:::exercise {level=2}
Centre the vector $(1,4,7)$.
:::solution
Subtract the mean four to obtain $(-3,0,3)$.
:::
:::

:::exercise {level=2}
Find SSD between $(3,2,4)$ and $(2,4,4)$.
:::solution
The differences are $(1,-2,0)$. Squaring and adding gives five.
:::
:::

:::exercise {level=2}
Could two different positions both have correlation one?
:::solution
Yes. Repeated copies with different positive gains and offsets can each produce the same unit centred vector.
:::
:::

:::exercise {level=3}
Derive an expression for centred dot product using uncentred sums.
:::hint
Replace each sum of samples by its mean times the count.
:::
:::solution
Expand $\sum(a_i-\bar a)(b_i-\bar b)$. The two linear terms total $-2n\bar a\bar b$, and the final term adds $n\bar a\bar b$. The result is $\sum a_i b_i-(\sum a_i)(\sum b_i)/n$.
:::
:::

:::exercise {level=3}
After centring, normalise two nonzero vectors to unit length. Prove that minimising squared distance is equivalent to maximising ZNCC.
:::hint
Expand the squared Euclidean norm.
:::
:::solution
For unit vectors $u,v$, $\lVert u-v\rVert^2=1+1-2u^\mathsf{T}v=2-2\,\mathrm{ZNCC}$. This decreases strictly with the correlation, so it gives the reverse numerical ordering and the same best match.
:::
:::
