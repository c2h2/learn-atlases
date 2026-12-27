Draw a small rubber buffer beneath a brass cart and let it compress as the cart settles. The height drops by a quarter. How much wider should the buffer become? An artist thinking about the area of a flat drawing and an artist imagining a round solid can produce quite different widths. Both can give a precise account of what they intended to preserve.

Make this a separate material test. Use a circle at rest and ellipses for the compressed or stretched drawings. Give each shape a centre mark and a horizontal diameter. We will compare the widths before deciding whether to anchor the contact at the floor or attach the shape to the cart. The rigid brass body keeps its dimensions.

## What stays constant? {#section-1}

::: definition Squash and stretch {#squash-1}
**Squash and stretch** varies the proportions of a shape during movement to suggest flexibility, a change of load or an accent in the performance. A drawing stretched vertically often narrows as well. Decide which material is deforming, where it touches another surface and what reference pose the audience remembers.
:::

::: definition Area scale {#squash-2}
Write height as a fraction $a$ of its original value and width as a fraction $b$. Scaling a flat shape on perpendicular axes multiplies its area by $ab$. A constant-area drawing therefore uses $b=1/a$. A front view of an ellipse can follow this rule exactly.
:::

::: definition Equal transverse scales {#squash-3}
For a sphere changing into a solid of revolution, assume both transverse dimensions scale together. Width and depth have the same multiplier $b$. The drawing shows the width. The extra depth is hidden, yet it affects the width required to maintain volume.
:::

::: theorem Preserve a round solid's volume {#squash-4}
The volume-preserving width ratio with equal transverse scales is $1/\sqrt{a}$. Its projected frontal area is $\sqrt{a}$ times the original in an orthographic view.
:::

::: proof
A volume element is multiplied by the product of its three axis scales. Set $ab^2=1$ and take the positive root for a physical width. The frontal area then scales by $ab=a/\sqrt{a}$. Cancelling one factor leaves $\sqrt{a}$.
:::

::: example A quarter lower {#ex-squash-1}
The rest radius is 30 pixels. Set the height to 75% and compare the two widths.
::: solution
The starting diameter is 60 pixels. Constant area gives $60/0.75=80$ pixels. Constant volume gives $60/\sqrt{0.75}$, about 69.28 pixels. The second drawing has only about 86.6% of the starting front area.
:::
:::

::: widget squash
height: 75
radius: 30
caption: Compare the dashed diameters and save the 75% case. Lower height to 50% and predict which outline reaches twice the rest width. Raise height to 125%. Which outline now has greater width? Change radius alone and check which ratios remain fixed.
:::

## Attach the drawing to a surface {#section-2}

Copy the rest circle onto a separate guide layer. Centre the new ellipse over it and mark where their outlines cross. Watch the space gained at the sides and the space lost at the top and bottom. In the constant-area drawing those gains and losses balance exactly. In the volume drawing the missing frontal area should be visible before you measure it.

::: example Compress halfway {#ex-squash-2}
At radius 30 and height 50%, how much wider does each model become?
::: solution
The flat drawing reaches 120 pixels, twice its rest width. The equal-volume drawing reaches about 84.85 pixels, an increase of about 41.4%. Spreading into depth accounts for much of the difference.
:::
:::

::: example Stretch past rest {#ex-squash-3}
At height 125%, do the two drawings still differ in the same direction?
::: solution
Constant area gives 48 pixels and constant volume about 53.67 pixels. The equal-area shape is now narrower. The two equations meet at rest and exchange their width ordering there.
:::
:::

::: quiz
A round solid is compressed to half height under the equal-volume rule. What happens to its front area?

- [ ] It stays identical.
- [x] It falls to about 70.7%.
- [ ] It doubles.
::: solution
The frontal area multiplier is the square root of 0.5. Some material spreads into the unseen dimension.
:::
:::

::: example A planted contact {#ex-squash-4}
The bottom of a 60-pixel-high buffer must remain on the floor as height falls to 45 pixels. How far should its centre move?
::: solution
Initially the centre stands 30 pixels above the floor. Afterwards it stands 22.5 pixels above it. Move the centre down by 7.5 pixels. Scaling around a fixed centre alone would leave an unwanted gap.
:::
:::

::: application A five-drawing impact
Make a row of drawings for approach, first contact, strongest compression, rebound and rest. Use the same floor line on every sheet. Mark the bottom point on the contact drawings and resize around that point. Run the sequence once with the area widths and once with volume widths. Ask which buffer feels firmer and whether it seems to change material in mid-motion.
:::

::: warning A geometric rule has no spring constant
These calculations specify silhouettes at a chosen height. They cannot tell you how far a real buffer compresses or when it rebounds. Contact flattening, perspective, material response and attachments can all change the visible shape.
:::

::: history Weight in a drawn performance
In a [Walt Disney Family Museum interview](https://www.waltdisney.org/blog/artist-and-author-jenny-lerew-talks-mickey-mouse-and-animator-fred-moore-part-i), animation historian Jenny Lerew discusses the elasticity and weight a drawing can suggest through squash and stretch. Geometry helps compare choices an artist might otherwise make by eye.
:::

::: summary
- Pick the material that deforms.
- Use two factors for area and three for volume.
- Anchor the intended contact.
- Judge elasticity through time.
:::

## Exercises {#exercises}

::: exercise Original diameter {#try-squash-1 level=1 check="60"}
What is the diameter in pixels at radius 30?
::: solution
Double 30 to get 60.
:::
:::

::: exercise Scale factor {#try-squash-2 level=1 check="3/4"}
What decimal multiplier gives 75% height?
::: solution
Divide 75 by 100 to get 0.75.
:::
:::

::: exercise Invisible axis {#try-squash-3 level=1}
Which dimension enters the volume formula but is hidden in the frontal drawing?
::: solution
Depth perpendicular to the image plane contributes the second transverse factor.
:::
:::

::: exercise Wide buffer {#try-squash-4 level=2 check="80"}
At 75% height and 60 pixels rest width, how many pixels wide is the equal-area drawing?
::: solution
Divide 60 by 0.75 to get 80.
:::
:::

::: exercise Halve the height {#try-squash-5 level=2 check="50"}
What percentage height doubles the equal-area width?
::: solution
The reciprocal of two is 0.5, or 50%.
:::
:::

::: exercise Fixed scales {#try-squash-6 level=2}
What changes when radius grows but height percentage stays fixed?
::: solution
All diameters grow in proportion. The three dimensionless readouts remain fixed.
:::
:::

::: exercise Depth held fixed {#try-squash-7 level=3}
A cylinder's depth is mechanically fixed while its face flattens. Which width rule preserves volume?
::: hint
Write all three factors explicitly.
:::
::: solution
With depth multiplier one, volume scales as $ab$. The equal-area rule now keeps volume fixed as well.
:::
:::

::: exercise Test a drawing {#try-squash-8 level=3}
At half height an artist doubles both width and depth. What is the new volume relative to rest?
::: hint
Multiply the axial changes.
:::
::: solution
The product $0.5(2)(2)=2$. Volume doubles. The artist preserved front area but also doubled depth.
:::
:::
