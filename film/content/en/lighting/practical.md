In shot F the new beacon briefly finds the cart. The cart's housing catches a strip of light, yet the socket that held its light core must still look empty. If the strip brightens too early or comes from the wrong side, the audience might think the cart has relit itself. Draw a plan for a light that helps the audience see without inventing a second event.

## Mark the apparent source {#section-1}

::: definition Practical light {#practical-1}
A **practical** is a luminous object visible in the scene, such as a lamp on the cart. Its appearance in the frame and its ability to illuminate the set are separate artistic controls in an animation. A visible source can motivate the placement of another light outside the frame.
:::

::: definition Motivated light {#practical-2}
A **motivated light** has a direction, timing, character and level that a viewer can attribute to a plausible source in the story. Here the direction is measured at the receiving point looking towards the source. On the plan the reference ray points up, negative angles lie to the left and positive angles to the right.
:::

::: theorem Direction and level checks {#practical-3}
Within the lab's angular range, let $v$ be the visible lamp direction and $h$ the hidden source direction. The signed shift is $\delta=h-v$ and its magnitude is $\lvert\delta\rvert$. The illustrative level ratio for brightness setting $b$ percent is $b/50$.
:::

::: proof
Rotate the plan until the visible direction reads zero. Subtracting $v$ from both angles performs this change of reference, leaving the hidden direction at $h-v$. The shortest turn has that magnitude because both settings stay between minus and plus 80 degrees. The second comparison divides the selected brightness by the nominal 50 percent reference, so equal levels give one. It is a control ratio with no photometric units.
:::

::: example Read the rehearsal plan {#ex-practical-1}
The visible lamp sits at $-45^\circ$ and its helper at $-35^\circ$. The helper level is 60 percent. What should go in the note?
::: solution
The signed shift is $-35-(-45)=+10^\circ$. The helper sits ten degrees to the right of the reference lamp direction on this plan. Its level is $60/50=1.2$ times the nominal setting. Include both numbers and the receiving point.
:::
:::

::: widget practical
seen: -45
hidden: -35
level: 60
caption: Leave the visible lamp at minus 45 degrees. Move the helper from minus 35 to minus 55 degrees. Predict which reading changes sign and which stays at ten. Match both angles, then change level from 60 to zero. Decide which evidence of direction remains in the picture when the helper contributes no light.
:::

## Look for competing cues {#section-2}

::: example Which way does the shadow point? {#ex-practical-2}
A small upright peg receives light from a source at $-30^\circ$. What plan direction should its shadow extend along on a flat deck?
::: solution
Point away from the source by adding 180 degrees. The result is $150^\circ$ in the same clockwise convention. This direction lies outside the source controls. Draw it through the peg to check the painted shadow.
:::
:::

::: example A broad source can hide a shift {#ex-practical-3}
An imaginary panel covers directions from $-60^\circ$ to $-30^\circ$ as seen from the latch. The practical lies at $-35^\circ$. Is the practical direction represented?
::: solution
Yes. The panel centre is $-45^\circ$, ten degrees away, but its angular extent includes the practical. A diffuse reflection may look plausible. A narrow specular strip can still reveal the panel's size or position.
:::
:::

::: example A late reflection {#ex-practical-4}
In an independent timing test the beam reaches a brass plate on frame 500, but the hidden light first affects it on frame 506. Measure the mismatch at 24 fps.
::: solution
The helper arrives six frames late, or $6/24=0.25$ s. Shift its cue six frames earlier for a synchronous version. Check the first visible reflection after compositing because a fade or mask can delay what the audience actually sees.
:::
:::

## Give the light a cause {#section-3}

::: application Four isolation passes
For the final shot, view the pier with ambient light alone, then the visible beacon alone, then the hidden contribution alone and finally the composite. Mark the first and last frames of the beam crossing the cart. Look at the empty socket, the rim facing the beacon and the wheel shadow. Ask a viewer which object lit the cart. If the answer is uncertain, test a shorter sweep before increasing brightness.
:::

::: warning No universal angle tolerance
The plan omits elevation, occlusion, surface shape, distance and the actual distribution of light. Matching arrows cannot tell you whether a lamp is blocked by a post or reflected in a polished panel. A bright visible lamp can motivate a weak effect on a distant object. Judge the shot in context and describe any deliberate cheat.
:::

::: history Turning a studio toward daylight (1892)
The Library of Congress dates construction of Edison’s West Orange studio to December 1892. Its opening roof and rotating base made the direction of the sun part of the studio design. See [Early motion picture productions](https://www.loc.gov/collections/edison-company-motion-pictures-and-sound-recordings/articles-and-essays/history-of-edison-motion-pictures/early-motion-picture-productions/).
:::

::: quiz
Which change preserves the signed direction error?

- [ ] Exchange the two angles
- [x] Rotate both directions by the same amount within range
- [ ] Rotate only the visible lamp
::: solution
A common rotation cancels when one angle is subtracted from the other.
:::
:::

Separate emission from reflected light in [[composite/render]] to inspect the same cue after rendering.

::: summary
- Label the receiving point and both directions.
- Compare shadow, reflection and timing.
- Use the final shot to judge the cause of the light.
:::

## Exercises {#exercises}

::: exercise {#try-practical-1 level=1 check="-15"}
The visible angle is 25 degrees and the helper is 10 degrees. Find the signed shift in degrees.
::: solution
Subtract $10-25=-15$ degrees.
:::
:::

::: exercise {#try-practical-2 level=1 check="3/2"}
At a level of 75 percent, what is the ratio to a nominal 50 percent setting?
::: solution
Divide $75/50=1.5$.
:::
:::

::: exercise {#try-practical-3 level=1 check="160"}
Find angular separation in degrees between minus 80 and plus 80 degrees.
::: solution
The shorter arc is $80-(-80)=160$ degrees.
:::
:::

::: exercise {#try-practical-4 level=2}
Find two helper directions with a 15 degree absolute error for a visible angle of $-20^\circ$.
::: solution
Add and subtract 15 degrees to get $-5^\circ$ and $-35^\circ$. Both are available in the lab.
:::
:::

::: exercise {#try-practical-5 level=2}
A helper has no angular error and a level of zero. What contribution should it make to the receiver?
::: solution
Zero. Its planned direction still exists in the diagram, but an unlit source contributes no direct light.
:::
:::

::: exercise {#try-practical-6 level=2}
A lamp fades over $[468,480)$ at 24 fps. How long is the fade, and which frame is the first beyond it?
::: solution
It spans twelve frames, or half a second. The next interval begins on frame 480.
:::
:::

::: exercise {#try-practical-7 level=3}
A plan uses full-circle bearings. Visible is 350 degrees and hidden is 5 degrees. Find the shortest signed shift.
::: hint
First compute the raw difference, then compare equivalent turns.
:::
::: solution
The raw difference is $-345^\circ$. Add one full turn to obtain $+15^\circ$. Full-circle plans need wrapping even though the lab's restricted controls do not.
:::
:::

::: exercise {#try-practical-8 level=3}
The cart looks self-lit after losing its core even though both plan angles agree. Design two independent checks.
::: hint
Separate spatial cues from temporal ones.
:::
::: solution
Inspect emission alone for a surviving bright socket or glow layer. Then compare the reflected-light cue with the beam entering and leaving the cart. Remove residual emission and retime any helper that stays active after the beam passes.
:::
:::
