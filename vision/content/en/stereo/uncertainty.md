A stereo system reports depths of 1.50 metres for the front of a model and 15.00 metres for a distant panel. Both disparities are believed accurate to half a pixel. Printing the same number of decimal places suggests a precision that the measurements do not share. To decide whether a gap in the reconstructed surface is real, start with the uncertainty in the measured shift and carry it through the inverse relationship between disparity and depth.

## Transform a measurement interval

:::definition Bounded disparity error
A reported disparity $d$ and tolerance $e\ge0$ describe a possible interval $[d-e,d+e]$. Here $e$ is a hard bound chosen for a thought experiment. The interval has no assigned probability or confidence level. The calibration product $K=fB$ is known exactly unless explicitly varied, and physically accepted disparities must be positive.
:::

:::definition Depth sensitivity
For $Z=K/d$, the local **sensitivity** is the slope $\mathrm{d}Z/\mathrm{d}d=-K/d^2$, measured in metres per pixel if the baseline is in metres. A small displacement $\delta d$ produces approximately $-K\delta d/d^2$ metres of depth change. Its sign records that a larger disparity places the point nearer.
:::

:::theorem Exact bounds and unequal endpoint errors
If $d>e$ and $K>0$, the depth interval is $[K/(d+e),K/(d-e)]$. Its near and far deviations from the nominal $Z$ are respectively $Ze/(d+e)$ and $Ze/(d-e)$.
:::

:::proof
The reciprocal decreases on positive inputs, so evaluating both endpoints reverses their order. Subtract the lower depth from $K/d$ and combine the fractions to get $Ke/(d(d+e))$. Subtract $K/d$ from the upper depth to get $Ke/(d(d-e))$. For positive tolerance the second denominator is smaller, making the far deviation greater. Both approach $Ze/d$ as a first-order approximation for small $e/d$.
:::

:::example The lab's nominal point
Use a baseline of ten centimetres, focal scale of 600 pixels, disparity eight and tolerance 0.5 pixel. Find both depth endpoints.
:::solution
The product is $600(0.10)=60$ pixel metres. The nominal depth is $60/8=7.5$ m. The nearer bound is $60/8.5\approx7.059$ m. The farther bound is $60/7.5=8$ m. Relative to the centre estimate the distances are about 0.441 m and 0.5 m.
:::
:::

:::widget uncertainty
title: Depth sensitivity
d: 8
error: 0.5
baseline: 10
caption: The orange vertical band marks allowed disparities. The narrow bar at the right marks the resulting depth interval and an arrow indicates continuation beyond the graph. Keep tolerance at half a pixel and move disparity from 40 to four. Compare the changing numerical endpoints because the chart rescales. Then set disparity and tolerance both to one.
:::

:::example A tenfold increase in depth
Compare the first-order errors for disparities 40 and four with the same 60 pixel metre product and half-pixel tolerance.
:::solution
At 40 the depth is 1.5 m and the linearised magnitude is $60(0.5)/40^2=0.01875$ m. At four it is 15 m and $60(0.5)/4^2=1.875$ m. Increasing depth tenfold increases this approximation a hundredfold for fixed calibration and tolerance.
:::
:::

:::example The interval touches zero
At a measured one pixel and tolerance one pixel, what is the most distant admissible depth for $K=60$?
:::solution
The positive disparities form $(0,2]$. Depth is at least 30 metres and has no finite upper bound. Disparity 0.01 already gives 6000 metres. The displayed linear approximation remains finite, so it is a poor summary here.
:::
:::

## What stays fixed in a design comparison?

:::example Changing the baseline
A fixed scene point is 7.5 metres away in depth. Double the baseline from 0.1 to 0.2 metre. Keep focal scale and the half-pixel tolerance fixed. Predict the new error.
:::solution
Disparity doubles from eight to 16 and the calibration product doubles to 120. The linear error is $120(0.5)/16^2\approx0.2344$ m, half the original. In the lab both sliders must change together to keep depth fixed. Moving the baseline slider alone describes a different scene depth at fixed measured disparity.
:::
:::

An inverse-depth representation often clarifies comparisons. The quantity $\rho=1/Z=d/K$ is linear in disparity. A symmetric measurement interval retains its symmetry in inverse depth and its width is the same at all depths for a fixed pixel tolerance. Converting back to metres restores the asymmetric bounds. When drawing a point cloud, show each depth interval along the camera ray. Its endpoints have lateral coordinates that also vary with depth unless the pixel is on the optical axis.

To compare two measured surfaces conservatively, calculate their depth intervals under the same assumptions. If the higher end of the nearer interval lies below the lower end of the farther interval, their ordering is robust to the permitted disparity errors. Overlap leaves the order unresolved by this simple test. It does not prove that the surfaces coincide. A common calibration error can also move both surfaces together.

:::warning Precision depends on correct correspondence
Bounds on subpixel localisation say little about choosing an entirely wrong window. Treat ambiguous or hidden matches separately. Distinguish a tolerance from a statistical standard deviation, and include focal and baseline uncertainty when they matter. Reporting a symmetric error near zero disparity can hide an arbitrarily long tail of admissible depths.
:::

:::history Rays that miss one another
Hartley and Sturm's 1997 paper [Triangulation](https://users.cecs.anu.edu.au/~hartley/Papers/triangulation/triangulation.pdf) studies estimation when noisy image points give viewing rays that generally fail to intersect exactly.
:::

:::quiz
Which disparity endpoint sets the farthest depth when both endpoints are positive?
- [ ] The larger endpoint
- [x] The smaller endpoint
- [ ] Their average
:::solution
The reciprocal is largest at the smallest positive disparity.
:::
:::

## Where this leads

Replace the two-camera pair with successive frames in [[motion/difference]].

:::summary
- Inverting a positive interval reverses its endpoints.
- Depth sensitivity grows quadratically with depth at fixed calibration.
- A finite tolerance can imply an unbounded depth interval.
:::

## Exercises

:::exercise {level=1 check="6"}
Find $Z$ when $K=60,d=10$.
:::solution
Compute $60/10=6$.
:::
:::

:::exercise {level=1 check="5"}
For $K=60,d=10,e=2$, find the near bound.
:::solution
Use the largest disparity to get $60/12=5$.
:::
:::

:::exercise {level=1 check="7.5"}
For the same values find the far bound.
:::solution
Use the smallest disparity to get $60/8=7.5$.
:::
:::

:::exercise {level=2}
At $K=60,d=10$ find the magnitude of the derivative.
:::solution
It is $60/100=0.6$ metre per pixel.
:::
:::

:::exercise {level=2}
Compare inverse-depth interval widths for $d=5$ and $d=20$ with $K=60,e=0.3$.
:::solution
Both widths are $2e/K=0.6/60=0.01$ inverse metre.
:::
:::

:::exercise {level=2}
Explain why holding disparity fixed while doubling baseline also doubles nominal depth.
:::solution
The numerator $fB$ doubles while the denominator is unchanged. This compares different point depths under different calibrations.
:::
:::

:::exercise {level=3}
Derive the ratio of the far deviation to the near deviation for $0<e<d$. Evaluate it at $e/d=1/3$.
:::hint
Divide the two exact endpoint deviations.
:::
:::solution
Cancel the common factor $Ze$ to get $(d+e)/(d-e)$. At one third this becomes $(4/3)/(2/3)=2$.
:::
:::

:::exercise {level=3}
Suppose calibration product lies in $[58,62]$ and disparity in $[7.5,8.5]$. Find conservative depth limits.
:::hint
Choose opposite extremes of numerator and denominator.
:::
:::solution
Depth increases with numerator and decreases with denominator. The possible range is bounded by $58/8.5\approx6.824$ and $62/7.5\approx8.267$ metres. Correlated errors could make some combinations unreachable.
:::
:::
