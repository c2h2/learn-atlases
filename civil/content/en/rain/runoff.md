The old market stands on a plot of 1,000 m². A storm drops 30 mm of rain. A visitor sees a shallow puddle and guesses that the whole block has caught a few buckets of water. The depth is modest, yet multiplied by the site it amounts to 30,000 litres. How much of that water reaches a drain?

Start a ledger at the beginning of the event. Draw the boundary of the area draining to the outlet. In this first model rainfall is uniform over horizontal plan area, no water enters from outside, and we count the runoff attributable to this storm through the end of its drainage response.

## A depth spread over a plan

:::definition Catchment
A **catchment** collects water towards a specified outlet. Its boundary can follow ridges, kerbs or drainage connections. A property boundary alone cannot tell us where the water goes.
:::

:::example One millimetre rule
How many litres fall on 1 m² in 1 mm of rain?
:::solution
The depth is 0.001 m, so volume equals $1(0.001)=0.001$ m³. One cubic metre holds a thousand litres. The volume is therefore one litre.
:::
:::

:::definition Event runoff fraction
For one surface, the **event runoff fraction** $C$ is the volume delivered as runoff divided by rainfall volume on that surface. For this exercise it lies between zero and one. It summarises several processes over a specified event.
:::

:::theorem Weight each surface by its area
Under the same rain depth $P$ in metres over disjoint areas $A_i$, runoff volume is $V=P\sum_i C_iA_i$. The combined fraction is $\sum_i C_iA_i/\sum_i A_i$.
:::

:::proof
Rain on part $i$ has volume $PA_i$. Multiply by the fraction delivered to the outlet and add the contributions. Divide by total rain volume $P\sum_i A_i$ for a positive rainfall event.
:::

## Roof and garden

For this exercise choose $C=0.9$ for a roof and $C=0.3$ for planted ground. These hypothetical event fractions let us isolate area effects. Moisture, soil, season, drainage connections and the storm itself could all alter the actual fractions.

:::widget runoff
rain: 30
roof: 60
caption: Set rainfall to 30 mm and roof share to 60%. The upper rectangle divides the site. The bar below divides the incoming water. Move the roof boundary and explain the difference between these proportions.
:::

:::example The original block
Find both contributions when 600 m² is roof and 400 m² is garden.
:::solution
Roof rain is $0.03(600)=18$ m³, of which 16.2 m³ runs off. Garden rain is 12 m³ and runoff 3.6 m³. Total runoff is 19.8 m³. The remaining 10.2 m³ includes all water outside the counted runoff.
:::
:::

:::example Convert part of the roof area
Convert 100 m² of roof footprint to planted ground under the same assumed event. What changes?
:::solution
The area receives 3 m³ of rain. The runoff fraction decreases by 0.6, so the delivered volume falls by $3(0.6)=1.8$ m³ to 18 m³. Total rainfall is unchanged.
:::
:::

:::quiz
Two storms have equal depth and the same assumed fractions. Which result must match in this model?
- [x] Runoff volume
- [ ] Peak discharge
- [ ] Time of peak
:::solution
The equation contains areas, fractions and depth only. It has no information on how the rainfall was distributed through time.
:::
:::

:::example Check the outlet record
A counter reads 22 m³ for this 30 m³ event. What combined fraction does the record imply?
:::solution
The observed ratio is $22/30\approx0.733$. Compare it with the model ratio 0.66. Before revising either surface fraction, check the catchment boundary and time window. One total cannot identify two unknown fractions.
:::
:::

:::warning A volume cannot specify a pipe
A ten-minute burst and a long steady rain may have the same depth. Their flow records can differ greatly. Use [[rain/continuity]] for a given rate and [[rain/storage]] for a sequence of inflows.
:::

:::history
In 2013 the US EPA released the [National Stormwater Calculator](https://www.epa.gov/archive/epapages/newsroom_archive/newsreleases/4dc74e69023f3ccf85257bb2005558e8.html). Its use of local site information highlights what an exercise with two constant fractions omits.
:::

:::summary
- A millimetre over a square metre gives a litre.
- Trace drainage boundaries before counting area.
- Weight event fractions by area under uniform rain.
- The volume ledger cannot determine the peak rate.
:::

## Exercises

:::exercise A small roof {level=1 check="1250"}
A 50 m² roof receives 25 mm of rain. Give the rainfall volume in litres.
:::solution
Each millimetre supplies 50 litres, so $25(50)=1250$ litres.
:::
:::

:::exercise Convert volume {level=1 check="6"}
Rain of 20 mm covers 300 m². Give volume in cubic metres.
:::solution
Use $0.020(300)=6$ m³.
:::
:::

:::exercise One surface {level=1 check="3"}
Rainfall volume is 10 m³ and the event fraction is 0.3. Give runoff in cubic metres.
:::solution
The delivered volume is $10(0.3)=3$ m³.
:::
:::

:::exercise Find a fraction {level=2 check="45"}
A site has one quarter roof and three quarters planted surface. Use the two lesson fractions and give the combined runoff percentage.
:::solution
Area weighting gives $0.25(0.9)+0.75(0.3)=0.45$, or 45%.
:::
:::

:::exercise A different depth {level=2 check="16"}
Runoff is 8 m³ on a 1,000 m² catchment with fraction 0.5. Find rain depth in mm.
:::solution
Rain volume is $8/0.5=16$ m³. Divide by 1,000 m² and convert 0.016 m to 16 mm.
:::
:::

:::exercise What became of the remainder? {level=2}
Is it correct to call the uncounted 10.2 m³ in the opening example groundwater recharge?
:::solution
No. Surface storage, interception, soil moisture and evaporation are possible destinations. A runoff total cannot distinguish them.
:::
:::

:::exercise Reverse the mix {level=3}
A 1,000 m² plot produces 21 m³ under 30 mm of rain. With the stated fractions, what roof area is implied?
:::hint
Express garden share as $1-r$.
:::
:::solution
The combined fraction is 0.7. For roof share $r$, $0.3+0.6r=0.7$, so $r=2/3$. Roof area is $2000/3$ m², about 667 m².
:::
:::

:::exercise A boundary mistake {level=3}
A gutter sends roof water onto a garden. Why might directly adding the independent surface contributions overstate outlet volume?
:::hint
Follow one litre from roof to outlet.
:::
:::solution
The roof contribution may enter soil or temporary storage before reaching the outlet. Its loss processes now depend on the garden and its condition. Separate direct discharge fractions cannot represent that connection without adjustment.
:::
:::
