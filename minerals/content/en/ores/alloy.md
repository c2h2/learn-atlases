A tiny metallic grain gives equal numbers of gold and silver atoms in a model analysis. Two new labels appear in the catalogue. One says “50% gold”. The other says “64.6% gold”. A reader might assume that one entry describes a different grain. Both numbers follow from the same atomic inventory.

Follow the reasoning in both directions. Start with a row of atom symbols and predict the shares of a mass bar. Then pretend the mass bar is all that survived in an old notebook. Can we reconstruct the relative atom counts? A reliable answer begins with the type of material under discussion and the way the composition was reported.

## A metal in its native state

:::definition Native elements
A **native element mineral** occurs in nature in the elemental state. Native gold and native silver are metallic examples. A specimen labelled native gold can include silver in its crystal structure. The name alone gives no exact measurement of purity.
:::

:::definition Alloy
An **alloy** is a metallic material containing more than one element. The model is a homogeneous binary gold–silver alloy. Gold and silver atoms occupy positions in one metallic phase. A quartz inclusion or a second distinct metal grain would require separate accounting.
:::

Gold and silver have chemical symbols Au and Ag. Their approximate molar masses are 196.97 and 107.87 grams per mole in the lab. A mole contains the same number of atoms of either element. A mole of gold therefore contributes substantially more mass than a mole of silver. Each counter below represents an equal number of atoms, whatever its colour.

:::theorem Convert an atom fraction to a mass fraction
Let $x$ be the fraction of gold atoms. With molar masses $A$ for gold and $B$ for silver, the gold mass fraction is $w=xA/[xA+(1-x)B]$.
:::

:::proof
Take a total of one mole of metal atoms. The gold amount is $x$ moles, contributing $xA$ grams. Silver contributes $(1-x)B$ grams. Divide the gold mass by their sum. A larger specimen of identical composition multiplies both contributions by the same factor, which cancels.
:::

:::example Equal numbers in the grain
Find the two percentages on the opening labels. What should be added to each label?
:::solution
Equal counts mean $x=0.50$. The half factors cancel in the mass ratio, leaving $196.97/(196.97+107.87)\approx0.64614$. Write “50 atomic per cent Au” and “64.61 mass per cent Au”. The second label originally rounded to one decimal place.
:::
:::

:::widget alloy
title: Gold and silver by atoms and by mass
gold: 50
mass: 10
caption: Count the symbols with the gold control at 50%. Hold the mass at 10 g and raise the atom fraction to 75%. Compare the two bars. Return to 50% and increase the total mass to 20 g. Decide which readings belong to the composition and which belong to the specimen size.
:::

## Interpret the old mass record

:::example The parts-per-thousand column
An alloy has equal numbers of Au and Ag atoms and a total mass of 10 g. How much gold does it contain? Express the composition in parts per thousand by mass as well.
:::solution
Multiply $10(0.64614)\approx6.461$ g of gold. The remaining mass is approximately 3.539 g of silver. Multiplying the mass fraction by 1,000 gives about 646.1 parts of gold per thousand parts of alloy. That last number is a composition convention called fineness.
:::
:::

:::example Reverse a mass fraction
A report gives 50 mass per cent of each metal. Estimate the fraction of atoms that are gold.
:::solution
Choose 50 g of each. The gold amount is $50/196.97$ mol and the silver amount is $50/107.87$ mol. Divide the first by their sum. The result simplifies to $107.87/(196.97+107.87)\approx0.354$. The lighter silver atoms outnumber the gold atoms.
:::
:::

:::quiz
The sample mass is doubled at unchanged atomic proportions. What happens to its gold mass fraction?
- [x] It stays fixed.
- [ ] It doubles.
- [ ] It becomes the atom fraction.
:::solution
Gold and silver masses both double, leaving their relative shares unchanged. Only the absolute gram readings double.
:::
:::

:::example A grain enclosed in quartz
A 10 g specimen contains 2 g of alloy with 70 atomic per cent Au and 8 g of quartz. Calculate its whole-specimen gold mass percentage.
:::solution
At 70 atomic per cent the alloy carries about 80.99 mass per cent Au. Its gold mass is $2(0.8099)\approx1.620$ g. Divide by the full 10 g specimen mass to obtain about 16.2%. Excluding the host rock would answer the question for the alloy alone.
:::
:::

:::warning Limits of the two-element drawing
Natural grains may include other elements, surface enrichment and internal variation. A few surface measurements may miss the interior. The icons show a set of counts with deliberately simplified colours and spacing. They provide no test of authenticity, monetary value or exact alloy structure.
:::

:::history A discovery and a specimen record
The [US Geological Survey historical account](https://pubs.usgs.gov/circ/c1050/before.htm) discusses the California gold discovery of 1848. For the material itself, the [Handbook of Mineralogy gold sheet](https://www.handbookofmineralogy.org/pdfs/gold.pdf) notes the compositional series with silver. A historical locality and a quantitative composition are separate catalogue fields.
:::

:::summary
- Label percentages by atoms or by mass.
- Convert atom counts through molar masses.
- State whether the denominator includes host rock.
- Keep locality history separate from composition.
:::

## Exercises

:::exercise Count the gold symbols {level=1 check="15"}
At 75 atomic per cent Au, how many of twenty counters are gold?
:::solution
Three quarters of twenty gives fifteen.
:::
:::

:::exercise Fineness {level=1 check="750"}
An alloy contains 75% gold by mass. Express its gold content in parts per thousand by mass.
:::solution
Multiply 0.75 by 1,000 to give 750.
:::
:::

:::exercise The heavier atom {level=1}
Which metal contributes more mass at equal atomic fractions?
:::solution
Gold has the greater molar mass, so equal atom counts give a larger gold mass.
:::
:::

:::exercise A fixed composition {level=2 check="8"}
A 20 g binary alloy has gold mass fraction 0.40. How many grams of gold occur in it?
:::solution
Multiply $20(0.40)=8$ g. The fraction is already a mass fraction.
:::
:::

:::exercise The endpoints {level=2}
When do the two bars have identical gold fractions in this binary model?
:::solution
At zero or pure gold both fractions coincide. Between those values the heavier gold atoms always account for a greater mass share than their numerical share.
:::
:::

:::exercise One mole of alloy atoms {level=2}
Find the mass in grams of one mole of atoms at equal atomic proportions.
:::solution
Take half of each molar contribution. The sum is $(196.97+107.87)/2=152.42$ g.
:::
:::

:::exercise An algebraic inverse {level=3}
Derive the atomic fraction $x$ from a measured gold mass fraction $w$ and molar masses $A,B$.
:::hint
Convert masses to amounts of substance before forming the ratio.
:::
:::solution
Use a one-gram alloy. The amounts are $w/A$ and $(1-w)/B$. Divide the first by their sum and multiply by $AB$ above and below to obtain $x=wB/[wB+(1-w)A]$.
:::
:::

:::exercise Two zones {level=3}
A grain has an interior of mass 9 g with 60% Au by mass and an outer zone of mass 1 g with 90%. Find the bulk gold mass fraction and compare it with a surface measurement.
:::hint
Add the masses of gold before dividing by total grain mass.
:::
:::solution
The two parts contribute $9(0.60)+1(0.90)=6.30$ g. The bulk is 63% by mass. A surface result of 90% would exceed the bulk value by 27 percentage points.
:::
:::
