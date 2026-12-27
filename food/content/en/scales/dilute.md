A spoonful of soup tasted right ten minutes ago. Now the pot is lighter, a line of dried tomato marks the old level and the broth tastes sharp with salt. Did more salt get into the pan?

Imagine tipping the contents into two smaller pots. Each receives less salt but tastes just as salty if you stirred first. To explain both observations we need two separate numbers.

## Choose the denominator {#section-1}

::: definition Mass fraction {#dilute-1}
The **mass fraction** $w$ of salt is the mass of salt $s$ divided by the entire mass $M$ of the mixture, including the salt. A fraction of 0.01 is 1 g per 100 g, written 1%.
:::

::: example Two similar instructions {#ex-dilute-1}
What is the difference between adding 6 g salt to 400 g stock and making 400 g soup containing 6 g salt?
::: solution
The first mixture weighs 406 g and contains $6/406$, about 1.48% salt. The second weighs 400 g and contains $6/400=0.015$, or 1.5%. Assume the stock starts unsalted.
:::
:::

::: definition Solute balance {#dilute-2}
A **solute** is a dissolved substance. In the model, salt stays in the liquid when water evaporates. Plain water added to the pot brings no new salt. A ladleful removed after stirring carries its share away.
:::

::: widget dilute
salt: 6
extra: 200
caption: The orange dots show equal amounts of salt. Hold the salt at 6 g. Save the original 400 g pot with zero extra stock, then add 200 g. Compare the number of dots with their spacing.
:::

## Solve for a target {#section-2}

::: theorem Dilution with unsalted stock {#dilute-3}
If $s$ stays fixed, a target fraction $w>0$ calls for a final mass $s/w$. The amount to add is $s/w-M$. A negative result means adding unsalted liquid cannot reach the target.
:::

::: proof
Write $a$ for the liquid added. After mixing, the salt mass is still $s$ and the whole mixture weighs $M+a$. Multiplying $w=s/(M+a)$ by the new mass gives $w(M+a)=s$. Divide by $w$ and subtract $M$ to isolate $a$.
:::

::: example The pot on the hob {#ex-dilute-2}
Restore the 400 g pot containing 6 g salt to 1% by mass.
::: solution
Write the target as 0.01. The final mass must be $6/0.01=600$ g. Subtract 400 g to find 200 g of unsalted stock. Check by dividing 6 by 600. The target here is for arithmetic practice, not a universal seasoning rule.
:::
:::

::: quiz
Remove 100 g of the original, well-stirred 400 g soup. What is the salt concentration in the pot immediately afterwards?

- [ ] 1.125%
- [x] 1.5%
- [ ] 2%
::: solution
One quarter of the salt and one quarter of the mass leave together. Their ratio stays the same.
:::
:::

## Keep the serving size {#section-3}

::: example No space for more soup {#ex-dilute-3}
The pot must finish at 400 g and 1%. What can be replaced?
::: solution
The final salt allowance is 4 g. Remove one third of the well-mixed original soup to take away 2 of its 6 g of salt. Replace those 133⅓ g with unsalted stock. A third of the original aroma compounds may leave too, so choose a stock with compatible flavour.
:::
:::

::: example The only spare stock is seasoned {#ex-dilute-4}
What if the stock itself is 0.5% salt and there is room to expand?
::: solution
Adding $x$ grams brings $0.005x$ grams of salt. Solve $6+0.005x=0.01(400+x)$. This gives $x=400$ g. The resulting 800 g contains 8 g of salt, exactly 1%.
:::
:::

::: warning
A piece of potato absorbs some broth. If it takes water and salt in the same ratio as the surrounding liquid, lifting it out has the same limitation as using a ladle. A selective removal claim needs a separate measurement.
:::

::: history A shared basis for measurement (1875)
The Metre Convention established an international organisation for common measurement standards. A shared mass unit makes a formula portable between kitchens.
:::

The reverse calculation, with water leaving the pot, appears in [[water/reduce]]. Perceived saltiness also depends on the surrounding food, as in [[flavour/saltiness]].

::: summary
- Include dissolved salt in total mass.
- Keep a separate account for salt entering and leaving.
- Use the target fraction to find the final mass first.
- Removing uniform soup leaves its concentration unchanged.
- Check the salt content of the replacement liquid.
:::

## Exercises {#exercises}

::: exercise {#try-dilute-1 level=1 check="2"}
What percentage is 5 g in 250 g of sauce?
::: solution
The fraction is $5/250=0.02$. Multiplying by 100 gives 2%.
:::
:::

::: exercise {#try-dilute-2 level=1 check="3"}
How many grams of salt are in 600 g at 0.5%?
::: solution
Multiply $600\times0.005=3$ g.
:::
:::

::: exercise {#try-dilute-3 level=1 check="500"}
Find the total grams required for 4 g of salt at 0.8%.
::: solution
Divide $4/0.008=500$ g.
:::
:::

::: exercise {#try-dilute-4 level=2 check="150"}
How many grams of water take 300 g of 1.2% soup to 0.8%?
::: solution
There are 3.6 g salt. The target mass is 450 g, so add 150 g.
:::
:::

::: exercise {#try-dilute-5 level=2 check="1.25"}
A 500 g soup at 1% loses 100 g as steam. Find the new percentage.
::: solution
All 5 g of salt remain in 400 g. That gives 1.25%.
:::
:::

::: exercise {#try-dilute-6 level=2}
Is adding an equal mass of 1% stock enough to bring 2% soup to 1%?
::: solution
Equal masses give the mean of their concentrations, 1.5%. A finite addition at the target cannot quite bring a stronger mixture down to it.
:::
:::

::: exercise {#try-dilute-7 level=3}
Replace one quarter of a well-stirred soup with water twice. What fraction of the original salt remains?
::: hint
Each step acts on what is left.
:::
::: solution
Each step leaves three quarters. The two steps leave $(3/4)^2=9/16$, more than a single half-volume replacement at equal density.
:::
:::

::: exercise {#try-dilute-8 level=3}
Derive the added mass for an initial mass $M$ at fraction $a$, stock at $b$ and a target $c$ between them.
::: hint
Write salt balance before simplifying.
:::
::: solution
From $aM+bx=c(M+x)$ obtain $x=M(a-c)/(c-b)$. Both differences have the same sign when the target is strictly between the starting fractions.
:::
:::
