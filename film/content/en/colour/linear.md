A tiny amber light crosses a dark strip of water in a test render. At full resolution it looks crisp. In a thumbnail its edge turns muddy, even though the resize averaged the neighbouring pixels exactly. To find out what was averaged, make a pair of neutral patches and take the journey from recorded light to display code twice, changing the order of just two operations.

## Name both sides of the transform {#section-1}

::: definition Linear light {#linear-1}
In a **linear-light** representation, doubling a contribution doubles its numerical value before any clipping. If a sample covers equal areas of two uniform surfaces with values $a$ and $b$, its area-weighted value is $(a+b)/2$. The same reasoning applies to equal time intervals during a uniform exposure.
:::

::: definition Power encoding {#linear-2}
For this exercise a linear value $x$ between zero and one is encoded as $E(x)=x^{1/p}$ with $p\geq1$. Decoding uses $D(c)=c^p$. The pair is exactly invertible before rounding. Neither a numeric code halfway to white nor a patch that seems visually halfway needs to carry half the light.
:::

::: theorem A difference between two means {#linear-3}
Averaging codes first gives decoded value $M=((a^{1/p}+b^{1/p})/2)^p$. For $p>1$ this is below the linear mean $L=(a+b)/2$ whenever $a$ and $b$ differ. They agree for equal inputs or $p=1$.
:::

::: proof
The decoding curve $c^p$ bends upwards for $p>1$. Its second derivative on positive inputs is $p(p-1)c^{p-2}>0$. The point on that curve at the midpoint of two different codes lies below the midpoint of the straight segment joining the two decoded endpoints. These two heights are exactly $M$ and $L$. Continuity extends the comparison to a black endpoint.
:::

::: example A half-covered white mark {#ex-linear-1}
Take black and white, $a=0$ and $b=1$, with $p=2$. Compare both paths in linear units.
::: solution
The linear mean is 0.5. The endpoints still encode to zero and one. Their mean code is 0.5, which decodes to $0.5^2=0.25$. To represent a linear value of 0.5 the output code should be $\sqrt{0.5}\approx0.7071$.
:::
:::

::: widget linear
dark: 4
light: 100
power: 2.2
caption: Leave the dark patch at 4 percent and light at 100 percent. Compare display powers 1, 2 and 2.2. Predict which middle patch retains 52 percent linear light. Then set both inputs to 50 percent and sweep the power again. The labels below the patches are linear values.
:::

## Measure the artefact {#section-2}

::: example Rebuild the default blend {#ex-linear-2}
Use $a=0.04$, $b=1$ and $p=2.2$. What is lost by averaging codes?
::: solution
The dark code is approximately 0.23151. The mean code is about 0.61576. Raising it to 2.2 gives 0.34411. The linear mean is 0.52. The absolute gap is about 0.17589, or 17.59 percentage points of this reference scale.
:::
:::

::: example Subtle neighbouring tones {#ex-linear-3}
For linear inputs 0.36 and 0.64 with $p=2$, how large is the discrepancy?
::: solution
The codes are 0.6 and 0.8. Their average 0.7 decodes to 0.49. The linear average is 0.50, so the discrepancy is just 0.01. A test confined to similar tones can hide a processing error that is obvious around a lamp.
:::
:::

::: example A channel can change the hue {#ex-linear-4}
Average linear red $(1,0,0)$ and green $(0,0.25,0)$ at $p=2$. Compare the result with an operation leaving the green component fixed at 0.25 in both inputs.
::: solution
In the first case linear averaging gives $(0.5,0.125,0)$ and code averaging decodes to $(0.25,0.0625,0)$. Both channels shrink proportionally. With green fixed, green stays 0.25 under either path while red changes from 0.5 to 0.25. Their ratio changes and so can the hue.
:::
:::

## A thumbnail and a dissolve {#section-3}

::: application Trace the processing order
Make a checkerboard of equal black and white cells. Downsample each two-by-two block to a single pixel, keeping the sampling grid aligned. Read the decoded output and compare with 0.5. Then use the same endpoints for a short dissolve. An area average has a physical target. A creative dissolve can be judged for its pace and apparent brightness, provided the chosen blending space is documented.
:::

::: warning Check the actual transfer function
The lab uses one power across the whole range. Real image encodings can have a linear segment near black, logarithmic regions or a different reference white. Use the specified decoding transform and matching primaries before combining material from separate sources. Avoid applying a second decode to a buffer already in linear light.
:::

::: history A default colour space for the web (1996)
The [1996 sRGB proposal](https://www.w3.org/Graphics/Color/sRGB) addressed the need for a shared interpretation of colour values across devices. Its history helps explain why a file's colour space is part of the data needed to reproduce a blend.
:::

::: quiz
Two code values are identical. Which power in the lab makes their two decoded means agree?

- [ ] Only 2.2
- [ ] Only one
- [x] Every available power
::: solution
Averaging equal codes preserves the common code, which decodes to the original value.
:::
:::

Keep the linear representation and move through an exposure ladder in [[colour/stops]].

::: summary
- Label the signal before blending.
- Decode, average linear contributions and encode for the destination.
- Use high-contrast test pairs to expose ordering errors.
:::

## Exercises {#exercises}

::: exercise {#try-linear-1 level=1 check="1/2"}
Find the linear mean of 0.2 and 0.8.
::: solution
Add and divide by two to obtain 0.5.
:::
:::

::: exercise {#try-linear-2 level=1 check="9/25"}
Decode code 0.6 under power 2.
::: solution
Square the code to get 0.36.
:::
:::

::: exercise {#try-linear-3 level=1 check="3/10"}
Encode linear value 0.09 under power 2.
::: solution
Take the square root to obtain 0.3.
:::
:::

::: exercise {#try-linear-4 level=2}
For black and white with $p=3$, compare the decoded code average with the linear mean.
::: solution
The mean code 0.5 decodes to $0.5^3=0.125$. Linear averaging gives 0.5, four times as much.
:::
:::

::: exercise {#try-linear-5 level=2}
A white dot covers one quarter of a black cell. What is the linear mean and its power-two code?
::: solution
Coverage gives linear light 0.25. The corresponding code is $\sqrt{0.25}=0.5$.
:::
:::

::: exercise {#try-linear-6 level=2}
What happens to a genuine linear value of 0.4 if it is mistakenly decoded again at $p=2$?
::: solution
The extra operation maps it to 0.16. Any subsequent light sum starts with a contribution 0.24 too small.
:::
:::

::: exercise {#try-linear-7 level=3}
At $p=2$ derive a simple expression for the gap $L-M$ in terms of the two codes $u$ and $v$.
::: hint
Expand the squared mean.
:::
::: solution
The gap equals $(u^2+v^2)/2-(u+v)^2/4=(u-v)^2/4$. It is nonnegative and vanishes only for equal codes.
:::
:::

::: exercise {#try-linear-8 level=3}
A resize gives correct flat patches but dark edges. Design a test separating encoding from alpha handling.
::: hint
Use an opaque target as a control.
:::
::: solution
Resize a fully opaque checkerboard and measure its decoded mean. A failure there implicates averaging or encoding. Repeat with a transparent edge over a known plate. An additional error confined to transparency warrants checking premultiplication and the order of the merge.
:::
:::
