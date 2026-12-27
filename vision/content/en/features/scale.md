Imagine a dark calibration card printed with soft circular spots of three different sizes. Their peak intensities are identical. A tiny derivative filter gives its strongest centre response on the smallest spot. A much broader filter can erase that spot altogether. Can the response itself tell us which filter width is appropriate for each spot? A scale-normalised derivative gives a particularly clean answer for a Gaussian profile.

## Specify what size means

:::definition Gaussian blob width
A unit-height bright **Gaussian blob** centred at the origin has intensity $I(x,y)=\exp(-(x^2+y^2)/(2r^2))$. The parameter $r$ is the standard deviation of a one-dimensional cross-section up to normalisation. At distance $r$ from the centre the brightness has fallen to $e^{-1/2}$ of the peak. This profile has no hard outer boundary.
:::

Smooth this spot with a unit-integral two-dimensional Gaussian of standard deviation $\sigma$. The smoothed image $L$ is another Gaussian with width $s=\sqrt{r^2+\sigma^2}$. One way to see the variance sum is to regard the normalised profiles as densities of independent offsets. Convolution adds these offsets and their variances. The total integrated brightness is preserved, so as the spot broadens its peak must fall.

:::example Peak after smoothing
A spot has width three and is smoothed at width four. Find the new width and peak value.
:::solution
The new width is five. A two-dimensional Gaussian of height $A$ and width $s$ has integral $2\pi A s^2$. Equating this with $2\pi r^2$ gives $A=r^2/s^2=9/25=0.36$. The area change enters through the square of the width.
:::
:::

:::definition Scale-normalised Laplacian
The **Laplacian** is $\nabla^2L=L_{xx}+L_{yy}$. At the centre of a bright bump both second derivatives are negative. The experiment measures $R(\sigma)=-\sigma^2\nabla^2L(0,0)$, giving a positive response. Multiplication by the square of the smoothing scale compensates for the units of a second derivative.
:::

## Matching the filter to the spot

:::theorem Peak response occurs at the blob width
For this ideal isolated unit-height spot, $R(\sigma)=2r^2\sigma^2/(r^2+\sigma^2)^2$. Its maximum is $1/2$ at $\sigma=r$.
:::

:::proof
The smoothed function has height $A=r^2/s^2$ and profile $\exp(-(x^2+y^2)/(2s^2))$. Its first horizontal derivative is $-xL/s^2$. Differentiating again at the origin gives $-A/s^2$. The vertical derivative contributes the same amount. Multiply their sum by $-\sigma^2$ and substitute $s^2=r^2+\sigma^2$ to obtain the expression. Finally $(r^2-\sigma^2)^2\ge0$ implies $(r^2+\sigma^2)^2\ge4r^2\sigma^2$, with equality at equal positive widths.
:::

:::example The initial measurement
At the default spot width four and filter width two, compute the response and the width of the smoothed spot.
:::solution
The variance sum is 20, giving width $\sqrt{20}\approx4.47$. The normalised response is $2(16)(4)/20^2=0.32$. Increasing $\sigma$ to four raises it to 0.5 even though the smoothed peak brightness falls further.
:::
:::

:::widget scale
title: Scale selection
radius: 4
sigma: 2
caption: The orange circle indicates the filter width on the original spot. Change the filter from two through four to eight while holding the blob width at four. Compare the two end readings and inspect the dashed peak location. Set the blob width to eight and check which scale now maximises the response.
:::

:::example A response shared by two scales
For a spot of width four, why do widths two and eight give the same response?
:::solution
Let $q=\sigma/r$. The formula becomes $2q^2/(1+q^2)^2$. Replacing $q$ by $1/q$ leaves this unchanged. The two choices correspond to $q=1/2$ and $q=2$. A single nonmaximal response cannot tell us which side of the peak we measured.
:::
:::

:::example A different brightness convention
A grey background of 50 carries a spot with peak 130, measured in linear intensity units. What happens to the optimum and the maximum response?
:::solution
The constant background has zero second derivatives. The bump has height 80 above it. Linearity scales the response by 80, raising its maximum to 40. The location of the peak in scale remains $r$ as long as the signal is unclipped.
:::
:::

To detect unknown spots in an image, evaluate responses at several scales and compare each candidate with spatial neighbours and nearby scales. A practical grid may sample scales geometrically, so neighbouring samples have a fixed ratio. A maximum on the first or last scale lacks a neighbour on one side. Record it as unresolved or extend the range before interpreting the selected width.

The experiment measures the centre of a single spot. Detecting multiple spots also requires a rule for suppressing duplicate responses at neighbouring scales so that each physical mark is reported only once.

:::warning The analytic model is isolated
The preview samples a finite grey patch, while the curve evaluates the ideal continuous expression. Overlapping spots, pixel quantisation, narrow supports and clipped highlights can shift a numerical maximum. For a dark spot the sign reverses. Taking absolute values is useful if both polarities matter, provided the sign is retained for later interpretation.
:::

:::history Selecting characteristic scales
Tony Lindeberg studied local maxima across scale in [Feature Detection with Automatic Scale Selection](https://imagedatabase.cs.washington.edu/summerproject/webpage/papers/cvap198.pdf). A normalised derivative lets responses at different smoothing widths compete on a comparable basis.
:::

:::quiz
Double the size of a unit-height Gaussian spot. What happens to its preferred filter scale?
- [x] It doubles
- [ ] It halves
- [ ] It stays fixed
:::solution
The maximising width equals the spot’s standard deviation.
:::
:::

## Where this leads

Use an appropriate neighbourhood size when comparing local evidence in [[matches/patch]].

:::summary
- A Gaussian width describes a profile with no sharp boundary.
- Scale normalisation makes the matched width a response maximum.
- Search across space and scale to locate unknown spots.
:::

## Exercises

:::exercise {level=1 check="5"}
A spot has width five. Find the optimal scale in pixels.
:::solution
The maximum occurs at the equal width of five.
:::
:::

:::exercise {level=1 check="0.5"}
Give the peak normalised response for a unit-height Gaussian.
:::solution
Substitution of $\sigma=r$ gives one half.
:::
:::

:::exercise {level=1 check="10"}
A spot of width six is smoothed with width eight. Find the new width.
:::solution
The variance sum is $36+64=100$, giving width ten.
:::
:::

:::exercise {level=2}
What is the smoothed peak height for a unit spot at the matched scale?
:::solution
The variance doubles, so the height becomes $r^2/(2r^2)=1/2$.
:::
:::

:::exercise {level=2}
What is the sign of the raw Laplacian at a bright Gaussian centre?
:::solution
Both axial second derivatives are negative there. Their sum is negative.
:::
:::

:::exercise {level=2}
Why does changing only the constant background leave the ideal response fixed?
:::solution
Normalised smoothing preserves constants and differentiation removes them.
:::
:::

:::exercise {level=3}
Compute the full width at half maximum of a one-dimensional section through the original spot.
:::hint
Find both half-height crossings.
:::
:::solution
Set $\exp(-x^2/(2r^2))=1/2$. Taking logs gives $x=\pm r\sqrt{2\log 2}$. Their separation is $2r\sqrt{2\log 2}\approx2.355r$.
:::
:::

:::exercise {level=3}
Show why the unnormalised centre Laplacian magnitude alone would favour the smallest possible scale.
:::hint
Remove the scale factor from the derived expression.
:::
:::solution
Before multiplying by $\sigma^2$ the magnitude is $2r^2/(r^2+\sigma^2)^2$. Its numerator is fixed while its denominator strictly increases for positive $\sigma$. It therefore decreases throughout the search.
:::
:::
