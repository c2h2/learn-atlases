The boundary between a roof and the sky looks slightly soft. Increase a sharpening control and the edge becomes easier to see. Push it further and a thin white ribbon appears along the roof, with a dark ribbon on the other side. A scan across those ribbons can contain values brighter than any sky pixel in the original. We can predict their size by calculating what the blur removes and what the sharpening stage adds back.

## Making a detail layer

:::definition Unsharp mask
Let $I$ be an image and $B$ a normalised blur of it. The **detail layer** is $D=I-B$. An **unsharp mask** forms $J=I+gD$, where $g$ is the gain. A positive gain increases differences from the local smooth background. All the intermediate images may require signed floating-point values.
:::

At a constant patch far from any edge the blur reproduces the original. The detail is then zero. Near a dark-to-bright step, the blur borrows from both sides. It brightens the dark side and darkens the bright side. Subtraction produces a negative lobe followed by a positive one. Adding these lobes to the original makes the transition look steeper.

:::definition Overshoot and undershoot
At a step between plateaux $a<b$, an **overshoot** is an excursion above $b$. An **undershoot** falls below $a$. Both can occur well within the display range. Clipping is a separate event that occurs if a result crosses a storage or display limit.
:::

:::example A single bright sample
A pixel is 160 and its local blur is 144. What is the output at gain 1.5? What happens at a neighbour where the two values are reversed?
:::solution
The detail is 16 and the added amount is 24. The output becomes 184. The neighbour has detail −16, so its output is $144-24=120$. Subtraction increases the separation of this pair from 16 to 64.
:::
:::

## Predicting the halo

:::theorem A symmetric step response
For a clean step of height $h$ and a symmetric unit-sum blur with centre coefficient $k_0$, the first bright pixel rises above its plateau by $gh(1-k_0)/2$. The last dark pixel falls by the same amount.
:::

:::proof
Consider an infinite one-dimensional row with the step between adjacent samples. The weights on either side of the centre sum to $(1-k_0)/2$ each. At the first bright sample every coefficient on the left multiplies a value lower by $h$. The blur therefore falls short of the bright plateau by $h(1-k_0)/2$. Multiply this detail by $g$. Reflection gives the dark-side result.
:::

:::example A halo without clipping
Use a step from 60 to 180, blur weights $(1,2,1)/4$ and gain one. Find the two samples adjacent to the step after sharpening.
:::solution
The centre weight is one half. The excursion is $120(1-0.5)/2=30$. The boundary samples become 30 and 210. Both fit in a byte and both lie outside the range of the original image.
:::
:::

:::widget sharpen
title: Unsharp masking
gain: 1.5
sigma: 2
noise: 4
caption: Set noise to zero. Keep gain fixed and vary blur width. The orange trace is the unclipped result and the dashed lines are byte limits. The upper strips show input and displayed output after clipping. Set blur width to 1, then increase gain until the first clipped values appear. Restore noise and compare the flat parts of the trace.
:::

:::example A ceiling for the gain
For the previous 60-to-180 step, what is the largest nonnegative gain that avoids values outside the byte range?
:::solution
The available headroom is 60 below and 75 above. Each unit of gain consumes 30 on each side. The lower limit binds first, so $g\leq60/30=2$. At two the dark boundary sample just reaches zero.
:::
:::

In the experiment the clean plateaux are 68 and 187. A sampled Gaussian extends to three nominal standard deviations on either side, rounding the radius upwards. Increasing its width reduces the weight at the centre and spreads the subtraction across more positions. Both height and extent of the halo can change. Check the output at its intended viewing size as well as on the numerical profile.

:::example Noise on a flat field
An alternating pattern of errors $+4,-4,+4,-4$ lies on a grey field. The three-tap blur above removes this oscillation exactly in the interior. What is the error after gain 1.5?
:::solution
The detail layer contains the full oscillation. Adding 1.5 copies to the original gives amplitude $4(1+1.5)=10$. The difference between consecutive errors becomes 20. Sharpening has amplified a pattern that contains no scene detail.
:::
:::

:::warning Apparent sharpness and missing evidence
If two different fine patterns have produced identical input samples, applying the same sharpening rule to both gives identical outputs. A strong response can make existing transitions easier to see while leaving this ambiguity unresolved. Archive unprocessed measurements when later quantitative work depends on them.
:::

:::history An optical mask in the darkroom
The name comes from a [photographic printing technique](https://www.astronomy.ohio-state.edu/pogge.1/Ast350/Unsharp/) that used a slightly blurred copy as a mask. The digital calculation makes the sign and size of this local contrast change easy to inspect.
:::

:::quiz
A sharpening output exceeds the local maximum but remains below 255. What has occurred?
- [x] Overshoot without upper clipping
- [ ] Upper clipping only
- [ ] A change in sample spacing
:::solution
The local plateau and the format ceiling are different reference levels.
:::
:::

## Where this leads

Examine the trade between recovering detail and amplifying noise in [[frequency/restore]].

:::summary
- A local blur supplies the reference for signed detail.
- Step height, gain and centre weight predict the halo.
- Examine the unclipped profile before judging displayed detail.
:::

## Exercises

:::exercise {level=1 check="-8"}
The input is 72 and the blur is 80. Give the signed detail.
:::solution
Subtracting gives $72-80=-8$.
:::
:::

:::exercise {level=1 check="56"}
With the same sample and gain two, give the result.
:::solution
Add twice the detail to obtain $72-16=56$.
:::
:::

:::exercise {level=1 check="0"}
A constant input of 110 is blurred with normalised weights. What is the detail?
:::solution
The blur is 110, so the difference is zero.
:::
:::

:::exercise {level=2}
Compute the one-dimensional sharpening kernel for gain one and blur $(1,2,1)/4$.
:::solution
Twice the identity kernel minus the blur gives $(-1/4,3/2,-1/4)$. Its sum is one.
:::
:::

:::exercise {level=2}
Why can negative coefficients cause results below the local minimum?
:::solution
A bright neighbour multiplied by a negative coefficient subtracts from the centre. A unit coefficient sum preserves constants but does not impose a convex average unless every weight is nonnegative.
:::
:::

:::exercise {level=2}
An output of 278 is written to a clipped byte. How much amplitude is lost?
:::solution
The stored value is 255. The lost excursion is $278-255=23$ units.
:::
:::

:::exercise {level=3}
Derive the gain on a sinusoidal component that a blur scales by $H$ without shifting its phase.
:::hint
Substitute a scaled input for the blur.
:::
:::solution
Write $B=HI$ for that component. The detail becomes $(1-H)I$. Thus $J=[1+g(1-H)]I$. Components unchanged by the blur keep unit gain and completely removed ones gain $1+g$.
:::
:::

:::exercise {level=3}
A clean step runs from 20 to 230. With $k_0=0.4$, find the largest gain retaining both boundary samples inside the closed byte interval.
:::hint
Compute both margins before choosing the smaller one.
:::
:::solution
Each unit of gain moves the boundary samples by $210(0.6)/2=63$. The lower margin is 20 and the upper margin 25. The limiting gain is $20/63\approx0.3175$.
:::
:::
