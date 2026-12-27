A faded pencil drawing looks flat in a scan. The paper and almost all the graphite sit between byte values 85 and 165. A torn corner is completely black, and the scanner lid leaves a white sliver along the top edge. A command that stretches the minimum and maximum values to black and white changes nothing. A more useful adjustment starts by deciding which marks need to remain distinguishable.

## Choosing anchors for a tone curve

:::definition Black point and white point
Choose two input values $b<w$. The **black point** $b$ and all darker values map to zero. The **white point** $w$ and all lighter values map to the largest output. The interval from $b$ to $w$ is the working range. These anchors have units of input code.
:::

:::definition Clipped power curve
Write $\operatorname{clip}(u)=\min(1,\max(0,u))$. The experiment uses $T(x)=255[\operatorname{clip}((x-b)/(w-b))]^g$ with $g>0$. The exponent controls the midtones. The clipping operation limits the normalised input before any fractional power is taken.
:::

Start by setting $g=1$. Subtracting the black point changes the origin. Dividing by the width makes the chosen interval a unit interval. Multiplying by 255 returns to byte units. Drawing this straight segment first helps separate a change in the chosen range from a change in the curvature inside it.

:::example Rescuing the graphite
Set $b=85$, $w=165$ and $g=1$. Where do the two faint marks at 121 and 125 land?
:::solution
The normalised values are $36/80$ and $40/80$. Multiplication by 255 gives 114.75 and 127.5. Rounding halves upwards yields 115 and 128. A four-code separation becomes 13 codes in the stored result.
:::
:::

:::theorem Contrast gain inside the interval
For $b<x<w$, put $u=(x-b)/(w-b)$. The local gain is $T'(x)=255g u^{g-1}/(w-b)$. A small intensity difference near $x$ is scaled approximately by this factor.
:::

:::proof
Inside the interval the clip function leaves its argument unchanged. Differentiating $255u^g$ with respect to $u$ gives $255g u^{g-1}$. Each unit of input changes $u$ by $1/(w-b)$. The chain rule multiplies these rates. For $g=1$ the derivative is constant and the gain is exact for any pair inside the interval.
:::

:::example Lifting shadows
With anchors 20 and 220, compare $g=1$ and $g=0.5$ at input 70. What happens to detail nearby?
:::solution
Here $u=0.25$. The output rises from 63.75 to 127.5. The square-root derivative contributes $0.5/\sqrt{0.25}=1$, so the local gain happens to agree with the linear curve at this point. A larger output does not guarantee greater local contrast.
:::
:::

## Where detail disappears

:::widget stretch
title: Contrast and clipping
black: 55
white: 190
power: 1
caption: The upper image is the input and the lower image is the remapped output. The dashed lines locate the anchors. Save the defaults, then raise the white point to 220. Check the bright disc and the white fraction. Keep both anchors fixed and try exponents 0.5 and 2. Watch the number of distinct byte values.
:::

The lab counts pixels at or beyond the input anchors before rounding. Its distinct-value count is computed after rounding. This small difference in definitions matters when a gentle slope packs several inputs into one output byte. Record whether a clipping report refers to a mathematical saturation or to the stored endpoint codes.

:::example Different reasons for a shared code
For $b=0,w=255,g=2$, compare inputs 1 and 2. Have they crossed either anchor?
:::solution
Both are strictly inside. Their unrounded outputs are $1/255$ and $4/255$, which are distinct. Both round to zero. The loss arose in quantisation even though the continuous mapping was one-to-one there.
:::
:::

:::example Choosing points from ranks
A scan contains 10,000 valid pixels. You set the lower anchor to the 101st smallest sample. Must exactly 100 samples become black?
:::solution
The anchor itself maps to black. At least 101 samples are at or below its value. Repeated values can raise the count much further, so inspect the cumulative histogram at the chosen code.
:::
:::

A simple way to audit an edit is to export the mapping of all 256 input byte values alongside the image. Adjacent input codes that share an output are immediately visible in this table. You can then check whether the original contained marks from precisely those levels.

:::warning Check the subject before clipping
A small area may carry the whole purpose of a scan. A percentile rule can erase fine marks occupying few pixels. Compare a crop of those marks at full resolution, and retain the original before exporting a high-contrast copy. A power curve applied separately to three channels can also change their ratios and alter colour.
:::

:::history A default colour space (1996)
A proposal for sRGB specified a common interpretation for colour values exchanged between imaging systems. A named input space helps distinguish deliberate tone editing from the decoding used to recover linear-light values.
:::

:::quiz
With fixed anchors, which positive exponent brightens every interior value relative to the straight segment?
- [ ] 2
- [x] 0.6
- [ ] 1
:::solution
For $0<u<1$, lowering the exponent from one raises $u^g$.
:::
:::

## Where this leads

Replace the two anchors with a full distribution in [[colour/equalise]].

:::summary
- Choose anchors with the intended detail in mind.
- Local contrast responds to the slope of the tone curve.
- Report clipping and rounding separately.
:::

## Exercises

:::exercise {level=1 check="127.5"}
Compute the unrounded output for input 110 with anchors 10 and 210 and exponent one.
:::solution
The input is the midpoint, giving $255/2=127.5$.
:::
:::

:::exercise {level=1 check="0"}
Input 17 is processed with black point 20. What is its output?
:::solution
The normalised value is negative and clips to zero.
:::
:::

:::exercise {level=1 check="2.55"}
A linear curve stretches an interval of width 100 to the byte range. Give its interior gain.
:::solution
The slope is $255/100=2.55$.
:::
:::

:::exercise {level=2}
A linear curve maps 50 to 0 and 150 to 255. Recover the input for unrounded output 51.
:::solution
The normalised position is $51/255=0.2$. Moving one fifth of the interval from 50 gives 70.
:::
:::

:::exercise {level=2}
Give two distinct inputs that both map to 255 under the default lab curve.
:::solution
The default white point is 190. Inputs 195 and 220 both lie above it.
:::
:::

:::exercise {level=2}
Why can a narrower working range reveal noise?
:::solution
With a linear curve, reducing the interval width increases the multiplier on every small variation inside it. Noise and true detail receive the same gain.
:::
:::

:::exercise {level=3}
Determine the exponent that maps the midpoint of the working range to one quarter of full output.
:::hint
Work in normalised units.
:::
:::solution
Solve $(1/2)^g=1/4$. The exponent is 2, independent of the anchor locations because the midpoint normalises to one half.
:::
:::

:::exercise {level=3}
Prove that a deterministic pointwise tone curve cannot create more occupied levels than its input has, even if the output range grows.
:::hint
Follow all pixels of one input level together.
:::
:::solution
Each occupied input level contributes exactly one output value. Two or more levels can merge, and no level can split. Thus the number of distinct outputs is bounded by the number of distinct inputs.
:::
:::
