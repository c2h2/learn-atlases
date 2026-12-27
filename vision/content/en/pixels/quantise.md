Draw a grey ramp that starts at black on the left and ends at white on the right. Now put the drawing on a display that can show only eight different greys. The visible bands have two causes. A finite set of output values forces some inputs to share a shade. The rule for choosing that shade determines where the transitions appear. We can study both decisions while keeping the pixel locations fixed.

## A code and its reconstruction

:::definition Scalar quantiser
A **scalar quantiser** assigns one number to one of a finite set of indices. A reconstruction rule assigns a representative value to each index. With $b$ bits and no reserved codes there are $L=2^b$ indices numbered from zero through $L-1$.
:::

Normalise the input to $0\leq u\leq1$. For this experiment put representatives at both endpoints and space the remainder equally. A two-bit code then gives four positions at $0,1/3,2/3,1$. The three gaps matter when you compute the spacing. A different design could use four equally wide cells with representatives at their centres. This would put the first representative above black.

:::definition Uniform endpoint spacing
Write $\Delta=1/(L-1)$. For nearest-value coding the index is $k=\lfloor u/\Delta+1/2\rfloor$ and the reconstructed value is $\hat u=k\Delta$. At an exact midpoint this convention selects the upper index. The **signed error** is $\hat u-u$.
:::

:::example Four shades in byte units
A byte image goes through a two-bit display. What happens to an input of 130?
:::solution
The representatives in byte units are 0, 85, 170 and 255. The midpoint between the middle pair is 127.5. Input 130 selects index 2, reconstructs to 170 and gains 40 code units.
:::
:::

:::theorem Maximum reconstruction error
On the closed input range, nearest-value reconstruction with uniform endpoint spacing has absolute error at most $\Delta/2$.
:::

:::proof
Place the input between two consecutive representatives. Its distances to the left and right add up to $\Delta$. The smaller of these distances cannot exceed half the sum. At their midpoint both distances equal the bound. At either end of the complete range the error is zero.
:::

:::example Choosing a bit budget
How many bits guarantee an error below five byte units for a continuous input between 0 and 255?
:::solution
Require $255/[2(2^b-1)]<5$. This gives $2^b>26.5$. Four bits provide 16 levels and fail. Five provide 32 levels and a maximum error of $255/62\approx4.11$.
:::
:::

## Reading the staircase

:::widget quantise
title: Quantisation staircase
bits: 3
level: 96
caption: The upper strip shows the byte ramp. Below it are the reconstructed shades. The orange cursor links the input to the staircase. Keep three bits and move from 91 to 92. Explain why a one-unit input change can reverse the sign of the error and produce a much larger output change.
:::

:::example Decoding a lab reading
For three bits and input 96, why is the reconstructed grey a fraction even though the stored code is integral?
:::solution
The nearest index to $7(96)/255$ is 3. The reconstruction on the original scale is $3(255)/7\approx109.286$. Another rounding step occurs if a byte display shows that value as 109. The lab reports the mathematical reconstruction.
:::
:::

A useful diagnostic is to subtract the original ramp from the result in floating-point storage. Begin at the left end of any step. As the input rises and the output stays fixed, the difference decreases by one for each input unit. When the next level wins, the difference jumps upwards again. Saving this diagnostic in an unsigned image can hide its negative half.

A continuous ramp makes error easy to see. Many neighbouring pixels cross a decision boundary at almost the same position, forming a coherent contour. Introduce small independent variations before rounding and the contour can break up into scattered dots. This is the motivation for dithering. The dots may disappear on spatial averaging, although individual pixels can now have larger errors.

:::example Random choices between neighbours
A one-bit panel should approximate a uniform level of 0.3 over a large area. What randomised choice has the desired mean?
:::solution
Choose white with probability 0.3 and black otherwise. The expected output is $0.3(1)+0.7(0)=0.3$. A white pixel has error 0.7. Nearest-value coding would give black everywhere with error −0.3.
:::
:::

:::warning Clipping changes the bound
If a prior operation produces a value of 300, clipping to 255 already costs 45 units. The half-step bound concerns only the subsequent rounding within range. Also check the units of the error. Equal increments in a display code need not represent equal increments in light.
:::

:::quiz
What happens if a two-bit endpoint quantiser receives its own reconstructed output again with exact arithmetic?
- [ ] Each value increases
- [ ] Every value moves towards grey
- [x] Each value stays fixed
:::solution
Each representative lies exactly at one of the available output levels.
:::
:::

:::history From a decision to several shades
The [NIST account of digital scanning](https://www.nist.gov/mathematics-statistics/first-digital-image) describes the rotating drum used for the 1957 experiment. Imagine attaching a single threshold detector to such a drum. Each pass would answer one question at every position. Combining passes at two ordered thresholds could distinguish three ranges, provided the samples stayed aligned.
:::

## Where this leads

Changing the number of locations sampled introduces a separate failure mode in [[pixels/aliasing]].

:::summary
- Count gaps when computing the step between endpoint levels.
- Distinguish the stored index from its reconstructed value.
- Individual error and local average error can favour different coding rules.
:::

## Exercises

:::exercise {level=1 check="64"}
How many distinct six-bit indices are available?
:::solution
Each bit doubles the count, giving $2^6=64$.
:::
:::

:::exercise {level=1 check="17"}
Find the endpoint spacing in byte units for four bits.
:::solution
The 16 levels leave 15 gaps, each $255/15=17$.
:::
:::

:::exercise {level=1 check="-15"}
A two-bit endpoint quantiser receives 100 in byte units. Give the signed error.
:::solution
The closest level is 85, so $85-100=-15$.
:::
:::

:::exercise {level=2}
Which integer inputs select index 1 with two bits on the byte range?
:::solution
The midpoints around 85 are 42.5 and 127.5. The integers 43 through 127 qualify.
:::
:::

:::exercise {level=2}
Why is the error zero at every lab input for eight bits?
:::solution
The 256 inputs are integers. Step size one places every possible input on a representative.
:::
:::

:::exercise {level=2}
Reconstruct 0.5 using three bits with the stated tie rule.
:::solution
The index before rounding is 3.5, so choose 4 and reconstruct $4/7$.
:::
:::

:::exercise {level=3}
For a continuous uniform input on $[0,1]$, derive the mean squared error of the endpoint quantiser.
:::hint
Integrate over one gap and use symmetry.
:::
:::solution
Each gap contributes $2\int_0^{\Delta/2}t^2\,dt=\Delta^3/12$. There are $1/\Delta$ such gaps. Summing gives $\Delta^2/12$. This reasoning uses the input distribution explicitly.
:::
:::

:::exercise {level=3}
What white fraction gives the same area mean as grey 0.42 if the only levels are 0.2 and 0.7? Treat 0.7 as white.
:::hint
Weight both levels by their area fractions.
:::
:::solution
Write $0.2(1-p)+0.7p=0.42$. Then $p=0.22/0.5=0.44$. Exactly 11 high pixels among 25 would realise this mean.
:::
:::
