A strip of dark tape lies on pale paper. Two programs trace its edges with coefficients $(-1,0,1)$. One reports a positive response on the right edge and the other reports a negative response. Neither has changed the image or the numbers printed for the kernel. Which neighbour receives the coefficient $+1$? The answer separates two conventions that agree for many blurs and disagree for directional filters.

## A moving set of weights

:::definition Kernel and anchor
A **kernel** is a finite array of coefficients indexed by offsets. The **anchor** marks offset zero and is placed on the output location. A length-three horizontal kernel with central anchor has offsets $-1,0,1$. Each multiplication uses a sample from a specified offset in the original input.
:::

:::definition Correlation and convolution
For real weights $k_j$ and a row $a$, **cross-correlation** in this lesson gives $r_i=\sum_j k_j a_{i+j}$. **Convolution** gives $c_i=\sum_j k_j a_{i-j}$. In two dimensions replace the offsets by pairs and change the signs of both coordinates for convolution.
:::

One way to implement correlation is to read samples from left to right, place the printed coefficients above them and sum the products. Keep the same sample order for convolution and reverse the coefficients. In a square two-dimensional kernel this reversal is a half turn about the centre. For an even-sized kernel also specify how the anchor moves.

:::example A row from the experiment
At column 3 and row 2 the neighbours, including the centre, are $(14,18,34)$. Find the correlation with $(-1,0,1)$ and the corresponding convolution.
:::solution
The correlation is $-14+0+34=20$. For convolution, reading the same samples left to right gives $14+0-34=-20$. The centre has no direct contribution in either case.
:::
:::

:::theorem Response to a ramp
For correlation on a row $a_i=mi+b$, the output is $(mi+b)\sum_j k_j+m\sum_j j k_j$ wherever the kernel fits. A zero-sum kernel removes a constant background.
:::

:::proof
At offset $j$ the input becomes $m(i+j)+b$. Split this into the centre value $mi+b$ and the displacement term $mj$. Distribute each coefficient over those terms and sum. The centre value and slope are independent of $j$, so each factors out of its sum.
:::

:::example Giving a slope physical units
Neighbouring samples are 0.25 mm apart. The row increases by 4 intensity units per sample. Convert the raw response of the difference kernel into a slope per millimetre.
:::solution
The off-centre samples are two positions apart, giving a response of 8. The physical distance between them is $2(0.25)=0.5$ mm. Dividing gives 16 intensity units per millimetre.
:::
:::

## An edge outside the picture

:::widget kernel
title: Correlation or convolution?
x: 3
y: 2
flip: 0
border: 1
caption: Change the flip switch while the orange square stays on column 3. Then turn flipping off and move to column 0, row 2. Compare edge repetition with zero padding. The three entries on the right are the input samples, signed coefficients and individual products for this location.
:::

A value outside the array requires a boundary rule. Zero padding extends a dark background. Edge repetition copies the nearest available sample. Reflection can either repeat the boundary sample or reflect around its centre, depending on the convention. When reproducing a result, write down the first missing value under the chosen rule. That single number often identifies a discrepancy between two implementations.

:::example A manufactured edge
A constant row contains only 90. What correlation appears at its left boundary under the two lab extensions?
:::solution
Zero padding uses $(0,90,90)$ and produces 90. Repetition uses $(90,90,90)$ and produces zero. The first choice creates an edge at the boundary of an otherwise featureless picture.
:::
:::

:::example A symmetric test
Replace the difference kernel by $(1,2,1)/4$ and return to the row $(14,18,34)$. Which output changes on flipping?
:::solution
The reversed kernel equals the original. Both results are $(14+36+34)/4=21$. Its weights sum to one, so an interior constant patch stays constant. This test alone could never diagnose a reversal bug.
:::
:::

To test a software routine, choose a row that increases by a known amount, position the anchor away from both ends and record the sign. Repeat with an isolated bright sample on a dark background. Together these tests check the coefficient order and anchor placement without requiring access to the implementation.

:::warning Keep the source stable
Writing an output over the input before moving the window can feed a newly calculated value into the next response. That changes the operation and may make it depend on scan direction. Use a separate destination or retain every source sample until its final use. Store signed responses in a type that permits negative numbers.
:::

:::history Scale-space filtering (1983)
Witkin described following features across progressively smoothed versions of a signal. Symmetric smoothing kernels give the same convolution and correlation values, a useful simplification when constructing a sequence of blurred images.
:::

:::quiz
Which kernel changes the sign of every response when reversed about its anchor?
- [x] $(-2,0,2)$
- [ ] $(1,2,1)$
- [ ] $(0,1,0)$
:::solution
The first kernel is antisymmetric. Reversing it negates every coefficient.
:::
:::

## Where this leads

Use a symmetric kernel in [[filters/gaussian]] or build a two-dimensional derivative in [[features/gradient]].

:::summary
- Give offsets relative to an explicit anchor.
- Kernel reversal matters for asymmetric weights.
- Boundary assumptions can create artificial responses.
:::

## Exercises

:::exercise {level=1 check="7"}
Correlate $(4,8,11)$ with $(-1,0,1)$.
:::solution
The difference is $11-4=7$.
:::
:::

:::exercise {level=1 check="-7"}
Convolve the previous row at its middle position with the same kernel.
:::solution
Reversal gives $4-11=-7$.
:::
:::

:::exercise {level=1 check="1"}
What should the coefficient sum be to preserve every interior constant?
:::solution
A constant is multiplied by the sum, so the sum must be one.
:::
:::

:::exercise {level=2}
Find the output of $(1,-2,1)$ on any straight ramp away from the boundary.
:::solution
Both the coefficient sum and the first offset moment vanish. The two ramp terms therefore give zero.
:::
:::

:::exercise {level=2}
At column zero of row two in the lab, compare correlation using zero and repeated padding.
:::solution
The first samples are 6 and 10. The two windows are $(0,6,10)$ and $(6,6,10)$, giving 10 and 4.
:::
:::

:::exercise {level=2}
How many output positions admit a whole length-five kernel on a row of 17 with no extension and stride one?
:::solution
The starting index runs from zero through 12, giving 13 positions.
:::
:::

:::exercise {level=3}
Design a symmetric three-tap smoother that preserves constants and gives zero on an alternating row of $1,-1$.
:::hint
Evaluate one constant window and one alternating window.
:::
:::solution
Write $(a,b,a)$. The two conditions give $2a+b=1$ and $b-2a=0$. Thus $a=1/4$ and $b=1/2$.
:::
:::

:::exercise {level=3}
A row contains a single unit impulse at position zero. What pattern does correlation write around the origin for coefficients $k_j$?
:::hint
Find the unique offset that hits the impulse.
:::
:::solution
At output $i$ only the term with $i+j=0$ survives. The result is $k_{-i}$, the reversed coefficient pattern. Convolution would reproduce $k_i$.
:::
:::
