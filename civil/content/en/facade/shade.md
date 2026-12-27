A library has a sunny window, a horizontal shelf above it and a row of readers asking when the bright patch will disappear. A section through the shelf is a good place to begin. With one stroke of a pencil we can locate the boundary between direct sunlight and shade on the glass.

Suppose the sun is directly in front of the wall in plan. Its rays travel in our vertical drawing plane. The shelf is opaque, thin and long enough to ignore its side edges. Give the glass a height of 2 m and leave a vertical gap above the window head. For a different orientation we would need to project the sun direction into the section.

## Draw the limiting ray

:::definition Sun altitude
The **sun altitude** $\alpha$ is the angle of the sun above the horizon. A horizontal line through the outer edge of the shelf is a convenient reference. High sun produces a steeper downward ray towards the wall.
:::

:::definition Projection and gap
The **projection** $D$ is the horizontal distance from the glass to the outer edge. The **gap** $g$ is measured vertically from the head up to the shelf. Both dimensions are in metres.
:::

:::theorem The part of the shadow on the glass
For glass height $H$ and the geometry above, the shaded height $s$ equals the fall of the edge ray less the gap, limited to the interval from zero to $H$.
:::

:::proof
In the right triangle at the shelf, fall divided by projection equals $\tan\alpha$. The first $g$ metres of fall are above the glass. A negative remainder leaves the window fully exposed. A remainder above $H$ puts even the sill in shade.
:::

$$
s=\min\!\big(H,\max(0,D\tan\alpha-g)\big)
$$

:::example A pencil construction
The sun is at 45°, the shelf projects 1 m and the gap is 0.2 m. Locate the edge of the shadow.
:::solution
At 45° the horizontal and vertical legs are equal. The ray falls 1 m. Subtract 0.2 m to get 0.8 m below the head. The lower 1.2 m receives direct sun.
:::
:::

:::widget shade
angle: 45
depth: 1
gap: 0.2
caption: Begin with the pencil construction. Locate the red intersection and the blue strip. Lower the sun to 10°, then raise it to 70°. At each setting read the fall first, then the shaded share.
:::

## Two limits and a design question

:::example Just above the horizon
Does a 1 m shelf shade any glass at 10° if the gap is 0.2 m?
:::solution
The ray falls about 0.176 m. The entire shadow ends above the glass. Report zero shaded height even though there is shade on the wall.
:::
:::

:::example High sun
At 70° what fraction of the same glass is shaded?
:::solution
The ray falls about 2.75 m. After subtracting 0.2 m, the remaining 2.55 m exceeds the 2 m window. Limit the result to 2 m, so the share is 100%.
:::
:::

:::quiz
A ray reaches the wall exactly at the window head. What height of glass is shaded?
- [x] Zero
- [ ] The full gap
- [ ] Half the window
:::solution
The fall has just used up the gap. A boundary line covers no area.
:::
:::

:::example Work backwards from a target
In the drawing, what projection shades exactly half the glass at 45° with the original gap?
:::solution
The fall needs to cover the gap plus 1 m, giving 1.2 m. Divide by $\tan45^\circ=1$ to obtain a projection of 1.2 m. Check the result with the slider.
:::
:::

:::warning A shaded window can still be bright
The model tracks a direct ray at one instant. Light from the rest of the sky and reflections from nearby surfaces can still enter. A reading desk also has position and height. Continue the section in [[facade/sky]].
:::

:::history
At the [Unité d’Habitation in Marseille](https://www.fondationlecorbusier.fr/en/work-architecture/achievements-unite-dhabitation-marseille-france-1945-1952/), completed in 1952, loggias give the façade depth. In a photograph, pick out the horizontal and vertical edges that a single section would treat differently.
:::

:::summary
- Check that the sun direction lies in the section.
- Use the outer edge to draw the limiting ray.
- Subtract the gap before clipping to the window.
- Direct shade describes only one component of daylight.
:::

## Exercises

:::exercise Equal legs {level=1 check="1.5"}
At 45° a shelf projects 1.5 m. Find the fall to the wall in metres.
:::solution
Since the tangent is one, the fall is 1.5 m.
:::
:::

:::exercise Leave a gap {level=1 check="1.1"}
A fall of 1.5 m includes a gap of 0.4 m. Give shaded height on 2 m glass in metres.
:::solution
Subtract $1.5-0.4=1.1$ m. This is inside the glass.
:::
:::

:::exercise A percentage {level=1 check="40"}
What percentage of a 2 m window does a 0.8 m shaded strip cover?
:::solution
The ratio $0.8/2=0.4$ gives 40%.
:::
:::

:::exercise Short shadow {level=2 check="0"}
The fall is 0.35 m and the gap is 0.5 m. Give shaded height in metres.
:::solution
The ray meets the wall above the head, so the glass has zero shade.
:::
:::

:::exercise A wide pane {level=2 check="4"}
A uniform 1 m strip shades the top of a 4 m wide pane. What area is shaded in m²?
:::solution
Ignoring end effects, multiply width by strip height to obtain 4 m².
:::
:::

:::exercise First touch {level=2}
Find the altitude at which shade first reaches the head with a 1 m projection and 0.2 m gap.
:::solution
Set $D\tan\alpha=g$. The angle is $\arctan(0.2)\approx11.31^\circ$. A positive covered area requires a slightly higher sun.
:::
:::

:::exercise Reach the sill {level=3}
Find the minimum altitude for complete shade on the original 2 m window with projection 1 m and gap 0.2 m.
:::hint
Add the gap to the full window height.
:::
:::solution
The fall must reach $2+0.2=2.2$ m. Thus $\alpha=\arctan(2.2)\approx65.56^\circ$ at the threshold. The 65° setting falls short and 70° is sufficient.
:::
:::

:::exercise A side view {level=3}
Suppose the shelf ends flush with the window sides and sunlight arrives obliquely in plan. Why could the centre section mislead?
:::hint
Trace a ray near a side jamb.
:::
:::solution
The direction projected onto the section changes. Rays can also pass around one side of the shelf. Draw the edge rays in plan and section or trace them in three dimensions to find the actual shaded area.
:::
:::
