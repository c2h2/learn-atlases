Where should a service desk sit in a 30 m corridor? Visitors reach the desk and then go to one of two rooms, A on the left and B on the right. A midpoint sounds fair. Counting the trips, however, gives a reason to question that choice.

The question hides a choice of objective. A staff member walking the route all day might care about the sum of distances. Someone making the longest journey may prefer a limit on any single trip. Both can be measured on the same plan.

## Count journeys before measuring

:::definition Trip weight
A **trip weight** records the number of journeys assigned to a route during the observation period. Decide whether each record is a single direction or a return journey before using the count.
:::

:::definition Weighted travel
If a desk lies $x$ metres from A in a corridor of length $L$, then $a$ one-way trips to A and $b$ to B produce total travel $D(x)=ax+b(L-x)$. The mean per trip is $D(x)/(a+b)$ for positive total demand.
:::

:::example Twelve trips
The desk is 12 m from A. Eight visitors go to A and four to B. Find total and mean distances.
:::solution
A receives $8\times12=96$ m of travel. B adds $4\times18=72$ m. Together they account for 168 m. Divide by 12 visitors for 14 m per trip.
:::
:::

:::theorem The cost of moving the desk
Moving the desk $\Delta x$ metres towards B changes total travel by $(a-b)\Delta x$, provided the routes and trip counts stay fixed.
:::

:::proof
Each A trip grows by $\Delta x$ and each B trip shrinks by the same amount. Summing gives $a\Delta x-b\Delta x$. The sign of this difference tells us which way to move.
:::

:::widget route
desk: 12
left: 8
right: 4
caption: Set both trip counts to eight. Move the desk while watching the graph. Then increase only the count to B and explain why the slope reverses from the original case.
:::

## Compare two ideas of fairness

:::example A short total
With eight trips to A and four to B, could a desk at A minimise travel?
:::solution
Yes, in this model. The graph has positive slope $8-4=4$. Its minimum occurs at $x=0$, where four trips of 30 m give 120 m. A visitor going to B now has the longest possible journey.
:::
:::

:::example Guard the longest trip
Place the desk to minimise the maximum distance to either end, ignoring trip counts.
:::solution
The distances sum to 30 m. At least one must be 15 m or more. At the midpoint both are 15 m, so the lower bound is achieved. With the original counts total travel becomes 180 m.
:::
:::

:::quiz
A and B each receive six trips. How does moving the desk affect total distance?
- [x] The total stays constant.
- [ ] The total is smallest at the centre only.
- [ ] The total increases towards B.
:::solution
Every metre saved on six trips costs one metre on the other six. Each pair sums to the corridor length.
:::
:::

## Impose a condition on the layout

:::example A compromise
The group will allow no trip longer than 20 m. Under that condition minimise total travel for the original eight and four.
:::solution
Both $x\le20$ and $30-x\le20$ must hold, so $10\le x\le20$. Since total distance rises as $x$ increases, choose 10 m. Travel totals $8(10)+4(20)=160$ m.
:::
:::

:::warning Missing journeys
Arriving visitors travel to the desk too. If the entrance moves with the desk this leg may be irrelevant to comparison. If it stays put, include it. A model can quietly favour a position by omitting the approach.
:::

:::history
The [Seattle Central Library](https://www.spl.org/hours-and-locations/central-library/central-library-highlights/central-library-history) opened in 2004 with its Books Spiral spanning four levels. A continuous sequence of books turns circulation itself into a way of organising the programme.
:::

The street network in [[streets/walk]] adds alternative routes. [[rooms/sight]] asks whether a visitor can see the desk in the first place.

:::summary
- Define what one recorded trip means.
- Trip counts weight the distances.
- A minimum total can include a very long trip.
- Restrict the feasible locations before optimising.
:::

## Exercises

:::exercise The other end {level=1 check="23"}
In a 30 m corridor the desk is 7 m from A. How far is B in metres?
:::solution
Subtract 7 from 30 to get 23 m.
:::
:::

:::exercise One group {level=1 check="90"}
Six people each travel 15 m. Give aggregate distance in metres.
:::solution
Six contributions of 15 m sum to 90 m.
:::
:::

:::exercise Mean trip {level=1 check="12"}
Ten trips add to 120 m. Give the mean distance in metres.
:::solution
Divide $120/10=12$ m.
:::
:::

:::exercise Move to the right {level=2 check="-15"}
With three trips to A and eight to B, move the desk 3 m towards B. Give the signed change in total metres.
:::solution
The change is $(3-8)3=-15$ m. The total falls.
:::
:::

:::exercise Bound the longest walk {level=2 check="12"}
For a 30 m hall, both ends must be within 18 m of the desk. What is the smallest allowed distance to A in metres?
:::solution
The B distance must satisfy $30-x\le18$, giving $x\ge12$. At 12 m both conditions hold.
:::
:::

:::exercise Return trips {level=2}
Every visitor now returns to the desk along the same path. What changes in the best location for total travel?
:::solution
Each distance doubles. Multiplying every candidate cost by the same positive number preserves the ordering of choices.
:::
:::

:::exercise The entrance at B {level=3}
All twelve people enter at B before visiting the desk, then eight go to A and four return to B. Minimise total distance including the approach.
:::hint
Count how many journeys shorten when the desk moves right.
:::
:::solution
Add $12(30-x)$ to $120+4x$ to obtain $480-8x$. The minimum is at B, where only the eight A journeys remain, totalling 240 m.
:::
:::

:::exercise A third destination {level=3}
In a 30 m corridor, three trips go to A, four to the midpoint and two to B. Find the desk location that minimises total travel.
:::hint
The midpoint trips reverse their direction at 15 m.
:::
:::solution
Left of the midpoint the slope is $3-4-2=-3$. To its right the slope becomes $3+4-2=5$. Total travel falls then rises, giving the minimum at 15 m.
:::
:::
