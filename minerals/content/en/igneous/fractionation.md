A small packet of basaltic melt has a reported MgO content of 10% by mass. After crystals separate, only three quarters of the original mass remains liquid. A student writes 7.5% MgO in the liquid, simply multiplying by three quarters. Which piece of evidence about the missing quarter would allow us to check the answer?

Make a ledger for 100 grams. In one column track the total grams in each material. In another track the grams assigned to the component of interest. The fraction of that component in a material is the second entry divided by the first. Losing some component can even increase its concentration if the total mass shrinks faster.

## What has left the melt?

:::definition Fractional crystallisation
As crystals form, some may separate from the evolving liquid and cease exchanging material with it. This is **fractional crystallisation** in the ideal limit of effective separation. In an equilibrium model, earlier crystals instead remain available to react with the liquid.
:::

:::definition Oxide equivalent
An analysis may express magnesium as an equivalent mass of MgO. Magnesium in a crystal can occupy sites in an olivine or pyroxene structure. A number in the MgO column does not require a separate mineral composed of MgO.
:::

The lab puts all removed crystals into one group. Its composition is the mass-weighted average of everything removed up to the chosen stage. Successive groups in a real system may be quite different. A single analysis of the very last crystal would be a poor substitute for that cumulative average.

:::theorem Conserve the component
Let $f$ be the fraction of starting mass removed. Write $C_0$, $C_S$ and $C_L$ for component concentrations in the initial melt, separated solids and final liquid, using the same units. Then $C_L=(C_0-fC_S)/(1-f)$ for $f<1$.
:::

:::proof
For one starting mass unit the solids take $fC_S$ and the liquid retains $(1-f)C_L$. Together they must equal $C_0$ if there is no other input or loss. Subtract the first term and divide by the remaining mass fraction.
:::

:::example The missing quarter
The separated crystals average 16 mass per cent MgO. Solve the opening problem.
:::solution
The solids carry $25\times0.16=4$ g MgO equivalent. That leaves 6 g in 75 g liquid, giving 8%. Check that $0.25(16)+0.75(8)=10$ in percentage units.
:::
:::

:::widget fractionation
title: The composition left behind
initial: 10
solid: 16
removed: 25
caption: Compare the upper bar for total mass with the lower bar for MgO alone. The darker overlays on the upper bar show the component within each phase. Hold the removed mass fixed and lower the solid concentration from 16% to 10%, then to 4%. Predict the residual concentration before reading it.
:::

## The direction of change

Subtract the initial concentration from both sides of the balance to isolate the change. This gives $C_L-C_0=f(C_0-C_S)/(1-f)$. For a positive removal fraction below one, the factor multiplying the concentration difference is positive. The sign therefore follows directly from the contrast between starting melt and crystals. Small errors in the composition of the removed material become especially important near complete crystallisation, where a tiny residual mass must accommodate the whole discrepancy.

:::example Concentration rises
At the same removal fraction, what happens if the crystals average only 4% MgO?
:::solution
The solids take 1 g. The remaining 9 g in 75 g gives 12%. Compared with the original melt, a quarter of the mass left but only a tenth of the component did.
:::
:::

:::example An impossible combination
Set the initial MgO at 10%, solid MgO at 30% and removed mass at 50%. Explain the warning.
:::solution
The solids would require 15 g MgO and only 10 g existed. A negative residual violates conservation with nonnegative masses. Reduce the removal fraction or revise the solid composition.
:::
:::

:::quiz
What if the removed solids have exactly the initial concentration?
- [ ] The liquid loses all MgO
- [ ] The concentration doubles
- [x] The liquid concentration stays constant
:::solution
Component and total mass decrease in the same proportion.
:::
:::

:::example Infer a crystal average
A liquid mass of 60 g at 6% MgO remains from 100 g at 10%. What concentration did the removed material average?
:::solution
The liquid contains 3.6 g. The difference of 6.4 g belongs to 40 g of solids, giving 16%. Many sequences of crystal compositions could have this average.
:::
:::

:::warning A balance permits many histories
The calculation tests one conserved component. It supplies no temperature, crystallisation order or way of separating the crystals. Even a nonnegative answer may be chemically unrealistic. Mixing with fresh magma or loss of material outside the ledger changes the equation.
:::

:::history Cores through a cooling lava lake
The [US Geological Survey study of Kīlauea Iki](https://www.usgs.gov/publications/crystallization-history-kilauea-iki-lava-lake-seen-drill-core-recovered-1967-1979) describes a lake formed in 1959, incomplete settling of large olivine crystals and segregation veins. Spatial observations help discriminate processes that a bulk analysis merges.
:::

:::summary
- Keep separate mass columns.
- Use the cumulative solid composition.
- Divide by the remaining liquid mass.
- Reject impossible component budgets.
:::

## Exercises

:::exercise Residual mass {level=1 check="65"}
How many grams remain from 100 g after removing 35%?
:::solution
Subtract 35 g from 100 g to obtain 65 g.
:::
:::

:::exercise Component mass {level=1 check="3"}
How many grams of MgO equivalent are in 20 g of solids at 15%?
:::solution
Multiply 20 by 0.15 to get 3 g.
:::
:::

:::exercise No removal {level=1}
Why is the solid composition irrelevant at zero removal?
:::solution
The solid contribution is multiplied by zero and all component mass stays in the liquid.
:::
:::

:::exercise Enrichment {level=2 check="14"}
Start with 10% MgO and remove half the mass at 6% MgO. Give the final percentage.
:::solution
Of 10 g, 3 g leave, leaving 7 g in 50 g. This is 14%.
:::
:::

:::exercise Too little liquid {level=2}
Why does an initial 20% with 90% removal at zero MgO also fail?
:::solution
All 20 g would have to fit into 10 g liquid, implying a concentration of 200%.
:::
:::

:::exercise Threshold {level=2}
Starting at 10%, what removal fraction at 25% MgO would exhaust the component?
:::solution
Set the numerator to zero. The fraction is $10/25=0.4$, or 40%.
:::
:::

:::exercise Two increments {level=3}
From 100 g at 10%, remove 20 g at 15% and then 10 g at 20%. Find the cumulative solid and final liquid concentrations.
:::hint
Add component masses before averaging.
:::
:::solution
The two groups take 3 g and 2 g. Their combined concentration is $5/30=16.67\%$ approximately. The remaining 5 g in 70 g gives about 7.14%.
:::
:::

:::exercise Recover the separated fraction {level=3}
Initial, solid and residual concentrations are 12%, 18% and 8%. Recover the separated mass fraction and state when this inverse calculation fails.
:::hint
Collect the terms multiplying $f$.
:::
:::solution
Rearrange to $f=(C_0-C_L)/(C_S-C_L)=4/10=0.4$. Equal solid and liquid concentrations erase sensitivity to separation, so the fraction cannot be recovered from that component.
:::
:::
