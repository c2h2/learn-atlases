A flexible cover bridges the elbow of the lamp arm. At rest its outline is round. Bend the elbow to a right angle and the middle of the cover pinches inwards. Inspect the same frame with the cover hidden. Both rigid links keep their lengths and the joint is exactly where it belongs. The defect appears when the surface follows the moving bones.

Start by isolating a single vertex of the mesh. Two bones share an origin in this exercise. One remains fixed while the other rotates through angle $\theta$. Both would carry the same original vertex, 60 units from the pivot, to points on one circle. The vertex receives a fraction of its movement from each.

## Follow the point through both transforms {#section-1}

::: definition Skinning {#skin-1}
**Skinning** connects a surface to the controls that move an underlying skeleton. A vertex near a hinge may respond to several bones. In a rigid region an artist might assign full influence to one bone. Around a flexible joint, distributing the influence changes how the surface bends.
:::

::: definition Normalised weight {#skin-2}
The moving bone has weight $w$ between zero and one. The stationary bone has weight $1-w$. Their sum is one. If both transformations send a vertex to the same position, these weights reproduce it exactly. This agreement is useful, but it gives no promise about intermediate shapes when the two positions differ.
:::

::: definition Linear blend skinning {#skin-3}
For two transformed positions $A$ and $B$, **linear blend skinning** places the vertex at $P=(1-w)A+wB$. As weight varies this point travels along the straight chord joining the endpoints. A comparison point obtained by rotating through angle $w\theta$ stays on the circular arc.
:::

::: theorem The radius at equal weights {#skin-4}
At equal influence and bend between zero and 180°, the blended radius is $60\cos(\theta/2)$. It decreases as the bend opens towards 180°.
:::

::: proof
The two radius vectors form an isosceles triangle. At equal weights the blended point is the midpoint of its base. The line from the origin to that midpoint bisects the vertex angle and meets the base at right angles. The adjacent side of the resulting triangle is the desired radius.
:::

::: example The right-angle pinch {#ex-skin-1}
At a 90° bend and equal weights, how much radius is lost?
::: solution
The two positions are $(60,0)$ and $(0,60)$. Their midpoint is $(30,30)$, with radius $\sqrt{1800}$ or about 42.426. The loss is 17.574 units, roughly 29.3% of the original radius.
:::
:::

::: widget skin
angle: 90
weight: 50
caption: Move the weight across its full range at 90°. The orange point follows the dashed chord and the green point the rigid arc. Predict maximum contraction near the middle. Hold weight at 50% and try 120° and 160°. Check whether the loss doubles with angle.
:::

## Compare a gentle bend with a severe bend {#section-2}

Before changing the weights, save the bend angle and the original surface outline. A new assignment that restores the radius at one vertex may create a visible step between this point and its neighbour. Compare the sequence of distances along a short row of vertices. Look for a sudden change where a rigid band meets flexible material, then check the same row during the return to rest.

::: example A quarter influence {#ex-skin-2}
At 90° reduce moving weight to 25%. Where does the vertex land?
::: solution
The stationary endpoint contributes 45 units horizontally and the rotated endpoint contributes 15 vertically. The radius of $(45,15)$ is about 47.434. Contraction falls to about 20.9%. The point also favours the stationary side.
:::
:::

::: example Half the original radius {#ex-skin-3}
What happens at 120° and weight 50%?
::: solution
The half-angle is 60°. Its cosine is one half, so the midpoint radius is exactly 30. The green comparison point stays 60 units out. The visual separation is now half the rest radius.
:::
:::

::: quiz
Which setup always gives the rest radius in this model?

- [ ] Equal weights at any bend
- [ ] A 90° bend at all weights
- [x] Full influence from a single bone
::: solution
A single rigid transform carries the point to one endpoint on the circle.
:::
:::

::: example A nearly folded elbow {#ex-skin-4}
Assess the 160° pose at equal weights.
::: solution
The predicted radius is $60\cos80^\circ$, about 10.419. More than 82% of the radius is lost. Testing only a 30° bend would badly understate the potential pinch at this joint.
:::
:::

::: application A small deformation test sheet
Sketch five vertices with moving weights of 0, 25, 50, 75 and 100 per cent. For each mark both transformed positions, then construct the weighted point along their joining line. Compare the strip at two angles. Flag rigid trim that should follow one bone, and separately identify flexible material needing a corrected shape.
:::

::: warning A point cannot measure a whole volume
The green comparison illustrates a rotation of one point about a common centre. Real rigs include translations, distinct pivots and meshes with many neighbouring vertices. A percentage loss of radius here is a local diagnostic. Check the full surface for folds or unwanted gaps.
:::

::: history Alternatives to linear blending
[Kavan and colleagues' work on dual quaternion skinning](https://users.cs.utah.edu/~ladislav/dq/) includes a 2008 study and examples of artefacts in linear blending. The one-point experiment isolates a geometric source of contraction that motivated improved deformation methods.
:::

::: summary
- Transform a vertex with each bone.
- Check the sum of weights.
- Compare a chord with an arc.
- Test the deepest intended bend.
:::

## Exercises {#exercises}

::: exercise Other weight {#try-skin-1 level=1 check="75"}
The moving bone has 25% influence. What percentage remains?
::: solution
Subtract 25 from 100 to obtain 75%.
:::
:::

::: exercise No bend {#try-skin-2 level=1 check="60"}
At zero bend what is the radius for any weight?
::: solution
Both positions coincide at radius 60.
:::
:::

::: exercise Halfway {#try-skin-3 level=1}
At equal weights does the orange point follow the arc?
::: solution
For a nonzero bend it lies halfway along the straight chord, inside the arc.
:::
:::

::: exercise Half-angle test {#try-skin-4 level=2 check="30"}
At 120° and equal weights, what is lost radius in units?
::: solution
The radius drops from 60 to 30. Loss is 30.
:::
:::

::: exercise Horizontal component {#try-skin-5 level=2 check="45"}
At 90° and 25% moving weight, what is the orange point's horizontal coordinate?
::: solution
The stationary contribution is $0.75(60)=45$. The moving endpoint has zero horizontal component.
:::
:::

::: exercise A rigid screw {#try-skin-6 level=2}
How might you protect a rigid screw entirely on the moving link?
::: solution
Give its vertices the moving link's rigid transform. Check nearby flexible surfaces separately for gaps.
:::
:::

::: exercise Symmetric losses {#try-skin-7 level=3}
Why do 25% and 75% weights give equal radii at fixed bend?
::: hint
Reflect the isosceles triangle.
:::
::: solution
Swapping the weights reflects the point across the perpendicular bisector of the chord. The origin lies on that line, so its distance to the point is preserved.
:::
:::

::: exercise A limiting fold {#try-skin-8 level=3}
Beyond the slider, predict the equal-weight result at exactly 180°.
::: hint
Consider two diametrically opposite points.
:::
::: solution
The two radius vectors are opposite. Their average is the origin. The radius collapses to zero, while a rigid quarter turn still has radius 60.
:::
:::
