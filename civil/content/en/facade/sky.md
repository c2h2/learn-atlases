Two people share the library. One sits beside the window and sees clouds over the roofs. The other sits at a table near the bookshelves and sees almost entirely brick. Their window is the same size. Draw the two eyes on a section to explain why their views differ.

Remove the shelf from [[facade/shade]] to isolate the effect of an opposite building. Place the observation point 1 m above a common horizontal ground line, level with the sill. The top of the opening is 3 m above ground. Assume a thin wall, clear glass and an uninterrupted roofline across the street.

## Two rays from one point

:::definition Angle of elevation
An **angle of elevation** is measured upward from the horizontal through the observer. For a point with positive rise $a$ above the eye and horizontal distance $b$, the angle is $\arctan(a/b)$. Use degrees for comparisons with the figure.
:::

:::definition Visible sky angle
Here the **visible sky angle** is the vertical angle occupied by unobstructed sky through the opening in one chosen section. It may be zero. A three-dimensional sky view also depends on how far the opening extends sideways.
:::

:::theorem Compare elevations from a common origin
Let $d$ be the distance from the observer to the window, $w$ the street width and $H$ the opposite roof height in metres. For $H>1$ the sky angle is the positive part of the head angle minus the roof angle.
:::

:::proof
The highest ray passing through the opening rises $3-1=2$ m over $d$. A ray just clearing the roof rises $H-1$ over $d+w$. Only directions between those rays see sky. If the roof ray reaches the head or passes above it the available interval has zero width.
:::

$$
\theta=\max\left(0,\arctan\frac{2}{d}-\arctan\frac{H-1}{d+w}\right)
$$

:::example Check the head
From a point 3 m back, what is the elevation of the window head?
:::solution
The rise is 2 m, giving a slope of $2/3$. Its inverse tangent gives about 33.69°. The ground level height of 3 m would overstate the rise.
:::
:::

:::widget sky
distance: 3
height: 5
street: 9
caption: Set distance to 3 m, neighbour height to 5 m and street width to 9 m. Compare the solid line through the head with the dashed roof line. Slide the observation point back to 6 m and watch the wedge narrow.
:::

## Test a change on the street

:::example Find the lower boundary
What sky angle remains in the initial setting?
:::solution
The roof stands 4 m above the eye, at a distance of $3+9=12$ m. Its elevation is $\arctan(4/12)\approx18.43^\circ$. Subtract from 33.69° to obtain about 15.26°.
:::
:::

:::example Move the chair
Why does moving back reduce the sky angle even though the roof angle also decreases?
:::solution
At 6 m, the head angle falls to 18.43° and the roof angle to 14.93°. The nearer edge has lost much more angular height. The remaining gap is only 3.50°.
:::
:::

:::quiz
Which length belongs in the denominator of the roof slope?
- [ ] Street width alone
- [x] Distance to the window plus street width
- [ ] Roof height above ground
:::solution
The line begins at the observation point, which is inside the room.
:::
:::

:::example Where the wedge closes
At the original 3 m distance and 9 m street, how high must the roof be to close the angle?
:::solution
Set the slopes equal. Then $(H-1)/12=2/3$, giving $H=9$ m. Increase the roof above this and the indicated sky angle stays at zero.
:::
:::

:::warning An angle cannot give illuminance
A narrow bright patch and a wide dim patch may illuminate a surface very differently. Sky brightness, glass transmission, reflections, room geometry and the orientation of the receiving surface matter. This section alone cannot test daylight regulations.
:::

:::history
At the [Kimbell Art Museum](https://50.kimbellart.org/architecture/the-louis-i-kahn-building/), opened in 1972, reflectors beneath roof openings distribute daylight onto the vaults. A line of sight drawn only to the sky would miss much of this light path.
:::

:::summary
- Measure both heights relative to the observation point.
- Include the indoor distance in both horizontal runs.
- Subtract angles after converting the slopes.
- A closed sky angle still permits reflected light.
:::

## Exercises

:::exercise Head rise {level=1 check="2"}
Eye height is 1 m and the head is at 3 m. What is their difference in metres?
:::solution
Subtract $3-1=2$ m.
:::
:::

:::exercise Full run {level=1 check="14"}
The desk is 4 m from the wall and the street is 10 m wide. Give the horizontal distance to the opposite façade in metres.
:::solution
Add $4+10=14$ m.
:::
:::

:::exercise A square triangle {level=1 check="45"}
If the rise and run are both 2 m, what is the elevation in degrees?
:::solution
Their ratio is one, whose inverse tangent is 45°.
:::
:::

:::exercise Blocked {level=2 check="0"}
Head elevation is 25° and roof elevation 28°. Give visible sky angle in degrees.
:::solution
The difference is negative, so there are zero degrees of open sky in this cut.
:::
:::

:::exercise Second chair {level=2 check="6"}
At 6 m from the window with a 9 m street, what roof height in metres just closes the view of sky?
:::solution
Set $(H-1)/15=2/6$ to get $H=6$ m.
:::
:::

:::exercise Widen the street on paper {level=2}
Keep the original desk and 5 m neighbour. What if the street widens from 9 to 12 m?
:::solution
The roof angle falls to $\arctan(4/15)\approx14.93^\circ$. The head is unchanged, so about 18.76° of sky is now visible.
:::
:::

:::exercise Farthest point {level=3}
For a 7 m neighbour and 9 m street, at what distance does the visible wedge vanish?
:::hint
Compare slopes directly at the limiting position.
:::
:::solution
Set $2/d=6/(d+9)$. Multiplying through gives $2d+18=6d$, hence $d=4.5$ m. At greater distances the roof blocks this section.
:::
:::

:::exercise A street corner {level=3}
A neighbouring building occupies only half the view in plan. Why could this section give a poor account of the desk’s sky view?
:::hint
Draw a fan of rays in plan.
:::
:::solution
A section through the building can show complete obstruction while an oblique direction passes the corner. Trace several azimuths from the same eye or measure the full angular opening in three dimensions.
:::
:::
