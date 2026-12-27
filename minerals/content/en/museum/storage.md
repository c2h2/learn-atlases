Two days in a collection room have identical daily mean relative humidity. A condition report records pale deposits around a fossil containing pyrite. One colleague asks whether the room experienced a short, high peak or a longer, modest rise. The daily mean cannot answer that question. An hourly log could help, provided the interesting hours were recorded.

Pyrite can oxidise in the presence of oxygen and moisture. In vulnerable specimens the products of alteration can damage the specimen and nearby records. A report of deposits alone leaves their composition and cause open. Here we analyse only invented logger data. The reference line is a freely chosen comparison for counting hours. It has no status as a recommended storage setting.

## What an hourly record contains

:::definition Relative humidity
**Relative humidity** compares the water vapour pressure with the saturation vapour pressure at the same temperature, expressed as a percentage. Temperature matters. Two rooms with the same relative humidity can have different amounts of water vapour per unit volume.
:::

:::definition Exceedance count
The **exceedance count** here is the number of hourly intervals whose recorded mean is strictly above a chosen line. An hour exactly on the line does not count. A brief peak within the hour may disappear in its average.
:::

:::definition Data coverage
**Coverage** gives the fraction of the intended record actually observed. In this experiment one gap starts at hour 10. Two missing hours remove the intervals beginning at 10 and 11. A blank interval carries no measured value, even when readings on either side agree.
:::

:::theorem Bounds on the full count
If $n$ recorded hours exceed the line and $m$ hours are missing, the full count lies from $n$ to $n+m$ inclusive.
:::

:::proof
Each absent hour contributes either zero or one to the count. None can reduce the observed number. Even if every missing hour exceeded the line, the increase would be at most $m$. Narrower bounds would need more evidence about those hours.
:::

:::example The same daily average
Day 1 records twenty hours at 44% and four at 68%. Day 2 records twelve at 40% and twelve at 56%. Compare their means.
:::solution
On day 1 the sum of the hourly percentages is $20(44)+4(68)=1152$. On day 2 it is $12(40)+12(56)=1152$. Divide each by 24 to obtain 48%.
:::
:::

:::widget storage
title: A gap in the humidity log
profile: 1
limit: 50
missing: 2
caption: Remove the gap and compare both days at a line of 50%. Raise the line to 60% and watch the ranking reverse. Return to 50%, reveal a gap of two hours, then eight. Read the lower and upper bounds separately. The vertical scale starts at 30%.
:::

## Which conclusion survives a gap?

Suppose a second logger is available. Before filling any gap, compare its clock with the first and check that both average over the same hour. A value stamped 11 may represent the preceding interval on one device and the following interval on another. Plot the readings during an overlap period. If they differ systematically, treat the second logger as a separate source of evidence and document the discrepancy. Copying one column over another can erase a genuine environmental difference between two locations.

:::example A ranking changes
Which complete day has more hours above 50%? Above 60%?
:::solution
Day 2 exceeds 50% for twelve hours against four on day 1. At 60% the longer rise never crosses the line. Day 1 has four qualifying hours and day 2 has none.
:::
:::

:::quiz
Day 2 has twelve hourly readings exactly at 56%. How many exceed a 56% line?
- [x] Zero
- [ ] Twelve
- [ ] Twenty-four
:::solution
The defined comparison uses strictly greater than. A count of readings at or above a line would answer another question.
:::
:::

:::example A gap over the peak
On day 1 at 50%, hide two hours from hour 10. State the result without consulting the hidden values.
:::solution
Of 22 observed intervals, twenty are at or below and two are above. The full count lies between two and four. The display of day 1 with no gap confirms that the upper end happens to be attained.
:::
:::

:::example Can the days be ordered?
At 50%, hide eight hours on both days. Can the remaining counts alone establish which day exceeded the line longer?
:::solution
Day 1 has a range of zero to eight. Day 2 has four to twelve. The overlap admits several orderings, including a tie. State both ranges and request any independent record for the missing interval.
:::
:::

:::warning Environmental readings have a location
A room logger may differ from conditions inside a case. Keep its location, timestamps, calibration and interval with the file. These data cannot establish damage or prescribe a response. Refer real condition concerns to responsible museum conservation staff.
:::

:::history Records and vulnerable minerals
The [Canadian Conservation Institute guide to natural history collections](https://www.canada.ca/en/conservation-institute/services/preventive-conservation/guidelines-collections/natural-history.html) discusses alteration of pyrite and the value of preserving collection data. Both issues can affect the scientific usefulness of an object.
:::

:::summary
- Retain hourly records behind averages.
- Specify the comparison rule.
- Report bounds for missing hours.
- Keep condition and environment distinct.
:::

## Exercises

:::exercise Mean of two levels {level=1 check="48"}
Equal hours at 40% and 56% give what mean in per cent?
:::solution
Add 40 and 56 and divide by two. The mean is 48%.
:::
:::

:::exercise Observed time {level=1 check="18"}
A six-hour gap leaves how many recorded hours in one day?
:::solution
Subtract six from 24 to get 18.
:::
:::

:::exercise Censored peak {level=1}
Does a blank bar establish low humidity?
:::solution
It establishes missing data. The value is unknown.
:::
:::

:::exercise Coverage {level=2 check="75"}
What is coverage in per cent when 18 out of 24 hours are recorded?
:::solution
The fraction is three quarters, or 75%.
:::
:::

:::exercise Worst alignment {level=2 check="9"}
Five hours exceed a line and four hours are missing. What is the largest possible daily count?
:::solution
If all four exceeded, the total would reach nine.
:::
:::

:::exercise High short pulse {level=2}
Which day has the higher hourly maximum in complete records? Does this order the means?
:::solution
Day 1 reaches 68%, above day 2 at 56%. Their means are equal because the higher peak lasts fewer hours.
:::
:::

:::exercise A robust ordering {level=3}
At 50%, hide three hours on each day. Which day certainly has more exceedances?
:::hint
Compare one minimum to the other maximum.
:::
:::solution
Day 1 shows one and permits at most four. Day 2 shows nine and permits twelve. Even its lower bound exceeds the first upper bound.
:::
:::

:::exercise A doubtful estimate {level=3}
Why might multiplying an observed exceedance fraction by 24 underestimate the count?
:::hint
Ask whether the gap overlaps an event.
:::
:::solution
A gap concentrated during a high interval removes disproportionately many qualifying hours. The observed subset need not represent the missing portion. Use bounds unless a model for missingness is justified.
:::
:::
