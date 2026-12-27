Two routes from the street reach the same entrance. One runs straight for 20 m on the plan. The other passes a tree and covers 40 m. The entrance is 2 m above the street. Are we entitled to call the second route half as steep?

The answer depends on whether you mean the whole journey or the steepest few metres. First keep a record of height and horizontal distance. Then ask how much information survives when you replace a profile with a single percentage.

## Choose an origin for height

:::definition Datum and spot level
A **datum** is the reference surface for heights. A **spot level** records the elevation of a particular point relative to that surface. Subtract levels on the same datum to find the rise.
:::

:::example Two zero marks
The street level is 103.25 m and the entrance level is 105.25 m. A local drawing sets the entrance at zero. Where is the street on that drawing?
:::solution
Subtract 105.25 from each level. The street reads $-2.00$ m and the entrance reads zero. Walking to the entrance still gains 2 m.
:::
:::

:::definition Signed grade
For a positive horizontal run $L$ along a route, the **grade** from A to B is $g=(z_B-z_A)/L$. Its percentage is $100g$. Reversing direction changes the sign.
:::

:::example Gradient and length
Find the grade and straight sloping length of the first route if its slope is uniform.
:::solution
The grade is $2/20=0.1$, or 10%. Its sloping length is the hypotenuse $\sqrt{20^2+2^2}\approx20.100$ m. Using that as the run would give a slightly different ratio.
:::
:::

## Read contours as samples

:::definition Contour interval
A **contour** joins points of equal elevation. The **contour interval** is the vertical step from one successive contour to the next. Plan spacing is a separate, horizontal distance.
:::

:::theorem Spacing along a uniform slope
Along a straight line of constant nonzero grade, successive contours separated vertically by $c$ are spaced $c/\lvert g\rvert$ apart in plan.
:::

:::proof
Over horizontal distance $s$, the magnitude of the elevation change is $\lvert g\rvert s$. Set this equal to one contour interval and divide by the grade magnitude.
:::

:::widget grade
rise: 2
run: 20
caption: Leave the rise at 2 m and double the run. Read the 0.5 m contours in plan, then reverse the rise. The profile exaggerates vertical distances fivefold.
:::

:::example Turn across the slope
A path crosses the same two contours over 10 m while a perpendicular route takes just 5 m. The interval is 0.5 m. Compare the grades.
:::solution
The first gains $0.5/10=5\%$ and the second gains $0.5/5=10\%$, taking both uphill. The ground has not changed. The direction of travel has.
:::
:::

:::quiz
A straight path follows one contour exactly. What is its grade?
- [ ] It equals the contour interval.
- [ ] It is infinite.
- [x] It is zero.
:::solution
Both endpoints have the same level and the run is positive. The rule for dividing by grade excludes this case.
:::
:::

## Restore the detail

:::example The detour near the tree
The 40 m route is level for 30 m and gains 2 m over its final 10 m. Compare its steepest grade with the direct route.
:::solution
Its average is $2/40=5\%$ but its last segment is $2/10=20\%$, twice the grade of the uniform direct route. Record a level at the bend to reveal the difference.
:::
:::

:::warning Exaggerated height
A profile drawn at different horizontal and vertical scales can look alarming. Divide the apparent rise-to-run ratio by the vertical exaggeration before reading a physical grade.
:::

:::history
In 1947 the US Geological Survey began a [systematic 1 to 24,000 mapping programme](https://www.usgs.gov/faqs/when-was-124000-scale-topographic-map-series-united-states-and-its-territories-completed). Its contours describe terrain at a scale very different from the entrance survey here.
:::

In [[drawing/section]] the same idea of a vertical cut moves from the ground into a building.

:::summary
- Record the datum together with each level.
- Use horizontal run in the grade ratio.
- Contour spacing depends on direction.
- Mean grade can hide a steep segment.
:::

## Exercises

:::exercise A gentle rise {level=1 check="4"}
A path gains 0.6 m over 15 horizontal metres. Give the percentage grade.
:::solution
Compute $100(0.6/15)=4$.
:::
:::

:::exercise Walk downhill {level=1 check="-3"}
From 22.4 m to 21.8 m over a 20 m run, give the signed percentage.
:::solution
The rise is $-0.6$ m, giving $100(-0.6)/20=-3$.
:::
:::

:::exercise Contour spacing {level=1 check="25"}
A uniform path rises at 4%. How many horizontal metres separate consecutive 1 m contours?
:::solution
Each horizontal metre raises the path by 0.04 m. Divide $1/0.04=25$.
:::
:::

:::exercise Distance on the face {level=2 check="13"}
A straight slope rises 5 m in a 12 m run. Find its length in metres.
:::solution
Pythagoras gives $\sqrt{12^2+5^2}=13$ m.
:::
:::

:::exercise Mixed grades {level=2 check="7"}
An uphill route runs 30 m at 5% then 20 m at 10%. Find the overall percentage grade.
:::solution
The rises sum to $1.5+2=3.5$ m. Divide by 50 m and multiply by 100 to get 7%.
:::
:::

:::exercise Vertical exaggeration {level=2 check="6"}
A section appears to rise 30% with a vertical exaggeration of five. Give the physical grade in percent.
:::solution
Only the rise is multiplied by five. Reverse that multiplication to get $30/5=6$.
:::
:::

:::exercise A hidden crest {level=3}
Two surveyed endpoints have equal heights. Can a 20 m route between them contain a 12% slope? Give a profile.
:::hint
Try equal runs in opposite directions of slope.
:::
:::solution
Yes. Rise 1.2 m in the first 10 horizontal metres, then descend 1.2 m in the next 10. The signed grades cancel when averaged over these equal lengths.
:::
:::

:::exercise What a map cannot resolve {level=3}
Between contours 16 and 17 m, a path never crosses either line again. Must the climb be uniform? Explain with two possible midpoint levels.
:::hint
A contour gives a height only where it is crossed.
:::
:::solution
A straight profile passes 16.5 m halfway. A steeper first half could pass 16.8 m and then flatten. Both can stay entirely between the contour levels until the endpoints.
:::
:::
