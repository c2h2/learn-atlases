A microscope crosshair lands on the feldspar half of a small chip of granite in a sandstone. The chip travelled as one particle. Its feldspar crystal is large enough to qualify as a sand grain in its own right. Should this location be recorded as feldspar or as a rock fragment?

The choice depends on the counting rule and what the investigator wishes to compare. A method that retains whole fragments helps describe the particles as deposited. A method that recognises constituent minerals can reduce one effect of breaking coarse rock into smaller pieces. Try both on exactly the same set of positions.

## Define what gets counted

:::definition Framework grains
The sand-sized detrital particles of a sandstone make up its **framework** in this exercise. Fine matrix, later cement and pores are recorded separately. The plot describes selected framework components and cannot tell how much open space or cement is present.
:::

:::definition QFL coordinates
**Q** denotes quartz, **F** feldspar and **L** lithic fragments. Here quartz is single-crystal quartz, both feldspar groups are combined and the fine-grained lithics have no sand-sized mineral at the counted point. Published diagrams may treat polycrystalline quartz and chert differently. Read the component definitions first.
:::

Our record holds 100 eligible points. Forty hit isolated quartz grains and twenty hit isolated feldspars. Of the remaining forty, some hit composite granitic fragments with sand-sized constituent minerals. The rest hit finely crystalline volcanic fragments. The first slider sets the number of composite hits, leaving the original total unchanged.

Rule 1 records all forty of the latter group as lithics. Rule 2 follows the central idea of the Gazzi–Dickinson method for this restricted set of materials. At a composite hit, identify the sand-sized mineral directly under the crosshair. Each point still contributes just one count. Fine volcanic fragments stay in L under both rules.

:::theorem Move points without changing the total
If $n$ points hit composites and fraction $x$ of those hit quartz, the second rule gives $Q=40+nx$, $F=20+n(1-x)$ and $L=40-n$.
:::

:::proof
Every composite hit leaves L once. The two receiving categories gain $nx+n(1-x)=n$ counts together, exactly compensating for the decrease. As the total is 100, raw counts and percentages have identical numerical values.
:::

:::example The original chip
Using the two rules, classify the opening point and state what the table should preserve.
:::solution
Record L under rule 1 and F under rule 2. Preserve a note that the feldspar was part of a granitic fragment. With both fields retained a later investigator can regroup the same point.
:::
:::

:::widget qfl
title: Which grain gets the point?
cluster: 20
qshare: 60
rule: 2
caption: At twenty composite hits and 60% quartz, switch rules and compare the filled point with the open marker for the other rule. The grid interval is 20 percentage points. Coloured boxes show the mineral hits within composites. Vary their quartz share while watching the side opposite L.
:::

## Compare two records

:::example The default conversion
How far does the L percentage move, and where do the counts go?
:::solution
Twelve composite hits land on quartz and eight on feldspar. QFL changes from 40, 20, 40 to 52, 28, 20. The lithic percentage drops by twenty percentage points. This is a 50% relative decrease from its original value.
:::
:::

:::quiz
The composite count stays fixed while its quartz share increases. Which coordinate stays constant under rule 2?
- [ ] Q
- [ ] F
- [x] L
:::solution
The same number of points leaves the lithic category, whatever their mineral split.
:::
:::

:::example A rock broken in transit
Imagine a two-mineral chip breaks cleanly along its internal boundary, with both pieces retained and the same sampling area represented. How would the two rules respond?
:::solution
Whole-fragment counting changes L hits into separate Q and F hits after breakage. The mineral rule had already assigned those positions to Q or F, so this ideal break makes no difference to its tally.
:::
:::

The triangular coordinates always refer to the selected framework total. Real counts often include a separate line for the volume occupied by the other constituents.

:::example A non-framework denominator
A section also contains 25 points of matrix and cement beyond the 100 in the lab. What is the fraction of all positions recorded as quartz under default rule 2?
:::solution
Divide 52 by 125 to get 41.6%. The triangle still shows 52% Q among selected framework points. Give the denominator whenever these results appear together.
:::
:::

:::warning Provenance is an inference
The diagram alone cannot identify a unique mountain belt or source rock. Recycling, chemical breakdown, grain-size selection and different counting conventions can all shift a population. Compare samples at similar grain sizes with the same rules, and seek independent mineral or field evidence.
:::

:::history A method tested against grain size
Ingersoll and colleagues [tested the grain-size effect in 1984](https://doi.org/10.1306/212F83B9-2B24-11D7-8648000102C1865D). Compare this exercise with the more detailed categories of a [global sandstone dataset](https://rmets.onlinelibrary.wiley.com/doi/full/10.1002/gdj3.212).
:::

:::summary
- Define the framework denominator.
- Assign one count per position.
- Retain the host of composite hits.
- Match methods before comparing sources.
:::

## Exercises

:::exercise Rule 1 {level=1 check="40"}
How many positions are assigned to L under rule 1 at thirty composite hits?
:::solution
All forty fragment hits remain in L.
:::
:::

:::exercise Fine fragments {level=1 check="10"}
At the same thirty composite hits, how many fine volcanic fragments are hit?
:::solution
Subtract thirty from forty to obtain ten.
:::
:::

:::exercise The centre of a point {level=1}
A composite contains two minerals. Does rule 2 award two counts?
:::solution
No. Record only the mineral beneath the crosshair when it meets the size criterion.
:::
:::

:::exercise Quartz percentage {level=2 check="64"}
With thirty composite hits of which 80% are quartz, find Q under rule 2 as a percentage.
:::solution
Add $30(0.8)=24$ to forty, giving 64%.
:::
:::

:::exercise A stationary dot {level=2}
When do both methods give precisely the same coordinates in this model?
:::solution
At zero composite hits there is nothing to reassign. Any positive composite count lowers L under rule 2.
:::
:::

:::exercise A missing category {level=2}
A report calls all blue pore resin “matrix”. What should be checked before a framework comparison?
:::solution
Review pore and matrix assignments and verify that both were excluded from the framework total. Their mixture still invalidates the reported matrix estimate.
:::
:::

:::exercise Recover a convention change {level=3}
Rule 2 gives 55, 30 and 15. Recover the composite count and its quartz percentage.
:::hint
Compare each component with rule 1.
:::
:::solution
L lost 25 hits. Quartz gained 15 and feldspar gained 10, so 15 of 25, or 60%, hit quartz.
:::
:::

:::exercise Reject an impossible plot {level=3}
Could 35, 45, 20 arise by varying only the two composition sliders under rule 2? Explain why the sum test is insufficient.
:::hint
Find a fixed lower limit for each mineral.
:::
:::solution
The sum is 100, but the forty isolated quartz hits are fixed. Reassignment only adds quartz, so Q cannot fall to 35.
:::
:::
