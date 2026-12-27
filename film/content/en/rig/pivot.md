The lamp shade opens to the right angle and still pulls away from its mounting screw. The artist keys the screw back into place. Halfway through the move the metal stretches again. Before adding a third correction, display the pivot of the shade. A single misplaced centre of rotation can cause a new error at every angle.

This rigging study replaces the shade with a rigid bar 100 units long. The intended hinge is its left end, at the origin. The bar begins horizontally with the free end at $(100,0)$. Positive angles turn anticlockwise. Coordinates increase to the right and upwards, even though the picture on a computer display may use rows counted down from the top.

## Separate the object from its control {#section-1}

::: definition Pivot {#pivot-1}
A **pivot** is the point that remains fixed under the rotation being applied. It can lie at an endpoint, inside the object or outside the visible shape. A mechanical hinge gives a strong clue to its intended position. A free-floating shape requires the artist to choose a useful control.
:::

::: definition Rest pose {#pivot-2}
The **rest pose** supplies the reference geometry before the control rotates the object. It includes attachment locations that may be hidden inside the drawing. Record the distance from each attachment to a reliable landmark. A clean rest pose can conceal a misaligned control until you turn it.
:::

::: definition Endpoint error {#pivot-3}
Measure the distance between two predictions of the same free endpoint at the same angle. One prediction uses the left hinge and one uses a candidate pivot at $(p,0)$. The error compares the two arrangements. It does not measure a change in bar length.
:::

::: theorem Translate, rotate and restore {#pivot-4}
A rest point $(q,0)$ rotated about $(p,0)$ through angle $\theta$ lands at $(p+(q-p)\cos\theta,(q-p)\sin\theta)$.
:::

::: proof
Subtract the pivot coordinate to express the point relative to it. The signed horizontal distance $q-p$ becomes a vector with components scaled by cosine and sine. Add the pivot coordinate back. Substituting $q=p$ returns $(p,0)$ at every angle, the defining test of a fixed rotation centre.
:::

::: example A pivot a quarter of the way along {#ex-pivot-1}
Set $p=25$ and angle 45°. Where is the free end?
::: solution
The remaining length is 75. Its two components after rotation are each about 53.03. Add 25 horizontally for the final coordinates $(78.03,53.03)$. The left hinge would instead put the endpoint near $(70.71,70.71)$.
:::
:::

::: widget pivot
pivot: 25
angle: 45
caption: The orange dot marks the pivot. Compare the green endpoint with the ring produced by the left hinge. At 45° slide the pivot to zero and predict the error will vanish. Return it to 25 and set the angle to zero. Which test reveals the misplaced control?
:::

## Find the source of drift {#section-2}

When a part separates from its attachment, inspect two markers. Put one on the parent housing at the intended screw position. Put another on the moving shade over the same point in its rest pose. If these markers diverge as the shade turns, the error belongs to the attachment or transform. If they agree while the visible rim slips, inspect the drawing or mesh for an offset. This test still works when other parts of the cart move at the same time.

::: example Test the screw {#ex-pivot-2}
For the default turn, where does the intended hinge itself move?
::: solution
Insert $q=0$. The result is approximately $(7.32,-17.68)$. Its distance from the origin is about 19.13 units. The same translation separates the two free-end predictions, explaining the error reading.
:::
:::

::: example Pivot at the tip {#ex-pivot-3}
Move the pivot to 100 and turn 45°. What stays fixed?
::: solution
The free end is now the rotation centre and stays at $(100,0)$. The opposite end swings in a wide arc. A reversed control can look convincing if the viewer sees only the new pivot end.
:::
:::

::: quiz
Which pose provides the weakest evidence that the pivot is correctly placed?

- [ ] 60° open
- [x] The original horizontal pose
- [ ] 45° below horizontal
::: solution
At zero rotation every candidate pivot reproduces the same horizontal bar.
:::
:::

::: example A useful error formula {#ex-pivot-4}
At pivot 50 and angle 60°, can the error equal half the bar length?
::: solution
Subtract the two free-end formulas. The error vector is $(p(1-\cos\theta),-p\sin\theta)$. At 60° and $p=50$ its components are 25 and about −43.30. The length is exactly 50.
:::
:::

::: application Check the attachment before keying
On a drawing layer mark the screw location with a cross. Turn the shade to three widely separated angles, including one negative angle. Trace the attachment point each time and compare all traces with the fixed cross. Adjust the pivot once and repeat without any position keys. This isolates the control setup from the animation.
:::

::: warning Check the parent frame
A hinge attached to a moving cart should move with the cart. Repeat the fixed-point test in the cart's coordinate system. If its local position stays fixed, world movement may be exactly what the shot requires.
:::

::: history Interactive geometry in 1963
The [Computer History Museum's account of Ivan Sutherland](https://computerhistory.org/blog/the-remarkable-ivan-sutherland/) describes Sketchpad, developed for his 1963 doctoral work. Defining a relation that should survive an edit is a central idea in geometric controls.
:::

::: summary
- Identify the attachment that must stay fixed.
- Rotate in coordinates relative to the pivot.
- Test a nonzero angle.
- Account for parent motion.
:::

## Exercises {#exercises}

::: exercise Remaining arm {#try-pivot-1 level=1 check="75"}
At pivot 25, how many units separate the pivot and the free end?
::: solution
Subtract 25 from 100 to obtain 75.
:::
:::

::: exercise Rest check {#try-pivot-2 level=1 check="0"}
At angle zero and pivot 60, what is endpoint error in units?
::: solution
Both predictions give the rest pose. Error is zero.
:::
:::

::: exercise The pivot point {#try-pivot-3 level=1}
Which point on the bar never moves in a pure rotation about position 40?
::: solution
The point initially at $(40,0)$ stays fixed.
:::
:::

::: exercise Rise {#try-pivot-4 level=2 check="50"}
With pivot zero at 30°, how many units above the horizontal is the free end?
::: solution
The sine of 30° is one half. Multiply by 100 to get 50.
:::
:::

::: exercise Tip position {#try-pivot-5 level=2 check="75"}
At pivot 50 and angle 60°, what is the horizontal coordinate of the tip?
::: solution
Add $50\cos60^\circ=25$ to 50 to get 75.
:::
:::

::: exercise Mirror a test {#try-pivot-6 level=2}
How do the two endpoint coordinates change when 45° becomes −45°?
::: solution
Cosine stays the same and sine changes sign. The horizontal coordinate stays fixed while the vertical one reverses.
:::
:::

::: exercise Same displacement at every point {#try-pivot-7 level=3}
Show why changing only the pivot shifts both endpoints by the same vector at a fixed angle.
::: hint
Leave $q$ symbolic.
:::
::: solution
Subtract the formula with pivot zero from that with pivot $p$. The terms involving $q$ cancel. Both endpoints retain the vector $(p(1-\cos\theta),-p\sin\theta)$.
:::
:::

::: exercise Recover a pivot {#try-pivot-8 level=3}
At angle 30° a free end has height 35 units. What pivot position produced it?
::: hint
Use the vertical component first.
:::
::: solution
The vertical equation gives $(100-p)/2=35$. Thus $p=30$. The rest pose alone could not supply this answer.
:::
:::
