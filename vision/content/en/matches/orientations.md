Photograph the corner of a patterned tile twice. In the second view every dark line lies a pixel or two away from its earlier position. A direct comparison of the greys can change sharply. The patch still contains a strong group of nearly vertical edges and a weaker group of slanted ones. We can record this distribution of directions while allowing a little uncertainty about the precise location of each edge.

## A compact description of a patch

:::definition Orientation descriptor
A **descriptor** maps measurements in a neighbourhood to a vector used for comparison. Here each entry collects gradient magnitudes near one chosen orientation. The descriptor represents gradients of intensity. A nearly vertical line contributes gradients pointing nearly horizontally across it.
:::

The lab uses an unsigned angle. Gradients pointing in opposite directions are treated as equivalent, so angles are reduced modulo 180 degrees. This is useful when a dark mark on a pale surface might also appear as a pale mark on a dark surface. It sacrifices the ability to distinguish those two contrast polarities. The angle dial uses a conventional upward vertical axis and positive counterclockwise rotation.

:::definition Interpolated orientation vote
Use six bins centred at $0,30,60,90,120,150$ degrees. For magnitude $m$ and angle $\theta$ let $u=\theta/30$, $j=\lfloor u\rfloor$, $a=u-j$. Assign $(1-a)m$ to bin $j$ and $am$ to bin $j+1$, reducing both indices modulo six. This is **linear interpolation** between adjacent orientation centres.
:::

:::example A diagonal contribution
A gradient has angle 35 degrees and magnitude eight. Compute its two contributions.
:::solution
The vote is one sixth of the way from 30 to 60 degrees. Put $8(5/6)=20/3$ in the 30-degree bin and $8/6=4/3$ in the 60-degree bin. The values sum to eight, so interpolation preserves total magnitude.
:::
:::

:::example Crossing zero degrees
For magnitude twelve at 175 degrees, which two bins receive votes? Compare the result at five degrees.
:::solution
The final interval runs from 150 back to zero through 180. At 175 degrees, two units go to 150 and ten to zero. At five degrees, ten go to zero and two to 30. The dominant contribution changes smoothly across the wrap.
:::
:::

## Factoring out common contrast

:::definition Unit-length normalisation
Given accumulated histogram $h$, form the descriptor $d=h/\lVert h\rVert_2$ when the norm is positive. The norm is the square root of the sum of squared bins. This differs from dividing by the sum of all entries, which would give unit total mass.
:::

:::theorem Global contrast cancellation
Multiplying every gradient magnitude by the same positive number leaves the ideal unit-length descriptor unchanged, provided the bin assignments stay fixed.
:::

:::proof
Each interpolated vote is linear in its magnitude. The new histogram is $h'=gh$ for common gain $g>0$. Its squared norm is $g^2\lVert h\rVert_2^2$, so its norm is $g\lVert h\rVert_2$. Dividing cancels $g$. The conclusion depends on applying the gain to every contribution, including those already present in the cell.
:::

:::widget orientations
title: Gradient orientation votes
angle: 35
magnitude: 8
gain: 1
caption: Begin with the default gradient. The cell already carries two units at zero degrees and four at 60 degrees. Choose Compare and double the common gain. Restore it, then double only the adjustable magnitude. Inspect which change preserves the normalised bars. Sweep the angle slowly through 30 and 60 degrees.
:::

:::example Computing the displayed descriptor
Combine the 35-degree vote with the existing cell at common gain one. What is the first normalised component?
:::solution
The nonzero entries are $2,20/3,16/3$. Their norm is $\sqrt{4+400/9+256/9}=\sqrt{692}/3\approx8.769$. The first component is about $2/8.769=0.228$. The other two are about 0.760 and 0.608.
:::
:::

:::example Preserving some spatial order
Two patches have one horizontal gradient and one vertical gradient of equal strength. The two gradients exchange left and right halves between patches. Can one histogram distinguish the patches?
:::solution
The global counts are identical. Build separate left and right cell histograms and concatenate them in a fixed order. The first patch now has a horizontal vote in its first cell, the second a vertical vote there. Greater spatial specificity costs extra entries and makes cell boundaries matter.
:::
:::

:::warning Normalising a weak patch
A constant patch has no meaningful gradient orientation. Its histogram is zero, so exact unit normalisation is undefined. A small stabilising term in the denominator avoids division by zero but breaks exact gain cancellation for very small magnitudes. Reject weak patches or preserve a separate strength measure when using a descriptor for matching.
:::

:::history Pooling local gradients
Dalal and Triggs studied local orientation histograms and normalisation across neighbouring cells in a [2005 descriptor study](https://mlanthology.org/cvpr/2005/dalal2005cvpr-histograms/). This experiment isolates one cell and one adjustable gradient so every contribution can be inspected.
:::

:::quiz
Which operation changes an unsigned histogram even when every gradient magnitude stays fixed?
- [ ] Reverse every gradient by 180 degrees
- [x] Rotate a single dominant gradient by 30 degrees
- [ ] Permute samples within the one cell
:::solution
The rotation moves a vote by one bin, while unsigned reversal and within-cell permutation preserve these counts.
:::
:::

## Where this leads

Compare how a compact descriptor records the ordering of neighbouring pixel pairs in [[matches/comparisons]].

:::summary
- The unsigned angle wraps every 180 degrees.
- Interpolated votes preserve magnitude and smooth bin transitions.
- Normalisation removes common gain while losing overall strength.
:::

## Exercises

:::exercise {level=1 check="3"}
A magnitude of six falls halfway between two bins. Give each contribution.
:::solution
Equal weights give three to each bin.
:::
:::

:::exercise {level=1 check="5"}
Find the Euclidean norm of histogram $(3,4,0)$.
:::solution
The square root of 25 is five.
:::
:::

:::exercise {level=1 check="0.6"}
Give its first normalised entry.
:::solution
Divide three by five to obtain 0.6.
:::
:::

:::exercise {level=2}
What is the unsigned angle for 215 degrees?
:::solution
Subtract 180 degrees to obtain 35 degrees.
:::
:::

:::exercise {level=2}
A magnitude-nine gradient points at 100 degrees. Split its vote.
:::solution
It lies one third of the way from 90 to 120 degrees. Six units go to 90 and three to 120.
:::
:::

:::exercise {level=2}
How many entries result from concatenating a four-by-four grid of six-bin cells?
:::solution
Sixteen cells contribute six entries each, giving 96.
:::
:::

:::exercise {level=3}
Compare nearest-bin and interpolated voting for magnitude 30 at angles 14 and 16 degrees. Give the sum of absolute differences between the vote vectors.
:::hint
Only bins at zero and 30 degrees receive weight.
:::
:::solution
Nearest-bin voting gives $(30,0)$ and $(0,30)$, with difference sum 60. Interpolation gives $(16,14)$ and $(14,16)$, with difference sum four. A small angle perturbation now has a smaller effect.
:::
:::

:::exercise {level=3}
With normalisation $d=h/\sqrt{\lVert h\rVert^2+\epsilon^2}$, show why doubling the histogram can change the descriptor length.
:::hint
Compare the two squared fractions.
:::
:::solution
The squared length becomes $4\lVert h\rVert^2/(4\lVert h\rVert^2+\epsilon^2)$. For nonzero $h$ and positive $\epsilon$ this is larger than the original squared length. At large norms the relative difference becomes small.
:::
:::
