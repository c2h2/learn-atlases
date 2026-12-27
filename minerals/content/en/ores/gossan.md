A cross-section drawn decades ago marks a sulphide lens between depths of 20 and 80 metres beneath a ridge. An oxidation boundary cuts across the lens at a depth of 45 metres. Later erosion removes the upper 15 metres of the ridge. An archivist labels a record at the old depth of 35 metres “35 metres below the present surface”. Something has moved, but it was the surface.

The task is to restore the depth reference and estimate what remains of a weathered cap. The section is deliberately simple. First a flat oxidation boundary develops at a specified depth below the old surface. Then an independent cut removes some material. All other features stay in their old coordinates. That order will matter when erosion becomes deep.

## What can survive weathering?

:::definition Gossan
A **gossan** is an iron-rich weathered product associated with oxidation of a sulphide-bearing body. Iron oxides and oxyhydroxides such as goethite can form brown, red or yellow accumulations. Some textures retain cavities or partitions recording the shapes and positions of earlier minerals.
:::

:::definition Oxidation front
An **oxidation front** separates comparatively oxidised material from less oxidised material. A field boundary can be irregular, gradational or displaced along fractures. Here a horizontal dashed line represents a sharp boundary across the whole lens before erosion. It defines which parts changed in the model.
:::

In a weathering environment, oxidation of sulphides can generate acidity. Some dissolved constituents move away while others form secondary minerals. The detailed sequence varies with fluid pathways, composition and local conditions. A rusty colour may also form from iron-bearing minerals outside a sulphide deposit. A gossan interpretation therefore needs both texture and geological context.

:::theorem Intersect three depth intervals
On the central line, let $E$ be erosion and $F$ the former oxidation depth in metres. The surviving oxidised lens thickness is $\max(0,\min(F,80)-\max(E,20))$.
:::

:::proof
The lens starts at 20, and anything shallower than $E$ has been removed. The first surviving lens material must therefore begin at the greater of these depths. Oxidation extends only as far as the shallower of the front and the lens base. Subtract top from bottom and replace a negative interval by zero.
:::

:::example Correct the archive label
For the opening section, where is the 35 m record relative to the present surface? What material does it represent?
:::solution
Subtract the removed 15 m. The record is now 20 m below the surface. Its old coordinate of 35 falls between 20 and 45, inside the oxidised part of the lens. Preserve the original coordinate alongside the corrected present depth.
:::
:::

:::widget gossan
title: Read an iron cap in section
front: 45
erosion: 15
depth: 35
caption: Keep the front at 45 m and the marker at 35 m. Raise erosion from 15 to 30, then 35 and 40 m. Watch the first part of the cap disappear. Move the marker down to 60 m before increasing erosion to 50 m. The dashed line vanishes once its former position has been removed.
:::

## Which thickness is being measured?

:::example A cap under cover
In the initial display, how thick are the overlying host, the iron cap and the underlying sulphide interval along the central line?
:::solution
The new surface is at old depth 15. The lens begins at 20, leaving 5 m of host above it. The cap occupies 20 to 45, or 25 m. The sulphides occupy 45 to 80, or 35 m. The three intervals add to 65 m down to the lens base from the new surface.
:::
:::

:::example A vanished cap
Keep the former front at 45 m and remove 50 m. Does a lack of preserved cap prove that no oxidation occurred?
:::solution
The entire oxidised interval lies above the new surface. It has been removed, together with the upper 5 m of the former sulphide interval. The remaining lens is 30 m thick on the central line. Its missing cap tells us about preservation as well as alteration.
:::
:::

:::quiz
The marker lies at old depth 10 m and erosion is 15 m. Which present-depth entry is appropriate?
- [ ] Five metres below the surface
- [x] Removed, with the old coordinate retained
- [ ] Twenty-five metres below the surface
:::solution
The old point lies above the new surface. It has no corresponding sample at a present depth in the surviving section.
:::
:::

:::example A deep front
Place the front at 90 m and erosion at 30 m. Why does the iron cap measure 50 m rather than 60 m?
:::solution
The surviving lens begins at 30 m and ends at 80 m. The front lies 10 m below its base. Those extra ten metres are host rock. All 50 m of surviving lens are counted as oxidised under the model.
:::
:::

:::warning A schematic section has limited reach
The readouts apply to the centre line only. The tapering lens is thinner towards its edges. The model omits continued weathering after erosion, changing groundwater conditions and transport of metals. No real-site access, environmental assessment or resource estimate follows from this virtual activity.
:::

:::history Comparing a model with a survey
The [2012 USGS study of volcanogenic massive sulphides](https://pubs.usgs.gov/sir/2010/5070/c/) includes a [chapter on supergene changes](https://pubs.usgs.gov/sir/2010/5070/c/Chapter12SIR10-5070-C-3.pdf). Its mineral associations offer a richer picture of near-surface alteration than the two coloured regions in the lab.
:::

:::summary
- Preserve the old depth reference.
- Intersect the weathered interval with the surviving lens.
- Report the position of the measuring line.
- Consider erosion before interpreting a missing cap.
:::

## Exercises

:::exercise Original thickness {level=1 check="60"}
How thick in metres was the lens on the centre line before erosion?
:::solution
The base is at 80 and the top at 20. Their difference is 60 m.
:::
:::

:::exercise A corrected depth {level=1 check="25"}
A record originally at 40 m survives 15 m of erosion. Find its present depth in metres.
:::solution
Subtract $40-15=25$ m.
:::
:::

:::exercise Above the lens {level=1}
At zero erosion, what lies on the central line at depth 10 m?
:::solution
The lens begins at 20 m. The shallower point lies in host rock.
:::
:::

:::exercise A reduced cap {level=2 check="15"}
At front 45 m and erosion 30 m, find the cap thickness in metres.
:::solution
Its limits are 30 and 45 m. The thickness is 15 m.
:::
:::

:::exercise A shallow front {level=2 check="55"}
At front 25 m and erosion 10 m, how many metres of sulphide lens remain unoxidised?
:::solution
The unoxidised interval extends from 25 to 80 m, giving 55 m.
:::
:::

:::exercise A missing front {level=2}
Why is the dashed front absent at erosion 50 m and front 40 m?
:::solution
The cut removed all material above the former 50 m depth, including the old boundary. The lab assumes no later oxidation.
:::
:::

:::exercise Infer two possible fronts {level=3}
A preserved cap is 20 m thick. Give two distinct front and erosion settings that produce this thickness.
:::hint
Try one cut above the lens and one inside it.
:::
:::solution
Front 40 m with erosion 10 m leaves the interval 20 to 40. Front 60 m with erosion 40 m leaves 40 to 60. The same thickness can therefore conceal different histories.
:::
:::

:::exercise An unrealistically large sum {level=3}
A log assigns 40 m of iron cap and 30 m of sulphides to the same vertical line of this lens. Could the model reproduce it?
:::hint
Find the largest possible total surviving thickness.
:::
:::solution
The two intervals total 70 m. The lens is at most 60 m thick on any vertical line even before erosion. Review the coordinates or the single-lens assumption.
:::
:::
