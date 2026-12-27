Rotate a checkerboard by a few degrees. A coordinate formula tells us where each original corner lands. It leaves a second problem open. The output consists of a fixed grid of sample locations, and hardly any transformed input centre lands exactly on one of them. Filling that grid requires a choice about the image between its recorded samples. Even with a mathematically perfect transformation, two reasonable choices make different pictures.

## Work from the destination

:::definition Inverse mapping
Suppose a geometric transformation $F$ takes source coordinates into the destination. **Inverse mapping** visits each destination pixel centre $q$ once and asks the source image for an estimate at $F^{-1}(q)$. Forward mapping with rounding may leave holes or put several samples at the same destination. More elaborate forward methods distribute the footprint of each source element.
:::

:::definition Nearest-neighbour reconstruction
Round each source coordinate to the nearest integer and use the value stored there. The result is constant within each cell around an integer centre. A tie needs an explicit convention. The lab rounds a half towards the larger coordinate and uses zero for any requested sample outside the array.
:::

:::example A hole from forward mapping
Map source centres zero, one and two by $u=2x$. Which destination centres from zero through four receive no sample with a simple forward write?
:::solution
The writes occur at zero, two and four. One and three remain empty. Inverse mapping requests their values at source positions 0.5 and 1.5, making the reconstruction rule explicit.
:::
:::

## Four neighbours of a continuous position

:::theorem Bilinear interpolation
For fractions $a,b$ from the top left of a unit cell and values $I_{00},I_{10},I_{01},I_{11}$ indexed by horizontal then vertical offset, the estimate is $(1-b)((1-a)I_{00}+aI_{10})+b((1-a)I_{01}+aI_{11})$.
:::

:::proof
On the top edge a line through the two known endpoints has value $I_{00}+a(I_{10}-I_{00})$. Repeat on the lower edge. At the chosen horizontal fraction connect these two estimates with another line evaluated at $b$. Expanding produces four nonnegative weights summing to $((1-a)+a)((1-b)+b)=1$. Thus the result stays between the smallest and largest of its four samples.
:::

:::example The orange sample
The source patch has rows $(20,100)$ and $(160,240)$. At fractions $(0.35,0.6)$ calculate nearest and bilinear results.
:::solution
The nearer column is left and the nearer row is bottom, giving 160. Horizontal interpolation yields 48 and 188. Interpolating vertically gives $0.4(48)+0.6(188)=132$. Neither value is an error in arithmetic. They encode different assumptions about the unobserved location.
:::
:::

:::widget resample
title: A rotated pixel grid
angle: 23
x: 0.35
y: 0.6
caption: Move the horizontal fraction slowly across 0.5 with vertical fraction fixed at 0.6. Then change the rotation angle while watching the marked output centre at $(16,16)$. The inverse rotation is applied to offsets from this centre before adding $(15+a,15+b)$. Compare the centre readouts with the mean absolute difference across the two complete outputs.
:::

:::example The pivot stays fixed
Why does changing angle affect the global difference while leaving both marked estimates unchanged?
:::solution
At the marked centre the offset vector is zero. Every rotation sends zero to zero, so the source location is always $(15+a,15+b)$. Neighbouring output offsets rotate to new source coordinates, changing which samples and weights they use.
:::
:::

:::example The black border
A uniform row of value 160 ends at index 31. Evaluate the bilinear rule at $x=31.25$ on that row with zero extension. Compare edge replication.
:::solution
The outside neighbour has weight 0.25, so the result is $0.75(160)=120$. Repeating 160 outside yields 160. The visible darkening reveals an extension policy and can enter a later measurement if borders are included.
:::
:::

Combining transformations before resampling usually saves detail. Consider two shifts of half a pixel on a row. Two linear interpolations turn an isolated unit impulse into weights one quarter, one half and one quarter. Combining the coordinates first gives a shift of exactly one pixel, preserving the impulse. Record the full matrix chain and apply the image reconstruction once when intermediate images are unnecessary.

Check a new implementation with a horizontal ramp whose sample at column $i$ is $10i$. Inside the image, bilinear reconstruction at position 7.25 should give 72.5 regardless of vertical fraction. A result of 77.5 often indicates a half-pixel shift between two coordinate conventions. A result that changes with the vertical fraction suggests that row and column indexing were exchanged somewhere in the calculation.

:::warning Choosing a reconstruction rule
Bilinear interpolation can mix integer class labels into meaningless new numbers. Use a label-aware method such as nearest neighbour for a hard mask. Shrinking fine stripes needs low-pass filtering matched to the projected footprint. Bilinear interpolation alone can still alias. The lab compares continuous intensities before rounding for display.
:::

:::history A wider neighbourhood
Robert Keys's 1981 paper on [cubic convolution interpolation](https://ncorr.com/download/publications/keysbicubic.pdf) examines reconstruction with cubic pieces, extending the design choices beyond constant and linear interpolation.
:::

:::quiz
Which operation decides where to look up a source sample?
- [x] Inverse coordinate mapping
- [ ] Rounding the output intensity
- [ ] Changing display brightness
:::solution
The map determines the position. The interpolation rule estimates the value there.
:::
:::

## Where this leads

A second image introduces a different constraint in [[stereo/epipolar]].

:::summary
- Visit every output centre with an inverse map.
- Bilinear interpolation combines two horizontal estimates vertically.
- Choose border behaviour and filtering for the measurement task.
:::

## Exercises

:::exercise {level=1 check="130"}
Find the value at the centre of the four-sample patch.
:::solution
Each weight is 0.25, giving $520/4=130$.
:::
:::

:::exercise {level=1 check="0.12"}
Find the bottom right weight for fractions $(0.3,0.4)$.
:::solution
Multiply $0.3(0.4)=0.12$.
:::
:::

:::exercise {level=1 check="240"}
Use the lab nearest rule at $(0.5,0.5)$ in the patch.
:::solution
Both ties round upwards in index, selecting 240.
:::
:::

:::exercise {level=2}
Show that a constant patch reconstructs exactly.
:::solution
Factor its value out of the weighted sum. The remaining weights add to one.
:::
:::

:::exercise {level=2}
A destination translation is $(3,-2)$. Where does output $(8,7)$ sample?
:::solution
Subtract the translation, giving $(5,9)$.
:::
:::

:::exercise {level=2}
Is a lower mean difference between nearest and bilinear proof of higher accuracy?
:::solution
No. Agreement measures consistency between estimates. Both could fail to recover a missing high-frequency pattern.
:::
:::

:::exercise {level=3}
Identify the coefficient of $ab$ when the bilinear formula is expanded. Evaluate it for the lab patch.
:::hint
Collect terms containing both fractions.
:::
:::solution
It is $I_{11}-I_{10}-I_{01}+I_{00}=240-100-160+20=0$. Here the four values happen to lie on a plane and the estimate simplifies to $20+80a+140b$.
:::
:::

:::exercise {level=3}
Prove interpolation vertically first gives the same result in exact arithmetic. Why could an integer implementation differ?
:::hint
Compare the four expanded weights.
:::
:::solution
Either order assigns each sample the product of its horizontal and vertical weights. Addition and multiplication commute in exact arithmetic. Rounding each intermediate line estimate before the second pass can change these products' effective contribution.
:::
:::
