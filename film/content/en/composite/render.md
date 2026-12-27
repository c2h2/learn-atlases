The final beam grazes the empty cart. An artist wants a brighter reflection on the brass while keeping the socket dark. Another artist has supplied a single flattened image and three extra channels named diffuse, specular and emission. Before raising anything, try to rebuild the supplied image exactly. If the unchanged passes fail that test, a new grade can disguise the problem until a different frame exposes it.

## Decide what can be added {#section-1}

::: definition Beauty image {#render-1}
The **beauty image** is the renderer's combined colour result at an agreed stage. For this exercise it contains direct and indirect contributions already assigned to three disjoint groups. The reference is taken before any viewing transform, glow added in post or display clipping. Every comparison uses the same frame and pixel coordinate.
:::

::: definition Additive pass {#render-2}
An **additive pass** carries a contribution to the same linear quantity as the beauty image. Here $D$ is diffuse reflection, $S$ specular reflection and $E$ visible emission for one channel. A surface colour, an object identifier, a depth map and a motion vector can also be useful outputs. Their numbers have other meanings and need different operations.
:::

::: theorem Reconstruct before preview {#render-3}
For these three complete, non-overlapping contributions the scene value is $L=D+S+E$. The lab preview is $V=\min(1,L)$ for the nonnegative values in the controls. The excess hidden by that preview is $\max(0,L-1)$.
:::

::: proof
Imagine a list of weighted light contributions for one pixel. Assign each entry to exactly one of the three groups. Regrouping an ordinary linear sum preserves its value. If the total is at most one, preview subtracts nothing. Above one the preview retains exactly one unit, leaving $L-1$ hidden. Any nonlinear transform applied inside the sum needs separate justification because regrouping then changes the operation.
:::

::: example A white patch with room above it {#ex-render-1}
The lab starts with 55 diffuse, 25 specular and 60 emission on a scale where 100 means one. Find the scene value and preview loss.
::: solution
Divide the three readings by 100 and add. The total is $0.55+0.25+0.60=1.40$. The preview shows 1.00 and hides 0.40. Changing emission from 60 to 50 is visible in the underlying data even though both previews are white.
:::
:::

::: widget render
diffuse: 55
spec: 25
glow: 60
caption: Keep the first two contributions fixed. Lower emission from 60 until the scene bar just reaches the line at one. Predict the last emission value giving a preview below one in the lab's five-point steps. Compare with an emission of 200. Check the labels because the longer bar changes the diagram scale.
:::

## Find a reconstruction error {#section-2}

::: example An unweighted reflection {#ex-render-2}
A separate renderer exports raw diffuse lighting of 0.8 and a diffuse colour of 0.25. Its documentation specifies their product. Specular is 0.1 and emission 0.05. Find the composite.
::: solution
First form $D=0.8(0.25)=0.2$. Now add the supplied contributions to get $0.2+0.1+0.05=0.35$. Adding the raw illumination directly would give 0.95. Check the documented meaning of each pass before choosing a merge node.
:::
:::

::: example A double-counted lamp {#ex-render-3}
The source beauty reads 0.94 and a proposed reconstruction reads 1.12. The separate lamp contribution is 0.18. What test should come first?
::: solution
The residual is $1.12-0.94=0.18$. Disable the added lamp branch and compare the whole difference image. If the original group already included that emission, the residual should disappear wherever the lamp contributed. Agreement at one pixel alone is weak evidence.
:::
:::

::: example Reduce the exposure before clipping {#ex-render-4}
Two neighbouring lamp pixels have scene values 1.4 and 1.8. Compare halving the scene values with halving the clipped preview.
::: solution
Halving first gives 0.7 and 0.9, preserving a 0.2 gap. Clipping first maps both to 1, then halving produces two identical values of 0.5. Keeping the unclipped source allows a later decision about that detail.
:::
:::

## Deliver a small test package {#section-3}

::: application A three-frame handoff
Select one frame before the transfer, one while the core is in motion and one when the beam reaches the empty cart. Supply the combined reference, the contributing layers, their colour space and alpha convention, the merge equation and a difference image for each frame. In the last frame isolate emission at the socket and inspect specular light on the rim. Test those separately before strengthening the reflection.
:::

At moving edges, check whether all passes share the same sample times, pixel filter and crop. A tiny one-frame offset can put an apparently convincing duplicate highlight on the wrong side of the core. Compare signs in the difference image. A positive rim beside a negative rim often indicates a displaced edge rather than extra energy everywhere.

::: warning Know the limits of pass editing
Brightening visible emission alone does not relight the pier or change its reflections. Those effects may live in other passes or require a new render. Independent denoising, rounding and sample clamping can also produce small differences. Agree on a numerical tolerance and inspect the residual pattern before approving the rebuild.
:::

::: history An open container for image channels (2003)
Industrial Light & Magic released OpenEXR as open source. Its ability to keep high dynamic range image data and named channels is useful when lighting components must remain editable. See [About OpenEXR](https://openexr.com/en/latest/about.html).
:::

::: quiz
A depth channel measures metres. How does it enter the three-pass light sum?

- [ ] Add it before emission
- [ ] Multiply it by diffuse
- [x] Keep it separate for a depth-dependent operation
::: solution
Its units and meaning differ from the light contributions.
:::
:::

Examine how display encoding changes an average in [[colour/linear]].

::: summary
- Document which contributions each pass includes.
- Reconstruct the reference in linear light.
- Keep unclipped values for the grade.
- Check the difference image over time.
:::

## Exercises {#exercises}

::: exercise {#try-render-1 level=1 check="6/5"}
Add linear contributions 0.5, 0.4 and 0.3. Give the scene value before clipping.
::: solution
Their sum is 1.2.
:::
:::

::: exercise {#try-render-2 level=1 check="13/20"}
A scene value is 1.65 and the preview clips at one. How much is hidden?
::: solution
Subtract one to get 0.65.
:::
:::

::: exercise {#try-render-3 level=1 check="1/5"}
A beauty value 0.9 contains diffuse 0.45 and specular 0.25. Find the remaining emission.
::: solution
Subtract both known parts to get $0.9-0.45-0.25=0.2$.
:::
:::

::: exercise {#try-render-4 level=2}
A diffuse pass of 0.6 and specular of 0.3 are fixed. Find the largest emission keeping the sum at or below one.
::: solution
The fixed sum is 0.9, leaving 0.1 for emission.
:::
:::

::: exercise {#try-render-5 level=2}
A reflection of 0.18 increases by 50 percent. Other contributions total 0.5. Find the new sum.
::: solution
The reflection becomes $0.18(1.5)=0.27$. Add 0.5 for 0.77.
:::
:::

::: exercise {#try-render-6 level=2}
Can a white preview distinguish 1.2 from 2.5 under unit clipping? Suggest a diagnostic.
::: solution
Both display as one. Reduce the linear exposure by a factor of four before preview to reveal 0.3 and 0.625.
:::
:::

::: exercise {#try-render-7 level=3}
The renderer includes emission inside a combined lighting pass and also provides it separately. Derive a way to scale only emission by $k$.
::: hint
Remove the old contribution before inserting the new one.
:::
::: solution
For combined $L$ and emission $E$, use $(L-E)+kE=L+(k-1)E$. Confirm that both passes use matching coverage and sampling before subtraction.
:::
:::

::: exercise {#try-render-8 level=3}
A reconstruction matches static objects but shows paired bright and dark contours around the moving core. Design a check that separates timing from a missing pass.
::: hint
Compare the pattern at several frame offsets.
:::
::: solution
Verify frame indices, shutter intervals and motion samples. Temporarily offset one suspect pass in both directions and compare the signed residual. A timing correction that removes both contours supports misalignment. A missing positive contribution generally leaves a one-sided deficit.
:::
:::
