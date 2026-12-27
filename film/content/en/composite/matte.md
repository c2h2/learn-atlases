A cart passes behind the nearest post on a pier. For several frames the correct order of the two objects is carried by a strip only a few pixels wide. If the wheel cuts into the post the camera seems to lose track of depth. If the post eats too much of the wheel the cart appears to change shape. Build the overlap once as a cross-section before drawing masks around the whole post.

## Define which layer wins {#section-1}

::: definition Holdout matte {#matte-1}
A **holdout matte** reserves a region for something nearer the camera. In this exercise white means the post covers the sample completely. Black means the cart can show through. The matte value $\alpha$ describes the post, so an underlying layer receives the complementary weight $1-\alpha$.
:::

::: definition Edge and feather {#matte-2}
Let $x$ measure position from the left in percent of the image width. The **edge position** $e$ marks half coverage. The **feather width** $w>0$ covers the full transition in percentage points, from complete coverage on the left to none on the right. In other tools a feather control may specify a radius or a different falloff profile.
:::

::: theorem A centred linear transition {#matte-3}
Define $\operatorname{clamp}(z)=\min(1,\max(0,z))$. Then the lab matte is $\alpha(x)=\operatorname{clamp}(0.5+(e-x)/w)$. Moving the edge changes the midpoint. Changing the width alone keeps that midpoint fixed.
:::

::: proof
The transition starts at $e-w/2$ and ends at $e+w/2$. A drop of one unit over distance $w$ gives slope $-1/w$. Start at half coverage at $e$ and add that slope times $x-e$. Extend the constant white and black regions beyond the endpoints by limiting the result to the interval from zero to one.
:::

::: example Read the orange probe {#ex-matte-1}
For $e=50$, $w=16$ and $x=45$, find the post and cart weights.
::: solution
The endpoints lie at 42 and 58. The probe is three units into the transition, giving $\alpha=1-3/16=0.8125$. The remaining cart weight is 0.1875. The post covers slightly more than four fifths of this sample.
:::
:::

::: widget matte
edge: 50
width: 16
probe: 45
caption: Keep the probe at 45 and move the edge to 45. Compare widths of 4 and 32. Predict why the probe gives the same reading. Then move the probe to 49 and repeat. Find one setting that completely clears the probe and another that keeps the post partly visible.
:::

## Diagnose a travelling edge {#section-2}

::: example A mask that lags {#ex-matte-2}
At a fixed probe inside a 10-point transition the post edge should move right by two points. How much coverage change is missing if the matte stays still?
::: solution
As long as both positions keep the probe in the ramp, the change is $2/10=0.2$. The cart shows through by twenty percentage points more than intended. Shifting the contour corrects the timing. Widening the feather changes both sides of the edge.
:::
:::

::: example Convert to delivery pixels {#ex-matte-3}
An independent 1920-column frame needs a feather spanning six output pixels. What percentage width specifies that transition?
::: solution
Compute $100(6/1920)=0.3125$ percentage points. The teaching lab exaggerates feather widths for visibility. Use the delivered raster and the actual tool's radius convention when implementing such a narrow edge.
:::
:::

::: example A second use of the same mask {#ex-matte-4}
At $\alpha=0.75$, the post is 0.2 and the cart is 0.8 in one linear channel. Compare a correct merge with a cart that has already been cut by the inverse matte before that merge.
::: solution
Correct output is $0.75(0.2)+0.25(0.8)=0.35$. The extra cut weights the cart by $0.25^2$, giving $0.15+0.05=0.20$. A dark seam appears exactly where the layers should blend.
:::
:::

## Check the edge in time {#section-3}

::: application Rehearse a five-frame crossing
Make five drawings of a wheel moving behind a stationary post. Overlay the same vertical reference through the half-coverage point on every drawing. First inspect only the matte. Then inspect the composite against the darkest and brightest parts of the wheel. A stationary outline with fluctuating coverage often points to a changing feather. A moving half-coverage point calls for a position check before adjusting softness.
:::

Inspect the corner where the vertical post meets the deck. A horizontal probe cannot tell whether the contour closes cleanly there. Add a second cross-section normal to the bottom edge and step across the corner at full resolution. Look for a pinhole that appears for only one frame.

::: warning Coverage is geometric information
The linear ramp is a convenient profile. Actual motion blur depends on the path during exposure, and lens blur may vary with depth. At a depth discontinuity, blurring a finished composite can mix a bright background into a foreground silhouette. Keep separate layers until the needed edge treatment has been tested.
:::

::: history Multiple depths at one pixel (2013)
OpenEXR 2.0 added support for deep image data. Multiple samples along one viewing ray can retain information lost in a single flat foreground layer. See [Release archive](https://openexr.com/en/latest/news.html).
:::

::: quiz
Which setting changes the midpoint of a symmetric feather?

- [ ] Widen its transition
- [x] Move its edge position
- [ ] Change the background colour
::: solution
Half coverage always occurs at $x=e$ in this model.
:::
:::

In [[composite/key]] use a colour measurement to estimate coverage at each pixel.

::: summary
- Name the layer represented by white.
- Draw both feather endpoints.
- Inspect midpoint motion separately from changing width.
- Apply each intended holdout once.
:::

## Exercises {#exercises}

::: exercise {#try-matte-1 level=1 check="42"}
Find the start of a centred 16-point feather with edge at 50.
::: solution
Subtract half the width to get $50-8=42$.
:::
:::

::: exercise {#try-matte-2 level=1 check="1/2"}
Find coverage at the centre of a linear feather of width 12.
::: solution
At $x=e$ the second term vanishes, leaving 0.5.
:::
:::

::: exercise {#try-matte-3 level=1 check="1/4"}
A post covers 75 percent of a sample. What fraction remains for the cart?
::: solution
The complementary fraction is $1-0.75=0.25$.
:::
:::

::: exercise {#try-matte-4 level=2}
For $e=60$ and $w=20$, find coverage at $x=40$ and $x=65$.
::: solution
The ramp runs from 50 to 70. At 40 the result clamps to one. At 65 it is $0.5-5/20=0.25$.
:::
:::

::: exercise {#try-matte-5 level=2}
A 12 px feather at 2400 columns is resized proportionally to 1200 columns. How wide should it become?
::: solution
The scale halves, so the feather spans six pixels. Its fractional width remains 0.5 percent.
:::
:::

::: exercise {#try-matte-6 level=2}
An edge moves from 45 to 47 at $w=8$ and probe 46. Compare the two readings.
::: solution
They are $0.5-1/8=0.375$ and $0.5+1/8=0.625$. The increase is 0.25.
:::
:::

::: exercise {#try-matte-7 level=3}
Coverage is 0.75 at $x=35$ and 0.25 at $x=45$. Infer the linear feather width and edge position.
::: hint
Determine slope from the two interior samples.
:::
::: solution
Slope is $-0.5/10=-0.05$, so width is 20. The midpoint between the two probes gives half coverage at 40. The full transition extends from 30 to 50.
:::
:::

::: exercise {#try-matte-8 level=3}
A foreground post is opaque yet a moving blue strip becomes visible through its centre for one frame. How do you distinguish a matte hole from a colour error?
::: hint
Inspect the same sample in isolation on three layers.
:::
::: solution
Read post coverage, its premultiplied colour and the composite at the affected frame and its neighbours. A dip in coverage points to a hole. Stable unit coverage with blue in the post itself suggests a colour or source-layer issue. Stable correct inputs call for a merge-order check.
:::
:::
