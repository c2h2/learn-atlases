At a point six metres below the market, the soil contains both grains and water. A vertical cut through a diagram shows the weight above the point. How much of the resulting stress is carried through the soil skeleton?

Consider a broad level deposit with no surface surcharge. Use depth $z$ measured downwards from ground level and groundwater depth $z_w$. Water is at rest, hydraulically connected below that level and at atmospheric pressure at the water table. Neglect suction above it. These choices let us separate three lines on a stress diagram.

## Add the weights

:::definition Unit weight
**Unit weight** $\gamma$ is the weight per unit bulk volume, including the water in that volume. A horizontal layer of thickness $H$ adds vertical stress $\gamma H$ from its own weight.
:::

For the drawings take 18 kN/m³ above water, 20 kN/m³ in saturated soil and a rounded water unit weight of 10 kN/m³. These are illustrative values. A column one metre square has a volume of one cubic metre for each metre of depth. Divide its weight by that square metre to get pressure.

:::example A six-metre column
The water table is 2 m down. Find total vertical stress at 6 m depth.
:::solution
The first 2 m give $18(2)=36$ kPa. The remaining 4 m give $20(4)=80$ kPa. Summing gives 116 kPa. The saturated weight already includes water.
:::
:::

:::definition Pore pressure
**Pore water pressure** $u$ is water pressure in connected pores relative to atmospheric pressure. Under hydrostatic conditions below the table, $u=\gamma_w(z-z_w)$.
:::

:::example Water head
What pressure does the pore water have at the same point?
:::solution
The pressure head is $6-2=4$ m of water, giving $10(4)=40$ kPa. The full 6 m depth would include a region outside the saturated column.
:::
:::

## Separate the skeleton stress

:::theorem Effective vertical stress
For saturated soil in the classical effective stress model, $\sigma'_v=\sigma_v-u$, with compression positive. In a hydrostatic saturated layer the vertical effective stress increases at rate $\gamma_{\rm sat}-\gamma_w$ with depth.
:::

:::proof
Water pressure contributes to total normal stress over the representative section. The effective stress relation assigns the remainder to the skeleton. Over depth $H$ below the water table the total increases by $\gamma_{\rm sat}H$ and pore pressure by $\gamma_w H$. Subtract the increments to obtain the stated slope.
:::

:::widget overburden
depth: 6
table: 2
caption: Put the point at 6 m and slide the water table towards the surface. Read grey as total stress, blue as pressure and orange as effective stress. The depth axis points down.
:::

:::example Check the answer two ways
Find the effective stress at the original point.
:::solution
Direct subtraction gives $116-40=76$ kPa. Adding the upper layer and the submerged contribution gives $18(2)+(20-10)4=76$ kPa again.
:::
:::

:::quiz
At the water table itself, which pressure is zero under the chosen convention?
- [ ] Total vertical stress
- [x] Gauge pore pressure
- [ ] Effective stress at every depth
:::solution
Gauge pressure uses atmosphere as zero. Soil above the table still has weight.
:::
:::

:::example Raise the water table
Return to the point at 6 m. Raise the table from 2 m depth to the surface, keeping the stated unit weights.
:::solution
Total stress rises from 116 to 120 kPa. Water pressure rises from 40 to 60 kPa. Effective stress falls from 76 to 60 kPa. The water pressure change exceeds the increase in total weight per unit area.
:::
:::

:::warning A water level alone may mislead
Seepage, capillary suction and different hydraulic heads in separate layers can invalidate this pressure line. The plot assumes zero suction for convenience. Unsaturated ground can require a more detailed stress model.
:::

:::history
Karl Terzaghi’s [1925 book on soil mechanics](https://books.google.com/books/about/Erdbaumechanik_auf_bodenphysikalischer_g.html?id=4saEAAAAIAAJ) placed groundwater and soil behaviour in a common treatment of foundation problems.
:::

In [[soil/settlement]] it is the change in effective stress that drives the idealised long-term compression.

:::summary
- Unit weight includes the water already present.
- Hydrostatic pressure uses depth below the water table.
- Subtract pore pressure once from total stress.
- Check how the water table changes both terms.
:::

## Exercises

:::exercise Above water {level=1 check="54"}
For a 3 m layer of unit weight 18 kN/m³, give the vertical stress increment in kPa.
:::solution
Multiply $3(18)=54$ kPa.
:::
:::

:::exercise Water pressure {level=1 check="35"}
Take $\gamma_w=10$ kN/m³. A point is 3.5 m below the water table. Find $u$ in kPa.
:::solution
The hydrostatic product is $10(3.5)=35$ kPa.
:::
:::

:::exercise Stress partition {level=1 check="85"}
Total vertical stress is 140 kPa and pore pressure is 55 kPa. Give effective stress in kPa.
:::solution
Subtract $140-55=85$ kPa.
:::
:::

:::exercise Two layers {level=2 check="94"}
Using the figure’s weights and a table at 3 m depth, find effective stress in kPa at 7 m.
:::solution
The upper layer contribution is 54 kPa and the submerged contribution 40 kPa, giving 94 kPa.
:::
:::

:::exercise Recover the table {level=2 check="4"}
A piezometer indicates 30 kPa at 7 m depth. Assume hydrostatic conditions and water weight 10 kN/m³. Find the table depth in metres.
:::solution
Pressure head is $30/10=3$ m. The table lies at $7-3=4$ m.
:::
:::

:::exercise Per submerged metre {level=2 check="12"}
For saturated unit weight 22 kN/m³ and water unit weight 10 kN/m³, find the effective stress increase in kPa over one submerged metre.
:::solution
Use the difference $22-10=12$ kN/m³ over one metre, giving 12 kPa.
:::
:::

:::exercise A falling water table {level=3}
At a fixed point below both water levels, find the effective stress change when the table drops by 1.5 m. Use the figure’s unit weights.
:::hint
Update both the total stress and the pore pressure.
:::
:::solution
The changed layer loses $1.5(20-18)=3$ kPa of overburden. Pore pressure falls by 15 kPa. The net effective stress increase is $-3-(-15)=12$ kPa.
:::
:::

:::exercise A constant instrument reading {level=3}
Does an unchanged total stress reading prove that the effective stress is unchanged? Give a numerical counterexample.
:::hint
Think of excess pore pressure after a loading event.
:::
:::solution
A point at 100 kPa total stress changes from 60 to 80 kPa effective stress if excess pore pressure dissipates from a gauge reading of 40 to 20 kPa. The same total masks redistribution.
:::
:::
