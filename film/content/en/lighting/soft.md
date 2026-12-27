A wheel with a crisp contact shadow can feel planted on the pier. Soften the entire shadow with one blur control and the wheel may begin to float. Try drawing the same wheel with a tight edge where it touches the boards and a broad transition under the raised axle. A single source can produce both effects. The clue is how much of that source can be seen from each point on the ground.

## Look back towards the source {#section-1}

::: definition Flag {#soft-1}
A **flag** is an opaque light blocker. In the model a large flag has a single straight edge. The glowing strip, that edge and the receiving wall are aligned in a side view. Measure the strip width $w$ perpendicular to the shadow edge in this view.
:::

::: definition Umbra and penumbra {#soft-2}
From the **umbra** none of this source is visible. From the **penumbra** only part of it is visible. Beyond the transition the entire source clears the flag. Reflected light can still reach the umbra. These names describe visibility of a particular source.
:::

::: theorem Width of the transition {#soft-3}
With source-to-flag distance $d$ and flag-to-wall gap $g$, the full penumbra width on the parallel wall is $P=wg/d$. Its width measures the entire interval between the two limiting rays.
:::

::: proof
Draw a ray from each end of the source through the same point on the flag edge. The rays cross at that point. On the source side they are separated by $w$ over a distance $d$. On the far side they separate by $P$ over $g$. The two triangles are similar, so $P/g=w/d$. This works with an off-centre edge too. Moving the edge sideways shifts the transition while preserving the spread at fixed distances.
:::

::: example A strip beside a wall {#ex-soft-1}
Use a 40 cm strip, a 200 cm throw to the flag and a 50 cm wall gap. How broad is the transition?
::: solution
The gap-to-distance ratio is $50/200=0.25$. Multiply by 40 cm to get 10 cm. For a centred strip, the two limiting rays meet the wall 5 cm on either side of the central ray.
:::
:::

::: widget soft
width: 40
distance: 200
gap: 50
caption: Save the default result with Compare. Increase source width from 40 to 80 cm and predict the new spread. Try restoring the original spread by changing only the wall gap. Then reset and vary source distance. Use the numerical width because the rays are drawn to fit the panel.
:::

## Control the softness at a particular mark {#section-2}

::: example Contact and clearance {#ex-soft-2}
Approximate two edges on a miniature as parallel flags with the same $w/d=0.2$. Their gaps above the receiving plane are 1 and 15 cm. Compare their shadows.
::: solution
The widths are 0.2 cm and 3 cm. As the gap tends to zero, the geometric penumbra tends to zero too. A renderer using the same blur radius for both edges misses this depth cue.
:::
:::

::: example Move the flag alone {#ex-soft-3}
Keep source and wall 250 cm apart. A 40 cm strip should give a 20 cm transition. Where should the flag go?
::: solution
Now $g=250-d$. Solve $20=40(250-d)/d$. The flag belongs about 166.7 cm from the source and 83.3 cm from the wall. Moving it changes both distances together.
:::
:::

::: example Translate a set measurement into pixels {#ex-soft-4}
A close view maps 80 cm of wall to 1600 pixels. How wide does a 3 cm transition appear?
::: solution
At 20 pixels per centimetre the transition spans 60 pixels. A wider shot mapping 320 cm to the same raster gives only 15 pixels. The source can stay exactly where it was between the two views.
:::
:::

## Inspect the profile as well as the width {#section-3}

::: application Build a shadow strip
Draw one row across a shadow on a neutral card. Mark where the strip first becomes visible, where half appears and where the last sliver clears the flag. In an ideal uniformly weighted line source the visible fraction changes linearly between the ends. Darken the ends of the strip or make it circular. The bounding rays can stay fixed while the brightness profile changes. Use a second sketch to show the difference.
:::

::: warning A sharpness test needs focus
A soft shadow can come from the source or from photographing the receiving surface out of focus. Place a high-contrast mark directly on the wall beside the shadow. A sharp mark and a broad shadow support the lighting explanation. If both soften, examine lens focus and motion before moving the source.
:::

::: history A rendering approximation (1977)
Franklin Crow’s [Shadow Algorithms for Computer Graphics](https://www.cs.rpi.edu/~cutler/classes/advancedgraphics/S10/papers/crow77_shadows.pdf) discusses the extra work involved in a penumbra and adopts point or distant sources for the algorithms analysed. The missing transition is a visible consequence of that choice.
:::

::: quiz
Which change doubles spread for a fixed source width and fixed flag-to-wall gap?

- [ ] Double source-to-flag distance
- [x] Halve source-to-flag distance
- [ ] Double the output of the lamp
::: solution
Spread varies inversely with the first distance. Output alone changes brightness.
:::
:::

Adjust the amount of light reaching the shadow in [[lighting/contrast]].

::: summary
- Trace the rays through a single edge.
- Measure the gap to the receiving surface.
- Distinguish transition width from brightness profile and optical blur.
:::

## Exercises {#exercises}

::: exercise {#try-soft-1 level=1 check="15"}
A 30 cm source stands 100 cm from a flag with a 50 cm wall gap. Find the full penumbra in centimetres.
::: solution
Calculate $30(50)/100=15$ cm.
:::
:::

::: exercise {#try-soft-2 level=1 check="4"}
At $w/d=0.1$, how many centimetres wide is a shadow transition for a 40 cm gap?
::: solution
Multiply $0.1(40)=4$ cm.
:::
:::

::: exercise {#try-soft-3 level=1 check="60"}
Find source width in centimetres for $d=180$ cm, $g=30$ cm and $P=10$ cm.
::: solution
Rearrange to $w=Pd/g=10(180)/30=60$ cm.
:::
:::

::: exercise {#try-soft-4 level=2}
A source moves from 100 to 200 cm from the flag while its width doubles. The gap stays fixed. What happens to the spread?
::: solution
Both numerator and denominator double. The spread stays unchanged, although illuminance may change.
:::
:::

::: exercise {#try-soft-5 level=2}
A uniform line source gives a 12 cm linear transition. How far from the dark endpoint is the 75 percent visibility point?
::: solution
Use $0.75(12)=9$ cm, assuming equal weighting along the source.
:::
:::

::: exercise {#try-soft-6 level=2}
Can dimming an evenly lit strip to half output halve the geometric width?
::: solution
The same extreme points still emit light, so the geometric width stays fixed. A display threshold can make a faint portion harder to see.
:::
:::

::: exercise {#try-soft-7 level=3}
At a fixed source-to-wall separation $L$, derive the flag distance for a desired width $P$.
::: hint
Write the gap in terms of $L$ and $d$.
:::
::: solution
Substitute $g=L-d$ into $P=wg/d$. Rearranging yields $d=wL/(P+w)$. For positive widths this lies strictly between source and wall.
:::
:::

::: exercise {#try-soft-8 level=3}
Two small bright lamps occupy the ends of a 40 cm strip with its middle dark. Compare their shadow profile with a uniform strip of equal extent.
::: hint
Count how many lamps are visible from each part of the wall.
:::
::: solution
The first visible lamp raises the light abruptly, then a plateau lasts until the other clears the edge. With equal lamps it is near half brightness. The bounding width agrees with the strip model but the smooth transition is lost.
:::
:::
