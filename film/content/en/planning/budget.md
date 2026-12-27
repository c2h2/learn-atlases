A second day on the pier looks inexpensive when the estimate lists only a camera rental. Add the people who must return, the equipment already included in the package and the fixed delivery charge that appears once per production. The decision now depends on which costs actually move with the calendar.

Build a classroom budget for a miniature shoot. Use unnamed currency units so each entry can be replaced by a local quote. No figure here estimates a market rate. The aim is a sheet another producer can challenge one assumption at a time.

## Match every price to a unit {#section-1}

::: definition Cost driver {#budget-1}
A **cost driver** is the counted quantity that changes an expense. The unit could be a day, a person-day, a delivery, a processed frame or an hour of review. A rate needs its unit and its scope. A whole-team day and a single artist’s day are different purchases.
:::

::: example Read the quote literally {#ex-budget-1}
A four-person team offers a combined day rate of 600 and needs two days. How many person-days appear on the call sheet and how much goes in the budget?
::: solution
The calls amount to eight person-days, useful for meals or transport. The combined quote buys two team-days, so the fee is 1200. Multiplying that figure by four again would pay four complete teams.
:::
:::

::: definition Fixed and variable lines {#budget-2}
A **fixed line** remains the same across the alternatives under consideration. A **variable line** changes with its driver. A courier charge can be fixed over a one-to-five-day shoot and become variable if a second delivery is added. State the range for which you expect the classification to hold.
:::

::: example The equipment package {#ex-budget-2}
The stage charges 150 for equipment per shooting day and 200 once for preparation. Add the team from the previous example. What is the base?
::: solution
The team costs 1200, equipment costs 300 and the one-off line adds 200. The base is 1700. Ask whether lighting stands are inside the equipment package before adding a separate stand rental.
:::
:::

## Name the reserve base {#section-2}

::: definition Contingency {#budget-3}
A **contingency** is a stated allowance for uncertainty in the described work. In this exercise it is a fraction $p$ of the entire base estimate. Keep it separate so a reviewer can see what was planned and what remains available for variation.
:::

::: theorem One extra day {#budget-4}
For $d$ days, team rate $r$, equipment rate 150 and fixed charge 200, the planned total including reserve is $C(d)=[d(r+150)+200](1+p)$. Adding one complete day increases that total by $(r+150)(1+p)$ if the rates and scope stay fixed.
:::

::: proof
Write $C(d+1)$ beside $C(d)$. Both contain the same preparation line and the same charge for the first $d$ days. Subtract them and only one team-day, one equipment-day and their share of the reserve remain. Dividing the original total by $d$ would also allocate part of the fixed charge to the extra day.
:::

::: widget budget
days: 2
rate: 600
reserve: 10
caption: Set two days, a team rate of 600 and a 10% reserve. Save the result and predict the third-day increase. Move to three days, then increase only the reserve to 15%. Notice which bars stay fixed as the reserve changes.
:::

::: example Can the team add a day? {#ex-budget-3}
An exercise cap is 2500. At the initial settings, compare the two-day plan with the three-day plan.
::: solution
The two-day total is $1700\times1.10=1870$. One more day costs $750\times1.10=825$, taking the plan to 2695. It exceeds the cap by 195. The reserve remains part of both scenarios, so the comparison uses a consistent basis.
:::
:::

## Decide what a proposed change buys {#section-3}

::: example Half a day of pickups {#ex-budget-4}
Two missing inserts need four hours. The team offers a half-day fee of 360, but the rental remains a full 150. Preparation is already paid. Estimate the change with a 10% allowance.
::: solution
Add $360+150=510$ before reserve and 51 for uncertainty. The increase is 561. Simply halving 825 would imply a rental discount and a different labour quote. Document the actual terms next to the revised line.
:::
:::

::: warning
A known missing task belongs in the base. If the opening shot needs a model repaint, obtain a time estimate and add it explicitly. Treating predictable work as a surprise makes the available reserve look larger than it is.
:::

::: application Revision note
For each proposed addition, record the shot it protects, the cost driver, the quantity change, the effect on delivery and the decision maker. Compare a pickup day with a shorter alternative that reuses an existing wide view. Screen that alternative for clarity before dropping the insert.
:::

::: history Publishing a production (2006)
The release of Elephants Dream included production files as well as the finished film. Opening someone else’s scene makes paths, dependencies and naming conventions part of the learning material. See [Elephants Dream production archive](https://orange.blender.org/download/).
:::

::: quiz
The crew day rate increases by 50 on a three-day shoot. What changes before a reserve is applied?

- [ ] 50
- [x] 150
- [ ] The preparation fee doubles
::: solution
The rate applies on each of the three days. The one-off charge is unchanged.
:::
:::

::: summary
- Attach a unit and scope to each rate.
- Name the items included in the reserve base.
- Use changes in total cost to price another day.
- Recalculate when a quote changes its charging unit.
:::

## Exercises {#exercises}

::: exercise {#try-budget-1 level=1 check="8"}
Four crew members attend two days. How many person-days?
::: solution
Four people times two days gives eight.
:::
:::

::: exercise {#try-budget-2 level=1 check="300"}
Find two days of equipment at 150 per day.
::: solution
Two rental days cost 300.
:::
:::

::: exercise {#try-budget-3 level=1 check="170"}
What is 10% of a base of 1700?
::: solution
Multiply by 0.10 to get 170.
:::
:::

::: exercise {#try-budget-4 level=2 check="825"}
What is the increase for one more day at team rate 600, equipment 150 and reserve 10%?
::: solution
The new base cost is 750 and its reserve is 75. The increase is 825.
:::
:::

::: exercise {#try-budget-5 level=2 check="195"}
By how much does a 2695 plan exceed a cap of 2500?
::: solution
Subtract the cap to find the gap of 195.
:::
:::

::: exercise {#try-budget-6 level=2}
A quote includes a light and stand. Another line rents a stand for the same setup. What should the reviewer ask?
::: solution
Check whether the second stand serves a separate fixture and whether both are needed simultaneously. Remove a duplicate only after matching quantities and dates.
:::
:::

::: exercise {#try-budget-7 level=3}
A fixed total of 2200 includes a 10% allowance on the base. What is the base?
::: hint
Undo the multiplier.
:::
::: solution
Divide by 1.10 to obtain 2000. Subtracting 10% of the total would use the wrong denominator.
:::
:::

::: exercise {#try-budget-8 level=3}
A renderer quotes per frame. Which timing change affects the quote if all images are rendered afresh at 24 fps?
::: solution
Moving a cut with total duration fixed preserves the frame count. Adding two seconds increases it by 48. If only changed shots are rerendered, count their individual ranges instead.
:::
:::
