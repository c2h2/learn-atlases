Two sketches promise a 400 m² community centre. One starts again on the whole plot. The other preserves the hall outline, repairs part of the old fabric and builds the missing area. A committee member says that retaining 75% must cut emissions by 75%. Which area does that percentage describe, and what work will still be needed?

Carry the floor areas from [[reuse/mass]] into a small comparison. Keep the proposed use and finished floor area fixed. Assume equivalent service for this exercise. Represent the share of fabric kept by an equivalent area of old hall floor. In a real assessment, a roof, a wall and a frame would have separate quantities and evidence.

## Define what enters the comparison

:::definition Upfront emissions
Here **upfront emissions** cover an assumed package of material production, delivery and construction for new work or repair. We express greenhouse gases in kilograms of carbon dioxide equivalent, written kg CO₂e. The trial excludes demolition, operation, future replacements and end of life.
:::

:::definition Emission factor
An **emission factor** here assigns kilograms of CO₂e to each square metre of work. Use invented values $N=400$ for new construction and $R=150$ for repair to test the arithmetic. They are classroom inputs without any claim to typical performance.
:::

:::theorem Avoided emissions depend on two differences
For $K$ square metres retained out of the old 240, the difference between all-new and partial-reuse emissions is $K(N-R)$ kg CO₂e.
:::

:::proof
All new contributes $400N$. Reuse contributes $KR+(400-K)N$. Subtracting cancels the new work both schemes share. Each retained square metre removes one new factor and adds one repair factor.
:::

$$
E_{\rm saved}=400N-\big[KR+(400-K)N\big]=K(N-R)
$$

:::example Which 75%?
If 75% of the old hall is retained, how much repair and how much new work enter the model?
:::solution
Retained area is $0.75(240)=180$ m². The remaining 60 m² of the hall is rebuilt. Add the 160 m² annex for 220 m² of new work. Retention covers 45% of the final 400 m².
:::
:::

:::widget carbon
retain: 75
repair: 150
newbuild: 400
caption: Choose 75% retention, 150 for repair and 400 for new work. Read the two parts of the lower bar. Raise repair intensity to 400 and then 450. Watch the sign of the reported saving and compare the numbers on the bars.
:::

## Test the claim

:::example Two totals in tonnes
Calculate both schemes in tonnes of CO₂e with the initial factors.
:::solution
All new gives $400(400)/1000=160$ tonnes. Repairs contribute $180(150)/1000=27$ tonnes and new work contributes $220(400)/1000=88$ tonnes. The combined 115 tonnes is 45 tonnes below the baseline.
:::
:::

:::example Answer the committee
What percentage saving can actually be reported for this trial?
:::solution
Divide the 45 tonne difference by the 160 tonne baseline for 28.125%. Report about 28% under the stated assumptions. It reflects both the final area share retained and the remaining emissions from repair.
:::
:::

:::quiz
When does a positive retained area give zero savings within the model?
- [x] Repair and new factors are equal
- [ ] The entire hall is retained
- [ ] Repair has half the new factor
:::solution
With equal factors the substitution saves zero kilograms on every square metre.
:::
:::

:::example Change the conclusion
A second trial sets the repair factor to 450. Does retention still save emissions?
:::solution
Each retained square metre now adds 50 kg relative to new work. The reported saving is $180(400-450)/1000=-9$ tonnes. Total emissions become 169 tonnes and the ranking reverses.
:::
:::

:::warning Keep the boundary beside the result
Past construction is outside the decision being compared. Future heating, maintenance, differences in service life and demolition could change a wider comparison. Obtain condition surveys, quantities and comparable factor sources before drawing a project conclusion.
:::

:::history
RICS published whole life carbon guidance in 2017 and a [second edition in 2023](https://www.rics.org/news-insights/rics-launches-new-global-edition-of-its-ground-breaking-whole-life-carbon-assessment-standard). Its wider assessment boundary is useful for naming omissions in this short exercise.
:::

Record both the 45 tonne saving and the factor change that reverses it. Leave space on your note for the programme in [[reuse/phasing]].

:::summary
- Compare equivalent outcomes over the same boundary.
- Apply the retention percentage to the old hall.
- Divide kilograms by a thousand for tonnes.
- Report which assumption could reverse the ranking.
:::

## Exercises

:::exercise Half the hall {level=1 check="120"}
What area in m² corresponds to 50% retention of the 240 m² hall?
:::solution
Half of 240 gives 120 m².
:::
:::

:::exercise New area still needed {level=1 check="160"}
If the entire hall is retained, how many new m² are required for a 400 m² outcome?
:::solution
Subtract $400-240=160$ m².
:::
:::

:::exercise Change units {level=1 check="12"}
Express 12,000 kg CO₂e in tonnes.
:::solution
Divide by 1,000 to get 12 tonnes.
:::
:::

:::exercise Maximum retention {level=2 check="60"}
Using the initial factors, how many tonnes are avoided by retaining all 240 m²?
:::solution
The saving is $240(400-150)/1000=60$ tonnes.
:::
:::

:::exercise Half retention total {level=2 check="130"}
At 50% retention with initial factors, give total emissions in tonnes.
:::solution
Retaining 120 m² saves $120(250)/1000=30$ tonnes. Subtract from 160 for 130 tonnes.
:::
:::

:::exercise Check the denominator {level=2}
A report divides the 45 tonne saving by the reuse total of 115 tonnes. What does that ratio say?
:::solution
It says all-new emissions are about 39% greater than reuse emissions. To express the reduction from the all-new baseline, divide by 160 instead.
:::
:::

:::exercise A minimum saving {level=3}
At 75% retention and a new factor of 400, what is the largest repair factor still giving 36 tonnes of savings or more?
:::hint
Convert the target to kilograms first.
:::
:::solution
Require $180(400-R)\geq36000$ in kilograms. Divide by 180 to obtain $400-R\geq200$. Thus $R\leq200$ kg CO₂e/m².
:::
:::

:::exercise Extend the time boundary {level=3}
In a separate scenario, the reuse scheme emits an extra 3 tonnes each year in operation. When would the initial 45 tonne lead vanish if everything else were equal?
:::hint
Write remaining advantage after $t$ years.
:::
:::solution
After $45/3=15$ years the cumulative difference is zero. This result assumes a constant annual difference and ignores replacements. A real forecast would need a time series and common study period.
:::
:::
