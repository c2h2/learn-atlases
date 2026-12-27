For an independent effects exercise, photograph a small brass model against a green screen and place it over a painted pier. A green reflection runs along an entirely solid rim. A second green band belongs to the distant screen seen through an opening in the wheel. Removing every trace of green with a single opacity control would cut a hole through both. Plan separate tests for where the model ends and what colour its surface should be.

## Measure the screen signal {#section-1}

::: definition Green excess {#key-1}
For channels on a common scale, define the teaching score $e=G-\max(R,B)$. A neutral grey scores zero even when it is bright. A blue object can score below zero. The lab fixes red at 30 and blue at 20 and measures all channel values on a 0 to 100 scale.
:::

::: definition Key and despill {#key-2}
A **key** estimates a foreground matte using an image measurement. **Despill** corrects a colour cast caused by the screen illuminating or reflecting in the foreground. A matte may be perfect while reflected green remains. The lab shows two proposed operations on one source sample so their effects can be examined separately.
:::

::: theorem A soft threshold {#key-3}
Choose threshold $T$ and positive transition width $w$ in channel points. The foreground opacity is $\alpha=1-\min(1,\max(0,(e-T)/w))$. The separate demonstration of despill sets $G'=\min(G,30)$ without changing the estimated matte.
:::

::: proof
Assign zero screen weight for $e\leq T$ and full screen weight for $e\geq T+w$. Interpolate linearly between them. Subtract the resulting screen weight from one to retain the foreground. Inside the ramp, increasing $G$ by one point lowers opacity by $1/w$ with red and blue fixed. The colour cap has a different threshold and may act on a fully opaque sample.
:::

::: example A default screen sample {#ex-key-1}
For $(R,G,B)=(30,65,20)$, $T=20$ and $w=15$, find the matte and corrected green.
::: solution
The excess is $65-30=35$. This is exactly the upper endpoint $20+15$. Foreground opacity reaches zero. The separate colour operation lowers green to 30 by removing 35 points. In a final merge the fully transparent foreground contributes nothing at this location.
:::
:::

::: widget key
green: 65
threshold: 20
width: 15
caption: Starting at 65 green, move down to 60, 50 and 40 with the threshold and width unchanged. Predict where opacity first reaches one and whether the green removal stops there. Compare 60 green at widths 15 and 30. The colour-corrected patch should remain identical while the matte changes.
:::

## Probe the hard cases {#section-2}

::: example An uncertain edge {#ex-key-2}
At green 60 with the default red, blue and threshold, what do widths 15 and 30 predict?
::: solution
Excess is 30, so the ramp argument is $10/w$. Opacity rises from $1-10/15=1/3$ to $1-10/30=2/3$. A wider ramp can keep more of a partly green edge. Check whether it also retains the screen.
:::
:::

::: example Solid metal with a cast {#ex-key-3}
A solid region has channels $(30,45,20)$ and the default threshold. What does the lab preserve and what does it change?
::: solution
Excess 15 lies below 20. The matte remains fully opaque. Despill still removes 15 points from green. A comparison with the same metal under neutral surroundings can tell us whether that much correction is plausible.
:::
:::

::: example A known mixture {#ex-key-4}
In a separate linear test a foreground has green value 20 and the screen has green value 80. An observed pixel has green value 50. Find coverage if both endpoint colours are known and no spill occurs.
::: solution
Solve $50=20\alpha+80(1-\alpha)$. This gives $\alpha=0.5$. The teaching score has no access to both endpoint colours. Its thresholded estimate need not recover that physical mixture.
:::
:::

## Build a test strip before the final merge {#section-3}

::: application Select four patches
Sample clear screen, a wheel opening, a solid brass rim and a blurred spoke. Save each original channel triplet and the matte. Inspect the matte alone for holes and flicker. Next view the isolated colour correction on the rim. Finally merge over a dark target and a bright target. Check the moving spoke at normal speed. Correct a missing solid region with a tracked protection mask before making the entire key less selective.
:::

Save the order of operations with the test. If the green cap is applied before calculating excess, every capped sample in this particular lab has $G'\leq30$ and therefore $e'\leq0$. With nonnegative thresholds that makes even clear screen fully opaque. Derive the key from the original colour and keep a separate correction branch.

::: warning A real green object is ambiguous
Two samples with identical measured channels receive identical scores. No choice of threshold can preserve a green prop and remove an identical screen sample at the same time. Use position, time, an additional matte or a different capture arrangement. The demonstration cap also removes legitimate green from many materials.
:::

::: history A blue-screen design (1973)
Leo Hanseman's [blue-screen travelling matte patent](https://patents.google.com/patent/US3778542A/en) was published in 1973. A travelling matte follows the changing outline through successive frames. Its screen colour and circuitry differ from the green-channel exercise here.
:::

::: quiz
A solid rim is correctly opaque but still reflects green. Which operation deserves inspection first?

- [ ] Lower the opacity threshold
- [x] Inspect the despill branch
- [ ] Blur the whole matte
::: solution
The coverage is already correct. The cast belongs to the retained foreground colour.
:::
:::

Check a protection mask against a moving plate in [[composite/trackfit]].

::: summary
- Measure excess on the original sample.
- Inspect matte and despill separately.
- Protect ambiguous foreground colours with independent information.
:::

## Exercises {#exercises}

::: exercise {#try-key-1 level=1 check="25"}
Find green excess for $(30,55,20)$ in channel points.
::: solution
Subtract the larger of red and blue to get $55-30=25$.
:::
:::

::: exercise {#try-key-2 level=1 check="1/2"}
For excess 30, threshold 20 and width 20, find foreground opacity.
::: solution
The ramp weight is $10/20=0.5$. Its complement is 0.5.
:::
:::

::: exercise {#try-key-3 level=1 check="40"}
How many channel points are removed by a green cap of 30 when green is 70?
::: solution
Subtract $70-30=40$.
:::
:::

::: exercise {#try-key-4 level=2}
For red 30, blue 20, threshold 12 and width 8, find the green value where foreground opacity first reaches zero as green increases.
::: solution
Require excess $12+8=20$, so green must reach $30+20=50$.
:::
:::

::: exercise {#try-key-5 level=2}
A sample is $(10,35,45)$. Would the general excess score suggest a strong screen signal?
::: solution
No. Blue is the largest competing channel and excess is $35-45=-10$. A nonnegative threshold preserves this sample.
:::
:::

::: exercise {#try-key-6 level=2}
One pixel alternates between excess 24 and 26. Threshold is 20 and width 10. Find its opacity range.
::: solution
The two opacities are $1-4/10=0.6$ and $1-6/10=0.4$. A two-point input fluctuation causes a 0.2 swing.
:::
:::

::: exercise {#try-key-7 level=3}
In a linear ramp, opacity should be 0.8 at excess 16 and 0.2 at excess 28. Solve for threshold and width.
::: hint
Infer slope first.
:::
::: solution
The slope is $-0.6/12=-0.05$, giving width 20. At excess 16, screen weight is 0.2, so $16-T=4$. The threshold is 12.
:::
:::

::: exercise {#try-key-8 level=3}
A wheel opening has the same sampled colour as a painted green panel on the cart. Propose a treatment that survives motion.
::: hint
Consider what differs between the two regions besides colour.
:::
::: solution
Track the painted panel and restrict a foreground protection matte to its moving outline. Leave the opening controlled by the key. Inspect transition frames for overlap or tracking drift and refine the panel edge independently.
:::
:::
