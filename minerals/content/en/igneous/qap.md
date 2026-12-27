A catalogue lists a pale, coarse intrusive rock as granite. The section record gives 30 quartz hits, 25 alkali feldspar, 35 plagioclase and 10 dark mica. Which of the four counts belong on a three-cornered plot? Which name would another observer recover from the same data?

Start with the mineral identification and sampling decisions in [[igneous/modes]]. A precise calculation can carry a mistaken feldspar assignment straight into the wrong field. Keep the original observations alongside the transformed coordinates so another person can check that step.

## Choose the correct triangle

:::definition QAPF groups
For ordinary plutonic rocks, **Q** represents quartz, **A** alkali feldspar, **P** plagioclase and **F** feldspathoids. The scheme groups very sodic albite with A. In this exercise all feldspars have already been assigned according to the classification rules. F is zero throughout.
:::

:::definition Normalised mode
Rescale the selected mineral counts so their sum becomes 100%. Other minerals such as biotite and amphibole remain on the original record. The resulting percentages describe proportions within the selected subset.
:::

Check that the rock is suitable for this modal classification. The ordinary QAPF route applies here to a crystalline plutonic rock with less than 90% mafic and related minerals and no special rock-type exception. Glass-rich volcanic rocks and ultramafic rocks call for other decisions. A feldspathoid-bearing assemblage also lies beyond this exercise.

:::theorem Height and direction
Set $q=Q/(Q+A+P)$ and $u=P/(A+P)$ where the denominators are positive. Height above the base as a fraction of the full triangle height equals $q$. The position along a horizontal slice, measured from its left edge, is the fraction $u$.
:::

:::proof
The normalised feldspar sum is $1-q$. Its plagioclase share is $u$, so the normalised P coordinate is $(1-q)u$ and A is $(1-q)(1-u)$. These add to $1-q$. A line from the quartz corner through a fixed base point preserves that feldspar ratio.
:::

To plot by hand, mark the quartz height along both sloping sides of the triangle and join the marks. Divide this shorter horizontal segment in the feldspar ratio. For instance, a ratio of three parts A to one part P puts the dot one quarter of the way from the A side. It is easy to reverse the two labels. Test your construction by imagining the last plagioclase grain disappearing. The point should reach the left side. At the opposite extreme, a sample with only plagioclase and quartz belongs on the right side. This check works at any height below the quartz apex.

:::example The catalogue specimen
Find the plotting coordinates for the opening record.
:::solution
Divide by $30+25+35=90$. The normalised Q, A and P percentages are about 33.33, 27.78 and 38.89. Within the feldspars, $35/60=58.33\%$ plagioclase. This falls in monzogranite, a subdivision of granite.
:::
:::

:::widget qap
title: From a mineral count to a granite name
quartz: 30
alkali: 25
plag: 35
caption: Keep Q at 30. Transfer five counts at a time from A to P while holding the feldspar sum at 60. Observe the horizontal path. Restore the initial feldspars and vary Q alone. Follow the dashed guide towards the quartz corner and locate where the dot leaves the coloured band.
:::

## Five fields within the band

Between 20% and 60% normalised quartz, read from A towards P. The feldspar ratio cuts at 10%, 35%, 65% and 90% separate alkali feldspar granite, syenogranite, monzogranite, granodiorite and tonalite. The lab flags exact internal divisions and the top and bottom edges for review.

:::example A new feldspar call
Reassign five A hits in the catalogue record to P. Does the rock remain in the same subdivision?
:::solution
Quartz stays at one third. The new feldspar ratio is $40/60=66.67\%$. The point crosses the 65% division into granodiorite. Recheck the disputed grains before changing the label.
:::
:::

:::quiz
Which operation preserves a defined point?
- [x] Double all three counts
- [ ] Double Q alone
- [ ] Interchange unequal A and P
:::solution
Common scaling cancels from both ratios. It may change sampling precision if the additional counts are genuine independent observations.
:::
:::

:::example A hidden denominator
Q is 15%, A is 15% and P is 20% of the whole mode. Is the dot below the band?
:::solution
The selected sum is 50%. Normalised quartz is $15/50=30\%$. The point is inside the band with $u=20/35$, in monzogranite. The unselected half must still be described.
:::
:::

In a report, place the name beside a short mineral and texture description. Two samples with identical normalised coordinates could have very different quantities of dark minerals, grain sizes and alteration. The triangle retains none of those distinctions.

:::example A boundary record
What happens at Q 50, A 35 and P 65?
:::solution
The height is one third and $u=65\%$ exactly. Report the monzogranite–granodiorite boundary with the raw tally. A rounded plot might otherwise suggest false certainty.
:::
:::

:::warning Restricted classification
An uncoloured part of the triangle can also represent a valid rock. Consult the full scheme there. Never put whole-rock chemical oxide percentages into these mineral slots.
:::

:::history Shared rock names
Streckeisen's [1976 paper](https://www.sciencedirect.com/science/article/abs/pii/0012825276900520) discusses plutonic nomenclature. Compare the [British Geological Survey entry for granite](https://webapps.bgs.ac.uk/bgsrcs/rcs_details.cfm?code=GN) with the five fields shown here.
:::

:::summary
- Check suitability first.
- Normalise selected minerals.
- Use two different denominators.
- Report sensitive boundary cases.
:::

## Exercises

:::exercise Selected total {level=1 check="80"}
Q 20, A 10 and P 50 give what denominator for height?
:::solution
Adding the selected counts gives 80.
:::
:::

:::exercise Height {level=1 check="25"}
Give the normalised quartz percentage for those counts.
:::solution
Twenty of eighty gives 25%.
:::
:::

:::exercise The missing fourth letter {level=1}
What does F mean in QAPF?
:::solution
It groups feldspathoids, here assumed absent.
:::
:::

:::exercise Two feldspars {level=2 check="75"}
At A 15 and P 45, what percentage of the feldspars is P?
:::solution
The feldspar sum is 60. Divide 45 by 60 to get 75%.
:::
:::

:::exercise A pale specimen {level=2}
Classify Q 30, A 55, P 15 under the stated assumptions.
:::solution
Quartz is 30% and P is about 21.4% of feldspar. This gives syenogranite.
:::
:::

:::exercise Only quartz {level=2}
Set Q to 70 and A and P to zero. Explain the missing ratio.
:::solution
The dot reaches the quartz corner outside the band. With no feldspar, $P/(A+P)$ becomes zero divided by zero.
:::
:::

:::exercise Design a point {level=3}
Find integer counts totalling 100 for 40% quartz with P accounting for five sixths of the feldspars. Name the field.
:::hint
Allocate the residual 60 between two groups.
:::
:::solution
Q is 40. Five sixths of the remaining 60 gives P 50 and leaves A 10. The field is granodiorite.
:::
:::

:::exercise A robustness check {level=3}
For Q 30, A 20, P 50, up to five P hits could belong to A. Can the field change?
:::hint
Test the endpoints of the reassignment.
:::
:::solution
The feldspar sum stays 70. P ranges from 45 to 50, or 64.29% to 71.43% of feldspar. That spans 65%, so both monzogranite and granodiorite remain possible.
:::
:::
