A narrow beam enters the horizontal table of a transparent stone at right angles. It continues straight down and meets one of the inclined lower facets. Will it leave through that facet, or turn back inside the stone? A diagram that shows only the angle of the facet leaves part of the question unanswered.

Isolate the first encounter with that surface. In the experiment the blue region represents the gem. A dashed normal passes through the point of incidence. The unshaded region is the external optical medium, which can have an index higher than that of air. Everything that happens after this encounter lies beyond the diagram.

## A limiting direction

:::definition Pavilion facet
The **pavilion** is the lower portion of a faceted stone below the girdle. Here one pavilion facet slopes at angle $\alpha$ to the horizontal. Its normal makes the same angle with the vertical, so this particular incident ray reaches the normal at angle $\alpha$.
:::

:::definition Total internal reflection
At a smooth interface from higher to lower refractive index, light incident beyond a limiting angle undergoes **total internal reflection** in ideal transparent media. The reflected ray remains in the original material and its angle to the normal equals the incident angle.
:::

Ordinary reflection can also accompany transmission below the limiting angle. The diagram uses a dashed orange segment for this possible reflected component and a green arrow for emergence. The orange segment becomes a solid arrow in total reflection. The line widths do not measure the fractions of energy travelling along those paths.

:::theorem The critical angle
For inside index $n_1$ and outside index $n_2$ with $n_1>n_2$, the critical angle is $\theta_c=\arcsin(n_2/n_1)$. For larger angles no propagating transmitted ray exists in the ordinary geometric construction.
:::

:::proof
Snell's relation demands $\sin t=(n_1/n_2)\sin\alpha$ for the emerging angle $t$. The largest possible sine is one. Setting it equal to one makes $t=90^\circ$, a grazing direction along the surface. Increasing incidence further would require a sine greater than one.
:::

:::example The default facet
For a stone of index 1.76 surrounded by air of index one, what happens at a slope of 40°?
:::solution
The critical angle is $\arcsin(1/1.76)$, about 34.62°. Forty exceeds that limit. The reflected ray turns to the left and slightly upwards in this section. Its angle to the inward normal is 40°.
:::
:::

:::widget pavilion
title: A ray strikes the pavilion
slope: 40
gem: 1.76
medium: 1
caption: Keep the slope at 40° and increase the outside index from 1 to 1.33. Then set the inside index to 2, the outside index to 1 and test slopes of 29°, 30° and 31°. Identify the instant the green arrow runs along the facet. Compare the critical angle with the incidence readout at each step.
:::

## Change the optical surroundings

:::example The same facet, another medium
Repeat the first example with an outside index of 1.33.
:::solution
The critical angle rises to about 49.08°. The 40° ray can now emerge. Its external angle to the normal is $\arcsin(1.76\sin40^\circ/1.33)$, about 58.28°. The geometry of the stone has stayed fixed.
:::
:::

:::example Exactly at the limit
Why is the setting $n_1=2$, $n_2=1$ particularly useful for the angle slider?
:::solution
The ratio one half is exactly the sine of 30°. At 29° the outgoing angle is about 75.84°. At 30° it reaches the grazing limit of 90°. At 31° only the internal reflected ray is drawn after incidence.
:::
:::

:::quiz
Which change lowers the critical angle if the outside index remains one?
- [ ] Raise the facet slope
- [ ] Lengthen the incident ray in the sketch
- [x] Increase the inside refractive index
:::solution
Increasing the denominator reduces the index ratio. Changing incidence affects whether the threshold is exceeded, leaving the threshold itself fixed.
:::
:::

Try changing both indices while keeping their ratio constant. For example, compare 1.50 against 1.00 with 1.95 against 1.30. Both give a critical angle near 41.81°. Refraction at this isolated interface depends on the ratio, so the same incidence gives the same direction in both cases.

:::example A missing critical angle
At inside index 1.33 and outside index 1.50, the critical-angle display is blank. Explain the result at 40°.
:::solution
The ray enters a higher-index medium. The required transmitted sine stays below one for every permitted angle. At 40° the emergent angle is about 34.75°, closer to the normal than the incoming ray.
:::
:::

:::warning One encounter in a many-faceted stone
A ray reflected inside may escape through a different face, reach an inclusion or miss the observer entirely. Brightness and contrast depend on many incident directions and on the viewing environment. One successful reflection cannot establish a cut grade or an optimal pavilion angle.
:::

:::history Paths through a complete gem
Compare the [GIA explanation of virtual facet patterns](https://www.gia.edu/gia-news-research/virtual-facet-patterns-and-diamond-design). The visible pattern can divide a single physical facet into regions that sample different parts of the environment.
:::

:::summary
- Use the local facet normal.
- Compare both refractive indices.
- Distinguish the grazing limit from total reflection.
- Trace later encounters separately.
:::

## Exercises

:::exercise A simple critical angle {level=1 check="30"}
What is the critical angle in degrees for index 2 facing air?
:::solution
The inverse sine of one half is 30°.
:::
:::

:::exercise Normal to an inclined face {level=1 check="45"}
A vertical ray meets a facet sloping 45° from horizontal. Give the incidence angle in degrees.
:::solution
The facet normal is 45° from vertical, giving 45° incidence.
:::
:::

:::exercise Which side? {level=1}
In which material does the orange ray remain?
:::solution
The reflected ray remains on the incident side, inside the stone.
:::
:::

:::exercise Grazing direction {level=2 check="90"}
At critical incidence, what is the limiting emergence angle measured from the normal in degrees?
:::solution
A ray along the face is 90° from its normal.
:::
:::

:::exercise Index matching {level=2}
Set both indices to 1.50. What happens at a sloping facet?
:::solution
The transmitted angle equals incidence. The ray continues straight through the ideal matched boundary with no ordinary index contrast.
:::
:::

:::exercise Two stones {level=2}
Compare inside indices 1.50 and 1.60 at the same 40° slope against air.
:::solution
Critical angles are about 41.81° and 38.68°. The first transmits a ray and the second gives total reflection.
:::
:::

:::exercise A threshold index {level=3}
For air and 40° incidence, find the minimum inside index at the grazing limit. Which side of it gives total reflection?
:::hint
Use the maximum permitted transmitted sine.
:::
:::solution
Set $n_1\sin40^\circ=1$. The critical value is about 1.556. Larger indices require an impossible transmitted sine and give total reflection.
:::
:::

:::exercise A tilted input {level=3}
The facet slope is 40°, but an internal ray now approaches 10° closer to the normal than the vertical ray. At index 1.76 in air, does the result change?
:::hint
Recalculate the local incidence before using the index ratio.
:::
:::solution
Incidence falls to 30°, below the 34.62° critical angle, so transmission becomes possible. The slider's equality between slope and incidence assumed a vertical input.
:::
:::
