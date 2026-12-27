In an effects test a painted warning stripe is added to a photographed pier. It matches on the first frame and floats sideways on the next. Three tracked patches all seem close to their targets. Place a fourth mark at a seam where the audience can judge alignment, keep it out of the calculation, and measure the miss there. A useful test asks what the proposed transform predicts at a point it never saw.

## A translation from paired marks {#section-1}

::: definition Plate and displacement {#trackfit-1}
A **plate** is a source image or sequence used in a composite. Mark a stable feature on a reference frame at pixel position $p_i$ and its corresponding position $q_i$ in another frame. Its measured displacement is $d_i=q_i-p_i$. Here positive horizontal motion goes right and positive vertical motion goes down.
:::

::: definition Residual and check point {#trackfit-2}
A translation $t$ predicts $p_i+t$. Define residual as observed minus predicted position, so $r_i=d_i-t$. A **check point** has an observed position but no influence on the fitted transform. Its miss distance is the Euclidean length of its residual. Keep signs as well when diagnosing drift.
:::

::: theorem Least-squares translation {#trackfit-3}
For $n$ equally weighted displacement vectors, the translation minimising $\sum_i\lVert d_i-t\rVert^2$ is their mean $\bar d$. The fitted residual vectors sum to zero.
:::

::: proof
Write $d_i-t=(d_i-\bar d)+(\bar d-t)$. Expand each squared length and sum. The cross term contains $\sum_i(d_i-\bar d)$, which vanishes by the definition of a mean. The remaining terms are the fixed spread around the mean plus $n\lVert\bar d-t\rVert^2$. The second term reaches its unique minimum at $t=\bar d$ for $n>0$.
:::

::: example One slipping patch {#ex-trackfit-1}
The reference shift is $(16,-6)$ px. One of three fitted patches reports nine extra pixels horizontally. Find the transform and the miss at a clean fourth point.
::: solution
The horizontal measurements are 16, 25 and 16. Their mean is 19. The vertical mean stays at $-6$. The fourth point moves by $(16,-6)$, so its residual is $(-3,0)$ and its miss is 3 px. The predicted stripe lies too far right.
:::
:::

::: widget trackfit
dx: 16
dy: -6
bias: 9
caption: Start with the default bias of 9 px. Reverse it to minus 9 and watch the blue prediction ring at the green check mark. Predict which side of the mark it lands on. Keep that bias and change both common shifts. Explain why the check miss stays constant even though all the marks move.
:::

## Read a pattern of errors {#section-2}

::: example Residuals can cancel {#ex-trackfit-2}
Find the three fitted horizontal residuals for measurements 16, 25 and 16 with a prediction of 19. Does a zero average prove alignment?
::: solution
The residuals are $-3,6,-3$ px. Their sum is zero by construction. The root mean squared horizontal residual is $\sqrt{(9+36+9)/3}=\sqrt{18}\approx4.24$ px. Opposite signs hide substantial errors in a signed average.
:::
:::

::: example A robust alternative to test {#ex-trackfit-3}
For the same horizontal values, try the median. When would you trust this alternative?
::: solution
Sorting gives 16, 16 and 25. The median predicts 16, exactly matching the check point. Two clean measurements dominate this particular example. If the apparent outlier is a real point on a different depth plane, a single translation may still be inappropriate.
:::
:::

::: example Forward and inverse transforms {#ex-trackfit-4}
A mark moves from $(90,80)$ to $(106,74)$. Where should a reference-frame paint stroke at $(95,78)$ appear? Which reference pixel supplies destination $(120,90)$?
::: solution
Add $(16,-6)$ to place the stroke at $(111,72)$. For inverse sampling subtract the shift from the destination. The source is $(104,96)$. Using the forward sign twice would double the apparent slide.
:::
:::

## Decide when to change the motion model {#section-3}

::: application Make a residual sketch
Pin three fitting marks to stable painted details on the pier plane. Choose additional checks near both ends of the stripe. Draw every residual as an arrow at its reference point. One isolated jump suggests a tracking failure. Opposite vertical arrows on the left and right suggest a small rotation. Arrows growing with distance from a centre suggest a change in scale. Test a more flexible model against unused marks before committing.
:::

Repeat the test after an occlusion. If the mark reappears behind a moving wheel, compare the first recovered position with an independently placed reference on the same plank. A smooth motion curve that joins the wrong painted feature can look convincing for many frames. Record the last trustworthy frame and the first independently confirmed frame.

::: warning Select evidence on the right surface
A reflection of the beacon, a passing wheel and a painted nail head can all be sharp. Only the nail head is tied to the deck in this example. The lab supplies exact correspondences except for one deliberate horizontal error. Real tracks can disappear or become ambiguous.
:::

::: history Image registration in 1981
Bruce Lucas and Takeo Kanade's [1981 paper on image registration](https://courses.cs.duke.edu/cps274/fall11/papers/LucasKanade81.pdf) used local image gradients to guide an iterative alignment. The lab starts later in a compositing workflow, after point displacements have already been measured.
:::

::: quiz
Why keep the fourth point outside the fit?

- [ ] To force the average fitted residual to be nonzero
- [ ] To guarantee exact agreement
- [x] To check a prediction independently
::: solution
The fitted parameters cannot adapt to that point's measured position.
:::
:::

Once the layers stay registered, verify their contributions in [[composite/render]].

::: summary
- State the direction of each displacement.
- Fit on stable features and verify on unused ones.
- Read the spatial pattern of residuals before adding parameters.
:::

## Exercises {#exercises}

::: exercise {#try-trackfit-1 level=1 check="12"}
Find the mean horizontal shift in pixels for 10, 16 and 10.
::: solution
The sum is 36, divided by three gives 12 px.
:::
:::

::: exercise {#try-trackfit-2 level=1 check="4"}
Two of the three fitted points are exact and the third has a bias of −12 px. Find the clean check miss in pixels.
::: solution
The fitted shift changes by $-12/3=-4$ px. Its magnitude is 4 px.
:::
:::

::: exercise {#try-trackfit-3 level=1 check="5"}
Find the length of residual $(3,-4)$ in pixels.
::: solution
Compute $\sqrt{9+16}=5$ px.
:::
:::

::: exercise {#try-trackfit-4 level=2}
A sign moves by $(-8,5)$ px. Where does its reference corner $(30,20)$ land?
::: solution
Add componentwise to obtain $(22,25)$. The sign moves left and down.
:::
:::

::: exercise {#try-trackfit-5 level=2}
The estimated shift is 7 px right while a check point moves 5 px right. Report signed residual and miss.
::: solution
Observed minus predicted is $5-7=-2$ px. The miss is 2 px. The prediction lies to the right of the observation.
:::
:::

::: exercise {#try-trackfit-6 level=2}
Two points move right by 6 px each and a third moves by 18 px. Compare mean and median shifts.
::: solution
The mean is $30/3=10$ px. The median of 6, 6 and 18 is 6 px. Test both on an independent mark.
:::
:::

::: exercise {#try-trackfit-7 level=3}
One of $n$ equally weighted measurements is biased by vector $b$. Derive the miss at an exact check point under pure translation.
::: hint
Write the sum before dividing by $n$.
:::
::: solution
The displacement sum is $nt+b$ for true shift $t$. The mean is $t+b/n$. The check residual is $-b/n$ and its length is $\lVert b\rVert/n$.
:::
:::

::: exercise {#try-trackfit-8 level=3}
A transform aligns a sign but slips systematically on a distant wall as the camera moves sideways. What should you test?
::: hint
Consider depth before blaming individual tracks.
:::
::: solution
Measure separate residuals on the sign and wall using stable features. Different coherent shifts suggest parallax. Fit a model for the intended surface or separate the planes. Validate on unused points from each plane.
:::
:::
