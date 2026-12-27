Cut from the wide pier to the working latch. The same painted strip on the cart suddenly looks blue. Before warming the entire insert, check whether its illumination really changed. A practical comparison needs a stable surface, a shared viewing path and a reason to expect a match. The metallic latch itself is a poor reference if it catches a different reflection in the closer view.

## Pick a reference that survives the cut {#section-1}

::: definition Neutral patch {#matching-1}
A **neutral patch** in this exercise has equal red, green and blue values under the intended white and a common linear RGB representation. Use a diffuse patch large enough to avoid mixed edge pixels. Select the same material under comparable light in both shots. A painted white object under amber light may be intentionally warm.
:::

::: definition Channel gain and residual {#matching-2}
A gain $g_j$ multiplies channel $j$ of the sample $s_j$. Define the signed residual as $e_j=g_j s_j-r_j$ for reference $r_j$. A positive residual indicates excess in that channel. The lab expresses levels in percent and errors in percentage points. Green stays fixed as an anchor.
:::

::: theorem A diagonal correction for one patch {#matching-3}
With a nonzero sample in each adjustable channel, the unique gain giving zero residual there is $g_j=r_j/s_j$. A fixed green channel must already match for the entire triplet to agree. The largest error measure is $\max_j\lvert e_j\rvert$.
:::

::: proof
Set each signed residual to zero and divide by its sample. Because this operation changes each channel independently, a red adjustment cannot repair a green discrepancy. Zero maximum absolute error requires every error to vanish. When a sample is zero, multiplying by any finite gain leaves zero. A positive target then cannot be reached by this operation.
:::

::: example Match the two cards {#ex-matching-1}
The reference is $(50,50,50)$ and the sample $(40,50,62.5)$. Which gains give a match?
::: solution
The red gain is $50/40=1.25$. Blue needs $50/62.5=0.8$. Green already equals 50. The corrected triplet is $(50,50,50)$ with all three residuals zero. These gains describe this patch under the assumed model.
:::
:::

::: widget matching
red: 1
blue: 1
caption: At unit gains note the signs of red and blue errors. Adjust red alone to 1.25. Predict why the maximum error stays fixed during that improvement. Set blue to 0.80 and compare the corrected patch with the reference. Move each control one step away from the match and compare the two error sizes.
:::

## Use a second tone to challenge the fit {#section-2}

::: example A step in the controls {#ex-matching-2}
Compare a red gain of 1.20 and a blue gain of 0.85 against the target above.
::: solution
Corrected red is 48, so its residual is $-2$. Corrected blue is $62.5(0.85)=53.125$, giving $+3.125$. The maximum absolute error is 3.125 points. An equal gain step has a larger numerical effect on the larger input.
:::
:::

::: example Does the dark plank agree? {#ex-matching-3}
A second neutral should read $(20,20,20)$ but is measured at $(18,20,25)$. Apply the first patch's exact gains.
::: solution
The result is $(22.5,20,20)$. Blue still matches and red now overshoots by 2.5 points. Try a black-level check or compare the light falling on the dark plank before adding another global correction.
:::
:::

::: example A fixed channel fails {#ex-matching-4}
The sample is $(40,45,62.5)$ and the reference remains 50 in every channel. What is the smallest possible maximum error with red and blue gains alone?
::: solution
The unmodified green residual is $45-50=-5$. Red and blue can reach zero error as before. The maximum is then five points. A separate exposure assessment or an adjustable green channel is needed for a complete match.
:::
:::

## Return to the sequence {#section-3}

::: application Compare onset and return
Build a loop containing the end of A, the latch insert B and the beginning of C. Apply the same display transform throughout. Use a split screen to set the neutral reference, then play the cuts without the split. Check the dark wheel, the colour of the light core and the brightest edge of the housing. Record one stable match and one deliberate difference the director wishes to preserve.
:::

A useful reference note includes frame number, sample rectangle, whether the values are encoded or linear, the working colour space and the choice of reference shot. If a patch sits beside the moving lamp, record a short range of frames. A stable median over a clean region is often a better guide than a single noisy pixel at one instant.

::: warning Preserve intentional lighting changes
The moment the cart gives up its core, a warm patch on its body should change. Matching that patch back to its earlier brightness would weaken the story. A saturated channel also cannot tell us how bright the source originally was. Reject such patches from the fitting set and choose a stable unsaturated surface.
:::

::: history A common image format (2000)
Version 4 of ITU-R BT.709 was approved in May. The common 1920 by 1080 image format is a reminder that display conversations require a shared sampling geometry as well as colour definitions. See [High definition television and a common image format](https://www.itu.int/itunews/issue/2001/02/hdtv.html).
:::

::: quiz
Corrected red is 48 and corrected blue is 52 against a reference of 50. What error statistic reveals the mismatch even if green is exact?

- [ ] The mean signed error
- [x] The largest absolute channel error
- [ ] The green error alone
::: solution
The red and blue errors cancel in a signed sum. Their absolute values are both two.
:::
:::

Carry the matched sequence into [[colour/look]] to design a controlled highlight treatment.

::: summary
- Match a stable, unclipped surface.
- Calculate gains in a named signal space.
- Inspect signed errors and a second reference.
- Play the cuts before approving the grade.
:::

## Exercises {#exercises}

::: exercise {#try-matching-1 level=1 check="5/4"}
Find the gain mapping 32 to 40.
::: solution
Divide $40/32=1.25$.
:::
:::

::: exercise {#try-matching-2 level=1 check="-3"}
A corrected channel reads 47 against reference 50. Find the signed residual in points.
::: solution
Subtract $47-50=-3$.
:::
:::

::: exercise {#try-matching-3 level=1 check="4"}
Find the largest absolute error among $-4,0,3$.
::: solution
Their magnitudes are 4, 0 and 3. The largest is 4.
:::
:::

::: exercise {#try-matching-4 level=2}
A blue input is 60 and the reference 48. What gain is needed and what happens to a second blue input of 30?
::: solution
Use $48/60=0.8$. The second input becomes $30(0.8)=24$.
:::
:::

::: exercise {#try-matching-5 level=2}
Red input is 25 and the target 50. The largest available gain is 1.5. Find the smallest attainable absolute error.
::: solution
At maximum gain the output is 37.5. The remaining gap is $50-37.5=12.5$ points.
:::
:::

::: exercise {#try-matching-6 level=2}
Why can a moving highlight on polished brass give unstable gain estimates?
::: solution
The sampled value includes a reflection that changes with view and illumination. Use a diffuse patch nearby, then check the highlight separately as part of the shot.
:::
:::

::: exercise {#try-matching-7 level=3}
Fit a gain and offset $y=gx+b$ so that inputs 10 and 40 become 15 and 51. Would gain alone fit both?
::: hint
Subtract the two equations to eliminate the offset.
:::
::: solution
The slope is $(51-15)/(40-10)=1.2$. Then $b=15-12=3$. Gain alone would require both $15/10$ and $51/40$, which differ.
:::
:::

::: exercise {#try-matching-8 level=3}
A neutral matches exactly but a red painted object still changes hue. Design a test for a colour-dependent error.
::: hint
Use several coloured references under the same light.
:::
::: solution
Compare unsaturated patches of known colours in both shots under a shared transform. Errors confined to particular colours suggest illumination spectra or a colour-space conversion issue. Verify input assignments before introducing selective adjustments. A diagonal fit to grey alone cannot identify cross-channel mixing.
:::
:::
