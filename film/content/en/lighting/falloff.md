Build a rehearsal set with a brass cart in front of a painted wall. One compact lamp makes the latch sparkle but also reveals the seams in the paint. A dimmer darkens both. Move the lamp closer to the cart and turn it down until the latch returns to its first reading. The wall now receives a different share of the light. Work out how large a change is possible before spending time on the finish of the wall.

## Two positions in the same beam {#section-1}

::: definition Luminous intensity {#falloff-1}
The **luminous intensity** $I$ describes the luminous flux sent per unit solid angle in a specified direction. Its unit is the candela. The experiment uses an imaginary point source with intensity 400 cd along the central ray. A lamp can have different intensities around that direction.
:::

::: definition Illuminance {#falloff-2}
The **illuminance** $E$ measures luminous flux incident per unit area, in lux. One lux is one lumen per square metre. Picture a small flat meter facing the lamp. Take the readings at the near mark and wall mark separately, so the first measurement does not block the beam for the second.
:::

::: theorem Inverse-square comparison {#falloff-3}
For a point source and a small perpendicular surface at distance $r$ metres, $E=I/r^2$. For near distance $r$ and wall gap $g$, the ratio of near to far illuminance is $R=((r+g)/r)^2$.
:::

::: proof
Trace a small cone of rays outwards from the source. At twice the distance both dimensions of its footprint double, so the same flux spreads over four times the area. More precisely a patch of area $A$ facing the source spans approximately $A/r^2$ steradians. Multiply by $I$ and divide by $A$ to obtain the local illuminance. Divide the two illuminances to cancel the common intensity.
:::

::: example A baseline reading {#ex-falloff-1}
Place the cart at 2 m and the wall another 2 m behind. Find both readings and their difference in stops.
::: solution
The cart receives $400/2^2=100$ lx and the wall $400/4^2=25$ lx. Their ratio is four. Since $2^2=4$, the wall receives two stops less light.
:::
:::

::: widget falloff
near: 2
gap: 2
caption: Keep the wall gap at 2 m. Compare near distances of 1, 2 and 4 m. Predict whether the absolute wall reading and the cart-to-wall ratio rise together or move in opposite directions. Finish with zero gap to check the one-to-one limit.
:::

## Keep one surface at its mark {#section-2}

::: example A nearer, weaker source {#ex-falloff-2}
Bring the source from 2 m to 1 m while keeping the gap at 2 m. What new intensity preserves 100 lx at the cart?
::: solution
The required intensity is $Er^2=100$ cd. The wall is now 3 m away, so its reading is $100/9\approx11.1$ lx. That is less than half its original 25 lx. This second adjustment is a pencil calculation because the lab holds intensity fixed.
:::
:::

::: example A flatter rehearsal space {#ex-falloff-3}
Keep the cart at 100 lx and the wall gap at 2 m. Find the source distance for a near-to-far ratio of 2.25.
::: solution
Take the positive square root to get $1+2/r=1.5$. Thus $r=4$ m. The required intensity rises to 1600 cd. A more distant source gives a smaller relative change across the set at the cost of greater output.
:::
:::

::: example An unexpected wall reading {#ex-falloff-4}
The baseline setup measures 110 lx near and 35 lx far. Can an equal ambient contribution explain both readings?
::: solution
Subtract the predicted 100 and 25 lx respectively. Each residual is 10 lx. A uniform ambient term is consistent with the measurements. Switch off the test source and take both readings again to test that explanation independently.
:::
:::

## Walk the action through the light {#section-3}

::: application Map a moving mark
Mark three positions along a practice route. At each position record source distance, incident reading and the brightest visible part of the brass. Repeat with the same camera settings and a more distant source adjusted to match the middle reading. Compare the range of incident readings and the path of the reflected highlight. They can change independently as the cart turns.
:::

::: warning Check the point approximation
A broad nearby panel subtends many directions. A wall seen at a grazing angle intercepts less light per unit area. A shiny surface may show the lamp itself. In those cases a spot reading of the image and an incident meter answer different questions. Keep the beam setting, surface angle and surrounding bounce in the lighting notes.
:::

::: history Focusing an LED fixture (2010)
ARRI showed prototypes of a focusable LED Fresnel at the IBC exhibition. The ability to change the beam spread is a separate control from moving the stand closer. See [A century of camera and lighting practice](https://www.arri.com/en/company/the-arri-philosophy/history/the-history-of-arri-in-a-century-of-cinema).
:::

::: quiz
Which change reduces the near-to-far ratio at a fixed positive gap?

- [ ] Halve intensity
- [ ] Move the source closer
- [x] Move the source farther away
::: solution
The factor $1+g/r$ approaches one as $r$ increases. A common intensity change cancels from the ratio.
:::
:::

In [[lighting/soft]] let the source have measurable width and inspect a shadow edge.

::: summary
- Measure each distance from the source.
- Use ratios to separate placement from output.
- Check ambient light and reflections with independent tests.
:::

## Exercises {#exercises}

::: exercise {#try-falloff-1 level=1 check="1600"}
A 400 cd point source faces a perpendicular card 0.5 m away. Find illuminance in lux.
::: solution
Divide by $0.5^2=0.25$ to obtain 1600 lx.
:::
:::

::: exercise {#try-falloff-2 level=1 check="9"}
Compare perpendicular marks at 1 and 3 m from the same point source. Find the near-to-far ratio.
::: solution
The ratio is $(3/1)^2=9$.
:::
:::

::: exercise {#try-falloff-3 level=1 check="2"}
Express a fourfold falloff as a positive number of stops.
::: solution
The loss is $\log_2 4=2$ stops.
:::
:::

::: exercise {#try-falloff-4 level=2}
Find the intensity needed for 80 lx at 3 m on axis.
::: solution
Rearrange to $I=Er^2=80(9)=720$ cd.
:::
:::

::: exercise {#try-falloff-5 level=2}
The first mark reads 200 lx at 2 m. Predict the reading at 5 m with unchanged beam and normal direction.
::: solution
Multiply by $(2/5)^2$ to get 32 lx. This calculation assumes negligible ambient light.
:::
:::

::: exercise {#try-falloff-6 level=2}
A flat patch tilts 60 degrees away from normal incidence under 100 lx at the original angle. Estimate the new reading.
::: solution
Its projected area factor is $\cos60^\circ=0.5$. The direct component falls to 50 lx for the same distance.
:::
:::

::: exercise {#try-falloff-7 level=3}
Find the minimum near distance that keeps a 1 m wall gap within one stop of falloff under the point model.
::: hint
Solve the inequality using the positive square root.
:::
::: solution
Require $(1+1/r)^2\leq2$. Thus $r\geq1/(\sqrt2-1)=1+\sqrt2\approx2.414$ m. Round up to a feasible mark.
:::
:::

::: exercise {#try-falloff-8 level=3}
At 1 and 2 m, readings are 130 and 40 lx. Infer source intensity and uniform ambient light if both assumptions hold.
::: hint
Subtract to cancel the ambient term.
:::
::: solution
Write $I+A=130$ and $I/4+A=40$. Their difference gives $3I/4=90$, hence $I=120$ cd and $A=10$ lx. A third distance tests the fitted model.
:::
:::
