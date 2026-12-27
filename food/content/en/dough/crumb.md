A small, close-textured loaf and a large, open one weigh exactly the same. Cutting a slice reveals hundreds of holes in each. Counting holes sounds like a way to compare the two until one enormous tunnel appears across the top of the second loaf. Could a scale and a volume measurement do a better job?

## Measure the whole loaf {#section-1}

::: definition Bulk density {#crumb-1}
The **bulk density** $\rho_b$ is the mass $m$ divided by the external volume $V$, including all the gas cells inside. Here we use grams and millilitres. A millilitre is a cubic centimetre.
:::

::: example Two loaves on a bench {#ex-crumb-1}
Both loaves weigh 360 g. Their external volumes are 900 and 1,200 mL. Compare their bulk densities.
::: solution
The smaller one has $360/900=0.40$ g/mL. The larger has $360/1200=0.30$ g/mL. The latter contains three quarters as much mass per unit volume, even though the two loaves balance the scales.
:::
:::

::: definition Matrix density {#crumb-2}
Imagine collecting only the moist material that forms the walls around the gas cells. Its mass per unit volume is the **matrix density** $\rho_m$. Use an assumed 1.2 g/mL for both loaves. Treat the mass of gas as negligible.
:::

## Turn density into empty space {#section-2}

::: theorem Porosity from two densities {#crumb-3}
The matrix fills $m/\rho_m$ millilitres. Subtract from the loaf volume to find the gas volume. Divide by the loaf volume to obtain **porosity** $\phi$, the share of the loaf occupied by gas.
:::

$$
\phi=\frac{V-m/\rho_m}{V}=1-\frac{\rho_b}{\rho_m}.
$$

::: proof
Write the total volume as matrix plus gas. Since virtually all the mass belongs to the matrix, $m=\rho_m V_{\rm matrix}$. Divide by $\rho_m V$ to obtain $V_{\rm matrix}/V=\rho_b/\rho_m$. The gas fills the remaining fraction.
:::

::: example Take the loaf apart on paper {#ex-crumb-2}
How much space is gas in the 1,200 mL loaf?
::: solution
The matrix occupies $360/1.2=300$ mL. Subtracting leaves 900 mL for gas. The fraction $900/1200=0.75$ means three quarters of the loaf volume is gas. Most of the mass remains in the other quarter.
:::
:::

::: widget crumb
volume: 1200
mass: 360
caption: Save 360 g and 1,200 mL. Reduce the volume to 900 mL. The column on the right gives the volume split. The holes in the slice are schematic. Compare the pore volume reading with the change in external volume.
:::

::: example Smaller loaf, same walls {#ex-crumb-3}
Repeat the calculation at 900 mL.
::: solution
The matrix still occupies 300 mL. The gas has 600 mL left, so porosity is $600/900$, about 66.7%. The 300 mL difference between loaves is accounted for entirely by the gas under our assumptions.
:::
:::

::: quiz
How does doubling both the external volume and mass affect the porosity estimate if the matrix density is fixed?

- [ ] It doubles
- [x] It stays fixed
- [ ] It halves
::: solution
The bulk density is a ratio of those two quantities. Both densities remain the same.
:::
:::

## What the slice still tells us {#section-3}

Gas cells can expand as a dough rises. The changing structure around them must hold their shapes as baking proceeds. A single porosity estimate says nothing about how the gas is distributed. A loaf with fine, even cells can share a porosity with a loaf containing a cavern under its crust.

::: example Question the assumed density {#ex-crumb-4}
Recalculate the large loaf using 1.0 g/mL for the matrix. How much does the answer move?
::: solution
The matrix would now take 360 mL. Gas would occupy 840 mL, or 70%. The estimate has fallen by five percentage points solely because we changed an assumption.
:::
:::

::: warning
Compare cooled loaves and avoid squeezing them to fit a measuring container. A rectangular bounding box counts space outside rounded corners. Its excess volume makes the estimated porosity too high. Record the volume method alongside the answer.
:::

::: history A dry leavening blend (1869)
Rumford Chemical Works began making a baking powder that included starch to help keep the reactive ingredients apart during storage.
:::

::: summary
- Include pores in bulk volume.
- Specify an assumed matrix density.
- Divide mass by that density to find matrix volume.
- Express gas volume as a fraction of the loaf.
- Inspect several slices to learn about pore sizes.
:::

## Exercises {#exercises}

::: exercise {#try-crumb-1 level=1 check="0.4"}
A 400 g loaf fills 1,000 mL. Find its bulk density in g/mL.
::: solution
Divide $400/1000=0.4$.
:::
:::

::: exercise {#try-crumb-2 level=1 check="250"}
Find the matrix volume in mL for 300 g at 1.2 g/mL.
::: solution
Divide $300/1.2=250$ mL.
:::
:::

::: exercise {#try-crumb-3 level=1 check="650"}
A 900 mL loaf contains 250 mL matrix. Find gas volume in mL.
::: solution
Subtract $900-250=650$ mL.
:::
:::

::: exercise {#try-crumb-4 level=2 check="80"}
Find porosity as a percentage at bulk density 0.24 and matrix density 1.2 in the same units.
::: solution
The ratio is 0.2, so gas occupies $1-0.2=0.8$, or 80%.
:::
:::

::: exercise {#try-crumb-5 level=2 check="360"}
A 1,000 mL loaf has 70% gas. Find the mass in grams at the model matrix density.
::: solution
Matrix volume is 300 mL, giving $300\times1.2=360$ g.
:::
:::

::: exercise {#try-crumb-6 level=2 check="1500"}
A 360 g loaf has 80% gas. Find the external volume in mL.
::: solution
The 300 mL matrix occupies 20%. Divide $300/0.2=1500$ mL.
:::
:::

::: exercise {#try-crumb-7 level=3}
A measurement gives negative porosity. Diagnose two possible causes.
::: hint
Compare bulk density with matrix density.
:::
::: solution
The reported bulk density exceeds the assumed matrix density. A squeezed or underestimated volume can cause this, as can choosing too low a matrix density.
:::
:::

::: exercise {#try-crumb-8 level=3}
Design a comparison of pore uniformity for loaves with similar porosity.
::: hint
Sample more than one position.
:::
::: solution
Photograph slices from several matched positions with the same scale. Compare the distributions of pore areas and the largest pore's share of each image. A single end slice could miss a central tunnel.
:::
:::
