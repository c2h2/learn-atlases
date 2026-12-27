Two transparent stones fit the same circular outline when viewed from above. Their diameters are both 6.5 mm. One has a deep pavilion and the other a shallow one. A catalogue assistant copies the same mass onto both record cards. Even if the material is identical, what has been overlooked?

Reconstruct a volume from a side profile. Replace the many flat facets of a real cut with two smooth surfaces of revolution. A truncated cone forms the upper part and a pointed cone forms the lower. The circular junction is the widest part of the model. This geometry permits an exact result for the invented shape and a useful discussion of its limits.

## Dimensions before mass

:::definition Crown, girdle and pavilion
The **crown** rises above the girdle to the table. The **girdle** runs around the widest part. The **pavilion** extends below it. The lab gives the girdle zero thickness and takes the lowest point to be sharp. Actual girdle thickness and a bottom facet can change volume.
:::

:::definition Metric carat
One metric **carat**, written ct, is a mass of 200 milligrams or 0.2 grams. A stone of one carat can have different dimensions depending on density, outline and proportions. The millimetre measurement and the carat entry answer separate questions.
:::

Let $D$ be the girdle diameter and $R=D/2$. The model table diameter is $0.55D$ and its radius is $r=0.55R$. The crown has height $H=0.15D$. If the total depth as a fraction of diameter is $u$, then the pavilion height is $h=(u-0.15)D$. All lengths are in millimetres.

:::theorem Combine a frustum and a cone
The model volume is $V=\pi[H(R^2+Rr+r^2)+hR^2]/3$. Multiplying cubic millimetres by density expressed in grams per cubic centimetre gives the numerical mass in milligrams.
:::

:::proof
Extend the sloping crown to an imaginary point. Similar triangles give the large cone height $HR/(R-r)$ and the removed tip height $Hr/(R-r)$. Subtract their volumes and factor $R^3-r^3$ to obtain the frustum term. Add the pavilion cone. A cubic centimetre contains a thousand cubic millimetres and a gram contains a thousand milligrams, so the conversion factors cancel.
:::

:::example The 6.5 mm model
At 60% total depth, find table diameter, crown height, pavilion height and total depth.
:::solution
The table spans 3.575 mm. The crown rises 0.975 mm and the pavilion descends 2.925 mm. Together the heights give 3.900 mm. A common mistake is to use 60% of diameter for the pavilion alone.
:::
:::

:::widget carat
title: Depth, diameter and carat mass
width: 6.5
depth: 60
density: 3.52
caption: Read the side profile and imagine revolving it about the dashed vertical axis. Hold diameter and density fixed. Change total depth from 60% to 70%, then restore 60% and vary density. Identify which change affects the outline, which affects only mass and which dimensions remain fixed in both trials.
:::

## Volume, density and rounding

:::example From shape to carats
Find the model mass at the default dimensions and density 3.52 grams per cubic centimetre.
:::solution
Using $R=3.25$ mm and $r=1.7875$ mm, the crown volume is about 19.98 cubic millimetres and the pavilion volume about 32.35. Multiply the unrounded sum by 3.52 to get about 184.21 mg. Divide by 200 to obtain 0.921 ct to three decimals.
:::
:::

:::example A deeper pavilion
Keep the diameter at 6.5 mm and increase the total depth to 70%. How much additional material does the model contain?
:::solution
Pavilion height increases by 0.65 mm. The extra cone volume is $\pi R^2(0.65)/3$, about 7.19 cubic millimetres. At the original density the mass increases to about 1.048 ct. The face-up diameter has stayed fixed.
:::
:::

:::quiz
Which change doubles mass while preserving every length in the model, if such a material is available?
- [ ] Double the table diameter
- [x] Double the density
- [ ] Double all lengths
:::solution
Mass is proportional to density at fixed volume. Scaling every length changes volume cubically.
:::
:::

The side view also explains why a single depth measurement cannot recover volume. Two stones with equal total depth and diameter might assign different amounts of that depth to the crown. A different table width and crown angle would change the frustum term even if the total height stayed fixed.

:::example An equal-volume pair
At the default shape replace the model density of 3.52 with 2.65. Compare the carat entries.
:::solution
The volume stays about 52.33 cubic millimetres. The new mass is about 138.68 mg, or 0.693 ct. Its ratio to the first mass is exactly the density ratio before rounding.
:::
:::

:::warning A geometric exercise
The drawing lacks the actual facet arrangement, girdle variation, cavities and inclusions of a specimen. A real stone's mass requires a reliable measurement. No price, cut grade, identity or assessment of workmanship follows from these three sliders.
:::

:::history A unit and a design
GIA traces the [international metric carat agreement to 1907](https://www.gia.edu/cullinan-diamond-reading-list) and discusses [Tolkowsky's 1919 analysis](https://www.gia.edu/gems-gemology/spring-2014-gemnews-geo-literary-society-meeting). The lab uses its own simplified proportions for a volume calculation.
:::

:::summary
- Convert percentages into lengths first.
- Add the crown and pavilion volumes.
- Convert milligrams to carats by dividing by 200.
- Keep shape assumptions with the result.
:::

## Exercises

:::exercise Two carats {level=1 check="400"}
How many milligrams are in two metric carats?
:::solution
Two times 200 gives 400 mg.
:::
:::

:::exercise A radius {level=1 check="4"}
An 8 mm model diameter gives what radius in mm?
:::solution
Half the diameter is 4 mm.
:::
:::

:::exercise The widest part {level=1}
Which part separates the crown and pavilion?
:::solution
The girdle is their junction and has zero thickness in this idealisation.
:::
:::

:::exercise A table width {level=2 check="4.4"}
For an 8 mm diameter, find table width in mm.
:::solution
Multiply eight by 0.55 to obtain 4.4 mm.
:::
:::

:::exercise Total and partial depths {level=2}
At diameter 8 mm and total depth 75%, find the two heights.
:::solution
Total depth is 6 mm. The crown occupies 1.2 mm and the remaining 4.8 mm belongs to the pavilion.
:::
:::

:::exercise A doubled diameter {level=2}
At fixed density and depth percentage compare the masses for diameters 5 and 10 mm.
:::solution
Every length doubles. The volume and mass grow eightfold. The small discrepancy from dividing displayed masses comes from rounding.
:::
:::

:::exercise Inverse scaling {level=3}
To double mass while preserving proportions and density, by what factor should all lengths change?
:::hint
Volume contains three powers of length.
:::
:::solution
Solve $k^3=2$ to give $k=\sqrt[3]{2}\approx1.260$. Lengths increase by about 26%, short of doubling.
:::
:::

:::exercise Check a record {level=3}
A model report lists volume 60 cubic millimetres, density 4 grams per cubic centimetre and mass 1.5 ct. Which entry would the volume and density predict?
:::hint
Convert both masses to milligrams before comparing.
:::
:::solution
The product is 240 mg, or 1.2 ct. The reported 1.5 ct would require 300 mg. Recheck dimensions, density, units and any independent weighing.
:::
:::
