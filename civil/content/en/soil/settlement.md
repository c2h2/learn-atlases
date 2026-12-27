A thin layer below a hall can contribute as much settlement as a thicker one. The reason hides in a product. Thickness supplies the distance over which strain accumulates. The stiffness of the layer controls how much strain develops under a given stress change.

We use a one-dimensional column held against horizontal strain. The base of the column is fixed. Apply a stated increase in vertical effective stress throughout each layer and consider the final compression. The model has no clock and assumes a constant constrained modulus over the loading range.

## A stiffness for a confined layer

:::definition Constrained modulus
A layer’s **constrained modulus** $M$ is the ratio of the increment of vertical effective stress to the corresponding one-dimensional vertical strain with no lateral strain. Take compression as positive.
:::

:::definition Settlement and compression
**Compression** of a layer is the decrease in its thickness. **Settlement** at the surface is downward movement relative to a specified reference. With a fixed base, the surface moves by the combined compression of the layers below it.
:::

:::example An upper layer
A layer 2 m thick has $M=8$ MPa. The effective stress increases by 40 kPa. Find strain and compression.
:::solution
Use $8$ MPa $=8000$ kPa. Strain is $40/8000=0.005$. Multiply by 2 m to obtain 0.010 m, or 10 mm of compression.
:::
:::

:::theorem Add the layer shortenings
For layers with uniform strain in each, surface settlement is $s=\sum_i H_i\Delta\sigma'_{v,i}/M_i$ relative to the fixed base.
:::

:::proof
Number the interfaces from the bottom upwards. Each layer’s shortening equals the displacement of its top minus that of its bottom. Intermediate displacements cancel in the sum. The bottom displacement is zero, leaving the surface displacement. Substitute strain times thickness for each shortening.
:::

## Read the two-layer experiment

:::widget settlement
stress: 40
thick: 2
modulus: 8
caption: The lower layer is 3 m thick with $M=12$ MPa. Start at 40 kPa added stress. Double only the upper modulus from 8 to 16 MPa and compare the two contributions. The right column exaggerates compression tenfold.
:::

:::example Same shortening, different strain
Why does the lower layer in the original figure also shorten by 10 mm?
:::solution
Its vertical strain is $40/12000=1/300$. Multiplying by 3,000 mm gives 10 mm. The larger thickness offsets the smaller strain. Surface settlement totals 20 mm.
:::
:::

:::example Which layer matters more?
Change the upper modulus to 16 MPa, leaving the lower layer and stress unchanged. What fraction of the new settlement comes from the lower layer?
:::solution
Upper compression halves to 5 mm. The lower contribution stays at 10 mm. It therefore contributes $10/15=2/3$ of total settlement.
:::
:::

:::quiz
In the lab, doubling the added stress with both moduli fixed changes which quantity?
- [ ] The initial layer thicknesses
- [ ] The share contributed by each layer
- [x] The total compression
:::solution
Every strain doubles, so each compression doubles. The fractions stay fixed because both numerator and denominator double.
:::
:::

## A movement between columns

:::example An uneven profile
At point A the predicted settlement is 20 mm. At B, 6 m away, the upper layer is only 1 m thick with the original 8 MPa modulus. Assume the same lower layer and stress.
:::solution
At B the upper contribution is 5 mm, so the total is 15 mm. The differential settlement is 5 mm. The relative slope magnitude is $5/6000=1/1200$. This comparison uses independent columns and omits load redistribution by the building.
:::
:::

:::warning A final displacement has no date
In saturated fine soil some added total stress can initially appear as excess water pressure. The time needed for drainage depends on the flow path and soil properties. A constrained modulus alone cannot tell you when movement ends.
:::

:::history
Ralph Peck’s 1969 Rankine Lecture discussed the [observational method](https://www.issmge.org/committees/technical-committees/applications/observational-method). Meaningful observation requires predictions, a way of measuring deviations and responses considered in advance.
:::

Compare the role of the reference level in [[drawing/grade]] with the moving supports in [[members/sag]].

:::summary
- Constrained stiffness refers to zero lateral strain.
- Multiply each strain by its own thickness.
- Sum the resulting compressions.
- A settlement difference and a settlement rate answer separate questions.
:::

## Exercises

:::exercise Match the units {level=1 check="12000"}
Convert 12 MPa to kPa.
:::solution
Multiply 12 by one thousand to get 12,000 kPa.
:::
:::

:::exercise Layer compression {level=1 check="5"}
A 1 m layer shortens by 0.5%. Find compression in mm.
:::solution
Apply $0.005$ to 1,000 mm to obtain 5 mm.
:::
:::

:::exercise Three layers {level=1 check="23"}
Compressing layers shorten by 8, 4 and 11 mm. Give surface settlement in mm above a fixed base.
:::solution
The shortening adds to $8+4+11=23$ mm.
:::
:::

:::exercise Stress increment {level=2 check="15"}
A 3 m layer with $M=10$ MPa undergoes a 50 kPa effective stress increase. Give compression in mm.
:::solution
Multiply $3000(50/10000)=15$ mm.
:::
:::

:::exercise Recover modulus {level=2 check="10"}
A 2 m layer shortens 8 mm under a 40 kPa effective stress increase. Find $M$ in MPa.
:::solution
Strain is $8/2000=0.004$. Divide $40/0.004=10000$ kPa, or 10 MPa.
:::
:::

:::exercise Translation {level=2}
Two supports both move down by 12 mm. Give the differential settlement and explain what it omits.
:::solution
The difference is zero. Absolute movement relative to an external reference remains 12 mm and may matter where other systems meet the building.
:::
:::

:::exercise Equivalent stiffness {level=3}
Represent the original 2 m and 3 m layers by one 5 m layer giving the same 20 mm settlement under 40 kPa. Find its constrained modulus.
:::hint
Match total displacement before comparing moduli.
:::
:::solution
Mean strain is $20/5000=0.004$. Divide 40 kPa by that strain to obtain 10 MPa. In general the equivalent modulus is total thickness divided by $\sum H_i/M_i$ for equal stress increments.
:::
:::

:::exercise Drainage changes the answer {level=3}
A 2 m layer has $M=8$ MPa. Total stress rises by 40 kPa and initial excess pore pressure by 30 kPa. Compare the model compression at that state and after excess pressure dissipates.
:::hint
Use the stress partition in [[soil/overburden]].
:::
:::solution
Initially the effective increment is 10 kPa, giving $2000(10/8000)=2.5$ mm. The final effective increment is 40 kPa, giving 10 mm. The assumed model predicts 7.5 mm further movement.
:::
:::
